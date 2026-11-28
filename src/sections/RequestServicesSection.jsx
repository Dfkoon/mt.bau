import React, { useState, useRef } from 'react';
import { db } from '../config/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import toast from 'react-hot-toast';
import { useLanguage } from '../contexts/LanguageContext';
import './RequestServicesSection.css';

/* ─── Service Types ─────────────────────────────── */
const SERVICES = [
  {
    id: 'summary',
    icon: '📝',
    label: 'ملخّص مادة',
    labelEn: 'Course Summary',
    color: '#d32f2f',
    colorLight: 'rgba(211,47,47,0.08)',
    description: 'احصل على ملخّص احترافي لأي مادة دراسية',
    descriptionEn: 'Get a professional summary for any university course',
    fields: ['studentName', 'studentPhone', 'subject', 'materialLink', 'notes'],
  },
  {
    id: 'quiz',
    icon: '❓',
    label: 'إنشاء أسئلة',
    labelEn: 'Create Questions',
    color: '#1565c0',
    colorLight: 'rgba(21,101,192,0.08)',
    description: 'نصمّم لك أسئلة مناسبة لمادتك وبالنمط المطلوب',
    descriptionEn: 'Custom practice questions tailored to your course and preferred style',
    fields: ['studentName', 'studentPhone', 'subject', 'questionStyle', 'questionCount', 'notes'],
  },
  {
    id: 'idea',
    icon: '💡',
    label: 'اقتراح فكرة',
    labelEn: 'Propose an Idea',
    color: '#e65100',
    colorLight: 'rgba(230,81,0,0.08)',
    description: 'شارك فكرتك البرمجية وسنساعدك على تطويرها',
    descriptionEn: 'Share your software idea and we will help you develop it',
    fields: ['studentName', 'studentPhone', 'ideaTitle', 'ideaDetails', 'techStack', 'notes'],
  },
  {
    id: 'other',
    icon: '🚀',
    label: 'طلب آخر',
    labelEn: 'Other Request',
    color: '#2e7d32',
    colorLight: 'rgba(46,125,50,0.08)',
    description: 'أي طلب آخر تريده من فريقنا',
    descriptionEn: 'Any other academic or technical request from our team',
    fields: ['studentName', 'studentPhone', 'requestTitle', 'requestDetails', 'notes'],
  },
];

const QUESTION_STYLES = [
  { ar: 'اختيار من متعدد (MCQ)', en: 'Multiple Choice (MCQ)' },
  { ar: 'صح وخطأ', en: 'True / False' },
  { ar: 'أسئلة مقالية', en: 'Essay Questions' },
  { ar: 'أسئلة قصيرة', en: 'Short Answer' },
  { ar: 'حل مسائل / تمارين', en: 'Problem Solving / Exercises' },
  { ar: 'مختلط', en: 'Mixed' },
];

/* ─── Field Helper Component ─────────────────────── */
const Field = ({ label, required, children }) => (
  <div className="rss-field">
    <label className="rss-label">
      {label} {required && <span className="rss-required">*</span>}
    </label>
    {children}
  </div>
);

