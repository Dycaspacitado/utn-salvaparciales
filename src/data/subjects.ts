import { AM1_ALL_EXERCISES } from '@/data/exercises/am1';

const AM1_TOTAL_EXERCISES = 318;
const am1ResolvedCount = AM1_ALL_EXERCISES.length;
const am1SolvedPercentage = Math.round((am1ResolvedCount / AM1_TOTAL_EXERCISES) * 100);

export interface SubjectItem {
  id: string;
  code: string;
  displayCode: string;
  name: string;
  department: 'math' | 'physics' | 'chemistry' | 'fluids';
  departmentLabel: string;
  careerGroup: 'cbc_grado' | 'electro_mecanica' | 'quimica_materiales';
  careerLabel: string;
  description: string;
  formulaKaTeX: string;
  formulaLabel: string;
  guidesCount: number;
  exercisesCount: number;
  solvedPercentage: number;
  status: 'completed' | 'in_progress' | 'in_development';
  statusLabel: string;
  hasSimulations?: boolean;
  catedra: string;
  university: string;
  featured?: boolean;
}

export interface ActiveCourseItem {
  id: string;
  subjectId: string;
  code: string;
  catedra: string;
  university: string;
  examName: string;
  daysToExam: number;
  examDateLabel: string;
  topicTitle: string;
  topicDescription: string;
  formulaKaTeX: string;
  formulaLabel: string;
  guideTag: string;
  solvedExercises: number;
  totalExercises: number;
  progressPercentage: number;
  assistantsCount: number;
  assistantsAvatars: string[];
  isFullyValidated?: boolean;
}

