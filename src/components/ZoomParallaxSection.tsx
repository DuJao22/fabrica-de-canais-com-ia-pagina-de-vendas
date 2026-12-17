import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, FolderKanban, Layers, Sparkles, Workflow } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CHAOS_FRAGMENTS = [
  { label: '14 abas abertas sem pauta', pos: 'top-6 left-4 lg:left-8', x: -120, y: -70 },
  { label: 'Rascunho sem gancho nem destino', pos: 'top-10 right-4 lg:right-8', x: 130, y: -80 },
  { label: 'Links salvos sem critério', pos: 'bottom-10 left-4 lg:left-10', x: -130, y: 70 },
  { label: 'Semana sem postar nada', pos: 'bottom-6 right-4 lg:right-10', x: 120, y: 80 },
];

export const ZoomParallaxSection: React.FC = () => {
  const triggerRef = useRef<HTMLElement>(null);
  const centerPanelRef = useRef<HTMLDivElement>(null);
  const fragmentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Full Zoom Parallax scrub on desktop/tablet
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            start: 'top 15%',
            end: '+=110%',
            scrub: 0.8,
            pin: true,
          },
        });

        if (centerPanelRef.current) {
          tl.fromTo(
            centerPanelRef.current,
            { scale: 0.82, opacity: 0.86 },
            { scale: 1.04, opacity: 1, ease: 'power1.inOut' },
            0
          );
        }

        fragmentRefs.current.forEach((el, index) => {
          if (!el) return;
          const cfg = CHAOS_FRAGMENTS[index];
          tl.to(
            el,
            {
              x: cfg.x,
              y: cfg.y,
              opacity: 0.08,
              scale: 0.84,
              ease: 'power1.out',
            },
            0
          );
        });
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="zoom-fabrica"
      ref={triggerRef}
      className="relative py-24 lg:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#040B08] border-y border-emerald-400/10"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, rgba(52,211,153,0.12) 0%, rgba(3,8,6,0) 65%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Da confusão ao fluxo contínuo
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
            Do caos de ideias soltas para uma fábrica organizada
          </h2>
          <p className="mt-4 text-base text-[#A7BEB3]">
            Conforme você estrutura cada etapa, a improvisação sai de cena e dá lugar a uma visão
            clara de canais, produtos e fila de publicação.
          </p>
        </div>

        {/* Zoom Parallax Stage */}
        <div className="relative min-h-[430px] lg:min-h-[480px] flex items-center justify-center">
          {/* Surrounding chaos fragments that drift away on scroll */}
          {CHAOS_FRAGMENTS.map((frag, idx) => (
            <div
              key={frag.label}
              ref={(el) => {
                fragmentRefs.current[idx] = el;
              }}
              className={`hidden md:flex absolute ${frag.pos} z-0 px-4 py-2.5 rounded-xl border border-white/10 bg-[#08120E]/85 text-xs text-[#728C7F] backdrop-blur-md`}
            >
              {frag.label}
            </div>
          ))}

          {/* Central Focal Panel that zooms in */}
          <div
            ref={centerPanelRef}
            className="relative z-10 w-full max-w-4xl glass-prisma rounded-3xl border border-emerald-400/25 p-6 sm:p-8 lg:p-10 shadow-[0_30px_90px_rgba(16,185,129,0.14)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p className="text-xs font-medium text-[#6EE7B7]">
                  Arquitetura Fábrica de Canais com IA
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4] mt-1">
                  Painel Unificado de Produção e Afiliados
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 text-xs text-[#A7BEB3] font-mono-tabular">
                <Workflow className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                <span>3 redes · 3 vitrines · Muse</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-[#040B08] border border-white/10 p-5">
                <div className="flex items-center gap-2.5 text-[#6EE7B7] mb-3">
                  <FolderKanban className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs font-semibold">1. Mineração</span>
                </div>
                <p className="text-sm font-semibold text-[#F2F7F4]">Produtos com critério</p>
                <p className="mt-1.5 text-xs text-[#A7BEB3] leading-relaxed">
                  Seleção filtrada no TikTok Shop, Shopee e Mercado Livre antes de gravar qualquer
                  peça.
                </p>
              </div>

              <div className="rounded-2xl bg-[#040B08] border border-emerald-400/25 p-5">
                <div className="flex items-center gap-2.5 text-[#6EE7B7] mb-3">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs font-semibold">2. Criação no Muse</span>
                </div>
                <p className="text-sm font-semibold text-[#F2F7F4]">Roteiros e produção em lote</p>
                <p className="mt-1.5 text-xs text-[#A7BEB3] leading-relaxed">
                  Ganchos, textos e estrutura visual montados em série com revisão humana rápida.
                </p>
              </div>

              <div className="rounded-2xl bg-[#040B08] border border-white/10 p-5">
                <div className="flex items-center gap-2.5 text-[#6EE7B7] mb-3">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span className="text-xs font-semibold">3. Distribuição</span>
                </div>
                <p className="text-sm font-semibold text-[#F2F7F4]">Múltiplos canais ativos</p>
                <p className="mt-1.5 text-xs text-[#A7BEB3] leading-relaxed">
                  Instagram, TikTok e YouTube alimentados por uma agenda previsível e repetível.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A7BEB3]">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                Sem depender de inspiração diária
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                Controle editorial em cada publicação
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                Escalável para novas páginas com método
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
