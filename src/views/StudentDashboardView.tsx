import React, { useState } from 'react';
import {
  Clock,
  CheckCircle2,
  BookOpen,
  Bookmark,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Flame,
  Search,
  SlidersHorizontal,
  Calendar,
  MessageSquare,
  FileText,
  AlertCircle,
  GraduationCap,
  Play,
  RotateCcw,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface StudentDashboardViewProps {
  onSelectUnit?: (unitId: string) => void;
  onSelectExercise?: (unitId: string, exerciseId: string) => void;
  onNavigateMaterias?: () => void;
  onNavigateFavorites?: () => void;
  onNavigateComunidad?: () => void;
  onNavigateExams?: () => void;
  onNavigateCheatsheets?: () => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  onSelectUnit,
  onSelectExercise,
  onNavigateMaterias,
  onNavigateFavorites,
  onNavigateComunidad,
  onNavigateExams,
  onNavigateCheatsheets,
}) => {
  const [activeFilter, setActiveFilter] = useState<'semana' | 'curso' | 'pendientes' | 'recomendados'>('semana');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-10 pb-20 transition-colors duration-200">
      
      {/* 1. Header & Hero (Figma Spec: Frame 16:20833 y 16:20948) */}
      <section className="space-y-4">
        {/* Top Breadcrumb & Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              MI ESPACIO DE ESTUDIO
            </span>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <span className="text-xs text-slate-500 dark:text-neutral-400">
              Panel Personal del Alumno
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>SINCRONIZADO CON SIU GUARANÍ</span>
          </div>
        </div>

        {/* Welcome Greeting & Subtitle */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Buen día, Nicolás. Seguimos con AM II.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 max-w-3xl mt-2 leading-relaxed">
            Tu progreso, próximas entregas y actividad académica, ordenados para retomar sin perder contexto ni demostraciones a mitad de camino.
          </p>
        </div>
      </section>

      {/* 2. Search & Filters Bar */}
      <section className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-md space-y-3">
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar en tu cursada, apuntes guardados o ejercicios en progreso..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto text-xs font-bold">
            <button
              onClick={() => setActiveFilter('semana')}
              className={`px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                activeFilter === 'semana'
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
              }`}
            >
              Esta semana
            </button>
            <button
              onClick={() => setActiveFilter('curso')}
              className={`px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                activeFilter === 'curso'
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
              }`}
            >
              En curso
            </button>
            <button
              onClick={() => setActiveFilter('pendientes')}
              className={`px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                activeFilter === 'pendientes'
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
              }`}
            >
              Pendientes
            </button>
            <button
              onClick={() => setActiveFilter('recomendados')}
              className={`px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                activeFilter === 'recomendados'
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
              }`}
            >
              Recomendados
            </button>
          </div>
        </div>
      </section>

      {/* 3. Metrics Strip (Figma Spec: 16:20870 y 16:20985) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Racha */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
            <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
              HÁBITO DE ESTUDIO
            </span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-500 mt-1">
            12 días
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
            racha activa consecutiva
          </div>
        </div>

        {/* Avance AM II */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
            <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
              CURSADA ACTIVA
            </span>
            <BookOpen className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0066cc] dark:text-amber-400 mt-1">
            68%
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
            avance en Análisis II
          </div>
        </div>

        {/* Consultas pendientes */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
            <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
              COMUNIDAD DOCENTE
            </span>
            <MessageSquare className="w-4 h-4 text-purple-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            4
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
            consultas con respuesta
          </div>
        </div>

        {/* Tiempo semanal */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-neutral-400">
            <span className="text-[10px] font-mono uppercase font-bold tracking-wider">
              TIEMPO DE DEDICACIÓN
            </span>
            <Clock className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
            7,4 h
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium">
            registradas esta semana
          </div>
        </div>
      </section>

      {/* 4. Main Workspace Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Navigation: Accesos Rápidos */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Accesos Rápidos</span>
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-1.5 text-xs">
              <button
                className="w-full text-left px-3 py-2 rounded-xl bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold transition-colors cursor-pointer"
              >
                Continuar estudiando
              </button>
              <button
                onClick={() => onNavigateMaterias && onNavigateMaterias()}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Mis materias
              </button>
              <button
                onClick={() => onNavigateFavorites && onNavigateFavorites()}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Favoritos y guardados
              </button>
              <button
                onClick={() => onNavigateComunidad && onNavigateComunidad()}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Crear consulta docente
              </button>
              <button
                onClick={() => onNavigateExams && onNavigateExams()}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Ver exámenes resueltos
              </button>
              <button
                onClick={() => onNavigateCheatsheets && onNavigateCheatsheets()}
                className="w-full text-left px-3 py-2 rounded-xl text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              >
                Abrir formularios PDF
              </button>
            </div>
          </div>
        </div>

        {/* Central Main List: Continuar Estudiando (Colspan 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-neutral-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Continuar estudiando
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-neutral-400 font-semibold">
              ORDEN: RELEVANCIA ⌄
            </span>
          </div>

          <div className="space-y-4">
            {/* Item 1: Última Sesión */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border-2 border-[#0066cc]/40 dark:border-amber-400/40 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-amber-400 dark:border-neutral-700">
                  ÚLTIMA SESIÓN
                </span>
                <span className="text-[10px] font-mono font-bold uppercase text-slate-500 dark:text-neutral-400">
                  3 DE 5 PASOS
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Ejercicio 14 · Cálculo de flujo y circulación
                </h3>
                <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
                  AM II · Guía 4 · retomás en Paso 03: Justificación de hipótesis de Stokes
                </p>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 text-center font-mono text-xs text-[#0066cc] dark:text-amber-300">
                <KaTeXMath math="\oint_C \vec{F} \cdot d\vec{r} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n} \, dS" />
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-neutral-800/60">
                <span className="text-xs text-slate-500">Última edición hace 2 horas</span>
                <button
                  onClick={() => onSelectExercise && onSelectExercise('optica', 'optica-01')}
                  className="px-4 py-1.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Reanudar Paso 03</span>
                </button>
              </div>
            </div>

            {/* Item 2: Materia AM II */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200 dark:bg-neutral-800 dark:text-purple-400 dark:border-neutral-700">
                  MATERIA
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  68% COMPLETO
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Análisis Matemático II
                </h3>
                <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
                  Cátedra Méndez · próximo tema: Superficies y Teorema de Gauss (Guía 4)
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
                <div className="bg-[#0066cc] dark:bg-amber-500 h-full rounded-full w-[68%]" />
              </div>

              <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
                <span>Examen Parcial en 18 días</span>
                <button
                  onClick={() => onNavigateMaterias && onNavigateMaterias()}
                  className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <span>Abrir Programa</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Item 3: Materia Física I */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs hover:shadow-md transition-all space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-amber-400 dark:border-neutral-700">
                  MATERIA
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
                  100% UNIDAD 0 & 1
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Física I (Mecánica y Óptica)
                </h3>
                <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
                  Cátedra Roitman UTN FRBA · 47 ejercicios resueltos con simulación 1:1
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-100 dark:bg-neutral-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full w-[100%]" />
              </div>

              <div className="flex items-center justify-between pt-1 text-xs text-slate-500">
                <span>47 de 47 problemas oficiales listos</span>
                <button
                  onClick={() => onSelectUnit && onSelectUnit('optica')}
                  className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <span>Practicar con Simuladores</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Item 4: Recomendación docente */}
            <div className="p-5 rounded-2xl bg-amber-50/60 dark:bg-[#191510] border border-amber-200 dark:border-amber-500/30 shadow-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-neutral-800 dark:text-amber-400">
                  RECOMENDACIÓN PARA VOS
                </span>
                <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                  Lectura estimada: 12 min
                </span>
              </div>

              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Repasá orientación de superficies antes del parcial
              </h4>
              <p className="text-xs text-slate-600 dark:text-neutral-300 leading-relaxed">
                El 78% de los desaprobados en el 2° parcial comete errores al elegir la normal exterior en superficies abiertas.
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Actividad Reciente & Referencia */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
              ACTIVIDAD RECIENTE
            </h4>
            <div className="space-y-3 text-xs">
              <div className="pb-2 border-b border-slate-100 dark:border-neutral-800">
                <div className="font-semibold text-slate-800 dark:text-neutral-200">
                  Respondieron tu duda
                </div>
                <div className="text-slate-400 mt-0.5">hace 8 min · Ing. Marcos V.</div>
              </div>
              <div className="pb-2 border-b border-slate-100 dark:border-neutral-800">
                <div className="font-semibold text-slate-800 dark:text-neutral-200">
                  Guía 4 sincronizada
                </div>
                <div className="text-slate-400 mt-0.5">hace 3 h · 28 ejercicios</div>
              </div>
              <div>
                <div className="font-semibold text-slate-800 dark:text-neutral-200">
                  Objetivo semanal
                </div>
                <div className="text-slate-400 mt-0.5">4 de 5 sesiones completadas</div>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50 dark:bg-[#171411] border border-blue-200 dark:border-amber-500/30 shadow-xs space-y-3">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              REFERENCIA ACADÉMICA
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Paso actual: elegir D con ∂D = C
            </h4>
            <p className="text-xs text-slate-600 dark:text-neutral-300 leading-relaxed">
              Tus notas manuscritas y el progreso del paso a paso se encuentran guardados y sincronizados en la nube.
            </p>
            <button
              onClick={() => onSelectExercise && onSelectExercise('optica', 'optica-01')}
              className="w-full py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs transition-colors shadow-xs"
            >
              Continuar Ejercicio
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
export default StudentDashboardView;
