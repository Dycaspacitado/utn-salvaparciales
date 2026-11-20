import React, { useState, useEffect, useMemo } from 'react';
import { ChevronDown, ChevronUp, Compass, Info } from 'lucide-react';
import { Exercise } from '@/types/exercise';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText, tokenSubscriptToKatex } from '@/components/common/FormattedMathText';

interface DclNomenclatureCardProps {
  exercise: Exercise;
}

interface ForceEntry {
  symbol: string;
  latexOrLabel: string;
  title: string;
  meaning: string;
  category: 'contacto' | 'reaccion' | 'peso' | 'vinculo' | 'cinematica';
}

const KNOWN_FORCES: Record<string, Omit<ForceEntry, 'symbol'>> = {
  N_AB: {
    latexOrLabel: 'N_AB',
    title: 'Normal de A sobre B / B sobre A (Interfase)',
    meaning:
      'Fuerza de contacto perpendicular a la superficie entre los cuerpos A y B. En el DCL del cuerpo superior (A) apunta perpendicular hacia afuera del apoyo para sostenerlo sin interpenetración.',
    category: 'contacto',
  },
  "N'_AB": {
    latexOrLabel: "N'_AB",
    title: 'Reacción Normal de contacto (3.ª Ley)',
    meaning:
      'Par de acción y reacción respecto de $N_{AB}$: actúa sobre el otro cuerpo en contacto (generalmente el cuerpo inferior B) con igual módulo y dirección pero sentido opuesto ($|N\'_{AB}| = |N_{AB}|$). ¡No es el peso $P_A$ sino el empuje real entre los cuerpos!',
    category: 'reaccion',
  },
  N_BA: {
    latexOrLabel: 'N_BA',
    title: 'Reacción Normal de A sobre B',
    meaning:
      'Fuerza normal que ejerce el cuerpo superior sobre el inferior (par de 3.ª Ley de $N_{AB}$: $|N_{BA}| = |N_{AB}|$).',
    category: 'reaccion',
  },
  F_AB: {
    latexOrLabel: 'F_AB / F_BA',
    title: 'Fuerza de interacción directa entre A y B',
    meaning:
      'Fuerza interna del sistema que un cuerpo ejerce sobre el otro por contacto directo (empuje entre bloques contiguos). Al aislar un cuerpo se grafica solo la fuerza que RECIBE; en el otro cuerpo aparece su reacción opuesta $F_{BA}$ o $F\'_{AB}$.',
    category: 'contacto',
  },
  "F'_AB": {
    latexOrLabel: "F'_AB",
    title: 'Reacción de interacción entre A y B (3.ª Ley)',
    meaning:
      'Par opuesto a $F_{AB}$ ejercido sobre el otro cuerpo involucrado en el contacto ($|F\'_{AB}| = |F_{AB}|$).',
    category: 'reaccion',
  },
  F_BA: {
    latexOrLabel: 'F_BA',
    title: 'Fuerza ejercida por B sobre A',
    meaning:
      'Fuerza que el cuerpo B aplica sobre el cuerpo A (par de 3.ª Ley de $F_{AB}$).',
    category: 'reaccion',
  },
  f_AB: {
    latexOrLabel: 'f_AB / f_BA',
    title: 'Fuerza de rozamiento en interfase A–B',
    meaning:
      'Fuerza tangencial al plano de contacto entre A y B que se opone al deslizamiento relativo (o tendencia a deslizar) entre ambos cuerpos. Sobre el otro cuerpo actúa su reacción opuesta.',
    category: 'contacto',
  },
  f_BA: {
    latexOrLabel: 'f_BA',
    title: 'Reacción de rozamiento entre B y A',
    meaning:
      'Fuerza de rozamiento tangencial que B ejerce sobre A (mismo módulo y sentido contrario a $f_{AB}$ sobre B).',
    category: 'reaccion',
  },
  N_mesa: {
    latexOrLabel: 'N_mesa / N_base',
    title: 'Normal del plano de apoyo (mesa / piso / base)',
    meaning:
      'Reacción perpendicular que ejerce la superficie externa fija (mesa, suelo, riel o plano inclinado) sobre el cuerpo apoyado.',
    category: 'vinculo',
  },
  N_base: {
    latexOrLabel: 'N_base',
    title: 'Normal de la base rígida',
    meaning:
      'Reacción perpendicular hacia arriba ejercida por el soporte o mesa fija sobre el resorte o cuerpo inferior.',
    category: 'vinculo',
  },
  f_mesa: {
    latexOrLabel: 'f_mesa / f_r',
    title: 'Rozamiento con la superficie externa',
    meaning:
      'Fuerza de fricción paralela a la superficie entre el cuerpo y la mesa o piso fijo, siempre opuesta al movimiento o intento de deslizamiento respecto del suelo.',
    category: 'vinculo',
  },
  f_r: {
    latexOrLabel: 'f_r',
    title: 'Fuerza de rozamiento ($f_{re}$ o $f_{rd}$)',
    meaning:
      'Rozamiento estático ($f_{re} \\le \\mu_e \\cdot N$) si no desliza, o dinámico ($f_{rd} = \\mu_d \\cdot N$) si hay movimiento relativo respecto de la superficie de apoyo.',
    category: 'vinculo',
  },
  N_A: {
    latexOrLabel: 'N_A',
    title: 'Fuerza Normal sobre el cuerpo A',
    meaning:
      'Fuerza perpendicular de vínculo ejercida por la superficie de apoyo específicamente sobre el cuerpo A.',
    category: 'vinculo',
  },
  N_B: {
    latexOrLabel: 'N_B',
    title: 'Fuerza Normal sobre el cuerpo B',
    meaning:
      'Fuerza perpendicular de vínculo ejercida por la superficie de apoyo específicamente sobre el cuerpo B.',
    category: 'vinculo',
  },
  P_A: {
    latexOrLabel: 'P_A',
    title: 'Peso del cuerpo A ($P_A = m_A \\cdot g$)',
    meaning:
      'Fuerza gravitatoria que ejerce la Tierra verticalmente hacia abajo sobre el cuerpo A (en módulo $m_A \\cdot g$ con $g = 10\\text{ m/s}^2$ según canon UTN).',
    category: 'peso',
  },
  P_B: {
    latexOrLabel: 'P_B',
    title: 'Peso del cuerpo B ($P_B = m_B \\cdot g$)',
    meaning:
      'Fuerza gravitatoria que ejerce la Tierra verticalmente hacia abajo únicamente sobre el cuerpo B.',
    category: 'peso',
  },
  F_e: {
    latexOrLabel: 'F_e',
    title: 'Fuerza elástica de resorte ($F_e = k \\cdot |\\Delta x|$)',
    meaning:
      'Fuerza restauradora ejercida por un resorte ideal comprimido o estirado sobre cada cuerpo unido a sus extremos (3.ª Ley entre resorte y cuerpo).',
    category: 'contacto',
  },
  T: {
    latexOrLabel: 'T',
    title: 'Tensión de cuerda o cable',
    meaning:
      'Fuerza de tracción que ejerce una soga tensa a lo largo de su dirección, siempre "tirando" del cuerpo (nunca empujando). En cuerda ideal y polea sin masa ni roce, el módulo es el mismo en ambos extremos.',
    category: 'vinculo',
  },
  F_mesada: {
    latexOrLabel: 'F_mesada',
    title: 'Empuje de la mesada sobre cada resorte',
    meaning:
      'Reacción hacia abajo que transmite la mesada al resorte (par de 3.ª Ley respecto de $F_e$ que el resorte ejerce hacia arriba sobre la mesada).',
    category: 'reaccion',
  },
  N_pA: {
    latexOrLabel: 'N_pA',
    title: 'Normal del piso sobre el cuerpo A',
    meaning: 'Fuerza perpendicular de apoyo que ejerce el piso fijo hacia arriba sobre el cuerpo A.',
    category: 'vinculo',
  },
  N_pB: {
    latexOrLabel: 'N_pB',
    title: 'Normal del piso sobre el cuerpo B',
    meaning: 'Fuerza perpendicular de apoyo que ejerce el piso fijo hacia arriba sobre el cuerpo B.',
    category: 'vinculo',
  },
  T_cA: {
    latexOrLabel: 'T_cA',
    title: 'Tensión de la cuerda sobre el cuerpo A',
    meaning: 'Fuerza de tracción que ejerce la cuerda sosteniendo al cuerpo A.',
    category: 'vinculo',
  },
};

