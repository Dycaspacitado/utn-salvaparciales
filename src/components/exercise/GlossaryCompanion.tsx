import React, { useState, useMemo } from 'react';
import { GlossaryItem } from '@/types/exercise';
import { PHYSICS_COLORS, PhysicsColorKey } from '@/constants/physicsColors';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import {
  BookOpen,
  Search,
  Sparkles,
  Zap,
  Calculator,
  X,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
} from 'lucide-react';

interface GlossaryCompanionProps {
  items: GlossaryItem[];
  title?: string;
  isSidebar?: boolean;
}

export const GlossaryCompanion: React.FC<GlossaryCompanionProps> = ({
  items,
  title = 'Glosario & Datos Clave',
  isSidebar = false,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [isCompact, setIsCompact] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Available categories based on present items
  const categories = useMemo(() => {
    const set = new Set<PhysicsColorKey>();
    items.forEach((item) => set.add(item.colorKey));
    return Array.from(set);
  }, [items]);

  // Counts for the index
  const initialDataCount = useMemo(
    () => items.filter((i) => i.status === 'Dato inicial').length,
    [items]
  );
  const calculatedCount = useMemo(
    () => items.filter((i) => i.status !== 'Dato inicial').length,
    [items]
  );

  // Filtered items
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

      const matchesSymbol = item.symbol.toLowerCase().includes(cleanSearch);
      const matchesName = item.name.toLowerCase().includes(cleanSearch);
      const matchesDesc = item.description.toLowerCase().includes(cleanSearch);
      const matchesVal = item.value.toLowerCase().includes(cleanSearch);

      return (
        matchesFilter &&
        (matchesSymbol || matchesName || matchesDesc || matchesVal)
      );
    });
  }, [items, searchQuery, selectedFilter]);

  const renderContent = (isModal = false) => (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-slate-800/80 bg-slate-900/80 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-sm">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-100 flex items-center gap-1.5">
              {title}
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                {items.length}
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 leading-tight">
              Significado físico y valor en este ejercicio
            </p>
          </div>
        </div>

        {/* View Controls */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsCompact(!isCompact)}
            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title={isCompact ? 'Ver explicaciones completas' : 'Vista compacta'}
          >
            {isCompact ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
          </button>

          {isSidebar && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Minimizar glosario lateral"
            >
              <PanelRightClose className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter / Search Bar & Index Tabs */}
      <div className="p-3 border-b border-slate-800/60 bg-slate-900/50 space-y-2.5 shrink-0">
        {/* Search input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar variable (ej: tsub, vy, ymax...)"
            className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Index Category Pills */}
        <div className="space-y-1.5">
          {/* Main Index Tier: Todas | Datos Iniciales | Calculadas */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px] scrollbar-none">
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap transition-all ${
                selectedFilter === 'all'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-800/90 text-slate-400 hover:text-slate-200 border border-slate-700/60'
              }`}
            >
              Todas ({items.length})
            </button>

            {/* Apartado Prominente: Datos Iniciales */}
            <button
              onClick={() => setSelectedFilter(selectedFilter === 'initial-data' ? 'all' : 'initial-data')}
              className={`px-2.5 py-1 rounded-lg font-bold whitespace-nowrap border transition-all flex items-center gap-1.5 ${
                selectedFilter === 'initial-data'
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-md shadow-amber-500/20'
                  : 'bg-slate-800/80 border-amber-500/30 text-amber-400 hover:border-amber-400/80 hover:text-amber-300'
              }`}
            >
              <Zap className="w-3 h-3 text-amber-400" />
              Datos iniciales ({initialDataCount})
            </button>

            {/* Apartado: Magnitudes Calculadas */}
            <button
              onClick={() => setSelectedFilter(selectedFilter === 'calculated' ? 'all' : 'calculated')}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap border transition-all flex items-center gap-1.5 ${
                selectedFilter === 'calculated'
                  ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-md shadow-emerald-500/20 font-bold'
                  : 'bg-slate-800/90 border-slate-700/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Calculator className="w-3 h-3 text-emerald-400" />
              Calculadas ({calculatedCount})
            </button>
          </div>

          {/* Secondary Tier: Physical Categories (Velocidad, Tiempo, Óptica, etc.) */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5 text-[10px] scrollbar-none">
            {categories.map((catKey) => {
              const config = PHYSICS_COLORS[catKey];
              const isSelected = selectedFilter === catKey;
              return (
                <button
                  key={catKey}
                  onClick={() => setSelectedFilter(isSelected ? 'all' : catKey)}
                  className={`px-2 py-0.5 rounded-md font-medium whitespace-nowrap border transition-colors ${
                    isSelected
                      ? `${config.bgBadge} font-bold shadow-sm`
                      : 'bg-slate-800/50 border-slate-700/40 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {config.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter Info Banner when "Datos iniciales" or "Calculadas" is active */}
      {selectedFilter === 'initial-data' && (
        <div className="px-3 py-1.5 bg-amber-500/10 border-b border-amber-500/20 text-[11px] text-amber-300 flex items-center gap-1.5 shrink-0">
          <Zap className="w-3.5 h-3.5 shrink-0 text-amber-400" />
          <span>Mostrando únicamente los <strong>datos iniciales del enunciado</strong>.</span>
        </div>
      )}

      {selectedFilter === 'calculated' && (
        <div className="px-3 py-1.5 bg-emerald-500/10 border-b border-emerald-500/20 text-[11px] text-emerald-300 flex items-center gap-1.5 shrink-0">
          <Calculator className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
          <span>Mostrando <strong>magnitudes calculadas y resultados</strong> de los incisos.</span>
        </div>
      )}

      {/* Item List */}
      <div
        className={`flex-1 overflow-y-auto p-3 space-y-2.5 min-h-0 ${
          isModal ? 'max-h-[60vh]' : 'max-h-[calc(100vh-18rem)]'
        }`}
      >
        {filteredItems.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No se encontraron variables con «{searchQuery}»
          </div>
        ) : (
          filteredItems.map((item, idx) => {
            const colorConfig = PHYSICS_COLORS[item.colorKey] || PHYSICS_COLORS.distance;
            const isInitial = item.status === 'Dato inicial';
            return (
              <div
                key={idx}
                className={`group p-3 rounded-2xl bg-[#060a14] hover:bg-[#0b1122] border transition-all shadow-sm ${
                  isInitial
                    ? 'border-amber-500/30 hover:border-amber-400/60'
                    : 'border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Header row: Symbol + Name + Value */}
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    {/* Math Symbol Box */}
                    <div
                      className={`px-2 py-0.5 rounded-lg border font-mono font-bold text-xs flex items-center justify-center shrink-0 shadow-inner ${colorConfig.bgBadge}`}
                    >
                      <KaTeXMath math={item.symbol} />
                    </div>

                    <span className="text-xs font-bold text-slate-200 group-hover:text-cyan-300 transition-colors truncate">
                      {item.name}
                    </span>
                  </div>

                  {/* Value badge */}
                  <div className="text-right shrink-0">
                    <span
                      className="px-2 py-0.5 rounded-md text-xs font-mono font-extrabold bg-slate-800/90 text-slate-100 border border-slate-700/60 shadow-sm"
                      style={{ color: colorConfig.hex }}
                    >
                      {typeof item.value === 'string' && (item.value.includes('\\') || item.value.includes('^')) ? (
                        <KaTeXMath math={item.value} />
                      ) : (
                        item.value
                      )}
                    </span>
                  </div>
                </div>

                {/* Subtitle / Status */}
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[10px] font-mono text-slate-400">
                    {colorConfig.label}
                  </span>
                  {item.status && (
                    <span
                      className={`text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.2 rounded border ${
                        isInitial
                          ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                          : 'bg-slate-800/80 text-slate-400 border border-slate-700/40'
                      }`}
                    >
                      {item.status}
                    </span>
                  )}
                </div>

                {/* Didactic explanation (if not compact) */}
                {!isCompact && (
                  <div className="text-[11px] text-slate-400 group-hover:text-slate-300 leading-relaxed pt-1.5 border-t border-slate-800/50 transition-colors">
                    <FormattedMathText text={item.description} />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer hint */}
      <div className="p-2.5 border-t border-slate-800/70 bg-slate-900/70 text-center shrink-0">
        <span className="text-[10px] text-slate-400 font-mono flex items-center justify-center gap-1">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          Fijo en el lateral mientras lees el ejercicio
        </span>
      </div>
    </div>
  );

  // If rendered as sticky sidebar in desktop
  if (isSidebar) {
    if (isCollapsed) {
      return (
        <aside className="w-full rounded-2xl bg-slate-900/90 backdrop-blur-xl border border-slate-800 p-3 shadow-xl flex items-center justify-between transition-all">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold text-slate-200">Glosario ({items.length})</span>
          </div>
          <button
            onClick={() => setIsCollapsed(false)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 text-cyan-300 text-xs font-semibold transition-colors"
          >
            <span>Expandir</span>
            <PanelRightOpen className="w-3.5 h-3.5" />
          </button>
        </aside>
      );
    }

    return (
      <aside className="w-full rounded-3xl bg-slate-900/95 backdrop-blur-2xl border border-slate-800/90 shadow-2xl overflow-hidden flex flex-col max-h-[calc(100vh-6rem)] transition-all">
        {renderContent(false)}
      </aside>
    );
  }

  // Otherwise, default mobile floating button and mobile modal drawer
  return (
    <>
      {/* Mobile Floating Button to open glossary drawer */}
      <div className="lg:hidden fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-600 to-sky-500 text-white text-xs font-bold shadow-lg shadow-cyan-500/30 hover:scale-105 active:scale-95 transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Glosario ({items.length})</span>
        </button>
      </div>

      {/* Mobile Slide-over Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="w-full sm:max-w-md h-[85vh] bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <span className="font-bold text-sm text-slate-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                Glosario de Variables
              </span>
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{renderContent(true)}</div>
          </div>
        </div>
      )}
    </>
  );
};
