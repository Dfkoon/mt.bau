import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import './PageBreadcrumbs.css';

const pageTitleKeys = {
    '/': 'nav.home',
    '/materials': 'nav.materials',
    '/lessons': 'nav.lessons',
    '/plans': 'nav.plans',
    '/quiz': 'nav.quiz',
    '/calendar': 'nav.calendar',
    '/grading': 'nav.grading',
    '/exchange': 'nav.exchange',
    '/exchange-admin': 'nav.exchange',
    '/news': 'nav.updates',
    '/faq': 'nav.faq',
    '/about': 'nav.about',
    '/legal': 'nav.legal',
    '/watcher': 'nav.watcher',
};

const homeSectionTitleKeys = {
    'lemon-chat': 'nav.nashmi',
    events: 'nav.events',
    'weekly-tip': 'nav.tip',
    projects: 'nav.projects',
    services: 'nav.services',
    'testimonials-section': 'nav.testimonials',
    suggestions: 'nav.contact',
};

const PageBreadcrumbs = () => {
    const location = useLocation();
    const { t, language } = useLanguage();
    const isAr = language === 'ar';
    const sectionId = location.hash.replace(/^#/, '');
    const sectionTitleKey = location.pathname === '/' ? homeSectionTitleKeys[sectionId] : null;
    const titleKey = sectionTitleKey
        || pageTitleKeys[location.pathname]
        || (location.pathname.startsWith('/lessons/') ? 'nav.lessons' : null)
        || (location.pathname.startsWith('/quiz/') ? 'nav.quiz' : 'page.notFound');
    const isHome = titleKey === 'nav.home';

    return (
        <nav className="page-breadcrumbs" aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'}>
            <ol>
                <li>
                    <Link to="/">{t('nav.home')}</Link>
                </li>
                {!isHome && (
                    <>
                        <li className="page-breadcrumbs-separator" aria-hidden="true">/</li>
                        <li aria-current="page">{t(titleKey)}</li>
                    </>
                )}
            </ol>
        </nav>
    );
};

export default PageBreadcrumbs;
