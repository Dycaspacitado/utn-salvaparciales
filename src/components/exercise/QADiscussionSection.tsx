import React, { useState, useEffect } from 'react';
import { QADiscussionItem } from '@/types/exercise';
import { MessageSquare, ThumbsUp, CheckCircle, Send, Paperclip, Code2 } from 'lucide-react';
import { FormattedMathText } from '@/components/common/FormattedMathText';

interface QADiscussionSectionProps {
  qaList?: QADiscussionItem[];
}

const DEFAULT_QA_ITEMS: QADiscussionItem[] = [
  {
    id: 'qa-default-1',
    author: 'Nicolás G.',
    university: 'UTN FRBA',
    timeAgo: 'Hace 4 horas',
    question: 'En el paso 3, ¿por qué el vector normal en el planteo de referencia apunta en esa dirección y no en la contraria? Me confundo siempre con el signo cuando despejo la función implícita.',
    votes: 7,
    answers: [
      {
        author: 'Martín Varela',
        role: 'AYUDANTE DE 1RA · CÁTEDRA UTN',
        isTeacher: true,
        timeAgo: 'Hace 2 horas',
        votes: 18,
        text: '¡Hola Nicolás! Excelente duda de parcial. Si definís el sistema orientado según la convención de cátedra, la normal saliente garantiza la coherencia con la regla de la mano derecha. Recordá que invertir la orientación cambia el signo del resultado.',
      },
    ],
  },
  {
    id: 'qa-default-2',
    author: 'Camila R.',
    university: 'Exactas UBA / FIUBA',
    timeAgo: 'Ayer',
    question: '¡Gracias por el tip del método simplificado! En la cursada siempre nos hacían integrar el camino más largo y tardaba el triple con riesgo de pifiarle a las cuentas.',
    votes: 12,
    answers: [],
  },
];

