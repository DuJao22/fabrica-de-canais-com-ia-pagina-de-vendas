import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Cpu, UserCheck } from 'lucide-react';
import { MUSE_STAGES } from '../data/courseContent';

gsap.registerPlugin(ScrollTrigger);

export const MuseWorkflowSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.muse-step-btn', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentStage = MUSE_STAGES[activeIndex];

  return (
    <section
      id="muse"
      ref={sectionRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#040B08] border-y border-emerald-400/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] blur-[120px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(52,211,153,0.12) 0%, rgba(3,8,6,0) 72%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12 lg:mb-14">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Automação assistida com direção humana
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
            Tudo gerenciado com o Muse
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A7BEB3] leading-relaxed">
            Em vez de pular de ferramenta em ferramenta sem padrão, você acompanha uma linha clara
            de seis etapas — onde o Muse acelera o trabalho pesado e você mantém o controle do
            critério editorial. Clique nas etapas abaixo para ver como funciona na prática:
          </p>
        </div>

        {/* 6-Stage Horizontal Interactive Pipeline */}
        <div
          role="tablist"
          aria-label="Etapas do fluxo no Muse"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8"
        >
          {MUSE_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.step}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`muse-step-btn text-left rounded-xl p-4 border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1D15] border-[#34D399] shadow-[0_0_25px_rgba(52,211,153,0.16)]'
                    : 'bg-[#07110D] border-white/10 hover:border-emerald-400/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono-tabular text-xs font-semibold ${
                      isActive ? 'text-[#6EE7B7]' : 'text-[#728C7F]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  {idx < MUSE_STAGES.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-white/20 hidden lg:block" aria-hidden="true" />
                  )}
                </div>
                <p className="font-display text-sm sm:text-base font-bold text-[#F2F7F4]">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector Panel */}
        <div
          role="tabpanel"
          className="glass-prisma rounded-3xl border border-emerald-400/20 p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <span className="font-mono-tabular text-xs font-semibold text-[#6EE7B7]">
                Etapa {currentStage.step} de 06
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F7F4] mt-1">
                {currentStage.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#A7BEB3]">{currentStage.shortDesc}</p>
            </div>

            <div className="rounded-xl bg-[#040B08] border border-emerald-400/20 px-4 py-3 text-xs sm:text-sm text-[#F2F7F4] shrink-0">
              <span className="text-[#6EE7B7] font-medium">Entrega da etapa: </span>
              {currentStage.outputPreview}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#040B08]/90 border border-white/10 p-6">
              <div className="flex items-center gap-2.5 text-[#6EE7B7] mb-3">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-semibold">O que o Muse agiliza</span>
              </div>
              <p className="text-sm sm:text-base text-[#F2F7F4] leading-relaxed">
                {currentStage.museRole}
              </p>
            </div>

            <div className="rounded-2xl bg-[#040B08]/90 border border-white/10 p-6">
              <div className="flex items-center gap-2.5 text-[#E5B85C] mb-3">
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span className="text-xs font-semibold">Onde você mantém o comando</span>
              </div>
              <p className="text-sm sm:text-base text-[#F2F7F4] leading-relaxed">
                {currentStage.humanRole}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10 text-xs text-[#A7BEB3]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
              Ciclo contínuo: Ideias → Roteiros → Produção → Organização/Agendamento → Análise → Repetir e Melhorar
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + MUSE_STAGES.length) % MUSE_STAGES.length)
                }
                className="px-3 py-1.5 rounded-lg border border-white/15 hover:border-emerald-400/40 text-[#F2F7F4] transition-colors cursor-pointer"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % MUSE_STAGES.length)}
                className="px-3 py-1.5 rounded-lg border border-emerald-400/30 bg-emerald-400/10 hover:bg-emerald-400/20 text-[#6EE7B7] transition-colors cursor-pointer"
              >
                Próxima etapa
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
