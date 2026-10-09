import React from 'react';
import { BookOpen, Award, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { SubjectItem } from '@/data/subjects';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface SubjectCardProps {
  subject: SubjectItem;
  onSelectSubject: (subjectId: string) => void;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  subject,
  onSelectSubject,
}) => {
  const isCompleted = subject.status === 'completed';

  return (
    <article
      onClick={() => onSelectSubject(subject.id)}
      className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 hover:border-[#0066cc]/40 dark:hover:border-amber-500/40 p-5 shadow-xs hover:shadow-lg transition-all duration-200 cursor-pointer"
    >
      <div className="space-y-3.5">
        
        {/* 1. Header: Code Tag & Status/Resolution Badge */}
        <div className="flex items-center justify-between gap-2">
          {/* Code */}
          <span className="px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold bg-[#e5eeff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/20">
            {subject.displayCode}
          </span>

          {/* Status Badge */}
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${
              isCompleted
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50'
                : subject.status === 'in_progress'
                ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-300 border border-blue-200 dark:border-amber-500/20'
                : 'bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-400 border border-slate-200 dark:border-neutral-700'
            }`}
          >
            {isCompleted ? (
              <Sparkles className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-3 h-3 text-[#0066cc] dark:text-amber-400 shrink-0" />
            )}
            <span>{subject.statusLabel}</span>
          </span>
        </div>

        {/* 2. Title & Cátedra Info */}
        <div>
          <h3 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors line-clamp-1">
            {subject.name}
          </h3>
          <p className="text-[11px] font-medium text-slate-500 dark:text-neutral-400 mt-0.5">
            {subject.catedra} · {subject.university}
          </p>
        </div>

        {/* 3. Description */}
        <p className="text-xs text-slate-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
          {subject.description}
        </p>

        {/* 4. Formula Chip (Figma Spec) */}
        <div className="p-2.5 rounded-xl bg-[#eff6ff] dark:bg-[#100e0c] border border-[#bfdbfe]/80 dark:border-neutral-800 flex items-center justify-between gap-2 overflow-hidden">
          <div className="font-mono text-xs text-slate-800 dark:text-neutral-200 truncate py-0.5">
            <KaTeXMath math={subject.formulaKaTeX} />
          </div>
          <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-white dark:bg-[#201d1a] border border-[#bfdbfe] dark:border-neutral-700 text-[#0066cc] dark:text-amber-300 shrink-0">
            {subject.formulaLabel}
          </span>
        </div>

        {/* 5. Indicators: Guías & Ejercicios */}
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-neutral-400 pt-1 border-t border-slate-100 dark:border-neutral-800/60">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
            <span>{subject.guidesCount} Guías</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
            <span>{subject.exercisesCount} Ejercicios</span>
          </div>
        </div>

      </div>

      {/* 6. Footer Button (Figma Spec: Explorar Cátedra) */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-neutral-800/80 flex items-center justify-between">
        {/* Progress Mini Bar */}
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 rounded-full bg-slate-100 dark:bg-neutral-800 overflow-hidden">
            <div
              className={`h-full rounded-full ${
                isCompleted
                  ? 'bg-emerald-500'
                  : 'bg-[#0066cc] dark:bg-amber-500'
              }`}
              style={{ width: `${subject.solvedPercentage}%` }}
            />
          </div>
          <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-neutral-400">
            {subject.solvedPercentage}%
          </span>
        </div>

        {/* CTA Button */}
        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 group-hover:text-[#0066cc] dark:text-neutral-200 dark:group-hover:text-amber-400 transition-colors">
          <span>Explorar Cátedra</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>

    </article>
  );
};
