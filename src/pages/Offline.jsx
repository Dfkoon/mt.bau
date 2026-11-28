import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './Offline.css';
import cavemanGif from '../assets/caveman_404.gif';

const Offline = ({ code = "404", title, subtitle, showHome = true }) => {
    const { language } = useLanguage();
    const isAr = language === 'ar';
    const [dots, setDots] = useState('');
    const [isRetrying, setIsRetrying] = useState(false);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnlineStatus = () => setIsOnline(navigator.onLine);
        window.addEventListener('online', handleOnlineStatus);
        window.addEventListener('offline', handleOnlineStatus);
        return () => {
            window.removeEventListener('online', handleOnlineStatus);
            window.removeEventListener('offline', handleOnlineStatus);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setDots(d => d.length >= 3 ? '' : d + '.');
        }, 500);
        return () => clearInterval(interval);
    }, []);

    const handleRetry = () => {
        setIsRetrying(true);
        setTimeout(() => {
            if (navigator.onLine) {
                window.location.reload();
            } else {
                setIsRetrying(false);
            }
        }, 1500);
    };

    const handleGoHome = () => {
        window.location.hash = '#/';
    };

    const displayCode = !isOnline ? (isAr ? "انقطع الاتصال" : "Offline") : code;
    const defaultTitle = !isOnline 
        ? (isAr ? "يبدو أنك فقدت الاتصال بالإنترنت!" : "It looks like you lost your internet connection!")
        : (code === "404"
            ? (isAr ? "عذراً، الصفحة غير موجودة!" : "Sorry, Page Not Found!")
            : (isAr ? "حدث خطأ غير متوقع" : "An unexpected error occurred"));
    
    const defaultSubtitle = !isOnline
        ? (isAr ? `يرجى التحقق من اتصالك بالشبكة وإعادة المحاولة${dots}` : `Please check your network connection and try again${dots}`)
        : (isAr ? "الصفحة التي تبحث عنها غير متوفرة حالياً أو تم نقلها." : "The page you are looking for is currently unavailable or has been moved.");

    return (
        <section className="page_404" dir={isAr ? "rtl" : "ltr"}>
            <div className="container_404">
                <div className="row_404">
                    <div className="col_404">
                        
                        <div className="card_404">
                            <h1 className="code_title">{displayCode}</h1>
                            
                            <div 
                                className="four_zero_four_bg"
                                style={{ backgroundImage: `url(${cavemanGif})` }}
                            >
                            </div>

                            <div className="content_box_404">
                                <h3 className="h2">
                                    {title || defaultTitle}
                                </h3>

                                <p>{subtitle || defaultSubtitle}</p>

                                <div className="actions_404">
                                    <button 
                                        type="button" 
                                        onClick={handleRetry} 
                                        className="link_404"
                                        disabled={isRetrying}
                                    >
                                        {isRetrying
                                            ? (isAr ? "جاري إعادة التحميل..." : "Reloading...")
                                            : (isAr ? "إعادة تحميل الصفحة 🔄" : "Reload Page 🔄")}
                                    </button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Offline;