export const QADiscussionSection: React.FC<QADiscussionSectionProps> = ({ qaList }) => {
  const resolvedItems = (qaList && qaList.length > 0) ? qaList : DEFAULT_QA_ITEMS;

  const [questions, setQuestions] = useState<QADiscussionItem[]>(resolvedItems);
  const [newQuestion, setNewQuestion] = useState('');
  const [isLaTeXActive, setIsLaTeXActive] = useState(false);

  useEffect(() => {
    setQuestions((qaList && qaList.length > 0) ? qaList : DEFAULT_QA_ITEMS);
    setNewQuestion('');
    setIsLaTeXActive(false);
  }, [qaList]);

  const handleVote = (qId: string) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === qId ? { ...q, votes: q.votes + 1 } : q))
    );
  };

  const handleAnswerVote = (qId: string, aIdx: number) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === qId) {
          const newAns = [...q.answers];
          newAns[aIdx] = { ...newAns[aIdx], votes: newAns[aIdx].votes + 1 };
          return { ...q, answers: newAns };
        }
        return q;
      })
    );
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newQuestion.trim()) return;
    const newQ: QADiscussionItem = {
      id: `q-${Date.now()}`,
      author: 'Estudiante Universitario',
      university: 'UTN FRBA',
      timeAgo: 'Recién',
      question: newQuestion,
      votes: 1,
      answers: [],
    };
    setQuestions([newQ, ...questions]);
    setNewQuestion('');
  };

  return (
    <section className="rounded-3xl p-6 sm:p-7 bg-white dark:bg-[#1d1b19] border border-slate-200 dark:border-[#373432] shadow-xs space-y-6 transition-colors">
      
      {/* Header matching Figma */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-[#373432]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-blue-500/10 border border-blue-500/30 dark:bg-amber-500/15 dark:border-amber-500/30 flex items-center justify-center text-[#0066cc] dark:text-amber-400 shrink-0">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-[#f8fafc] flex items-center gap-2">
              Consultas y Discusión de Cátedra
            </h3>
            <p className="text-xs text-slate-500 dark:text-[#a08e7a]">
              Respuestas verificadas por docentes y ayudantes universitarios.
            </p>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#ddf8ec] dark:bg-[#2c2a27] text-[#0aa875] dark:text-[#34d399] border border-[#a7f3d0] dark:border-neutral-800 text-[10px] font-bold font-mono">
          <span className="w-2 h-2 rounded-full bg-[#0aa875] dark:bg-[#34d399] animate-pulse" />
          COMUNIDAD ACTIVA · 48 h
        </div>
      </div>

      {/* Question Composer matching Figma "Question composer / New Question Input Box" */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#eff4ff] dark:bg-[#100e0c] border border-blue-200/80 dark:border-[#373432] space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-200/80 dark:bg-[#2c2a27] text-[#0051d5] dark:text-amber-400 font-bold text-xs flex items-center justify-center shrink-0 border border-blue-300 dark:border-amber-500/30">
            NG
          </div>
          <div className="flex-1 min-w-0">
            <textarea
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="¿Tenés una duda sobre el paso o la formulación? Preguntale al ayudante o a tus compañeros (soporta $...$ para LaTeX)..."
              rows={2}
              className="w-full bg-white dark:bg-[#211f1d] border border-slate-200 dark:border-[#373432] rounded-xl p-3 text-xs sm:text-sm text-slate-900 dark:text-[#e7e1de] placeholder:text-slate-400 dark:placeholder:text-[#a08e7a] focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setIsLaTeXActive(!isLaTeXActive);
                setNewQuestion((prev) => prev ? `${prev} $x(t) = $` : '$x(t) = $');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-colors border ${
                isLaTeXActive
                  ? 'bg-blue-100 dark:bg-amber-500/20 text-[#0066cc] dark:text-amber-400 border-blue-300 dark:border-amber-500/40'
                  : 'bg-white dark:bg-[#211f1d] text-slate-600 dark:text-[#a08e7a] border-slate-200 dark:border-[#373432] hover:bg-slate-50'
              }`}
            >
              <Code2 className="w-3 h-3" />
              <span>LaTeX</span>
            </button>

            <button
              type="button"
              onClick={() => alert('Función de adjuntar apuntes disponible próximamente.')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-[#211f1d] text-slate-600 dark:text-[#a08e7a] border border-slate-200 dark:border-[#373432] hover:bg-slate-50 transition-colors"
            >
              <Paperclip className="w-3 h-3" />
              <span>Adjuntar apunte</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={!newQuestion.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-black dark:bg-amber-500 hover:bg-neutral-800 dark:hover:bg-amber-400 disabled:opacity-50 text-white dark:text-slate-950 text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <Send className="w-3 h-3" />
            <span>Publicar Consulta</span>
          </button>
        </div>
      </div>

      {/* Threads / Comments List */}
      <div className="space-y-4">
        {questions.map((item) => (
          <div
            key={item.id}
            data-audit-card="qa-item"
            className="p-5 rounded-2xl bg-slate-50/70 dark:bg-[#100e0c] border border-slate-200 dark:border-[#373432] space-y-3.5 hover:border-slate-300 dark:hover:border-neutral-700 transition-all overflow-hidden"
          >
            {/* Cabecera del comentario */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-[#2c2a27] text-[#0066cc] dark:text-amber-400 font-bold text-[11px] flex items-center justify-center shrink-0 border border-blue-200 dark:border-neutral-700">
                  {item.author.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs min-w-0">
                  <span className="font-bold text-slate-900 dark:text-[#f8fafc]">{item.author}</span>
                  <span className="px-2 py-0.5 rounded bg-white dark:bg-[#211f1d] text-[#0066cc] dark:text-amber-400 font-mono text-[10px] border border-slate-200 dark:border-[#373432] font-semibold max-w-full break-words">
                    {item.university}
                  </span>
                  <span className="text-slate-400 dark:text-[#a08e7a] text-[11px]">• {item.timeAgo}</span>
                </div>
              </div>

              <button
                onClick={() => handleVote(item.id)}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#211f1d] hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-700 dark:text-[#e7e1de] text-xs font-semibold border border-slate-200 dark:border-[#373432] transition-colors"
                title="Votar utilidad"
              >
                <ThumbsUp className="w-3 h-3 text-[#0066cc] dark:text-amber-500" />
                <span>{item.votes}</span>
              </button>
            </div>

            {/* Texto de la pregunta */}
            <div className="text-xs sm:text-sm text-slate-800 dark:text-[#e7e1de] leading-relaxed pl-1">
              <FormattedMathText text={item.question} inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold" />
            </div>

            {/* Respuestas del Ayudante / Instructor Reply */}
            {item.answers && item.answers.length > 0 && (
              <div className="space-y-3 pt-1 pl-4 border-l-2 border-blue-400/60 dark:border-amber-500/60">
                {item.answers.map((ans, aIdx) => (
                  <div
                    key={aIdx}
                    data-audit-card="qa-answer"
                    className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-[#2c2a27] border border-blue-200/80 dark:border-amber-500/30 space-y-2 shadow-xs overflow-hidden"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 min-w-0">
                        <span className="text-xs font-bold text-slate-900 dark:text-[#f8fafc]">{ans.author}</span>
                        {ans.isTeacher && (
                          <span className="inline-flex flex-wrap items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-[#34d399] border border-emerald-500/20 max-w-full break-words">
                            <CheckCircle className="w-3 h-3 text-emerald-500 shrink-0" />
                            <span>{ans.role}</span>
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400 dark:text-[#a08e7a]">• {ans.timeAgo}</span>
                      </div>

                      <button
                        onClick={() => handleAnswerVote(item.id, aIdx)}
                        className="flex items-center gap-1 text-xs text-slate-600 dark:text-[#a08e7a] hover:text-[#0066cc] dark:hover:text-amber-400 font-mono"
                      >
                        <ThumbsUp className="w-3 h-3 text-amber-500" />
                        <span>{ans.votes} votos útiles</span>
                      </button>
                    </div>

                    <div className="text-xs sm:text-[13px] text-slate-700 dark:text-[#e7e1de] leading-relaxed">
                      <FormattedMathText text={ans.text} inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
