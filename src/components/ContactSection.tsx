import React from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { founders } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from './MotionPrimitives';

export const ContactSection: React.FC = () => {
  const { lang, t } = useLanguage();

  const buildWhatsAppHref = (whatsappNumber: string, founderName: string) => {
    const cleanNum = whatsappNumber.replace(/\D/g, '');
    const text = encodeURIComponent(t.contact.whatsappGreeting(founderName));
    return cleanNum ? `https://wa.me/${cleanNum}?text=${text}` : `https://wa.me/?text=${text}`;
  };

  const buildTelHref = (phone: string) => {
    const cleaned = phone.replace(/[^\d+]/g, '');
    return cleaned ? `tel:${cleaned}` : '#contact';
  };

  const buildMailHref = (email: string) => {
    const isPlaceholder = email.includes('[') || !email.includes('@');
    return isPlaceholder
      ? `mailto:?subject=${encodeURIComponent(t.contact.emailSubject)}`
      : `mailto:${email}?subject=${encodeURIComponent(t.contact.emailSubject)}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-parchment/70 py-24 sm:py-32 border-t border-obsidian/8"
    >
      {/* Subtle decorative gold aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-[440px] w-[440px] rounded-full bg-champagne/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <Reveal className="max-w-2xl">
          <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-champagne-dark">
            {t.contact.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.1] text-obsidian sm:text-5xl lg:text-[3.5rem]">
            {t.contact.titlePrefix}{' '}
            <span className={`${lang === 'kn' ? 'font-semibold' : 'italic'} text-champagne-dark`}>
              {t.contact.titleAccent}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {t.contact.subtitle}
          </p>
        </Reveal>

        {/* Two Co-Founders Contact Cards Side by Side */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {founders.map((founder, idx) => {
            const displayName = t.contact.founderNames[founder.id] ?? founder.name;
            return (
              <Reveal key={founder.id} delay={idx * 0.1}>
                <div className="group relative flex h-full flex-col justify-between rounded-2xl border border-obsidian/10 bg-alabaster/90 p-7 shadow-editorial transition-all duration-400 hover:border-champagne/55 hover:shadow-editorial-lg sm:p-9">
                  <div>
                    <div className="flex items-center gap-4">
                      {/* Monogram Emblem */}
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-emerald-deep font-serif text-lg tracking-[0.12em] text-champagne-light">
                        {founder.initials}
                      </div>
                      <div>
                        {founder.role && (
                          <span className="text-[10px] uppercase tracking-[0.24em] text-champagne-dark">
                            {founder.role}
                          </span>
                        )}
                        <h3 className="mt-0.5 font-serif text-2xl font-normal text-obsidian sm:text-3xl">
                          {displayName}
                        </h3>
                      </div>
                    </div>

                    {founder.bio && (
                      <p className="mt-5 text-sm leading-relaxed text-muted">{founder.bio}</p>
                    )}

                    {/* Direct Contact Metadata */}
                    <div className="mt-6 space-y-2.5 border-t border-obsidian/8 pt-5 text-sm">
                      <div className="flex items-center gap-3 text-charcoal">
                        <Phone className="h-4 w-4 text-champagne-dark shrink-0" />
                        <a
                          href={buildTelHref(founder.phone)}
                          className="hover:text-champagne-dark transition-colors"
                        >
                          {founder.phone}
                        </a>
                      </div>
                      {founder.email && (
                        <div className="flex items-center gap-3 text-charcoal">
                          <Mail className="h-4 w-4 text-champagne-dark shrink-0" />
                          <a
                            href={buildMailHref(founder.email)}
                            className="break-all hover:text-champagne-dark transition-colors"
                          >
                            {founder.email}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons: Call, Email, WhatsApp */}
                  <div className="mt-7 flex flex-wrap gap-2.5 border-t border-obsidian/8 pt-6">
                    <a
                      href={buildTelHref(founder.phone)}
                      className="inline-flex flex-1 min-w-[96px] items-center justify-center gap-2 rounded-full border border-obsidian/15 bg-white px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-obsidian transition-all hover:border-champagne hover:bg-parchment"
                    >
                      <Phone className="h-3.5 w-3.5 text-champagne-dark" />
                      <span>{t.contact.call}</span>
                    </a>

                    {founder.email && (
                      <a
                        href={buildMailHref(founder.email)}
                        className="inline-flex flex-1 min-w-[96px] items-center justify-center gap-2 rounded-full border border-obsidian/15 bg-white px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-obsidian transition-all hover:border-champagne hover:bg-parchment"
                      >
                        <Mail className="h-3.5 w-3.5 text-champagne-dark" />
                        <span>{t.contact.email}</span>
                      </a>
                    )}

                    <a
                      href={buildWhatsAppHref(founder.whatsappNumber, displayName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 min-w-[124px] items-center justify-center gap-2 rounded-full bg-emerald-deep px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-alabaster transition-all hover:bg-champagne hover:text-obsidian"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t.contact.whatsapp}</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
