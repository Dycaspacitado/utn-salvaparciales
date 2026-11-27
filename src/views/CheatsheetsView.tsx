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
  Share2,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface CheatsheetsViewProps {
  onSelectUnit?: (unitId: string) => void;
  onNavigateHome?: () => void;
}

interface CheatsheetItem {
  id: string;
  title: string;
  subject: string;
  unit: string;
  formulaCount: number;
  format: string;
  statusText: string;
  formulaLatex: string;
  category: 'analisis' | 'fisica' | 'algebra' | 'probabilidad' | 'quimica';
  pageCount: number;
  downloadsCount: number;
  rating: number;
  unitId?: string;
  isSaved?: boolean;
}

const CHEATSHEETS_DATA: CheatsheetItem[] = [
  {
    id: 'cs-am2-vectorial',
    title: 'Cálculo Vectorial y Teoremas Integrales',
    subject: 'Análisis Matemático II',
    unit: 'Unidad 3',
    formulaCount: 18,
    format: 'PDF · A4',
    statusText: '12 EJERCICIOS',
    formulaLatex: '\\nabla \\cdot \\vec{F} \\quad \\nabla \\times \\vec{F} \\quad \\oint_C \\vec{F} \\cdot d\\vec{r} = \\iint_S (\\nabla \\times \\vec{F}) \\cdot d\\vec{S}',
    category: 'analisis',
    pageCount: 4,
    downloadsCount: 3820,
    rating: 4.9,
  },
  {
    id: 'cs-am2-multiples',
    title: 'Integrales Múltiples y Cambios de Variable',
    subject: 'Análisis Matemático II',
    unit: 'Unidad 1',
    formulaCount: 22,
    format: 'PDF · A4',
    statusText: 'DESCARGAR',
    formulaLatex: '\\iiint_V f \\, dV = \\iiint_D f |J_\\Phi| \\, du \\, dv \\, dw',
    category: 'analisis',
    pageCount: 3,
    downloadsCount: 2940,
    rating: 4.8,
  },
  {
    id: 'cs-fis1-optica',
    title: 'Óptica Geométrica, Reflexión y Refracción',
    subject: 'Física I (UTN FRBA)',
    unit: 'Unidad 0',
    formulaCount: 16,
    format: 'PDF · A4',
    statusText: '16 EJERCICIOS',
    formulaLatex: '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F}, \\quad n_1 \\sin i = n_2 \\sin r, \\quad d = \\frac{e}{\\cos r} \\sin(i - r)',
    category: 'fisica',
    pageCount: 3,
    downloadsCount: 4120,
    rating: 5.0,
    unitId: 'optica',
    isSaved: true,
  },
  {
    id: 'cs-fis1-mecanica',
    title: 'Mecánica Clásica, Trabajo y Dinámica Rotacional',
    subject: 'Física I (UTN FRBA)',
    unit: 'Unidad 4',
    formulaCount: 31,
    format: 'PDF · A4',
    statusText: 'GUARDADO',
    formulaLatex: '\\Sigma \\vec{F} = m\\vec{a}, \\quad \\vec{L} = \\vec{r} \\times \\vec{p}, \\quad \\sum \\vec{M}_F^{\\text{eje}} = I_{\\text{eje}} \\vec{\\gamma}',
    category: 'fisica',
    pageCount: 6,
    downloadsCount: 3950,
    rating: 4.9,
    unitId: 'cinematica',
    isSaved: true,
  },
  {
    id: 'cs-fis1-cinematica',
    title: 'Cinemática Vectorial, Balística y Movimiento Relativo',
    subject: 'Física I (UTN FRBA)',
    unit: 'Unidad 1',
    formulaCount: 28,
    format: 'PDF · A4',
    statusText: '31 EJERCICIOS',
    formulaLatex: '\\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2} \\vec{a} t^2, \\quad \\rho = \\frac{v^2}{a_n}, \\quad \\vec{v}_{\\text{rel}} = \\vec{v}_A - \\vec{v}_B',
    category: 'fisica',
    pageCount: 4,
    downloadsCount: 4890,
    rating: 5.0,
    unitId: 'cinematica',
  },
  {
    id: 'cs-alg2-matricial',
    title: 'Álgebra Matricial, Diagonalización y Gram-Schmidt',
    subject: 'Álgebra Lineal',
    unit: 'Unidad 2',
    formulaCount: 26,
    format: 'PDF · A4',
    statusText: '9 EJERCICIOS',
    formulaLatex: 'A = P D P^{-1}, \\quad \\det(A - \\lambda I) = 0, \\quad \\vec{u}_k = \\vec{v}_k - \\sum \\operatorname{proj}',
    category: 'algebra',
    pageCount: 4,
    downloadsCount: 2610,
    rating: 4.8,
  },
];

