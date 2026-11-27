import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { searchExercises } from '@/data/exercises';
import { UNITS } from '@/data/units';

const MAX_VISIBLE_RESULTS = 24;
const UNIT_BY_ID = new Map(UNITS.map((u) => [u.id, u]));

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectExercise: (unitId: string, exerciseId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onSelectExercise }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchExercises(query), [query]);
  const visibleResults = useMemo(() => results.slice(0, MAX_VISIBLE_RESULTS), [results]);

  // Manejo de tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] transition-colors">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-neutral-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#0066cc] dark:text-amber-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por tema (ej: 'Gauss', 'Snell', 'Tiro Oblicuo') o N° de ejercicio..."
            className="w-full bg-transparent text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-neutral-500 text-sm sm:text-base outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-1 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-xs font-mono px-2 py-1 bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-neutral-400 rounded-lg border border-slate-200 dark:border-neutral-700"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto p-4 space-y-2.5">
          {results.length === 0 ? (
            <div className="py-12 text-center text-slate-400 dark:text-neutral-500 text-sm">
              No se encontraron ejercicios con "{query}".
            </div>
          ) : (
            <>
              {results.length > MAX_VISIBLE_RESULTS && (
                <div className="px-2 py-1 text-[11px] font-medium text-slate-500 dark:text-neutral-400">
                  Mostrando {MAX_VISIBLE_RESULTS} de {results.length} resultados — escribí para filtrar
                </div>
              )}
              {visibleResults.map((ex) => {
                const unit = UNIT_BY_ID.get(ex.unitId);
                return (
                  <div
                    key={ex.id}
                    onClick={() => {
                      onSelectExercise(ex.unitId, ex.id);
                      onClose();
                    }}
                    className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0d0f12] hover:bg-slate-100 dark:hover:bg-neutral-800/80 border border-slate-200 dark:border-neutral-800/80 hover:border-[#0066cc]/50 dark:hover:border-amber-500/50 cursor-pointer transition-all flex items-center justify-between group"
                  >
                    <div className="space-y-1 pr-4 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap min-w-0">
                        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-[#eff6ff] text-[#0066cc] border border-[#bfdbfe] dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20">
                          {ex.officialExerciseRef}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-neutral-400">
                          {unit?.shortTitle}
                        </span>
                      </div>
                      <h5 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors">
                        {ex.title}
                      </h5>
                      <div className="flex flex-wrap items-center gap-2 pt-0.5 min-w-0">
                        {ex.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="text-[10px] text-slate-400 dark:text-neutral-500 flex items-center gap-1 font-mono">
                            <Tag className="w-2.5 h-2.5 text-slate-400 dark:text-neutral-500 shrink-0" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#0066cc] dark:group-hover:text-amber-500 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
