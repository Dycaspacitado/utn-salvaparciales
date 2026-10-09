import React from 'react';

interface GuidesProgressWidgetProps {
  globalProgressPercent: number;
  resolvedExercises: number;
  totalExercises: number;
  totalGuides: number;
  examCountdown: string;
}

export const GuidesProgressWidget: React.FC<GuidesProgressWidgetProps> = ({
  globalProgressPercent,
  resolvedExercises,
  totalExercises,
  totalGuides,
  examCountdown,
}) => {
  return (
    <div className="w-full lg:w-[360px] p-5 sm:p-6 rounded-2xl bg-[#f8f6f2] dark:bg-[#100e0c] border border-slate-200/80 dark:border-neutral-800/90 shadow-xs flex flex-col justify-between shrink-0 transition-colors">
      {/* Resumen Superior */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <span className="block text-[10px] font-mono font-bold tracking-widest uppercase text-slate-500 dark:text-neutral-400">
            PROGRESO GLOBAL
          </span>
          <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-amber-400 dark:to-yellow-200">
            {globalProgressPercent}%
          </div>
        </div>

        <div className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#2c2a27] border border-slate-200/80 dark:border-neutral-700/80 text-[11px] font-mono font-bold text-slate-800 dark:text-neutral-200 shadow-2xs">
          {resolvedExercises} / {totalExercises} RESUELTOS
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="w-full mb-6">
        <div className="h-2.5 w-full bg-[#e1ddd5] dark:bg-[#1f1d1a] rounded-full overflow-hidden p-[1px]">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out bg-[#0066cc] dark:bg-gradient-to-r dark:from-amber-500 dark:to-amber-400 shadow-xs"
            style={{ width: `${Math.min(100, Math.max(0, globalProgressPercent))}%` }}
          />
        </div>
      </div>

      {/* Estadísticas de cursada en 3 columnas */}
      <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-200/60 dark:border-neutral-800/80 text-center">
        <div className="space-y-0.5">
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {totalGuides}
          </div>
          <div className="text-[10px] font-mono font-bold tracking-wider text-slate-500 dark:text-neutral-400">
            GUÍAS
          </div>
        </div>

        <div className="space-y-0.5 border-x border-slate-200/60 dark:border-neutral-800/80">
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100">
            {totalExercises}
          </div>
          <div className="text-[10px] font-mono font-bold tracking-wider text-slate-500 dark:text-neutral-400">
            EJERCICIOS
          </div>
        </div>

        <div className="space-y-0.5">
          <div className="text-xl sm:text-2xl font-extrabold text-[#0066cc] dark:text-amber-400">
            {examCountdown}
          </div>
          <div className="text-[10px] font-mono font-bold tracking-wider text-slate-500 dark:text-neutral-400">
            AL PARCIAL
          </div>
        </div>
      </div>
    </div>
  );
};
