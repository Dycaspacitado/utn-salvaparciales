import React, { useState } from 'react';
import {
  Bookmark,
  Search,
  Filter,
  CheckCircle2,
  Trash2,
  FolderPlus,
  ArrowRight,
  SlidersHorizontal,
  Cloud,
  FileText,
  Star,
  Layers,
  Folder,
  Eye,
  Plus,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface FavoritesViewProps {
  onSelectUnit?: (unitId: string) => void;
  onSelectExercise?: (unitId: string, exerciseId: string) => void;
  onNavigateHome?: () => void;
}

interface FavoriteItem {
  id: string;
  type: 'guia' | 'ejercicio' | 'formula' | 'parcial';
  collection: string;
  title: string;
  subtitle: string;
  formulaLatex: string;
  savedDate: string;
  unitLink?: { unitId: string; exerciseId?: string };
}

const FAVORITES_DATA: FavoriteItem[] = [
  {
    id: 'fav-1',
    type: 'guia',
    collection: 'Parcial AM II',
    title: 'Guía 4 · Integrales Múltiples y Teorema de Stokes',
    subtitle: 'AM II · FIUBA · 30 ejercicios desarrollados',
    formulaLatex: '\\oint_C \\vec{F} \\cdot d\\vec{r} = \\iint_S (\\nabla \\times \\vec{F}) \\cdot \\hat{n} \\, dS',
    savedDate: 'Guardado ayer',
  },
  {
    id: 'fav-2',
    type: 'ejercicio',
    collection: 'Para revisar',
    title: 'Flujo sobre un paraboloide elíptico',
    subtitle: 'Ejercicio 14 · Cálculo de divergencia y flujo saliente',
    formulaLatex: 'z = 4 - x^2 - y^2 \\quad (z \\ge 0)',
    savedDate: 'Guardado hace 2 días',
    unitLink: { unitId: 'optica', exerciseId: 'optica-01' },
  },
  {
    id: 'fav-3',
    type: 'formula',
    collection: 'Fórmulas clave',
    title: 'Tabla canónica de rotacional, divergencia y laplaciano',
    subtitle: 'Cálculo vectorial · 12 identidades diferenciales',
    formulaLatex: '\\nabla \\cdot \\vec{F} \\quad | \\quad \\nabla \\times \\vec{F} \\quad | \\quad \\nabla^2 f',
    savedDate: 'Guardado el lunes',
  },
  {
    id: 'fav-4',
    type: 'parcial',
    collection: 'Parcial AM II',
    title: '2.º parcial AM II · Tema B · 2025',
    subtitle: 'UTN FRBA · resuelto · 90 min de evaluación',
    formulaLatex: '5 \\text{ problemas} \\cdot 100 \\text{ puntos}',
    savedDate: 'Guardado la semana pasada',
  },
  {
    id: 'fav-5',
    type: 'guia',
    collection: 'Final Física I',
    title: 'Guía 0: Óptica Geométrica y Espejos Esféricos',
    subtitle: 'Física I · UTN FRBA · 16 ejercicios con simulador 1:1',
    formulaLatex: '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F}',
    savedDate: 'Guardado hace 3 días',
    unitLink: { unitId: 'optica' },
  },
  {
    id: 'fav-6',
    type: 'ejercicio',
    collection: 'Final Física I',
    title: 'Tiro Parabólico con Ángulos Complementarios',
    subtitle: 'Problema 19 · Cinemática UTN FRBA (Flechas complementarias)',
    formulaLatex: 'X = \\frac{v_0^2 \\sin(2\\alpha)}{g} = 240\\text{ m}',
    savedDate: 'Guardado hoy',
    unitLink: { unitId: 'cinematica', exerciseId: 'cinematica-19' },
  },
];

export const FavoritesView: React.FC<FavoritesViewProps> = ({
  onSelectUnit,
  onSelectExercise,
  onNavigateHome,
}) => {
  const [activeTypeFilter, setActiveTypeFilter] = useState<'todo' | 'guia' | 'ejercicio' | 'formula' | 'parcial'>('todo');
  const [selectedCollection, setSelectedCollection] = useState<string>('todas');
  const [searchTerm, setSearchTerm] = useState('');
  const [items, setItems] = useState<FavoriteItem[]>(FAVORITES_DATA);

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = activeTypeFilter === 'todo' || item.type === activeTypeFilter;
    const matchesColl = selectedCollection === 'todas' || item.collection === selectedCollection;
    return matchesSearch && matchesType && matchesColl;
  });

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <div className="space-y-10 pb-20 transition-colors duration-200">
      
      {/* 1. Header & Hero (Figma Spec: Frame 16:21063 y 16:21186) */}
      <section className="space-y-4">
        {/* Top Breadcrumb & Status Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              BIBLIOTECA PERSONAL SINCRONIZADA
            </span>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <span className="text-xs text-slate-500 dark:text-neutral-400">
              28 Elementos Guardados
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>SINCRONIZACIÓN EN TIEMPO REAL</span>
          </div>
        </div>

        {/* Main Title */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Favoritos y Guardados
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 max-w-3xl mt-2 leading-relaxed">
            Organizá guías, ejercicios clave y fórmulas para repasar antes de parciales y finales desde cualquier dispositivo.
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
              placeholder="Buscar en tus elementos guardados..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            {[
              { id: 'todo', label: 'Todo' },
              { id: 'guia', label: 'Guías' },
              { id: 'ejercicio', label: 'Ejercicios' },
              { id: 'formula', label: 'Fórmulas' },
              { id: 'parcial', label: 'Parciales' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveTypeFilter(f.id as any)}
                className={`px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  activeTypeFilter === f.id
                    ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                    : 'bg-slate-50 dark:bg-[#0d0f12] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Metrics Strip (Figma Spec: 16:21102 y 16:21225) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            {items.length}
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            elementos guardados
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0066cc] dark:text-amber-400">
            4
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            colecciones temáticas
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            12
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            guías y ejercicios resueltos
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            7
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            fórmulas de cátedra
          </div>
        </div>
      </section>

      {/* 4. Main Workspace Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Sidebar: Colecciones */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Colecciones
              </h3>
              <Folder className="w-4 h-4 text-slate-400" />
            </div>

            <div className="space-y-1.5 text-xs">
              <button
                onClick={() => setSelectedCollection('todas')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCollection === 'todas'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Todas las colecciones</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  {items.length}
                </span>
              </button>

              <button
                onClick={() => setSelectedCollection('Parcial AM II')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCollection === 'Parcial AM II'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Parcial AM II</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  8
                </span>
              </button>

              <button
                onClick={() => setSelectedCollection('Final Física I')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCollection === 'Final Física I'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Final Física I</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  6
                </span>
              </button>

              <button
                onClick={() => setSelectedCollection('Fórmulas clave')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCollection === 'Fórmulas clave'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Fórmulas clave</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  7
                </span>
              </button>

              <button
                onClick={() => setSelectedCollection('Para revisar')}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl transition-colors cursor-pointer ${
                  selectedCollection === 'Para revisar'
                    ? 'bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 font-bold'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800'
                }`}
              >
                <span>Para revisar</span>
                <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800">
                  7
                </span>
              </button>
            </div>

            <button
              onClick={() => {
                const name = prompt('Nombre de la nueva colección temática:');
                if (name) alert(`Colección "${name}" creada con éxito.`);
              }}
              className="w-full py-2 rounded-xl border border-dashed border-slate-300 dark:border-neutral-700 text-slate-600 dark:text-neutral-400 text-xs font-bold hover:border-[#0066cc] dark:hover:border-amber-500 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Nueva Colección</span>
            </button>
          </div>
        </div>

        {/* Central Saved Items List (Colspan 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-neutral-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Elementos guardados ({filteredItems.length})
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-neutral-400 font-semibold">
              ORDEN: RELEVANCIA ⌄
            </span>
          </div>

          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs hover:shadow-md hover:border-[#0066cc]/40 dark:hover:border-amber-500/40 transition-all space-y-3"
              >
                {/* Metadatos superiores */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#0066cc] border border-blue-200 dark:bg-neutral-800 dark:text-amber-400 dark:border-neutral-700 uppercase">
                      {item.type}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-neutral-400">
                      {item.collection} · {item.savedDate}
                    </span>
                  </div>

                  <button
                    onClick={() => handleRemove(item.id)}
                    className="p-1 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                    title="Quitar de guardados"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Title */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                {/* Formula Snippet */}
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 text-center font-mono text-xs text-[#0066cc] dark:text-amber-300 overflow-x-auto">
                  <KaTeXMath math={item.formulaLatex} />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100 dark:border-neutral-800/60">
                  {item.unitLink && onSelectExercise && item.unitLink.exerciseId ? (
                    <button
                      onClick={() => onSelectExercise(item.unitLink!.unitId, item.unitLink!.exerciseId!)}
                      className="px-3.5 py-1.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>Abrir Ejercicio</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : item.unitLink && onSelectUnit ? (
                    <button
                      onClick={() => onSelectUnit(item.unitLink!.unitId)}
                      className="px-3.5 py-1.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <span>Abrir Guía</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => alert(`Visualizando ${item.title}...`)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-800 dark:text-neutral-200 font-semibold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Ver Detalles</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 flex items-center justify-between text-xs text-slate-600 dark:text-neutral-400">
            <span>Mostrando {filteredItems.length} elementos verificados</span>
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

        {/* Right Sidebar: Organización & Cloud */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
              ORGANIZACIÓN
            </h4>
            <div className="space-y-2 text-xs text-slate-600 dark:text-neutral-300">
              <div className="flex items-center justify-between">
                <span>Seleccionar varios</span>
                <input type="checkbox" className="rounded" />
              </div>
              <div className="flex items-center justify-between">
                <span>Disponible sin conexión</span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">Activo</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Modo de visualización</span>
                <span className="font-semibold">Compacto</span>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-blue-50 dark:bg-[#171411] border border-blue-200 dark:border-amber-500/30 shadow-xs space-y-3">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              REFERENCIA ACADÉMICA
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              ☁ 28/28 elementos sincronizados
            </h4>
            <p className="text-xs text-slate-600 dark:text-neutral-300 leading-relaxed">
              Última copia de respaldo realizada hoy 18:42. Todos tus enunciados y fórmulas guardadas están respaldados en tu perfil de estudiante.
            </p>
            <button
              onClick={() => alert('Sincronización manual forzada con éxito.')}
              className="w-full py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs transition-colors shadow-xs"
            >
              Forzar Sincronización
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
export default FavoritesView;
