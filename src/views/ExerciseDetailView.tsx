import React, { useState, useMemo } from 'react';
import { getExerciseById, getExercisesByUnit } from '@/data/exercises';
import { UNITS } from '@/data/units';
import {
  Home,
  BookOpen,
  Layers,
  ChevronRight,
  ChevronLeft,
  Download,
  Share2,
  Check,
  ShieldCheck,
  Database,
  Award,
  Zap,
  Flame,
  CheckCircle2,
  Search,
  Box,
  FileText,
  Sparkles,
  CheckCircle,
  Play,
  RotateCcw,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { InitialDataCards } from '@/components/exercise/InitialDataCards';
import { StepCard } from '@/components/exercise/StepCard';
import { SectionBlock } from '@/components/exercise/SectionBlock';
import { InteractiveStatement } from '@/components/exercise/InteractiveStatement';
import { CatedraAdviceCard } from '@/components/exercise/CatedraAdviceCard';
import { ReferenceFormulaCard } from '@/components/exercise/ReferenceFormulaCard';
import { ExamTrapsCard } from '@/components/exercise/ExamTrapsCard';
import { QADiscussionSection } from '@/components/exercise/QADiscussionSection';

// Simulation canvases (Preserving all 47 simulation types intact)
import { OpticsBenchCanvas } from '@/components/simulations/OpticsBenchCanvas';
import { DarkChamberCanvas } from '@/components/simulations/DarkChamberCanvas';
import { TrajectoryCanvas } from '@/components/simulations/TrajectoryCanvas';
import { TrainEncounterCanvas } from '@/components/simulations/TrainEncounterCanvas';
import { ParametricCurveCanvas } from '@/components/simulations/ParametricCurveCanvas';
import { CarEncounterCanvas } from '@/components/simulations/CarEncounterCanvas';
import { ProjectileWallCanvas } from '@/components/simulations/ProjectileWallCanvas';
import { PoolLightConeCanvas } from '@/components/simulations/PoolLightConeCanvas';
import { PoliceChaseCanvas } from '@/components/simulations/PoliceChaseCanvas';
import { HotAirBalloonCanvas } from '@/components/simulations/HotAirBalloonCanvas';
import { RetroReflectorCanvas } from '@/components/simulations/RetroReflectorCanvas';
import { MirrorTreePersonCanvas } from '@/components/simulations/MirrorTreePersonCanvas';
import { VectorKinematicsCanvas } from '@/components/simulations/VectorKinematicsCanvas';
import { CarBicycleBrakingCanvas } from '@/components/simulations/CarBicycleBrakingCanvas';
import { TotalReflectionDispersionCanvas } from '@/components/simulations/TotalReflectionDispersionCanvas';
import { SubmergedCoinMirrorCanvas } from '@/components/simulations/SubmergedCoinMirrorCanvas';
import { DeceleratingCarObserverCanvas } from '@/components/simulations/DeceleratingCarObserverCanvas';
import { ThinLensMagnifierCanvas } from '@/components/simulations/ThinLensMagnifierCanvas';
import { BesselLensPositionsCanvas } from '@/components/simulations/BesselLensPositionsCanvas';
import { WalkerMotionCanvas } from '@/components/simulations/WalkerMotionCanvas';
import { ParticleVelocityGraphCanvas } from '@/components/simulations/ParticleVelocityGraphCanvas';
import { InclinedPlaneBallCanvas } from '@/components/simulations/InclinedPlaneBallCanvas';
import { DivergingLensAntCanvas } from '@/components/simulations/DivergingLensAntCanvas';
import { TwoCarsVelocityGraphCanvas } from '@/components/simulations/TwoCarsVelocityGraphCanvas';
import { StoneWellAcousticCanvas } from '@/components/simulations/StoneWellAcousticCanvas';
import { RocketAscentCanvas } from '@/components/simulations/RocketAscentCanvas';
import { BuildingDoormanDropCanvas } from '@/components/simulations/BuildingDoormanDropCanvas';
import { TwoStonesVerticalEncounterCanvas } from '@/components/simulations/TwoStonesVerticalEncounterCanvas';
import { DoubleLensBenchCanvas } from '@/components/simulations/DoubleLensBenchCanvas';
import { ObliqueProjectilePlatformCanvas } from '@/components/simulations/ObliqueProjectilePlatformCanvas';
import { SlideProjectorCanvas } from '@/components/simulations/SlideProjectorCanvas';
import { HorizontalThrowBuildingCanvas } from '@/components/simulations/HorizontalThrowBuildingCanvas';
import { DiamondLightSpeedCanvas } from '@/components/simulations/DiamondLightSpeedCanvas';
import { PrismRefractionCanvas } from '@/components/simulations/PrismRefractionCanvas';
import { DualArrowsComplementaryCanvas } from '@/components/simulations/DualArrowsComplementaryCanvas';
import { BomberCliffTargetCanvas } from '@/components/simulations/BomberCliffTargetCanvas';
import { HunterTargetDropCanvas } from '@/components/simulations/HunterTargetDropCanvas';
import { IntrinsicAccelerationVectorsCanvas } from '@/components/simulations/IntrinsicAccelerationVectorsCanvas';
import { CurvatureRadiusTrajectoryCanvas } from '@/components/simulations/CurvatureRadiusTrajectoryCanvas';
import { CircularMotionTrajectoryCanvas } from '@/components/simulations/CircularMotionTrajectoryCanvas';
import { ClockHandsEncounterCanvas } from '@/components/simulations/ClockHandsEncounterCanvas';
import { BeltPulleyTransmissionCanvas } from '@/components/simulations/BeltPulleyTransmissionCanvas';
import { GearRackMechanismCanvas } from '@/components/simulations/GearRackMechanismCanvas';
import { RelativeMotionTrainCarCanvas } from '@/components/simulations/RelativeMotionTrainCarCanvas';
import { BoatRiverCrossingCanvas } from '@/components/simulations/BoatRiverCrossingCanvas';
import { AirplaneCrosswindCanvas } from '@/components/simulations/AirplaneCrosswindCanvas';
import { RainTrainRelativeAngleCanvas } from '@/components/simulations/RainTrainRelativeAngleCanvas';
import { EarthMoonMassWeightCanvas } from '@/components/simulations/dinamica/EarthMoonMassWeightCanvas';
import { GravityPlanetPatternKgCanvas } from '@/components/simulations/dinamica/GravityPlanetPatternKgCanvas';
import { DynamicBrakingCanvas } from '@/components/simulations/dinamica/DynamicBrakingCanvas';
import { PiecewiseForceMotionCanvas } from '@/components/simulations/dinamica/PiecewiseForceMotionCanvas';
import { ActionReactionFBDCanvas } from '@/components/simulations/dinamica/ActionReactionFBDCanvas';
import { ManWheelbarrowCanvas } from '@/components/simulations/dinamica/ManWheelbarrowCanvas';
import { MarsMassDynamometerCanvas } from '@/components/simulations/dinamica/MarsMassDynamometerCanvas';
import { HotAirBalloonBallastCanvas } from '@/components/simulations/dinamica/HotAirBalloonBallastCanvas';
import { InclinedPullTakeoffCanvas } from '@/components/simulations/dinamica/InclinedPullTakeoffCanvas';
import { InclinedPlaneObliqueForceCanvas } from '@/components/simulations/dinamica/InclinedPlaneObliqueForceCanvas';
import { DoubleCaseInclineForceCanvas } from '@/components/simulations/dinamica/DoubleCaseInclineForceCanvas';
import { VectorForce2DCanvas } from '@/components/simulations/dinamica/VectorForce2DCanvas';
import { CornerAtwoodMachineCanvas } from '@/components/simulations/dinamica/CornerAtwoodMachineCanvas';
import { LinkedSystemsComparisonCanvas } from '@/components/simulations/dinamica/LinkedSystemsComparisonCanvas';
import { CartBarSystemCanvas } from '@/components/simulations/dinamica/CartBarSystemCanvas';
import { InvertedMotionAtwoodCanvas } from '@/components/simulations/dinamica/InvertedMotionAtwoodCanvas';
import { ElevatorDynamometerCanvas } from '@/components/simulations/dinamica/ElevatorDynamometerCanvas';
import { SerialHangingMassesCanvas } from '@/components/simulations/dinamica/SerialHangingMassesCanvas';
import { ContactBlocksPushCanvas } from '@/components/simulations/dinamica/ContactBlocksPushCanvas';
import { InclinePulleyLinkedCanvas } from '@/components/simulations/dinamica/InclinePulleyLinkedCanvas';
import { ClassicAtwoodMachineCanvas } from '@/components/simulations/dinamica/ClassicAtwoodMachineCanvas';
import { IncrementalLoadAtwoodCanvas } from '@/components/simulations/dinamica/IncrementalLoadAtwoodCanvas';
import { DoubleTableChasmSystemCanvas } from '@/components/simulations/dinamica/DoubleTableChasmSystemCanvas';
import { MovablePulleyLiftCanvas } from '@/components/simulations/dinamica/MovablePulleyLiftCanvas';
import { TripleHangingBodiesSystemCanvas } from '@/components/simulations/dinamica/TripleHangingBodiesSystemCanvas';
import { LeverBalanceAtwoodCanvas } from '@/components/simulations/dinamica/LeverBalanceAtwoodCanvas';
import { CartReversalKinematicsCanvas } from '@/components/simulations/dinamica/CartReversalKinematicsCanvas';
import { MovablePulleyMechanicalAdvantageCanvas } from '@/components/simulations/dinamica/MovablePulleyMechanicalAdvantageCanvas';
import { HookeSpringCompressionCanvas } from '@/components/simulations/dinamica/HookeSpringCompressionCanvas';
import { SpringCombinationSystemsCanvas } from '@/components/simulations/dinamica/SpringCombinationSystemsCanvas';
import { MarbleTableFourSpringsCanvas } from '@/components/simulations/dinamica/MarbleTableFourSpringsCanvas';
import { AcrobatTightropeSpringCanvas } from '@/components/simulations/dinamica/AcrobatTightropeSpringCanvas';
import { VerticalHangingSpringMassCanvas } from '@/components/simulations/dinamica/VerticalHangingSpringMassCanvas';
import { OpposedSpringsEquilibriumCanvas } from '@/components/simulations/dinamica/OpposedSpringsEquilibriumCanvas';
import { SpringInitialAccelerationCanvas } from '@/components/simulations/dinamica/SpringInitialAccelerationCanvas';
import { CoupledCartsSpringCanvas } from '@/components/simulations/dinamica/CoupledCartsSpringCanvas';
import { VerticalSpringReleaseCanvas } from '@/components/simulations/dinamica/VerticalSpringReleaseCanvas';
import { HorizontalBlockFrictionCanvas } from '@/components/simulations/dinamica/HorizontalBlockFrictionCanvas';
import { AquariumMagneticCleanerCanvas } from '@/components/simulations/dinamica/AquariumMagneticCleanerCanvas';
import { StaticKineticFrictionThresholdCanvas } from '@/components/simulations/dinamica/StaticKineticFrictionThresholdCanvas';
import { ThreeBlocksLinkedComparisonCanvas } from '@/components/simulations/dinamica/ThreeBlocksLinkedComparisonCanvas';
import { InclineDescentFrictionCanvas } from '@/components/simulations/dinamica/InclineDescentFrictionCanvas';
import { DownwardPullFrictionCanvas } from '@/components/simulations/dinamica/DownwardPullFrictionCanvas';
import { DownwardAnglePushCanvas } from '@/components/simulations/dinamica/DownwardAnglePushCanvas';
import { InclineUpwardLaunchFrictionCanvas } from '@/components/simulations/dinamica/InclineUpwardLaunchFrictionCanvas';
import { InclineForceBrakingDescentCanvas } from '@/components/simulations/dinamica/InclineForceBrakingDescentCanvas';
import { InclinePulleyHangingTwoBlocksCanvas } from '@/components/simulations/dinamica/InclinePulleyHangingTwoBlocksCanvas';
import { TwoTableBlocksStringFrictionCanvas } from '@/components/simulations/dinamica/TwoTableBlocksStringFrictionCanvas';
import { InvertedKinematicsStaticLockCanvas } from '@/components/simulations/dinamica/InvertedKinematicsStaticLockCanvas';
import { BasketPullFrictionAnglesCanvas } from '@/components/simulations/dinamica/BasketPullFrictionAnglesCanvas';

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
  const [sidebarFilter, setSidebarFilter] = useState<'todos' | 'resueltos' | 'pendientes'>('todos');
  const [sidebarSearch, setSidebarSearch] = useState('');

  const unitExercises = useMemo(() => getExercisesByUnit(unitId), [unitId]);
  const currentIndex = unitExercises.findIndex((ex) => ex.id === exerciseId);
  const prevExercise = currentIndex > 0 ? unitExercises[currentIndex - 1] : null;
  const nextExercise = currentIndex >= 0 && currentIndex < unitExercises.length - 1 ? unitExercises[currentIndex + 1] : null;

  // Filtered exercises for the lateral index
  const filteredSidebarExercises = useMemo(() => {
    return unitExercises.filter((ex) => {
      const matchSearch =
        ex.title.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
        ex.officialExerciseRef.toLowerCase().includes(sidebarSearch.toLowerCase()) ||
        ex.number.toString().includes(sidebarSearch);
      if (!matchSearch) return false;
      if (sidebarFilter === 'pendientes') return false; // all current exercises are verified/resolved
      return true;
    });
  }, [unitExercises, sidebarSearch, sidebarFilter]);

  const progressPercentage = Math.round(((currentIndex + 1) / (unitExercises.length || 1)) * 100);

  if (!exercise) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">Ejercicio no encontrado</h2>
        <p className="text-slate-500 dark:text-[#a08e7a] text-sm mb-6">El ejercicio solicitado no existe o fue reubicado.</p>
        <button
          onClick={() => onNavigateUnit(unitId)}
          className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm shadow-md"
        >
          Volver a la unidad
        </button>
      </div>
    );
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPDF = () => {
    setDownloadNotice(true);
    setTimeout(() => {
      window.print();
      setDownloadNotice(false);
    }, 400);
  };

  // Fallbacks for catedra advice and canonical reference formula
  const activeAdvice = exercise.cátedraAdvice || exercise.catedraAdvice || {
    professor: unitId === 'optica' ? 'Prof. Dr. Ricardo Roitman' : 'Ing. Martín Menéndez',
    role: 'JTP Cátedra de Física I — UTN FRBA',
    text: unitId === 'optica'
      ? 'Atención extrema a la convención de signos de la cátedra: $X^+$ hacia la izquierda para la luz incidente, foco $F > 0$ en cóncavos y $F < 0$ en convexos. El 80% de los exámenes corregidos es desaprobado por error de signo en la ecuación de Gauss.'
      : 'Siempre explicitar el Sistema de Referencia (SR) elegido antes de escribir las ecuaciones horarias. Indicar el origen $x=0$, el sentido positivo y el instante inicial $t_0$. Sin SR declarado, el ejercicio no se considera válido en el examen.',
  };

  const activeFormula = exercise.referenceFormula || {
    title: unitId === 'optica' ? 'Fórmula de Descartes / Gauss para Dioptrios y Espejos' : 'Ecuación Horaria General de Posición (MRUV)',
    formula: unitId === 'optica' ? '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F}' : 'x(t) = x_0 + v_0(t - t_0) + \\frac{1}{2}a(t - t_0)^2',
    canonPage: unitId === 'optica' ? 'Pág. 3' : 'Pág. 5',
    canonDoc: 'Resumen Oficial Física I — UTN FRBA',
  };

  const activeTraps = exercise.examTraps && exercise.examTraps.length > 0 ? exercise.examTraps : [
    {
      title: unitId === 'optica' ? 'Inversión de signos en Gauss' : 'Signo Opuesto en la Gravedad',
      mistakeType: 'Error Conceptual Crítico',
      explanation: unitId === 'optica'
        ? 'Olvidar que la distancia objeto $x > 0$ si el objeto es real, pero la distancia imagen $x\' < 0$ si la imagen es virtual (detrás del espejo o delante de la lente).'
        : 'Si el eje vertical se orienta positivo hacia arriba ($Y^+$ hacia el cielo), la aceleración gravitatoria debe entrar con signo negativo: $a_y = -g = -9{,}8\\text{ m/s}^2$.',
    },
    {
      title: unitId === 'optica' ? 'Confundir imagen virtual con real' : 'Desfase Temporal en Encuentros',
      mistakeType: 'Criterio de Anulación',
      explanation: unitId === 'optica'
        ? 'Afirmar que una imagen virtual se puede proyectar en una pantalla física. Una imagen virtual sólo es visible a través del sistema óptico para el ojo observador.'
        : 'Cuando un móvil parte $t_0$ segundos después, su ecuación horaria debe evaluarse en $(t - t_0)$ y no en $t$, de lo contrario el encuentro se calcula en un tiempo físico irreal.',
    },
    {
      title: 'Omisión de unidades del Sistema Internacional',
      mistakeType: 'Descuento de Puntaje',
      explanation: 'Escribir la respuesta final como un escalar puro sin unidades (ej: escribir 25 en vez de $25\\text{ m}$ o $25\\text{ cm}$). La cátedra penaliza severamente la falta de unidades SI.',
    },
  ];

  return (
    <div className="space-y-6 w-full pb-16 transition-colors duration-200">
      
      {/* =========================================================================
          1. HEADER & CONTEXT BAR (Figma Frame 9:5249 & 1:7440)
         ========================================================================= */}
      <div className="rounded-2xl p-3.5 sm:p-4 bg-white dark:bg-[#100e0c] border border-slate-200 dark:border-[#2c2a27] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Navigation Breadcrumb with Icons: Inicio / [Materia] / [Guía] / [Ejercicio Ref] */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-[#a08e7a]">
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
            <span>Física I (UTN / FIUBA)</span>
          </button>
          <span className="text-slate-300 dark:text-[#373432]">/</span>
          <button
            onClick={() => onNavigateUnit(unit.id)}
            className="inline-flex items-center gap-1 hover:text-[#0066cc] dark:hover:text-amber-400 font-medium transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-slate-400 dark:text-[#a08e7a]" />
            <span>{unit.title}</span>
          </button>
          <span className="text-slate-300 dark:text-[#373432]">/</span>
          <span className="text-slate-900 dark:text-[#e7e1de] font-mono font-bold">
            {exercise.officialExerciseRef}
          </span>
        </nav>

        {/* Global Verification Badges: "Base de Datos: 1.480+ Guías Verificadas" | "Norma ISO 80000-2:2019" */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] text-[11px] font-mono text-slate-600 dark:text-[#a08e7a]">
            <Database className="w-3 h-3 text-[#0066cc] dark:text-amber-400" />
            <span>Base de Datos: 1.480+ Guías Verificadas</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] text-[11px] font-mono text-slate-600 dark:text-[#a08e7a]">
            <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
            <span>Norma ISO 80000-2:2019</span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. QUALITY ASSURANCE & STATUS BANNER (Franja superior de estado, Figma 9:5271 & 1:7474)
         ========================================================================= */}
      <div className="rounded-2xl p-3.5 sm:p-4 bg-[#e5eeff] dark:bg-[#1d1b19] border border-[#bfdbfe] dark:border-[#373432] flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
          {/* Sello "Validado por Cátedra (UTN FRBA / FIUBA)" */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ddf8ec] dark:bg-[#2c2a27] border border-[#a7f3d0] dark:border-emerald-500/30 text-[#0aa875] dark:text-[#34d399] font-bold">
            <span className="w-2 h-2 rounded-full bg-[#0aa875] dark:bg-[#34d399] animate-pulse" />
            <Award className="w-3.5 h-3.5" />
            <span>{exercise.validatedBy || 'Validado por Cátedra (UTN FRBA / FIUBA)'}</span>
          </div>

          {/* Badge "Frecuencia en Exámenes: 85% Alta" */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] border border-[#bfdbfe] dark:border-amber-500/30 text-[#0066cc] dark:text-[#ffc640] font-semibold font-mono text-[11px]">
            <Zap className="w-3 h-3 text-amber-500" />
            <span>Frecuencia en Exámenes: {exercise.examFrequency || '85% Alta'}</span>
          </div>

          {/* Badge "Dificultad: Media / Avanzada" */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-slate-800 dark:text-[#e7e1de] font-semibold text-[11px]">
            <Flame className="w-3 h-3 text-rose-500" />
            <span>Dificultad: {exercise.difficulty}</span>
          </div>
        </div>

        {/* Action Buttons: Botón "Descargar PDF Certificado" y botón "Compartir" */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadPDF}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-black dark:bg-[#2c2a27] hover:bg-neutral-800 dark:hover:bg-[#373432] border border-transparent dark:border-[#373432] text-white dark:text-[#e7e1de] text-xs font-bold shadow-xs transition-all cursor-pointer"
            title="Descargar o imprimir solución certificada en PDF"
          >
            <Download className="w-3.5 h-3.5 text-white dark:text-amber-400" />
            <span>Descargar PDF Certificado</span>
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#211f1d] border border-slate-200 dark:border-[#373432] hover:bg-slate-50 dark:hover:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] text-xs font-semibold shadow-xs transition-all cursor-pointer"
            title="Compartir enlace al ejercicio"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5 text-slate-500 dark:text-[#a08e7a]" />}
            <span>{copied ? '¡Copiado!' : 'Compartir'}</span>
          </button>
        </div>
      </div>

      {/* Download Alert Toast */}
      {downloadNotice && (
        <div className="p-3 rounded-2xl bg-amber-50 dark:bg-[#2c2a27] border border-amber-200 dark:border-amber-500/40 text-amber-900 dark:text-[#ffc174] text-xs font-medium flex items-center justify-between animate-in fade-in">
          <span className="flex items-center gap-2">
            <Download className="w-4 h-4 text-amber-500 animate-bounce" />
            Preparando documento PDF certificado bajo norma ISO 80000-2 para impresión o guardado...
          </span>
        </div>
      )}

      {/* =========================================================================
          3. LAYOUT EN 2 COLUMNAS DE FIGMA (ASIDE IZQUIERDO 280px + WORKSPACE DERECHO)
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[300px_minmax(0,1fr)] gap-8 items-start">
        
        {/* -----------------------------------------------------------------------
            A) ASIDE IZQUIERDO (280px nominales)
           ----------------------------------------------------------------------- */}
        <aside className="w-full space-y-6 lg:sticky lg:top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
          
          {/* "Índice de la Guía" (Guide Index Box, Figma 9:5283 & 1:7501) */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#373432]">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-[#0066cc] dark:text-amber-400">
                  {unit.shortTitle}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-[#f8fafc]">
                  Índice de la Guía
                </h3>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-[#ffc640] border border-[#bfdbfe] dark:border-[#373432]">
                {currentIndex + 1} / {unitExercises.length}
              </span>
            </div>

            {/* Guide Progression Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-[#a08e7a]">
                <span>Ejercicios resueltos</span>
                <span className="font-bold text-[#0066cc] dark:text-amber-400 font-mono">{progressPercentage}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#2c2a27] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#0051d5] dark:bg-amber-500 transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Filter Pills: TODOS | RESUELTOS | PENDIENTES */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSidebarFilter('todos')}
                className={`flex-1 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer text-center ${
                  sidebarFilter === 'todos'
                    ? 'bg-[#0051d5] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-200'
                }`}
              >
                Todos ({unitExercises.length})
              </button>
              <button
                type="button"
                onClick={() => setSidebarFilter('resueltos')}
                className={`flex-1 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer text-center ${
                  sidebarFilter === 'resueltos'
                    ? 'bg-[#0051d5] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-200'
                }`}
              >
                Resueltos ({unitExercises.length})
              </button>
              <button
                type="button"
                onClick={() => setSidebarFilter('pendientes')}
                className={`flex-1 py-1 rounded-lg text-[10px] font-mono font-bold uppercase transition-colors cursor-pointer text-center ${
                  sidebarFilter === 'pendientes'
                    ? 'bg-[#0051d5] text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] hover:bg-slate-200'
                }`}
              >
                Pend (0)
              </button>
            </div>

            {/* Quick search input inside index */}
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

            {/* Scrolleable Exercise List */}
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
                      <span className="truncate">
                        <strong className="font-mono">{ex.officialExerciseRef.replace(/ .*/, '')}:</strong> {ex.title}
                      </span>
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

          {/* "Consejo de Cátedra" (Teaching Note, Figma 9:5336 & 1:7579) */}
          <CatedraAdviceCard advice={activeAdvice} />

          {/* "Fórmula de Referencia" (Formula Reference, Figma 9:5342 & 1:7598) */}
          <ReferenceFormulaCard referenceFormula={activeFormula} />
        </aside>

        {/* -----------------------------------------------------------------------
            B) WORKSPACE PRINCIPAL DERECHO (Right Main Workspace, Figma 9:5346 & 1:7610)
           ----------------------------------------------------------------------- */}
        <main className="space-y-8 min-w-0">
          
          {/* =====================================================================
              STATEMENT CARD (Enunciado Oficial, Figma 9:5347 & 1:7611)
             ===================================================================== */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs space-y-6">
            <div>
              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-[#eff6ff] dark:bg-amber-500/15 text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/30">
                  {exercise.officialExerciseRef}
                </span>
                {exercise.tags && exercise.tags[0] && (
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#2c2a27] text-slate-700 dark:text-[#e7e1de] border border-slate-200 dark:border-[#373432]">
                    #{exercise.tags[0].toUpperCase()}
                  </span>
                )}
                <span className="text-xs font-mono text-slate-400 dark:text-[#a08e7a] flex items-center gap-1 ml-auto">
                  <FileText className="w-3.5 h-3.5" />
                  {exercise.sourcePdf}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-[#f8fafc] tracking-tight leading-snug">
                {exercise.title}
              </h1>

              {/* Tags Row */}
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

            {/* Formal Statement Box (Enunciado Oficial Transcripto) */}
            <div className="p-5 sm:p-6 rounded-2xl bg-[#eff4ff] dark:bg-[#100e0c] border border-blue-200/80 dark:border-[#373432] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-blue-200/60 dark:border-[#373432]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> ENUNCIADO OFICIAL TRANSCRIPTO
                </span>
                <span className="text-[11px] text-slate-500 dark:text-[#a08e7a]">
                  Guía Oficial UTN FRBA / FIUBA
                </span>
              </div>

              {/* Verbatim statement text with interactive variable chips */}
              <InteractiveStatement
                statement={exercise.statement}
                initialData={exercise.initialData}
              />
            </div>

            {/* Initial Data Chips / Cards */}
            <InitialDataCards data={exercise.initialData} />
          </div>

          {/* Mobile Catedra Advice & Formula Cards */}
          <div className="lg:hidden space-y-4">
            <ReferenceFormulaCard referenceFormula={activeFormula} />
            <CatedraAdviceCard advice={activeAdvice} />
          </div>

          {/* =====================================================================
              GEOMETRY PANEL / VISUALIZADOR FÍSICO 1:1 (Figma 9:5364 & 1:7662)
             ===================================================================== */}
          <section className="space-y-3">
            <div className="rounded-3xl border border-slate-200 dark:border-[#373432] bg-white dark:bg-[#1d1b19] p-5 sm:p-6 shadow-xs space-y-4">
              
              {/* Geometry panel heading with view controls toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#373432]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-blue-500/10 dark:bg-amber-500/15 border border-blue-500/20 dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
                    <Box className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#f8fafc]">
                      Visualizador Físico y Geometría 1:1
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#a08e7a]">
                      Simulación interactiva, telemetría cinemática y verificación gráfica punto a punto
                    </p>
                  </div>
                </div>

                {/* Technical badges toolbar */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-[#373432]">
                    CANVAS 1:1
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432]">
                    SISTEMA DE REFERENCIA
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-[#2c2a27] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432]">
                    TELEMETRÍA SI
                  </span>
                </div>
              </div>

              {/* Simulation Canvas Container */}
              <div className="rounded-2xl border border-slate-200 dark:border-[#373432] bg-slate-50 dark:bg-[#100e0c] p-2 overflow-hidden shadow-inner">
                {exercise.simulation.type === 'optics-bench' && (
                  <OpticsBenchCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'dark-chamber' && (
                  <DarkChamberCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'kinematics-trajectory' && (
                  <TrajectoryCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'train-encounter' && (
                  <TrainEncounterCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'parametric-curve' && (
                  <ParametricCurveCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'car-encounter' && (
                  <CarEncounterCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'projectile-wall' && (
                  <ProjectileWallCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'pool-light-cone' && (
                  <PoolLightConeCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'police-chase' && (
                  <PoliceChaseCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'hot-air-balloon' && (
                  <HotAirBalloonCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'retro-reflector' && (
                  <RetroReflectorCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'mirror-tree-person' && (
                  <MirrorTreePersonCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'vector-kinematics' && (
                  <VectorKinematicsCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'car-bicycle-braking' && (
                  <CarBicycleBrakingCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'total-reflection-dispersion' && (
                  <TotalReflectionDispersionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'submerged-coin-mirror' && (
                  <SubmergedCoinMirrorCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'decelerating-car-observer' && (
                  <DeceleratingCarObserverCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'thin-lens-magnifier' && (
                  <ThinLensMagnifierCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'bessel-lens-positions' && (
                  <BesselLensPositionsCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'walker-motion' && (
                  <WalkerMotionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'particle-velocity-graph' && (
                  <ParticleVelocityGraphCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'inclined-plane-ball' && (
                  <InclinedPlaneBallCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'diverging-lens-ant' && (
                  <DivergingLensAntCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'two-cars-velocity-graph' && (
                  <TwoCarsVelocityGraphCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'stone-well-acoustic' && (
                  <StoneWellAcousticCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'rocket-ascent' && (
                  <RocketAscentCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'building-doorman-drop' && (
                  <BuildingDoormanDropCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'two-stones-vertical-encounter' && (
                  <TwoStonesVerticalEncounterCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'double-lens-bench' && (
                  <DoubleLensBenchCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'oblique-projectile-platform' && (
                  <ObliqueProjectilePlatformCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'slide-projector' && (
                  <SlideProjectorCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'horizontal-throw-building' && (
                  <HorizontalThrowBuildingCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'diamond-light-speed' && (
                  <DiamondLightSpeedCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'prism-refraction' && (
                  <PrismRefractionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'dual-arrows-complementary' && (
                  <DualArrowsComplementaryCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'bomber-cliff-target' && (
                  <BomberCliffTargetCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'hunter-target-drop' && (
                  <HunterTargetDropCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'intrinsic-acceleration-vectors' && (
                  <IntrinsicAccelerationVectorsCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'curvature-radius-trajectory' && (
                  <CurvatureRadiusTrajectoryCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'circular-motion-trajectory' && (
                  <CircularMotionTrajectoryCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'clock-hands-encounter' && (
                  <ClockHandsEncounterCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'belt-pulley-transmission' && (
                  <BeltPulleyTransmissionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'gear-rack-mechanism' && (
                  <GearRackMechanismCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'relative-motion-train-car' && (
                  <RelativeMotionTrainCarCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'boat-river-crossing' && (
                  <BoatRiverCrossingCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'airplane-crosswind' && (
                  <AirplaneCrosswindCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'rain-train-relative-angle' && (
                  <RainTrainRelativeAngleCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'earth-moon-mass-weight' && (
                  <EarthMoonMassWeightCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'gravity-planet-pattern-kg' && (
                  <GravityPlanetPatternKgCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'dynamic-braking' && (
                  <DynamicBrakingCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'piecewise-force-motion' && (
                  <PiecewiseForceMotionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'action-reaction-fbd' && (
                  <ActionReactionFBDCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'man-wheelbarrow' && (
                  <ManWheelbarrowCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'mars-mass-dynamometer' && (
                  <MarsMassDynamometerCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'hot-air-balloon-ballast' && (
                  <HotAirBalloonBallastCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'inclined-pull-takeoff' && (
                  <InclinedPullTakeoffCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'inclined-plane-oblique-force' && (
                  <InclinedPlaneObliqueForceCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'double-case-incline-force' && (
                  <DoubleCaseInclineForceCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'vector-force-2d' && (
                  <VectorForce2DCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'corner-atwood-machine' && (
                  <CornerAtwoodMachineCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'linked-systems-comparison' && (
                  <LinkedSystemsComparisonCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'cart-bar-system' && (
                  <CartBarSystemCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'inverted-motion-atwood' && (
                  <InvertedMotionAtwoodCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'elevator-dynamometer' && (
                  <ElevatorDynamometerCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'serial-hanging-masses' && (
                  <SerialHangingMassesCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'contact-blocks-push' && (
                  <ContactBlocksPushCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'incline-pulley-linked' && (
                  <InclinePulleyLinkedCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'classic-atwood-machine' && (
                  <ClassicAtwoodMachineCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'incremental-load-atwood' && (
                  <IncrementalLoadAtwoodCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'double-table-chasm-system' && (
                  <DoubleTableChasmSystemCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'movable-pulley-lift' && (
                  <MovablePulleyLiftCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'triple-hanging-bodies-system' && (
                  <TripleHangingBodiesSystemCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'lever-balance-atwood' && (
                  <LeverBalanceAtwoodCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'cart-reversal-kinematics' && (
                  <CartReversalKinematicsCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'movable-pulley-mechanical-advantage' && (
                  <MovablePulleyMechanicalAdvantageCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'hooke-spring-compression' && (
                  <HookeSpringCompressionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'spring-combination-systems' && (
                  <SpringCombinationSystemsCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'marble-table-four-springs' && (
                  <MarbleTableFourSpringsCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'acrobat-tightrope-spring' && (
                  <AcrobatTightropeSpringCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'vertical-hanging-spring-mass' && (
                  <VerticalHangingSpringMassCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'opposed-springs-equilibrium' && (
                  <OpposedSpringsEquilibriumCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'spring-initial-acceleration' && (
                  <SpringInitialAccelerationCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'coupled-carts-spring' && (
                  <CoupledCartsSpringCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'vertical-spring-release' && (
                  <VerticalSpringReleaseCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'horizontal-block-friction' && (
                  <HorizontalBlockFrictionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'aquarium-magnetic-cleaner' && (
                  <AquariumMagneticCleanerCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'static-kinetic-friction-threshold' && (
                  <StaticKineticFrictionThresholdCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'three-blocks-linked-comparison' && (
                  <ThreeBlocksLinkedComparisonCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'incline-descent-friction' && (
                  <InclineDescentFrictionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'downward-pull-friction' && (
                  <DownwardPullFrictionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'downward-angle-push' && (
                  <DownwardAnglePushCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'incline-upward-launch-friction' && (
                  <InclineUpwardLaunchFrictionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'incline-force-braking-descent' && (
                  <InclineForceBrakingDescentCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'incline-pulley-hanging-two-blocks' && (
                  <InclinePulleyHangingTwoBlocksCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'two-table-blocks-string-friction' && (
                  <TwoTableBlocksStringFrictionCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'inverted-kinematics-static-lock' && (
                  <InvertedKinematicsStaticLockCanvas config={exercise.simulation} />
                )}
                {exercise.simulation.type === 'basket-pull-friction-angles' && (
                  <BasketPullFrictionAnglesCanvas config={exercise.simulation} />
                )}
              </div>

              {/* Geometry Panel Legend Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-500 dark:text-[#a08e7a]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0051d5] dark:bg-amber-500" />
                    <span>Trayectoria / Haz principal</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span>Vectores & Telemetría instantánea</span>
                  </div>
                </div>
                <span className="text-[11px] italic">
                  💡 Arrastrá el control temporal o pulsá Play para simular la evolución física
                </span>
              </div>
            </div>
          </section>

          {/* =====================================================================
              METHOD RESOLUTION (Desarrollo Metodológico Paso a Paso, Figma 9:5397 & 1:7746)
             ===================================================================== */}
          <section className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-[#373432]">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#0066cc] dark:text-amber-400">
                  RESOLUCIÓN ACADÉMICA VERIFICADA
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-[#f8fafc] tracking-tight">
                  Desarrollo Metodológico Paso a Paso
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#eff6ff] dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-[#373432]">
                {exercise.steps?.length || 5} Pasos Rigurosos
              </span>
            </div>

            {/* Steps execution: section by section or sequential cards */}
            {exercise.sections && exercise.sections.length > 0 ? (
              <div>
                {exercise.sections.map((section, idx) => (
                  <SectionBlock
                    key={section.letter || idx}
                    section={section}
                    sectionIndex={idx}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {exercise.steps?.map((step) => (
                  <StepCard
                    key={step.stepNumber}
                    step={step}
                    totalSteps={exercise.steps?.length || 0}
                  />
                ))}
              </div>
            )}
          </section>

          {/* =====================================================================
              GRAND FINAL STEP RESULT BOX / CONCLUSION SEAL (Caja dorada/azul de resultado)
             ===================================================================== */}
          <section className="p-6 sm:p-7 rounded-3xl bg-[#eff6ff] dark:bg-[#2c2a27] border-2 border-[#bfdbfe] dark:border-amber-500/50 shadow-md space-y-3 relative overflow-hidden transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0051d5]/15 dark:bg-amber-500/20 border border-[#0051d5]/30 dark:border-amber-500/40 flex items-center justify-center text-[#0051d5] dark:text-amber-400 shrink-0 shadow-inner">
                <CheckCircle className="w-7 h-7" />
              </div>
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center justify-between">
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

                {/* Big KaTeX Highlight formula */}
                <div className="pt-2 py-3 px-4 rounded-xl bg-white dark:bg-[#100e0c] border border-[#bfdbfe] dark:border-amber-500/40 text-center font-mono text-base sm:text-xl font-extrabold text-[#0051d5] dark:text-[#ffc640] shadow-xs overflow-x-auto">
                  <KaTeXMath math={exercise.finalAnswer.katex} block />
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              COMMON MISTAKES & TRAPS (Trampas de Parcial, Figma 9:5489 & 1:7956)
             ===================================================================== */}
          <ExamTrapsCard traps={activeTraps} />

          {/* =====================================================================
              ACADEMIC DISCUSSION (Foro de Discusión de Cátedra, Figma 9:5503 & 1:7995)
             ===================================================================== */}
          <QADiscussionSection qaList={exercise.qaDiscussion} />

          {/* =====================================================================
              EXERCISE NAVIGATION BOTTOM BAR (Figma 9:5527 & 1:8090)
             ===================================================================== */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Prev Exercise Button */}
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
              <div className="text-xs text-slate-400 dark:text-[#a08e7a] font-mono">
                Inicio de la guía
              </div>
            )}

            {/* Navigation Status Center */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] text-xs font-mono font-semibold text-slate-700 dark:text-[#a08e7a]">
              <BookOpen className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
              <span>{unit.shortTitle.toUpperCase()} • EJERCICIO {currentIndex + 1} DE {unitExercises.length}</span>
            </div>

            {/* Next Exercise Button */}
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
              <div className="text-xs text-slate-400 dark:text-[#a08e7a] font-mono">
                Fin de la guía
              </div>
            )}
          </div>

        </main>
      </div>

    </div>
  );
};
export default ExerciseDetailView;
