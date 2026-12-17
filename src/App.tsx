import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

export default function App() {
  useEffect(() => {
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      window.clearTimeout(refreshId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#030806] text-[#F2F7F4] relative bg-film-grain pb-14 md:pb-0">
      {/* 1. Topbar mínima + barra de progresso de leitura */}
      <TopBar />

      <main>
        {/* 2. Hero cinematográfico com camadas 3D, Prisma e mockups */}
        <HeroCinematic />

        {/* Vídeo 1 (MP4 real): Benefícios e etapas */}
        <HtmlVideoSection
          id="video-beneficios"
          eyebrow="Apresentação em vídeo"
          title="Em 30 segundos: os mega benefícios do Fábrica de Canais com IA"
          subtitle="Veja no vídeo abaixo como funciona a trilha de preparação do Muse, criação dos seus canais no Instagram, TikTok e YouTube e organização da linha de produção."
          videoSrc="/assets/aistudio/video1-beneficios-etapas_568eefa1.mp4"
          posterSrc="/assets/aistudio/video1-poster.jpg"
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
                'Organize a criação e o fluxo diário de publicações dentro do método por R$ 19,97.',
            },
          ]}
        />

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
      </main>

      {/* 15. CTA final emocional + rodapé com aviso legal honesto */}
      <FinalCtaFooter />

      {/* CTA fixo compacto no mobile */}
      <MobileStickyCta />
    </div>
  );
}
