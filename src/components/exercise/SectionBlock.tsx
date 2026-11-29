import React from 'react';
import { ResolutionSection } from '@/types/exercise';
import { StepCard, type StudyMode } from '@/components/exercise/StepCard';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionBlockProps {
  section: ResolutionSection;
  sectionIndex: number;
  totalSteps?: number;
  studyMode?: StudyMode;
  practiceMinLevel?: number;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  domId?: string;
}

export const SectionBlock: React.FC<SectionBlockProps> = ({
  section,
  sectionIndex,
  totalSteps,
  studyMode = 'guided',
  practiceMinLevel = 0,
  isCollapsed = false,
  onToggleCollapse,
  domId,
}) => {
  const isCompact = studyMode === 'compact';

  return (
    <div
      id={domId}
      className={`${isCompact ? 'mb-6 p-4 sm:p-5' : 'mb-10 p-5 sm:p-7'} rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs relative overflow-hidden transition-colors`}
    >
      {/* Background Accent Pill */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 dark:bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div
        onClick={onToggleCollapse}
        role={onToggleCollapse ? 'button' : undefined}
        tabIndex={onToggleCollapse ? 0 : undefined}
        onKeyDown={
          onToggleCollapse
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onToggleCollapse();
                }
              }
            : undefined
        }
        className={`${isCollapsed ? 'mb-0 pb-0 border-b-0' : isCompact ? 'mb-4 pb-3 border-b' : 'mb-6 pb-4 border-b'} border-slate-200 dark:border-[#373432] flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${onToggleCollapse ? 'cursor-pointer select-none' : ''}`}
      >
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          {/* Inciso Letter Badge */}
          <div className="w-10 h-10 rounded-2xl bg-[#eff6ff] dark:bg-[#2c2a27] border-2 border-[#0066cc] dark:border-amber-500 flex items-center justify-center font-extrabold text-[#0066cc] dark:text-amber-400 font-mono text-base shadow-xs shrink-0">
            {section.letter ? `${section.letter})` : sectionIndex + 1}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
                {section.letter ? `Resolución del Inciso ${section.letter})` : `Parte ${sectionIndex + 1}`}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-[#f8fafc] tracking-tight break-words">
              <FormattedMathText text={section.title} />
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center">
          {section.questionPrompt && (
            <div className="px-3.5 py-1.5 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#d8c3ad] text-xs sm:text-sm font-medium italic max-w-md min-w-0 break-words">
              « <FormattedMathText text={section.questionPrompt} /> »
            </div>
          )}
          {onToggleCollapse && (
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-slate-100 dark:bg-[#2c2a27] border border-slate-200 dark:border-[#373432] text-slate-600 dark:text-amber-400 shrink-0">
              {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </span>
          )}
        </div>
      </div>

      {/* Steps belonging to this section */}
      {!isCollapsed && (
        <div className={isCompact ? 'space-y-2.5' : 'space-y-4'}>
          {section.steps.map((step, sIdx) => (
            <StepCard
              key={step.stepNumber || sIdx}
              step={step}
              totalSteps={totalSteps ?? section.steps.length}
              studyMode={studyMode}
              practiceMinLevel={practiceMinLevel}
            />
          ))}
        </div>
      )}
    </div>
  );
};
