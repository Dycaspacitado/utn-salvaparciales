import { Exercise } from '@/types/exercise';

export const AM1_TP8_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 25: CONDICIÓN NECESARIA, D'ALEMBERT, RAÍZ E INTEGRAL (8 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-25',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 25,
    title: 'Problema 25: Criterios de Convergencia (Condición Necesaria, D\'Alembert, Raíz e Integral)',
    shortTitle: 'Series: D\'Alembert, Raíz, Integral (8 incisos)',
    shortSummary:
      'Discutir la convergencia de ocho series numéricas verificando primero las hipótesis de positividad, continuidad y monotonía de cada criterio.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 25 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Numéricas', 'D\'Alembert', 'Raíz de Cauchy', 'Criterio Integral'],
    statement: `Mediante el uso de condición necesaria o criterios de D'Alembert, de la raíz o de la integral, discutir la convergencia:

a) $\\sum_{n=0}^{\\infty} \\frac{4n + 2}{(\\sqrt{5})^{n+1}}$ \\qquad b) $\\sum_{n=0}^{\\infty} \\left(\\frac{3n}{2n - 5}\\right)^{2n+3}$ \\qquad c) $\\sum_{n=0}^{\\infty} \\frac{n^2}{2n^2 + 3}$ \\qquad d) $\\sum_{n=0}^{\\infty} \\frac{n}{2n^2 + 3}$

e) $\\sum_{n=0}^{\\infty} \\frac{n^4}{e^{2n}}$ \\qquad f) $\\sum_{n=1}^{\\infty} \\left(\\frac{5}{n}\\right)^n$ \\qquad g) $\\sum_{n=1}^{\\infty} \\frac{n!}{3^n - 1}$ \\qquad h) $\\sum_{n=0}^{\\infty} \\frac{(n!)^2}{(2n)!}$`,
    initialData: [
      {
        label: 'Condición necesaria',
        symbol: '\\lim a_n',
        value: '0',
        unit: 'necesaria',
        colorKey: 'force',
        whyThisData:
          'Si $\\lim_{n\\to\\infty} a_n \\neq 0$ (o no existe), la serie diverge de inmediato sin necesidad de otros criterios.',
      },
      {
        label: 'Criterios D\'Alembert / Raíz',
        symbol: 'L',
        value: 'L < 1 \\implies \\text{CV}, \\; L > 1 \\implies \\text{DV}',
        unit: 'a_n > 0',
        colorKey: 'velocity',
        whyThisData:
          'Exigen positividad eventual ($a_n > 0$); si $L = 1$ no deciden y debe recurrirse a otro criterio como el de la integral.',
      },
      {
        label: 'Criterio de la Integral',
        symbol: '\\int_N^{\\infty} f(x)\\,dx',
        value: 'f > 0, \\text{ continua, decreciente}',
        unit: 'equivalencia',
        colorKey: 'distance',
        whyThisData:
          'Permite decidir cuando D\'Alembert y Raíz dan $L = 1$ (inciso d), verificando previamente $f\'(x) < 0$ desde cierto $N$.',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sumas Parciales S_N del Inciso a): ∑ (4n + 2) / (√5)^(n+1)',
      subtitle: 'Términos positivos con razón de D\'Alembert L = 1/√5 < 1: la serie converge rápidamente',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [0, 15],
      yRange: [0, 7],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '(4*n + 2) / pow(sqrt(5), n + 1)',
        nMin: 0,
        nMax: 15,
        initialN: 10,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Clasificación sistemática de series de términos no negativos según la estructura de su término general (potencias $n$-ésimas, factoriales o funciones racionales).',
      referenceSystem:
        'Análisis asintótico cuando $n \\to \\infty$ (descartando finitos términos iniciales negativos si los hubiera, como $n = 0, 1, 2$ en el inciso b).',
      roadmap:
        'Chequear condición necesaria ($\\lim a_n = 0$) $\\to$ verificar hipótesis de $a_n > 0$ $\\to$ aplicar D\'Alembert ante factoriales/exponenciales, Raíz ante potencias en $n$, o Criterio Integral si $L = 1$.',
    },
    glossary: [
      {
        symbol: 'L = 1/\\sqrt{5}',
        name: 'Límite de D\'Alembert (inciso a)',
        description: 'Menor que 1, garantiza convergencia.',
        value: '< 1',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L = 1/4',
        name: 'Límite de D\'Alembert (inciso h)',
        description: 'Cociente factorial (n+1) / (2(2n+1)) → 1/4 < 1.',
        value: '0{,}25',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Serie ∑ (4n + 2) / (√5)^(n+1)',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=0}^∞ (4n + 2) / (√5)^{n+1}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Hipótesis y Criterio de D\'Alembert',
            explanation:
              'Verificamos las hipótesis del Criterio de D\'Alembert y calculamos el límite del cociente de términos consecutivos:',
            theoremName: 'Criterio de D\'Alembert (Cociente)',
            hypotheses: [
              {
                label: 'Términos estrictamente positivos',
                conditionKatex: 'a_n = \\frac{4n + 2}{(\\sqrt{5})^{n+1}} > 0 \\quad \\forall n \\ge 0',
                verified: true,
                justification: 'Numerador 4n + 2 ≥ 2 > 0 y denominador exponencial positivo.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n\\to\\infty} \\frac{4(n + 1) + 2}{4n + 2} \\cdot \\frac{(\\sqrt{5})^{n+1}}{(\\sqrt{5})^{n+2}} = \\lim_{n\\to\\infty} \\frac{4n + 6}{4n + 2}\\cdot\\frac{1}{\\sqrt{5}}',
            resultKatex: 'L = \\frac{1}{\\sqrt{5}} < 1 \\implies \\text{La serie CONVERGE}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Serie ∑ (3n / (2n − 5))^(2n+3)',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=0}^∞ (3n / (2n − 5))^{2n+3}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de la Raíz de Cauchy (para n ≥ 3)',
            explanation:
              'Para $n \\ge 3$ resulta $2n - 5 > 0$, luego $a_n > 0$ eventualmente (los primeros 3 términos finitos no alteran la convergencia). Aplicamos la raíz $n$-ésima:',
            theoremName: 'Criterio de la Raíz de Cauchy',
            hypotheses: [
              {
                label: 'No negatividad eventual',
                conditionKatex: 'a_n = \\left(\\frac{3n}{2n - 5}\\right)^{2n+3} > 0 \\quad \\forall n \\ge 3',
                verified: true,
                justification: 'Para n ≥ 3 tanto 3n como 2n − 5 son estrictamente positivos.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{a_n} = \\lim_{n\\to\\infty} \\left(\\frac{3n}{2n - 5}\\right)^{2 + \\frac{3}{n}} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}',
            resultKatex: 'L = \\frac{9}{4} > 1 \\implies \\text{La serie DIVERGE}',
            didacticNotes: [
              'Además, $\\lim_{n\\to\\infty} a_n = +\\infty \\neq 0$, por lo que también falla directamente la condición necesaria de convergencia.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Serie ∑ n² / (2n² + 3)',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=0}^∞ n² / (2n² + 3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Prueba de Condición Necesaria de Convergencia',
            explanation:
              'Calculamos directamente el límite del término general $a_n$ cuando $n \\to \\infty$:',
            theoremName: 'Condición Necesaria de Convergencia',
            hypotheses: [
              {
                label: 'Existencia del límite cuando n → ∞',
                conditionKatex: '\\lim_{n\\to\\infty} a_n = \\frac{1}{2} \\neq 0',
                verified: true,
                justification: 'Toda serie convergente requiere lim a_n = 0; al ser distinto de cero, diverge inmediatamente.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{n^2}{2n^2 + 3} = \\lim_{n\\to\\infty} \\frac{1}{2 + \\frac{3}{n^2}} = \\frac{1}{2} \\neq 0',
            resultKatex: '\\text{La serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Serie ∑ n / (2n² + 3)',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=0}^∞ n / (2n² + 3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Hipótesis del Criterio de la Integral',
            explanation:
              'Aquí $\\lim a_n = 0$ y D\'Alembert da $1$. Asociamos $f(x) = \\frac{x}{2x^2 + 3}$ en $[2; +\\infty)$ (suprimiendo $n = 0, 1$ sin alterar la convergencia) y verificamos sus tres hipótesis:',
            theoremName: 'Criterio Integral de Cauchy',
            hypotheses: [
              {
                label: 'Positividad y continuidad en [2; +∞)',
                conditionKatex: 'f \\in C([2; +\\infty)) \\; \\land \\; f(x) = \\frac{x}{2x^2 + 3} > 0',
                verified: true,
                justification: 'Denominador 2x² + 3 ≥ 11 > 0 y numerador x ≥ 2 > 0.',
              },
              {
                label: 'Monotonía decreciente en [2; +∞)',
                conditionKatex: 'f\'(x) = \\frac{3 - 2x^2}{(2x^2 + 3)^2} < 0 \\quad \\forall x \\ge 2',
                verified: true,
                justification: 'Para x ≥ 2 vale 2x² ≥ 8 > 3, luego f\'(x) < 0.',
              },
            ],
            formulaKatex: '\\int_2^{+\\infty} \\frac{x}{2x^2 + 3}\\,dx = \\lim_{b\\to+\\infty} \\left[\\frac{1}{4}\\ln(2x^2 + 3)\\right]_2^b = \\lim_{b\\to+\\infty} \\frac{1}{4}\\ln\\left(\\frac{2b^2 + 3}{11}\\right) = +\\infty',
            resultKatex: '\\text{La integral impropia diverge} \\implies \\text{La serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): Serie ∑ n⁴ / e^(2n)',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=0}^∞ n⁴ / e^{2n}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de la Raíz de Cauchy',
            explanation:
              'Como $a_n > 0$ para todo $n \\ge 1$, aplicamos el criterio de la raíz recordando que $\\lim_{n\\to\\infty} \\sqrt[n]{n} = 1$:',
            theoremName: 'Criterio de la Raíz de Cauchy',
            hypotheses: [
              {
                label: 'Términos positivos para n ≥ 1',
                conditionKatex: 'a_n = \\frac{n^4}{e^{2n}} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Numerador y exponencial son positivos desde n = 1.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{\\frac{n^4}{e^{2n}}} = \\lim_{n\\to\\infty} \\frac{(\\sqrt[n]{n})^4}{e^2} = \\frac{1^4}{e^2} = e^{-2}',
            resultKatex: 'L = e^{-2} < 1 \\implies \\text{La serie CONVERGE}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): Serie ∑ (5 / n)^n',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=1}^∞ (5 / n)^n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de la Raíz de Cauchy',
            explanation:
              'Siendo $a_n = (5/n)^n > 0$ para $n \\ge 1$, extraemos la raíz $n$-ésima:',
            theoremName: 'Criterio de la Raíz de Cauchy',
            hypotheses: [
              {
                label: 'Positividad en todo N',
                conditionKatex: 'a_n = \\left(\\frac{5}{n}\\right)^n > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Cociente positivo elevado a potencia entera positiva.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{\\left(\\frac{5}{n}\\right)^n} = \\lim_{n\\to\\infty} \\frac{5}{n} = 0',
            resultKatex: 'L = 0 < 1 \\implies \\text{La serie CONVERGE}',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): Serie ∑ n! / (3^n − 1)',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=1}^∞ n! / (3^n − 1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de D\'Alembert',
            explanation:
              'Dado que $a_n > 0$ para todo $n \\ge 1$ y aparece el factorial $n!$, aplicamos el cociente de D\'Alembert:',
            theoremName: 'Criterio de D\'Alembert (Cociente)',
            hypotheses: [
              {
                label: 'Positividad para n ≥ 1',
                conditionKatex: 'a_n = \\frac{n!}{3^n - 1} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Para n ≥ 1 vale 3^n ≥ 3 > 1, luego denominador positivo.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n\\to\\infty} (n + 1)\\cdot\\frac{3^n - 1}{3^{n+1} - 1} = \\lim_{n\\to\\infty} (n + 1)\\cdot\\frac{1 - 3^{-n}}{3 - 3^{-n}} = +\\infty',
            resultKatex: 'L = +\\infty > 1 \\implies \\text{La serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): Serie ∑ (n!)² / (2n)!',
        questionPrompt: 'Discutir la convergencia de la serie ∑_{n=0}^∞ (n!)² / (2n)!.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de D\'Alembert y Simplificación Factorial',
            explanation:
              'Con $a_n > 0$ para todo $n \\ge 0$, simplificamos $(2n + 2)! = (2n + 2)(2n + 1)(2n)!$:',
            theoremName: 'Criterio de D\'Alembert (Cociente)',
            hypotheses: [
              {
                label: 'Positividad para n ≥ 0',
                conditionKatex: 'a_n = \\frac{(n!)^2}{(2n)!} > 0 \\quad \\forall n \\ge 0',
                verified: true,
                justification: 'Factoriales estrictamente positivos (0! = 1).',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n\\to\\infty} \\frac{((n+1)!)^2}{(2n+2)!}\\cdot\\frac{(2n)!}{(n!)^2} = \\lim_{n\\to\\infty} \\frac{(n+1)^2}{(2n+2)(2n+1)} = \\lim_{n\\to\\infty} \\frac{n + 1}{2(2n + 1)}',
            resultKatex: 'L = \\frac{1}{4} < 1 \\implies \\text{La serie CONVERGE}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterios de D\'Alembert, Raíz de Cauchy e Integral',
      formula: 'L = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} \\; \\lor \\; L = \\lim_{n\\to\\infty} \\sqrt[n]{a_n} \\implies (L < 1 \\text{ CV}, \\; L > 1 \\text{ DV})',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 16',
    },
    examTraps: [
      {
        title: 'Aplicar Criterio de la Integral sin verificar decrecimiento',
        explanation:
          'En el inciso d), $f(x) = \\frac{x}{2x^2 + 3}$ crece en $[0; \\sqrt{3/2}]$ y recién decrece para $x \\ge 2$; por eso la integral impropia debe plantearse desde $x = 2$ (suprimiendo $n = 0, 1$).',
        mistakeType: 'Falta de Hipótesis de Monotonía',
      },
      {
        title: 'Simplificar mal (2n + 2)! como (2n + 2)(2n)!',
        explanation:
          'Al pasar de $n$ a $n + 1$, $2(n + 1) = 2n + 2$, por lo que faltan DOS factores consecutivos al expandir $(2n + 2)! = (2n + 2)(2n + 1)(2n)!$.',
        mistakeType: 'Error Factorial en (2n)!',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Antes de lanzarte a derivar o calcular cocientes, mirá primero $\\lim a_n$: en el inciso c) se resuelve en un renglón porque $n^2/(2n^2+3) \\to 1/2 \\neq 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-25',
        author: 'Nadia G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso d) también podía usar comparación en el límite con 1/n?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, $\\lim \\frac{n/(2n^2+3)}{1/n} = \\frac{1}{2} \\in (0; +\\infty)$ también prueba divergencia al instante; aquí usamos el Criterio de la Integral porque el enunciado pide expresamente alguno de esos cuatro métodos.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Converge; b) Diverge; c) Diverge; d) Diverge; e) Converge; f) Converge; g) Diverge; h) Converge.',
      katex:
        '\\text{Convergen: a, e, f, h} \\qquad ; \\qquad \\text{Divergen: b, c, d, g}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: DISCUTIR CONVERGENCIA EMPLEANDO MÉTODOS APROPIADOS (9 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-26',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 26,
    title: 'Problema 26: Elección del Criterio Apropiado en Series Numéricas (9 Incisos)',
    shortTitle: 'Elección de criterio en 9 series numéricas',
    shortSummary:
      'Seleccionar telescópica, comparación directa y en el límite, criterio integral, raíz de Cauchy o D\'Alembert para discutir nueve series.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 26 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Numéricas', 'Comparación', 'Telescópica', 'Raíz de Cauchy', 'D\'Alembert'],
    statement: `Discutir la convergencia de las series, empleando los métodos apropiados. Justificar:

a) $\\sum_{n=1}^{\\infty} \\frac{12}{n(n+1)}$ \\qquad b) $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n}}{n + 1}$ \\qquad c) $\\sum_{n=1}^{\\infty} \\frac{2n - 1}{n^2 + 2}$

d) $\\sum_{n=2}^{\\infty} \\frac{1}{\\ln n}$ \\qquad e) $\\sum_{n=1}^{\\infty} \\frac{\\ln n}{n}$ \\qquad f) $\\sum_{n=1}^{\\infty} 2^{-n + (-1)^n}$

g) $\\sum_{n=1}^{\\infty} \\left(\\frac{n - 1}{n}\\right)^{n^2}$ \\qquad h) $\\sum_{n=1}^{\\infty} \\frac{3n - 1}{n^2(5n - 1)}$ \\qquad i) $\\sum_{n=1}^{\\infty} \\frac{(n + 3)!}{3!\\,n!\\,3^n}$`,
    initialData: [
      {
        label: 'Series p de referencia',
        symbol: '\\sum \\frac{1}{n^p}',
        value: 'p > 1 \\text{ CV}, \\; p \\le 1 \\text{ DV}',
        unit: 'patrón',
        colorKey: 'velocity',
        whyThisData:
          'Permiten resolver los incisos b), c), d), e) y h) mediante comparación directa o en el límite.',
      },
      {
        label: 'Límite notable de e⁻¹',
        symbol: '(1 - 1/n)^n',
        value: 'e^{-1}',
        unit: '< 1',
        colorKey: 'distance',
        whyThisData:
          'Decide inmediatamente el inciso g) al aplicar el criterio de la raíz de Cauchy sobre exponente $n^2$.',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sumas Parciales S_N del Inciso a): Telescópica ∑ 12/(n(n+1)) → 12',
      subtitle: 'S_N = 12·(1 − 1/(N+1)) converge monótonamente hacia la suma exacta S = 12',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 20],
      yRange: [0, 13.5],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '12 / (n * (n + 1))',
        nMin: 1,
        nMax: 20,
        initialN: 12,
        limitL: 12,
      },
    },
    strategy: {
      phenomenon:
        'Selección óptima del criterio de convergencia según la forma algebraica de cada serie de términos no negativos.',
      referenceSystem:
        'Comparación asintótica contra series $p$ ($p = 1/2, 1, 2$), telescópicas o geométricas; raíz de Cauchy en potencias $n^2$ o con $(-1)^n$; D\'Alembert en factoriales.',
      roadmap:
        'Identificar término dominante en cocientes racionales/irracionales $\\to$ verificar hipótesis ($a_n > 0$, $b_n > 0$) $\\to$ ejecutar el criterio elegido y concluir.',
    },
    glossary: [
      {
        symbol: 'S = 12',
        name: 'Suma telescópica (inciso a)',
        description: 'Valor exacto de lim 12(1 − 1/(N+1)).',
        value: '12',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Serie ∑ 12 / (n(n + 1))',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ 12 / (n(n + 1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición Telescópica (y Suma Parcial)',
            explanation:
              'Verificando $a_n > 0$ y descomponiendo en fracciones simples $\\frac{1}{n(n+1)} = \\frac{1}{n} - \\frac{1}{n+1}$, calculamos la $N$-ésima suma parcial:',
            theoremName: 'Serie Telescópica (Definición de Convergencia)',
            hypotheses: [
              {
                label: 'Positividad y estructura telescópica',
                conditionKatex: 'a_n = 12\\left(\\frac{1}{n} - \\frac{1}{n+1}\\right) > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Cada término se cancela en cascada al sumar hasta N.',
              },
            ],
            formulaKatex: 'S_N = 12\\sum_{n=1}^N \\left(\\frac{1}{n} - \\frac{1}{n+1}\\right) = 12\\left(1 - \\frac{1}{N+1}\\right) \\xrightarrow{N\\to\\infty} 12',
            resultKatex: '\\text{La serie CONVERGE (y su suma es } S = 12\\text{)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Serie ∑ √n / (n + 1)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ √n / (n + 1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación en el Límite con ∑ 1 / √n',
            explanation:
              'Como $\\frac{\\sqrt{n}}{n + 1} \\sim \\frac{1}{\\sqrt{n}} = \\frac{1}{n^{1/2}}$, comparamos con la $p$-serie divergente $b_n = \\frac{1}{\\sqrt{n}}$ ($p = \\frac{1}{2} \\le 1$):',
            theoremName: 'Criterio de Comparación en el Límite',
            hypotheses: [
              {
                label: 'Positividad de ambas series',
                conditionKatex: 'a_n = \\frac{\\sqrt{n}}{n + 1} > 0 \\; \\land \\; b_n = \\frac{1}{\\sqrt{n}} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Términos positivos para todo n ≥ 1.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{\\sqrt{n}}{n + 1}\\cdot\\sqrt{n} = \\lim_{n\\to\\infty} \\frac{n}{n + 1} = 1 \\in (0; +\\infty)',
            resultKatex: '\\text{Como } \\sum \\frac{1}{n^{1/2}} \\text{ diverge } (p = \\frac{1}{2} \\le 1), \\; \\text{la serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Serie ∑ (2n − 1) / (n² + 2)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ (2n − 1) / (n² + 2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación en el Límite con la Serie Armónica ∑ 1/n',
            explanation:
              'Para $n \\ge 1$, $a_n > 0$. Comparamos con $b_n = \\frac{1}{n}$ (armónica divergente, $p = 1$):',
            theoremName: 'Criterio de Comparación en el Límite',
            hypotheses: [
              {
                label: 'Términos positivos',
                conditionKatex: 'a_n = \\frac{2n - 1}{n^2 + 2} > 0 \\; \\land \\; b_n = \\frac{1}{n} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Para n ≥ 1 vale 2n − 1 ≥ 1 > 0.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{2n^2 - n}{n^2 + 2} = 2 \\in (0; +\\infty)',
            resultKatex: '\\text{Como } \\sum \\frac{1}{n} \\text{ diverge, la serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Serie ∑ 1 / ln(n) (n ≥ 2)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=2}^∞ 1 / ln(n).',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación Directa con la Serie Armónica',
            explanation:
              'Sabemos que $\\ln x < x$ para todo $x > 0$ (pues $e^x > x$). Por lo tanto, para $n \\ge 2$ vale $0 < \\ln n < n$, de donde invertimos las desigualdades:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Positividad y cota inferior divergente',
                conditionKatex: '0 < \\frac{1}{n} < \\frac{1}{\\ln n} \\quad \\forall n \\ge 2',
                verified: true,
                justification: '0 < ln n < n para todo n ≥ 2.',
              },
            ],
            formulaKatex: '\\sum_{n=2}^{\\infty} \\frac{1}{n} \\text{ diverge} \\quad \\land \\quad \\frac{1}{\\ln n} > \\frac{1}{n} > 0',
            resultKatex: '\\text{Por comparación directa, la serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): Serie ∑ ln(n) / n',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ ln(n) / n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación Directa desde n ≥ 3 (o Criterio Integral)',
            explanation:
              'Para $n \\ge 3$ se cumple $\\ln n > \\ln e = 1$, por lo cual $\\frac{\\ln n}{n} > \\frac{1}{n} > 0$:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Cota inferior para n ≥ 3',
                conditionKatex: '0 < \\frac{1}{n} < \\frac{\\ln n}{n} \\quad \\forall n \\ge 3',
                verified: true,
                justification: 'Como 3 > e ≈ 2,718, ln(n) > 1 para todo n ≥ 3.',
              },
            ],
            formulaKatex: '\\sum_{n=3}^{\\infty} \\frac{1}{n} \\text{ diverge} \\implies \\sum_{n=3}^{\\infty} \\frac{\\ln n}{n} \\text{ diverge}',
            resultKatex: '\\text{La serie DIVERGE}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): Serie ∑ 2^(−n + (−1)^n)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ 2^{−n + (−1)^n}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación Directa con Serie Geométrica (y Raíz de Cauchy)',
            explanation:
              'Como $(-1)^n \\le 1$ para todo $n \\ge 1$, resulta $0 < 2^{-n + (-1)^n} \\le 2^1 \\cdot 2^{-n} = 2\\left(\\frac{1}{2}\\right)^n$:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Acotación superior por geométrica convergente',
                conditionKatex: '0 < 2^{-n + (-1)^n} \\le 2\\left(\\frac{1}{2}\\right)^n \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'El exponente (−1)^n nunca supera 1.',
              },
            ],
            formulaKatex: '\\sum_{n=1}^{\\infty} 2\\left(\\frac{1}{2}\\right)^n \\text{ converge } \\left(|q| = \\frac{1}{2} < 1\\right)',
            resultKatex: '\\text{Por comparación directa, la serie CONVERGE}',
            didacticNotes: [
              'Alternativamente, por Raíz de Cauchy: $\\lim_{n\\to\\infty} \\sqrt[n]{a_n} = \\lim_{n\\to\\infty} 2^{-1 + \\frac{(-1)^n}{n}} = 2^{-1} = \\frac{1}{2} < 1$.',
            ],
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): Serie ∑ ((n − 1) / n)^(n²)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ ((n − 1) / n)^{n²}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de la Raíz de Cauchy',
            explanation:
              'Para todo $n \\ge 1$ es $a_n \\ge 0$ ($a_1 = 0$, $a_n > 0$ si $n \\ge 2$). Aplicamos la raíz $n$-ésima:',
            theoremName: 'Criterio de la Raíz de Cauchy',
            hypotheses: [
              {
                label: 'No negatividad',
                conditionKatex: 'a_n = \\left(\\frac{n - 1}{n}\\right)^{n^2} \\ge 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Base no negativa para todo entero positivo n.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{a_n} = \\lim_{n\\to\\infty} \\left(\\frac{n - 1}{n}\\right)^n = \\lim_{n\\to\\infty} \\left(1 - \\frac{1}{n}\\right)^n = e^{-1}',
            resultKatex: 'L = \\frac{1}{e} < 1 \\implies \\text{La serie CONVERGE}',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): Serie ∑ (3n − 1) / (n²(5n − 1))',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ (3n − 1) / (n²(5n − 1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación en el Límite con ∑ 1 / n²',
            explanation:
              'Dado que el denominador es de grado $3$ y el numerador de grado $1$, la razón asintótica es del orden de $1/n^2$. Comparamos con $b_n = \\frac{1}{n^2}$ ($p = 2 > 1$, convergente):',
            theoremName: 'Criterio de Comparación en el Límite',
            hypotheses: [
              {
                label: 'Positividad para n ≥ 1',
                conditionKatex: 'a_n = \\frac{3n - 1}{n^2(5n - 1)} > 0 \\; \\land \\; b_n = \\frac{1}{n^2} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Para n ≥ 1 vale 3n − 1 ≥ 2 > 0 y 5n − 1 ≥ 4 > 0.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{3n - 1}{5n - 1} = \\frac{3}{5} \\in (0; +\\infty)',
            resultKatex: '\\text{Como } \\sum \\frac{1}{n^2} \\text{ converge } (p = 2 > 1), \\; \\text{la serie CONVERGE}',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i): Serie ∑ (n + 3)! / (3! n! 3^n)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ (n + 3)! / (3! n! 3^n).',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de D\'Alembert',
            explanation:
              'Con términos estrictamente positivos $a_n > 0$ y factoriales, aplicamos D\'Alembert:',
            theoremName: 'Criterio de D\'Alembert (Cociente)',
            hypotheses: [
              {
                label: 'Positividad en todo N',
                conditionKatex: 'a_n = \\frac{(n + 3)!}{3!\\,n!\\,3^n} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Producto y cociente de factoriales y exponenciales positivas.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n\\to\\infty} \\frac{(n + 4)!}{3!\\,(n + 1)!\\,3^{n+1}}\\cdot\\frac{3!\\,n!\\,3^n}{(n + 3)!} = \\lim_{n\\to\\infty} \\frac{n + 4}{3(n + 1)}',
            resultKatex: 'L = \\frac{1}{3} < 1 \\implies \\text{La serie CONVERGE}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Comparación en el Límite con Series p',
      formula: 'a_n, b_n > 0, \\; \\lim_{n\\to\\infty} \\frac{a_n}{b_n} = L \\in (0; +\\infty) \\implies \\sum a_n \\text{ y } \\sum b_n \\text{ tienen igual carácter}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 16',
    },
    examTraps: [
      {
        title: 'Usar D\'Alembert en el inciso f) con (−1)^n',
        explanation:
          'En $2^{-n + (-1)^n}$, el cociente $\\frac{a_{n+1}}{a_n} = 2^{-1 + (-1)^{n+1} - (-1)^n}$ oscila entre $2^1 = 2$ y $2^{-3} = 1/8$, luego $\\nexists \\lim a_{n+1}/a_n$ y D\'Alembert NO decide. En cambio, comparación directa o Raíz de Cauchy deciden enseguida.',
        mistakeType: 'Criterio Inaplicable por Oscilación',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para cocientes algebraicos como b), c) o h), compará mentalmente grados de numerador y denominador: la diferencia de grados te da directamente el exponente $p$ de la serie $p$ patrón.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-26',
        author: 'Bruno P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En el inciso a) también sirve comparar con 1/n² si no se pide la suma?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, $\\frac{12}{n(n+1)} < \\frac{12}{n^2}$ prueba convergencia al instante, aunque la descomposición telescópica además te entrega el valor exacto de la suma ($12$).',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Convergen: a), f), g), h), i). Divergen: b), c), d), e).',
      katex: '\\text{Convergen: a, f, g, h, i} \\qquad ; \\qquad \\text{Divergen: b, c, d, e}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: CONVERGENCIA SEGÚN PARÁMETRO a > 0 (2 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-27',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 27,
    title: 'Problema 27: Convergencia Paramétrica para Todo a > 0',
    shortTitle: 'Discusión según parámetro a > 0',
    shortSummary:
      'Aplicar D\'Alembert en función de a > 0 y analizar por separado el caso frontera L = 1 (a = e en el inciso a y a = 2 en el inciso b).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 27 (Práctica 8)',
    difficulty: 'Avanzado',
    tags: ['Series Numéricas', 'Parámetro', 'D\'Alembert', 'Análisis de Frontera'],
    statement: `Discutir la convergencia para todo $a > 0$:

a) $\\sum_{n=1}^{\\infty} \\frac{a^n \\cdot n!}{n^n}$ \\qquad \\qquad b) $\\sum_{n=1}^{\\infty} \\frac{a^n}{n \\cdot 2^n}$`,
    initialData: [
      {
        label: 'Restricción del parámetro',
        symbol: 'a',
        value: 'a > 0',
        unit: 'parámetro real',
        colorKey: 'velocity',
        whyThisData:
          'Garantiza que todos los términos generales de ambas series sean estrictamente positivos para aplicar D\'Alembert.',
        mentionInStatement: 'para todo a > 0',
      },
      {
        label: 'Límite notable de frontera',
        symbol: '(1 + 1/n)^n',
        value: 'e',
        unit: 'creciente a e',
        colorKey: 'force',
        whyThisData:
          'Permite decidir el borde crítico $a = e$ en el inciso a) usando $(1 + 1/n)^n < e$.',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Inciso b): ∑ a^n / (n · 2^n) — Umbral Crítico en a = 2',
      subtitle: 'Deslizá a: para a < 2 converge; en a = 2 se convierte en la serie armónica ∑ 1/n y diverge',
      xLabel: 'n',
      yLabel: 'u_n / S_n',
      xRange: [1, 16],
      yRange: [0, 5],
      constantCConfig: {
        min: 0.5,
        max: 2.5,
        step: 0.25,
        initial: 1,
        label: 'Parámetro a > 0',
      },
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(C, n) / (n * pow(2, n))',
        nMin: 1,
        nMax: 16,
        initialN: 12,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Análisis paramétrico de series positivas: D\'Alembert separa las regiones $L(a) < 1$ y $L(a) > 1$, dejando un valor frontera donde $L(a) = 1$ que requiere estudio independiente.',
      referenceSystem:
        'Semieje $a \\in (0; +\\infty)$ dividido en $L(a) < 1$, $L(a) = 1$ y $L(a) > 1$.',
      roadmap:
        'Verificar $u_n > 0$ $\\to$ calcular $L(a) = \\lim u_{n+1}/u_n$ $\\to$ resolver $L(a) < 1$ y $L(a) > 1$ $\\to$ sustituir el valor crítico $L(a) = 1$ en la serie original.',
    },
    glossary: [
      {
        symbol: 'a = e',
        name: 'Frontera inciso a)',
        description: 'Valor donde L = a/e = 1; al ser u_{n+1}/u_n > 1 falla la condición necesaria.',
        value: '\\approx 2{,}718',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a = 2',
        name: 'Frontera inciso b)',
        description: 'Valor donde la serie se reduce a la serie armónica ∑ 1/n (divergente).',
        value: '2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Serie ∑ (a^n · n!) / n^n',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ (a^n · n!) / n^n para a > 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de D\'Alembert en Función de a > 0',
            explanation:
              'Al ser $a > 0$, todos los términos $u_n = \\frac{a^n n!}{n^n}$ son estrictamente positivos. Aplicamos D\'Alembert:',
            theoremName: 'Criterio de D\'Alembert (Cociente)',
            hypotheses: [
              {
                label: 'Positividad para todo a > 0',
                conditionKatex: 'u_n = \\frac{a^n n!}{n^n} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Factores a^n > 0, n! > 0 y n^n > 0.',
              },
            ],
            formulaKatex: '\\frac{u_{n+1}}{u_n} = \\frac{a^{n+1}(n + 1)!}{(n + 1)^{n+1}}\\cdot\\frac{n^n}{a^n n!} = a\\,\\frac{(n + 1)n^n}{(n + 1)^{n+1}} = \\frac{a}{\\left(1 + \\frac{1}{n}\\right)^n}',
            resultKatex: 'L(a) = \\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} = \\frac{a}{e}',
          },
          {
            stepNumber: 2,
            title: 'Clasificación de Intervalos y Estudio del Caso a = e',
            explanation:
              'Por el criterio de D\'Alembert: si $0 < a < e$ vale $L = \\frac{a}{e} < 1$ (converge); si $a > e$ vale $L = \\frac{a}{e} > 1$ (diverge). En el caso límite $a = e$ ($L = 1$, donde D\'Alembert no decide), recordamos que la sucesión $\\left(1 + \\frac{1}{n}\\right)^n$ es estrictamente creciente hacia $e$, luego $\\left(1 + \\frac{1}{n}\\right)^n < e$ para todo $n \\ge 1$:',
            formulaKatex: '\\text{Si } a = e: \\quad \\frac{u_{n+1}}{u_n} = \\frac{e}{\\left(1 + \\frac{1}{n}\\right)^n} > 1 \\implies u_{n+1} > u_n \\ge u_1 = e > 0',
            resultKatex: '\\text{Si } a = e: \\; \\lim_{n\\to\\infty} u_n > 0 \\neq 0 \\implies \\text{DIVERGE}; \\quad \\therefore \\text{CV } \\iff 0 < a < e',
            didacticNotes: [
              'La guía oficial de respuestas explicita $a < e$ convergente y $a > e$ divergente; el análisis fino del borde $a = e$ confirma además que allí también diverge por falla de condición necesaria.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Serie ∑ a^n / (n · 2^n)',
        questionPrompt: 'Discutir la convergencia de ∑_{n=1}^∞ a^n / (n · 2^n) para a > 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de D\'Alembert',
            explanation:
              'Con $u_n = \\frac{a^n}{n\\cdot 2^n} > 0$ para todo $a > 0$, calculamos el límite del cociente:',
            theoremName: 'Criterio de D\'Alembert (Cociente)',
            hypotheses: [
              {
                label: 'Positividad en N',
                conditionKatex: 'u_n = \\frac{a^n}{n\\cdot 2^n} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Numerador a^n > 0 y denominador n·2^n > 0.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} = \\lim_{n\\to\\infty} \\frac{a^{n+1}}{(n + 1)2^{n+1}}\\cdot\\frac{n\\cdot 2^n}{a^n} = \\frac{a}{2}\\lim_{n\\to\\infty}\\frac{n}{n + 1} = \\frac{a}{2}',
            resultKatex: '0 < a < 2 \\implies \\text{CONVERGE}; \\qquad a > 2 \\implies \\text{DIVERGE}',
          },
          {
            stepNumber: 2,
            title: 'Análisis del Caso Frontera a = 2',
            explanation:
              'Cuando $a = 2$ ($L = 1$), sustituimos directamente en la serie original:',
            formulaKatex: '\\sum_{n=1}^{\\infty} \\frac{2^n}{n\\cdot 2^n} = \\sum_{n=1}^{\\infty} \\frac{1}{n} \\quad (\\text{serie armónica, } p = 1)',
            resultKatex: '\\text{Para } a = 2 \\text{ DIVERGE} \\implies \\text{CV si } 0 < a < 2, \\; \\text{DV si } a \\ge 2',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Discusión Paramétrica con D\'Alembert y Estudio de Frontera',
      formula: 'L(a) = 1 \\implies \\text{sustituir el valor crítico } a \\text{ en } \\sum u_n \\text{ (D\'Alembert no decide)}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 16',
    },
    examTraps: [
      {
        title: 'Dejar sin analizar el valor donde L(a) = 1',
        explanation:
          'Cuando D\'Alembert arroja $L = 1$ (en $a = e$ o $a = 2$), el criterio es inconcluyente: omitir el reemplazo en la serie original deja incompleto el intervalo de convergencia.',
        mistakeType: 'Omisión de Frontera L = 1',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para analizar $a = e$ en $\\sum \\frac{a^n n!}{n^n}$, recordá la desigualdad del Apéndice II: $\\left(1 + \\frac{1}{n}\\right)^n$ crece estrictamente hacia $e$, por lo que es menor que $e$ y el término general $u_n$ resulta creciente desde $e$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-27',
        author: 'Marcos R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo justificar sin Apéndice II que (1 + 1/n)^n < e?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Aplicando logaritmos: $\\ln(1 + 1/n) < 1/n$ (pues $\\ln(1+x) < x$ para $x > 0$ por Lagrange en $[1; 1+1/n]$), multiplicando por $n$ queda $n\\ln(1 + 1/n) < 1 \\implies (1 + 1/n)^n < e$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Converge si $0 < a < e$ y diverge si $a \\ge e$; b) Converge si $0 < a < 2$ y diverge si $a \\ge 2$.',
      katex:
        '\\text{a) } 0 < a < e \\text{ CV}, \\; a \\ge e \\text{ DV} \\qquad ; \\qquad \\text{b) } 0 < a < 2 \\text{ CV}, \\; a \\ge 2 \\text{ DV}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: SERIE CON SUBSUCESIONES PAR/IMPAR: D'ALEMBERT FALLA, RAÍZ CONVERGE
  // =========================================================================
  {
    id: 'am1-tp8-28',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 28,
    title: 'Problema 28: Comparación de Potencia entre D\'Alembert y Raíz de Cauchy',
    shortTitle: 'Serie alternada por paridad: falla D\'Alembert, decide Raíz',
    shortSummary:
      'Mostrar que el cociente u_{n+1}/u_n oscila entre 5 y 1/7 (sin límite), mientras la raíz n-ésima converge a √(5/7) < 1 en ambas subsucesiones.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 28 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Numéricas', 'D\'Alembert vs Raíz', 'Subsucesiones', 'Oscilación de Cocientes'],
    statement: `Sea $\\sum_{n=1}^{\\infty} u_n$ tal que $u_{2k} = \\left(\\frac{5}{7}\\right)^k$; $u_{2k+1} = 5\\left(\\frac{5}{7}\\right)^k$

a) Verificar que D'Alembert no se puede aplicar.

b) Aplicar el criterio de la raíz y decidir si converge o no.`,
    initialData: [
      {
        label: 'Términos de índice par',
        symbol: 'u_{2k}',
        value: '\\left(\\frac{5}{7}\\right)^k',
        unit: 'n = 2k',
        colorKey: 'velocity',
        whyThisData:
          'Permite calcular tanto la razón hacia $u_{2k+1}$ como la subsucesión par de $\\sqrt[n]{u_n}$.',
        mentionInStatement: 'u_{2k} = (5/7)^k',
      },
      {
        label: 'Términos de índice impar',
        symbol: 'u_{2k+1}',
        value: '5\\left(\\frac{5}{7}\\right)^k',
        unit: 'n = 2k + 1',
        colorKey: 'force',
        whyThisData:
          'El factor $5$ rompe la existencia del límite de $u_{n+1}/u_n$, pero al extraer raíz $(2k+1)$-ésima cumple $5^{1/(2k+1)} \\to 1$.',
        mentionInStatement: 'u_{2k+1} = 5(5/7)^k',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Términos Escalón por Paridad u_n y Sumas Parciales S_N',
      subtitle: 'Aunque u_{2k+1}/u_{2k} = 5 y u_{2k+2}/u_{2k+1} = 1/7 oscilan, √[n]{u_n} → √(5/7) ≈ 0,845 < 1 y S_N converge',
      xLabel: 'n',
      yLabel: 'u_n / S_n',
      xRange: [1, 20],
      yRange: [0, 22],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '0.5*(1 + pow(-1, n))*pow(5/7, n/2) + 0.5*(1 - pow(-1, n))*5*pow(5/7, (n - 1)/2)',
        nMin: 1,
        nMax: 20,
        initialN: 12,
        limitL: 21,
      },
    },
    strategy: {
      phenomenon:
        'Ejemplo clásico que demuestra que el Criterio de la Raíz de Cauchy es estrictamente más fuerte que el de D\'Alembert: el cociente consecutivo no converge, pero la raíz $n$-ésima sí.',
      referenceSystem:
        'Descomposición de $\\N$ en las dos subsucesiones complementarias de índices pares ($n = 2k$) e impares ($n = 2k + 1$).',
      roadmap:
        'Evaluar $u_{2k+1}/u_{2k}$ y $u_{2k+2}/u_{2k+1}$ para probar no existencia de límite $\\to$ evaluar $\\sqrt[2k]{u_{2k}}$ y $\\sqrt[2k+1]{u_{2k+1}}$ y verificar límite común $\\sqrt{5/7} < 1$.',
    },
    glossary: [
      {
        symbol: '\\sqrt{5/7}',
        name: 'Límite de la raíz n-ésima',
        description: 'Valor ≈ 0,845 < 1 común a índices pares e impares.',
        value: '\\approx 0{,}845 < 1',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Inaplicabilidad del Criterio de D\'Alembert',
        questionPrompt: 'Verificar que D\'Alembert no se puede aplicar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Divergencia por Oscilación de las Subsucesiones del Cociente',
            explanation:
              'Calculamos la razón $\\frac{u_{n+1}}{u_n}$ separando según si $n$ es par ($n = 2k$) o impar ($n = 2k + 1$):',
            formulaKatex: '\\frac{u_{2k+1}}{u_{2k}} = \\frac{5\\left(\\frac{5}{7}\\right)^k}{\\left(\\frac{5}{7}\\right)^k} = 5; \\qquad \\frac{u_{2k+2}}{u_{2k+1}} = \\frac{\\left(\\frac{5}{7}\\right)^{k+1}}{5\\left(\\frac{5}{7}\\right)^k} = \\frac{1}{5}\\cdot\\frac{5}{7} = \\frac{1}{7}',
            resultKatex: '\\lim_{k\\to\\infty} \\frac{u_{2k+1}}{u_{2k}} = 5 \\neq \\frac{1}{7} = \\lim_{k\\to\\infty} \\frac{u_{2k+2}}{u_{2k+1}} \\implies \\nexists \\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n}',
            keyTakeaway:
              'Al no existir el límite del cociente de D\'Alembert, dicho criterio no puede aplicarse (tampoco puede afirmarse convergencia ni divergencia por los valores $5$ y $1/7$ por separado).',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Convergencia por el Criterio de la Raíz de Cauchy',
        questionPrompt: 'Aplicar el criterio de la raíz y decidir si converge o no.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Positividad y Límite por Subsucesiones',
            explanation:
              'Comprobamos la hipótesis $u_n > 0$ y calculamos el límite de $\\sqrt[n]{u_n}$ en las dos subsucesiones complementarias que cubren $\\N$:',
            theoremName: 'Criterio de la Raíz de Cauchy',
            hypotheses: [
              {
                label: 'Positividad en índices pares e impares',
                conditionKatex: 'u_n > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: '(5/7)^k > 0 y 5(5/7)^k > 0 para todo k ≥ 0.',
              },
              {
                label: 'Coincidencia de subsucesiones par e impar',
                conditionKatex: '\\lim_{k\\to\\infty} \\sqrt[2k]{u_{2k}} = \\lim_{k\\to\\infty} \\sqrt[2k+1]{u_{2k+1}} = \\sqrt{\\frac{5}{7}}',
                verified: true,
                justification: 'Cuando las subsucesiones par e impar tienen igual límite, toda la sucesión converge a ese valor.',
              },
            ],
            formulaKatex: '\\sqrt[2k]{u_{2k}} = \\left(\\frac{5}{7}\\right)^{\\frac{k}{2k}} = \\sqrt{\\frac{5}{7}}; \\qquad \\sqrt[2k+1]{u_{2k+1}} = 5^{\\frac{1}{2k+1}}\\left(\\frac{5}{7}\\right)^{\\frac{k}{2k+1}} \\xrightarrow{k\\to\\infty} 1\\cdot\\left(\\frac{5}{7}\\right)^{1/2} = \\sqrt{\\frac{5}{7}}',
            resultKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{u_n} = \\sqrt{\\frac{5}{7}} < 1 \\implies \\text{La serie CONVERGE}',
            didacticNotes: [
              'De hecho, separando pares e impares puede comprobarse que la suma exacta es $\\sum_{k=1}^\\infty (5/7)^k + \\sum_{k=0}^\\infty 5(5/7)^k = \\frac{5/7}{2/7} + \\frac{5}{2/7} = \\frac{5}{2} + \\frac{35}{2} = 20$ (o $21$ si incluye $u_0$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Jerarquía entre D\'Alembert y Raíz de Cauchy',
      formula: '\\exists \\lim \\frac{u_{n+1}}{u_n} = L \\implies \\lim \\sqrt[n]{u_n} = L \\quad (\\text{pero no al revés})',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 13 de 16',
    },
    examTraps: [
      {
        title: 'Concluir que la serie diverge porque u_{2k+1}/u_{2k} = 5 > 1',
        explanation:
          'D\'Alembert solo concluye divergencia cuando $\\lim_{n\\to\\infty} u_{n+1}/u_n > 1$ (o cuando $u_{n+1}/u_n > 1$ para todo $n$ grande), no cuando una sola subsucesión supera a $1$ mientras la otra vale $1/7$.',
        mistakeType: 'Uso Incorrecto de Subsucesión en D\'Alembert',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para probar que una sucesión converge a $L$ mediante pares e impares, siempre verificá que ambas subsucesiones cubren $\\N$ y tienden exactamente al mismo valor $L$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-28',
        author: 'Elena V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Cómo queda el exponente k/(2k + 1) cuando k → ∞?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Dividiendo numerador y denominador por $k$: $\\frac{k}{2k + 1} = \\frac{1}{2 + 1/k} \\to \\frac{1}{2}$, mientras $5^{\\frac{1}{2k+1}} \\to 5^0 = 1$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) D\'Alembert no aplica porque $u_{n+1}/u_n$ oscila entre $5$ y $1/7$ sin límite; b) Por el criterio de la raíz, $\\lim \\sqrt[n]{u_n} = \\sqrt{5/7} < 1$, luego la serie converge.',
      katex:
        '\\text{a) } \\nexists \\lim \\frac{u_{n+1}}{u_n} \\; (5 \\neq \\tfrac{1}{7}) \\quad ; \\qquad \\text{b) } \\lim \\sqrt[n]{u_n} = \\sqrt{\\frac{5}{7}} < 1 \\implies \\text{CONVERGE}',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 29: LÍMITES POR D'ALEMBERT + CONDICIÓN NECESARIA DE CONVERGENCIA
  // =========================================================================
  {
    id: 'am1-tp8-29',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 29,
    title: 'Problema 29: Cálculo de Límites Usando D\'Alembert y Condición Necesaria',
    shortTitle: 'Límites n^k / a^n y a^n / n! vía D\'Alembert',
    shortSummary:
      'Asociar una serie positiva a cada sucesión, demostrar su convergencia por D\'Alembert y deducir límite nulo mediante la condición necesaria.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 29 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Sucesiones', 'Límites', 'D\'Alembert', 'Condición Necesaria'],
    statement: `Como consecuencia del criterio de D'Alembert calcular los siguientes límites:

a) $\\lim_{n\\to\\infty} \\frac{n^k}{a^n}$ con $a > 1, k > 0$ \\qquad \\qquad b) $\\lim_{n\\to\\infty} \\frac{a^n}{n!}$ con $a > 1$`,
    initialData: [
      {
        label: 'Parámetros inciso a)',
        symbol: 'a, k',
        value: 'a > 1,\\; k > 0',
        unit: 'constantes',
        colorKey: 'velocity',
        whyThisData:
          '$a > 1$ hace que $\\frac{1}{a} < 1$ en D\'Alembert, dominando la exponencial sobre cualquier potencia $n^k$.',
        mentionInStatement: 'con a > 1, k > 0',
      },
      {
        label: 'Parámetro inciso b)',
        symbol: 'a',
        value: 'a > 1',
        unit: 'base exponencial',
        colorKey: 'distance',
        whyThisData:
          'Permite mostrar que el factorial $n!$ domina a toda exponencial $a^n$, con cociente límite $0$.',
        mentionInStatement: 'con a > 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión u_n = n² / a^n (a > 1) Convergiendo a L = 0',
      subtitle: 'La exponencial a^n crece más rápido que cualquier potencia n^k: probá mover a > 1 para ver la caída a 0',
      xLabel: 'n',
      yLabel: 'u_n',
      xRange: [1, 20],
      yRange: [0, 1.6],
      constantCConfig: {
        min: 1.4,
        max: 3,
        step: 0.2,
        initial: 2,
        label: 'Base a > 1',
      },
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '(n * n) / pow(C, n)',
        nMin: 1,
        nMax: 20,
        initialN: 15,
        limitL: 0,
      },
    },
    strategy: {
      phenomenon:
        'Puente inverso entre series y sucesiones: en lugar de usar $\\lim u_n$ para estudiar la serie, probamos que $\\sum u_n$ converge por D\'Alembert para concluir forzosamente $\\lim u_n = 0$.',
      referenceSystem:
        'Sucesiones positivas en $n \\ge 1$, aplicando la implicación $\\sum u_n \\text{ converge} \\implies \\lim_{n\\to\\infty} u_n = 0$.',
      roadmap:
        'Construir la serie $\\sum u_n$ $\\to$ verificar $u_n > 0$ $\\to$ probar $\\lim u_{n+1}/u_n < 1$ (D\'Alembert) $\\to$ concluir convergencia de la serie $\\to$ aplicar condición necesaria.',
    },
    glossary: [
      {
        symbol: 'n^k \\ll a^n \\ll n!',
        name: 'Jerarquía de infinitos',
        description: 'Orden asintótico clásico demostrado aquí mediante series.',
        value: '0',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Límite de n^k / a^n (a > 1, k > 0)',
        questionPrompt: 'Calcular lim_{n→∞} n^k / a^n con a > 1, k > 0 usando D\'Alembert.',
        steps: [
          {
            stepNumber: 1,
            title: 'Convergencia de la Serie Asociada y Condición Necesaria',
            explanation:
              'Asociamos la serie $\\sum_{n=1}^{\\infty} u_n$ con $u_n = \\frac{n^k}{a^n} > 0$ y aplicamos D\'Alembert:',
            theoremName: 'Criterio de D\'Alembert + Condición Necesaria de Convergencia',
            hypotheses: [
              {
                label: 'Positividad de u_n',
                conditionKatex: 'u_n = \\frac{n^k}{a^n} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'n ≥ 1 y a > 1 garantizan numerador y denominador positivos.',
              },
              {
                label: 'Cota de D\'Alembert menor que 1',
                conditionKatex: 'L = \\frac{1}{a} < 1 \\quad (\\text{por ser } a > 1)',
                verified: true,
                justification: 'La serie asociada converge absolutamente.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} = \\lim_{n\\to\\infty} \\frac{(n+1)^k}{a^{n+1}}\\cdot\\frac{a^n}{n^k} = \\frac{1}{a}\\lim_{n\\to\\infty}\\left(1 + \\frac{1}{n}\\right)^k = \\frac{1}{a} < 1',
            resultKatex: '\\sum_{n=1}^{\\infty} \\frac{n^k}{a^n} \\text{ converge} \\implies \\lim_{n\\to\\infty} \\frac{n^k}{a^n} = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Límite de a^n / n! (a > 1)',
        questionPrompt: 'Calcular lim_{n→∞} a^n / n! con a > 1 usando D\'Alembert.',
        steps: [
          {
            stepNumber: 1,
            title: 'Convergencia de la Serie Asociada y Condición Necesaria',
            explanation:
              'Asociamos la serie $\\sum_{n=1}^{\\infty} v_n$ con $v_n = \\frac{a^n}{n!} > 0$ y aplicamos D\'Alembert:',
            theoremName: 'Criterio de D\'Alembert + Condición Necesaria de Convergencia',
            hypotheses: [
              {
                label: 'Positividad de v_n',
                conditionKatex: 'v_n = \\frac{a^n}{n!} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'a > 1 y n! > 0.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{v_{n+1}}{v_n} = \\lim_{n\\to\\infty} \\frac{a^{n+1}}{(n+1)!}\\cdot\\frac{n!}{a^n} = \\lim_{n\\to\\infty} \\frac{a}{n + 1} = 0 < 1',
            resultKatex: '\\sum_{n=1}^{\\infty} \\frac{a^n}{n!} \\text{ converge} \\implies \\lim_{n\\to\\infty} \\frac{a^n}{n!} = 0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cálculo de Límites de Sucesiones vía Convergencia de Series',
      formula: '\\lim_{n\\to\\infty} \\frac{u_{n+1}}{u_n} < 1 \\implies \\sum u_n \\text{ CV} \\implies \\lim_{n\\to\\infty} u_n = 0',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Confundir el límite de u_{n+1}/u_n (1/a) con el límite de u_n (0)',
        explanation:
          'En el inciso a), $1/a$ es el límite de los cocientes consecutivos (que sirve para probar que la serie converge), NO el límite de $n^k/a^n$. El límite pedido es $0$.',
        mistakeType: 'Confundir Cociente de D\'Alembert con Término General',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Este argumento es también la manera directa y rigurosa de demostrar que $a^n$ vence a $n^k$ y $n!$ vence a $a^n$ sin derivar factoriales ni usar L\'Hôpital repetido.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-29',
        author: 'Santiago H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Funciona también este método si en a) tomamos k negativo o cero?',
        votes: 5,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, para cualquier $k \\in \\R$ el límite de $(1 + 1/n)^k$ sigue siendo $1^k = 1$, por lo que $1/a < 1$ sigue valiendo.',
            votes: 7,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Ambos límites valen $0$ por convergencia de sus series asociadas (D\'Alembert) y condición necesaria.',
      katex: 'a)\\; \\lim_{n\\to\\infty} \\frac{n^k}{a^n} = 0 \\qquad ; \\qquad b)\\; \\lim_{n\\to\\infty} \\frac{a^n}{n!} = 0',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 30: SERIES ALTERNADAS: CONVERGENCIA ABSOLUTA VS CONDICIONAL (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-30',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 30,
    title: 'Problema 30: Series Alternadas, Convergencia Absoluta y Condicional',
    shortTitle: 'Series alternadas: absoluta vs condicional',
    shortSummary:
      'Analizar cuatro series alternadas estudiando primero ∑ |a_n| y luego aplicando el Criterio de Leibniz verificando positividad, monotonía y límite cero.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 30 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Alternadas', 'Criterio de Leibniz', 'Convergencia Absoluta', 'Convergencia Condicional'],
    statement: `Investigar si las series alternadas son convergentes. ¿Cuáles convergen condicional o absolutamente?

a) $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{\\ln n}$ \\qquad b) $\\sum_{n=1}^{\\infty} (-1)^{n-1} \\sqrt{n}$ \\qquad c) $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n^2 + 1}$ \\qquad d) $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} n}{n^2 + 10}$`,
    initialData: [
      {
        label: 'Taxonomía de convergencia',
        symbol: '\\sum |a_n|',
        value: '\\text{CV} \\implies \\text{Abs. CV}',
        unit: 'jerarquía',
        colorKey: 'velocity',
        whyThisData:
          'Si la serie de valores absolutos converge, la serie original converge automáticamente (convergencia absoluta); si $\\sum |a_n|$ diverge y $\\sum a_n$ converge, es condicional.',
      },
      {
        label: 'Hipótesis de Leibniz',
        symbol: 'b_n',
        value: 'b_n > 0,\\; b_{n+1} \\le b_n,\\; \\lim b_n = 0',
        unit: 'alternada',
        colorKey: 'force',
        whyThisData:
          'Las tres condiciones deben verificarse (eventualmente desde cierto $N$) para garantizar convergencia de $\\sum (-1)^n b_n$.',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Convergencia Condicional del Inciso d): ∑ (−1)^(n+1)·n / (n² + 10)',
      subtitle: 'Las sumas parciales S_N oscilan amortiguándose en torno a un valor finito (b_n decrece desde n ≥ 4)',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 24],
      yRange: [-0.2, 0.3],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(-1, n + 1) * n / (n * n + 10)',
        nMin: 1,
        nMax: 24,
        initialN: 14,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Clasificación completa de series de signos alternados en convergentes absolutamente, convergentes condicionalmente o no convergentes.',
      referenceSystem:
        'Análisis en dos etapas: primero convergencia de $\\sum |a_n|$ (criterios de términos positivos), y en caso de divergencia de $|a_n|$, Criterio de Leibniz sobre $b_n = |a_n|$.',
      roadmap:
        'Chequear $\\lim a_n = 0$ $\\to$ estudiar $\\sum |a_n|$ por comparación con $p$-series $\\to$ si $\\sum |a_n|$ diverge, verificar las 3 hipótesis de Leibniz en $b_n$ (incluyendo $f\'(x) < 0$ para monotonía eventual en d).',
    },
    glossary: [
      {
        symbol: 'n \\ge 4',
        name: 'Umbral de decrecimiento (inciso d)',
        description: 'f\'(x) = (10 − x²)/(x²+10)² < 0 para x > √10 ≈ 3,16.',
        value: 'b_n \\downarrow \\; (n \\ge 4)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Serie ∑ (−1)^n / ln(n)',
        questionPrompt: 'Clasificar ∑_{n=2}^∞ (−1)^n / ln(n).',
        steps: [
          {
            stepNumber: 1,
            title: 'Divergencia Absoluta y Convergencia por Leibniz',
            explanation:
              'Analizamos primero la serie de valores absolutos $\\sum_{n=2}^{\\infty} \\frac{1}{\\ln n}$: como $0 < \\ln n < n \\implies \\frac{1}{\\ln n} > \\frac{1}{n}$ para $n \\ge 2$, diverge por comparación directa con la armónica (no converge absolutamente). Verificamos Leibniz para $b_n = \\frac{1}{\\ln n}$:',
            theoremName: 'Criterio de Leibniz para Series Alternadas',
            hypotheses: [
              {
                label: 'Positividad de b_n',
                conditionKatex: 'b_n = \\frac{1}{\\ln n} > 0 \\quad \\forall n \\ge 2',
                verified: true,
                justification: 'ln(n) ≥ ln(2) > 0 para todo n ≥ 2.',
              },
              {
                label: 'Monotonía decreciente',
                conditionKatex: '\\ln(n + 1) > \\ln n \\implies b_{n+1} < b_n \\quad \\forall n \\ge 2',
                verified: true,
                justification: 'ln es estrictamente creciente, luego su recíproca es decreciente.',
              },
              {
                label: 'Límite nulo',
                conditionKatex: '\\lim_{n\\to\\infty} \\frac{1}{\\ln n} = 0',
                verified: true,
                justification: 'ln(n) → +∞ cuando n → ∞.',
              },
            ],
            formulaKatex: '\\sum_{n=2}^{\\infty} \\frac{1}{\\ln n} \\text{ diverge} \\quad \\land \\quad \\sum_{n=2}^{\\infty} \\frac{(-1)^n}{\\ln n} \\text{ converge (Leibniz)}',
            resultKatex: '\\text{CONVERGE CONDICIONALMENTE}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Serie ∑ (−1)^(n−1) √n',
        questionPrompt: 'Clasificar ∑_{n=1}^∞ (−1)^{n−1} √n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Falla de la Condición Necesaria',
            explanation:
              'Evaluamos el límite del módulo del término general:',
            theoremName: 'Condición Necesaria de Convergencia',
            hypotheses: [
              {
                label: 'Término general no tiende a cero',
                conditionKatex: '\\lim_{n\\to\\infty} |a_n| = \\lim_{n\\to\\infty} \\sqrt{n} = +\\infty \\neq 0',
                verified: true,
                justification: 'Si lim |a_n| ≠ 0 entonces lim a_n no puede ser 0.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} |(-1)^{n-1}\\sqrt{n}| = +\\infty \\implies \\nexists \\lim_{n\\to\\infty} (-1)^{n-1}\\sqrt{n} \\; (\\neq 0)',
            resultKatex: '\\text{NO CONVERGE (diverge / oscila sin límite)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Serie ∑ (−1)^(n+1) / (n² + 1)',
        questionPrompt: 'Clasificar ∑_{n=1}^∞ (−1)^{n+1} / (n² + 1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Prueba de Convergencia Absoluta',
            explanation:
              'Estudiamos la serie de valores absolutos $\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 1}$ comparándola directamente con la $p$-serie convergente $\\sum_{n=1}^{\\infty} \\frac{1}{n^2}$ ($p = 2 > 1$):',
            theoremName: 'Criterio de Convergencia Absoluta y Comparación Directa',
            hypotheses: [
              {
                label: 'Mayoración por p-serie convergente',
                conditionKatex: '0 < |a_n| = \\frac{1}{n^2 + 1} < \\frac{1}{n^2} \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Sumar 1 al denominador achica la fracción positiva.',
              },
            ],
            formulaKatex: '\\sum_{n=1}^{\\infty} \\frac{1}{n^2} \\text{ converge } (p = 2 > 1) \\implies \\sum_{n=1}^{\\infty} |a_n| \\text{ converge}',
            resultKatex: '\\text{CONVERGE ABSOLUTAMENTE (y por lo tanto CONVERGE)}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Serie ∑ (−1)^(n+1) n / (n² + 10)',
        questionPrompt: 'Clasificar ∑_{n=1}^∞ (−1)^{n+1} n / (n² + 10).',
        steps: [
          {
            stepNumber: 1,
            title: 'Divergencia de Valores Absolutos',
            explanation:
              'Para $\\sum_{n=1}^{\\infty} |a_n| = \\sum_{n=1}^{\\infty} \\frac{n}{n^2 + 10}$, comparamos en el límite con la armónica $c_n = \\frac{1}{n}$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{n / (n^2 + 10)}{1/n} = \\lim_{n\\to\\infty} \\frac{n^2}{n^2 + 10} = 1 \\in (0; +\\infty) \\implies \\sum |a_n| \\text{ diverge}',
          },
          {
            stepNumber: 2,
            title: 'Convergencia por Criterio de Leibniz (desde n ≥ 4)',
            explanation:
              'Estudiamos la monotonía de $b_n = \\frac{n}{n^2 + 10}$ mediante su función asociada $f(x) = \\frac{x}{x^2 + 10}$:',
            theoremName: 'Criterio de Leibniz (con Monotonía Eventual)',
            hypotheses: [
              {
                label: 'Positividad',
                conditionKatex: 'b_n = \\frac{n}{n^2 + 10} > 0 \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Numerador y denominador positivos.',
              },
              {
                label: 'Decrecimiento eventual (desde n = 4)',
                conditionKatex: 'f\'(x) = \\frac{10 - x^2}{(x^2 + 10)^2} < 0 \\quad \\forall x > \\sqrt{10} \\approx 3{,}16',
                verified: true,
                justification: 'Para todo n ≥ 4 vale b_{n+1} < b_n (suprimir los primeros 3 términos no altera la convergencia).',
              },
              {
                label: 'Límite nulo',
                conditionKatex: '\\lim_{n\\to\\infty} \\frac{n}{n^2 + 10} = 0',
                verified: true,
                justification: 'El grado del denominador supera al del numerador.',
              },
            ],
            formulaKatex: '\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} n}{n^2 + 10} \\text{ converge por Leibniz, pero } \\sum |a_n| \\text{ diverge}',
            resultKatex: '\\text{CONVERGE CONDICIONALMENTE}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Leibniz y Clasificación Absoluta / Condicional',
      formula: '\\sum |a_n| \\text{ CV} \\implies \\sum a_n \\text{ Abs. CV}; \\quad \\sum |a_n| \\text{ DV} \\land \\sum a_n \\text{ CV} \\implies \\text{Cond. CV}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Páginas 13 y 14 de 16',
    },
    examTraps: [
      {
        title: 'Descartar Leibniz en d) porque b₂ = 2/14 > b₁ = 1/11',
        explanation:
          'Efectivamente $b_1 < b_2 < b_3$, pero para Leibniz alcanza que $b_n$ sea decreciente a partir de cierto $N$ (aquí desde $n = 4$, porque $4 > \\sqrt{10}$).',
        mistakeType: 'Exigir Monotonía desde n = 1',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para probar que $b_n$ decrece cuando $n$ aparece en numerador y denominador, derivá $f(x)$: en dos renglones hallás desde qué $n$ vale $f\'(x) < 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-30',
        author: 'Solange T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta verificar Leibniz en c) si ya probé que converge absolutamente?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No hace falta: por el teorema de convergencia absoluta, toda serie absolutamente convergente es automáticamente convergente.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Converge condicionalmente; b) No converge; c) Converge absolutamente; d) Converge condicionalmente.',
      katex:
        '\\text{a) Cond. CV} \\; | \\; \\text{b) No CV} \\; | \\; \\text{c) Abs. CV} \\; | \\; \\text{d) Cond. CV}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 31: COTAS DE SUMA S Y RESTO |S - S_9| EN DOS SERIES ALTERNADAS
  // =========================================================================
  {
    id: 'am1-tp8-31',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 31,
    title: 'Problema 31: Acotación de Suma y Error |S − S₉| en Series Alternadas',
    shortTitle: 'Cota del error |S − S₉| por Leibniz',
    shortSummary:
      'Verificar convergencia y 0 < S < 1 en ∑(−1)^{n+1}/n y ∑(−1)^{n+1}/n³, calcular exactamente S₉ y acotar |S − S₉| con b₁₀.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 31 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Alternadas', 'Cota de Error de Leibniz', 'Sumas Parciales', 'Aproximación'],
    statement: `Dadas las series $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n}$ y $\\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n^3}$:

a) Verificar que ambas series convergen y que su suma $S$ verifica $0 < S < 1$.

b) Calcular en ambas $S_9$.

c) Encontrar una cota superior de $|S - S_9|$ en ambos casos. Interprete.`,
    initialData: [
      {
        label: 'Primera serie alternada',
        symbol: 'b_n^{(1)}',
        value: '\\frac{1}{n}',
        unit: 'armónica alternada',
        colorKey: 'velocity',
        whyThisData:
          'Decrece lentamente hacia $0$, por lo que al truncar en $n = 9$ el error máximo es $b_{10}^{(1)} = 0{,}1$.',
        mentionInStatement: '(-1)^(n+1)/n',
      },
      {
        label: 'Segunda serie alternada',
        symbol: 'b_n^{(2)}',
        value: '\\frac{1}{n^3}',
        unit: 'cúbica alternada',
        colorKey: 'distance',
        whyThisData:
          'Decrece mucho más rápido hacia $0$: en $n = 9$ garantiza un error cien veces menor ($b_{10}^{(2)} = 0{,}001$).',
        mentionInStatement: '(-1)^(n+1)/n^3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Aproximación S_N de ∑ (−1)^(n+1) / n³ (Con S₉ dentro de ±0,001 de S)',
      subtitle: 'Las sumas parciales S_{2k} < S < S_{2k+1} encajonan rápidamente al límite S ≈ 0,90154',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 15],
      yRange: [0.6, 1.05],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(-1, n + 1) / (n * n * n)',
        nMin: 1,
        nMax: 15,
        initialN: 9,
        limitL: 0.901543,
      },
    },
    strategy: {
      phenomenon:
        'Propiedad de acotación geométrica de Leibniz: las sumas parciales oscilan alrededor de la suma exacta $S$, encerrándola entre dos sumas consecutivas ($S_2 < S < S_1$) y acotando el error de truncamiento por el primer término omitido $b_{n+1}$.',
      referenceSystem:
        'Comparación cuantitativa de rapidez de convergencia entre $1/n$ y $1/n^3$ usando $S_9$ y la cota $b_{10}$.',
      roadmap:
        'Verificar hipótesis de Leibniz en ambas $\\to$ acotar $S_2 < S < S_1$ para probar $0 < S < 1$ $\\to$ calcular $S_9$ exacto $\\to$ evaluar $b_{10}$ como cota de $|S - S_9|$ e interpretar.',
    },
    glossary: [
      {
        symbol: '|S - S_n| < b_{n+1}',
        name: 'Cota del resto de Leibniz',
        description: 'Error al aproximar una serie alternada convergente mediante sus primeros n términos.',
        value: 'b_{10}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Convergencia y Acotación 0 < S < 1',
        questionPrompt: 'Verificar que ambas series convergen y que 0 < S < 1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Leibniz y Encajonamiento S₂ < S < S₁',
            explanation:
              'Para $b_n^{(1)} = \\frac{1}{n}$ y $b_n^{(2)} = \\frac{1}{n^3}$ verificamos el Criterio de Leibniz:',
            theoremName: 'Criterio de Leibniz y Propiedad de Sumas Parciales',
            hypotheses: [
              {
                label: 'Positividad y decrecimiento estricto',
                conditionKatex: 'b_n > 0 \\; \\land \\; b_{n+1} < b_n \\quad \\forall n \\ge 1',
                verified: true,
                justification: '1/(n+1) < 1/n y 1/(n+1)³ < 1/n³ para todo n ≥ 1.',
              },
              {
                label: 'Límite nulo',
                conditionKatex: '\\lim_{n\\to\\infty} \\frac{1}{n} = 0 \\; \\land \\; \\lim_{n\\to\\infty} \\frac{1}{n^3} = 0',
                verified: true,
                justification: 'Ambas sucesiones tienden a 0, luego ambas series convergen.',
              },
            ],
            formulaKatex: '\\text{En toda serie alternada con } b_n \\text{ estricto decreciente y } a_1 > 0: \\quad S_2 < S < S_1',
            substitutionKatex: 'S^{(1)}: \\; S_2^{(1)} = 1 - \\frac{1}{2} = \\frac{1}{2} < S^{(1)} < 1 = S_1^{(1)}; \\qquad S^{(2)}: \\; S_2^{(2)} = 1 - \\frac{1}{8} = \\frac{7}{8} < S^{(2)} < 1 = S_1^{(2)}',
            resultKatex: '0 < \\frac{1}{2} < S^{(1)} < 1 \\qquad \\land \\qquad 0 < \\frac{7}{8} < S^{(2)} < 1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Cálculo de S₉ en Ambas Series',
        questionPrompt: 'Calcular S₉ en ambas series.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma Parcial de Orden 9 para la Primera Serie',
            explanation:
              'Sumamos explícitamente los primeros $9$ términos de $\\sum \\frac{(-1)^{n+1}}{n}$:',
            formulaKatex: 'S_9^{(1)} = 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\frac{1}{5} - \\frac{1}{6} + \\frac{1}{7} - \\frac{1}{8} + \\frac{1}{9}',
            resultKatex: 'S_9^{(1)} = \\frac{1879}{2520} \\approx 0{,}745635',
          },
          {
            stepNumber: 2,
            title: 'Suma Parcial de Orden 9 para la Segunda Serie',
            explanation:
              'Sumamos los primeros $9$ términos de $\\sum \\frac{(-1)^{n+1}}{n^3}$:',
            formulaKatex: 'S_9^{(2)} = 1 - \\frac{1}{8} + \\frac{1}{27} - \\frac{1}{64} + \\frac{1}{125} - \\frac{1}{216} + \\frac{1}{343} - \\frac{1}{512} + \\frac{1}{729}',
            resultKatex: 'S_9^{(2)} = \\frac{14436577189}{16003008000} \\approx 0{,}902116',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Cota Superior del Error |S − S₉| e Interpretación',
        questionPrompt: 'Encontrar una cota superior de |S − S₉| en ambos casos e interpretar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de la Cota de Leibniz |S − S₉| < b₁₀',
            explanation:
              'Por la estimación de error de Leibniz, como $b_n$ es estrictamente decreciente, el error cometido al aproximar $S$ por $S_9$ es estrictamente menor que el valor absoluto del primer término despreciado ($n = 10$):',
            formulaKatex: '|S^{(1)} - S_9^{(1)}| < b_{10}^{(1)} = \\frac{1}{10} = 0{,}1; \\qquad |S^{(2)} - S_9^{(2)}| < b_{10}^{(2)} = \\frac{1}{10^3} = \\frac{1}{1000} = 0{,}001',
            resultKatex: '|S^{(1)} - S_9^{(1)}| < 0{,}1 \\qquad ; \\qquad |S^{(2)} - S_9^{(2)}| < 0{,}001',
            keyTakeaway:
              'Interpretación: con la misma cantidad de términos ($9$), la serie $\\sum (-1)^{n+1}/n^3$ logra una aproximación al menos $100$ veces más precisa que la serie armónica alternada ($3$ cifras significativas aseguradas frente a apenas $1$ decimal; además $S < S_9$ en ambos casos porque $a_{10} < 0$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cota de Error del Criterio de Leibniz',
      formula: '|S - S_n| < b_{n+1} \\qquad (\\text{el signo de } S - S_n \\text{ coincide con el de } a_{n+1})',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 14 de 16',
    },
    examTraps: [
      {
        title: 'Usar b₉ en vez de b₁₀ como cota de |S − S₉|',
        explanation:
          'La cota del error de $S_n$ es el primer término OMITIDO, es decir $b_{n+1}$ ($b_{10}$ para $S_9$), no el último término incluido $b_9$.',
        mistakeType: 'Desfasaje de Índice en Cota de Leibniz',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para responder rápido qué significa una cota como $|S - S_9| < 0{,}001$, mencioná el número de decimales exactos garantizados y el hecho de que las sumas parciales pares subestiman a $S$ mientras las impares la sobreestiman.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-31',
        author: 'Luciano M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿S₉ queda por arriba o por abajo del valor exacto S?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como $n = 9$ es impar y el primer término es positivo, $S_9$ está por encima de $S$: $S_9 - b_{10} < S < S_9$ (de hecho $S^{(1)} = \\ln 2 \\approx 0{,}6931 < 0{,}7456$).',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Ambas convergen por Leibniz con $0 < S_2 < S < S_1 = 1$; b) $S_9^{(1)} = \\frac{1879}{2520} \\approx 0{,}7456$, $S_9^{(2)} \\approx 0{,}902116$; c) $|S^{(1)} - S_9^{(1)}| < 0{,}1$ y $|S^{(2)} - S_9^{(2)}| < 0{,}001$ ($S_9^{(2)}$ es $100$ veces más preciso).',
      katex:
        'S_9^{(1)} = \\frac{1879}{2520}, \\; |S^{(1)}-S_9^{(1)}| < 0{,}1 \\quad ; \\quad S_9^{(2)} \\approx 0{,}902116, \\; |S^{(2)}-S_9^{(2)}| < 0{,}001',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 32: CONJUNTO DE r PARA CONVERGENCIA (ABSOLUTA / CONDICIONAL) (3 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-32',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 32,
    title: 'Problema 32: Intervalo de Parámetro r y Convergencia Absoluta vs Condicional',
    shortTitle: 'Conjunto de convergencia en r (3 incisos)',
    shortSummary:
      'Determinar el conjunto de números reales r que hacen converger tres series aplicando raíz de Cauchy/razón geométrica y analizando los extremos.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 32 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series con Parámetro', 'Raíz de Cauchy', 'Análisis de Extremos', 'Convergencia Condicional'],
    statement: `Determinar el conjunto de los números $r$ para los cuales las series dadas son convergentes y analizar si la convergencia es absoluta o condicional:

a) $\\sum_{n=1}^{\\infty} (-1)^n n \\left(\\frac{r}{2}\\right)^{3n}$ \\qquad ; \\qquad b) $\\sum_{n=1}^{\\infty} \\frac{(r + 2)^n}{2n + 1}$ \\qquad ; \\qquad c) $\\sum_{n=0}^{\\infty} (2r)^n$`,
    initialData: [
      {
        label: 'Extremos del inciso b)',
        symbol: 'r = -3,\\; -1',
        value: '|r + 2| = 1',
        unit: 'frontera',
        colorKey: 'force',
        whyThisData:
          'Al sustituir $r = -3$ resulta una serie alternada condicionalmente convergente; en $r = -1$ resulta de términos positivos divergente.',
        mentionInStatement: '(r + 2)^n / (2n + 1)',
      },
      {
        label: 'Razón geométrica inciso c)',
        symbol: 'q = 2r',
        value: '|2r| < 1',
        unit: 'geométrica',
        colorKey: 'velocity',
        whyThisData:
          'Las series geométricas puras nunca convergen en los extremos $|q| = 1$ porque falla la condición necesaria.',
        mentionInStatement: '(2r)^n',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Inciso b): ∑ (r + 2)^n / (2n + 1) — Convergencia en [−3; −1)',
      subtitle: 'Deslizá r: en (−3; −1) converge absolutamente, en r = −3 condicionalmente, y en r = −1 diverge',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 18],
      yRange: [-1.5, 2],
      constantCConfig: {
        min: -3.2,
        max: -0.8,
        step: 0.2,
        initial: -2.4,
        label: 'Parámetro r',
      },
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(C + 2, n) / (2 * n + 1)',
        nMin: 1,
        nMax: 18,
        initialN: 12,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Antesala de las series de potencias: se determina el dominio abierto de convergencia absoluta mediante el módulo $|a_n|$ y se estudia cada extremo por separado.',
      referenceSystem:
        'Recta real $r \\in \\R$ evaluando condición necesaria, Raíz de Cauchy / D\'Alembert en $|a_n|$, y análisis puntual de los extremos.',
      roadmap:
        'Aplicar Raíz de Cauchy sobre $|a_n|$ (o razón geométrica en c) $\\to$ despejar el intervalo abierto de convergencia absoluta $\\to$ evaluar los dos extremos uno por uno.',
    },
    glossary: [
      {
        symbol: '[-3; -1)',
        name: 'Intervalo real del inciso b)',
        description: 'Absoluta en (−3; −1), condicional en r = −3 y divergente en r = −1.',
        value: '-3 \\le r < -1',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Serie ∑ (−1)^n n (r / 2)^(3n)',
        questionPrompt: 'Determinar los valores de r y tipo de convergencia de ∑_{n=1}^∞ (−1)^n n (r / 2)^{3n}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de la Raíz de Cauchy en Valores Absolutos y Extremos',
            explanation:
              'Aplicamos Raíz de Cauchy a $|a_n| = n\\left(\\frac{|r|}{2}\\right)^{3n}$ (recordando $\\lim \\sqrt[n]{n} = 1$):',
            theoremName: 'Criterio de la Raíz de Cauchy (sobre |a_n|)',
            hypotheses: [
              {
                label: 'No negatividad de |a_n|',
                conditionKatex: '|a_n| = n\\left(\\frac{|r|}{2}\\right)^{3n} \\ge 0 \\quad \\forall r \\in \\R',
                verified: true,
                justification: 'Valor absoluto no negativo.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{|a_n|} = \\lim_{n\\to\\infty} \\sqrt[n]{n}\\left(\\frac{|r|}{2}\\right)^3 = \\frac{|r|^3}{8}',
            substitutionKatex: '\\frac{|r|^3}{8} < 1 \\iff |r| < 2 \\; (\\text{Abs. CV}); \\qquad |r| > 2 \\implies \\lim |a_n| = +\\infty \\; (\\text{DV})',
            resultKatex: '\\text{Extremos } r = \\pm 2: \\; |a_n| = n \\to +\\infty \\neq 0 \\implies \\text{DV}; \\quad \\therefore r \\in (-2; 2) \\text{ (Abs. CV)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Serie ∑ (r + 2)^n / (2n + 1)',
        questionPrompt: 'Determinar los valores de r y tipo de convergencia de ∑_{n=1}^∞ (r + 2)^n / (2n + 1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Raíz de Cauchy sobre |a_n| y Dominio Abierto',
            explanation:
              'Para $r \\neq -2$, aplicamos la raíz $n$-ésima sobre $|a_n| = \\frac{|r + 2|^n}{2n + 1}$ (y para $r = -2$ es la serie nula, convergente):',
            theoremName: 'Criterio de la Raíz de Cauchy y Análisis de Extremos',
            hypotheses: [
              {
                label: 'Cálculo sobre módulos',
                conditionKatex: '|a_n| = \\frac{|r + 2|^n}{2n + 1} \\ge 0',
                verified: true,
                justification: 'Al tomar |a_n| el límite lim (2n+1)^{1/n} = 1.',
              },
            ],
            formulaKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{|a_n|} = \\lim_{n\\to\\infty} \\frac{|r + 2|}{\\sqrt[n]{2n + 1}} = |r + 2|',
            resultKatex: '|r + 2| < 1 \\iff r \\in (-3; -1) \\text{ (Abs. CV)}; \\qquad |r + 2| > 1 \\implies \\lim |a_n| = +\\infty \\text{ (DV)}',
          },
          {
            stepNumber: 2,
            title: 'Análisis Separado de los Extremos r = −1 y r = −3',
            explanation:
              'Reemplazamos cada extremo en la serie original para determinar su inclusión:',
            formulaKatex: 'r = -1: \\; \\sum_{n=1}^{\\infty} \\frac{1}{2n + 1} \\; \\text{diverge (comparación en el límite con } \\sum \\frac{1}{n}, \\; L = \\frac{1}{2}\\text{)}',
            substitutionKatex: 'r = -3: \\; \\sum_{n=1}^{\\infty} \\frac{(-1)^n}{2n + 1} \\; \\text{converge por Leibniz } \\left(b_n = \\frac{1}{2n+1} > 0, \\; \\downarrow, \\; \\to 0\\right), \\text{ pero } \\sum |a_n| \\text{ diverge}',
            resultKatex: '\\text{Converge en } [-3; -1): \\text{ Abs. CV en } (-3; -1) \\text{ y Cond. CV en } r = -3',
            didacticNotes: [
              'Atención (fe de erratas en guía impresa p. 36): la hoja de respuestas imprime erróneamente `[-3, -1]` cerrado en `-1`. En `r = -1` la serie es ∑ 1/(2n+1), que diverge, por lo que el intervalo correcto es `[-3; -1)`.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Serie Geométrica ∑ (2r)^n',
        questionPrompt: 'Determinar los valores de r y tipo de convergencia de ∑_{n=0}^∞ (2r)^n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Criterio de Serie Geométrica de Razón q = 2r',
            explanation:
              'Reconocemos una serie geométrica de primer término $1$ y razón $q = 2r$:',
            theoremName: 'Teorema de Convergencia de Series Geométricas',
            hypotheses: [
              {
                label: 'Condición |q| < 1',
                conditionKatex: '|2r| < 1 \\iff |r| < \\frac{1}{2}',
                verified: true,
                justification: 'Una serie geométrica converge (absolutamente) si y solo si |q| < 1.',
              },
            ],
            formulaKatex: '|2r| < 1 \\iff -\\frac{1}{2} < r < \\frac{1}{2}; \\qquad |2r| \\ge 1 \\implies \\lim_{n\\to\\infty} |(2r)^n| \\neq 0 \\; (\\text{DV})',
            resultKatex: 'r \\in \\left(-\\frac{1}{2}; \\frac{1}{2}\\right) \\quad (\\text{Convergencia Absoluta})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Análisis de Extremos en Series con Parámetro',
      formula: 'L(r) < 1 \\implies \\text{Abs. CV}; \\quad L(r) = 1 \\implies \\text{evaluar cada extremo por separado}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 15 de 16',
    },
    examTraps: [
      {
        title: 'Cerrar el intervalo en r = −1 sin verificar ∑ 1/(2n + 1)',
        explanation:
          'Al evaluar $r = -1$ en $(r+2)^n/(2n+1)$ queda $1^n/(2n+1) = 1/(2n+1)$, que diverge por comparación con la serie armónica. Nunca copies los corchetes sin chequear los dos extremos.',
        mistakeType: 'Error de Extremo Abierto/Cerrado',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso a), recordá usar valores absolutos $|r|$ en la raíz de Cauchy; si ponés $(r/2)^3$ sin valor absoluto perdés el tramo negativo $(-2; 0]$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-32',
        author: 'Daniela O. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué lim (2n+1)^{1/n} da 1 en el inciso b)?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $1 < 2n + 1 < 3n$ para $n \\ge 2$, y aplicando raíz $n$-ésima queda $1 < \\sqrt[n]{2n+1} < \\sqrt[n]{3}\\cdot\\sqrt[n]{n} \\to 1\\cdot 1 = 1$ (por sándwich, usando $\\sqrt[n]{n} \\to 1$ del Apéndice II).',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $|r| < 2$ (Abs. CV); b) $r \\in [-3; -1)$ (Abs. CV en $(-3; -1)$, Cond. CV en $r = -3$); c) $r \\in (-1/2; 1/2)$ (Abs. CV).',
      katex:
        '\\text{a) } (-2; 2) \\text{ Abs. CV} \\; | \\; \\text{b) } [-3; -1) \\; (\\text{Cond. en } -3) \\; | \\; \\text{c) } (-\\tfrac{1}{2}; \\tfrac{1}{2}) \\text{ Abs. CV}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 33: DEDUCCIÓN DE CONVERGENCIA A PARTIR DE ∑ 6^n a_n CONVERGENTE
  // =========================================================================
  {
    id: 'am1-tp8-33',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 33,
    title: 'Problema 33: Deducción Teórica desde ∑ 6ⁿ a_n Convergente (a_n > 0)',
    shortTitle: 'Series derivadas de ∑ 6ⁿ·a_n convergente',
    shortSummary:
      'Usar convergencia absoluta y comparación directa con 6ⁿ·a_n > 0 para clasificar ∑(−6)ⁿa_n, ∑5ⁿa_n y ∑(−5)ⁿa_n sin suponer fórmula explícita de a_n.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 33 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Numéricas', 'Demostración Teórica', 'Comparación Directa', 'Convergencia Absoluta'],
    statement: `Se sabe que la serie $\\sum_{n=1}^{\\infty} 6^n \\cdot a_n$ ($a_n > 0$) es convergente. Analizar la convergencia de las siguientes series, justificando la respuesta:

a) $\\sum_{n=1}^{\\infty} (-6)^n \\cdot a_n$ \\qquad b) $\\sum_{n=1}^{\\infty} 5^n \\cdot a_n$ \\qquad c) $\\sum_{n=1}^{\\infty} (-5)^n \\cdot a_n$`,
    initialData: [
      {
        label: 'Hipótesis dada',
        symbol: '\\sum 6^n a_n',
        value: '\\text{convergente } (a_n > 0)',
        unit: 'dato maestro',
        colorKey: 'velocity',
        whyThisData:
          'Permite acotar superiormente cualquier término positivo menor o igual que $6^n a_n$ sin conocer la expresión de $a_n$.',
        mentionInStatement: '6^n · a_n / a_n > 0 es convergente',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Ejemplo Ilustrativo con a_n = 1/(6ⁿ·n²): Inciso c) ∑ (−5)ⁿ·a_n',
      subtitle: 'Como |(-5)ⁿ a_n| = 5ⁿ a_n < 6ⁿ a_n, la serie converge absolutamente (aquí para a_n = 1/(6ⁿn²))',
      xLabel: 'n',
      yLabel: 'término / S_n',
      xRange: [1, 18],
      yRange: [-1.1, 0.2],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(-5, n) / (pow(6, n) * n * n)',
        nMin: 1,
        nMax: 18,
        initialN: 12,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Problema teórico de comparación y convergencia absoluta: no se conoce $a_n$ explícitamente ni existe necesariamente $\\lim a_{n+1}/a_n$, por lo que D\'Alembert es inválido y solo aplican comparación directa y módulo.',
      referenceSystem:
        'Desigualdad elemental $0 < 5^n a_n < 6^n a_n$ válida por $a_n > 0$ y $5 < 6$.',
      roadmap:
        'Tomar valor absoluto en a) para recuperar exactamente la serie dato $\\to$ comparar directamente $5^n a_n < 6^n a_n$ en b) $\\to$ combinar convergencia absoluta con b) para resolver c).',
    },
    glossary: [
      {
        symbol: '5^n a_n < 6^n a_n',
        name: 'Acotación clave',
        description: 'Válida para todo n ≥ 1 gracias a la hipótesis a_n > 0.',
        value: 'a_n > 0',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Serie ∑ (−6)^n · a_n',
        questionPrompt: 'Analizar la convergencia de ∑_{n=1}^∞ (−6)^n · a_n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Convergencia Absoluta Directa por Hipótesis',
            explanation:
              'Calculamos la serie de valores absolutos usando que $a_n > 0$:',
            theoremName: 'Teorema de Convergencia Absoluta',
            hypotheses: [
              {
                label: 'Positividad de a_n',
                conditionKatex: 'a_n > 0 \\implies |(-6)^n a_n| = 6^n a_n \\quad \\forall n \\ge 1',
                verified: true,
                justification: '|-6|^n = 6^n y |a_n| = a_n por dato.',
              },
              {
                label: 'Convergencia de la serie de módulos',
                conditionKatex: '\\sum_{n=1}^{\\infty} 6^n a_n \\text{ converge por hipótesis}',
                verified: true,
                justification: 'Dato explícito del enunciado.',
              },
            ],
            formulaKatex: '\\sum_{n=1}^{\\infty} |(-6)^n a_n| = \\sum_{n=1}^{\\infty} 6^n a_n \\quad (\\text{convergente})',
            resultKatex: '\\text{La serie CONVERGE ABSOLUTAMENTE (y por lo tanto CONVERGE)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Serie ∑ 5^n · a_n',
        questionPrompt: 'Analizar la convergencia de ∑_{n=1}^∞ 5^n · a_n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación Directa con la Serie Dato',
            explanation:
              'Como $a_n > 0$ y $5^n < 6^n$ para todo $n \\ge 1$, aplicamos el Criterio de Comparación Directa:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Desigualdad término a término',
                conditionKatex: '0 < 5^n a_n < 6^n a_n \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Al multiplicar 5^n < 6^n por a_n > 0 se preserva el sentido de la desigualdad.',
              },
              {
                label: 'Mayorante convergente',
                conditionKatex: '\\sum_{n=1}^{\\infty} 6^n a_n \\text{ converge}',
                verified: true,
                justification: 'Hipótesis del enunciado.',
              },
            ],
            formulaKatex: '0 < 5^n a_n < 6^n a_n \\; \\land \\; \\sum_{n=1}^{\\infty} 6^n a_n \\text{ converge}',
            resultKatex: '\\text{La serie CONVERGE (y es de términos positivos)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Serie ∑ (−5)^n · a_n',
        questionPrompt: 'Analizar la convergencia de ∑_{n=1}^∞ (−5)^n · a_n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Convergencia Absoluta por Inciso b)',
            explanation:
              'Evaluamos la serie de valores absolutos aprovechando nuevamente $a_n > 0$:',
            theoremName: 'Teorema de Convergencia Absoluta',
            hypotheses: [
              {
                label: 'Módulo del término general',
                conditionKatex: '|(-5)^n a_n| = 5^n a_n \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'a_n > 0 por hipótesis.',
              },
              {
                label: 'Convergencia de ∑ 5^n a_n',
                conditionKatex: '\\sum_{n=1}^{\\infty} 5^n a_n \\text{ converge (demostrado en b)}',
                verified: true,
                justification: 'Resultado directo del inciso b).',
              },
            ],
            formulaKatex: '\\sum_{n=1}^{\\infty} |(-5)^n a_n| = \\sum_{n=1}^{\\infty} 5^n a_n \\quad (\\text{convergente})',
            resultKatex: '\\text{La serie CONVERGE ABSOLUTAMENTE (y por lo tanto CONVERGE)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Convergencia Absoluta y Comparación con Hipótesis Abstracta',
      formula: '\\sum |b_n| \\le \\sum c_n \\text{ (CV)} \\implies \\sum b_n \\text{ Absolutamente Convergente}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 14 de 16',
    },
    examTraps: [
      {
        title: 'Intentar usar Leibniz o D\'Alembert sobre a_n desconocido',
        explanation:
          'No sabemos si $6^n a_n$ decrece ni si existe $\\lim a_{n+1}/a_n$ (puede ser una serie reordenada con ceros o saltos): solo la comparación directa y la convergencia absoluta son válidas para cualquier $a_n > 0$.',
        mistakeType: 'Asumir Propiedades No Dadas de a_n',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En ejercicios teóricos de tipo "¿Qué se puede afirmar sabiendo que $\\sum c_n$ converge?", nunca inventes límites de cocientes: trabajá con la definición, condición necesaria, comparación directa o módulo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-33',
        author: 'Renata S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué habría pasado si preguntaban por ∑ 7^n · a_n?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No se podría asegurar nada: si $a_n = 6^{-n}/n^2$ entonces $\\sum 7^n a_n = \\sum (7/6)^n/n^2$ diverge, pero si $a_n = 10^{-n}$ entonces $\\sum 7^n a_n$ converge.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Absolutamente convergente; b) Convergente; c) Absolutamente convergente.',
      katex:
        '\\text{a) Abs. CV} \\qquad ; \\qquad \\text{b) CV} \\qquad ; \\qquad \\text{c) Abs. CV}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 34: α ∈ R^+ PARA CONVERGENCIA DE ∑ α^n (n^2 + 1) / 3^n
  // =========================================================================
  {
    id: 'am1-tp8-34',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 34,
    title: 'Problema 34: Valores de α ∈ ℝ⁺ para Convergencia de ∑ αⁿ (n² + 1) / 3ⁿ',
    shortTitle: 'Parámetro α > 0 en ∑ αⁿ(n²+1)/3ⁿ',
    shortSummary:
      'Aplicar D\'Alembert para obtener L = α/3 y verificar la divergencia en la frontera α = 3 mediante la condición necesaria.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 34 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Series Numéricas', 'Parámetro', 'D\'Alembert', 'Condición Necesaria'],
    statement: `Encontrar todos los $\\alpha \\in \\mathbb{R}^+$ de modo que la serie

$$\\sum_{n=1}^{\\infty} \\alpha^n \\frac{n^2 + 1}{3^n}$$

converja.`,
    initialData: [
      {
        label: 'Dominio del parámetro',
        symbol: '\\alpha',
        value: '\\alpha \\in \\mathbb{R}^+ \\; (\\alpha > 0)',
        unit: 'parámetro',
        colorKey: 'velocity',
        whyThisData:
          'Garantiza términos positivos $\\alpha^n (n^2 + 1)/3^n > 0$ para todo $n \\ge 1$.',
        mentionInStatement: 'todos los α ∈ R+',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie ∑ αⁿ (n² + 1) / 3ⁿ — Converge para 0 < α < 3',
      subtitle: 'Deslizá α: por debajo de 3 las sumas parciales se estabilizan; desde α = 3 explotan',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 16],
      yRange: [0, 30],
      constantCConfig: {
        min: 0.5,
        max: 3.5,
        step: 0.25,
        initial: 2,
        label: 'Parámetro α > 0',
      },
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(C, n) * (n * n + 1) / pow(3, n)',
        nMin: 1,
        nMax: 16,
        initialN: 10,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Serie de términos positivos con razón exponencial $(\\alpha/3)^n$ modulada por el factor polinómico $n^2 + 1$.',
      referenceSystem:
        'Semieje $\\alpha > 0$, particionado en $\\alpha < 3$, $\\alpha = 3$ y $\\alpha > 3$.',
      roadmap:
        'Verificar $a_n > 0$ $\\to$ calcular $L(\\alpha) = \\alpha/3$ por D\'Alembert $\\to$ resolver $L < 1$ y $L > 1$ $\\to$ sustituir $\\alpha = 3$ y chequear condición necesaria.',
    },
    glossary: [
      {
        symbol: '\\alpha = 3',
        name: 'Valor frontera',
        description: 'Produce ∑ (n² + 1), cuyo término general tiende a +∞.',
        value: '3',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Aplicación del Criterio de D\'Alembert',
        explanation:
          'Para $\\alpha > 0$, todos los términos $a_n = \\alpha^n \\frac{n^2 + 1}{3^n}$ son estrictamente positivos. Aplicamos D\'Alembert:',
        theoremName: 'Criterio de D\'Alembert (Cociente)',
        hypotheses: [
          {
            label: 'Positividad para α > 0',
            conditionKatex: 'a_n = \\alpha^n \\frac{n^2 + 1}{3^n} > 0 \\quad \\forall n \\ge 1',
            verified: true,
            justification: 'α > 0, n² + 1 ≥ 2 y 3^n > 0.',
          },
        ],
        formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\lim_{n\\to\\infty} \\frac{\\alpha}{3} \\cdot \\frac{(n+1)^2 + 1}{n^2 + 1} = \\frac{\\alpha}{3} \\cdot 1 = \\frac{\\alpha}{3}',
        resultKatex: '0 < \\alpha < 3 \\implies \\text{CONVERGE}; \\qquad \\alpha > 3 \\implies \\text{DIVERGE}',
      },
      {
        stepNumber: 2,
        title: 'Análisis del Caso Frontera α = 3',
        explanation:
          'Si $\\alpha = 3$ ($L = 1$, donde D\'Alembert no decide), sustituimos en la serie original:',
        formulaKatex: '\\alpha = 3 \\implies \\sum_{n=1}^{\\infty} 3^n \\frac{n^2 + 1}{3^n} = \\sum_{n=1}^{\\infty} (n^2 + 1)',
        resultKatex: '\\lim_{n\\to\\infty} (n^2 + 1) = +\\infty \\neq 0 \\implies \\text{DIVERGE}; \\qquad \\therefore 0 < \\alpha < 3',
      },
    ],
    referenceFormula: {
      title: 'Criterio de D\'Alembert con Parámetro Positivo',
      formula: '\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\frac{\\alpha}{3} < 1 \\iff 0 < \\alpha < 3',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 16',
    },
    examTraps: [
      {
        title: 'Incluir α = 3 creyendo que 3ⁿ se cancela y queda convergente',
        explanation:
          'Al cancelarse $3^n$, sobrevive $n^2 + 1 \\to +\\infty$, por lo que en $\\alpha = 3$ diverge de manera evidente.',
        mistakeType: 'Error en Frontera α = 3',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Al escribir la solución final, recordá mantener la restricción del enunciado ($\\alpha \\in \\R^+$, o sea $0 < \\alpha < 3$) en vez de escribir solamente $\\alpha < 3$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-34',
        author: 'Tomás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿También salía por Raíz de Cauchy?',
        votes: 5,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: $\\sqrt[n]{a_n} = \\frac{\\alpha}{3}\\sqrt[n]{n^2 + 1} \\to \\frac{\\alpha}{3}$ ya que $1 < \\sqrt[n]{n^2 + 1} < \\sqrt[n]{2n^2} = \\sqrt[n]{2}(\\sqrt[n]{n})^2 \\to 1$.',
            votes: 8,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La serie converge si y solo si $0 < \\alpha < 3$, es decir $\\alpha \\in (0; 3)$.',
      katex: '0 < \\alpha < 3 \\quad (\\alpha \\in (0; 3))',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 35: α ∈ N PARA CONVERGENCIA DE ∑ (n!)^3 / (αn)!
  // =========================================================================
  {
    id: 'am1-tp8-35',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 35,
    title: 'Problema 35: Valores de α ∈ ℕ para Convergencia de ∑ (n!)³ / (αn)!',
    shortTitle: 'Parámetro natural α en ∑ (n!)³ / (αn)!',
    shortSummary:
      'Expandir (α(n+1))! / (αn)! en α factores crecientes como n^α y comparar contra (n+1)³ mediante D\'Alembert para obtener α ≥ 3.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 35 (Práctica 8)',
    difficulty: 'Avanzado',
    tags: ['Series Numéricas', 'Factoriales', 'D\'Alembert', 'Parámetro Natural'],
    statement: `Encontrar todos los $\\alpha \\in \\mathbb{N}$ de modo que la serie

$$\\sum_{n=1}^{\\infty} \\frac{(n!)^3}{(\\alpha n)!}$$

converja.`,
    initialData: [
      {
        label: 'Parámetro natural',
        symbol: '\\alpha',
        value: '\\alpha \\in \\mathbb{N} = \\{1, 2, 3, \\dots\\}',
        unit: 'entero positivo',
        colorKey: 'velocity',
        whyThisData:
          'Permite expandir el cociente $(\\alpha(n+1))! / (\\alpha n)!$ como producto exacto de $\\alpha$ factores lineales en $n$.',
        mentionInStatement: 'todos los α ∈ N',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie ∑ (n!)³ / (αn)! en el Primer Valor Convergente α = 3',
      subtitle: 'Para α = 3 el cociente límite es 1/27 < 1 y la serie converge rapidísimo (S₆ ≈ 0,173)',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 8],
      yRange: [0, 0.25],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(fact(n), 3) / fact(3 * n)',
        nMin: 1,
        nMax: 8,
        initialN: 6,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Competencia factorial parametrizada: en $(\\alpha n)!$ cada incremento unitario de $n$ multiplica por $\\alpha$ factores consecutivos, generando un crecimiento de orden $n^\\alpha$ frente al $n^3$ de $(n!)^3$.',
      referenceSystem:
        'Análisis por D\'Alembert para $\\alpha = 1$, $\\alpha = 2$, $\\alpha = 3$ y $\\alpha \\ge 4$.',
      roadmap:
        'Escribir el cociente $a_{n+1}/a_n$ $\\to$ contar los $\\alpha$ factores del denominador $(\\alpha n + \\alpha)\\cdots(\\alpha n + 1)$ $\\to$ evaluar el límite según $\\alpha < 3$, $\\alpha = 3$ y $\\alpha > 3$.',
    },
    glossary: [
      {
        symbol: 'L(3) = 1/27',
        name: 'Cociente límite en α = 3',
        description: 'Grados iguales (n³ arriba y (3n)³ abajo): límite 1/3³ = 1/27 < 1.',
        value: '1/27 < 1',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo del Cociente de D\'Alembert General',
        explanation:
          'Para cualquier $\\alpha \\in \\N$, los términos $a_n = \\frac{(n!)^3}{(\\alpha n)!}$ son positivos. Calculamos $\\frac{a_{n+1}}{a_n}$:',
        theoremName: 'Criterio de D\'Alembert (Cociente)',
        hypotheses: [
          {
            label: 'Positividad para todo α ∈ N',
            conditionKatex: 'a_n = \\frac{(n!)^3}{(\\alpha n)!} > 0 \\quad \\forall n \\ge 1',
            verified: true,
            justification: 'αn es entero positivo, luego (αn)! > 0.',
          },
        ],
        formulaKatex: '\\frac{a_{n+1}}{a_n} = \\frac{((n+1)!)^3}{(\\alpha n + \\alpha)!}\\cdot\\frac{(\\alpha n)!}{(n!)^3} = \\frac{(n + 1)^3}{(\\alpha n + \\alpha)(\\alpha n + \\alpha - 1)\\cdots(\\alpha n + 1)}',
        didacticNotes: [
          'El numerador es un polinomio de grado $3$ en $n$, mientras que el denominador es un producto de $\\alpha$ factores lineales (grado $\\alpha$ en $n$, con coeficiente principal $\\alpha^\\alpha$).',
        ],
      },
      {
        stepNumber: 2,
        title: 'Análisis por Casos del Número Natural α',
        explanation:
          'Evaluamos el límite de $\\frac{a_{n+1}}{a_n}$ cuando $n \\to \\infty$ según el valor de $\\alpha \\in \\N$:',
        formulaKatex: '\\begin{cases} \\alpha = 1: & \\frac{a_{n+1}}{a_n} = (n + 1)^2 \\xrightarrow{n\\to\\infty} +\\infty > 1 \\implies \\text{DIVERGE} \\\\ \\alpha = 2: & \\frac{a_{n+1}}{a_n} = \\frac{(n + 1)^3}{(2n + 2)(2n + 1)} \\sim \\frac{n}{4} \\xrightarrow{n\\to\\infty} +\\infty > 1 \\implies \\text{DIVERGE} \\\\ \\alpha = 3: & \\frac{a_{n+1}}{a_n} = \\frac{(n + 1)^3}{(3n + 3)(3n + 2)(3n + 1)} \\xrightarrow{n\\to\\infty} \\frac{1}{3^3} = \\frac{1}{27} < 1 \\implies \\text{CONVERGE} \\\\ \\alpha \\ge 4: & \\text{grado } 3 < \\alpha \\implies \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = 0 < 1 \\implies \\text{CONVERGE} \\end{cases}',
        resultKatex: '\\alpha \\in \\N \\text{ con } \\alpha \\ge 3 \\quad (\\alpha = 3, 4, 5, \\dots)',
        keyTakeaway:
          'Incluso cuando $\\alpha = 3$ (igual grado $3$ en numerador y denominador), el coeficiente $3^3 = 27$ del denominador garantiza $L = \\frac{1}{27} < 1$ y por lo tanto convergencia.',
      },
    ],
    referenceFormula: {
      title: 'Cociente de Factoriales Escalonados (αn)!',
      formula: '\\frac{(\\alpha n)!}{(\\alpha n + \\alpha)!} = \\frac{1}{(\\alpha n + \\alpha)(\\alpha n + \\alpha - 1)\\cdots(\\alpha n + 1)} \\sim \\frac{1}{(\\alpha n)^\\alpha}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 16',
    },
    examTraps: [
      {
        title: 'Escribir erróneamente (α(n + 1))! = (αn + 1)(αn)!',
        explanation:
          'Al incrementar $n$ en $1$, el argumento $\\alpha n$ aumenta en $\\alpha$ unidades ($\\alpha n + \\alpha$), no en $1$. Solo para $\\alpha = 1$ aparece un único factor.',
        mistakeType: 'Error Factorial en (αn)!',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Probá siempre escribir explícitamente $\\alpha = 2$ y $\\alpha = 3$ antes del caso general: te permite visualizar cuántos factores aparecen al expandir $(\\alpha n + \\alpha)!$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-35',
        author: 'Iván K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Para α ≥ 4 hace falta analizar cada α uno por uno?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: podés probarlo de una sola vez acotando $\\frac{a_{n+1}}{a_n} \\le \\frac{(n+1)^3}{(4n+4)(4n+3)(4n+2)(4n+1)} \\to 0$ para todo $\\alpha \\ge 4$, o dividiendo numerador y denominador por $n^\\alpha$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La serie converge para todos los naturales $\\alpha \\ge 3$ ($\\alpha \\in \\{3, 4, 5, \\dots\\}$).',
      katex: '\\alpha \\in \\N, \\; \\alpha \\ge 3',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 36: α ∈ R PARA CONVERGENCIA DE ∑ (n!)^α / (3n)!
  // =========================================================================
  {
    id: 'am1-tp8-36',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 36,
    title: 'Problema 36: Valores de α ∈ ℝ para Convergencia de ∑ (n!)^α / (3n)!',
    shortTitle: 'Parámetro real α en ∑ (n!)^α / (3n)!',
    shortSummary:
      'Aplicar D\'Alembert sobre toda la recta real α ∈ ℝ, comparar la potencia real (n + 1)^α frente al denominador cúbico 3(3n+2)(3n+1)(n+1) y concluir α ≤ 3.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 36 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Series Numéricas', 'Factoriales', 'D\'Alembert', 'Parámetro Real'],
    statement: `Encontrar todos los $\\alpha \\in \\mathbb{R}$ de modo que la serie

$$\\sum_{n=1}^{\\infty} \\frac{(n!)^\\alpha}{(3n)!}$$

converja.`,
    initialData: [
      {
        label: 'Dominio del parámetro',
        symbol: '\\alpha',
        value: '\\alpha \\in \\mathbb{R}',
        unit: 'exponente real',
        colorKey: 'velocity',
        whyThisData:
          'Incluye también valores negativos y fraccionarios ($\\alpha \\le 0$, $0 < \\alpha < 3$), haciendo $(n!)^\\alpha > 0$ bien definido.',
        mentionInStatement: 'todos los α ∈ R',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie ∑ (n!)^α / (3n)! — Convergente para α ≤ 3',
      subtitle: 'Mové el parámetro α: hasta α = 3 inclusive (L = 1/27) converge; apenas α > 3 el límite de D\'Alembert salta a +∞',
      xLabel: 'n',
      yLabel: 'a_n / S_n',
      xRange: [1, 8],
      yRange: [0, 0.3],
      constantCConfig: {
        min: 1,
        max: 4,
        step: 0.5,
        initial: 3,
        label: 'Parámetro α ∈ ℝ',
      },
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(fact(n), C) / fact(3 * n)',
        nMin: 1,
        nMax: 8,
        initialN: 6,
        limitL: null,
      },
    },
    strategy: {
      phenomenon:
        'Problema dual del Problema 35: aquí el parámetro $\\alpha \\in \\R$ está en el exponente de $(n!)^\\alpha$, generando un cambio de régimen en $\\alpha = 3$ donde los grados igualan y el límite da $1/27 < 1$.',
      referenceSystem:
        'Recta real $\\alpha \\in \\R$ dividida en $\\alpha < 3$, $\\alpha = 3$ y $\\alpha > 3$.',
      roadmap:
        'Verificar positividad para todo $\\alpha \\in \\R$ $\\to$ simplificar $a_{n+1}/a_n$ mediante $(3n+3)!$ $\\to$ comparar $(n+1)^\\alpha$ contra $27n^3$ $\\to$ resolver los tres casos.',
    },
    glossary: [
      {
        symbol: '\\alpha \\le 3',
        name: 'Conjunto solución',
        description: 'Incluye el caso crítico α = 3 porque allí L = 1/27 < 1.',
        value: '(-\\infty; 3]',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Cociente de D\'Alembert para Todo α ∈ ℝ',
        explanation:
          'Para cualquier $\\alpha \\in \\R$, como $n! \\ge 1 > 0$ y $(3n)! > 0$, la serie tiene términos estrictamente positivos. Aplicamos el Criterio de D\'Alembert:',
        theoremName: 'Criterio de D\'Alembert (Cociente)',
        hypotheses: [
          {
            label: 'Positividad para todo α ∈ R',
            conditionKatex: 'a_n = \\frac{(n!)^\\alpha}{(3n)!} > 0 \\quad \\forall n \\ge 1, \\; \\forall \\alpha \\in \\R',
            verified: true,
            justification: 'Toda potencia real de un número positivo n! ≥ 1 es positiva.',
          },
        ],
        formulaKatex: '\\frac{a_{n+1}}{a_n} = \\frac{((n + 1)!)^\\alpha}{(3n + 3)!}\\cdot\\frac{(3n)!}{(n!)^\\alpha} = \\frac{(n + 1)^\\alpha}{(3n + 3)(3n + 2)(3n + 1)} = \\frac{(n + 1)^{\\alpha - 1}}{3(3n + 2)(3n + 1)}',
      },
      {
        stepNumber: 2,
        title: 'Evaluación del Límite Según α < 3, α = 3 y α > 3',
        explanation:
          'El numerador $(n + 1)^{\\alpha - 1}$ crece (o decrece) asintóticamente como $n^{\\alpha - 1}$, mientras que el denominador $3(3n + 2)(3n + 1)$ crece como $27n^2$ (grado $2$). Factorizando $n^2$ en el denominador:',
        formulaKatex: '\\frac{a_{n+1}}{a_n} = \\frac{(n + 1)^{\\alpha - 3} \\left(1 + \\frac{1}{n}\\right)^2}{3\\left(3 + \\frac{2}{n}\\right)\\left(3 + \\frac{1}{n}\\right)} \\sim \\frac{n^{\\alpha - 3}}{27}',
        substitutionKatex: '\\begin{cases} \\alpha < 3 \\; (\\alpha - 3 < 0): & \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = 0 < 1 \\implies \\text{CONVERGE} \\\\ \\alpha = 3 \\; (\\alpha - 3 = 0): & \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\frac{1}{27} < 1 \\implies \\text{CONVERGE} \\\\ \\alpha > 3 \\; (\\alpha - 3 > 0): & \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = +\\infty > 1 \\implies \\text{DIVERGE} \\end{cases}',
        resultKatex: '\\alpha \\le 3 \\quad (\\alpha \\in (-\\infty; 3])',
        keyTakeaway:
          'A diferencia del Problema 34 donde en la frontera daba $L = 1$, aquí en el valor umbral $\\alpha = 3$ el cociente límite vale $1/27 < 1$, por eso $\\alpha = 3$ queda INCLUIDO en el intervalo de convergencia.',
      },
    ],
    referenceFormula: {
      title: 'Comparación Asintótica del Cociente de D\'Alembert',
      formula: '\\lim_{n\\to\\infty} \\frac{(n+1)^\\alpha}{(3n+3)(3n+2)(3n+1)} = \\begin{cases} 0 & \\alpha < 3 \\\\ 1/27 & \\alpha = 3 \\\\ +\\infty & \\alpha > 3 \\end{cases}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 16',
    },
    examTraps: [
      {
        title: 'Dejar abierto α < 3 por inercia sin calcular en α = 3',
        explanation:
          'Muchos alumnos excluyen el extremo $\\alpha = 3$ pensando que da $L = 1$. Aquí los grados coinciden cuando $\\alpha = 3$ y el cociente de coeficientes da $\\frac{1}{3\\cdot 3\\cdot 3} = \\frac{1}{27} < 1$, así que converge en $\\alpha = 3$.',
        mistakeType: 'Exclusión Injustificada del Extremo α = 3',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para exponentes reales $\\alpha \\in \\R$ no te olvides de contemplar $\\alpha \\le 0$: allí $(n!)^\\alpha \\le 1$, por lo que la serie converge trivialmente incluso comparando con $1/(3n)!$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-36',
        author: 'Gael L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo simplificaron (n+1)^α con 3n+3 en el primer paso?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sacando factor común $3$ en $(3n + 3) = 3(n + 1)$, luego $\\frac{(n+1)^\\alpha}{n+1} = (n+1)^{\\alpha - 1}$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La serie converge para todo $\\alpha \\le 3$, es decir $\\alpha \\in (-\\infty; 3]$.',
      katex: '\\alpha \\le 3 \\quad (\\alpha \\in (-\\infty; 3])',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
