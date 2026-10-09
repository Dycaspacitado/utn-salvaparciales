import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Search,
  CheckCircle2,
  Clock,
  Bookmark,
  ExternalLink,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  Award,
  HelpCircle,
  FileText,
  Star,
  Layers,
  ArrowUpRight,
  SlidersHorizontal,
  MessageSquare,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface HomeViewProps {
  onSelectUnit: (unitId: string) => void;
  onSelectExercise: (unitId: string, exerciseId: string) => void;
  onNavigateComunidad?: () => void;
  onNavigateMaterias?: () => void;
  onNavigateGuides?: (subjectId?: string) => void;
  onNavigateExams?: () => void;
  onNavigateCheatsheets?: () => void;
  onNavigateDashboard?: () => void;
  onNavigateCatedraMaterial?: () => void;
  onNavigateFavorites?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onSelectUnit,
  onSelectExercise,
  onNavigateComunidad,
  onNavigateMaterias,
  onNavigateGuides,
  onNavigateExams,
  onNavigateCheatsheets,
  onNavigateDashboard,
  onNavigateCatedraMaterial,
  onNavigateFavorites,
}) => {
  const [activeCatalogTab, setActiveCatalogTab] = useState<'todas' | 'fisica1' | 'am2' | 'algebra' | 'populares' | 'parciales'>('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('todas');
  const [selectedCatedra, setSelectedCatedra] = useState('todas');
  const [selectedNivel, setSelectedNivel] = useState('todos');
  const [sortBy, setSortBy] = useState<'recomendadas' | 'dificultad' | 'recientes'>('recomendadas');

  return (
    <div className="space-y-16 pb-20 transition-colors duration-200">
      
      {/* SECTION 1: ANNOUNCEMENT RIBBON (Figma Spec: 1:2279 y 1:4859) */}
      <section className="w-full -mt-2">
        <div className="rounded-2xl bg-gradient-to-r from-blue-50 via-sky-50 to-indigo-50 dark:from-[#191613] dark:via-[#1c1915] dark:to-[#171411] border border-blue-200/80 dark:border-amber-500/30 p-3.5 sm:p-4 shadow-xs">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-center md:text-left">
              <span className="px-2.5 py-1 rounded-full bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 font-bold text-[10px] uppercase tracking-wider shadow-xs">
                NUEVO 2024
              </span>
              <span className="font-semibold text-slate-800 dark:text-neutral-200">
                RESOLUCIONES COMPLETAS DE FÍSICA I (UTN FRBA) Y ANÁLISIS II (FIUBA) ACTUALIZADAS AL 1°C 2024
              </span>
            </div>

            <div className="flex items-center gap-4 text-[11px] font-mono shrink-0">
              <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-600 dark:text-neutral-400">
                <span className="text-emerald-600 dark:text-emerald-500 font-bold">🛡️</span>
                ISO 80000-2 Verified Standard
              </span>
              <span className="text-slate-300 dark:text-neutral-700 hidden sm:inline">|</span>
              <button
                onClick={() => (onNavigateGuides ? onNavigateGuides('fisica-1') : onSelectUnit('optica'))}
                className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Explorar Guías Nuevas</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: HERO & PRIMARY DISCOVERY ANCHOR (Figma Spec: 1:2276 y 1:4878) */}
      <section className="relative pt-2 sm:pt-6 pb-4 text-center max-w-5xl mx-auto">
        {/* Academic Ribbon Badge & Universities */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-neutral-900 border border-blue-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 text-xs font-semibold uppercase tracking-wider mb-6 shadow-xs">
          <span className="flex items-center gap-1.5 text-[#0066cc] dark:text-amber-400 font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            RIGOR ACADÉMICO UNIVERSITARIO
          </span>
          <span className="text-slate-300 dark:text-neutral-700">•</span>
          <span className="font-mono text-slate-600 dark:text-neutral-400">
            FIUBA • UTN FRBA • FCEyN • ITBA • UNLP
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-slate-100 mb-6">
          Guías Universitarias Resueltas <br className="hidden sm:inline" />
          <span className="text-[#0066cc] dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-amber-400 dark:via-amber-300 dark:to-yellow-200">
            Paso a Paso con Rigor Académico.
          </span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg text-slate-600 dark:text-neutral-400 leading-relaxed max-w-3xl mx-auto mb-10">
          Desarrollos completos verificados por docentes y ayudantes de cátedra en{' '}
          <strong className="text-slate-900 dark:text-neutral-200 font-semibold">Análisis Matemático</strong>,{' '}
          <strong className="text-slate-900 dark:text-neutral-200 font-semibold">Física I</strong> y{' '}
          <strong className="text-slate-900 dark:text-neutral-200 font-semibold">Álgebra Lineal</strong>. Con fórmulas en notación formal, diagramas de cuerpo libre vectoriales y comentarios de errores típicos en exámenes.
        </p>

        {/* Advanced Multivariable Search Bar & Filter Strip */}
        <div className="max-w-4xl mx-auto p-2.5 sm:p-3 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xl dark:shadow-2xl mb-6">
          <div className="flex flex-col lg:flex-row items-center gap-2">
            {/* Search Input */}
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar por tema, teorema o ejercicio (ej. Stokes, Gauss, Cramer, Snell, MCU)..."
                className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800/80 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors"
              />
              <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono font-medium px-2 py-0.5 bg-blue-100/60 dark:bg-neutral-800 text-[#0066cc] dark:text-amber-400 rounded border border-blue-200 dark:border-neutral-700">
                ∮ F·dr
              </div>
            </div>

            {/* Dropdowns Group */}
            <div className="flex flex-wrap sm:flex-nowrap w-full lg:w-auto items-center gap-2">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="flex-1 sm:flex-initial px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800/80 text-xs text-slate-700 dark:text-neutral-300 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
              >
                <option value="todas">Materia: Todas</option>
                <option value="fisica1">Física I (100% UTN)</option>
                <option value="am2">Análisis Matemático II</option>
                <option value="algebra">Álgebra y Geometría</option>
                <option value="am1">Análisis Matemático I</option>
              </select>

              <select
                value={selectedCatedra}
                onChange={(e) => setSelectedCatedra(e.target.value)}
                className="flex-1 sm:flex-initial px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800/80 text-xs text-slate-700 dark:text-neutral-300 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
              >
                <option value="todas">Cátedra: Todas</option>
                <option value="utn">UTN FRBA</option>
                <option value="fiuba">FIUBA (Cátedra Única)</option>
                <option value="exactas">FCEyN UBA</option>
                <option value="itba">ITBA</option>
              </select>

              <select
                value={selectedNivel}
                onChange={(e) => setSelectedNivel(e.target.value)}
                className="hidden sm:block px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800/80 text-xs text-slate-700 dark:text-neutral-300 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
              >
                <option value="todos">Nivel: Ciclo Básico</option>
                <option value="intermedio">Nivel Intermedio</option>
                <option value="avanzado">Nivel Avanzado</option>
              </select>

              <button
                onClick={() => {
                  if (selectedSubject === 'am2') {
                    onNavigateGuides ? onNavigateGuides('am2') : onSelectUnit('optica');
                  } else {
                    onNavigateGuides ? onNavigateGuides('fisica-1') : onSelectUnit('optica');
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs sm:text-sm shadow-md transition-all shrink-0 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
              >
                <span>Explorar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Trending Pills Strip */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs mb-8">
          <span className="font-semibold text-slate-500 dark:text-neutral-400 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-500" />
            TENDENCIAS DE CONSULTA:
          </span>
          <button
            onClick={() => onSelectExercise('optica', 'optica-11')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#eff6ff] dark:bg-[#15181e] dark:hover:bg-amber-500/10 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:text-[#0066cc] dark:hover:text-amber-400 hover:border-[#bfdbfe] dark:hover:border-amber-500/30 transition-colors"
          >
            Prisma Óptico y Ley de Snell
          </button>
          <button
            onClick={() => onSelectExercise('cinematica', 'cinematica-19')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#eff6ff] dark:bg-[#15181e] dark:hover:bg-amber-500/10 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:text-[#0066cc] dark:hover:text-amber-400 hover:border-[#bfdbfe] dark:hover:border-amber-500/30 transition-colors"
          >
            Tiro Oblicuo: Flechas Complementarias
          </button>
          <button
            onClick={() => onSelectExercise('cinematica', 'cinematica-25')}
            className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#eff6ff] dark:bg-[#15181e] dark:hover:bg-amber-500/10 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:text-[#0066cc] dark:hover:text-amber-400 hover:border-[#bfdbfe] dark:hover:border-amber-500/30 transition-colors"
          >
            Agujas del Reloj (MCU)
          </button>
          <button
            onClick={() => onNavigateExams ? onNavigateExams() : null}
            className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#eff6ff] dark:bg-[#15181e] dark:hover:bg-amber-500/10 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:text-[#0066cc] dark:hover:text-amber-400 hover:border-[#bfdbfe] dark:hover:border-amber-500/30 transition-colors"
          >
            Guía 4: Teorema de Stokes
          </button>
          <button
            onClick={() => onNavigateCheatsheets ? onNavigateCheatsheets() : null}
            className="hidden md:inline-block px-2.5 py-1 rounded-full bg-slate-100 hover:bg-[#eff6ff] dark:bg-[#15181e] dark:hover:bg-amber-500/10 border border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-neutral-300 hover:text-[#0066cc] dark:hover:text-amber-400 hover:border-[#bfdbfe] dark:hover:border-amber-500/30 transition-colors"
          >
            Diagonalización Ortogonal
          </button>
        </div>

        {/* Stat Counters Grid (4 Cards - Figma Spec: 1:2339 y 1:4939) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-left">
          {/* Stat 1 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                BANCO DE EJERCICIOS
              </span>
              <BookOpen className="w-4 h-4 text-[#0066cc] dark:text-amber-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              1,420+
            </div>
            <p className="text-[11px] text-slate-500 dark:text-neutral-400 leading-snug">
              Ejercicios resueltos detallados con enunciados originales de cátedra.
            </p>
          </div>

          {/* Stat 2 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                DEMOSTRACIONES
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-500" />
            </div>
            <div className="text-3xl font-extrabold text-[#0066cc] dark:text-amber-400 tracking-tight flex items-center gap-1.5">
              100%
            </div>
            <p className="text-[11px] text-slate-500 dark:text-neutral-400 leading-snug">
              Paso a paso sin omisiones algebraicas y justificación de hipótesis.
            </p>
          </div>

          {/* Stat 3 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                GUÍAS HOMOLOGADAS
              </span>
              <FileCheck className="w-4 h-4 text-[#0066cc] dark:text-amber-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              38
            </div>
            <p className="text-[11px] text-slate-500 dark:text-neutral-400 leading-snug">
              Guías oficiales curadas según programas vigentes 2023–2024.
            </p>
          </div>

          {/* Stat 4 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
              <span className="text-[11px] font-mono uppercase font-bold tracking-wider">
                CALIFICACIÓN
              </span>
              <span className="text-amber-500 text-xs font-bold flex items-center gap-0.5">
                ★ 4.9
              </span>
            </div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight flex items-baseline gap-1">
              4.9 <span className="text-sm font-normal text-slate-500">/ 5.0</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-neutral-400 leading-snug">
              Calificación otorgada por más de 4,200 estudiantes de exactas.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: EJES ACADÉMICOS DE CIENCIAS EXACTAS (CATEGORY BENTO GRID - Figma Spec: 1:2364 y 1:4993) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400 mb-1">
              CÁTEDRAS TRONCALES
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Ejes Académicos de Ciencias Exactas
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-neutral-400 max-w-2xl mt-1">
              Contenidos unificados que respetan los programas analíticos de las facultades de ingeniería y ciencias exactas más rigurosas de la región.
            </p>
          </div>

          {onNavigateMaterias && (
            <button
              onClick={onNavigateMaterias}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 dark:bg-neutral-800 dark:hover:bg-amber-500/10 border border-slate-200 dark:border-neutral-700 text-xs font-bold text-slate-800 dark:text-neutral-200 hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors shadow-2xs shrink-0 cursor-pointer"
            >
              <span>Ver Catálogo Completo (8 Materias)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Bento Grid: 4 Ejes Académicos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Hub 1: Análisis Matemático */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif font-black text-2xl text-slate-400 dark:text-neutral-500 group-hover:text-[#0066cc] dark:group-hover:text-amber-500 transition-colors">
                  ∫ dx
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700">
                  14 Guías Oficiales
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Análisis Matemático I & II
              </h3>

              <p className="text-xs text-slate-500 dark:text-neutral-400 mb-4 leading-relaxed">
                Cálculo diferencial e integral en una y varias variables, extremos condicionados con multiplicadores de Lagrange y teoremas integrales.
              </p>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-neutral-300 mb-6">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Límites, Continuidad y Teorema de Bolzano</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Integrales Impropias y Criterios de Convergencia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Teoremas de Green, Divergencia (Gauss) y Stokes</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-neutral-800/80 flex items-center justify-between text-xs">
              <button
                onClick={() => (onNavigateGuides ? onNavigateGuides('am2') : onSelectUnit('optica'))}
                className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Ver guías de Análisis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Hub 2: Física I (Mecánica y Ondas - MVP ACTIVO) */}
          <div
            onClick={() => (onNavigateGuides ? onNavigateGuides('fisica-1') : onSelectUnit('optica'))}
            className="p-6 rounded-3xl bg-white dark:bg-amber-400/[0.04] border-2 border-[#0066cc] dark:border-amber-400/30 shadow-md hover:shadow-xl hover:border-[#0052a3] dark:hover:border-amber-500 transition-all flex flex-col justify-between group cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mr-6 -mt-6 w-28 h-28 bg-blue-500/10 dark:bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif font-black text-2xl text-[#0066cc] dark:text-amber-500">
                  ΣF = ma
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[#eff6ff] text-[#0066cc] border border-[#bfdbfe] dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30">
                  ★ 100% RESUELTA & SIMULADA
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Física I (Mecánica y Ondas)
              </h3>

              <p className="text-xs text-slate-600 dark:text-neutral-400 mb-4 leading-relaxed">
                Mecánica newtoniana clásica, cinemática vectorial, colisiones elásticas, dinámica del cuerpo rígido y óptica geométrica.
              </p>

              <ul className="space-y-2 text-xs text-slate-700 dark:text-neutral-300 mb-6">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Cinemática Vectorial y Tiro Parabólico (31 Ej.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Óptica Geométrica y Espejos Esféricos (16 Ej.)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Simuladores Interactivos 1:1 con Telemetría</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-amber-500/20 flex items-center justify-between text-xs font-bold text-[#0066cc] dark:text-amber-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Ver todas las guías de Física I
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Hub 3: Álgebra y Geometría Analítica */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif font-black text-2xl text-slate-400 dark:text-neutral-500 group-hover:text-[#0066cc] dark:group-hover:text-amber-500 transition-colors">
                  [A|b]
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700">
                  12 Guías Oficiales
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Álgebra & Geometría Analítica
              </h3>

              <p className="text-xs text-slate-500 dark:text-neutral-400 mb-4 leading-relaxed">
                Estructuras algebraicas abstractas, subespacios, transformaciones lineales, diagonalización ortogonal y clasificación de cónicas.
              </p>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-neutral-300 mb-6">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Sistemas Lineales y Eliminación Gaussiana</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Espacios Vectoriales, Bases y Dimensión</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Autovalores, Autovectores y Formas Cuadráticas</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-neutral-800/80 flex items-center justify-between text-xs">
              <button
                onClick={() => (onNavigateMaterias ? onNavigateMaterias() : null)}
                className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Ver guías de Álgebra</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Hub 4: Probabilidad y Estadística */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif font-black text-2xl text-slate-400 dark:text-neutral-500 group-hover:text-[#0066cc] dark:group-hover:text-amber-500 transition-colors">
                  P(A|B)
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 dark:bg-neutral-800 dark:text-neutral-400 dark:border-neutral-700">
                  8 Guías Oficiales
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Probabilidad & Estadística
              </h3>

              <p className="text-xs text-slate-500 dark:text-neutral-400 mb-4 leading-relaxed">
                Espacios de probabilidad, variables aleatorias discretas y continuas, distribuciones notables, estimación e intervalos de confianza.
              </p>

              <ul className="space-y-2 text-xs text-slate-600 dark:text-neutral-300 mb-6">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Teorema de Bayes y Probabilidad Condicional</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Distribuciones Binomial, Poisson y Gaussiana</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-600 dark:bg-amber-500 mt-1.5 shrink-0" />
                  <span>Teorema Central del Límite e Inferencia</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-neutral-800/80 flex items-center justify-between text-xs">
              <button
                onClick={() => (onNavigateMaterias ? onNavigateMaterias() : null)}
                className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>Ver guías de Probabilidad</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE CATALOG GRID WITH TABS (Figma Spec: 1:2462 y 1:5098) */}
      <section className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-neutral-800">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400 mb-1">
              CATÁLOGO OFICIAL
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Guías Universitarias Disponibles
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              <button
                onClick={() => setActiveCatalogTab('todas')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCatalogTab === 'todas'
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                    : 'bg-white dark:bg-neutral-800/80 text-slate-700 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-neutral-700'
                }`}
              >
                Todas las guías (38)
              </button>
              <button
                onClick={() => setActiveCatalogTab('fisica1')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCatalogTab === 'fisica1'
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                    : 'bg-white dark:bg-neutral-800/80 text-slate-700 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-neutral-700'
                }`}
              >
                Física I (12)
              </button>
              <button
                onClick={() => setActiveCatalogTab('am2')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCatalogTab === 'am2'
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                    : 'bg-white dark:bg-neutral-800/80 text-slate-700 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-neutral-700'
                }`}
              >
                Análisis II (14)
              </button>
              <button
                onClick={() => setActiveCatalogTab('populares')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCatalogTab === 'populares'
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                    : 'bg-white dark:bg-neutral-800/80 text-slate-700 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-neutral-700'
                }`}
              >
                Más consultadas
              </button>
              <button
                onClick={() => setActiveCatalogTab('parciales')}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer ${
                  activeCatalogTab === 'parciales'
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                    : 'bg-white dark:bg-neutral-800/80 text-slate-700 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-neutral-700'
                }`}
              >
                Parciales Resueltos (19)
              </button>
            </div>

            {/* Sorter */}
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase font-semibold">
                ORDENAR:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300 focus:outline-none"
              >
                <option value="recomendadas">Recomendadas Cátedra</option>
                <option value="dificultad">Por Dificultad</option>
                <option value="recientes">Más Recientes</option>
              </select>
            </div>
          </div>
        </div>

        {/* High-Density Academic Cards Grid (3 Columns x 2 Rows = 6 Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* CARD 1: FIUBA AM2 Guía 4 */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-blue-400 dark:hover:border-amber-500/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700">
                  Análisis Matemático II
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  FIUBA-AM2-G4
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Guía 4: Integrales Múltiples y Teoremas de Green, Stokes y Gauss
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 mb-3">
                <span>Cátedra Única (Ingeniería)</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 28 de 28 resueltos (100%)
                </span>
              </div>

              {/* Mathematical Preview Box */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-[#0d0f12] border border-blue-100 dark:border-neutral-800/90 text-center mb-4">
                <div className="text-[10px] uppercase font-bold text-[#0066cc] dark:text-amber-400 mb-1">
                  PROBLEMA 14 DESTACADO
                </div>
                <div className="text-xs text-slate-600 dark:text-neutral-300 mb-1.5">
                  Flujo del campo <KaTeXMath math="\vec{F} = (2x, 3y, z^2)" /> a través del paraboloide:
                </div>
                <div className="bg-white dark:bg-[#15181e] p-2 rounded-xl border border-blue-100 dark:border-neutral-800 text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="\iint_S \vec{F} \cdot d\vec{S} = \iiint_V \operatorname{div}\vec{F} \, dV = 48\pi" />
                </div>
              </div>

              {/* Features & Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-medium text-slate-600 dark:text-neutral-400">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Gráfico 3D del sólido
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Comentario de trampa
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
                  DIFICULTAD:
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="font-semibold text-slate-700 dark:text-neutral-300 ml-1 text-xs">
                    Avanzada
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => (onNavigateGuides ? onNavigateGuides('am2') : onSelectUnit('optica'))}
                className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Abrir Guía Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CARD 2: UTN FIS1 Guía 0 (Óptica) */}
          <div
            onClick={() => onSelectUnit('optica')}
            className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#15181e] border-2 border-[#0066cc]/40 dark:border-amber-400/40 shadow-sm hover:shadow-xl hover:border-[#0066cc] dark:hover:border-amber-500 transition-all flex flex-col justify-between group cursor-pointer relative"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-amber-400 dark:border-neutral-700">
                  Física I
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  UTN-FIS1-G0
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Guía 0: Óptica Geométrica, Ley de Snell y Lentes Delgadas
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 mb-3">
                <span>Cátedra Física General UTN FRBA</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 16 de 16 resueltos (100%)
                </span>
              </div>

              {/* Mathematical Preview Box */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-[#0d0f12] border border-blue-100 dark:border-neutral-800/90 text-center mb-4">
                <div className="text-[10px] uppercase font-bold text-[#0066cc] dark:text-amber-400 mb-1">
                  PROBLEMA 01 DESTACADO
                </div>
                <div className="text-xs text-slate-600 dark:text-neutral-300 mb-1.5">
                  Fórmula de Descartes y Ley de Snell en dioptrios y espejos:
                </div>
                <div className="bg-white dark:bg-[#15181e] p-2 rounded-xl border border-blue-100 dark:border-neutral-800 text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="\frac{1}{x} + \frac{1}{x'} = \frac{1}{F}, \quad n_1 \sin i = n_2 \sin r" />
                </div>
              </div>

              {/* Features & Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-medium text-slate-600 dark:text-neutral-400">
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0066cc] dark:bg-amber-500/10 dark:text-amber-400 border border-blue-200 dark:border-amber-500/30">
                  Simuladores 1:1 en Canvas
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Validado Cátedra UTN
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
                  DIFICULTAD:
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="font-semibold text-slate-700 dark:text-neutral-300 ml-1 text-xs">
                    Fundamental
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5">
                <span>Abrir Guía Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CARD 3: UTN FIS1 Guía 1 (Cinemática) */}
          <div
            onClick={() => onSelectUnit('cinematica')}
            className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#15181e] border-2 border-[#0066cc]/40 dark:border-amber-400/40 shadow-sm hover:shadow-xl hover:border-[#0066cc] dark:hover:border-amber-500 transition-all flex flex-col justify-between group cursor-pointer relative"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-amber-400 dark:border-neutral-700">
                  Física I
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  UTN-FIS1-G1
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Guía 1: Cinemática del Punto, Tiro Balístico y Encuentros
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 mb-3">
                <span>Cátedra Física I UTN FRBA</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 31 de 31 resueltos (100%)
                </span>
              </div>

              {/* Mathematical Preview Box */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-[#0d0f12] border border-blue-100 dark:border-neutral-800/90 text-center mb-4">
                <div className="text-[10px] uppercase font-bold text-[#0066cc] dark:text-amber-400 mb-1">
                  PROBLEMA 19 DESTACADO
                </div>
                <div className="text-xs text-slate-600 dark:text-neutral-300 mb-1.5">
                  Tiro parabólico con ángulos complementarios y alcance idéntico:
                </div>
                <div className="bg-white dark:bg-[#15181e] p-2 rounded-xl border border-blue-100 dark:border-neutral-800 text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="X_1 = X_2 = \frac{v_0^2 \sin(2\alpha)}{g} = 240\text{ m}" />
                </div>
              </div>

              {/* Features & Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-medium text-slate-600 dark:text-neutral-400">
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#0066cc] dark:bg-amber-500/10 dark:text-amber-400 border border-blue-200 dark:border-amber-500/30">
                  Telemetría Vectorial 1:1
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Trampas de Signos
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
                  DIFICULTAD:
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="font-semibold text-slate-700 dark:text-neutral-300 ml-1 text-xs">
                    Intermedia
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5">
                <span>Abrir Guía Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CARD 4: CBC Álgebra Guía 5 */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-emerald-400 dark:hover:border-amber-500/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700">
                  Álgebra Lineal
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  CBC-ALG-G5
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-amber-400 transition-colors mb-2">
                Guía 5: Espacios Vectoriales, Bases y Dimensión
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 mb-3">
                <span>Cátedra CBC / Exactas UBA</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 35 de 35 resueltos (100%)
                </span>
              </div>

              {/* Mathematical Preview Box */}
              <div className="p-3.5 rounded-2xl bg-emerald-50/60 dark:bg-[#0d0f12] border border-emerald-100 dark:border-neutral-800/90 text-center mb-4">
                <div className="text-[10px] uppercase font-bold text-emerald-700 dark:text-amber-400 mb-1">
                  PROBLEMA 19 DESTACADO
                </div>
                <div className="text-xs text-slate-600 dark:text-neutral-300 mb-1.5">
                  Demostración de suma directa <KaTeXMath math="S_1 \oplus S_2 = \mathbb{R}^4" /> por Grassmann:
                </div>
                <div className="bg-white dark:bg-[#15181e] p-2 rounded-xl border border-emerald-100 dark:border-neutral-800 text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="\dim(S_1 + S_2) = \dim(S_1) + \dim(S_2) - \dim(S_1 \cap S_2) = 4" />
                </div>
              </div>

              {/* Features & Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-medium text-slate-600 dark:text-neutral-400">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Demostraciones teóricas
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Método de Gauss
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
                  DIFICULTAD:
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="font-semibold text-slate-700 dark:text-neutral-300 ml-1 text-xs">
                    Fundamental
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => (onNavigateMaterias ? onNavigateMaterias() : null)}
                className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Abrir Guía Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CARD 5: FCEyN AM1 Guía 2 */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-blue-400 dark:hover:border-amber-500/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700">
                  Análisis Matemático I
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  FCEYN-AM1-G2
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Guía 2: Derivadas, Regla de la Cadena y Optimización
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 mb-3">
                <span>Cátedra Análisis 1 (Exactas)</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 30 de 30 resueltos (100%)
                </span>
              </div>

              {/* Mathematical Preview Box */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-[#0d0f12] border border-blue-100 dark:border-neutral-800/90 text-center mb-4">
                <div className="text-[10px] uppercase font-bold text-[#0066cc] dark:text-amber-400 mb-1">
                  PROBLEMA 12 DESTACADO
                </div>
                <div className="text-xs text-slate-600 dark:text-neutral-300 mb-1.5">
                  Optimización de cilindro inscrito de volumen máximo en cono recto:
                </div>
                <div className="bg-white dark:bg-[#15181e] p-2 rounded-xl border border-blue-100 dark:border-neutral-800 text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="V_{\max} = \frac{4}{27} \pi R^2 H \quad (r = \tfrac{2}{3}R, \ h = \tfrac{1}{3}H)" />
                </div>
              </div>

              {/* Features & Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-medium text-slate-600 dark:text-neutral-400">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Estudio de Concavidad
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Teorema de Rolle
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
                  DIFICULTAD:
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="font-semibold text-slate-700 dark:text-neutral-300 ml-1 text-xs">
                    Intermedia
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => (onNavigateMaterias ? onNavigateMaterias() : null)}
                className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Abrir Guía Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CARD 6: UTN FIS1 Guía 3 (Dinámica Circular) */}
          <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-xl hover:border-blue-400 dark:hover:border-amber-500/50 transition-all flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700">
                  Física I
                </span>
                <span className="text-xs font-mono text-slate-400 dark:text-neutral-500">
                  UTN-FIS1-G3
                </span>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#0066cc] dark:group-hover:text-amber-400 transition-colors mb-2">
                Guía 3: Dinámica del Movimiento Circular y Rozamiento
              </h3>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-neutral-400 mb-3">
                <span>Cátedra Física General UTN FRBA</span>
                <span>•</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 22 de 22 resueltos (100%)
                </span>
              </div>

              {/* Mathematical Preview Box */}
              <div className="p-3.5 rounded-2xl bg-blue-50/70 dark:bg-[#0d0f12] border border-blue-100 dark:border-neutral-800/90 text-center mb-4">
                <div className="text-[10px] uppercase font-bold text-[#0066cc] dark:text-amber-400 mb-1">
                  PROBLEMA 8 DESTACADO
                </div>
                <div className="text-xs text-slate-600 dark:text-neutral-300 mb-1.5">
                  Péndulo cónico y peralte con coeficiente estático <KaTeXMath math="\mu_e" />:
                </div>
                <div className="bg-white dark:bg-[#15181e] p-2 rounded-xl border border-blue-100 dark:border-neutral-800 text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="v_{\max} = \sqrt{R \cdot g \left( \frac{\tan\theta + \mu_e}{1 - \mu_e \tan\theta} \right)}" />
                </div>
              </div>

              {/* Features & Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4 text-[10px] font-medium text-slate-600 dark:text-neutral-400">
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Incluye DCL Vectorial
                </span>
                <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700">
                  Validado Cátedra
                </span>
              </div>

              <div className="flex items-center justify-between text-xs mb-4">
                <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
                  DIFICULTAD:
                </span>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="w-2 h-2 rounded-full bg-slate-200 dark:bg-neutral-700" />
                  <span className="font-semibold text-slate-700 dark:text-neutral-300 ml-1 text-xs">
                    Intermedia
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => (onNavigateGuides ? onNavigateGuides('fisica-1') : onSelectUnit('optica'))}
                className="w-full py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Abrir Guía Completa</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Pagination / Explorer Bar */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="text-slate-500 dark:text-neutral-400">
            Mostrando 6 de 38 guías oficiales homologadas
          </div>
          <div className="flex items-center gap-1.5">
            <button className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-500 hover:text-slate-800 dark:text-neutral-400 dark:hover:text-white">
              Anterior
            </button>
            <button className="w-8 h-8 rounded-lg bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold flex items-center justify-center">
              1
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center justify-center">
              2
            </button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center justify-center">
              3
            </button>
            <span className="px-1 text-slate-400">...</span>
            <button className="w-8 h-8 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center justify-center">
              7
            </button>
            <button className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-800 text-slate-500 hover:text-slate-800 dark:text-neutral-400 dark:hover:text-white">
              Siguiente
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 5: RIGOR METODOLÓGICO (4 PILARES) (Figma Spec: 1:2808 y 1:5360) */}
      <section className="p-8 sm:p-10 rounded-3xl bg-[#eff6ff] dark:bg-[#12151a] border border-[#bfdbfe] dark:border-neutral-800/80 space-y-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
            ESTÁNDAR SALVAPARCIALES
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight mt-1">
            Cómo Desarrollamos el Rigor Matemático
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-2xl mt-1 leading-relaxed">
            A diferencia de los solucionarios mecánicos, cada ejercicio en SalvaParciales sigue un protocolo epistemológico estricto que entrena la comprensión conceptual y garantiza la máxima calificación en instancias de evaluación presencial.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Pillar 01 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#171a21] border border-slate-200/80 dark:border-neutral-800 shadow-sm space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-2xl sm:text-3xl font-mono font-black text-[#0066cc] dark:text-amber-400">
                01
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">
                Enunciado Limpio & Contextualizado
              </h4>
              <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed mt-1">
                Transcripción exacta en LaTeX bajo notación ISO 80000-2, discriminando datos dados, restricciones de dominio e incógnitas exactas.
              </p>
            </div>
            <div className="pt-2 text-[10px] font-mono font-bold text-[#0066cc] dark:text-amber-400 uppercase tracking-wider border-t border-slate-100 dark:border-neutral-800">
              NOTACIÓN FORMAL
            </div>
          </div>

          {/* Pillar 02 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#171a21] border border-slate-200/80 dark:border-neutral-800 shadow-sm space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-2xl sm:text-3xl font-mono font-black text-[#0066cc] dark:text-amber-400">
                02
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">
                Desarrollo Algebraico sin Saltos
              </h4>
              <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed mt-1">
                No se omiten pasos intermedios críticos ni simplificaciones de signos. Cada transformación algebraica está explícitamente enunciada.
              </p>
            </div>
            <div className="pt-2 text-[10px] font-mono font-bold text-[#0066cc] dark:text-amber-400 uppercase tracking-wider border-t border-slate-100 dark:border-neutral-800">
              TRANSPARENCIA OPERATIVA
            </div>
          </div>

          {/* Pillar 03 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#171a21] border border-slate-200/80 dark:border-neutral-800 shadow-sm space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-2xl sm:text-3xl font-mono font-black text-[#0066cc] dark:text-amber-400">
                03
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">
                Justificación de Hipótesis
              </h4>
              <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed mt-1">
                Antes de aplicar un teorema (Stokes, Bolzano, Rolle, Gauss), se verifica explícitamente que se cumplan todas sus hipótesis de validez.
              </p>
            </div>
            <div className="pt-2 text-[10px] font-mono font-bold text-[#0066cc] dark:text-amber-400 uppercase tracking-wider border-t border-slate-100 dark:border-neutral-800">
              DEMOSTRACIÓN RIGUROSA
            </div>
          </div>

          {/* Pillar 04 */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#171a21] border border-slate-200/80 dark:border-neutral-800 shadow-sm space-y-2 flex flex-col justify-between">
            <div>
              <span className="text-2xl sm:text-3xl font-mono font-black text-[#0066cc] dark:text-amber-400">
                04
              </span>
              <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mt-2">
                Límites de Control & Unidades
              </h4>
              <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed mt-1">
                Análisis dimensional exhaustivo en física ([M][L][T]⁻²) y comprobación de casos límite asintóticos para validar la consistencia física del resultado.
              </p>
            </div>
            <div className="pt-2 text-[10px] font-mono font-bold text-[#0066cc] dark:text-amber-400 uppercase tracking-wider border-t border-slate-100 dark:border-neutral-800">
              COMPROBACIÓN FINAL
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: LATE-NIGHT STUDY COMMUNITY CTA BANNER (Figma Spec 1:2862 Background+Shadow) */}
      <section className="w-full my-8">
        <div className="rounded-2xl bg-black border border-neutral-800 shadow-2xl p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-white relative overflow-hidden">
          {/* Left Text Column */}
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 text-xs font-bold text-white tracking-wider uppercase">
              <MessageSquare className="w-3.5 h-3.5 text-white" />
              <span>COMUNIDAD DE CÁTEDRA</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
              ¿Trascendiste el resultado o tenés una duda en un paso específico?
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Interactuá en el hilo específico de cada ejercicio. Ayudantes de cátedra y graduados responden con demostraciones en KaTeX y correcciones puntuales en menos de 24 horas.
            </p>
          </div>

          {/* Right Buttons Row */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => (onNavigateComunidad ? onNavigateComunidad() : null)}
              className="px-6 py-3 rounded-lg bg-[#0066cc] hover:bg-[#0052a3] text-white font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer shadow-md active:scale-95"
            >
              <MessageSquare className="w-4 h-4 text-white" />
              <span>Entrar al Foro de Preguntas</span>
            </button>

            <button
              onClick={() => (onNavigateExams ? onNavigateExams() : null)}
              className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer border border-white/10 active:scale-95"
            >
              <FileText className="w-4 h-4 text-white" />
              <span>Ver Últimos Parciales</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
export default HomeView;
