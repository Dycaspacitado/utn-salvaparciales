import React, { useState, useMemo } from 'react';
import { CommunityHero } from '@/components/community/CommunityHero';
import { CommunityFiltersBar } from '@/components/community/CommunityFiltersBar';
import { CommunityQuestionCard } from '@/components/community/CommunityQuestionCard';
import { CommunitySidebar } from '@/components/community/CommunitySidebar';
import { NewQuestionModal } from '@/components/community/NewQuestionModal';
import { INITIAL_COMMUNITY_QUESTIONS } from '@/data/communityQuestions';
import {
  CommunityQuestion,
  CommunitySubject,
  CommunityStatusFilter,
  CommunityAnswer,
} from '@/types/community';
import { MessageSquareDashed, RefreshCw } from 'lucide-react';

interface CommunityViewProps {
  onSelectExercise?: ((exerciseId: string) => void) | ((unitId: string, exerciseId: string) => void);
  onNavigateHome?: () => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({
  onSelectExercise,
  onNavigateHome,
}) => {
  const [questions, setQuestions] = useState<CommunityQuestion[]>(INITIAL_COMMUNITY_QUESTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<CommunitySubject>('Todas las materias');
  const [selectedStatus, setSelectedStatus] = useState<CommunityStatusFilter>('Todas');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Selector de ejercicio adaptable a ambas firmas de función
  const handleSelectExercise = (unitId: string, exerciseId: string) => {
    if (!onSelectExercise) return;
    if (onSelectExercise.length >= 2) {
      (onSelectExercise as (u: string, e: string) => void)(unitId, exerciseId);
    } else {
      (onSelectExercise as (e: string) => void)(exerciseId);
    }
  };

  // Votación interactiva de la pregunta (upvote / downvote con persistencia en el estado)
  const handleVoteQuestion = (questionId: string, direction: 'up' | 'down') => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;

        let newVotes = q.votes;
        let newUserVote: 'up' | 'down' | null = direction;

        if (q.userVote === direction) {
          // Deshacer el voto
          newVotes = direction === 'up' ? newVotes - 1 : newVotes + 1;
          newUserVote = null;
        } else if (q.userVote === null || q.userVote === undefined) {
          // Voto nuevo
          newVotes = direction === 'up' ? newVotes + 1 : newVotes - 1;
        } else {
          // Cambio de up a down o viceversa (+2 o -2)
          newVotes = direction === 'up' ? newVotes + 2 : newVotes - 2;
        }

        return { ...q, votes: newVotes, userVote: newUserVote };
      })
    );
  };

  // Votación de respuesta dentro del hilo
  const handleVoteAnswer = (questionId: string, answerId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        return {
          ...q,
          answers: q.answers.map((ans) =>
            ans.id === answerId ? { ...ans, votes: ans.votes + 1 } : ans
          ),
        };
      })
    );
  };

  // Publicar respuesta rápida al hilo de la consulta
  const handleAddAnswer = (questionId: string, text: string) => {
    const newAnswer: CommunityAnswer = {
      id: `ans-${Date.now()}`,
      author: 'Nicolás G.',
      authorRole: 'Estudiante · UTN FRBA',
      university: 'UTN FRBA',
      avatarText: 'NG',
      timeAgo: 'Recién',
      content: text,
      votes: 1,
      isAccepted: false,
      isTeacher: false,
    };

    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== questionId) return q;
        return {
          ...q,
          answers: [...q.answers, newAnswer],
          answersCount: q.answers.length + 1,
        };
      })
    );
  };

  // Crear una nueva consulta académica
  const handleCreateQuestion = (
    newQ: Omit<CommunityQuestion, 'id' | 'votes' | 'viewsCount' | 'timeAgo' | 'answers' | 'answersCount'>
  ) => {
    const created: CommunityQuestion = {
      ...newQ,
      id: `q-${Date.now()}`,
      votes: 1,
      viewsCount: 1,
      timeAgo: 'Recién',
      answersCount: 0,
      answers: [],
    };

    setQuestions((prev) => [created, ...prev]);
  };

  // Filtrado y búsqueda
  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      // 1. Filtro por materia
      if (selectedSubject !== 'Todas las materias' && q.subject !== selectedSubject) {
        return false;
      }

      // 2. Filtro por estado
      if (selectedStatus === 'Respondidas por Docente') {
        const hasTeacher =
          q.status === 'verified_teacher' ||
          q.status === 'catedra_reply' ||
          q.answers.some((a) => a.isTeacher);
        if (!hasTeacher) return false;
      } else if (selectedStatus === 'En Debate') {
        const inDebate = q.status === 'in_debate' || q.answers.length <= 1;
        if (!inDebate) return false;
      } else if (selectedStatus === 'Con Solución Validada') {
        const isValidated =
          q.status === 'solved' ||
          q.statusBadge === 'Con Solución Validada' ||
          q.answers.some((a) => a.isAccepted);
        if (!isValidated) return false;
      }

      // 3. Filtro por término de búsqueda
      if (searchQuery.trim()) {
        const term = searchQuery.toLowerCase().trim();
        const inTitle = q.title.toLowerCase().includes(term);
        const inContent = q.content.toLowerCase().includes(term);
        const inAuthor = q.author.toLowerCase().includes(term);
        const inUniversity = q.university.toLowerCase().includes(term);
        const inAttempt = q.myAttempt?.toLowerCase().includes(term);
        const inFormula = q.mainFormula?.toLowerCase().includes(term);
        const inTags = q.tags.some((t) => t.toLowerCase().includes(term));

        if (!inTitle && !inContent && !inAuthor && !inUniversity && !inAttempt && !inFormula && !inTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (selectedStatus === 'Más Votadas') {
        return b.votes - a.votes;
      }
      return 0; // Conserva orden por defecto
    });
  }, [questions, selectedSubject, selectedStatus, searchQuery]);

  return (
    <div className="space-y-8 pb-16 transition-colors duration-200">
      
      {/* 1. Header Hero con Breadcrumb y Métricas */}
      <CommunityHero
        onOpenNewQuestion={() => setIsModalOpen(true)}
        onNavigateHome={onNavigateHome}
        activeQuestionsCount={questions.length}
      />

      {/* 2. Barra de Búsqueda y Filtros de Estado y Materia */}
      <CommunityFiltersBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedSubject={selectedSubject}
        onSubjectChange={setSelectedSubject}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        totalFilteredCount={filteredQuestions.length}
      />

      {/* 3. Contenido Principal: Feed de Consultas + Panel Lateral */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Columna Izquierda: Feed de Consultas */}
        <div className="lg:col-span-8 space-y-6">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((q) => (
              <CommunityQuestionCard
                key={q.id}
                question={q}
                onVoteQuestion={handleVoteQuestion}
                onVoteAnswer={handleVoteAnswer}
                onAddAnswer={handleAddAnswer}
                onSelectExercise={handleSelectExercise}
              />
            ))
          ) : (
            /* Estado Vacío de Búsqueda */
            <div className="rounded-3xl p-10 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 mx-auto flex items-center justify-center">
                <MessageSquareDashed className="w-7 h-7" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                No se encontraron consultas con los filtros seleccionados
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-neutral-400 max-w-md mx-auto">
                Probá buscando por otro término, cambiando de materia o creando una nueva consulta para que la cátedra te responda.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedSubject('Todas las materias');
                    setSelectedStatus('Todas');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-700 dark:text-neutral-200"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Restablecer Filtros</span>
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 shadow-sm"
                >
                  + Crear Nueva Consulta
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Columna Derecha: Panel Lateral Académico */}
        <div className="lg:col-span-4">
          <CommunitySidebar
            onSelectSubjectFilter={(sub) => setSelectedSubject(sub)}
            selectedSubject={selectedSubject}
          />
        </div>
      </div>

      {/* 4. Modal para Crear Nueva Consulta */}
      <NewQuestionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateQuestion}
      />
    </div>
  );
};

export default CommunityView;
