import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Bookmark,
  Sparkles,
  ShieldCheck,
  BookOpen,
  ArrowRight,
  SlidersHorizontal,
  Upload,
  UserCheck,
  Star,
  Check,
  AlertTriangle,
  FolderOpen,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface CatedraMaterialViewProps {
  onSelectUnit?: (unitId: string) => void;
  onNavigateHome?: () => void;
}

export const CatedraMaterialView: React.FC<CatedraMaterialViewProps> = ({
  onSelectUnit,
  onNavigateHome,
}) => {
  const [activeTab, setActiveTab] = useState<'general' | 'resumenes' | 'parciales' | 'ejercicios' | 'guias' | 'comunidad'>('general');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<'am2' | 'fis1'>('am2');
  const [showUploadModal, setShowUploadModal] = useState(false);

  return (
    <div className="space-y-10 pb-20 transition-colors duration-200">
      
      {/* 1. Cabecera Académica Oficial (Figma Spec: 16:22996 y 16:23483) */}
      <section className="space-y-4">
        {/* Breadcrumb / Department Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-slate-500 dark:text-neutral-400">
            <span>UBA · FACULTAD DE INGENIERÍA · DEPARTAMENTO DE MATEMÁTICA</span>
            <span>•</span>
            <span className="text-[#0066cc] dark:text-amber-400">CÓD. 61.08 / FÍSICA 82.01</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Verificado Cátedra
            </span>
            <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 hidden sm:inline">
              ÚLTIMA CURADURÍA: 01 OCT 2026
            </span>
          </div>
        </div>

        {/* Title, Subject Switcher & Description */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
              Material de la Cátedra
            </h1>
            <p className="text-base sm:text-lg font-bold text-[#0066cc] dark:text-amber-400 mt-1">
              {selectedSubject === 'am2'
                ? 'Análisis Matemático II · FIUBA · Cátedra Méndez'
                : 'Física I (Mecánica y Ondas) · UTN FRBA · Cátedra Roitman'}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-3xl mt-2 leading-relaxed">
              Centro académico para encontrar, comparar y organizar resúmenes oficiales, parciales, guías y ejercicios resueltos del programa vigente con trazabilidad docente.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSelectedSubject(selectedSubject === 'am2' ? 'fis1' : 'am2')}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-neutral-800 text-xs font-bold text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-neutral-700 transition-colors"
            >
              Cambiar a {selectedSubject === 'am2' ? 'Física I (UTN)' : 'Análisis II (FIUBA)'}
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Subir documento</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Navigation Content Tabs */}
      <section className="border-b border-slate-200 dark:border-neutral-800 pb-1">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          {[
            { id: 'general', label: 'Vista general' },
            { id: 'resumenes', label: 'Resúmenes' },
            { id: 'parciales', label: 'Parciales y finales' },
            { id: 'ejercicios', label: 'Ejercicios resueltos' },
            { id: 'guias', label: 'Guías y recursos' },
            { id: 'comunidad', label: 'Enviados por la comunidad' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-xs'
                  : 'bg-slate-50 dark:bg-[#15181e] text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Metrics Strip (Figma Spec: 16:23043 y 16:23530) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            142
          </div>
          <div className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-0.5">
            documentos disponibles
          </div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
            +12 este cuatrimestre
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0066cc] dark:text-amber-400">
            86
          </div>
          <div className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-0.5">
            recursos verificados
          </div>
          <div className="text-[10px] text-slate-400 dark:text-neutral-500 font-medium">
            61% del repositorio
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            21.740
          </div>
          <div className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-0.5">
            descargas acumuladas
          </div>
          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
            +18% en 30 días
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            326
          </div>
          <div className="text-xs font-bold text-slate-700 dark:text-neutral-300 mt-0.5">
            estudiantes activos
          </div>
          <div className="text-[10px] text-slate-400 dark:text-neutral-500 font-medium">
            última actividad: hoy
          </div>
        </div>
      </section>

      {/* 4. Recurso Recomendado de la Semana (Hero Feature Card - Figma Spec 16:23060) */}
      <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-50/80 via-white to-slate-50 dark:from-[#171411] dark:via-[#15181e] dark:to-[#0f0e0c] border border-blue-200 dark:border-amber-500/30 shadow-md">
        <div className="flex flex-col lg:flex-row items-center gap-6">
          {/* Document Thumbnail Preview */}
          <div className="w-full sm:w-48 h-60 rounded-2xl bg-white dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 p-4 shadow-sm flex flex-col justify-between shrink-0 font-mono">
            <div className="flex justify-between text-[10px] text-slate-400 border-b pb-1">
              <span>61.08 · AM II</span>
              <span>p. 18</span>
            </div>
            <div className="space-y-2 py-4">
              <div className="h-1.5 bg-slate-200 dark:bg-neutral-800 rounded w-full" />
              <div className="h-1.5 bg-slate-200 dark:bg-neutral-800 rounded w-4/5" />
              <div className="p-2 rounded bg-blue-50 dark:bg-neutral-900 text-center text-[11px] text-[#0066cc] dark:text-amber-400 border border-blue-200 dark:border-neutral-800 my-2">
                <KaTeXMath math="\oint \vec{F}\cdot d\vec{r} = \iint (\nabla \times \vec{F}) \cdot \hat{n}\,dS" />
              </div>
              <div className="h-1.5 bg-slate-200 dark:bg-neutral-800 rounded w-full" />
              <div className="h-1.5 bg-slate-200 dark:bg-neutral-800 rounded w-2/3" />
            </div>
            <div className="text-[9px] text-center text-slate-400">
              PDF OFICIAL HOMOLOGADO
            </div>
          </div>

          {/* Info & Content */}
          <div className="space-y-3 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-[10px] font-bold uppercase">
                Recomendado esta semana
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold">
                ✓ Verificado por Cátedra
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                ACTUALIZADO · 01 OCT 2026
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              Guía 6 resuelta — Superficies paramétricas, flujo y Teorema de Stokes
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-300 leading-relaxed">
              Resolución oficial comentada con orientación inducida de la curva frontera, comprobación analítica por integral de línea y una sección especial de errores frecuentes de parcial.
            </p>

            <div className="text-[11px] font-mono text-slate-500 dark:text-neutral-400">
              EJERCICIOS RESUELTOS · UNIDAD 3 · 2026 · 56 PÁGS. · PDF + LATEX · 8,4 MB
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-200/60 dark:border-neutral-800">
              <div className="text-xs text-slate-500 flex items-center gap-2">
                <span className="text-amber-500 font-bold">★ 5,0</span>
                <span>• 4.621 descargas</span>
                <span>• Ayudantes de Cátedra Méndez</span>
              </div>

              <div className="flex items-center gap-2">
                <button className="px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center gap-1 cursor-pointer">
                  <Bookmark className="w-3.5 h-3.5" />
                  <span>Guardar</span>
                </button>
                <button
                  onClick={() => alert('Descargando Guía 6 oficial resuelta...')}
                  className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-xs font-bold shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Descargar</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Biblioteca Organizada por Categorías */}
      <section className="space-y-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
            BIBLIOTECA ACADÉMICA · PROGRAMA HOMOLOGADO
          </span>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            Contenido Oficial o Verificado
          </h2>
          <p className="text-xs text-slate-500 dark:text-neutral-400">
            Documentos revisados por docentes, ayudantes o el equipo académico de SalvaParciales.
          </p>
        </div>

        {/* Categoria 1: Resúmenes */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-neutral-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Resúmenes Conceptuales
              </h3>
              <p className="text-xs text-slate-500">
                Síntesis teóricas para repasar por unidad temática
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-[#0066cc] dark:text-amber-400">
              18 DOCUMENTOS DISPONIBLES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0066cc] dark:bg-neutral-800 dark:text-amber-400 font-bold">
                  RESUMEN
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  ✓ Verificado
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Resumen integral de Cálculo Vectorial
              </h4>
              <p className="text-xs text-slate-500">
                Unidad 3 · Green, Gauss y Stokes · 42 páginas · PDF
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
                <span>★ 4.9 · 2.184 descargas</span>
                <button
                  onClick={() => alert('Descargando resumen integral de Cálculo Vectorial...')}
                  className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Descargar
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-blue-50 text-[#0066cc] dark:bg-neutral-800 dark:text-amber-400 font-bold">
                  RESUMEN
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  ✓ Verificado
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Ecuaciones diferenciales: métodos y criterios
              </h4>
              <p className="text-xs text-slate-500">
                Unidad 4 · EDO de 1.º y 2.º orden · 28 páginas · PDF
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
                <span>★ 4.8 · 1.376 descargas</span>
                <button
                  onClick={() => alert('Descargando métodos de EDO...')}
                  className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Descargar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Categoria 2: Parciales y Finales */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-neutral-800">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Parciales y Finales Oficiales
              </h3>
              <p className="text-xs text-slate-500">
                Enunciados, resoluciones completas y rúbricas de corrección
              </p>
            </div>
            <span className="text-[10px] font-mono font-bold text-[#0066cc] dark:text-amber-400">
              38 DOCUMENTOS DISPONIBLES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 dark:bg-neutral-800 dark:text-purple-400 font-bold">
                  PARCIAL
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  ✓ Verificado
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                1.er parcial · Tema B · 1C 2026
              </h4>
              <p className="text-xs text-slate-500">
                Unidades 1–2 · resolución completa · 90 min · 8 páginas
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
                <span>Fuente oficial · ★ 4.9 · 3.042 descargas</span>
                <button
                  onClick={() => alert('Descargando 1.er parcial 2026...')}
                  className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Descargar
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 dark:bg-neutral-800 dark:text-purple-400 font-bold">
                  FINAL
                </span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  ✓ Verificado
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Final integrador · Diciembre 2025
              </h4>
              <p className="text-xs text-slate-500">
                Programa completo · criterios de aprobación · 12 páginas
              </p>
              <div className="flex items-center justify-between pt-2 text-xs text-slate-400">
                <span>Secretaría Académica · ★ 4.7</span>
                <button
                  onClick={() => alert('Descargando final integrador...')}
                  className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" /> Descargar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sección: Enviados por la Comunidad (Figma Spec 16:23378) */}
      <section className="p-6 sm:p-8 rounded-3xl bg-blue-50/50 dark:bg-[#121418] border border-blue-200 dark:border-neutral-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              REPOSITORIO ABIERTO · COLABORACIÓN ESTUDIANTIL
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Enviados por la Comunidad
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-2xl mt-1">
              Estudiantes pueden compartir sus propios apuntes, parciales y documentos. Cada aporte conserva su autoría y muestra con claridad si está en revisión o si ya fue verificado académicamente.
            </p>
          </div>

          <button
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs shrink-0 flex items-center gap-1.5"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Subir Documento</span>
          </button>
        </div>

        {/* 4 Pautas de Calidad */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200/80 dark:border-neutral-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Privacidad
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Quitá padrones, firmas, notas y cualquier dato personal.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200/80 dark:border-neutral-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Autoría
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Compartí material propio o con autorización y citá fuentes.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200/80 dark:border-neutral-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Calidad
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Subí archivos nítidos, ordenados y con materia y año.
            </p>
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200/80 dark:border-neutral-800">
            <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-500" /> Revisión Académica
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              Todo aporte pasa por controles automáticos y docentes.
            </p>
          </div>
        </div>

        {/* Listado de Aportes Comunitarios */}
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-amber-500/20 text-[#0066cc] dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                SM
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Mapa conceptual de integrales de superficie
                </h4>
                <p className="text-xs text-slate-500">
                  Sofía Mora · estudiante FIUBA · 30 sep 2026 · Unidad 3
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                En revisión
              </span>
              <button
                onClick={() => alert('Visualizando mapa conceptual...')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-neutral-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-neutral-700"
              >
                Ver
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-100 dark:bg-amber-500/20 text-[#0066cc] dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                FS
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  Parcial 2 resuelto con comentarios de errores típicos
                </h4>
                <p className="text-xs text-slate-500">
                  Federico S. · estudiante FIUBA · 27 sep 2026 · Tema C
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
                Aporte comunitario
              </span>
              <button
                onClick={() => alert('Visualizando parcial 2 resuelto...')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-neutral-800 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-neutral-700"
              >
                Ver
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
export default CatedraMaterialView;