function labelToKatex(label: string): string {
  return label
    .split('/')
    .map((part) => tokenSubscriptToKatex(part.trim()))
    .join(' \\;/\\; ');
}

function normalizeSymbolKey(raw: string): string {
  const head = raw.split('=')[0].trim();
  // Normalizar subíndices unicode a ASCII cuando corresponda
  return head
    .replace(/₁/g, '_1')
    .replace(/₂/g, '_2')
    .replace(/₃/g, '_3')
    .replace(/₄/g, '_4')
    .replace(/_{?([^}]+)}?/, '_$1')
    .replace(/\s+/g, '');
}

function buildDynamicEntry(sym: string, exercise?: Exercise): ForceEntry | null {
  const clean = normalizeSymbolKey(sym);
  if (KNOWN_FORCES[clean]) {
    return { symbol: clean, ...KNOWN_FORCES[clean] };
  }

  const arrowPair = /^([NFfTR])_([A-Za-z0-9áéíóúÁÉÍÓÚ]+)(?:→|->)([A-Za-z0-9áéíóúÁÉÍÓÚ]+)$/.exec(clean);
  if (arrowPair) {
    const [, letter, agent, receiver] = arrowPair;
    const baseWord =
      letter === 'N'
        ? 'Normal'
        : letter === 'f'
        ? 'Rozamiento'
        : letter === 'T'
        ? 'Tensión'
        : 'Fuerza';
    const isSupport = /^(piso|mesa|suelo|tierra|base|techo|plano|pared)$/i.test(agent);
    return {
      symbol: clean,
      latexOrLabel: clean,
      title: `${baseWord} de ${agent} sobre ${receiver}`,
      meaning: `${baseWord} que ejerce ${agent} sobre el cuerpo ${receiver}.${
        isSupport
          ? ' Fuerza de vínculo de la superficie externa fija.'
          : ' Par de interacción directa entre cuerpos (su reacción opuesta actúa sobre ' + agent + ').'
      }`,
      category: isSupport ? 'vinculo' : 'contacto',
    };
  }

  // Coincidencia flexible de pares con subíndice doble (ej. R_AB, T_A, N_12, f_12, F_e1)
  const primePair = /^([NFfTR])'_?([A-Za-z0-9])([A-Za-z0-9])$/.exec(clean);
  if (primePair) {
    const [, letter, first, second] = primePair;
    const baseWord =
      letter === 'N' ? 'Normal' : letter === 'f' ? 'Rozamiento' : 'Fuerza';
    return {
      symbol: clean,
      latexOrLabel: clean,
      title: `Reacción ${baseWord} de interfase (${first} ↔ ${second})`,
      meaning: `Par de acción y reacción (3.ª Ley de Newton) opuesto a $${letter}_{${first}${second}}$. Actúa sobre el otro cuerpo en contacto con igual módulo y sentido contrario.`,
      category: 'reaccion',
    };
  }

  const pairMatch = /^([NFfR])_([A-Za-z0-9])([A-Za-z0-9])$/.exec(clean);
  if (pairMatch) {
    const [, letter, first, second] = pairMatch;
    const baseWord =
      letter === 'N'
        ? 'Normal de contacto'
        : letter === 'f'
        ? 'Rozamiento entre cuerpos'
        : 'Fuerza de interacción';
    return {
      symbol: clean,
      latexOrLabel: clean,
      title: `${baseWord} entre ${first} y ${second}`,
      meaning: `Fuerza directa de contacto entre los cuerpos ${first} y ${second}. En cada DCL aislado se incluye solo sobre el cuerpo que la recibe, con su reacción opuesta en el otro.`,
      category: 'contacto',
    };
  }

  const springIndexed = /^F_e(\d+)$/.exec(clean);
  if (springIndexed) {
    return {
      symbol: clean,
      latexOrLabel: clean,
      title: `Fuerza elástica del resorte ${springIndexed[1]}`,
      meaning: `Fuerza restauradora ejercida por el resorte #${springIndexed[1]} ($F_e = k \\cdot |\\Delta x|$) sobre el cuerpo conectado.`,
      category: 'contacto',
    };
  }

  const singleMatch = /^([PNTfF])_([A-Za-z0-9]+)$/.exec(clean);
  if (singleMatch) {
    const [, letter, body] = singleMatch;
    if (letter === 'P') {
      const isPlanetary = /planeta|Marte|Luna|gravitatoria|superficie/i.test(
        `${exercise?.title || ''} ${exercise?.statement || ''}`
      );
      if (isPlanetary && (body === 'T' || body === 'M' || body === 'L' || body === 'P')) {
        const bodyNames: Record<'T' | 'M' | 'L' | 'P', { place: string; formula: string }> = {
          T: { place: 'en la Tierra', formula: '$P_T = m \\cdot g_T$' },
          M: { place: 'en Marte', formula: '$P_M = m \\cdot g_M$' },
          L: { place: 'en la Luna', formula: '$P_L = m \\cdot g_L$' },
          P: { place: 'en el Planeta P', formula: '$P_P = m \\cdot g_P$' },
        };
        const info = bodyNames[body];
        return {
          symbol: clean,
          latexOrLabel: clean,
          title: `Peso ${info.place} (${info.formula})`,
          meaning:
            'Fuerza de atracción gravitatoria local ejercida por el astro sobre la masa $m$ ($P = m \\cdot g_{\\text{local}}$).',
          category: 'peso',
        };
      }
      return {
        symbol: clean,
        latexOrLabel: clean,
        title: `Peso del cuerpo ${body}`,
        meaning: `Fuerza gravitatoria ejercida por la Tierra verticalmente hacia abajo sobre ${body} ($m_{${body}} \\cdot g$).`,
        category: 'peso',
      };
    }
    if (letter === 'N') {
      return {
        symbol: clean,
        latexOrLabel: clean,
        title: `Normal de apoyo (${body})`,
        meaning: `Fuerza perpendicular de vínculo ejercida por la superficie asociada a ${body}.`,
        category: 'vinculo',
      };
    }
    if (letter === 'T') {
      return {
        symbol: clean,
        latexOrLabel: clean,
        title: `Tensión en tramo/cuerda ${body}`,
        meaning: `Fuerza de tracción a lo largo de la cuerda o vínculo identificado como ${body}.`,
        category: 'vinculo',
      };
    }
    if (letter === 'f') {
      return {
        symbol: clean,
        latexOrLabel: clean,
        title: `Rozamiento en ${body}`,
        meaning: `Fuerza tangencial paralela a la superficie de contacto ${body}, opuesta al deslizamiento relativo.`,
        category: 'vinculo',
      };
    }
  }

  return null;
}

