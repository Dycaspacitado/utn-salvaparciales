import React, { useState, useMemo } from 'react';
import { AcademicMetaBar } from '@/components/subjects/AcademicMetaBar';
import { SubjectsHeroHeader } from '@/components/subjects/SubjectsHeroHeader';
import { ActiveCoursesSpotlight } from '@/components/subjects/ActiveCoursesSpotlight';
import { SubjectFiltersToolbar } from '@/components/subjects/SubjectFiltersToolbar';
import { SubjectCard } from '@/components/subjects/SubjectCard';
import { TransversalResourcesBanner } from '@/components/subjects/TransversalResourcesBanner';
import { SUBJECTS_DATA } from '@/data/subjects';

export interface SubjectsViewProps {
  onSelectSubject: (subjectId: string) => void;
  onNavigateHome: () => void;
}

export const SubjectsView: React.FC<SubjectsViewProps> = ({
  onSelectSubject,
  onNavigateHome,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCycle, setSelectedCycle] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');

  // Filter & Sort logic
  const filteredSubjects = useMemo(() => {
    return SUBJECTS_DATA.filter((subject) => {
      // 1. Text search
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = subject.name.toLowerCase().includes(query);
        const matchesCode = subject.code.toLowerCase().includes(query) || subject.displayCode.toLowerCase().includes(query);
        const matchesCatedra = subject.catedra.toLowerCase().includes(query);
        const matchesDesc = subject.description.toLowerCase().includes(query);
        const matchesFormula = subject.formulaLabel.toLowerCase().includes(query);
        if (!matchesName && !matchesCode && !matchesCatedra && !matchesDesc && !matchesFormula) {
          return false;
        }
      }

      // 2. Curricular cycle filter
      if (selectedCycle !== 'all') {
        if (subject.careerGroup !== selectedCycle) {
          return false;
        }
      }

      // 3. Category department filter
      if (selectedCategory !== 'all') {
        if (subject.department !== selectedCategory) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'progress') {
        return b.solvedPercentage - a.solvedPercentage;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'code') {
        return a.code.localeCompare(b.code);
      }
      // 'relevance' (default: completed/featured first, then progress)
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.solvedPercentage - a.solvedPercentage;
    });
  }, [searchTerm, selectedCycle, selectedCategory, sortBy]);

  return (
    <div className="space-y-4 pb-16 transition-colors duration-200">
      {/* 1. Academic Meta & Breadcrumb Bar */}
      <AcademicMetaBar onNavigateHome={onNavigateHome} />

      {/* 2. Main Hero Header & Summary Stats */}
      <SubjectsHeroHeader />

      {/* 3. Section: Tus Materias en Cursada Activa (1° Cuatrimestre 2024) */}
      <ActiveCoursesSpotlight onSelectSubject={onSelectSubject} />

      {/* 4. Section: Todas las Materias Disponibles */}
      <section className="mt-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Todas las Materias Disponibles
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-neutral-400 mt-0.5">
              Accedé a guías de trabajos prácticos completas con resoluciones paso a paso y demostraciones formales.
            </p>
          </div>
        </div>

        {/* Filters Toolbar */}
        <SubjectFiltersToolbar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCycle={selectedCycle}
          onCycleChange={setSelectedCycle}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          totalFilteredCount={filteredSubjects.length}
        />

        {/* 4-Column Grid of Subject Cards */}
        {filteredSubjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredSubjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onSelectSubject={onSelectSubject}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-[#1c1917] rounded-2xl border border-slate-200 dark:border-neutral-800 p-8">
            <p className="text-base font-semibold text-slate-700 dark:text-neutral-300">
              No se encontraron materias con los filtros seleccionados
            </p>
            <p className="text-xs text-slate-500 dark:text-neutral-400 mt-1">
              Probá modificando la búsqueda o seleccionando "Todas las carreras".
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCycle('all');
                setSelectedCategory('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#0066cc] dark:bg-amber-500 text-white dark:text-neutral-950 text-xs font-bold shadow-xs hover:opacity-90 transition-opacity"
            >
              Restablecer filtros
            </button>
          </div>
        )}
      </section>

      {/* 5. Transversal Academic Tools & Resources Footer Banner */}
      <TransversalResourcesBanner />
    </div>
  );
};
export default SubjectsView;
