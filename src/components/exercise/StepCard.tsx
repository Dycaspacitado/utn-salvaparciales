import React, { useState, useMemo, useEffect } from 'react';
import { ResolutionStep } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { KinematicGraphPlot } from '@/components/common/KinematicGraphPlot';
import { splitKatexSystem, splitKatexDerivation } from '@/utils/splitEquations';
import { CheckCircle2, XCircle, Lightbulb, Eye, HelpCircle, Lock, ShieldCheck } from 'lucide-react';

export type StudyMode = 'guided' | 'compact' | 'practice';

interface StepCardProps {
  step: ResolutionStep;
  totalSteps: number;
  studyMode?: StudyMode;
  practiceMinLevel?: number;
}

export const StepCard: React.FC<StepCardProps> = ({
  step,
  totalSteps,
  studyMode = 'guided',
  practiceMinLevel = 0,
}) => {
  const [showWhyInCompact, setShowWhyInCompact] = useState(false);
  const [localPracticeLevel, setLocalPracticeLevel] = useState(0);

  useEffect(() => {
    setLocalPracticeLevel(0);
    setShowWhyInCompact(false);
  }, [step.stepNumber, step.title, studyMode]);

  const formulaLines = useMemo(() => splitKatexSystem(step.formulaKatex), [step.formulaKatex]);
  const derivationLines = useMemo(
    () => (step.substitutionKatex ? splitKatexDerivation(step.substitutionKatex) : []),
    [step.substitutionKatex]
  );

  const effectivePracticeLevel =
    studyMode === 'practice' ? Math.max(localPracticeLevel, practiceMinLevel) : 2;
  const isCompact = studyMode === 'compact';

  const showExplanation =
    studyMode === 'guided' || (isCompact && showWhyInCompact) || effectivePracticeLevel >= 2;
  const showFormulas = studyMode !== 'practice' || effectivePracticeLevel >= 1;
  const showDevelopmentAndResult = studyMode !== 'practice' || effectivePracticeLevel >= 2;
  const showNotesAndTakeaway =
    studyMode === 'guided' || (isCompact && showWhyInCompact) || effectivePracticeLevel >= 2;

  return (
    <div
      className={`relative ${isCompact ? 'mb-4 pl-5 sm:pl-6' : 'mb-6 pl-6 sm:pl-8'} border-l-2 border-slate-200 dark:border-[#373432] hover:border-[#0066cc] dark:hover:border-amber-500 transition-colors group`}
    >
      {/* Step circular indicator */}
      <div
        className={`absolute ${isCompact ? '-left-[15px] w-7 h-7 text-[11px]' : '-left-[17px] w-8 h-8 text-xs'} top-0 rounded-full bg-amber-500 text-slate-950 font-mono font-bold flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform`}
      >
        {step.stepNumber < 10 ? `0${step.stepNumber}` : step.stepNumber}
      </div>

      <div
        data-audit-card="step-card"
        className={`rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] ${isCompact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} shadow-xs hover:shadow-md transition-all overflow-hidden min-w-0`}
      >
        {/* Title header */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-3 min-w-0">
          <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#f8fafc] flex items-center gap-2 min-w-0 break-words flex-1">
            <span className="min-w-0 break-words">
              <FormattedMathText text={step.title} />
            </span>
          </h4>
          <div className="flex items-center gap-1.5 shrink-0">
            {isCompact && (
              <button
                type="button"
                onClick={() => setShowWhyInCompact((v) => !v)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                  showWhyInCompact
                    ? 'bg-[#0066cc] text-white border-[#0066cc] dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                    : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#d8c3ad] border-slate-200 dark:border-[#373432] hover:border-[#0066cc]/50 dark:hover:border-amber-500/50'
                }`}
              >
                <HelpCircle className="w-3 h-3" />
                <span>¿Por qué?</span>
              </button>
            )}
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 font-bold shrink-0">
              Paso {step.stepNumber} de {totalSteps}
            </span>
          </div>
        </div>

        {/* Practice mode: completely locked state */}
        {studyMode === 'practice' && effectivePracticeLevel === 0 && (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-dashed border-slate-300 dark:border-[#373432] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#a08e7a] min-w-0">
              <Lock className="w-4 h-4 text-amber-500 shrink-0" />
              <span className="break-words">Paso oculto para que intentes plantearlo primero.</span>
            </div>
            <button
              type="button"
              onClick={() => setLocalPracticeLevel(1)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/40 text-[#0066cc] dark:text-amber-400 text-xs font-bold hover:bg-[#dbeafe] dark:hover:bg-[#373432] transition-colors cursor-pointer shrink-0"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Ver pista de planteo (solo ecuaciones)</span>
            </button>
          </div>
        )}

        {/* Physical reasoning explanation */}
        {showExplanation && step.explanation && (
          <div className="text-slate-600 dark:text-[#d8c3ad] text-sm leading-relaxed mb-4 whitespace-pre-line min-w-0 break-words">
            <FormattedMathText
              text={step.explanation}
              inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
            />
          </div>
        )}

        {/* Formula Box & Substitution */}
        {showFormulas && (
          <div className="my-3.5 p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] flex flex-col gap-3 font-mono min-w-0 overflow-hidden">
            {/* Theorem Hypothesis Verification Checklist (Idea #1) */}
            {step.hypotheses && step.hypotheses.length > 0 && (
              <div className="p-3 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] space-y-2 font-sans min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verificación de Hipótesis
                  </span>
                  {step.theoremName && (
                    <span className="text-[11px] font-semibold text-slate-600 dark:text-[#d8c3ad]">
                      {step.theoremName}
                    </span>
                  )}
                </div>
                <div className="space-y-1.5">
                  {step.hypotheses.map((hyp, hIdx) => (
                    <div
                      key={hIdx}
                      className={`flex items-start gap-2 p-2 rounded-lg border text-xs min-w-0 ${
                        hyp.verified
                          ? 'bg-emerald-500/5 border-emerald-500/25 text-slate-800 dark:text-[#e7e1de]'
                          : 'bg-rose-500/5 border-rose-500/25 text-slate-800 dark:text-[#e7e1de]'
                      }`}
                    >
                      {hyp.verified ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0 flex-1 space-y-0.5 break-words">
                        <div className="flex flex-wrap items-center gap-1.5 font-semibold">
                          <span>
                            <FormattedMathText text={hyp.label} />
                          </span>
                          {hyp.conditionKatex && (
                            <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-[#0066cc] dark:text-amber-300 font-mono text-[11px] overflow-x-auto max-w-full">
                              <KaTeXMath math={hyp.conditionKatex} />
                            </span>
                          )}
                        </div>
                        <div className="text-slate-600 dark:text-[#a08e7a] leading-relaxed">
                          <FormattedMathText text={hyp.justification} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stacked system equations */}
            {formulaLines.length > 0 && (
              <div className="space-y-2 min-w-0">
                {formulaLines.length === 1 ? (
                  <div className="space-y-1 min-w-0">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white dark:bg-[#1d1b19] text-slate-500 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432] font-bold">
                      Planteo
                    </span>
                    <div className="text-slate-900 dark:text-amber-300 font-semibold text-base sm:text-lg overflow-x-auto max-w-full py-0.5">
                      <KaTeXMath math={formulaLines[0]} block />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 min-w-0">
                    {formulaLines.map((eq, eqIdx) => (
                      <div
                        key={eqIdx}
                        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-[#1d1b19]/80 border border-slate-200/70 dark:border-[#373432]/70 min-w-0"
                      >
                        <span className="text-[11px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 shrink-0">
                          ({eqIdx + 1})
                        </span>
                        <div className="flex-1 min-w-0 overflow-x-auto text-slate-900 dark:text-amber-300 font-semibold text-sm sm:text-base">
                          <KaTeXMath math={eq} block />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Practice mode: step 1 -> reveal rest button */}
            {studyMode === 'practice' && effectivePracticeLevel === 1 && (
              <div className="pt-2 border-t border-slate-200 dark:border-[#373432] flex justify-end">
                <button
                  type="button"
                  onClick={() => setLocalPracticeLevel(2)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Ver despeje y resultado</span>
                </button>
              </div>
            )}

            {/* Numerical substitution / algebraic derivation stacked */}
            {showDevelopmentAndResult && derivationLines.length > 0 && (
              <div className="pt-3 border-t border-slate-200 dark:border-neutral-800/80 space-y-2 min-w-0">
                <span className="inline-block text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 font-bold">
                  Desarrollo
                </span>
                <div className="space-y-1.5 min-w-0">
                  {derivationLines.map((line, lIdx) => (
                    <div
                      key={lIdx}
                      className="text-emerald-700 dark:text-emerald-300 font-semibold text-sm sm:text-base overflow-x-auto max-w-full py-0.5"
                    >
                      <KaTeXMath math={line} block />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Intermediate result pill */}
            {showDevelopmentAndResult && step.resultKatex && (
              <div className="pt-1 flex items-center justify-end min-w-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-sm font-bold max-w-full overflow-x-auto">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <KaTeXMath math={step.resultKatex} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Dedicated interactive Cartesian graph plot if present */}
        {showDevelopmentAndResult && step.graph && (
          <div className="my-4">
            <KinematicGraphPlot config={step.graph} />
          </div>
        )}

        {/* Didactic notes */}
        {showNotesAndTakeaway && step.didacticNotes && step.didacticNotes.length > 0 && (
          <div className="mt-3.5 p-3 rounded-xl bg-[#eff6ff] dark:bg-amber-500/10 border border-[#bfdbfe] dark:border-amber-500/30 text-[#1e3a8a] dark:text-amber-200 text-xs sm:text-sm flex items-start gap-2.5 overflow-hidden">
            <Lightbulb className="w-4 h-4 text-[#0066cc] dark:text-amber-500 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1 space-y-1.5 leading-relaxed">
              {step.didacticNotes.map((note, nIdx) => (
                <div key={nIdx} className="min-w-0 break-words">
                  <strong className="text-[#0066cc] dark:text-amber-300 font-medium">Nota didáctica:</strong>{' '}
                  <FormattedMathText
                    text={note}
                    inlineMathClassName="text-[#0066cc] dark:text-amber-300 font-semibold"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Key takeaway */}
        {showNotesAndTakeaway && step.keyTakeaway && (
          <div className="mt-2.5 text-xs text-slate-500 dark:text-neutral-400 italic min-w-0 break-words">
            <FormattedMathText
              text={step.keyTakeaway}
              inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-medium"
            />
          </div>
        )}
      </div>
    </div>
  );
};
