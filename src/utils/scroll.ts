import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

export const setLenisInstance = (instance: Lenis | null) => {
  activeLenis = instance;
};

export const scrollToSection = (href: string) => {
  if (!href.startsWith('#')) return;
  const target = document.querySelector<HTMLElement>(href);
  if (!target) return;

  const headerOffset = href === '#home' ? 0 : -76;

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: headerOffset,
      duration: 1.05,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY + headerOffset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: 'smooth',
  });
};