function extractTextSymbols(exercise: Exercise): string[] {
  const chunks: string[] = [exercise.statement || ''];
  (exercise.steps || []).forEach((s) => {
    chunks.push(s.title || '', s.explanation || '', s.formulaKatex || '', s.substitutionKatex || '', s.resultKatex || '');
  });
  (exercise.sections || []).forEach((sec) => {
    chunks.push(sec.title || '');
    (sec.steps || []).forEach((s) =>
      chunks.push(s.title || '', s.explanation || '', s.formulaKatex || '', s.substitutionKatex || '', s.resultKatex || '')
    );
  });
  const blob = chunks.join(' ');
  const found = new Set<string>();
  const regex = /\b([NPFfT](?:'|\u2032)?(?:_\{?[A-Za-z0-9]{1,8}\}?|[₁₂₃₄]))\b/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(blob)) !== null) {
    found.add(normalizeSymbolKey(m[1]));
  }
  return [...found];
}

const BADGE_STYLES: Record<ForceEntry['category'], string> = {
  contacto: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30',
  reaccion: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  peso: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  vinculo: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
  cinematica: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30',
};

export const DclNomenclatureCard: React.FC<DclNomenclatureCardProps> = ({ exercise }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [canvasLabels, setCanvasLabels] = useState<string[]>([]);

  useEffect(() => {
    const syncCanvasLabels = () => {
      const canvases = [...document.querySelectorAll('canvas')];
      const labels: string[] = [];
      for (const cv of canvases) {
        const arr = (cv as unknown as { __activeVectorLabels?: string[] }).__activeVectorLabels;
        if (Array.isArray(arr)) {
          for (const lbl of arr) {
            if (!labels.includes(lbl)) labels.push(lbl);
          }
        }
      }
      setCanvasLabels(labels);
    };

    const onInteraction = () => setTimeout(syncCanvasLabels, 120);
    const t1 = setTimeout(syncCanvasLabels, 180);
    const t2 = setTimeout(syncCanvasLabels, 650);
    document.addEventListener('click', onInteraction);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      document.removeEventListener('click', onInteraction);
    };
  }, [exercise.id]);

  const detectedForces = useMemo(() => {
    const rawKeys = [...canvasLabels, ...extractTextSymbols(exercise)];
    const map = new Map<string, ForceEntry>();
    for (const raw of rawKeys) {
      const entry = buildDynamicEntry(raw, exercise);
      if (entry && !map.has(entry.symbol)) {
        map.set(entry.symbol, entry);
      }
    }
    return [...map.values()].slice(0, 8);
  }, [canvasLabels, exercise]);

  const showCard = exercise.unitId === 'dinamica-punto' || detectedForces.length > 0;
  if (!showCard) return null;

  return (
    <div className="mt-3 rounded-2xl border border-slate-200 dark:border-[#373432] bg-slate-50/90 dark:bg-[#141311] overflow-hidden transition-colors">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-100/70 dark:hover:bg-[#1e1c1a] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-blue-500/10 dark:bg-amber-500/15 border border-blue-500/20 dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-[#f8fafc] leading-snug">
              Guía de Nomenclatura DCL: cómo leer{' '}
              <KaTeXMath math="F_{AB},\; N_A,\; N_{AB},\; N'_{AB}" /> y subíndices
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-[#a08e7a] leading-snug">
              Qué indica cada subíndice en los diagramas de cuerpo libre y pares de 3.ª Ley
            </p>
          </div>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
        )}
      </button>

      {isOpen && (
        <div className="px-4 pb-4 pt-2 border-t border-slate-200/80 dark:border-[#373432] space-y-4 text-xs">
          {/* Sección A: Variables detectadas en este ejercicio */}
          {detectedForces.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
                Fuerzas y subíndices presentes en este ejercicio
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {detectedForces.map((f) => (
                  <div
                    key={f.symbol}
                    data-audit-card="dcl-nomenclature"
                    className="p-2.5 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] flex items-start gap-2.5 overflow-hidden"
                  >
                    <span
                      className={`px-2 py-0.5 rounded-md border font-semibold text-xs shrink-0 max-w-full overflow-x-auto ${BADGE_STYLES[f.category]}`}
                    >
                      <KaTeXMath math={labelToKatex(f.latexOrLabel)} />
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <div className="font-bold text-slate-900 dark:text-[#f8fafc] leading-snug">
                        <FormattedMathText text={f.title} />
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-[#a08e7a] leading-relaxed">
                        <FormattedMathText text={f.meaning} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Sección B: Regla general de subíndices en DCL UTN */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-[#a08e7a]">
              <Info className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
              <span>Cómo leer los subíndices en cualquier DCL (Convención de Cátedra UTN)</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] space-y-1">
                <div className="font-bold text-[11px] text-emerald-700 dark:text-emerald-400">
                  <FormattedMathText text="1. Subíndice simple ($P_A$, $N_A$, $N_{\text{mesa}}$)" inlineMathClassName="font-semibold" />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-[#a08e7a] leading-relaxed">
                  <FormattedMathText text="Nombra al cuerpo que recibe la fuerza o a la superficie fija de apoyo. Ej.: $P_A$ es el peso propio de A; $N_A$ o $N_{\text{mesa}}$ es la normal del plano sobre ese cuerpo." />
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] space-y-1">
                <div className="font-bold text-[11px] text-sky-700 dark:text-sky-400">
                  <FormattedMathText text="2. Subíndice doble ($F_{AB}$, $N_{AB}$, $f_{AB}$)" inlineMathClassName="font-semibold" />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-[#a08e7a] leading-relaxed">
                  <FormattedMathText text="Indica una interacción directa de contacto entre dos cuerpos A y B: $N_{AB}$ (perpendicular a la cara) o $f_{AB}$ (rozamiento paralelo que resiste el deslizamiento entre A y B)." />
                </p>
              </div>
              <div className="p-3 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] space-y-1">
                <div className="font-bold text-[11px] text-rose-700 dark:text-rose-400">
                  <FormattedMathText text="3. Prima / Par 3.ª Ley ($N'_{AB}$, $F_{BA}$)" inlineMathClassName="font-semibold" />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-[#a08e7a] leading-relaxed">
                  <FormattedMathText text="Es el par de acción y reacción en el otro cuerpo con igual módulo y sentido opuesto ($|N'_{AB}| = |N_{AB}|$). Trampa clave: sobre el bloque inferior B actúa $N'_{AB}$ (no $P_A$ directo)." />
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
