import React, { useState } from 'react';
import { InitialData } from '@/types/exercise';
import { PHYSICS_COLORS } from '@/constants/physicsColors';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

interface InitialDataCardsProps {
  data: InitialData[];
}

export const InitialDataCards: React.FC<InitialDataCardsProps> = ({ data }) => {
  const [expandAll, setExpandAll] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});

  const toggleCard = (idx: number) => {
    setExpandedCards((prev) => ({
      ...prev,
      [idx]: !(prev[idx] ?? expandAll),
    }));
  };

  const handleToggleAll = () => {
    const next = !expandAll;
    setExpandAll(next);
    const updated: Record<number, boolean> = {};
    data.forEach((_, idx) => {
      updated[idx] = next;
    });
    setExpandedCards(updated);
  };

  return (
    <div className="my-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          Datos Iniciales e Identificación de Variables
        </h3>
        <button
          type="button"
          onClick={handleToggleAll}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 hover:bg-[#dbeafe] dark:hover:bg-[#373432] transition-colors cursor-pointer"
        >
          <Info className="w-3 h-3" />
          <span>{expandAll ? 'Ocultar para qué sirve cada dato' : '¿Para qué sirve cada dato?'}</span>
          {expandAll ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {data.map((item, index) => {
          const colorMeta = PHYSICS_COLORS[item.colorKey] || PHYSICS_COLORS.distance;
          const isOpen = expandedCards[index] ?? expandAll;

          return (
            <div
              key={index}
              data-audit-card="initial-data"
              onClick={() => toggleCard(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleCard(index);
                }
              }}
              aria-expanded={isOpen}
              className={`p-3 rounded-xl bg-white dark:bg-[#211f1d] border transition-all shadow-xs flex flex-col justify-between overflow-hidden min-w-0 cursor-pointer ${
                isOpen
                  ? 'border-[#0066cc]/60 dark:border-amber-500/60 ring-1 ring-[#0066cc]/15 dark:ring-amber-500/15'
                  : 'border-slate-200 dark:border-[#373432] hover:border-slate-300 dark:hover:border-amber-500/40'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-1.5 mb-1.5 min-w-0">
                  <span className="text-[11px] font-medium text-slate-500 dark:text-[#a08e7a] leading-snug break-words min-w-0">
                    {item.label}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 mt-1 ${colorMeta.dotClass}`}
                    title={colorMeta.label}
                  />
                </div>
                <div className="flex flex-wrap items-baseline gap-1.5 font-mono min-w-0">
                  <span
                    className={`font-bold text-sm max-w-full overflow-x-auto overflow-y-hidden ${colorMeta.textClass}`}
                  >
                    <KaTeXMath math={`${item.symbol} =`} />
                  </span>
                  <span className="text-slate-900 dark:text-[#f8fafc] font-semibold text-base min-w-0 max-w-full overflow-x-auto overflow-y-hidden break-words">
                    {typeof item.value === 'string' && (item.value.includes('\\') || item.value.includes('^')) ? (
                      <KaTeXMath math={item.value} />
                    ) : (
                      item.value
                    )}
                  </span>
                  {item.unit && (
                    <span className="text-slate-500 dark:text-[#a08e7a] text-xs font-normal min-w-0 break-words">
                      {item.unit.includes('\\') ? <KaTeXMath math={item.unit} /> : item.unit}
                    </span>
                  )}
                </div>
              </div>

              {isOpen && item.whyThisData && (
                <div className="mt-2.5 pt-2 border-t border-slate-200/80 dark:border-[#373432] text-[11px] leading-relaxed text-slate-600 dark:text-[#d8c3ad] min-w-0 break-words overflow-hidden">
                  <FormattedMathText text={item.whyThisData} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
