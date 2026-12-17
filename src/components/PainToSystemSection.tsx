import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PAIN_POINTS } from '../data/courseContent';

gsap.registerPlugin(ScrollTrigger);

export const PainToSystemSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.pain-card', {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="metodo"
      ref={containerRef}
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Narrative Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Para quem cansou de tentar no improviso
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4] leading-[1.08]">
            Se você já pensou que todo mundo consegue menos você...
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#A7BEB3] leading-relaxed">
            Ver dezenas de perfis postando todos os dias enquanto você trava diante da tela dá a
            impressão de que falta dom ou tempo sobrando. Na prática, o que falta quase sempre é
            estrutura.
          </p>

          <div className="mt-8 rounded-2xl border border-emerald-400/20 bg-[#07110D] p-6">
            <h3 className="font-display text-lg font-semibold text-[#F2F7F4]">
              A virada para um sistema real
            </h3>
            <p className="mt-2 text-sm text-[#A7BEB3] leading-relaxed">
              Quando você sai da tentativa aleatória e passa a seguir uma sequência — mineração de
              produtos, formatos prontos, apoio de IA e fila organizada no Muse — criar deixa de ser
              um peso diário e vira um processo que cabe na sua semana.
            </p>
            <a
              href="#zoom-fabrica"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#6EE7B7] hover:text-[#34D399] transition-colors"
            >
              <span>Entender como a fábrica funciona</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right Empathic Cards */}
        <div className="lg:col-span-7 space-y-5">
          {PAIN_POINTS.map((item, idx) => (
            <article
              key={item.id}
              className="pain-card rounded-2xl border border-white/10 bg-[#07110D]/90 p-6 sm:p-7 hover:border-emerald-400/30 transition-colors"
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="font-mono-tabular text-xs font-medium text-[#6EE7B7]">
                  0{idx + 1}. Situação comum
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-semibold text-[#F2F7F4] leading-snug">
                {item.thought}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">
                {item.reality}
              </p>

              <div className="mt-4 pt-4 border-t border-white/10 text-sm text-[#F2F7F4] leading-relaxed">
                <span className="font-semibold text-[#6EE7B7]">No método: </span>
                {item.shift}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
