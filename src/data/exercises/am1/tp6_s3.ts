import { Exercise } from '@/types/exercise';

export const AM1_TP6_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 20: ÁREA LIMITADA POR EL EJE Y, y = 8 y f(x) = 1/2 (x - 3)^3 + 4
  // =========================================================================
  {
    id: 'am1-tp6-20',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 20,
    title: 'Problema 20: Área entre el Eje Y, la Recta y = 8 y una Cúbica Desplazada',
    shortTitle: 'Área entre eje Y, y = 8 y ½(x − 3)³ + 4',
    shortSummary:
      'Determinar la intersección entre f(x) = ½(x − 3)³ + 4 y la recta y = 8, verificar techo menos piso en [0; 5] e integrar por Barrow.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 20 (Práctica 6)',
    difficulty: 'Básico',
    tags: ['Integral Definida', 'Área entre Curvas', 'Regla de Barrow'],
    statement: `Hallar el área de la región limitada por el eje $Y$, la recta de ecuación $y = 8$ y el gráfico de la función definida por:

$$f(x) = \\frac{1}{2}(x - 3)^3 + 4$$`,
    initialData: [
      {
        label: 'Frontera izquierda (Eje Y)',
        symbol: 'x_0',
        value: '0',
        unit: 'recta vertical',
        colorKey: 'distance',
        whyThisData:
          'El eje de ordenadas $x = 0$ cierra lateralmente la región por la izquierda.',
        mentionInStatement: 'el eje Y',
      },
      {
        label: 'Recta cota superior',
        symbol: 'y_s',
        value: '8',
        unit: 'recta horizontal',
        colorKey: 'velocity',
        whyThisData:
          'Como $f$ es creciente y corta a $y = 8$ en $x = 5$, la recta actúa como techo en todo $[0; 5]$.',
        mentionInStatement: 'la recta de ecuación y = 8',
      },
      {
        label: 'Curva inferior',
        symbol: 'f(x)',
        value: '\\frac{1}{2}(x - 3)^3 + 4',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Polinomio cúbico continuo y estrictamente creciente en $\\R$; en $x = 0$ vale $-\\frac{19}{2} < 8$.',
        mentionInStatement: 'f(x) = (1/2)(x - 3)^3 + 4',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Región Acotada entre y = 8, f(x) = ½(x − 3)³ + 4 y el Eje Y',
      subtitle: 'En [0; 5], el techo es y = 8 y el piso es f(x), resultando Área = 225/8 = 28,125',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.5, 6],
      yRange: [-11, 10],
      probeInitial: 3,
      curves: [
        {
          id: 'curva-f',
          expr: '0.5 * pow(x - 3, 3) + 4',
          label: 'f(x) = ½(x − 3)³ + 4',
          color: '#38bdf8',
        },
        {
          id: 'recta-8',
          expr: '8',
          label: 'y = 8',
          color: '#fb923c',
        },
      ],
      shadedRegion: {
        upperExpr: '8',
        lowerExpr: '0.5 * pow(x - 3, 3) + 4',
        xMin: 0,
        xMax: 5,
        label: 'A = 225/8',
        color: '#38bdf8',
      },
      points: [
        { x: 0, y: -9.5, label: 'f(0) = −19/2', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 8, label: '(0; 8)', style: 'closed', color: '#fb923c' },
        { x: 5, y: 8, label: 'Corte (5; 8)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Cálculo del área de una región plana limitada por tres fronteras: una vertical ($x = 0$), una recta horizontal ($y = 8$) y una curva polinómica cúbica.',
      referenceSystem:
        'Integración respecto de $x$ sobre el intervalo $[0; 5]$, comparando las ordenadas de $y = 8$ y $f(x)$ para identificar techo y piso.',
      roadmap:
        'Igualar $f(x) = 8$ para hallar el límite derecho $x = 5$ $\\to$ verificar $8 \\ge f(x)$ en $[0; 5]$ $\\to$ integrar $8 - f(x)$ mediante sustitución lineal $u = x - 3$ y Regla de Barrow.',
    },
    glossary: [
      {
        symbol: 'x = 5',
        name: 'Abscisa de intersección',
        description: 'Única solución real de ½(x − 3)³ + 4 = 8.',
        value: '5',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Búsqueda de Límites de Integración y Relación Techo − Piso',
        explanation:
          'La frontera izquierda es el eje $Y$ ($x = 0$). Buscamos dónde $f(x)$ interseca a la recta $y = 8$:',
        formulaKatex: '\\frac{1}{2}(x - 3)^3 + 4 = 8 \\iff (x - 3)^3 = 8 \\iff x - 3 = 2 \\iff x = 5',
        didacticNotes: [
          'En $[0; 5]$, $x - 3 \\le 2 \\implies (x - 3)^3 \\le 8 \\implies f(x) \\le 8$. Por lo tanto, el techo es $y = 8$ y el piso es $f(x)$ en todo el intervalo.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Planteo de la Integral y Aplicación de la Regla de Barrow',
        explanation:
          'Como las fronteras $g(x) = 8$ y $f(x)$ son funciones polinómicas (continuas en $[0; 5]$) con $g(x) \\ge f(x)$, planteamos el área y calculamos una primitiva inmediata:',
        theoremName: 'Regla de Barrow y Teorema de Área entre Curvas',
        hypotheses: [
          {
            label: 'Continuidad en [0; 5]',
            conditionKatex: 'g, f \\in C([0; 5])',
            verified: true,
            justification: 'Ambas funciones son polinómicas y continuas en todo R.',
          },
          {
            label: 'Orden techo − piso en [0; 5]',
            conditionKatex: '8 \\ge \\frac{1}{2}(x - 3)^3 + 4 \\quad \\forall x \\in [0; 5]',
            verified: true,
            justification: 'En x = 0 vale 8 − (−19/2) = 35/2 > 0 y no hay intersecciones interiores en (0; 5).',
          },
        ],
        formulaKatex: 'A = \\int_0^5 \\left[8 - \\left(\\frac{1}{2}(x - 3)^3 + 4\\right)\\right]dx = \\int_0^5 \\left[4 - \\frac{1}{2}(x - 3)^3\\right]dx',
        substitutionKatex: 'A = \\left[4x - \\frac{1}{8}(x - 3)^4\\right]_0^5 = \\left(20 - \\frac{2^4}{8}\\right) - \\left(0 - \\frac{(-3)^4}{8}\\right) = 18 + \\frac{81}{8}',
        resultKatex: 'A = \\frac{225}{8}',
        keyTakeaway:
          'Integrar directamente $(x - 3)^3$ como $\\frac{(x - 3)^4}{4}$ evita desarrollar innecesariamente el cubo de un binomio y reduce errores aritméticos.',
      },
    ],
    referenceFormula: {
      title: 'Área entre Curvas (Techo − Piso) y Regla de Barrow',
      formula: 'A = \\int_a^b [f_{\\text{techo}}(x) - f_{\\text{piso}}(x)]\\,dx = F(b) - F(a)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Cambiar el signo al evaluar (−3)⁴ en x = 0',
        explanation:
          'El exponente $4$ es par, por lo que $(-3)^4 = +81$, y con el signo menos delante de la primitiva queda $-\\frac{81}{8}$, que al restarse en $F(5) - F(0)$ suma $+\\frac{81}{8}$.',
        mistakeType: 'Error de Signo en Barrow',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Evaluar la primitiva en $x = 0$ no siempre da cero: cuando hay potencias desplazadas como $(x - 3)^4$, reemplazá $x = 0$ con paréntesis explícitos.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-20',
        author: 'Agustín L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿No hay que partir la integral en x = 1 donde f(x) = 0?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, porque la región está limitada por $y = 8$ y $f(x)$, no por el eje $X$. Mientras $8 \\ge f(x)$, la altura vertical de la región es $8 - f(x)$ tanto si $f(x) > 0$ como si $f(x) < 0$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área de la región limitada por el eje $Y$, $y = 8$ y $f(x)$ es $\\frac{225}{8}$.',
      katex: 'A = \\frac{225}{8}',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 21: ÁREA ENTRE EJE X, f(x) = -6/(3x-5) + 3/2, x = 2 y x = 5
  // =========================================================================
  {
    id: 'am1-tp6-21',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 21,
    title: 'Problema 21: Área con Cambio de Signo para una Función Homográfica',
    shortTitle: 'Área con partición en raíz x = 3',
    shortSummary:
      'Verificar continuidad en [2; 5] (la asíntota x = 5/3 queda fuera), hallar la raíz interior x = 3, partir la integral por signo e integrar con logaritmo.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 21 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Área con Cambio de Signo', 'Homográfica', 'Regla de Barrow'],
    statement: `Hallar el área de la región limitada por el eje $X$ y el gráfico de la función

$$f(x) = \\frac{-6}{3x - 5} + \\frac{3}{2}$$

y las rectas $x = 5$ y $x = 2$.`,
    initialData: [
      {
        label: 'Intervalo de integración',
        symbol: '[a; b]',
        value: '[2; 5]',
        unit: 'ejes verticales',
        colorKey: 'distance',
        whyThisData:
          'La asíntota vertical $x = \\frac{5}{3} \\approx 1{,}67$ queda a la izquierda de $2$, por lo que $f$ es continua en todo $[2; 5]$.',
        mentionInStatement: 'las rectas x = 5 y x = 2',
      },
      {
        label: 'Raíz interior de f',
        symbol: 'x_0',
        value: '3',
        unit: 'punto de cruce',
        colorKey: 'force',
        whyThisData:
          'Como $f$ cambia de signo en $x = 3 \\in (2; 5)$, es obligatorio partir el área en $[2; 3]$ y $[3; 5]$.',
        mentionInStatement: 'el eje X',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Área entre f(x) = −6/(3x − 5) + 3/2 y el Eje X en [2; 5]',
      subtitle: 'En [2; 3] f(x) ≤ 0 y en [3; 5] f(x) ≥ 0: se suman ambas áreas positivas dando 2·ln(8/5) + 3/2',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [1.8, 5.4],
      yRange: [-5, 2],
      probeInitial: 3,
      curves: [
        {
          id: 'homog-f',
          expr: '-6 / (3 * x - 5) + 1.5',
          label: 'f(x) = −6/(3x − 5) + 3/2',
          color: '#38bdf8',
        },
        {
          id: 'eje-x',
          expr: '0',
          label: 'Eje X (y = 0)',
          color: '#94a3b8',
          dashed: true,
        },
      ],
      shadedRegion: {
        upperExpr: 'max(-6 / (3 * x - 5) + 1.5, 0)',
        lowerExpr: 'min(-6 / (3 * x - 5) + 1.5, 0)',
        xMin: 2,
        xMax: 5,
        label: 'A = 2·ln(8/5) + 3/2',
        color: '#38bdf8',
      },
      points: [
        { x: 2, y: -4.5, label: 'f(2) = −9/2', style: 'closed', color: '#fb923c' },
        { x: 3, y: 0, label: 'Raíz (3; 0)', style: 'critical', color: '#34d399' },
        { x: 5, y: 0.9, label: 'f(5) = 9/10', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Área entre una curva que cambia de signo y el eje de abscisas: integrar $f$ directamente cancelaría el área negativa en $[2; 3]$ contra el área positiva en $[3; 5]$.',
      referenceSystem:
        'Intervalo $[2; 5]$ particionado en $x = 3$, verificando previamente que la singularidad $x = \\frac{5}{3}$ no pertenece a $[2; 5]$.',
      roadmap:
        'Verificar dominio y continuidad en $[2; 5]$ $\\to$ resolver $f(x) = 0$ para hallar $x = 3$ $\\to$ determinar el signo de $f$ en $[2; 3]$ y $[3; 5]$ $\\to$ calcular $\\int_2^3 (-f(x))\\,dx + \\int_3^5 f(x)\\,dx$.',
    },
    glossary: [
      {
        symbol: 'F(x)',
        name: 'Primitiva de f(x)',
        description: 'Calculada con sustitución u = 3x − 5 (du = 3 dx).',
        value: '-2\\ln|3x - 5| + \\frac{3}{2}x',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Dominio, Continuidad y Búsqueda de Raíces en [2; 5]',
        explanation:
          'El único punto excluido del dominio de $f$ es $3x - 5 = 0 \\iff x = \\frac{5}{3} \\approx 1{,}67 \\notin [2; 5]$, luego $f$ es continua en todo $[2; 5]$. Hallamos las intersecciones con el eje $X$ ($f(x) = 0$):',
        formulaKatex: '\\frac{-6}{3x - 5} + \\frac{3}{2} = 0 \\iff \\frac{6}{3x - 5} = \\frac{3}{2} \\iff 3x - 5 = 4 \\iff x = 3 \\in (2; 5)',
        didacticNotes: [
          'Evaluando en puntos interiores: $f(2) = -6 + \\frac{3}{2} = -\\frac{9}{2} < 0$ (luego $f(x) \\le 0$ en $[2; 3]$) y $f(5) = -\\frac{6}{10} + \\frac{3}{2} = \\frac{9}{10} > 0$ (luego $f(x) \\ge 0$ en $[3; 5]$).',
        ],
      },
      {
        stepNumber: 2,
        title: 'Cálculo de la Primitiva y Aplicación de la Regla de Barrow por Tramos',
        explanation:
          'Buscamos una primitiva de $f$ (con sustitución $u = 3x - 5 \\implies dx = \\frac{du}{3}$): $F(x) = -2\\ln|3x - 5| + \\frac{3}{2}x$. Aplicamos el teorema de área partiendo en $x = 3$:',
        theoremName: 'Regla de Barrow y Partición por Cambio de Signo',
        hypotheses: [
          {
            label: 'Continuidad en [2; 5]',
            conditionKatex: 'f \\in C([2; 5])',
            verified: true,
            justification: 'La asíntota vertical x = 5/3 es menor que 2, sin discontinuidades en [2; 5].',
          },
          {
            label: 'Signo constante en cada subintervalo',
            conditionKatex: 'f(x) \\le 0 \\text{ en } [2; 3] \\land f(x) \\ge 0 \\text{ en } [3; 5]',
            verified: true,
            justification: 'f es estrictamente creciente en (5/3; +∞) y se anula únicamente en x = 3.',
          },
        ],
        formulaKatex: 'A = \\int_2^3 \\left(\\frac{6}{3x - 5} - \\frac{3}{2}\\right)dx + \\int_3^5 \\left(\\frac{-6}{3x - 5} + \\frac{3}{2}\\right)dx',
        substitutionKatex: 'A_1 = \\left[2\\ln(3x - 5) - \\frac{3}{2}x\\right]_2^3 = (2\\ln 4 - \\frac{9}{2}) - (2\\ln 1 - 3) = 2\\ln 4 - \\frac{3}{2}',
        resultKatex: 'A_2 = \\left[-2\\ln(3x - 5) + \\frac{3}{2}x\\right]_3^5 = (-2\\ln 10 + \\frac{15}{2}) - (-2\\ln 4 + \\frac{9}{2}) = 2\\ln 4 - 2\\ln 10 + 3',
      },
      {
        stepNumber: 3,
        title: 'Suma de Áreas y Simplificación Logarítmica',
        explanation:
          'Sumamos $A = A_1 + A_2$ y agrupamos los logaritmos usando propiedades ($4\\ln 4 = 2\\ln 16$):',
        formulaKatex: 'A = \\left(2\\ln 4 - \\frac{3}{2}\\right) + \\left(2\\ln 4 - 2\\ln 10 + 3\\right) = 4\\ln 4 - 2\\ln 10 + \\frac{3}{2}',
        substitutionKatex: '4\\ln 4 - 2\\ln 10 = 2\\ln(4^2) - 2\\ln 10 = 2\\ln\\left(\\frac{16}{10}\\right)',
        resultKatex: 'A = 2\\ln\\left(\\frac{8}{5}\\right) + \\frac{3}{2}',
        keyTakeaway:
          'Ambos aportes $A_1 = 4\\ln 2 - \\frac{3}{2} \\approx 1{,}27$ y $A_2 = 2\\ln(2/5) + 3 \\approx 1{,}17$ son positivos, confirmando que no hubo cancelación de áreas.',
      },
    ],
    referenceFormula: {
      title: 'Área con Cambio de Signo Respecto al Eje X',
      formula: 'A = \\int_a^b |f(x)|\\,dx = \\int_a^c (-f(x))\\,dx + \\int_c^b f(x)\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Calcular directamente ∫₂⁵ f(x) dx sin partir en x = 3',
        explanation:
          'La integral neta $\\int_2^5 f(x)\\,dx$ da la diferencia $A_2 - A_1 \\approx -0{,}105$, que incluso resulta negativa y no representa el área geométrica.',
        mistakeType: 'Omitir Raíces Interiores',
      },
      {
        title: 'Olvidar dividir por 3 al integrar 6/(3x − 5)',
        explanation:
          'Por sustitución $u = 3x - 5$, $\\int \\frac{6}{3x - 5}\\,dx = \\frac{6}{3}\\ln|3x - 5| = 2\\ln|3x - 5|$, no $6\\ln|3x - 5|$.',
        mistakeType: 'Omisión del Factor de Sustitución',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En problemas de área entre $f(x)$ y el eje $X$ sobre $[a; b]$, el primer paso obligatorio es resolver $f(x) = 0$ en $(a; b)$ y verificar si hay discontinuidades en $[a; b]$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-21',
        author: 'Valentín B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo llego de 4 ln 4 − 2 ln 10 a la forma 2 ln(8/5) de las respuestas?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Usando la propiedad $n\\ln a = \\ln(a^n)$: $4\\ln 4 = 2\\cdot (2\\ln 4) = 2\\ln(4^2) = 2\\ln 16$. Luego $2\\ln 16 - 2\\ln 10 = 2\\ln(16/10) = 2\\ln(8/5)$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área de la región es $A = 2\\ln\\left(\\frac{8}{5}\\right) + \\frac{3}{2}$.',
      katex: 'A = 2\\ln\\left(\\frac{8}{5}\\right) + \\frac{3}{2}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 22: ÁREA ENTRE f(x) = 7x^3 e^(x^4 - 2x^2) Y g(x) = 7x e^(x^4 - 2x^2)
  // =========================================================================
  {
    id: 'am1-tp6-22',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 22,
    title: 'Problema 22: Área entre Dos Curvas con Exponencial Compuesta y Simetría Impar',
    shortTitle: 'Área entre 7x³e^(x⁴−2x²) y 7xe^(x⁴−2x²)',
    shortSummary:
      'Hallar las tres intersecciones x = −1, 0, 1, aprovechar la simetría impar de f − g y aplicar la sustitución u = x⁴ − 2x².',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 22 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Área entre Curvas', 'Sustitución', 'Simetría'],
    statement: `Calcular el área de la región comprendida entre las gráficas de las funciones:

$$f(x) = 7x^3 e^{x^4 - 2x^2} \\qquad \\text{y} \\qquad g(x) = 7x\\,e^{x^4 - 2x^2}$$`,
    initialData: [
      {
        label: 'Función diferencia',
        symbol: 'f(x) - g(x)',
        value: '7x(x^2 - 1)e^{x^4 - 2x^2}',
        unit: 'impar',
        colorKey: 'velocity',
        whyThisData:
          'Al ser producto de un factor impar $7x(x^2 - 1)$ y una exponencial par $e^{x^4 - 2x^2}$, resulta impar y simétrica respecto al origen.',
        mentionInStatement: 'f(x) = 7x^3 e^(x^4-2x^2) y g(x) = 7x e^(x^4-2x^2)',
      },
      {
        label: 'Puntos de intersección',
        symbol: 'x_i',
        value: '-1,\\; 0,\\; 1',
        unit: 'cortes',
        colorKey: 'force',
        whyThisData:
          'Dividen la región acotada en dos lóbulos congruentes sobre $[-1; 0]$ y $[0; 1]$.',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Región Simétrica entre f(x) = 7x³e^(x⁴−2x²) y g(x) = 7xe^(x⁴−2x²)',
      subtitle: 'Dos lóbulos de igual área en [−1; 0] y [0; 1] con cambio de techo-piso en x = 0: Área = 7/2 · (1 − e⁻¹)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.4, 1.4],
      yRange: [-4, 4],
      probeInitial: 0.6,
      curves: [
        {
          id: 'curva-f',
          expr: '7 * x * x * x * exp(pow(x, 4) - 2 * x * x)',
          label: 'f(x) = 7x³·e^(x⁴−2x²)',
          color: '#38bdf8',
        },
        {
          id: 'curva-g',
          expr: '7 * x * exp(pow(x, 4) - 2 * x * x)',
          label: 'g(x) = 7x·e^(x⁴−2x²)',
          color: '#fb923c',
        },
      ],
      shadedRegion: {
        upperExpr: 'max(7 * x * x * x * exp(pow(x, 4) - 2 * x * x), 7 * x * exp(pow(x, 4) - 2 * x * x))',
        lowerExpr: 'min(7 * x * x * x * exp(pow(x, 4) - 2 * x * x), 7 * x * exp(pow(x, 4) - 2 * x * x))',
        xMin: -1,
        xMax: 1,
        label: 'A = (7/2)(1 − e⁻¹)',
        color: '#34d399',
      },
      points: [
        { x: -1, y: -2.575, label: 'Corte x = −1', style: 'critical', color: '#34d399' },
        { x: 0, y: 0, label: 'Corte (0; 0)', style: 'critical', color: '#34d399' },
        { x: 1, y: 2.575, label: 'Corte x = 1', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Área entre dos curvas con simetría impar que se cruzan en tres puntos, alternando cuál queda arriba en $[-1; 0]$ y $[0; 1]$, combinada con una sustitución de exponente cuártico.',
      referenceSystem:
        'Intervalo $[-1; 1]$ partido en $x = 0$, usando la paridad de $|f(x) - g(x)|$ para duplicar la integral sobre $[0; 1]$.',
      roadmap:
        'Igualar $f(x) = g(x)$ para obtener $x \\in \\{-1, 0, 1\\}$ $\\to$ analizar signo en $[-1; 0]$ y $[0; 1]$ $\\to$ aplicar simetría $A = 2\\int_0^1 (g - f)\\,dx$ $\\to$ sustituir $u = x^4 - 2x^2$.',
    },
    glossary: [
      {
        symbol: 'u = x^4 - 2x^2',
        name: 'Variable de sustitución',
        description: 'Su diferencial es du = 4x(x² − 1) dx, que aparece salvo constante multiplicativa en g(x) − f(x).',
        value: 'du = 4x(x^2 - 1)\\,dx',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Intersecciones y Análisis de Signo / Simetría',
        explanation:
          'Igualamos $f(x) = g(x)$ y factorizamos aprovechando que $e^{x^4 - 2x^2} > 0$ para todo $x \\in \\R$:',
        formulaKatex: '7x^3 e^{x^4 - 2x^2} = 7x\\,e^{x^4 - 2x^2} \\iff 7x(x^2 - 1)e^{x^4 - 2x^2} = 0 \\iff x = -1,\\; x = 0,\\; x = 1',
        didacticNotes: [
          'En $(-1; 0)$ se tiene $x < 0$ y $x^2 - 1 < 0 \\implies f(x) > g(x)$. En $(0; 1)$ se tiene $x > 0$ y $x^2 - 1 < 0 \\implies g(x) > f(x)$. Además, como $h(x) = f(x) - g(x)$ es impar, $|h(x)|$ es par.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Planteo del Área por Simetría y Sustitución u = x⁴ − 2x²',
        explanation:
          'Al ser $f$ y $g$ continuas en $\\R$, calculamos el área total aprovechando la paridad de $|f(x) - g(x)|$ sobre $[-1; 1]$:',
        theoremName: 'Regla de Barrow y Propiedad de Simetría en [−a; a]',
        hypotheses: [
          {
            label: 'Continuidad en [−1; 1]',
            conditionKatex: 'f, g \\in C([-1; 1])',
            verified: true,
            justification: 'Producto de polinomios por composición de funciones continuas.',
          },
          {
            label: 'Orden en cada subintervalo y paridad de |f − g|',
            conditionKatex: '|-h(x)| = |h(-x)| \\; \\land \\; g(x) \\ge f(x) \\; \\forall x \\in [0; 1]',
            verified: true,
            justification: 'La simetría impar de f − g garantiza áreas iguales en [−1; 0] y [0; 1].',
          },
        ],
        formulaKatex: 'A = \\int_{-1}^0 (f(x) - g(x))\\,dx + \\int_0^1 (g(x) - f(x))\\,dx = 2\\int_0^1 7x(1 - x^2)e^{x^4 - 2x^2}\\,dx',
        substitutionKatex: 'u = x^4 - 2x^2 \\implies du = (4x^3 - 4x)\\,dx = -4x(1 - x^2)\\,dx \\implies x(1 - x^2)\\,dx = -\\frac{du}{4}',
        resultKatex: 'x = 0 \\implies u = 0; \\qquad x = 1 \\implies u = 1 - 2 = -1',
      },
      {
        stepNumber: 3,
        title: 'Evaluación con los Límites Transformados',
        explanation:
          'Reemplazamos en la integral (cambiando directamente los límites de integración en $u$) y aplicamos Barrow:',
        formulaKatex: 'A = 14\\int_0^{-1} e^u\\left(-\\frac{du}{4}\\right) = \\frac{7}{2}\\int_{-1}^0 e^u\\,du = \\frac{7}{2}\\left[e^u\\right]_{-1}^0',
        resultKatex: 'A = \\frac{7}{2}\\left(1 - e^{-1}\\right)',
        keyTakeaway:
          'Invertir los límites $\\int_0^{-1} (-\\dots)\\,du = \\int_{-1}^0 (+\\dots)\\,du$ elimina el signo menos antes de evaluar Barrow.',
      },
    ],
    referenceFormula: {
      title: 'Cambio de Límites en Integral Definida por Sustitución',
      formula: '\\int_a^b f(g(x))g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Integrar de −1 a 1 sin partir en x = 0',
        explanation:
          'Como $f(x) - g(x)$ es impar, $\\int_{-1}^1 (f(x) - g(x))\\,dx = 0$: las dos áreas iguales se cancelan entre sí si no invertís techo y piso en $x = 0$.',
        mistakeType: 'Cancelación por Simetría Impar',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Cuando un integrando tenga $e^{P(x)}$ multiplicado por otro polinomio, probá primero derivar el exponente $P(x)$: casi siempre coincide, salvo una constante, con el factor polinómico externo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-22',
        author: 'Carolina F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿También se puede expresar la respuesta como 7(e − 1)/(2e)?',
        votes: 6,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, $\\frac{7}{2}(1 - e^{-1}) = \\frac{7}{2}\\left(1 - \\frac{1}{e}\\right) = \\frac{7(e - 1)}{2e}$ son expresiones algebraicamente idénticas.',
            votes: 9,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área comprendida entre ambas curvas es $A = \\frac{7}{2}(1 - e^{-1})$.',
      katex: 'A = \\frac{7}{2}\\left(1 - e^{-1}\\right)',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 23: ÁREA ENTRE LAS PARÁBOLAS y^2 = 2px Y x^2 = 2py (p > 0)
  // =========================================================================
  {
    id: 'am1-tp6-23',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 23,
    title: 'Problema 23: Área entre Dos Parábolas Ortogonales con Parámetro p > 0',
    shortTitle: 'Área entre y² = 2px y x² = 2py (p > 0)',
    shortSummary:
      'Despejar ambas parábolas en el primer cuadrante, encontrar la intersección en (2p; 2p) e integrar techo menos piso para obtener 4p²/3.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 23 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Área entre Curvas', 'Parábolas', 'Parámetro'],
    statement: `Calcular el área de la región comprendida entre las gráficas de las parábolas $y^2 = 2px$, y $x^2 = 2py$, para $p > 0$.`,
    initialData: [
      {
        label: 'Parábola horizontal',
        symbol: 'y_{\\text{sup}}(x)',
        value: '\\sqrt{2px}',
        unit: 'x \\ge 0',
        colorKey: 'velocity',
        whyThisData:
          'Al exigir $x^2 = 2py \\implies y \\ge 0$ (ya que $p > 0$), solo la rama superior $y = +\\sqrt{2px}$ limita la región.',
        mentionInStatement: 'y^2 = 2px',
      },
      {
        label: 'Parábola vertical',
        symbol: 'y_{\\text{inf}}(x)',
        value: '\\frac{x^2}{2p}',
        unit: 'x \\in \\mathbb{R}',
        colorKey: 'distance',
        whyThisData:
          'Forma la frontera inferior convexa de la región en el primer cuadrante.',
        mentionInStatement: 'x^2 = 2py',
      },
      {
        label: 'Parámetro positivo',
        symbol: 'p',
        value: 'p > 0',
        unit: 'constante',
        colorKey: 'force',
        whyThisData:
          'Fija la escala de las parábolas y sitúa la segunda intersección en $x = 2p$.',
        mentionInStatement: 'para p > 0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Parábolas y² = 2px e x² = 2py (Caso Representativo p = 1)',
      subtitle: 'En [0; 2p], el techo es √(2px) y el piso es x²/(2p); para p = 1 el área vale 4/3 ≈ 1,333',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.4, 2.6],
      yRange: [-0.4, 2.6],
      probeInitial: 1,
      curves: [
        {
          id: 'parab-techo',
          expr: 'sqrt(2 * x)',
          label: 'y = √(2px) (p = 1)',
          color: '#38bdf8',
        },
        {
          id: 'parab-piso',
          expr: '(x * x) / 2',
          label: 'y = x²/(2p) (p = 1)',
          color: '#fb923c',
        },
      ],
      shadedRegion: {
        upperExpr: 'sqrt(2 * x)',
        lowerExpr: '(x * x) / 2',
        xMin: 0,
        xMax: 2,
        label: 'A(1) = 4/3',
        color: '#34d399',
      },
      points: [
        { x: 0, y: 0, label: 'Origen (0; 0)', style: 'critical', color: '#34d399' },
        { x: 2, y: 2, label: 'Corte (2p; 2p)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Región acotada simétrica respecto de la recta $y = x$ formada por dos parábolas con ejes perpendiculares.',
      referenceSystem:
        'Primer cuadrante $x \\ge 0, y \\ge 0$, integrando respecto de $x$ en $[0; 2p]$.',
      roadmap:
        'Despejar $y$ en ambas ecuaciones verificando $y \\ge 0$ $\\to$ hallar intersecciones $x = 0$ y $x = 2p$ $\\to$ confirmar $\\sqrt{2px} \\ge \\frac{x^2}{2p}$ $\\to$ integrar y aplicar Barrow.',
    },
    glossary: [
      {
        symbol: '2p',
        name: 'Abscisa de intersección',
        description: 'Raíz positiva de (x²/(2p))² = 2px.',
        value: '2p',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Despeje de Fronteras e Intersecciones',
        explanation:
          'Como $x^2 = 2py$ con $p > 0$ implica $y = \\frac{x^2}{2p} \\ge 0$, en la región encerrada solo interviene la rama superior $y = \\sqrt{2px}$ (para $x \\ge 0$). Buscamos las intersecciones:',
        formulaKatex: '\\left(\\frac{x^2}{2p}\\right)^2 = 2px \\iff \\frac{x^4}{4p^2} = 2px \\iff x\\,(x^3 - 8p^3) = 0',
        resultKatex: 'x = 0 \\quad \\lor \\quad x = 2p',
        didacticNotes: [
          'En $x = p \\in (0; 2p)$, $\\sqrt{2p\\cdot p} = \\sqrt{2}\\,p > \\frac{p^2}{2p} = \\frac{p}{2}$, confirmando que $y = \\sqrt{2px}$ es el techo y $y = \\frac{x^2}{2p}$ es el piso en todo $[0; 2p]$.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Integración mediante Regla de Barrow',
        explanation:
          'Ambas funciones son continuas en $[0; 2p]$ (de hecho derivables en $(0; 2p]$). Integramos techo menos piso:',
        theoremName: 'Regla de Barrow y Teorema de Área entre Curvas',
        hypotheses: [
          {
            label: 'Continuidad en [0; 2p]',
            conditionKatex: '\\sqrt{2px}, \\frac{x^2}{2p} \\in C([0; 2p])',
            verified: true,
            justification: 'La raíz cuadrada es continua para x ≥ 0 y el polinomio es continuo en todo R.',
          },
          {
            label: 'Relación techo − piso en [0; 2p]',
            conditionKatex: '\\sqrt{2px} \\ge \\frac{x^2}{2p} \\quad \\forall x \\in [0; 2p]',
            verified: true,
            justification: 'Solo se cortan en los extremos 0 y 2p, y en el punto medio x = p vale √2 p > p/2.',
          },
        ],
        formulaKatex: 'A = \\int_0^{2p} \\left(\\sqrt{2p}\\,x^{1/2} - \\frac{x^2}{2p}\\right)dx = \\left[\\sqrt{2p}\\cdot\\frac{2}{3}x^{3/2} - \\frac{x^3}{6p}\\right]_0^{2p}',
        substitutionKatex: 'A = \\frac{2}{3}\\sqrt{2p}\\,(2p)^{3/2} - \\frac{(2p)^3}{6p} = \\frac{2}{3}(2p)^2 - \\frac{8p^3}{6p} = \\frac{8}{3}p^2 - \\frac{4}{3}p^2',
        resultKatex: 'A = \\frac{4}{3}p^2',
        keyTakeaway:
          'Dimensionalmente resulta $p^2$, acorde a una superficie cuyas dimensiones lineales escalan proporcionalmente con $p$.',
      },
    ],
    referenceFormula: {
      title: 'Área Encerrada por Dos Parábolas Ortogonales',
      formula: 'A = \\int_0^{2p} \\left(\\sqrt{2px} - \\frac{x^2}{2p}\\right)dx = \\frac{4}{3}p^2',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Incluir la rama negativa y = −√(2px)',
        explanation:
          'Para $y < 0$, la parábola $x^2 = 2py$ ($p > 0$) no existe, por lo que no encierra ninguna región con la rama inferior de $y^2 = 2px$.',
        mistakeType: 'Rama Innecesaria en Despeje',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Al evaluar $(2p)^{1/2} \\cdot (2p)^{3/2}$, sumá los exponentes: $(2p)^{1/2 + 3/2} = (2p)^2 = 4p^2$. Evitá expandir raíces sueltas y simplificás el cálculo al instante.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-23',
        author: 'Mateo S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Cómo ayuda saber que ambas parábolas son simétricas respecto de y = x?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como la recta $y = x$ pasa por $(0; 0)$ y $(2p; 2p)$ partiendo la región a la mitad, también podrías calcular $2\\int_0^{2p} (x - \\frac{x^2}{2p})\\,dx = 2(2p^2 - \\frac{4}{3}p^2) = \\frac{4}{3}p^2$ sin siquiera integrar raíces.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área comprendida entre ambas parábolas es $A = \\frac{4}{3}p^2$.',
      katex: 'A = \\frac{4}{3}p^2',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 24: ÁREA ENTRE y = x^3 - 5 e y = -2x^2 + 3x - 5
  // =========================================================================
  {
    id: 'am1-tp6-24',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 24,
    title: 'Problema 24: Área entre Cúbica y Parábola con Tres Intersecciones',
    shortTitle: 'Área entre x³ − 5 y −2x² + 3x − 5',
    shortSummary:
      'Factorizar la diferencia x(x + 3)(x − 1) para obtener tres cortes (−3, 0, 1), partir la integral en x = 0 y calcular 71/6.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 24 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Área entre Curvas', 'Tres Intersecciones', 'Regla de Barrow'],
    statement: `Hallar el área de la región comprendida entre las curvas:

$$y = x^3 - 5 \\qquad \\text{e} \\qquad y = -2x^2 + 3x - 5$$`,
    initialData: [
      {
        label: 'Función cúbica',
        symbol: 'f(x)',
        value: 'x^3 - 5',
        unit: 'polinomio',
        colorKey: 'velocity',
        whyThisData:
          'Es techo en el primer subintervalo $[-3; 0]$ y piso en el segundo $[0; 1]$.',
        mentionInStatement: 'y = x^3 - 5',
      },
      {
        label: 'Función cuadrática',
        symbol: 'g(x)',
        value: '-2x^2 + 3x - 5',
        unit: 'polinomio',
        colorKey: 'distance',
        whyThisData:
          'Al restarle $f(x)$ se cancela el término $-5$, dejando un polinomio cúbico sin término independiente de factorización directa.',
        mentionInStatement: 'y = -2x^2 + 3x - 5',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Región entre f(x) = x³ − 5 y g(x) = −2x² + 3x − 5',
      subtitle: 'En [−3; 0] domina f(x) (45/4) y en [0; 1] domina g(x) (7/12): Área total = 71/6',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3.5, 1.6],
      yRange: [-34, 2],
      probeInitial: -1.5,
      curves: [
        {
          id: 'cubica-f',
          expr: 'x * x * x - 5',
          label: 'f(x) = x³ − 5',
          color: '#38bdf8',
        },
        {
          id: 'cuad-g',
          expr: '-2 * x * x + 3 * x - 5',
          label: 'g(x) = −2x² + 3x − 5',
          color: '#fb923c',
        },
      ],
      shadedRegion: {
        upperExpr: 'max(x * x * x - 5, -2 * x * x + 3 * x - 5)',
        lowerExpr: 'min(x * x * x - 5, -2 * x * x + 3 * x - 5)',
        xMin: -3,
        xMax: 1,
        label: 'A = 71/6',
        color: '#38bdf8',
      },
      points: [
        { x: -3, y: -32, label: 'Corte (−3; −32)', style: 'critical', color: '#34d399' },
        { x: 0, y: -5, label: 'Corte (0; −5)', style: 'critical', color: '#34d399' },
        { x: 1, y: -4, label: 'Corte (1; −4)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Región compuesta por dos subregiones cerradas consecutivas porque las curvas se cruzan en tres abscisas.',
      referenceSystem:
        'Eje $X$ particionado en $[-3; 0]$ y $[0; 1]$.',
      roadmap:
        'Resolver $f(x) - g(x) = 0$ para hallar $-3, 0, 1$ $\\to$ estudiar el signo de $f - g$ en $(-3; 0)$ y $(0; 1)$ $\\to$ integrar por separado en cada subintervalo y sumar.',
    },
    glossary: [
      {
        symbol: 'h(x)',
        name: 'Polinomio diferencia',
        description: 'h(x) = f(x) − g(x) = x(x + 3)(x − 1).',
        value: 'x^3 + 2x^2 - 3x',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Intersecciones y Cambio de Techo − Piso',
        explanation:
          'Igualamos ambas curvas y factorizamos la diferencia $h(x) = f(x) - g(x)$:',
        formulaKatex: 'x^3 - 5 = -2x^2 + 3x - 5 \\iff x^3 + 2x^2 - 3x = 0 \\iff x(x + 3)(x - 1) = 0',
        resultKatex: 'x_1 = -3, \\quad x_2 = 0, \\quad x_3 = 1',
        didacticNotes: [
          'Evaluando el signo de $h(x) = x(x + 3)(x - 1)$: en $x = -1 \\in (-3; 0)$, $h(-1) = (-1)(2)(-2) = +4 > 0 \\implies f(x) > g(x)$; en $x = \\frac{1}{2} \\in (0; 1)$, $h(\\frac{1}{2}) = (\\frac{1}{2})(\\frac{7}{2})(-\\frac{1}{2}) < 0 \\implies g(x) > f(x)$.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Planteo de las Dos Integrales y Regla de Barrow',
        explanation:
          'Por continuidad de $f$ y $g$ y el cambio de orden en $x = 0$, dividimos el área en $A = A_1 + A_2$:',
        theoremName: 'Regla de Barrow y Aditividad del Área',
        hypotheses: [
          {
            label: 'Continuidad polinómica',
            conditionKatex: 'f, g \\in C([-3; 1])',
            verified: true,
            justification: 'Ambas son funciones polinómicas continuas en todo R.',
          },
          {
            label: 'Inversión de techo y piso en x = 0',
            conditionKatex: 'f(x) \\ge g(x) \\text{ en } [-3; 0] \\land g(x) \\ge f(x) \\text{ en } [0; 1]',
            verified: true,
            justification: 'El polinomio h(x) cambia de signo en su raíz simple interior x = 0.',
          },
        ],
        formulaKatex: 'A_1 = \\int_{-3}^0 (x^3 + 2x^2 - 3x)\\,dx = \\left[\\frac{x^4}{4} + \\frac{2x^3}{3} - \\frac{3x^2}{2}\\right]_{-3}^0 = -\\left(\\frac{81}{4} - 18 - \\frac{27}{2}\\right) = \\frac{45}{4}',
        substitutionKatex: 'A_2 = \\int_0^1 (-x^3 - 2x^2 + 3x)\\,dx = \\left[-\\frac{x^4}{4} - \\frac{2x^3}{3} + \\frac{3x^2}{2}\\right]_0^1 = -\\frac{1}{4} - \\frac{2}{3} + \\frac{3}{2} = \\frac{7}{12}',
        resultKatex: 'A = A_1 + A_2 = \\frac{45}{4} + \\frac{7}{12} = \\frac{135 + 7}{12} = \\frac{142}{12} = \\frac{71}{6}',
      },
    ],
    referenceFormula: {
      title: 'Área entre Curvas con Múltiples Cortes',
      formula: 'A = \\int_{x_1}^{x_2} |f(x) - g(x)|\\,dx + \\int_{x_2}^{x_3} |f(x) - g(x)|\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Integrar de −3 a 1 de una sola vez',
        explanation:
          'Hacer $\\int_{-3}^1 (x^3 + 2x^2 - 3x)\\,dx$ da $\\frac{45}{4} - \\frac{7}{12} = \\frac{32}{3}$, restando el lóbulo de $[0; 1]$ en lugar de sumarlo.',
        mistakeType: 'No Partir en Intersección Interior',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Al evaluar en $x = -3$, prestá mucha atención al doble signo negativo: $F(0) - F(-3) = 0 - \\left(\\frac{81}{4} - 18 - \\frac{27}{2}\\right) = -\\left(-\\frac{45}{4}\\right) = +\\frac{45}{4}$. Si un área parcial te da negativa, invertiste techo y piso.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-24',
        author: 'Ramiro K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo sé rápido cuál es techo y cuál es piso sin graficar con precisión?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como las curvas son continuas, entre dos intersecciones consecutivas no vuelven a cruzarse. Basta evaluar $f(x_*) - g(x_*)$ en un solo punto de prueba interior de cada subintervalo.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área total comprendida entre ambas curvas es $A = \\frac{71}{6}$.',
      katex: 'A = \\frac{71}{6}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 25: HALLAR a > 0 PARA QUE EL ÁREA DE f(x) = 2√x - 6 EN [0; a] SEA 36
  // =========================================================================
  {
    id: 'am1-tp6-25',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 25,
    title: 'Problema 25: Determinar el Límite Superior a > 0 para un Área Dada',
    shortTitle: 'Parámetro a tal que el área en [0; a] sea 36',
    shortSummary:
      'Analizar la raíz x = 9 de f(x) = 2√x − 6, verificar que en [0; 9] el área vale 18 < 36 (forzando a > 9), partir en x = 9 y resolver a = 81/4.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 25 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Parámetro en Límite', 'Cambio de Signo', 'Ecuación Irracional'],
    statement: `Hallar $a \\in \\mathbb{R}$ ($a > 0$) para que el área de la región comprendida entre el gráfico de $f(x) = 2\\sqrt{x} - 6$ y el eje $X$ para $0 \\le x \\le a$ sea igual a $36$.`,
    initialData: [
      {
        label: 'Función integrando',
        symbol: 'f(x)',
        value: '2\\sqrt{x} - 6',
        unit: 'x \\ge 0',
        colorKey: 'velocity',
        whyThisData:
          'Cambia de signo en $x = 9$; es negativa en $[0; 9)$ y positiva en $(9; +\\infty)$.',
        mentionInStatement: 'f(x) = 2\\sqrt{x} - 6',
      },
      {
        label: 'Área total objetivo',
        symbol: 'A',
        value: '36',
        unit: 'u²',
        colorKey: 'force',
        whyThisData:
          'Supera el área del tramo negativo $[0; 9]$ (que vale $18$), demostrando que necesariamente $a > 9$.',
        mentionInStatement: 'sea igual a 36',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Área Acumulada entre f(x) = 2√x − 6 y el Eje X desde x = 0 hasta a',
      subtitle: 'Mové el deslizador a: hasta x = 9 solo suma 18; en a = 81/4 = 20,25 suma exactamente 18 + 18 = 36',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0, 25],
      yRange: [-7, 5],
      probeInitial: 20.25,
      curves: [
        {
          id: 'curva-raiz',
          expr: '2 * sqrt(x) - 6',
          label: 'f(x) = 2√x − 6',
          color: '#38bdf8',
        },
        {
          id: 'eje-x',
          expr: '0',
          label: 'Eje X (y = 0)',
          color: '#94a3b8',
          dashed: true,
        },
      ],
      shadedRegion: {
        upperExpr: 'max(2 * sqrt(x) - 6, 0)',
        lowerExpr: 'min(2 * sqrt(x) - 6, 0)',
        xMin: 0,
        xMax: 20.25,
        label: 'A(a) = 36',
        color: '#34d399',
        interactiveUpperSlider: {
          min: 1,
          max: 24,
          step: 0.25,
          initial: 20.25,
          label: 'Límite superior a',
        },
      },
      points: [
        { x: 0, y: -6, label: 'f(0) = −6', style: 'closed', color: '#fb923c' },
        { x: 9, y: 0, label: 'Raíz (9; 0) · A=18', style: 'critical', color: '#fb923c' },
        { x: 20.25, y: 3, label: 'a = 81/4 (A=36)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Problema inverso de área con extremo variable: el parámetro $a > 0$ puede estar antes o después de la raíz $x = 9$, por lo que primero se acota el área máxima del primer tramo.',
      referenceSystem:
        'Intervalo $[0; a]$ con $a > 0$ y corte en la raíz $x = 9$.',
      roadmap:
        'Hallar la raíz $x = 9$ $\\to$ calcular el área en $[0; 9]$ (resulta $18 < 36$) para descartar $0 < a \\le 9$ $\\to$ sumar el área en $[9; a]$ e igualar a $36$ $\\to$ despejar $\\sqrt{a}$.',
    },
    glossary: [
      {
        symbol: 'A([0; 9])',
        name: 'Área del primer tramo',
        description: 'Área máxima posible antes de cruzar el eje X.',
        value: '18',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Raíz de f y Descarte del Caso 0 < a ≤ 9',
        explanation:
          'Buscamos dónde $f(x) = 2\\sqrt{x} - 6$ corta al eje $X$: $2\\sqrt{x} = 6 \\iff x = 9$. Para $0 \\le x \\le 9$ se tiene $f(x) \\le 0$, por lo que el área acumulada hasta $x = 9$ es:',
        formulaKatex: 'A_{[0; 9]} = \\int_0^9 (6 - 2\\sqrt{x})\\,dx = \\left[6x - \\frac{4}{3}x^{3/2}\\right]_0^9 = 54 - \\frac{4}{3}\\cdot 27 = 54 - 36 = 18',
        didacticNotes: [
          'Como el área crece monótonamente con $a$ y en $[0; 9]$ apenas alcanza $18 < 36$, es imposible que $a \\le 9$. Necesariamente debe ser $a > 9$.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Planteo del Área Total para a > 9 y Despeje de a',
        explanation:
          'Para $a > 9$, en $[9; a]$ resulta $f(x) \\ge 0$. Sumamos el aporte de $[0; 9]$ y $[9; a]$ aplicando Regla de Barrow e igualamos a $36$:',
        theoremName: 'Regla de Barrow y Partición en x = 9',
        hypotheses: [
          {
            label: 'Continuidad en [0; a]',
            conditionKatex: 'f \\in C([0; a])',
            verified: true,
            justification: 'La raíz cuadrada es continua en todo [0; +∞).',
          },
          {
            label: 'Signo definido en [0; 9] y [9; a]',
            conditionKatex: 'f(x) \\le 0 \\text{ en } [0; 9] \\land f(x) \\ge 0 \\text{ en } [9; a]',
            verified: true,
            justification: 'f es estrictamente creciente desde −6 hasta +∞ con única raíz x = 9.',
          },
        ],
        formulaKatex: 'A = 18 + \\int_9^a (2\\sqrt{x} - 6)\\,dx = 18 + \\left[\\frac{4}{3}x^{3/2} - 6x\\right]_9^a = 36',
        substitutionKatex: '18 + \\left(\\frac{4}{3}a^{3/2} - 6a\\right) - \\left(\\frac{4}{3}\\cdot 27 - 54\\right) = 36 \\implies \\frac{4}{3}a^{3/2} - 6a + 36 = 36',
        resultKatex: 'a\\left(\\frac{4}{3}\\sqrt{a} - 6\\right) = 0 \\xrightarrow{a > 9} \\sqrt{a} = \\frac{18}{4} = \\frac{9}{2} \\implies a = \\frac{81}{4}',
        keyTakeaway:
          'Verificamos que $a = \\frac{81}{4} = 20{,}25 > 9$, cumpliendo la condición supuesta al partir la integral.',
      },
    ],
    referenceFormula: {
      title: 'Área con Parámetro en el Límite Superior de Integración',
      formula: 'A(a) = \\int_0^c (-f(x))\\,dx + \\int_c^a f(x)\\,dx = A_{\\text{objetivo}}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Plantear ∫₀ᵃ (2√x − 6) dx = 36 sin partir en x = 9',
        explanation:
          'Sin valor absoluto, la integral neta sería negativa hasta $x = 9$ y obligaría a que el segundo tramo cancele $-18$ antes de sumar $+36$, arrojando un valor falso de $a$ (con $A_{\\text{neta}} = 36$ sería otra ecuación distinta).',
        mistakeType: 'Omitir Cambio de Signo en [0; a]',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Siempre que el extremo variable $a$ pueda ubicarse antes o después de una raíz interior $c$, calculá primero el área en $[0; c]$: si es menor al objetivo, justificás rigurosamente que $a > c$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-25',
        author: 'Paula N. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué habría pasado si el enunciado pedía área igual a 10 en lugar de 36?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como hasta $x = 9$ se acumulan $18 > 10$, entonces $a$ estaría en $(0; 9)$ y bastaría resolver $\\int_0^a (6 - 2\\sqrt{x})\\,dx = 10$ sin partir la integral.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El valor buscado es $a = \\frac{81}{4}$ ($20{,}25$).',
      katex: 'a = \\frac{81}{4}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: DETERMINAR c > 1 PARA ÁREA ENTRE e^(-2(x-5)), e^(2(x-5)) e y = c
  // =========================================================================
  {
    id: 'am1-tp6-26',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 26,
    title: 'Problema 26: Parámetro c > 1 entre Dos Exponenciales Simétricas y Recta y = c',
    shortTitle: 'Parámetro c entre exponenciales simétricas',
    shortSummary:
      'Usar la simetría respecto de x = 5, hallar los cortes con y = c, integrar c − e^(2(x−5)) en [5; 5 + ½ ln c] y resolver c ln c − c + 1 = 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 26 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Exponenciales', 'Simetría', 'Ecuación con Parámetro'],
    statement: `Determine $c > 1$ de modo que el área de la región limitada por las curvas $y = e^{-2(x - 5)}$, $y = e^{2(x - 5)}$ y la recta de ecuación $y = c$ sea $1$.`,
    initialData: [
      {
        label: 'Exponencial decreciente (rama izq.)',
        symbol: 'f_1(x)',
        value: 'e^{-2(x - 5)}',
        unit: 'x \\le 5',
        colorKey: 'distance',
        whyThisData:
          'Para $x \\le 5$ supera a $e^{2(x - 5)}$ y constituye el piso izquierdo hasta cortar a $y = c$ en $x_1 = 5 - \\frac{1}{2}\\ln c$.',
        mentionInStatement: 'y = e^{-2(x-5)}',
      },
      {
        label: 'Exponencial creciente (rama der.)',
        symbol: 'f_2(x)',
        value: 'e^{2(x - 5)}',
        unit: 'x \\ge 5',
        colorKey: 'velocity',
        whyThisData:
          'Es simétrica a $f_1$ respecto de la recta vertical $x = 5$; ambas se cortan en $(5; 1)$.',
        mentionInStatement: 'y = e^{2(x-5)}',
      },
      {
        label: 'Recta cota superior',
        symbol: 'y = c',
        value: 'c > 1',
        unit: 'techo constante',
        colorKey: 'force',
        whyThisData:
          'Como la intersección de las exponenciales está a altura $y = 1$, exigir $c > 1$ garantiza una región cerrada debajo de $y = c$.',
        mentionInStatement: 'c > 1 ... y = c',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Región Simétrica bajo y = c = e con Exponenciales Centradas en x = 5',
      subtitle: 'Cortes en x = 4,5 y x = 5,5; por simetría respecto de x = 5, el área vale c·ln(c) − c + 1 = 1 cuando c = e',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [4, 6],
      yRange: [0, 3.4],
      probeInitial: 5,
      curves: [
        {
          id: 'exp-izq',
          expr: 'exp(-2 * (x - 5))',
          label: 'y = e^(−2(x − 5))',
          color: '#38bdf8',
        },
        {
          id: 'exp-der',
          expr: 'exp(2 * (x - 5))',
          label: 'y = e^(2(x − 5))',
          color: '#fb923c',
        },
        {
          id: 'recta-c',
          expr: 'E',
          label: 'y = c = e ≈ 2,718',
          color: '#34d399',
        },
      ],
      shadedRegion: {
        upperExpr: 'E',
        lowerExpr: 'max(exp(-2 * (x - 5)), exp(2 * (x - 5)))',
        xMin: 4.5,
        xMax: 5.5,
        label: 'A(e) = 1',
        color: '#34d399',
      },
      points: [
        { x: 5, y: 1, label: 'Vértice (5; 1)', style: 'critical', color: '#34d399' },
        { x: 4.5, y: 2.7183, label: '(4,5; e)', style: 'closed', color: '#38bdf8' },
        { x: 5.5, y: 2.7183, label: '(5,5; e)', style: 'closed', color: '#fb923c' },
      ],
    },
    strategy: {
      phenomenon:
        'Región en forma de cuña curvilínea simétrica respecto de la recta $x = 5$, acotada arriba por $y = c$ ($c > 1$) y abajo por dos exponenciales especulares.',
      referenceSystem:
        'Traslación implícita $u = x - 5$ o cálculo directo duplicando la mitad derecha $[5; 5 + \\frac{1}{2}\\ln c]$.',
      roadmap:
        'Hallar intersección mutua $(5; 1)$ y cortes con $y = c$ $\\to$ aprovechar simetría axial en $x = 5$ $\\to$ integrar $c - e^{2(x-5)}$ mediante Barrow $\\to$ resolver $c\\ln c - c + 1 = 1$.',
    },
    glossary: [
      {
        symbol: 'x_{1,2}',
        name: 'Cortes con y = c',
        description: 'Abscisas simétricas respecto a x = 5 donde las exponenciales alcanzan altura c.',
        value: '5 \\mp \\frac{1}{2}\\ln c',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Intersecciones y Simetría Respecto de x = 5',
        explanation:
          'Primero hallamos el corte entre ambas exponenciales y luego sus intersecciones con la recta horizontal $y = c$ ($c > 1$):',
        formulaKatex: 'e^{-2(x - 5)} = e^{2(x - 5)} \\iff -2(x - 5) = 2(x - 5) \\iff x = 5 \\; (y = 1)',
        substitutionKatex: 'e^{2(x - 5)} = c \\iff x_2 = 5 + \\frac{1}{2}\\ln c; \\qquad e^{-2(x - 5)} = c \\iff x_1 = 5 - \\frac{1}{2}\\ln c',
        didacticNotes: [
          'En $[x_1; 5]$ vale $e^{-2(x-5)} \\ge e^{2(x-5)}$ y en $[5; x_2]$ vale $e^{2(x-5)} \\ge e^{-2(x-5)}$. Al sustituir $x = 5 + u$ se observa que la región es simétrica respecto de $x = 5$.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Planteo del Área por Simetría y Regla de Barrow',
        explanation:
          'Duplicamos el área de la mitad derecha $[5; 5 + \\frac{1}{2}\\ln c]$, donde el techo es $y = c$ y el piso es $e^{2(x - 5)}$ (con cambio $u = x - 5$):',
        theoremName: 'Regla de Barrow y Simetría Axial',
        hypotheses: [
          {
            label: 'Continuidad en el intervalo de integración',
            conditionKatex: 'c, e^{2(x - 5)} \\in C([5; 5 + \\frac{1}{2}\\ln c])',
            verified: true,
            justification: 'La constante y la exponencial son continuas en todo R.',
          },
          {
            label: 'Orden techo − piso',
            conditionKatex: 'c \\ge e^{2(x - 5)} \\quad \\forall x \\in [5; 5 + \\frac{1}{2}\\ln c]',
            verified: true,
            justification: 'La exponencial e^(2(x−5)) es creciente desde 1 hasta c.',
          },
        ],
        formulaKatex: 'A(c) = 2\\int_5^{5 + \\frac{1}{2}\\ln c} \\left(c - e^{2(x - 5)}\\right)dx = 2\\int_0^{\\frac{1}{2}\\ln c} \\left(c - e^{2u}\\right)du',
        substitutionKatex: 'A(c) = 2\\left[c\\,u - \\frac{1}{2}e^{2u}\\right]_0^{\\frac{1}{2}\\ln c} = 2\\left(\\frac{c\\ln c}{2} - \\frac{1}{2}e^{\\ln c} - \\left(0 - \\frac{1}{2}\\right)\\right)',
        resultKatex: 'A(c) = c\\ln c - c + 1',
      },
      {
        stepNumber: 3,
        title: 'Determinación del Parámetro c > 1',
        explanation:
          'Igualamos el área obtenida a $1$ y despejamos $c$ teniendo en cuenta la restricción $c > 1$:',
        formulaKatex: 'c\\ln c - c + 1 = 1 \\iff c\\,(\\ln c - 1) = 0',
        resultKatex: '\\text{Como } c > 1 \\neq 0 \\implies \\ln c = 1 \\implies c = e',
        keyTakeaway:
          'Integrando respecto de $y$ entre $1$ y $c$ se obtiene idénticamente $A(c) = \\int_1^c \\left[(5 + \\frac{1}{2}\\ln y) - (5 - \\frac{1}{2}\\ln y)\\right]dy = \\int_1^c \\ln y\\,dy = c\\ln c - c + 1$.',
      },
    ],
    referenceFormula: {
      title: 'Área entre Curvas por Simetría',
      formula: 'A = 2\\int_5^{5 + \\frac{1}{2}\\ln c} \\left(c - e^{2(x-5)}\\right)dx = c\\ln c - c + 1',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el límite inferior u = 0 en e^(2u)',
        explanation:
          'Al evaluar $-\\frac{1}{2}e^{2u}$ en $u = 0$, resulta $-\\frac{1}{2}e^0 = -\\frac{1}{2}$ (no $0$!). Ese $+\\frac{1}{2}$ multiplicado por $2$ aporta el $+1$ fundamental que simplifica la ecuación final.',
        mistakeType: 'Error al Evaluar Exponencial en Cero',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En regiones delimitadas por curvas espejo en torno a $x = x_0$, usar la traslación $u = x - x_0$ lleva la integral a origen $0$ y reduce drásticamente las cuentas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-26',
        author: 'Ignacio T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Puedo resolverlo integrando respecto del eje Y en vez de respecto de X?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, y queda muy elegante: despejando $x$ quedan $x_{\\text{der}} = 5 + \\frac{1}{2}\\ln y$ y $x_{\\text{izq}} = 5 - \\frac{1}{2}\\ln y$, por lo que $A = \\int_1^c \\ln y\\,dy = [y\\ln y - y]_1^c = c\\ln c - c + 1$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El parámetro buscado es $c = e$.',
      katex: 'c = e',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: HALLAR a > 0 PARA ÁREA ENTRE y = ax, y = x^2 e y = a^2 IGUAL A 7/48
  // =========================================================================
  {
    id: 'am1-tp6-27',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 27,
    title: 'Problema 27: Área Acotada por y = ax, y = x² e y = a² con Parámetro a > 0',
    shortTitle: 'Parámetro a tal que área entre 3 curvas sea 7/48',
    shortSummary:
      'Identificar la región cerrada por las tres curvas en [−a; a] con vértices (−a; a²), (0; 0) y (a; a²), integrar techo − piso por tramos y resolver (7/6)a³ = 7/48.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 27 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Área entre Tres Curvas', 'Parámetro', 'Regla de Barrow'],
    statement: `Hallar $a \\in \\mathbb{R}$, $a > 0$ tal que el área de la región acotada comprendida entre las curvas $y = ax$, $y = x^2$, e $y = a^2$ sea $7/48$.`,
    initialData: [
      {
        label: 'Techo constante de la región',
        symbol: 'y_s',
        value: 'a^2',
        unit: 'a > 0',
        colorKey: 'force',
        whyThisData:
          'Cierra superiormente la región desde $x = -a$ (donde corta a $y = x^2$) hasta $x = a$ (vértice triple).',
        mentionInStatement: 'y = a^2',
      },
      {
        label: 'Piso izquierdo en [−a; 0]',
        symbol: 'y_1(x)',
        value: 'x^2',
        unit: '[-a; 0]',
        colorKey: 'velocity',
        whyThisData:
          'Para $x \\in [-a; 0]$ se cumple $x^2 \\ge 0 \\ge ax$, por lo que la parábola forma el borde inferior en ese tramo.',
        mentionInStatement: 'y = x^2',
      },
      {
        label: 'Piso derecho en [0; a]',
        symbol: 'y_2(x)',
        value: 'ax',
        unit: '[0; a]',
        colorKey: 'distance',
        whyThisData:
          'Para $x \\in [0; a]$ se cumple $ax \\ge x^2$, luego la recta $y = ax$ cierra por debajo hasta $(a; a^2)$.',
        mentionInStatement: 'y = ax',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Región Limitada por las 3 Curvas y = a², y = x² e y = ax (Solución a = 1/2)',
      subtitle: 'En [−a; 0] el piso es x² y en [0; a] el piso es ax: A(a) = 7a³/6 = 7/48 cuando a = 1/2',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.7, 0.7],
      yRange: [-0.15, 0.35],
      probeInitial: 0,
      curves: [
        {
          id: 'recta-a2',
          expr: '0.25',
          label: 'y = a² = 1/4',
          color: '#34d399',
        },
        {
          id: 'parab-x2',
          expr: 'x * x',
          label: 'y = x²',
          color: '#38bdf8',
        },
        {
          id: 'recta-ax',
          expr: '0.5 * x',
          label: 'y = ax = (1/2)x',
          color: '#fb923c',
        },
      ],
      shadedRegion: {
        upperExpr: '0.25',
        lowerExpr: 'max(x * x, 0.5 * x)',
        xMin: -0.5,
        xMax: 0.5,
        label: 'A(1/2) = 7/48',
        color: '#34d399',
      },
      points: [
        { x: -0.5, y: 0.25, label: '(−a; a²)', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 0, label: 'Origen (0; 0)', style: 'critical', color: '#34d399' },
        { x: 0.5, y: 0.25, label: 'Vértice (a; a²)', style: 'critical', color: '#fb923c' },
      ],
    },
    strategy: {
      phenomenon:
        'Región triangular curvilínea delimitada efectivamente por las tres fronteras dadas ($y = a^2$ arriba, $y = x^2$ a la izquierda y $y = ax$ a la derecha), partiendo el dominio en $x = 0$.',
      referenceSystem:
        'Intervalo $[-a; a]$ dividido en $[-a; 0]$ y $[0; a]$ según cuál de las dos curvas inferiores está por encima de la otra.',
      roadmap:
        'Hallar todas las intersecciones entre pares de curvas $\\to$ identificar la región cerrada por las tres curvas $\\to$ integrar $(a^2 - x^2)$ en $[-a; 0]$ y $(a^2 - ax)$ en $[0; a]$ $\\to$ igualar $\\frac{7}{6}a^3 = \\frac{7}{48}$.',
    },
    glossary: [
      {
        symbol: 'A(a)',
        name: 'Área en función de a',
        description: 'Suma de 2a³/3 en [−a; 0] más a³/2 en [0; a].',
        value: '\\frac{7}{6}a^3',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Intersecciones e Identificación de la Región Limitada por las Tres Curvas',
        explanation:
          'Con $a > 0$, calculamos las intersecciones entre las tres curvas:',
        formulaKatex: '\\begin{cases} x^2 = ax \\implies x = 0 \\; (y = 0) \\; \\lor \\; x = a \\; (y = a^2) \\\\ x^2 = a^2 \\implies x = -a \\; (y = a^2) \\; \\lor \\; x = a \\; (y = a^2) \\\\ ax = a^2 \\implies x = a \\; (y = a^2) \\end{cases}',
        didacticNotes: [
          'La región acotada por las tres curvas tiene por techo $y = a^2$ en todo $[-a; a]$ y cambia de piso en $(0; 0)$: en $[-a; 0]$ vale $x^2 \\ge 0 \\ge ax$ (piso $y = x^2$), mientras que en $[0; a]$ vale $ax \\ge x^2$ (piso $y = ax$). (La lente entre $y = ax$ e $y = x^2$ en $[0; a]$ no está limitada por $y = a^2$.)',
        ],
      },
      {
        stepNumber: 2,
        title: 'Cálculo del Área en Función de a > 0',
        explanation:
          'Aplicamos Regla de Barrow en los dos tramos $[-a; 0]$ y $[0; a]$ donde todas las fronteras son polinómicas:',
        theoremName: 'Regla de Barrow y Teorema de Área entre Curvas',
        hypotheses: [
          {
            label: 'Continuidad en [−a; a]',
            conditionKatex: 'a^2, x^2, ax \\in C([-a; a])',
            verified: true,
            justification: 'Funciones constantes y polinómicas continuas en todo R.',
          },
          {
            label: 'Orden techo − piso en cada tramo',
            conditionKatex: 'a^2 \\ge x^2 \\text{ en } [-a; 0] \\land a^2 \\ge ax \\text{ en } [0; a]',
            verified: true,
            justification: 'En [−a; a], tanto x² ≤ a² como ax ≤ a² se cumplen por ser a > 0.',
          },
        ],
        formulaKatex: 'A(a) = \\int_{-a}^0 (a^2 - x^2)\\,dx + \\int_0^a (a^2 - ax)\\,dx',
        substitutionKatex: 'A(a) = \\left[a^2 x - \\frac{x^3}{3}\\right]_{-a}^0 + \\left[a^2 x - a\\frac{x^2}{2}\\right]_0^a = \\left(a^3 - \\frac{a^3}{3}\\right) + \\left(a^3 - \\frac{a^3}{2}\\right) = \\frac{2}{3}a^3 + \\frac{1}{2}a^3',
        resultKatex: 'A(a) = \\frac{7}{6}a^3',
      },
      {
        stepNumber: 3,
        title: 'Despeje del Parámetro a > 0',
        explanation:
          'Igualamos el área al valor pedido $\\frac{7}{48}$:',
        formulaKatex: '\\frac{7}{6}a^3 = \\frac{7}{48} \\iff a^3 = \\frac{6}{48} = \\frac{1}{8}',
        resultKatex: 'a = \\frac{1}{2}',
      },
    ],
    referenceFormula: {
      title: 'Área Acotada entre Tres Curvas (Partición por Cambio de Piso)',
      formula: 'A = \\int_{x_1}^{x_2} (f_{\\text{techo}} - g_1)\\,dx + \\int_{x_2}^{x_3} (f_{\\text{techo}} - g_2)\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Tomar la lente entre y = ax e y = x² en [0; a]',
        explanation:
          'Esa subregión inferior (de área $a^3/6$) solo está limitada por dos curvas ($y = ax$ y $y = x^2$) sin usar la frontera $y = a^2$ más que en un vértice, y daría $a^3/6 = 7/48 \\implies a = \\sqrt[3]{7}/2$ en lugar de $1/2$.',
        mistakeType: 'Selección Incorrecta de Región Acotada',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Cuando un enunciado nombra tres curvas, verificá siempre en tu esquema que los tres trazos participen como bordes (lados no puntuales) de la región elegida.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-27',
        author: 'Julieta C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo sé que en [0; a] el piso es y = ax y no y = x²?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en $(0; a)$ se cumple $x < a$, y al multiplicar por $x > 0$ queda $x^2 < ax$. Por lo tanto la recta $y = ax$ queda por encima de $y = x^2$, dejando el área debajo de $y = a^2$ acotada abajo por $y = ax$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El parámetro positivo que verifica el área dada es $a = \\frac{1}{2}$.',
      katex: 'a = \\frac{1}{2}',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: ÁREA ENTRE y = 1/x (x > 0) Y DOS RECTAS POR EL ORIGEN EN x = 2 y x = 1/2
  // =========================================================================
  {
    id: 'am1-tp6-28',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 28,
    title: 'Problema 28: Área entre la Hipérbola y = 1/x y Dos Secantes desde el Origen',
    shortTitle: 'Área entre y = 1/x y dos rectas por el origen',
    shortSummary:
      'Construir las rectas por (0; 0) hacia (½; 2) y (2; ½), partir la región en x = ½ y demostrar que los aportes polinómicos se cancelan dejando ln(4).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 28 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integral Definida', 'Área entre Curvas', 'Hipérbola', 'Logaritmo Natural'],
    statement: `Determine el área de la región limitada por la curva $y = \\frac{1}{x}$, $x > 0$, y las dos rectas que unen el origen de coordenadas con los puntos de la curva, de abscisas $x = 2$ y $x = \\frac{1}{2}$, respectivamente.`,
    initialData: [
      {
        label: 'Recta por (0; 0) y (1/2; 2)',
        symbol: 'r_1(x)',
        value: '4x',
        unit: 'pendiente 4',
        colorKey: 'velocity',
        whyThisData:
          'Forma el techo de la región triangular-curvilínea en el primer tramo $[0; \\frac{1}{2}]$.',
        mentionInStatement: 'origen ... abscisa x = 1/2',
      },
      {
        label: 'Recta por (0; 0) y (2; 1/2)',
        symbol: 'r_2(x)',
        value: '\\frac{1}{4}x',
        unit: 'pendiente 1/4',
        colorKey: 'distance',
        whyThisData:
          'Forma el piso lineal continuo de toda la región desde $x = 0$ hasta $x = 2$.',
        mentionInStatement: 'origen ... abscisa x = 2',
      },
      {
        label: 'Hipérbola equilátera',
        symbol: 'f(x)',
        value: '\\frac{1}{x}',
        unit: 'x > 0',
        colorKey: 'force',
        whyThisData:
          'Reemplaza a $r_1(x)$ como techo en el tramo $[\\frac{1}{2}; 2]$, aportando $\\ln 4$.',
        mentionInStatement: 'y = 1/x, x > 0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Sector Hiperbólico entre y = 1/x, y = 4x e y = x/4',
      subtitle: 'En [0; 1/2] domina 4x (área 15/32) y en [1/2; 2] domina 1/x (área ln 4 − 15/32): Total = ln(4)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.1, 2.4],
      yRange: [-0.1, 2.8],
      probeInitial: 1,
      curves: [
        {
          id: 'hip-1x',
          expr: '1 / max(x, 0.05)',
          label: 'y = 1/x',
          color: '#34d399',
        },
        {
          id: 'recta-4x',
          expr: '4 * x',
          label: 'r₁: y = 4x',
          color: '#38bdf8',
        },
        {
          id: 'recta-x4',
          expr: '0.25 * x',
          label: 'r₂: y = x/4',
          color: '#fb923c',
        },
      ],
      shadedRegion: {
        upperExpr: 'min(4 * x, 1 / max(x, 0.01))',
        lowerExpr: '0.25 * x',
        xMin: 0,
        xMax: 2,
        label: 'A = ln(4)',
        color: '#34d399',
      },
      points: [
        { x: 0, y: 0, label: 'Origen (0; 0)', style: 'closed', color: '#38bdf8' },
        { x: 0.5, y: 2, label: 'P₁(1/2; 2)', style: 'critical', color: '#34d399' },
        { x: 2, y: 0.5, label: 'P₂(2; 1/2)', style: 'critical', color: '#fb923c' },
      ],
    },
    strategy: {
      phenomenon:
        'Área de un sector hiperbólico formado por dos rayos desde $(0; 0)$ y un arco de $y = \\frac{1}{x}$, que exige partición en $x = \\frac{1}{2}$ porque allí cambia la función techo.',
      referenceSystem:
        'Primer cuadrante partido en $[0; \\frac{1}{2}]$ y $[\\frac{1}{2}; 2]$, evitando la singularidad de $1/x$ en $x = 0$ porque $1/x$ solo actúa desde $x = \\frac{1}{2}$.',
      roadmap:
        'Hallar $r_1(x) = 4x$ y $r_2(x) = \\frac{1}{4}x$ $\\to$ dividir $[0; 2]$ en $x = \\frac{1}{2}$ $\\to$ integrar $(4x - \\frac{1}{4}x)$ en $[0; \\frac{1}{2}]$ y $(\\frac{1}{x} - \\frac{1}{4}x)$ en $[\\frac{1}{2}; 2]$ $\\to$ sumar.',
    },
    glossary: [
      {
        symbol: 'P_1, P_2',
        name: 'Puntos sobre la hipérbola',
        description: 'Vértices del sector en x = 1/2 y x = 2.',
        value: '(\\tfrac{1}{2}; 2),\\; (2; \\tfrac{1}{2})',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Ecuaciones de las Dos Rectas que Pasan por el Origen',
        explanation:
          'Los puntos sobre $y = \\frac{1}{x}$ son $P_1 = \\left(\\frac{1}{2}; 2\\right)$ y $P_2 = \\left(2; \\frac{1}{2}\\right)$. Las rectas que unen cada punto con $(0; 0)$ tienen pendiente $m = \\frac{y_P}{x_P}$:',
        formulaKatex: 'r_1(x) = \\frac{2}{1/2}x = 4x; \\qquad r_2(x) = \\frac{1/2}{2}x = \\frac{1}{4}x',
        didacticNotes: [
          'En $\\left[0; \\frac{1}{2}\\right]$ el techo es $r_1(x) = 4x$ y el piso es $r_2(x) = \\frac{1}{4}x$. En $\\left[\\frac{1}{2}; 2\\right]$ el techo pasa a ser $y = \\frac{1}{x}$ (continua allí) y el piso sigue siendo $r_2(x) = \\frac{1}{4}x$.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Cálculo de Áreas Parciales por Regla de Barrow',
        explanation:
          'Dividimos el área total en $A = A_1 + A_2$ sobre $\\left[0; \\frac{1}{2}\\right]$ y $\\left[\\frac{1}{2}; 2\\right]$:',
        theoremName: 'Regla de Barrow y Aditividad por Partición de Techo',
        hypotheses: [
          {
            label: 'Continuidad en cada subintervalo',
            conditionKatex: 'r_1, r_2 \\in C([0; \\tfrac{1}{2}]) \\; \\land \\; \\tfrac{1}{x}, r_2 \\in C([\\tfrac{1}{2}; 2])',
            verified: true,
            justification: 'La hipérbola 1/x se evalúa únicamente sobre [1/2; 2], lejos de x = 0.',
          },
          {
            label: 'Orden techo − piso en ambos tramos',
            conditionKatex: '4x \\ge \\frac{x}{4} \\text{ en } [0; \\tfrac{1}{2}] \\; \\land \\; \\frac{1}{x} \\ge \\frac{x}{4} \\text{ en } [\\tfrac{1}{2}; 2]',
            verified: true,
            justification: 'En [1/2; 2] vale x² ≤ 4 ⟺ 1/x ≥ x/4, con igualdad solo en x = 2.',
          },
        ],
        formulaKatex: 'A_1 = \\int_0^{1/2} \\left(4x - \\frac{1}{4}x\\right)dx = \\frac{15}{4}\\left[\\frac{x^2}{2}\\right]_0^{1/2} = \\frac{15}{4}\\cdot\\frac{1}{8} = \\frac{15}{32}',
        substitutionKatex: 'A_2 = \\int_{1/2}^2 \\left(\\frac{1}{x} - \\frac{1}{4}x\\right)dx = \\left[\\ln x - \\frac{x^2}{8}\\right]_{1/2}^2 = \\left(\\ln 2 - \\frac{1}{2}\\right) - \\left(\\ln\\frac{1}{2} - \\frac{1}{32}\\right) = 2\\ln 2 - \\frac{15}{32}',
        resultKatex: 'A = A_1 + A_2 = \\frac{15}{32} + 2\\ln 2 - \\frac{15}{32} = 2\\ln 2 = \\ln(4)',
        keyTakeaway:
          'Nótese la notable propiedad geométrica de la hipérbola $y = 1/x$: los dos triángulos rectángulos comprendidos bajo $r_1$ en $[0; 1/2]$ y bajo $r_2$ en $[0; 2]$ tienen igual área $\\frac{1}{2}$, por lo que las partes racionales $\\pm\\frac{15}{32}$ se cancelan exactamente y el área queda igual a $\\int_{1/2}^2 \\frac{dx}{x} = \\ln 4$.',
      },
    ],
    referenceFormula: {
      title: 'Partición del Dominio cuando Cambia la Frontera Superior',
      formula: 'A = \\int_0^{1/2} (4x - \\tfrac{1}{4}x)\\,dx + \\int_{1/2}^2 (\\tfrac{1}{x} - \\tfrac{1}{4}x)\\,dx = \\ln(4)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Integrar 1/x desde x = 0',
        explanation:
          'Entre $0$ y $1/2$ la hipérbola $1/x$ está por encima de la recta $4x$ y NO limita la región (además diverge en $0^+$). La frontera superior en $[0; 1/2]$ es únicamente la recta $y = 4x$.',
        mistakeType: 'Mala Identificación de Frontera Techo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En todo sector delimitado por rectas desde el origen y una curva, marcá los vértices con sus coordenadas exactas: cada cambio de vértice te indica exactamente dónde dividir la integral.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-28',
        author: 'Federico A. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué ln(2) − ln(1/2) da 2 ln(2) = ln(4)?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $\\ln(1/2) = -\\ln 2$, entonces $\\ln 2 - (-\\ln 2) = 2\\ln 2 = \\ln(2^2) = \\ln 4$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área de la región limitada por la hipérbola y las dos rectas es $A = \\ln(4)$.',
      katex: 'A = \\ln(4)',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
