import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { addDoc, collection, onSnapshot, query, serverTimestamp, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import { isDemoStaffUser, signOutStaff, watchStaffUser } from '../services/staffAuth';
import './HallStaffPortal.css';

const emptyForm = {
    code: '',
    nameAr: '',
    college: '',
    department: '',
    buildingAr: '',
    floorAr: '',
    type: 'lecture',
    directionsAr: '',
    notes: '',
};

const HallCoordinatorPortal = () => {
    const navigate = useNavigate();
    const [staffUser, setStaffUser] = useState(null);
    const [checkingUser, setCheckingUser] = useState(true);
    const [form, setForm] = useState(emptyForm);
    const [submissions, setSubmissions] = useState([]);
    const [saving, setSaving] = useState(false);

    useEffect(() => watchStaffUser((user) => {
        setStaffUser(user);
        setCheckingUser(false);
    }), []);

    useEffect(() => {
        if (!staffUser) return undefined;

        if (isDemoStaffUser(staffUser)) {
            try {
                setSubmissions(JSON.parse(localStorage.getItem('makanak_demo_hall_submissions_v1') || '[]'));
            } catch {
                setSubmissions([]);
            }
            return undefined;
        }

        const submissionsQuery = query(
            collection(db, 'hall_submissions'),
            where('submittedByUid', '==', staffUser.uid)
        );

        const unsubscribe = onSnapshot(submissionsQuery, (snapshot) => {
            setSubmissions(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
        }, (error) => {
            console.error('Failed to load hall submissions:', error);
            toast.error('تعذر تحميل سجلاتك');
        });

        return unsubscribe;
    }, [staffUser]);

    const updateField = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const submitHall = async (event) => {
        event.preventDefault();
        if (!staffUser) return;

        const requiredFields = ['code', 'nameAr', 'college', 'buildingAr', 'floorAr', 'directionsAr'];
        const missingField = requiredFields.find((field) => !String(form[field]).trim());
        if (missingField) {
            toast.error('أكمل الحقول المطلوبة قبل الإرسال');
            return;
        }

        setSaving(true);
        try {
            if (isDemoStaffUser(staffUser)) {
                const submission = {
                    id: `demo-${Date.now()}`,
                    ...form,
                    code: form.code.trim(),
                    status: 'pending',
                    submittedByUid: staffUser.uid,
                    submittedByName: staffUser.nameAr,
                    submittedByEmail: staffUser.email,
                    createdAt: Date.now(),
                };
                const nextSubmissions = [submission, ...submissions];
                localStorage.setItem('makanak_demo_hall_submissions_v1', JSON.stringify(nextSubmissions));
                setSubmissions(nextSubmissions);
                setForm(emptyForm);
                toast.success('تم إرسال القاعة للمراجعة (عرض تجريبي)');
                return;
            }

            await addDoc(collection(db, 'hall_submissions'), {
                ...form,
                code: form.code.trim(),
                status: 'pending',
                submittedByUid: staffUser.uid,
                submittedByName: staffUser.nameAr,
                submittedByEmail: staffUser.email,
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            });
            setForm(emptyForm);
            toast.success('تم إرسال القاعة للمراجعة');
        } catch (error) {
            console.error('Failed to submit hall:', error);
            toast.error('تعذر إرسال السجل');
        } finally {
            setSaving(false);
        }
    };

    const handleSignOut = async () => {
        await signOutStaff();
        navigate('/portal');
    };

    if (checkingUser) {
        return <div className="hall-staff-loading">جارٍ التحقق من الجلسة...</div>;
    }

    if (!staffUser) {
        navigate('/portal', { replace: true });
        return null;
    }

    if (staffUser.role !== 'coordinator' && staffUser.role !== 'admin') {
        navigate('/halls/admin', { replace: true });
        return null;
    }

    return (
        <main className="hall-staff-page" dir="rtl">
            <header className="hall-staff-header">
                <button type="button" className="hall-staff-brand" onClick={() => navigate('/')}>
                    <span>M</span>
                    <div>
                        <strong>مكانك الجامعي</strong>
                        <small>بوابة منسقي دليل القاعات</small>
                    </div>
                </button>
                <div className="hall-staff-account">
                    <div>
                        <strong>{staffUser.nameAr}</strong>
                        <span>{staffUser.role === 'admin' ? 'مشرف' : 'منسق ميداني'}</span>
                    </div>
                    <button type="button" onClick={handleSignOut}>تسجيل الخروج</button>
                </div>
            </header>

            <div className="hall-staff-content">
                <section className="hall-staff-hero">
                    <div>
                        <span>إدخال موثّق • مراجعة مشرف</span>
                        <h1>إضافة قاعات ومختبرات</h1>
                        <p>أدخل معلومات المكان بدقة. لن تظهر للسائقين والطلاب إلا بعد اعتماد المشرف.</p>
                    </div>
                    <div className="hall-staff-counter">
                        <strong>{submissions.filter((item) => item.status === 'pending').length}</strong>
                        <span>بانتظار الاعتماد</span>
                    </div>
                </section>

                <section className="hall-staff-layout">
                    <form className="hall-staff-form" onSubmit={submitHall}>
                        <h2>بيانات القاعة الجديدة</h2>

                        <div className="hall-staff-grid">
                            <label><span>رمز القاعة *</span><input name="code" value={form.code} onChange={updateField} placeholder="مثال: IT-104" required /></label>
                            <label><span>الكلية *</span><input name="college" value={form.college} onChange={updateField} placeholder="اسم الكلية" required /></label>
                            <label><span>القسم</span><input name="department" value={form.department} onChange={updateField} placeholder="القسم أو التخصص" /></label>
                            <label><span>نوع المكان *</span><select name="type" value={form.type} onChange={updateField}><option value="lecture">قاعة تدريس</option><option value="lab">مختبر</option><option value="hall">مدرج</option></select></label>

                            <label><span>اسم القاعة بالعربية *</span><input name="nameAr" value={form.nameAr} onChange={updateField} required /></label>
                            <label><span>المبنى بالعربية *</span><input name="buildingAr" value={form.buildingAr} onChange={updateField} required /></label>
                            <label><span>الطابق بالعربية *</span><input name="floorAr" value={form.floorAr} onChange={updateField} placeholder="الطابق الأول" required /></label>

                            <label className="hall-staff-full"><span>الاتجاهات بالعربية *</span><textarea name="directionsAr" value={form.directionsAr} onChange={updateField} rows="3" required /></label>
                            <label className="hall-staff-full"><span>ملاحظات إضافية</span><textarea name="notes" value={form.notes} onChange={updateField} rows="2" /></label>
                        </div>

                        <button type="submit" className="hall-staff-submit" disabled={saving}>
                            {saving ? 'جارٍ الإرسال...' : 'إرسال للمراجعة'}
                        </button>
                    </form>

                    <aside className="hall-staff-history">
                        <h2>سجلاتي</h2>
                        {submissions.length === 0 ? (
                            <div className="hall-staff-empty">لم ترسل أي قاعات بعد.</div>
                        ) : submissions.map((item) => (
                            <article key={item.id} className="hall-staff-record">
                                <div>
                                    <strong>{item.code}</strong>
                                    <span className={`hall-status ${item.status}`}>
                                        {item.status === 'approved' ? 'معتمدة' : item.status === 'rejected' ? 'مرفوضة' : 'قيد المراجعة'}
                                    </span>
                                </div>
                                <p>{item.nameAr || item.buildingAr}</p>
                                {item.reviewNote && <small>ملاحظة المراجع: {item.reviewNote}</small>}
                            </article>
                        ))}
                    </aside>
                </section>
            </div>
        </main>
    );
};

export default HallCoordinatorPortal;
