import React from 'react';
import { Award, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { SUMMARY_STATS } from '@/data/subjects';

export const SubjectsHeroHeader: React.FC = () => {
  return (
    <div className="relative mb-10">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        
        {/* Left: Main Titles and Description */}
        <div className="max-w-3xl space-y-4">
          {/* Top Curricular Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e5eeff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/20 text-[#0066cc] dark:text-amber-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400 shrink-0" />
            <span>PADRÓN CURRICULAR 2024 / GRADO SUPERIOR</span>
          </div>

          {/* Heading 1 */}
          <h1 className="text-2xl sm:text-4xl lg:text-[40px] font-black tracking-tight leading-[1.15] text-slate-900 dark:text-slate-100">
            Catálogo Oficial Homologado —{' '}
            <span className="text-[#0066cc] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-amber-400 dark:to-yellow-200">
              Ciencias Exactas e Ingeniería
            </span>
          </h1>

          {/* Description with Balseiro bold highlights */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 leading-relaxed font-normal">
            Planes de estudio articulados con programas oficiales de{' '}
            <span className="text-slate-800 dark:text-neutral-200 font-semibold">FIUBA</span>,{' '}
            <span className="text-slate-800 dark:text-neutral-200 font-semibold">UTN FRBA</span>,{' '}
            <span className="text-slate-800 dark:text-neutral-200 font-semibold">FCEyN UBA</span>,{' '}
            <strong className="text-slate-900 dark:text-amber-400 font-bold">Instituto Balseiro</strong> y{' '}
            <span className="text-slate-800 dark:text-neutral-200 font-semibold">UNLP</span>. Resoluciones paso a paso bajo rigurosidad formal, notación unificada y criterios de validación docente.
          </p>
        </div>

        {/* Right: Quick Summary Stats Widget (Figma Spec) */}
        <div className="w-full lg:w-auto shrink-0 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 rounded-2xl p-4 sm:p-5 shadow-sm flex items-center justify-around sm:justify-start gap-4 sm:gap-6 divide-x divide-slate-200 dark:divide-neutral-800">
          
          {/* Stat 1: 8 Materias Troncales */}
          <div className="text-center sm:text-left px-2 sm:px-3">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                {SUMMARY_STATS.troncalesCount}
              </span>
              <BookOpen className="w-4 h-4 text-[#0066cc] dark:text-amber-400 hidden sm:inline-block" />
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider mt-0.5">
              Materias Troncales
            </p>
          </div>

          {/* Stat 2: 1.240 Problemas Tipo */}
          <div className="text-center sm:text-left pl-4 sm:pl-6 pr-2 sm:pr-3">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono tracking-tight">
                {SUMMARY_STATS.problemasTipoCount.toLocaleString('es-AR')}
              </span>
              <Award className="w-4 h-4 text-[#0066cc] dark:text-amber-400 hidden sm:inline-block" />
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider mt-0.5">
              Problemas Tipo
            </p>
          </div>

          {/* Stat 3: 99.4% Sin Erratas */}
          <div className="text-center sm:text-left pl-4 sm:pl-6">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start">
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0066cc] dark:text-amber-400 font-mono tracking-tight">
                {SUMMARY_STATS.sinErratasRate}
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-500 hidden sm:inline-block" />
            </div>
            <p className="text-[10px] sm:text-[11px] font-semibold text-slate-500 dark:text-neutral-400 uppercase tracking-wider mt-0.5">
              Sin Erratas
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
