import React, { useState } from 'react';
import {
  X,
  FileCheck2,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Send,
  Paperclip,
  Trash2,
  Eye,
  FileText,
  ShieldCheck,
  MessageSquare,
  Sparkles,
} from 'lucide-react';

interface PublicationReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type PublicationStatus = 'review' | 'changes_requested' | 'approved';

export const PublicationReviewModal: React.FC<PublicationReviewModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [status, setStatus] = useState<PublicationStatus>('changes_requested');
  const [replyText, setReplyText] = useState(
    'Agregué la orientación antihoraria vista desde +z y cité el enunciado oficial de la cátedra.'
  );
  const [replySent, setReplySent] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>('Guia_06_Stokes_v2_corregida.pdf');

  if (!isOpen) return null;

  const handleSendCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setReplySent(true);
    setTimeout(() => {
      setStatus('review');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto bg-slate-900/75 dark:bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-5xl my-auto rounded-3xl overflow-hidden bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-2xl transition-all flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-[#241e18] flex items-center justify-between shrink-0 bg-slate-50/60 dark:bg-[#191512]">
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-amber-950/40 text-[10px] font-bold text-blue-700 dark:text-amber-400 border border-blue-200/60 dark:border-amber-600/30">
              <FileCheck2 className="w-3.5 h-3.5" />
              CENTRO DE PUBLICACIONES
            </span>
            <span className="text-slate-400 dark:text-neutral-600 hidden sm:inline">•</span>
            <span className="font-bold text-slate-800 dark:text-neutral-200 hidden sm:inline">
              Trazabilidad Docente y Control Editorial
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-[#25201a] text-slate-500 dark:text-neutral-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {/* Resumen Superior de la Publicación */}
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-50 dark:bg-[#191613] border border-slate-200/80 dark:border-[#2a241e] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-blue-100 dark:bg-amber-950/40 text-[10px] font-mono font-bold text-blue-700 dark:text-amber-400">
                  PUBLICACIÓN #SP-24819
                </span>
                <span className="text-[10px] text-slate-500 dark:text-neutral-500">
                  Enviada el 28 de septiembre · 18:42 hs
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-neutral-100">
                Guía 06 resuelta — Superficies paramétricas, flujo y Stokes
              </h2>
              <div className="text-xs text-slate-600 dark:text-neutral-400">
                Análisis Matemático II / Física I · FIUBA / UTN · Cátedra Méndez / Roitman
              </div>
            </div>

            {/* Selector de Estado para Demostración */}
            <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
              <span className="text-[10px] font-mono uppercase font-bold text-slate-400 dark:text-neutral-500">
                Estado Actual
              </span>
              <div className="flex items-center gap-1.5 bg-white dark:bg-[#141210] p-1 rounded-xl border border-slate-200 dark:border-[#2f2720]">
                <button
                  type="button"
                  onClick={() => setStatus('review')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    status === 'review'
                      ? 'bg-amber-500 text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900'
                  }`}
                >
                  En revisión
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('changes_requested')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    status === 'changes_requested'
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900'
                  }`}
                >
                  Requiere corrección
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('approved')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    status === 'approved'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900'
                  }`}
                >
                  Aprobado
                </button>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-neutral-500">
                {status === 'review' && 'Respuesta estimada: 24–48 h'}
                {status === 'changes_requested' && 'Observaciones del docente pendientes'}
                {status === 'approved' && '¡Publicado con Sello Q.E.D.!'}
              </span>
            </div>
          </div>

          {/* Línea de Revisión: 4 Etapas */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* Etapa 1 */}
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-1">
              <div className="flex items-center justify-between">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
                  ✓
                </span>
                <span className="text-[10px] font-mono text-slate-400">01</span>
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                Enviada
              </div>
              <div className="text-[10px] text-slate-500 dark:text-neutral-500">
                28 sep · 18:42
              </div>
            </div>

            {/* Etapa 2 */}
            <div className="p-3.5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-1">
              <div className="flex items-center justify-between">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
                  ✓
                </span>
                <span className="text-[10px] font-mono text-slate-400">02</span>
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                Control automático
              </div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                OCR 98% Completado
              </div>
            </div>

            {/* Etapa 3 */}
            <div
              className={`p-3.5 rounded-2xl border space-y-1 ${
                status === 'approved'
                  ? 'bg-white dark:bg-[#141210] border-slate-200 dark:border-[#2a241e]'
                  : status === 'changes_requested'
                  ? 'bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-900/60'
                  : 'bg-blue-50/50 dark:bg-amber-950/20 border-blue-300 dark:border-amber-600/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                    status === 'approved'
                      ? 'bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400'
                      : status === 'changes_requested'
                      ? 'bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-400'
                      : 'bg-blue-100 dark:bg-amber-500/20 text-blue-700 dark:text-amber-400'
                  }`}
                >
                  {status === 'approved' ? '✓' : '03'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">03</span>
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                Revisión académica
              </div>
              <div
                className={`text-[10px] font-semibold ${
                  status === 'approved'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : status === 'changes_requested'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-amber-600 dark:text-amber-400'
                }`}
              >
                {status === 'approved'
                  ? 'Aprobada por Cátedra'
                  : status === 'changes_requested'
                  ? 'Observaciones'
                  : 'En curso (JTP)'}
              </div>
            </div>

            {/* Etapa 4 */}
            <div
              className={`p-3.5 rounded-2xl border space-y-1 ${
                status === 'approved'
                  ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/60'
                  : 'bg-white dark:bg-[#141210] border-slate-200 dark:border-[#2a241e]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs ${
                    status === 'approved'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-[#201c18] text-slate-400'
                  }`}
                >
                  {status === 'approved' ? '✓' : '04'}
                </span>
                <span className="text-[10px] font-mono text-slate-400">04</span>
              </div>
              <div className="text-xs font-bold text-slate-900 dark:text-neutral-200">
                Publicación oficial
              </div>
              <div
                className={`text-[10px] font-semibold ${
                  status === 'approved'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-slate-400 dark:text-neutral-500'
                }`}
              >
                {status === 'approved' ? 'Visible en Catálogo' : 'Pendiente'}
              </div>
            </div>
          </div>

          {/* Grid Principal: Ficha + Observaciones (7 cols) y Panel de Control (5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Columna Izquierda: Ficha & Observaciones (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              {/* Ficha de la publicación */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                  <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                    01
                  </span>
                  <span>Ficha de la publicación</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-[#1a1714] border border-slate-200/80 dark:border-[#2f2720]">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600 dark:text-amber-400 shrink-0" />
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Guia_06_Stokes_resuelta.pdf
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                        24 páginas · 8,4 MB · SHA-256 verificado
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert('Abriendo visor PDF académico...')}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#2f2720] text-xs font-bold text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#25201b]"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Ver archivo</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1 text-[11px]">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1714]">
                    <div className="text-slate-400 dark:text-neutral-500 text-[10px]">Materia</div>
                    <div className="font-bold text-slate-800 dark:text-neutral-200">Análisis Matemático II</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1714]">
                    <div className="text-slate-400 dark:text-neutral-500 text-[10px]">Cátedra</div>
                    <div className="font-bold text-slate-800 dark:text-neutral-200">Méndez · Comisión 03</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#1a1714]">
                    <div className="text-slate-400 dark:text-neutral-500 text-[10px]">Licencia</div>
                    <div className="font-bold text-slate-800 dark:text-neutral-200">CC BY-NC-SA 4.0</div>
                  </div>
                </div>
              </div>

              {/* Observaciones del Equipo Revisor */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                    <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                      02
                    </span>
                    <span>Observaciones del equipo revisor docente</span>
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-neutral-500">
                    Podés responder sin perder tu lugar en la cola.
                  </span>
                </div>

                {/* Comentario del Revisor Docente */}
                <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-amber-950/20 border border-blue-200 dark:border-amber-600/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-[10px] flex items-center justify-center">
                        AM
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Ing. Adrián Méndez · Revisor FIUBA / UTN
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-neutral-400">
                      hace 36 min
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-neutral-300 leading-relaxed">
                    “El desarrollo analítico está muy claro y ordenado. Antes de otorgar la homologación oficial necesitamos que indiques la orientación inducida de la curva C en la página 11 y agregues la fuente del enunciado oficial de cátedra.”
                  </p>
                </div>

                {/* Respuesta del Estudiante */}
                <form onSubmit={handleSendCorrection} className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                      Tu respuesta al revisor
                    </label>
                    <textarea
                      rows={2}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#1a1714] border border-slate-200 dark:border-[#2f2720] text-xs text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                      placeholder="Escribí tus aclaraciones para el docente..."
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => alert('Seleccioná el archivo PDF corregido...')}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#2f2720] text-xs font-semibold text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-[#25201b]"
                      >
                        <Paperclip className="w-3.5 h-3.5" />
                        <span>Adjuntar versión corregida</span>
                      </button>
                      {attachedFile && (
                        <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                          {attachedFile}
                        </span>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-sm transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{replySent ? 'Corrección Enviada' : 'Enviar corrección'}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Columna Derecha: Control Editorial & Historial (5 cols) */}
            <div className="lg:col-span-5 space-y-5">
              {/* Checklist de Control Editorial */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-3">
                <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                  Control editorial
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#1a1714]">
                    <span className="text-slate-700 dark:text-neutral-300">Legibilidad y OCR</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">✓ Aprobado</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#1a1714]">
                    <span className="text-slate-700 dark:text-neutral-300">Datos personales</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">✓ Sin datos sensibles</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#1a1714]">
                    <span className="text-slate-700 dark:text-neutral-300">Notación matemática</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">✓ ISO 80000-2</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#1a1714]">
                    <span className="text-slate-700 dark:text-neutral-300">Fuente del enunciado</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">○ En verificación</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 dark:bg-[#1a1714]">
                    <span className="text-slate-700 dark:text-neutral-300">Orientación de C</span>
                    <span className="font-bold text-amber-600 dark:text-amber-400">○ Corrección adjunta</span>
                  </div>
                </div>
              </div>

              {/* Actividad Reciente */}
              <div className="p-5 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-2.5">
                <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                  Actividad reciente
                </div>
                <div className="space-y-2 text-[11px] text-slate-600 dark:text-neutral-400 leading-tight">
                  <div className="flex items-center justify-between">
                    <span>• Revisor asignado (Ing. Méndez)</span>
                    <span className="font-mono text-[10px] text-slate-400">10:12 hs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• OCR completado (98% precisión)</span>
                    <span className="font-mono text-[10px] text-slate-400">09:58 hs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• Filtro de privacidad aprobado</span>
                    <span className="font-mono text-[10px] text-slate-400">09:57 hs</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>• Material recibido en servidor</span>
                    <span className="font-mono text-[10px] text-slate-400">18:42 hs</span>
                  </div>
                </div>
              </div>

              {/* Botón de Retirar Publicación */}
              <button
                type="button"
                onClick={() => {
                  if (confirm('¿Estás seguro de que deseas retirar esta publicación de la cola de homologación?')) {
                    onClose();
                  }
                }}
                className="w-full py-2.5 px-3 rounded-xl border border-rose-200 dark:border-rose-900/40 text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
              >
                Retirar publicación de la cola
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
