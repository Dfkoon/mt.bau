import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { coursesData, categories, faculties } from '../data/coursesData';
import { Link, useNavigate } from 'react-router-dom';
import FileUploader from '../components/FileUploader';
import { db } from '../config/firebase';
import { collection, onSnapshot } from 'firebase/firestore';

import { getQuizForCourse } from '../data/quizMapping';
import { logMaterialDownload } from '../services/analyticsService';
import StarRating from '../components/StarRating';
import './StudyMaterials.css';
import '../pages/AcademicPlans.css';

const StudyMaterials = () => {
    const { language, t } = useLanguage();
    const navigate = useNavigate();
    const [selectedFaculty, setSelectedFaculty] = useState('ai');
    const [selectedSpecialization, setSelectedSpecialization] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchScope, setSearchScope] = useState('category'); // 'category', 'faculty', 'all'
    const [searchFacultyScope, setSearchFacultyScope] = useState('ai');
    const [expandedCourse, setExpandedCourse] = useState(null);
    const [showUploader, setShowUploader] = useState(false);
    const [cloudDataUnavailable, setCloudDataUnavailable] = useState(false);
    const [cloudRetry, setCloudRetry] = useState(0);

    const [localCoursesData, setLocalCoursesData] = useState(coursesData);

    useEffect(() => {
        const normalizeAr = (str = '') =>
            String(str)
                .trim()
                .replace(/[\u064B-\u065F\u0640]/g, '')
                .replace(/[أإآ]/g, 'ا')
                .replace(/ة+/g, 'ه')
                .replace(/ه+/g, 'ه')
                .replace(/ى/g, 'ي')
                .replace(/[()[\]\-_،,./\\]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim()
                .toLowerCase();

        // Build global lookup across all static categories so any cloud course
        // without nameEn or with a typo can resolve its official Arabic & English names
        const globalCourseLookup = new Map();
        const globalCourseList = [];
        Object.entries(coursesData).forEach(([catKey, list]) => {
            (list || []).forEach(c => {
                const entry = { ...c, homeCategory: catKey, normName: normalizeAr(c.name), normEn: c.nameEn ? String(c.nameEn).trim().toLowerCase() : '' };
                globalCourseList.push(entry);
                if (entry.normName && !globalCourseLookup.has(entry.normName)) {
                    globalCourseLookup.set(entry.normName, entry);
                }
                if (entry.normEn && !globalCourseLookup.has(entry.normEn)) {
                    globalCourseLookup.set(entry.normEn, entry);
                }
            });
        });

        const findStaticCourse = (dbC) => {
            const normDbName = normalizeAr(dbC.name);
            const normDbEn = dbC.nameEn ? String(dbC.nameEn).trim().toLowerCase() : '';
            if (normDbName && globalCourseLookup.has(normDbName)) return globalCourseLookup.get(normDbName);
            if (normDbEn && globalCourseLookup.has(normDbEn)) return globalCourseLookup.get(normDbEn);
            // Prefix/substring match for slight wording variations (e.g. without "(باللغة الإنجليزية)")
            if (normDbName && normDbName.length >= 6) {
                const found = globalCourseList.find(item =>
                    item.normName && (item.normName.includes(normDbName) || normDbName.includes(item.normName))
                );
                if (found) return found;
            }
            return null;
        };

        const cleanIcon = (icon, fallback = '📚') => {
            if (!icon || typeof icon !== 'string') return fallback;
            const trimmed = icon.trim();
            if (!trimmed || /^[a-zA-Z0-9_]+$/.test(trimmed)) return fallback;
            return trimmed;
        };

        const hasEnglishChars = (str) => Boolean(str && /[a-zA-Z]/.test(String(str)));

        const getLocalCourses = () => {
            try {
                const raw = localStorage.getItem('koon_local_academic_courses');
                return raw ? Object.values(JSON.parse(raw)) : [];
            } catch (e) { return []; }
        };

        const processList = (cloudDocs = []) => {
            const localList = getLocalCourses();
            const combined = [...cloudDocs];
            localList.forEach(lc => {
                if (!combined.some(c => String(c.id) === String(lc.id))) {
                    combined.push(lc);
                }
            });

            const newData = {};
            Object.keys(coursesData).forEach(catId => {
                newData[catId] = coursesData[catId].map(c => ({
                    ...c,
                    icon: cleanIcon(c.icon, '📚'),
                    files: { ...(c.files || {}) }
                }));
            });

            combined.forEach(dbC => {
                const catId = dbC.category;
                if (!catId) return;
                if (!newData[catId]) newData[catId] = [];

                const normDbName = normalizeAr(dbC.name);
                const normDbEn = dbC.nameEn ? String(dbC.nameEn).trim().toLowerCase() : '';
                const matchedStatic = findStaticCourse(dbC);

                const idx = newData[catId].findIndex(c =>
                    String(c.id) === String(dbC.id) ||
                    String(`${catId}_${c.id}`) === String(dbC.id) ||
                    (normDbName && normalizeAr(c.name) === normDbName) ||
                    (matchedStatic && normalizeAr(c.name) === matchedStatic.normName) ||
                    (normDbEn && c.nameEn && String(c.nameEn).trim().toLowerCase() === normDbEn)
                );

                if (dbC.deleted) {
                    if (idx > -1) newData[catId].splice(idx, 1);
                } else if (idx > -1) {
                    const existing = newData[catId][idx];
                    const validDbNameEn = hasEnglishChars(dbC.nameEn) ? dbC.nameEn.trim() : '';
                    newData[catId][idx] = {
                        ...existing,
                        id: existing.id,
                        name: existing.name || matchedStatic?.name || dbC.name,
                        nameEn: existing.nameEn || validDbNameEn || matchedStatic?.nameEn || dbC.name,
                        icon: cleanIcon(existing.icon, cleanIcon(dbC.icon, matchedStatic?.icon || '📚')),
                        specialization: dbC.specialization || existing.specialization || null,
                        files: { ...(existing.files || {}), ...(dbC.files || {}) }
                    };
                } else {
                    // If this cloud course already belongs to another static category (e.g. Discrete Math in supportingSciences
                    // accidentally saved under mandatoryUniversity), merge its files into its home category instead of duplicating
                    if (matchedStatic && matchedStatic.homeCategory && matchedStatic.homeCategory !== catId && newData[matchedStatic.homeCategory]) {
                        const homeIdx = newData[matchedStatic.homeCategory].findIndex(c =>
                            normalizeAr(c.name) === matchedStatic.normName || String(c.id) === String(matchedStatic.id)
                        );
                        if (homeIdx > -1) {
                            const homeExisting = newData[matchedStatic.homeCategory][homeIdx];
                            newData[matchedStatic.homeCategory][homeIdx] = {
                                ...homeExisting,
                                files: { ...(homeExisting.files || {}), ...(dbC.files || {}) }
                            };
                            return;
                        }
                    }

                    const validDbNameEn = hasEnglishChars(dbC.nameEn) ? dbC.nameEn.trim() : '';
                    const mapped = {
                        id: dbC.id,
                        name: matchedStatic?.name || dbC.name,
                        nameEn: matchedStatic?.nameEn || validDbNameEn || dbC.name,
                        icon: cleanIcon(matchedStatic?.icon, cleanIcon(dbC.icon, '📚')),
                        specialization: dbC.specialization || matchedStatic?.specialization || null,
                        files: { ...(matchedStatic?.files || {}), ...(dbC.files || {}) }
                    };
                    newData[catId].push(mapped);
                }
            });

            setLocalCoursesData(newData);
        };

        let unavailableTimer;
        const unsub = onSnapshot(collection(db, 'academic_courses'), { includeMetadataChanges: true }, (snap) => {
            window.clearTimeout(unavailableTimer);
            if (snap.metadata.fromCache && navigator.onLine) {
                unavailableTimer = window.setTimeout(() => setCloudDataUnavailable(true), 5000);
            } else {
                setCloudDataUnavailable(false);
            }

            const list = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            processList(list);
        }, (err) => {
            window.clearTimeout(unavailableTimer);
            console.error("Error fetching db courses in materials page:", err);
            setCloudDataUnavailable(true);
            processList([]);
        });

        return () => {
            window.clearTimeout(unavailableTimer);
            unsub();
        };
    }, [cloudRetry]);

    // Icons mapping for specializations to give them a premium look
    const specIcons = {
        df: '🕵️',
        cyber: '🔒',
        ai_robo: '🤖',
        vr: '🥽',
        ds: '📊',
        cs: '💻',
        cga: '🎨',
        cis: '🗄️',
        se: '🏗️'
    };

    const faculty = faculties.find(f => f.id === selectedFaculty) || faculties[0];

    // Reset specialization when faculty changes
    const handleFacultyChange = (facultyId) => {
        const newFaculty = faculties.find(f => f.id === facultyId);
        setSelectedFaculty(facultyId);
        setSearchFacultyScope(facultyId);
        setSelectedCategory('mandatoryUniversity');
        setSelectedSpecialization(newFaculty?.specializations?.[0]?.id || null);
        setExpandedCourse(null);
    };

    const availableCategories = categories.filter(cat => {
        if (cat.faculty === 'all') return true;
        if (cat.faculty === selectedFaculty) {
            if (cat.specialization) {
                return cat.specialization === selectedSpecialization;
            }
            return true;
        }
        return false;
    });

    const activeCategory = categories.find(category => category.id === selectedCategory);
    const activeCategoryName = activeCategory
        ? (language === 'ar' ? activeCategory.name : (activeCategory.nameEn || activeCategory.name))
        : '';

    const isAvailableForSpecialization = course =>
        !course.specializations || course.specializations.includes(selectedSpecialization);

    const getCoursesForSearch = (forceGlobal = false) => {
        const isSearching = searchQuery.trim().length > 0;

        if ((isSearching && searchScope === 'all') || forceGlobal === 'all') {
            const selectedFaculties = faculties.map(item => item.id);
            return categories
                .filter(cat => cat.faculty === 'all' || selectedFaculties.includes(cat.faculty))
                .flatMap(cat =>
                (localCoursesData[cat.id] || [])
                    .map(course => ({
                        ...course,
                        categoryId: cat.id,
                        categoryName: language === 'ar' ? cat.name : cat.nameEn
                    }))
            );
        }

        if ((isSearching && searchScope === 'faculty') || forceGlobal === true) {
            return categories
                .filter(cat => cat.faculty === 'all' || cat.faculty === searchFacultyScope)
                .flatMap(cat =>
                (localCoursesData[cat.id] || [])
                    .map(course => ({
                        ...course,
                        categoryId: cat.id,
                        categoryName: language === 'ar' ? cat.name : cat.nameEn
                    }))
            );
        }

        if (!selectedCategory) {
            return availableCategories.flatMap(cat =>
                (localCoursesData[cat.id] || [])
                    .filter(course => (!course.specialization || course.specialization === selectedSpecialization) && isAvailableForSpecialization(course))
                    .map(course => ({
                        ...course,
                        categoryId: cat.id,
                        categoryName: language === 'ar' ? cat.name : cat.nameEn
                    }))
            );
        }

        return (localCoursesData[selectedCategory] || [])
            .filter(course => (!course.specialization || course.specialization === selectedSpecialization) && isAvailableForSpecialization(course))
            .map(course => ({
                ...course,
                categoryId: selectedCategory
            }));
    };

    const filteredCourses = getCoursesForSearch().filter(course => {
        const courseName = language === 'ar' ? course.name : (course.nameEn || course.name);
        return courseName.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const toggleCourse = (uniqueId) => {
        setExpandedCourse(expandedCourse === uniqueId ? null : uniqueId);
    };

    const getResourceIcon = (type) => {
        const icons = {
            pdf: '📄', pdf2: '📄', pdf3: '📄', slides: '📊', book: '📚', summary: '📝', summary2: '📝', summary3: '📝', summary4: '📝',
            questions: '❓', questions2: '❓', questions3: '❓', solutions: '✅', video: '🎥', video2: '🎥', video3: '🎥',
            quiz: '📋', interactive_quiz: '🎯', cisco: '🌐', link: '🔗', assignments: '📝', notes: '🗒️', notebook: '📓', syllabus: '📅', projects: '🏗️', charts: '📊'
        };
        return icons[type] || '📎';
    };

    const getResourceLabel = (type) => {
        const baseType = type.replace(/\d+$/, '');
        const label = t(`resource.${baseType}`) || baseType;
        const number = type.match(/\d+$/);
        return number ? `${label} ${number[0]}` : label;
    };

    return (
        <div className="study-materials-page">
            {cloudDataUnavailable && (
                <div className="materials-data-warning" role="status" aria-live="polite">
                    <p>
                        {language === 'ar'
                            ? 'تعذر الاتصال بالخادم؛ نعرض المواد المحفوظة وقد لا تكون محدثة.'
                            : 'Could not reach the server. Showing saved materials, which may be out of date.'}
                    </p>
                    <button type="button" onClick={() => setCloudRetry((attempt) => attempt + 1)}>
                        {language === 'ar' ? 'إعادة المحاولة' : 'Retry'}
                    </button>
                </div>
            )}
            <section
                className="materials-hero"
                style={{ backgroundImage: `url(${import.meta.env.BASE_URL}${faculty.bg.replace(/^\//, '')})` }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1 className="hero-title">{language === 'ar' ? faculty.name : faculty.nameEn}</h1>
                    <p className="hero-subtitle">{t('materials.hero.subtitle')}</p>
                </div>
            </section>

            <div className="faculty-switcher">
                {faculties.map(f => (
                    <button key={f.id} className={`faculty-btn ${selectedFaculty === f.id ? 'active' : ''}`} onClick={() => handleFacultyChange(f.id)}>
                        <span className="faculty-label">{language === 'ar' ? f.name : f.nameEn}</span>
                    </button>
                ))}
            </div>

            {faculty.specializations && faculty.specializations.length > 0 && (
                <div className="specialization-switcher fade-in">
                    <div className="major-selection-alert fade-in">
                        <div className="alert-icon">💡</div>
                        <div className="alert-text">{language === 'ar' ? 'يرجى اختيار تخصصك أولاً' : 'Please select your major first'}</div>
                    </div>
                    <div className="spec-options-grid">
                        {faculty.specializations.map(spec => (
                            <motion.button
                                key={spec.id}
                                type="button"
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.98 }}
                                className={`spec-card ${selectedSpecialization === spec.id ? 'active' : ''}`}
                                aria-pressed={selectedSpecialization === spec.id}
                                onClick={() => {
                                    setSelectedSpecialization(spec.id);
                                    setSelectedCategory('mandatoryUniversity');
                                    setExpandedCourse(null);
                                }}
                            >
                                <div className="spec-card-icon">{specIcons[spec.id] || '📚'}</div>
                                <span className="spec-card-content">
                                    <span className="spec-card-name">{language === 'ar' ? spec.name : spec.nameEn}</span>
                                    {selectedSpecialization === spec.id && (
                                        <span className="spec-card-selected">{language === 'ar' ? 'التخصص المحدد' : 'Selected'}</span>
                                    )}
                                </span>
                                {selectedSpecialization === spec.id && <span className="spec-card-check" aria-hidden="true">✓</span>}
                            </motion.button>
                        ))}
                    </div>
                </div>
            )}


            <div className="search-container">
                <div className="search-wrapper">
                    <input
                        type="text"
                        placeholder={t('materials.search.placeholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                    <span className="search-icon">🔍</span>
                </div>

                <div className="search-scope-selector">
                    <button
                        type="button"
                        className={`scope-btn ${searchScope === 'category' ? 'active' : ''}`}
                        aria-pressed={searchScope === 'category'}
                        onClick={() => setSearchScope('category')}
                    >
                        {t('materials.search_scope.category')}
                    </button>
                    <button
                        type="button"
                        className={`scope-btn ${searchScope === 'faculty' ? 'active' : ''}`}
                        aria-pressed={searchScope === 'faculty'}
                        onClick={() => setSearchScope('faculty')}
                    >
                        {t('materials.search_scope.faculty')}
                    </button>
                    <button
                        type="button"
                        className={`scope-btn ${searchScope === 'all' ? 'active' : ''}`}
                        aria-pressed={searchScope === 'all'}
                        onClick={() => setSearchScope('all')}
                    >
                        {t('materials.search_scope.all')}
                    </button>
                </div>
                {searchScope === 'category' && (
                    <p className="search-scope-hint">
                        <span>{t('materials.search_scope.category_hint')}</span>
                        <strong>{activeCategoryName || t('materials.search_scope.no_category')}</strong>
                    </p>
                )}
                {searchScope === 'faculty' && (
                    <div className="search-faculty-selector">
                        <label className="search-faculty-label" htmlFor="search-faculty-scope">
                            {t('materials.search_faculty.label')}
                        </label>
                        <select
                            id="search-faculty-scope"
                            className="search-faculty-select"
                            value={searchFacultyScope}
                            onChange={event => setSearchFacultyScope(event.target.value)}
                        >
                            {faculties.map(item => (
                                <option key={item.id} value={item.id}>
                                    {language === 'ar' ? item.name : item.nameEn}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
                {searchScope === 'all' && (
                    <p className="search-scope-hint">{t('materials.search_scope.all_hint')}</p>
                )}
            </div>

            {/* Category Tabs */}
            <div className="category-tabs">
                {availableCategories.map(cat => (
                    <button
                        key={cat.id}
                        className={`category-tab ${selectedCategory === cat.id ? 'active' : ''}`}
                        onClick={() => {
                            setSelectedCategory(cat.id);
                            setExpandedCourse(null);
                        }}
                        style={{
                            '--category-color': cat.color
                        }}
                    >
                        {language === 'ar' ? cat.name : (cat.nameEn || cat.name)}
                    </button>
                ))}
            </div>

            {/* Courses Grid */}
            <div className="courses-container">
                {filteredCourses.length === 0 ? (
                    <div className="no-results">
                        <span className="no-results-icon">🔍</span>
                        <h3>{t('materials.no_results.title')}</h3>
                        <p>{t('materials.no_results.text')}</p>
                    </div>
                ) : (
                    <div className="courses-grid">
                        {filteredCourses.map(course => {
                            const courseUniqueId = `${course.categoryId}-${course.id}`;
                            return (
                                <div
                                    key={courseUniqueId}
                                    id={`course-${courseUniqueId}`}
                                    className={`course-card glass-card ${expandedCourse === courseUniqueId ? 'expanded' : ''}`}
                                    onClick={() => toggleCourse(courseUniqueId)}
                                >
                                    <div className="course-header">
                                        <div className="course-icon">{course.icon}</div>
                                        <div className="course-info">
                                            <h3 className="course-name">
                                                {language === 'ar' ? course.name : (course.nameEn || course.name)}
                                            </h3>
                                            {course.categoryName && (
                                                <span className="course-category-tag">{course.categoryName}</span>
                                            )}
                                        </div>
                                        <span className="expand-icon">◀</span>
                                    </div>

                                    {(() => {
                                        const activeFiles = Object.entries(course.files || {})
                                            .map(([type, val]) => {
                                                const fileUrl = typeof val === 'string' ? val.trim() : (val && typeof val.url === 'string' ? val.url.trim() : '');
                                                return [type, fileUrl];
                                            })
                                            .filter(([_, fileUrl]) => Boolean(fileUrl));
                                        const hasActiveFiles = activeFiles.length > 0;
                                        const quizId = getQuizForCourse(course);

                                        if (expandedCourse !== courseUniqueId) return null;

                                        if (hasActiveFiles || quizId) {
                                            return (
                                                <div className="course-links">
                                                    {activeFiles.map(([type, url]) => (
                                                        <a
                                                            key={type}
                                                            href={url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className={`resource-link ${type}`}
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                logMaterialDownload(
                                                                    language === 'ar' ? (course.nameAr || course.name) : course.name,
                                                                    getResourceLabel(type)
                                                                );
                                                            }}
                                                        >
                                                            <span className="link-icon">{getResourceIcon(type)}</span>
                                                            <span>{getResourceLabel(type)}</span>
                                                        </a>
                                                    ))}

                                                    {quizId && (
                                                        <button
                                                            className="resource-link interactive_quiz"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                navigate(`/quiz#${quizId}`);
                                                            }}
                                                        >
                                                            <span className="link-icon">🎯</span>
                                                            <span>{t('resource.interactive_quiz')}</span>
                                                        </button>
                                                    )}

                                                    {/* Star Rating for this material */}
                                                    <div onClick={e => e.stopPropagation()} style={{ padding: '12px 4px 0' }}>
                                                        <StarRating
                                                            itemId={`material-${courseUniqueId}`}
                                                            itemTitle={language === 'ar' ? course.name : (course.nameEn || course.name)}
                                                        />
                                                    </div>
                                                </div>
                                            );
                                        }

                                        return (
                                            <div className="course-links">
                                                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '1rem' }}>
                                                    {t('materials.no_sources')}
                                                </p>
                                                <div onClick={e => e.stopPropagation()} style={{ padding: '0 4px 8px' }}>
                                                    <StarRating
                                                        itemId={`material-${courseUniqueId}`}
                                                        itemTitle={language === 'ar' ? course.name : (course.nameEn || course.name)}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })()}
                                    {expandedCourse === courseUniqueId && (
                                        <button
                                            type="button"
                                            className="resource-link course-lessons-link"
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                navigate(`/lessons/${encodeURIComponent(course.categoryId)}/${encodeURIComponent(course.id)}`, {
                                                    state: { course }
                                                });
                                            }}
                                        >
                                            <span className="link-icon">🎬</span>
                                            <span>{language === 'ar' ? 'شروحات وفيديوهات المادة' : 'Lessons and videos'}</span>
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
                {/* Unified CTA Section */}
                <div className="plans-cta-section fade-in" style={{ marginTop: '4rem' }}>
                    <div className="quiz-contribution-container">
                        <div className="quiz-contribution-cta unified-cta glass-card">
                            <div className="cta-content">
                                <div className="cta-icon-wrapper">
                                    <div className="cta-icon-bg"></div>
                                    <span className="cta-icon">✨</span>
                                </div>
                                <div className="cta-text">
                                    <h3>{language === 'ar' ? 'ساهم في إثراء محتوى مكانك ✨' : 'Share & Enrich Makanak Content ✨'}</h3>
                                    <p>
                                        {language === 'ar'
                                            ? 'نرحب بمساهماتكم سواء كانت أسئلة سنوات، كويزات، ملخصات، أو روابط مفيدة. ساعد زملائك وكن جزءاً من مسيرة الخير.'
                                            : 'We welcome your contributions! Share past papers, quizzes, summaries, or helpful links to benefit all students.'}
                                    </p>
                                </div>
                            </div>
                            <div className="cta-actions">
                                <button
                                    onClick={() => setShowUploader(true)}
                                    className="cta-pill primary-action"
                                >
                                    <span className="pill-icon">📤</span>
                                    <span className="pill-text">{language === 'ar' ? 'أرفق ملفات أو روابط' : 'Attach Files or Links'}</span>
                                </button>
                                <div className="secondary-actions">
                                    <a href="https://wa.me/962782934685" target="_blank" rel="noopener noreferrer" className="cta-pill whatsapp-lite">
                                        <span className="pill-icon">📱</span>
                                        <span className="pill-text">WhatsApp</span>
                                    </a>
                                    <Link to="/#suggestions" className="cta-pill suggestions-lite">
                                        <span className="pill-icon"></span>
                                        <span className="pill-text">{language === 'ar' ? 'الاقتراحات' : 'Suggestions'}</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Link to Academic Plans */}
                <div className="info-banner glass-card" style={{ marginTop: '2rem' }}>
                    <h3>{language === 'ar' ? 'ملاحظة هامة' : 'Important Note'}</h3>
                    <p>
                        {language === 'ar'
                            ? 'إذا كنت تبحث عن الخطط الدراسية الشجرية المعتمدة (2025)، يمكنك العثور عليها في صفحة الخطط الدراسية.'
                            : 'If you are looking for the approved academic tree plans (2025), you can find them in the Academic Plans page.'}
                    </p>
                    <Link to="/plans" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>
                        {language === 'ar' ? 'انتقل إلى الخطط الدراسية' : 'Go to Academic Plans'}
                    </Link>
                </div>

                {/* File Uploader */}
                {showUploader && <FileUploader onClose={() => setShowUploader(false)} />}
            </div>
        </div>
    );
};

export default StudyMaterials;
