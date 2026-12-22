import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TreatmentsPage from './pages/TreatmentsPage';
import TreatmentDetailPage from './pages/TreatmentDetailPage';
import ProgramsPage from './pages/ProgramsPage';
import SpacesPage from './pages/SpacesPage';
import JournalPage from './pages/JournalPage';
import JournalDetailPage from './pages/JournalDetailPage';
import ContactPage from './pages/ContactPage';

gsap.registerPlugin(ScrollTrigger);

function AppRoutes({ heroReady, onOpenBooking }) {
  const location = useLocation();

  // Reset scroll cleanly to top and refresh ScrollTrigger pins AFTER route mounts
  useEffect(() => {
    if (window.__serenityLenis) {
      window.__serenityLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    const timer = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 520);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={<HomePage heroReady={heroReady} onOpenBooking={onOpenBooking} />}
        />
        <Route path="/about" element={<AboutPage onOpenBooking={onOpenBooking} />} />
        <Route path="/treatments" element={<TreatmentsPage onOpenBooking={onOpenBooking} />} />
        <Route
          path="/treatments/:slug"
          element={<TreatmentDetailPage onOpenBooking={onOpenBooking} />}
        />
        <Route path="/programs" element={<ProgramsPage onOpenBooking={onOpenBooking} />} />
        <Route path="/spaces" element={<SpacesPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalDetailPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="*"
          element={<HomePage heroReady={heroReady} onOpenBooking={onOpenBooking} />}
        />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [bookingState, setBookingState] = useState({
    isOpen: false,
    context: null,
  });

  // Synchronized Lenis smooth scroll + GSAP ScrollTrigger ticker
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    window.__serenityLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => {
      window.removeEventListener('load', onLoad);
      gsap.ticker.remove(onTick);
      delete window.__serenityLenis;
      lenis.destroy();
    };
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
    window.setTimeout(() => ScrollTrigger.refresh(), 180);
  }, []);

  const openBooking = useCallback((context) => {
    setBookingState({ isOpen: true, context });
  }, []);

  const closeBooking = useCallback(() => {
    setBookingState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <BrowserRouter>
      <div className="grain-overlay" aria-hidden="true" />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar onOpenBooking={openBooking} />

      <main>
        <AppRoutes heroReady={heroReady} onOpenBooking={openBooking} />
      </main>

      <Footer onOpenBooking={openBooking} />

      <BookingModal
        isOpen={bookingState.isOpen}
        context={bookingState.context}
        onClose={closeBooking}
      />
    </BrowserRouter>
  );
}
