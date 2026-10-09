import React from 'react';
import { Calendar, Users, ShieldCheck } from 'lucide-react';
import { SubjectGuidesData } from '@/types/guide';
import { GuidesProgressWidget } from './GuidesProgressWidget';

interface GuidesHeroHeaderProps {
  subject: SubjectGuidesData;
}

export const GuidesHeroHeader: React.FC<GuidesHeroHeaderProps> = ({ subject }) => {
  return (
    <section className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-white dark:bg-[#181614] border border-slate-200/80 dark:border-neutral-800 shadow-sm transition-colors duration-200">
      <div className="flex flex-col lg:flex-row items-stretch justify-between gap-8">
        {/* Columna Izquierda: Identidad de Materia */}
        <div className="flex-1 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            {/* Etiquetas de Materia */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[#e5eeff] dark:bg-amber-400/10 border border-[#bfdbfe] dark:border-amber-500/20 text-[#0051d5] dark:text-amber-400 text-[11px] font-mono font-bold tracking-wide">
                {subject.code}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#f8f6f2] dark:bg-[#2c2a27] border border-slate-200/80 dark:border-neutral-700/80 text-slate-700 dark:text-neutral-300 text-[11px] font-bold tracking-wide uppercase">
                {subject.catedra}
              </span>
            </div>

            {/* Título Principal de la Materia */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
              Guías Prácticas de {subject.name}
            </h1>

            {/* Bajada Pedagógica */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
              Seleccioná una guía para continuar la cursada. Cada práctica incluye enunciados oficiales, resolución paso a paso, justificación formal y observaciones de cátedra.
            </p>
          </div>

          {/* Metadatos de Materia */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 text-xs text-slate-500 dark:text-neutral-400 font-medium border-t border-slate-100 dark:border-neutral-800/80">
            <div className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
              <span>{subject.cuatrimestre}</span>
            </div>

            <div className="inline-flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
              <span>{subject.activeHelpers}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>Cátedra validada</span>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Widget de Progreso de Materia */}
        <GuidesProgressWidget
          globalProgressPercent={subject.globalProgressPercent}
          resolvedExercises={subject.resolvedExercises}
          totalExercises={subject.totalExercises}
          totalGuides={subject.totalGuides}
          examCountdown={subject.examCountdown}
        />
      </div>
    </section>
  );
};
