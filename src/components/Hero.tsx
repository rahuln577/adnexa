import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EDITORIAL_EASE, MagneticButton, SplitTextReveal } from './MotionPrimitives';

export const Hero: React.FC = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const yFlourishRight = useTransform(scrollYProgress, [0, 1], [0, 50]);
  const yFlourishLeft = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const scrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] overflow-hidden bg-alabaster paper-grain pt-32 pb-24 lg:pt-40 lg:pb-32 flex items-center"
    >
      {/* Ambient Warm Light Leak / Gold Foil Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[540px] w-[540px] rounded-full bg-champagne/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-15%] left-[-8%] h-[420px] w-[420px] rounded-full bg-champagne-light/18 blur-[110px]"
      />

      {/* Subtle Botanical Line Art Flourish — Right (Parallax) */}
      <motion.svg
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: yFlourishRight }}
        viewBox="0 0 320 320"
        fill="none"
        className="pointer-events-none absolute right-6 top-24 hidden w-64 text-champagne/25 lg:block"
      >
        <path
          d="M270 30C220 80 185 155 150 280"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M235 88C200 78 175 95 170 120C205 124 226 112 235 88Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M206 144C235 138 258 152 262 178C230 180 212 167 206 144Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M180 198C145 190 124 205 118 228C152 232 171 218 180 198Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="272" cy="28" r="2.5" fill="currentColor" />
      </motion.svg>

      {/* Subtle Botanical Line Art Flourish — Left (Parallax) */}
      <motion.svg
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: yFlourishLeft }}
        viewBox="0 0 260 260"
        fill="none"
        className="pointer-events-none absolute left-4 bottom-20 hidden w-52 text-champagne/20 lg:block"
      >
        <path
          d="M40 230C85 180 115 115 145 25"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M72 175C102 182 122 168 128 145C96 142 79 154 72 175Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <path
          d="M104 115C76 110 58 96 54 74C82 72 98 86 104 115Z"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="146" cy="23" r="2.2" fill="currentColor" />
      </motion.svg>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-champagne/35 bg-parchment/80 px-4 py-1.5 backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-champagne-dark shrink-0" />
          <span className="text-[11px] uppercase tracking-[0.18em] text-charcoal">
            {t.hero.badge}
          </span>
        </motion.div>

        <h1
          className={`font-serif font-normal tracking-[-0.015em] text-obsidian ${
            lang === 'kn'
              ? 'text-3xl leading-[1.3] sm:text-5xl lg:text-[3.5rem]'
              : 'text-[2.85rem] leading-[1.06] sm:text-6xl lg:text-[4.85rem]'
          }`}
        >
          <SplitTextReveal
            key={lang}
            text={t.hero.headline}
            delay={0.18}
            highlightWords={t.hero.highlightWords}
            highlightClassName={
              lang === 'kn'
                ? 'font-semibold text-champagne-dark'
                : 'italic font-normal text-champagne-dark'
            }
          />
        </h1>

        <motion.p
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: EDITORIAL_EASE }}
          className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {t.hero.subheadline}
        </motion.p>

        {/* Dual CTAs */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EDITORIAL_EASE }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            as="a"
            href="#showcase"
            onClick={(e) => scrollTo(e, '#showcase')}
            className="group inline-flex items-center gap-3 rounded-full bg-obsidian px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-alabaster shadow-editorial transition-all duration-300 hover:bg-champagne hover:text-obsidian hover:shadow-gold-glow"
          >
            <span>{t.hero.primaryCta}</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href="#contact"
            onClick={(e) => scrollTo(e, '#contact')}
            className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 bg-alabaster/70 px-8 py-4 text-xs font-medium uppercase tracking-[0.18em] text-obsidian backdrop-blur-sm transition-all duration-300 hover:border-champagne hover:bg-parchment"
          >
            <span>{t.hero.secondaryCta}</span>
          </MagneticButton>
        </motion.div>

        {/* Subtle Editorial Trust Bar */}
        <motion.div
          initial={prefersReduced ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EDITORIAL_EASE }}
          className="mx-auto mt-14 flex max-w-2xl flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-obsidian/10 pt-8 text-xs text-muted"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            <span className="uppercase tracking-[0.14em]">{t.hero.trust1}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            <span className="uppercase tracking-[0.14em]">{t.hero.trust2}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            <span className="uppercase tracking-[0.14em]">{t.hero.trust3}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
