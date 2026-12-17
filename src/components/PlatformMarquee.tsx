import React from 'react';
import { MARQUEE_ITEMS } from '../data/courseContent';

export const PlatformMarquee: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-label="Ecossistema de plataformas e ferramentas do curso"
      className="relative border-y border-emerald-400/10 bg-[#050C09] py-5 overflow-hidden"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#050C09] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#050C09] to-transparent"
      />

      <div className="flex w-max animate-marquee">
        {repeated.map((platform, idx) => (
          <div key={`${platform}-${idx}`} className="flex items-center shrink-0">
            <span className="mx-5 sm:mx-8 px-4 py-1.5 rounded-lg border border-emerald-400/15 bg-[#08140F] font-display text-sm sm:text-base font-semibold tracking-tight text-[#F2F7F4] whitespace-nowrap">
              {platform}
            </span>
            <span aria-hidden="true" className="text-emerald-400/40 text-sm">
              ·
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
