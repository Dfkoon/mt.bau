import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { submitTestimonial } from '../services/testimonialsService';
import './TestimonialForm.css';

const TestimonialForm = () => {
    const { t, language } = useLanguage();
    const [formData, setFormData] = useState({
        author: '',
        gender: 'male', // default
        major: '',
        quote: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        setSubmitStatus(null);

        try {
            // Select Flork avatar based on gender from the newly renamed set
            let avatarPath = '/assets/avatars/flork_cool.png';
            if (formData.gender === 'male') {
                const maleAvatars = [
                    '/assets/avatars/flork_cool.png', 
                    '/assets/avatars/flork_cool_v2.png',
                    '/assets/avatars/flork_crying.png'
                ];
                avatarPath = maleAvatars[Math.floor(Math.random() * maleAvatars.length)];
            } else if (formData.gender === 'female') {
                const femaleAvatars = [
                    '/assets/avatars/flork_heart.png', 
                    '/assets/avatars/flork_female_grad.png',
                    '/assets/avatars/flork_female_cool.png'
                ];
                avatarPath = femaleAvatars[Math.floor(Math.random() * femaleAvatars.length)];
            }
            
            // Set a timeout for the submission
            const submissionPromise = submitTestimonial({
                ...formData,
                role: formData.gender === 'other'
                    ? formData.major.trim()
                    : language === 'ar'
                        ? (formData.gender === 'male' ? 'طالب' : 'طالبة')
                        : (formData.gender === 'male' ? 'Male Student' : 'Female Student'),
                language: language,
                avatar: avatarPath,
            });

            // Competition with a timeout
            const timeoutPromise = new Promise((_, reject) => 
                setTimeout(() => reject(new Error('Timeout')), 10000)
            );

            const result = await Promise.race([submissionPromise, timeoutPromise]);

            if (result.success) {
                setSubmitStatus('success');
                setFormData({ author: '', gender: 'male', major: '', quote: '' });
                // No need to wait for approved:true manually since we enabled auto-approval in service
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('Submission failed:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
            setTimeout(() => setSubmitStatus(null), 5000);
        }
    };

    return (
        <div className="testimonial-form-container">
            <motion.div
                className="testimonial-form-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h3 className="form-title">
                    💭 {language === 'ar' ? 'شاركنا رأيك القيّم' : 'Share Your Valuable Opinion'}
                </h3>
                <p className="form-subtitle">
                    {language === 'ar'
                        ? 'أبرنا عن تجربتك مع الموقع'
                        : 'Tell us about your experience with the website'}
                </p>

                {submitStatus === 'success' && (
                    <motion.div
                        className="success-message"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        ✅ {language === 'ar' ? 'شكراً لك! رأيك قيد المراجع وسيظهر قريباً' : 'Thank you! Your review is pending approval'}
                    </motion.div>
                )}

                {submitStatus === 'error' && (
                    <motion.div
                        className="error-message"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                    >
                        ❌ {language === 'ar' ? 'حدث خطأ، يرجى المحاولة مرة أخرى' : 'An error occurred, please try again'}
                    </motion.div>
                )}

                <form onSubmit={handleSubmit} className="testimonial-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="author">
                                {language === 'ar' ? 'الاسم من مقطعين' : 'Name (Two Parts)'} *
                            </label>
                            <input
                                type="text"
                                id="author"
                                name="author"
                                value={formData.author}
                                onChange={handleChange}
                                required
                                placeholder={language === 'ar' ? 'أحمد محمود' : 'Ahmad Mahmoud'}
                            />
                        </div>

                        <div className="form-group">
                            <label>{language === 'ar' ? 'الصفة' : 'I am'} *</label>
                            <div className="gender-toggle" role="group" aria-label={language === 'ar' ? 'اختر صفتك' : 'Choose your role'}>
                                <button
                                    type="button"
                                    className={formData.gender === 'male' ? 'active' : ''}
                                    onClick={() => setFormData({ ...formData, gender: 'male' })}
                                    aria-pressed={formData.gender === 'male'}
                                >
                                    {language === 'ar' ? 'طالب' : 'Male Student'}
                                </button>
                                <button
                                    type="button"
                                    className={formData.gender === 'female' ? 'active' : ''}
                                    onClick={() => setFormData({ ...formData, gender: 'female' })}
                                    aria-pressed={formData.gender === 'female'}
                                >
                                    {language === 'ar' ? 'طالبة' : 'Female Student'}
                                </button>
                                <button
                                    type="button"
                                    className={formData.gender === 'other' ? 'active' : ''}
                                    onClick={() => setFormData({ ...formData, gender: 'other' })}
                                    aria-pressed={formData.gender === 'other'}
                                >
                                    {language === 'ar' ? 'غير ذلك' : 'Other'}
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group full-width">
                            <label htmlFor="major">
                                {formData.gender === 'other'
                                    ? (language === 'ar' ? 'المسمى أو الصفة' : 'Occupation or role')
                                    : (language === 'ar' ? 'التخصص' : 'Major')} *
                            </label>
                            <input
                                type="text"
                                id="major"
                                name="major"
                                value={formData.major}
                                onChange={handleChange}
                                required
                                placeholder={formData.gender === 'other'
                                    ? (language === 'ar' ? 'مثال: دكتور، مهندس، مبرمج' : 'e.g. Doctor, Engineer, Programmer')
                                    : (language === 'ar' ? 'علوم الحاسوب' : 'Computer Science')}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="quote">
                            {language === 'ar' ? 'رأيك' : 'Your Review'} *
                        </label>
                        <textarea
                            id="quote"
                            name="quote"
                            value={formData.quote}
                            onChange={handleChange}
                            required
                            rows="4"
                            placeholder={language === 'ar'
                                ? 'شاركنا تجربتك مع الموقع...'
                                : 'Share your experience with the website...'}
                        />
                    </div>

                    <button type="submit" className="submit-btn" disabled={isSubmitting}>
                        {isSubmitting
                            ? (language === 'ar' ? 'جاري الإرسال...' : 'Submitting...')
                            : (language === 'ar' ? 'إرسال الرأي' : 'Submit Review')}
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

export default TestimonialForm;
