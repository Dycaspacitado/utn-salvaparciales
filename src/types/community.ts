export interface CommunityAnswer {
  id: string;
  author: string;
  authorRole: string; // Ej: 'Licenciada en Física · FIUBA', 'Jefe de Trabajos Prácticos · UTN FRBA', 'Estudiante Avanzado'
  university: string;
  avatarText: string;
  timeAgo: string;
  content: string;
  mathSnippet?: string;
  votes: number;
  userVote?: 'up' | 'down' | null;
  isAccepted?: boolean;
  isTeacher?: boolean;
}

export type CommunitySubject =
  | 'Todas las materias'
  | 'Física I'
  | 'Análisis Matemático II'
  | 'Álgebra'
  | 'Física II'
  | 'Química General';

export type CommunityStatusFilter =
  | 'Todas'
  | 'Respondidas por Docente'
  | 'En Debate'
  | 'Con Solución Validada'
  | 'Más Votadas';

export interface CommunityQuestion {
  id: string;
  title: string;
  subject: 'Física I' | 'Análisis Matemático II' | 'Álgebra' | 'Física II' | 'Química General';
  university: string;
  author: string;
  authorInitials: string;
  authorRole?: string;
  timeAgo: string;
  content: string;
  myAttempt?: string;
  mainFormula?: string;
  status: 'solved' | 'verified_teacher' | 'in_debate' | 'catedra_reply';
  statusBadge: string; // 'Respuesta de Cátedra' | 'Docente Verificado' | 'Con Solución Validada' | 'En Debate'
  votes: number;
  userVote?: 'up' | 'down' | null;
  answersCount: number;
  viewsCount: number;
  unitId?: string; // 'optica' | 'cinematica'
  exerciseId?: string; // 'optica-4', 'cinematica-21', etc.
  exerciseBadge?: string; // 'Guía 01 · Ej. 21'
  tags: string[];
  answers: CommunityAnswer[];
}
