import React from 'react';
import { CatedraAdvice } from '@/types/exercise';
import { AlertTriangle, UserCheck } from 'lucide-react';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface CatedraAdviceCardProps {
  advice?: CatedraAdvice;
}

export const CatedraAdviceCard: React.FC<CatedraAdviceCardProps> = ({ advice }) => {
  if (!advice) return null;

  return (
    <div className="rounded-2xl p-4 sm:p-5 bg-[#fff7e8] dark:bg-[#2c2a27] border border-[#fed7aa] dark:border-amber-500/30 shadow-xs relative overflow-hidden transition-colors">
      {/* Decorative Warm Amber Blur in dark mode */}
      <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-amber-400/10 dark:bg-amber-500/15 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 space-y-3">
        {/* Heading */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500/20 dark:bg-amber-500/30 flex items-center justify-center text-amber-700 dark:text-[#ffc174] shrink-0">
            <AlertTriangle className="w-3.5 h-3.5" />
          </div>
          <span className="text-[11px] font-mono uppercase font-bold tracking-wider text-amber-800 dark:text-[#ffc174]">
            CONSEJO DE CÁTEDRA
          </span>
        </div>

        {/* Advice text with quote formatting */}
        <div className="text-xs sm:text-[13px] text-amber-950 dark:text-[#e7e1de] leading-relaxed">
          <p className="italic">
            &ldquo;<FormattedMathText text={advice.text} inlineMathClassName="text-amber-900 dark:text-amber-300 font-bold" />&rdquo;
          </p>
        </div>

        {/* Professor / Role signature */}
        <div className="pt-2 border-t border-amber-200/70 dark:border-neutral-800 flex items-center gap-2 text-[10px] sm:text-[11px] text-amber-800/80 dark:text-[#a08e7a]">
          <UserCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="font-semibold truncate">
            {advice.professor} · {advice.role || 'JTP Cátedra UTN'}
          </span>
        </div>
      </div>
    </div>
  );
};
