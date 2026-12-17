import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ChevronDown,
  Clapperboard,
  Layers,
  Play,
  ShoppingBag,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { CHECKOUT_URL, COURSE_STATS } from '../data/courseContent';

gsap.registerPlugin(ScrollTrigger);

export const HeroCinematic: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardLeftRef = useRef<HTMLDivElement>(null);
  const cardCenterRef = useRef<HTMLDivElement>(null);
  const cardRightRef = useRef<HTMLDivElement>(null);
  const prismRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Dramatic masked reveal for hero text elements
      gsap.from('.hero-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.95,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Stagger floating panels entrance
      gsap.from('.hero-panel', {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 1.05,
        stagger: 0.14,
        delay: 0.2,
        ease: 'power3.out',
      });

      // ScrollTrigger parallax on background prism and hero mockups
      if (prismRef.current && sectionRef.current) {
        gsap.to(prismRef.current, {
          yPercent: 20,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (stageRef.current && sectionRef.current) {
        gsap.to(stageRef.current, {
          y: -60,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    // Mouse 3D parallax on hero mockup stage (desktop pointers only)
    const section = sectionRef.current;
    const handleMouseMove = (e: MouseEvent) => {
      if (!section || window.innerWidth < 1024) return;
      const rect = section.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;

      if (cardLeftRef.current) {
        gsap.to(cardLeftRef.current, {
          x: xNorm * -28,
          y: yNorm * -18,
          rotateY: xNorm * 8,
          rotateX: yNorm * -6,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
      if (cardCenterRef.current) {
        gsap.to(cardCenterRef.current, {
          x: xNorm * 16,
          y: yNorm * 12,
          rotateY: xNorm * 5,
          rotateX: yNorm * -4,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
      if (cardRightRef.current) {
        gsap.to(cardRightRef.current, {
          x: xNorm * 34,
          y: yNorm * -22,
          rotateY: xNorm * 9,
          rotateX: yNorm * -7,
          duration: 0.8,
          ease: 'power2.out',
        });
      }
    };

    section?.addEventListener('mousemove', handleMouseMove);
    return () => {
      section?.removeEventListener('mousemove', handleMouseMove);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="topo"
      ref={sectionRef}
      className="relative min-h-screen pt-24 pb-20 lg:pt-28 lg:pb-28 overflow-hidden flex flex-col justify-center"
    >
      {/* Volumetric & Prisma Refractive Background Layers */}
      <div ref={prismRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Deep emerald atmospheric spotlight */}
        <div
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1100px] h-[640px] rounded-full blur-[130px] animate-prisma"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(52,211,153,0.22) 0%, rgba(16,185,129,0.09) 42%, rgba(3,8,6,0) 75%)',
          }}
        />
        {/* Refracted prism diagonal beams */}
        <div
          className="hidden sm:block absolute top-10 left-[12%] w-[420px] h-[720px] -rotate-[24deg] opacity-30 blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(110,231,183,0.22) 0%, rgba(52,211,153,0.04) 55%, transparent 100%)',
          }}
        />
        <div
          className="hidden sm:block absolute top-0 right-[10%] w-[360px] h-[680px] rotate-[22deg] opacity-25 blur-2xl"
          style={{
            background:
              'linear-gradient(180deg, rgba(229,184,92,0.14) 0%, rgba(52,211,153,0.12) 48%, transparent 100%)',
          }}
        />

        {/* Subtle SVG orbital rings */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] opacity-[0.14]"
          viewBox="0 0 1000 1000"
          fill="none"
        >
          <circle cx="500" cy="500" r="290" stroke="#34D399" strokeWidth="0.7" strokeDasharray="4 8" />
          <circle cx="500" cy="500" r="410" stroke="#6EE7B7" strokeWidth="0.5" strokeOpacity="0.6" />
          <ellipse
            cx="500"
            cy="500"
            rx="470"
            ry="180"
            transform="rotate(-14 500 500)"
            stroke="#34D399"
            strokeWidth="0.6"
          />
        </svg>

        {/* Perspective floor grid */}
        <div className="absolute inset-x-0 bottom-0 h-[380px] perspective-grid opacity-55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Top Editorial Copy Block */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="hero-reveal overflow-hidden">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#6EE7B7] mb-4">
              Método prático de estruturação · Sem aparecer se não quiser
            </p>
          </div>

          <h1 className="hero-reveal font-display text-4xl sm:text-6xl lg:text-[4.35rem] font-extrabold tracking-[-0.03em] leading-[1.03] text-[#F2F7F4]">
            Pare de postar no escuro e construa sua{' '}
            <span className="bg-gradient-to-r from-[#6EE7B7] via-[#34D399] to-[#E5B85C] bg-clip-text text-transparent">
              Fábrica de Canais com IA
            </span>
          </h1>

          <p className="hero-reveal mt-6 text-base sm:text-lg lg:text-xl text-[#A7BEB3] max-w-2xl mx-auto leading-relaxed">
            Aprenda passo a passo a estruturar páginas e canais no Instagram, TikTok e YouTube,
            minerar produtos para TikTok Shop, Shopee e Mercado Livre Afiliados e gerenciar sua
            linha de produção com o auxílio do Muse.
          </p>

          {/* Primary + Secondary CTAs */}
          <div className="hero-reveal mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#34D399] to-[#10B981] text-[#03120B] font-semibold text-base hover:brightness-110 transition-all shadow-[0_0_40px_rgba(52,211,153,0.28)] whitespace-nowrap"
            >
              <span>Quero montar minha fábrica de canais</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#curriculo"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-emerald-400/25 bg-[#07110D]/80 text-[#F2F7F4] font-medium text-base hover:border-emerald-300/50 hover:bg-[#0B1712] transition-colors whitespace-nowrap"
            >
              <span>Ver o que vou aprender</span>
              <ChevronDown className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
            </a>
          </div>

          {/* Honest Micro-proofs */}
          <div className="hero-reveal mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs sm:text-sm text-[#A7BEB3]">
            <span className="font-mono-tabular text-[#F2F7F4] font-medium">
              {COURSE_STATS.modulesCount} módulos
            </span>
            <span aria-hidden="true" className="text-emerald-500/60">
              ·
            </span>
            <span className="font-mono-tabular text-[#F2F7F4] font-medium">
              {COURSE_STATS.lessonsCount} aulas
            </span>
            <span aria-hidden="true" className="text-emerald-500/60">
              ·
            </span>
            <span>Passo a passo do zero à rotina organizada</span>
          </div>
        </div>

        {/* 3D Floating Mockup Stage (Phone Mockups + Muse Command Panel) */}
        <div
          ref={stageRef}
          className="mt-14 lg:mt-16 relative max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7 items-center [perspective:1200px]"
        >
          {/* Left Floating Mockup: Short-Video & TikTok Shop Card */}
          <div
            ref={cardLeftRef}
            className="hero-panel glass-prisma rounded-2xl border border-emerald-400/15 p-5 shadow-2xl md:translate-y-6"
          >
            <div className="flex items-center justify-between text-xs text-[#A7BEB3] mb-4">
              <span className="font-medium text-[#F2F7F4]">TikTok · TikTok Shop</span>
              <span className="font-mono-tabular text-[#6EE7B7]">Canal 01</span>
            </div>

            {/* Phone-like 9:16 inner screen frame */}
            <div className="relative rounded-xl bg-[#040B08] border border-white/10 p-4 overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-emerald-500/15 to-transparent"
              />
              <div className="relative flex items-center justify-between mb-8">
                <span className="text-[11px] font-medium text-[#A7BEB3]">Achadinho · Sem rosto</span>
                <Clapperboard className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
              </div>

              <div className="relative space-y-2.5 my-4">
                <div className="h-2.5 w-3/4 rounded bg-white/10" />
                <div className="h-2.5 w-1/2 rounded bg-emerald-400/20" />
                <div className="mt-4 rounded-lg border border-emerald-400/20 bg-[#07150F] p-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F2F7F4] truncate">
                      Produto minerado na vitrine
                    </p>
                    <p className="text-[11px] text-[#A7BEB3] truncate">
                      Roteiro curto + demonstração direta
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Hero Focal Panel: Muse Orchestration Hub */}
          <div
            ref={cardCenterRef}
            className="hero-panel glass-prisma rounded-2xl border border-emerald-400/30 p-6 shadow-[0_24px_80px_rgba(16,185,129,0.16)]"
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <p className="text-xs text-[#6EE7B7] font-medium">Central de Produção</p>
                <h2 className="font-display text-lg font-bold text-[#F2F7F4]">Muse · Painel de Fluxo</h2>
              </div>
              <div className="w-9 h-9 rounded-xl bg-emerald-400/15 border border-emerald-400/25 flex items-center justify-center">
                <Workflow className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
              </div>
            </div>

            <div className="space-y-2.5">
              {[
                { label: '01. Ideia & Produto Minerado', detail: 'Shopee / ML / TikTok Shop' },
                { label: '02. Roteiro Estruturado', detail: 'Gancho visual · 35s' },
                { label: '03. Fila Multicanal', detail: 'Instagram · TikTok · YouTube' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-xl bg-[#040B08]/90 border border-white/10 px-3.5 py-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F2F7F4] truncate">{row.label}</p>
                    <p className="text-[11px] text-[#A7BEB3] truncate">{row.detail}</p>
                  </div>
                  <Sparkles className="w-3.5 h-3.5 text-[#6EE7B7] shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>

            <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-[#A7BEB3]">Código do módulo inicial</span>
              <span className="font-mono-tabular font-semibold text-[#E5B85C]">
                {COURSE_STATS.starterCode}
              </span>
            </div>
          </div>

          {/* Right Floating Mockup: Instagram Reels + YouTube Shorts */}
          <div
            ref={cardRightRef}
            className="hero-panel glass-prisma rounded-2xl border border-emerald-400/15 p-5 shadow-2xl md:translate-y-6"
          >
            <div className="flex items-center justify-between text-xs text-[#A7BEB3] mb-4">
              <span className="font-medium text-[#F2F7F4]">Instagram · YouTube</span>
              <span className="font-mono-tabular text-[#6EE7B7]">Canais 02 & 03</span>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl bg-[#040B08] border border-white/10 p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                  <Layers className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F2F7F4]">Instagram Reels</p>
                  <p className="text-[11px] text-[#A7BEB3] truncate">
                    Séries de achadinhos e listas úteis
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#040B08] border border-white/10 p-3.5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/15 flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#F2F7F4]">YouTube Shorts & Guias</p>
                  <p className="text-[11px] text-[#A7BEB3] truncate">
                    Comparativos de busca ativa no Mercado Livre
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#07150F] border border-emerald-400/20 px-3.5 py-2.5 text-[11px] text-[#A7BEB3]">
                Mesma base de pesquisa adaptada para múltiplos canais com clareza.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
