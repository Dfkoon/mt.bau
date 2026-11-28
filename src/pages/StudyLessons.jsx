import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { categories, coursesData } from '../data/coursesData';
import { studyLessonsData } from '../data/studyLessonsData';
import './StudyLessons.css';

const normalizeText = (value = '') =>
    String(value)
        .normalize('NFKC')
        .replace(/[\u064B-\u065F\u0640]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ة/g, 'ه')
        .replace(/ى/g, 'ي')
        .replace(/[()[\]\-_،,./\\]/g, ' ')
        .replace(/\s+/g, ' ')
        .toLowerCase()
        .trim();

const getYoutubeVideoId = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';

    try {
        const url = new URL(value.trim());
        const hostname = url.hostname.toLowerCase().replace(/^www\./, '');
        if (!['http:', 'https:'].includes(url.protocol) || !['youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(hostname)) return '';

        const videoId = hostname === 'youtu.be'
            ? url.pathname.split('/').filter(Boolean)[0]
            : url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/)?.[1];

        return videoId && /^[\w-]{11}$/.test(videoId) ? videoId : '';
    } catch {
        return '';
    }
};

const getTrustedYoutubeUrl = (value) => {
    if (typeof value !== 'string' || !value.trim()) return '';

    try {
        const url = new URL(value.trim());
        const hostname = url.hostname.toLowerCase().replace(/^www\./, '');
        return ['http:', 'https:'].includes(url.protocol) && ['youtube.com', 'm.youtube.com', 'youtu.be', 'youtube-nocookie.com'].includes(hostname)
            ? url.href
            : '';
    } catch {
        return '';
    }
};

const getCourse = (categoryId, courseId, routeCourse) => {
    const category = categories.find((item) => item.id === categoryId);
    const course = (coursesData[categoryId] || []).find((item) => String(item.id) === courseId);

    if (course) {
        return {
            ...course,
            categoryId,
            categoryName: category?.name || ''
        };
    }

    return routeCourse?.id && String(routeCourse.id) === courseId
        ? { ...routeCourse, categoryId, categoryName: routeCourse.categoryName || category?.name || '' }
        : null;
};

const getCatalogCourses = () => categories.flatMap((category) =>
    (coursesData[category.id] || []).map((course) => ({
        ...course,
        categoryId: category.id,
        categoryName: category.name,
        categoryNameEn: category.nameEn || category.name
    }))
);

const getYoutubeResources = (course) =>
    Object.entries(course.files || {})
        .filter(([type]) => /^video\d*$/.test(type))
        .map(([, value]) => typeof value === 'string' ? value : value?.url)
        .filter((url) => getYoutubeVideoId(url) || getTrustedYoutubeUrl(url));

