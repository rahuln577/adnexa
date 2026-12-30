import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Eye, Monitor, Smartphone, X } from 'lucide-react';
import { DemoItem, demoInvitations } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { DemoPreviewArt } from './DemoPreviewArt';
import { EDITORIAL_EASE, Reveal } from './MotionPrimitives';

type FilterTab = 'all' | 'wedding' | 'birthday';

export const ShowcaseSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [previewDemo, setPreviewDemo] = useState<DemoItem | null>(null);
  const [previewDevice, setPreviewDevice] = useState<'mobile' | 'desktop'>('mobile');
  const prefersReduced = useReducedMotion();

  const filterTabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: t.showcase.tabAll, count: demoInvitations.length },
    {
      id: 'wedding',
      label: t.showcase.tabWeddings,
      count: demoInvitations.filter((d) => d.category === 'wedding').length,
    },
    {
      id: 'birthday',
      label: t.showcase.tabBirthdays,
      count: demoInvitations.filter((d) => d.category === 'birthday').length,
    },
  ];

  const filteredDemos =
    activeFilter === 'all'
      ? demoInvitations
      : demoInvitations.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDemo(null);
    };
    if (previewDemo) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [previewDemo]);

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-emerald-deep py-24 text-alabaster sm:py-32"
    >
      {/* Subtle architectural hairlines & ambient gold light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-champagne/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-champagne/8 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-light">
              {t.showcase.eyebrow}
            </span>
            <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-alabaster sm:text-5xl lg:text-[3.5rem]">
              {t.showcase.titlePrefix}{' '}
              <span className={`${lang === 'kn' ? 'font-semibold' : 'italic'} text-champagne-light`}>
                {t.showcase.titleAccent}
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-alabaster/70 sm:text-base">
              {t.showcase.subtitle}
            </p>
          </Reveal>

          {/* Animated Filter Tabs */}
          <Reveal delay={0.12}>
            <div
              role="tablist"
              aria-label="Filter invitations by category"
              className="inline-flex max-w-full items-center rounded-full border border-champagne/25 bg-emerald-rich/80 p-1 sm:p-1.5 backdrop-blur-md"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.16em] ${
                      isActive ? 'text-obsidian' : 'text-alabaster/75 hover:text-alabaster'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="showcaseFilterPill"
                        transition={
                          prefersReduced
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 360, damping: 32 }
                        }
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E6C96E] via-[#C9A227] to-[#D6B140]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      {tab.label}
                      <span
                        className={`text-[10px] ${
                          isActive ? 'text-obsidian/70' : 'text-champagne-light/60'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Portfolio Grid */}
        <motion.div
          layout={!prefersReduced}
          className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredDemos.map((demo, index) => {
              const copy = t.showcase.demos[demo.id] ?? {
                title: demo.title,
                categoryLabel: demo.categoryLabel,
                tagline: demo.tagline,
                description: demo.description,
                highlights: demo.highlights,
              };

              return (
                <motion.article
                  key={demo.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 24, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: EDITORIAL_EASE,
                  }}
                  className="foil-sheen-card group relative flex flex-col overflow-hidden rounded-2xl border border-champagne/20 bg-emerald-rich/65 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/55 hover:shadow-[0_28px_70px_-16px_rgba(0,0,0,0.55)]"
                >
                  {/* Visual Preview Frame */}
                  <div className="relative h-80 w-full overflow-hidden border-b border-champagne/15">
                    <DemoPreviewArt demo={demo} />

                    {/* Category Badge */}
                    <span className="absolute left-4 top-4 z-10 rounded-full border border-champagne/35 bg-obsidian/75 px-3.5 py-1 text-[10px] uppercase tracking-[0.16em] text-champagne-light backdrop-blur-md">
                      {copy.categoryLabel}
                    </span>

                    {/* Subtle Quick Peek Trigger */}
                    <button
                      type="button"
                      onClick={() => {
                        setPreviewDevice(demo.deviceStyle === 'editorial' ? 'desktop' : 'mobile');
                        setPreviewDemo(demo);
                      }}
                      aria-label={`${t.showcase.quickPeekTitle} ${copy.title}`}
                      title={t.showcase.quickPeekTitle}
                      className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-obsidian/70 text-alabaster/85 backdrop-blur-md transition-all duration-300 hover:border-champagne hover:bg-champagne hover:text-obsidian"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col p-7">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-champagne-light/85">
                      {copy.tagline}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-normal text-alabaster transition-colors duration-300 group-hover:text-champagne-light">
                      {copy.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-alabaster/70 flex-1">
                      {copy.description}
                    </p>

                    {/* Feature Tags */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {copy.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-alabaster/12 bg-alabaster/[0.04] px-2.5 py-1 text-[10px] tracking-[0.04em] text-alabaster/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Prominent Live Preview CTA */}
                    <div className="mt-7 flex items-center gap-3 border-t border-champagne/15 pt-5">
                      <a
                        href={demo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E6C96E] via-[#C9A227] to-[#D6B140] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian transition-all duration-300 hover:shadow-gold-glow hover:brightness-105"
                      >
                        <span>{t.showcase.livePreview}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Quick Peek Modal */}
      <AnimatePresence>
        {previewDemo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${previewDemo.title} live preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setPreviewDemo(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-obsidian/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-champagne/30 bg-[#0E1730] shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-champagne/20 px-5 py-3.5">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-champagne-light">
                    {t.showcase.demos[previewDemo.id]?.categoryLabel ?? previewDemo.categoryLabel}
                  </span>
                  <h3 className="font-serif text-xl text-alabaster">{previewDemo.title}</h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Viewport Toggle */}
                  <div className="hidden sm:inline-flex items-center rounded-full border border-champagne/25 bg-obsidian/60 p-1">
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('mobile')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                        previewDevice === 'mobile'
                          ? 'bg-champagne text-obsidian font-medium'
                          : 'text-alabaster/70 hover:text-alabaster'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      {t.showcase.mobile}
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewDevice('desktop')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                        previewDevice === 'desktop'
                          ? 'bg-champagne text-obsidian font-medium'
                          : 'text-alabaster/70 hover:text-alabaster'
                      }`}
                    >
                      <Monitor className="h-3.5 w-3.5" />
                      {t.showcase.desktop}
                    </button>
                  </div>

                  <a
                    href={previewDemo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-champagne px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-obsidian hover:bg-champagne-light"
                  >
                    <span>{t.showcase.openNewTab}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewDemo(null)}
                    aria-label="Close preview modal"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-alabaster/80 hover:border-champagne hover:text-champagne-light"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Embedded Live Frame or High-Res Preview */}
              <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#070D1F] p-4">
                {previewDemo.id === 'nocturne-foil' ? (
                  <div className="flex h-full w-full max-w-[420px] flex-col items-center justify-center gap-4">
                    <div className="relative h-[82%] w-full overflow-hidden rounded-2xl border border-champagne/30 bg-[#0B0C10] shadow-2xl">
                      <img
                        src={`/demos/${previewDemo.id}.png`}
                        alt={`${previewDemo.title} preview`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="text-center text-xs text-alabaster/70">
                      {t.showcase.nocturneNote}
                    </p>
                  </div>
                ) : (
                  <div
                    className={`h-full overflow-hidden rounded-2xl border border-champagne/25 bg-white shadow-2xl transition-all duration-500 ${
                      previewDevice === 'mobile' ? 'w-full max-w-[400px]' : 'w-full'
                    }`}
                  >
                    <iframe
                      src={previewDemo.url}
                      title={`${previewDemo.title} Live Invitation Preview`}
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