export const SUBJECTS_DATA: SubjectItem[] = [
  {
    id: 'fisica1',
    code: '81.01',
    displayCode: '81.01 / FS1',
    name: 'Física I (Mecánica y Óptica)',
    department: 'physics',
    departmentLabel: 'Física & Mecánica',
    careerGroup: 'cbc_grado',
    careerLabel: 'Ciclo Básico Común / Grado',
    description: 'Óptica geométrica, cinemática vectorial, dinámica newtoniana, trabajo, energía y dinámica de rotación del cuerpo rígido.',
    formulaKaTeX: 'r(t) = r_0 + v_0 t + \\frac{1}{2}a t^2 \\quad \\& \\quad n_1 \\sin(i) = n_2 \\sin(r)',
    formulaLabel: 'MRUV & Ley de Snell',
    guidesCount: 8,
    exercisesCount: 305,
    solvedPercentage: 100,
    status: 'completed',
    statusLabel: '305 Ejercicios 100% Resueltos, Simulaciones 1:1',
    hasSimulations: true,
    catedra: 'Cátedra Roitman / Menéndez',
    university: 'UTN FRBA · FIUBA',
    featured: true,
  },
  {
    id: 'am2',
    code: '61.08',
    displayCode: '61.08 / AM2',
    name: 'Análisis Matemático II',
    department: 'math',
    departmentLabel: 'Matemática & Análisis',
    careerGroup: 'cbc_grado',
    careerLabel: 'Ciclo Básico Común / Grado',
    description: 'Extremos condicionados (Multiplicadores de Lagrange), campos rotacionales, flujo e integrales triples bajo Teoremas de Green, Gauss y Stokes.',
    formulaKaTeX: '\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot \\hat{n}\\, dS',
    formulaLabel: 'Stokes 3D',
    guidesCount: 8,
    exercisesCount: 210,
    solvedPercentage: 94,
    status: 'in_progress',
    statusLabel: 'En resolución (94%)',
    catedra: 'Cátedra Menéndez',
    university: 'FIUBA · UTN FRBA',
    featured: true,
  },
  {
    id: 'algebra',
    code: '61.03',
    displayCode: '61.03 / AGA',
    name: 'Álgebra y Geometría Analítica',
    department: 'math',
    departmentLabel: 'Matemática & Análisis',
    careerGroup: 'cbc_grado',
    careerLabel: 'Ciclo Básico Común / Grado',
    description: 'Espacios vectoriales, transformaciones lineales, diagonalización ortogonal, autovalores, autovectores y formas cuadráticas/cónicas.',
    formulaKaTeX: '\\det(A - \\lambda I) = 0 \\implies A\\mathbf{v} = \\lambda\\mathbf{v}',
    formulaLabel: 'Diagonaliz.',
    guidesCount: 9,
    exercisesCount: 160,
    solvedPercentage: 98,
    status: 'in_progress',
    statusLabel: 'En resolución (98%)',
    catedra: 'Cátedra Bernardis',
    university: 'UTN FRBA · FCEyN',
  },
  {
    id: 'am1',
    code: '61.01',
    displayCode: '61.01 / AM1',
    name: 'Análisis Matemático I',
    department: 'math',
    departmentLabel: 'Matemática & Análisis',
    careerGroup: 'cbc_grado',
    careerLabel: 'Ciclo Básico Común / Grado',
    description: 'Funciones reales, límites ε-δ, continuidad, derivadas, estudio completo, Taylor, integrales definidas/impropias y series.',
    formulaKaTeX: '\\sum_{n=1}^\\infty a_n < \\infty \\iff \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| < 1',
    formulaLabel: 'Convergencia',
    guidesCount: 10,
    exercisesCount: AM1_TOTAL_EXERCISES,
    solvedPercentage: am1SolvedPercentage,
    status: am1ResolvedCount >= AM1_TOTAL_EXERCISES ? 'completed' : 'in_progress',
    statusLabel:
      am1ResolvedCount >= AM1_TOTAL_EXERCISES
        ? '318 Ejercicios 100% Resueltos, Gráficos 1:1'
        : `${am1ResolvedCount}/${AM1_TOTAL_EXERCISES} Resueltos (${am1SolvedPercentage}%)`,
    hasSimulations: true,
    catedra: 'UTN FRBA · UDB Matemática',
    university: 'UTN FRBA',
    featured: true,
  },
  {
    id: 'fisica2',
    code: '62.03',
    displayCode: '62.03 / FIS-2',
    name: 'Física II (Electromagnetismo y Termodinámica)',
    department: 'physics',
    departmentLabel: 'Física & Mecánica',
    careerGroup: 'electro_mecanica',
    careerLabel: 'Electrotecnia & Mecánica',
    description: 'Ley de Gauss, potencial electrostático, circuitos RLC amortiguados, inducción electromagnética de Faraday-Lenz y ecuaciones de Maxwell.',
    formulaKaTeX: '\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t} \\quad \\& \\quad \\nabla \\cdot \\mathbf{B} = 0',
    formulaLabel: 'Maxwell',
    guidesCount: 11,
    exercisesCount: 195,
    solvedPercentage: 88,
    status: 'in_progress',
    statusLabel: 'En resolución (88%)',
    catedra: 'Cátedra Gómez',
    university: 'UTN FRBA · FIUBA',
  },
  {
    id: 'pye',
    code: '61.09',
    displayCode: '61.09 / PyE',
    name: 'Probabilidad y Estadística',
    department: 'math',
    departmentLabel: 'Matemática & Análisis',
    careerGroup: 'cbc_grado',
    careerLabel: 'Ciclo Básico Común / Grado',
    description: 'Variables aleatorias conjuntas continuas, estimación por máxima verosimilitud, intervalos de confianza y tests de hipótesis t-Student y Chi-cuadrado.',
    formulaKaTeX: 'L(\\theta | \\mathbf{x}) = \\prod_{i=1}^n f(x_i; \\theta) \\implies \\frac{\\partial \\ln L}{\\partial \\theta} = 0',
    formulaLabel: 'Inferencia',
    guidesCount: 7,
    exercisesCount: 130,
    solvedPercentage: 92,
    status: 'in_progress',
    statusLabel: 'En resolución (92%)',
    catedra: 'Cátedra García',
    university: 'FIUBA · UTN FRBA',
  },
  {
    id: 'quimica',
    code: '63.01',
    displayCode: '63.01 / QUIM',
    name: 'Química General e Inorgánica',
    department: 'chemistry',
    departmentLabel: 'Química Aplicada',
    careerGroup: 'quimica_materiales',
    careerLabel: 'Química & Materiales',
    description: 'Estequiometría redox, equilibrios químicos en fase acuosa, pH, buffers, cinética de reacción química y termodinámica electroquímica (Nernst).',
    formulaKaTeX: '\\Delta G^\\circ = -R T \\ln(K_{\\text{eq}}) = -n F E^\\circ_{\\text{celda}}',
    formulaLabel: 'Termodinámica',
    guidesCount: 6,
    exercisesCount: 115,
    solvedPercentage: 85,
    status: 'in_development',
    statusLabel: 'En desarrollo (85%)',
    catedra: 'Cátedra Martínez',
    university: 'UTN FRBA · FCEyN',
  },
  {
    id: 'mecanica_continuo',
    code: '67.12',
    displayCode: '67.12 / MEC',
    name: 'Mecánica Racional y Estabilidad',
    department: 'fluids',
    departmentLabel: 'Fluidos & Continuo',
    careerGroup: 'electro_mecanica',
    careerLabel: 'Electrotecnia & Mecánica',
    description: 'Ecuaciones de Navier-Stokes, capa límite laminar, tensor de tensiones de Cauchy, estática de reticulados y ecuaciones de equilibrio elástico.',
    formulaKaTeX: '\\rho \\left( \\frac{\\partial \\mathbf{u}}{\\partial t} + \\mathbf{u} \\cdot \\nabla \\mathbf{u} \\right) = -\\nabla p + \\mu \\nabla^2 \\mathbf{u} + \\rho \\mathbf{g}',
    formulaLabel: 'Navier-Stokes',
    guidesCount: 5,
    exercisesCount: 88,
    solvedPercentage: 79,
    status: 'in_development',
    statusLabel: 'En desarrollo (79%)',
    catedra: 'Cátedra Fontana',
    university: 'FIUBA · UTN FRBA',
  },
];

