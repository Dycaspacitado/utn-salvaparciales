import React from 'react';
import { ExamTrap } from '@/types/exercise';
import { AlertTriangle, AlertOctagon } from 'lucide-react';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface ExamTrapsCardProps {
  traps?: ExamTrap[];
}

export const ExamTrapsCard: React.FC<ExamTrapsCardProps> = ({ traps }) => {
  if (!traps || traps.length === 0) return null;

  return (
    <div className="rounded-3xl p-6 sm:p-7 bg-[#fff7e8] dark:bg-[#2c2a27] border border-[#fed7aa] dark:border-[#373432] shadow-sm relative overflow-hidden transition-colors space-y-5">
      <div className="flex items-center gap-3 pb-3 border-b border-[#fde68a] dark:border-neutral-800">
        <div className="w-10 h-10 rounded-2xl bg-amber-500/20 dark:bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-700 dark:text-[#ffc174] shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-amber-950 dark:text-[#f8fafc] flex items-center gap-2">
            Trampas y Errores Típicos en Exámenes de Cátedra
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-900 dark:text-[#ffc174] border border-amber-500/30 font-semibold">
              Criterio de Anulación
            </span>
          </h3>
          <p className="text-xs text-amber-900/80 dark:text-[#a08e7a]">
            Recopilación de las 3 causas del 80% de desaprobados o anulaciones en este tipo de ejercicios de examen.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {traps.map((trap, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-white dark:bg-[#100e0c] border border-amber-200/80 dark:border-[#373432] hover:border-amber-400 dark:hover:border-amber-500/50 transition-colors space-y-2 relative shadow-xs"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-rose-700 dark:text-[#ffb4ab] font-bold text-xs sm:text-sm">
                <AlertOctagon className="w-4 h-4 text-rose-600 dark:text-[#ffb4ab] shrink-0" />
                <span className="line-clamp-1">{trap.title}</span>
              </div>
              <span className="text-[9px] font-semibold px-2 py-0.5 rounded bg-rose-500/10 text-rose-700 dark:text-[#ffb4ab] border border-rose-500/20 shrink-0">
                {trap.mistakeType}
              </span>
            </div>

            <div className="text-xs text-slate-700 dark:text-[#e7e1de] leading-relaxed pl-6">
              <FormattedMathText text={trap.explanation} inlineMathClassName="text-rose-700 dark:text-rose-300 font-semibold" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
