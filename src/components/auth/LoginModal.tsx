import React, { useState } from 'react';
import {
  X,
  LogIn,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  BookOpen,
  GraduationCap,
  Flame,
  Layers,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenRegister?: () => void;
  onOpenForgotPassword?: () => void;
  onLoginSuccess?: (email: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onOpenRegister,
  onOpenForgotPassword,
  onLoginSuccess,
}) => {
  const [identifier, setIdentifier] = useState('nico.gonzalez@fi.uba.ar');
  const [password, setPassword] = useState('••••••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError('Por favor ingresá tu correo institucional o legajo.');
      return;
    }
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess(identifier);
      }
      onClose();
    }, 600);
  };

  const handleOAuthLogin = (provider: string) => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess(`estudiante_${provider.toLowerCase()}@utn.edu.ar`);
      }
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-900/70 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl my-auto rounded-3xl overflow-hidden bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-2xl transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:bg-[#201c18] dark:hover:bg-[#2c2620] dark:text-neutral-400 dark:hover:text-amber-400 transition-colors"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Columna Izquierda: Formulario de Login (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-between">
            <div>
              {/* Header Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-amber-950/40 border border-blue-200/80 dark:border-amber-600/30 text-[11px] font-bold text-blue-700 dark:text-amber-400 uppercase tracking-wider mb-4">
                <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-amber-500 animate-pulse" />
                ACCESO UNIVERSITARIO SEGURO
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-neutral-100 tracking-tight">
                Volvé a tu cursada
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1 mb-6">
                Ingresá para continuar tus guías, guardar consultas y recibir respuestas de tu cátedra.
              </p>

              {/* Botones de Acceso Rápido OAuth */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                <button
                  type="button"
                  onClick={() => handleOAuthLogin('Google')}
                  className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#2f2720] bg-slate-50 hover:bg-slate-100 dark:bg-[#1c1917] dark:hover:bg-[#25211d] text-slate-800 dark:text-neutral-200 text-xs font-bold transition-all shadow-sm group"
                >
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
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
                  <span>Google Académico</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleOAuthLogin('GitHub')}
                  className="flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-[#2f2720] bg-slate-50 hover:bg-slate-100 dark:bg-[#1c1917] dark:hover:bg-[#25211d] text-slate-800 dark:text-neutral-200 text-xs font-bold transition-all shadow-sm group"
                >
                  <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>GitHub Campus</span>
                </button>
              </div>

              {/* Separador */}
              <div className="relative flex items-center justify-center my-5">
                <div className="border-t border-slate-200 dark:border-[#2d261e] w-full" />
                <span className="bg-white dark:bg-[#141210] px-3 text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-neutral-500 relative">
                  O con tu correo o legajo
                </span>
              </div>

              {/* Formulario */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-neutral-300">
                      Correo institucional o personal
                    </label>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-500">
                      .utn.edu.ar / .fi.uba.ar
                    </span>
                  </div>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="ej. nico.gonzalez@fi.uba.ar o 104822"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-bold text-slate-800 dark:text-neutral-300">
                      Contraseña
                    </label>
                    {onOpenForgotPassword && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenForgotPassword();
                        }}
                        className="text-[11px] font-semibold text-[#0066cc] dark:text-amber-400 hover:underline"
                      >
                        ¿Te la olvidaste? Recuperar contraseña
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#1c1917] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-neutral-400 select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 dark:border-neutral-700 text-[#0066cc] dark:text-amber-500 focus:ring-0"
                    />
                    <span>Mantener la sesión iniciada</span>
                  </label>
                  <span className="text-slate-400 dark:text-neutral-500 text-[11px]">
                    Sesión cifrada TLS 1.3
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 shadow-lg shadow-blue-900/10 dark:shadow-amber-500/20 active:scale-[0.99] transition-all disabled:opacity-60"
                >
                  <LogIn className="w-4 h-4" />
                  <span>{loading ? 'Validando credenciales...' : 'Ingresar a SalvaParciales'}</span>
                </button>
              </form>
            </div>

            {/* Footer de Registro */}
            <div className="pt-6 mt-6 border-t border-slate-100 dark:border-[#221d18] text-center text-xs text-slate-600 dark:text-neutral-400">
              ¿Todavía no tenés cuenta?{' '}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  if (onOpenRegister) onOpenRegister();
                }}
                className="font-bold text-[#0066cc] dark:text-amber-400 hover:underline"
              >
                Creá tu cuenta universitaria gratis
              </button>
            </div>
          </div>

          {/* Columna Derecha: Panel Académico Sincronizado (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-100 dark:from-[#1c1917] dark:via-[#201c18] dark:to-[#171412] p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#28221b] flex flex-col justify-between">
            <div className="space-y-5">
              {/* Badges de Red Universitaria */}
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-blue-100 dark:bg-amber-950/60 border border-blue-200 dark:border-amber-600/30 text-[10px] font-bold text-blue-700 dark:text-amber-400">
                  RED Q.E.D. EXACTAS
                </span>
                <span className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/30 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  24/7 EN RED
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-neutral-100">
                  Tu mesa de estudio, sincronizada
                </h3>
                <p className="text-xs text-slate-600 dark:text-neutral-400 mt-1">
                  Todo lo que venías resolviendo queda listo para seguir: progreso, favoritos y consultas abiertas con docentes.
                </p>
              </div>

              {/* Métricas Académicas */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720] shadow-sm">
                  <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-amber-400">
                    78 / 210
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400 leading-tight mt-0.5">
                    Ejercicios resueltos en AM II & Física I
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720] shadow-sm">
                  <div className="text-lg sm:text-xl font-black text-[#0066cc] dark:text-sky-400">
                    2
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400 leading-tight mt-0.5">
                    Respuestas nuevas de ayudantes
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200/80 dark:border-[#2f2720] shadow-sm">
                  <div className="flex items-center gap-1 text-lg sm:text-xl font-black text-amber-600 dark:text-amber-400">
                    <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                    <span>6 d</span>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400 leading-tight mt-0.5">
                    Racha de estudio activa
                  </div>
                </div>
              </div>

              {/* Vista Previa de Ejercicio en Progreso (Stokes KaTeX) */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] shadow-sm space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono font-semibold uppercase text-slate-500 dark:text-neutral-400">
                  <span>ANÁLISIS MATEMÁTICO II · GUÍA 06</span>
                  <span className="text-[#0066cc] dark:text-amber-400">38%</span>
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                  Superficies paramétricas, flujo y Stokes
                </div>

                {/* KaTeX Math Box */}
                <div className="p-2 rounded-xl bg-slate-50 dark:bg-[#1e1a16] border border-slate-200/60 dark:border-[#2b241c] text-center text-xs font-mono text-slate-800 dark:text-amber-300">
                  <KaTeXMath math="\oint_C \vec{F} \cdot d\vec{r} = \iint_S (\nabla \times \vec{F}) \cdot \hat{n} \, dS" />
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-100 dark:bg-[#25201a] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#0066cc] dark:bg-amber-500 h-full w-[38%] rounded-full" />
                </div>
                <div className="text-[10px] text-slate-500 dark:text-neutral-400 text-right">
                  Retomás en el ejercicio 14
                </div>
              </div>
            </div>

            <div className="pt-4 text-[11px] text-slate-500 dark:text-neutral-500 flex items-center justify-between">
              <span>Facultades adheridas: UTN · FIUBA · FCEyN</span>
              <span className="font-mono text-[10px]">v2.4 LTS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
