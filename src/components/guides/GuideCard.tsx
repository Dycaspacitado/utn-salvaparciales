import React from 'react';
import { ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { GuideItem } from '@/types/guide';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface GuideCardProps {
  guide: GuideItem;
  onSelect: (guideId: string) => void;
}

export const GuideCard: React.FC<GuideCardProps> = ({ guide, onSelect }) => {
  const isCompleted = guide.status === 'completada' || guide.progressPercent === 100;
  const isAvailable = guide.available;

  return (
    <div
      onClick={() => isAvailable && onSelect(guide.id)}
      className={`p-5 sm:p-6 rounded-3xl border transition-all duration-200 flex flex-col justify-between group ${
        isAvailable
          ? 'cursor-pointer hover:shadow-xl hover:-translate-y-0.5'
          : 'opacity-90 cursor-default'
      } ${
        guide.highlightBadge || guide.status === 'en-curso'
          ? 'bg-[#f8f9ff] dark:bg-[#211f1d] border-[#bfdbfe] dark:border-amber-500/30 shadow-sm'
          : 'bg-white dark:bg-[#1d1b19] border-slate-200/80 dark:border-neutral-800/80 shadow-xs'
      }`}
    >
      <div className="space-y-3.5">
        {/* Metadatos Superiores: Número, Nivel y Badge Especial */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 rounded-lg bg-[#e5eeff] dark:bg-amber-400/15 border border-[#bfdbfe] dark:border-amber-500/25 text-[#0051d5] dark:text-amber-400 text-[10px] font-mono font-bold tracking-wider">
              {guide.numberLabel}
            </span>

            <span className="px-2 py-0.5 rounded-lg bg-[#f8f6f2] dark:bg-[#2c2a27] border border-slate-200/70 dark:border-neutral-700/70 text-slate-700 dark:text-neutral-300 text-[10px] font-bold">
              {guide.category}
            </span>
          </div>

          {guide.highlightBadge ? (
            <span className="px-2 py-0.5 rounded-lg bg-blue-50 dark:bg-amber-500/10 border border-blue-200 dark:border-amber-500/20 text-[#0066cc] dark:text-amber-400 text-[10px] font-bold shrink-0">
              {guide.highlightBadge}
            </span>
          ) : (
            <span className="text-[10px] font-mono text-slate-500 dark:text-neutral-400 shrink-0">
              {guide.examFrequency}
            </span>
          )}
        </div>

        {/* Título y Descripción de la Guía */}
        <div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors">
            {guide.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
            {guide.description}
          </p>
        </div>

        {/* Vista de Fórmula Canónica (Pastilla Técnica en KaTeX) */}
        <div className="p-3 rounded-2xl bg-[#f8f6f2] dark:bg-[#100e0c] border border-slate-200/80 dark:border-neutral-800 text-center relative overflow-hidden transition-colors">
          {guide.formulaRawLabel && (
            <div className="absolute top-1 right-2 text-[9px] font-mono font-semibold text-slate-500 dark:text-neutral-400 tracking-wider">
              {guide.formulaRawLabel}
            </div>
          )}
          <div className="pt-1 text-slate-900 dark:text-neutral-200 overflow-x-auto py-1">
            <KaTeXMath math={guide.formulaKatex} />
          </div>
        </div>

        {/* Progreso de la Guía */}
        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between text-[10px] font-mono">
            <span className="text-slate-500 dark:text-neutral-400">
              {guide.totalExercises} ejercicios · resolución
            </span>
            <span className="font-bold text-slate-900 dark:text-amber-400">
              {guide.progressPercent}%
            </span>
          </div>

          <div className="h-1.5 w-full bg-[#e1ddd5] dark:bg-[#100e0c] rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isCompleted
                  ? 'bg-emerald-500 dark:bg-emerald-400'
                  : 'bg-[#0066cc] dark:bg-amber-400'
              }`}
              style={{ width: `${Math.min(100, Math.max(0, guide.progressPercent))}%` }}
            />
          </div>
        </div>
      </div>

      {/* Acción y Status Footer */}
      <div className="flex items-center justify-between gap-3 pt-4 mt-4 border-t border-slate-100 dark:border-neutral-800/80">
        <div>
          {isCompleted ? (
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Completada</span>
            </span>
          ) : guide.status === 'en-curso' ? (
            <span className="text-[11px] font-bold text-[#0066cc] dark:text-amber-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{guide.statusLabel}</span>
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-500 dark:text-neutral-400">
              {guide.statusLabel}
            </span>
          )}
        </div>

        <div>
          {isAvailable ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(guide.id);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs ${
                guide.status === 'en-curso' || guide.highlightBadge
                  ? 'bg-[#0051d5] hover:bg-[#0042a8] text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 dark:shadow-amber-500/20'
                  : 'bg-[#182235] hover:bg-slate-800 text-white dark:bg-[#2c2a27] dark:hover:bg-[#383531] dark:text-neutral-100'
              }`}
            >
              <span>{guide.buttonText}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>
          ) : (
            <button
              disabled
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-[#262422] text-slate-500 dark:text-neutral-500 cursor-not-allowed"
            >
              <span>{guide.buttonText}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
