import React, { useState, useMemo, useEffect, useRef, Suspense, type ComponentType } from 'react';
import { getExerciseById, getExercisesByUnit } from '@/data/exercises';
import { UNITS } from '@/data/units';
import {
  Home,
  BookOpen,
  Layers,
  ChevronRight,
  ChevronLeft,
  Printer,
  Share2,
  Check,
  Zap,
  Flame,
  CheckCircle2,
  Search,
  Box,
  Sparkles,
  CheckCircle,
  Play,
  ArrowUp,
  ListChecks,
  FileSpreadsheet,
  BrainCircuit,
  Eye,
  Lock,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { InitialDataCards } from '@/components/exercise/InitialDataCards';
import { GlossaryCompanion } from '@/components/exercise/GlossaryCompanion';
import { AttackPlanCard } from '@/components/exercise/AttackPlanCard';
import { StepCard, type StudyMode } from '@/components/exercise/StepCard';
import { SectionBlock } from '@/components/exercise/SectionBlock';
import { InteractiveStatement } from '@/components/exercise/InteractiveStatement';
import { CatedraAdviceCard } from '@/components/exercise/CatedraAdviceCard';
import { ReferenceFormulaCard } from '@/components/exercise/ReferenceFormulaCard';
import { ExamTrapsCard } from '@/components/exercise/ExamTrapsCard';
import { QADiscussionSection } from '@/components/exercise/QADiscussionSection';
import { DclNomenclatureCard } from '@/components/exercise/DclNomenclatureCard';
import { LinearResolutionSheet } from '@/components/exercise/LinearResolutionSheet';

import { SIMULATIONS } from '@/components/simulations/registry';
import type { SimulationConfig } from '@/types/exercise';

// Placeholder mientras se descarga el chunk de la simulación (misma altura que los canvas).
const SimulationLoading: React.FC = () => (
  <div className="h-[400px] sm:h-[450px] flex items-center justify-center text-xs font-mono text-slate-500 dark:text-[#a08e7a]">
    <span className="w-2 h-2 mr-2 rounded-full bg-[#0051d5] dark:bg-amber-500 animate-pulse" />
    Cargando simulación…
  </div>
);

interface ExerciseDetailViewProps {
  unitId: string;
  exerciseId: string;
  onNavigateHome: () => void;
  onNavigateUnit: (unitId: string) => void;
  onSelectExercise?: (unitId: string, exerciseId: string) => void;
}

export const ExerciseDetailView: React.FC<ExerciseDetailViewProps> = ({
  unitId,
  exerciseId,
  onNavigateHome,
  onNavigateUnit,
  onSelectExercise,
}) => {
  const exercise = getExerciseById(exerciseId);
  const unit = UNITS.find((u) => u.id === unitId) || UNITS[0];

  const [copied, setCopied] = useState(false);
  const [downloadNotice, setDownloadNotice] = useState(false);
  const [sidebarSearch, setSidebarSearch] = useState('');

  // 3 Study Modes: 'guided' (default), 'compact', 'practice'
  const [studyMode, setStudyMode] = useState<StudyMode>('guided');
  const [practiceShowPlan, setPracticeShowPlan] = useState(false);
  const [practiceMinLevel, setPracticeMinLevel] = useState(0);
  const [practiceShowFinal, setPracticeShowFinal] = useState(false);
  const [showCompactQa, setShowCompactQa] = useState(false);
  const [openSectionIdx, setOpenSectionIdx] = useState<number | null>(0);
  const [expandAllSections, setExpandAllSections] = useState(false);

  // Back-to-simulator floating button observer
  const simContainerRef = useRef<HTMLDivElement | null>(null);
  const [showBackToSim, setShowBackToSim] = useState(false);

  useEffect(() => {
    setPracticeShowPlan(false);
    setPracticeMinLevel(0);
    setPracticeShowFinal(false);
    setShowCompactQa(false);
    setOpenSectionIdx(0);
    setExpandAllSections(false);
  }, [exerciseId]);

  useEffect(() => {
    const el = simContainerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShowBackToSim(false);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowBackToSim(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [exerciseId]);

  const unitExercises = useMemo(() => getExercisesByUnit(unitId), [unitId]);
  const currentIndex = unitExercises.findIndex((ex) => ex.id === exerciseId);
  const prevExercise = currentIndex > 0 ? unitExercises[currentIndex - 1] : null;
  const nextExercise =
    currentIndex >= 0 && currentIndex < unitExercises.length - 1 ? unitExercises[currentIndex + 1] : null;

  const filteredSidebarExercises = useMemo(() => {
    return unitExercises.filter((ex) => {
      const q = sidebarSearch.toLowerCase();
      return (
        ex.title.toLowerCase().includes(q) ||
        ex.officialExerciseRef.toLowerCase().includes(q) ||
        ex.number.toString().includes(q)
      );
    });
  }, [unitExercises, sidebarSearch]);

  const progressPercentage = Math.round(((currentIndex + 1) / (unitExercises.length || 1)) * 100);

  if (!exercise) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">Ejercicio no encontrado</h2>
        <p className="text-slate-500 dark:text-[#a08e7a] text-sm mb-6">
          El ejercicio solicitado no existe o fue reubicado.
        </p>
        <button
          onClick={() => onNavigateUnit(unitId)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm shadow-md"
        >
          Volver a la unidad
        </button>
      </div>
    );
  }

  const Simulation = SIMULATIONS[exercise.simulation.type] as ComponentType<{ config: SimulationConfig }>;
  const isAm1 = exercise.subjectId === 'am1' || unit.subjectId === 'am1' || unitId.startsWith('am1-');

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    setDownloadNotice(true);
    setTimeout(() => {
      window.print();
      setDownloadNotice(false);
    }, 400);
  };

  const activeAdvice = exercise.cátedraAdvice || exercise.catedraAdvice || {
    professor: isAm1
      ? 'UDB Matemática — UTN FRBA'
      : unitId === 'optica'
        ? 'Prof. Dr. Ricardo Roitman'
        : 'Ing. Martín Menéndez',
    role: isAm1 ? 'Cátedra de Análisis Matemático I — UTN FRBA' : 'JTP Cátedra de Física I — UTN FRBA',
    text: isAm1
      ? 'Antes de calcular límites, derivar o integrar, verificar el dominio natural y las hipótesis explícitas de cada teorema (continuidad en $[a,b]$, derivabilidad en $(a,b)$). No usar L’Hôpital antes de la Práctica 4 (2ª parte).'
      : unitId === 'optica'
        ? 'Atención extrema a la convención de signos de la cátedra: $X^+$ hacia la izquierda para la luz incidente, foco $F > 0$ en cóncavos y $F < 0$ en convexos. El 80% de los exámenes corregidos es desaprobado por error de signo en la ecuación de Gauss.'
        : 'Siempre explicitar el Sistema de Referencia (SR) elegido antes de escribir las ecuaciones horarias. Indicar el origen $x=0$, el sentido positivo y el instante inicial $t_0$. Sin SR declarado, el ejercicio no se considera válido en el examen.',
  };

  const activeFormula = exercise.referenceFormula || {
    title: isAm1
      ? 'Teorema / Definición Central de Análisis Matemático I'
      : unitId === 'optica'
        ? 'Fórmula de Descartes / Gauss para Dioptrios y Espejos'
        : 'Ecuación Horaria General de Posición (MRUV)',
    formula: isAm1
      ? '\\lim_{x\\to x_0} f(x) = L \\iff \\forall\\varepsilon>0,\\,\\exists\\delta>0 : 0<|x-x_0|<\\delta \\implies |f(x)-L|<\\varepsilon'
      : unitId === 'optica'
        ? '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F}'
        : 'x(t) = x_0 + v_0(t - t_0) + \\frac{1}{2}a(t - t_0)^2',
    canonPage: isAm1 ? 'Resumen Oficial AM I' : unitId === 'optica' ? 'Pág. 3' : 'Pág. 5',
    canonDoc: isAm1 ? 'Guía Oficial AM I — UTN FRBA' : 'Resumen Oficial Física I — UTN FRBA',
  };

  const activeTraps =
    exercise.examTraps && exercise.examTraps.length > 0
      ? exercise.examTraps
      : isAm1
        ? [
            {
              title: 'Omitir el análisis de dominio previo',
              mistakeType: 'Error Conceptual Crítico',
              explanation:
                'Operar algebraicamente (simplificar factores o aplicar propiedades de logaritmos) sin excluir previamente los puntos donde el denominador se anula o el argumento deja de ser positivo.',
            },
            {
              title: 'Aplicar teoremas sin verificar hipótesis',
              mistakeType: 'Criterio de Anulación',
              explanation:
                'Usar Bolzano, Rolle, Lagrange o Barrow sobre un intervalo donde la función presenta discontinuidades o puntos de no derivabilidad.',
            },
            {
              title: 'Confundir límites laterales o indeterminaciones',
              mistakeType: 'Descuento de Puntaje',
              explanation:
                'Evaluar directamente formas $0/0$, $\\infty/\\infty$ o $1^\\infty$ como si fuesen finitas sin salvar la indeterminación ni analizar ambos límites laterales.',
            },
          ]
        : [
          {
            title: unitId === 'optica' ? 'Inversión de signos en Gauss' : 'Signo Opuesto en la Gravedad',
            mistakeType: 'Error Conceptual Crítico',
            explanation:
              unitId === 'optica'
                ? 'Olvidar que la distancia objeto $x > 0$ si el objeto es real, pero la distancia imagen $x\' < 0$ si la imagen es virtual (detrás del espejo o delante de la lente).'
                : 'Si el eje vertical se orienta positivo hacia arriba ($Y^+$ hacia el cielo), la aceleración gravitatoria debe entrar con signo negativo: $a_y = -g = -10\\text{ m/s}^2$.',
          },
          {
            title: unitId === 'optica' ? 'Confundir imagen virtual con real' : 'Desfase Temporal en Encuentros',
            mistakeType: 'Criterio de Anulación',
            explanation:
              unitId === 'optica'
                ? 'Afirmar que una imagen virtual se puede proyectar en una pantalla física. Una imagen virtual sólo es visible a través del sistema óptico para el ojo observador.'
                : 'Cuando un móvil parte $t_0$ segundos después, su ecuación horaria debe evaluarse en $(t - t_0)$ y no en $t$, de lo contrario el encuentro se calcula en un tiempo físico irreal.',
          },
          {
            title: 'Omisión de unidades del Sistema Internacional',
            mistakeType: 'Descuento de Puntaje',
            explanation:
              'Escribir la respuesta final como un escalar puro sin unidades (ej: escribir 25 en vez de $25\\text{ m}$ o $25\\text{ cm}$). La cátedra penaliza severamente la falta de unidades SI.',
          },
        ];

  const totalExerciseSteps = exercise.linearResolution
    ? exercise.linearResolution.incisos.reduce((acc, inc) => acc + inc.steps.length, 0)
    : exercise.sections && exercise.sections.length > 0
      ? exercise.sections.reduce((acc, sec) => acc + sec.steps.length, 0)
      : exercise.steps?.length || 0;
  const hasGlobalSectionStepNumbers = Boolean(
    exercise.sections?.some((sec) => sec.steps.some((st) => st.stepNumber > sec.steps.length))
  );

  const isPractice = studyMode === 'practice';
  const showAttackPlan = !isPractice || practiceShowPlan || practiceMinLevel >= 1 || practiceShowFinal;
  const showFinalAnswer = !isPractice || practiceShowFinal;

  return (
    <div className="space-y-6 w-full pb-16 transition-colors duration-200">
      {/* =========================================================================
          1. UNIFIED HEADER BAR (Breadcrumbs + Metadata + Quick Nav + Actions)
         ========================================================================= */}
      <div className="rounded-2xl p-3.5 sm:p-4 bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs flex flex-col gap-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Breadcrumbs: Inicio / Física I / {unit.shortTitle} / Problema {exercise.number} */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-[#a08e7a] min-w-0"
          >
            <button
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#0066cc] dark:hover:text-amber-400 font-semibold transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-slate-400 dark:text-[#a08e7a]" />
              <span>Inicio</span>
            </button>
            <span className="text-slate-300 dark:text-[#373432]">/</span>
            <button
              onClick={() => onNavigateUnit(unit.id)}
              className="inline-flex items-center gap-1 hover:text-[#0066cc] dark:hover:text-amber-400 font-semibold transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-slate-400 dark:text-[#a08e7a]" />
              <span>{isAm1 ? 'Análisis Matemático I' : 'Física I'}</span>
            </button>
            <span className="text-slate-300 dark:text-[#373432]">/</span>
            <button
              onClick={() => onNavigateUnit(unit.id)}
              className="inline-flex items-center gap-1 hover:text-[#0066cc] dark:hover:text-amber-400 font-medium transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-slate-400 dark:text-[#a08e7a]" />
              <span>{unit.shortTitle}</span>
            </button>
            <span className="text-slate-300 dark:text-[#373432]">/</span>
            <span className="text-slate-900 dark:text-[#e7e1de] font-mono font-bold">
              Problema {exercise.number}
            </span>
          </nav>

          {/* Discreet Badges + Quick Prev/Next + Print & Share */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#e7e1de] font-semibold text-[11px]">
              <Flame className="w-3 h-3 text-rose-500" />
              <span>{exercise.difficulty}</span>
            </div>

            {exercise.examFrequency !== '' && (
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-[#ffc640] font-semibold font-mono text-[11px]">
                <Zap className="w-3 h-3 text-amber-500" />
                <span>{exercise.examFrequency || '85% Alta'}</span>
              </div>
            )}

            <div className="flex items-center gap-1.5">
              {prevExercise && onSelectExercise && (
                <button
                  onClick={() => onSelectExercise(unit.id, prevExercise.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-[#2c2a27] hover:bg-slate-200 dark:hover:bg-[#373432] border border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#e7e1de] text-xs font-bold transition-colors cursor-pointer"
                  title={`Ir al Problema ${prevExercise.number}`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Ant.</span>
                </button>
              )}
              {nextExercise && onSelectExercise && (
                <button
                  onClick={() => onSelectExercise(unit.id, nextExercise.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-[#2c2a27] hover:bg-slate-200 dark:hover:bg-[#373432] border border-slate-200 dark:border-[#373432] text-slate-700 dark:text-[#e7e1de] text-xs font-bold transition-colors cursor-pointer"
                  title={`Ir al Problema ${nextExercise.number}`}
                >
                  <span>Sig.</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-black dark:bg-[#2c2a27] hover:bg-neutral-800 dark:hover:bg-[#373432] border border-transparent dark:border-[#373432] text-white dark:text-[#e7e1de] text-xs font-bold transition-colors cursor-pointer"
                title="Imprimir o guardar vista de estudio"
              >
                <Printer className="w-3.5 h-3.5 text-white dark:text-amber-400" />
                <span>Imprimir</span>
              </button>

              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] hover:bg-slate-50 dark:hover:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] text-xs font-semibold transition-colors cursor-pointer"
                title="Compartir enlace al ejercicio"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Share2 className="w-3.5 h-3.5 text-slate-500 dark:text-[#a08e7a]" />
                )}
                <span>{copied ? '¡Copiado!' : 'Compartir'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Print Alert Toast */}
      {downloadNotice && (
        <div className="p-3 rounded-2xl bg-amber-50 dark:bg-[#2c2a27] border border-amber-200 dark:border-amber-500/40 text-amber-900 dark:text-[#ffc174] text-xs font-medium flex items-center justify-between animate-in fade-in">
          <span className="flex items-center gap-2">
            <Printer className="w-4 h-4 text-amber-500 animate-pulse" />
            Preparando vista de impresión...
          </span>
        </div>
      )}

      {/* =========================================================================
          2. LAYOUT EN 2 COLUMNAS (ASIDE IZQUIERDO + WORKSPACE DERECHO)
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)] gap-8 items-start">
        {/* A) ASIDE IZQUIERDO */}
        <aside className="w-full space-y-6 lg:sticky lg:top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#373432]">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#0066cc] dark:text-amber-400">
                  {unit.shortTitle}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-[#f8fafc]">Índice de la Guía</h3>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-[#ffc640] border border-[#bfdbfe] dark:border-[#373432]">
                {currentIndex + 1} / {unitExercises.length}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-[#a08e7a]">
                <span>Ejercicios resueltos</span>
                <span className="font-bold text-[#0066cc] dark:text-amber-400 font-mono">
                  {progressPercentage}%
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#2c2a27] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0051d5] dark:bg-amber-500 transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#a08e7a]" />
              <input
                type="text"
                value={sidebarSearch}
                onChange={(e) => setSidebarSearch(e.target.value)}
                placeholder="Buscar por número o tema..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-xs text-slate-800 dark:text-[#e7e1de] placeholder:text-slate-400 dark:placeholder:text-[#a08e7a] focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
              />
            </div>

            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {filteredSidebarExercises.map((ex) => {
                const isActive = ex.id === exerciseId;
                return (
                  <button
                    key={ex.id}
                    onClick={() => onSelectExercise && onSelectExercise(unitId, ex.id)}
                    className={`w-full text-left p-2.5 rounded-xl transition-all flex items-center justify-between text-xs group cursor-pointer ${
                      isActive
                        ? 'border-2 border-[#0066cc] bg-[#eff6ff] text-[#0066cc] dark:border-amber-500 dark:bg-amber-500 dark:text-slate-950 font-bold shadow-xs'
                        : 'hover:bg-slate-50 dark:hover:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de]'
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate pr-1">
                      {isActive ? (
                        <Play className="w-3 h-3 fill-current shrink-0 text-[#0066cc] dark:text-slate-950" />
                      ) : (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      )}
                      <span className="truncate font-mono font-semibold">Problema {ex.number}</span>
                    </div>

                    <span
                      className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded shrink-0 ${
                        isActive
                          ? 'bg-[#0066cc] text-white dark:bg-slate-950 dark:text-amber-300 font-bold'
                          : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-500 dark:text-[#a08e7a]'
                      }`}
                    >
                      {ex.difficulty.slice(0, 3)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* "Consejo de Cátedra" */}
          <CatedraAdviceCard key={`advice-${exercise.id}`} advice={activeAdvice} />

          {/* "Fórmula de Referencia" */}
          <ReferenceFormulaCard key={`formula-${exercise.id}`} referenceFormula={activeFormula} />
        </aside>

        {/* B) WORKSPACE PRINCIPAL DERECHO */}
        <main key={exercise.id} className="space-y-8 min-w-0">
          {/* STATEMENT CARD */}
          <div className="p-5 sm:p-8 rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#eff6ff] dark:bg-amber-500/15 text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30">
                  {exercise.officialExerciseRef}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#f8fafc] tracking-tight leading-snug">
                {exercise.title}
              </h1>

              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                {exercise.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#100e0c] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-[#eff4ff] dark:bg-[#100e0c] border border-blue-200/80 dark:border-[#373432] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-blue-200/60 dark:border-[#373432]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> ENUNCIADO OFICIAL TRANSCRIPTO
                </span>
                <span className="text-[11px] text-slate-500 dark:text-[#a08e7a]">
                  Guía Oficial UTN FRBA / FIUBA
                </span>
              </div>

              <InteractiveStatement statement={exercise.statement} initialData={exercise.initialData} />
            </div>

            {/* Initial Data Cards */}
            <InitialDataCards data={exercise.initialData} />

            {/* Glossary Companion (Accordion collapsed by default) */}
            {exercise.glossary && exercise.glossary.length > 0 && (
              <GlossaryCompanion items={exercise.glossary} />
            )}
          </div>

          {/* Mobile Catedra Advice & Formula Cards */}
          <div className="lg:hidden space-y-4">
            <ReferenceFormulaCard key={`m-formula-${exercise.id}`} referenceFormula={activeFormula} />
            <CatedraAdviceCard key={`m-advice-${exercise.id}`} advice={activeAdvice} />
          </div>

          {/* GEOMETRY PANEL / VISUALIZADOR FÍSICO 1:1 */}
          <section className="space-y-3">
            <div className="rounded-3xl border border-slate-200 dark:border-[#373432] bg-white dark:bg-[#1d1b19] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#373432]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 dark:bg-amber-500/15 border border-blue-500/20 dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
                    <Box className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#f8fafc]">
                      {isAm1 ? 'Laboratorio Gráfico y Análisis Visual 1:1' : 'Visualizador Físico y Geometría 1:1'}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#a08e7a]">
                      {isAm1
                        ? 'Gráficas interactivas, dominio, asíntotas, rectas tangentes, Taylor y verificación punto a punto'
                        : 'Simulación interactiva, telemetría cinemática y verificación gráfica punto a punto'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-[#373432]">
                    {isAm1 ? 'GRÁFICO 1:1' : 'CANVAS 1:1'}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432]">
                    {isAm1 ? 'DOMINIO Y TEOREMAS' : 'SISTEMA DE REFERENCIA'}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432]">
                    {isAm1 ? 'TELEMETRÍA EN VIVO' : 'TELEMETRÍA SI'}
                  </span>
                </div>
              </div>

              <div
                ref={simContainerRef}
                data-sim-container="true"
                className="rounded-2xl border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#100e0c] p-2 overflow-hidden shadow-inner"
              >
                <Suspense fallback={<SimulationLoading />}>
                  <Simulation config={exercise.simulation} />
                </Suspense>
              </div>

              {!isAm1 && <DclNomenclatureCard exercise={exercise} />}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-500 dark:text-[#a08e7a]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0051d5] dark:bg-amber-500" />
                    <span>{isAm1 ? 'Curva / Función principal' : 'Trayectoria / Haz principal'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>{isAm1 ? 'Teoremas, cotas y telemetría' : 'Vectores & Telemetría instantánea'}</span>
                  </div>
                </div>
                <span className="text-[11px] italic">
                  {isAm1
                    ? 'Arrastrá sobre el plano o usá los deslizadores para explorar la función'
                    : 'Arrastrá el control temporal o pulsá Play para simular la evolución física'}
                </span>
              </div>
            </div>
          </section>

          {/* =====================================================================
              METHOD RESOLUTION + 3-MODE STUDY SELECTOR BAR + ATTACK PLAN
             ===================================================================== */}
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#373432]">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#0066cc] dark:text-amber-400">
                  RESOLUCIÓN ACADÉMICA VERIFICADA
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#f8fafc] tracking-tight">
                  Desarrollo Metodológico Paso a Paso
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-[#373432]">
                {totalExerciseSteps || 5} Pasos Rigurosos
              </span>
            </div>

            {/* 3-Mode Study Selector Bar */}
            <div className="p-2 rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setStudyMode('guided')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    studyMode === 'guided'
                      ? 'bg-[#0066cc] text-white dark:bg-amber-500 dark:text-slate-950 shadow-xs'
                      : 'bg-slate-50 dark:bg-[#100e0c] text-slate-600 dark:text-[#d8c3ad] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
                  }`}
                >
                  <ListChecks className="w-3.5 h-3.5" />
                  <span>Paso a Paso</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudyMode('compact')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    studyMode === 'compact'
                      ? 'bg-[#0066cc] text-white dark:bg-amber-500 dark:text-slate-950 shadow-xs'
                      : 'bg-slate-50 dark:bg-[#100e0c] text-slate-600 dark:text-[#d8c3ad] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
                  }`}
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Hoja de Parcial</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStudyMode('practice')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                    studyMode === 'practice'
                      ? 'bg-[#0066cc] text-white dark:bg-amber-500 dark:text-slate-950 shadow-xs'
                      : 'bg-slate-50 dark:bg-[#100e0c] text-slate-600 dark:text-[#d8c3ad] hover:bg-slate-100 dark:hover:bg-[#2c2a27]'
                  }`}
                >
                  <BrainCircuit className="w-3.5 h-3.5" />
                  <span>Lo intento yo</span>
                </button>
              </div>

              <span className="text-[11px] text-slate-500 dark:text-[#a08e7a] px-2">
                {studyMode === 'guided' && 'Explicación completa paso a paso'}
                {studyMode === 'compact' && 'Ecuaciones y resultados directos'}
                {studyMode === 'practice' && 'Modo práctica sin spoilers'}
              </span>
            </div>

            {/* Practice Mode Progressive Hint Controls */}
            {isPractice && (
              <div className="p-3.5 rounded-2xl bg-amber-50/70 dark:bg-[#2c2a27]/70 border border-amber-200 dark:border-amber-500/30 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 mr-1">
                  <Lock className="w-3.5 h-3.5" />
                  Pistas progresivas:
                </span>

                <button
                  type="button"
                  onClick={() => setPracticeShowPlan(true)}
                  disabled={showAttackPlan}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors ${
                    showAttackPlan
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 cursor-default'
                      : 'bg-white dark:bg-[#1d1b19] border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-[#373432] cursor-pointer'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>1. Ver Plan de Ataque y Fórmula</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPracticeShowPlan(true);
                    setPracticeMinLevel((lvl) => Math.max(lvl, 1));
                  }}
                  disabled={practiceMinLevel >= 1}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors ${
                    practiceMinLevel >= 1
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 cursor-default'
                      : 'bg-white dark:bg-[#1d1b19] border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-[#373432] cursor-pointer'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>2. Destapar Planteos</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setPracticeShowPlan(true);
                    setPracticeMinLevel(2);
                    setPracticeShowFinal(true);
                  }}
                  disabled={practiceShowFinal && practiceMinLevel >= 2}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors ${
                    practiceShowFinal && practiceMinLevel >= 2
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 cursor-default'
                      : 'bg-white dark:bg-[#1d1b19] border-amber-300 dark:border-amber-500/40 text-amber-900 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-[#373432] cursor-pointer'
                  }`}
                >
                  <Eye className="w-3 h-3" />
                  <span>3. Revelar Resultado Final</span>
                </button>
              </div>
            )}

            {exercise.linearResolution ? (
              <LinearResolutionSheet
                exerciseId={exercise.id}
                exerciseTitle={exercise.title}
                resolution={exercise.linearResolution}
                studyMode={studyMode}
                practiceShowPlan={practiceShowPlan}
                practiceMinLevel={practiceMinLevel}
                practiceShowFinal={practiceShowFinal}
                onRevealPlan={() => setPracticeShowPlan(true)}
                onRevealFinal={() => setPracticeShowFinal(true)}
              />
            ) : (
              <>
                {/* Attack Plan Card right before the steps */}
                {showAttackPlan && <AttackPlanCard exercise={exercise} />}

                {/* Steps execution */}
                {exercise.sections && exercise.sections.length > 0 ? (
                  <div>
                    {exercise.sections.length > 4 && studyMode !== 'compact' && (
                      <div className="mb-4 p-3 rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[10px] font-mono uppercase font-bold text-slate-500 dark:text-[#a08e7a] mr-1">
                            Incisos:
                          </span>
                          {exercise.sections.map((sec, idx) => {
                            const isActive = expandAllSections || openSectionIdx === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => {
                                  setExpandAllSections(false);
                                  setOpenSectionIdx(idx);
                                  requestAnimationFrame(() => {
                                    document
                                      .getElementById(`section-${idx}`)
                                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                  });
                                }}
                                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                                  isActive
                                    ? 'bg-[#0066cc] text-white border-[#0066cc] dark:bg-amber-500 dark:text-slate-950 dark:border-amber-500'
                                    : 'bg-slate-50 dark:bg-[#100e0c] text-slate-600 dark:text-[#d8c3ad] border-slate-200 dark:border-[#373432] hover:border-[#0066cc]/50 dark:hover:border-amber-500/50'
                                }`}
                              >
                                {sec.letter ? `${sec.letter})` : `${idx + 1}`}
                              </button>
                            );
                          })}
                        </div>
                        <button
                          type="button"
                          onClick={() => setExpandAllSections((v) => !v)}
                          className="px-3 py-1 rounded-xl bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-400 text-xs font-bold hover:bg-[#dbeafe] dark:hover:bg-[#373432] transition-colors cursor-pointer"
                        >
                          {expandAllSections
                            ? 'Colapsar incisos'
                            : `Expandir todos (${exercise.sections.length})`}
                        </button>
                      </div>
                    )}
                    {exercise.sections.map((section, idx) => {
                      const useCollapsible = exercise.sections.length > 4 && studyMode !== 'compact';
                      const isCollapsed = useCollapsible && !expandAllSections && openSectionIdx !== idx;
                      return (
                        <SectionBlock
                          key={idx}
                          domId={`section-${idx}`}
                          section={section}
                          sectionIndex={idx}
                          totalSteps={hasGlobalSectionStepNumbers ? totalExerciseSteps : section.steps.length}
                          studyMode={studyMode}
                          practiceMinLevel={practiceMinLevel}
                          isCollapsed={isCollapsed}
                          onToggleCollapse={
                            useCollapsible
                              ? () => {
                                  if (expandAllSections) {
                                    setExpandAllSections(false);
                                    setOpenSectionIdx(idx);
                                  } else {
                                    setOpenSectionIdx((prev) => (prev === idx ? null : idx));
                                  }
                                }
                              : undefined
                          }
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {exercise.steps?.map((step) => (
                      <StepCard
                        key={step.stepNumber}
                        step={step}
                        totalSteps={exercise.steps?.length || 0}
                        studyMode={studyMode}
                        practiceMinLevel={practiceMinLevel}
                      />
                    ))}
                  </div>
                )}
              </>
            )}
          </section>

          {/* GRAND FINAL STEP RESULT BOX */}
          {!exercise.linearResolution &&
            (showFinalAnswer ? (
              <section className="p-6 sm:p-7 rounded-3xl bg-[#eff6ff] dark:bg-[#2c2a27] border-2 border-[#bfdbfe] dark:border-amber-500/50 shadow-md space-y-3 relative overflow-hidden transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0051d5]/15 dark:bg-amber-500/20 border border-[#0051d5]/30 dark:border-amber-500/40 flex items-center justify-center text-[#0051d5] dark:text-amber-400 shrink-0 shadow-inner">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#ffc640]">
                        Comprobación Exitosa y Resultado Final Formal
                      </h3>
                      <span className="text-[10px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-white dark:bg-[#100e0c] text-[#0051d5] dark:text-amber-300 border border-[#bfdbfe] dark:border-amber-500/30 shadow-xs">
                        Conclusión de Cátedra
                      </span>
                    </div>

                    <div className="text-sm text-slate-700 dark:text-[#e7e1de] leading-relaxed">
                      <FormattedMathText text={exercise.finalAnswer.text} className="whitespace-pre-line" />
                    </div>

                    <div className="pt-2 py-3 px-4 rounded-xl bg-white dark:bg-[#100e0c] border border-[#bfdbfe] dark:border-amber-500/40 text-center font-mono text-base sm:text-xl font-extrabold text-[#0051d5] dark:text-[#ffc640] shadow-xs overflow-x-auto">
                      <KaTeXMath math={exercise.finalAnswer.katex} block />
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              <section className="p-5 rounded-3xl bg-slate-50 dark:bg-[#1d1b19] border border-dashed border-slate-300 dark:border-[#373432] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-[#d8c3ad]">
                  <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                  <span>Resultado final oculto en modo «Lo intento yo».</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPracticeShowFinal(true)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold transition-colors cursor-pointer shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Revelar Resultado Final</span>
                </button>
              </section>
            ))}

          {/* COMMON MISTAKES & TRAPS */}
          <ExamTrapsCard traps={activeTraps} />

          {/* ACADEMIC DISCUSSION (Collapsed behind toggle only in 'compact' mode) */}
          {studyMode === 'compact' && !showCompactQa ? (
            <div className="p-4 rounded-2xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-[#d8c3ad]">
                Consultas y discusión de cátedra ({exercise.qaDiscussion?.length || 0})
              </span>
              <button
                type="button"
                onClick={() => setShowCompactQa(true)}
                className="px-3 py-1.5 rounded-xl bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-amber-400 text-xs font-bold cursor-pointer"
              >
                Ver consultas
              </button>
            </div>
          ) : (
            <QADiscussionSection key={`qa-${exercise.id}`} qaList={exercise.qaDiscussion} />
          )}

          {/* EXERCISE NAVIGATION BOTTOM BAR */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevExercise && onSelectExercise ? (
              <button
                onClick={() => onSelectExercise(unit.id, prevExercise.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#eff6ff] dark:bg-[#2c2a27] hover:bg-[#dbeafe] dark:hover:bg-[#373432] border border-[#bfdbfe] dark:border-[#373432] text-[#0051d5] dark:text-[#e7e1de] text-xs font-bold transition-all cursor-pointer group"
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="truncate max-w-[200px]">
                  {prevExercise.officialExerciseRef} · {prevExercise.title}
                </span>
              </button>
            ) : (
              <div className="text-xs text-slate-400 dark:text-[#a08e7a] font-mono">Inicio de la guía</div>
            )}

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-xs font-mono font-semibold text-slate-700 dark:text-[#a08e7a]">
              <BookOpen className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
              <span>
                {unit.shortTitle.toUpperCase()} • EJERCICIO {currentIndex + 1} DE {unitExercises.length}
              </span>
            </div>

            {nextExercise && onSelectExercise ? (
              <button
                onClick={() => onSelectExercise(unit.id, nextExercise.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black dark:bg-amber-500 hover:bg-neutral-800 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold transition-all cursor-pointer group shadow-xs"
              >
                <span className="truncate max-w-[200px]">
                  {nextExercise.officialExerciseRef} · {nextExercise.title}
                </span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            ) : (
              <div className="text-xs text-slate-400 dark:text-[#a08e7a] font-mono">Fin de la guía</div>
            )}
          </div>
        </main>
      </div>

      {/* Floating "↑ Ver Simulador 1:1" button when scrolled past Canvas */}
      {showBackToSim && (
        <button
          type="button"
          onClick={() => simContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
          className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0066cc] hover:bg-[#0052a3] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-lg transition-all cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5" />
          <span>{isAm1 ? 'Ver Gráfico 1:1' : 'Ver Simulador 1:1'}</span>
        </button>
      )}
    </div>
  );
};
export default ExerciseDetailView;
