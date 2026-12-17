import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHECKOUT_URL, COURSE_STATS } from '../data/courseContent';

export const MobileStickyCta: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#030A07]/95 backdrop-blur-lg border-t border-emerald-400/20 px-4 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] text-[#A7BEB3] truncate">14 módulos · 49 aulas</p>
          <p className="font-mono-tabular text-sm font-bold text-[#E5B85C]">
            {COURSE_STATS.priceFormatted}
          </p>
        </div>

        <a
          href={CHECKOUT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#34D399] text-[#03120B] text-xs font-bold whitespace-nowrap shrink-0"
        >
          <span>Quero entrar no curso</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
