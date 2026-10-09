import React from 'react';
import { Search, Filter, BookOpen, CheckCircle, Flame, MessageCircle, Sparkles, X } from 'lucide-react';
import { CommunitySubject, CommunityStatusFilter } from '@/types/community';

interface CommunityFiltersBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSubject: CommunitySubject;
  onSubjectChange: (subject: CommunitySubject) => void;
  selectedStatus: CommunityStatusFilter;
  onStatusChange: (status: CommunityStatusFilter) => void;
  totalFilteredCount: number;
}

const SUBJECT_OPTIONS: CommunitySubject[] = [
  'Todas las materias',
  'Física I',
  'Análisis Matemático II',
  'Álgebra',
  'Física II',
  'Química General',
];

const STATUS_FILTERS: { key: CommunityStatusFilter; label: string; icon?: React.ReactNode }[] = [
  { key: 'Todas', label: 'Todas' },
  { key: 'Respondidas por Docente', label: 'Docente Verificado' },
  { key: 'Con Solución Validada', label: 'Con Solución Validada' },
  { key: 'En Debate', label: 'En Debate' },
  { key: 'Más Votadas', label: 'Más Votadas' },
];

export const CommunityFiltersBar: React.FC<CommunityFiltersBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedSubject,
  onSubjectChange,
  selectedStatus,
  onStatusChange,
  totalFilteredCount,
}) => {
  return (
    <div className="space-y-4 rounded-3xl p-4 sm:p-5 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 shadow-sm transition-colors">
      
      {/* Top Search & Subject Row */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        {/* Search Input Box */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400 dark:text-neutral-500" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar consultas por tema, teorema o número de problema..."
            className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-neutral-200"
              title="Limpiar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Subject Filter Selector */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="relative">
            <select
              value={selectedSubject}
              onChange={(e) => onSubjectChange(e.target.value as CommunitySubject)}
              className="appearance-none pl-3.5 pr-8 py-2.5 rounded-2xl bg-[#eff6ff] dark:bg-[#24201c] border border-[#bfdbfe] dark:border-neutral-700 text-xs font-bold text-[#0066cc] dark:text-amber-400 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors cursor-pointer"
            >
              {SUBJECT_OPTIONS.map((sub) => (
                <option key={sub} value={sub} className="bg-white dark:bg-[#1c1917] text-slate-900 dark:text-slate-100">
                  {sub === 'Todas las materias' ? 'Materia: Todas las materias' : `Materia: ${sub}`}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[#0066cc] dark:text-amber-400">
              <Filter className="w-3.5 h-3.5" />
            </div>
          </div>

          <span className="hidden sm:inline-flex text-[11px] font-mono px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-400 font-semibold border border-slate-200 dark:border-neutral-700/80">
            {totalFilteredCount} {totalFilteredCount === 1 ? 'resultado' : 'resultados'}
          </span>
        </div>
      </div>

      {/* Filter Tabs by Status (Figma Spec: Todas, Sin responder / En debate, Resueltas, Más votadas) */}
      <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100 dark:border-neutral-800/80">
        <span className="text-[11px] font-mono uppercase font-semibold text-slate-400 dark:text-neutral-500 mr-1">
          FILTRAR POR:
        </span>
        {STATUS_FILTERS.map((f) => {
          const isActive = selectedStatus === f.key;
          return (
            <button
              key={f.key}
              onClick={() => onStatusChange(f.key)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                isActive
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 shadow-md'
                  : 'bg-slate-50 dark:bg-[#24201c] text-slate-700 dark:text-neutral-300 border border-slate-200/80 dark:border-neutral-700/70 hover:bg-slate-100 dark:hover:bg-[#2e2a25]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
