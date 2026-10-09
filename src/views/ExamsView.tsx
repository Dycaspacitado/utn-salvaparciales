import React, { useState } from 'react';
import {
  FileText,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  ExternalLink,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Building2,
  GraduationCap,
  ArrowRight,
  SlidersHorizontal,
  Bookmark,
  Calendar,
} from 'lucide-react';
import { KaTeXMath } from '@/components/common/KaTeXMath';

interface ExamsViewProps {
  onSelectExercise?: (unitId: string, exerciseId: string) => void;
  onNavigateHome?: () => void;
  onNavigateGuides?: (subjectId?: string) => void;
}

interface ExamItem {
  id: string;
  subject: string;
  examType: string;
  university: string;
  professor: string;
  term: string;
  topic: string;
  status: 'resuelto' | 'en_revision' | 'enunciado';
  problemsCount: number;
  durationMin: number;
  formula: string;
  unitLink?: { unitId: string; exerciseId: string };
  tags: string[];
}

const EXAMS_DATA: ExamItem[] = [
  {
    id: 'exam-am2-2p-2025',
    subject: 'Análisis Matemático II',
    examType: '2.º Parcial',
    university: 'FIUBA',
    professor: 'Cátedra Méndez',
    term: '1C 2025',
    topic: 'Tema A · Stokes, Gauss y Flujo',
    status: 'resuelto',
    problemsCount: 5,
    durationMin: 100,
    formula: '\\iint_S (\\nabla \\times \\vec{F}) \\cdot d\\vec{S} = 48\\pi',
    tags: ['Superficies Paramétricas', 'Teorema de Stokes', 'Extremos Condicionados'],
  },
  {
    id: 'exam-fis1-1p-2025',
    subject: 'Física I',
    examType: '1.er Parcial',
    university: 'UTN FRBA',
    professor: 'Cátedra Roitman',
    term: 'Turno Noche 2025',
    topic: 'Tema B · Cinemática y Dinámica',
    status: 'resuelto',
    problemsCount: 4,
    durationMin: 90,
    formula: '\\Sigma \\vec{F} = m\\vec{a}, \\quad \\vec{L} = \\vec{r} \\times \\vec{p}',
    unitLink: { unitId: 'cinematica', exerciseId: 'cinematica-19' },
    tags: ['Tiro Balístico', 'MCU y Reloj', 'Leyes de Newton'],
  },
  {
    id: 'exam-alg2-final-2026',
    subject: 'Álgebra II',
    examType: 'Final Regular',
    university: 'Exactas UBA',
    professor: 'Cátedra Gentile',
    term: 'Febrero 2026',
    topic: 'Tema Único · Diagonalización y Formas',
    status: 'en_revision',
    problemsCount: 6,
    durationMin: 120,
    formula: '\\det(A - \\lambda I) = 0 \\implies P^T A P = D',
    tags: ['Teorema Espectral', 'Transformaciones Lineales', 'Gram-Schmidt'],
  },
  {
    id: 'exam-am1-recup-2024',
    subject: 'Análisis Matemático I',
    examType: 'Recuperatorio',
    university: 'UNLP',
    professor: 'Facultad de Ingeniería',
    term: '1C 2024',
    topic: 'Tema B · Derivadas e Integrales',
    status: 'resuelto',
    problemsCount: 4,
    durationMin: 90,
    formula: 'f(b) - f(a) = f\'(c)(b - a) \\quad \\text{(Lagrange)}',
    tags: ['Teorema del Valor Medio', 'Optimización', 'Taylor'],
  },
  {
    id: 'exam-fis1-optica-2024',
    subject: 'Física I',
    examType: '1.er Parcial (Óptica & MRUV)',
    university: 'UTN FRBA',
    professor: 'Cátedra Menéndez',
    term: '2C 2024',
    topic: 'Tema A · Ley de Snell y Descartes',
    status: 'resuelto',
    problemsCount: 4,
    durationMin: 90,
    formula: '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F}, \\quad n_1 \\sin i = n_2 \\sin r',
    unitLink: { unitId: 'optica', exerciseId: 'optica-01' },
    tags: ['Espejos Cóncavos', 'Lámina de Caras Paralelas', 'Encuentro'],
  },
  {
    id: 'exam-am2-1p-2025',
    subject: 'Análisis Matemático II',
    examType: '1.er Parcial',
    university: 'FIUBA',
    professor: 'Cátedra Méndez',
    term: '2C 2025',
    topic: 'Tema C · Derivadas Direccionales y Taylor',
    status: 'resuelto',
    problemsCount: 5,
    durationMin: 120,
    formula: 'D_{\\vec{u}} f(P_0) = \\nabla f(P_0) \\cdot \\vec{u}',
    tags: ['Plano Tangente', 'Diferenciabilidad', 'Polinomio de Taylor 2D'],
  },
];

