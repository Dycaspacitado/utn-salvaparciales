import React, { useState } from 'react';
import {
  X,
  KeyRound,
  Mail,
  Lock,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Send,
  LifeBuoy,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenLogin?: () => void;
}

export const ForgotPasswordModal: React.FC<ForgotPasswordModalProps> = ({
  isOpen,
  onClose,
  onOpenLogin,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('nico.gonzalez@fi.uba.ar');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('Euler-Lagrange#2026');
  const [confirmPassword, setConfirmPassword] = useState('Euler-Lagrange#2026');
  const [timerSeconds, setTimerSeconds] = useState(102); // 01:42
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setStep(2);
    }, 600);
  };

  const handleVerifyCode = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3);
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Las contraseñas no coinciden.');
      return;
    }
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      if (onOpenLogin) onOpenLogin();
      onClose();
    }, 1500);
  };

  const maskedEmail = email
    ? email.replace(/^(.)(.*)(@.*)$/, (_, first, middle, domain) => {
        return first + '•'.repeat(Math.min(middle.length, 8)) + domain;
      })
    : 'n••••••••@fi.uba.ar';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-900/70 dark:bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl my-auto rounded-3xl overflow-hidden bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-2xl transition-all p-6 sm:p-8 md:p-10"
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

        {/* Encabezado */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-amber-950/40 border border-blue-200/80 dark:border-amber-600/30 text-[11px] font-bold text-blue-700 dark:text-amber-400 uppercase tracking-wider mb-3">
            <KeyRound className="w-3.5 h-3.5" />
            SEGURIDAD DE CUENTA
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-neutral-100 tracking-tight">
            Recuperá el acceso sin perder tu progreso
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1.5">
            Verificá tu correo y creá una nueva contraseña para volver a tus materias, consultas y publicaciones.
          </p>
        </div>

        {/* Stepper de 3 Pasos */}
        <div className="grid grid-cols-3 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#1c1917] mb-8 text-xs font-bold text-center">
          <div
            className={`py-2 px-1 rounded-xl transition-all ${
              step >= 1
                ? 'bg-white dark:bg-[#26211c] text-blue-700 dark:text-amber-400 shadow-sm'
                : 'text-slate-400 dark:text-neutral-500'
            }`}
          >
            1 · Identificar cuenta
          </div>
          <div
            className={`py-2 px-1 rounded-xl transition-all ${
              step >= 2
                ? 'bg-white dark:bg-[#26211c] text-blue-700 dark:text-amber-400 shadow-sm'
                : 'text-slate-400 dark:text-neutral-500'
            }`}
          >
            2 · Verificar correo
          </div>
          <div
            className={`py-2 px-1 rounded-xl transition-all ${
              step === 3
                ? 'bg-blue-600 dark:bg-amber-500 text-white dark:text-slate-950 shadow-sm'
                : 'text-slate-400 dark:text-neutral-500'
            }`}
          >
            3 · Nueva contraseña
          </div>
        </div>

        {/* Contenido según Step */}
        {step === 1 && (
          <form onSubmit={handleSendLink} className="space-y-5">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1a1714] border border-slate-200/80 dark:border-[#2f2720] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                  01
                </span>
                <span>Recuperá tu contraseña</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-neutral-400">
                Te mandamos un enlace de validación de uso único. Por motivos de seguridad académica el enlace vence a los 20 minutos.
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                  Correo de tu cuenta
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nico.gonzalez@fi.uba.ar"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    required
                  />
                </div>
                <span className="text-[10px] text-slate-500 dark:text-neutral-500 mt-1 block">
                  Puede ser institucional (.edu.ar) o personal con el que te registraste.
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={onOpenLogin}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver al inicio de sesión</span>
              </button>

              <button
                type="submit"
                disabled={isSending}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all disabled:opacity-60"
              >
                <Send className="w-4 h-4" />
                <span>{isSending ? 'Enviando enlace...' : 'Enviar enlace'}</span>
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyCode} className="space-y-5">
            <div className="p-5 rounded-2xl bg-blue-50 dark:bg-amber-950/20 border border-blue-200 dark:border-amber-600/30 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-amber-500/20 text-blue-700 dark:text-amber-400 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                    Enlace enviado a {maskedEmail}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-neutral-400 mt-0.5">
                    Revisá tu bandeja de entrada y la carpeta de correo no deseado (spam).
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-[#141210] border border-blue-100 dark:border-[#2f2720]">
                <div className="text-[11px] text-slate-600 dark:text-neutral-400">
                  ¿No recibiste el correo? Podés volver a enviarlo en{' '}
                  <strong className="text-blue-700 dark:text-amber-400 font-mono">
                    01:42
                  </strong>
                </div>
                <button
                  type="button"
                  className="text-xs font-bold text-blue-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Reenviar enlace
                </button>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                  O ingresá el código de seguridad (6 dígitos)
                </label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="ej. 849201"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-center font-mono tracking-widest text-base font-bold text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Cambiar correo</span>
              </button>

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all"
              >
                <span>Validar código y continuar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <form onSubmit={handleUpdatePassword} className="space-y-4">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#1a1714] border border-slate-200/80 dark:border-[#2f2720] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                  <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                    02
                  </span>
                  <span>Creá una contraseña nueva</span>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/40 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-700/30">
                  ENLACE VERIFICADO
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                  Nueva contraseña
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    required
                  />
                </div>
                <div className="grid grid-cols-4 gap-1 mt-1.5">
                  <div className="h-1 rounded-full bg-emerald-500" />
                  <div className="h-1 rounded-full bg-emerald-500" />
                  <div className="h-1 rounded-full bg-emerald-500" />
                  <div className="h-1 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1 block font-medium">
                  SEGURIDAD ALTA · Cumple los requisitos universitarios
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                  Repetir contraseña
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                    required
                  />
                </div>
                {newPassword !== confirmPassword && (
                  <span className="text-[11px] text-amber-600 dark:text-amber-400 mt-1 flex items-center gap-1 font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Las contraseñas no coinciden. Revisá lo ingresado.
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="submit"
                disabled={isSuccess}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{isSuccess ? '¡Contraseña Actualizada!' : 'Actualizar contraseña'}</span>
              </button>
            </div>
          </form>
        )}

        {/* Ayuda de Seguridad y Recuperación Alternativa */}
        <div className="mt-8 pt-6 border-t border-slate-100 dark:border-[#221d18] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-50 dark:bg-[#1a1714] p-4 rounded-2xl">
          <div className="flex items-start gap-3">
            <LifeBuoy className="w-5 h-5 text-blue-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                ¿No reconocés el correo o perdiste acceso?
              </div>
              <div className="text-[11px] text-slate-500 dark:text-neutral-400">
                Soporte valida tu identidad con padrón, regional y actividad académica reciente.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => alert('Canal de soporte académico: soporte@salvaparciales.org')}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#2f2720] text-xs font-bold text-slate-700 dark:text-neutral-200 hover:bg-slate-100 dark:hover:bg-[#25201b] shrink-0"
          >
            Contactar soporte
          </button>
        </div>
      </div>
    </div>
  );
};
