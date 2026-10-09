import React from 'react';
import { BookOpen, Download, Code2, Calculator } from 'lucide-react';

interface GuidesSupportResourcesProps {
  subjectName?: string;
}

export const GuidesSupportResources: React.FC<GuidesSupportResourcesProps> = ({
  subjectName = 'Física I',
}) => {
  return (
    <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#211f1d] border border-slate-200/80 dark:border-neutral-800 shadow-xs transition-colors duration-200">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Presentación de Soporte */}
        <div className="flex items-start gap-4 max-w-xl">
          <div className="w-12 h-12 rounded-2xl bg-[#e5eeff] dark:bg-amber-400/15 border border-[#bfdbfe] dark:border-amber-500/25 flex items-center justify-center text-[#0051d5] dark:text-amber-400 shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <span className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#0051d5] dark:text-amber-400">
              RECURSOS TRANSVERSALES DE CÁTEDRA
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Material de soporte técnico oficial
            </h3>
            <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed">
              Tablas resumen, formularios de cátedra y calculadoras analíticas compatibles con la notación ISO 80000-2.
            </p>
          </div>
        </div>

        {/* Acciones de Recursos */}
        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
          <button
            onClick={() => alert('Descargando Resumen Oficial de Cátedra UTN FRBA (PDF)...')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f8f6f2] dark:bg-[#2c2a27] border border-slate-200/80 dark:border-neutral-700/80 text-xs font-bold text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors shadow-2xs"
          >
            <Download className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
            <span>Formulario de Cátedra (PDF)</span>
          </button>

          <button
            onClick={() => alert('Visualizando especificación de Notación LaTeX ISO 80000-2...')}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f8f6f2] dark:bg-[#2c2a27] border border-slate-200/80 dark:border-neutral-700/80 text-xs font-bold text-slate-800 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors shadow-2xs"
          >
            <Code2 className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
            <span>Notación LaTeX ISO</span>
          </button>

          <button
            onClick={() => alert('Abriendo Calculadora Analítica de Cinemática & Óptica...')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0051d5] hover:bg-[#0042a8] text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs transition-colors shadow-sm shadow-blue-500/10 dark:shadow-amber-500/20"
          >
            <Calculator className="w-4 h-4" />
            <span>Calculadora Analítica</span>
          </button>
        </div>
      </div>
    </section>
  );
};
