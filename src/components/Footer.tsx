import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const scrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative bg-[#0B1713] text-alabaster border-t border-champagne/20">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, '#home')}
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/55 font-serif text-sm tracking-[0.16em] text-champagne-light pl-[0.16em]">
                {siteConfig.studioMonogram}
              </span>
              <span className="font-serif text-2xl tracking-[0.06em] text-alabaster">
                {siteConfig.studioName}
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-alabaster/65">
              {siteConfig.studioTagline}. Custom wedding &amp; birthday web invites, plus personal
              portfolio websites with QR visiting cards for professionals.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <span className="text-[10px] uppercase tracking-[0.26em] text-champagne-light">
              Quick Links
            </span>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollTo(e, link.href)}
                    className="text-sm text-alabaster/75 transition-colors hover:text-champagne-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact CTA */}
          <div className="md:col-span-4">
            <span className="text-[10px] uppercase tracking-[0.26em] text-champagne-light">
              Start Your Project
            </span>
            <div className="mt-4">
              <a
                href="#contact"
                onClick={(e) => scrollTo(e, '#contact')}
                className="group inline-flex items-center gap-2.5 rounded-full border border-champagne/35 bg-emerald-deep/70 px-5 py-2.5 text-sm text-alabaster/90 transition-all hover:border-champagne hover:bg-champagne hover:text-obsidian"
              >
                <span>Talk to Us Today</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
            <p className="mt-4 text-xs text-alabaster/50">{siteConfig.locationNote}</p>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-champagne/15 pt-8 text-xs text-alabaster/50 sm:flex-row">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.studioName}. All rights reserved.
          </p>
          <p className="tracking-[0.14em] uppercase text-[10px] text-champagne-light/70">
            Made With Care
          </p>
        </div>
      </div>
    </footer>
  );
};
