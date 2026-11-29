import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import IntroScreen from './components/fun/IntroScreen';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingUI from './components/layout/FloatingUI';
import Assistant from './components/ai/Assistant';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import NewPatientsPage from './pages/NewPatientsPage';
import PricingPage from './pages/PricingPage';
import EmergencyPage from './pages/EmergencyPage';
import ReviewsPage from './pages/ReviewsPage';
import FAQsPage from './pages/FAQsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import HipaaNoticePage from './pages/HipaaNoticePage';
import AccessibilityPage from './pages/AccessibilityPage';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1" id="main-content">
        <Routes>
          <Route path="/"              element={<HomePage />} />
          <Route path="/about"         element={<AboutPage />} />
          <Route path="/team"          element={<TeamPage />} />
          <Route path="/services"      element={<ServicesPage />} />
          <Route path="/services/:id"  element={<ServiceDetailPage />} />
          <Route path="/new-patients"  element={<NewPatientsPage />} />
          <Route path="/pricing"       element={<PricingPage />} />
          <Route path="/emergencies"   element={<EmergencyPage />} />
          <Route path="/reviews"       element={<ReviewsPage />} />
          <Route path="/faqs"          element={<FAQsPage />} />
          <Route path="/contact"       element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/hipaa-notice"  element={<HipaaNoticePage />} />
          <Route path="/accessibility" element={<AccessibilityPage />} />
          <Route path="*" element={
            <div className="min-h-screen flex items-center justify-center bg-warm">
              <div className="text-center px-4">
                <div className="text-7xl mb-4">🦷</div>
                <h1 className="text-4xl font-fredoka text-ink mb-3">Page Not Found</h1>
                <p className="text-gray-600 mb-6 font-nunito">Sorry, we couldn't find that page.</p>
                <a href="/" className="btn-primary text-sm">Back to Home</a>
              </div>
            </div>
          } />
        </Routes>
      </div>
      <Footer />
      <FloatingUI />
      <Assistant />
    </div>
  );
}

export default function App() {
  // ── Show intro only once per session ──────────────────────────
  const [introDone, setIntroDone] = useState(() => {
    // If user already visited during this browser session, skip intro
    return sessionStorage.getItem('fdh-intro-done') === '1';
  });

  const handleEnter = () => {
    sessionStorage.setItem('fdh-intro-done', '1');
    setIntroDone(true);
  };

  return (
    <>
      {/* ── Intro gate: shown BEFORE the site ── */}
      {!introDone && <IntroScreen onEnter={handleEnter} />}

      {/* ── Main site: always rendered but hidden behind intro ── */}
      <div
        className="transition-opacity duration-700"
        style={{ opacity: introDone ? 1 : 0, pointerEvents: introDone ? 'auto' : 'none' }}
        aria-hidden={!introDone}>
        <BrowserRouter>
          <ScrollReset />
          <Layout />
        </BrowserRouter>
      </div>
    </>
  );
}
