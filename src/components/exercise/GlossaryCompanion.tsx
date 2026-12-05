import React, { useState, useMemo } from 'react';
import { GlossaryItem } from '@/types/exercise';
import { PHYSICS_COLORS, PhysicsColorKey } from '@/constants/physicsColors';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import {
  BookOpen,
  Search,
  Zap,
  Calculator,
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface GlossaryCompanionProps {
  items: GlossaryItem[];
  title?: string;
}

export const GlossaryCompanion: React.FC<GlossaryCompanionProps> = ({
  items,
  title = 'Glosario de variables y resultados del ejercicio',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const categories = useMemo(() => {
    const set = new Set<PhysicsColorKey>();
    items.forEach((item) => set.add(item.colorKey));
    return Array.from(set);
  }, [items]);

  const initialDataCount = useMemo(
    () => items.filter((i) => i.status === 'Dato inicial').length,
    [items]
  );
  const calculatedCount = useMemo(
    () => items.filter((i) => i.status !== 'Dato inicial').length,
    [items]
  );

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      let matchesFilter = true;
      if (selectedFilter === 'initial-data') {
        matchesFilter = item.status === 'Dato inicial';
      } else if (selectedFilter === 'calculated') {
        matchesFilter = item.status !== 'Dato inicial';
      } else if (selectedFilter !== 'all') {
        matchesFilter = item.colorKey === selectedFilter;
      }

      const cleanSearch = searchQuery.toLowerCase().trim();
      if (!cleanSearch) return matchesFilter;

      return (
        matchesFilter &&
        (item.symbol.toLowerCase().includes(cleanSearch) ||
          item.name.toLowerCase().includes(cleanSearch) ||
          item.description.toLowerCase().includes(cleanSearch) ||
          item.value.toLowerCase().includes(cleanSearch))
      );
    });
  }, [items, searchQuery, selectedFilter]);

  if (!items || items.length === 0) return null;

  return (
    <div
      data-audit-card="glossary-companion"
      className="mt-4 rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs overflow-hidden min-w-0 transition-colors"
    >
      {/* Accordion Header (Collapsed by default) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-[#2c2a27]/60 transition-colors cursor-pointer min-w-0"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
            <BookOpen className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#f8fafc] break-words min-w-0">
            {title} ({items.length})
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-xs font-semibold text-[#0066cc] dark:text-amber-400">
          <span className="hidden sm:inline">{isOpen ? 'Ocultar' : 'Ver diccionario'}</span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {/* Expanded Content */}
      {isOpen && (
        <div className="border-t border-slate-200 dark:border-[#373432] p-4 space-y-3 bg-slate-50/70 dark:bg-[#100e0c]/60 min-w-0">
          {/* Search & Filters */}
          <div className="space-y-2.5 min-w-0">
            <div className="relative min-w-0">
              <Search className="w-3.5 h-3.5 text-slate-400 dark:text-[#a08e7a] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filtrar variable (ej: v, E, t...)"
                className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] text-xs text-slate-900 dark:text-[#f8fafc] placeholder:text-slate-400 dark:placeholder:text-[#a08e7a] focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-[#f8fafc]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-[11px] min-w-0">
              <button
                type="button"
                onClick={() => setSelectedFilter('all')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors cursor-pointer ${
                  selectedFilter === 'all'
                    ? 'bg-[#0066cc] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-white dark:bg-[#1d1b19] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432]'
                }`}
              >
                Todas ({items.length})
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedFilter(selectedFilter === 'initial-data' ? 'all' : 'initial-data')
                }
                className={`px-2.5 py-1 rounded-lg font-semibold border transition-colors flex items-center gap-1 cursor-pointer ${
                  selectedFilter === 'initial-data'
                    ? 'bg-[#eff6ff] border-[#0066cc] text-[#0066cc] dark:bg-amber-500/20 dark:border-amber-400 dark:text-amber-300'
                    : 'bg-white dark:bg-[#1d1b19] border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#d8c3ad]'
                }`}
              >
                <Zap className="w-3 h-3 text-amber-500" />
                <span>Iniciales ({initialDataCount})</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedFilter(selectedFilter === 'calculated' ? 'all' : 'calculated')
                }
                className={`px-2.5 py-1 rounded-lg font-semibold border transition-colors flex items-center gap-1 cursor-pointer ${
                  selectedFilter === 'calculated'
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-700 dark:bg-emerald-500/20 dark:border-emerald-400 dark:text-emerald-300'
                    : 'bg-white dark:bg-[#1d1b19] border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#d8c3ad]'
                }`}
              >
                <Calculator className="w-3 h-3 text-emerald-500" />
                <span>Calculadas ({calculatedCount})</span>
              </button>

              {categories.map((catKey) => {
                const config = PHYSICS_COLORS[catKey];
                const isSelected = selectedFilter === catKey;
                return (
                  <button
                    key={catKey}
                    type="button"
                    onClick={() => setSelectedFilter(isSelected ? 'all' : catKey)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? `${config.bgBadge} font-bold`
                        : 'bg-white dark:bg-[#1d1b19] border-slate-200 dark:border-[#373432] text-slate-600 dark:text-[#a08e7a]'
                    }`}
                  >
                    {config.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Item Grid */}
          {filteredItems.length === 0 ? (
            <div className="py-6 text-center text-xs text-slate-500 dark:text-[#a08e7a]">
              No se encontraron variables con «{searchQuery}»
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 min-w-0">
              {filteredItems.map((item, idx) => {
                const colorConfig = PHYSICS_COLORS[item.colorKey] || PHYSICS_COLORS.distance;
                const isInitial = item.status === 'Dato inicial';
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-xl bg-white dark:bg-[#1d1b19] border transition-colors min-w-0 overflow-hidden ${
                      isInitial
                        ? 'border-amber-300/70 dark:border-amber-500/30'
                        : 'border-slate-200 dark:border-[#373432]'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1 min-w-0">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span
                          className={`px-2 py-0.5 rounded-md border font-mono font-bold text-xs shrink-0 ${colorConfig.bgBadge}`}
                        >
                          <KaTeXMath math={item.symbol} />
                        </span>
                        <span className="text-xs font-bold text-slate-900 dark:text-[#f8fafc] break-words min-w-0">
                          {item.name}
                        </span>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-mono font-extrabold bg-slate-100 dark:bg-[#2c2a27] border border-slate-200 dark:border-[#373432] max-w-full overflow-x-auto overflow-y-hidden shrink-0 ${colorConfig.textClass}`}
                      >
                        {typeof item.value === 'string' &&
                        (item.value.includes('\\') || item.value.includes('^')) ? (
                          <KaTeXMath math={item.value} />
                        ) : (
                          item.value
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[10px] mb-1.5 min-w-0">
                      <span className="font-mono text-slate-500 dark:text-[#a08e7a]">
                        {colorConfig.label}
                      </span>
                      {item.status && (
                        <span
                          className={`uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded border ${
                            isInitial
                              ? 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/30'
                              : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-[#2c2a27] dark:text-[#a08e7a] dark:border-[#373432]'
                          }`}
                        >
                          {item.status}
                        </span>
                      )}
                    </div>

                    <div className="text-xs text-slate-600 dark:text-[#d8c3ad] leading-relaxed pt-1.5 border-t border-slate-100 dark:border-[#373432]/70 break-words min-w-0">
                      <FormattedMathText text={item.description} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
