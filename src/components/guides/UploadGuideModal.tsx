import React, { useState } from 'react';
import {
  X,
  FileUp,
  Upload,
  CheckCircle2,
  FileText,
  Trash2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Layers,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

interface UploadGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPublicationReview?: () => void;
}

export const UploadGuideModal: React.FC<UploadGuideModalProps> = ({
  isOpen,
  onClose,
  onOpenPublicationReview,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form states
  const [publicationType, setPublicationType] = useState('Guía práctica resuelta');
  const [university, setUniversity] = useState('UTN · Facultad Regional Buenos Aires (FRBA)');
  const [subject, setSubject] = useState('Física I (Mecánica y Óptica)');
  const [catedra, setCatedra] = useState('Cátedra Roitman · Comisión 03');
  const [cycle, setCycle] = useState('1° Cuatrimestre 2026');
  const [unit, setUnit] = useState('Guía 06 · Óptica Geométrica y Refracción');

  // File
  const [fileUploaded, setFileUploaded] = useState(true);
  const [fileName, setFileName] = useState('Guia_06_Optica_Roitman_resuelta.pdf');
  const [fileSize, setFileSize] = useState('8,4 MB · 24 páginas · OCR 98%');

  // Metadata
  const [publicTitle, setPublicTitle] = useState(
    'Guía 06 resuelta — Ley de Snell, refracción en prismas y láminas de caras paralelas'
  );
  const [description, setDescription] = useState(
    'Demostraciones paso a paso bajo canon oficial UTN FRBA, deducciones trigonométricas completas sin saltos y diagrama de rayos 1:1.'
  );
  const [keywords, setKeywords] = useState('Snell · refracción · ángulo límite · reflexión total · Descartes');

  // Licenses
  const [ownMaterial, setOwnMaterial] = useState(true);
  const [privacyCleared, setPrivacyCleared] = useState(true);
  const [ccLicense, setCcLicense] = useState(true);

  // Submission state
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ownMaterial || !privacyCleared || !ccLicense) {
      alert('Por favor confirmá las licencias y la protección de datos personales.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setStep(1);
    onClose();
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
              <Sparkles className="w-3 h-3" />
              CONTRIBUCIÓN ACADÉMICA
            </span>
            <span className="text-slate-400 dark:text-neutral-600 hidden sm:inline">•</span>
            <span className="font-bold text-slate-800 dark:text-neutral-200 hidden sm:inline">
              Homologación bajo Estándar ISO 80000-2
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-[#25201a] text-slate-500 dark:text-neutral-400 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          /* Pantalla de Éxito y Redirección a Seguimiento */
          <div className="p-8 sm:p-12 text-center space-y-6 max-w-lg mx-auto my-auto">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-blue-50 dark:bg-amber-950/40 text-[11px] font-mono font-bold text-blue-700 dark:text-amber-400 mb-2">
                ID ASIGNADO: #SP-24819
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-neutral-100">
                ¡Material Enviado a Homologación Docente!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-2 leading-relaxed">
                El archivo ingresó al flujo de revisión automática (OCR + detección de datos sensibles) y será auditado por el equipo de ayudantes y JTPs en las próximas 24–48 horas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              {onOpenPublicationReview && (
                <button
                  type="button"
                  onClick={() => {
                    handleReset();
                    onOpenPublicationReview();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Ver Estado de la Publicación</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-200 dark:border-[#2f2720] text-slate-700 dark:text-neutral-300 font-bold text-xs hover:bg-slate-50 dark:hover:bg-[#1f1b17]"
              >
                Cerrar y Volver
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
            {/* Columna Izquierda: Formulario (8 cols) */}
            <div className="lg:col-span-8 p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-neutral-100 tracking-tight">
                  Subí una guía o enunciado
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mt-1">
                  Completá la ficha académica, revisá la calidad del archivo y enviá el material al equipo de verificación.
                </p>
              </div>

              {/* Stepper de 4 Pasos */}
              <div className="grid grid-cols-4 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-[#1a1714] text-xs font-bold text-center">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`py-2 px-1 rounded-xl transition-all ${
                    step === 1
                      ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400'
                  }`}
                >
                  1 · Clasificación
                </button>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`py-2 px-1 rounded-xl transition-all ${
                    step === 2
                      ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400'
                  }`}
                >
                  2 · Archivos
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className={`py-2 px-1 rounded-xl transition-all ${
                    step === 3
                      ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400'
                  }`}
                >
                  3 · Metadatos
                </button>
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className={`py-2 px-1 rounded-xl transition-all ${
                    step === 4
                      ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                      : 'text-slate-600 dark:text-neutral-400'
                  }`}
                >
                  4 · Revisión
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* PASO 1: Clasificación del Material */}
                {step === 1 && (
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181512] border border-slate-200/80 dark:border-[#2a241e] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                      <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                        01
                      </span>
                      <span>Clasificación del material académico</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                          Tipo de publicación
                        </label>
                        <select
                          value={publicationType}
                          onChange={(e) => setPublicationType(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                        >
                          <option>Guía práctica resuelta</option>
                          <option>1° Parcial Presencial</option>
                          <option>2° Parcial Presencial</option>
                          <option>Recuperatorio / Final</option>
                          <option>Apunte teórico de cátedra</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                          Universidad / Facultad
                        </label>
                        <select
                          value={university}
                          onChange={(e) => setUniversity(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                        >
                          <option>UTN · Facultad Regional Buenos Aires (FRBA)</option>
                          <option>UTN · Facultad Regional Córdoba (FRC)</option>
                          <option>UBA · Facultad de Ingeniería (FIUBA)</option>
                          <option>UBA · Exactas (FCEyN)</option>
                          <option>ITBA (Instituto Tecnológico)</option>
                          <option>UNLP (Ingeniería y Exactas)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                          Materia
                        </label>
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Física I (Mecánica y Óptica)"
                          className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                          Cátedra / Comisión
                        </label>
                        <input
                          type="text"
                          value={catedra}
                          onChange={(e) => setCatedra(e.target.value)}
                          placeholder="Cátedra Roitman · Comisión 03"
                          className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                          Ciclo lectivo
                        </label>
                        <input
                          type="text"
                          value={cycle}
                          onChange={(e) => setCycle(e.target.value)}
                          placeholder="1° Cuatrimestre 2026"
                          className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                          Unidad / Guía
                        </label>
                        <input
                          type="text"
                          value={unit}
                          onChange={(e) => setUnit(e.target.value)}
                          placeholder="Guía 06 · Óptica Geométrica"
                          className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* PASO 2: Archivos y Calidad */}
                {step === 2 && (
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181512] border border-slate-200/80 dark:border-[#2a241e] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                      <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                        02
                      </span>
                      <span>Archivos y calidad de lectura</span>
                    </div>

                    {/* Drag and Drop Zone */}
                    <div className="border-2 border-dashed border-slate-300 dark:border-[#2f2720] rounded-2xl p-6 sm:p-8 text-center hover:border-blue-500 dark:hover:border-amber-500 transition-colors bg-white dark:bg-[#141210] cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto text-blue-600 dark:text-amber-400 mb-2" />
                      <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                        Arrastrá los archivos o hacé clic para buscarlos
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-neutral-400 mt-1">
                        Aceptamos PDF, PNG, JPG o ZIP. Máximo 40 MB por archivo.
                      </div>
                      <div className="text-[10px] text-slate-400 dark:text-neutral-500 mt-1">
                        Escaneo nítido, páginas derechas y sin datos personales visibles.
                      </div>
                    </div>

                    {/* Archivo cargado preview */}
                    {fileUploaded && (
                      <div className="flex items-center justify-between p-3.5 rounded-xl bg-white dark:bg-[#141210] border border-blue-200 dark:border-[#2f2720]">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-amber-500/15 text-blue-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-slate-900 dark:text-neutral-100">
                              {fileName}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-neutral-400">
                              {fileSize}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/40 text-[10px] font-bold text-emerald-700 dark:text-emerald-400">
                            LISTO
                          </span>
                          <button
                            type="button"
                            onClick={() => setFileUploaded(false)}
                            className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#201c18] text-slate-400 hover:text-rose-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* PASO 3: Datos Académicos y Autoría */}
                {step === 3 && (
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181512] border border-slate-200/80 dark:border-[#2a241e] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                      <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                        03
                      </span>
                      <span>Datos académicos y autoría</span>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                        <span>Título público</span>
                        <span className="text-[10px] text-slate-500 font-normal">
                          {publicTitle.length} / 120 caracteres
                        </span>
                      </div>
                      <input
                        type="text"
                        value={publicTitle}
                        onChange={(e) => setPublicTitle(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                        Descripción de la resolución
                      </label>
                      <textarea
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-800 dark:text-neutral-300 mb-1">
                        Temas y palabras clave (separados por ·)
                      </label>
                      <input
                        type="text"
                        value={keywords}
                        onChange={(e) => setKeywords(e.target.value)}
                        className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs sm:text-sm text-slate-900 dark:text-neutral-100 focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
                      />
                    </div>
                  </div>
                )}

                {/* PASO 4: Revisión y Licencias */}
                {step === 4 && (
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#181512] border border-slate-200/80 dark:border-[#2a241e] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-amber-400">
                      <span className="w-5 h-5 rounded-md bg-blue-100 dark:bg-amber-500/20 flex items-center justify-center font-mono">
                        04
                      </span>
                      <span>Revisión final y compromiso ético</span>
                    </div>

                    {/* Resumen */}
                    <div className="p-4 rounded-xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2f2720] text-xs space-y-2">
                      <div className="font-bold text-slate-900 dark:text-neutral-100">
                        {publicTitle}
                      </div>
                      <div className="text-slate-500 dark:text-neutral-400 text-[11px]">
                        {university} · {subject} · {catedra}
                      </div>
                      <div className="text-slate-500 dark:text-neutral-400 text-[11px]">
                        Archivo: {fileName} ({fileSize})
                      </div>
                    </div>

                    {/* Checkboxes de Licencia */}
                    <div className="space-y-2.5 pt-1 text-xs">
                      <label className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-neutral-300">
                        <input
                          type="checkbox"
                          checked={ownMaterial}
                          onChange={(e) => setOwnMaterial(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 dark:border-neutral-700 text-blue-600 dark:text-amber-500 focus:ring-0"
                          required
                        />
                        <span>El material es de mi autoría o cuento con autorización para compartirlo.</span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-neutral-300">
                        <input
                          type="checkbox"
                          checked={privacyCleared}
                          onChange={(e) => setPrivacyCleared(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 dark:border-neutral-700 text-blue-600 dark:text-amber-500 focus:ring-0"
                          required
                        />
                        <span>Eliminé nombres, padrones, firmas y calificaciones personales de las imágenes/hojas.</span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer text-slate-700 dark:text-neutral-300">
                        <input
                          type="checkbox"
                          checked={ccLicense}
                          onChange={(e) => setCcLicense(e.target.checked)}
                          className="mt-0.5 rounded border-slate-300 dark:border-neutral-700 text-blue-600 dark:text-amber-500 focus:ring-0"
                          required
                        />
                        <span>Acepto la licencia académica Creative Commons (CC BY-NC-SA 4.0).</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* Botones de Navegación del Stepper */}
                <div className="flex items-center justify-between pt-2">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s - 1) as any)}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white"
                    >
                      Atrás
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => alert('Borrador guardado localmente en tu cuenta.')}
                      className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 dark:text-neutral-400"
                    >
                      Guardar borrador
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s + 1) as any)}
                      className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all"
                    >
                      <span>Siguiente paso</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-bold text-xs shadow-md transition-all"
                    >
                      <FileUp className="w-4 h-4" />
                      <span>Enviar a Homologación Docente</span>
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Columna Derecha: Panel de Calidad y Criterios (4 cols) */}
            <div className="lg:col-span-4 p-6 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#241e18] bg-slate-50/50 dark:bg-[#171411] space-y-5">
              {/* Puntaje de Calidad Estimada */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-neutral-200">
                    Calidad estimada
                  </span>
                  <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">
                    92%
                  </span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-[#25201b] h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[92%] rounded-full" />
                </div>
                <div className="space-y-1 text-[11px] text-slate-600 dark:text-neutral-400 pt-1">
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    ✓ Archivo legible y completo
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    ✓ Materia y cátedra identificadas
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                    ✓ Descripción específica
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-400 dark:text-neutral-500">
                    ○ Falta citar páginas de bibliografía
                  </div>
                </div>
              </div>

              {/* Qué Publicamos (Criterios de Cátedra) */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#141210] border border-slate-200 dark:border-[#2a241e] space-y-2">
                <div className="text-xs font-bold text-slate-800 dark:text-neutral-200">
                  Antes de enviar
                </div>
                <ul className="text-[11px] text-slate-600 dark:text-neutral-400 space-y-1 leading-relaxed">
                  <li>• Enunciado oficial completo y ordenado</li>
                  <li>• Desarrollo analítico sin saltos algebraicos</li>
                  <li>• Notación de cátedra ISO 80000-2</li>
                  <li>• Fuentes o comisiones citadas con precisión</li>
                </ul>
              </div>

              {/* Privacidad Automática */}
              <div className="p-4 rounded-2xl bg-blue-50/60 dark:bg-[#1e1914] border border-blue-200/60 dark:border-[#352a1f] space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-800 dark:text-amber-400">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Control automático de privacidad</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-neutral-400 leading-relaxed">
                  Detectamos padrones, firmas y rostros antes de enviar el material a revisión humana de los ayudantes.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
