import React from 'react';
import { InitialData } from '@/types/exercise';
import { PHYSICS_COLORS } from '@/constants/physicsColors';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface InitialDataCardsProps {
  data: InitialData[];
}

export const InitialDataCards: React.FC<InitialDataCardsProps> = ({ data }) => {
  return (
    <div className="my-6">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-neutral-400 mb-3 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
        Datos Iniciales e Identificación de Variables
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {data.map((item, index) => {
          const colorMeta = PHYSICS_COLORS[item.colorKey] || PHYSICS_COLORS.distance;
          return (
            <div
              key={index}
              data-audit-card="initial-data"
              className="p-3 rounded-xl bg-white dark:bg-[#211f1d] border border-slate-200 dark:border-[#373432] hover:border-slate-300 dark:hover:border-amber-500/40 transition-all shadow-xs flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-start justify-between gap-1.5 mb-1.5">
                <span className="text-[11px] font-medium text-slate-500 dark:text-[#a08e7a] leading-snug break-words min-w-0">
                  {item.label}
                </span>
                <span
                  className="w-2 h-2 rounded-full shrink-0 mt-1"
                  style={{ backgroundColor: colorMeta.hex }}
                  title={colorMeta.label}
                />
              </div>
              <div className="flex flex-wrap items-baseline gap-1.5 font-mono min-w-0">
                <span
                  className="font-bold text-sm"
                  style={{ color: colorMeta.hex }}
                >
                  <KaTeXMath math={`${item.symbol} =`} />
                </span>
                <span className="text-slate-900 dark:text-[#f8fafc] font-semibold text-base">
                  {typeof item.value === 'string' && (item.value.includes('\\') || item.value.includes('^')) ? (
                    <KaTeXMath math={item.value} />
                  ) : (
                    item.value
                  )}
                </span>
                {item.unit && (
                  <span className="text-slate-500 dark:text-[#a08e7a] text-xs font-normal">
                    {item.unit.includes('\\') ? <KaTeXMath math={item.unit} /> : item.unit}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
