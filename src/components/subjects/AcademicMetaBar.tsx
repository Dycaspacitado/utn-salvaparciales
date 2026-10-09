import React from 'react';
import { Home, ShieldCheck, Database } from 'lucide-react';

interface AcademicMetaBarProps {
  onNavigateHome: () => void;
}

export const AcademicMetaBar: React.FC<AcademicMetaBarProps> = ({ onNavigateHome }) => {
  return (
    <div className="w-full bg-white dark:bg-[#151311] border-b border-slate-200 dark:border-neutral-800 transition-colors py-2.5 px-4 sm:px-6 mb-6 rounded-xl shadow-sm">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-slate-500 dark:text-neutral-400 font-medium">
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors group"
          >
            <Home className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors" />
            <span className="font-semibold text-slate-700 dark:text-neutral-300">Inicio</span>
          </button>

          <span className="text-slate-300 dark:text-neutral-700 font-mono">/</span>

          <span className="font-bold text-[#0066cc] dark:text-amber-400">
            Explorar Materias
          </span>
        </nav>

        {/* Academic Validation & Meta Badges */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-3 text-[11px] font-mono">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#e5eeff] dark:bg-[#211f1d] border border-[#bfdbfe] dark:border-amber-500/20 text-[#0066cc] dark:text-amber-300 font-medium shadow-xs">
            <Database className="w-3 h-3 text-[#0066cc] dark:text-amber-400 shrink-0" />
            <span>Base de Datos: 1.480+ Guías Verificadas</span>
          </div>

          <span className="text-slate-300 dark:text-neutral-700 hidden sm:inline">|</span>

          <div className="inline-flex items-center gap-1 text-slate-600 dark:text-neutral-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500 shrink-0" />
            <span className="font-sans font-medium text-slate-700 dark:text-neutral-300">
              Norma ISO 80000-2:2019
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
