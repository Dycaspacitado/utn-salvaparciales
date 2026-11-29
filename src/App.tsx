import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Navbar } from '@/components/common/Navbar';
import { Footer } from '@/components/common/Footer';
import { HomeView } from '@/views/HomeView';

// Modales Universitarios Figma
import { LoginModal } from '@/components/auth/LoginModal';
import { RegisterModal } from '@/components/auth/RegisterModal';
import { ForgotPasswordModal } from '@/components/auth/ForgotPasswordModal';
import { UserProfileModal } from '@/components/profile/UserProfileModal';
import { UploadGuideModal } from '@/components/guides/UploadGuideModal';
import { PublicationReviewModal } from '@/components/guides/PublicationReviewModal';
import { NotificationsDrawer } from '@/components/notifications/NotificationsDrawer';

import { AppView } from '@/types/navigation';
import { UNITS } from '@/data/units';

// Vistas secundarias en chunks propios: la home no descarga ejercicios ni simulaciones.
const UnitView = lazy(() => import('@/views/UnitView').then((m) => ({ default: m.UnitView })));
const ExerciseDetailView = lazy(() => import('@/views/ExerciseDetailView').then((m) => ({ default: m.ExerciseDetailView })));
const CommunityView = lazy(() => import('@/views/CommunityView').then((m) => ({ default: m.CommunityView })));
const SubjectsView = lazy(() => import('@/views/SubjectsView').then((m) => ({ default: m.SubjectsView })));
const GuidesSelectionView = lazy(() => import('@/views/GuidesSelectionView').then((m) => ({ default: m.GuidesSelectionView })));
const ExamsView = lazy(() => import('@/views/ExamsView').then((m) => ({ default: m.ExamsView })));
const CheatsheetsView = lazy(() => import('@/views/CheatsheetsView').then((m) => ({ default: m.CheatsheetsView })));
const StudentDashboardView = lazy(() => import('@/views/StudentDashboardView').then((m) => ({ default: m.StudentDashboardView })));
const CatedraMaterialView = lazy(() => import('@/views/CatedraMaterialView').then((m) => ({ default: m.CatedraMaterialView })));
const FavoritesView = lazy(() => import('@/views/FavoritesView').then((m) => ({ default: m.FavoritesView })));
const SearchModal = lazy(() => import('@/components/common/SearchModal').then((m) => ({ default: m.SearchModal })));

export type { AppView };

