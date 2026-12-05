import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, Lock, ShieldCheck, XCircle } from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { splitLinearMathLines } from '@/utils/splitEquations';
import type { StudyMode } from '@/components/exercise/StepCard';
import type {
  Am1ColorKey,
  LinearBlock,
  LinearColorLegendItem,
  LinearFinalAnswer,
  LinearResolution,
  LinearStep,
} from '@/types/exercise';

interface LinearResolutionSheetProps {
  exerciseId: string;
  exerciseTitle?: string;
  resolution: LinearResolution;
  studyMode: StudyMode;
  practiceShowPlan: boolean;
  practiceMinLevel: number;
  practiceShowFinal: boolean;
  onRevealPlan?: () => void;
  onRevealFinal?: () => void;
}

const EDITORIAL_INLINE_MATH = 'sp-math-inline';

const COLOR_STYLES: Record<
  Am1ColorKey,
  { textClass: string; squareClass: string; pillClass: string }
> = {
  blue: {
    textClass: 'am1-c-blue',
    squareClass: 'bg-[#004be0] dark:bg-[#47b8ff]',
    pillClass:
      'bg-blue-100/80 dark:bg-blue-950/50 border-blue-300 dark:border-blue-700/70 text-[#004be0] dark:text-[#47b8ff]',
  },
  purple: {
    textClass: 'am1-c-purple',
    squareClass: 'bg-[#6818e6] dark:bg-[#d799ff]',
    pillClass:
      'bg-purple-100/80 dark:bg-purple-950/50 border-purple-300 dark:border-purple-700/70 text-[#6818e6] dark:text-[#d799ff]',
  },
  teal: {
    textClass: 'am1-c-teal',
    squareClass: 'bg-[#056e68] dark:bg-[#1ff2d6]',
    pillClass:
      'bg-teal-100/80 dark:bg-teal-950/50 border-teal-300 dark:border-teal-700/70 text-[#056e68] dark:text-[#1ff2d6]',
  },
  red: {
    textClass: 'am1-c-red',
    squareClass: 'bg-[#cc0f0f] dark:bg-[#ff5c5c]',
    pillClass:
      'bg-red-100/80 dark:bg-red-950/50 border-red-300 dark:border-red-700/70 text-[#cc0f0f] dark:text-[#ff5c5c]',
  },
  amber: {
    textClass: 'am1-c-amber',
    squareClass: 'bg-[#b84200] dark:bg-[#ffc82c]',
    pillClass:
      'bg-amber-100/80 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700/70 text-[#b84200] dark:text-[#ffc82c]',
  },
  emerald: {
    textClass: 'am1-c-emerald',
    squareClass: 'bg-[#036e49] dark:bg-[#29f094]',
    pillClass:
      'bg-emerald-100/80 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700/70 text-[#036e49] dark:text-[#29f094]',
  },
};

const EditorialText: React.FC<{
  text: string;
  className?: string;
  inlineMathClassName?: string;
}> = ({ text, className = '', inlineMathClassName = EDITORIAL_INLINE_MATH }) => (
  <FormattedMathText
    text={text}
    className={className}
    inlineMathClassName={inlineMathClassName}
  />
);

