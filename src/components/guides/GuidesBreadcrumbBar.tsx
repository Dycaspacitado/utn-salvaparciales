import React from 'react';
import { Home, Database, ChevronRight, ShieldCheck } from 'lucide-react';

interface GuidesBreadcrumbBarProps {
  subjectName: string;
  onBackToSubjects: () => void;
}

export const GuidesBreadcrumbBar: React.FC<GuidesBreadcrumbBarProps> = ({
  subjectName,
  onBackToSubjects,
}) => {
  return (
    <div className="w-full bg-[#f8f6f2] dark:bg-[#100e0c] border border-slate-200/80 dark:border-neutral-800/80 rounded-2xl px-4 py-2.5 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs transition-colors">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-[11px] font-semibold tracking-wide">
        <button
          onClick={onBackToSubjects}
          className="inline-flex items-center gap-1.5 text-slate-500 dark:text-neutral-400 hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors uppercase"
        >
          <Home className="w-3.5 h-3.5" />
          <span>INICIO</span>
        </button>

        <span className="text-slate-300 dark:text-neutral-600">/</span>

        <button
          onClick={onBackToSubjects}
          className="text-slate-500 dark:text-neutral-400 hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors uppercase truncate max-w-[200px] sm:max-w-none"
        >
          {subjectName}
        </button>

        <span className="text-slate-300 dark:text-neutral-600">/</span>

        <span className="text-slate-900 dark:text-neutral-100 font-bold uppercase tracking-wider">
          GUÍAS PRÁCTICAS
        </span>
      </nav>

      {/* Academic Meta Badges */}
      <div className="flex items-center gap-2.5 text-[10px] self-start sm:self-auto shrink-0 font-mono">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#e5eeff] dark:bg-amber-400/10 border border-[#bfdbfe] dark:border-amber-500/20 text-[#0051d5] dark:text-amber-400 font-bold uppercase tracking-wide">
          <Database className="w-3 h-3 text-[#0051d5] dark:text-amber-400" />
          <span>BASE DE DATOS: 1.480+ GUÍAS VERIFICADAS</span>
        </div>

        <span className="text-slate-300 dark:text-neutral-700 hidden md:inline">|</span>

        <div className="hidden md:inline-flex items-center gap-1 text-slate-500 dark:text-neutral-400">
          <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
          <span>ISO 80000-2:2019</span>
        </div>
      </div>
    </div>
  );
};
