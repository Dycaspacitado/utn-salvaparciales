import React, { useState } from 'react';
import { X, Sparkles, Send, HelpCircle, BookOpen, GraduationCap, Eye } from 'lucide-react';
import { CommunityQuestion, CommunitySubject } from '@/types/community';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface NewQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newQuestion: Omit<CommunityQuestion, 'id' | 'votes' | 'viewsCount' | 'timeAgo' | 'answers' | 'answersCount'>) => void;
}

export const NewQuestionModal: React.FC<NewQuestionModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState<CommunitySubject>('Física I');
  const [university, setUniversity] = useState('UTN FRBA');
  const [authorName, setAuthorName] = useState('Nicolás G.');
  const [content, setContent] = useState('');
  const [myAttempt, setMyAttempt] = useState('');
  const [exerciseRef, setExerciseRef] = useState('');
  const [previewTab, setPreviewTab] = useState<'write' | 'preview'>('write');

  if (!isOpen) return null;

  const handleInsertFormula = (formula: string, target: 'content' | 'attempt') => {
    if (target === 'content') {
      setContent((prev) => prev + formula);
    } else {
      setMyAttempt((prev) => prev + formula);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const initials = authorName
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase() || 'AL';

    onSubmit({
      title: title.trim(),
      subject: subject === 'Todas las materias' ? 'Física I' : subject,
      university,
      author: authorName.trim(),
      authorInitials: initials,
      authorRole: `Estudiante · ${university}`,
      content: content.trim(),
      myAttempt: myAttempt.trim() ? myAttempt.trim() : undefined,
      mainFormula: content.includes('$') ? content.split('$')[1] : undefined,
      status: 'in_debate',
      statusBadge: 'En Debate',
      exerciseBadge: exerciseRef.trim() ? exerciseRef.trim() : undefined,
      tags: [subject, university, 'Consulta Estudiantil'],
    });

    // Reset and close
    setTitle('');
    setContent('');
    setMyAttempt('');
    setExerciseRef('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="w-full max-w-2xl my-8 rounded-3xl bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 shadow-2xl p-6 sm:p-8 space-y-6 text-slate-900 dark:text-slate-100 relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
          title="Cerrar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 pr-8">
          <div className="w-12 h-12 rounded-2xl bg-[#eff6ff] dark:bg-amber-500/15 border border-[#bfdbfe] dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">
              Crear Nueva Consulta Académica
            </h2>
            <p className="text-xs text-slate-500 dark:text-neutral-400 mt-0.5">
              Formulá tu duda con notación formal para que docentes y ayudantes puedan auditar el planteo.
            </p>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          {/* Row 1: Subject, University & Author */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold mb-1.5 text-slate-700 dark:text-neutral-300">
                Materia
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as CommunitySubject)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100 font-semibold"
              >
                <option value="Física I">Física I</option>
                <option value="Análisis Matemático II">Análisis Matemático II</option>
                <option value="Álgebra">Álgebra</option>
                <option value="Física II">Física II</option>
                <option value="Química General">Química General</option>
              </select>
            </div>

            <div>
              <label className="block font-bold mb-1.5 text-slate-700 dark:text-neutral-300">
                Universidad / Cátedra
              </label>
              <select
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100 font-semibold"
              >
                <option value="UTN FRBA">UTN FRBA</option>
                <option value="FIUBA">FIUBA</option>
                <option value="Exactas UBA">Exactas UBA</option>
                <option value="UNLP">UNLP</option>
                <option value="ITBA">ITBA</option>
              </select>
            </div>

            <div>
              <label className="block font-bold mb-1.5 text-slate-700 dark:text-neutral-300">
                Tu Nombre o Alias
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ej: Nicolás G."
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100 font-semibold"
                required
              />
            </div>
          </div>

          {/* Row 2: Title */}
          <div>
            <label className="block font-bold mb-1.5 text-slate-700 dark:text-neutral-300">
              Título Claro de la Consulta
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Duda sobre convención de signos en ecuación de Descartes (Espejo Cóncavo)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100 text-sm font-semibold"
              required
            />
          </div>

          {/* Row 3: Optional Exercise Reference */}
          <div>
            <label className="block font-bold mb-1.5 text-slate-700 dark:text-neutral-300">
              Número de Guía o Ejercicio Relacionado (Opcional)
            </label>
            <input
              type="text"
              value={exerciseRef}
              onChange={(e) => setExerciseRef(e.target.value)}
              placeholder="Ej: Guía 01 · Ej. 21 (Cazador y blanco en caída libre)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100"
            />
          </div>

          {/* Row 4: Enunciado / Duda with KaTeX Shortcuts and Tabs */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block font-bold text-slate-700 dark:text-neutral-300">
                Planteo de la Duda o Enunciado
              </label>

              {/* Formula Quick Inserters */}
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">LaTeX:</span>
                <button
                  type="button"
                  onClick={() => handleInsertFormula('$\\frac{a}{b}$', 'content')}
                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 text-[10px] font-mono"
                >
                  \frac
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormula('$\\sqrt{x}$', 'content')}
                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 text-[10px] font-mono"
                >
                  \sqrt
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormula('$\\vec{v}$', 'content')}
                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 text-[10px] font-mono"
                >
                  \vec
                </button>
                <button
                  type="button"
                  onClick={() => handleInsertFormula('$\\Delta t$', 'content')}
                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 text-[10px] font-mono"
                >
                  \Delta
                </button>
              </div>
            </div>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Describí claramente el enunciado o qué paso no te convence. Podés usar $...$ para fórmulas en línea y $$...$$ para fórmulas en bloque."
              rows={4}
              className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-sans"
              required
            />
          </div>

          {/* Row 5: Optional "Mi Intento" */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block font-bold text-slate-700 dark:text-neutral-300">
                Tu Intento o Desarrollo Previo (Recomendado según código de cátedra)
              </label>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleInsertFormula('$\\sum F = m \\cdot a$', 'attempt')}
                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 text-[10px] font-mono"
                >
                  \sum F
                </button>
              </div>
            </div>

            <textarea
              value={myAttempt}
              onChange={(e) => setMyAttempt(e.target.value)}
              placeholder="¿Qué fórmulas probaste? ¿Dónde se traba el razonamiento? (Ayuda a que los ayudantes no empiecen de cero)"
              rows={2}
              className="w-full p-3.5 rounded-xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 text-slate-900 dark:text-slate-100 text-xs sm:text-sm font-sans"
            />
          </div>

          {/* Live Preview Panel (Always active if content or attempt has math) */}
          {(content.includes('$') || myAttempt.includes('$')) && (
            <div className="p-4 rounded-2xl bg-[#eff6ff] dark:bg-[#151311] border border-[#bfdbfe] dark:border-neutral-800 space-y-2">
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase text-[#0066cc] dark:text-amber-400">
                <Eye className="w-3.5 h-3.5" />
                VISTA PREVIA EN VIVO (RENDERIZADO KATEX):
              </div>
              <div className="text-xs text-slate-800 dark:text-neutral-200 leading-relaxed font-sans">
                <FormattedMathText
                  text={content || 'Escribe tu enunciado para ver la vista previa...'}
                  inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
                />
              </div>
              {myAttempt && (
                <div className="pt-2 border-t border-[#bfdbfe]/50 dark:border-neutral-800 text-xs text-slate-700 dark:text-neutral-300 font-sans">
                  <span className="font-bold text-[10px] text-slate-500 block mb-0.5">MI INTENTO:</span>
                  <FormattedMathText
                    text={myAttempt}
                    inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
                  />
                </div>
              )}
            </div>
          )}

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100 dark:border-neutral-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={!title.trim() || !content.trim()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 transition-all shadow-md shadow-blue-500/10 dark:shadow-amber-500/20 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Publicar Consulta en Comunidad</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
