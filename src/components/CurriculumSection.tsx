import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, ChevronDown, ListChecks } from 'lucide-react';
import { COURSE_MODULES, COURSE_STATS } from '../data/courseContent';

gsap.registerPlugin(ScrollTrigger);

export const CurriculumSection: React.FC = () => {
  const [openModules, setOpenModules] = useState<string[]>(['01', '12']);
  const sectionRef = useRef<HTMLElement>(null);
  const modulesCounterRef = useRef<HTMLSpanElement>(null);
  const lessonsCounterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Honest animated counters for exact real course data: 14 modules, 49 lessons
      const modCounter = { val: 0 };
      const lesCounter = { val: 0 };

      gsap.to(modCounter, {
        val: COURSE_STATS.modulesCount,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
        onUpdate: () => {
          if (modulesCounterRef.current) {
            modulesCounterRef.current.textContent = String(Math.round(modCounter.val));
          }
        },
      });

      gsap.to(lesCounter, {
        val: COURSE_STATS.lessonsCount,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
        onUpdate: () => {
          if (lessonsCounterRef.current) {
            lessonsCounterRef.current.textContent = String(Math.round(lesCounter.val));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleModule = (num: string) => {
    setOpenModules((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const expandAll = () => {
    if (openModules.length === COURSE_MODULES.length) {
      setOpenModules(['01']);
    } else {
      setOpenModules(COURSE_MODULES.map((m) => m.number));
    }
  };

  return (
    <section
      id="curriculo"
      ref={sectionRef}
      className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Grade completa do curso
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
            Tudo organizado em sequência lógica do começo à rotina
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A7BEB3] leading-relaxed">
            Sem aulas soltas nem conteúdo genérico para encher linguiça. Cada módulo cumpre uma
            etapa específica para você tirar sua operação do papel.
          </p>
        </div>

        {/* Honest Counters */}
        <div className="flex items-center gap-6 sm:gap-8 rounded-2xl border border-emerald-400/20 bg-[#07110D] px-6 py-5 shrink-0">
          <div>
            <span
              ref={modulesCounterRef}
              className="font-display font-mono-tabular text-3xl sm:text-4xl font-extrabold text-[#F2F7F4]"
            >
              {COURSE_STATS.modulesCount}
            </span>
            <p className="text-xs sm:text-sm text-[#A7BEB3] mt-0.5">Módulos completos</p>
          </div>
          <div className="h-10 w-px bg-white/10" aria-hidden="true" />
          <div>
            <span
              ref={lessonsCounterRef}
              className="font-display font-mono-tabular text-3xl sm:text-4xl font-extrabold text-[#6EE7B7]"
            >
              {COURSE_STATS.lessonsCount}
            </span>
            <p className="text-xs sm:text-sm text-[#A7BEB3] mt-0.5">Aulas passo a passo</p>
          </div>
        </div>
      </div>

      {/* Expand/Collapse control */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#A7BEB3]">
          <BookOpen className="w-4 h-4 text-[#6EE7B7]" aria-hidden="true" />
          <span>Clique em qualquer módulo para ver os tópicos abordados</span>
        </div>
        <button
          type="button"
          onClick={expandAll}
          className="text-xs sm:text-sm font-medium text-[#6EE7B7] hover:text-[#34D399] transition-colors cursor-pointer whitespace-nowrap"
        >
          {openModules.length === COURSE_MODULES.length ? 'Recolher módulos' : 'Expandir todos'}
        </button>
      </div>

      {/* 14 Modules Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {COURSE_MODULES.map((mod) => {
          const isOpen = openModules.includes(mod.number);
          const panelId = `module-panel-${mod.number}`;
          const btnId = `module-btn-${mod.number}`;

          return (
            <div
              key={mod.number}
              className={`rounded-2xl border transition-colors ${
                mod.highlight
                  ? 'border-emerald-400/35 bg-[#081610]'
                  : 'border-white/10 bg-[#07110D] hover:border-emerald-400/25'
              }`}
            >
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleModule(mod.number)}
                className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono-tabular mb-1.5">
                    <span className="text-[#6EE7B7] font-semibold">Módulo {mod.number}</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span className="text-[#A7BEB3]">
                      {mod.lessons} {mod.lessons === 1 ? 'aula' : 'aulas'}
                    </span>
                    {mod.highlight && (
                      <>
                        <span aria-hidden="true" className="text-white/25">
                          ·
                        </span>
                        <span className="text-[#E5B85C] font-medium">Destaque inicial</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2F7F4] leading-snug">
                    {mod.title}
                  </h3>
                </div>

                <ChevronDown
                  className={`w-5 h-5 text-[#A7BEB3] shrink-0 mt-1 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#6EE7B7]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className="px-5 sm:px-6 pb-6 pt-1 border-t border-white/10"
                >
                  <p className="mt-3 text-sm text-[#A7BEB3] leading-relaxed">{mod.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {mod.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-[#F2F7F4]/90"
                      >
                        <ListChecks
                          className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