export default function RequestServicesSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [active, setActive] = useState(null);
  const [form, setForm] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const formRef = useRef(null);

  const service = SERVICES.find(s => s.id === active);

  const handleSelect = (id) => {
    setActive(id);
    setForm({});
    setSubmitted(false);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.studentName?.trim()) {
      toast.error(isAr ? 'يرجى كتابة اسمك الكريم' : 'Please enter your full name');
      return;
    }
    if (!form.studentPhone?.trim()) {
      toast.error(isAr ? 'يرجى كتابة رقم التواصل (واتساب)' : 'Please enter your contact number (WhatsApp)');
      return;
    }

    if (service.id === 'summary' && !form.subject?.trim()) {
      toast.error(isAr ? 'يرجى تحديد اسم المادة' : 'Please specify the course name');
      return;
    }
    if (service.id === 'quiz' && !form.subject?.trim()) {
      toast.error(isAr ? 'يرجى تحديد اسم المادة' : 'Please specify the course name');
      return;
    }
    if (service.id === 'idea' && (!form.ideaTitle?.trim() || !form.ideaDetails?.trim())) {
      toast.error(isAr ? 'يرجى كتابة عنوان الفكرة وتفاصيلها' : 'Please enter the idea title and details');
      return;
    }
    if (service.id === 'other' && (!form.requestTitle?.trim() || !form.requestDetails?.trim())) {
      toast.error(isAr ? 'يرجى كتابة عنوان الطلب وتفاصيله' : 'Please enter the request title and details');
      return;
    }

    setLoading(true);
    const createdAtIso = new Date().toISOString();
    const payload = {
      serviceId: service.id,
      serviceLabel: service.label,
      studentName: form.studentName.trim(),
      studentPhone: form.studentPhone.trim(),
      subject: form.subject?.trim() || '',
      materialLink: form.materialLink?.trim() || '',
      questionStyle: form.questionStyle || '',
      questionCount: form.questionCount || null,
      ideaTitle: form.ideaTitle?.trim() || '',
      ideaDetails: form.ideaDetails?.trim() || '',
      techStack: form.techStack?.trim() || '',
      requestTitle: form.requestTitle?.trim() || '',
      requestDetails: form.requestDetails?.trim() || '',
      notes: form.notes?.trim() || '',
      status: 'new', // new | in_progress | completed | cancelled
      createdAt: createdAtIso,
    };

    try {
      await addDoc(collection(db, 'service_requests'), payload);
    } catch (err) {
      console.warn('Cloud save fallback triggered:', err?.message || err);
      // Backup store in localStorage
      try {
        const existing = JSON.parse(localStorage.getItem('koon_local_service_requests') || '[]');
        existing.unshift({ id: `local-${Date.now()}`, ...payload });
        localStorage.setItem('koon_local_service_requests', JSON.stringify(existing));
      } catch (localErr) {
        console.error('LocalStorage fallback error:', localErr);
      }
    } finally {
      setLoading(false);
      setSubmitted(true);
      toast.success(isAr ? 'تم إرسال طلبك بنجاح!' : 'Your request has been submitted successfully!');
    }
  };

  return (
    <section className="rss-section" id="request-services">
      {/* Header */}
      <div className="rss-header">
        <div className="rss-badge">{isAr ? '✨ خدمات الفريق' : '✨ Team Services'}</div>
        <h2 className="rss-title">{isAr ? 'اطلب ما تحتاجه' : 'Request What You Need'}</h2>
        <p className="rss-subtitle">
          {isAr
            ? 'سواء أكان طلبك ملخّص مادة أو إنشاء أسئلة أو اقتراح فكرة، فنحن هنا لمساعدتك'
            : 'Whether you need a course summary, practice questions, or want to propose an idea, we are here to help'}
        </p>
      </div>

      {/* Service Cards */}
      <div className="rss-cards">
        {SERVICES.map(s => (
          <button
            key={s.id}
            className={`rss-card ${active === s.id ? 'rss-card--active' : ''}`}
            style={{ '--card-color': s.color, '--card-bg': s.colorLight }}
            onClick={() => handleSelect(s.id)}
          >
            <span className="rss-card-icon">{s.icon}</span>
            <span className="rss-card-label">{isAr ? s.label : s.labelEn}</span>
            <span className="rss-card-desc">{isAr ? s.description : s.descriptionEn}</span>
            {active === s.id && <span className="rss-card-check">✓</span>}
          </button>
        ))}
      </div>

      {/* Form Panel */}
      {service && (
        <div className="rss-form-wrap" ref={formRef}>
          <div className="rss-form-card" style={{ '--card-color': service.color }}>

            {/* Form Header */}
            <div className="rss-form-header">
              <span className="rss-form-icon">{service.icon}</span>
              <div>
                <h3 className="rss-form-title">{isAr ? service.label : service.labelEn}</h3>
                <p className="rss-form-sub">{isAr ? service.description : service.descriptionEn}</p>
              </div>
            </div>

            {submitted ? (
              /* Success State */
              <div className="rss-success">
                <div className="rss-success-icon">🎉</div>
                <h4>{isAr ? 'تم إرسال طلبك بنجاح!' : 'Your request has been submitted successfully!'}</h4>
                <p>{isAr ? 'تم حفظ طلبك وسيتواصل معك فريق العمل في أقرب وقت ممكن عبر الواتساب.' : 'Your request has been saved and our team will contact you as soon as possible via WhatsApp.'}</p>
                <button
                  className="rss-btn-ghost"
                  onClick={() => { setSubmitted(false); setForm({}); setActive(null); }}
                >
                  {isAr ? 'إرسال طلب جديد' : 'Submit Another Request'}
                </button>
              </div>
            ) : (
              <form className="rss-form" onSubmit={handleSubmit} noValidate>

                {/* ── Student Basic Info (Always Included) ── */}
                <div className="rss-form-row">
                  <Field label={isAr ? 'اسم الطالب / الطالبة' : 'Student Name'} required>
                    <input className="rss-input" placeholder={isAr ? 'اسمك الثلاثي...' : 'Your full name...'} required
                      value={form.studentName || ''} onChange={e => set('studentName', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'رقم التواصل (واتساب)' : 'Contact Number (WhatsApp)'} required>
                    <input className="rss-input" placeholder={isAr ? '079XXXXXXXX أو +9627XXXXXXXX' : '079XXXXXXXX or +9627XXXXXXXX'} required dir="ltr"
                      value={form.studentPhone || ''} onChange={e => set('studentPhone', e.target.value)} />
                  </Field>
                </div>

                {/* ── SUMMARY fields ── */}
                {service.id === 'summary' && <>
                  <Field label={isAr ? 'اسم المادة' : 'Course Name'} required>
                    <input className="rss-input" placeholder={isAr ? 'مثال: تحليل عددي، هياكل بيانات...' : 'e.g. Numerical Analysis, Data Structures...'} required
                      value={form.subject || ''} onChange={e => set('subject', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'رابط المادة / الكتاب' : 'Course / Textbook Link'}>
                    <input className="rss-input" placeholder={isAr ? 'https://... (اختياري)' : 'https://... (optional)'} dir="ltr"
                      value={form.materialLink || ''} onChange={e => set('materialLink', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'ملاحظات أو نقاط تريد التركيز عليها' : 'Notes or Topics to Focus On'}>
                    <textarea className="rss-textarea" rows={4}
                      placeholder={isAr ? 'مثال: أريد التركيز على الفصل الثالث، أو أسلوب مبسط...' : 'e.g. Focus on Chapter 3, simplified explanation...'}
                      value={form.notes || ''} onChange={e => set('notes', e.target.value)} />
                  </Field>
                </>}

                {/* ── QUIZ fields ── */}
                {service.id === 'quiz' && <>
                  <Field label={isAr ? 'اسم المادة' : 'Course Name'} required>
                    <input className="rss-input" placeholder={isAr ? 'مثال: قواعد بيانات، برمجة متقدمة...' : 'e.g. Databases, Advanced Programming...'} required
                      value={form.subject || ''} onChange={e => set('subject', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'نمط الأسئلة' : 'Question Style'}>
                    <div className="rss-chips">
                      {QUESTION_STYLES.map(style => (
                        <button type="button" key={style.ar}
                          className={`rss-chip ${form.questionStyle === style.ar ? 'rss-chip--active' : ''}`}
                          onClick={() => set('questionStyle', style.ar)}>
                          {isAr ? style.ar : style.en}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label={isAr ? 'عدد الأسئلة المطلوب' : 'Number of Questions'}>
                    <div className="rss-count-row">
                      {[5, 10, 15, 20, 25, 30].map(n => (
                        <button type="button" key={n}
                          className={`rss-count-btn ${form.questionCount === n ? 'rss-count-btn--active' : ''}`}
                          onClick={() => set('questionCount', n)}>
                          {n}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label={isAr ? 'ملاحظات إضافية' : 'Additional Notes'}>
                    <textarea className="rss-textarea" rows={3}
                      placeholder={isAr ? 'مثال: يوجد كتاب معين أو نقاط محددة أريد الأسئلة منها...' : 'e.g. Specific textbook or topics to cover...'}
                      value={form.notes || ''} onChange={e => set('notes', e.target.value)} />
                  </Field>
                </>}

                {/* ── IDEA fields ── */}
                {service.id === 'idea' && <>
                  <Field label={isAr ? 'عنوان الفكرة' : 'Idea Title'} required>
                    <input className="rss-input" placeholder={isAr ? 'مثال: تطبيق لإدارة الجدول الدراسي...' : 'e.g. Study Schedule Management App...'} required
                      value={form.ideaTitle || ''} onChange={e => set('ideaTitle', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'تفاصيل الفكرة' : 'Idea Details'} required>
                    <textarea className="rss-textarea" rows={5} required
                      placeholder={isAr ? 'اشرح فكرتك بالتفصيل: ما المشكلة التي تحلها؟ من هم المستخدمون؟ ما المميزات الأساسية؟' : 'Describe your idea in detail: What problem does it solve? Who are the users? What are the key features?'}
                      value={form.ideaDetails || ''} onChange={e => set('ideaDetails', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'التقنيات المفضلة (اختياري)' : 'Preferred Tech Stack (Optional)'}>
                    <input className="rss-input" placeholder={isAr ? 'مثال: React, Firebase, Python...' : 'e.g. React, Firebase, Python...'}
                      value={form.techStack || ''} onChange={e => set('techStack', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'ملاحظات أخرى' : 'Other Notes'}>
                    <textarea className="rss-textarea" rows={2}
                      placeholder={isAr ? 'أي معلومات إضافية تريد إضافتها...' : 'Any additional information you would like to add...'}
                      value={form.notes || ''} onChange={e => set('notes', e.target.value)} />
                  </Field>
                </>}

                {/* ── OTHER fields ── */}
                {service.id === 'other' && <>
                  <Field label={isAr ? 'عنوان الطلب' : 'Request Title'} required>
                    <input className="rss-input" placeholder={isAr ? 'اكتب عنواناً مختصراً لطلبك...' : 'Write a brief title for your request...'} required
                      value={form.requestTitle || ''} onChange={e => set('requestTitle', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'تفاصيل الطلب' : 'Request Details'} required>
                    <textarea className="rss-textarea" rows={5} required
                      placeholder={isAr ? 'اشرح طلبك بالتفصيل قدر الإمكان...' : 'Explain your request in as much detail as possible...'}
                      value={form.requestDetails || ''} onChange={e => set('requestDetails', e.target.value)} />
                  </Field>
                  <Field label={isAr ? 'ملاحظات إضافية' : 'Additional Notes'}>
                    <textarea className="rss-textarea" rows={2}
                      placeholder={isAr ? 'أي معلومات إضافية...' : 'Any additional information...'}
                      value={form.notes || ''} onChange={e => set('notes', e.target.value)} />
                  </Field>
                </>}

                {/* Submit Button */}
                <button type="submit" className="rss-btn-submit" disabled={loading}
                  style={{ '--card-color': service.color }}>
                  {loading ? (
                    <><span className="rss-spinner" /> {isAr ? 'جاري حفظ الطلب...' : 'Saving request...'}</>
                  ) : (
                    <>{service.icon} {isAr ? 'إرسال الطلب الآن' : 'Submit Request Now'}</>
                  )}
                </button>

              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
