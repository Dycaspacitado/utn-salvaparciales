import { Exercise } from '@/types/exercise';

export const AM1_TP6_S4_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 29
  // =========================================================================
  {
    id: 'am1-tp6-29',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 29,
    title: 'Parámetro para igualdad de áreas A1 y A2 en parábola cuadrática',
    shortTitle: 'Igualdad de áreas A₁ = A₂',
    shortSummary:
      'Hallar el parámetro a ∈ (0; 4) en y = 3(x - a)(x - 4) de modo que el área positiva A₁ sobre [0; a] iguale al área A₂ bajo el eje X en [a; 4].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 29 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Área respecto del eje X', 'Parámetro', 'Regla de Barrow', 'Cambio de signo'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Sea $y = 3(x - a)(x - 4)$, donde $0 < a < 4$ y:
- $A_1 = \\text{área entre el eje } Y\\text{, el eje } X \\text{ y la curva}$;
- $A_2 = \\text{área entre el eje } X \\text{ y la curva entre } x = a \\text{ y } x = 4$.

Hallar $a \\in (0; 4)$ tal que $A_1 = A_2$.`,
    initialData: [
      {
        symbol: 'f(x)',
        label: 'Función cuadrática',
        value: '3(x - a)(x - 4)',
        unit: '0 < a < 4',
        colorKey: 'distance',
        whyThisData: 'Factorizada muestra directamente sus dos raíces $x_1 = a$ y $x_2 = 4$ con coeficiente principal positivo.',
        mentionInStatement: 'y = 3(x - a)(x - 4)',
      },
      {
        symbol: 'A_1 = A_2',
        label: 'Condición geométrica',
        value: '\\int_0^a f(x)\\,dx = \\int_a^4 (-f(x))\\,dx',
        unit: 'áreas positivas',
        colorKey: 'velocity',
        whyThisData: 'Expresa la igualdad de áreas positivas con los signos correctos respecto del eje $X$.',
        mentionInStatement: 'A₁ = A₂',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Igualdad de áreas A₁ = A₂ para a = 4/3',
      subtitle: 'Parábola y = 3(x - 4/3)(x - 4) sobre [0; 4]: el área positiva A₁ en [0; 4/3] iguala al área A₂ bajo el eje X en [4/3; 4]',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.5, 4.5],
      yRange: [-8, 18],
      probeInitial: 1.33,
      curves: [
        {
          id: 'parabola',
          label: 'y = 3(x - 4/3)(x - 4)',
          expr: '3*(x - 4/3)*(x - 4)',
          color: '#38bdf8',
        },
        {
          id: 'axis-x',
          label: 'y = 0',
          expr: '0',
          color: '#94a3b8',
          dashed: true,
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 4,
        upperExpr: '(3*(x - 4/3)*(x - 4) + abs(3*(x - 4/3)*(x - 4))) / 2',
        lowerExpr: '(3*(x - 4/3)*(x - 4) - abs(3*(x - 4/3)*(x - 4))) / 2',
        label: 'A₁ (en [0; 4/3]) = A₂ (en [4/3; 4]) = 256/27',
        color: 'rgba(34, 197, 94, 0.25)',
      },
      points: [
        { x: 0, y: 16, label: '(0; 16)', style: 'closed', color: '#38bdf8' },
        { x: 1.3333, y: 0, label: 'a = 4/3', style: 'closed', color: '#34d399' },
        { x: 4, y: 0, label: '(4; 0)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Determinación de un parámetro en una función cuadrática igualando las áreas geométricas de dos regiones situadas a distinto lado del eje horizontal.',
      referenceSystem:
        'Plano cartesiano $Oxy$ con $0 < a < 4$. En $[0; a]$ la parábola queda sobre el eje $X$ ($y \\ge 0$) y en $[a; 4]$ queda por debajo ($y \\le 0$).',
      roadmap:
        '1) Expandir $f(x) = 3(x - a)(x - 4)$ y verificar su signo en $[0; a]$ y $[a; 4]$. 2) Plantear $A_1 = \\int_0^a f(x)\\,dx$ y $A_2 = \\int_a^4 (-f(x))\\,dx$ aplicando la Regla de Barrow. 3) Igualar $A_1 = A_2$ (equivalentemente $\\int_0^4 f(x)\\,dx = 0$) y despejar $a \\in (0; 4)$.',
    },
    glossary: [
      {
        symbol: 'A_1',
        name: 'Área sobre el eje X en [0; a]',
        description: 'Área encerrada entre $x = 0$, $y = 0$ y $y = f(x)$ para $x \\in [0; a]$.',
        value: 'a²(12 - a)/2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'A_2',
        name: 'Área bajo el eje X en [a; 4]',
        description: 'Área positiva entre $y = 0$ y $y = f(x)$ para $x \\in [a; 4]$.',
        value: '(4 - a)³/2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Análisis de signos de f(x) en [0; a] y [a; 4]',
        explanation:
          'Expandimos $f(x) = 3(x - a)(x - 4) = 3x^2 - 3(a + 4)x + 12a$. Como $0 < a < 4$: si $x \\in [0; a]$, entonces $x - a \\le 0$ y $x - 4 < 0$, luego $f(x) \\ge 0$ (curva por encima del eje $X$). Si $x \\in [a; 4]$, entonces $x - a \\ge 0$ y $x - 4 \\le 0$, luego $f(x) \\le 0$ (curva por debajo del eje $X$).',
        formulaKatex:
          'f(x) = 3x^2 - 3(a+4)x + 12a, \\qquad \\begin{cases} f(x) \\ge 0 & \\text{si } x \\in [0; a] \\\\ f(x) \\le 0 & \\text{si } x \\in [a; 4] \\end{cases}',
        resultKatex: '\\text{Signos verificados para } 0 < a < 4',
        keyTakeaway: 'Antes de integrar para hallar áreas respecto del eje $X$, siempre verificá el signo en cada subintervalo.',
      },
      {
        stepNumber: 2,
        title: 'Cálculo de A₁ y A₂ mediante Regla de Barrow',
        explanation:
          'Una primitiva de $f(x)$ es $F(x) = x^3 - \\frac{3(a+4)}{2}x^2 + 12ax$. Como $f$ es continua en $[0; 4]$, aplicamos la Regla de Barrow en cada subintervalo.',
        theoremName: 'Regla de Barrow',
        hypotheses: [
          {
            label: 'Continuidad de f en [0; 4]',
            conditionKatex: 'f \\in C^0([0; 4])',
            verified: true,
            justification: '$f(x)$ es polinómica de grado $2$, continua en todo $\\R$ y en particular en $[0; a]$ y $[a; 4]$.',
          },
          {
            label: 'Primitiva F en [0; 4]',
            conditionKatex: 'F\'(x) = f(x) \\; \\forall x \\in [0; 4]',
            verified: true,
            justification: '$F(x) = x^3 - \\frac{3(a+4)}{2}x^2 + 12ax$ verifica $F\'(x) = 3x^2 - 3(a+4)x + 12a = f(x)$.',
          },
        ],
        formulaKatex:
          '\\begin{aligned}' +
          'A_1 &= \\int_0^a f(x)\\,dx = F(a) - F(0) = a^3 - \\frac{3}{2}a^3 - 6a^2 + 12a^2 = 6a^2 - \\frac{1}{2}a^3 = \\frac{a^2(12 - a)}{2}, \\\\' +
          'A_2 &= \\int_a^4 (-f(x))\\,dx = -(F(4) - F(a)) = -(64 - 24(a+4) + 48a) + \\left(6a^2 - \\frac{1}{2}a^3\\right) = \\frac{(4 - a)^3}{2}' +
          '\\end{aligned}',
        resultKatex: 'A_1 = \\frac{a^2(12 - a)}{2}, \\quad A_2 = \\frac{(4 - a)^3}{2}',
      },
      {
        stepNumber: 3,
        title: 'Igualación A₁ = A₂ y despeje de a',
        explanation:
          'Igualar $A_1 = A_2$ equivale por aditividad de la integral a pedir que la integral algebraica total en $[0; 4]$ sea nula: $\\int_0^a f(x)\\,dx - \\int_a^4 (-f(x))\\,dx = \\int_0^4 f(x)\\,dx = 0$.',
        formulaKatex:
          '\\begin{aligned}' +
          'A_1 = A_2 &\\iff \\int_0^4 f(x)\\,dx = F(4) - F(0) = 0 \\\\' +
          '&\\iff 64 - 24a - 96 + 48a = 0 \\iff 24a - 32 = 0 \\iff a = \\frac{32}{24} = \\frac{4}{3}' +
          '\\end{aligned}',
        resultKatex: 'a = \\frac{4}{3} \\in (0; 4)',
        keyTakeaway: 'Cuando $A_1$ está por encima del eje y $A_2$ por debajo, $A_1 = A_2 \\iff \\int_0^4 f(x)\\,dx = 0$ reduce el problema a una ecuación lineal.',
      },
    ],
    referenceFormula: {
      title: 'Área respecto del eje X con cambio de signo',
      formula: 'A = \\int_a^b |f(x)|\\,dx = \\int_a^c f(x)\\,dx - \\int_c^b f(x)\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el signo negativo en A₂',
        mistakeType: 'Error de signo en área bajo el eje X',
        explanation:
          'Si se escribe $A_2 = \\int_a^4 f(x)\\,dx$ sin signo menos, se iguala $A_1 = -A_2$ y se obtiene una cúbica errónea en lugar de $24a - 32 = 0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Calcular explícitamente $A_1$ y $A_2$ sirve además para verificar que para $a = 4/3$ ambos valen $\\frac{1}{2}(4 - 4/3)^3 = \\frac{256}{27} > 0$, mientras que $\\int_0^4 f(x)\\,dx = A_1 - A_2 = 0$ despeja $a$ en un solo paso lineal.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-29-1',
        author: 'Lucía R.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo justifica el paso 3 que (a²(12-a))/2 = (4-a)³/2 se reduzca a una ecuación lineal?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Al desarrollar $(4-a)^3 = 64 - 48a + 12a^2 - a^3$ y compararlo con $12a^2 - a^3$, los términos cúbicos $-a^3$ y cuadráticos $12a^2$ se cancelan exactamente, dejando $64 - 48a = 0 \\implies a = 4/3$.',
            votes: 14,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El parámetro buscado es a = 4/3 (con áreas iguales A₁ = A₂ = 256/27).',
      katex: 'a = \\frac{4}{3} \\qquad \\left(A_1 = A_2 = \\frac{256}{27}\\right)',
    },
  },

  // =========================================================================
  // PROBLEMA 30
  // =========================================================================
  {
    id: 'am1-tp6-30',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 30,
    title: 'Áreas de las dos regiones de un círculo dividido por una parábola',
    shortTitle: 'Círculo dividido por parábola',
    shortSummary:
      'Hallar los cortes entre x² + y² = 1 e y = x² - 1/4, calcular el área superior A₁ = π/3 + √3/4 por simetría y sustitución trigonométrica, y obtener A₂ = 2π/3 - √3/4.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 30 (Práctica 6)',
    difficulty: 'Avanzado',
    tags: ['Área entre curvas', 'Circunferencia', 'Sustitución trigonométrica', 'Simetría par'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `La parábola de ecuación $y = x^2 - \\frac{1}{4}$ divide a la circunferencia de ecuación $x^2 + y^2 = 1$, en dos regiones. Hallar las áreas de las dos regiones.`,
    initialData: [
      {
        symbol: 'C',
        label: 'Circunferencia unitaria',
        value: 'x^2 + y^2 = 1',
        unit: 'área total π',
        colorKey: 'distance',
        whyThisData: 'Su área total es $\\pi r^2 = \\pi$, lo que permite calcular una región por complemento.',
        mentionInStatement: 'x² + y² = 1',
      },
      {
        symbol: 'P',
        label: 'Parábola divisoria',
        value: 'y = x^2 - \\frac{1}{4}',
        unit: 'vértice (0, -1/4)',
        colorKey: 'velocity',
        whyThisData: 'Atraviesa el círculo desde su vértice $(0, -1/4)$ hacia arriba, cortando la semicircunferencia superior.',
        mentionInStatement: 'y = x² - 1/4',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Círculo x² + y² = 1 dividido por y = x² - 1/4',
      subtitle: 'Región superior A₁ = π/3 + √3/4 sombreada entre la semicircunferencia superior y la parábola; A₂ = π - A₁',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.4, 1.4],
      yRange: [-1.4, 1.4],
      probeInitial: 0.4,
      curves: [
        {
          id: 'circle-top',
          label: 'y = sqrt(1 - x²)',
          expr: '1 - x*x >= 0 ? sqrt(1 - x*x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'circle-bot',
          label: 'y = -sqrt(1 - x²)',
          expr: '1 - x*x >= 0 ? -sqrt(1 - x*x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'parabola',
          label: 'y = x² - 1/4',
          expr: 'x*x - 0.25',
          color: '#fbbf24',
        },
      ],
      shadedRegion: {
        xMin: -0.866,
        xMax: 0.866,
        upperExpr: 'sqrt(1 - x*x)',
        lowerExpr: 'x*x - 0.25',
        label: 'A₁ = π/3 + √3/4',
        color: 'rgba(59, 130, 246, 0.25)',
      },
      points: [
        { x: -0.866, y: 0.5, label: '(-√3/2; 1/2)', style: 'closed', color: '#34d399' },
        { x: 0.866, y: 0.5, label: '(√3/2; 1/2)', style: 'closed', color: '#34d399' },
        { x: 0, y: -0.25, label: 'V(0; -1/4)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Partición de un círculo unitario por una parábola en dos regiones complementarias cuya suma de áreas es $\\pi$.',
      referenceSystem:
        'Plano $Oxy$ simétrico respecto del eje $Y$. La circunferencia tiene centro $(0, 0)$ y radio $r = 1$.',
      roadmap:
        '1) Hallar los puntos de intersección entre $y = x^2 - \\frac{1}{4}$ y $x^2 + y^2 = 1$. 2) Calcular el área $A_1$ de la región superior comprendida entre la semicircunferencia superior $y = \\sqrt{1 - x^2}$ y la parábola, usando simetría par y sustitución trigonométrica. 3) Obtener el área inferior $A_2 = \\pi - A_1$.',
    },
    glossary: [
      {
        symbol: 'A_1',
        name: 'Región superior dentro del círculo',
        description: 'Región limitada por encima por $y = \\sqrt{1 - x^2}$ y por debajo por $y = x^2 - \\frac{1}{4}$.',
        value: 'π/3 + √3/4',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'A_2',
        name: 'Región inferior dentro del círculo',
        description: 'Complemento de $A_1$ respecto del círculo unitario: $A_2 = \\pi - A_1$.',
        value: '2π/3 - √3/4',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Puntos de intersección entre la circunferencia y la parábola',
        explanation:
          'Despejamos $x^2 = y + \\frac{1}{4}$ de la parábola y lo sustituimos en $x^2 + y^2 = 1$.',
        formulaKatex:
          '\\begin{aligned}' +
          'y + \\frac{1}{4} + y^2 = 1 &\\implies y^2 + y - \\frac{3}{4} = 0 \\\\' +
          '&\\implies y = \\frac{-1 \\pm \\sqrt{1 + 3}}{2} = \\frac{-1 \\pm 2}{2} \\implies y_1 = \\frac{1}{2}, \\; y_2 = -\\frac{3}{2}' +
          '\\end{aligned}',
        resultKatex: 'y = \\frac{1}{2} \\implies x = \\pm\\frac{\\sqrt{3}}{2}',
      },
      {
        stepNumber: 2,
        title: 'Descarte de y₂ y planteo del área superior A₁',
        explanation:
          'Para $y_2 = -\\frac{3}{2}$, $x^2 = -\\frac{3}{2} + \\frac{1}{4} = -\\frac{5}{4} < 0$, sin solución real. Luego los únicos cortes ocurren en $\\left(\\pm\\frac{\\sqrt{3}}{2}; \\frac{1}{2}\\right)$ sobre la semicircunferencia superior $y = \\sqrt{1 - x^2}$. Para todo $x \\in \\left[-\\frac{\\sqrt{3}}{2}; \\frac{\\sqrt{3}}{2}\\right]$, $x^2 - \\frac{1}{4} \\le \\sqrt{1 - x^2}$, y ambas funciones son pares.',
        formulaKatex:
          'A_1 = \\int_{-\\sqrt{3}/2}^{\\sqrt{3}/2} \\left(\\sqrt{1 - x^2} - \\left(x^2 - \\frac{1}{4}\\right)\\right)dx = 2 \\int_0^{\\sqrt{3}/2} \\left(\\sqrt{1 - x^2} - x^2 + \\frac{1}{4}\\right)dx',
        resultKatex: 'A_1 = 2\\int_0^{\\sqrt{3}/2}\\sqrt{1-x^2}\\,dx + 2\\int_0^{\\sqrt{3}/2}\\left(\\frac{1}{4}-x^2\\right)dx',
      },
      {
        stepNumber: 3,
        title: 'Cálculo de las integrales por sustitución trigonométrica y Barrow',
        explanation:
          'Para $I = \\int_0^{\\sqrt{3}/2}\\sqrt{1 - x^2}\\,dx$ hacemos $x = \\sen t \\implies dx = \\cos t\\,dt$ (con $x=0 \\implies t=0$ y $x=\\frac{\\sqrt{3}}{2} \\implies t=\\frac{\\pi}{3}$). Luego aplicamos la Regla de Barrow.',
        theoremName: 'Regla de Barrow y cambio de variable en integral definida',
        hypotheses: [
          {
            label: 'Continuidad del integrando',
            conditionKatex: 'x \\mapsto \\sqrt{1-x^2} - x^2 + \\frac{1}{4} \\in C^0\\!\\left[0; \\frac{\\sqrt{3}}{2}\\right]',
            verified: true,
            justification: 'Como $1 - x^2 \\ge \\frac{1}{4} > 0$ en el intervalo, la raíz cuadrada y el polinomio son continuos.',
          },
          {
            label: 'Sustitución monótona de clase C¹',
            conditionKatex: 'x = \\sen t \\text{ es } C^1 \\text{ y biyectiva entre } [0; \\pi/3] \\text{ y } [0; \\sqrt{3}/2]',
            verified: true,
            justification: 'Permite reemplazar los límites de integración directamente sin volver a $x$.',
          },
        ],
        formulaKatex:
          '\\begin{aligned}' +
          'I &= \\int_0^{\\pi/3} \\cos^2 t\\,dt = \\int_0^{\\pi/3} \\frac{1 + \\cos(2t)}{2}\\,dt = \\left[\\frac{t}{2} + \\frac{\\sen(2t)}{4}\\right]_0^{\\pi/3} = \\frac{\\pi}{6} + \\frac{\\sqrt{3}}{8}, \\\\' +
          'J &= \\int_0^{\\sqrt{3}/2} \\left(\\frac{1}{4} - x^2\\right)dx = \\left[\\frac{x}{4} - \\frac{x^3}{3}\\right]_0^{\\sqrt{3}/2} = \\frac{\\sqrt{3}}{8} - \\frac{3\\sqrt{3}}{24} = 0, \\\\' +
          'A_1 &= 2(I + J) = 2\\left(\\frac{\\pi}{6} + \\frac{\\sqrt{3}}{8}\\right) = \\frac{\\pi}{3} + \\frac{\\sqrt{3}}{4}' +
          '\\end{aligned}',
        resultKatex: 'A_1 = \\frac{\\pi}{3} + \\frac{\\sqrt{3}}{4}',
      },
      {
        stepNumber: 4,
        title: 'Área de la región inferior por complemento',
        explanation:
          'Como la circunferencia $x^2 + y^2 = 1$ encierra un círculo de radio $1$ y área total $\\pi$, el área de la segunda región es la diferencia $\\pi - A_1$.',
        formulaKatex:
          'A_2 = \\pi - A_1 = \\pi - \\left(\\frac{\\pi}{3} + \\frac{\\sqrt{3}}{4}\\right) = \\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{4}',
        resultKatex: 'A_1 = \\frac{\\pi}{3} + \\frac{\\sqrt{3}}{4}, \\qquad A_2 = \\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{4}',
        keyTakeaway: 'Siempre que una curva particione un círculo o recinto de área elemental conocida, calculá la región más simple y obtené la otra por complemento.',
      },
    ],
    referenceFormula: {
      title: 'Área entre curvas con simetría par',
      formula: 'A = \\int_{-a}^{a} (f_{\\text{techo}}(x) - f_{\\text{piso}}(x))\\,dx = 2\\int_0^a (f_{\\text{techo}}(x) - f_{\\text{piso}}(x))\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Calcular A₂ sin dividir el dominio de integración en x',
        mistakeType: 'Error de techo-piso múltiple',
        explanation:
          'Si se intenta calcular $A_2$ directamente en $x$, entre $-1$ y $-\\sqrt{3}/2$ el techo es $\\sqrt{1-x^2}$, mientras que entre $-\\sqrt{3}/2$ y $\\sqrt{3}/2$ el techo es $x^2 - 1/4$. Usar $\\pi - A_1$ evita dividir en tres integrales.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Observá que $\\int_0^{\\sqrt{3}/2}(1/4 - x^2)\\,dx = 0$: la parábola $y = x^2 - 1/4$ compensa exactamente el área por encima y por debajo de la recta $y = 1/2$, dejando a $A_1$ igual al segmento circular superior de ángulo central $2\\pi/3$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-30-1',
        author: 'Martín G.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Cómo sabemos que las intersecciones caen en la semicircunferencia superior?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque al resolver la ecuación cuadrática se obtuvo $y = 1/2 > 0$, y el signo positivo de $y$ corresponde a $y = +\\sqrt{1 - x^2}$.',
            votes: 16,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las áreas de las dos regiones son π/3 + √3/4 y 2π/3 - √3/4.',
      katex: 'A_1 = \\frac{\\pi}{3} + \\frac{\\sqrt{3}}{4}, \\qquad A_2 = \\frac{2\\pi}{3} - \\frac{\\sqrt{3}}{4}',
    },
  },

  // =========================================================================
  // PROBLEMA 31
  // =========================================================================
  {
    id: 'am1-tp6-31',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 31,
    title: 'Área entre función racional y su asíntota oblicua',
    shortTitle: 'Área con asíntota oblicua',
    shortSummary:
      'Hallar la asíntota oblicua y = x - 3 de f(x) = (x³ - 3x² + 4)/x² y calcular el área comprendida entre ambas en [1; 2].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 31 (Práctica 6)',
    difficulty: 'Básico',
    tags: ['Área entre curvas', 'Asíntota oblicua', 'Regla de Barrow'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Calcular el área de la región comprendida entre la gráfica de la función $f(x) = \\frac{x^3 - 3x^2 + 4}{x^2}$, la asíntota oblicua de la misma, y $1 \\le x \\le 2$.`,
    initialData: [
      {
        symbol: 'f(x)',
        label: 'Función racional dada',
        value: '\\frac{x^3 - 3x^2 + 4}{x^2}',
        unit: 'x ≠ 0',
        colorKey: 'distance',
        whyThisData: 'Separando cada término del numerador sobre $x^2$ queda expuesta la parte lineal más el resto.',
        mentionInStatement: 'f(x) = (x³ - 3x² + 4)/x²',
      },
      {
        symbol: '[1; 2]',
        label: 'Intervalo de integración',
        value: '1 \\le x \\le 2',
        unit: 'x > 0',
        colorKey: 'time',
        whyThisData: 'No contiene a $x = 0$ (donde hay asíntota vertical), por lo que $f$ es continua en todo $[1; 2]$.',
        mentionInStatement: '1 ≤ x ≤ 2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Área entre f(x) = (x³ - 3x² + 4)/x² y su A.O. y = x - 3',
      subtitle: 'Región en [1; 2] por encima de la asíntota oblicua y = x - 3, con área exacta A = 2',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.3, 3.2],
      yRange: [-3, 3],
      probeInitial: 1.5,
      curves: [
        {
          id: 'fx',
          label: 'f(x) = x - 3 + 4/x²',
          expr: 'abs(x) > 0.05 ? x - 3 + 4/(x*x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'ao',
          label: 'A.O.: y = x - 3',
          expr: 'x - 3',
          color: '#fbbf24',
          dashed: true,
        },
      ],
      shadedRegion: {
        xMin: 1,
        xMax: 2,
        upperExpr: 'x - 3 + 4/(x*x)',
        lowerExpr: 'x - 3',
        label: 'A = 2',
        color: 'rgba(16, 185, 129, 0.28)',
      },
      points: [
        { x: 1, y: 2, label: '(1; 2)', style: 'closed', color: '#38bdf8' },
        { x: 2, y: 0, label: '(2; 0)', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Cálculo del área de la banda comprendida entre una curva racional y su asíntota oblicua en un intervalo alejado de la singularidad $x = 0$.',
      referenceSystem:
        'Plano $Oxy$ sobre el intervalo cerrado $[1; 2]$, donde ambas funciones son continuas.',
      roadmap:
        '1) Determinar la asíntota oblicua $y = mx + b$ de $f(x)$ (inmediata por división término a término). 2) Verificar qué curva actúa como techo en $[1; 2]$. 3) Integrar la diferencia mediante Regla de Barrow.',
    },
    glossary: [
      {
        symbol: 'y_{AO}',
        name: 'Asíntota oblicua',
        description: 'Recta $y = mx + b$ con $m = \\lim_{x\\to\\pm\\infty} \\frac{f(x)}{x}$ y $b = \\lim_{x\\to\\pm\\infty}(f(x) - mx)$.',
        value: 'y = x - 3',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Obtención de la asíntota oblicua',
        explanation:
          'Reescribimos $f(x)$ dividiendo por $x^2$ para $x \\ne 0$: $f(x) = x - 3 + \\frac{4}{x^2}$. Verificamos los límites de definición de asíntota oblicua para $x \\to \\pm\\infty$.',
        formulaKatex:
          '\\begin{aligned}' +
          'm &= \\lim_{x\\to\\pm\\infty} \\frac{f(x)}{x} = \\lim_{x\\to\\pm\\infty} \\left(1 - \\frac{3}{x} + \\frac{4}{x^3}\\right) = 1, \\\\' +
          'b &= \\lim_{x\\to\\pm\\infty} (f(x) - x) = \\lim_{x\\to\\pm\\infty} \\left(-3 + \\frac{4}{x^2}\\right) = -3' +
          '\\end{aligned}',
        resultKatex: '\\text{A.O.: } y = x - 3',
      },
      {
        stepNumber: 2,
        title: 'Posición relativa e integral del área en [1; 2]',
        explanation:
          'La diferencia vertical entre la curva y la asíntota es $f(x) - (x - 3) = \\frac{4}{x^2} > 0$ para todo $x \\in [1; 2]$, por lo cual la gráfica de $f$ está estrictamente por encima de la recta. Aplicamos la Regla de Barrow.',
        theoremName: 'Regla de Barrow',
        hypotheses: [
          {
            label: 'Continuidad de la diferencia en [1; 2]',
            conditionKatex: 'g(x) = \\frac{4}{x^2} \\in C^0([1; 2])',
            verified: true,
            justification: '$x = 0 \\notin [1; 2]$, por lo que $4/x^2$ es continua y positiva en $[1; 2]$.',
          },
        ],
        formulaKatex:
          'A = \\int_1^2 \\left(f(x) - (x - 3)\\right)dx = \\int_1^2 \\frac{4}{x^2}\\,dx = \\left[-\\frac{4}{x}\\right]_1^2 = -2 - (-4) = 2',
        resultKatex: 'A = 2',
        keyTakeaway: 'La diferencia $f(x) - y_{\\text{AO}}$ cancela la parte lineal y deja solo el término residual $\\frac{4}{x^2}$.',
      },
    ],
    referenceFormula: {
      title: 'Área entre curva y recta asíntota',
      formula: 'A = \\int_a^b |f(x) - (mx + b)|\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Error de signo al primitivar 4/x²',
        mistakeType: 'Error de integración de potencia negativa',
        explanation:
          '$\\int x^{-2}\\,dx = -x^{-1} + C$, no $\\ln(x^2)$ ni $+x^{-1}$. Conviene verificar derivando: $\\left(-\\frac{4}{x}\\right)\' = \\frac{4}{x^2}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Cuando una función racional tiene grado del numerador mayor en $1$ que el del denominador, su descomposición $f(x) = mx + b + \\frac{R(x)}{Q(x)}$ entrega directamente la asíntota oblicua y deja en el integrando únicamente el término residual $R(x)/Q(x)$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-31-1',
        author: 'Sofía M.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta evaluar si la curva corta a la asíntota oblicua dentro de [1; 2]?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Basta notar que $f(x) - (x - 3) = \\frac{4}{x^2}$ nunca se anula para $x \\in \\R \\setminus \\{0\\}$, así que la curva permanece siempre estrictamente por encima de su asíntota oblicua.',
            votes: 12,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La asíntota oblicua es y = x - 3 y el área comprendida en [1; 2] es A = 2.',
      katex: 'A = 2',
    },
  },

  // =========================================================================
  // PROBLEMA 32
  // =========================================================================
  {
    id: 'am1-tp6-32',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 32,
    title: 'Valor medio integral y equilibrio geométrico de áreas para f(x) = x²',
    shortTitle: 'Valor medio integral de x²',
    shortSummary:
      'Calcular f(c) = 3 y c = √3 ∈ (0, 3) para f(x) = x² y demostrar que las áreas por encima y por debajo de y = f(c) valen ambas 2√3.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 32 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['TVM del Cálculo Integral', 'Valor medio', 'Área entre curvas', 'Equilibrio de áreas'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `El valor medio de una función continua $f(x)$ sobre el intervalo $[a, b]$, es $f(c) = \\frac{1}{b-a} \\int_a^b f(x)\\,dx$.
a) Si $f(x) = x^2$. Calcule $c$ tal que $c \\in (0, 3)$ y $f(c)$.
b) Demuestre que el área de la región por encima de $y = f(c)$ y por debajo de $y = f(x)$ con $c \\le x \\le 3$ es igual al área por debajo de $y = f(c)$ y por encima de la curva con $0 \\le x \\le c$.`,
    initialData: [
      {
        symbol: 'f(x)',
        label: 'Función del problema',
        value: 'x^2',
        unit: 'continua en [0, 3]',
        colorKey: 'distance',
        whyThisData: 'Continua y monótona creciente en $[0; 3]$, garantizando un único $c \\in (0; 3)$.',
        mentionInStatement: 'f(x) = x²',
      },
      {
        symbol: '[a, b]',
        label: 'Intervalo de integración',
        value: '[0, 3]',
        unit: 'b - a = 3',
        colorKey: 'time',
        whyThisData: 'Define la base $3$ del rectángulo de altura media $f(c)$.',
        mentionInStatement: '0 ≤ x ≤ 3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Valor medio f(c) = 3 y equilibrio de áreas en [0; 3]',
      subtitle: 'Recta horizontal y = 3 y parábola y = x²: las dos áreas sombreadas a izquierda y derecha de c = √3 valen exactamente 2√3',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.3, 3.4],
      yRange: [-0.5, 9.5],
      probeInitial: 1.732,
      curves: [
        {
          id: 'fx',
          label: 'f(x) = x²',
          expr: 'x*x',
          color: '#38bdf8',
        },
        {
          id: 'mean',
          label: 'y = f(c) = 3',
          expr: '3',
          color: '#fbbf24',
          dashed: true,
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 3,
        upperExpr: '(x*x + 3 + abs(x*x - 3)) / 2',
        lowerExpr: '(x*x + 3 - abs(x*x - 3)) / 2',
        label: 'Áreas iguales = 2√3',
        color: 'rgba(139, 92, 246, 0.25)',
      },
      points: [
        { x: 1.732, y: 3, label: '(√3; 3)', style: 'closed', color: '#34d399' },
        { x: 3, y: 9, label: '(3; 9)', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Teorema del Valor Medio del Cálculo Integral: existencia de una altura media $f(c)$ que compensa exactamente el exceso y el defecto de área respecto de la recta horizontal $y = f(c)$.',
      referenceSystem:
        'Plano $Oxy$ sobre el intervalo $[0; 3]$, donde $f(x) = x^2$ es estrictamente creciente.',
      roadmap:
        'a) Verificar continuidad de $f(x) = x^2$ en $[0; 3]$, aplicar el TVM del Cálculo Integral para hallar $f(c)$ y despejar $c \\in (0; 3)$. b) Calcular explícitamente ambas áreas en $[0; c]$ y $[c; 3]$ y mostrar que son iguales (además de la prueba general mediante $\\int_0^3 (f(x) - f(c))\\,dx = 0$).',
    },
    glossary: [
      {
        symbol: 'f(c)',
        name: 'Valor medio integral',
        description: 'Altura del rectángulo de base $b - a$ cuya área iguala a $\\int_a^b f(x)\\,dx$.',
        value: '3 (con c = √3)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Cálculo del valor medio f(c) y del punto c ∈ (0, 3)',
        questionPrompt: 'Calcular c ∈ (0, 3) y f(c) para f(x) = x² en [0, 3].',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación del TVM del Cálculo Integral y cálculo de f(c)',
            explanation:
              'Como $f(x) = x^2$ es polinómica, resulta continua en $[0; 3]$. Por el Teorema del Valor Medio del Cálculo Integral existe $c \\in (0; 3)$ tal que $f(c) = \\frac{1}{3-0} \\int_0^3 x^2\\,dx$.',
            theoremName: 'Teorema del Valor Medio del Cálculo Integral',
            hypotheses: [
              {
                label: 'Continuidad en el cerrado [0, 3]',
                conditionKatex: 'f(x) = x^2 \\in C^0([0; 3])',
                verified: true,
                justification: 'Toda función polinómica es continua en $\\R$, y en particular en $[0; 3]$.',
              },
            ],
            formulaKatex:
              'f(c) = \\frac{1}{3 - 0}\\int_0^3 x^2\\,dx = \\frac{1}{3}\\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{1}{3}(9 - 0) = 3',
            resultKatex: 'f(c) = 3',
          },
          {
            stepNumber: 2,
            title: 'Despeje de c en (0, 3)',
            explanation:
              'Igualamos $f(c) = c^2 = 3$ y seleccionamos la raíz positiva perteneciente al intervalo $(0, 3)$.',
            formulaKatex:
              'c^2 = 3 \\implies c = \\pm\\sqrt{3} \\xrightarrow{\\,c \\in (0, 3)\\,} c = \\sqrt{3} \\approx 1{,}732',
            resultKatex: 'c = \\sqrt{3}, \\quad f(c) = 3',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Demostración de igualdad de áreas respecto de y = f(c)',
        questionPrompt: 'Demostrar que el área sobre y = f(c) en [c, 3] iguala al área bajo y = f(c) en [0, c].',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo directo de ambas áreas en [0; c] y [c; 3]',
            explanation:
              'Como $f(x) = x^2$ es creciente en $[0; 3]$ y $f(\\sqrt{3}) = 3$: para $0 \\le x \\le \\sqrt{3}$ vale $x^2 \\le 3$ (la recta $y = 3$ es techo), y para $\\sqrt{3} \\le x \\le 3$ vale $x^2 \\ge 3$ (la parábola es techo).',
            formulaKatex:
              '\\begin{aligned}' +
              'A_{\\text{izq}} &= \\int_0^{\\sqrt{3}} (3 - x^2)\\,dx = \\left[3x - \\frac{x^3}{3}\\right]_0^{\\sqrt{3}} = 3\\sqrt{3} - \\frac{3\\sqrt{3}}{3} = 2\\sqrt{3}, \\\\' +
              'A_{\\text{der}} &= \\int_{\\sqrt{3}}^3 (x^2 - 3)\\,dx = \\left[\\frac{x^3}{3} - 3x\\right]_{\\sqrt{3}}^3 = (9 - 9) - (\\sqrt{3} - 3\\sqrt{3}) = 2\\sqrt{3}' +
              '\\end{aligned}',
            resultKatex: 'A_{\\text{izq}} = A_{\\text{der}} = 2\\sqrt{3}',
          },
          {
            stepNumber: 2,
            title: 'Justificación conceptual desde la definición de valor medio',
            explanation:
              'Además del cálculo explícito, la igualdad se deduce directamente de $f(c)(3 - 0) = \\int_0^3 f(x)\\,dx$, porque la diferencia entre ambas áreas es la integral de $f(x) - f(c)$ en todo $[0; 3]$.',
            formulaKatex:
              'A_{\\text{der}} - A_{\\text{izq}} = \\int_{\\sqrt{3}}^3 (f(x) - f(c))\\,dx + \\int_0^{\\sqrt{3}} (f(x) - f(c))\\,dx = \\int_0^3 f(x)\\,dx - 3f(c) = 0',
            resultKatex: 'A_{\\text{der}} = A_{\\text{izq}} = 2\\sqrt{3} \\; \\text{Q.E.D.}',
            keyTakeaway: 'El área del rectángulo de altura f(c) iguala a ∫ₐᵇ f(x) dx precisamente porque los lóbulos por exceso y por defecto tienen igual área.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema del Valor Medio del Cálculo Integral',
      formula: 'f \\in C^0([a; b]) \\implies \\exists c \\in [a; b] / f(c) = \\frac{1}{b - a}\\int_a^b f(x)\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Incluir c = -√3',
        mistakeType: 'Raíz fuera de intervalo',
        explanation:
          'La ecuación $c^2 = 3$ tiene dos soluciones reales, pero solo $c = +\\sqrt{3}$ pertenece al intervalo $(0, 3)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Este problema conecta directamente con el Apéndice oficial de la Práctica 6 (pp. 12–15): geométricamente, el área del rectángulo de altura $f(c)$ sobre $[0; 3]$ iguala el área bajo la curva porque los dos lóbulos a izquierda y derecha de $x = c$ se compensan exactamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-32-1',
        author: 'Tomás P.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Vale el inciso b) para cualquier función continua monótona, no solo para x²?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: siempre que $y = f(c)$ corte una sola vez a $y = f(x)$ en $x = c$, la integral $\\int_a^b (f(x) - f(c))\\,dx = 0$ implica que el área por encima de $y = f(c)$ iguala al área por debajo.',
            votes: 15,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) c = √3 y f(c) = 3. b) Ambas áreas valen A = 2√3.',
      katex: 'a)\\; c = \\sqrt{3},\\; f(c) = 3 \\qquad b)\\; A_{\\text{izq}} = A_{\\text{der}} = 2\\sqrt{3}',
    },
  },

  // =========================================================================
  // PROBLEMA 33
  // =========================================================================
  {
    id: 'am1-tp6-33',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 33,
    title: 'Área e interpretación entre consumo de leña y crecimiento forestal',
    shortTitle: 'Consumo vs. crecimiento forestal',
    shortSummary:
      'Integrar la diferencia entre la tasa de consumo 76 e^(0,03t) y la de crecimiento 50 - 6 e^(0,09t) en [0; 10] e interpretar el déficit volumétrico resultante.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 33 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Área entre curvas', 'Tasas de cambio', 'Interpretación física', 'Exponenciales'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Suponga que el consumo de leña de una nación está dado por $76e^{0{,}03t}\\text{ m}^3/\\text{año}$ y el crecimiento de nuevos árboles está dado por $50 - 6e^{0{,}09t}\\text{ m}^3/\\text{año}$. Calcule e interprete el área entre las curvas para $0 \\le t \\le 10$.`,
    initialData: [
      {
        symbol: 'C(t)',
        label: 'Tasa de consumo de leña',
        value: '76e^{0{,}03t}',
        unit: 'm³/año',
        colorKey: 'force',
        whyThisData: 'Función exponencial creciente que supera $76$ en todo $t \\ge 0$.',
        mentionInStatement: '76 e^(0,03t) m³/año',
      },
      {
        symbol: 'G(t)',
        label: 'Tasa de crecimiento de árboles',
        value: '50 - 6e^{0{,}09t}',
        unit: 'm³/año',
        colorKey: 'distance',
        whyThisData: 'Función decreciente que parte de $44$ en $t = 0$ y queda por debajo de $C(t)$.',
        mentionInStatement: '50 - 6 e^(0,09t) m³/año',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Consumo de leña vs. crecimiento forestal en [0; 10]',
      subtitle: 'El área entre C(t) = 76 e^(0,03t) y G(t) = 50 - 6 e^(0,09t) representa el agotamiento neto acumulado (≈ 483,62 m³)',
      xLabel: 't [años]',
      yLabel: 'tasa [m³/año]',
      xRange: [-0.5, 10.5],
      yRange: [0, 115],
      probeInitial: 5,
      curves: [
        {
          id: 'consumo',
          label: 'Consumo C(t) = 76*exp(0.03*t)',
          expr: '76*exp(0.03*x)',
          color: '#f87171',
        },
        {
          id: 'crecimiento',
          label: 'Crecimiento G(t) = 50 - 6*exp(0.09*t)',
          expr: '50 - 6*exp(0.09*x)',
          color: '#34d399',
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 10,
        upperExpr: '76*exp(0.03*x)',
        lowerExpr: '50 - 6*exp(0.09*x)',
        label: 'Déficit neto ≈ 483,62 m³',
        color: 'rgba(239, 68, 68, 0.22)',
      },
      points: [
        { x: 0, y: 76, label: 'C(0) = 76', style: 'closed', color: '#f87171' },
        { x: 0, y: 44, label: 'G(0) = 44', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Acumulación neta de la diferencia entre dos tasas temporales (consumo versus reposición) durante un horizonte de $10$ años.',
      referenceSystem:
        'Tiempo $t \\in [0; 10]$ medido en años; ordenadas medidas en $\\text{m}^3/\\text{año}$, de modo que el área tiene unidades de $\\text{m}^3$.',
      roadmap:
        '1) Verificar que la curva de consumo $C(t) = 76e^{0{,}03t}$ supera a la de crecimiento $G(t) = 50 - 6e^{0{,}09t}$ en todo $[0; 10]$. 2) Integrar $C(t) - G(t)$ entre $0$ y $10$ con la Regla de Barrow. 3) Interpretar el resultado dimensionalmente en $\\text{m}^3$.',
    },
    glossary: [
      {
        symbol: 'A',
        name: 'Déficit forestal acumulado',
        description: 'Integral $\\int_0^{10} (C(t) - G(t))\\,dt$ medida en metros cúbicos de madera.',
        value: '≈ 483,62 m³',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Comparación de tasas para confirmar techo y piso en [0; 10]',
        explanation:
          'Para todo $t \\in [0; 10]$ se tiene $e^{0{,}03t} \\ge 1 \\implies C(t) = 76e^{0{,}03t} \\ge 76$, mientras que $e^{0{,}09t} \\ge 1 \\implies G(t) = 50 - 6e^{0{,}09t} \\le 44$. Luego $C(t) > G(t)$ estrictamente en todo $[0; 10]$ y no hay cruces.',
        formulaKatex:
          'C(t) - G(t) = 76e^{0{,}03t} - 50 + 6e^{0{,}09t} \\ge 76 - 44 = 32 > 0 \\quad \\forall t \\in [0; 10]',
        resultKatex: 'C(t) > G(t) \\text{ en } [0; 10]',
      },
      {
        stepNumber: 2,
        title: 'Cálculo del área mediante Regla de Barrow',
        explanation:
          'Como $C(t) - G(t)$ es continua en $[0; 10]$ y $\\int e^{kt}\\,dt = \\frac{1}{k}e^{kt} + C$, aplicamos la Regla de Barrow.',
        theoremName: 'Regla de Barrow',
        hypotheses: [
          {
            label: 'Continuidad del integrando',
            conditionKatex: 'C - G \\in C^0([0; 10])',
            verified: true,
            justification: 'Combinación lineal de exponenciales y constante, continua en todo $\\R$.',
          },
        ],
        formulaKatex:
          '\\begin{aligned}' +
          'A &= \\int_0^{10} \\left(76e^{0{,}03t} - 50 + 6e^{0{,}09t}\\right)dt \\\\' +
          '&= \\left[\\frac{76}{0{,}03}e^{0{,}03t} - 50t + \\frac{6}{0{,}09}e^{0{,}09t}\\right]_0^{10} \\\\' +
          '&= \\frac{7600}{3}\\left(e^{0{,}3} - 1\\right) - 500 + \\frac{200}{3}\\left(e^{0{,}9} - 1\\right) \\\\' +
          '&= \\frac{7600}{3}e^{0{,}3} + \\frac{200}{3}e^{0{,}9} - 3100 \\approx 483{,}62' +
          '\\end{aligned}',
        resultKatex: 'A = \\frac{7600}{3}e^{0{,}3} + \\frac{200}{3}e^{0{,}9} - 3100 \\approx 483{,}62\\text{ m}^3',
      },
      {
        stepNumber: 3,
        title: 'Interpretación física del resultado',
        explanation:
          'Al multiplicar unidades de tasa ($\\text{m}^3/\\text{año}$) por unidades de tiempo ($\\text{año}$), la integral representa volumen acumulado en $\\text{m}^3$. Como el consumo supera permanentemente al crecimiento, el área mide la pérdida neta de biomasa maderera.',
        formulaKatex:
          '\\int_0^{10} C(t)\\,dt - \\int_0^{10} G(t)\\,dt \\approx 886{,}34 - 402{,}72 = 483{,}62\\text{ m}^3',
        resultKatex: '\\text{Agotamiento neto de } 483{,}62\\text{ m}^3 \\text{ de madera en } 10\\text{ años}',
        keyTakeaway: 'El área entre una tasa de salida y una tasa de reposición representa el cambio neto acumulado del stock en el intervalo.',
      },
    ],
    referenceFormula: {
      title: 'Cambio neto acumulado entre tasas',
      formula: '\\Delta V = \\int_{t_1}^{t_2} (C(t) - G(t))\\,dt',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Omitir los factores 1/0,03 y 1/0,09 al primitivar las exponenciales',
        mistakeType: 'Error de regla de la cadena inversa',
        explanation:
          '$\\int e^{0{,}03t}\\,dt = \\frac{100}{3}e^{0{,}03t} + C$; olvidar dividir por $0{,}03$ y $0{,}09$ subestima el área en un orden de magnitud.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Nota editorial: la sección de Respuestas oficiales de la guía (p. 34) omite el número 33; el valor exacto $\\frac{7600}{3}e^{0{,}3} + \\frac{200}{3}e^{0{,}9} - 3100 \\approx 483{,}616\\text{ m}^3$ fue verificado simbólicamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-33-1',
        author: 'Valeria D.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿El término G(t) = 50 - 6 e^(0,09t) llega a hacerse negativo dentro de [0; 10]?',
        votes: 6,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: en $t = 10$ vale $50 - 6e^{0{,}9} \\approx 35{,}24 > 0$, por lo que ambas tasas permanecen positivas y $C(t) > G(t)$ en todo el intervalo.',
            votes: 10,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área es (7600/3)e^(0,3) + (200/3)e^(0,9) - 3100 ≈ 483,62 m³, que representa la pérdida o reducción neta de volumen forestal en 10 años.',
      katex: 'A = \\frac{7600}{3}e^{0{,}3} + \\frac{200}{3}e^{0{,}9} - 3100 \\approx 483{,}62\\text{ m}^3',
    },
  },

  // =========================================================================
  // PROBLEMA 34
  // =========================================================================
  {
    id: 'am1-tp6-34',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 34,
    title: 'Distancia recorrida por una piedra con velocidad v(t) = 9,8t + 8',
    shortTitle: 'Distancia con v(t) = 9,8t + 8',
    shortSummary:
      'Verificar que v(t) = 9,8t + 8 > 0 en [0; 3] e integrar la rapidez mediante Regla de Barrow para obtener d = 68,1 m.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 34 (Práctica 6)',
    difficulty: 'Básico',
    tags: ['Cinemática', 'Distancia recorrida', 'Integral definida', 'Regla de Barrow'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Si se arroja una piedra desde una cierta altura y en el instante $t$ la velocidad es $v(t) = 9{,}8\\,t + 8\\text{ m/s}$, ¿qué distancia recorre en los primeros $3$ segundos?`,
    initialData: [
      {
        symbol: 'v(t)',
        label: 'Velocidad instantánea',
        value: '9{,}8\\,t + 8',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'La derivada temporal de la posición permite recuperar el desplazamiento integrando sobre $[0; 3]$.',
        mentionInStatement: 'v(t) = 9,8 t + 8 m/s',
      },
      {
        symbol: '[0; 3]',
        label: 'Intervalo temporal',
        value: '0 \\le t \\le 3',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Corresponde a los primeros $3$ segundos desde el lanzamiento.',
        mentionInStatement: 'primeros 3 segundos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Distancia como área bajo v(t) = 9,8t + 8',
      subtitle: 'El área del trapecio bajo v(t) sobre [0; 3] mide exactamente la distancia recorrida (68,1 m)',
      xLabel: 't [s]',
      yLabel: 'v [m/s]',
      xRange: [-0.3, 3.4],
      yRange: [0, 42],
      probeInitial: 1.5,
      curves: [
        {
          id: 'vt',
          label: 'v(t) = 9.8*t + 8',
          expr: '9.8*x + 8',
          color: '#34d399',
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 3,
        upperExpr: '9.8*x + 8',
        lowerExpr: '0',
        label: 'd = 68,1 m',
        color: 'rgba(16, 185, 129, 0.26)',
      },
      points: [
        { x: 0, y: 8, label: '(0; 8)', style: 'closed', color: '#34d399' },
        { x: 3, y: 37.4, label: '(3; 37,4)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Movimiento rectilíneo con velocidad positiva creciente; la distancia recorrida coincide con la integral de la rapidez $|v(t)|$.',
      referenceSystem:
        'Tiempo $t \\in [0; 3]$ en segundos, velocidad en $\\text{m/s}$ y distancia en metros.',
      roadmap:
        '1) Verificar que $v(t) > 0$ en $[0; 3]$ para asegurar ausencia de retrocesos. 2) Calcular $d = \\int_0^3 v(t)\\,dt$ mediante la Regla de Barrow.',
    },
    glossary: [
      {
        symbol: 'd',
        name: 'Distancia recorrida',
        description: 'Integral de la rapidez: $d = \\int_{t_0}^{t_1} |v(t)|\\,dt$.',
        value: '68,1 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificación de signo de v(t) en [0; 3]',
        explanation:
          'Para todo $t \\in [0; 3]$ se cumple $v(t) = 9{,}8\\,t + 8 \\ge 8 > 0$, por lo tanto la piedra se mueve siempre en el mismo sentido y $|v(t)| = v(t)$.',
        formulaKatex:
          'v(t) = 9{,}8\\,t + 8 > 0 \\; \\forall t \\in [0; 3] \\implies |v(t)| = 9{,}8\\,t + 8',
        resultKatex: '|v(t)| = v(t)',
      },
      {
        stepNumber: 2,
        title: 'Cálculo de la distancia por Regla de Barrow',
        explanation:
          'Como $v(t)$ es continua en $[0; 3]$, aplicamos la Regla de Barrow con primitiva $x(t) = 4{,}9\\,t^2 + 8t$.',
        theoremName: 'Regla de Barrow',
        hypotheses: [
          {
            label: 'Continuidad de v en [0; 3]',
            conditionKatex: 'v \\in C^0([0; 3])',
            verified: true,
            justification: '$v(t) = 9{,}8\\,t + 8$ es una función lineal, continua en todo $\\R$.',
          },
        ],
        formulaKatex:
          'd = \\int_0^3 (9{,}8\\,t + 8)\\,dt = \\left[4{,}9\\,t^2 + 8t\\right]_0^3 = 4{,}9 \\cdot 9 + 24 - 0 = 44{,}1 + 24 = 68{,}1\\text{ m}',
        resultKatex: 'd = 68{,}1\\text{ m}',
        keyTakeaway: 'Cuando $v(t) > 0$, el área bajo la gráfica de velocidad en el intervalo temporal coincide directamente con la distancia recorrida.',
      },
    ],
    referenceFormula: {
      title: 'Distancia recorrida a partir de velocidad',
      formula: 'd = \\int_{t_0}^{t_1} |v(t)|\\,dt',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Creer que falta el dato de la altura inicial',
        mistakeType: 'Confusión entre posición y desplazamiento',
        explanation:
          'No hace falta conocer la altura desde la cual se arrojó la piedra porque la distancia recorrida entre $t = 0$ y $t = 3$ depende solo de $\\int_0^3 |v(t)|\\,dt$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Siempre explicitá la verificación de signo de $v(t)$ antes de quitar el valor absoluto en $d = \\int |v(t)|\\,dt$: es la diferencia clave entre desplazamiento y distancia recorrida.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-34-1',
        author: 'Lucas B.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué da lo mismo que la fórmula de MRUV x = v₀ t + ½ a t²?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $v(0) = 8\\text{ m/s}$ y $a = v\'(t) = 9{,}8\\text{ m/s}^2$, de modo que la primitiva $\\frac{9{,}8}{2}t^2 + 8t$ es justamente la ecuación horaria del MRUV con aceleración constante.',
            votes: 11,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'En los primeros 3 segundos la piedra recorre 68,1 m.',
      katex: 'd = 68{,}1\\text{ m}',
    },
  },

  // =========================================================================
  // PROBLEMA 35
  // =========================================================================
  {
    id: 'am1-tp6-35',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 35,
    title: 'Posición y distancia recorrida con velocidad v(t) = t² - 4t',
    shortTitle: 'Posición y distancia en v(t) = t² - 4t',
    shortSummary:
      'Hallar la familia de posiciones x(t) = t³/3 - 2t² + C y calcular la distancia recorrida d = ∫₀⁴ |t² - 4t| dt = 32/3 m verificando que v(t) ≤ 0 en [0; 4].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 35 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Cinemática', 'Posición e integral indefinida', 'Distancia recorrida', 'Valor absoluto'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Un móvil se mueve con movimiento rectilíneo; si su velocidad en cada instante $t$ es $v(t) = t^2 - 4t$ metros por segundo, determine: su posición en función de $t$, y la distancia recorrida durante los primeros $4$ segundos.`,
    initialData: [
      {
        symbol: 'v(t)',
        label: 'Velocidad instantánea',
        value: 't^2 - 4t',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Factoriza como $t(t - 4)$, anulándose en $t = 0$ y $t = 4$ y siendo negativa en $(0; 4)$.',
        mentionInStatement: 'v(t) = t² - 4t',
      },
      {
        symbol: '[0; 4]',
        label: 'Intervalo de estudio',
        value: '0 \\le t \\le 4',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Coincide exactamente con el tramo donde $v(t) \\le 0$.',
        mentionInStatement: 'primeros 4 segundos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Velocidad v(t) = t² - 4t ≤ 0 y distancia en [0; 4]',
      subtitle: 'La región entre el eje t y v(t) = t² - 4t en [0; 4] tiene área 32/3, igual a la distancia recorrida',
      xLabel: 't [s]',
      yLabel: 'v [m/s]',
      xRange: [-0.4, 5],
      yRange: [-4.5, 5.5],
      probeInitial: 2,
      curves: [
        {
          id: 'vt',
          label: 'v(t) = t² - 4t',
          expr: 'x*x - 4*x',
          color: '#fbbf24',
        },
        {
          id: 'zero',
          label: 'v = 0',
          expr: '0',
          color: '#94a3b8',
          dashed: true,
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 4,
        upperExpr: '0',
        lowerExpr: 'x*x - 4*x',
        label: 'd = 32/3 m',
        color: 'rgba(245, 158, 11, 0.26)',
      },
      points: [
        { x: 2, y: -4, label: 'mín(2; -4)', style: 'closed', color: '#fbbf24' },
        { x: 4, y: 0, label: '(4; 0)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Recuperación de la ley horaria de posición por integración indefinida y cálculo de distancia recorrida cuando la velocidad es negativa en el intervalo.',
      referenceSystem:
        'Movimiento unidimensional para $t \\ge 0$ con constante de integración $C = x(0)$.',
      roadmap:
        '1) Integrar indefinidamente $v(t)$ para obtener $x(t) = \\int v(t)\\,dt$ con su constante $+C$. 2) Analizar el signo de $v(t) = t(t - 4)$ en $[0; 4]$. 3) Calcular la distancia $d = \\int_0^4 |v(t)|\\,dt = \\int_0^4 (-v(t))\\,dt$.',
    },
    glossary: [
      {
        symbol: 'x(t)',
        name: 'Posición en el instante t',
        description: 'Primitiva de $v(t)$, definida salvo la constante aditiva $C = x(0)$.',
        value: 't³/3 - 2t² + C',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'd',
        name: 'Distancia recorrida',
        description: 'Integral de la rapidez $\\int_0^4 |v(t)|\\,dt$, siempre no negativa.',
        value: '32/3 m',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Función posición x(t) mediante integral indefinida',
        explanation:
          'Como $x\'(t) = v(t)$, la posición es la familia de primitivas de $v(t) = t^2 - 4t$ (con $C = x(0)$ al no darse posición inicial).',
        formulaKatex:
          'x(t) = \\int \\left(t^2 - 4t\\right)dt = \\frac{t^3}{3} - 2t^2 + C',
        resultKatex: 'x(t) = \\frac{t^3}{3} - 2t^2 + C',
      },
      {
        stepNumber: 2,
        title: 'Estudio de signo de v(t) y distancia recorrida en [0; 4]',
        explanation:
          'Para $t \\in (0; 4)$, $t > 0$ y $t - 4 < 0$, luego $v(t) = t(t - 4) \\le 0$ en todo $[0; 4]$ (el móvil avanza siempre en el sentido negativo del eje, sin cambiar de sentido). Por ende $|v(t)| = -v(t) = 4t - t^2$. Aplicamos la Regla de Barrow.',
        theoremName: 'Regla de Barrow',
        hypotheses: [
          {
            label: 'Continuidad de |v(t)| en [0; 4]',
            conditionKatex: '|v(t)| = 4t - t^2 \\in C^0([0; 4])',
            verified: true,
            justification: '$v(t) \\le 0$ en todo $[0; 4]$ sin cambios de signo interiores.',
          },
        ],
        formulaKatex:
          'd = \\int_0^4 |t^2 - 4t|\\,dt = \\int_0^4 (4t - t^2)\\,dt = \\left[2t^2 - \\frac{t^3}{3}\\right]_0^4 = 32 - \\frac{64}{3} = \\frac{32}{3}\\text{ m}',
        resultKatex: 'd = \\frac{32}{3}\\text{ m}',
        keyTakeaway: 'Aquí $|x(4) - x(0)| = |-32/3| = 32/3$ coincide con la distancia porque $v(t)$ no cambia de signo en $(0; 4)$.',
      },
    ],
    referenceFormula: {
      title: 'Distancia recorrida con velocidad negativa',
      formula: 'v(t) \\le 0 \\text{ en } [a; b] \\implies d = \\int_a^b |v(t)|\\,dt = -\\int_a^b v(t)\\,dt = |x(b) - x(a)|',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Dar una distancia negativa o asumir |x(b) - x(a)| sin revisar ceros',
        mistakeType: 'Error de signo en distancia',
        explanation:
          'Si se pidiera la distancia en $[0; 5]$, habría que partir la integral en $t = 4$ porque allí $v(t)$ cambia de negativa a positiva; $|x(5) - x(0)|$ sería solo el desplazamiento neto.',
      },
      {
        title: 'Olvidar + C en x(t)',
        mistakeType: 'Constante de integración omitida',
        explanation:
          'Al no indicarse $x(0)$, la posición es una familia de primitivas dependiente de $C = x(0)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En física e ingeniería, distinguí siempre desplazamiento neto ($\\Delta x = \\int_a^b v(t)\\,dt = -\\frac{32}{3}\\text{ m}$) de distancia recorrida ($d = \\int_a^b |v(t)|\\,dt = \\frac{32}{3}\\text{ m} > 0$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-35-1',
        author: 'Camila S.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué la respuesta de la guía escribe |x(4) - x(0)| = 32/3?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque al ser $v(t) \\le 0$ en todo $[0; 4]$, el movimiento es monótono (sin idas y vueltas) y la longitud recorrida coincide con el módulo del desplazamiento.',
            votes: 17,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'x(t) = t³/3 - 2t² + C y la distancia recorrida en los primeros 4 segundos es 32/3 m.',
      katex: 'x(t) = \\frac{t^3}{3} - 2t^2 + C, \\qquad d = \\frac{32}{3}\\text{ m}',
    },
  },

  // =========================================================================
  // PROBLEMA 36
  // =========================================================================
  {
    id: 'am1-tp6-36',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 36,
    title: 'Demostración de acumulación de caudal en un depósito vía TFCI y Barrow',
    shortTitle: 'Caudal acumulado Q(t) = Q₀ + ∫₀ᵗ V(x) dx',
    shortSummary:
      'Demostrar que si el caudal de entrada V(t) es continuo y positivo y Q(0) = Q₀, entonces Q(t) = Q₀ + ∫₀ᵗ V(x) dx mediante TFCI y Regla de Barrow.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 36 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['TFCI', 'Regla de Barrow', 'Demostración', 'Acumulación de caudal'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Supóngase que fluye agua hacia un depósito a razón de $V(t)\\text{ lts/min}$, donde $f(t)$ es positiva y continua dada (notación de la guía para el caudal $V(t)$). Si $Q_0$ es la cantidad de agua en el depósito en el instante $t = 0$, probar que la cantidad de agua en el depósito en un instante posterior $t > 0$ es:

$$Q(t) = Q_0 + \\int_0^t V(x)\\,dx$$`,
    initialData: [
      {
        symbol: 'V(t)',
        label: 'Razón de flujo (caudal)',
        value: 'Q\'(t) > 0,\\; V \\in C^0([0; +\\infty))',
        unit: 'L/min',
        colorKey: 'velocity',
        whyThisData: 'La continuidad de $V$ habilita el TFCI y la Regla de Barrow sobre todo $[0; t]$.',
        mentionInStatement: 'razón de V(t) lts/min',
      },
      {
        symbol: 'Q_0',
        label: 'Cantidad inicial en t = 0',
        value: 'Q(0) = Q_0',
        unit: 'L',
        colorKey: 'distance',
        whyThisData: 'Fija la constante aditiva de integración en el instante inicial.',
        mentionInStatement: 'Q₀ en t = 0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Ejemplo ilustrativo: agua acumulada ∫₀ᵗ V(x) dx',
      subtitle: 'Para un caudal continuo positivo como V(x) = 4 + 1,5 cos(x), el área sombreada en [0; t] representa el agua añadida sobre Q₀',
      xLabel: 'x [min]',
      yLabel: 'V(x) [L/min]',
      xRange: [-0.3, 6.5],
      yRange: [0, 7],
      probeInitial: 4,
      curves: [
        {
          id: 'flow',
          label: 'V(x) = 4 + 1.5*cos(x)',
          expr: '4 + 1.5*cos(x)',
          color: '#38bdf8',
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 4,
        upperExpr: '4 + 1.5*cos(x)',
        lowerExpr: '0',
        label: 'ΔQ = Q(t) - Q₀',
        color: 'rgba(14, 165, 233, 0.25)',
        interactiveUpperSlider: {
          min: 0.5,
          max: 6,
          step: 0.25,
          initial: 4,
          label: 'Instante t',
        },
      },
      points: [
        { x: 0, y: 5.5, label: 'V(0) = 5,5', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Vinculación entre la tasa instantánea de variación $Q\'(t) = V(t)$ y la cantidad total acumulada desde un estado inicial $Q_0$.',
      referenceSystem:
        'Variable temporal $t \\ge 0$ (en minutos) y volumen $Q(t)$ (en litros).',
      roadmap:
        '1) Interpretar el caudal $V(t)$ como la derivada temporal $Q\'(t)$. 2) Aplicar el Primer Teorema Fundamental del Cálculo Integral (TFCI) a $G(t) = \\int_0^t V(x)\\,dx$. 3) Concluir por la Regla de Barrow (o por diferencia constante de primitivas en $[0; t]$) evaluando en el dato inicial $Q(0) = Q_0$.',
    },
    glossary: [
      {
        symbol: 'Q(t)',
        name: 'Cantidad acumulada en el instante t',
        description: 'Volumen total de agua en el depósito al cabo de $t$ minutos.',
        value: 'Q₀ + ∫₀ᵗ V(x) dx',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'G(t)',
        name: 'Función integral de acumulación',
        description: 'Función $G(t) = \\int_0^t V(x)\\,dx$ que mide el volumen ingresado entre $0$ y $t$.',
        value: 'G(0) = 0',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo diferencial del caudal como derivada',
        explanation:
          'Por definición física de razón de cambio instantánea, el caudal de entrada $V(t)$ en $\\text{lts/min}$ es la derivada del volumen $Q(t)$ respecto del tiempo. Nota de edición: donde el enunciado impreso dice "$f(t)$ es positiva y continua dada", se refiere al propio caudal $V(t)$.',
        formulaKatex:
          'Q\'(t) = V(t) \\quad \\forall t \\ge 0, \\qquad Q(0) = Q_0',
        resultKatex: 'Q\'(t) = V(t) \\text{ con } Q(0) = Q_0',
      },
      {
        stepNumber: 2,
        title: 'Aplicación del TFCI y Corolario de Lagrange',
        explanation:
          'Fijado cualquier $T > 0$, la función $G(t) = \\int_0^t V(x)\\,dx$ está bien definida en $[0; T]$ por integrabilidad de funciones continuas. Por el Primer Teorema Fundamental del Cálculo Integral, $G$ es derivable y $G\'(t) = V(t)$.',
        theoremName: 'Primer Teorema Fundamental del Cálculo Integral (TFCI)',
        hypotheses: [
          {
            label: 'Continuidad del caudal V',
            conditionKatex: 'V \\in C^0([0; T])',
            verified: true,
            justification: 'El enunciado da explícitamente que la función de caudal es continua (y positiva) para $t \\ge 0$.',
          },
          {
            label: 'Variable en el límite superior',
            conditionKatex: 'G(t) = \\int_0^t V(x)\\,dx',
            verified: true,
            justification: 'El límite inferior $0$ es fijo y el superior $t$ es derivable con derivada $1$.',
          },
        ],
        formulaKatex:
          'G\'(t) = V(t) = Q\'(t) \\implies (Q(t) - G(t))\' = 0 \\; \\forall t \\in (0; T) \\implies Q(t) = G(t) + C',
        resultKatex: 'Q(t) = \\int_0^t V(x)\\,dx + C',
      },
      {
        stepNumber: 3,
        title: 'Evaluación en t = 0 y verificación equivalente por Barrow',
        explanation:
          'Evaluando en $t = 0$ usamos $\\int_0^0 V(x)\\,dx = 0$ para hallar $C = Q_0$. De manera equivalente, aplicando directamente la Regla de Barrow a $Q\' = V$ en $[0; t]$, obtenemos la identidad buscada.',
        formulaKatex:
          '\\begin{aligned}' +
          'Q(0) = \\int_0^0 V(x)\\,dx + C = 0 + C = Q_0 &\\implies C = Q_0, \\\\' +
          'Q(t) - Q(0) = \\int_0^t Q\'(x)\\,dx = \\int_0^t V(x)\\,dx &\\implies Q(t) = Q_0 + \\int_0^t V(x)\\,dx' +
          '\\end{aligned}',
        resultKatex: 'Q(t) = Q_0 + \\int_0^t V(x)\\,dx \\; \\text{Q.E.D.}',
        keyTakeaway: 'Toda magnitud con tasa de cambio continua iguala a su valor inicial más la integral definida de la tasa.',
      },
    ],
    referenceFormula: {
      title: 'Primer Teorema Fundamental del Cálculo Integral',
      formula: 'f \\in C^0([a; b]) \\implies \\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Usar la misma letra t como variable muda y límite superior',
        mistakeType: 'Abuso de notación en integrales',
        explanation:
          'Escribir $\\int_0^t V(t)\\,dt$ confunde la variable de integración con el extremo superior $t$; como marca correctamente el enunciado, debe usarse una variable muda distinta ($x$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En exámenes finales teóricos, la demostración ideal combina explícitamente el TFCI (verificando continuidad de $V$) con el Corolario del Teorema de Lagrange sobre funciones con igual derivada en un intervalo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-36-1',
        author: 'Ignacio F.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Por qué el enunciado aclara que el caudal es positivo además de continuo?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Para garantizar que $Q(t)$ sea estrictamente creciente (solo entra agua al depósito), aunque la fórmula $Q(t) = Q_0 + \\int_0^t V(x)\\,dx$ sigue valiendo por Barrow incluso para caudales netos continuos que cambien de signo.',
            votes: 13,
            timeAgo: 'Hace 5 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Queda probado por el TFCI y la Regla de Barrow que Q(t) = Q₀ + ∫₀ᵗ V(x) dx para todo t > 0.',
      katex: 'Q(t) = Q_0 + \\int_0^t V(x)\\,dx',
    },
  },

  // =========================================================================
  // PROBLEMA 37
  // =========================================================================
  {
    id: 'am1-tp6-37',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 37,
    title: 'Velocidad y distancia desde aceleración a(t) = 2(t - 1)',
    shortTitle: 'Cinemática con a(t) = 2(t - 1)',
    shortSummary:
      'Integrar a(t) = 2(t - 1) con v(0) = 2 y x(0) = 3 para obtener v(t) = t² - 2t + 2 > 0 y la distancia recorrida d = 8/3 m en [0; 2].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 37 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Cinemática', 'Aceleración', 'Regla de Barrow', 'Condiciones iniciales'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Si la aceleración de un móvil que se mueve con movimiento rectilíneo es $a(t) = 2(t - 1)\\text{ m/seg}^2$, si su posición inicial fue de $3\\text{ m}$, y su velocidad inicial, de $2\\text{ m/seg}$, determine para cada $t$ posterior, su velocidad $v(t)$ y la distancia recorrida durante los primeros $2$ segundos.`,
    initialData: [
      {
        symbol: 'a(t)',
        label: 'Aceleración instantánea',
        value: '2(t - 1)',
        unit: 'm/seg²',
        colorKey: 'acceleration',
        whyThisData: 'Como $a(t) = v\'(t)$, su primitiva entrega la ley de velocidades salvo $v(0)$.',
        mentionInStatement: 'a(t) = 2(t-1) m/seg²',
      },
      {
        symbol: 'v(0)',
        label: 'Velocidad inicial',
        value: '2',
        unit: 'm/seg',
        colorKey: 'velocity',
        whyThisData: 'Determina de forma única la constante $C_1$ de $v(t)$.',
        mentionInStatement: 'velocidad inicial de 2 m/seg',
      },
      {
        symbol: 'x(0)',
        label: 'Posición inicial',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Determina la constante $C_2$ de la ley de posición $x(t)$.',
        mentionInStatement: 'posición inicial de 3 m',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Velocidad v(t) = t² - 2t + 2 y distancia en [0; 2]',
      subtitle: 'Como v(t) = (t - 1)² + 1 ≥ 1 > 0, el área bajo v(t) en [0; 2] mide la distancia recorrida d = 8/3 m',
      xLabel: 't [s]',
      yLabel: 'v [m/s]',
      xRange: [-0.3, 2.8],
      yRange: [-0.3, 4],
      probeInitial: 1,
      curves: [
        {
          id: 'vt',
          label: 'v(t) = t² - 2t + 2',
          expr: 'x*x - 2*x + 2',
          color: '#34d399',
        },
        {
          id: 'at',
          label: 'a(t) = 2(t - 1)',
          expr: '2*(x - 1)',
          color: '#f87171',
          dashed: true,
        },
      ],
      shadedRegion: {
        xMin: 0,
        xMax: 2,
        upperExpr: 'x*x - 2*x + 2',
        lowerExpr: '0',
        label: 'd = 8/3 m',
        color: 'rgba(16, 185, 129, 0.26)',
      },
      points: [
        { x: 0, y: 2, label: 'v(0) = 2', style: 'closed', color: '#34d399' },
        { x: 1, y: 1, label: 'mín(1; 1)', style: 'closed', color: '#fbbf24' },
        { x: 2, y: 2, label: 'v(2) = 2', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Problema cinemático de valor inicial doble: recuperación sucesiva de $v(t)$ a partir de $a(t)$ e integración del módulo $|v(t)|$ para la distancia recorrida.',
      referenceSystem:
        'Eje rectilíneo unidimensional para $t \\ge 0$ con $x(0) = 3\\text{ m}$ y $v(0) = 2\\text{ m/seg}$.',
      roadmap:
        '1) Integrar $a(t)$ y usar $v(0) = 2$ para hallar $v(t)$. 2) Verificar si $v(t)$ cambia de signo en $[0; 2]$ completando cuadrados. 3) Calcular la distancia $d = \\int_0^2 |v(t)|\\,dt$ (y verificar también mediante $x(t)$ con $x(0) = 3$).',
    },
    glossary: [
      {
        symbol: 'v(t)',
        name: 'Velocidad para t ≥ 0',
        description: 'Primitiva particular de $a(t)$ que satisface $v(0) = 2$.',
        value: 't² - 2t + 2 m/seg',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x(t)',
        name: 'Posición en el instante t',
        description: 'Primitiva particular de $v(t)$ que satisface $x(0) = 3$.',
        value: 't³/3 - t² + 2t + 3',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Obtención de la velocidad v(t) a partir de a(t)',
        explanation:
          'Integramos $a(t) = 2t - 2$ y ajustamos la constante $C_1$ con la condición inicial $v(0) = 2$.',
        formulaKatex:
          '\\begin{aligned}' +
          'v(t) &= \\int 2(t - 1)\\,dt = t^2 - 2t + C_1, \\\\' +
          'v(0) = 2 &\\implies 0 - 0 + C_1 = 2 \\implies v(t) = t^2 - 2t + 2\\text{ m/seg}' +
          '\\end{aligned}',
        resultKatex: 'v(t) = t^2 - 2t + 2\\text{ m/seg}',
      },
      {
        stepNumber: 2,
        title: 'Verificación de signo de v(t) y obtención de x(t)',
        explanation:
          'Completando cuadrados observamos que $v(t) = (t - 1)^2 + 1 \\ge 1 > 0$ para todo $t \\in \\R$: aunque la aceleración es negativa en $[0; 1)$, la velocidad nunca llega a anularse ni invertir su sentido. Además, calculamos la ley de posición con $x(0) = 3$.',
        formulaKatex:
          '\\begin{aligned}' +
          'v(t) &= (t - 1)^2 + 1 > 0 \\; \\forall t \\ge 0, \\\\' +
          'x(t) &= \\int (t^2 - 2t + 2)\\,dt = \\frac{t^3}{3} - t^2 + 2t + C_2 \\xrightarrow{\\,x(0)=3\\,} x(t) = \\frac{t^3}{3} - t^2 + 2t + 3' +
          '\\end{aligned}',
        resultKatex: 'v(t) > 0, \\quad x(t) = \\frac{t^3}{3} - t^2 + 2t + 3',
      },
      {
        stepNumber: 3,
        title: 'Distancia recorrida en los primeros 2 segundos',
        explanation:
          'Como $v(t) > 0$ en todo $[0; 2]$, $|v(t)| = v(t)$ y por la Regla de Barrow la distancia recorrida iguala al incremento de posición $x(2) - x(0)$.',
        theoremName: 'Regla de Barrow',
        hypotheses: [
          {
            label: 'Continuidad y positividad de v en [0; 2]',
            conditionKatex: 'v \\in C^0([0; 2]) \\text{ y } v(t) > 0',
            verified: true,
            justification: '$v(t) = (t-1)^2 + 1$ es polinómica y estrictamente positiva en todo $[0; 2]$.',
          },
        ],
        formulaKatex:
          'd = \\int_0^2 |v(t)|\\,dt = \\int_0^2 (t^2 - 2t + 2)\\,dt = x(2) - x(0) = \\left(\\frac{8}{3} - 4 + 4 + 3\\right) - 3 = \\frac{17}{3} - 3 = \\frac{8}{3}\\text{ m}',
        resultKatex: 'd = \\frac{8}{3}\\text{ m}',
        keyTakeaway: 'Completar cuadrados en $v(t)$ demuestra al instante que $v(t) \\ge 1 > 0$ sin necesidad de buscar raíces con la resolvente.',
      },
    ],
    referenceFormula: {
      title: 'Regla de Barrow aplicada a cinemática',
      formula: 'v(t) > 0 \\text{ en } [t_0; t_1] \\implies d = \\int_{t_0}^{t_1} v(t)\\,dt = x(t_1) - x(t_0)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Evaluar x(2) sin restar x(0) = 3',
        mistakeType: 'Confusión posición vs. distancia',
        explanation:
          '$x(2) = \\frac{17}{3}\\text{ m}$ es la coordenada de posición final; la distancia recorrida desde $t = 0$ es $x(2) - x(0) = \\frac{17}{3} - 3 = \\frac{8}{3}\\text{ m}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Comprobar que $v(t) = (t-1)^2 + 1 > 0$ es esencial: garantiza que el móvil no retrocede en $t \\in [0; 2]$ y que $|x(2) - x(0)|$ coincide exactamente con la distancia recorrida.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-37-1',
        author: 'Mateo L.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Para qué sirve el dato x(0) = 3 m si se cancela al calcular x(2) - x(0)?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sirve para determinar la ley horaria completa $x(t) = \\frac{t^3}{3} - t^2 + 2t + 3$ (de donde $x(2) = \\frac{17}{3}$), tal como muestra la respuesta de la guía $|x(2) - x(0)| = |\\frac{17}{3} - 3| = \\frac{8}{3}$.',
            votes: 14,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v(t) = t² - 2t + 2 m/seg y la distancia recorrida en los primeros 2 segundos es 8/3 m.',
      katex: 'v(t) = t^2 - 2t + 2\\text{ m/seg}, \\qquad d = \\frac{8}{3}\\text{ m}',
    },
  },
];
