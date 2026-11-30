import * as React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import ScrollToTop from './components/ScrollToTop';
import { Toaster } from 'react-hot-toast';
const lazyWithTimeout = (loader) => React.lazy(() => new Promise((resolve, reject) => {
  const timeoutId = window.setTimeout(() => reject(new Error('Page load timed out')), 20000);
  loader().then(
    (module) => {
      window.clearTimeout(timeoutId);
      resolve(module);
    },
    (error) => {
      window.clearTimeout(timeoutId);
      reject(error);
    }
  );
}));

const HeroSection = lazyWithTimeout(() => import('./sections/HeroSection'));
const AnnouncementMarquee = lazyWithTimeout(() => import('./components/AnnouncementMarquee'));
const LemonChat = lazyWithTimeout(() => import('./sections/LemonChat'));
const UpcomingEvents = lazyWithTimeout(() => import('./sections/UpcomingEvents'));
const ProjectsSection = lazyWithTimeout(() => import('./sections/ProjectsSection'));
const ServicesSection = lazyWithTimeout(() => import('./sections/ServicesSection'));
const RequestServicesSection = lazyWithTimeout(() => import('./sections/RequestServicesSection'));
const UsefulSitesSection = lazyWithTimeout(() => import('./sections/UsefulSitesSection'));
const WeeklyTip = lazyWithTimeout(() => import('./sections/WeeklyTip'));
const Testimonials = lazyWithTimeout(() => import('./sections/Testimonials'));
const SuggestionsSection = lazyWithTimeout(() => import('./sections/SuggestionsSection'));
const GraduationPromo = lazyWithTimeout(() => import('./sections/GraduationPromo'));
const Footer = lazyWithTimeout(() => import('./components/Footer'));
import PageTitleUpdater from './components/PageTitleUpdater';
import PageBreadcrumbs from './components/PageBreadcrumbs';
import NewsChannelBanner from './components/NewsChannelBanner';
import OfflineBanner from './components/OfflineBanner';
import GlobalOfflineScreen from './components/GlobalOfflineScreen';
const Offline = lazyWithTimeout(() => import('./pages/Offline'));

const StudyMaterials = lazyWithTimeout(() => import('./pages/StudyMaterials'));
const StudyLessons = React.lazy(() => import('./pages/StudyLessons'));
const HallAdminPortal = lazyWithTimeout(() => import('./pages/HallAdminPortal'));
const HallCoordinatorPortal = lazyWithTimeout(() => import('./pages/HallCoordinatorPortal'));
const AcademicPlans = lazyWithTimeout(() => import('./pages/AcademicPlans'));
const Quiz = lazyWithTimeout(() => import('./pages/Quiz'));
const AcademicCalendar = lazyWithTimeout(() => import('./pages/AcademicCalendar'));
const GradingSystem = lazyWithTimeout(() => import('./pages/GradingSystem'));
const MaterialExchange = lazyWithTimeout(() => import('./pages/MaterialExchange'));
const SecureGateway = lazyWithTimeout(() => import('./pages/SecureGateway'));
const FAQ = lazyWithTimeout(() => import('./pages/FAQ'));
const AboutUs = lazyWithTimeout(() => import('./pages/AboutUs'));
const Legal = lazyWithTimeout(() => import('./pages/Legal'));
import './index.css';
import './responsive-layout.css';
import { doc, getDoc } from 'firebase/firestore';
import { db } from './config/firebase';

import CookieConsent from './components/CookieConsent';
import SplashScreen from './components/SplashScreen';
import { useLanguage } from './contexts/LanguageContext';

const ReportModal = lazyWithTimeout(() => import('./components/ReportModal'));
import StudyProgressTracker from './components/StudyProgressTracker';
import ReadingProgressBar from './components/ReadingProgressBar';
import DailyMotivation from './components/DailyMotivation';
import BackToTopBtn from './components/BackToTopBtn';
import KeyboardShortcutsHelp from './components/KeyboardShortcutsHelp';
import NoticeBoard from './components/NoticeBoard';

