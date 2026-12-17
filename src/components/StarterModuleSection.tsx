import React, { useState } from 'react';
import { Check, Copy, Download, KeyRound, Terminal } from 'lucide-react';
import { COURSE_STATS } from '../data/courseContent';

export const StarterModuleSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COURSE_STATS.starterCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="relative rounded-3xl border border-emerald-400/25 glass-prisma p-7 sm:p-10 lg:p-12 overflow-hidden shadow-[0_24px_80px_rgba(16,185,129,0.12)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full blur-[90px]"
          style={{
            background: 'radial-gradient(circle, rgba(52,211,153,0.22) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
              Módulo inicial em destaque
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F2F7F4]">
              Baixar, instalar e ativar o código {COURSE_STATS.starterCode} logo na primeira etapa
            </h2>
            <p className="mt-4 text-base text-[#A7BEB3] leading-relaxed">
              Você não fica perdido tentando descobrir o que baixar ou como configurar o ambiente.
              Logo no módulo inicial do curso há um guia direto mostrando como baixar, instalar e
              utilizar o código <strong className="text-[#F2F7F4]">{COURSE_STATS.starterCode}</strong>,
              com um milhão de tokens conforme informado na oferta do curso.
            </p>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { icon: Download, title: '1. Baixar', desc: 'Acesso guiado aos arquivos e ambiente' },
                { icon: Terminal, title: '2. Instalar', desc: 'Configuração passo a passo em tela' },
                { icon: KeyRound, title: '3. Usar código', desc: `Aplicação do código ${COURSE_STATS.starterCode}` },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="rounded-xl bg-[#040B08]/90 border border-white/10 p-4"
                  >
                    <Icon className="w-4 h-4 text-[#6EE7B7] mb-2" aria-hidden="true" />
                    <p className="text-sm font-semibold text-[#F2F7F4]">{step.title}</p>
                    <p className="text-xs text-[#A7BEB3] mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#040B08] border border-emerald-400/25 p-6 sm:p-7">
              <p className="text-xs font-medium text-[#A7BEB3] mb-2">
                Código informado no módulo inicial
              </p>

              <div className="flex items-center justify-between gap-3 rounded-xl bg-[#07150F] border border-emerald-400/20 px-4 py-3.5">
                <span className="font-mono-tabular text-2xl sm:text-3xl font-bold tracking-wider text-[#E5B85C]">
                  {COURSE_STATS.starterCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 bg-[#040B08] hover:border-emerald-400/40 text-xs font-medium text-[#F2F7F4] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#6EE7B7]" aria-hidden="true" />
                      <span>Copiar código</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 space-y-2 text-xs text-[#A7BEB3] leading-relaxed">
                <p>
                  <span className="text-[#F2F7F4] font-medium">Benefício informado na oferta:</span>{' '}
                  um milhão de tokens conforme informado na apresentação do módulo inicial.
                </p>
                <p className="text-[#728C7F]">
                  As condições de ativação, limites e orientações de uso são mostradas diretamente
                  dentro da aula inicial do curso.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
