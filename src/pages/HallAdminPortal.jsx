import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
    collection,
    doc,
    onSnapshot,
    serverTimestamp,
    updateDoc,
    writeBatch,
} from 'firebase/firestore';
import { db } from '../config/firebase';
import { signOutStaff, watchStaffUser } from '../services/staffAuth';
import './HallStaffPortal.css';

const HallAdminPortal = () => {
    const navigate = useNavigate();
    const [staffUser, setStaffUser] = useState(null);
    const [checkingUser, setCheckingUser] = useState(true);
    const [submissions, setSubmissions] = useState([]);
    const [filter, setFilter] = useState('pending');
    const [reviewNote, setReviewNote] = useState({});
    const [processingId, setProcessingId] = useState('');

    useEffect(() => watchStaffUser((user) => {
        setStaffUser(user);
        setCheckingUser(false);
    }), []);

    useEffect(() => {
        if (staffUser?.role !== 'admin') return undefined;
        const unsubscribe = onSnapshot(collection(db, 'hall_submissions'), (snapshot) => {
            setSubmissions(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
        }, (error) => {
            console.error('Failed to load hall submissions:', error);
            toast.error('تعذر تحميل الطلبات');
        });
        return unsubscribe;
    }, [staffUser]);

    const approveHall = async (submission) => {
        setProcessingId(submission.id);
        try {
            const batch = writeBatch(db);
            batch.set(doc(db, 'hall_locations', submission.id), {
                ...submission,
                status: 'approved',
                publishedAt: serverTimestamp(),
                reviewedByUid: staffUser.uid,
                reviewedByName: staffUser.nameAr,
                reviewNote: reviewNote[submission.id] || '',
            });

            batch.update(doc(db, 'hall_submissions', submission.id), {
                status: 'approved',
                reviewedByUid: staffUser.uid,
                reviewedByName: staffUser.nameAr,
                reviewNote: reviewNote[submission.id] || '',
                reviewedAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            });
            await batch.commit();
            toast.success(`تم اعتماد ${submission.code}`);
        } catch (error) {
            console.error('Failed to approve hall:', error);
            toast.error('تعذر اعتماد القاعة');
        } finally {
            setProcessingId('');
        }
    };

    const rejectHall = async (submission) => {
        setProcessingId(submission.id);
        try {
            await updateDoc(doc(db, 'hall_submissions', submission.id), {
                status: 'rejected',
                reviewedByUid: staffUser.uid,
                reviewedByName: staffUser.nameAr,
                reviewNote: reviewNote[submission.id] || '',
                reviewedAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            });
            toast.success(`تم رفض ${submission.code}`);
        } catch (error) {
            console.error('Failed to reject hall:', error);
            toast.error('تعذر رفض القاعة');
        } finally {
            setProcessingId('');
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

    if (staffUser.role !== 'admin') {
        navigate('/halls/coordinator', { replace: true });
        return null;
    }

    const filteredSubmissions = submissions
        .filter((item) => filter === 'all' || item.status === filter)
        .sort((a, b) => {
            const aTime = a.createdAt?.toMillis?.() || 0;
            const bTime = b.createdAt?.toMillis?.() || 0;
            return bTime - aTime;
        });

    return (
        <main className="hall-staff-page" dir="rtl">
            <header className="hall-staff-header">
                <button type="button" className="hall-staff-brand" onClick={() => navigate('/')}>
                    <span>M</span>
                    <div>
                        <strong>مكانك الجامعي</strong>
                        <small>بوابة اعتماد دليل القاعات</small>
                    </div>
                </button>
                <div className="hall-staff-account">
                    <div>
                        <strong>{staffUser.nameAr}</strong>
                        <span>مشرف نظام القاعات</span>
                    </div>
                    <button type="button" onClick={handleSignOut}>تسجيل الخروج</button>
                </div>
            </header>

            <div className="hall-staff-content">
                <section className="hall-staff-hero hall-admin-hero">
                    <div>
                        <span>اعتماد قبل النشر</span>
                        <h1>مراجعة بيانات القاعات</h1>
                        <p>راجع التفاصيل، ثم اعتمد السجل ليظهر للطلاب أو ارفعه للتعديل.</p>
                    </div>
                    <div className="hall-admin-stats">
                        <div><strong>{submissions.filter((item) => item.status === 'pending').length}</strong><span>معلّق</span></div>
                        <div><strong>{submissions.filter((item) => item.status === 'approved').length}</strong><span>معتمد</span></div>
                        <div><strong>{submissions.filter((item) => item.status === 'rejected').length}</strong><span>مرفوض</span></div>
                    </div>
                </section>

                <section className="hall-admin-panel">
                    <div className="hall-admin-toolbar">
                        <h2>طلبات الإدخال</h2>
                        <div className="hall-admin-filters">
                            {[
                                ['pending', 'بانتظار الاعتماد'],
                                ['approved', 'معتمدة'],
                                ['rejected', 'مرفوضة'],
                                ['all', 'الكل'],
                            ].map(([value, label]) => (
                                <button type="button" key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {filteredSubmissions.length === 0 ? (
                        <div className="hall-staff-empty hall-admin-empty">لا توجد طلبات في هذه الحالة.</div>
                    ) : (
                        <div className="hall-admin-list">
                            {filteredSubmissions.map((item) => (
                                <article className="hall-admin-card" key={item.id}>
                                    <div className="hall-admin-card-heading">
                                        <div>
                                            <span className="hall-admin-code">{item.code}</span>
                                            <h3>{item.nameAr || item.buildingAr}</h3>
                                        </div>
                                        <span className={`hall-status ${item.status}`}>
                                            {item.status === 'approved' ? 'معتمدة' : item.status === 'rejected' ? 'مرفوضة' : 'قيد المراجعة'}
                                        </span>
                                    </div>

                                    <dl className="hall-admin-details">
                                        <div><dt>الكلية</dt><dd>{item.college}</dd></div>
                                        <div><dt>القسم</dt><dd>{item.department || '-'}</dd></div>
                                        <div><dt>المبنى</dt><dd>{item.buildingAr}</dd></div>
                                        <div><dt>الطابق</dt><dd>{item.floorAr}</dd></div>
                                        <div><dt>المنسق</dt><dd>{item.submittedByName}</dd></div>
                                        <div><dt>النوع</dt><dd>{item.type === 'lab' ? 'مختبر' : item.type === 'hall' ? 'مدرج' : 'قاعة تدريس'}</dd></div>
                                    </dl>

                                    <div className="hall-admin-directions">
                                        <strong>الاتجاهات:</strong>
                                        <p>{item.directionsAr}</p>
                                    </div>

                                    {item.status === 'pending' && (
                                        <div className="hall-admin-actions">
                                            <label>
                                                <span>ملاحظة للمراجع أو سبب الرفض</span>
                                                <textarea
                                                    value={reviewNote[item.id] || ''}
                                                    onChange={(event) => setReviewNote((current) => ({
                                                        ...current,
                                                        [item.id]: event.target.value,
                                                    }))}
                                                    rows="2"
                                                />
                                            </label>
                                            <div>
                                                <button type="button" className="hall-admin-reject" disabled={processingId === item.id} onClick={() => rejectHall(item)}>
                                                    رفض
                                                </button>
                                                <button type="button" className="hall-admin-approve" disabled={processingId === item.id} onClick={() => approveHall(item)}>
                                                    اعتماد ونشر
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
};

export default HallAdminPortal;
