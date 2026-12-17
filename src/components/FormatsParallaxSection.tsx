import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FORMAT_ROW_BOTTOM, FORMAT_ROW_TOP, type ContentFormatCard } from '../data/courseContent';

gsap.registerPlugin(ScrollTrigger);

const FormatCard: React.FC<{ item: ContentFormatCard }> = ({ item }) => (
  <article className="w-[290px] sm:w-[340px] shrink-0 rounded-2xl border border-white/10 bg-[#07110D]/95 p-6 hover:border-emerald-400/35 transition-colors">
    <div className="text-xs font-medium text-[#6EE7B7] mb-2">{item.platform}</div>
    <h3 className="font-display text-lg font-bold text-[#F2F7F4]">{item.title}</h3>
    <p className="mt-2 text-sm text-[#A7BEB3] leading-relaxed">{item.angle}</p>
    <div className="mt-4 pt-3 border-t border-white/10 text-xs font-mono-tabular text-[#728C7F]">
      {item.structure}
    </div>
  </article>
);

export const FormatsParallaxSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const rowTopRef = useRef<HTMLDivElement>(null);
  const rowBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (rowTopRef.current && sectionRef.current) {
        gsap.fromTo(
          rowTopRef.current,
          { xPercent: 4 },
          {
            xPercent: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (rowBottomRef.current && sectionRef.current) {
        gsap.fromTo(
          rowBottomRef.current,
          { xPercent: -16 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Formatos de conteúdo replicáveis"
      className="relative py-24 lg:py-28 overflow-hidden bg-[#040B08] border-y border-emerald-400/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Formatos em movimento
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
            Modelos de conteúdo que abastecem vários canais ao mesmo tempo
          </h2>
          <p className="mt-4 text-base text-[#A7BEB3] leading-relaxed">
            Você não precisa inventar a roda em cada postagem. A fábrica trabalha com formatos
            claros que se adaptam a dezenas de produtos e categorias.
          </p>
        </div>
      </div>

      {/* Edge gradient masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[#040B08] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[#040B08] to-transparent"
      />

      <div className="space-y-5">
        {/* Row 1 moving left on scroll */}
        <div ref={rowTopRef} className="flex gap-5 px-4 will-change-transform">
          {[...FORMAT_ROW_TOP, ...FORMAT_ROW_TOP].map((item, idx) => (
            <FormatCard key={`top-${item.title}-${idx}`} item={item} />
          ))}
        </div>

        {/* Row 2 moving right on scroll */}
        <div ref={rowBottomRef} className="flex gap-5 px-4 will-change-transform">
          {[...FORMAT_ROW_BOTTOM, ...FORMAT_ROW_BOTTOM].map((item, idx) => (
            <FormatCard key={`bot-${item.title}-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};
