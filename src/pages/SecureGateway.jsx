import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../config/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { signInStaff } from '../services/staffAuth';
import './SecureGateway.css';

const SecureGateway = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setIsLoading(true);
        setErrorMsg('');

        try {
            const user = await signInStaff(email, password);
            await setDoc(doc(db, 'staff_status', user.username), {
                online: true,
                lastSeen: Date.now(),
                lastLogin: Date.now(),
                username: user.username,
                nameAr: user.nameAr,
                nameEn: user.nameEn,
                role: user.role
            }, { merge: true });

            navigate(user.role === 'admin' ? '/halls/admin' : '/halls/coordinator');
        } catch (error) {
            console.error('Staff sign-in failed:', error);
            setErrorMsg(error.message === 'STAFF_ACCESS_NOT_CONFIGURED'
                ? 'هذا الحساب لا يملك صلاحية موظف مفعّلة.'
                : 'تعذر تسجيل الدخول. تحقق من بيانات الحساب أو إعداداته.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="sgw-root">
            <div className="sgw-orb sgw-orb-1" />
            <div className="sgw-orb sgw-orb-2" />
            <div className="sgw-orb sgw-orb-3" />
            <div className="sgw-card-wrapper">
                <div className="sgw-card">
                    <div className="sgw-header">
                        <div className="sgw-shield" aria-hidden="true">M</div>
                        <h1 className="sgw-title">دخول الموظفين</h1>
                    </div>
                    <form className="sgw-form" onSubmit={handleSubmit} autoComplete="on">
                        <div className="sgw-subtitle-hint">
                            سجّل الدخول بحساب Firebase المصرّح له
                        </div>
                        <div className="sgw-field">
                            <label className="sgw-label" htmlFor="staff-email">البريد الإلكتروني</label>
                            <div className="sgw-input-wrapper">
                                <input
                                    id="staff-email"
                                    type="email"
                                    className="sgw-input"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    autoComplete="username"
                                    required
                                    disabled={isLoading}
                                    dir="ltr"
                                />
                            </div>
                        </div>
                        <div className="sgw-field">
                            <label className="sgw-label" htmlFor="staff-password">كلمة المرور</label>
                            <div className="sgw-input-wrapper">
                                <input
                                    id="staff-password"
                                    type="password"
                                    className="sgw-input"
                                    value={password}
                                    onChange={(event) => setPassword(event.target.value)}
                                    autoComplete="current-password"
                                    required
                                    disabled={isLoading}
                                    dir="ltr"
                                />
                            </div>
                        </div>
                        {errorMsg && <div className="sgw-error" role="alert">{errorMsg}</div>}
                        <button
                            type="submit"
                            className={`sgw-submit-btn ${isLoading ? 'sgw-loading' : ''}`}
                            disabled={isLoading || !email || !password}
                        >
                            {isLoading ? <span className="sgw-spinner" /> : 'تسجيل الدخول'}
                        </button>
                        <button type="button" className="sgw-home-btn" onClick={() => navigate('/')}>
                            الذهاب إلى الموقع الرئيسي
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SecureGateway;