export const ExamsView: React.FC<ExamsViewProps> = ({
  onSelectExercise,
  onNavigateHome,
  onNavigateGuides,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUniversity, setSelectedUniversity] = useState('todas');
  const [selectedStatus, setSelectedStatus] = useState('todos');
  const [selectedSubject, setSelectedSubject] = useState('todas');

  const filteredExams = EXAMS_DATA.filter((exam) => {
    const matchesSearch =
      exam.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.topic.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.professor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.university.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUni = selectedUniversity === 'todas' || exam.university.toLowerCase().includes(selectedUniversity);
    const matchesStatus = selectedStatus === 'todos' || exam.status === selectedStatus;
    const matchesSubject = selectedSubject === 'todas' || exam.subject.toLowerCase().includes(selectedSubject);
    return matchesSearch && matchesUni && matchesStatus && matchesSubject;
  });

  return (
    <div className="space-y-10 pb-20 transition-colors duration-200">
      
      {/* 1. Header & Hero (Figma Spec: Frame 16:21309 y 16:21432) */}
      <section className="space-y-4">
        {/* Breadcrumb / Top Pill */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              ARCHIVO DE EVALUACIONES HOMOLOGADAS
            </span>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <span className="text-xs text-slate-500 dark:text-neutral-400">
              Banco Nacional de Parciales Universitarios
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-xs font-bold shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>CONTENIDO VERIFICADO</span>
          </div>
        </div>

        {/* Main Title & Subtitle */}
        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
            Exámenes y Parciales
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-neutral-400 max-w-3xl mt-2 leading-relaxed">
            Enunciados completos, resoluciones paso a paso sin omisiones algebraicas y criterios de corrección por cátedra para preparar instancias presenciales.
          </p>
        </div>
      </section>

      {/* 2. Search & Filters Bar */}
      <section className="p-3 sm:p-4 rounded-2xl sm:rounded-3xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-md space-y-3">
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-neutral-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar materia, tema, teorema o docente (ej. Méndez, Roitman, Stokes, Tiro)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-[#0066cc] dark:focus:border-amber-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <select
              value={selectedUniversity}
              onChange={(e) => setSelectedUniversity(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300"
            >
              <option value="todas">Universidad: Todas</option>
              <option value="utn">UTN (FRBA / FRC)</option>
              <option value="fiuba">FIUBA (UBA)</option>
              <option value="exactas">FCEyN (Exactas UBA)</option>
              <option value="unlp">UNLP</option>
            </select>

            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300"
            >
              <option value="todas">Materia: Todas</option>
              <option value="física i">Física I</option>
              <option value="análisis matemático ii">Análisis Matemático II</option>
              <option value="álgebra">Álgebra</option>
              <option value="análisis matemático i">Análisis Matemático I</option>
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200 dark:border-neutral-800 text-xs font-semibold text-slate-700 dark:text-neutral-300"
            >
              <option value="todos">Estado: Todos</option>
              <option value="resuelto">100% Resueltos</option>
              <option value="en_revision">En Revisión</option>
            </select>
          </div>
        </div>
      </section>

      {/* 3. Metrics Grid (Figma Spec: 16:21348 y 16:21471) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            1.284
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            parciales digitalizados
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-[#0066cc] dark:text-amber-400">
            842
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            resueltos paso a paso
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            76
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            cátedras universitarias
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs">
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            22
          </div>
          <div className="text-xs text-slate-500 dark:text-neutral-400 font-medium mt-1">
            universidades nacionales
          </div>
        </div>
      </section>

      {/* 4. Main Workspace Layout: Filters Sidebar + Exam Cards Grid + Summary Sidebar */}
      <section className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Filter Sidebar */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
              <span>Filtros Académicos</span>
              <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            </h3>

            <div className="text-xs space-y-3 text-slate-600 dark:text-neutral-300">
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-neutral-800">
                <span className="text-slate-400">Universidad</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Todas</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-neutral-800">
                <span className="text-slate-400">Facultad</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Ingeniería / Exactas</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-neutral-800">
                <span className="text-slate-400">Carrera</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Troncal STEM</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-neutral-800">
                <span className="text-slate-400">Materia</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Física I / AM2</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-neutral-800">
                <span className="text-slate-400">Turno</span>
                <span className="font-semibold text-slate-800 dark:text-neutral-200">Mañana / Noche</span>
              </div>
            </div>

            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedUniversity('todas');
                setSelectedStatus('todos');
                setSelectedSubject('todas');
              }}
              className="w-full py-2 rounded-xl bg-slate-100 dark:bg-neutral-800 hover:bg-slate-200 dark:hover:bg-neutral-700 text-slate-700 dark:text-neutral-300 text-xs font-bold transition-colors cursor-pointer"
            >
              Limpiar / Reestablecer
            </button>
          </div>

          {/* Estado del Archivo Sidebar Widget */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
              ESTADO DEL ARCHIVO
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-neutral-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" /> Resueltos
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">842</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-neutral-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-500" /> En revisión
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">128</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-neutral-400 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-slate-400" /> Sólo enunciado
                </span>
                <span className="font-bold text-slate-900 dark:text-slate-100">314</span>
              </div>
            </div>
          </div>
        </div>

        {/* Central Exam Cards List (Colspan 2) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-neutral-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Evaluaciones disponibles ({filteredExams.length})
            </h2>
            <span className="text-xs font-mono text-slate-500 dark:text-neutral-400 font-semibold">
              ORDEN: RELEVANCIA ⌄
            </span>
          </div>

          <div className="space-y-4">
            {filteredExams.map((exam) => (
              <div
                key={exam.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 shadow-xs hover:shadow-md hover:border-[#0066cc]/40 dark:hover:border-amber-500/40 transition-all space-y-3"
              >
                {/* Card Top Metadata */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                        exam.status === 'resuelto'
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800'
                          : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          exam.status === 'resuelto' ? 'bg-emerald-500' : 'bg-amber-500'
                        }`}
                      />
                      {exam.status === 'resuelto' ? 'RESUELTO' : 'EN REVISIÓN'}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 dark:text-neutral-400">
                      {exam.university} • {exam.professor} • {exam.term}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono font-bold uppercase text-slate-400 dark:text-neutral-500">
                    {exam.problemsCount} PROBLEMAS • {exam.durationMin} MIN
                  </span>
                </div>

                {/* Exam Title & Subject */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {exam.subject} · {exam.examType}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-neutral-400 mt-0.5">
                    {exam.topic}
                  </p>
                </div>

                {/* Formula Snippet */}
                <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#0d0f12] border border-slate-200/80 dark:border-neutral-800/80 text-center font-mono text-xs text-[#0066cc] dark:text-amber-300">
                  <KaTeXMath math={exam.formula} />
                </div>

                {/* Tags & Action Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100 dark:border-neutral-800/60">
                  <div className="flex flex-wrap gap-1.5 text-[10px] text-slate-500 dark:text-neutral-400">
                    {exam.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-slate-100 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {exam.unitLink && onSelectExercise ? (
                      <button
                        onClick={() => onSelectExercise(exam.unitLink!.unitId, exam.unitLink!.exerciseId)}
                        className="px-3.5 py-1.5 rounded-xl bg-black hover:bg-neutral-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Abrir Resolución</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button
                        onClick={() => (onNavigateGuides ? onNavigateGuides('am2') : null)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Ver Enunciado & Rúbrica</span>
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#15181e] border border-slate-200 dark:border-neutral-800 flex items-center justify-between text-xs text-slate-600 dark:text-neutral-400">
            <span>Mostrando {filteredExams.length} evaluaciones verificadas</span>
            <div className="flex items-center gap-1">
              <button className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-neutral-800">
                Anterior
              </button>
              <button className="w-7 h-7 rounded-lg bg-black text-white dark:bg-amber-500 dark:text-slate-950 font-bold flex items-center justify-center">
                1
              </button>
              <button className="w-7 h-7 rounded-lg border border-slate-200 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-800 flex items-center justify-center">
                2
              </button>
              <button className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-neutral-800">
                Siguiente
              </button>
            </div>
          </div>
        </div>

        {/* Right Reference Sidebar */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-blue-50 dark:bg-[#171411] border border-blue-200 dark:border-amber-500/30 shadow-xs space-y-3">
            <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#0066cc] dark:text-amber-400">
              REFERENCIA ACADÉMICA
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Rúbrica + Desarrollo + Errores Típicos
            </h4>
            <p className="text-xs text-slate-600 dark:text-neutral-300 leading-relaxed">
              Cada examen incluye la rúbrica oficial con la ponderación exacta por ejercicio, los puntos donde los docentes descuentan nota y el desarrollo riguroso.
            </p>
            <button
              onClick={() => (onNavigateGuides ? onNavigateGuides('fisica-1') : null)}
              className="w-full py-2.5 rounded-xl bg-[#0066cc] hover:bg-[#0052a3] dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 font-bold text-xs transition-colors shadow-xs"
            >
              Explorar Catálogo de Guías
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
export default ExamsView;
