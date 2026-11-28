import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { logPageView } from '../services/analyticsService';

const PageTitleUpdater = () => {
    const location = useLocation();
    const { t, language } = useLanguage();

    useEffect(() => {
        const path = location.pathname;
        let titleKey = 'nav.home'; // Default to home

        // Map paths to translation keys
        if (path === '/') titleKey = 'nav.home';
        else if (path === '/materials') titleKey = 'nav.materials';
        else if (path === '/lessons' || path.startsWith('/lessons/')) titleKey = 'nav.lessons';
        else if (path === '/plans') titleKey = 'nav.plans';
        else if (path.startsWith('/quiz')) titleKey = 'nav.quiz';
        else if (path === '/calendar') titleKey = 'nav.calendar';
        else if (path === '/grading') titleKey = 'nav.grading';
        else if (path === '/exchange' || path === '/exchange-admin') titleKey = 'nav.exchange';
        else if (path === '/news') titleKey = 'nav.updates';
        else if (path === '/faq') titleKey = 'nav.faq';
        else if (path === '/about') titleKey = 'nav.about';
        else if (path === '/legal') titleKey = 'nav.legal';
        else if (path === '/watcher') titleKey = 'nav.watcher';

        const pageTitle = t(titleKey);
        const siteName = language === 'ar' ? 'مكانك الجامعي' : 'Makanak Al-Jami\'i';

        document.title = `${pageTitle} | ${siteName}`;

        // Log this page visit to Firestore for analytics (skip admin dashboard itself)
        const isAdminRoute = path.startsWith('/admin-dashboard')
            || path === '/admin'
            || location.hash.startsWith('#/admin');
        if (!isAdminRoute) {
            logPageView(path, { type: 'visit' });
        }
    }, [location, language, t]);

    return null;
};

export default PageTitleUpdater;