export const App: React.FC = () => {
  const [route, setRoute] = useState<{
    view: AppView;
    unitId?: string;
    exerciseId?: string;
    subjectId?: string;
  }>({ view: 'home' });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Estados de apertura de modales y drawers universitarios
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);
  const [isUploadGuideOpen, setIsUploadGuideOpen] = useState(false);
  const [isPublicationReviewOpen, setIsPublicationReviewOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

  // Sincronización con el hash de la URL
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) {
        setRoute({ view: 'home' });
        return;
      }

      const parts = hash.split('/');
      const root = parts[0];

      if (root === 'comunidad') {
        setRoute({ view: 'comunidad' });
      } else if (root === 'materias' || root === 'subjects') {
        setRoute({ view: 'materias' });
      } else if (root === 'guias') {
        setRoute({ view: 'guides', subjectId: parts[1] || 'fisica-1' });
      } else if (root === 'examenes' || root === 'parciales') {
        setRoute({ view: 'examenes' });
      } else if (root === 'formulas' || root === 'cheatsheets') {
        setRoute({ view: 'formulas' });
      } else if (root === 'dashboard' || root === 'mi-espacio') {
        setRoute({ view: 'dashboard' });
      } else if (root === 'material-catedra' || root === 'materiales') {
        setRoute({ view: 'material-catedra' });
      } else if (root === 'favoritos' || root === 'guardados') {
        setRoute({ view: 'favoritos' });
      } else if (root === 'fisica1') {
        if (parts[1] === 'guias') {
          setRoute({ view: 'guides', subjectId: 'fisica-1' });
        } else if (parts[2]) {
          setRoute({ view: 'exercise', unitId: parts[1], exerciseId: parts[2] });
        } else if (parts[1]) {
          setRoute({ view: 'unit', unitId: parts[1] });
        } else {
          setRoute({ view: 'home' });
        }
      } else if (root === 'am1') {
        if (parts[1] === 'guias') {
          setRoute({ view: 'guides', subjectId: 'am1' });
        } else if (parts[2]) {
          setRoute({ view: 'exercise', unitId: parts[1], exerciseId: parts[2] });
        } else if (parts[1]) {
          setRoute({ view: 'unit', unitId: parts[1] });
        } else {
          setRoute({ view: 'guides', subjectId: 'am1' });
        }
      } else {
        setRoute({ view: 'home' });
      }
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const isAm1Unit = (unitId: string): boolean => {
    const found = UNITS.find((u) => u.id === unitId);
    return found ? found.subjectId === 'am1' : unitId.startsWith('am1-');
  };

  // Navegación con actualización de Hash
  const navigateHome = () => {
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateUnit = (unitId: string) => {
    const prefix = isAm1Unit(unitId) ? 'am1' : 'fisica1';
    window.location.hash = `#/${prefix}/${unitId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateExercise = (unitId: string, exerciseId: string) => {
    const prefix = isAm1Unit(unitId) ? 'am1' : 'fisica1';
    window.location.hash = `#/${prefix}/${unitId}/${exerciseId}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateComunidad = () => {
    window.location.hash = '#/comunidad';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateMaterias = () => {
    window.location.hash = '#/materias';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateGuides = (subjectId: string = 'fisica-1') => {
    const normalized =
      subjectId === 'analisis-matematico-1' || subjectId === 'am-1' ? 'am1' : subjectId;
    window.location.hash = `#/guias/${normalized}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateExams = () => {
    window.location.hash = '#/examenes';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateCheatsheets = () => {
    window.location.hash = '#/formulas';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateDashboard = () => {
    window.location.hash = '#/dashboard';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateCatedraMaterial = () => {
    window.location.hash = '#/material-catedra';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateFavorites = () => {
    window.location.hash = '#/favoritos';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Atajo de teclado global Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0d0f12] text-slate-900 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        currentUnitId={route.unitId}
        activeView={route.view}
        onNavigateHome={navigateHome}
        onNavigateUnit={navigateUnit}
        onNavigateComunidad={navigateComunidad}
        onNavigateMaterias={navigateMaterias}
        onNavigateGuides={(subjectId) => navigateGuides(subjectId || 'fisica-1')}
        onNavigateExams={navigateExams}
        onNavigateCheatsheets={navigateCheatsheets}
        onNavigateDashboard={navigateDashboard}
        onNavigateCatedraMaterial={navigateCatedraMaterial}
        onNavigateFavorites={navigateFavorites}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenRegister={() => setIsRegisterOpen(true)}
        onOpenUserProfile={() => setIsUserProfileOpen(true)}
        onOpenUploadGuide={() => setIsUploadGuideOpen(true)}
        onOpenPublicationReview={() => setIsPublicationReviewOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        unreadNotificationsCount={3}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Suspense fallback={<div className="py-24" aria-busy="true" />}>
        {route.view === 'home' && (
          <HomeView
            onSelectUnit={navigateUnit}
            onSelectExercise={navigateExercise}
            onNavigateComunidad={navigateComunidad}
            onNavigateMaterias={navigateMaterias}
            onNavigateGuides={navigateGuides}
            onNavigateExams={navigateExams}
            onNavigateCheatsheets={navigateCheatsheets}
            onNavigateDashboard={navigateDashboard}
            onNavigateCatedraMaterial={navigateCatedraMaterial}
            onNavigateFavorites={navigateFavorites}
          />
        )}

        {route.view === 'materias' && (
          <SubjectsView
            onSelectSubject={(subjectId) => {
              navigateGuides(subjectId === 'fisica1' ? 'fisica-1' : subjectId);
            }}
            onNavigateHome={navigateHome}
          />
        )}

        {route.view === 'guides' && (
          <GuidesSelectionView
            subjectId={route.subjectId || 'fisica-1'}
            onSelectUnit={navigateUnit}
            onBackToSubjects={navigateMaterias}
          />
        )}

        {route.view === 'examenes' && (
          <ExamsView
            onSelectExercise={navigateExercise}
            onNavigateHome={navigateHome}
            onNavigateGuides={navigateGuides}
          />
        )}

        {route.view === 'formulas' && (
          <CheatsheetsView
            onSelectUnit={navigateUnit}
            onNavigateHome={navigateHome}
          />
        )}

        {route.view === 'dashboard' && (
          <StudentDashboardView
            onSelectUnit={navigateUnit}
            onSelectExercise={navigateExercise}
            onNavigateMaterias={navigateMaterias}
            onNavigateFavorites={navigateFavorites}
            onNavigateComunidad={navigateComunidad}
            onNavigateExams={navigateExams}
            onNavigateCheatsheets={navigateCheatsheets}
          />
        )}

        {route.view === 'material-catedra' && (
          <CatedraMaterialView
            onSelectUnit={navigateUnit}
            onNavigateHome={navigateHome}
          />
        )}

        {route.view === 'favoritos' && (
          <FavoritesView
            onSelectUnit={navigateUnit}
            onSelectExercise={navigateExercise}
            onNavigateHome={navigateHome}
          />
        )}

        {route.view === 'unit' && route.unitId && (
          <UnitView
            unitId={route.unitId}
            onNavigateHome={navigateHome}
            onNavigateGuides={() => navigateGuides(isAm1Unit(route.unitId!) ? 'am1' : 'fisica-1')}
            onSelectExercise={navigateExercise}
          />
        )}

        {route.view === 'exercise' && route.unitId && route.exerciseId && (
          <ExerciseDetailView
            unitId={route.unitId}
            exerciseId={route.exerciseId}
            onNavigateHome={navigateHome}
            onNavigateUnit={navigateUnit}
            onSelectExercise={navigateExercise}
          />
        )}

        {route.view === 'comunidad' && (
          <CommunityView
            onSelectExercise={navigateExercise}
            onNavigateHome={navigateHome}
          />
        )}
        </Suspense>
      </main>

      <Footer />

      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal
            isOpen
            onClose={() => setIsSearchOpen(false)}
            onSelectExercise={navigateExercise}
          />
        </Suspense>
      )}

      {/* 1. Modal de Inicio de Sesión Universitario (1:2 / 1:135) */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onOpenRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
        onOpenForgotPassword={() => {
          setIsLoginOpen(false);
          setIsForgotPasswordOpen(true);
        }}
      />

      {/* 2. Modal de Registro Universitario (1:4533 / 1:7145) */}
      <RegisterModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
        onOpenLogin={() => {
          setIsRegisterOpen(false);
          setIsLoginOpen(true);
        }}
      />

      {/* 3. Modal de Recuperación de Contraseña (1:268 / 1:406) */}
      <ForgotPasswordModal
        isOpen={isForgotPasswordOpen}
        onClose={() => setIsForgotPasswordOpen(false)}
        onOpenLogin={() => {
          setIsForgotPasswordOpen(false);
          setIsLoginOpen(true);
        }}
      />

      {/* 4. Modal de Configuración y Perfil de Usuario (1:6661 / 1:2038) */}
      <UserProfileModal
        isOpen={isUserProfileOpen}
        onClose={() => setIsUserProfileOpen(false)}
        onOpenPublicationReview={() => {
          setIsUserProfileOpen(false);
          setIsPublicationReviewOpen(true);
        }}
      />

      {/* 5. Modal de Subir Guía o Enunciado (1:1282 / 1:1479) */}
      <UploadGuideModal
        isOpen={isUploadGuideOpen}
        onClose={() => setIsUploadGuideOpen(false)}
        onOpenPublicationReview={() => {
          setIsUploadGuideOpen(false);
          setIsPublicationReviewOpen(true);
        }}
      />

      {/* 6. Modal de Revisión y Estado de Publicación (1:1676 / 1:1857) */}
      <PublicationReviewModal
        isOpen={isPublicationReviewOpen}
        onClose={() => setIsPublicationReviewOpen(false)}
      />

      {/* 7. Drawer de Centro de Notificaciones (16:22503 / 16:22618) */}
      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onOpenPublicationReview={() => {
          setIsNotificationsOpen(false);
          setIsPublicationReviewOpen(true);
        }}
        onSelectExercise={(unitId, exerciseId) => {
          navigateExercise(unitId, exerciseId);
        }}
      />
    </div>
  );
};
export default App;