const PageLoadingScreen = ({ isAr }) => {
  const [isVisible, setIsVisible] = React.useState(false);

  React.useEffect(() => {
    const timerId = window.setTimeout(() => setIsVisible(true), 300);
    return () => window.clearTimeout(timerId);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="page-loading-screen" dir={isAr ? 'rtl' : 'ltr'} role="status" aria-live="polite" aria-busy="true">
      <div className="page-loading-inner">
        <div className="page-loading-spinner" aria-hidden="true">
          <div className="spinner-ring"></div>
          <div className="spinner-ring spinner-ring-2"></div>
        </div>
        <p className="page-loading-text">{isAr ? 'جاري تحميل الصفحة...' : 'Loading page...'}</p>
      </div>
    </div>
  );
};

class PageLoadErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error('Failed to load page:', error);
  }

  render() {
    if (this.state.hasError) {
      const { isAr } = this.props;
      return (
        <div className="page-load-error-screen" dir={isAr ? 'rtl' : 'ltr'} role="alert" aria-live="assertive">
          <div className="page-load-error-card">
            <h1>{isAr ? 'تعذر تحميل الصفحة' : 'The page could not be loaded'}</h1>
            <p>
              {isAr
                ? 'حدث خطأ أثناء تحميل الصفحة. تحقق من اتصالك ثم أعد المحاولة.'
                : 'Something went wrong while loading this page. Check your connection, then try again.'}
            </p>
            <button type="button" onClick={() => window.location.reload()}>
              {isAr ? 'إعادة المحاولة' : 'Try again'}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const PageLoadBoundary = ({ children, isAr }) => {
  const { pathname } = useLocation();

  return (
    <PageLoadErrorBoundary key={pathname} isAr={isAr}>
      {children}
    </PageLoadErrorBoundary>
  );
};

const HomePage = () => {
  const location = useLocation();
  React.useEffect(() => {
    // Handle manual scroll state
    if (location.state?.scrollToReviews) {
      const section = document.getElementById('testimonials-section');
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }

    // Handle hash fragments (e.g., #/#lemon-chat)
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }
    }
  }, [location]);

  return (
    <>
      <HeroSection />
      <AnnouncementMarquee />
      <NewsChannelBanner />

      <LemonChat />
      <UpcomingEvents />
      <GraduationPromo />
      {/* <NewsSection /> */}
      <WeeklyTip />
      <ProjectsSection />
      <ServicesSection />
      <RequestServicesSection />
      <UsefulSitesSection />
      <div id="testimonials-section">
        <Testimonials />
      </div>
      <SuggestionsSection />
    </>
  );
};


const StudyProgressSection = () => (
  <div style={{ padding: '0 16px' }}>
    <StudyProgressTracker />
  </div>
);

const MaintenanceScreen = ({ message }) => {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: '24px', background: '#f8fafc', direction: isAr ? 'rtl' : 'ltr' }}>
      <div style={{ width: 'min(100%, 620px)', padding: '40px 32px', textAlign: 'center', background: '#fff', border: '1px solid #fde68a', borderRadius: '20px', boxShadow: '0 18px 50px rgba(15, 23, 42, 0.10)' }}>
        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚧</div>
        <h1 style={{ margin: '0 0 12px', color: '#172033', fontSize: 'clamp(24px, 5vw, 34px)' }}>{isAr ? 'الموقع تحت الصيانة' : 'Site Under Maintenance'}</h1>
        <p style={{ margin: 0, color: '#64748b', fontSize: '16px', lineHeight: 1.8 }}>{message || (isAr ? 'المنصة تحت الصيانة، نعود قريباً!' : 'The platform is currently under maintenance. We will be back soon!')}</p>
      </div>
    </div>
  );
};

