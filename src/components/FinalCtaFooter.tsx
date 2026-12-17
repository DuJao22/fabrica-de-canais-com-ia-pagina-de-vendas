import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CHECKOUT_URL, COURSE_STATS } from '../data/courseContent';

export const FinalCtaFooter: React.FC = () => {
  return (
    <footer className="relative border-t border-emerald-400/15 bg-[#020604] overflow-hidden">
      {/* Emotional Final CTA */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] blur-[120px]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(52,211,153,0.16) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Seu próximo passo organizado
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#F2F7F4] max-w-3xl mx-auto leading-[1.08]">
            Daqui a algumas semanas, você pode ainda estar travado — ou com sua fábrica de canais no
            ar
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#A7BEB3] max-w-2xl mx-auto leading-relaxed">
            Você não precisa saber tudo hoje nem aparecer na câmera para começar. Só precisa de um
            método claro, passo a passo, para sair da tentativa isolada e construir sua rotina de
            criação e afiliados.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-[#34D399] to-[#10B981] text-[#03120B] font-bold text-base hover:brightness-110 transition-all shadow-[0_0_40px_rgba(52,211,153,0.28)]"
            >
              <span>Entrar na Fábrica de Canais por {COURSE_STATS.priceFormatted}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Quiet Legal & Disclaimer Footer */}
      <div className="border-t border-white/10 bg-[#020503]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs text-[#728C7F]">
          <div className="space-y-2 max-w-3xl leading-relaxed">
            <p className="font-display text-sm font-semibold text-[#F2F7F4]">
              Fábrica de Canais com IA
            </p>
            <p>
              Aviso importante: este curso ensina método, organização, uso de ferramentas e
              processo de criação de conteúdo para canais e programas de afiliados. Não há promessa
              ou garantia de ganhos financeiros, vendas ou monetização. Resultados variam de pessoa
              para pessoa e dependem diretamente da execução, consistência, qualidade das
              publicações e do cumprimento integral das políticas e regras do Instagram, TikTok,
              YouTube, TikTok Shop, Shopee Afiliados, Mercado Livre Afiliados e demais plataformas
              utilizadas.
            </p>
          </div>

          <div className="shrink-0 space-y-2 md:text-right">
            <div className="flex flex-wrap gap-4 text-[#A7BEB3]">
              <a href="#metodo" className="hover:text-[#F2F7F4] transition-colors">
                Método
              </a>
              <a href="#curriculo" className="hover:text-[#F2F7F4] transition-colors">
                Módulos
              </a>
              <a href="#oferta" className="hover:text-[#F2F7F4] transition-colors">
                Oferta
              </a>
              <a href="#faq" className="hover:text-[#F2F7F4] transition-colors">
                Dúvidas
              </a>
            </div>
            <p>© {new Date().getFullYear()} Fábrica de Canais com IA. Todos os direitos reservados.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
