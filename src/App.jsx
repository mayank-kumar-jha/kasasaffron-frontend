import React, { useState, useEffect, useLayoutEffect, useRef, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigationType, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AdminProvider, useAdmin } from './context/AdminContext';
import { trackPageView } from './utils/metaPixel';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navType = useNavigationType();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      sessionStorage.setItem(`scroll_${window.location.pathname}`, window.scrollY.toString());
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => { window.removeEventListener('scroll', handleScroll); };
  }, []);

  useLayoutEffect(() => {
    const prevPath = window.location.pathname;
    return () => { sessionStorage.setItem(`scroll_${prevPath}`, window.scrollY.toString()); };
  }, [pathname]);

  useLayoutEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return () => clearTimeout(timer);
    }

    let targetScroll = 0;
    if (navType === 'POP') {
      const saved = sessionStorage.getItem(`scroll_${pathname}`);
      if (saved) targetScroll = parseInt(saved, 10);
    } else {
      sessionStorage.setItem(`scroll_${pathname}`, '0');
    }
    
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, targetScroll);
    document.documentElement.scrollTo(0, targetScroll);
    document.body.scrollTo(0, targetScroll);
    
    const timer = setTimeout(() => {
      window.scrollTo(0, targetScroll);
      document.documentElement.scrollTo(0, targetScroll);
      document.body.scrollTo(0, targetScroll);
      document.documentElement.style.scrollBehavior = 'smooth';
    }, 60);
    
    return () => clearTimeout(timer);
  }, [pathname, hash, navType]);

  return null;
}

class GlobalErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, errorInfo) {
    console.error("Caught error:", error);
    // If it's a chunk load error (Vercel deploy happened), force a page reload to get new JS chunks
    if (error.name === 'ChunkLoadError' || error.message.includes('dynamically imported module') || error.message.includes('Failed to fetch dynamically imported module')) {
      window.location.reload();
    }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-screen bg-[#140003] flex items-center justify-center text-[#E6C587] font-serif p-6 text-center">
          <div>
            <h2 className="text-2xl mb-4" style={{ fontFamily: "'Cinzel', serif" }}>Updating Kasa Saffron...</h2>
            <p className="text-white/60 mb-6 font-sans text-sm">We just published a new update. Please refresh the page to continue.</p>
            <button onClick={() => window.location.reload()} className="px-6 py-2 border border-[#E6C587]/40 rounded-full hover:bg-[#E6C587] hover:text-[#140003] transition-colors font-sans text-xs font-bold uppercase tracking-widest">
              Refresh Now
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

import Preloader from './Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminLayout from './admin/AdminLayout';

const Home = React.lazy(() => import('./Home'));
const Flavours = React.lazy(() => import('./Flavours'));
const FlavourDetail = React.lazy(() => import('./FlavourDetail'));
const Gallery = React.lazy(() => import('./Gallery'));
const B2b = React.lazy(() => import('./B2b'));
const Signup = React.lazy(() => import('./Signup'));
const Checkout = React.lazy(() => import('./Checkout'));
const UpcomingEvents = React.lazy(() => import('./UpcomingEvents'));
const NotFound = React.lazy(() => import('./NotFound'));

// Admin pages
const AdminLogin = React.lazy(() => import('./admin/AdminLogin'));
const Dashboard = React.lazy(() => import('./admin/Dashboard'));
const EventsEditor = React.lazy(() => import('./admin/EventsEditor'));
const FlavoursEditor = React.lazy(() => import('./admin/FlavoursEditor'));
const GalleryEditor = React.lazy(() => import('./admin/GalleryEditor'));
const AboutEditor = React.lazy(() => import('./admin/AboutEditor'));
const BroadcastEditor = React.lazy(() => import('./admin/BroadcastEditor'));
const AdminSettings = React.lazy(() => import('./admin/AdminSettings'));
const CoinsEditor = React.lazy(() => import('./admin/CoinsEditor'));

const LiveSheets = React.lazy(() => import('./admin/LiveSheets'));

import './index.css';
import './App.css';
import './horeca.css';

import SkeletonPage from './components/SkeletonPage';
import GoogleTranslator from './components/GoogleTranslator';
import ChristmasSnow from './components/ChristmasSnow';

const AdminSkeleton = () => (
  <div className="w-full min-h-screen bg-[#0a0001] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-[#E6C587]/30 border-t-[#E6C587] rounded-full animate-spin"></div>
  </div>
);

function AdminSection() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
        <Route path="/admin/sheets" element={<AdminLayout><LiveSheets /></AdminLayout>} />
        <Route path="/admin/events" element={<AdminLayout><EventsEditor /></AdminLayout>} />
        <Route path="/admin/flavours" element={<AdminLayout><FlavoursEditor /></AdminLayout>} />
        <Route path="/admin/gallery" element={<AdminLayout><GalleryEditor /></AdminLayout>} />
        <Route path="/admin/about" element={<AdminLayout><AboutEditor /></AdminLayout>} />
        {/* <Route path="/admin/broadcast" element={<AdminLayout><BroadcastEditor /></AdminLayout>} /> */}
        <Route path="/admin/coins" element={<AdminLayout><CoinsEditor /></AdminLayout>} />
        <Route path="/admin/settings" element={<AdminLayout><AdminSettings /></AdminLayout>} />
        <Route path="*" element={<Navigate to="/admin/login" replace />} />
      </Routes>
    </Suspense>
  );
}

