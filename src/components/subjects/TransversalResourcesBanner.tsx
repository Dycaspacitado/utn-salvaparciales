import React from 'react';
import { BookOpen, FileText, Binary, Calculator, ExternalLink } from 'lucide-react';

export const TransversalResourcesBanner: React.FC = () => {
  return (
    <section className="mt-14 mb-8 bg-gradient-to-r from-slate-50 via-white to-blue-50/30 dark:from-[#171513] dark:via-[#1c1917] dark:to-[#171513] border border-slate-200 dark:border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        {/* Left Info */}
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#e5eeff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/20 flex items-center justify-center text-[#0066cc] dark:text-amber-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-[#0066cc] dark:text-amber-400">
              RECURSOS TRANSVERSALES DE CÁTEDRA
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">
            Material de Soporte Técnico Oficial y Prontuarios
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed">
            Documentación complementaria de soporte para resolución de exámenes finales y parciales presenciales. Tablas resumen, cheatsheets de derivación y compilador LaTeX compatible con Overleaf y norma ISO 80000-2.
          </p>
        </div>

        {/* Right Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
          <button
            onClick={() => {}}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#12100e] border border-slate-200 dark:border-neutral-800 hover:border-[#0066cc] dark:hover:border-amber-500 text-xs font-semibold text-slate-800 dark:text-neutral-200 transition-colors shadow-2xs group"
          >
            <FileText className="w-4 h-4 text-rose-500 shrink-0" />
            <span>Formulario Integrales (PDF)</span>
          </button>

          <button
            onClick={() => {}}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#12100e] border border-slate-200 dark:border-neutral-800 hover:border-[#0066cc] dark:hover:border-amber-500 text-xs font-semibold text-slate-800 dark:text-neutral-200 transition-colors shadow-2xs group"
          >
            <Binary className="w-4 h-4 text-[#0066cc] dark:text-amber-400 shrink-0" />
            <span>Notación LaTeX ISO</span>
          </button>

          <button
            onClick={() => {}}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#12100e] border border-slate-200 dark:border-neutral-800 hover:border-[#0066cc] dark:hover:border-amber-500 text-xs font-semibold text-slate-800 dark:text-neutral-200 transition-colors shadow-2xs group"
          >
            <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0" />
            <span>Calculadora Jacobianos</span>
          </button>
        </div>

      </div>
    </section>
  );
};
