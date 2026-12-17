import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CHECKOUT_URL, COURSE_STATS } from '../data/courseContent';

const INCLUDED_ITEMS = [
  `${COURSE_STATS.modulesCount} módulos organizados em sequência lógica`,
  `${COURSE_STATS.lessonsCount} aulas práticas passo a passo`,
  'Estruturação de páginas e canais no Instagram, TikTok e YouTube',
  'Mineração de produtos para TikTok Shop, Shopee Afiliados e Mercado Livre Afiliados',
  'Operação completa de roteiros, produção e organização assistida com o Muse',
  `Módulo inicial com tutorial para baixar, instalar e usar o código ${COURSE_STATS.starterCode} (1 milhão de tokens conforme informado)`,
];

export const PricingSection: React.FC = () => {
  return (
    <section
      id="oferta"
      className="relative py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-[#040B08] border-y border-emerald-400/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(52,211,153,0.14) 0%, rgba(229,184,92,0.06) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Inscrição direta
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
            Comece a estruturar sua fábrica de canais hoje
          </h2>
          <p className="mt-4 text-base text-[#A7BEB3]">
            Um valor acessível e transparente para entrar no método completo e começar a montar sua
            operação passo a passo.
          </p>
        </div>

        {/* Premium Pricing Card */}
        <div className="relative rounded-3xl border border-emerald-400/30 glass-prisma p-7 sm:p-10 lg:p-12 shadow-[0_30px_100px_rgba(16,185,129,0.16)]">
          {/* Subtle top gold/emerald hairline accent */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#E5B85C]/70 to-transparent"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Included list */}
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#6EE7B7]">Acesso ao conteúdo completo</p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F7F4] mt-1">
                Fábrica de Canais com IA
              </h3>

              <ul className="mt-6 space-y-3.5">
                {INCLUDED_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#F2F7F4]/95 leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-md bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Price & CTA */}
            <div className="lg:col-span-5 rounded-2xl bg-[#030806]/90 border border-[#E5B85C]/30 p-6 sm:p-8 text-center">
              <p className="text-xs font-medium text-[#A7BEB3]">Investimento</p>

              <div className="mt-3 flex items-baseline justify-center gap-1.5">
                <span className="font-display font-mono-tabular text-4xl sm:text-5xl font-extrabold tracking-tight text-[#E5B85C]">
                  {COURSE_STATS.priceFormatted}
                </span>
              </div>

              <p className="mt-3 text-xs text-[#A7BEB3] leading-relaxed">
                {COURSE_STATS.modulesCount} módulos · {COURSE_STATS.lessonsCount} aulas · Módulo
                inicial com código{' '}
                <span className="font-mono-tabular text-[#F2F7F4]">
                  {COURSE_STATS.starterCode}
                </span>
              </p>

              <a
                href={CHECKOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-[#E5B85C] to-[#D4A243] text-[#080A08] font-bold text-base hover:brightness-110 transition-all shadow-[0_0_32px_rgba(229,184,92,0.22)]"
              >
                <span>Quero entrar no curso</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <p className="mt-4 text-[11px] text-[#728C7F] leading-relaxed">
                Acesso imediato ao e-mail utilizado na compra após confirmação do pagamento ·
                Garantia de 7 dias conforme regras da plataforma.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
