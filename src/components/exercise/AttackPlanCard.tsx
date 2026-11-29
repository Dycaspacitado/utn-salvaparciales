import React, { useMemo } from 'react';
import { Exercise } from '@/types/exercise';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { Compass, Layers, Route, Sparkles } from 'lucide-react';

interface AttackPlanCardProps {
  exercise: Exercise;
}

function getDefaultReferenceSystem(unitId: string): string {
  switch (unitId) {
    case 'optica':
      return 'Eje $X^+$ hacia donde incide la luz; objeto real $x > 0$, imagen real $x\' > 0$ en espejos y $x\' < 0$ en lentes (convención Descartes/Gauss).';
    case 'cinematica':
      return 'Origen de coordenadas, sentido positivo de ejes ($\\check{i}, \\check{j}$) y $t_0 = 0$ explícitos; aceleración gravitatoria $|g| = 10\\text{ m/s}^2$.';
    case 'dinamica-punto':
      return 'Diagrama de cuerpo libre aislado (sin $m\\vec{a}$ superpuesto); ejes paralelos y perpendiculares al movimiento, vínculos ideales y $|g| = 10\\text{ m/s}^2$.';
    case 'cinematica-rigido':
      return 'Ejes cartesianos $(\\check{i}, \\check{j})$ y sentido positivo de giro coherente con $\\vec{\\omega}$ y $\\vec{\\gamma}$; ligadura de rodadura o CIR con $\\vec{v}_{\\text{CIR}} = \\vec{0}$.';
    case 'dinamica-rigido-1':
    case 'dinamica-rigido-2':
      return 'DCL con fuerzas reales y ejes de momento ($O$ o $\\text{CM}$); sentido positivo de $\\gamma$, ligadura $a_{\\text{CM}} = \\gamma R$ si rueda sin resbalar y $|g| = 10\\text{ m/s}^2$.';
    case 'moa':
      return 'Origen $x = 0$ en la posición de equilibrio, sentido positivo del apartamiento, fase inicial $\\theta$ según $t = 0$ y $|g| = 10\\text{ m/s}^2$.';
    case 'fluidos':
      return 'Eje vertical de altura o profundidad $h$, presiones en $\\text{Pa}$ (SI), densidad $\\delta$ y aceleración gravitatoria $|g| = 10\\text{ m/s}^2$.';
    default:
      if (unitId.startsWith('am1-')) {
        return 'Determinar el dominio natural $\\Dom(f)$, exclusiones por denominadores nulos, raíces de índice par y argumentos logarítmicos positivos antes de aplicar teoremas.';
      }
      return 'Sistema de referencia explícito con origen, sentidos positivos y unidades en SI ($|g| = 10\\text{ m/s}^2$).';
  }
}

export const AttackPlanCard: React.FC<AttackPlanCardProps> = ({ exercise }) => {
  const isAm1 = exercise.subjectId === 'am1' || exercise.unitId.startsWith('am1-');
  const phenomenonText = useMemo(() => {
    if (exercise.strategy?.phenomenon) return exercise.strategy.phenomenon;
    if (exercise.referenceFormula?.title) {
      const pageNote = exercise.referenceFormula.canonPage
        ? ` (${exercise.referenceFormula.canonPage.replace(/\.pdf/gi, '')})`
        : '';
      return `Modelo central: ${exercise.referenceFormula.title}${pageNote}.`;
    }
    return exercise.shortSummary || `Aplicar las leyes fundamentales de ${exercise.tags.slice(0, 3).join(', ')}.`;
  }, [exercise]);

  const referenceSystemText = useMemo(() => {
    if (exercise.strategy?.referenceSystem) return exercise.strategy.referenceSystem;
    return getDefaultReferenceSystem(exercise.unitId);
  }, [exercise]);

  const roadmapText = useMemo(() => {
    if (exercise.strategy?.roadmap) return exercise.strategy.roadmap;
    const allSteps =
      exercise.sections && exercise.sections.length > 0
        ? exercise.sections.flatMap((sec) => sec.steps)
        : exercise.steps || [];
    if (allSteps.length === 0) return 'Plantear leyes → Sustituir datos → Verificar unidades y resultado.';
    const labels = allSteps.map((st, idx) => {
      const num = st.stepNumber || idx + 1;
      const prefix = num < 10 ? `0${num}` : `${num}`;
      return `${prefix} ${st.title}`;
    });
    return `${labels.join(' → ')} → Resultado`;
  }, [exercise]);

  return (
    <div
      data-audit-card="attack-plan"
      className="rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] p-4 sm:p-5 shadow-xs space-y-3.5 min-w-0 break-words overflow-hidden"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-[#f8fafc] tracking-tight break-words">
              Plan de Ataque (antes de hacer cuentas)
            </h3>
          </div>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30 font-bold shrink-0">
          Estrategia UTN
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 text-xs sm:text-sm min-w-0">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200/80 dark:border-[#373432] flex items-start gap-2.5 min-w-0 overflow-hidden">
          <Sparkles className="w-4 h-4 text-[#0066cc] dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1 break-words leading-relaxed text-slate-700 dark:text-[#d8c3ad]">
            <span className="font-bold text-slate-900 dark:text-[#f8fafc]">
              {isAm1 ? 'Qué pide y qué teorema o método usar: ' : 'Qué pasa y qué ley usar: '}
            </span>
            <FormattedMathText text={phenomenonText} />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200/80 dark:border-[#373432] flex items-start gap-2.5 min-w-0 overflow-hidden">
          <Layers className="w-4 h-4 text-[#0066cc] dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1 break-words leading-relaxed text-slate-700 dark:text-[#d8c3ad]">
            <span className="font-bold text-slate-900 dark:text-[#f8fafc]">
              {isAm1 ? 'Dominio, hipótesis previas y restricciones: ' : 'Sistema de referencia y signos UTN: '}
            </span>
            <FormattedMathText text={referenceSystemText} />
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200/80 dark:border-[#373432] flex items-start gap-2.5 min-w-0 overflow-hidden">
          <Route className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div className="min-w-0 flex-1 break-words leading-relaxed text-slate-700 dark:text-[#d8c3ad]">
            <span className="font-bold text-slate-900 dark:text-[#f8fafc]">Ruta de resolución: </span>
            <FormattedMathText text={roadmapText} />
          </div>
        </div>
      </div>
    </div>
  );
};
