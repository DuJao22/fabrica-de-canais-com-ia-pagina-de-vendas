import React from 'react';
import { Check, MessageSquareDashed, X } from 'lucide-react';
import { FOR_WHO, NOT_FOR_WHO } from '../data/courseContent';

export const AudienceAndSocialSlot: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      {/* Honest Audience Fit */}
      <div>
        <div className="max-w-3xl mb-12">
          <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
            Transparência antes da matrícula
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
            Para quem é — e para quem não é
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A7BEB3] leading-relaxed">
            Fábrica de Canais com IA entrega processo, estrutura e organização. Não existe promessa
            de ganho automático: o que gera avanço é assistir, aplicar e ajustar com consistência.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* For Who */}
          <div className="rounded-2xl border border-emerald-400/25 bg-[#07110D] p-7 sm:p-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4] mb-6">
              Este curso é para você se...
            </h3>
            <ul className="space-y-4">
              {FOR_WHO.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#F2F7F4]/90 leading-relaxed">
                  <span className="w-6 h-6 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not For Who */}
          <div className="rounded-2xl border border-white/10 bg-[#050B08] p-7 sm:p-8">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7F4] mb-6">
              Não entre se você busca...
            </h3>
            <ul className="space-y-4">
              {NOT_FOR_WHO.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">
                  <span className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3.5 h-3.5 text-[#A7BEB3]" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Clearly Marked Editable Placeholder Area for Future Real Testimonials (zero fabricated people or ratings) */}
      <div
        aria-label="Espaço editável reservado para depoimentos reais futuros"
        className="rounded-2xl border border-dashed border-emerald-400/20 bg-[#050C09] p-7 sm:p-9"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#6EE7B7] mb-2">
              <MessageSquareDashed className="w-4 h-4" aria-hidden="true" />
              <span>Área editável para relatos reais futuros</span>
            </div>
            <h3 className="font-display text-xl font-bold text-[#F2F7F4]">
              Espaço reservado para depoimentos verificados de alunos
            </h3>
            <p className="mt-2 text-sm text-[#A7BEB3] leading-relaxed">
              Esta seção está estruturada para receber apenas capturas, relatos e feedbacks reais
              autorizados após o lançamento — sem avaliações fictícias, nomes inventados ou números
              simulados.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#030806] px-5 py-4 text-xs text-[#728C7F] shrink-0">
            Bloco pronto para edição no componente <span className="font-mono-tabular text-[#A7BEB3]">AudienceAndSocialSlot</span>
          </div>
        </div>
      </div>
    </section>
  );
};
