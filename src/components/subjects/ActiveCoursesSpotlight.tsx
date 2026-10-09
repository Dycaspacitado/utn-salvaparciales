import React from 'react';
import {
  Calendar,
  Clock,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Users,
  ShieldCheck,
  Compass,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { ACTIVE_COURSES_DATA } from '@/data/subjects';

interface ActiveCoursesSpotlightProps {
  onSelectSubject: (subjectId: string) => void;
}

export const ActiveCoursesSpotlight: React.FC<ActiveCoursesSpotlightProps> = ({
  onSelectSubject,
}) => {
  return (
    <section className="mb-14">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Tus Materias en Cursada Activa (1° Cuatrimestre 2024)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-neutral-400 flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            <span>2 materias sincronizadas con SIU Guaraní</span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#2c2a27] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800">
            1° CUATRIMESTRE 2024
          </span>
          <button
            onClick={() => {}}
            className="hidden md:inline-flex items-center gap-1 text-[#0066cc] dark:text-amber-400 hover:underline"
          >
            <span>Gestionar inscripciones</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Grid of Active Course Cards (2 Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ACTIVE_COURSES_DATA.map((course) => {
          const isCompleted = course.progressPercentage === 100;

          return (
            <article
              key={course.id}
              className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 hover:border-[#bfdbfe] dark:hover:border-amber-500/40 p-6 shadow-sm hover:shadow-md transition-all duration-200"
            >
              {/* Subtle ambient border highlight on hover */}
              <div className="space-y-4">
                
                {/* 1. Top Tags: Code, Cátedra & Exam Countdown */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Code Badge */}
                    <span className="px-2.5 py-0.5 rounded-md font-mono text-xs font-bold bg-[#e5eeff] dark:bg-[#373432] text-[#0066cc] dark:text-neutral-200 border border-[#bfdbfe] dark:border-neutral-700">
                      {course.code}
                    </span>

                    {/* Cátedra Badge */}
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-[#221f1d] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800">
                      {course.catedra} · {course.university}
                    </span>
                  </div>

                  {/* Countdown Badge */}
                  <div
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                      isCompleted
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/50'
                        : 'bg-[#fff1f2] dark:bg-[#451214]/40 text-[#9f1239] dark:text-rose-300 border border-[#fecdd3] dark:border-rose-900/50'
                    }`}
                  >
                    <Clock className="w-3 h-3 shrink-0" />
                    <span>
                      {course.examName} en {course.daysToExam} días ({course.examDateLabel})
                    </span>
                  </div>
                </div>

                {/* 2. Subject Title & Topic Description */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors">
                    {course.topicTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1 leading-relaxed">
                    {course.topicDescription}
                  </p>
                </div>

                {/* 3. LaTeX Formula Feature Box (Figma Spec) */}
                <div className="p-3.5 rounded-xl bg-[#eff6ff] dark:bg-[#100e0c] border border-[#bfdbfe] dark:border-neutral-800/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-neutral-400">
                      <span className="text-[#0066cc] dark:text-amber-400 font-serif">§</span>
                      <span>Tema Canónico:</span>
                      <span className="text-slate-800 dark:text-neutral-300 font-mono">
                        {course.formulaLabel}
                      </span>
                    </div>

                    <div className="text-sm text-slate-900 dark:text-neutral-100 font-mono overflow-x-auto py-0.5">
                      <KaTeXMath math={course.formulaKaTeX} />
                    </div>
                  </div>

                  <span className="self-start sm:self-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-white dark:bg-[#1f1d1a] border border-[#bfdbfe] dark:border-neutral-700 text-[#0066cc] dark:text-amber-300 shrink-0">
                    {course.guideTag}
                  </span>
                </div>

                {/* 4. Visual Progress & Stats */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-600 dark:text-neutral-400">
                      Progreso del programa resuelto:{' '}
                      <strong className="text-slate-900 dark:text-neutral-200">
                        {course.solvedExercises} / {course.totalExercises} ejercicios
                      </strong>
                    </span>
                    <span
                      className={`font-mono ${
                        isCompleted
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-[#0066cc] dark:text-amber-400'
                      }`}
                    >
                      {course.progressPercentage}%
                    </span>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-[#100e0c] overflow-hidden border border-slate-200/60 dark:border-neutral-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                          : 'bg-gradient-to-r from-[#0066cc] to-sky-400 dark:from-amber-600 dark:to-yellow-400'
                      }`}
                      style={{ width: `${course.progressPercentage}%` }}
                    />
                  </div>
                </div>

              </div>

              {/* 5. Footer Card CTA: Avatars and Primary Action Button */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-neutral-800/80 flex items-center justify-between gap-3">
                {/* Left: Assistant Avatars or Cátedra Badge */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {course.assistantsAvatars.map((initials, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 dark:bg-[#2c2a27] text-slate-700 dark:text-neutral-300 font-mono text-[9px] font-bold border-2 border-white dark:border-[#1c1917] shadow-xs"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>

                  <span className="text-xs text-slate-500 dark:text-neutral-400">
                    {course.isFullyValidated ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        100% Cátedra Validada
                      </span>
                    ) : (
                      <span>{course.assistantsCount} ayudantes activos</span>
                    )}
                  </span>
                </div>

                {/* Right: Action Button (Pure Black in Light, Golden Amber in Dark) */}
                <button
                  onClick={() => onSelectSubject(course.subjectId)}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-neutral-950 text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 group/btn shrink-0"
                >
                  <span>
                    {isCompleted ? 'Ingresar a las Guías' : 'Continuar Cursada'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>

            </article>
          );
        })}
      </div>
    </section>
  );
};
