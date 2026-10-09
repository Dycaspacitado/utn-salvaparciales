import React, { useState } from 'react';
import {
  X,
  UserPlus,
  Mail,
  Lock,
  User,
  GraduationCap,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Check,
  Eye,
  EyeOff,
  Sparkles,
  Award,
  BookOpen,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLogin?: () => void;
  onRegisterSuccess?: (userData: any) => void;
}

const UNIVERSITIES = [
  'UTN · FRBA (Buenos Aires)',
  'UTN · FRC (Córdoba)',
  'UTN · FRP (Paraná)',
  'UBA · FIUBA (Ingeniería)',
  'UBA · FCEyN (Exactas)',
  'ITBA (Instituto Tecnológico)',
  'UNLP (Facultad de Ingeniería)',
];

const CAREERS = [
  'Ingeniería en Sistemas de Información',
  'Ingeniería en Informática',
  'Ingeniería Electrónica',
  'Ingeniería Mecánica',
  'Ingeniería Civil',
  'Ingeniería Química',
  'Licenciatura en Ciencias Físicas',
  'Licenciatura en Matemática',
];

const AVAILABLE_SUBJECTS = [
  'Análisis Matemático II',
  'Física I (Mecánica y Óptica)',
  'Álgebra Lineal',
  'Química General',
  'Probabilidad y Estadística',
];

