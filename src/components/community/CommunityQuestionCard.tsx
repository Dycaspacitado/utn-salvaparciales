import React, { useState } from 'react';
import {
  ChevronUp,
  ChevronDown,
  MessageSquare,
  Eye,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Sparkles,
  Send,
  CornerDownRight,
  Bookmark,
  Share2,
  ShieldCheck,
  Award,
} from 'lucide-react';
import { CommunityQuestion, CommunityAnswer } from '@/types/community';
import { FormattedMathText } from '@/components/common/FormattedMathText';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface CommunityQuestionCardProps {
  question: CommunityQuestion;
  onVoteQuestion: (questionId: string, direction: 'up' | 'down') => void;
  onVoteAnswer: (questionId: string, answerId: string) => void;
  onAddAnswer: (questionId: string, content: string) => void;
  onSelectExercise?: (unitId: string, exerciseId: string) => void;
}

export const CommunityQuestionCard: React.FC<CommunityQuestionCardProps> = ({
  question,
  onVoteQuestion,
  onVoteAnswer,
  onAddAnswer,
  onSelectExercise,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [newReplyText, setNewReplyText] = useState('');
  const [copiedId, setCopiedId] = useState(false);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handleAddReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReplyText.trim()) return;
    onAddAnswer(question.id, newReplyText);
    setNewReplyText('');
    setShowReplyBox(false);
    setIsExpanded(true);
  };

  const insertLaTeXSnippet = (snippet: string) => {
    setNewReplyText((prev) => prev + snippet);
  };

  return (
    <article className="rounded-3xl p-5 sm:p-7 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all space-y-5">
      
      {/* 1. Header: Badges, University & Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Subject Badge */}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#eff6ff] dark:bg-amber-500/10 text-[#0066cc] dark:text-amber-400 border border-[#bfdbfe] dark:border-amber-500/20 text-xs font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-400" />
            {question.subject}
          </span>

          {/* University Badge */}
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-[#24201c] text-slate-700 dark:text-neutral-300 border border-slate-200 dark:border-neutral-700">
            {question.university}
          </span>

          {/* Status Badge */}
          {question.statusBadge === 'Respuesta de Cátedra' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30 text-xs font-bold">
              <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              {question.statusBadge}
            </span>
          )}

          {question.statusBadge === 'Docente Verificado' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              {question.statusBadge}
            </span>
          )}

          {question.statusBadge === 'Con Solución Validada' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-blue-50 dark:bg-sky-500/15 text-blue-800 dark:text-sky-300 border border-blue-200 dark:border-sky-500/30 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#0066cc] dark:text-sky-400" />
              {question.statusBadge}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400 dark:text-neutral-500 font-mono">
          <span>{question.timeAgo}</span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {question.viewsCount}
          </span>
        </div>
      </div>

      {/* 2. Main Question Section (Vote buttons + Title & Text) */}
      <div className="flex items-start gap-3 sm:gap-5">
        {/* Voting Pillar */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 p-1.5 sm:p-2 shrink-0 select-none">
          <button
            onClick={() => onVoteQuestion(question.id, 'up')}
            className={`p-1.5 rounded-xl transition-all ${
              question.userVote === 'up'
                ? 'bg-blue-100 text-[#0066cc] dark:bg-amber-500/20 dark:text-amber-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 hover:bg-slate-200/50 dark:hover:bg-neutral-800'
            }`}
            title="Votar a favor (+1)"
          >
            <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>

          <span
            className={`text-xs sm:text-sm font-black my-0.5 font-mono ${
              question.votes > 0
                ? 'text-[#0066cc] dark:text-amber-400'
                : question.votes < 0
                ? 'text-rose-500'
                : 'text-slate-600 dark:text-neutral-400'
            }`}
          >
            {question.votes}
          </span>

          <button
            onClick={() => onVoteQuestion(question.id, 'down')}
            className={`p-1.5 rounded-xl transition-all ${
              question.userVote === 'down'
                ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-neutral-200 hover:bg-slate-200/50 dark:hover:bg-neutral-800'
            }`}
            title="Votar en contra (-1)"
          >
            <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Question Body */}
        <div className="flex-1 space-y-3 min-w-0">
          <h2 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 dark:text-slate-100 leading-snug">
            {question.title}
          </h2>

          <div className="text-xs sm:text-sm text-slate-700 dark:text-neutral-300 leading-relaxed space-y-2">
            <FormattedMathText
              text={question.content}
              inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
            />
          </div>

          {/* Student's Attempt Box (Figma Spec: "MI INTENTO") */}
          {question.myAttempt && (
            <div className="rounded-2xl p-3.5 sm:p-4 bg-slate-50 dark:bg-[#151311] border border-slate-200 dark:border-neutral-800 space-y-1.5">
              <div className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500 dark:text-neutral-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0066cc] dark:bg-amber-400" />
                PLANTEO Y DESARROLLO DEL ALUMNO
              </div>
              <div className="text-xs sm:text-sm text-slate-800 dark:text-neutral-200 leading-relaxed font-sans">
                <FormattedMathText
                  text={question.myAttempt}
                  inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
                />
              </div>
            </div>
          )}

          {/* Linked Exercise Badge Action */}
          {question.exerciseId && (
            <div className="pt-1">
              <button
                onClick={() => {
                  if (onSelectExercise && question.unitId && question.exerciseId) {
                    onSelectExercise(question.unitId, question.exerciseId);
                  }
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#eff6ff] hover:bg-[#dbeafe] text-[#0066cc] dark:bg-[#24201c] dark:hover:bg-[#2e2a25] dark:text-amber-400 border border-[#bfdbfe] dark:border-neutral-700 transition-colors"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>{question.exerciseBadge || 'Ver ejercicio oficial en plataforma'}</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 3. Footer: Author details, Tags, and Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-neutral-800/80 text-xs">
        {/* Author info */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#0066cc] to-sky-400 dark:from-amber-500 dark:to-yellow-400 flex items-center justify-center text-white dark:text-slate-950 font-bold text-[10px] shadow-sm">
            {question.authorInitials}
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-slate-800 dark:text-neutral-200 text-xs leading-none">
              {question.author}
            </span>
            <span className="text-[10px] text-slate-500 dark:text-neutral-400 font-mono mt-0.5">
              {question.university}
            </span>
          </div>
        </div>

        {/* Right Action buttons */}
        <div className="flex items-center gap-2">
          {/* Share */}
          <button
            onClick={handleShare}
            className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:text-neutral-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
            title="Copiar enlace a consulta"
          >
            <Share2 className="w-4 h-4" />
          </button>
          {copiedId && (
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
              ¡Copiado!
            </span>
          )}

          {/* Quick Reply Button */}
          <button
            onClick={() => {
              setShowReplyBox(!showReplyBox);
              setIsExpanded(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold bg-slate-100 hover:bg-slate-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-slate-700 dark:text-neutral-200 transition-colors"
          >
            <CornerDownRight className="w-3.5 h-3.5" />
            <span>Responder</span>
          </button>

          {/* Toggle Expand Answers */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold transition-all shadow-sm ${
              isExpanded
                ? 'bg-black text-white dark:bg-amber-500 dark:text-slate-950'
                : 'bg-[#eff6ff] text-[#0066cc] hover:bg-[#dbeafe] dark:bg-amber-500/10 dark:text-amber-400 dark:hover:bg-amber-500/20 border border-[#bfdbfe] dark:border-amber-500/30'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>
              {isExpanded
                ? `Ocultar respuestas (${question.answers.length})`
                : `Ver respuestas (${question.answers.length})`}
            </span>
          </button>
        </div>
      </div>

      {/* 4. Expandable Thread View (Figma Spec 1:960 / 1:1121) */}
      {isExpanded && (
        <div className="pt-4 border-t border-slate-200 dark:border-neutral-800 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between text-xs pb-1">
            <h3 className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Respuestas Académicas ({question.answers.length})
            </h3>
            <span className="text-[11px] font-mono text-slate-400 dark:text-neutral-500">
              Ordenado por: Docentes y Más Votadas
            </span>
          </div>

          {/* List of Answers */}
          <div className="space-y-3.5">
            {question.answers.map((ans) => (
              <div
                key={ans.id}
                className={`rounded-2xl p-4 sm:p-5 border transition-all ${
                  ans.isAccepted
                    ? 'bg-[#eff6ff]/70 dark:bg-[#24201c] border-[#bfdbfe] dark:border-amber-500/30 shadow-sm'
                    : 'bg-slate-50/70 dark:bg-[#151311] border-slate-200 dark:border-neutral-800'
                }`}
              >
                {/* Answer Author Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        ans.isTeacher
                          ? 'bg-emerald-600 text-white dark:bg-emerald-500 dark:text-slate-950 shadow-sm'
                          : 'bg-slate-200 text-slate-700 dark:bg-neutral-800 dark:text-neutral-300'
                      }`}
                    >
                      {ans.avatarText}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {ans.author}
                        </span>
                        {ans.isTeacher && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30">
                            <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            DOCENTE
                          </span>
                        )}
                        {ans.isAccepted && (
                          <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-amber-500/20 text-[#0066cc] dark:text-amber-400 border border-blue-300 dark:border-amber-500/30">
                            <CheckCircle2 className="w-3 h-3 text-[#0066cc] dark:text-amber-400" />
                            RESPUESTA ACEPTADA
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-500 dark:text-neutral-400 font-mono">
                        {ans.authorRole} • {ans.timeAgo}
                      </span>
                    </div>
                  </div>

                  {/* Answer Upvote Button */}
                  <button
                    onClick={() => onVoteAnswer(question.id, ans.id)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-700 hover:border-[#0066cc] dark:hover:border-amber-500 text-slate-700 dark:text-neutral-200 text-xs font-mono font-bold transition-colors shadow-xs"
                    title="Votar utilidad de esta respuesta"
                  >
                    <ChevronUp className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
                    <span>{ans.votes}</span>
                  </button>
                </div>

                {/* Answer Content */}
                <div className="text-xs sm:text-sm text-slate-800 dark:text-neutral-200 leading-relaxed space-y-2.5">
                  <FormattedMathText
                    text={ans.content}
                    inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
                  />
                </div>

                {/* Mathematical Proof Snippet Box (Figma Spec: "Demostración") */}
                {ans.mathSnippet && (
                  <div className="mt-3 p-3.5 rounded-xl bg-white dark:bg-[#100e0c] border border-slate-200 dark:border-neutral-800 text-center overflow-x-auto shadow-inner">
                    <KaTeXMath math={ans.mathSnippet} block />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Inline Reply Form */}
          {showReplyBox && (
            <form
              onSubmit={handleAddReplySubmit}
              className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-[#bfdbfe] dark:border-amber-500/30 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0066cc] dark:text-amber-400" />
                  Escribe tu respuesta con fundamentación física o matemática
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => insertLaTeXSnippet('$\\frac{a}{b}$')}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300"
                  >
                    Fracción
                  </button>
                  <button
                    type="button"
                    onClick={() => insertLaTeXSnippet('$\\sqrt{x}$')}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300"
                  >
                    Raíz
                  </button>
                  <button
                    type="button"
                    onClick={() => insertLaTeXSnippet('$\\vec{v}$')}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-neutral-300"
                  >
                    Vector
                  </button>
                </div>
              </div>

              <textarea
                value={newReplyText}
                onChange={(e) => setNewReplyText(e.target.value)}
                placeholder="Explicá el razonamiento paso a paso, citando hipótesis y ecuaciones canónicas. Usá $...$ para fórmulas matemáticas inline."
                rows={3}
                className="w-full p-3 rounded-xl bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
              />

              {/* Real-time Math Preview if any $ is typed */}
              {newReplyText.includes('$') && (
                <div className="p-2.5 rounded-xl bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 text-xs text-slate-700 dark:text-neutral-300">
                  <span className="font-mono text-[10px] text-slate-400 dark:text-neutral-500 block mb-1">
                    VISTA PREVIA LATEX:
                  </span>
                  <FormattedMathText
                    text={newReplyText}
                    inlineMathClassName="text-[#0066cc] dark:text-amber-400 font-semibold"
                  />
                </div>
              )}

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowReplyBox(false)}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-neutral-400 dark:hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={!newReplyText.trim()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 disabled:opacity-50 transition-all shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publicar Respuesta</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </article>
  );
};
