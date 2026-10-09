import React, { useState } from 'react';
import {
  X,
  User,
  BookOpen,
  GraduationCap,
  Award,
  Bell,
  Sun,
  Moon,
  ShieldCheck,
  CheckCircle2,
  Trash2,
  Upload,
  Sparkles,
  Layers,
  Save,
  Plus,
  ExternalLink,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPublicationReview?: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  onOpenPublicationReview,
}) => {
  const { theme, setTheme } = useTheme();

  const [activeTab, setActiveTab] = useState<
    'personal' | 'subjects' | 'theme' | 'notifications' | 'reputation'
  >('personal');

  // Form states
  const [fullName, setFullName] = useState('Nicolás González');
  const [username, setUsername] = useState('nicog_fiuba');
  const [email, setEmail] = useState('ngonzalez@fi.uba.ar');
  const [bio, setBio] = useState(
    'Estudiante de Ingeniería en Informática (FIUBA) / Sistemas (UTN). Cursando AM2 y Física I en 1C 2024.'
  );
  const [university, setUniversity] = useState(
    'UTN FRBA · Universidad Tecnológica Nacional (Buenos Aires)'
  );
  const [studentId, setStudentId] = useState('104822');
  const [career, setCareer] = useState('Ingeniería en Sistemas de Información (Plan 2023)');
  const [avatarIndex, setAvatarIndex] = useState(0);

  // Active courses
  const [activeCourses, setActiveCourses] = useState([
    {
      id: 'am2',
      name: 'Análisis Matemático II',
      code: 'Cód. 61.08',
      catedra: 'Cátedra Menéndez · Comisión 03',
      schedule: 'Martes y Viernes 14:00 a 18:00 hs',
      icon: '∫dx',
      status: 'Activa',
    },
    {
      id: 'fisica1',
      name: 'Física I (Mecánica y Óptica)',
      code: 'Cód. 62.01',
      catedra: 'Cátedra Roitman · Comisión 12',
      schedule: 'Lunes y Jueves 18:00 a 22:00 hs',
      icon: 'F=ma',
      status: 'Activa',
    },
  ]);

  // Notifications
  const [notifyAnswers, setNotifyAnswers] = useState(true);
  const [notifyNewGuides, setNotifyNewGuides] = useState(true);
  const [notifyExamAlerts, setNotifyExamAlerts] = useState(true);

  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const academicAvatars = [
    { label: 'Nicolás G.', initial: 'NG', bg: 'bg-blue-600' },
    { label: 'Docente Tutora', initial: 'DT', bg: 'bg-emerald-600' },
    { label: 'Estudiante Exactas', initial: 'EX', bg: 'bg-amber-600' },
    { label: 'Profesor Adjunto', initial: 'PA', bg: 'bg-purple-600' },
  ];

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  const handleAddCourse = () => {
    const newCourse = {
      id: `course-${Date.now()}`,
      name: 'Álgebra y Geometría Analítica',
      code: 'Cód. 61.03',
      catedra: 'Cátedra Flaiban · Comisión 07',
      schedule: 'Miércoles y Sábados 08:00 a 12:00 hs',
      icon: 'det(A)',
      status: 'Activa',
    };
    setActiveCourses([...activeCourses, newCourse]);
  };

  const handleRemoveCourse = (id: string) => {
    setActiveCourses(activeCourses.filter((c) => c.id !== id));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-900/75 dark:bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl my-auto rounded-3xl overflow-hidden bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-2xl transition-all flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Institutional Header & Breadcrumb */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#241e18] flex items-center justify-between shrink-0 bg-slate-50/60 dark:bg-[#191512]">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 dark:text-neutral-400">Mi Cuenta</span>
            <span className="text-slate-400 dark:text-neutral-600">/</span>
            <span className="font-bold text-slate-900 dark:text-neutral-200">
              Configuración de Perfil
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-amber-950/40 text-[10px] font-bold text-blue-700 dark:text-amber-400 border border-blue-200/60 dark:border-amber-600/30 ml-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-amber-500" />
              ESTUDIANTE VERIFICADO · FIUBA / UTN
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-[#25201a] text-slate-500 dark:text-neutral-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: 2 Columns */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sidebar: Navigation & Academic Reputation (4 cols) */}
          <div className="lg:col-span-4 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#241e18] bg-slate-50/40 dark:bg-[#171411] space-y-5">
            {/* Nav Tabs */}
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase font-bold text-slate-400 dark:text-neutral-500 px-3 pb-1">
                Ajustes de Cuenta
              </div>

              <button
                onClick={() => setActiveTab('personal')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'personal'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#221c17]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <User className="w-4 h-4" />
                  <span>Información Personal</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('subjects')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'subjects'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#221c17]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-4 h-4" />
                  <span>Mis Materias y Cursadas</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md bg-white/20 dark:bg-black/20 text-[10px]">
                  {activeCourses.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('theme')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'theme'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#221c17]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sun className="w-4 h-4" />
                  <span>Tema Visual y Visualizador</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('notifications')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'notifications'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#221c17]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4" />
                  <span>Notificaciones y Avisos</span>
                </div>
              </button>

              <button
                onClick={() => setActiveTab('reputation')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === 'reputation'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#221c17]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Award className="w-4 h-4" />
                  <span>Aportes & Reputación</span>
                </div>
                <span className="px-1.5 py-0.5 rounded-md bg-white/20 dark:bg-black/20 text-[10px]">
                  N4
                </span>
              </button>
            </div>

            {/* Academic Reputation Card */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">
                  RANGO ACADÉMICO
                </span>
                <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-amber-950/40 text-[10px] font-bold text-blue-700 dark:text-amber-400">
                  Nivel 4
                </span>
              </div>

              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-slate-900 dark:text-neutral-100">840</span>
                <span className="text-xs text-slate-500 dark:text-neutral-400">/ 1000 pts</span>
              </div>

              <div className="w-full bg-slate-100 dark:bg-[#25201b] h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 dark:bg-amber-500 h-full w-[84%] rounded-full" />
              </div>

              <div className="flex items-center justify-between text-[11px] pt-1">
                <span className="text-slate-600 dark:text-neutral-400">12 guías avaladas</span>
                {onOpenPublicationReview && (
                  <button
                    type="button"
                    onClick={onOpenPublicationReview}
                    className="font-bold text-blue-600 dark:text-amber-400 hover:underline"
                  >
                    Ver publicaciones
                  </button>
                )}
              </div>
            </div>

            {/* Quick Institutional Support Pill */}
            <div className="p-3.5 rounded-2xl bg-blue-50/60 dark:bg-[#1e1914] border border-blue-200/60 dark:border-[#352a1f] space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-blue-800 dark:text-amber-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Certificado UBA / FIUBA / UTN</span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-neutral-400 leading-relaxed">
                Tu cuenta mantiene sincronización con el sistema SIU Guaraní para validación automática de correlativas.
              </p>
            </div>
          </div>

          {/* Right Main Column: Active Tab Content (8 cols) */}
          <div className="lg:col-span-8 p-6 sm:p-8 space-y-8">
            {/* TAB: Personal Information */}
            {activeTab === 'personal' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-neutral-100">
                    Foto de Perfil y Presencia en Foros
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">
                    Administrá tu imagen en la comunidad STEM, debates de cátedra y resoluciones públicas.
                  </p>
                </div>

                {/* Avatar Selector */}
                <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl bg-slate-50 dark:bg-[#1a1714] border border-slate-200/80 dark:border-[#2a241e]">
                  <div
                    className={`w-16 h-16 rounded-2xl ${academicAvatars[avatarIndex].bg} text-white flex items-center justify-center text-xl font-bold shadow-md shrink-0`}
                  >
                    {academicAvatars[avatarIndex].initial}
                  </div>
                  <div className="space-y-2 flex-1 text-center sm:text-left">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      {academicAvatars.map((av, idx) => (
                        <button
                          key={av.label}
                          type="button"
                          onClick={() => setAvatarIndex(idx)}
                          className={`w-9 h-9 rounded-xl ${av.bg} text-white text-xs font-bold transition-transform ${
                            avatarIndex === idx ? 'ring-2 ring-blue-600 dark:ring-amber-400 scale-105' : 'opacity-70 hover:opacity-100'
                          }`}
                          title={av.label}
                        >
                          {av.initial}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-neutral-400">
                      Elegí un avatar universitario o subí tu fotografía institucional (JPG/PNG máx 2MB).
                    </p>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                      Nombre y Apellido Visible
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    />
                    <span className="text-[10px] text-slate-500 dark:text-neutral-500 mt-1 block">
                      Visible en firmas de teoremas y guías publicadas.
                    </span>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                      Nombre de Usuario Único
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-xs">
                        @
                      </span>
                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full pl-8 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50 font-mono"
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-500 mt-1 block">
                      URL: salvaparciales.org/u/{username}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-neutral-300">
                      Correo Electrónico Institucional
                    </label>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                      ✓ Verificado · Dominio FIUBA / UTN
                    </span>
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                    Biografía Académica Corta
                  </label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 dark:text-neutral-500 mt-1">
                    <span>Comentá tus ramas de interés o qué materias estás cursando.</span>
                    <span>{bio.length} / 160</span>
                  </div>
                </div>

                {/* Afiliación Académica */}
                <div className="pt-4 border-t border-slate-100 dark:border-[#221c17] space-y-4">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-neutral-100">
                    Afiliación Académica Institucional
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                        Casa de Estudios
                      </label>
                      <input
                        type="text"
                        value={university}
                        onChange={(e) => setUniversity(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                        Padrón / Legajo Validado
                      </label>
                      <input
                        type="text"
                        value={studentId}
                        onChange={(e) => setStudentId(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                      Carrera de Grado
                    </label>
                    <input
                      type="text"
                      value={career}
                      onChange={(e) => setCareer(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Subjects */}
            {activeTab === 'subjects' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-neutral-100">
                      Gestión de Cursada Activa (1C 2026)
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">
                      Materias cursando para priorizar guías, parciales y foros en tu panel.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddCourse}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 text-xs font-bold shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Agregar Materia</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {activeCourses.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-amber-500/15 text-blue-700 dark:text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                          {c.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-slate-900 dark:text-neutral-100">
                              {c.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-[10px] font-mono text-slate-600 dark:text-neutral-400">
                              {c.code}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/40 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                              {c.status}
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 dark:text-neutral-400 mt-1">
                            {c.catedra}
                          </div>
                          <div className="text-[11px] text-slate-400 dark:text-neutral-500">
                            {c.schedule}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveCourse(c.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors self-end sm:self-center"
                        title="Quitar materia"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: Theme Preferences */}
            {activeTab === 'theme' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-neutral-100">
                    Preferencias de Interfaz y Estudio
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">
                    Personalizá el contraste y la renderización tipográfica de fórmulas KaTeX.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Modo Claro Universitario */}
                  <div
                    onClick={() => setTheme('light')}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      theme === 'light'
                        ? 'bg-blue-50/50 border-blue-600 ring-2 ring-blue-600 shadow-md'
                        : 'bg-white dark:bg-[#1a1714] border-slate-200 dark:border-[#2f2720] hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-neutral-100">
                        <Sun className="w-4 h-4 text-amber-500" />
                        <span>Modo Claro Universitario</span>
                      </div>
                      {theme === 'light' && (
                        <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed mb-4">
                      Editorial Crisp Light: Blanco puro, contraste óptimo para lectura diurna prolongada bajo luz natural.
                    </p>
                    <div className="p-3 rounded-xl bg-white border border-slate-200 text-center font-mono text-xs text-blue-700">
                      ∇ · E = ρ / ε₀
                    </div>
                  </div>

                  {/* Warm Amber & Charcoal Dark */}
                  <div
                    onClick={() => setTheme('dark')}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      theme === 'dark'
                        ? 'bg-amber-950/20 border-amber-500 ring-2 ring-amber-500 shadow-md'
                        : 'bg-white dark:bg-[#1a1714] border-slate-200 dark:border-[#2f2720] hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-neutral-100">
                        <Moon className="w-4 h-4 text-amber-400" />
                        <span>Warm Amber & Charcoal (Dark)</span>
                      </div>
                      {theme === 'dark' && (
                        <CheckCircle2 className="w-4 h-4 text-amber-400" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed mb-4">
                      Tono grafito y acentos ámbar cálido: Diseñado para sesiones de laboratorio nocturno sin fatiga visual.
                    </p>
                    <div className="p-3 rounded-xl bg-[#0e0c0a] border border-[#2c241d] text-center font-mono text-xs text-amber-300">
                      ∇ · E = ρ / ε₀
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Notifications */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-neutral-100">
                    Avisos y Notificaciones Académicas
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">
                    Configurá qué notificaciones querés recibir en tiempo real en la campana y por correo.
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Respuestas de docentes y ayudantes de cátedra
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
                        Alerta inmediata cuando un JTP o ayudante responda a una duda que publicaste.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifyAnswers}
                      onChange={(e) => setNotifyAnswers(e.target.checked)}
                      className="rounded border-slate-300 dark:border-neutral-700 text-blue-600 dark:text-amber-500 focus:ring-0 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Nuevos parciales resueltos y guías subidas
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
                        Aviso cuando se publiquen resoluciones verificadas para tus materias activas.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifyNewGuides}
                      onChange={(e) => setNotifyNewGuides(e.target.checked)}
                      className="rounded border-slate-300 dark:border-neutral-700 text-blue-600 dark:text-amber-500 focus:ring-0 w-4 h-4"
                    />
                  </label>

                  <label className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] cursor-pointer">
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Alertas de cronograma y fechas de parcial
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-neutral-400 mt-0.5">
                        Recordatorio 10 días y 48 horas antes de fechas oficiales de exámenes.
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifyExamAlerts}
                      onChange={(e) => setNotifyExamAlerts(e.target.checked)}
                      className="rounded border-slate-300 dark:border-neutral-700 text-blue-600 dark:text-amber-500 focus:ring-0 w-4 h-4"
                    />
                  </label>
                </div>
              </div>
            )}

            {/* TAB: Reputation & Contributions */}
            {activeTab === 'reputation' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-neutral-100">
                    Historial de Aportes y Reputación Docente
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">
                    Tu puntaje en la comunidad universitaria por guías subidas, correcciones validadas y respuestas útiles.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] text-center">
                    <div className="text-2xl font-black text-blue-600 dark:text-amber-400">12</div>
                    <div className="text-xs font-bold text-slate-800 dark:text-neutral-200 mt-1">
                      Guías Aprobadas
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                      Con sello ISO 80000-2
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] text-center">
                    <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                      48
                    </div>
                    <div className="text-xs font-bold text-slate-800 dark:text-neutral-200 mt-1">
                      Respuestas Útiles
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                      Votadas por la cátedra
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200/80 dark:border-[#2a241e] text-center">
                    <div className="text-2xl font-black text-purple-600 dark:text-purple-400">
                      Nivel 4
                    </div>
                    <div className="text-xs font-bold text-slate-800 dark:text-neutral-200 mt-1">
                      Colaborador Senior
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                      A 160 pts de Nivel 5 (JTP)
                    </div>
                  </div>
                </div>

                {onOpenPublicationReview && (
                  <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-[#1e1914] border border-blue-200 dark:border-amber-600/30 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Publicación activa en revisión: #SP-24819
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-neutral-400">
                        Guía 06 resuelta — Superficies paramétricas y Stokes (AM II)
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenPublicationReview}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 text-xs font-bold shadow-sm"
                    >
                      Ver Estado
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions Sticky Toolbar */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-[#241e18] flex items-center justify-between shrink-0 bg-white dark:bg-[#141210]">
          <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Última modificación guardada hoy a las 18:42</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
            >
              Descartar Cambios
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 text-xs font-bold shadow-md transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{savedSuccess ? '¡Guardado!' : 'Guardar Cambios'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
