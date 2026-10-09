import React from 'react';
import {
  Users,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Sparkles,
  ExternalLink,
  ShieldAlert,
  GraduationCap,
} from 'lucide-react';
import { CommunitySubject } from '@/types/community';

interface CommunitySidebarProps {
  onSelectSubjectFilter?: (subject: CommunitySubject) => void;
  selectedSubject?: CommunitySubject;
}

const ACTIVE_SUBJECTS: { name: CommunitySubject; count: number; code: string }[] = [
  { name: 'Análisis Matemático II', count: 42, code: '61.08 / AM2' },
  { name: 'Física I', count: 31, code: '62.01 / F1' },
  { name: 'Álgebra', count: 26, code: '61.03 / ÁLG' },
  { name: 'Física II', count: 18, code: '62.02 / F2' },
];

const ONLINE_TEACHERS = [
  {
    name: 'Ing. Adrián Méndez',
    role: 'JTP Análisis Matemático II',
    university: 'FIUBA / UTN',
    status: 'online',
  },
  {
    name: 'Lic. Julieta Gómez',
    role: 'Ayudante Física I',
    university: 'UTN FRBA',
    status: 'online',
  },
  {
    name: 'Prof. Marina Paz',
    role: 'Docente Titular Álgebra Lineal',
    university: 'Exactas UBA',
    status: 'online',
  },
  {
    name: 'Dr. Javier Roitman',
    role: 'Profesor Física I & II',
    university: 'UTN FRBA',
    status: 'online',
  },
];

export const CommunitySidebar: React.FC<CommunitySidebarProps> = ({
  onSelectSubjectFilter,
  selectedSubject,
}) => {
  return (
    <aside className="space-y-6">
      
      {/* 1. Materias con más actividad (Figma Spec 1:684 / 1:891) */}
      <div className="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#0066cc] dark:text-amber-400" />
            Materias con Más Actividad
          </h3>
          <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500 uppercase">
            Semanal
          </span>
        </div>

        <div className="space-y-2">
          {ACTIVE_SUBJECTS.map((sub) => {
            const isSelected = selectedSubject === sub.name;
            return (
              <button
                key={sub.name}
                onClick={() => onSelectSubjectFilter && onSelectSubjectFilter(sub.name)}
                className={`w-full flex items-center justify-between p-2.5 rounded-2xl text-xs transition-all ${
                  isSelected
                    ? 'bg-[#eff6ff] text-[#0066cc] border border-[#bfdbfe] dark:bg-amber-500/15 dark:text-amber-400 dark:border-amber-500/30 font-bold'
                    : 'bg-slate-50 dark:bg-[#151311] text-slate-700 dark:text-neutral-300 border border-slate-200/70 dark:border-neutral-800 hover:border-[#0066cc]/40 dark:hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[10px] font-mono text-slate-400 dark:text-neutral-500">
                    {sub.code}
                  </span>
                  <span className="truncate">{sub.name}</span>
                </div>
                <span className="font-mono font-bold text-[11px] px-2 py-0.5 rounded-lg bg-white dark:bg-[#24201c] border border-slate-200 dark:border-neutral-700 text-slate-900 dark:text-neutral-100 shrink-0">
                  {sub.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Ayudantes en Línea (Figma Spec 1:700 / 1:907) */}
      <div className="rounded-3xl p-5 sm:p-6 bg-white dark:bg-[#1c1917] border border-slate-200 dark:border-neutral-800 shadow-sm space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Ayudantes y Docentes en Línea
            </h3>
            <span className="flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              38 ACTIVOS
            </span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-neutral-400 mt-1">
            Disponibles para orientar con criterio de cátedra, no para resolver el parcial por vos.
          </p>
        </div>

        <div className="space-y-3 pt-1">
          {ONLINE_TEACHERS.map((teacher, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 dark:bg-[#151311] border border-slate-200/70 dark:border-neutral-800"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 border border-emerald-300/40 dark:border-emerald-500/30">
                  {teacher.name.split(' ').map((n) => n[0]).slice(1, 3).join('')}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                    {teacher.name}
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-neutral-400 font-mono truncate">
                    {teacher.role} • {teacher.university}
                  </div>
                </div>
              </div>

              <div className="shrink-0 pl-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" title="En línea" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Código de Colaboración y Normas Académicas (Figma Spec 1:717 / 1:924) */}
      <div className="rounded-3xl p-5 sm:p-6 bg-[#eff6ff] dark:bg-[#24201c] border border-[#bfdbfe] dark:border-neutral-700 space-y-3">
        <div className="flex items-center gap-2 text-[#0066cc] dark:text-amber-400">
          <ShieldAlert className="w-4 h-4" />
          <h4 className="text-xs font-bold uppercase tracking-wider">
            Código de Colaboración Universitaria
          </h4>
        </div>

        <p className="text-xs text-slate-700 dark:text-neutral-300 leading-relaxed">
          Mostrá tu intento con lápiz y papel o LaTeX, citá la guía y número de problema, y evitá
          publicar enunciados de evaluaciones en curso. Las respuestas deben fundamentar hipótesis
          y unidades.
        </p>

        <div className="pt-1 border-t border-[#bfdbfe]/60 dark:border-neutral-700/80 flex items-center justify-between text-[11px] font-bold text-[#0066cc] dark:text-amber-400">
          <span>Norma ISO 80000-2:2019</span>
          <span className="hover:underline cursor-pointer flex items-center gap-1">
            Reglamento Académico →
          </span>
        </div>
      </div>

    </aside>
  );
};
