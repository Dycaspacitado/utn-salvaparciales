import React, { useState, useMemo, useEffect } from 'react';
import { InitialData } from '@/types/exercise';
import { PHYSICS_COLORS } from '@/constants/physicsColors';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { HelpCircle, X, Sparkles } from 'lucide-react';

interface InteractiveStatementProps {
  statement: string;
  initialData: InitialData[];
}

const normalizeMathForMatch = (raw: string): string => {
  return raw
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\operatorname\{([^}]*)\}/g, '$1')
    .replace(/\\vec\{([^}]*)\}/g, '$1')
    .replace(/\\hat\{([^}]*)\}/g, '$1')
    .replace(/\\check\{([^}]*)\}/g, '$1')
    .replace(/\{,\}/g, ',')
    .replace(/(\d)\.(\d)/g, '$1,$2')
    .replace(/\^\\circ|\\circ/g, '°')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\gamma/g, 'γ')
    .replace(/\\theta/g, 'θ')
    .replace(/\\mu/g, 'μ')
    .replace(/\\omega/g, 'ω')
    .replace(/\\rho/g, 'ρ')
    .replace(/\\delta/g, 'δ')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\sin/g, 'sen')
    .replace(/\\cdot|\\times/g, '·')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\approx/g, '≈')
    .replace(/\\left|\\right|\\,|\\;|\\qquad|\\quad/g, ' ')
    .replace(/\^2/g, '²')
    .replace(/\^3/g, '³')
    .replace(/\^\{-1\}/g, '⁻¹')
    .replace(/\^\{-2\}/g, '⁻²')
    .replace(/₁/g, '1')
    .replace(/₂/g, '2')
    .replace(/₃/g, '3')
    .replace(/₄/g, '4')
    .replace(/₀/g, '0')
    .replace(/_\{([^}]*)\}/g, '$1')
    .replace(/_([a-zA-Z0-9]+)/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
};

