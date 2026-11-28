import React, { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import './NewsChannelBanner.css';

const NEWS_WHATSAPP_URL = 'https://chat.whatsapp.com/Jkjv6AZyuCf8n3QYntFCX4';
const BANNER_DURATION_MS = 3 * 60 * 1000;

const NewsChannelBanner = () => {
    const { language } = useLanguage();
    const isArabic = language === 'ar';
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => setIsVisible(false), BANNER_DURATION_MS);
        return () => window.clearTimeout(timeoutId);
    }, []);

    if (!isVisible) return null;

    return (
        <aside
            className="news-channel-banner"
            dir={isArabic ? 'rtl' : 'ltr'}
            aria-label={isArabic ? 'أخبار الجامعة والكلية' : 'University and college news'}
            aria-live="polite"
        >
            <span className="news-channel-banner-icon" aria-hidden="true">📢</span>
            <div className="news-channel-banner-copy">
                <h2>{isArabic ? 'أخبار الجامعة والكلية تهمك' : 'University and college news that matters'}</h2>
                <p>
                    {isArabic
                        ? 'ننشر هنا أهم الأخبار والإعلانات التي تهمك حول الجامعة والكلية.'
                        : 'Important university and college news and announcements are shared here.'}
                </p>
            </div>
            <button
                type="button"
                className="news-channel-banner-close"
                onClick={() => setIsVisible(false)}
                aria-label={isArabic ? 'إغلاق الإعلان' : 'Close announcement'}
            >
                ×
            </button>
            <a
                className="news-channel-banner-link"
                href={NEWS_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                <span aria-hidden="true">💬</span>
                {isArabic ? 'انضم إلى مجموعة واتساب' : 'Join the WhatsApp group'}
            </a>
        </aside>
    );
};

export default NewsChannelBanner;
