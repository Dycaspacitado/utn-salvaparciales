import React from 'react';
import { ReferenceFormula } from '@/types/exercise';
import { Bookmark, BookCheck } from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface ReferenceFormulaCardProps {
  referenceFormula?: ReferenceFormula;
}

export const ReferenceFormulaCard: React.FC<ReferenceFormulaCardProps> = ({ referenceFormula }) => {
  if (!referenceFormula) return null;

  const rawCanonDoc = referenceFormula.canonDoc?.trim();
  const displayCanonDoc =
    !rawCanonDoc || /\.pdf\b/i.test(rawCanonDoc)
      ? 'Resumen Oficial Física I — UTN FRBA'
      : rawCanonDoc;

  return (
    <div
      data-audit-card="reference-formula"
      className="rounded-2xl p-4 sm:p-5 bg-[#0b1c30] dark:bg-[#100e0c] border border-blue-900/40 dark:border-[#373432] shadow-sm relative overflow-hidden transition-colors text-white"
    >
      {/* Decorative Blueprint/Grid glow */}
      <div className="absolute top-0 right-0 -mr-6 -mt-6 w-20 h-20 bg-blue-500/10 dark:bg-amber-500/10 rounded-full blur-xl pointer-events-none" />

      <div className="space-y-3 relative z-10 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <Bookmark className="w-3.5 h-3.5 text-blue-400 dark:text-amber-400 shrink-0" />
            <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-blue-300 dark:text-amber-400">
              FÓRMULA DE REFERENCIA
            </span>
          </div>
          <span className="text-[9px] font-mono font-bold text-slate-300 dark:text-[#a08e7a] bg-blue-950/80 dark:bg-[#211f1d] px-2 py-0.5 rounded border border-blue-800/60 dark:border-[#373432] max-w-full break-words">
            {referenceFormula.canonPage || 'Pág. Resumen'}
          </span>
        </div>

        {/* Formula Title */}
        <div className="text-xs font-semibold text-slate-200 dark:text-[#e7e1de] leading-snug">
          <FormattedMathText
            text={referenceFormula.title}
            inlineMathClassName="text-sky-200 dark:text-amber-300 font-semibold"
          />
        </div>

        {/* Central KaTeX Box */}
        <div className="py-2.5 px-3 rounded-xl bg-[#071322] dark:bg-[#1d1b19] border border-blue-800/40 dark:border-[#373432] text-center font-mono text-sm sm:text-base font-bold text-sky-200 dark:text-[#ffc640] shadow-inner overflow-x-auto">
          <KaTeXMath math={referenceFormula.formula} block />
        </div>

        {/* Official Citation Footer */}
        <div className="pt-2 border-t border-blue-900/40 dark:border-neutral-800/80 flex items-center justify-between text-[10px] text-slate-400 dark:text-[#a08e7a]">
          <span className="truncate flex items-center gap-1">
            <BookCheck className="w-3 h-3 text-blue-400 dark:text-amber-500 shrink-0" />
            {displayCanonDoc}
          </span>
          <span className="text-blue-300 dark:text-amber-400 font-mono font-bold shrink-0 ml-1">
            Canon #0
          </span>
        </div>
      </div>
    </div>
  );
};
