import React from 'react';
import {
  MessageSquarePlus,
  ShieldCheck,
  Users,
  Clock,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';

interface CommunityHeroProps {
  onOpenNewQuestion: () => void;
  onNavigateHome?: () => void;
  activeQuestionsCount?: number;
}

export const CommunityHero: React.FC<CommunityHeroProps> = ({
  onOpenNewQuestion,
  onNavigateHome,
  activeQuestionsCount = 146,
}) => {
  return (
    <section className="space-y-6 pt-2 pb-6 transition-colors">
      {/* 1. Breadcrumb & Academic Meta Bar (Figma Spec) */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-slate-200 dark:border-neutral-800/80 pb-3">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 font-mono text-[11px] font-semibold text-slate-500 dark:text-neutral-400">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors uppercase"
          >
            INICIO
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-neutral-600" />
          <span className="text-[#0066cc] dark:text-amber-400 uppercase font-bold">
            COMUNIDAD Y CONSULTAS ACADÉMICAS
          </span>
        </nav>

        {/* Academic Meta Badges */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eff6ff] dark:bg-amber-500/10 border border-[#bfdbfe] dark:border-amber-500/20 text-[#0066cc] dark:text-amber-400 font-semibold text-[11px]">
            <GraduationCap className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
            <span>8.420+ Consultas Resueltas por Docentes</span>
          </div>
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-neutral-800/60 border border-slate-200 dark:border-neutral-700/80 text-slate-700 dark:text-neutral-300 font-medium text-[11px]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Moderado por Ayudantes UTN / FIUBA</span>
          </div>
        </div>
      </div>

      {/* 2. Main Hero Presentation */}
      <div className="relative rounded-3xl p-6 sm:p-8 lg:p-10 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 shadow-sm dark:shadow-2xl overflow-hidden transition-all">
        {/* Background glow decorator */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 dark:bg-amber-500/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3.5">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#eff6ff] dark:bg-amber-500/10 border border-[#bfdbfe] dark:border-amber-500/20 text-[#0066cc] dark:text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>COMUNIDAD ACADÉMICA VERIFICADA</span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
              Comunidad Universitaria —{' '}
              <span className="text-[#0066cc] dark:text-amber-400">
                Dudas de Cátedra y Discusión Técnica
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-300 leading-relaxed max-w-2xl">
              Consultá dudas sobre parciales, demostraciones formales y trampas de examen.
              Respuestas validadas por docentes y ayudantes universitarios con notación LaTeX rigurosa.
            </p>
          </div>

          {/* Primary CTA Button */}
          <div className="shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenNewQuestion}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl font-bold text-sm text-white bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 transition-all shadow-md hover:shadow-lg dark:shadow-amber-500/20 active:scale-95 group"
            >
              <MessageSquarePlus className="w-4 h-4 text-white dark:text-slate-950 group-hover:scale-110 transition-transform" />
              <span>+ Crear Nueva Consulta</span>
            </button>
          </div>
        </div>

        {/* 3. Metric Summary Cards (Figma Spec 1:544 / 1:752) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-neutral-800/80">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200/80 dark:border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 dark:text-neutral-500 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">ACTIVIDAD</span>
              <span className="w-2 h-2 rounded-full bg-blue-500 dark:bg-amber-400 animate-pulse" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
              {activeQuestionsCount}
            </div>
            <div className="text-xs text-slate-500 dark:text-neutral-400">
              consultas activas
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200/80 dark:border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 dark:text-neutral-500 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">CUERPO DOCENTE</span>
              <Users className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
              38
            </div>
            <div className="text-xs text-slate-500 dark:text-neutral-400">
              ayudantes en línea
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200/80 dark:border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 dark:text-neutral-500 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">VELOCIDAD</span>
              <Clock className="w-3.5 h-3.5 text-blue-500 dark:text-amber-400" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
              14 min
            </div>
            <div className="text-xs text-slate-500 dark:text-neutral-400">
              respuesta promedio
            </div>
          </div>

          <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200/80 dark:border-neutral-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 dark:text-neutral-500 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">RIGOR</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            </div>
            <div className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
              92%
            </div>
            <div className="text-xs text-slate-500 dark:text-neutral-400">
              dudas resueltas
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
