import React from 'react';
import { Search, Filter, ArrowUpDown, Layers, CheckCircle } from 'lucide-react';

interface SubjectFiltersToolbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCycle: string;
  onCycleChange: (cycle: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  sortBy: string;
  onSortByChange: (sortBy: string) => void;
  totalFilteredCount: number;
}

export const SubjectFiltersToolbar: React.FC<SubjectFiltersToolbarProps> = ({
  searchTerm,
  onSearchChange,
  selectedCycle,
  onCycleChange,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortByChange,
  totalFilteredCount,
}) => {
  const categories = [
    { id: 'all', label: 'Todos (8)' },
    { id: 'math', label: 'Matemática & Análisis (4)' },
    { id: 'physics', label: 'Física & Mecánica (2)' },
    { id: 'chemistry', label: 'Química Aplicada (1)' },
    { id: 'fluids', label: 'Fluidos & Continuo (1)' },
  ];

  return (
    <div className="bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 rounded-2xl p-4 sm:p-5 shadow-sm mb-8 space-y-4">
      {/* Top Row: Search Input and Dropdowns */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
        
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por materia, código (ej. 61.08), cátedra o tema (ej. Navier-Stokes)..."
            className="w-full pl-10 pr-12 py-2.5 rounded-xl bg-slate-50 dark:bg-[#12100e] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors"
          />
          <kbd className="hidden sm:inline-flex items-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-medium rounded bg-white dark:bg-[#1e1c19] text-slate-500 dark:text-neutral-400 border border-slate-200 dark:border-neutral-700">
            ⌘K
          </kbd>
        </div>

        {/* Academic Cycle Dropdown (Figma Spec) */}
        <div className="flex items-center gap-2">
          <div className="relative min-w-[200px]">
            <select
              value={selectedCycle}
              onChange={(e) => onCycleChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#12100e] border border-slate-200 dark:border-neutral-800 text-xs font-medium text-slate-800 dark:text-neutral-200 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 appearance-none pr-8 cursor-pointer"
            >
              <option value="all">Ciclo Curricular: Todas las carreras</option>
              <option value="cbc_grado">Ciclo Básico Común / Grado</option>
              <option value="electro_mecanica">Electrotecnia & Mecánica</option>
              <option value="quimica_materiales">Química & Materiales</option>
            </select>
            <Filter className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500 pointer-events-none" />
          </div>

          {/* Ordering Dropdown */}
          <div className="relative min-w-[190px]">
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#12100e] border border-slate-200 dark:border-neutral-800 text-xs font-medium text-slate-800 dark:text-neutral-200 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 appearance-none pr-8 cursor-pointer"
            >
              <option value="relevance">Ordenar por: Relevancia Cursada</option>
              <option value="progress">Ordenar por: Mayor Progreso</option>
              <option value="name">Ordenar por: Alfabético</option>
              <option value="code">Ordenar por: Código Oficial</option>
            </select>
            <ArrowUpDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500 pointer-events-none" />
          </div>
        </div>

      </div>

      {/* Bottom Row: Category Filter Pills & Result Counter */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-neutral-800/80">
        
        {/* Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onCategoryChange(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-neutral-950 shadow-sm'
                    : 'bg-slate-50 dark:bg-[#12100e] hover:bg-slate-100 dark:hover:bg-[#221f1d] text-slate-600 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Counter */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-neutral-400 font-medium shrink-0">
          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500" />
          <span>
            Mostrando {totalFilteredCount} materias troncales homologadas
          </span>
        </div>

      </div>
    </div>
  );
};
