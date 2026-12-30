import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { scrollToSection } from '../utils/scroll';
import { EDITORIAL_EASE, MagneticButton } from './MotionPrimitives';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.home, href: '#home' },
    { label: t.nav.showcase, href: '#showcase' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (wasMobileOpen) {
      window.setTimeout(() => scrollToSection(href), 50);
    } else {
      scrollToSection(href);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-alabaster/85 backdrop-blur-md border-b border-obsidian/8 py-3.5 shadow-[0_8px_32px_rgba(28,25,23,0.04)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 sm:px-6 lg:px-10">
        {/* Brand Monogram & Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-3 focus:outline-none shrink-0"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full border border-champagne/60 bg-alabaster text-xs font-serif tracking-[0.14em] text-obsidian transition-colors duration-300 group-hover:border-champagne group-hover:bg-champagne/10">
            <span className="pl-[0.14em]">{siteConfig.studioMonogram}</span>
          </span>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-medium tracking-[0.06em] text-obsidian leading-none">
              {siteConfig.studioName}
            </span>
            <span className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-muted hidden lg:block">
              {t.nav.subtitle}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-5 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="relative whitespace-nowrap text-xs uppercase tracking-[0.14em] lg:tracking-[0.18em] text-charcoal/85 transition-colors duration-300 hover:text-obsidian py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-champagne after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Language Toggle + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Sleek EN / ಕನ್ನಡ Language Switcher */}
          <div
            role="group"
            aria-label="Language selection"
            className="inline-flex items-center rounded-full border border-obsidian/15 bg-parchment/90 p-0.5 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide transition-all duration-200 ${
                lang === 'en'
                  ? 'bg-obsidian text-alabaster shadow-sm'
                  : 'text-charcoal/75 hover:text-obsidian'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('kn')}
              aria-pressed={lang === 'kn'}
              className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-200 ${
                lang === 'kn'
                  ? 'bg-obsidian text-alabaster shadow-sm'
                  : 'text-charcoal/75 hover:text-obsidian'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          <div className="hidden md:block">
            <MagneticButton
              as="a"
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-obsidian bg-obsidian px-4 lg:px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] lg:tracking-[0.18em] text-alabaster transition-all duration-300 hover:border-champagne hover:bg-champagne hover:text-obsidian"
            >
              <span>{t.nav.bookNow}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 bg-alabaster/80 text-obsidian md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-b border-obsidian/10 bg-alabaster/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-3 font-serif text-2xl text-obsidian border-b border-obsidian/6 last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-alabaster"
              >
                <span>{t.nav.bookNow}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
