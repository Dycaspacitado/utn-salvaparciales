import React, { useState } from 'react';
import { UNITS } from '@/data/units';
import { getExercisesByUnit } from '@/data/exercises';
import { ArrowLeft, BookOpen, Tag, ArrowRight, Sparkles, Filter, FileText, CheckCircle2 } from 'lucide-react';
import { StatementPreview } from '@/components/exercise/StatementPreview';

interface UnitViewProps {
  unitId: string;
  onNavigateHome: () => void;
  onNavigateGuides?: () => void;
  onSelectExercise: (unitId: string, exerciseId: string) => void;
}

export const UnitView: React.FC<UnitViewProps> = ({ unitId, onNavigateHome, onNavigateGuides, onSelectExercise }) => {
  const unit = UNITS.find((u) => u.id === unitId) || UNITS[0];
  const exercises = getExercisesByUnit(unitId);

  return (
    <div className="space-y-8 pb-16 transition-colors duration-200">
      {/* Breadcrumb & Header */}
      <div>
        <button
          onClick={onNavigateGuides || onNavigateHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-neutral-400 hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors mb-4 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Volver a Guías Prácticas de Física I</span>
        </button>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm dark:shadow-xl relative overflow-hidden">
          <div className="max-w-3xl relative z-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#eff6ff] text-[#0066cc] border border-[#bfdbfe] dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
                Guía Oficial UTN FRBA
              </span>
              <span className="text-xs text-slate-500 dark:text-neutral-400 flex items-center gap-1 font-mono">
                <FileText className="w-3.5 h-3.5" />
                {unit.pdfFilename}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mb-3">
              {unit.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 leading-relaxed">
              {unit.description}
            </p>
          </div>
        </div>
      </div>



      {/* Exercises List */}
      <div className="space-y-4">
        {exercises.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 p-8">
            <p className="text-slate-500 dark:text-neutral-400 text-sm">
              Actualmente los ejercicios de esta unidad se están transcribiendo y modelando desde el PDF.
            </p>
          </div>
        ) : (
          exercises.map((exercise) => (
            <div
              key={exercise.id}
              onClick={() => onSelectExercise(unitId, exercise.id)}
              className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#15181e] hover:shadow-lg border border-slate-200 dark:border-neutral-800 hover:border-[#0066cc]/50 dark:hover:border-amber-500/50 transition-all cursor-pointer group shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#eff6ff] text-[#0066cc] border border-[#bfdbfe] dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
                    {exercise.officialExerciseRef}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-300">
                    Dificultad: {exercise.difficulty}
                  </span>
                  <span className="text-xs text-slate-300 dark:text-neutral-700">•</span>
                  <span className="text-xs text-slate-500 dark:text-neutral-400">
                    {exercise.sections?.length
                      ? `${exercise.sections.length} incisos (${exercise.sections.reduce((acc, s) => acc + s.steps.length, 0)} pasos)`
                      : `${exercise.steps?.length || 0} pasos de resolución`}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors">
                  {exercise.title}
                </h3>

                <StatementPreview statement={exercise.statement} />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {exercise.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0d0f12] text-slate-600 dark:text-neutral-400 border border-slate-200 dark:border-neutral-800"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center shrink-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-200 dark:border-neutral-800">
                <span className="text-xs font-bold text-[#0066cc] dark:text-amber-400 flex items-center gap-1.5">
                  <span>Ver resolución y simulación</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
