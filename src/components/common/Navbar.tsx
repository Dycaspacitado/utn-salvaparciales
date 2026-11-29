import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Sun,
  Moon,
  Bell,
  FileUp,
  User,
  GraduationCap,
  FileCheck2,
  Bookmark,
  LogIn,
  UserPlus,
  ChevronDown,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { AppView } from '@/App';

interface NavbarProps {
  currentUnitId?: string;
  activeView?: AppView;
  onNavigateHome: () => void;
  onNavigateUnit: (unitId: string) => void;
  onOpenSearch: () => void;
  onNavigateMaterias?: () => void;
  onNavigateComunidad?: () => void;
  onNavigateGuides?: (subjectId?: string) => void;
  onNavigateExams?: () => void;
  onNavigateCheatsheets?: () => void;
  onNavigateDashboard?: () => void;
  onNavigateCatedraMaterial?: () => void;
  onNavigateFavorites?: () => void;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
  onOpenUserProfile?: () => void;
  onOpenUploadGuide?: () => void;
  onOpenPublicationReview?: () => void;
  onOpenNotifications?: () => void;
  unreadNotificationsCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateHome,
  onNavigateUnit,
  onOpenSearch,
  onNavigateMaterias,
  onNavigateComunidad,
  onNavigateGuides,
  onNavigateExams,
  onNavigateCheatsheets,
  onNavigateDashboard,
  onNavigateCatedraMaterial,
  onNavigateFavorites,
  onOpenLogin,
  onOpenRegister,
  onOpenUserProfile,
  onOpenUploadGuide,
  onOpenPublicationReview,
  onOpenNotifications,
  unreadNotificationsCount = 3,
  activeView = 'home',
}) => {
  const { theme, toggleTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedSubjectFilter, setSelectedSubjectFilter] = useState('Todas las materias');
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubjectFilterClick = (subj: string) => {
    setSelectedSubjectFilter(subj);
    if (subj === 'Física I') {
      onNavigateUnit('optica');
    } else if (subj === 'Análisis Matemático I & II') {
      if (onNavigateGuides) {
        onNavigateGuides('am1');
      } else {
        window.location.hash = '#/guias/am1';
      }
    } else if (subj === 'Todas las materias') {
      onNavigateHome();
    } else if (onNavigateMaterias) {
      onNavigateMaterias();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full overflow-x-clip bg-white dark:bg-[#1d1b19] border-b border-slate-200 dark:border-neutral-800 transition-colors shadow-xs">
      {/* 1. Main Navbar Row (Figma Spec 1:3051 y 1:5517) */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3 xl:gap-4">
        
        {/* Brand Logo (Exact Figma Style) */}
        <div
          onClick={onNavigateHome}
          className="flex items-center gap-3 cursor-pointer select-none shrink-0 group"
        >
          <div className="w-8 h-8 rounded-lg bg-[#0066cc] dark:bg-amber-500 flex items-center justify-center text-white dark:text-neutral-950 font-black text-sm shadow-sm">
            SP
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-slate-900 dark:text-[#e7e1de]">
              SALVAPARCIALES
            </span>
            <span className="hidden sm:block text-[8px] sm:text-[9px] font-bold tracking-widest uppercase text-[#0066cc] dark:text-[#ffc174] mt-0.5">
              GUÍAS UNIVERSITARIAS RESUELTAS
            </span>
          </div>
        </div>

        {/* Global Search Bar with Ctrl K (Exact Figma Style) */}
        <div className="flex-1 min-w-0 max-w-xs md:max-w-sm lg:max-w-md mx-1 sm:mx-2">
          <button
            onClick={onOpenSearch}
            className="w-full min-w-0 flex items-center justify-between px-2.5 sm:px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-[#100e0c] border border-slate-200 dark:border-neutral-800 text-slate-500 dark:text-[#a08e7a] hover:border-slate-300 dark:hover:border-neutral-700 transition-all text-xs sm:text-sm cursor-pointer"
            title="Buscar temas, teoremas, guías... (Ctrl + K)"
          >
            <div className="flex items-center gap-2 min-w-0 truncate">
              <Search className="w-4 h-4 text-slate-400 dark:text-[#a08e7a] shrink-0" />
              <span className="truncate">Buscar temas, teoremas, guías...</span>
            </div>
            <kbd className="hidden sm:inline-flex items-center text-[10px] font-mono font-medium px-1.5 py-0.5 bg-white dark:bg-[#2c2a27] text-slate-500 dark:text-[#d8c3ad] rounded border border-slate-200 dark:border-neutral-700 shrink-0">
              Ctrl K
            </kbd>
          </button>
        </div>

        {/* Navigation Links (Figma Spec) */}
        <nav className="hidden xl:flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-[#d8c3ad] shrink-0 whitespace-nowrap">
          <button
            onClick={onNavigateHome}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeView === 'home'
                ? 'text-[#0066cc] dark:text-[#ffc174] font-bold bg-blue-50 dark:bg-amber-500/10'
                : 'hover:text-[#0066cc] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800'
            }`}
          >
            Inicio
          </button>
          <button
            onClick={() => (onNavigateMaterias ? onNavigateMaterias() : onNavigateHome())}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeView === 'materias'
                ? 'text-[#0066cc] dark:text-[#ffc174] font-bold bg-blue-50 dark:bg-amber-500/10'
                : 'hover:text-[#0066cc] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800'
            }`}
          >
            Materias
          </button>
          <button
            onClick={() => (onNavigateGuides ? onNavigateGuides() : onNavigateUnit('optica'))}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeView === 'guides'
                ? 'text-[#0066cc] dark:text-[#ffc174] font-bold bg-blue-50 dark:bg-amber-500/10'
                : 'hover:text-[#0066cc] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800'
            }`}
          >
            Guías
          </button>
          <button
            onClick={() => (onNavigateComunidad ? onNavigateComunidad() : onNavigateHome())}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeView === 'comunidad'
                ? 'text-[#0066cc] dark:text-[#ffc174] font-bold bg-blue-50 dark:bg-amber-500/10'
                : 'hover:text-[#0066cc] dark:hover:text-white hover:bg-slate-50 dark:hover:bg-neutral-800'
            }`}
          >
            Comunidad & Dudas
          </button>
        </nav>

        {/* Right Actions: Subir Guía, Notifications, Profile, Theme */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Upload Button */}
          <button
            onClick={onOpenUploadGuide}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all shadow-xs bg-black hover:bg-neutral-800 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-neutral-950 active:scale-95 cursor-pointer whitespace-nowrap"
          >
            <FileUp className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden 2xl:inline">Subir Guía / Enunciado</span>
            <span className="2xl:hidden">Subir Guía</span>
          </button>

          {/* Notifications Button */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#211f1d] text-slate-600 dark:text-[#d8c3ad] hover:text-[#0066cc] dark:hover:text-amber-400 transition-all cursor-pointer"
            title="Centro de Notificaciones"
          >
            <Bell className="w-4 h-4" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 dark:bg-amber-500" />
            )}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg border border-slate-200 dark:border-neutral-800 bg-slate-50 dark:bg-[#211f1d] text-slate-600 dark:text-[#d8c3ad] hover:text-[#0066cc] dark:hover:text-amber-400 transition-all cursor-pointer"
            title={theme === 'dark' ? 'Modo Claro' : 'Modo Oscuro'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-800" />}
          </button>

          {/* User Profile Pill (Nicolás G. • FIUBA / UTN) with Dropdown */}
          <div className="relative" ref={userMenuRef}>
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-neutral-800 cursor-pointer group text-left"
            >
              <div className="w-8 h-8 rounded-full bg-[#0066cc] dark:bg-amber-500 flex items-center justify-center text-xs font-bold text-white dark:text-neutral-950">
                NG
              </div>
              <div className="hidden xl:flex flex-col leading-tight whitespace-nowrap">
                <span className="text-xs font-bold text-slate-900 dark:text-[#e7e1de] group-hover:text-[#0066cc] dark:group-hover:text-[#ffc174] transition-colors flex items-center gap-1">
                  Nicolás G.
                  <ChevronDown className="w-3 h-3 text-slate-400" />
                </span>
                <span className="text-[10px] text-slate-400 dark:text-[#a08e7a]">
                  FIUBA / UTN
                </span>
              </div>
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-60 rounded-xl bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-neutral-800 shadow-xl p-2 z-50 text-xs space-y-1">
                <div className="px-3 py-2 border-b border-slate-100 dark:border-neutral-800 mb-1">
                  <div className="font-bold text-slate-900 dark:text-slate-100">Nicolás González</div>
                  <div className="text-[10px] text-slate-400">@nicog_fiuba · FIUBA / UTN</div>
                </div>

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    if (onOpenUserProfile) onOpenUserProfile();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-800 font-semibold cursor-pointer"
                >
                  <User className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
                  <span>Mi Perfil Académico</span>
                </button>

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    if (onNavigateDashboard) onNavigateDashboard();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-800 font-semibold cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
                  <span>Mi Espacio (Dashboard)</span>
                </button>

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    if (onOpenPublicationReview) onOpenPublicationReview();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-800 font-semibold cursor-pointer"
                >
                  <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>Estado de Publicaciones</span>
                </button>

                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    if (onNavigateFavorites) onNavigateFavorites();
                  }}
                  className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-800 font-semibold cursor-pointer"
                >
                  <Bookmark className="w-4 h-4 text-amber-500" />
                  <span>Favoritos y Guardados</span>
                </button>

                <div className="pt-1 border-t border-slate-100 dark:border-neutral-800">
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      if (onOpenLogin) onOpenLogin();
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-lg flex items-center gap-2 text-slate-500 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Cambiar de Cuenta</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowUserMenu(false);
                      if (onOpenRegister) onOpenRegister();
                    }}
                    className="w-full text-left px-3 py-1.5 rounded-lg flex items-center gap-2 text-slate-500 dark:text-neutral-400 hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Crear Nuevo Usuario</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Sub-Bar Navigation & Quick Subject Filter Chips (Figma Spec 1:3051) */}
      <div className="border-t border-slate-200/80 dark:border-neutral-800/80 bg-slate-50/60 dark:bg-[#151311] px-4 sm:px-6 lg:px-8 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto no-scrollbar [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* Quick Category Nav Links */}
          <div className="flex items-center gap-2 text-[11px] sm:text-xs shrink-0 whitespace-nowrap">
            <button
              onClick={() => (onNavigateGuides ? onNavigateGuides() : onNavigateUnit('optica'))}
              className={`hover:text-[#0066cc] dark:hover:text-[#ffc174] transition-colors cursor-pointer ${
                activeView === 'guides' ? 'font-bold text-[#0066cc] dark:text-[#ffc174]' : 'text-slate-600 dark:text-neutral-400'
              }`}
            >
              Catálogo de Guías
            </button>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <button
              onClick={() => onNavigateUnit('cinematica')}
              className={`hover:text-[#0066cc] dark:hover:text-[#ffc174] transition-colors cursor-pointer ${
                activeView === 'exercise' ? 'font-bold text-[#0066cc] dark:text-[#ffc174]' : 'text-slate-600 dark:text-neutral-400'
              }`}
            >
              Visor de Ejercicio
            </button>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <button
              onClick={() => (onNavigateExams ? onNavigateExams() : onNavigateHome())}
              className={`hover:text-[#0066cc] dark:hover:text-[#ffc174] transition-colors cursor-pointer ${
                activeView === 'examenes' ? 'font-bold text-[#0066cc] dark:text-[#ffc174]' : 'text-slate-600 dark:text-neutral-400'
              }`}
            >
              Exámenes y Parciales
            </button>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <button
              onClick={() => (onNavigateCheatsheets ? onNavigateCheatsheets() : onNavigateHome())}
              className={`hover:text-[#0066cc] dark:hover:text-[#ffc174] transition-colors cursor-pointer ${
                activeView === 'formulas' ? 'font-bold text-[#0066cc] dark:text-[#ffc174]' : 'text-slate-600 dark:text-neutral-400'
              }`}
            >
              Fórmulas & Cheatsheets
            </button>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <button
              onClick={() => (onNavigateComunidad ? onNavigateComunidad() : onNavigateHome())}
              className={`hover:text-[#0066cc] dark:hover:text-[#ffc174] transition-colors cursor-pointer ${
                activeView === 'comunidad' ? 'font-bold text-[#0066cc] dark:text-[#ffc174]' : 'text-slate-600 dark:text-neutral-400'
              }`}
            >
              Comunidad de Dudas
            </button>
          </div>

          {/* Subject Filter Chips (Figma Spec 1:3094) */}
          <div className="hidden 2xl:flex items-center gap-1.5 text-xs shrink-0">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500 mr-1">
              FILTRO:
            </span>
            {[
              'Todas las materias',
              'Análisis Matemático I & II',
              'Física I',
              'Álgebra Lineal',
              'Química General',
              'Física II',
            ].map((subj) => (
              <button
                key={subj}
                onClick={() => handleSubjectFilterClick(subj)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                  selectedSubjectFilter === subj
                    ? 'bg-[#e5eeff] text-[#0066cc] font-bold dark:bg-amber-500/20 dark:text-[#ffc174]'
                    : 'text-slate-600 dark:text-neutral-400 hover:bg-slate-200/50 dark:hover:bg-neutral-800'
                }`}
              >
                {subj}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