export const ACTIVE_COURSES_DATA: ActiveCourseItem[] = [
  {
    id: 'active_am2',
    subjectId: 'am2',
    code: 'CÓD. 61.08 / AM2',
    catedra: 'Cátedra Menéndez',
    university: 'FIUBA / UTN',
    examName: '1° Parcial',
    daysToExam: 18,
    examDateLabel: '14 Mayo',
    topicTitle: 'Análisis Matemático II',
    topicDescription: 'Campos vectoriales, integrales múltiples, Teoremas de Green, Gauss y Stokes.',
    formulaKaTeX: '\\oint_C \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}',
    formulaLabel: 'Stokes / Flujo',
    guideTag: 'Guía N° 6 • Stokes',
    solvedExercises: 78,
    totalExercises: 210,
    progressPercentage: 38,
    assistantsCount: 14,
    assistantsAvatars: ['MG', 'FR', '+12'],
  },
  {
    id: 'active_fisica1',
    subjectId: 'fisica1',
    code: 'CÓD. 81.01 / FS1',
    catedra: 'Cátedra Roitman / Menéndez',
    university: 'UTN FRBA',
    examName: '1° Parcial',
    daysToExam: 24,
    examDateLabel: '20 Mayo',
    topicTitle: 'Física I — Mecánica Clásica y Óptica',
    topicDescription: 'Óptica geométrica, cinemática 1D/2D, dinámica de Newton y colisiones balísticas con simulaciones interactivas.',
    formulaKaTeX: 'x(t) = x_0 + v_0 t + \\frac{1}{2}at^2 \\quad \\& \\quad n_1 \\sin(i) = n_2 \\sin(r)',
    formulaLabel: 'MRUV & Snell',
    guideTag: 'Guías N° 0 a 7 • 100% Simuladas (305/305)',
    solvedExercises: 305,
    totalExercises: 305,
    progressPercentage: 100,
    assistantsCount: 16,
    assistantsAvatars: ['NR', 'DR', '+14'],
    isFullyValidated: true,
  },
  {
    id: 'active_am1',
    subjectId: 'am1',
    code: 'CÓD. 61.01 / AM1',
    catedra: 'UDB Matemática',
    university: 'UTN FRBA',
    examName: 'Final / 2° Parcial',
    daysToExam: 14,
    examDateLabel: 'Regular',
    topicTitle: 'Análisis Matemático I',
    topicDescription: 'Funciones reales, límites ε-δ, continuidad, derivadas, Taylor, integrales definidas/impropias y series.',
    formulaKaTeX: '\\sum_{n=1}^\\infty a_n < \\infty \\iff \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right| < 1',
    formulaLabel: 'Convergencia',
    guideTag: 'Prácticas N° 0 a 8 • 100% Resueltas (318/318)',
    solvedExercises: 318,
    totalExercises: 318,
    progressPercentage: 100,
    assistantsCount: 12,
    assistantsAvatars: ['AM', 'UT', '+10'],
    isFullyValidated: true,
  },
];

export const SUMMARY_STATS = {
  troncalesCount: 8,
  problemasTipoCount: 1240,
  sinErratasRate: '99.4%',
  totalGuidesVerified: '1.480+',
  normaISO: 'ISO 80000-2:2019',
};
