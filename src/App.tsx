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
import { VideoBenefits30s } from './components/videoScenes/VideoBenefits30s';
import { VideoMethod30s } from './components/videoScenes/VideoMethod30s';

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

        {/* Vídeo 1 (30s): Mega benefícios em 6 cenas animadas */}
        <VideoBenefits30s />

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

        {/* Vídeo 2 (30s): O método por etapas em 6 cenas animadas */}
        <VideoMethod30s />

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
