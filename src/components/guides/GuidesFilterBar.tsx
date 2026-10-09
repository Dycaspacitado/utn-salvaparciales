import React from 'react';
import { Search, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { GuideTramo, GuideStatus } from '@/types/guide';

interface GuidesFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedTramo: GuideTramo;
  onTramoChange: (tramo: GuideTramo) => void;
  selectedStatus: 'todas' | GuideStatus;
  onStatusChange: (status: 'todas' | GuideStatus) => void;
  sortOrder: 'cursada' | 'dificultad' | 'ejercicios';
  onSortChange: (sort: 'cursada' | 'dificultad' | 'ejercicios') => void;
  totalGuidesCount: number;
  inProgressCount: number;
  completedCount: number;
  pendingCount: number;
  totalExercisesCount: number;
}

export const GuidesFilterBar: React.FC<GuidesFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedTramo,
  onTramoChange,
  selectedStatus,
  onStatusChange,
  sortOrder,
  onSortChange,
  totalGuidesCount,
  inProgressCount,
  completedCount,
  pendingCount,
  totalExercisesCount,
}) => {
  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1a1816] border border-slate-200/80 dark:border-neutral-800 shadow-xs space-y-4 transition-colors">
      {/* Fila 1: Buscador y Selectores Desplegables */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        {/* Buscador */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por número, tema o teorema..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#f8f6f2] dark:bg-[#100e0c] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors"
          />
        </div>

        {/* Selector de Tramo Curricular */}
        <div className="flex w-full md:w-auto items-center gap-2">
          <div className="relative flex-1 md:flex-initial">
            <select
              value={selectedTramo}
              onChange={(e) => onTramoChange(e.target.value as GuideTramo)}
              className="w-full appearance-none pl-3.5 pr-8 py-2.5 rounded-xl bg-[#f8f6f2] dark:bg-[#2c2a27] border border-slate-200 dark:border-neutral-700 text-xs font-bold text-slate-800 dark:text-neutral-200 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 cursor-pointer"
            >
              <option value="todas">Todas las unidades</option>
              <option value="1er-parcial">1° Parcial (Primer Tramo)</option>
              <option value="2do-parcial">2° Parcial (Segundo Tramo)</option>
              <option value="final-recuperatorio">Finales & Recuperatorios</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 dark:text-neutral-400" />
          </div>

          {/* Selector de Orden */}
          <div className="relative flex-1 md:flex-initial">
            <select
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value as any)}
              className="w-full appearance-none pl-8 pr-8 py-2.5 rounded-xl bg-[#f8f6f2] dark:bg-[#2c2a27] border border-slate-200 dark:border-neutral-700 text-xs font-bold text-slate-800 dark:text-neutral-200 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 cursor-pointer"
            >
              <option value="cursada">Orden: plan de cursada</option>
              <option value="dificultad">Orden: dificultad</option>
              <option value="ejercicios">Orden: más ejercicios</option>
            </select>
            <SlidersHorizontal className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 dark:text-neutral-400" />
            <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 dark:text-neutral-400" />
          </div>
        </div>
      </div>

      {/* Fila 2: Chips de Estado y Conteo de Auditoría */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-neutral-800/80">
        <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold font-mono">
          <button
            onClick={() => onStatusChange('todas')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedStatus === 'todas'
                ? 'bg-[#e5eeff] text-[#0051d5] border border-[#bfdbfe] dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-500/30'
                : 'bg-[#f8f6f2] dark:bg-[#2c2a27] text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            TODAS ({totalGuidesCount})
          </button>

          <button
            onClick={() => onStatusChange('en-curso')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedStatus === 'en-curso'
                ? 'bg-[#e5eeff] text-[#0051d5] border border-[#bfdbfe] dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-500/30'
                : 'bg-[#f8f6f2] dark:bg-[#2c2a27] text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            EN CURSO ({inProgressCount})
          </button>

          <button
            onClick={() => onStatusChange('completada')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedStatus === 'completada'
                ? 'bg-[#e5eeff] text-[#0051d5] border border-[#bfdbfe] dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-500/30'
                : 'bg-[#f8f6f2] dark:bg-[#2c2a27] text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            COMPLETADAS ({completedCount})
          </button>

          <button
            onClick={() => onStatusChange('pendiente')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              selectedStatus === 'pendiente'
                ? 'bg-[#e5eeff] text-[#0051d5] border border-[#bfdbfe] dark:bg-amber-400/15 dark:text-amber-400 dark:border-amber-500/30'
                : 'bg-[#f8f6f2] dark:bg-[#2c2a27] text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-transparent'
            }`}
          >
            PENDIENTES ({pendingCount})
          </button>
        </div>

        <div className="text-[11px] text-slate-500 dark:text-neutral-400 font-medium">
          {totalGuidesCount} guías oficiales · {totalExercisesCount} ejercicios auditados
        </div>
      </div>
    </div>
  );
};