export const RegisterModal: React.FC<RegisterModalProps> = ({
  isOpen,
  onClose,
  onOpenLogin,
  onRegisterSuccess,
}) => {
  const [fullName, setFullName] = useState('Camila Sofía Morales');
  const [email, setEmail] = useState('');
  const [university, setUniversity] = useState(UNIVERSITIES[0]);
  const [career, setCareer] = useState(CAREERS[0]);
  const [studentId, setStudentId] = useState('104.892');
  const [cohort, setCohort] = useState('2025 (Ingresante)');
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([
    'Análisis Matemático II',
    'Física I (Mecánica y Óptica)',
  ]);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [acceptNotifications, setAcceptNotifications] = useState(true);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const toggleSubject = (subject: string) => {
    if (selectedSubjects.includes(subject)) {
      setSelectedSubjects(selectedSubjects.filter((s) => s !== subject));
    } else {
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  };

  const passwordStrength = getPasswordStrength();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!acceptTerms) {
      alert('Debes aceptar los términos y el compromiso ético para continuar.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onRegisterSuccess) {
        onRegisterSuccess({
          fullName,
          email,
          university,
          career,
          studentId,
          selectedSubjects,
        });
      }
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-900/75 dark:bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl my-auto rounded-3xl overflow-hidden bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:bg-[#201c18] dark:hover:bg-[#2c2620] dark:text-neutral-400 dark:hover:text-amber-400 transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[90vh] overflow-y-auto">
          {/* Columna Izquierda: Formulario Extenso de Registro (~60% / 7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 space-y-6">
            {/* Encabezado */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-amber-950/40 border border-blue-200/80 dark:border-amber-600/30 text-[11px] font-bold text-blue-700 dark:text-amber-400 uppercase tracking-wider mb-3">
                <GraduationCap className="w-3.5 h-3.5" />
                MATRICULACIÓN DIGITAL UNIVERSITARIA
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-neutral-100 tracking-tight leading-tight">
                Sumate a la Red Académica de Ciencias Exactas
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1.5">
                Acceso libre a guías paso a paso, parciales resueltos y foros de consulta directa con docentes y ayudantes universitarios.
              </p>
            </div>

            {/* Botones de Acceso Rápido */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setEmail('estudiante@fi.uba.ar')}
                className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 dark:border-[#2f2720] bg-slate-50 hover:bg-slate-100 dark:bg-[#1a1714] dark:hover:bg-[#231e1a] text-left transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-amber-500/15 text-blue-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                    Correo Universitario
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                    .edu.ar / @fi.uba.ar / @utn
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setEmail('estudiante@gmail.com')}
                className="flex items-center gap-3 p-3 rounded-2xl border border-slate-200 dark:border-[#2f2720] bg-slate-50 hover:bg-slate-100 dark:bg-[#1a1714] dark:hover:bg-[#231e1a] text-left transition-all group"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#25201b] flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                    Continuar con Google
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                    Acceso OAuth Rápido
                  </div>
                </div>
              </button>
            </div>

            {/* Separador */}
            <div className="relative flex items-center justify-center my-4">
              <div className="border-t border-slate-200 dark:border-[#2d261e] w-full" />
              <span className="bg-white dark:bg-[#141210] px-3 text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-neutral-500 relative">
                O completá tus datos académicos
              </span>
            </div>

            {/* Formulario Estructurado */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Fila 1: Nombre y Apellido */}
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                  NOMBRE Y APELLIDO COMPLETO
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="ej. Camila Sofía Morales"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    required
                  />
                </div>
              </div>

              {/* Fila 2: Correo institucional */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-800 dark:text-neutral-300">
                    CORREO INSTITUCIONAL O ACADÉMICO
                  </label>
                  <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-amber-950/40 text-[10px] font-bold text-blue-700 dark:text-amber-400 border border-blue-200/60 dark:border-amber-600/30">
                    Prioridad .edu
                  </span>
                </div>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@fi.uba.ar o personal"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    required
                  />
                </div>
              </div>

              {/* Fila 3: Universidad y Carrera (2 cols) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                    UNIVERSIDAD / FACULTAD
                  </label>
                  <select
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                  >
                    {UNIVERSITIES.map((u) => (
                      <option key={u} value={u}>
                        {u}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                    CARRERA DE GRADO
                  </label>
                  <select
                    value={career}
                    onChange={(e) => setCareer(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                  >
                    {CAREERS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Fila 4: Padrón y Cohorte (2 cols) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                    PADRÓN / LEGAJO (OPCIONAL)
                  </label>
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="ej. 104.892"
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                    AÑO DE INGRESO / COHORTE
                  </label>
                  <select
                    value={cohort}
                    onChange={(e) => setCohort(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                  >
                    <option value="2026">2026 (Ingresante)</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                    <option value="2022 o anterior">2022 o anterior</option>
                  </select>
                </div>
              </div>

              {/* Fila 5: Materias clave de tu cuatrimestre */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-slate-800 dark:text-neutral-300">
                    MATERIAS CLAVE DE TU CUATRIMESTRE
                  </label>
                  <span className="text-[10px] text-slate-500 dark:text-neutral-400">
                    Pre-carga tu feed de guías
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_SUBJECTS.map((subj) => {
                    const isSelected = selectedSubjects.includes(subj);
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => toggleSubject(subj)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 font-bold shadow-sm'
                            : 'bg-slate-100 dark:bg-[#1f1b16] text-slate-700 dark:text-neutral-300 hover:bg-slate-200 dark:hover:bg-[#28221c]'
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                        <span>{subj}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fila 6: Contraseña con medidor */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-800 dark:text-neutral-300">
                    CONTRASEÑA MAESTRA
                  </label>
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    Seguridad: {passwordStrength >= 3 ? 'Alta' : passwordStrength === 2 ? 'Media' : 'Básica'}
                  </span>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 8 caracteres alfanuméricos y símbolos"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:text-neutral-500 dark:hover:text-neutral-300"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {/* Barra Medidora */}
                <div className="grid grid-cols-4 gap-1.5 mt-1.5">
                  {[1, 2, 3, 4].map((step) => (
                    <div
                      key={step}
                      className={`h-1 rounded-full transition-colors ${
                        passwordStrength >= step
                          ? 'bg-emerald-500 dark:bg-emerald-400'
                          : 'bg-slate-200 dark:bg-[#25201b]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Checkboxes Legales y Éticos */}
              <div className="space-y-2 pt-1 text-xs">
                <label className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 dark:border-neutral-700 text-[#0066cc] dark:text-amber-500 focus:ring-0"
                    required
                  />
                  <span className="leading-tight">
                    Acepto los Términos de Servicio y asumo el{' '}
                    <strong className="text-slate-900 dark:text-white">
                      Compromiso Ético de Colaboración Académica
                    </strong>{' '}
                    (demostraciones rigurosas sin trampas).
                  </span>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-neutral-300 select-none">
                  <input
                    type="checkbox"
                    checked={acceptNotifications}
                    onChange={(e) => setAcceptNotifications(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 dark:border-neutral-700 text-[#0066cc] dark:text-amber-500 focus:ring-0"
                  />
                  <span className="leading-tight">
                    Recibir avisos de finales y parciales resueltos de mi cátedra y comisión.
                  </span>
                </label>
              </div>

              {/* CTA Principal */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 shadow-lg shadow-blue-900/10 dark:shadow-amber-500/20 active:scale-[0.99] transition-all disabled:opacity-60"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{loading ? 'Creando legajo digital...' : 'Crear Mi Cuenta Gratuita'}</span>
                </button>
                <p className="text-[11px] text-center text-slate-500 dark:text-neutral-500 mt-2">
                  Sin tarjeta de crédito. Acceso instantáneo a más de 1.480 guías y parciales resueltos.
                </p>
              </div>
            </form>

            {/* Link a Login */}
            <div className="pt-4 border-t border-slate-100 dark:border-[#221d18] text-center text-xs text-slate-600 dark:text-neutral-400">
              ¿Ya tenés cuenta activa?{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenLogin) onOpenLogin();
                }}
                className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline"
              >
                Iniciar Sesión
              </button>
            </div>
          </div>

          {/* Columna Derecha: Rigor Académico y Preview (~40% / 5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100 dark:from-[#1b1815] dark:via-[#201c18] dark:to-[#161311] p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#28221b] flex flex-col justify-between">
            <div className="space-y-6">
              {/* Header Columna Derecha */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-blue-100 dark:bg-amber-950/60 border border-blue-200 dark:border-amber-600/30 text-[10px] font-bold text-blue-700 dark:text-amber-400">
                  ESTÁNDAR Q.E.D. RIGOR
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/30 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  24/7 En Red
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-neutral-100">
                  ¿Por qué SalvaParciales?
                </h3>
                <p className="text-xs text-slate-600 dark:text-neutral-400 mt-1">
                  Diseñado con el rigor metodológico de las mejores facultades de ingeniería de la República Argentina.
                </p>
              </div>

              {/* 3 Beneficios Institucionales */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720] shadow-sm flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-amber-500/10 text-blue-700 dark:text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    01
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                      100% Paso a Paso Verificado
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-neutral-400 leading-relaxed mt-0.5">
                      Sin saltos mágicos ni omisiones. Cada despeje, cambio de variables e integral está rigurosamente justificada.
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720] shadow-sm flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-amber-500/10 text-blue-700 dark:text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    02
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                      Notación ISO 80000-2 & KaTeX
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-neutral-400 leading-relaxed mt-0.5">
                      Formulación matemática tipográficamente perfecta, diagramas vectoriales limpios y esquemas de cuerpo libre legibles.
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720] shadow-sm flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-amber-500/10 text-blue-700 dark:text-amber-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                    03
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                      Ayudantes de Cátedra Certificados
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-neutral-400 leading-relaxed mt-0.5">
                      Docentes y graduados con promedio distinguido corrigen y firman cada resolución antes de publicarse.
                    </div>
                  </div>
                </div>
              </div>

              {/* Tarjeta Simulada de Resolución en Vivo KaTeX */}
              <div className="p-4 rounded-2xl bg-slate-900 dark:bg-[#100e0c] text-white border border-slate-800 dark:border-[#2a241e] shadow-md space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-sky-300 dark:text-amber-300 font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Muestra de Resolución • AM2 / Física I
                  </span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 dark:bg-amber-500/20 text-[9px] font-mono text-sky-200 dark:text-amber-300">
                    Verificado Cátedra
                  </span>
                </div>
                <div className="text-xs font-medium text-slate-300">
                  Teorema del Rotor (Stokes) — Q.E.D. ✓
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/10 text-center font-mono text-xs text-sky-200 dark:text-amber-300">
                  <KaTeXMath math="\oint_{\partial S} \vec{F} \cdot d\vec{r} = \iint_S (\nabla \times \vec{F}) \cdot d\vec{S}" />
                </div>
                <div className="text-[10px] text-slate-400 dark:text-neutral-500 flex items-center justify-between pt-1">
                  <span>Paso 3 de 3 completado</span>
                  <span>Docente: Ing. M. Rosales</span>
                </div>
              </div>

              {/* Social Proof de la Comunidad */}
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720]">
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                    +18.400 estudiantes
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                    Cursando con material validado
                  </div>
                </div>
                {/* Avatares apilados */}
                <div className="flex -space-x-2 overflow-hidden">
                  <span className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141210] bg-blue-600 text-white text-[10px] font-bold text-center leading-7">
                    UB
                  </span>
                  <span className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141210] bg-amber-600 text-white text-[10px] font-bold text-center leading-7">
                    UT
                  </span>
                  <span className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141210] bg-emerald-600 text-white text-[10px] font-bold text-center leading-7">
                    EX
                  </span>
                  <span className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141210] bg-slate-800 text-white text-[9px] font-bold text-center leading-7">
                    +99
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 text-[11px] text-slate-500 dark:text-neutral-500 flex items-center justify-between">
              <span>© 2026 SalvaParciales • Red Q.E.D.</span>
              <span className="text-[10px]">Términos Académicos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
