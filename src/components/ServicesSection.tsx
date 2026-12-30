import React from 'react';
import { Check, Sparkles, PartyPopper, QrCode } from 'lucide-react';
import { processSteps, services } from '../config/siteConfig';
import { Reveal } from './MotionPrimitives';

const serviceIcons = [Sparkles, PartyPopper, QrCode];

export const ServicesSection: React.FC = () => {
  return (
    <section id="services" className="relative bg-alabaster paper-grain py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <Reveal className="max-w-2xl">
          <span className="inline-block text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
            What We Offer
          </span>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-obsidian sm:text-5xl lg:text-[3.5rem]">
            Custom Websites, <span className="italic text-champagne-dark">Made Just for You</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Whether it is a grand family wedding, a fun birthday party, or a personal portfolio
            website with a QR visiting card, every project is designed fresh for you.
          </p>
        </Reveal>

        {/* Three Service Highlights */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = serviceIcons[idx] ?? Sparkles;
            return (
              <Reveal key={service.id} delay={idx * 0.1}>
                <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-obsidian/10 bg-white/75 p-7 shadow-editorial backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-champagne/50 hover:shadow-editorial-lg sm:p-8">
                  {/* Top gold accent bar */}
                  <div className="mb-6 flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.26em] text-champagne-dark font-medium">
                      {service.eyebrow}
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-champagne/35 bg-parchment text-champagne-dark transition-colors duration-300 group-hover:bg-champagne group-hover:text-obsidian">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-normal text-obsidian sm:text-[2.2rem]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {service.description}
                  </p>

                  {/* Feature List */}
                  <ul className="mt-7 space-y-3.5 border-t border-obsidian/8 pt-7 flex-1">
                    {service.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-charcoal">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-champagne/15 text-champagne-dark">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-center justify-between border-t border-obsidian/8 pt-5 text-xs">
                    <span className="uppercase tracking-[0.2em] text-muted">
                      {service.startingNote}
                    </span>
                    <a
                      href="#contact"
                      className="font-medium uppercase tracking-[0.18em] text-obsidian underline decoration-champagne underline-offset-4 transition-colors hover:text-champagne-dark"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* 3-Step How It Works Flow */}
        <div className="mt-24 rounded-3xl border border-obsidian/10 bg-parchment/75 p-8 sm:p-12 lg:p-14">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] uppercase tracking-[0.28em] text-champagne-dark">
                How It Works
              </span>
              <h3 className="mt-3 font-serif text-3xl font-normal text-obsidian sm:text-4xl">
                3 Simple Steps to <span className="italic">Go Live</span>
              </h3>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-muted sm:text-sm">
              A simple, easy process—from sharing your details to launching your digital invite or
              personal portfolio website.
            </p>
          </Reveal>

          <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {/* Horizontal Hairline Connector (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[10%] right-[10%] top-7 hidden h-[1px] bg-gradient-to-r from-champagne/20 via-champagne/60 to-champagne/20 md:block"
            />

            {processSteps.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.12} className="relative">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/55 bg-alabaster font-serif text-xl text-champagne-dark shadow-sm">
                  {step.number}
                </div>
                <h4 className="mt-6 font-serif text-2xl font-normal text-obsidian">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{step.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
