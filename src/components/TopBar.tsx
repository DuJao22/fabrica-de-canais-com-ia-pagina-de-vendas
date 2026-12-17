import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CHECKOUT_URL } from '../data/courseContent';

interface TopBarProps {
  isUnlocked: boolean;
}

export const TopBar: React.FC<TopBarProps> = ({ isUnlocked }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#030806]/85 backdrop-blur-xl border-b border-emerald-400/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Reading progress bar */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-emerald-500 via-[#6EE7B7] to-[#E5B85C] transition-[width] duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#topo"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#F2F7F4] whitespace-nowrap shrink-0 hover:text-[#6EE7B7] transition-colors"
        >
          Fábrica de Canais com IA
        </a>

        {/* Zone 2: Navigation links (only unlocked sections when unlocked) */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A7BEB3]"
        >
          {isUnlocked ? (
            <>
              <a
                href="#metodo"
                className="hover:text-[#F2F7F4] transition-colors whitespace-nowrap shrink-0"
              >
                Método
              </a>
              <a
                href="#muse"
                className="hover:text-[#F2F7F4] transition-colors whitespace-nowrap shrink-0"
              >
                Muse
              </a>
              <a
                href="#curriculo"
                className="hover:text-[#F2F7F4] transition-colors whitespace-nowrap shrink-0"
              >
                Módulos
              </a>
              <a
                href="#faq"
                className="hover:text-[#F2F7F4] transition-colors whitespace-nowrap shrink-0"
              >
                Dúvidas
              </a>
            </>
          ) : (
            <a
              href="#video-beneficios"
              className="hover:text-[#F2F7F4] transition-colors whitespace-nowrap shrink-0"
            >
              Assistir apresentação
            </a>
          )}
        </nav>

        {/* Zone 3: Single primary action (never exposes checkout link before 50% watch unlock) */}
        <div className="flex items-center shrink-0">
          {isUnlocked ? (
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#34D399] text-[#03120B] text-xs sm:text-sm font-semibold hover:bg-[#6EE7B7] transition-colors whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(52,211,153,0.22)]"
            >
              <span>Entrar no curso</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#video-beneficios"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-emerald-400/35 bg-[#07140E]/90 text-[#6EE7B7] text-xs sm:text-sm font-semibold hover:border-emerald-400/60 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Assistir ao vídeo</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
};
