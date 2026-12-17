import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clapperboard, Compass, Cpu, Grid3X3, PlaySquare, Repeat } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const WhatYouBuildSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.build-card', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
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
          Visão clara do que sai do papel
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
          O que você vai construir passo a passo
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#A7BEB3] leading-relaxed">
          Em vez de aprender teorias soltas, você constrói ativos digitais conectados entre si —
          com identidade própria, catálogo de conteúdos e fluxo assistido.
        </p>
      </div>

      {/* Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {/* Card 1: Wide focal card - Multi-platform channels */}
        <article className="build-card md:col-span-4 rounded-2xl border border-emerald-400/20 bg-[#07110D] p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="font-mono-tabular text-xs font-medium text-[#6EE7B7]">
                01. Estrutura multicanal
              </span>
              <Grid3X3 className="w-5 h-5 text-[#6EE7B7]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F7F4]">
              Páginas e canais no Instagram, TikTok e YouTube
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed max-w-2xl">
              Você aprende a estruturar perfis temáticos do zero — nome, posicionamento, bio,
              organização visual e linha editorial — preparados para publicar vídeos curtos e
              médios de forma coordenada nas três principais redes.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                name: 'Instagram',
                detail: 'Páginas temáticas com Reels e séries que geram salvamentos',
              },
              {
                name: 'TikTok',
                detail: 'Canais ágeis focados em retenção, ritmo e vitrine integrada',
              },
              {
                name: 'YouTube',
                detail: 'Shorts de alcance + vídeos buscáveis que continuam sendo achados',
              },
            ].map((net) => (
              <div key={net.name} className="rounded-xl bg-[#040B08] border border-white/10 p-4">
                <p className="font-display text-sm font-semibold text-[#F2F7F4]">{net.name}</p>
                <p className="mt-1 text-xs text-[#A7BEB3] leading-relaxed">{net.detail}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Card 2: Product mining */}
        <article className="build-card md:col-span-2 rounded-2xl border border-white/10 bg-[#07110D] p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 mb-5">
              <span className="font-mono-tabular text-xs font-medium text-[#6EE7B7]">
                02. Curadoria
              </span>
              <Compass className="w-5 h-5 text-[#6EE7B7]" aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4]">
              Mineração de produtos com critério
            </h3>
            <p className="mt-3 text-sm text-[#A7BEB3] leading-relaxed">
              Chega de escolher produtos no chute. Você aprende a analisar utilidade, apelo em
              vídeo, clareza de oferta e avaliações para abastecer suas pautas sem faltar assunto.
            </p>
          </div>
          <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#A7BEB3]">
            Integrado ao TikTok Shop, Shopee Afiliados e Mercado Livre Afiliados.
          </p>
        </article>

        {/* Card 3: Batch creation */}
        <article className="build-card md:col-span-3 rounded-2xl border border-white/10 bg-[#07110D] p-7">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="font-mono-tabular text-xs font-medium text-[#6EE7B7]">
              03. Escala de produção
            </span>
            <Clapperboard className="w-5 h-5 text-[#6EE7B7]" aria-hidden="true" />
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4]">
            Criação de vários conteúdos sem gravar o rosto
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">
            Estruture blocos de roteiros, cortes visuais, narrações e legendas em lote. Em vez de
            sofrer por um único vídeo por semana, você monta um estoque organizado de publicações
            para diferentes formatos.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#F2F7F4]">
            <span className="inline-flex items-center gap-1.5">
              <PlaySquare className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              Reels & Shorts
            </span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Repeat className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
              Adaptação entre redes
            </span>
          </div>
        </article>

        {/* Card 4: Muse orchestration */}
        <article className="build-card md:col-span-3 rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-[#07150F] to-[#050C09] p-7">
          <div className="flex items-center justify-between gap-4 mb-5">
            <span className="font-mono-tabular text-xs font-medium text-[#6EE7B7]">
              04. Gestão assistida
            </span>
            <Cpu className="w-5 h-5 text-[#6EE7B7]" aria-hidden="true" />
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4]">
            Operação organizada com o Muse
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">
            O Muse entra como o motor operacional da sua fábrica: ajuda a transformar ideias em
            roteiros, acelerar a montagem, organizar filas de publicação e manter tudo sob seu
            comando sem bagunça de planilhas soltas.
          </p>
          <div className="mt-5 pt-4 border-t border-white/10 text-xs text-[#6EE7B7] font-medium">
            Automação assistida com direção e revisão humana.
          </div>
        </article>
      </div>
    </section>
  );
};
