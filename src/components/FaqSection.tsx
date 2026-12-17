import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/courseContent';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 lg:py-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
        <p className="text-xs sm:text-sm font-medium text-[#6EE7B7] mb-3">
          Perguntas frequentes
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#F2F7F4]">
          Respostas diretas antes de você decidir
        </h2>
        <p className="mt-4 text-base text-[#A7BEB3]">
          Sem letras miúdas nem respostas evasivas. Veja como o curso funciona na prática.
        </p>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          const buttonId = `faq-btn-${item.id}`;
          const panelId = `faq-panel-${item.id}`;

          return (
            <div
              key={item.id}
              className={`rounded-2xl border transition-colors ${
                isOpen
                  ? 'border-emerald-400/35 bg-[#08150F]'
                  : 'border-white/10 bg-[#07110D] hover:border-emerald-400/25'
              }`}
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display text-base sm:text-lg font-semibold text-[#F2F7F4]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#A7BEB3] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#6EE7B7]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 pt-0 text-sm sm:text-base text-[#A7BEB3] leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