const ColorLegendRow: React.FC<{ items: LinearColorLegendItem[] }> = ({ items }) => {
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {items.map((item, idx) => {
        const style = COLOR_STYLES[item.color];
        return (
          <div
            key={`${item.color}-${idx}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold min-w-0 max-w-full"
          >
            <span
              className={`w-3 h-3 rounded-[3px] shrink-0 ${style.squareClass}`}
              aria-hidden="true"
            />
            <span className={`${style.textClass} break-words`}>
              <EditorialText
                text={item.label}
                inlineMathClassName="text-current font-semibold"
              />
            </span>
          </div>
        );
      })}
    </div>
  );
};

const FinalAnswerBlock: React.FC<{
  title: string;
  answer: LinearFinalAnswer;
}> = ({ title, answer }) => (
  <div className="border-l-4 border-emerald-600 dark:border-emerald-400 pl-4 sm:pl-6 py-2 space-y-2 min-w-0">
    <h4 className="text-sm sm:text-base font-bold text-emerald-800 dark:text-emerald-300">
      {title}
    </h4>
    <div className="space-y-1.5 text-center overflow-x-auto max-w-full">
      {answer.lines.map((line, idx) => {
        const colorClass = line.color
          ? `${COLOR_STYLES[line.color].textClass} font-semibold`
          : 'text-slate-900 dark:text-[#f1ede8] font-medium';
        return (
          <div
            key={idx}
            className={`text-sm sm:text-[15px] leading-relaxed break-words ${colorClass}`}
          >
            <EditorialText
              text={line.text}
              inlineMathClassName={line.color ? 'text-current font-semibold' : EDITORIAL_INLINE_MATH}
            />
          </div>
        );
      })}
    </div>
  </div>
);

function renderLinearBlock(
  block: LinearBlock,
  idx: number,
  stepNumber: number,
  studyMode: StudyMode
): React.ReactNode {
  switch (block.kind) {
    case 'prose':
      if (studyMode === 'compact' && stepNumber !== 0) return null;
      return (
        <p
          key={idx}
          className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#c2b8ae] whitespace-pre-line break-words"
        >
          <EditorialText text={block.text} />
        </p>
      );

    case 'math': {
      const lines = splitLinearMathLines(block.katex);
      return (
        <div
          key={idx}
          className="overflow-x-auto overflow-y-hidden max-w-full py-0.5 text-[#061838] dark:text-[#ffffff] font-semibold space-y-2"
        >
          {lines.map((line, lIdx) => (
            <KaTeXMath key={lIdx} math={line} block />
          ))}
        </div>
      );
    }

    case 'planList':
      return (
        <div key={idx} className="space-y-2 min-w-0">
          {block.intro && (
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#c2b8ae] break-words">
              <EditorialText text={block.intro} />
            </p>
          )}
          <ol className="space-y-1.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#c2b8ae]">
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx} className="flex items-start gap-2 min-w-0">
                <span className="font-mono font-bold text-slate-500 dark:text-[#a08e7a] shrink-0">
                  {itemIdx + 1})
                </span>
                <span className="min-w-0 flex-1 break-words">
                  <EditorialText text={item} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    case 'subhead':
      return (
        <h5
          key={idx}
          className="text-[15px] font-bold text-slate-900 dark:text-[#f8fafc] pt-1 break-words"
        >
          <EditorialText text={block.title} />
        </h5>
      );

    case 'bullets':
      return (
        <ul
          key={idx}
          className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#c2b8ae]"
        >
          {block.items.map((item, itemIdx) => (
            <li key={itemIdx} className="break-words">
              <EditorialText text={item} />
            </li>
          ))}
        </ul>
      );

    case 'callout':
      if (studyMode === 'compact') return null;
      return (
        <div
          key={idx}
          className="bg-[#f4f1ea] dark:bg-[#262320] border border-[#e5dfd3] dark:border-[#3d3833] rounded-xl px-4 py-3.5 space-y-2 text-[14px] text-slate-700 dark:text-[#cfc4b8] overflow-x-auto max-w-full"
        >
          {block.title && (
            <div className="font-bold text-slate-900 dark:text-[#f8fafc] break-words">
              <EditorialText text={block.title} />
            </div>
          )}
          {block.text && (
            <p className="leading-relaxed whitespace-pre-line break-words">
              <EditorialText text={block.text} />
            </p>
          )}
          {block.items && block.items.length > 0 && (
            <ul className="list-disc pl-5 space-y-1 leading-relaxed">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="break-words">
                  <EditorialText text={item} />
                </li>
              ))}
            </ul>
          )}
          {block.katex && (
            <div className="overflow-x-auto overflow-y-hidden max-w-full pt-0.5 text-[#061838] dark:text-[#ffffff] font-semibold space-y-2">
              {splitLinearMathLines(block.katex).map((line, lIdx) => (
                <KaTeXMath key={lIdx} math={line} block />
              ))}
            </div>
          )}
        </div>
      );

    case 'hypotheses':
      return (
        <div
          key={idx}
          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#141210] border border-slate-200 dark:border-[#373432] space-y-2.5 min-w-0 overflow-x-auto max-w-full"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verificación de Hipótesis
            </span>
            {block.theoremName && (
              <span className="text-xs font-semibold text-slate-700 dark:text-[#d8c3ad] break-words">
                <EditorialText text={block.theoremName} />
              </span>
            )}
          </div>
          <div className="space-y-1.5">
            {block.items.map((hyp, hIdx) => (
              <div
                key={hIdx}
                className={`flex items-start gap-2 p-2.5 rounded-lg border text-xs sm:text-[13px] min-w-0 ${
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
                      <EditorialText text={hyp.label} />
                    </span>
                    {hyp.conditionKatex && (
                      <span className="inline-block px-1.5 py-1 rounded bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] text-slate-900 dark:text-[#f1ede8] font-mono text-[11px] overflow-x-auto overflow-y-hidden max-w-full leading-normal">
                        <KaTeXMath math={hyp.conditionKatex} />
                      </span>
                    )}
                  </div>
                  <div className="text-slate-600 dark:text-[#a08e7a] leading-relaxed">
                    <EditorialText text={hyp.justification} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'verdictPill':
      return (
        <div key={idx} className="pt-0.5">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs sm:text-[13px] font-bold max-w-full break-words ${COLOR_STYLES[block.color].pillClass}`}
          >
            <EditorialText
              text={block.text}
              inlineMathClassName="text-current font-semibold"
            />
          </span>
        </div>
      );
  }
}

const LinearStepBlock: React.FC<{
  step: LinearStep;
  studyMode: StudyMode;
  isUncovered: boolean;
  onUncover: () => void;
}> = ({ step, studyMode, isUncovered, onUncover }) => {
  const isPractice = studyMode === 'practice';
  const showContent = !isPractice || isUncovered;

  return (
    <div className="border-l-[3px] border-slate-300 dark:border-[#4a453f] pl-4 sm:pl-6 py-1 space-y-3.5 min-w-0">
      <h4 className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-[#f8fafc] break-words">
        Paso {step.stepNumber} · <EditorialText text={step.title} />
      </h4>

      {showContent ? (
        <div className="space-y-3 min-w-0">
          {step.blocks.map((block, bIdx) =>
            renderLinearBlock(block, bIdx, step.stepNumber, studyMode)
          )}
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#141210] border border-dashed border-slate-300 dark:border-[#373432] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#a08e7a] min-w-0">
            <Lock className="w-4 h-4 text-amber-500 shrink-0" />
            <span className="break-words">
              {step.stepNumber === 0
                ? 'Plan inicial y reglas ocultas en modo «Lo intento yo».'
                : `Paso ${step.stepNumber} oculto para que lo intentes primero.`}
            </span>
          </div>
          <button
            type="button"
            onClick={onUncover}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/40 text-[#0066cc] dark:text-amber-400 text-xs font-bold hover:bg-[#dbeafe] dark:hover:bg-[#373432] transition-colors cursor-pointer shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>
              {step.stepNumber === 0
                ? 'Destapar Paso 0 (Plan y reglas)'
                : `Destapar Paso ${step.stepNumber}`}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};

export const LinearResolutionSheet: React.FC<LinearResolutionSheetProps> = ({
  exerciseId,
  exerciseTitle,
  resolution,
  studyMode,
  practiceShowPlan,
  practiceMinLevel,
  practiceShowFinal,
  onRevealPlan,
  onRevealFinal,
}) => {
  const [selectedInciso, setSelectedInciso] = useState<'all' | number>('all');
  const [revealedSteps, setRevealedSteps] = useState<Record<string, boolean>>({});
  const [revealedFinals, setRevealedFinals] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedInciso('all');
    setRevealedSteps({});
    setRevealedFinals({});
  }, [exerciseId]);

  const hasMultipleIncisos = resolution.incisos.length > 1;
  const visibleIncisos =
    selectedInciso === 'all' || !hasMultipleIncisos
      ? resolution.incisos.map((inc, idx) => ({ inc, idx }))
      : resolution.incisos[selectedInciso]
        ? [{ inc: resolution.incisos[selectedInciso], idx: selectedInciso }]
        : resolution.incisos.map((inc, idx) => ({ inc, idx }));

  const isPractice = studyMode === 'practice';

  const handleUncoverStep = (stepKey: string, stepNumber: number) => {
    setRevealedSteps((prev) => ({ ...prev, [stepKey]: true }));
    if (stepNumber === 0 && !hasMultipleIncisos) {
      onRevealPlan?.();
    }
  };

  const handleUncoverFinal = (finalKey: string) => {
    setRevealedFinals((prev) => ({ ...prev, [finalKey]: true }));
    if (!hasMultipleIncisos || finalKey === 'global') {
      onRevealFinal?.();
    }
  };

  return (
    <section
      data-audit-card="linear-resolution"
      className="rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] p-5 sm:p-8 shadow-xs space-y-8 min-w-0 max-w-full"
    >
      {/* Editorial Sheet Header */}
      <header className="space-y-3 pb-5 border-b border-slate-200 dark:border-[#373432]">
        <div className="space-y-1">
          <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-[#a08e7a]">
            {resolution.subtitle || 'Resolución paso a paso'}
          </span>
          {exerciseTitle && (
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-[#f8fafc] break-words">
              {exerciseTitle}
            </h3>
          )}
        </div>

        {resolution.overviewLegend && resolution.overviewLegend.length > 0 && (
          <ColorLegendRow items={resolution.overviewLegend} />
        )}

        {hasMultipleIncisos && (
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedInciso('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                selectedInciso === 'all'
                  ? 'bg-[#0066cc] text-white border-[#0066cc] dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500 shadow-xs'
                  : 'bg-slate-50 dark:bg-[#141210] text-slate-700 dark:text-[#d8c3ad] border-slate-200 dark:border-[#373432] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
              }`}
            >
              Todos los incisos
            </button>
            {resolution.incisos.map((inc, idx) => {
              const isActive = selectedInciso === idx;
              return (
                <button
                  key={`${inc.letter}-${idx}`}
                  type="button"
                  onClick={() => setSelectedInciso(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0066cc] text-white border-[#0066cc] dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500 shadow-xs'
                      : 'bg-slate-50 dark:bg-[#141210] text-slate-700 dark:text-[#d8c3ad] border-slate-200 dark:border-[#373432] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
                  }`}
                >
                  Inciso {inc.letter.toUpperCase()}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Incisos List */}
      <div className="space-y-10 min-w-0">
        {visibleIncisos.map(({ inc, idx }) => {
          const finalKey = `inciso-${idx}`;
          const isFinalVisible = !isPractice || practiceShowFinal || Boolean(revealedFinals[finalKey]);
          const finalTitle =
            inc.finalAnswer.title ||
            (hasMultipleIncisos ? `Respuesta final · Inciso ${inc.letter})` : 'Respuesta final');

          return (
            <article key={`${inc.letter}-${idx}`} className="space-y-6 min-w-0">
              {hasMultipleIncisos && (
                <div className="space-y-3 min-w-0">
                  <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-[#f8fafc] break-words">
                    Inciso {inc.letter}) · <EditorialText text={inc.title} />
                  </h4>
                  {inc.statementPrompt && (
                    <div className="bg-[#f8f6f2] dark:bg-[#141210] border border-[#e5e0d5] dark:border-[#373432] rounded-2xl p-4 sm:p-5 overflow-x-auto max-w-full text-sm sm:text-[15px] text-slate-800 dark:text-[#e7e1de] leading-relaxed">
                      <EditorialText text={inc.statementPrompt} />
                    </div>
                  )}
                </div>
              )}

              {inc.colorLegend.length > 0 && <ColorLegendRow items={inc.colorLegend} />}

              <div className="space-y-6 min-w-0">
                {inc.steps.map((step, sIdx) => {
                  const stepKey = `${idx}-${step.stepNumber}-${sIdx}`;
                  const isStepUncovered =
                    step.stepNumber === 0
                      ? practiceShowPlan || Boolean(revealedSteps[stepKey])
                      : practiceMinLevel >= 1 || Boolean(revealedSteps[stepKey]);

                  return (
                    <LinearStepBlock
                      key={stepKey}
                      step={step}
                      studyMode={studyMode}
                      isUncovered={isStepUncovered}
                      onUncover={() => handleUncoverStep(stepKey, step.stepNumber)}
                    />
                  );
                })}
              </div>

              {isFinalVisible ? (
                <FinalAnswerBlock title={finalTitle} answer={inc.finalAnswer} />
              ) : (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#141210] border border-dashed border-slate-300 dark:border-[#373432] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#d8c3ad]">
                    <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>{finalTitle} oculta en modo «Lo intento yo».</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUncoverFinal(finalKey)}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold transition-colors cursor-pointer shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Revelar Respuesta Final</span>
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Global Final Answer */}
      {selectedInciso === 'all' && resolution.globalFinalAnswer && (
        <div className="pt-2 border-t border-slate-200 dark:border-[#373432]">
          {!isPractice || practiceShowFinal || Boolean(revealedFinals['global']) ? (
            <FinalAnswerBlock
              title={resolution.globalFinalAnswer.title || 'Respuesta final'}
              answer={resolution.globalFinalAnswer}
            />
          ) : (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#141210] border border-dashed border-slate-300 dark:border-[#373432] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-[#d8c3ad]">
                <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Respuesta final global oculta en modo «Lo intento yo».</span>
              </div>
              <button
                type="button"
                onClick={() => handleUncoverFinal('global')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Revelar Respuesta Final</span>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
