import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Clapperboard,
  Compass,
  Play,
  Repeat,
  ShoppingBag,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { COURSE_STATS } from '../data/courseContent';

const TOTAL_HERO_STAGES = 4;

const STAGE_LABELS = [
  '01 · Visão',
  '02 · O Método',
  '03 · 3 Passos',
  '04 · Vídeo',
];

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function bandOpacity(p: number, start: number, peakIn: number, peakOut: number, end: number): number {
  if (p <= start || p >= end) return 0;
  if (p < peakIn) return clamp01((p - start) / (peakIn - start));
  if (p > peakOut) return clamp01((end - p) / (end - peakOut));
  return 1;
}

export const HeroCinematic: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // Direct DOM refs for 60fps GPU-composited scroll transforms
  const scene0Ref = useRef<HTMLDivElement>(null);
  const scene1Ref = useRef<HTMLDivElement>(null);
  const scene2Ref = useRef<HTMLDivElement>(null);
  const scene3Ref = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  const [activeStage, setActiveStage] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let rafId: number | null = null;
    let lastStage = 0;

    const updateTargetFromScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        targetProgressRef.current = 0;
        return;
      }
      targetProgressRef.current = clamp01(-rect.top / scrollable);
    };

    const applyVisuals = (p: number) => {
      // Scene 0 (0.00 -> 0.30): Canal sem rosto
      if (scene0Ref.current) {
        const op0 = p < 0.28 ? 1 - clamp01((p - 0.16) / 0.12) : 0;
        const sc0 = 1 + clamp01(p / 0.3) * 0.15;
        const ty0 = -clamp01(p / 0.3) * 28;
        scene0Ref.current.style.opacity = String(op0);
        scene0Ref.current.style.transform = `translate3d(0, ${ty0}px, 0) scale(${sc0})`;
      }

      // Scene 1 (0.18 -> 0.56): Ideias & roteiro com IA
      if (scene1Ref.current) {
        const op1 = bandOpacity(p, 0.16, 0.26, 0.44, 0.56);
        const local1 = clamp01((p - 0.16) / 0.4);
        const sc1 = 1.04 + local1 * 0.14;
        const tx1 = (0.5 - local1) * 32;
        scene1Ref.current.style.opacity = String(op1);
        scene1Ref.current.style.transform = `translate3d(${tx1}px, 0, 0) scale(${sc1})`;
      }

      // Scene 2 (0.44 -> 0.80): Narração, edição e os 3 passos
      if (scene2Ref.current) {
        const op2 = bandOpacity(p, 0.44, 0.54, 0.68, 0.8);
        const local2 = clamp01((p - 0.44) / 0.36);
        const sc2 = 1 + local2 * 0.12;
        const ty2 = (0.5 - local2) * 26;
        scene2Ref.current.style.opacity = String(op2);
        scene2Ref.current.style.transform = `translate3d(0, ${ty2}px, 0) scale(${sc2})`;
      }

      // Scene 3 (0.68 -> 1.00): Publicação & rotina
      if (scene3Ref.current) {
        const op3 = clamp01((p - 0.68) / 0.12);
        const local3 = clamp01((p - 0.68) / 0.32);
        const sc3 = 1.08 - local3 * 0.06;
        scene3Ref.current.style.opacity = String(op3);
        scene3Ref.current.style.transform = `translate3d(0, ${(1 - local3) * 18}px, 0) scale(${sc3})`;
      }

      // Synchronized 4 text stages with smooth fade, slide, and blur transitions
      const ranges: [number, number, number, number][] = [
        [-0.1, 0.0, 0.19, 0.26],
        [0.21, 0.28, 0.43, 0.5],
        [0.45, 0.52, 0.68, 0.75],
        [0.7, 0.78, 1.0, 1.15],
      ];

      ranges.forEach(([s, pin, pout, e], idx) => {
        const el = stageRefs.current[idx];
        if (!el) return;

        let op = 1;
        let ty = 0;
        let blur = 0;

        if (idx === 0 && p < pin) {
          op = 1;
        } else if (idx === 3 && p >= pin) {
          op = 1;
        } else if (p <= s || p >= e) {
          op = 0;
          ty = p <= s ? 26 : -26;
          blur = 8;
        } else if (p < pin) {
          const t = (p - s) / (pin - s);
          op = t;
          ty = (1 - t) * 26;
          blur = (1 - t) * 7;
        } else if (p > pout) {
          const t = (e - p) / (e - pout);
          op = t;
          ty = (1 - t) * -24;
          blur = (1 - t) * 7;
        }

        el.style.opacity = String(op);
        el.style.transform = `translate3d(0, ${ty}px, 0)`;
        el.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : 'none';
        el.style.pointerEvents = op > 0.55 ? 'auto' : 'none';
      });

      // Discreet hero progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
      }

      // Fade out scroll hint once user scrolls
      if (scrollHintRef.current) {
        const hintOp = 1 - clamp01(p / 0.06);
        scrollHintRef.current.style.opacity = String(hintOp);
      }

      const stageIdx = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
      if (stageIdx !== lastStage) {
        lastStage = stageIdx;
        setActiveStage(stageIdx);
      }
    };

    const tick = () => {
      const target = targetProgressRef.current;
      const curr = currentProgressRef.current;
      const next = Math.abs(target - curr) < 0.0005 ? target : curr + (target - curr) * 0.16;
      currentProgressRef.current = next;
      applyVisuals(next);
      rafId = requestAnimationFrame(tick);
    };

    updateTargetFromScroll();
    applyVisuals(targetProgressRef.current);
    rafId = requestAnimationFrame(tick);

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
    };
  }, [prefersReducedMotion]);

  const scrollToHeroStage = (stageIndex: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const targetP = stageIndex === 0 ? 0.01 : stageIndex === 1 ? 0.35 : stageIndex === 2 ? 0.6 : 0.92;
    const top = el.offsetTop + scrollable * targetP;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const scrollToVideoOne = () => {
    const videoEl = document.getElementById('video-beneficios');
    if (videoEl) {
      videoEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  // Reduced-motion clean static fallback
  if (prefersReducedMotion) {
    return (
      <section id="topo" className="relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 20%, rgba(52,211,153,0.18) 0%, rgba(3,8,6,0) 70%)',
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7]">
            Método prático de estruturação · Sem aparecer se não quiser
          </p>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] leading-[1.04] text-[#F2F7F4]">
            Pare de postar no escuro e construa sua{' '}
            <span className="bg-gradient-to-r from-[#6EE7B7] via-[#34D399] to-[#E5B85C] bg-clip-text text-transparent">
              Fábrica de Canais com IA
            </span>
          </h1>
          <p className="text-base sm:text-lg text-[#A7BEB3] max-w-2xl mx-auto leading-relaxed">
            Estruture canais no Instagram, TikTok e YouTube, minere produtos para afiliados e
            gerencie tudo com o Muse em 3 etapas: nicho e ideias, roteiro e produção com IA, e
            publicação em rotina.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#A7BEB3]">
            <span className="font-mono-tabular text-[#F2F7F4] font-medium">
              {COURSE_STATS.modulesCount} módulos
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#F2F7F4] font-medium">
              {COURSE_STATS.lessonsCount} aulas
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-[#6EE7B7] font-medium">Acesso imediato</span>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={scrollToVideoOne}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#34D399] to-[#10B981] text-[#03120B] font-bold text-base cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Assistir ao vídeo e liberar a oferta</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="topo"
      ref={sectionRef}
      aria-label="Apresentação principal Fábrica de Canais com IA"
      className="relative h-[440vh] supports-[height:100dvh]:h-[440dvh]"
    >
      {/* Sticky Fullscreen Cinema Viewport */}
      <div className="sticky top-0 h-screen supports-[height:100dvh]:h-[100dvh] w-full overflow-hidden flex flex-col justify-between bg-[#030806]">
        {/* === FILM BACKGROUND SCENES (4 crossfading layers) === */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {/* Scene 0: Canal sem rosto (Poster 1 + perspective grid + volumetric spotlight) */}
          <div ref={scene0Ref} className="absolute inset-0 will-change-transform">
            <img
              src="/assets/aistudio/video1-poster.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-30 mix-blend-lighten"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(52,211,153,0.18) 0%, rgba(3,8,6,0.78) 58%, #030806 96%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-[340px] perspective-grid opacity-55" />
          </div>

          {/* Scene 1: Ideias & roteiro com IA (Poster 2 + prism beams + Muse UI layer) */}
          <div ref={scene1Ref} className="absolute inset-0 opacity-0 will-change-transform">
            <img
              src="/assets/aistudio/video2-poster.jpg"
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-30 mix-blend-lighten"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 80% 70% at 52% 48%, rgba(16,185,129,0.22) 0%, rgba(3,8,6,0.82) 60%, #030806 95%)',
              }}
            />
            {/* Decorative floating Muse frame layer */}
            <div className="hidden md:block absolute right-[7%] top-[20%] w-[280px] rounded-2xl border border-emerald-400/20 bg-[#040B08]/75 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] text-[#6EE7B7] font-mono-tabular mb-2">
                <span>MUSE · ROTEIRO</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="space-y-2">
                <div className="h-2 w-4/5 rounded bg-emerald-400/25" />
                <div className="h-2 w-3/5 rounded bg-white/10" />
                <div className="h-2 w-2/3 rounded bg-white/10" />
              </div>
            </div>
          </div>

          {/* Scene 2: Narração, edição e os 3 passos (Orbits + dark studio geometry) */}
          <div ref={scene2Ref} className="absolute inset-0 opacity-0 will-change-transform">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(52,211,153,0.22) 0%, rgba(6,18,13,0.88) 52%, #030806 90%)',
              }}
            />
            <svg
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1050px] h-[1050px] opacity-25"
              viewBox="0 0 1000 1000"
              fill="none"
            >
              <circle cx="500" cy="500" r="280" stroke="#34D399" strokeWidth="0.9" strokeDasharray="5 9" />
              <circle cx="500" cy="500" r="400" stroke="#6EE7B7" strokeWidth="0.7" strokeOpacity="0.6" />
              <ellipse
                cx="500"
                cy="500"
                rx="460"
                ry="180"
                transform="rotate(-16 500 500)"
                stroke="#34D399"
                strokeWidth="0.8"
              />
            </svg>
          </div>

          {/* Scene 3: Publicação, rotina e entrada para o vídeo */}
          <div ref={scene3Ref} className="absolute inset-0 opacity-0 will-change-transform">
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 75% 60% at 50% 50%, rgba(52,211,153,0.20) 0%, rgba(229,184,92,0.08) 40%, #030806 85%)',
              }}
            />
            <div className="absolute inset-x-0 bottom-0 h-[320px] perspective-grid opacity-45" />
          </div>

          {/* Persistent Dark Readability Vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(3,8,6,0.72) 0%, rgba(3,8,6,0.25) 35%, rgba(3,8,6,0.45) 72%, rgba(3,8,6,0.92) 100%)',
            }}
          />
        </div>

        {/* Top Spacer for Fixed TopBar */}
        <div className="h-16 shrink-0" aria-hidden="true" />

        {/* === CENTER SYNCHRONIZED TEXT STAGES === */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div className="relative w-full max-w-5xl min-h-[360px] sm:min-h-[340px] flex items-center justify-center">
            {/* ETAPA 1: Selo + Fábrica de Canais com IA + Headline atual */}
            <div
              ref={(el) => {
                stageRefs.current[0] = el;
              }}
              className="absolute inset-x-0 text-center px-2 will-change-transform"
            >
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#6EE7B7] mb-3">
                Método prático de estruturação · Sem aparecer se não quiser
              </p>
              <p className="font-mono-tabular text-xs sm:text-sm uppercase tracking-[0.2em] text-[#A7BEB3] mb-3">
                Fábrica de Canais com IA
              </p>
              <h1 className="font-display text-3xl sm:text-5xl lg:text-[4.15rem] font-extrabold tracking-[-0.03em] leading-[1.04] text-[#F2F7F4] max-w-4xl mx-auto">
                Pare de postar no escuro e construa sua{' '}
                <span className="bg-gradient-to-r from-[#6EE7B7] via-[#34D399] to-[#E5B85C] bg-clip-text text-transparent">
                  Fábrica de Canais com IA
                </span>
              </h1>
              <p className="mt-5 text-sm sm:text-lg text-[#A7BEB3] max-w-2xl mx-auto leading-relaxed">
                Estruture canais no Instagram, TikTok e YouTube, minere produtos para afiliados e
                organize sua produção com auxílio do Muse.
              </p>
            </div>

            {/* ETAPA 2: Dor / Promessa do método (sem promessa de renda) */}
            <div
              ref={(el) => {
                stageRefs.current[1] = el;
              }}
              className="absolute inset-x-0 text-center px-2 opacity-0 pointer-events-none will-change-transform"
            >
              <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
                Do bloqueio criativo à linha de produção
              </p>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F2F7F4] max-w-4xl mx-auto">
                Chega de abrir a tela sem saber o que postar ou desistir na primeira semana
              </h2>
              <p className="mt-5 text-sm sm:text-lg text-[#A7BEB3] max-w-2xl mx-auto leading-relaxed">
                Mesmo com pouco tempo livre e sem querer aparecer na câmera, você aprende um processo
                passo a passo para tirar múltiplos canais do zero com método, constância e
                organização.
              </p>
            </div>

            {/* ETAPA 3: Os 3 passos + Selos de confiança (14 módulos · 49 aulas · acesso imediato) */}
            <div
              ref={(el) => {
                stageRefs.current[2] = el;
              }}
              className="absolute inset-x-0 px-1 opacity-0 pointer-events-none will-change-transform"
            >
              <div className="text-center mb-5 sm:mb-7">
                <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-2">
                  Como a operação roda na prática
                </p>
                <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F2F7F4]">
                  Três passos claros do começo à rotina
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 max-w-4xl mx-auto">
                <div className="glass-prisma rounded-2xl border border-emerald-400/20 p-4 sm:p-5 text-left">
                  <div className="flex items-center gap-2 text-[#6EE7B7] text-xs font-mono-tabular mb-1.5">
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>01. Nicho e ideias</span>
                  </div>
                  <p className="font-display text-base sm:text-lg font-bold text-[#F2F7F4]">
                    Escolha de tema e mineração
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#A7BEB3] leading-snug">
                    Seleção de produtos no TikTok Shop, Shopee e Mercado Livre Afiliados.
                  </p>
                </div>

                <div className="glass-prisma rounded-2xl border border-emerald-400/30 p-4 sm:p-5 text-left">
                  <div className="flex items-center gap-2 text-[#6EE7B7] text-xs font-mono-tabular mb-1.5">
                    <Clapperboard className="w-4 h-4" aria-hidden="true" />
                    <span>02. Roteiro e IA</span>
                  </div>
                  <p className="font-display text-base sm:text-lg font-bold text-[#F2F7F4]">
                    Produção assistida com Muse
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#A7BEB3] leading-snug">
                    Roteiros, narração e peças visuais montadas em lotes sem mostrar o rosto.
                  </p>
                </div>

                <div className="glass-prisma rounded-2xl border border-emerald-400/20 p-4 sm:p-5 text-left">
                  <div className="flex items-center gap-2 text-[#6EE7B7] text-xs font-mono-tabular mb-1.5">
                    <Repeat className="w-4 h-4" aria-hidden="true" />
                    <span>03. Rotina organizada</span>
                  </div>
                  <p className="font-display text-base sm:text-lg font-bold text-[#F2F7F4]">
                    Publicação multicanal
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#A7BEB3] leading-snug">
                    Instagram, TikTok e YouTube abastecidos com frequência sustentável.
                  </p>
                </div>
              </div>

              {/* Selos de confiança exigidos */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-[#A7BEB3]">
                <span className="font-mono-tabular text-[#F2F7F4] font-semibold">
                  {COURSE_STATS.modulesCount} módulos
                </span>
                <span aria-hidden="true" className="text-emerald-400/60">
                  ·
                </span>
                <span className="font-mono-tabular text-[#F2F7F4] font-semibold">
                  {COURSE_STATS.lessonsCount} aulas
                </span>
                <span aria-hidden="true" className="text-emerald-400/60">
                  ·
                </span>
                <span className="text-[#6EE7B7] font-semibold">Acesso imediato</span>
              </div>
            </div>

            {/* ETAPA 4: Chamada final do Hero -> rola até o primeiro vídeo (NÃO direto ao checkout) */}
            <div
              ref={(el) => {
                stageRefs.current[3] = el;
              }}
              className="absolute inset-x-0 text-center px-2 opacity-0 pointer-events-none will-change-transform"
            >
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
                <Workflow className="w-4 h-4" aria-hidden="true" />
                <span>Antes de ver a oferta</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[1.06] text-[#F2F7F4] max-w-3xl mx-auto">
                Veja o método em movimento no vídeo logo abaixo
              </h2>
              <p className="mt-4 text-sm sm:text-lg text-[#A7BEB3] max-w-2xl mx-auto leading-relaxed">
                Assista ao primeiro vídeo de apresentação (30 segundos) para liberar automaticamente
                todos os detalhes da página, os programas de afiliados, os 14 módulos e o acesso ao
                curso.
              </p>

              <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={scrollToVideoOne}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#34D399] to-[#10B981] text-[#03120B] font-bold text-base hover:brightness-110 transition-all shadow-[0_0_40px_rgba(52,211,153,0.3)] cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Assistir ao vídeo e liberar a oferta</span>
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#728C7F]">
                <span className="inline-flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                  TikTok Shop · Shopee · Mercado Livre
                </span>
                <span aria-hidden="true">·</span>
                <span>Código {COURSE_STATS.starterCode} no módulo inicial</span>
              </div>
            </div>
          </div>
        </div>

        {/* === BOTTOM HUD: Discreet Progress Indicator + "Role para continuar" === */}
        <div className="relative z-10 pb-5 sm:pb-7 px-4 sm:px-6 lg:px-8 max-w-6xl w-full mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Discreet 4-stage clickable progress indicator */}
            <div className="w-full sm:w-auto flex flex-col gap-2">
              <div className="flex items-center gap-2 sm:gap-3">
                {STAGE_LABELS.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => scrollToHeroStage(idx)}
                    className={`text-[11px] font-mono-tabular transition-colors cursor-pointer whitespace-nowrap ${
                      activeStage === idx
                        ? 'text-[#6EE7B7] font-semibold'
                        : 'text-[#728C7F] hover:text-[#A7BEB3]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="h-[3px] w-full sm:w-72 rounded-full bg-white/10 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-full origin-left bg-gradient-to-r from-[#10B981] via-[#34D399] to-[#E5B85C] will-change-transform"
                  style={{ transform: 'scaleX(0.04)' }}
                />
              </div>
            </div>

            {/* "Role para continuar" hint that fades away on scroll */}
            <div
              ref={scrollHintRef}
              className="flex items-center gap-2 text-xs text-[#A7BEB3] transition-opacity"
            >
              <span>Role para continuar</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#6EE7B7] animate-bounce" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