export const CheatsheetsView: React.FC<CheatsheetsViewProps> = ({
  onSelectUnit,
  onNavigateHome,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [downloadModalItem, setDownloadModalItem] = useState<CheatsheetItem | null>(null);

  const filteredCheatsheets = CHEATSHEETS_DATA.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.formulaLatex.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'todas' || item.category === selectedCategory;
    const matchesSaved = !showSavedOnly || item.isSaved;
    return matchesSearch && matchesCategory && matchesSaved;
  });

  return (
    <div className="space-y-10 pb-20 transition-colors duration-200">
      
      {/* 1. Header & Hero (Figma Spec: 16:22257 y 16:22380) */}
      <section className="space-y-4">
        {/* Top Breadcrumb & Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              BIBLIOTECA ISO 80000-2
            </span>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <span className="text-xs text-slate-500 dark:text-neutral-400">
              Prontuarios Oficiales de Cátedra
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>CONTENIDO VERIFICADO</span>
          </div>
        </div>

        {/* Main Title */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Fórmulas & Cheatsheets
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 max-w-3xl mt-2 leading-relaxed">
            Resúmenes compactos en alta resolución, notación formal verificada y ejercicios vinculados listos para imprimir o consultar en el aula.
          </p>
        </div>
      </section>

      {/* 2. Search & Filters Bar */}
      <section className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-md space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar fórmula, variable, teorema o símbolo (ej. Stokes, Gauss, Descartes, Newton)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <button
              onClick={() => {
                setSelectedCategory('todas');
                setShowSavedOnly(false);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                selectedCategory === 'todas' && !showSavedOnly
                  ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
              }`}
            >
              Todas
            </button>

            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setShowSavedOnly(false);
              }}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300"
            >
              <option value="todas">Materia: Todas</option>
              <option value="fisica">Física I (100% UTN)</option>
              <option value="analisis">Análisis Matemático</option>
              <option value="algebra">Álgebra Lineal</option>
            </select>

            <button
              onClick={() => setShowSavedOnly(!showSavedOnly)}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 ${
                showSavedOnly
                  ? 'bg-[#0066cc] text-white dark:bg-amber-500 dark:text-slate-950'
                  : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Guardadas</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Metrics Strip (Figma Spec: 16:22296 y 16:22419) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            186
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            formularios curados
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0066cc] dark:text-amber-400">
            34
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            materias cubiertas
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            4,8
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            valoración docente
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            12k
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            descargas / mes
          </div>
        </div>
      </section>

      {/* 4. Main Workspace Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Sidebar: Biblioteca por materia */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Biblioteca por Materia</span>
              <BookOpen className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="space-y-1.5 text-xs">
              <button
                onClick={() => setSelectedCategory('analisis')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCategory === 'analisis'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Análisis Matemático</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  48
                </span>
              </button>

              <button
                onClick={() => setSelectedCategory('fisica')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCategory === 'fisica'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Física I (Mecánica & Óptica)</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  42
                </span>
              </button>

              <button
                onClick={() => setSelectedCategory('algebra')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCategory === 'algebra'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Álgebra y Geometría</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  36
                </span>
              </button>

              <button
                onClick={() => setSelectedCategory('probabilidad')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCategory === 'probabilidad'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Probabilidad & Estadística</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  24
                </span>
              </button>

              <button
                onClick={() => setShowSavedOnly(true)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  showSavedOnly
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span className="flex items-center gap-1.5">
                  <Bookmark className="w-3.5 h-3.5 text-amber-500" />
                  Mis Guardados
                </span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  7
                </span>
              </button>
            </div>

            <button
              onClick={() => {
                setSelectedCategory('todas');
                setShowSavedOnly(false);
                setSearchTerm('');
              }}
              className="w-full py-2 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-700 dark:text-neutral-300 text-xs font-bold transition-colors cursor-pointer"
            >
              Limpiar / Reestablecer
            </button>
          </div>
        </div>

        {/* Central Cheatsheet Cards (Colspan 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-neutral-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Cheatsheets destacados ({filteredCheatsheets.length})
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-neutral-400 font-semibold">
              ORDEN: RELEVANCIA ⌄
            </span>
          </div>

          <div className="space-y-4">
            {filteredCheatsheets.map((cs) => (
              <div
                key={cs.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs hover:shadow-md hover:border-[#0066cc]/40 dark:hover:border-amber-500/40 transition-all space-y-3"
              >
                {/* Metadatos superiores */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-amber-400 dark:border-neutral-700">
                      {cs.format}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-neutral-400">
                      {cs.subject} · {cs.unit} · {cs.formulaCount} fórmulas
                    </span>
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase text-slate-400 dark:text-neutral-500">
                    {cs.pageCount} PÁGS · ★ {cs.rating}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {cs.title}
                  </h3>
                </div>

                {/* Formula Highlight */}
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 text-center font-mono text-xs text-[#0066cc] dark:text-amber-300 overflow-x-auto">
                  <KaTeXMath math={cs.formulaLatex} />
                </div>

                {/* Actions Row */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-neutral-800/60">
                  <div className="text-xs text-slate-500 dark:text-neutral-400">
                    {cs.downloadsCount} descargas acumuladas
                  </div>

                  <div className="flex items-center gap-2">
                    {cs.unitId && onSelectUnit ? (
                      <button
                        onClick={() => onSelectUnit(cs.unitId!)}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-200 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Ver Ejercicios</span>
                      </button>
                    ) : null}

                    <button
                      onClick={() => setDownloadModalItem(cs)}
                      className="px-3.5 py-1.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Descargar PDF</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 flex items-center justify-between text-xs text-slate-600 dark:text-neutral-400">
            <span>Mostrando {filteredCheatsheets.length} formularios verificados</span>
            <div className="flex items-center gap-1">
              <button className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-neutral-800">
                Anterior
              </button>
              <button className="w-7 h-7 rounded-lg bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold flex items-center justify-center">
                1
              </button>
              <button className="w-7 h-7 rounded-lg border border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center justify-center">
                2
              </button>
              <button className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-neutral-800">
                Siguiente
              </button>
            </div>
          </div>
        </div>

        {/* Right Reference Sidebar */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-blue-50 dark:bg-[#171411] border border-blue-200 dark:border-amber-500/30 shadow-xs space-y-3">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              REFERENCIA ACADÉMICA
            </div>
            <div className="bg-white dark:bg-[#15181e] p-3 rounded-xl border border-blue-200 dark:border-neutral-800 text-center font-mono text-xs text-slate-800 dark:text-amber-300">
              <KaTeXMath math="\oint_{\partial S} \vec{F} \cdot d\vec{r} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n} \, dS" />
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
              Teoremas Integrales & Formulario Oficial Cátedra
            </h4>
            <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
              Formularios homologados que cumplen con la notación formal ISO 80000-2 y son admitidos legalmente en mesas de examen.
            </p>
            <button
              onClick={() => setDownloadModalItem(CHEATSHEETS_DATA[0])}
              className="w-full py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Descargar PDF</span>
            </button>
          </div>
        </div>
      </section>

      {/* Download Confirmation Modal */}
      {downloadModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-2xl p-6 space-y-5 text-slate-900 dark:text-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-amber-500/15 border border-blue-200 dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-500">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold">{downloadModalItem.title}</h3>
                <p className="text-xs text-slate-500 dark:text-neutral-400">
                  {downloadModalItem.subject} · {downloadModalItem.format}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Formato:</span>
                <span className="font-bold">PDF Vectorial Listo para Imprimir A4</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Fórmulas:</span>
                <span className="font-bold">{downloadModalItem.formulaCount} canónicas</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Norma:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">ISO 80000-2</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDownloadModalItem(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-neutral-400 dark:hover:text-white"
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  alert(`Generando PDF de ${downloadModalItem.title}... Descarga simulada completada.`);
                  setDownloadModalItem(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-md"
              >
                Confirmar Descarga
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
export default CheatsheetsView;