export const InteractiveStatement: React.FC<InteractiveStatementProps> = ({ statement, initialData }) => {
  // Estado para el dato actualmente activo en tooltip
  const [activeData, setActiveData] = useState<{
    items: InitialData[];
    targetRect?: DOMRect;
  } | null>(null);

  useEffect(() => {
    setActiveData(null);
  }, [statement]);

  // Mapeo agrupado de menciones textuales a sus datos iniciales correspondientes
  const mentionMap = useMemo(() => {
    const map = new Map<string, InitialData[]>();
    for (const d of initialData) {
      if (d.mentionInStatement && d.mentionInStatement.trim().length > 1) {
        const key = d.mentionInStatement.trim();
        const list = map.get(key) || [];
        list.push(d);
        map.set(key, list);
      }
    }
    return map;
  }, [initialData]);

  // Lista de menciones ordenada de mayor a menor longitud
  const sortedMentions = useMemo(() => {
    return Array.from(mentionMap.keys()).sort((a, b) => b.length - a.length);
  }, [mentionMap]);

  const lines = statement.split('\n');

  const renderPlainTextWithMentions = (text: string, baseKey: string) => {
    if (!text) return null;
    if (sortedMentions.length === 0) return <span key={baseKey}>{text}</span>;

    const elements: React.ReactNode[] = [];
    let remaining = text;
    let segIdx = 0;

    while (remaining.length > 0) {
      let earliestMatch: { mention: string; index: number } | null = null;

      for (const mention of sortedMentions) {
        const idx = remaining.indexOf(mention);
        if (idx !== -1) {
          if (!earliestMatch || idx < earliestMatch.index) {
            earliestMatch = { mention, index: idx };
          }
        }
      }

      if (!earliestMatch) {
        elements.push(<span key={`${baseKey}-rem-${segIdx}`}>{remaining}</span>);
        break;
      }

      if (earliestMatch.index > 0) {
        elements.push(
          <span key={`${baseKey}-pre-${segIdx}`}>
            {remaining.slice(0, earliestMatch.index)}
          </span>
        );
      }

      const matchedPhrase = earliestMatch.mention;
      const matchedItems = mentionMap.get(matchedPhrase) || [];
      const primaryItem = matchedItems[0];
      const colorMeta = primaryItem
        ? PHYSICS_COLORS[primaryItem.colorKey] || PHYSICS_COLORS.distance
        : PHYSICS_COLORS.distance;

      elements.push(
        <span
          key={`${baseKey}-match-${segIdx}`}
          onMouseEnter={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setActiveData({ items: matchedItems, targetRect: rect });
          }}
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            setActiveData({ items: matchedItems, targetRect: rect });
          }}
          className={`relative inline-flex items-center gap-1 px-1.5 py-0.5 mx-0.5 rounded-md cursor-pointer transition-all border font-semibold group max-w-full ${colorMeta.chipClass}`}
          title="Toca para ver el análisis pedagógico de este dato"
        >
          <span>{matchedPhrase}</span>
          <HelpCircle className="w-3 h-3 inline-block shrink-0 text-current opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
        </span>
      );

      remaining = remaining.slice(earliestMatch.index + matchedPhrase.length);
      segIdx++;
    }

    return <React.Fragment key={baseKey}>{elements}</React.Fragment>;
  };

  const renderLine = (line: string, lineIndex: number) => {
    if (!line.trim()) {
      return <div key={lineIndex} className="h-2" />;
    }

    const parts = line.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);

    return (
      <p key={lineIndex} className="leading-relaxed mb-2 text-slate-800 dark:text-slate-200 text-sm sm:text-base">
        {parts.map((part, pIdx) => {
          if (!part) return null;

          if (part.startsWith('$$') && part.endsWith('$$')) {
            const mathContent = part.slice(2, -2);
            const normMath = normalizeMathForMatch(mathContent);
            const matchedItems = initialData.filter((data) => {
              if (data.mentionInStatement) {
                const normMention = normalizeMathForMatch(data.mentionInStatement);
                if (normMention && (normMath.includes(normMention) || normMention === normMath)) {
                  return true;
                }
              }
              return false;
            });

            if (matchedItems.length > 0) {
              const primaryItem = matchedItems[0];
              const colorMeta = PHYSICS_COLORS[primaryItem.colorKey] || PHYSICS_COLORS.distance;
              return (
                <span
                  key={pIdx}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setActiveData({ items: matchedItems, targetRect: rect });
                  }}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setActiveData({ items: matchedItems, targetRect: rect });
                  }}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 my-1 rounded-lg cursor-pointer transition-all border font-semibold group max-w-full ${colorMeta.chipClass}`}
                  title="Toca para ver el análisis de este dato"
                >
                  <KaTeXMath math={mathContent} block={false} />
                  <HelpCircle className="w-3.5 h-3.5 inline-block shrink-0 text-current opacity-80 group-hover:opacity-100" />
                </span>
              );
            }

            return (
              <KaTeXMath
                key={pIdx}
                math={mathContent}
                block
                className="my-2 text-[#061838] dark:text-[#ffffff] font-semibold"
              />
            );
          }

          if (part.startsWith('$') && part.endsWith('$')) {
            const mathContent = part.slice(1, -1);
            const normMath = normalizeMathForMatch(mathContent);

            const matchedItems = initialData.filter((data) => {
              if (data.mentionInStatement) {
                const normMention = normalizeMathForMatch(data.mentionInStatement);
                if (
                  normMention &&
                  (normMath.includes(normMention) ||
                    (normMath.length >= 2 &&
                      !/^[a-zA-Z]$/.test(normMath) &&
                      normMention.endsWith(normMath) &&
                      (normMention.length === normMath.length ||
                        normMention[normMention.length - normMath.length - 1] === ' ')))
                ) {
                  return true;
                }
              }
              const normSym = normalizeMathForMatch(data.symbol);
              const normVal = normalizeMathForMatch(data.value);
              return (
                Boolean(normSym) &&
                Boolean(normVal) &&
                normMath.includes(normSym) &&
                (normMath.includes(normVal) || normVal.includes(normMath))
              );
            });

            if (matchedItems.length > 0) {
              const primaryItem = matchedItems[0];
              const colorMeta = PHYSICS_COLORS[primaryItem.colorKey] || PHYSICS_COLORS.distance;
              return (
                <span
                  key={pIdx}
                  onMouseEnter={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setActiveData({ items: matchedItems, targetRect: rect });
                  }}
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setActiveData({ items: matchedItems, targetRect: rect });
                  }}
                  className={`relative inline-flex items-center gap-1 px-1.5 py-0.5 mx-1 rounded-md cursor-pointer transition-all border font-semibold group max-w-full ${colorMeta.chipClass}`}
                  title="Toca para ver el análisis de este dato"
                >
                  <KaTeXMath math={mathContent} />
                  <HelpCircle className="w-3 h-3 inline-block shrink-0 text-current opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                </span>
              );
            }

            return (
              <span key={pIdx} className="sp-math-inline">
                <KaTeXMath math={mathContent} />
              </span>
            );
          }

          return renderPlainTextWithMentions(part, `line-${lineIndex}-part-${pIdx}`);
        })}
      </p>
    );
  };

  return (
    <div className="relative">
      <div className="space-y-1">
        {lines.map((line, idx) => renderLine(line, idx))}
      </div>

      {/* Tooltip flotante interactivo */}
      {activeData && activeData.items.length > 0 && (
        <div
          onMouseLeave={() => setActiveData(null)}
          className="fixed z-50 p-4 max-w-md w-[92vw] sm:w-[420px] rounded-2xl bg-white/95 dark:bg-[#12151a]/95 border shadow-2xl backdrop-blur-md animate-in fade-in zoom-in-95 duration-150 text-slate-800 dark:text-slate-200"
          style={{
            borderColor: PHYSICS_COLORS[activeData.items[0].colorKey]?.hex || '#f59e0b',
            top: activeData.targetRect
              ? Math.max(16, Math.min(window.innerHeight - 260, activeData.targetRect.bottom + 8))
              : '50%',
            left: activeData.targetRect
              ? Math.max(16, Math.min(window.innerWidth - 360, activeData.targetRect.left - 40))
              : '50%',
          }}
        >
          {activeData.items.length === 1 ? (
            <div>
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      (PHYSICS_COLORS[activeData.items[0].colorKey] || PHYSICS_COLORS.distance).dotClass
                    }`}
                  />
                  <span
                    className={`font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 flex-wrap ${
                      (PHYSICS_COLORS[activeData.items[0].colorKey] || PHYSICS_COLORS.distance).textClass
                    }`}
                  >
                    <span>{activeData.items[0].label}:</span>
                    <span className="font-mono">
                      <KaTeXMath
                        math={`${activeData.items[0].symbol} = ${activeData.items[0].value}${
                          activeData.items[0].unit ? `\\text{ ${activeData.items[0].unit}}` : ''
                        }`}
                      />
                    </span>
                  </span>
                </div>
                <button
                  onClick={() => setActiveData(null)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-0.5 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-neutral-300">
                <p className="font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  ¿Por qué es este tipo de dato y no otro?
                </p>
                <div className="text-slate-600 dark:text-neutral-300 leading-relaxed">
                  <FormattedMathText text={activeData.items[0].whyThisData} />
                </div>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-200 dark:border-neutral-800">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse" />
                  <span className="font-bold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Datos Físicos Extraídos ({activeData.items.length})
                  </span>
                </div>
                <button
                  onClick={() => setActiveData(null)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-white p-0.5 rounded cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {activeData.items.map((item, idx) => {
                  const cMeta = PHYSICS_COLORS[item.colorKey] || PHYSICS_COLORS.distance;
                  return (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-slate-800 dark:text-slate-200">
                          {item.label}
                        </span>
                        <span className={`font-mono text-xs font-bold ${cMeta.textClass}`}>
                          <KaTeXMath
                            math={`${item.symbol} = ${item.value}${
                              item.unit ? `\\text{ ${item.unit}}` : ''
                            }`}
                          />
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-neutral-400 leading-relaxed">
                        <FormattedMathText text={item.whyThisData} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
