import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import Offline from '../pages/Offline';

/**
 * GlobalOfflineScreen:
 * يراقب حالة الإنترنت بالجهاز/المتصفح مباشرة وبشكل فوري:
 * أول ما ينقطع النت، يستبدل الشاشة الحالية بشاشة رجل الكهف كاملة
 * وبمجرد عودة النت، تعود الصفحة لحالتها الطبيعية فوراً!
 */
const GlobalOfflineScreen = ({ children }) => {
    const { language } = useLanguage();
    const isAr = language === 'ar';
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (!isOnline) {
        return (
            <Offline 
                code={isAr ? "انقطع الاتصال" : "Offline"}
                title={isAr ? "يبدو أنك فقدت الاتصال بالإنترنت!" : "It looks like you lost your internet connection!"}
                subtitle={isAr ? "تعذر الوصول إلى الموقع، يرجى التحقق من اتصالك بالشبكة وإعادة المحاولة." : "Unable to reach the site. Please check your network connection and try again."}
                showHome={false}
            />
        );
    }

    return children;
};

export default GlobalOfflineScreen;
