import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 26,
  once = true,
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
};

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  highlightWords?: string[];
  highlightClassName?: string;
}

export const SplitTextReveal: React.FC<SplitTextRevealProps> = ({
  text,
  className = '',
  delay = 0.15,
  highlightWords = [],
  highlightClassName = 'italic font-normal text-champagne-dark',
}) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  const matchesHighlight = (word: string) => {
    const lower = word.toLowerCase();
    const asciiClean = lower.replace(/[^a-z]/g, '');
    return highlightWords.some((hw) => {
      const target = hw.toLowerCase();
      return lower === target || (asciiClean.length > 0 && asciiClean === target);
    });
  };

  if (prefersReduced) {
    return (
      <span className={className}>
        {words.map((word, idx) => {
          const isHighlight = matchesHighlight(word);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={isHighlight ? highlightClassName : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </span>
    );
  }

  return (
    <span className={className} aria-label={text}>
      {words.map((word, idx) => {
        const isHighlight = matchesHighlight(word);

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.26em] last:mr-0"
          >
            <motion.span
              className={`inline-block ${isHighlight ? highlightClassName : ''}`}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.82,
                delay: delay + idx * 0.055,
                ease: EDITORIAL_EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 0.22,
  as = 'button',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  ariaLabel,
}) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 220, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 220, damping: 20, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const innerContent =
    as === 'a' ? (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        aria-label={ariaLabel}
        className={className}
      >
        {children}
      </a>
    ) : (
      <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
        {children}
      </button>
    );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {innerContent}
    </motion.div>
  );
};

interface WaxSealPreloaderProps {
  onComplete?: () => void;
}

/**
 * Brief, refined envelope-curtain & embossed wax-seal opening animation on initial page load.
 * Automatically skipped if prefers-reduced-motion is enabled or clicked.
 */
export const WaxSealPreloader: React.FC<WaxSealPreloaderProps> = ({ onComplete }) => {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReduced);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1150);

    return () => window.clearTimeout(timer);
  }, [prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          onClick={() => {
            setVisible(false);
            onComplete?.();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center cursor-pointer pointer-events-auto"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.45, ease: EDITORIAL_EASE } }}
        >
          {/* Left & Right Envelope Stationery Panels */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-[#F1F4FA] border-r border-champagne/25"
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-[#F1F4FA] border-l border-champagne/25"
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          />

          {/* Embossed Burnished Gold Wax Seal */}
          <motion.div
            className="relative z-10 flex flex-col items-center gap-4"
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.15, opacity: 0 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          >
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E3A8A] shadow-gold-glow">
              <div className="absolute inset-1.5 rounded-full border border-[#FAF8F5]/45" />
              <div className="absolute inset-3 rounded-full border border-dashed border-[#FAF8F5]/30" />
              <span className="font-serif text-2xl tracking-[0.18em] text-[#FAF8F5] pl-[0.18em]">
                {siteConfig.studioMonogram}
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.34em] text-muted">
              {siteConfig.studioName}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
