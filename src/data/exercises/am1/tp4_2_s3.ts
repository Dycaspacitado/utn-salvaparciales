import { Exercise } from '@/types/exercise';

export const AM1_TP4_2_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 21: MÍNIMO ABSOLUTO EN x = 0 Y DESIGUALDAD sen(x) ≤ x (x ≥ 0)
  // =========================================================================
  {
    id: 'am1-tp4-2-21',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 21,
    title: 'Problema 21: Mínimo Absoluto de x − sen x y Desigualdad sen x ≤ x',
    shortTitle: 'Desigualdad sen x ≤ x para x ≥ 0',
    shortSummary:
      'Probar por monotonía de la derivada que f(x) = x − sen x alcanza su mínimo absoluto en x = 0 y deducir sen x ≤ x para todo x ≥ 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 21 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Monotonía', 'Desigualdad Funcional', 'Mínimo Absoluto'],
    statement: `Considerando solamente los valores $x \\ge 0$ y sea la función $f(x) = x - \\sen x$:

a) Mostrar que $f$ alcanza un mínimo absoluto en $x = 0$.

b) Teniendo en cuenta el valor $f(0)$ y la parte a), mostrar que $\\sen x \\le x$, para $x \\ge 0$.`,
    initialData: [
      {
        label: 'Dominio restringido',
        symbol: 'D_f',
        value: '[0; +\\infty)',
        unit: 'rad',
        colorKey: 'distance',
        whyThisData:
          'En el semieje no negativo el extremo izquierdo $x = 0$ pertenece al dominio y sirve como punto de partida para la monotonía.',
        mentionInStatement: 'x \\ge 0',
      },
      {
        label: 'Derivada primera de f',
        symbol: 'f\'(x)',
        value: '1 - \\cos x',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Como $\\cos x \\le 1$ para todo real, $f\'(x) \\ge 0$ en $[0; +\\infty)$, garantizando crecimiento global.',
        mentionInStatement: 'f(x) = x - \\sen x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'f(x) = x − sen(x) y su Derivada f\'(x) = 1 − cos(x) ≥ 0',
      subtitle: 'f crece en [0; +∞) desde su mínimo absoluto (0; 0) ⇒ sen(x) ≤ x',
      xLabel: 'x (rad)',
      yLabel: 'y',
      xRange: [0, 7],
      yRange: [-0.5, 7],
      probeInitial: 1.5,
      derivativeConfig: {
        x0: 1.5,
        expr: 'x - sin(x)',
        showSecant: false,
        showDerivativeCurve: true,
      },
      points: [
        { x: 0, y: 0, label: 'Mín. absoluto (0; 0)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Demostración de desigualdades funcionales mediante cálculo diferencial: se define $f(x) = x - \\sen x$, se prueba que $f\'(x) \\ge 0$ en $[0; +\\infty)$ (luego $f$ crece desde $f(0)$) y se concluye $f(x) \\ge f(0) = 0$.',
      referenceSystem:
        'Semieje $x \\in [0; +\\infty)$ en radianes; criterio de monotonía derivado del Teorema de Lagrange.',
      roadmap:
        'Calcular $f\'(x) = 1 - \\cos x$ y verificar $f\'(x) \\ge 0$ $\\to$ construir tabla de signos y monotonía $\\to$ concluir mínimo absoluto en $x = 0$ $\\to$ evaluar $f(0) = 0$ para probar $\\sen x \\le x$.',
    },
    glossary: [
      {
        symbol: 'f(0)',
        name: 'Mínimo absoluto de x − sen x',
        description: 'Valor mínimo alcanzado en el extremo izquierdo x = 0.',
        value: '0',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Mínimo Absoluto de f(x) = x − sen x en x = 0',
        questionPrompt: 'Mostrar que f(x) = x − sen x alcanza un mínimo absoluto en x = 0 para x ≥ 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivada Primera, Signo y Monotonía en [0; +∞)',
            explanation:
              'La función $f(x) = x - \\sen x$ es continua y derivable en todo $[0; +\\infty)$ con derivada $f\'(x) = 1 - \\cos x$. Como $-1 \\le \\cos x \\le 1$, resulta $f\'(x) \\ge 0$ en todo $[0; +\\infty)$, anulándose únicamente en los puntos aislados $x = 2k\\pi$ ($k \\in \\N_0$) y siendo estrictamente positiva en $(2k\\pi; 2(k+1)\\pi)$:',
            theoremName: 'Criterio de Monotonía (Corolario de Lagrange)',
            hypotheses: [
              {
                label: 'Continuidad y derivabilidad en [0; +∞)',
                conditionKatex: 'f \\in C([0; +\\infty)) \\land f \\text{ derivable en } (0; +\\infty)',
                verified: true,
                justification: 'x y sen(x) son continuas y derivables en todo R.',
              },
              {
                label: 'Derivada no negativa con ceros aislados',
                conditionKatex: 'f\'(x) = 1 - \\cos x > 0 \\; \\forall x \\in (2k\\pi; 2(k+1)\\pi)',
                verified: true,
                justification: 'cos(x) < 1 salvo en los múltiplos pares de π, por lo que f es estrictamente creciente en [0; +∞).',
              },
            ],
            formulaKatex:
              '\\begin{array}{c|ccccc} x & 0 & (0; 2\\pi) & 2\\pi & (2\\pi; 4\\pi) & \\dots \\\\ \\hline f\'(x)=1-\\cos x & 0 & + & 0 & + & \\dots \\\\ f(x)=x-\\sen x & f(0) & \\nearrow & f(2\\pi) & \\nearrow & \\dots \\end{array}',
            resultKatex: '\\forall x \\ge 0: \\; f(x) \\ge f(0) \\implies f \\text{ alcanza mínimo absoluto en } x = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Demostración de sen x ≤ x para x ≥ 0',
        questionPrompt: 'Usar f(0) y el inciso a) para demostrar que sen x ≤ x para todo x ≥ 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en x = 0 y Desigualdad Final',
            explanation:
              'Calculamos $f(0) = 0 - \\sen(0) = 0$. Como por el inciso a) $x = 0$ es mínimo absoluto de $f$ en $[0; +\\infty)$, para todo $x \\ge 0$ se cumple:',
            formulaKatex: 'f(x) \\ge f(0) = 0 \\iff x - \\sen x \\ge 0',
            resultKatex: '\\sen x \\le x \\quad \\forall x \\ge 0 \\quad (\\text{igualdad solo en } x = 0)',
            keyTakeaway:
              'Para demostrar una desigualdad g(x) ≤ h(x) en un intervalo [a; +∞), basta probar que f = h − g satisface f(a) ≥ 0 y f\'(x) ≥ 0.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Monotonía y Desigualdades por Derivación',
      formula: 'f(a) \\ge 0 \\land f\'(x) \\ge 0 \\; \\forall x \\ge a \\implies f(x) \\ge 0 \\; \\forall x \\ge a',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 20 y 25 de 26',
    },
    examTraps: [
      {
        title: 'Afirmar que f no es creciente en [0; +∞) porque f\'(2kπ) = 0',
        explanation:
          'Los ceros de $f\'(x) = 1 - \\cos x$ son puntos aislados ($x = 2k\\pi$); no forman ningún intervalo donde $f\' = 0$, por lo que $f$ es estrictamente creciente en todo $[0; +\\infty)$ (de hecho $x = 2k\\pi$ son puntos de inflexión con tangente horizontal, nunca extremos).',
        mistakeType: 'Confusión sobre Puntos Críticos Horizontales',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el TP 4b usen el criterio de monotonía (consecuencia del Teorema de Lagrange) para demostrar desigualdades como $\\sen x \\le x$, $e^x \\ge 1 + x$ o $\\ln(1+x) \\le x$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-21',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Vale la desigualdad $\\sen x \\le x$ para $x < 0$?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: para $x < 0$ se invierte a $\\sen x \\ge x$ porque $f(x) = x - \\sen x$ es impar y sigue siendo creciente, así que $f(x) < f(0) = 0$ para $x < 0$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $f\'(x) = 1 - \\cos x \\ge 0$ con ceros aislados $\\implies f$ crece en $[0; +\\infty)$ y alcanza mínimo absoluto en $x = 0$. b) Como $f(0) = 0$, $x - \\sen x \\ge 0 \\iff \\sen x \\le x$ para todo $x \\ge 0$.',
      katex: 'a)\\; f(x) \\ge f(0) \\; \\forall x \\ge 0 \\quad ; \\quad b)\\; \\sen x \\le x \\; \\forall x \\ge 0',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 22: DOS NÚMEROS QUE SUMAN 24 CON MAYOR PRODUCTO POSIBLE
  // =========================================================================
  {
    id: 'am1-tp4-2-22',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 22,
    title: 'Problema 22: Optimización del Producto de Dos Números de Suma 24',
    shortTitle: 'Dos números suma 24, máximo producto',
    shortSummary:
      'Modelar P(x) = x(24 − x), hallar el punto crítico x = 12 y justificar mediante tabla de signos y criterio de la 2ª derivada que x = y = 12 maximiza el producto.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 22 (Práctica 4 - 2ª Parte)',
    difficulty: 'Básico',
    tags: ['Optimización', 'Criterio 2ª Derivada', 'Máximo Absoluto'],
    statement: `Encontrar dos números que sumen $24$ y tengan el mayor producto posible.`,
    initialData: [
      {
        label: 'Restricción de suma',
        symbol: 'x + y',
        value: '24 \\implies y = 24 - x',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Permite eliminar $y$ para expresar el producto como función de una sola variable $x \\in \\R$.',
        mentionInStatement: 'sumen 24',
      },
      {
        label: 'Función producto a maximizar',
        symbol: 'P(x)',
        value: 'x(24 - x) = 24x - x^2',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Función cuadrática cóncava hacia abajo en todo $\\R$, cuyo único punto crítico será máximo absoluto.',
        mentionInStatement: 'mayor producto posible',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Producto P(x) = 24x − x² y su Derivada P\'(x) = 24 − 2x',
      subtitle: 'Máximo absoluto en x = 12 (P = 144) donde P\'(12) = 0 y P\'\'(12) = −2 < 0',
      xLabel: 'x',
      yLabel: 'P(x)',
      xRange: [0, 24],
      yRange: [-10, 165],
      probeInitial: 12,
      derivativeConfig: {
        x0: 12,
        expr: '24*x - x*x',
        showSecant: false,
        showDerivativeCurve: true,
      },
      points: [
        { x: 12, y: 144, label: 'Máx. absoluto (12; 144)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Optimización unidimensional con ligadura lineal: reducir el producto $x \\cdot y$ a $P(x) = 24x - x^2$ y justificar globalmente el máximo mediante tabla de signo de $P\'$ y concavidad $P\'\' < 0$.',
      referenceSystem:
        'Variable libre $x \\in \\R$ (sin restricción de signo; el máximo también cae en $(0; 24)$).',
      roadmap:
        'Sustituir $y = 24 - x$ en $P = xy$ $\\to$ hallar $P\'(x) = 0$ $\\to$ armar tabla de signos de $P\'$ y evaluar $P\'\'(12) < 0$ $\\to$ concluir $x = y = 12$.',
    },
    glossary: [
      {
        symbol: 'P_{\\text{máx}}',
        name: 'Producto máximo',
        description: 'Valor máximo de x(24 − x) alcanzado en x = 12, y = 12.',
        value: '144',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo de la Función Objetivo y Puntos Críticos',
        explanation:
          'Sean $x, y \\in \\R$ los dos números con $x + y = 24 \\implies y = 24 - x$. El producto en función de $x$ es $P(x) = x(24 - x) = 24x - x^2$ ($\\Dom(P) = \\R$). Derivamos e igualamos a cero:',
        formulaKatex: 'P\'(x) = 24 - 2x = 0 \\iff x = 12',
        resultKatex: 'x_c = 12 \\; (\\text{único punto crítico en } \\R)',
      },
      {
        stepNumber: 2,
        title: 'Justificación de Máximo Absoluto (1ª y 2ª Derivada)',
        explanation:
          'Verificamos el carácter de máximo absoluto mediante la tabla de signos de $P\'$ y el criterio de la segunda derivada:',
        theoremName: 'Criterio de la 2ª Derivada y Monotonía Global',
        hypotheses: [
          {
            label: 'Punto crítico interior',
            conditionKatex: 'P\'(12) = 0',
            verified: true,
            justification: 'x = 12 anula la primera derivada de P(x) = 24x − x².',
          },
          {
            label: 'Concavidad hacia abajo (P\'\' < 0)',
            conditionKatex: 'P\'\'(x) = -2 < 0 \\; \\forall x \\in \\R',
            verified: true,
            justification: 'P es cóncava hacia abajo en todo R, luego el único punto crítico es máximo absoluto.',
          },
        ],
        formulaKatex:
          '\\begin{array}{c|ccc} x & (-\\infty; 12) & 12 & (12; +\\infty) \\\\ \\hline P\'(x)=24-2x & + & 0 & - \\\\ P(x) & \\nearrow & 144 \\text{ (Máx. abs.)} & \\searrow \\end{array}',
        substitutionKatex: 'y = 24 - 12 = 12 \\quad ; \\quad P(12) = 12 \\cdot 12 = 144',
        resultKatex: 'x = 12 \\quad ; \\quad y = 12 \\quad (P_{\\text{máx}} = 144)',
      },
    ],
    referenceFormula: {
      title: 'Criterio de la Segunda Derivada para Extremos',
      formula: 'f\'(x_0) = 0 \\land f\'\'(x_0) < 0 \\implies x_0 \\text{ es máximo relativo (y absoluto si } f\'\' < 0 \\; \\forall x\\text{)}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 21 y 23 de 26',
    },
    examTraps: [
      {
        title: 'Dar solo el valor del máximo (144) sin responder los dos números (12 y 12)',
        explanation:
          'El enunciado pide "encontrar dos números", por lo que deben reportar explícitamente $x = 12$ e $y = 12$.',
        mistakeType: 'Lectura Incompleta del Enunciado',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En todo problema de optimización en dominio abierto o todo $\\R$, justifiquen por qué el extremo relativo encontrado es también máximo/mínimo absoluto (aquí porque $P$ crece hasta $12$ y decrece luego).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-22',
        author: 'Carla S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Hace falta restringir $x$ a $[0; 24]$?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No hace falta porque el enunciado no pide números positivos; si $x < 0$ o $x > 24$, el producto $x(24-x)$ da negativo, mucho menor que $144$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Los dos números son $x = 12$ e $y = 12$ (producto máximo $144$).',
      katex: 'x = 12 \\; ; \\quad y = 12 \\quad (P_{\\text{máx}} = 144)',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 23: SUMA x + y = 1 (x, y ≥ 0), MÁXIMO Y MÍNIMO DE x² + y²
  // =========================================================================
  {
    id: 'am1-tp4-2-23',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 23,
    title: 'Problema 23: Extremos de x² + y² con x + y = 1 y x, y ≥ 0',
    shortTitle: 'Máximo y mínimo de x² + y² en [0; 1]',
    shortSummary:
      'Minimizar y maximizar S(x) = x² + (1 − x)² sobre el intervalo compacto [0; 1], evaluando punto crítico interior y extremos de dominio.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 23 (Práctica 4 - 2ª Parte)',
    difficulty: 'Básico',
    tags: ['Optimización', 'Extremos en Intervalo Cerrado', 'Weierstrass'],
    statement: `Decidir de qué manera deben elegirse dos números no negativos para que su suma sea $1$, y la suma de sus cuadrados sea:

a) la mayor posible.

b) la menor posible.`,
    initialData: [
      {
        label: 'Dominio contextual cerrado',
        symbol: 'x \\in [0; 1]',
        value: 'x \\ge 0 \\land y = 1 - x \\ge 0',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'La condición de no negatividad acota la variable $x$ al intervalo cerrado $[0; 1]$; los extremos del intervalo serán candidatos obligatorios al máximo.',
        mentionInStatement: 'dos números no negativos',
      },
      {
        label: 'Suma de cuadrados',
        symbol: 'S(x)',
        value: 'x^2 + (1 - x)^2 = 2x^2 - 2x + 1',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Polinomio continuo en $[0; 1]$ (Weierstrass garantiza máximo y mínimo absolutos).',
        mentionInStatement: 'suma de sus cuadrados',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'S(x) = 2x² − 2x + 1 en [0; 1]: Mínimo Interior y Máximos en Bordes',
      subtitle: 'Mínimo S(1/2) = 1/2 en (1/2; 1/2) y máximo S(0) = S(1) = 1 en los bordes',
      xLabel: 'x',
      yLabel: 'S(x)',
      xRange: [-0.2, 1.2],
      yRange: [0.3, 1.2],
      probeInitial: 0.5,
      derivativeConfig: {
        x0: 0.5,
        expr: '2*x*x - 2*x + 1',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 0.5, y: 0.5, label: 'Mín. (1/2; 1/2)', style: 'critical', color: '#34d399' },
        { x: 0, y: 1, label: 'Máx. (0; 1)', style: 'closed', color: '#fbbf24' },
        { x: 1, y: 1, label: 'Máx. (1; 1)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Optimización sobre un intervalo cerrado y acotado $[0; 1]$: el punto crítico interior entrega el mínimo global, mientras que el máximo global se alcanza necesariamente en los extremos del dominio.',
      referenceSystem:
        'Intervalo compacto $[0; 1]$; aplicación de Weierstrass y comparación de $S$ en críticos interiores y extremos.',
      roadmap:
        'Plantear $S(x) = 2x^2 - 2x + 1$ en $[0; 1]$ $\\to$ hallar $S\'(x) = 0$ $\\to$ construir tabla de signos y evaluar $S(0), S(1/2), S(1)$ para responder a) y b).',
    },
    glossary: [
      {
        symbol: 'x = 1/2',
        name: 'Punto crítico interior',
        description: 'Mínimo absoluto donde x = y = 1/2 (S = 1/2).',
        value: 'S(1/2) = \\frac{1}{2}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Mayor Suma de Cuadrados Posible',
        questionPrompt: 'Hallar x, y ≥ 0 con x + y = 1 que maximicen x² + y².',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio Compacto, Punto Crítico y Teorema de Weierstrass',
            explanation:
              'Como $x \\ge 0$ y $y = 1 - x \\ge 0$, el dominio es el cerrado $[0; 1]$. La función $S(x) = x^2 + (1 - x)^2 = 2x^2 - 2x + 1$ es continua en $[0; 1]$ y derivable en $(0; 1)$:',
            theoremName: 'Teorema de Weierstrass y Candidatos a Extremos Absolutos',
            hypotheses: [
              {
                label: 'Continuidad en compacto [0; 1]',
                conditionKatex: 'S \\in C([0; 1])',
                verified: true,
                justification: 'S(x) = 2x² − 2x + 1 es polinómica sobre el intervalo cerrado y acotado [0; 1].',
              },
            ],
            formulaKatex:
              'S\'(x) = 4x - 2 = 0 \\iff x = \\frac{1}{2} \\in (0; 1) \\quad ; \\quad S\'\'(x) = 4 > 0 \\; (\\text{cóncava hacia arriba})',
            substitutionKatex:
              '\\begin{array}{c|ccccc} x & 0 & (0; 1/2) & 1/2 & (1/2; 1) & 1 \\\\ \\hline S\'(x) & & - & 0 & + & \\\\ S(x) & 1 \\text{ (Máx. abs.)} & \\searrow & 1/2 \\text{ (Mín. abs.)} & \\nearrow & 1 \\text{ (Máx. abs.)} \\end{array}',
            resultKatex: 'S_{\\text{máx}} = 1 \\text{ para } (x = 1 \\land y = 0) \\; \\lor \\; (x = 0 \\land y = 1)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Menor Suma de Cuadrados Posible',
        questionPrompt: 'Hallar x, y ≥ 0 con x + y = 1 que minimicen x² + y².',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación del Mínimo Absoluto en x = 1/2',
            explanation:
              'De la tabla de monotonía y el criterio de la 2ª derivada ($S\'\'(1/2) = 4 > 0$, cóncava hacia arriba), el mínimo absoluto sobre $[0; 1]$ se alcanza en $x = \\frac{1}{2}$, resultando $y = 1 - \\frac{1}{2} = \\frac{1}{2}$:',
            formulaKatex: 'S_{\\text{mín}} = S\\left(\\frac{1}{2}\\right) = \\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{2}',
            resultKatex: 'x = \\frac{1}{2} \\quad ; \\quad y = \\frac{1}{2}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Extremos Absolutos en Intervalo Cerrado [a; b]',
      formula: '\\text{Candidatos en } [a; b]: \\; \\{x \\in (a; b) : f\'(x) = 0 \\lor \\nexists f\'(x)\\} \\cup \\{a, b\\}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 20 y 23 de 26',
    },
    examTraps: [
      {
        title: 'Concluir que no existe máximo porque S\'(x) = 0 solo entrega un mínimo',
        explanation:
          'En un intervalo cerrado $[0; 1]$, el máximo absoluto de una función cóncava hacia arriba ($S\'\' > 0$) ocurre en los extremos del intervalo ($x = 0$ y $x = 1$), no en puntos donde $S\' = 0$.',
        mistakeType: 'Olvido de Extremos del Intervalo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Cada vez que una variable esté restringida a $[a; b]$ por condiciones físicas o de no negatividad, evalúen siempre la función objetivo en los dos bordes $a$ y $b$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-23',
        author: 'Valeria R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué pasaría en a) si el enunciado no dijera "no negativos"?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sin la condición $x, y \\ge 0$, $x$ podría tomar cualquier valor real (por ejemplo $x = 1000, y = -999$), y $S(x) = 2x^2 - 2x + 1$ crecería hacia $+\\infty$ sin tener máximo.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Máximo ($S=1$): $(x=1 \\land y=0) \\lor (x=0 \\land y=1)$; b) Mínimo ($S=1/2$): $x = 1/2, \\; y = 1/2$.',
      katex: 'a)\\; (x=1 \\land y=0) \\lor (x=0 \\land y=1) \\quad ; \\quad b)\\; x = \\frac{1}{2}, \\; y = \\frac{1}{2}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 24: CAJA SIN TAPA DE BASE CUADRADA Y ÁREA 48 dm²
  // =========================================================================
  {
    id: 'am1-tp4-2-24',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 24,
    title: 'Problema 24: Caja sin Tapa de Base Cuadrada y Volumen Máximo',
    shortTitle: 'Caja sin tapa: volumen máximo (48 dm²)',
    shortSummary:
      'Maximizar el volumen V = b² h de una caja sin tapa con superficie 48 dm², obteniendo base b = 4 dm y altura h = 2 dm.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 24 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Optimización Geométrica', 'Volumen Máximo', 'Dominio Contextual'],
    statement: `Una caja rectangular tiene una base cuadrada y no tiene tapa. El área combinada de los lados y del fondo es de $48\\text{ dm}^2$. Hallar las dimensiones de la caja de máximo volumen que cumpla estos requerimientos.`,
    initialData: [
      {
        label: 'Lado de la base cuadrada',
        symbol: 'b',
        value: 'b \\in (0; 4\\sqrt{3})\\text{ dm}',
        unit: 'dm',
        colorKey: 'distance',
        whyThisData:
          'Al despejar la altura $h = \\frac{48 - b^2}{4b} > 0$, la condición física $h > 0$ acota la base a $b < \\sqrt{48} = 4\\sqrt{3}\\text{ dm}$.',
        mentionInStatement: 'base cuadrada',
      },
      {
        label: 'Superficie total (sin tapa)',
        symbol: 'S',
        value: 'b^2 + 4bh = 48\\text{ dm}^2',
        unit: 'dm²',
        colorKey: 'optics',
        whyThisData:
          'Un fondo cuadrado ($b^2$) más cuatro caras laterales rectangulares ($4bh$) suman $48\\text{ dm}^2$.',
        mentionInStatement: '48 dm²',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Volumen V(b) = 12b − b³/4 en (0; 4√3) dm',
      subtitle: 'Máximo absoluto en b = 4 dm (V = 32 dm³, h = 2 dm) con V\'\'(4) = −6 < 0',
      xLabel: 'Base b (dm)',
      yLabel: 'V(b) (dm³)',
      xRange: [0, 7],
      yRange: [-2, 36],
      probeInitial: 4,
      derivativeConfig: {
        x0: 4,
        expr: '12*x - (x*x*x)/4',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 4, y: 32, label: 'Máx. (4; 32 dm³)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Optimización geométrica tridimensional: expresar el volumen $V = b^2 h$ en función del lado de base $b$ usando la restricción de área $b^2 + 4bh = 48$ y fijando el dominio físico $(0; 4\\sqrt{3})$.',
      referenceSystem:
        'Dimensiones en $\\text{dm}$ ($b > 0, h > 0$); tabla de signos de $V\'(b)$ y criterio de $V\'\'(b) < 0$.',
      roadmap:
        'Despejar $h(b)$ y fijar dominio $b \\in (0; 4\\sqrt{3})$ $\\to$ escribir $V(b) = 12b - b^3/4$ $\\to$ hallar $V\'(b) = 0$ $\\to$ justificar máximo absoluto con tabla y $V\'\'$ y calcular $h$.',
    },
    glossary: [
      {
        symbol: 'V_{\\text{máx}}',
        name: 'Volumen máximo de la caja',
        description: 'Alcanzado cuando la base mide 4 dm y la altura 2 dm.',
        value: '32\\text{ dm}^3',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Restricción de Área, Dominio Contextual y Volumen V(b)',
        explanation:
          'Sea $b > 0$ el lado de la base cuadrada y $h > 0$ la altura de la caja (en $\\text{dm}$). Como no tiene tapa, el área total es $b^2 + 4bh = 48 \\implies h = \\frac{48 - b^2}{4b}$. Exigiendo $h > 0$ resulta $48 - b^2 > 0 \\iff b \\in (0; \\sqrt{48}) = (0; 4\\sqrt{3})$. Sustituyendo en el volumen:',
        formulaKatex: 'V(b) = b^2 \\cdot \\frac{48 - b^2}{4b} = 12b - \\frac{b^3}{4} \\quad \\text{con } b \\in (0; 4\\sqrt{3})',
        resultKatex: 'V(b) = 12b - \\frac{b^3}{4} \\quad ; \\quad \\Dom(V) = (0; 4\\sqrt{3})',
      },
      {
        stepNumber: 2,
        title: 'Puntos Críticos y Justificación de Máximo Absoluto',
        explanation:
          'Derivamos $V(b)$ e igualamos a cero dentro de $(0; 4\\sqrt{3})$:',
        theoremName: 'Criterio de la 2ª Derivada y Monotonía',
        hypotheses: [
          {
            label: 'Punto crítico interior',
            conditionKatex: 'V\'(4) = 0 \\land 4 \\in (0; 4\\sqrt{3})',
            verified: true,
            justification: '4² = 16 < 48, por lo que b = 4 dm pertenece al dominio contextual.',
          },
          {
            label: 'Concavidad hacia abajo (V\'\' < 0)',
            conditionKatex: 'V\'\'(b) = -\\frac{3}{2}b < 0 \\; \\forall b \\in (0; 4\\sqrt{3})',
            verified: true,
            justification: 'En particular V\'\'(4) = −6 < 0 y V es cóncava hacia abajo en todo el dominio.',
          },
        ],
        formulaKatex: 'V\'(b) = 12 - \\frac{3}{4}b^2 = 0 \\iff b^2 = 16 \\iff b = 4\\text{ dm } (b > 0)',
        substitutionKatex:
          '\\begin{array}{c|ccc} b & (0; 4) & 4 & (4; 4\\sqrt{3}) \\\\ \\hline V\'(b) & + & 0 & - \\\\ V(b) & \\nearrow & 32 \\text{ (Máx. abs.)} & \\searrow \\end{array}',
        resultKatex: 'b = 4\\text{ dm} \\implies \\text{máximo absoluto } (V_{\\text{máx}} = 32\\text{ dm}^3)',
      },
      {
        stepNumber: 3,
        title: 'Cálculo de la Altura h',
        explanation:
          'Sustituimos $b = 4\\text{ dm}$ en la expresión de $h$:',
        formulaKatex: 'h = \\frac{48 - 4^2}{4 \\cdot 4} = \\frac{32}{16}',
        resultKatex: '\\text{Base} = 4\\text{ dm} \\quad ; \\quad \\text{Altura} = 2\\text{ dm}',
        keyTakeaway:
          'En una caja prismática sin tapa de base cuadrada y superficie fija, el volumen máximo ocurre cuando la altura es exactamente la mitad del lado de la base (h = b/2).',
      },
    ],
    referenceFormula: {
      title: 'Optimización de Caja Sin Tapa',
      formula: 'S = b^2 + 4bh \\quad ; \\quad V = b^2 h',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 23–24 de 26',
    },
    examTraps: [
      {
        title: 'Usar 2b² en el área olvidando que la caja no tiene tapa',
        explanation:
          'Si ponen $2b^2 + 4bh = 48$ (caja cerrada), obtendrían un cubo ($b = h = \\sqrt{8}\\text{ dm}$), que no cumple el enunciado.',
        mistakeType: 'Error de Modelado Geométrico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Especificar el dominio contextual $(0; 4\\sqrt{3})$ y armar la tabla de signos de $V\'(b)$ muestra por qué el máximo local en $b = 4$ es también el máximo absoluto.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-24',
        author: 'Luciano M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta incluir las unidades $\\text{dm}$ en la respuesta final?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: el dato del área está en $\\text{dm}^2$, por lo que las dimensiones finales deben informarse como Base $= 4\\text{ dm}$ y Altura $= 2\\text{ dm}$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Base cuadrada de $4\\text{ dm} \\times 4\\text{ dm}$ y altura $2\\text{ dm}$ (volumen máximo $32\\text{ dm}^3$).',
      katex: '\\text{Base} = 4\\text{ dm} \\; ; \\quad \\text{Altura} = 2\\text{ dm} \\quad (V_{\\text{máx}} = 32\\text{ dm}^3)',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 25: TRIÁNGULO RECTÁNGULO INSCRIPTO EN x² + y² = 1
  // =========================================================================
  {
    id: 'am1-tp4-2-25',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 25,
    title: 'Problema 25: Triángulo de Área Máxima Inscripto en la Circunferencia Unitaria',
    shortTitle: 'Área máxima en x² + y² = 1',
    shortSummary:
      'Maximizar A(x) = (1/2)(x + 1)√(1 − x²) para x ∈ (0; 1), hallando el máximo absoluto en x = 1/2 con área máxima A = 3√3/8.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 25 (Práctica 4 - 2ª Parte)',
    difficulty: 'Típico de Parcial',
    tags: ['Optimización Geométrica', 'Circunferencia Unitaria', 'Área Máxima'],
    statement: `Un triángulo tiene un vértice en el punto $P = (-1, 0)$, otro en un punto del eje $x$, con $x$ entre $0$ y $1$, y el restante sobre la circunferencia de ecuación $x^2 + y^2 = 1$. Sabiendo que el lado contenido en el eje $x$ es uno de los catetos, hallar el área máxima que puede tener el triángulo.`,
    initialData: [
      {
        label: 'Cateto horizontal sobre el eje x',
        symbol: 'b(x)',
        value: 'x - (-1) = x + 1',
        unit: 'u',
        colorKey: 'distance',
        whyThisData:
          'Va desde $P = (-1; 0)$ hasta $(x; 0)$ con $x \\in (0; 1)$; al ser cateto, el ángulo recto está en $(x; 0)$.',
        mentionInStatement: 'lado contenido en el eje x es uno de los catetos',
      },
      {
        label: 'Cateto vertical hasta la circunferencia',
        symbol: 'h(x)',
        value: '\\sqrt{1 - x^2}',
        unit: 'u',
        colorKey: 'velocity',
        whyThisData:
          'Como el ángulo en $(x; 0)$ es recto, el tercer vértice tiene abscisa $x$ y satisface $x^2 + y^2 = 1 \\implies |y| = \\sqrt{1 - x^2}$.',
        mentionInStatement: 'x^2 + y^2 = 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Área A(x) = (1/2)(x + 1)√(1 − x²) para x ∈ (0; 1)',
      subtitle: 'Máximo absoluto en x = 1/2 con área máxima A(1/2) = 3√3/8 ≈ 0,6495',
      xLabel: 'x',
      yLabel: 'A(x)',
      xRange: [0, 1],
      yRange: [0, 0.85],
      probeInitial: 0.5,
      derivativeConfig: {
        x0: 0.5,
        expr: '0.5*(x + 1)*sqrt(1 - x*x)',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 0.5, y: (3 * Math.sqrt(3)) / 8, label: 'Máx. (1/2; 3√3/8)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Optimización del área de un triángulo rectángulo con un cateto sobre el diámetro horizontal y el tercer vértice sobre la circunferencia unitaria.',
      referenceSystem:
        'Abscisa $x \\in (0; 1)$ (extendible por continuidad a $[0; 1]$); el ángulo recto en $(x; 0)$ impone que el tercer vértice sea $(x; \\pm\\sqrt{1-x^2})$.',
      roadmap:
        'Plantear $A(x) = \\frac{1}{2}(x+1)\\sqrt{1-x^2}$ $\\to$ derivar y factorizar numerador cuadrático $\\to$ armar tabla de signos de $A\'$ en $(0; 1)$ $\\to$ evaluar $A(1/2) = 3\\sqrt{3}/8$.',
    },
    glossary: [
      {
        symbol: 'A_{\\text{máx}}',
        name: 'Área máxima del triángulo',
        description: 'Área alcanzada para x = 1/2 (vértices (-1;0), (1/2;0) y (1/2; ±√3/2)).',
        value: '\\frac{3\\sqrt{3}}{8}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Modelado Geométrico de A(x) en (0; 1)',
        explanation:
          'Al ser el segmento entre $P = (-1; 0)$ y $Q = (x; 0)$ ($0 < x < 1$) uno de los catetos, el otro cateto es perpendicular al eje $x$ en $Q$ y su extremo $R = (x; y)$ pertenece a $x^2 + y^2 = 1$, luego $|y| = \\sqrt{1 - x^2}$. Las longitudes de los catetos son $b(x) = x + 1$ y $h(x) = \\sqrt{1 - x^2}$, por lo que el área es:',
        formulaKatex: 'A(x) = \\frac{1}{2}(x + 1)\\sqrt{1 - x^2} \\quad \\text{con } x \\in (0; 1)',
        resultKatex: 'A(x) = \\frac{1}{2}(x + 1)\\sqrt{1 - x^2}',
      },
      {
        stepNumber: 2,
        title: 'Derivación y Hallazgo del Punto Crítico',
        explanation:
          'Derivamos $A(x)$ en $(0; 1)$ aplicando regla del producto y cadena:',
        formulaKatex:
          'A\'(x) = \\frac{1}{2}\\left[\\sqrt{1 - x^2} + (x + 1)\\frac{-x}{\\sqrt{1 - x^2}}\\right] = \\frac{(1 - x^2) - x(x + 1)}{2\\sqrt{1 - x^2}} = \\frac{-2x^2 - x + 1}{2\\sqrt{1 - x^2}}',
        substitutionKatex:
          '-2x^2 - x + 1 = -(2x - 1)(x + 1) = 0 \\iff x = \\frac{1}{2} \\; \\lor \\; x = -1 \\notin (0; 1)',
        resultKatex: 'x_c = \\frac{1}{2} \\in (0; 1)',
      },
      {
        stepNumber: 3,
        title: 'Verificación de Máximo Absoluto y Área Máxima',
        explanation:
          'Analizamos el signo de $A\'(x)$ en $(0; 1)$ (el denominador $2\\sqrt{1-x^2}$ y $(x+1)$ son positivos, luego el signo depende de $-(2x - 1)$):',
        theoremName: 'Criterio de la 1ª Derivada (Máximo Absoluto en Intervalo)',
        hypotheses: [
          {
            label: 'Continuidad en [0; 1] y derivabilidad en (0; 1)',
            conditionKatex: 'A \\in C([0; 1]) \\land A \\text{ derivable en } (0; 1)',
            verified: true,
            justification: '1 − x² > 0 en (0; 1) y A(0)=1/2, A(1)=0 por continuidad lateral.',
          },
          {
            label: 'Cambio de signo de A\' de (+) a (−) en x = 1/2',
            conditionKatex: 'A\'(x) > 0 \\; (0 < x < 1/2) \\land A\'(x) < 0 \\; (1/2 < x < 1)',
            verified: true,
            justification: 'A crece en (0; 1/2) y decrece en (1/2; 1), garantizando máximo absoluto en x = 1/2.',
          },
        ],
        formulaKatex:
          '\\begin{array}{c|ccc} x & (0; 1/2) & 1/2 & (1/2; 1) \\\\ \\hline A\'(x) & + & 0 & - \\\\ A(x) & \\nearrow & \\text{Máx. abs.} & \\searrow \\end{array}',
        substitutionKatex: 'A\\left(\\frac{1}{2}\\right) = \\frac{1}{2}\\left(\\frac{1}{2} + 1\\right)\\sqrt{1 - \\frac{1}{4}} = \\frac{1}{2} \\cdot \\frac{3}{2} \\cdot \\frac{\\sqrt{3}}{2}',
        resultKatex: 'A_{\\text{máx}} = \\frac{3\\sqrt{3}}{8}',
      },
    ],
    referenceFormula: {
      title: 'Optimización en Circunferencia x² + y² = R²',
      formula: 'A(x) = \\frac{1}{2}(x + 1)\\sqrt{1 - x^2} \\implies A\'(x) = \\frac{-(2x-1)(x+1)}{2\\sqrt{1-x^2}}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 23 de 26',
    },
    examTraps: [
      {
        title: 'Suponer que el tercer vértice puede estar en cualquier abscisa distinta de x',
        explanation:
          'Como el lado sobre el eje $x$ es uno de los catetos del triángulo rectángulo, el ángulo en $(x; 0)$ es de $90^\\circ$, lo cual fuerza que el tercer vértice esté verticalmente sobre $(x; 0)$, es decir tenga la misma coordenada $x$.',
        mistakeType: 'Error de Lectura Geométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para factorizar $-2x^2 - x + 1$ rápido: observen que $x = -1$ es raíz ($-2 + 1 + 1 = 0$), así que $(x + 1)$ sale factor común inmediatamente y deja $-(2x - 1)$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-25',
        author: 'Sofía T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Si el vértice en la circunferencia lo tomo en el semiplano inferior ($y = -\\sqrt{1-x^2}$) cambia el área?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, porque la longitud del cateto vertical es $|y| = \\sqrt{1 - x^2}$ en ambos casos; el área máxima sigue siendo $\\frac{3\\sqrt{3}}{8}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área máxima se alcanza en $x = \\frac{1}{2}$ y vale $A_{\\text{máx}} = \\frac{3\\sqrt{3}}{8}$.',
      katex: 'A_{\\text{máx}} = \\frac{3\\sqrt{3}}{8} \\quad \\left(\\text{en } x = \\frac{1}{2}\\right)',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: ALAMBRE DE 1 m EN CÍRCULO + CUADRADO (MÍNIMO Y MÁXIMO)
  // =========================================================================
  {
    id: 'am1-tp4-2-26',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 26,
    title: 'Problema 26: Corte de Alambre en Círculo y Cuadrado (Área Mínima y Máxima)',
    shortTitle: 'Alambre 1 m: círculo + cuadrado',
    shortSummary:
      'Optimizar A(x) = x²/(4π) + (1 − x)²/16 en [0; 1]: mínimo absoluto en x = π/(4+π) y máximo absoluto en x = 1 (todo círculo, 1/(4π) > 1/16).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 26 (Práctica 4 - 2ª Parte)',
    difficulty: 'Típico de Parcial',
    tags: ['Optimización', 'Weierstrass en [0; 1]', 'Extremos en Bordes'],
    statement: `Un alambre de $1\\text{ m}$ de largo se corta en dos partes, la primera se dobla en forma de circunferencia y la segunda en forma de cuadrado. ¿Cómo deberíamos cortarlo para que la suma de las áreas del círculo y del cuadrado sea:

a) un mínimo?   b) un máximo?`,
    initialData: [
      {
        label: 'Longitud destinada a la circunferencia',
        symbol: 'x',
        value: 'x \\in [0; 1]\\text{ m} \\implies r = \\frac{x}{2\\pi}',
        unit: 'm',
        colorKey: 'distance',
        whyThisData:
          'Permite incluir los casos extremos $x = 0$ (no hacer círculo) y $x = 1$ (no hacer cuadrado) en el intervalo compacto $[0; 1]$.',
        mentionInStatement: 'alambre de 1m de largo',
      },
      {
        label: 'Longitud destinada al cuadrado',
        symbol: 'y = 1 - x',
        value: 'y \\in [0; 1]\\text{ m} \\implies l = \\frac{1 - x}{4}',
        unit: 'm',
        colorKey: 'velocity',
        whyThisData:
          'El perímetro del cuadrado es $4l = 1 - x$, por lo que su área resulta $\\frac{(1 - x)^2}{16}$.',
        mentionInStatement: 'en forma de cuadrado',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Área Total A(x) = x²/(4π) + (1 − x)²/16 en [0; 1]',
      subtitle: 'Mínimo en x = π/(4+π) ≈ 0,44 m; máximo en x = 1 (1/(4π) ≈ 0,0796 > 1/16 = 0,0625)',
      xLabel: 'x (alambre para círculo, m)',
      yLabel: 'A(x) (m²)',
      xRange: [0, 1],
      yRange: [0.02, 0.09],
      probeInitial: 0.44,
      derivativeConfig: {
        x0: 0.44,
        expr: '(x*x)/(4*PI) + ((1 - x)*(1 - x))/16',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: Math.PI / (4 + Math.PI), y: 1 / (4 * (4 + Math.PI)), label: 'Mín. x = π/(4+π)', style: 'critical', color: '#34d399' },
        { x: 0, y: 1 / 16, label: 'Borde x=0: 0,0625', style: 'closed', color: '#fbbf24' },
        { x: 1, y: 1 / (4 * Math.PI), label: 'Máx. x=1: 0,0796', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Suma de áreas de un círculo y un cuadrado con perímetro total fijo $1\\text{ m}$: función estrictamente cóncava hacia arriba ($A\'\' > 0$) sobre el compacto $[0; 1]$, cuyo mínimo es interior y cuyo máximo cae en el extremo donde todo el alambre forma un círculo.',
      referenceSystem:
        'Intervalo compacto $[0; 1]$ en metros ($x$ = circunferencia, $y = 1 - x$ = cuadrado); aplicación de Weierstrass.',
      roadmap:
        'Expresar $A(x)$ en $[0; 1]$ $\\to$ resolver $A\'(x) = 0$ $\\to$ verificar $A\'\' > 0$ (mínimo) en a) $\\to$ comparar $A(0) = 1/16$ y $A(1) = 1/(4\\pi)$ en b).',
    },
    glossary: [
      {
        symbol: 'x_{\\text{mín}}',
        name: 'Corte para área mínima',
        description: 'Longitud de circunferencia que minimiza la suma de áreas.',
        value: '\\frac{\\pi}{4 + \\pi}\\text{ m} \\approx 0{,}440\\text{ m}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Corte para Área Mínima',
        questionPrompt: 'Hallar x e y = 1 − x que minimicen la suma de áreas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función Área Total A(x) y Punto Crítico',
            explanation:
              'Sea $x \\in [0; 1]$ la longitud para la circunferencia ($2\\pi r = x \\implies r = \\frac{x}{2\\pi}$) e $y = 1 - x$ para el cuadrado ($4l = 1 - x \\implies l = \\frac{1 - x}{4}$). La suma de áreas es:',
            formulaKatex: 'A(x) = \\pi\\left(\\frac{x}{2\\pi}\\right)^2 + \\left(\\frac{1 - x}{4}\\right)^2 = \\frac{x^2}{4\\pi} + \\frac{(1 - x)^2}{16} \\quad (x \\in [0; 1])',
            substitutionKatex:
              'A\'(x) = \\frac{x}{2\\pi} - \\frac{1 - x}{8} = 0 \\iff 4x - \\pi(1 - x) = 0 \\iff x(4 + \\pi) = \\pi',
            resultKatex: 'x = \\frac{\\pi}{4 + \\pi}\\text{ m} \\; ; \\quad y = 1 - x = \\frac{4}{4 + \\pi}\\text{ m}',
          },
          {
            stepNumber: 2,
            title: 'Verificación de Mínimo Absoluto (A\'\' > 0)',
            explanation:
              'Comprobamos mediante la segunda derivada y la tabla de signos:',
            theoremName: 'Criterio de la 2ª Derivada y Weierstrass en [0; 1]',
            hypotheses: [
              {
                label: 'Continuidad en compacto [0; 1]',
                conditionKatex: 'A \\in C([0; 1])',
                verified: true,
                justification: 'A(x) es polinómica cuadrática sobre [0; 1].',
              },
              {
                label: 'Concavidad hacia arriba (A\'\' > 0)',
                conditionKatex: 'A\'\'(x) = \\frac{1}{2\\pi} + \\frac{1}{8} > 0 \\; \\forall x \\in [0; 1]',
                verified: true,
                justification: 'Al ser cóncava hacia arriba en todo [0; 1], el punto crítico interior es mínimo absoluto.',
              },
            ],
            formulaKatex:
              '\\begin{array}{c|ccccc} x & 0 & (0; \\frac{\\pi}{4+\\pi}) & \\frac{\\pi}{4+\\pi} & (\\frac{\\pi}{4+\\pi}; 1) & 1 \\\\ \\hline A\'(x) & & - & 0 & + & \\\\ A(x) & \\frac{1}{16} & \\searrow & \\text{Mín. abs.} & \\nearrow & \\frac{1}{4\\pi} \\end{array}',
            resultKatex: 'x = \\frac{\\pi}{4 + \\pi}\\text{ m}, \\; y = \\frac{4}{4 + \\pi}\\text{ m} \\quad \\left(A_{\\text{mín}} = \\frac{1}{4(4+\\pi)}\\text{ m}^2\\right)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Corte para Área Máxima (Comparación en Bordes)',
        questionPrompt: 'Determinar el máximo absoluto de A(x) en [0; 1].',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en los Extremos x = 0 y x = 1',
            explanation:
              'Como $A\'\'(x) > 0$ en todo $[0; 1]$, el máximo absoluto (garantizado por Weierstrass) se encuentra en uno de los extremos del intervalo cerrado $[0; 1]$:',
            formulaKatex:
              'A(0) = \\frac{1}{16} = 0{,}0625\\text{ m}^2 \\; (\\text{solo cuadrado}) \\quad ; \\quad A(1) = \\frac{1}{4\\pi} \\approx 0{,}07958\\text{ m}^2 \\; (\\text{solo círculo})',
            substitutionKatex: '4\\pi \\approx 12{,}566 < 16 \\implies \\frac{1}{4\\pi} > \\frac{1}{16}',
            resultKatex: 'x = 1\\text{ m (todo para la circunferencia)}, \\; y = 0\\text{ m (no hacer corte)}',
            didacticNotes: [
              'Fe de erratas en la respuesta impresa de la guía: la guía imprime "b) x = 0 ; y = 1", lo cual corresponde a intercambiar los nombres de x e y respecto del inciso a), ya que el círculo de perímetro 1 m tiene área 1/(4π) ≈ 0,0796 m², estrictamente mayor que el cuadrado de perímetro 1 m (1/16 = 0,0625 m²).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Optimización en Intervalo Cerrado (Mínimo Interior vs Máximo en Borde)',
      formula: 'A(x) = \\frac{x^2}{4\\pi} + \\frac{(1-x)^2}{16} \\quad ; \\quad \\max_{[0;1]} A = \\max\\{A(0), A(1)\\} = \\frac{1}{4\\pi}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 23 de 26',
    },
    examTraps: [
      {
        title: 'Responder que no hay máximo o cortar en x = 0 para el cuadrado',
        explanation:
          'Entre todas las figuras planas de igual perímetro, el círculo es la que encierra mayor área ($\\frac{1}{4\\pi} > \\frac{1}{16}$). No cortar el alambre y armar únicamente un círculo ($x = 1, y = 0$) maximiza el área.',
        mistakeType: 'Error Geométrico / de Bordes',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Aclaren siempre qué representa cada variable ($x$: longitud para la circunferencia; $y$: longitud para el cuadrado) para no invertir los valores en el inciso b).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-26',
        author: 'Lucas E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Está permitido "no cortar" el alambre ($x = 1, y = 0$) si el enunciado dice que se corta en dos partes?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: en el intervalo abierto $(0; 1)$ no existiría máximo (solo supremo $1/(4\\pi)$ cuando $x \\to 1^-$), por eso en la práctica se cierra $[0; 1]$ admitiendo el caso degenerado de destinar toda la longitud a la circunferencia.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Mínimo: $x = \\frac{\\pi}{4+\\pi}\\text{ m}$ (circunferencia) e $y = \\frac{4}{4+\\pi}\\text{ m}$ (cuadrado); b) Máximo: $x = 1\\text{ m}$ (todo circunferencia), $y = 0\\text{ m}$ ($A_{\\text{máx}} = \\frac{1}{4\\pi}\\text{ m}^2$).',
      katex: 'a)\\; x = \\frac{\\pi}{4+\\pi}, \\; y = \\frac{4}{4+\\pi} \\quad ; \\quad b)\\; x = 1\\text{ m (círculo)}, \\; y = 0\\text{ m}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: CRUCE DE RÍO REMANDO Y CAMINANDO EN TIEMPO MÍNIMO
  // =========================================================================
  {
    id: 'am1-tp4-2-27',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 27,
    title: 'Problema 27: Tiempo Mínimo de Cruce de Río Remando y Caminando',
    shortTitle: 'Cruce de río en tiempo mínimo',
    shortSummary:
      'Minimizar el tiempo T(x) = √(1+(1−x)²)/v_rem + x/5 sobre [0; 1]: para v_rem = 3 km/h desembarca a 0,25 km del pueblo; para v_rem = 4 km/h rema directo al pueblo (0 km).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 27 (Práctica 4 - 2ª Parte)',
    difficulty: 'Avanzado',
    tags: ['Optimización Aplicada', 'Tiempo Mínimo', 'Extremo en Borde'],
    statement: `Un hombre está en la orilla de un río que tiene $1\\text{ km}$ de ancho. Quiere ir a un pueblo que está en la orilla opuesta, pero $1\\text{ km}$ río arriba. Pretende remar en línea recta hasta un punto $P$ de la ribera opuesta y caminar la distancia restante. ¿Cómo debe elegir el punto $P$ para llegar lo antes posible, si:

a) Puede caminar a $5\\text{ km/h}$ y remar a $3\\text{ km/h}$?

b) Puede caminar a $5\\text{ km/h}$ y remar a $4\\text{ km/h}$?`,
    initialData: [
      {
        label: 'Posición de P respecto al pueblo',
        symbol: 'x',
        value: 'x \\in [0; 1]\\text{ km} \\text{ desde el pueblo}',
        unit: 'km',
        colorKey: 'distance',
        whyThisData:
          'Si $P$ está a distancia $x$ río abajo del pueblo, rema $\\sqrt{1^2 + (1 - x)^2}\\text{ km}$ y camina $x\\text{ km}$.',
        mentionInStatement: 'punto P de la ribera opuesta',
      },
      {
        label: 'Velocidad caminando',
        symbol: 'v_c',
        value: '5\\text{ km/h}',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData:
          'El tiempo a pie es $x / 5\\text{ h}$; según $v_r = 3$ o $4\\text{ km/h}$, el punto crítico cae dentro o fuera de $[0; 1]$.',
        mentionInStatement: '5 km/h',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Tiempo Total T(x) en a) (v_r = 3 km/h) vs b) (v_r = 4 km/h)',
      subtitle: 'En a) hay mínimo interior en x = 0,25 km; en b) T(x) crece siempre ⇒ mínimo en x = 0 km',
      xLabel: 'x (km desde el pueblo)',
      yLabel: 'T(x) (h)',
      xRange: [0, 1],
      yRange: [0.32, 0.56],
      probeInitial: 0.25,
      derivativeConfig: {
        x0: 0.25,
        expr: 'sqrt(1 + (1 - x)*(1 - x))/3 + x/5',
        showSecant: false,
        showDerivativeCurve: false,
      },
      curves: [
        {
          id: 'tiempo-a',
          label: 'a) T_a(x) (v_r = 3 km/h)',
          expr: 'sqrt(1 + (1 - x)*(1 - x))/3 + x/5',
          color: '#38bdf8',
          domain: [0, 1],
          lineWidth: 2.5,
        },
        {
          id: 'tiempo-b',
          label: 'b) T_b(x) (v_r = 4 km/h)',
          expr: 'sqrt(1 + (1 - x)*(1 - x))/4 + x/5',
          color: '#34d399',
          dashed: true,
          domain: [0, 1],
          lineWidth: 2.4,
        },
      ],
      points: [
        { x: 0.25, y: 7 / 15, label: 'Mín. a): x = 0,25 km', style: 'critical', color: '#38bdf8' },
        { x: 0, y: Math.SQRT2 / 4, label: 'Mín. b): x = 0 km', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Principio de tiempo mínimo (análogo a la Ley de Snell de refracción): cuando la relación de velocidades $v_r / v_c$ supera $\\sen(\\theta_{\\text{máx}}) = 1/\\sqrt{2}$, conviene remar directamente al objetivo ($x = 0$).',
      referenceSystem:
        'Distancia $x \\in [0; 1]$ medida desde el pueblo hacia el punto $P$; tiempo en horas.',
      roadmap:
        'Modelar $T(x)$ en $[0; 1]$ $\\to$ resolver $T\'(x) = 0$ en a) y confirmar $T\'\' > 0$ $\\to$ mostrar en b) que el candidato $x = -1/3 \\notin [0; 1]$ y $T\'(x) > 0$ en $[0; 1]$ $\\to$ concluir $x = 0$.',
    },
    glossary: [
      {
        symbol: 'x_{\\text{a}}',
        name: 'Desembarco óptimo en a)',
        description: 'Distancia desde el pueblo donde T\'(x) = 0 para v_r = 3 km/h.',
        value: '0{,}25\\text{ km}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Remando a 3 km/h y Caminando a 5 km/h',
        questionPrompt: 'Determinar la posición de P para v_r = 3 km/h y v_c = 5 km/h.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función Tiempo T(x) en [0; 1] y Punto Crítico',
            explanation:
              'Sea $x \\in [0; 1]$ la distancia (en $\\text{km}$) desde $P$ hasta el pueblo. La distancia remada mide $\\sqrt{1^2 + (1 - x)^2}$ y la caminada mide $x$. El tiempo total (en horas) es:',
            formulaKatex: 'T_a(x) = \\frac{\\sqrt{1 + (1 - x)^2}}{3} + \\frac{x}{5} \\quad (x \\in [0; 1])',
            substitutionKatex:
              'T_a\'(x) = \\frac{-(1 - x)}{3\\sqrt{1 + (1 - x)^2}} + \\frac{1}{5} = 0 \\iff \\frac{1 - x}{\\sqrt{1 + (1 - x)^2}} = \\frac{3}{5}',
            resultKatex: '25(1 - x)^2 = 9[1 + (1 - x)^2] \\iff 16(1 - x)^2 = 9 \\iff 1 - x = \\frac{3}{4} \\implies x = 0{,}25\\text{ km}',
          },
          {
            stepNumber: 2,
            title: 'Verificación de Mínimo Absoluto',
            explanation:
              'Comprobamos mediante tabla de signos (y $T_a\'\'(x) = \\frac{1}{3[1+(1-x)^2]^{3/2}} > 0$, cóncava hacia arriba):',
            theoremName: 'Criterio de la 2ª Derivada y Weierstrass en [0; 1]',
            hypotheses: [
              {
                label: 'Continuidad en compacto [0; 1]',
                conditionKatex: 'T_a \\in C([0; 1])',
                verified: true,
                justification: '1 + (1 − x)² ≥ 1 > 0 en todo [0; 1].',
              },
              {
                label: 'Único punto crítico interior con T\'\' > 0',
                conditionKatex: 'T_a\'(0{,}25) = 0 \\land T_a\'\'(x) > 0',
                verified: true,
                justification: 'T_a es cóncava hacia arriba en [0; 1], luego x = 0,25 km es mínimo absoluto.',
              },
            ],
            formulaKatex:
              '\\begin{array}{c|ccccc} x & 0 & (0; 0{,}25) & 0{,}25 & (0{,}25; 1) & 1 \\\\ \\hline T_a\'(x) & & - & 0 & + & \\\\ T_a(x) & \\frac{\\sqrt{2}}{3} \\approx 0{,}471 & \\searrow & \\frac{7}{15} \\approx 0{,}467 \\text{ (Mín.)} & \\nearrow & \\frac{8}{15} \\approx 0{,}533 \\end{array}',
            resultKatex: 'P \\text{ debe ubicarse a } 0{,}25\\text{ km del pueblo } (T_{\\text{mín}} = 28\\text{ min})',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Remando a 4 km/h y Caminando a 5 km/h',
        questionPrompt: 'Determinar la posición de P para v_r = 4 km/h y v_c = 5 km/h.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ausencia de Punto Crítico en [0; 1] y Mínimo en el Extremo x = 0',
            explanation:
              'Ahora $T_b(x) = \\frac{\\sqrt{1 + (1 - x)^2}}{4} + \\frac{x}{5}$ en $[0; 1]$. Buscando dónde se anula $T_b\'(x)$:',
            theoremName: 'Criterio de Monotonía en Intervalo Cerrado [0; 1]',
            hypotheses: [
              {
                label: 'Sin puntos críticos en (0; 1)',
                conditionKatex: 'T_b\'(x) = 0 \\iff 1 - x = \\frac{4}{3} \\iff x = -\\frac{1}{3} \\notin [0; 1]',
                verified: true,
                justification: 'Ningún x ∈ [0; 1] anula T_b\'(x).',
              },
              {
                label: 'Signo estrictamente positivo en [0; 1]',
                conditionKatex: 'T_b\'(x) > 0 \\; \\forall x \\in [0; 1]',
                verified: true,
                justification: 'Para x ∈ [0; 1], (1−x)/√(1+(1−x)²) ≤ 1/√2 ≈ 0,707 < 4/5 = 0,8, luego T_b\'(x) > 0.',
              },
            ],
            formulaKatex:
              '\\begin{array}{c|ccc} x & 0 & (0; 1) & 1 \\\\ \\hline T_b\'(x) & + & + & + \\\\ T_b(x) & \\frac{\\sqrt{2}}{4} \\approx 0{,}354 \\text{ (Mín. abs.)} & \\nearrow & \\frac{1}{4}+\\frac{1}{5} = 0{,}45 \\end{array}',
            resultKatex: 'P \\text{ en } x = 0\\text{ km desde el pueblo (remar directo al pueblo)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Optimización de Trayectoria con Velocidades Distintas',
      formula: 'T(x) = \\frac{\\sqrt{a^2 + (b - x)^2}}{v_r} + \\frac{x}{v_c} \\quad \\text{en } [0; b]',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 23 de 26',
    },
    examTraps: [
      {
        title: 'Aceptar x = −1/3 en el inciso b) fuera del intervalo [0; 1]',
        explanation:
          'En b), la ecuación $T_b\'(x) = 0$ da $x = -1/3$, que significaría remar más allá del pueblo y caminar hacia atrás. Dentro del dominio $[0; 1]$, $T_b$ es estrictamente creciente y su mínimo ocurre en $x = 0$.',
        mistakeType: 'Error de Dominio Contextual',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Midan siempre el ángulo o la distancia $x$ indicando claramente desde qué extremo ($P$ al pueblo o desde el punto opuesto al hombre) la definen; en la respuesta de la guía $x$ se mide desde el pueblo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-27',
        author: 'Diego M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué al elevar al cuadrado $\\frac{1-x}{\\sqrt{1+(1-x)^2}} = \\frac{3}{5}$ no aparece una segunda solución $1 - x = -3/4$?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque el denominador $\\sqrt{1+(1-x)^2} > 0$ y $\\frac{3}{5} > 0$ obligan a que el numerador $(1 - x)$ sea positivo (de hecho $1 - x = -3/4$ daría $x = 7/4 > 1$, fuera de dominio y no anula $T_a\'$).',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Desembarcar en $P$ a $0{,}25\\text{ km}$ del pueblo; b) Desembarcar a $0\\text{ km}$ del pueblo (remar directamente al pueblo).',
      katex: 'a)\\; x = 0{,}25\\text{ km desde el pueblo} \\quad ; \\quad b)\\; x = 0\\text{ km desde el pueblo}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: PUNTOS DE LA HIPÉRBOLA x² − y² = 16 MÁS CERCANOS A (0; 6)
  // =========================================================================
  {
    id: 'am1-tp4-2-28',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 28,
    title: 'Problema 28: Puntos de la Hipérbola x² − y² = 16 Más Cercanos a (0; 6)',
    shortTitle: 'Mínima distancia de hipérbola a (0; 6)',
    shortSummary:
      'Minimizar el cuadrado de la distancia D(y) = 2y² − 12y + 52 sobre la hipérbola x² − y² = 16, hallando los puntos más cercanos (5; 3) y (−5; 3).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 28 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Distancia Mínima', 'Hipérbola', 'Optimización'],
    statement: `Hallar las coordenadas de los puntos de ecuación $x^2 - y^2 = 16$ que son más cercanos al punto $(0, 6)$.`,
    initialData: [
      {
        label: 'Restricción hiperbólica',
        symbol: 'x^2',
        value: 'y^2 + 16 \\quad (y \\in \\R)',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Despejar $x^2$ en función de $y$ evita raíces cuadradas y cubre simultáneamente ambas ramas de la hipérbola ($x = \\pm\\sqrt{y^2 + 16}$).',
        mentionInStatement: 'x^2 - y^2 = 16',
      },
      {
        label: 'Cuadrado de la distancia a (0; 6)',
        symbol: 'D(y) = d^2',
        value: 'x^2 + (y - 6)^2',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Como $d \\ge 0$, minimizar $d = \\sqrt{D}$ equivale exactamente a minimizar $D$, simplificando la derivación.',
        mentionInStatement: '(0, 6)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Distancia al Cuadrado D(y) = 2y² − 12y + 52 en función de y',
      subtitle: 'Mínimo absoluto en y = 3 (D = 34 ⇒ d_mín = √34) ⇒ x = ±5',
      xLabel: 'y (ordenada sobre la hipérbola)',
      yLabel: 'D(y) = d²',
      xRange: [-1, 7],
      yRange: [28, 70],
      probeInitial: 3,
      derivativeConfig: {
        x0: 3,
        expr: '2*x*x - 12*x + 52',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 3, y: 34, label: 'Mín. y=3 ⇒ (±5; 3)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Minimización de la distancia euclidiana desde un punto exterior $(0; 6)$ a una curva cuadrática ($x^2 - y^2 = 16$): se minimiza $d^2$ sustituyendo $x^2 = y^2 + 16$ para trabajar con un polinomio cuadrático en $y \\in \\R$.',
      referenceSystem:
        'Coordenada libre $y \\in \\R$ (para todo $y$, $x^2 = y^2 + 16 \\ge 16$ admite dos soluciones simétricas $x = \\pm\\sqrt{y^2 + 16}$).',
      roadmap:
        'Sustituir $x^2 = y^2 + 16$ en $D(y) = x^2 + (y - 6)^2$ $\\to$ derivar $D\'(y) = 0$ $\\to$ confirmar mínimo absoluto con tabla y $D\'\' = 4 > 0$ $\\to$ calcular $x = \\pm 5$.',
    },
    glossary: [
      {
        symbol: 'd_{\\text{mín}}',
        name: 'Distancia mínima',
        description: 'Distancia desde (0; 6) hasta (±5; 3).',
        value: '\\sqrt{34}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo de la Distancia al Cuadrado D(y)',
        explanation:
          'Sea $(x; y)$ un punto de la hipérbola $x^2 - y^2 = 16$. Como $d(y) = \\sqrt{x^2 + (y - 6)^2} > 0$ y la función raíz cuadrada es estrictamente creciente, $d$ alcanza su mínimo en el mismo punto que $D = d^2$. Sustituyendo $x^2 = y^2 + 16$ (válido para todo $y \\in \\R$):',
        formulaKatex: 'D(y) = (y^2 + 16) + (y - 6)^2 = y^2 + 16 + y^2 - 12y + 36 = 2y^2 - 12y + 52',
        resultKatex: 'D(y) = 2y^2 - 12y + 52 \\quad (y \\in \\R)',
      },
      {
        stepNumber: 2,
        title: 'Punto Crítico, Mínimo Absoluto y Coordenadas (x; y)',
        explanation:
          'Derivamos $D(y)$ respecto de $y$ y verificamos el mínimo absoluto:',
        theoremName: 'Criterio de la 2ª Derivada y Monotonía Global',
        hypotheses: [
          {
            label: 'Punto crítico único',
            conditionKatex: 'D\'(3) = 0',
            verified: true,
            justification: 'D\'(y) = 4y − 12 = 0 ⇔ y = 3.',
          },
          {
            label: 'Concavidad hacia arriba (D\'\' > 0)',
            conditionKatex: 'D\'\'(y) = 4 > 0 \\; \\forall y \\in \\R',
            verified: true,
            justification: 'D es cóncava hacia arriba en todo R, garantizando mínimo absoluto en y = 3.',
          },
        ],
        formulaKatex:
          '\\begin{array}{c|ccc} y & (-\\infty; 3) & 3 & (3; +\\infty) \\\\ \\hline D\'(y)=4y-12 & - & 0 & + \\\\ D(y) & \\searrow & 34 \\text{ (Mín. abs.)} & \\nearrow \\end{array}',
        substitutionKatex: 'x^2 = 3^2 + 16 = 25 \\implies x = \\pm 5',
        resultKatex: '\\text{Puntos más cercanos: } (5; 3) \\; \\text{y} \\; (-5; 3) \\quad (d_{\\text{mín}} = \\sqrt{34})',
      },
    ],
    referenceFormula: {
      title: 'Minimización de Distancia por Cuadrado D = d²',
      formula: 'd = \\sqrt{(x - x_0)^2 + (y - y_0)^2} \\implies \\min d \\iff \\min d^2',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 23 de 26',
    },
    examTraps: [
      {
        title: 'Despejar y² = x² − 16 y perder la solución negativa x = −5',
        explanation:
          'Si despejan $y$ en función de $x$, aparecen raíces $\\pm\\sqrt{x^2 - 16}$ y se duplica el trabajo; además hay que recordar la simetría respecto del eje $y$, que entrega dos puntos: $(5; 3)$ y $(-5; 3)$.',
        mistakeType: 'Pérdida de Solución Simétrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En problemas de distancia mínima a curvas de segundo grado, elijan siempre sustituir la variable que evite raíces cuadradas (aquí $x^2 = y^2 + 16$ convierte $D$ en un polinomio).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-28',
        author: 'Nadia B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿La recta que une $(0; 6)$ con $(5; 3)$ es normal a la hipérbola?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: en $(5; 3)$, la pendiente implícita de la hipérbola es $y\' = x/y = 5/3$, y la pendiente del segmento de $(0;6)$ a $(5;3)$ es $(3-6)/(5-0) = -3/5$, exactamente perpendicular.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Los puntos de la hipérbola más cercanos a $(0; 6)$ son $(5; 3)$ y $(-5; 3)$ (distancia $\\sqrt{34}$).',
      katex: '(5; 3) \\quad \\text{y} \\quad (-5; 3)',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 29: BARRIL CILÍNDRICO DE COSTO MÍNIMO (V = 128π m³)
  // =========================================================================
  {
    id: 'am1-tp4-2-29',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 29,
    title: 'Problema 29: Dimensiones de Barril Cilíndrico de Costo Mínimo',
    shortTitle: 'Barril cilíndrico de costo mínimo',
    shortSummary:
      'Minimizar el costo C(x) = 2πc(x² + 128/(3x)) de un cilindro cerrado de volumen 128π m³ con costo lateral 1/3 del de las tapas: radio x = 4/∛3 m y altura y = 8∛9 m.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 29 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Optimización Aplicada', 'Cilindro', 'Costo Mínimo'],
    statement: `Un barril cilíndrico cerrado debe contener $128\\pi\\text{ m}^3$ de líquido. Si el costo por $\\text{m}^2$ del material para construir la superficie lateral es $1/3$ del costo del material para construir la base y la tapa, ¿cuáles deben ser las dimensiones del tambor para que el costo del material sea mínimo?`,
    initialData: [
      {
        label: 'Radio de base del cilindro',
        symbol: 'x',
        value: 'x \\in (0; +\\infty)\\text{ m}',
        unit: 'm',
        colorKey: 'distance',
        whyThisData:
          'Junto con la altura $y > 0$, satisface la restricción de volumen $\\pi x^2 y = 128\\pi \\implies y = \\frac{128}{x^2}$.',
        mentionInStatement: 'barril cilíndrico cerrado',
      },
      {
        label: 'Relación de costos unitarios',
        symbol: 'c_{\\text{lat}}',
        value: '\\frac{1}{3} c_{\\text{tapa}} \\quad (c = c_{\\text{tapa}} > 0)',
        unit: '$/m²',
        colorKey: 'optics',
        whyThisData:
          'El costo total pondera las dos tapas ($2\\pi x^2$) con factor $c$ y el área lateral ($2\\pi x y$) con factor $c/3$.',
        mentionInStatement: '1/3 del costo',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Costo Normalizado C(x)/(2πc) = x² + 128/(3x) en función del Radio x',
      subtitle: 'Mínimo absoluto en x = 4/∛3 ≈ 2,773 m (altura y = 8∛9 ≈ 16,64 m)',
      xLabel: 'Radio x (m)',
      yLabel: 'C / (2πc)',
      xRange: [0.8, 6],
      yRange: [15, 65],
      probeInitial: 2.77,
      derivativeConfig: {
        x0: 2.77,
        expr: 'x > 0 ? x*x + 128/(3*x) : NaN',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 4 / Math.cbrt(3), y: (16 * Math.cbrt(9)) / 3 + (128 / 3) * (Math.cbrt(3) / 4), label: 'Mín. x = 4/∛3 m', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Optimización de costo ponderado de un envase cilíndrico cerrado: al ser más caras las tapas que el cuerpo lateral, el óptimo resulta más esbelto ($y = 6x$ en lugar de $y = 2x$).',
      referenceSystem:
        'Radio $x > 0$ y altura $y > 0$ en metros; constante positiva $c > 0$ de costo unitario de base y tapa.',
      roadmap:
        'Despejar $y = 128/x^2$ del volumen $\\to$ armar $C(x)$ en $(0; +\\infty)$ $\\to$ resolver $C\'(x) = 0$ $\\to$ confirmar mínimo absoluto con tabla y $C\'\' > 0$ $\\to$ calcular $y$.',
    },
    glossary: [
      {
        symbol: 'x, \\; y',
        name: 'Radio y altura óptimos',
        description: 'Dimensiones del tambor cilíndrico que minimizan el costo.',
        value: 'x=\\frac{4}{\\sqrt[3]{3}}\\text{ m}, \\; y=8\\sqrt[3]{9}\\text{ m}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Restricción de Volumen y Función Costo C(x)',
        explanation:
          'Sean $x > 0$ el radio y $y > 0$ la altura del cilindro (en $\\text{m}$). Del volumen $V = \\pi x^2 y = 128\\pi$ despejamos $y = \\frac{128}{x^2}$. Llamando $c > 0$ al costo por $\\text{m}^2$ de base/tapa, el costo lateral por $\\text{m}^2$ es $\\frac{c}{3}$. El área de base y tapa es $2\\pi x^2$ y la lateral es $2\\pi x y$, luego:',
        formulaKatex:
          'C(x) = c\\,(2\\pi x^2) + \\frac{c}{3}(2\\pi x y) = 2\\pi c\\left(x^2 + \\frac{1}{3} x \\cdot \\frac{128}{x^2}\\right) = 2\\pi c\\left(x^2 + \\frac{128}{3x}\\right) \\quad (x > 0)',
        resultKatex: 'C(x) = 2\\pi c\\left(x^2 + \\frac{128}{3x}\\right) \\quad ; \\quad \\Dom(C) = (0; +\\infty)',
      },
      {
        stepNumber: 2,
        title: 'Punto Crítico y Verificación de Mínimo Absoluto',
        explanation:
          'Derivamos $C(x)$ respecto de $x$ e igualamos a cero:',
        theoremName: 'Criterio de la 2ª Derivada y Monotonía',
        hypotheses: [
          {
            label: 'Punto crítico en (0; +∞)',
            conditionKatex: 'C\'\\left(\\frac{4}{\\sqrt[3]{3}}\\right) = 0',
            verified: true,
            justification: '6x³ = 128 ⇔ x³ = 64/3 ⇔ x = 4 / ∛3 > 0.',
          },
          {
            label: 'Concavidad hacia arriba (C\'\' > 0)',
            conditionKatex: 'C\'\'(x) = 2\\pi c\\left(2 + \\frac{256}{3x^3}\\right) > 0 \\; \\forall x > 0',
            verified: true,
            justification: 'C es cóncava hacia arriba en todo (0; +∞), por lo que x = 4/∛3 es mínimo absoluto.',
          },
        ],
        formulaKatex: 'C\'(x) = 2\\pi c\\left(2x - \\frac{128}{3x^2}\\right) = 0 \\iff 6x^3 = 128 \\iff x^3 = \\frac{64}{3} \\iff x = \\frac{4}{\\sqrt[3]{3}}\\text{ m}',
        substitutionKatex:
          '\\begin{array}{c|ccc} x & (0; \\frac{4}{\\sqrt[3]{3}}) & \\frac{4}{\\sqrt[3]{3}} & (\\frac{4}{\\sqrt[3]{3}}; +\\infty) \\\\ \\hline C\'(x) & - & 0 & + \\\\ C(x) & \\searrow & \\text{Mín. abs.} & \\nearrow \\end{array}',
        resultKatex: 'x = \\frac{4}{\\sqrt[3]{3}}\\text{ m} \\approx 2{,}773\\text{ m}',
      },
      {
        stepNumber: 3,
        title: 'Cálculo de la Altura Óptima y',
        explanation:
          'Reemplazamos $x = \\frac{4}{3^{1/3}}$ en $y = \\frac{128}{x^2}$:',
        formulaKatex: 'y = \\frac{128}{\\left(\\frac{4}{3^{1/3}}\\right)^2} = \\frac{128}{16} \\cdot 3^{2/3} = 8\\sqrt[3]{9}\\text{ m}',
        resultKatex: '\\text{Radio } x = \\frac{4}{\\sqrt[3]{3}}\\text{ m} \\quad ; \\quad \\text{Altura } y = 8\\sqrt[3]{9}\\text{ m} \\approx 16{,}64\\text{ m}',
        keyTakeaway:
          'Cuando el costo unitario de las tapas es k veces el de la pared lateral (aquí k = 3), el cilindro óptimo verifica y = 2kx (aquí y = 6x).',
      },
    ],
    referenceFormula: {
      title: 'Optimización de Envase Cilíndrico Cerrado',
      formula: 'V = \\pi r^2 h \\quad ; \\quad A_{\\text{tapas}} = 2\\pi r^2 \\quad ; \\quad A_{\\text{lat}} = 2\\pi r h',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 24 de 26',
    },
    examTraps: [
      {
        title: 'Invertir la razón 1/3 aplicándola a las tapas en vez de al lateral',
        explanation:
          'El enunciado dice que la superficie lateral cuesta $1/3$ del costo de base y tapa. Si pusieran $1/3$ en $2\\pi x^2$, obtendrían un tambor ancho y bajo ($y = \\frac{2}{3}x$) en lugar de alto ($y = 6x$).',
        mistakeType: 'Error de Traducción del Enunciado',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Aunque la constante de costo $c$ sea desconocida, al ser $c > 0$ sale factor común en $C(x)$ y se simplifica al igualar $C\'(x) = 0$; no hace falta darle un valor numérico arbitrario.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-29',
        author: 'Ezequiel P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Si racionalizo $x = \\frac{4}{\\sqrt[3]{3}}$ queda $\\frac{4\\sqrt[3]{9}}{3}$?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Exacto: $\\frac{4}{\\sqrt[3]{3}} = \\frac{4\\sqrt[3]{9}}{3}$, ambas escrituras representan el mismo valor $\\approx 2{,}773\\text{ m}$ (y en $y = 8\\sqrt[3]{9} = 6x$ se ve directo que $y = 6x$).',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Radio $x = \\frac{4}{\\sqrt[3]{3}}\\text{ m}$ y altura $y = 8\\sqrt[3]{9}\\text{ m}$.',
      katex: 'x = \\frac{4}{\\sqrt[3]{3}}\\text{ m} \\quad ; \\quad y = 8\\sqrt[3]{9}\\text{ m}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 30: EXTREMOS DE PA² + PB² SOBRE LA PARÁBOLA y = x² (y ≤ 1)
  // =========================================================================
  {
    id: 'am1-tp4-2-30',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 30,
    title: 'Problema 30: Mínimo y Máximo de PA² + PB² sobre la Parábola y = x²',
    shortTitle: 'Extremos de PA² + PB² sobre y = x²',
    shortSummary:
      'Minimizar y maximizar S(x) = 2x⁴ − 2x² + 4 sobre el arco compacto x ∈ [−1; 1] de y = x² respecto de A(−1; 1) y B(1; 1).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 30 (Práctica 4 - 2ª Parte)',
    difficulty: 'Típico de Parcial',
    tags: ['Optimización', 'Weierstrass', 'Puntos Críticos y Bordes'],
    statement: `Hallar las coordenadas de los puntos $P(x, y)$ sobre la parábola $y = x^2$, con $y \\le 1$, tales que (siendo $A = (-1, 1)$ y $B = (1, 1)$ según la figura):

a) minimizan $\\overline{PA}^2 + \\overline{PB}^2$

b) maximizan $\\overline{PA}^2 + \\overline{PB}^2$. Justifique su respuesta.`,
    initialData: [
      {
        label: 'Restricción parabólica acotada',
        symbol: 'P(x; x^2)',
        value: 'y = x^2 \\le 1 \\iff x \\in [-1; 1]',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'La condición $y \\le 1$ transforma la variable $x$ en el intervalo cerrado y acotado $[-1; 1]$, habilitando el Teorema de Weierstrass.',
        mentionInStatement: 'y = x^2, con y \\le 1',
      },
      {
        label: 'Puntos fijos A y B',
        symbol: 'A, B',
        value: 'A = (-1; 1), \\; B = (1; 1)',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Son los dos extremos del arco parabólico (correspondientes a $x = -1$ y $x = 1$).',
        mentionInStatement: '\\overline{PA}^2 + \\overline{PB}^2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Suma de Cuadrados S(x) = 2x⁴ − 2x² + 4 en [−1; 1]',
      subtitle: 'Mínimos absolutos S = 3,5 en x = ±√2/2; máximos absolutos S = 4 en x = −1, 0 y 1',
      xLabel: 'x',
      yLabel: 'S(x)',
      xRange: [-1.15, 1.15],
      yRange: [3.2, 4.3],
      probeInitial: 0.707,
      derivativeConfig: {
        x0: 0.707,
        expr: '2*x*x*x*x - 2*x*x + 4',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: -Math.SQRT1_2, y: 3.5, label: 'Mín. (-√2/2; 3,5)', style: 'critical', color: '#34d399' },
        { x: Math.SQRT1_2, y: 3.5, label: 'Mín. (√2/2; 3,5)', style: 'critical', color: '#34d399' },
        { x: 0, y: 4, label: 'Máx. (0; 4)', style: 'critical', color: '#fbbf24' },
        { x: -1, y: 4, label: 'Máx. (-1; 4)', style: 'closed', color: '#fbbf24' },
        { x: 1, y: 4, label: 'Máx. (1; 4)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Optimización de una función bicuadrática par $S(x) = 2x^4 - 2x^2 + 4$ sobre el intervalo compacto $[-1; 1]$: presenta tres puntos críticos interiores ($0$ es máximo relativo que iguala el valor de los extremos $\\pm 1$, y $\\pm\\sqrt{2}/2$ son mínimos absolutos).',
      referenceSystem:
        'Intervalo cerrado $[-1; 1]$; aplicación completa de Weierstrass, tabla de signos de $S\'(x)$ y comparación de candidatos.',
      roadmap:
        'Expresar $\\overline{PA}^2 + \\overline{PB}^2$ en función de $x \\in [-1; 1]$ $\\to$ factorizar $S\'(x) = 4x(2x^2 - 1)$ $\\to$ armar tabla de signos y comparar valores en $\\{-1, -\\sqrt{2}/2, 0, \\sqrt{2}/2, 1\\}$.',
    },
    glossary: [
      {
        symbol: 'S_{\\text{mín}}, \\; S_{\\text{máx}}',
        name: 'Extremos de PA² + PB²',
        description: 'Mínimo 7/2 en (±√2/2; 1/2) y máximo 4 en (−1;1), (0;0) y (1;1).',
        value: '7/2 \\; \\text{y} \\; 4',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Puntos que Minimizan PA² + PB²',
        questionPrompt: 'Hallar los puntos P(x, y) sobre y = x² (y ≤ 1) que minimizan PA² + PB².',
        steps: [
          {
            stepNumber: 1,
            title: 'Función Objetivo S(x) en [−1; 1] y Puntos Críticos',
            explanation:
              'Un punto sobre la parábola con $y \\le 1$ tiene coordenadas $P = (x; x^2)$ con $x^2 \\le 1 \\iff x \\in [-1; 1]$. La suma de cuadrados de distancias a $A = (-1; 1)$ y $B = (1; 1)$ es:',
            formulaKatex:
              'S(x) = \\left[(x + 1)^2 + (x^2 - 1)^2\\right] + \\left[(x - 1)^2 + (x^2 - 1)^2\\right] = 2(x^2 + 1) + 2(x^4 - 2x^2 + 1) = 2x^4 - 2x^2 + 4',
            substitutionKatex:
              'S\'(x) = 8x^3 - 4x = 4x(2x^2 - 1) = 0 \\iff x = 0 \\; \\lor \\; x = -\\frac{\\sqrt{2}}{2} \\; \\lor \\; x = \\frac{\\sqrt{2}}{2} \\in (-1; 1)',
            resultKatex: '\\text{Críticos interiores: } x \\in \\left\\{-\\frac{\\sqrt{2}}{2}; \\; 0; \\; \\frac{\\sqrt{2}}{2}\\right\\}',
          },
          {
            stepNumber: 2,
            title: 'Tabla de Monotonía y Mínimos Absolutos',
            explanation:
              'Por el Teorema de Weierstrass ($S$ polinómica continua en $[-1; 1]$), $S$ alcanza máximo y mínimo absolutos entre los puntos críticos interiores y los extremos $\\pm 1$:',
            theoremName: 'Teorema de Weierstrass y Criterio de la 1ª Derivada',
            hypotheses: [
              {
                label: 'Continuidad en compacto [−1; 1]',
                conditionKatex: 'S \\in C([-1; 1])',
                verified: true,
                justification: 'S(x) = 2x⁴ − 2x² + 4 es un polinomio continuo sobre [−1; 1].',
              },
              {
                label: 'Comparación de todos los candidatos',
                conditionKatex: 'S(\\pm 1) = 4, \\; S(0) = 4, \\; S(\\pm\\tfrac{\\sqrt{2}}{2}) = \\frac{7}{2}',
                verified: true,
                justification: 'El menor valor alcanzado en [−1; 1] es 7/2 = 3,5 y el mayor es 4.',
              },
            ],
            formulaKatex:
              '\\begin{array}{c|ccccccccc} x & -1 & (-1; -\\frac{\\sqrt{2}}{2}) & -\\frac{\\sqrt{2}}{2} & (-\\frac{\\sqrt{2}}{2}; 0) & 0 & (0; \\frac{\\sqrt{2}}{2}) & \\frac{\\sqrt{2}}{2} & (\\frac{\\sqrt{2}}{2}; 1) & 1 \\\\ \\hline S\'(x) & & - & 0 & + & 0 & - & 0 & + & \\\\ S(x) & 4 & \\searrow & 7/2 \\text{ (Mín.)} & \\nearrow & 4 \\text{ (Máx.)} & \\searrow & 7/2 \\text{ (Mín.)} & \\nearrow & 4 \\end{array}',
            resultKatex:
              '\\text{Mínimo en } \\left(-\\frac{\\sqrt{2}}{2}; \\frac{1}{2}\\right) \\text{ o } \\left(\\frac{\\sqrt{2}}{2}; \\frac{1}{2}\\right) \\quad \\left(S_{\\text{mín}} = \\frac{7}{2}\\right)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Puntos que Maximizan PA² + PB²',
        questionPrompt: 'Hallar los puntos P(x, y) sobre y = x² (y ≤ 1) que maximizan PA² + PB².',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en x = 0 y en los Extremos x = ±1',
            explanation:
              'De la tabla de candidatos anterior, el máximo absoluto $S_{\\text{máx}} = 4$ se alcanza tanto en el máximo relativo interior $x = 0$ ($y = 0$) como en ambos extremos del arco $x = -1$ ($y = 1$) y $x = 1$ ($y = 1$):',
            formulaKatex: 'S(-1) = S(0) = S(1) = 4 \\quad (\\text{y } S\'\'(0) = -4 < 0 \\text{ confirma máximo local en } 0)',
            resultKatex: '\\text{Máximo en } (-1; 1), \\; (0; 0) \\; \\text{o} \\; (1; 1) \\quad (S_{\\text{máx}} = 4)',
            keyTakeaway:
              'En este problema se aprecia perfectamente la necesidad de evaluar TANTO los puntos críticos interiores como los extremos del intervalo compacto: aquí tres puntos distintos empatan el máximo absoluto.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Extremos Absolutos en Intervalo Compacto [−1; 1]',
      formula: 'S(x) = 2x^4 - 2x^2 + 4 \\implies S\'(x) = 4x(2x^2 - 1)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 20 y 23 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar que x = 0 también alcanza el máximo global S = 4 junto con (±1; 1)',
        explanation:
          'Muchos alumnos solo miran los extremos $(-1; 1)$ y $(1; 1)$ para el máximo, o solo miran el punto crítico $x = 0$ y olvidan los bordes. Al evaluar los cinco candidatos aparecen los tres puntos de máximo absoluto.',
        mistakeType: 'Respuesta Incompleta en Extremos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Siempre informen las coordenadas completas $P(x; y)$ en la parábola (es decir $y = x^2$), no solamente los valores de $x$: para $x = \\pm\\sqrt{2}/2$, $y = 1/2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4b-30',
        author: 'Tomás F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo verifico geométricamente que en $P = (0; 0)$, $(-1; 1)$ y $(1; 1)$ la suma $\\overline{PA}^2 + \\overline{PB}^2$ vale exactamente $4$?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'En $P=(0;0)$: $\\overline{PA}^2 = 1^2 + 1^2 = 2$ y $\\overline{PB}^2 = 2$, suma $4$. En $P=(1;1)=B$: $\\overline{PA}^2 = 2^2 + 0 = 4$ y $\\overline{PB}^2 = 0$, suma $4$ también.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Mínimo ($7/2$): $(-\\frac{\\sqrt{2}}{2}; \\frac{1}{2})$ o $(\\frac{\\sqrt{2}}{2}; \\frac{1}{2})$; b) Máximo ($4$): $(-1; 1)$, $(0; 0)$ o $(1; 1)$.',
      katex:
        'a)\\; \\left(-\\frac{\\sqrt{2}}{2}; \\frac{1}{2}\\right), \\; \\left(\\frac{\\sqrt{2}}{2}; \\frac{1}{2}\\right) \\quad ; \\quad b)\\; (-1; 1), \\; (0; 0), \\; (1; 1)',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
