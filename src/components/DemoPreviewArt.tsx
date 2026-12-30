import React from 'react';
import { DemoItem } from '../config/siteConfig';

interface DemoPreviewArtProps {
  demo: DemoItem;
}

const backdropByDemoId: Record<string, { bg: string; glow: string; border: string }> = {
  'heritage-mandap': {
    bg: 'from-[#2A1110] via-[#3E1815] to-[#1A0B0A]',
    glow: 'radial-gradient(circle at 50% 20%, rgba(214,167,86,0.28), transparent 65%)',
    border: 'border-[#DFC58D]/45',
  },
  'nocturne-foil': {
    bg: 'from-[#090B10] via-[#131722] to-[#07080B]',
    glow: 'radial-gradient(circle at 65% 22%, rgba(223,197,141,0.24), transparent 62%)',
    border: 'border-[#DFC58D]/40',
  },
  'living-atlas': {
    bg: 'from-[#182620] via-[#22352D] to-[#111B17]',
    glow: 'radial-gradient(circle at 35% 25%, rgba(223,197,141,0.22), transparent 62%)',
    border: 'border-[#DFC58D]/40',
  },
  'birthday-kingdom': {
    bg: 'from-[#1B1732] via-[#2A214B] to-[#130F24]',
    glow: 'radial-gradient(circle at 50% 18%, rgba(232,193,112,0.28), transparent 62%)',
    border: 'border-[#E8C170]/45',
  },
  'birthday-space-king': {
    bg: 'from-[#070C1B] via-[#0F1B3A] to-[#050812]',
    glow: 'radial-gradient(circle at 58% 24%, rgba(122,162,247,0.24), transparent 58%)',
    border: 'border-[#E0B96B]/45',
  },
};

/**
 * Renders a polished, high-resolution miniature of the actual live invitation website
 * framed inside a luxury chamfered phone or editorial browser bezel.
 */
export const DemoPreviewArt: React.FC<DemoPreviewArtProps> = ({ demo }) => {
  const theme = backdropByDemoId[demo.id] ?? {
    bg: 'from-[#121C18] via-[#1A2923] to-[#0C1411]',
    glow: 'radial-gradient(circle at 50% 20%, rgba(197,160,89,0.22), transparent 65%)',
    border: 'border-champagne/35',
  };

  const screenshotSrc = `/demos/${demo.id}.png`;
  const displayHost = demo.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  if (demo.deviceStyle === 'editorial') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br ${theme.bg} px-5 pt-12 pb-5`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: theme.glow }}
        />

        {/* Minimalist Editorial Browser Frame */}
        <div
          className={`relative w-full max-w-[312px] overflow-hidden rounded-xl border ${theme.border} bg-[#141716] shadow-[0_26px_60px_rgba(0,0,0,0.55)] transition-transform duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]`}
        >
          {/* Browser Chrome Bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#1B1F1E] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-champagne/80" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <span className="truncate max-w-[175px] rounded-full bg-black/30 px-2.5 py-0.5 text-[8px] tracking-[0.1em] text-alabaster/75">
              {displayHost}
            </span>
            <span className="w-5" />
          </div>

          {/* Crisp Retina Miniature of Actual Website */}
          <div className="relative aspect-[1280/860] w-full overflow-hidden bg-[#121614]">
            <img
              src={screenshotSrc}
              alt={`${demo.title} live website miniature preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(0,0,0,0.2)]"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-end justify-center overflow-hidden bg-gradient-to-br ${theme.bg} px-6 pt-12`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: theme.glow }}
      />

      {/* Chamfered Mobile Device Frame rising cleanly from bottom */}
      <div
        className={`relative translate-y-2 rounded-t-[32px] border-x border-t ${theme.border} bg-[#101214] p-[7px] pb-0 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-transform duration-700 ease-out group-hover:translate-y-0 group-hover:scale-[1.03]`}
      >
        {/* Inner Phone Bezel & Dynamic Island */}
        <div className="relative h-[256px] w-[186px] overflow-hidden rounded-t-[25px] bg-[#0B0D0F]">
          {/* Sleek top hardware speaker pill */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2 z-20 h-[10px] w-14 -translate-x-1/2 rounded-full border border-white/10 bg-black/85"
          />

          {/* Crisp Retina Miniature of Actual Mobile Website */}
          <img
            src={screenshotSrc}
            alt={`${demo.title} live mobile website miniature preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* Soft vignette at bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/35 to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
