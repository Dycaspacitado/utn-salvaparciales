export type GuideCategory = 'Fundamental' | 'Intermedia' | 'Avanzada' | 'Examen';
export type GuideStatus = 'completada' | 'en-curso' | 'pendiente';
export type GuideTramo = '1er-parcial' | '2do-parcial' | 'final-recuperatorio' | 'todas';

export interface GuideItem {
  id: string; // ej: 'optica', 'cinematica', 'dinamica-punto'
  number: number; // 0, 1, 2, ...
  numberLabel: string; // ej: 'GUÍA 00', 'GUÍA 01'
  title: string;
  category: GuideCategory;
  description: string;
  formulaKatex: string;
  formulaRawLabel?: string;
  totalExercises: number;
  resolvedExercises: number;
  progressPercent: number;
  status: GuideStatus;
  statusLabel: string; // ej: 'Completada', '4 pendientes', 'Próximamente'
  examFrequency: string; // ej: '90% Muy Alta', 'Parcial en 18 días'
  tramo: '1er-parcial' | '2do-parcial' | 'final-recuperatorio';
  available: boolean;
  buttonText: string;
  highlightBadge?: string;
  pdfFilename?: string;
}

export interface SubjectGuidesData {
  id: string; // 'fisica-1', 'am2'
  code: string; // '81.01 / FS1', '61.08 / AM2'
  name: string; // 'Física I', 'Análisis Matemático II'
  catedra: string; // 'CÁTEDRA MENÉNDEZ · FIUBA / UTN'
  cuatrimestre: string; // '1° Cuatrimestre 2024'
  activeHelpers: string; // '14 ayudantes activos'
  validated: boolean;
  totalGuides: number;
  totalExercises: number;
  resolvedExercises: number;
  globalProgressPercent: number;
  examCountdown: string; // '18 d' o 'AL DÍA'
  guides: GuideItem[];
}
