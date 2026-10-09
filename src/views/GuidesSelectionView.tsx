import React, { useState, useMemo } from 'react';
import { getSubjectGuides } from '@/data/guidesData';
import { GuideTramo, GuideStatus } from '@/types/guide';
import { GuidesBreadcrumbBar } from '@/components/guides/GuidesBreadcrumbBar';
import { GuidesHeroHeader } from '@/components/guides/GuidesHeroHeader';
import { GuidesFilterBar } from '@/components/guides/GuidesFilterBar';
import { GuideCard } from '@/components/guides/GuideCard';
import { GuidesSupportResources } from '@/components/guides/GuidesSupportResources';
import { Clock, BookOpen, SearchX } from 'lucide-react';

export interface GuidesSelectionViewProps {
  subjectId?: string; // default 'fisica-1'
  onSelectUnit: (unitId: string) => void;
  onBackToSubjects: () => void;
}

export const GuidesSelectionView: React.FC<GuidesSelectionViewProps> = ({
  subjectId = 'fisica-1',
  onSelectUnit,
  onBackToSubjects,
}) => {
  const subjectData = useMemo(() => getSubjectGuides(subjectId), [subjectId]);

  // Estados de filtrado y orden
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTramo, setSelectedTramo] = useState<GuideTramo>('todas');
  const [selectedStatus, setSelectedStatus] = useState<'todas' | GuideStatus>('todas');
  const [sortOrder, setSortOrder] = useState<'cursada' | 'dificultad' | 'ejercicios'>('cursada');

  // Conteo de estados
  const inProgressCount = useMemo(
    () => subjectData.guides.filter((g) => g.status === 'en-curso').length,
    [subjectData]
  );
  const completedCount = useMemo(
    () => subjectData.guides.filter((g) => g.status === 'completada').length,
    [subjectData]
  );
  const pendingCount = useMemo(
    () => subjectData.guides.filter((g) => g.status === 'pendiente').length,
    [subjectData]
  );

  // Filtrado reactivo de guías
  const filteredGuides = useMemo(() => {
    let result = [...subjectData.guides];

    // Filtro por búsqueda
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (g) =>
          g.title.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.numberLabel.toLowerCase().includes(q) ||
          (g.formulaRawLabel && g.formulaRawLabel.toLowerCase().includes(q))
      );
    }

    // Filtro por Tramo
    if (selectedTramo !== 'todas') {
      result = result.filter((g) => g.tramo === selectedTramo);
    }

    // Filtro por Status
    if (selectedStatus !== 'todas') {
      result = result.filter((g) => g.status === selectedStatus);
    }

    // Orden
    if (sortOrder === 'dificultad') {
      const diffRank: Record<string, number> = {
        Examen: 4,
        Avanzada: 3,
        Intermedia: 2,
        Fundamental: 1,
      };
      result.sort((a, b) => (diffRank[b.category] || 0) - (diffRank[a.category] || 0));
    } else if (sortOrder === 'ejercicios') {
      result.sort((a, b) => b.totalExercises - a.totalExercises);
    } else {
      result.sort((a, b) => a.number - b.number);
    }

    return result;
  }, [subjectData, searchQuery, selectedTramo, selectedStatus, sortOrder]);

  return (
    <div className="space-y-8 pb-16 transition-colors duration-200">
      {/* 1. Breadcrumbs Superiores & Academic Status Bar */}
      <GuidesBreadcrumbBar
        subjectName={subjectData.name}
        onBackToSubjects={onBackToSubjects}
      />

      {/* 2. Header de Materia (Hero de Cátedra + Widget de Progreso) */}
      <GuidesHeroHeader subject={subjectData} />

      {/* 3. Barra de Filtros de Guías */}
      <GuidesFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedTramo={selectedTramo}
        onTramoChange={setSelectedTramo}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
        totalGuidesCount={subjectData.guides.length}
        inProgressCount={inProgressCount}
        completedCount={completedCount}
        pendingCount={pendingCount}
        totalExercisesCount={subjectData.totalExercises}
      />

      {/* 4. Catálogo Oficial: Grilla de Guías Prácticas */}
      <section className="space-y-6">
        {/* Encabezado del Catálogo (Figma Spec) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-2">
          <div>
            <div className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#0066cc] dark:text-amber-400">
              PROGRAMA OFICIAL HOMOLOGADO
            </div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Seleccioná la próxima guía práctica
            </h2>
          </div>

          <div className="text-xs text-slate-500 dark:text-neutral-400 flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5" />
            <span>Última sincronización con campus: hace 12 min</span>
          </div>
        </div>

        {/* Grilla de Guías */}
        {filteredGuides.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#1a1816] border border-slate-200/80 dark:border-neutral-800 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-neutral-800 text-slate-400 dark:text-neutral-500 mx-auto flex items-center justify-center">
              <SearchX className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-neutral-200">
              No se encontraron guías con los filtros seleccionados
            </h3>
            <p className="text-xs text-slate-500 dark:text-neutral-400 max-w-sm mx-auto">
              Probá restablecer la búsqueda o cambiar el tramo curricular para ver más unidades.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedTramo('todas');
                setSelectedStatus('todas');
              }}
              className="px-4 py-2 rounded-xl bg-[#0066cc] dark:bg-amber-500 text-white dark:text-slate-950 text-xs font-bold shadow-xs"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((guide) => (
              <GuideCard
                key={guide.id}
                guide={guide}
                onSelect={onSelectUnit}
              />
            ))}
          </div>
        )}
      </section>

      {/* 5. Recursos Transversales de Cátedra */}
      <GuidesSupportResources subjectName={subjectData.name} />
    </div>
  );
};

export default GuidesSelectionView;
