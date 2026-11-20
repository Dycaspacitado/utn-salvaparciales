import React from 'react';
import { ResolutionStep } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';
import { CheckCircle2, Lightbulb, ArrowRight } from 'lucide-react';

interface StepCardProps {
  step: ResolutionStep;
  totalSteps: number;
}

export const StepCard: React.FC<StepCardProps> = ({ step, totalSteps }) => {
  return (
    <div className="relative mb-6 pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-[#373432] hover:border-[#0066cc] dark:hover:border-amber-500 transition-colors group">
      {/* Step circular indicator matching Figma badge */}
      <div className="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-amber-500 dark:bg-amber-500 text-slate-950 font-mono font-bold text-xs flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
        {step.stepNumber < 10 ? `0${step.stepNumber}` : step.stepNumber}
      </div>

      <div
        data-audit-card="step-card"
        className="rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] p-5 sm:p-6 shadow-xs hover:shadow-md transition-all overflow-hidden"
      >
        {/* Title header */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
          <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#f8fafc] flex items-center gap-2">
            <span><FormattedMathText text={step.title} /></span>
          </h4>
          <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 font-bold shrink-0">
            Paso {step.stepNumber} de {totalSteps}
          </span>
        </div>

        {/* Physical reasoning explanation */}
        <div className="text-slate-600 dark:text-[#d8c3ad] text-sm leading-relaxed mb-4 whitespace-pre-line">
          <FormattedMathText text={step.explanation} inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold" />
        </div>

        {/* Formula Box & Substitution */}
        <div className="my-4 p-4 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] flex flex-col gap-3 font-mono">
          {/* Base formula */}
          <div>
            <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#a08e7a] font-bold mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500"></span>
              Ecuación Canónica de Cátedra:
            </div>
            <div className="text-slate-900 dark:text-amber-300 font-semibold text-base sm:text-lg overflow-x-auto py-1">
              <KaTeXMath math={step.formulaKatex} block />
            </div>
          </div>

          {/* Numerical substitution if present */}
          {step.substitutionKatex && (
            <div className="pt-3 border-t border-slate-200 dark:border-neutral-800/80">
              <div className="text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400 font-bold mb-1 flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 text-emerald-500" />
                Sustitución Numérica y Despeje Algebraico:
              </div>
              <div className="text-emerald-700 dark:text-emerald-300 font-semibold text-base sm:text-lg overflow-x-auto py-1">
                <KaTeXMath math={step.substitutionKatex} block />
              </div>
            </div>
          )}

          {/* Intermediate result if present */}
          {step.resultKatex && (
            <div className="pt-2 flex items-center justify-end">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm font-bold max-w-full overflow-x-auto">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <KaTeXMath math={step.resultKatex} />
              </div>
            </div>
          )}
        </div>

        {/* Dedicated interactive Cartesian graph plot if present */}
        {step.graph && (
          <div className="my-4">
            <KinematicGraphPlot config={step.graph} />
          </div>
        )}

        {/* Didactic notes */}
        {step.didacticNotes && step.didacticNotes.length > 0 && (
          <div className="mt-3.5 p-3 rounded-xl bg-[#eff6ff] dark:bg-amber-500/10 border border-[#bfdbfe] dark:border-amber-500/30 text-[#1e3a8a] dark:text-amber-200 text-xs sm:text-sm flex items-start gap-2.5 overflow-hidden">
            <Lightbulb className="w-4 h-4 text-[#0066cc] dark:text-amber-500 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1 space-y-1.5 leading-relaxed">
              {step.didacticNotes.map((note, nIdx) => (
                <div key={nIdx} className="min-w-0 break-words">
                  <strong className="text-[#0066cc] dark:text-amber-300 font-medium">Nota didáctica:</strong>{' '}
                  <FormattedMathText text={note} inlineMathClassName="text-[#0066cc] dark:text-amber-300 font-semibold" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key takeaway */}
        {step.keyTakeaway && (
          <div className="mt-2.5 text-xs text-slate-500 dark:text-neutral-400 italic">
            💡 <FormattedMathText text={step.keyTakeaway} inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-medium" />
          </div>
        )}
      </div>
    </div>
  );
};
