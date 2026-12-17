import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Lock } from 'lucide-react';
import { TopBar } from './components/TopBar';
import { HeroCinematic } from './components/HeroCinematic';
import { PlatformMarquee } from './components/PlatformMarquee';
import { PainToSystemSection } from './components/PainToSystemSection';
import { ZoomParallaxSection } from './components/ZoomParallaxSection';
import { WhatYouBuildSection } from './components/WhatYouBuildSection';
import { FormatsParallaxSection } from './components/FormatsParallaxSection';
import { AffiliatesMiningSection } from './components/AffiliatesMiningSection';
import { MuseWorkflowSection } from './components/MuseWorkflowSection';
import { CurriculumSection } from './components/CurriculumSection';
import { StarterModuleSection } from './components/StarterModuleSection';
import { AudienceAndSocialSlot } from './components/AudienceAndSocialSlot';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { MobileStickyCta } from './components/MobileStickyCta';
import { HtmlVideoSection } from './components/HtmlVideoSection';

gsap.registerPlugin(ScrollTrigger);

const REQUIRED_WATCH_PERCENT = 50;

export default function App() {
  const [watchedPercent, setWatchedPercent] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const handleWatchProgress = (percent: number, reachedThreshold: boolean) => {
    setWatchedPercent((prev) => (percent > prev ? percent : prev));
    if (reachedThreshold) {
      setIsUnlocked(true);
    }
  };

  useEffect(() => {
    if (!isUnlocked) return;
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
    };
  }, [isUnlocked]);

  return (
    <div
      className={`min-h-screen bg-[#030806] text-[#F2F7F4] relative bg-film-grain ${
        isUnlocked ? 'pb-14 md:pb-0' : ''
      }`}
    >
      {/* 1. Topbar mínima + barra de progresso de leitura (sem link de checkout antes de liberar) */}
      <TopBar isUnlocked={isUnlocked} />

      <main>
        {/* 2. Hero cinematográfico dirigido pelo scroll */}
        <HeroCinematic />

        {/* Vídeo 1 (MP4 real): Benefícios e etapas com trava de 50% por tempo assistido */}
        <HtmlVideoSection
          id="video-beneficios"
          eyebrow="Apresentação em vídeo"
          title="Em 30 segundos: os mega benefícios do Fábrica de Canais com IA"
          subtitle="Veja no vídeo abaixo como funciona a trilha de preparação do Muse, criação dos seus canais no Instagram, TikTok e YouTube e organização da linha de produção."
          videoSrc="/assets/aistudio/video1-beneficios-etapas_568eefa1.mp4"
          posterSrc="/assets/aistudio/video1-poster.jpg"
          requireWatchPercent={REQUIRED_WATCH_PERCENT}
          isUnlocked={isUnlocked}
          watchedPercent={watchedPercent}
          onWatchProgress={handleWatchProgress}
          showCtaButton={isUnlocked}
          steps={[
            {
              label: 'Etapa 01 · Ambiente',
              title: 'Baixar, instalar e configurar o Muse',
              description:
                'Comece do zero sem precisar saber programar, seguindo a instalação passo a passo.',
            },
            {
              label: 'Etapa 02 · Canais',
              title: 'Instagram, TikTok e YouTube',
              description:
                'Estruture suas páginas e canais com identidade organizada para publicar com clareza.',
            },
            {
              label: 'Etapa 03 · Rotina',
              title: 'Automação assistida de produção',
              description:
                'Organize a criação e o fluxo diário de publicações dentro do método.',
            },
          ]}
        />

        {/* Trava visual antes dos 50% assistidos do Vídeo 1 */}
        {!isUnlocked ? (
          <section
            aria-label="Conteúdo aguardando liberação"
            className="pb-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
          >
            <div className="rounded-3xl border border-white/10 bg-[#050C09] p-7 sm:p-10 text-center">
              <div className="w-11 h-11 rounded-2xl bg-emerald-400/10 border border-emerald-400/25 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-5 h-5 text-[#E5B85C]" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4]">
                O restante da página e a oferta estão bloqueados até você assistir 50% do vídeo acima
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#A7BEB3] max-w-xl mx-auto leading-relaxed">
                Assista a 50% do vídeo para liberar a oferta —{' '}
                <span className="font-mono-tabular font-semibold text-[#E5B85C]">
                  {watchedPercent}% assistido
                </span>
                . Assim que atingir metade da reprodução, os detalhes completos, o segundo vídeo,
                os 14 módulos, o FAQ e o botão da oferta aparecem automaticamente aqui abaixo.
              </p>
              <div className="mt-5 max-w-md mx-auto h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#34D399] to-[#E5B85C] transition-[width] duration-200"
                  style={{ width: `${Math.min(100, watchedPercent)}%` }}
                />
              </div>
              <div className="mt-6">
                <a
                  href="#video-beneficios"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-emerald-400/35 bg-[#081510] text-sm font-semibold text-[#6EE7B7] hover:border-emerald-400/60 transition-colors"
                >
                  <ArrowUp className="w-4 h-4" aria-hidden="true" />
                  <span>Voltar para o vídeo</span>
                </a>
              </div>
            </div>
          </section>
        ) : (
          <div className="animate-[fadeIn_0.6s_ease-out]">
            {/* 3. Marquee infinito das plataformas */}
            <PlatformMarquee />

            {/* 4. Seção de dor/identificação + virada para sistema */}
            <PainToSystemSection />

            {/* 5. Seção Zoom Parallax: do caos à fábrica organizada */}
            <ZoomParallaxSection />

            {/* 6. O que você vai construir */}
            <WhatYouBuildSection />

            {/* 7. Hero Parallax com fileiras de formatos em sentidos opostos */}
            <FormatsParallaxSection />

            {/* 8. Mineração e afiliados: TikTok Shop, Shopee, Mercado Livre */}
            <AffiliatesMiningSection />

            {/* 9. Tudo gerenciado com o Muse (6 etapas interativas) */}
            <MuseWorkflowSection />

            {/* 10. Currículo completo: 14 módulos e 49 aulas */}
            <CurriculumSection />

            {/* 11. Módulo inicial em destaque (código DXNLXV) */}
            <StarterModuleSection />

            {/* 12. Para quem é / para quem não é + área editável para relatos reais */}
            <AudienceAndSocialSlot />

            {/* Vídeo 2 (MP4 real): Afiliados e método completo */}
            <HtmlVideoSection
              id="video-metodo"
              eyebrow="Afiliados e trilha do curso"
              title="O método por etapas, em 30 segundos"
              subtitle="Confira como o método conecta mineração de produtos, vídeos de achadinhos e programas de afiliados ao currículo completo de 14 módulos e 49 aulas."
              videoSrc="/assets/aistudio/video2-afiliados-curso_592329ce.mp4"
              posterSrc="/assets/aistudio/video2-poster.jpg"
              steps={[
                {
                  label: 'Etapa 01 · Mineração',
                  title: 'Produtos e vídeos de achadinhos',
                  description:
                    'Critérios práticos para garimpar produtos úteis e transformar em pautas de vídeo.',
                },
                {
                  label: 'Etapa 02 · Vitrines',
                  title: 'Shopee, TikTok Shop e Mercado Livre',
                  description:
                    'Conexão organizada entre suas páginas de conteúdo e os três ecossistemas de afiliados.',
                },
                {
                  label: 'Etapa 03 · Currículo',
                  title: '14 módulos e 49 aulas por R$ 19,97',
                  description:
                    'Trilha completa explicada passo a passo do básico ao avançado.',
                },
              ]}
            />

            {/* 13. Oferta e preço (R$ 19,97) */}
            <PricingSection />

            {/* 14. FAQ de objeções em acordeão acessível */}
            <FaqSection />

            {/* 15. CTA final emocional + rodapé com aviso legal honesto */}
            <FinalCtaFooter />

            {/* CTA fixo compacto no mobile (visível apenas após liberar 50%) */}
            <MobileStickyCta />
          </div>
        )}
      </main>
    </div>
  );
}
