import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, SearchCheck, ShoppingBag, Store } from 'lucide-react';
import { AFFILIATE_PLATFORMS } from '../data/courseContent';

gsap.registerPlugin(ScrollTrigger);

const PLATFORM_ICONS = [ShoppingBag, Store, SearchCheck];

export const AffiliatesMiningSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.affiliate-card', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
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

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="max-w-3xl mb-12 lg:mb-16">
        <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
          Mineração e direcionamento inteligente
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
          Três ecossistemas de afiliados conectados ao mesmo processo
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#A7BEB3] leading-relaxed">
          Cada plataforma tem um comportamento diferente de público. No curso, você entende o
          papel de cada uma para escolher produtos com critério — sem sair espalhando links
          aleatórios e respeitando as regras de cada programa.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {AFFILIATE_PLATFORMS.map((plat, index) => {
          const Icon = PLATFORM_ICONS[index] || ShoppingBag;
          return (
            <article
              key={plat.name}
              className="affiliate-card group rounded-2xl border border-white/10 bg-[#07110D] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/35 hover:shadow-[0_20px_50px_rgba(16,185,129,0.08)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-emerald-400/10 border border-emerald-400/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#6EE7B7]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-medium text-[#A7BEB3]">{plat.accentTag}</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#F2F7F4]">{plat.name}</h3>
                <p className="mt-1 text-sm font-medium text-[#6EE7B7]">{plat.role}</p>

                <p className="mt-4 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">
                  {plat.summary}
                </p>

                <ul className="mt-6 space-y-3 pt-5 border-t border-white/10">
                  {plat.methodFocus.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#F2F7F4]/90 leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
