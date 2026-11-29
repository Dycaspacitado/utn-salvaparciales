import React, { useState, useMemo } from 'react';
import { UNITS } from '@/data/units';
import { getExercisesByUnit } from '@/data/exercises';
import { ArrowLeft, ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface UnitViewProps {
  unitId: string;
  onNavigateHome: () => void;
  onNavigateGuides?: () => void;
  onSelectExercise: (unitId: string, exerciseId: string) => void;
}

const getDifficultyBadgeStyle = (difficulty: string): string => {
  const lower = difficulty.toLowerCase();
  if (lower.startsWith('bás') || lower.startsWith('bas')) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30';
  }
  if (lower.startsWith('ava')) {
    return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30';
  }
  return 'bg-[#eff6ff] text-[#0066cc] border-[#bfdbfe] dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30';
};

export const UnitView: React.FC<UnitViewProps> = ({ unitId, onNavigateHome, onNavigateGuides, onSelectExercise }) => {
  const unit = UNITS.find((u) => u.id === unitId) || UNITS[0];
  const isAm1 = unit.subjectId === 'am1' || unitId.startsWith('am1-');
  const exercises = useMemo(() => getExercisesByUnit(unitId), [unitId]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExercises = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return exercises;
    return exercises.filter((ex) => {
      return (
        ex.number.toString() === q ||
        `problema ${ex.number}`.includes(q) ||
        (ex.shortTitle || '').toLowerCase().includes(q) ||
        (ex.shortSummary || '').toLowerCase().includes(q) ||
        ex.title.toLowerCase().includes(q) ||
        ex.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [exercises, searchQuery]);

  return (
    <div className="space-y-6 pb-16 transition-colors duration-200">
      {/* Breadcrumb & Header */}
      <div>
        <button
          onClick={onNavigateGuides || onNavigateHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-neutral-400 hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors mb-4 group cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>
            {isAm1
              ? 'Volver a Guías Prácticas de Análisis Matemático I'
              : 'Volver a Guías Prácticas de Física I'}
          </span>
        </button>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm dark:shadow-xl relative overflow-hidden">
          <div className="max-w-3xl relative z-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#eff6ff] text-[#0066cc] border border-[#bfdbfe] dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
                {isAm1 ? 'Guía Oficial UTN FRBA · UDB Matemática' : 'Guía Oficial UTN FRBA'}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>{exercises.length} ejercicios resueltos</span>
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

      {/* Filter / Search Bar */}
      {exercises.length > 0 && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por número, tema o etiqueta..."
              aria-label="Buscar ejercicios de la guía"
              className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 shadow-xs transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1.5 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 text-xs font-mono font-semibold text-slate-600 dark:text-neutral-300 shadow-2xs">
            <span className="text-[#0066cc] dark:text-amber-400 font-bold">{filteredExercises.length}</span>
            <span>de {exercises.length} problemas</span>
          </div>
        </div>
      )}

      {/* Exercises Horizontal Grid (5 cards per row on desktop) */}
      <div>
        {exercises.length === 0 ? (
          <div className="py-16 text-center rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 p-8">
            <p className="text-slate-500 dark:text-neutral-400 text-sm">
              Actualmente los ejercicios se están transcribiendo y modelando para esta unidad.
            </p>
          </div>
        ) : filteredExercises.length === 0 ? (
          <div className="py-12 text-center rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 p-8 space-y-3">
            <p className="text-slate-500 dark:text-neutral-400 text-sm">
              No hay problemas que coincidan con &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-4 py-2 rounded-xl bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold shadow-xs cursor-pointer"
            >
              Limpiar búsqueda
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {filteredExercises.map((exercise) => {
              const fullTitle = exercise.title.replace(/^Problema\s+\d+\s*[:–—-]\s*/i, '').trim() || exercise.title;
              const cardTitle = exercise.shortTitle?.trim() || fullTitle;
              const cardSummary = exercise.shortSummary?.trim() || '';
              const stepCount =
                exercise.sections && exercise.sections.length > 0
                  ? exercise.sections.reduce((acc, s) => acc + s.steps.length, 0)
                  : exercise.steps?.length || 0;

              return (
                <button
                  type="button"
                  key={exercise.id}
                  data-audit-card="unit-exercise-card"
                  onClick={() => onSelectExercise(unitId, exercise.id)}
                  title={fullTitle}
                  className="w-full min-w-0 text-left px-4 py-5 rounded-2xl bg-white dark:bg-[#15181e] hover:bg-[#f8fbff] dark:hover:bg-[#1d1f26] border border-slate-200 dark:border-neutral-800 hover:border-[#0066cc]/60 dark:hover:border-amber-500/60 shadow-xs hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between gap-3.5 overflow-hidden min-h-[304px] h-full"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1 w-full min-w-0">
                    <span className="text-[11px] font-mono font-extrabold text-[#0066cc] dark:text-amber-400">
                      Problema {exercise.number}
                    </span>
                    <span
                      className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border shrink-0 ${getDifficultyBadgeStyle(
                        exercise.difficulty
                      )}`}
                    >
                      {exercise.difficulty.slice(0, 3)}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col gap-2.5 w-full min-w-0">
                    <div
                      data-card-title="true"
                      className="text-[13px] sm:text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors leading-snug break-words w-full min-w-0"
                    >
                      <FormattedMathText text={cardTitle} />
                    </div>

                    {cardSummary && (
                      <p
                        data-card-summary="true"
                        className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed break-words w-full min-w-0"
                      >
                        <FormattedMathText
                          text={cardSummary}
                          inlineMathClassName="text-slate-700 dark:text-neutral-300 font-medium"
                        />
                      </p>
                    )}

                    {exercise.tags && exercise.tags.length > 0 && (
                      <div className="mt-auto pt-1 flex flex-wrap gap-1.5 w-full min-w-0">
                        {exercise.tags.slice(0, 2).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0d0f12] text-slate-600 dark:text-neutral-400 border border-slate-200 dark:border-neutral-800 max-w-full whitespace-normal break-words"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="w-full pt-3 mt-auto border-t border-slate-100 dark:border-neutral-800/80 flex items-center justify-between gap-1 text-[10px] font-mono text-slate-500 dark:text-neutral-400">
                    <span>
                      {stepCount} {stepCount === 1 ? 'paso' : 'pasos'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