const StudyLessonsCatalog = () => {
    const { language } = useLanguage();
    const isArabic = language === 'ar';
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const catalogCourses = useMemo(getCatalogCourses, []);
    const availableCategories = useMemo(
        () => categories.filter((category) => (coursesData[category.id] || []).length > 0),
        []
    );
    const filteredCourses = useMemo(() => {
        const query = normalizeText(searchQuery);
        return catalogCourses.filter((course) => {
            if (selectedCategory && course.categoryId !== selectedCategory) return false;
            if (!query) return true;

            const categoryName = isArabic ? course.categoryName : course.categoryNameEn;
            const courseName = isArabic ? course.name : (course.nameEn || course.name);
            return normalizeText(`${courseName} ${course.name} ${course.nameEn || ''} ${categoryName}`).includes(query);
        });
    }, [catalogCourses, isArabic, searchQuery, selectedCategory]);

    return (
        <div className="study-lessons-page" dir={isArabic ? 'rtl' : 'ltr'}>
            <header className="study-lessons-hero study-lessons-catalog-hero">
                <div className="study-lessons-heading">
                    <span className="study-lessons-icon" aria-hidden="true">🎓</span>
                    <div>
                        <p className="study-lessons-category">{isArabic ? 'مكتبة الشروحات' : 'Lesson library'}</p>
                        <h1>{isArabic ? 'شروحات المواد' : 'Course lessons'}</h1>
                        <p className="study-lessons-subtitle">
                            {isArabic
                                ? 'اختر مادتك للبحث عن شرح موضوع أو شابتر ومشاهدة الفيديو.'
                                : 'Choose a subject to search by topic or chapter and watch its videos.'}
                        </p>
                    </div>
                </div>
            </header>

            <section className="study-lessons-content" aria-label={isArabic ? 'فهرس المواد' : 'Subject catalog'}>
                <div className="study-lessons-search-panel study-lessons-catalog-filters">
                    <label className="study-lessons-search" htmlFor="lesson-subject-search">
                        <span aria-hidden="true">⌕</span>
                        <input
                            id="lesson-subject-search"
                            type="search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder={isArabic ? 'ابحث عن اسم المادة أو الكلية...' : 'Search by subject or category...'}
                        />
                    </label>
                    <label className="study-lessons-chapter">
                        <span>{isArabic ? 'التصنيف' : 'Category'}</span>
                        <select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)}>
                            <option value="">{isArabic ? 'كل التصنيفات' : 'All categories'}</option>
                            {availableCategories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {isArabic ? category.name : (category.nameEn || category.name)}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="study-lessons-catalog-count" aria-live="polite">
                    {isArabic
                        ? `المواد: ${filteredCourses.length}`
                        : `Subjects: ${filteredCourses.length}`}
                </div>

                {filteredCourses.length === 0 ? (
                    <div className="study-lessons-empty" role="status">
                        <span className="study-lessons-empty-icon" aria-hidden="true">🔎</span>
                        <h2>{isArabic ? 'ما لقينا مواد تطابق بحثك' : 'No subjects match your search'}</h2>
                        <p>{isArabic ? 'جرّب اسمًا آخر أو اختر تصنيفًا مختلفًا.' : 'Try another name or choose a different category.'}</p>
                    </div>
                ) : (
                    <div className="study-lessons-catalog-grid">
                        {filteredCourses.map((course) => {
                            const curatedLessons = studyLessonsData[`${course.categoryId}:${course.id}`] || [];
                            const existingVideos = getYoutubeResources(course);
                            const curatedVideoIds = new Set(curatedLessons.map((lesson) => getYoutubeVideoId(lesson.youtubeUrl) || lesson.youtubeVideoId));
                            const videoCount = curatedLessons.length + existingVideos.filter((url) => {
                                const videoId = getYoutubeVideoId(url);
                                return !videoId || !curatedVideoIds.has(videoId);
                            }).length;
                            const courseName = isArabic ? course.name : (course.nameEn || course.name);
                            const categoryName = isArabic ? course.categoryName : course.categoryNameEn;

                            return (
                                <Link
                                    key={`${course.categoryId}:${course.id}`}
                                    to={`/lessons/${encodeURIComponent(course.categoryId)}/${encodeURIComponent(course.id)}`}
                                    state={{ course }}
                                    className="study-lessons-course-card"
                                >
                                    <span className="study-lessons-course-icon" aria-hidden="true">{course.icon || '📘'}</span>
                                    <span className="study-lessons-course-copy">
                                        <span className="study-lessons-course-name">{courseName}</span>
                                        <span className="study-lessons-course-category">{categoryName}</span>
                                        <span className={`study-lessons-course-status ${videoCount ? 'has-lessons' : ''}`}>
                                            {videoCount
                                                ? (isArabic ? `${videoCount} شرح متاح` : `${videoCount} lesson${videoCount === 1 ? '' : 's'} available`)
                                                : (isArabic ? 'لم تُضف شروحات بعد' : 'Lessons coming soon')}
                                        </span>
                                    </span>
                                    <span className="study-lessons-course-arrow" aria-hidden="true">{isArabic ? '←' : '→'}</span>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

const StudyLessons = () => {
    const { categoryId, courseId } = useParams();
    const location = useLocation();
    const { language } = useLanguage();
    const isArabic = language === 'ar';
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedChapter, setSelectedChapter] = useState('');
    const [selectedLessonId, setSelectedLessonId] = useState('');
    const routeCourse = location.state?.course;
    const course = useMemo(
        () => getCourse(categoryId, courseId, routeCourse),
        [categoryId, courseId, routeCourse]
    );

    const lessons = useMemo(() => {
        if (!course) return [];

        const curatedLessons = studyLessonsData[`${categoryId}:${courseId}`] || [];
        const curatedVideoIds = new Set(curatedLessons.map((lesson) => getYoutubeVideoId(lesson.youtubeUrl) || lesson.youtubeVideoId));
        const existingVideos = Object.entries(course.files || {})
            .filter(([type]) => /^video\d*$/.test(type))
            .map(([type, value]) => {
                const url = typeof value === 'string' ? value : value?.url;
                const videoId = getYoutubeVideoId(url);
                const youtubeUrl = getTrustedYoutubeUrl(url);
                if (!videoId && !youtubeUrl) return null;

                const number = type.match(/\d+$/)?.[0];
                return {
                    id: `existing-${type}`,
                    title: isArabic
                        ? `فيديو المادة${number ? ` ${number}` : ''}`
                        : `Course video${number ? ` ${number}` : ''}`,
                    topic: isArabic ? course.name : (course.nameEn || course.name),
                    chapter: '',
                    description: isArabic ? 'فيديو مرتبط بالمادة من مصادرها الحالية.' : 'A video already listed in this course resources.',
                    keywords: [course.name, course.nameEn || ''],
                    youtubeVideoId: videoId,
                    youtubeUrl
                };
            })
            .filter((lesson) => lesson && !curatedVideoIds.has(lesson.youtubeVideoId));

        return [...curatedLessons, ...existingVideos].map((lesson, index) => {
            const videoId = getYoutubeVideoId(lesson.youtubeUrl) || lesson.youtubeVideoId || '';
            return {
                ...lesson,
                id: lesson.id || `lesson-${index}`,
                title: isArabic ? (lesson.titleAr || lesson.title) : (lesson.title || lesson.titleAr),
                youtubeVideoId: /^[\w-]{11}$/.test(videoId) ? videoId : '',
                youtubePlaylistId: /^[\w-]{10,100}$/.test(lesson.youtubePlaylistId || '') ? lesson.youtubePlaylistId : '',
                youtubeUrl: getTrustedYoutubeUrl(lesson.youtubeUrl) || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : '')
            };
        });
    }, [categoryId, course, courseId, isArabic]);

    const chapters = useMemo(
        () => [...new Set(lessons.map((lesson) => lesson.chapter).filter(Boolean))],
        [lessons]
    );

    const filteredLessons = useMemo(() => {
        const terms = normalizeText(searchQuery).split(/\s+/).filter(Boolean);

        return lessons.filter((lesson) => {
            if (selectedChapter && lesson.chapter !== selectedChapter) return false;

            const searchableText = normalizeText([
                lesson.title,
                lesson.topic,
                lesson.chapter,
                lesson.description,
                ...(Array.isArray(lesson.keywords) ? lesson.keywords : [])
            ].filter(Boolean).join(' '));
            return terms.every((term) => searchableText.includes(term));
        });
    }, [lessons, searchQuery, selectedChapter]);

    useEffect(() => {
        if (!filteredLessons.some((lesson) => lesson.id === selectedLessonId)) {
            setSelectedLessonId(filteredLessons[0]?.id || '');
        }
    }, [filteredLessons, selectedLessonId]);

    const selectedLesson = filteredLessons.find((lesson) => lesson.id === selectedLessonId) || filteredLessons[0];
    const courseName = course
        ? (isArabic ? course.name : (course.nameEn || course.name))
        : '';
    const categoryName = course
        ? (isArabic ? course.categoryName : (categories.find((item) => item.id === categoryId)?.nameEn || course.categoryName))
        : '';

    if (!categoryId && !courseId) return <StudyLessonsCatalog />;

    if (!course) {
        return (
            <div className="study-lessons-page" dir={isArabic ? 'rtl' : 'ltr'}>
                <div className="study-lessons-empty">
                    <span className="study-lessons-empty-icon" aria-hidden="true">📚</span>
                    <h1>{isArabic ? 'لم يتم العثور على المادة' : 'Subject not found'}</h1>
                    <p>{isArabic ? 'ارجع إلى صفحة المواد واختر مادة لعرض شروحاتها.' : 'Return to study materials and choose a subject to view its lessons.'}</p>
                    <Link to="/materials" className="study-lessons-primary-link">
                        {isArabic ? 'العودة إلى المواد الدراسية' : 'Back to study materials'}
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="study-lessons-page" dir={isArabic ? 'rtl' : 'ltr'}>
            <header className="study-lessons-hero">
                <Link to="/materials" className="study-lessons-back">
                    <span aria-hidden="true">{isArabic ? '→' : '←'}</span>
                    {isArabic ? 'المواد الدراسية' : 'Study materials'}
                </Link>
                <div className="study-lessons-heading">
                    <span className="study-lessons-icon" aria-hidden="true">{course.icon || '📘'}</span>
                    <div>
                        {categoryName && <p className="study-lessons-category">{categoryName}</p>}
                        <h1>{courseName}</h1>
                        <p className="study-lessons-subtitle">
                            {isArabic ? 'ابحث عن شرح حسب الموضوع أو الشابتر وشاهد الفيديو هنا.' : 'Find a lesson by topic or chapter and watch it here.'}
                        </p>
                    </div>
                </div>
            </header>

            <section className="study-lessons-content" aria-label={isArabic ? 'شروحات المادة' : 'Subject lessons'}>
                <div className="study-lessons-search-panel">
                    <label className="study-lessons-search" htmlFor="lesson-search">
                        <span aria-hidden="true">⌕</span>
                        <input
                            id="lesson-search"
                            type="search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder={isArabic ? 'ابحث باسم الموضوع أو الشابتر أو كلمة مفتاحية...' : 'Search by topic, chapter, or keyword...'}
                        />
                    </label>
                    <label className="study-lessons-chapter">
                        <span>{isArabic ? 'تصفية حسب الشابتر' : 'Filter by chapter'}</span>
                        <select value={selectedChapter} onChange={(event) => setSelectedChapter(event.target.value)}>
                            <option value="">{isArabic ? 'كل الشابترات' : 'All chapters'}</option>
                            {chapters.map((chapter) => (
                                <option key={chapter} value={chapter}>{chapter}</option>
                            ))}
                        </select>
                    </label>
                </div>

                {lessons.length === 0 ? (
                    <div className="study-lessons-empty" role="status">
                        <span className="study-lessons-empty-icon" aria-hidden="true">🎬</span>
                        <h2>{isArabic ? 'لا توجد شروحات مضافة لهذه المادة بعد' : 'No lessons have been added for this subject yet'}</h2>
                        <p>
                            {isArabic
                                ? 'ستظهر هنا الدروس وروابط YouTube عند إضافتها. الفيديوهات الموجودة مسبقًا ضمن مصادر المادة ستظهر تلقائيًا إذا كانت من YouTube.'
                                : 'Lessons and YouTube links will appear here when added. Existing course resources from YouTube are shown automatically.'}
                        </p>
                    </div>
                ) : (
                    <div className="study-lessons-layout">
                        <div className="study-lessons-list" aria-label={isArabic ? 'قائمة الشروحات' : 'Lesson list'}>
                            <div className="study-lessons-count" aria-live="polite">
                                {isArabic ? `عدد النتائج: ${filteredLessons.length}` : `Results: ${filteredLessons.length}`}
                            </div>
                            {filteredLessons.length === 0 ? (
                                <div className="study-lessons-no-results" role="status">
                                    <span aria-hidden="true">🔎</span>
                                    <p>{isArabic ? 'ما لقينا شروحات تطابق بحثك. جرّب كلمات ثانية أو غيّر الشابتر.' : 'No lessons match your search. Try other keywords or change the chapter.'}</p>
                                </div>
                            ) : filteredLessons.map((lesson) => (
                                <button
                                    type="button"
                                    key={lesson.id}
                                    className={`study-lesson-card ${selectedLesson?.id === lesson.id ? 'selected' : ''}`}
                                    onClick={() => setSelectedLessonId(lesson.id)}
                                    aria-pressed={selectedLesson?.id === lesson.id}
                                >
                                    <span className="study-lesson-play" aria-hidden="true">▶</span>
                                    <span className="study-lesson-card-content">
                                        <span className="study-lesson-card-title">{lesson.title}</span>
                                        <span className="study-lesson-card-meta">
                                            {lesson.chapter || (isArabic ? 'شابتر غير محدد' : 'Chapter not specified')}
                                        </span>
                                        {lesson.topic && <span className="study-lesson-card-topic">{lesson.topic}</span>}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <section className="study-lesson-player" aria-live="polite">
                            {selectedLesson && (
                                <>
                                    <div className="study-lesson-player-heading">
                                        <div>
                                            {selectedLesson.chapter && <span className="study-lesson-chapter-tag">{selectedLesson.chapter}</span>}
                                            <h2>{selectedLesson.title}</h2>
                                            {selectedLesson.description && <p>{selectedLesson.description}</p>}
                                        </div>
                                    </div>
                                    {selectedLesson.youtubeVideoId || selectedLesson.youtubePlaylistId ? (
                                        <div className="study-lesson-video">
                                            <iframe
                                                src={selectedLesson.youtubeVideoId
                                                    ? `https://www.youtube-nocookie.com/embed/${selectedLesson.youtubeVideoId}?rel=0`
                                                    : `https://www.youtube-nocookie.com/embed/videoseries?list=${selectedLesson.youtubePlaylistId}&rel=0`}
                                                title={selectedLesson.title}
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                referrerPolicy="strict-origin-when-cross-origin"
                                                allowFullScreen
                                            />
                                        </div>
                                    ) : (
                                        <div className="study-lesson-video-unavailable">
                                            <span aria-hidden="true">📺</span>
                                            <p>{isArabic ? 'لا يتوفر تشغيل مضمّن لهذا الدرس.' : 'This lesson is not available for embedded playback.'}</p>
                                        </div>
                                    )}
                                    {selectedLesson.youtubeUrl && (
                                        <a
                                            className="study-lesson-youtube-link"
                                            href={selectedLesson.youtubeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <span aria-hidden="true">▶</span>
                                            {isArabic ? 'مشاهدة على YouTube' : 'Watch on YouTube'}
                                            <span className="study-lesson-external" aria-hidden="true">↗</span>
                                        </a>
                                    )}
                                    {Array.isArray(selectedLesson.keywords) && selectedLesson.keywords.length > 0 && (
                                        <div className="study-lesson-keywords">
                                            {selectedLesson.keywords.map((keyword) => (
                                                <span key={keyword}>{keyword}</span>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </section>
                    </div>
                )}
            </section>
        </div>
    );
};

export default StudyLessons;
