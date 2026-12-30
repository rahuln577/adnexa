import React, { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import { setLenisInstance } from './utils/scroll';
import { WaxSealPreloader } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    setLenisInstance(lenis);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <WaxSealPreloader />
        <div className="min-h-screen bg-alabaster text-obsidian">
          <Navbar />
          <main>
            <Hero />
            <ShowcaseSection />
            <ServicesSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
};

export default App;