function AppContent({ isPreloading }) {
  const { isDataLoading, christmasTheme } = useAdmin();
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';
  const isAdminPage = location.pathname.startsWith('/admin');
  const isHomePage = location.pathname === '/';
  const lastTrackedPath = useRef(location.pathname);
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

  useEffect(() => {
    if (location.pathname === lastTrackedPath.current) return;
    lastTrackedPath.current = location.pathname;
    if (!isAdminPage) {
      trackPageView();
    }
  }, [location.pathname, isAdminPage]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Handle OAuth callback — token is set as httpOnly cookie by the server,
    // we just need to fetch user info via the cookie-authenticated endpoint
    const searchParams = new URLSearchParams(location.search);
    const oauthSuccess = searchParams.get('oauth');
    
    if (oauthSuccess === 'success') {
      // Fetch user data using the httpOnly cookie that was already set
      import('./api/auth.service.js').then(({ getCurrentUser }) => {
        getCurrentUser().then((response) => {
          if (response?.data) {
            localStorage.setItem('kasa_user', JSON.stringify(response.data));
            window.dispatchEvent(new Event('userStateChange'));
          }
        }).catch(() => {
          // OAuth cookie may not have been set properly
          console.error('Failed to fetch user after OAuth');
        });
      });
      // Remove query params from URL without reloading
      window.history.replaceState({}, document.title, location.pathname);
    }
  }, [location]);

  if (isAdminPage) {
    return (
      <>
        <ScrollToTop />
        <AdminSection />
      </>
    );
  }

  return (
    <>
      <ScrollToTop />
      {christmasTheme && <ChristmasSnow />}
      <Navbar />
      <GoogleTranslator />
      <Suspense fallback={<SkeletonPage />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/flavours" element={<Flavours isPreloading={isPreloading} />} />
          <Route path="/flavours/:slug" element={<FlavourDetail />} />
          <Route path="/:lang/flavours/:slug" element={<FlavourDetail />} />
          <Route path="/:lang/flavours" element={<Flavours isPreloading={isPreloading} />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/b2b" element={<B2b />} />
          <Route path="/auth" element={<Signup />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/events" element={<UpcomingEvents />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      {!isAuthPage && !isHomePage && <Footer />}
    </>
  );
}

const MAINTENANCE_MODE = false;

export default function App() {
  if (MAINTENANCE_MODE) {
    return <div style={{ width: '100vw', height: '100vh', backgroundColor: '#000000', margin: 0, padding: 0, position: 'fixed', top: 0, left: 0, zIndex: 999999 }} />;
  }

  const [loading, setLoading] = useState(typeof window !== 'undefined' ? window.innerWidth > 768 : true);

  return (
    <HelmetProvider>
      <AdminProvider>
        <style>{`
          .pause-animations * {
            animation-play-state: paused !important;
          }
        `}</style>

        {loading && <Preloader onComplete={() => setLoading(false)} />}
        
        <div className={loading ? 'pause-animations' : ''} style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.5s ease-in', minHeight: '100%' }}>
          <Suspense fallback={<SkeletonPage />}>
            <GlobalErrorBoundary>
              <Router>
                <AppContent isPreloading={loading} />
              </Router>
            </GlobalErrorBoundary>
          </Suspense>
        </div>
      </AdminProvider>
    </HelmetProvider>
  );
}