const LegacyAdminRedirect = () => {
  React.useEffect(() => {
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
    const adminPath = `${basePath}/admin`;

    if (window.location.pathname.replace(/\/$/, '') === adminPath && !window.location.hash) {
      window.location.replace(`${basePath}/#/admin`);
    }
  }, []);

  return null;
};


function App() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [maintenanceMode, setMaintenanceMode] = React.useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = React.useState('');

  // Splash screen disabled
  const [showSplash] = React.useState(false);
  const handleSplashFinish = React.useCallback(() => { }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  React.useEffect(() => {
    const loadSettings = async () => {
      try {
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Settings timeout')), 5000);
        });
        const settingsDoc = await Promise.race([
          getDoc(doc(db, 'site_settings', 'public')),
          timeoutPromise,
        ]);
        if (settingsDoc.exists()) {
          const data = settingsDoc.data();
          setMaintenanceMode(data.maintenance_mode === true);
          setMaintenanceMessage(data.maintenance_message || '');
        }
      } catch (err) {
        console.warn('Failed to load site settings:', err);
      }
    };

    loadSettings();
  }, []);

  return (
    <>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      <LegacyAdminRedirect />
      <Router>
        <ScrollToTop />
        <PageTitleUpdater />
        <Toaster
          position="top-center"
          reverseOrder={false}
          containerStyle={{
            zIndex: 99999, // Ensure it's above everything including navbar
          }}
          toastOptions={{
            style: {
              zIndex: 99999,
            },
          }}
        />
        <PageLoadBoundary isAr={isAr}>
          <React.Suspense fallback={<PageLoadingScreen isAr={isAr} />}>
            <Routes>
            {/* Standalone report page - no navbar/footer */}
            <Route path="/report" element={<ReportModal />} />

            {/* 🔒 Isolated coordinator gateway - completely hidden from site, no navbar/footer/sidebar */}
            <Route path="/portal" element={<SecureGateway />} />
            <Route path="/halls/admin" element={<HallAdminPortal />} />
            <Route path="/halls/coordinator" element={<HallCoordinatorPortal />} />

            {/* 📡 Offline fallback page */}
            <Route path="/offline" element={<Offline />} />

            {/* All other pages wrapped in site layout */}
            <Route path="*" element={
              <GlobalOfflineScreen>
                <div className="app-container">
                  {maintenanceMode ? <MaintenanceScreen message={maintenanceMessage} /> : <>
                    <Navbar toggleSidebar={toggleSidebar} />
                    <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

                    <CookieConsent />
                    <PageBreadcrumbs />

                    <main className="site-responsive-main">
                      <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/materials" element={<StudyMaterials />} />
                        <Route path="/lessons" element={<StudyLessons />} />
                        <Route path="/lessons/:categoryId/:courseId" element={<StudyLessons />} />
                        <Route path="/plans" element={<AcademicPlans />} />
                        <Route path="/quiz" element={<Quiz />} />
                        <Route path="/quiz/:quizId" element={<Quiz />} />
                        <Route path="/calendar" element={<AcademicCalendar />} />
                        <Route path="/grading" element={<GradingSystem />} />
                        <Route path="/exchange" element={<MaterialExchange />} />


                        <Route path="/faq" element={<FAQ />} />
                        <Route path="/about" element={<AboutUs />} />

                        <Route path="/legal" element={<Legal />} />

                        {/* 404 Page Not Found */}
                        <Route path="*" element={<Offline code="404" />} />
                      </Routes>
                    </main>

                    {/* Back to top button */}
                    <BackToTopBtn />
                    {/* Keyboard shortcuts help modal (press ?) */}
                    <KeyboardShortcutsHelp />
                    {/* Reading scroll progress bar */}
                    <ReadingProgressBar />
                    {/* Admin notice board (Firebase-driven) */}
                    <NoticeBoard />
                    <Footer />
                  </>}
                </div>
              </GlobalOfflineScreen>
            } />
            </Routes>
          </React.Suspense>
        </PageLoadBoundary>

      </Router>
    </>
  );
}

export default App;
