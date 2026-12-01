import { Exercise } from '@/types/exercise';

export const AM1_TP8_S4_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 37
  // =========================================================================
  {
    id: 'am1-tp8-37',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 37,
    title: 'Radio e intervalo de convergencia de series de potencias (8 incisos)',
    shortTitle: 'Radio e intervalo de convergencia (a–h)',
    shortSummary:
      'Determinar radio e intervalo de convergencia de las 8 series de potencias (a–h) aplicando D’Alembert o Raíz de Cauchy y analizando por separado ambos extremos.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 37 (Práctica 8)',
    difficulty: 'Avanzado',
    tags: ['Series de potencias', 'Radio de convergencia', 'Análisis de extremos', 'D’Alembert y Cauchy'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '98% Infaltable en Parcial',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Determinar radio e intervalo de convergencia, analizando los extremos:
a) $\\sum_{n=0}^{\\infty} \\frac{(x + 2)^n}{(n + 3)^2}$
b) $\\sum_{n=1}^{\\infty} \\frac{\\ln n}{n}\\, x^n$
c) $\\sum_{n=1}^{\\infty} (2n)!\\, (x - 3)^n$
d) $\\sum_{n=0}^{\\infty} \\frac{(-1)^{n+1}(2x - 7)^n}{n \\cdot 3^n}$
e) $\\sum_{n=1}^{\\infty} \\frac{(x + 1)^n}{(n + 1)\\ln^2(n + 1)}$
f) $\\sum_{n=1}^{\\infty} \\frac{(2n - 1)^n (x + 1)^n}{2^{n-1} n^n}$
g) $\\sum_{n=0}^{\\infty} \\frac{(-3)^n (x + 2)^{4n}}{n^2 + 1}$
h) $\\sum_{n=0}^{\\infty} \\frac{(-3)^n (x + 2)^{4n+1}}{n^2 + 1}$`,
    initialData: [
      {
        symbol: 'R',
        label: 'Radio de convergencia',
        value: '\\frac{1}{L} \\; \\left(L = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right| \\text{ o } \\lim \\sqrt[n]{|a_n|}\\right)',
        unit: 'R ∈ [0; +∞]',
        colorKey: 'distance',
        whyThisData: 'Para $\\sum a_n(x - x_0)^n$, converge absolutamente si $|x - x_0| < R$ y diverge si $|x - x_0| > R$. En $|x - x_0| = R$ hay que estudiar cada extremo por separado.',
        mentionInStatement: 'radio e intervalo de convergencia',
      },
      {
        symbol: 'x = x_0 \\pm R',
        label: 'Análisis obligatorio de extremos',
        value: '\\text{p-serie, Leibniz, Integral o } u_n \\not\\to 0',
        unit: 'cada extremo aparte',
        colorKey: 'velocity',
        whyThisData: 'D’Alembert y Cauchy dan $L = 1$ en los extremos (no deciden); cada borde requiere un criterio específico de series numéricas.',
        mentionInStatement: 'analizando los extremos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie de potencias 37 a): ∑ (x + 2)ⁿ / (n + 3)² en [-3; -1]',
      subtitle: 'Centro x₀ = -2, radio R = 1 e intervalo cerrado [-3; -1]; variá el parámetro C como punto de prueba x',
      xLabel: 'n',
      yLabel: 'aₙ(C)',
      xRange: [0, 20],
      yRange: [-0.15, 0.15],
      constantCConfig: {
        min: -3.2,
        max: -0.8,
        step: 0.1,
        initial: -2.5,
        label: 'Punto x = C',
      },
      sequenceSeriesConfig: {
        kind: 'power-series',
        termExpr: 'pow(C + 2, n) / pow(n + 3, 2)',
        nMin: 0,
        nMax: 20,
        initialN: 8,
        limitL: 0,
        convergenceInterval: {
          center: -2,
          radius: 1,
          leftClosed: true,
          rightClosed: true,
        },
      },
    },
    strategy: {
      phenomenon:
        'Determinación del dominio de convergencia puntual y absoluta de una serie de potencias mediante criterios del cociente o de la raíz, seguida de la clasificación numérica en los dos bordes.',
      referenceSystem:
        'Serie centrada en $x_0$: intervalo abierto $(x_0 - R; x_0 + R)$ donde la serie converge absolutamente, y estudio individual de $x = x_0 - R$ y $x = x_0 + R$.',
      roadmap:
        '1) Aplicar D’Alembert o Raíz de Cauchy sobre $|u_n(x)|$ para obtener el radio $R$ y el intervalo abierto. 2) Evaluar la serie numérica resultante en cada extremo y decidir su convergencia con $p$-series, Leibniz, criterio integral o condición necesaria.',
    },
    glossary: [
      {
        symbol: 'I_c',
        name: 'Intervalo de convergencia',
        description: 'Conjunto de valores $x \\in \\R$ para los cuales la serie numérica $\\sum u_n(x)$ converge.',
        value: 'abierto, semiabierto o cerrado',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R = 1/L',
        name: 'Fórmula del radio',
        description: 'Inverso del límite $L$ de D’Alembert/Cauchy sobre $|a_n|$ (si $L=0 \\implies R=+\\infty$; si $L=+\\infty \\implies R=0$).',
        value: 'R = 1/L (no R = L)',
        colorKey: 'acceleration',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): ∑ (x + 2)ⁿ / (n + 3)²',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=0}^∞ (x+2)ⁿ / (n+3)².',
        steps: [
          {
            stepNumber: 1,
            title: 'Radio e intervalo abierto por Criterio de D’Alembert',
            explanation:
              'Para $x \\ne -2$, cada término en valor absoluto $|u_n| = \\frac{|x+2|^n}{(n+3)^2}$ es estrictamente positivo. Aplicamos el Criterio de D’Alembert.',
            theoremName: 'Criterio de D’Alembert en valor absoluto',
            hypotheses: [
              {
                label: 'Términos positivos para x ≠ -2',
                conditionKatex: '|u_n(x)| > 0 \\; \\forall n \\ge 0',
                verified: true,
                justification: '$|x+2|^n > 0$ y $(n+3)^2 \\ge 9 > 0$.',
              },
            ],
            formulaKatex:
              '\\lim_{n\\to\\infty} \\frac{|u_{n+1}|}{|u_n|} = \\lim_{n\\to\\infty} \\frac{(n+3)^2}{(n+4)^2}|x+2| = |x+2| < 1 \\iff -3 < x < -1',
            resultKatex: 'R = 1, \\quad I_{\\text{abierto}} = (-3; -1)',
          },
          {
            stepNumber: 2,
            title: 'Análisis de los extremos x = -3 y x = -1',
            explanation:
              'Estudiamos cada extremo por separado: ambos convergen.',
            formulaKatex:
              '\\begin{aligned}' +
              'x = -3 &: \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{(n+3)^2} \\;\\text{converge absolutamente (por } p = 2 > 1\\text{)}, \\\\' +
              'x = -1 &: \\sum_{n=0}^{\\infty} \\frac{1}{(n+3)^2} \\;\\text{converge (}p\\text{-serie desplazada con } p = 2 > 1\\text{)}' +
              '\\end{aligned}',
            resultKatex: 'I_c = [-3; -1], \\quad R = 1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): ∑ (ln n / n) xⁿ',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=1}^∞ (ln n / n) xⁿ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Radio e intervalo abierto por D’Alembert',
            explanation:
              'Para $x \\ne 0$ y $n \\ge 2$ tenemos $|u_n| = \\frac{\\ln n}{n}|x|^n > 0$. Calculamos el límite del cociente.',
            formulaKatex:
              '\\lim_{n\\to\\infty} \\frac{\\ln(n+1)}{\\ln n}\\cdot \\frac{n}{n+1}|x| = 1\\cdot 1\\cdot |x| = |x| < 1 \\iff x \\in (-1; 1)',
            resultKatex: 'R = 1, \\quad I_{\\text{abierto}} = (-1; 1)',
          },
          {
            stepNumber: 2,
            title: 'Análisis de los extremos x = 1 y x = -1',
            explanation:
              'En $x = 1$, como $\\ln n > 1$ para $n \\ge 3$, resulta $\\frac{\\ln n}{n} > \\frac{1}{n}$ y diverge por comparación con la armónica ($p = 1$). En $x = -1$, la serie alternada $\\sum_{n=1}^\\infty (-1)^n \\frac{\\ln n}{n}$ verifica las hipótesis de Leibniz para $n \\ge 3$ ($b_n = \\frac{\\ln n}{n} > 0$, $f\'(t) = \\frac{1 - \\ln t}{t^2} < 0$ para $t > e$, y $\\lim \\frac{\\ln n}{n} = 0$).',
            theoremName: 'Criterio de Leibniz en x = -1',
            hypotheses: [
              {
                label: 'Positividad y decrecimiento eventual (n ≥ 3)',
                conditionKatex: 'b_n = \\frac{\\ln n}{n} > 0 \\text{ y } b_{n+1} < b_n \\; (n \\ge 3)',
                verified: true,
                justification: '$\\left(\\frac{\\ln t}{t}\\right)\' = \\frac{1 - \\ln t}{t^2} < 0$ para todo $t > e \\approx 2{,}718$.',
              },
              {
                label: 'Tendencia a cero',
                conditionKatex: '\\lim_{n\\to\\infty} \\frac{\\ln n}{n} = 0',
                verified: true,
                justification: 'Por L’Hôpital en la función asociada: $\\lim_{x\\to+\\infty} \\frac{1/x}{1} = 0$.',
              },
            ],
            formulaKatex:
              'x = 1:\\; \\sum \\frac{\\ln n}{n} > \\sum \\frac{1}{n} \\;(\\text{DV}); \\qquad x = -1:\\; \\sum (-1)^n \\frac{\\ln n}{n} \\;(\\text{CV cond.})',
            resultKatex: 'I_c = [-1; 1), \\quad R = 1',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): ∑ (2n)! (x - 3)ⁿ',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=1}^∞ (2n)! (x - 3)ⁿ.',
        steps: [
          {
            stepNumber: 1,
            title: 'D’Alembert y degeneración al centro x = 3',
            explanation:
              'En $x = 3$ todos los términos son nulos y la serie converge a $0$. Para todo $x \\ne 3$, aplicamos D’Alembert:',
            formulaKatex:
              '\\lim_{n\\to\\infty} \\frac{(2n+2)!\\,|x-3|^{n+1}}{(2n)!\\,|x-3|^n} = \\lim_{n\\to\\infty} (2n+2)(2n+1)|x-3| = +\\infty > 1 \\;(\\forall x \\ne 3)',
            resultKatex: 'R = 0, \\quad I_c = \\{3\\}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): ∑ (-1)ⁿ⁺¹ (2x - 7)ⁿ / (n · 3ⁿ)',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑ (-1)ⁿ⁺¹ (2x - 7)ⁿ / (n·3ⁿ).',
        steps: [
          {
            stepNumber: 1,
            title: 'Radio e intervalo abierto (nota de índice n ≥ 1)',
            explanation:
              'Nota de edición: la guía imprime $n = 0$, pero por existir $n$ en el denominador el índice efectivo inicia en $n = 1$. Para $2x - 7 \\ne 0$, por D’Alembert:',
            formulaKatex:
              '\\lim_{n\\to\\infty} \\frac{n}{n+1}\\cdot \\frac{|2x - 7|}{3} = \\frac{|2x - 7|}{3} < 1 \\iff \\left|x - \\frac{7}{2}\\right| < \\frac{3}{2} \\iff x \\in (2; 5)',
            resultKatex: 'R = \\frac{3}{2}, \\quad I_{\\text{abierto}} = (2; 5)',
          },
          {
            stepNumber: 2,
            title: 'Análisis de los extremos x = 2 y x = 5',
            explanation:
              'Evaluamos ambos extremos en la serie numérica:',
            formulaKatex:
              '\\begin{aligned}' +
              'x = 2 &: 2x - 7 = -3 \\implies \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}(-3)^n}{n\\cdot 3^n} = \\sum_{n=1}^{\\infty} \\frac{-1}{n} \\;(\\text{DV, armónica}), \\\\' +
              'x = 5 &: 2x - 7 = 3 \\implies \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}}{n} \\;(\\text{CV cond. por Leibniz})' +
              '\\end{aligned}',
            resultKatex: 'I_c = (2; 5], \\quad R = \\frac{3}{2}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): ∑ (x + 1)ⁿ / ((n + 1) ln²(n + 1))',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=1}^∞ (x+1)ⁿ / ((n+1) ln²(n+1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Radio e intervalo abierto por D’Alembert',
            explanation:
              'Para $x \\ne -1$, aplicamos D’Alembert sobre $|u_n|$:',
            formulaKatex:
              '\\lim_{n\\to\\infty} \\frac{n+1}{n+2}\\left(\\frac{\\ln(n+1)}{\\ln(n+2)}\\right)^2 |x+1| = |x+1| < 1 \\iff x \\in (-2; 0)',
            resultKatex: 'R = 1, \\quad I_{\\text{abierto}} = (-2; 0)',
          },
          {
            stepNumber: 2,
            title: 'Análisis de x = 0 y x = -2 mediante Criterio Integral de Cauchy',
            explanation:
              'En $x = 0$ obtenemos $\\sum_{n=1}^\\infty \\frac{1}{(n+1)\\ln^2(n+1)}$. La función asociada $f(t) = \\frac{1}{(t+1)\\ln^2(t+1)}$ es continua, positiva y estrictamente decreciente en $[1; +\\infty)$. Aplicamos el Criterio Integral de Cauchy.',
            theoremName: 'Criterio Integral de Cauchy',
            hypotheses: [
              {
                label: 'Continuidad, positividad y decrecimiento',
                conditionKatex: 'f \\in C^0([1; +\\infty)),\\; f > 0,\\; f \\text{ decreciente}',
                verified: true,
                justification: 'Tanto $t+1$ como $\\ln^2(t+1)$ son positivas y estrictamente crecientes para $t \\ge 1$.',
              },
            ],
            formulaKatex:
              '\\int_1^{+\\infty} \\frac{dt}{(t+1)\\ln^2(t+1)} = \\lim_{b\\to+\\infty}\\left[-\\frac{1}{\\ln(t+1)}\\right]_1^b = \\frac{1}{\\ln 2} < +\\infty \\implies \\text{CV en } x = 0',
            resultKatex: 'I_c = [-2; 0] \\text{ (también CV abs. en } x = -2\\text{)}, \\quad R = 1',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): ∑ (2n - 1)ⁿ (x + 1)ⁿ / (2ⁿ⁻¹ nⁿ)',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=1}^∞ (2n-1)ⁿ (x+1)ⁿ / (2ⁿ⁻¹ nⁿ).',
        steps: [
          {
            stepNumber: 1,
            title: 'Radio e intervalo abierto por Criterio de la Raíz de Cauchy',
            explanation:
              'La presencia de potencias $n$-ésimas sugiere el Criterio de la Raíz de Cauchy sobre $|u_n|$:',
            theoremName: 'Criterio de la Raíz de Cauchy',
            hypotheses: [
              {
                label: 'No negatividad',
                conditionKatex: '|u_n(x)| \\ge 0 \\; \\forall n \\ge 1',
                verified: true,
                justification: 'Trabajamos sobre el módulo del término general.',
              },
            ],
            formulaKatex:
              '\\lim_{n\\to\\infty} \\sqrt[n]{|u_n|} = \\lim_{n\\to\\infty} \\frac{2n - 1}{2n}\\cdot 2^{1/n} |x + 1| = 1\\cdot 1\\cdot |x + 1| = |x + 1| < 1 \\iff x \\in (-2; 0)',
            resultKatex: 'R = 1, \\quad I_{\\text{abierto}} = (-2; 0)',
          },
          {
            stepNumber: 2,
            title: 'Divergencia en x = -2 y x = 0 por Condición Necesaria',
            explanation:
              'Cuando $|x + 1| = 1$, el módulo del término general tiende a $2e^{-1/2} \\ne 0$, por lo que falla la condición necesaria de convergencia en ambos extremos.',
            formulaKatex:
              '\\lim_{n\\to\\infty} |u_n(\\pm 1 - 1)| = \\lim_{n\\to\\infty} 2\\left(1 - \\frac{1}{2n}\\right)^n = \\frac{2}{\\sqrt{e}} \\ne 0 \\implies \\text{DV en } x = -2 \\text{ y } x = 0',
            resultKatex: 'I_c = (-2; 0), \\quad R = 1',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): ∑ (-3)ⁿ (x + 2)⁴ⁿ / (n² + 1)',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=0}^∞ (-3)ⁿ (x+2)⁴ⁿ / (n²+1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Radio mediante Raíz de Cauchy y análisis de extremos',
            explanation:
              'Aplicamos la raíz $n$-ésima sobre $|u_n|$ (recordando $\\lim_{n\\to\\infty} \\sqrt[n]{n^2+1} = 1$):',
            formulaKatex:
              '\\lim_{n\\to\\infty} \\frac{3|x+2|^4}{\\sqrt[n]{n^2+1}} = 3|x+2|^4 < 1 \\iff |x+2| < \\sqrt[4]{\\frac{1}{3}}',
            resultKatex: 'R = \\sqrt[4]{\\frac{1}{3}}',
          },
          {
            stepNumber: 2,
            title: 'Verificación de ambos extremos |x + 2| = ⁴√(1/3)',
            explanation:
              'En ambos extremos $(x + 2)^4 = \\frac{1}{3}$, y la serie queda $\\sum_{n=0}^\\infty \\frac{(-1)^n}{n^2+1}$, absolutamente convergente por comparación con $\\sum \\frac{1}{n^2}$ ($p = 2 > 1$).',
            formulaKatex:
              '\\sum_{n=0}^{\\infty} \\left|\\frac{(-3)^n (1/3)^n}{n^2+1}\\right| = \\sum_{n=0}^{\\infty} \\frac{1}{n^2+1} < \\infty',
            resultKatex: 'I_c = \\left[-2 - \\sqrt[4]{\\frac{1}{3}};\\; -2 + \\sqrt[4]{\\frac{1}{3}}\\right]',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): ∑ (-3)ⁿ (x + 2)⁴ⁿ⁺¹ / (n² + 1)',
        questionPrompt: 'Hallar radio e intervalo de convergencia de ∑_{n=0}^∞ (-3)ⁿ (x+2)⁴ⁿ⁺¹ / (n²+1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización respecto del inciso g) y conclusión',
            explanation:
              'Observamos que $u_n(x) = (x+2) \\cdot \\frac{(-3)^n(x+2)^{4n}}{n^2+1}$. Multiplicar una serie por la constante no nula $(x+2)$ (para $x \\ne -2$) no altera su convergencia ni divergencia, y en $x = -2$ la serie vale $0$. Por lo tanto posee exactamente el mismo radio y los mismos extremos cerrados que el inciso g).',
            formulaKatex:
              'R = \\sqrt[4]{\\frac{1}{3}}, \\qquad x = -2 \\pm \\sqrt[4]{\\frac{1}{3}} \\implies \\pm \\sqrt[4]{\\frac{1}{3}} \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{n^2+1} \\;(\\text{CV abs.})',
            resultKatex: 'I_c = \\left[-2 - \\sqrt[4]{\\frac{1}{3}};\\; -2 + \\sqrt[4]{\\frac{1}{3}}\\right]',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Procedimiento de intervalo de convergencia',
      formula: 'R = \\frac{1}{\\lim \\left|\\frac{a_{n+1}}{a_n}\\right|} \\;\\text{y estudio separado de}\\; x = x_0 \\pm R',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 15 de 16',
    },
    examTraps: [
      {
        title: 'Confundir R = L con R = 1/L o saltear los extremos',
        mistakeType: 'Error clásico de series de potencias',
        explanation:
          'D’Alembert calcula el límite $L$ del cociente de coeficientes, por lo que el radio es $R = 1/L$ (ver Fe de erratas de Resumen 2º p. 14). Además, olvidar analizar $x = x_0 - R$ y $x = x_0 + R$ invalida la respuesta.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En series con potencias de $(x - x_0)^{kn}$ como g) y h), conviene aplicar Cauchy/D’Alembert directamente al término completo $|u_n(x)|$ para despejar $|x - x_0|$ sin equivocarse con el radio.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-37-1',
        author: 'Julián V.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué en 37 b) la serie de x = -1 converge si ln(n) crece al infinito?',
        votes: 14,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $n$ crece mucho más rápido que $\\ln n$: el cociente $b_n = \\frac{\\ln n}{n}$ decrece hacia $0$ a partir de $n = 3$, cumpliendo las dos hipótesis del Criterio de Leibniz.',
            votes: 21,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) [-3;-1]; b) [-1;1); c) {3}; d) (2;5]; e) [-2;0]; f) (-2;0); g) y h) [-2-⁴√(1/3); -2+⁴√(1/3)].',
      katex: '\\text{a) }[-3;-1],\\; \\text{b) }[-1;1),\\; \\text{c) }\\{3\\},\\; \\text{d) }(2;5],\\; \\text{e) }[-2;0],\\; \\text{f) }(-2;0),\\; \\text{g), h) }\\left[-2-\\sqrt[4]{\\tfrac{1}{3}}; -2+\\sqrt[4]{\\tfrac{1}{3}}\\right]',
    },
  },

  // =========================================================================
  // PROBLEMA 38
  // =========================================================================
  {
    id: 'am1-tp8-38',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 38,
    title: 'Series de Maclaurin fundamentales e intervalos de convergencia',
    shortTitle: 'Maclaurin de eˣ, sen x, cos x, 1/(1+x), ln(1+x)',
    shortSummary:
      'Deducir y justificar mediante derivadas en 0 y resto de Lagrange (o serie geométrica / integración término a término) las 5 series de Maclaurin básicas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 38 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Maclaurin', 'Resto de Lagrange', 'Series fundamentales', 'Intervalo de convergencia'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Obtener las series de Maclaurin y el intervalo de convergencia. Justificar.
a) $y = e^x$
b) $y = \\sen x$
c) $y = \\cos x$
d) $y = \\frac{1}{1 + x}$
e) $y = \\ln(1 + x)$`,
    initialData: [
      {
        symbol: 'x_0 = 0',
        label: 'Centro de Maclaurin',
        value: '\\sum_{n=0}^{\\infty} \\frac{f^{(n)}(0)}{n!}\\, x^n',
        unit: 'caso Taylor en 0',
        colorKey: 'distance',
        whyThisData: 'Para que la serie represente a $f(x)$ hace falta además probar $\\lim_{n\\to\\infty} R_n(x) = 0$.',
        mentionInStatement: 'series de Maclaurin',
      },
      {
        symbol: 'R_n(x)',
        label: 'Resto de Lagrange de orden n',
        value: '\\frac{f^{(n+1)}(c)}{(n+1)!}\\, x^{n+1}',
        unit: 'c entre 0 y x',
        colorKey: 'velocity',
        whyThisData: 'Acotar $|R_n(x)|$ demuestra que la serie converge precisamente a $f(x)$ y no a otra función.',
        mentionInStatement: 'Justificar',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'taylor-approx',
      title: 'Aproximación de Maclaurin de y = sen x (hasta grado 7)',
      subtitle: 'Los polinomios de Maclaurin convergen uniformemente sobre cada acotado a sen x en todo ℝ',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4.5, 4.5],
      yRange: [-2.2, 2.2],
      probeInitial: 1.5,
      taylorConfig: {
        x0: 0,
        targetExpr: 'sin(x)',
        maxDegree: 7,
        initialDegree: 5,
        polyExprs: [
          { degree: 1, expr: 'x', label: 'P₁(x) = x' },
          { degree: 3, expr: 'x - x*x*x/6', label: 'P₃(x) = x - x³/6' },
          { degree: 5, expr: 'x - pow(x,3)/6 + pow(x,5)/120', label: 'P₅(x)' },
          { degree: 7, expr: 'x - pow(x,3)/6 + pow(x,5)/120 - pow(x,7)/5040', label: 'P₇(x)' },
        ],
        remainderBoundLabel: 'Converge a sen x para todo x ∈ ℝ',
      },
    },
    strategy: {
      phenomenon:
        'Representación exacta de funciones elementales mediante su serie de potencias centrada en $0$ y justificación rigurosa de la igualdad $f(x) = \\sum c_n x^n$ en su intervalo de convergencia.',
      referenceSystem:
        'Fórmula de Maclaurin con resto de Lagrange para $e^x, \\sen x, \\cos x$; suma de serie geométrica para $\\frac{1}{1+x}$ e integración término a término para $\\ln(1+x)$.',
      roadmap:
        'Para cada función: calcular sus derivadas en $x = 0$ (o derivar de una geométrica), acotar el resto $R_n(x) \\to 0$ para justificar la igualdad, y hallar el intervalo de convergencia con análisis de extremos.',
    },
    glossary: [
      {
        symbol: 'R_n(x) \\to 0',
        name: 'Condición de analiticidad',
        description: 'Garantiza que $\\lim_{n\\to\\infty} P_n(x) = f(x)$ en el intervalo considerado.',
        value: 'suficiente para f(x) = serie',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): y = eˣ',
        questionPrompt: 'Obtener y justificar la serie de Maclaurin de y = eˣ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivadas en 0, resto de Lagrange y convergencia en ℝ',
            explanation:
              'Todas las derivadas verifican $f^{(n)}(x) = e^x \\implies f^{(n)}(0) = 1$. Para cualquier $x \\in \\R$ fijo, en el resto de Lagrange $c$ está entre $0$ y $x$, luego $e^c \\le e^{|x|}$ y acotamos $|R_n(x)|$. (Recordar de TP 8 p. 23 que $\\lim_{n\\to\\infty} \\frac{a^n}{n!} = 0$ para todo $a > 0$.)',
            theoremName: 'Teorema de Taylor-Maclaurin con resto de Lagrange',
            hypotheses: [
              {
                label: 'Regularidad C^∞',
                conditionKatex: 'e^x \\in C^{\\infty}(\\R)',
                verified: true,
                justification: 'La exponencial es infinitamente derivable en todo $\\R$.',
              },
              {
                label: 'Anulación del resto de Lagrange',
                conditionKatex: '|R_n(x)| = \\frac{e^c}{(n+1)!}|x|^{n+1} \\le e^{|x|}\\frac{|x|^{n+1}}{(n+1)!} \\xrightarrow{n\\to\\infty} 0',
                verified: true,
                justification: 'Por consecuencia de D’Alembert, $\\lim_{n\\to\\infty} \\frac{|x|^{n+1}}{(n+1)!} = 0$ para todo $x \\in \\R$.',
              },
            ],
            formulaKatex:
              'e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!} = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots \\qquad (x \\in \\R,\\; R = +\\infty)',
            resultKatex: 'e^x = \\sum_{n=0}^{\\infty} \\frac{x^n}{n!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): y = sen x',
        questionPrompt: 'Obtener y justificar la serie de Maclaurin de y = sen x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivadas cíclicas, resto acotado por |cos/sen| ≤ 1 y dominio ℝ',
            explanation:
              'Las derivadas en $0$ son $0, 1, 0, -1, 0, 1, \\dots$, es decir $f^{(2k)}(0) = 0$ y $f^{(2k+1)}(0) = (-1)^k$. Además $|f^{(n+1)}(c)| \\le 1$ para todo $c \\in \\R$, por lo que $|R_n(x)| \\le \\frac{|x|^{n+1}}{(n+1)!} \\xrightarrow{n\\to\\infty} 0$ para todo $x \\in \\R$.',
            formulaKatex:
              '\\sen x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!} = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots \\qquad (x \\in \\R,\\; R = +\\infty)',
            resultKatex: '\\sen x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n+1)!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): y = cos x',
        questionPrompt: 'Obtener y justificar la serie de Maclaurin de y = cos x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivadas pares en 0 y resto de Lagrange en ℝ',
            explanation:
              'Para $f(x) = \\cos x$, las derivadas en $0$ son $1, 0, -1, 0, 1, \\dots$, es decir $f^{(2n)}(0) = (-1)^n$ y $f^{(2n+1)}(0) = 0$. Nuevamente $|f^{(n+1)}(c)| \\le 1 \\implies |R_n(x)| \\le \\frac{|x|^{n+1}}{(n+1)!} \\to 0$ para todo $x \\in \\R$.',
            formulaKatex:
              '\\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!} = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots \\qquad (x \\in \\R,\\; R = +\\infty)',
            resultKatex: '\\cos x = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n)!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): y = 1/(1 + x)',
        questionPrompt: 'Obtener y justificar la serie de Maclaurin de y = 1/(1 + x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificación con la serie geométrica de razón q = -x',
            explanation:
              'Escribimos $\\frac{1}{1+x} = \\frac{1}{1 - (-x)}$. Por suma de la serie geométrica de primer término $a = 1$ y razón $q = -x$, converge (precisamente a $\\frac{1}{1+x}$) si y solo si $|q| = |x| < 1$. En $x = \\pm 1$ el término $(-1)^n (\\pm 1)^n$ no tiende a $0$, luego diverge en ambos extremos.',
            formulaKatex:
              '\\frac{1}{1 + x} = \\sum_{n=0}^{\\infty} (-1)^n x^n = 1 - x + x^2 - x^3 + \\dots \\qquad (|x| < 1 \\iff x \\in (-1; 1))',
            resultKatex: '\\frac{1}{1 + x} = \\sum_{n=0}^{\\infty} (-1)^n x^n, \\quad x \\in (-1; 1)',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): y = ln(1 + x)',
        questionPrompt: 'Obtener y justificar la serie de Maclaurin de y = ln(1 + x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Integración término a término de 1/(1 + t) y análisis de extremos',
            explanation:
              'Para $|x| < 1$, integramos término a término $\\frac{1}{1+t} = \\sum_{n=0}^\\infty (-1)^n t^n$ entre $0$ y $x$ (conservando $R = 1$). Analizamos ambos extremos: en $x = -1$ diverge ($-\\sum \\frac{1}{n+1}$ armónica); en $x = 1$ converge por Leibniz ($\\sum \\frac{(-1)^n}{n+1}$) y su suma es $\\ln 2$ por continuidad radial (Teorema de Abel).',
            formulaKatex:
              '\\ln(1 + x) = \\int_0^x \\frac{dt}{1 + t} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{n+1}}{n + 1} = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots \\qquad (-1 < x \\le 1)',
            resultKatex: '\\ln(1 + x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{n+1}}{n + 1}, \\quad x \\in (-1; 1]',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tabla básica de Maclaurin',
      formula: 'e^x = \\sum_{0}^{\\infty}\\frac{x^n}{n!},\\; \\sen x = \\sum_0^{\\infty}\\frac{(-1)^n x^{2n+1}}{(2n+1)!},\\; \\cos x = \\sum_0^{\\infty}\\frac{(-1)^n x^{2n}}{(2n)!}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el "1 +" en la serie de eˣ o afirmar que ln(1+x) vale en x = -1',
        mistakeType: 'Error clásico de apuntes (UTNIANOS p. 75)',
        explanation:
          'El término $n = 0$ de $e^x$ es $x^0/0! = 1$ (no arranca en $x$). Además, $\\ln(1+x)$ tiene asíntota en $x = -1$ y la serie diverge allí; solo el extremo derecho $x = 1$ cierra el intervalo $(-1; 1]$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Memorizá estas $5$ series de Maclaurin junto con sus intervalos de validez ($\\R$, $\\R$, $\\R$, $(-1; 1)$ y $(-1; 1]$): son la base para resolver todo el Ejercicio 40 sin recalcular derivadas sucesivas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-38-1',
        author: 'Federico A.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Al integrar término a término 1/(1+x) siempre se conserva exactamente el mismo intervalo de convergencia?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Se conserva el radio $R$ y el intervalo ABIERTO $(-R; R)$, pero en los extremos puede cambiar! Por eso $1/(1+x)$ diverge en $x = 1$, mientras que su integral $\\ln(1+x)$ sí converge en $x = 1$.',
            votes: 22,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'eˣ, sen x, cos x convergen en todo ℝ; 1/(1+x) en (-1; 1); ln(1+x) en (-1; 1].',
      katex: 'e^x, \\sen x, \\cos x \\;(x\\in\\R); \\quad \\frac{1}{1+x} \\;(x\\in(-1;1)); \\quad \\ln(1+x) \\;(x\\in(-1;1])',
    },
  },

  // =========================================================================
  // PROBLEMA 39
  // =========================================================================
  {
    id: 'am1-tp8-39',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 39,
    title: 'Validez de igualdades con la serie de Maclaurin de ln(1 + x)',
    shortTitle: 'Validez de igualdades con ln(1+x)',
    shortSummary:
      'Decidir si son verdaderas ln(1,2) = ∑ (-1)ⁿ⁺¹ (0,2)ⁿ/n (V, pues 0,2 ∈ (-1; 1]) y ln(3) = ∑ (-1)ⁿ⁺¹ 2ⁿ/n (F, pues x = 2 queda fuera del intervalo y la serie diverge).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 39 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Intervalo de convergencia', 'Maclaurin de ln(1+x)', 'Verdadero o Falso'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Decir si las siguientes igualdades son verdaderas. Justificar:
a) $\\ln(1{,}2) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} (0{,}2)^n}{n}$
b) $\\ln(3) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} 2^n}{n}$`,
    initialData: [
      {
        symbol: 'I_c',
        label: 'Intervalo de validez de ln(1+x)',
        value: 'x \\in (-1; 1]',
        unit: 'centro 0, R = 1',
        colorKey: 'distance',
        whyThisData: 'La igualdad $\\ln(1+x) = \\sum_{n=1}^\\infty \\frac{(-1)^{n+1}x^n}{n}$ solo rige dentro de $(-1; 1]$.',
        mentionInStatement: 'igualdades con ln(1,2) y ln(3)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'taylor-approx',
      title: 'Dominio de validez de ln(1+x): x = 0,2 dentro vs. x = 2 fuera',
      subtitle: 'Polinomios de Maclaurin de ln(1+x) aproximan la curva solo en (-1; 1]; en x = 2 divergen',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.9, 2.3],
      yRange: [-1.5, 2],
      probeInitial: 0.2,
      taylorConfig: {
        x0: 0,
        targetExpr: 'x > -1 ? ln(1 + x) : NaN',
        maxDegree: 4,
        initialDegree: 3,
        polyExprs: [
          { degree: 1, expr: 'x', label: 'P₁(x) = x' },
          { degree: 2, expr: 'x - x*x/2', label: 'P₂(x)' },
          { degree: 3, expr: 'x - x*x/2 + x*x*x/3', label: 'P₃(x)' },
          { degree: 4, expr: 'x - x*x/2 + x*x*x/3 - pow(x,4)/4', label: 'P₄(x)' },
        ],
        remainderBoundLabel: 'Válido para x ∈ (-1; 1]; diverge si |x| > 1',
      },
    },
    strategy: {
      phenomenon:
        'Evaluación puntual de una serie de potencias dentro y fuera de su intervalo de convergencia.',
      referenceSystem:
        'Serie $\\ln(1+x) = \\sum_{n=1}^\\infty \\frac{(-1)^{n+1} x^n}{n}$ válida para $x \\in (-1; 1]$ (Problema 38 e).',
      roadmap:
        'Identificar el valor de $x$ en cada igualdad $\\ln(1 + x)$ y verificar si $x \\in (-1; 1]$; en caso contrario, mostrar la divergencia de la serie numérica por falla de la condición necesaria.',
    },
    glossary: [
      {
        symbol: 'x \\in (-1; 1]',
        name: 'Dominio de convergencia',
        description: 'Único conjunto donde la serie de $\\ln(1+x)$ converge y equivale al logaritmo.',
        value: 'R = 1 en x₀ = 0',
        colorKey: 'velocity',
        status: 'Dato inicial',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): ln(1,2) = ∑ (-1)ⁿ⁺¹ (0,2)ⁿ / n',
        questionPrompt: 'Determinar si la igualdad para ln(1,2) es verdadera.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comprobación de pertenencia al intervalo (-1; 1]',
            explanation:
              'Escribimos $1{,}2 = 1 + 0{,}2$, de modo que corresponde a evaluar la serie de Maclaurin de $\\ln(1 + x)$ en $x = 0{,}2$. Como $0{,}2 \\in (-1; 1]$, el punto pertenece al intervalo de convergencia donde la serie representa exactamente a $\\ln(1 + x)$.',
            theoremName: 'Convergencia de la serie de Maclaurin de ln(1+x)',
            hypotheses: [
              {
                label: 'Pertenencia al intervalo de validez',
                conditionKatex: 'x = 0{,}2 \\in (-1; 1]',
                verified: true,
                justification: '$|0{,}2| = 0{,}2 < 1 = R$.',
              },
            ],
            formulaKatex:
              '\\ln(1 + 0{,}2) = \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1}(0{,}2)^n}{n} \\implies \\text{VERDADERA}',
            resultKatex: '\\text{Verdadera}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): ln(3) = ∑ (-1)ⁿ⁺¹ 2ⁿ / n',
        questionPrompt: 'Determinar si la igualdad para ln(3) es verdadera.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comprobación fuera del intervalo (-1; 1] y divergencia',
            explanation:
              'Aquí $3 = 1 + 2$, es decir $x = 2 \\notin (-1; 1]$. Al evaluar la serie numérica en $x = 2$, el módulo del término general tiende a $+\\infty \\ne 0$, violando la condición necesaria de convergencia: la serie diverge mientras que $\\ln 3$ es un número real finito.',
            formulaKatex:
              '\\lim_{n\\to\\infty} \\left|\\frac{(-1)^{n+1} 2^n}{n}\\right| = \\lim_{n\\to\\infty} \\frac{2^n}{n} = +\\infty \\ne 0 \\implies \\sum_{n=1}^{\\infty} \\frac{(-1)^{n+1} 2^n}{n} \\;\\text{diverge}',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Serie de Maclaurin de ln(1 + x)',
      formula: '\\ln(1+x) = \\sum_{n=1}^{\\infty}\\frac{(-1)^{n+1}x^n}{n} \\iff x \\in (-1; 1]',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 16',
    },
    examTraps: [
      {
        title: 'Sustituir x = 2 mecánicamente sin chequear el radio de convergencia',
        mistakeType: 'Error de extrapolación fuera de R',
        explanation:
          'Una serie de potencias solo iguala a la función dentro de su intervalo de convergencia; fuera de él la serie diverge aunque la función esté bien definida.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Para calcular $\\ln 3$ con series convergentes se usaría $\\ln 3 = -\\ln(1/3) = -\\ln(1 - 2/3)$ donde $x = -2/3 \\in (-1; 1]$, o la serie de $\\ln\\!\\left(\\frac{1+u}{1-u}\\right)$ con $u = 1/2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-39-1',
        author: 'Nadia P.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo demuestro rápido que 2ⁿ / n → +∞ sin derivar?',
        votes: 5,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por D’Alembert de sucesiones ($\\frac{a_{n+1}}{a_n} = \\frac{2n}{n+1} \\to 2 > 1 \\implies a_n \\to +\\infty$) o usando la propiedad del Problema 29 a).',
            votes: 9,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Verdadera (x = 0,2 ∈ (-1; 1]). b) Falsa (x = 2 ∉ (-1; 1], la serie diverge).',
      katex: 'a)\\; \\text{Verdadera}, \\qquad b)\\; \\text{Falsa}',
    },
  },

  // =========================================================================
  // PROBLEMA 40
  // =========================================================================
  {
    id: 'am1-tp8-40',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 40,
    title: 'Desarrollos de Maclaurin por sustitución, álgebra, derivación e integración (13 incisos)',
    shortTitle: 'Maclaurin por propiedades (a–m)',
    shortSummary:
      'Obtener los 13 desarrollos de Maclaurin (a–m) y sus intervalos de convergencia usando sustituciones, identidades trigonométricas, derivación e integración término a término.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 40 (Práctica 8)',
    difficulty: 'Avanzado',
    tags: ['Series de potencias', 'Derivación término a término', 'Integración término a término', 'Maclaurin'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Usando los desarrollos anteriores y las propiedades de series de potencias, hallar los desarrollos de Maclaurin de las siguientes funciones e indicar el intervalo de convergencia:
a) $f(x) = \\frac{1}{1 - x}$
b) $f(x) = \\frac{1}{1 - x^2}$
c) $f(x) = \\frac{1}{2 - 3x}$
d) $f(x) = e^{-3x}$
e) $f(x) = \\sen(\\pi x)$
f) $f(x) = \\ln(1 + 4x)$
g) $f(x) = x e^{-2x}$
h) $f(x) = \\cosh x$
i) $f(x) = \\cos^2 x$
j) $f(x) = \\frac{x}{x^2 + 4}$
k) $f(x) = \\frac{1}{(x + 1)^2}$
l) $f(x) = \\int_0^x e^{-u^2}\\,du$
m) $f(x) = \\begin{cases} \\frac{\\sen x}{x} & \\text{si } x \\ne 0 \\\\ 1 & \\text{si } x = 0 \\end{cases}$`,
    initialData: [
      {
        symbol: 'u = g(x)',
        label: 'Sustitución en series conocidas',
        value: 'e^u,\\; \\sen u,\\; \\cos u,\\; \\frac{1}{1+u},\\; \\ln(1+u)',
        unit: 'sin derivar n veces',
        colorKey: 'distance',
        whyThisData: 'Reemplazar $u = kx$ o $u = x^2$ mantiene la validez en el intervalo donde $u(x)$ pertenece al intervalo original.',
        mentionInStatement: 'desarrollos anteriores y propiedades',
      },
      {
        symbol: 'D / \\int',
        label: 'Derivación e integración término a término',
        value: '\\text{conservan } R,\\; \\text{reanalizar extremos}',
        unit: 'en (-R; R)',
        colorKey: 'velocity',
        whyThisData: 'Necesarias en k) $1/(1+x)^2 = -(1/(1+x))\'$ y l) $\\int_0^x e^{-u^2}\\,du$.',
        mentionInStatement: 'propiedades de series de potencias',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'taylor-approx',
      title: 'Aproximación de Maclaurin 40 m): sen(x)/x en x₀ = 0',
      subtitle: 'La serie ∑ (-1)ⁿ x^(2n) / (2n+1)! converge a sen(x)/x para todo x ∈ ℝ y vale 1 en x = 0',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-6.5, 6.5],
      yRange: [-0.5, 1.3],
      probeInitial: 1,
      taylorConfig: {
        x0: 0,
        targetExpr: 'abs(x) > 0.0001 ? sin(x)/x : 1',
        maxDegree: 6,
        initialDegree: 4,
        polyExprs: [
          { degree: 2, expr: '1 - x*x/6', label: 'P₂(x) = 1 - x²/6' },
          { degree: 4, expr: '1 - x*x/6 + pow(x,4)/120', label: 'P₄(x)' },
          { degree: 6, expr: '1 - x*x/6 + pow(x,4)/120 - pow(x,6)/5040', label: 'P₆(x)' },
        ],
        remainderBoundLabel: 'Converge para todo x ∈ ℝ',
      },
    },
    strategy: {
      phenomenon:
        'Construcción de nuevas series de Maclaurin por sustitución algebraica, operaciones lineales, derivación o integración término a término de las 5 series base.',
      referenceSystem:
        'Centro $x_0 = 0$; en cada caso trasladamos el intervalo de convergencia del argumento $u(x)$ y verificamos los extremos si $R < +\\infty$.',
      roadmap:
        'Resolver los $13$ incisos agrupando sustituciones en geométricas ($a, b, c, j$), en exponenciales/trigonométricas/hiperbólicas ($d, e, g, h, i, m$), en logaritmos ($f$), derivación ($k$) e integración ($l$).',
    },
    glossary: [
      {
        symbol: 'f(x) = \\sum c_n x^n',
        name: 'Unicidad de la serie de Maclaurin',
        description: 'Cualquier serie convergente que iguale a $f$ en un entorno de $0$ es su única serie de Maclaurin.',
        value: 'c_n = f^(n)(0)/n!',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): f(x) = 1/(1 - x)',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = 1/(1 - x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución u = -x en 1/(1 + u)',
            explanation:
              'Reemplazando $u = -x$ en $\\frac{1}{1+u} = \\sum_{n=0}^\\infty (-1)^n u^n$ (válida para $|u| < 1$), se obtiene la geométrica estándar; en $x = \\pm 1$ el término general $(\\pm 1)^n$ no tiende a $0$.',
            formulaKatex:
              '\\frac{1}{1 - x} = \\sum_{n=0}^{\\infty} x^n, \\qquad |x| < 1 \\iff x \\in (-1; 1)',
            resultKatex: '\\sum_{n=0}^{\\infty} x^n, \\quad |x| < 1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): f(x) = 1/(1 - x²)',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = 1/(1 - x²).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución u = x² en 1/(1 - u)',
            explanation:
              'Reemplazando $u = x^2$ en el inciso a), converge para $|x^2| < 1 \\iff |x| < 1$. En $x = \\pm 1$ los términos valen $1 \\not\\to 0$ (diverge).',
            formulaKatex:
              '\\frac{1}{1 - x^2} = \\sum_{n=0}^{\\infty} (x^2)^n = \\sum_{n=0}^{\\infty} x^{2n}, \\qquad |x| < 1 \\iff x \\in (-1; 1)',
            resultKatex: '\\sum_{n=0}^{\\infty} x^{2n}, \\quad |x| < 1',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): f(x) = 1/(2 - 3x)',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = 1/(2 - 3x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización del denominador y serie geométrica',
            explanation:
              'Sacamos factor común $2$ para llevar a la forma $\\frac{1}{1 - u}$ con $u = \\frac{3x}{2}$. Converge para $\\left|\\frac{3x}{2}\\right| < 1 \\iff |x| < \\frac{2}{3}$ (en $x = \\pm 2/3$ el término $\\frac{1}{2}(\\pm 1)^n \\not\\to 0$).',
            formulaKatex:
              '\\frac{1}{2 - 3x} = \\frac{1}{2}\\cdot\\frac{1}{1 - \\frac{3x}{2}} = \\frac{1}{2}\\sum_{n=0}^{\\infty} \\left(\\frac{3x}{2}\\right)^n = \\sum_{n=0}^{\\infty} \\frac{3^n x^n}{2^{n+1}}, \\qquad |x| < \\frac{2}{3}',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{3^n x^n}{2^{n+1}}, \\quad |x| < \\frac{2}{3}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): f(x) = e⁻³ˣ',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = e⁻³ˣ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución u = -3x en eᵘ',
            explanation:
              'Como $e^u = \\sum_{n=0}^\\infty \\frac{u^n}{n!}$ vale para todo $u \\in \\R$, sustituyendo $u = -3x$ converge para todo $x \\in \\R$.',
            formulaKatex:
              'e^{-3x} = \\sum_{n=0}^{\\infty} \\frac{(-3x)^n}{n!} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 3^n x^n}{n!}, \\qquad x \\in \\R',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n 3^n x^n}{n!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): f(x) = sen(πx)',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = sen(πx).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución u = πx en sen u',
            explanation:
              'Como la serie de $\\sen u$ converge en todo $\\R$, reemplazando $u = \\pi x$ se mantiene válida para todo $x \\in \\R$.',
            formulaKatex:
              '\\sen(\\pi x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n (\\pi x)^{2n+1}}{(2n+1)!} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n \\pi^{2n+1} x^{2n+1}}{(2n+1)!}, \\qquad x \\in \\R',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n \\pi^{2n+1} x^{2n+1}}{(2n+1)!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): f(x) = ln(1 + 4x)',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = ln(1 + 4x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución u = 4x en ln(1 + u) y traslado de extremos',
            explanation:
              'La serie de $\\ln(1 + u)$ converge exactamente cuando $-1 < u \\le 1$. Imponiendo $-1 < 4x \\le 1$ resulta $-\\frac{1}{4} < x \\le \\frac{1}{4}$ (en $x = -1/4$ queda armónica divergente; en $x = 1/4$ queda alternada armónica convergente).',
            formulaKatex:
              '\\ln(1 + 4x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n (4x)^{n+1}}{n + 1} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 4^{n+1} x^{n+1}}{n + 1}, \\qquad -\\frac{1}{4} < x \\le \\frac{1}{4}',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n 4^{n+1} x^{n+1}}{n + 1}, \\quad x \\in \\left(-\\frac{1}{4}; \\frac{1}{4}\\right]',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): f(x) = x e⁻²ˣ',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = x e⁻²ˣ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución u = -2x y producto por x',
            explanation:
              'Multiplicar la serie de $e^{-2x}$ (válida en $\\R$) por $x$ conserva la convergencia en todo $\\R$.',
            formulaKatex:
              'x e^{-2x} = x \\sum_{n=0}^{\\infty} \\frac{(-2x)^n}{n!} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n 2^n x^{n+1}}{n!}, \\qquad x \\in \\R',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n 2^n x^{n+1}}{n!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): f(x) = cosh x',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = cosh x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Semisuma de eˣ y e⁻ˣ',
            explanation:
              'Usando $\\cosh x = \\frac{e^x + e^{-x}}{2}$, los términos de exponente impar se cancelan y los pares se duplican y dividen por $2$, convergiendo en todo $\\R$.',
            formulaKatex:
              '\\cosh x = \\frac{1}{2}\\left(\\sum_{k=0}^{\\infty} \\frac{x^k}{k!} + \\sum_{k=0}^{\\infty} \\frac{(-1)^k x^k}{k!}\\right) = \\sum_{n=0}^{\\infty} \\frac{x^{2n}}{(2n)!}, \\qquad x \\in \\R',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{x^{2n}}{(2n)!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i): f(x) = cos² x',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = cos² x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identidad del ángulo doble y sustitución u = 2x en cos u',
            explanation:
              'Por la identidad $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$, reemplazamos $u = 2x$ en $\\cos u$ (válida en todo $\\R$) y agrupamos el término independiente $n = 0$ ($\\frac{1+1}{2} = 1$).',
            formulaKatex:
              '\\cos^2 x = \\frac{1}{2} + \\frac{1}{2}\\sum_{n=0}^{\\infty} \\frac{(-1)^n (2x)^{2n}}{(2n)!} = 1 + \\sum_{n=1}^{\\infty} \\frac{(-1)^n 2^{2n-1} x^{2n}}{(2n)!}, \\qquad x \\in \\R',
            resultKatex: '1 + \\sum_{n=1}^{\\infty} \\frac{(-1)^n 2^{2n-1} x^{2n}}{(2n)!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'j',
        title: 'Inciso j): f(x) = x/(x² + 4)',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = x/(x² + 4).',
        steps: [
          {
            stepNumber: 1,
            title: 'Reducción a 1/(1 + u) con u = x²/4',
            explanation:
              'Factorizamos $4$ del denominador: $\\frac{x}{x^2+4} = \\frac{x}{4}\\cdot\\frac{1}{1 + x^2/4}$. Converge cuando $\\left|\\frac{x^2}{4}\\right| < 1 \\iff |x| < 2$. En $x = \\pm 2$ el término general vale $\\frac{(-1)^n (\\pm 2)^{2n+1}}{4^{n+1}} = \\pm \\frac{(-1)^n}{2} \\not\\to 0$, por lo que diverge en ambos extremos.',
            formulaKatex:
              '\\frac{x}{x^2 + 4} = \\frac{x}{4}\\sum_{n=0}^{\\infty} (-1)^n \\left(\\frac{x^2}{4}\\right)^n = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{4^{n+1}}, \\qquad |x| < 2 \\iff x \\in (-2; 2)',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{4^{n+1}}, \\quad |x| < 2',
          },
        ],
      },
      {
        letter: 'k',
        title: 'Inciso k): f(x) = 1/(x + 1)²',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de f(x) = 1/(x + 1)².',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación término a término de 1/(1 + x)',
            explanation:
              'Como $\\frac{d}{dx}\\left(-\\frac{1}{1+x}\\right) = \\frac{1}{(1+x)^2}$, derivamos término a término la serie de $-\\frac{1}{1+x} = \\sum_{n=0}^\\infty (-1)^{n+1} x^n$ en $(-1; 1)$. Al derivar se conserva $R = 1$, y en los extremos $x = \\pm 1$ el módulo del término es $n \\to +\\infty \\ne 0$ (diverge).',
            theoremName: 'Derivación término a término de series de potencias',
            hypotheses: [
              {
                label: 'Interior del intervalo de convergencia',
                conditionKatex: 'x \\in (-1; 1)',
                verified: true,
                justification: 'La derivada término a término rige en el mismo intervalo abierto $(-R; R) = (-1; 1)$.',
              },
            ],
            formulaKatex:
              '\\frac{1}{(1 + x)^2} = -\\frac{d}{dx}\\left(\\sum_{n=0}^{\\infty} (-1)^n x^n\\right) = \\sum_{n=1}^{\\infty} (-1)^{n+1} n\\, x^{n-1}, \\qquad |x| < 1',
            resultKatex: '\\sum_{n=1}^{\\infty} (-1)^{n+1} n\\, x^{n-1}, \\quad x \\in (-1; 1)',
          },
        ],
      },
      {
        letter: 'l',
        title: 'Inciso l): f(x) = ∫₀ˣ e⁻ᵘ² du',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de ∫₀ˣ e⁻ᵘ² du.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución e⁻ᵘ² e integración término a término',
            explanation:
              'Sustituyendo $-u^2$ en $e^w$ se obtiene $e^{-u^2} = \\sum_{n=0}^\\infty \\frac{(-1)^n u^{2n}}{n!}$, convergente para todo $u \\in \\R$. Integrando término a término entre $0$ y $x$ se mantiene el radio $R = +\\infty$.',
            theoremName: 'Integración término a término de series de potencias',
            hypotheses: [
              {
                label: 'Convergencia en todo ℝ',
                conditionKatex: 'e^{-u^2} = \\sum_{n=0}^{\\infty} \\frac{(-1)^n u^{2n}}{n!} \\; \\forall u \\in \\R',
                verified: true,
                justification: 'Radio $R = +\\infty$, por lo que es integrable término a término en $[0; x]$ para todo $x \\in \\R$.',
              },
            ],
            formulaKatex:
              '\\int_0^x e^{-u^2}\\,du = \\sum_{n=0}^{\\infty} \\frac{(-1)^n}{n!} \\int_0^x u^{2n}\\,du = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n + 1)\\,n!}, \\qquad x \\in \\R',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n+1}}{(2n + 1)\\,n!}, \\quad x \\in \\R',
          },
        ],
      },
      {
        letter: 'm',
        title: 'Inciso m): f(x) = sen(x)/x si x ≠ 0; 1 si x = 0',
        questionPrompt: 'Hallar la serie de Maclaurin y el intervalo de convergencia de la extensión continua de sen(x)/x.',
        steps: [
          {
            stepNumber: 1,
            title: 'División por x en la serie de sen x y verificación en x = 0',
            explanation:
              'Para $x \\ne 0$, dividimos cada sumando de $\\sen x = \\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n+1}}{(2n+1)!}$ por $x$, obteniendo $\\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n}}{(2n+1)!}$. En $x = 0$, el término $n = 0$ de esta serie vale $\\frac{(-1)^0 0^0}{1!} = 1 = f(0)$ (y todos los posteriores son $0$), por lo que la serie coincide con $f(x)$ en todo $\\R$.',
            formulaKatex:
              'f(x) = \\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n + 1)!} = 1 - \\frac{x^2}{3!} + \\frac{x^4}{5!} - \\dots \\qquad (x \\in \\R)',
            resultKatex: '\\sum_{n=0}^{\\infty} \\frac{(-1)^n x^{2n}}{(2n + 1)!}, \\quad x \\in \\R',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedades operativas de series de potencias',
      formula: '\\left(\\sum a_n x^n\\right)\' = \\sum n a_n x^{n-1}, \\quad \\int_0^x \\left(\\sum a_n t^n\\right)dt = \\sum \\frac{a_n x^{n+1}}{n+1} \\;\\text{en } (-R; R)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 16',
    },
    examTraps: [
      {
        title: 'Asumir |x| < 1 en 1/(2 - 3x) o en ln(1 + 4x) sin reescalar',
        mistakeType: 'Error de radio al sustituir u = kx',
        explanation:
          'El intervalo de validez se aplica a la variable sustituida $u$: en $1/(2-3x)$ exige $|3x/2| < 1 \\implies |x| < 2/3$; en $\\ln(1+4x)$ exige $-1 < 4x \\le 1 \\implies -1/4 < x \\le 1/4$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'El inciso l) muestra la utilidad real de las series de potencias: $e^{-u^2}$ no tiene primitiva elemental, pero su serie permite calcular $\\int_0^x e^{-u^2}\\,du$ con precisión arbitraria mediante la cota de Leibniz!',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-40-1',
        author: 'Agustín T.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En 40 m) por qué el término n = 0 evaluado en x = 0 da 1?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por convención estándar en series de potencias, el término constante ($n = 0$) es $c_0 = \\frac{(-1)^0}{1!} = 1$, mientras que para $n \\ge 1$ las potencias $0^{2n} = 0$ se anulan, dando suma $1 = f(0)$.',
            votes: 16,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Los 13 desarrollos coinciden con las series deducidas y sus respectivos intervalos de convergencia.',
      katex: '\\text{a), b), k) } |x|<1;\\; \\text{c) } |x|<\\tfrac{2}{3};\\; \\text{f) } (-\\tfrac{1}{4};\\tfrac{1}{4}];\\; \\text{j) } |x|<2;\\; \\text{d), e), g), h), i), l), m) } x\\in\\R',
    },
  },

  // =========================================================================
  // PROBLEMA 41
  // =========================================================================
  {
    id: 'am1-tp8-41',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 41,
    title: 'Serie de Maclaurin de (3x - 1)/(x² - 1) vía fracciones simples',
    shortTitle: 'Maclaurin por fracciones simples',
    shortSummary:
      'Descomponer (3x - 1)/(x² - 1) en 1/(x - 1) + 2/(x + 1), expandir cada fracción como serie geométrica y combinarlas en ∑ (-1 + 2(-1)ⁿ) xⁿ para |x| < 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 41 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Fracciones simples', 'Maclaurin', 'Series geométricas', 'Intervalo de convergencia'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Recurriendo a la descomposición en fracciones simples y teniendo en cuenta desarrollos de series conocidas, obtener la serie de Maclaurin de $f(x) = \\frac{3x - 1}{x^2 - 1}$.`,
    initialData: [
      {
        symbol: 'f(x)',
        label: 'Función racional propia',
        value: '\\frac{3x - 1}{(x - 1)(x + 1)}',
        unit: 'x ≠ ±1',
        colorKey: 'distance',
        whyThisData: 'El grado del numerador ($1$) es menor que el del denominador ($2$), por lo que admite fracciones simples directas sin división previa.',
        mentionInStatement: 'descomposición en fracciones simples',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'taylor-approx',
      title: 'Serie de Maclaurin de f(x) = (3x - 1)/(x² - 1) en (-1; 1)',
      subtitle: 'Polinomios parciales de ∑ (-1 + 2(-1)ⁿ) xⁿ convergiendo a f(x) únicamente dentro de (-1; 1)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.4, 1.4],
      yRange: [-5, 5],
      probeInitial: 0.4,
      taylorConfig: {
        x0: 0,
        targetExpr: 'abs(x*x - 1) > 0.05 ? (3*x - 1)/(x*x - 1) : NaN',
        maxDegree: 5,
        initialDegree: 4,
        polyExprs: [
          { degree: 2, expr: '1 - 3*x + x*x', label: 'P₂(x) = 1 - 3x + x²' },
          { degree: 4, expr: '1 - 3*x + x*x - 3*pow(x,3) + pow(x,4)', label: 'P₄(x)' },
          { degree: 5, expr: '1 - 3*x + x*x - 3*pow(x,3) + pow(x,4) - 3*pow(x,5)', label: 'P₅(x)' },
        ],
        remainderBoundLabel: 'Converge en (-1; 1) entre las A.V. x = ±1',
      },
    },
    strategy: {
      phenomenon:
        'Expansión en serie de Maclaurin de una función racional mediante descomposición en suma de fracciones simples de tipo geométrico.',
      referenceSystem:
        'Entorno del origen $|x| < 1$, limitado por los dos polos $x = \\pm 1$ más cercanos a $x_0 = 0$.',
      roadmap:
        '1) Descomponer $\\frac{3x - 1}{x^2 - 1} = \\frac{A}{x - 1} + \\frac{B}{x + 1}$. 2) Llevar cada fracción a la forma geométrica $\\frac{1}{1 \\mp x}$. 3) Sumar ambas series en $|x| < 1$ y chequear que diverge en $x = \\pm 1$.',
    },
    glossary: [
      {
        symbol: 'A, B',
        name: 'Coeficientes de fracciones simples',
        description: 'Constantes reales de la descomposición sobre raíces reales simples $x = 1$ y $x = -1$.',
        value: 'A = 1, B = 2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Descomposición en fracciones simples',
        explanation:
          'Factorizamos $x^2 - 1 = (x - 1)(x + 1)$ y planteamos fracciones simples de Caso I (raíces reales simples).',
        formulaKatex:
          '\\frac{3x - 1}{x^2 - 1} = \\frac{A}{x - 1} + \\frac{B}{x + 1} \\implies 3x - 1 = A(x + 1) + B(x - 1)',
        resultKatex: 'x = 1 \\implies 2 = 2A \\implies A = 1; \\quad x = -1 \\implies -4 = -2B \\implies B = 2',
      },
      {
        stepNumber: 2,
        title: 'Reescritura como series geométricas y suma en (-1; 1)',
        explanation:
          'Escribimos $\\frac{1}{x - 1} = -\\frac{1}{1 - x}$ y $\\frac{2}{x + 1} = \\frac{2}{1 + x}$. Ambas series geométricas convergen para $|x| < 1$. Aplicamos linealidad de series convergentes y verificamos los extremos $x = \\pm 1$ (donde la función ni siquiera está definida y el término general alterna entre $1$ y $-3$, sin tender a $0$).',
        theoremName: 'Linealidad de series convergentes',
        hypotheses: [
          {
            label: 'Convergencia común de ambas series',
            conditionKatex: '|x| < 1',
            verified: true,
            justification: 'Tanto $\\sum x^n$ como $\\sum (-1)^n x^n$ convergen absolutamente en $(-1; 1)$.',
          },
        ],
        formulaKatex:
          '\\begin{aligned}' +
          'f(x) &= -\\frac{1}{1 - x} + \\frac{2}{1 + x} = -\\sum_{n=0}^{\\infty} x^n + 2\\sum_{n=0}^{\\infty} (-1)^n x^n \\\\' +
          '&= \\sum_{n=0}^{\\infty} \\left(-1 + 2(-1)^n\\right) x^n = 1 - 3x + x^2 - 3x^3 + x^4 - \\dots \\qquad (|x| < 1)' +
          '\\end{aligned}',
        resultKatex: 'f(x) = \\sum_{n=0}^{\\infty} \\left(-1 + 2(-1)^n\\right) x^n, \\quad |x| < 1',
        keyTakeaway: 'Verificá siempre los primeros coeficientes evaluando en $x = 0$: $(-1 + 2(1)) = 1 = f(0)$ y $(-1 + 2(-1)) = -3 = f\'(0)$.',
      },
    ],
    referenceFormula: {
      title: 'Fracciones simples + Serie geométrica',
      formula: '\\frac{A}{x - 1} + \\frac{B}{x + 1} = -A\\sum_{n=0}^{\\infty} x^n + B\\sum_{n=0}^{\\infty} (-1)^n x^n \\quad (|x| < 1)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el signo menos al pasar 1/(x - 1) a -1/(1 - x)',
        mistakeType: 'Error algebraico frecuente',
        explanation:
          '$\\frac{1}{1 - x} = \\sum x^n$, mientras que $\\frac{1}{x - 1} = -\\frac{1}{1 - x} = -\\sum x^n$. Sin ese signo menos, $f(0)$ daría $3$ en vez de $1$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'El radio de convergencia de la serie de Maclaurin de una función racional coincide siempre con la distancia del centro $x_0 = 0$ a su raíz real (o compleja) del denominador más cercana; aquí los polos están en $x = \\pm 1$, luego $R = 1$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-41-1',
        author: 'Paula H.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta evaluar los extremos si f(x) tiene asíntotas verticales en x = ±1?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Siempre conviene mencionarlo explícitamente en una línea: en $x = \\pm 1$ el término general vale $-1 + 2(-1)^n$ (o $(-1\\pm 2)^n$), que no tiende a $0$, por lo que diverge en ambos extremos.',
            votes: 12,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'f(x) = ∑_{n=0}^∞ (-1 + 2(-1)ⁿ) xⁿ para |x| < 1.',
      katex: 'f(x) = \\sum_{n=0}^{\\infty} \\left(-1 + 2(-1)^n\\right) x^n, \\qquad |x| < 1',
    },
  },

  // =========================================================================
  // PROBLEMA 42
  // =========================================================================
  {
    id: 'am1-tp8-42',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 42,
    title: 'Cálculo de límites indeterminados 0/0 mediante desarrollos en serie',
    shortTitle: 'Límites mediante series (a–b)',
    shortSummary:
      'Calcular lim_{x→0} (1 - cos x)/x² = 1/2 y lim_{x→0} (eˣ - e⁻ˣ)/sen x = 2 sustituyendo las series de Maclaurin en un entorno reducido del origen.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 42 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Límites con series', 'Indeterminación 0/0', 'Maclaurin'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Usando desarrollos en serie, calcule:
a) $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x^2}$
b) $\\lim_{x\\to 0} \\frac{e^x - e^{-x}}{\\sen x}$`,
    initialData: [
      {
        symbol: 'x \\to 0',
        label: 'Entorno del origen',
        value: '0/0',
        unit: 'indeterminación salvada',
        colorKey: 'velocity',
        whyThisData: 'Todas las series involucradas ($\\cos x, e^x, e^{-x}, \\sen x$) convergen en todo $\\R$, y su suma dividida por la potencia líder es continua en $x = 0$.',
        mentionInStatement: 'Usando desarrollos en serie',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Límite 42 b): (eˣ - e⁻ˣ)/sen x → 2 cuando x → 0',
      subtitle: 'Aproximación local mediante Maclaurin muestra la cancelación de x y el límite L = 2',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.5, 1.5],
      yRange: [0.5, 3.5],
      probeInitial: 0.2,
      curves: [
        {
          id: 'quot',
          label: '(eˣ - e⁻ˣ)/sen x',
          expr: 'abs(x) > 0.001 ? (exp(x) - exp(-x))/sin(x) : NaN',
          color: '#38bdf8',
        },
      ],
      limitConfig: {
        x0: 0,
        limitValue: 2,
        expr: '(exp(x) - exp(-x))/sin(x)',
      },
    },
    strategy: {
      phenomenon:
        'Resolución algebraica de indeterminaciones $0/0$ en $x \\to 0$ reemplazando funciones trascendentes por sus series de Maclaurin y simplificando la potencia común.',
      referenceSystem:
        'Entorno reducido $E^*(0; r)$ donde $x \\ne 0$ permite simplificar $x^k$ y luego evaluar por continuidad de las series de potencias.',
      roadmap:
        'a) Reemplazar $\\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$, simplificar $x^2$ y pasar al límite. b) Reemplazar $e^x - e^{-x} = 2\\sum \\frac{x^{2n+1}}{(2n+1)!}$ y $\\sen x$, simplificar $x$ y evaluar en $x = 0$.',
    },
    glossary: [
      {
        symbol: 'x^k',
        name: 'Orden infinitesimal dominante',
        description: 'Menor potencia no nula en el desarrollo alrededor de $x = 0$.',
        value: 'x² en a), x en b)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): lim_{x→0} (1 - cos x)/x²',
        questionPrompt: 'Calcular el límite de (1 - cos x)/x² cuando x → 0 usando series.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución de la serie de cos x y simplificación por x²',
            explanation:
              'Reemplazamos $\\cos x = \\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n}}{(2n)!} = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} - \\dots$ (convergente en todo $\\R$). Para $x \\ne 0$, cancelamos el $1$, dividimos término a término por $x^2$ y aplicamos la continuidad de la serie de potencias resultante en $x = 0$.',
            theoremName: 'Continuidad de series de potencias en su intervalo abierto',
            hypotheses: [
              {
                label: 'Radio de convergencia positivo',
                conditionKatex: 'R = +\\infty > 0',
                verified: true,
                justification: 'La serie resultante $\\sum_{n=1}^\\infty \\frac{(-1)^{n+1} x^{2n-2}}{(2n)!}$ converge en todo $\\R$ y es continua en $x = 0$.',
              },
            ],
            formulaKatex:
              '\\lim_{x\\to 0} \\frac{1 - \\left(1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots\\right)}{x^2} = \\lim_{x\\to 0} \\left(\\frac{1}{2} - \\frac{x^2}{24} + \\dots\\right) = \\frac{1}{2}',
            resultKatex: '\\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): lim_{x→0} (eˣ - e⁻ˣ)/sen x',
        questionPrompt: 'Calcular el límite de (eˣ - e⁻ˣ)/sen x cuando x → 0 usando series.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desarrollo de numerador y denominador y cancelación de x',
            explanation:
              'Restando $e^{-x}$ de $e^x$ se cancelan las potencias pares y quedan solo las impares duplicadas: $e^x - e^{-x} = 2\\left(x + \\frac{x^3}{3!} + \\frac{x^5}{5!} + \\dots\\right)$. Dividimos numerador y denominador por $x \\ne 0$ y evaluamos ambas series continuas en $x = 0$.',
            formulaKatex:
              '\\lim_{x\\to 0} \\frac{2\\left(x + \\frac{x^3}{6} + \\dots\\right)}{x - \\frac{x^3}{6} + \\dots} = \\lim_{x\\to 0} \\frac{2 + \\frac{x^2}{3} + \\dots}{1 - \\frac{x^2}{6} + \\dots} = \\frac{2}{1} = 2',
            resultKatex: '2',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Evaluación de límites con series de Maclaurin',
      formula: '\\sum_{n=0}^{\\infty} c_n x^n \\text{ continua en } (-R; R) \\implies \\lim_{x\\to 0} \\sum_{n=0}^{\\infty} c_n x^n = c_0',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 16',
    },
    examTraps: [
      {
        title: 'Truncar demasiado pronto el desarrollo',
        mistakeType: 'Error de cancelación incompleta',
        explanation:
          'En 42 a) hace falta conservar hasta $x^2$ en $\\cos x$ porque el término constante $1$ se cancela ($1 - 1 = 0$). Siempre desarrollá hasta obtener el primer término no cancelado.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'El método de series resuelve en un renglón límites que requerirían múltiples aplicaciones de L’Hôpital y sirve además para comprobar rápidamente resultados de Taylor de orden superior.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-42-1',
        author: 'Martín R.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Es obligatorio usar toda la serie infinita o se puede usar Taylor con o(x²) / resto?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como aquí las series de $e^x$, $\\sen x$ y $\\cos x$ convergen en todo $\\R$, trabajar con los puntos suspensivos de la serie convergente (o con el resto de Peano/Lagrange de Taylor) es completamente riguroso.',
            votes: 14,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 1/2. b) 2.',
      katex: 'a)\\; \\frac{1}{2}, \\qquad b)\\; 2',
    },
  },

  // =========================================================================
  // PROBLEMA 43
  // =========================================================================
  {
    id: 'am1-tp8-43',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 43,
    title: 'Monotonía decreciente de aₙ = ln(n)/n mediante función asociada',
    shortTitle: 'Decrecimiento de aₙ = ln(n)/n',
    shortSummary:
      'Probar que f(x) = ln(x)/x tiene derivada negativa para x > e, demostrando así que aₙ = ln(n)/n es estrictamente decreciente para todo natural n > 2 (n ≥ 3).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 43 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Sucesiones', 'Monotonía', 'Función asociada', 'Criterio de la derivada'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Probar que la sucesión $a_n = \\frac{\\ln n}{n}$ es decreciente con $n > 2$ (sugerencia: estudiar crecimiento y decrecimiento de $f(x) = \\frac{\\ln x}{x}$ mediante el signo de $f'$).`,
    initialData: [
      {
        symbol: 'a_n',
        label: 'Sucesión numérica',
        value: '\\frac{\\ln n}{n}',
        unit: 'n ∈ ℕ, n > 2',
        colorKey: 'distance',
        whyThisData: 'Restricción a los naturales de la función real continua $f(x) = \\frac{\\ln x}{x}$.',
        mentionInStatement: 'aₙ = ln(n)/n',
      },
      {
        symbol: 'f(x)',
        label: 'Función asociada continua',
        value: '\\frac{\\ln x}{x}',
        unit: 'x ∈ (0; +∞)',
        colorKey: 'velocity',
        whyThisData: 'Permite estudiar el orden entre $a_n$ y $a_{n+1}$ vía el signo de $f\'(x)$.',
        mentionInStatement: 'f(x) = ln(x)/x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión aₙ = ln(n)/n decreciente para n ≥ 3',
      subtitle: 'En n = 1 vale 0, en n = 2 vale 0,3466, alcanza el máximo discreto en n = 3 (0,3662 > 0,3466) y decrece desde n ≥ 3',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [1, 20],
      yRange: [0, 0.45],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'log(n)/n',
        nMin: 1,
        nMax: 20,
        initialN: 12,
        limitL: 0,
      },
    },
    strategy: {
      phenomenon:
        'Uso de la derivada de la función asociada $f(x)$ para probar monotonía de una sucesión numérica $a_n = f(n)$ sin restar cocientes logarítmicos.',
      referenceSystem:
        'Semirrecta real $[e; +\\infty)$, cuyo primer entero es $n = 3$ ($n > 2$).',
      roadmap:
        '1) Derivar $f(x) = \\frac{\\ln x}{x}$ en $(0; +\\infty)$. 2) Determinar dónde $f\'(x) < 0$. 3) Concluir mediante el Teorema de Monotonía (Lagrange) que para $n \\ge 3 > e$ vale $f(n+1) < f(n)$, es decir $a_{n+1} < a_n$.',
    },
    glossary: [
      {
        symbol: 'f(n) = a_n',
        name: 'Función asociada',
        description: 'Función real continua (aquí derivable) que interpola los términos de la sucesión.',
        value: 'ln(x)/x',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Cálculo y análisis de signo de f\'(x)',
        explanation:
          'La función asociada $f(x) = \\frac{\\ln x}{x}$ es continua y derivable en $(0; +\\infty)$. Aplicamos la regla del cociente:',
        formulaKatex:
          'f\'(x) = \\frac{\\frac{1}{x}\\cdot x - (\\ln x)\\cdot 1}{x^2} = \\frac{1 - \\ln x}{x^2}',
        resultKatex: 'f\'(x) < 0 \\iff 1 - \\ln x < 0 \\iff \\ln x > 1 \\iff x > e \\approx 2{,}718',
      },
      {
        stepNumber: 2,
        title: 'Conclusión de decrecimiento para los naturales n > 2',
        explanation:
          'Por el criterio de monotonía (consecuencia del Teorema de Lagrange), como $f$ es continua en $[e; +\\infty)$ y $f\'(x) < 0$ en $(e; +\\infty)$, resulta $f$ estrictamente decreciente en $[e; +\\infty)$. Como todo natural $n > 2$ verifica $n \\ge 3 > e$, tenemos $e < n < n + 1$.',
        theoremName: 'Criterio de monotonía por signo de f\' (Corolario de Lagrange)',
        hypotheses: [
          {
            label: 'Continuidad y derivabilidad en [3; +∞)',
            conditionKatex: 'f \\in C^1([3; +\\infty))',
            verified: true,
            justification: '$[3; +\\infty) \\subset (0; +\\infty)$ y $f(x) = \\frac{\\ln x}{x}$ es cociente de funciones $C^\\infty$ con $x > 0$.',
          },
          {
            label: 'Derivada estrictamente negativa',
            conditionKatex: 'f\'(x) = \\frac{1 - \\ln x}{x^2} < 0 \\; \\forall x \\ge 3',
            verified: true,
            justification: '$3 > e \\implies \\ln x \\ge \\ln 3 > 1 \\implies 1 - \\ln x < 0$.',
          },
        ],
        formulaKatex:
          'n > 2 \\implies n \\ge 3 > e \\implies f(n+1) < f(n) \\implies a_{n+1} = \\frac{\\ln(n+1)}{n+1} < \\frac{\\ln n}{n} = a_n',
        resultKatex: '\\{a_n\\}_{n \\ge 3} \\text{ es estrictamente decreciente}',
        keyTakeaway: 'Este resultado fundamenta el uso de Leibniz en el Problema 37 b).',
      },
    ],
    referenceFormula: {
      title: 'Criterio de monotonía vía función asociada',
      formula: 'f\'(x) < 0 \\text{ en } [k; +\\infty) \\implies f(n+1) < f(n) \\; \\forall n \\ge k',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Afirmar que es decreciente para todo n ≥ 1',
        mistakeType: 'Error de rango inicial',
        explanation:
          'En $n = 1$ vale $a_1 = 0$, en $n = 2$ vale $a_2 \\approx 0{,}3466$ y en $n = 3$ vale $a_3 \\approx 0{,}3662 > a_2$, por eso la sucesión recién decrece a partir de $n \\ge 3$ ($n > 2$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Nota: la sección Respuestas de la guía (pp. 35–37) solo llega hasta el Problema 42; este ejercicio fue verificado simbólica y numéricamente ($a_3 \\approx 0{,}366 > a_4 \\approx 0{,}347 > a_5 \\approx 0{,}322$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-43-1',
        author: 'Diego N.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo se compara a₂ con a₄?',
        votes: 6,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: '$a_2 = \\frac{\\ln 2}{2} = \\frac{2\\ln 2}{4} = \\frac{\\ln 4}{4} = a_4$: por eso $e$ queda entre $2$ y $3$, y el máximo ocurre en $n = 3$.',
            votes: 11,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Queda probado que f\'(x) = (1 - ln x)/x² < 0 para x > e ≈ 2,718, por lo cual aₙ = ln(n)/n es estrictamente decreciente para todo n > 2 (n ≥ 3).',
      katex: 'f\'(x) = \\frac{1 - \\ln x}{x^2} < 0 \\;(\\forall x > e) \\implies a_{n+1} < a_n \\;(\\forall n > 2)',
    },
  },

  // =========================================================================
  // PROBLEMA 44
  // =========================================================================
  {
    id: 'am1-tp8-44',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 44,
    title: 'Límites de sucesiones mediante función asociada y Regla de L’Hôpital',
    shortTitle: 'Límites vía función asociada (a–b)',
    shortSummary:
      'Calcular lim_{n→∞} ln(n)/n = 0 y lim_{n→∞} 5ⁿ/n⁴ = +∞ aplicando la propiedad de la función asociada y Regla de L’Hôpital sobre ℝ.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 44 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Sucesiones', 'Función asociada', 'L’Hôpital en sucesiones', 'Jerarquía de infinitos'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Utilizando la propiedad anterior (función asociada a la sucesión) calcular:
a) $\\lim_{n\\to\\infty} \\frac{\\ln n}{n}$
b) $\\lim_{n\\to\\infty} \\frac{5^n}{n^4}$`,
    initialData: [
      {
        symbol: 'f(n) = a_n',
        label: 'Propiedad puente ℝ → ℕ',
        value: '\\lim_{x\\to+\\infty} f(x) = L \\implies \\lim_{n\\to\\infty} a_n = L',
        unit: 'idem para ∞',
        colorKey: 'distance',
        whyThisData: 'No se puede derivar respecto a $n \\in \\N$ directamente; pasar a $x \\in \\R$ habilita la Regla de L’Hôpital.',
        mentionInStatement: 'propiedad anterior',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Comparación asintótica: ln(n)/n → 0',
      subtitle: 'La sucesión ln(n)/n converge lentamente a 0 mientras 5ⁿ/n⁴ diverge rápidamente a +∞',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [1, 25],
      yRange: [0, 0.45],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'log(n)/n',
        nMin: 1,
        nMax: 25,
        initialN: 15,
        limitL: 0,
      },
    },
    strategy: {
      phenomenon:
        'Cálculo de límites de sucesiones con indeterminación $\\infty/\\infty$ transfiriendo el límite a una función asociada continua y derivable en variable real $x$.',
      referenceSystem:
        'Variable continua $x \\in [1; +\\infty)$ para aplicar L’Hôpital y luego heredar el límite en $n \\in \\N$.',
      roadmap:
        'En cada inciso: definir $f(x)$ continua tal que $f(n) = a_n$, verificar hipótesis $\\infty/\\infty$ de L’Hôpital en $x \\to +\\infty$, calcular $\\lim_{x\\to+\\infty} f(x)$ y concluir por la propiedad de la página 25.',
    },
    glossary: [
      {
        symbol: '\\text{Prop.}',
        name: 'Propiedad de función asociada',
        description: 'Si $f$ es continua en $[a; +\\infty)$, $f(n) = a_n$ y existe $\\lim_{x\\to+\\infty} f(x) = L$ (o $\\infty$), entonces $\\lim_{n\\to\\infty} a_n = L$ (o $\\infty$).',
        value: 'implicación directa',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): lim_{n→∞} ln(n)/n',
        questionPrompt: 'Calcular lim_{n→∞} ln(n)/n mediante función asociada.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función asociada f(x) = ln(x)/x y Regla de L’Hôpital',
            explanation:
              'Definimos $f(x) = \\frac{\\ln x}{x}$, continua y derivable en $[1; +\\infty)$, con $f(n) = a_n$. Al tender $x \\to +\\infty$ presenta indeterminación $\\frac{\\infty}{\\infty}$. Aplicamos L’Hôpital y luego la propiedad de función asociada.',
            theoremName: 'Propiedad de la función asociada y Regla de L’Hôpital',
            hypotheses: [
              {
                label: 'Indeterminación ∞/∞ y derivabilidad',
                conditionKatex: '\\lim_{x\\to+\\infty}\\ln x = +\\infty,\\; \\lim_{x\\to+\\infty} x = +\\infty',
                verified: true,
                justification: 'Numerador y denominador son derivables con $(x)\' = 1 \\ne 0$ en $(1; +\\infty)$.',
              },
              {
                label: 'Existencia del límite del cociente derivado',
                conditionKatex: '\\lim_{x\\to+\\infty} \\frac{1/x}{1} = 0',
                verified: true,
                justification: 'El límite derivado existe y es finito ($0$).',
              },
            ],
            formulaKatex:
              '\\lim_{x\\to+\\infty} \\frac{\\ln x}{x} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to+\\infty} \\frac{1/x}{1} = 0 \\implies \\lim_{n\\to\\infty} \\frac{\\ln n}{n} = 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): lim_{n→∞} 5ⁿ/n⁴',
        questionPrompt: 'Calcular lim_{n→∞} 5ⁿ/n⁴ mediante función asociada.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función asociada f(x) = 5ˣ/x⁴ y L’Hôpital reiterado 4 veces',
            explanation:
              'Tomamos $f(x) = \\frac{5^x}{x^4}$, continua y $C^\\infty$ en $[1; +\\infty)$ con $f(n) = a_n$. Como $(5^x)\' = 5^x \\ln 5$, cada derivación conserva la forma $\\frac{\\infty}{\\infty}$ hasta agotar la potencia $x^4$ en la cuarta iteración.',
            theoremName: 'Propiedad de la función asociada y Regla de L’Hôpital',
            hypotheses: [
              {
                label: 'Indeterminación ∞/∞ en 4 etapas',
                conditionKatex: '\\lim_{x\\to+\\infty} 5^x (\\ln 5)^k = +\\infty,\\; \\lim_{x\\to+\\infty} (x^4)^{(k)} = +\\infty \\; (k=0,1,2,3)',
                verified: true,
                justification: 'En cada etapa las derivadas existen y no se anulan para $x > 0$.',
              },
            ],
            formulaKatex:
              '\\begin{aligned}' +
              '\\lim_{x\\to+\\infty} \\frac{5^x}{x^4} &\\stackrel{\\text{L\'H}}{=} \\lim_{x\\to+\\infty} \\frac{5^x \\ln 5}{4x^3} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to+\\infty} \\frac{5^x (\\ln 5)^2}{12x^2} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to+\\infty} \\frac{5^x (\\ln 5)^3}{24x} \\stackrel{\\text{L\'H}}{=} \\lim_{x\\to+\\infty} \\frac{5^x (\\ln 5)^4}{24} = +\\infty \\\\' +
              '&\\implies \\lim_{n\\to\\infty} \\frac{5^n}{n^4} = +\\infty' +
              '\\end{aligned}',
            resultKatex: '+\\infty',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedad de la función asociada',
      formula: 'f(n) = a_n,\\; \\lim_{x\\to+\\infty} f(x) = L\\;(\\text{o } \\infty) \\implies \\lim_{n\\to\\infty} a_n = L\\;(\\text{o } \\infty)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Derivar directamente respecto de n sin pasar a f(x)',
        mistakeType: 'Error conceptual grave',
        explanation:
          'Una sucesión solo está definida en $\\N$ (puntos aislados), por lo que no es derivable. Siempre hay que definir primero la función real asociada $f(x)$ antes de aplicar L’Hôpital.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Estos dos resultados resumen la jerarquía clásica de infinitos: $\\ln n \\ll n^k \\ll a^n \\ll n!$ para $k > 0$ y $a > 1$ (verificada con SymPy ya que la guía no imprime respuestas para 43–47).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-44-1',
        author: 'Solange G.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En b) la derivada de 5ˣ lleva ln(5) o es 5ˣ directamente?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Lleva $\\ln 5$ en cada derivación: $(a^x)\' = a^x \\ln a$, y como $5 > 1$, $\\ln 5 > 0$, por eso $\\frac{(\\ln 5)^4}{24} > 0$ y el límite es $+\\infty$.',
            votes: 11,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 0. b) +∞.',
      katex: 'a)\\; 0, \\qquad b)\\; +\\infty',
    },
  },

  // =========================================================================
  // PROBLEMA 45
  // =========================================================================
  {
    id: 'am1-tp8-45',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 45,
    title: 'Limitación de la propiedad de función asociada en sen(nπ)',
    shortTitle: 'Contraejemplo sen(nπ) en función asociada',
    shortSummary:
      'Explicar por qué no se puede aplicar la propiedad de función asociada a aₙ = sen(nπ) (lim_{x→+∞} sen(πx) no existe), aunque lim_{n→∞} sen(nπ) = 0 por ser la sucesión nula.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 45 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Sucesiones', 'Función asociada', 'Condición suficiente vs necesaria', 'Oscilación'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta (Teórico-Práctico)',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `¿Es posible aplicar la propiedad anterior para calcular $\\lim_{n\\to\\infty} \\sen(n\\pi)$? Justifique.`,
    initialData: [
      {
        symbol: 'a_n',
        label: 'Sucesión dada',
        value: '\\sen(n\\pi) = 0 \\; \\forall n \\in \\N',
        unit: 'sucesión constante 0',
        colorKey: 'distance',
        whyThisData: 'Para todo entero $n$, $n\\pi$ es múltiplo entero de $\\pi$, donde el seno se anula.',
        mentionInStatement: 'sen(nπ)',
      },
      {
        symbol: 'f(x)',
        label: 'Función real asociada natural',
        value: '\\sen(\\pi x)',
        unit: 'x ∈ ℝ',
        colorKey: 'acceleration',
        whyThisData: 'Mientras $f(n) = 0$, para $x \\in \\R$ la función oscila entre $-1$ y $1$ cuando $x \\to +\\infty$.',
        mentionInStatement: 'propiedad anterior',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión constante aₙ = sen(nπ) = 0 vs. f(x) = sen(πx) oscilante',
      subtitle: 'Sobre los naturales aₙ vale exactamente 0 y tiende a 0, pero su función asociada f(x) = sen(πx) no tiene límite en +∞',
      xLabel: 'n',
      yLabel: 'sen(nπ)',
      xRange: [1, 15],
      yRange: [-1.2, 1.2],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'sin(n*PI)',
        nMin: 1,
        nMax: 15,
        initialN: 8,
        limitL: 0,
      },
    },
    strategy: {
      phenomenon:
        'Distinción lógica entre condición suficiente y condición necesaria: el teorema de función asociada es una implicación en un solo sentido ($\\lim_{x\\to+\\infty} f(x) = L \\implies \\lim_{n\\to\\infty} a_n = L$).',
      referenceSystem:
        'Comparación entre la restricción discreta $n \\in \\N$ y la variable continua $x \\in \\R$.',
      roadmap:
        '1) Verificar que $\\lim_{x\\to+\\infty} \\sen(\\pi x)$ no existe por oscilación, incumpliendo el antecedente de la propiedad. 2) Calcular igualmente $\\lim_{n\\to\\infty} \\sen(n\\pi) = 0$ de forma directa y destacar la lección lógica.',
    },
    glossary: [
      {
        symbol: '\\implies',
        name: 'Implicación unidireccional',
        description: 'Que falle la hipótesis ($\\nexists \\lim_{x\\to+\\infty} f(x)$) no implica que falle la tesis ($\\lim a_n$).',
        value: 'suficiente, no necesaria',
        colorKey: 'acceleration',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificación de hipótesis de la propiedad de función asociada',
        explanation:
          'Si tomamos la función asociada $f(x) = \\sen(\\pi x)$, probamos que $\\lim_{x\\to+\\infty} \\sen(\\pi x)$ no existe exhibiendo dos sucesiones divergentes a $+\\infty$ con distinto límite de imágenes:',
        theoremName: 'Propiedad de la función asociada (no aplicable)',
        hypotheses: [
          {
            label: 'Existencia de lim_{x→+∞} f(x)',
            conditionKatex: '\\exists \\lim_{x\\to+\\infty} \\sen(\\pi x)',
            verified: false,
            justification: 'En $x_k = k \\to +\\infty$ vale $\\sen(k\\pi) = 0$, pero en $y_k = 2k + \\frac{1}{2} \\to +\\infty$ vale $\\sen\\!\\left((2k+\\frac{1}{2})\\pi\\right) = 1$. Luego el límite no existe.',
          },
        ],
        formulaKatex:
          'f(k) = 0 \\xrightarrow{k\\to\\infty} 0, \\quad f\\!\\left(2k + \\frac{1}{2}\\right) = 1 \\xrightarrow{k\\to\\infty} 1 \\implies \\nexists \\lim_{x\\to+\\infty} \\sen(\\pi x)',
        resultKatex: '\\text{NO es posible aplicar la propiedad}',
      },
      {
        stepNumber: 2,
        title: 'Cálculo directo de lim_{n→∞} sen(nπ) y conclusión lógica',
        explanation:
          'Que la propiedad no sea aplicable no significa que la sucesión no tenga límite! Para todo $n \\in \\N$ se cumple exactamente $\\sen(n\\pi) = 0$, de modo que la sucesión es constante nula.',
        formulaKatex:
          'a_n = \\sen(n\\pi) = 0 \\; (\\forall n \\in \\N) \\implies \\lim_{n\\to\\infty} \\sen(n\\pi) = \\lim_{n\\to\\infty} 0 = 0',
        resultKatex: '\\lim_{n\\to\\infty} \\sen(n\\pi) = 0',
        keyTakeaway: 'La propiedad de la función asociada es una condición SUFICIENTE para que exista lim aₙ, pero NO NECESARIA.',
      },
    ],
    referenceFormula: {
      title: 'Condición suficiente de la función asociada',
      formula: '\\lim_{x\\to+\\infty} f(x) = L \\implies \\lim_{n\\to\\infty} f(n) = L \\quad (\\text{recíproca FALSA})',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Concluir que lim sen(nπ) no existe porque no existe lim sen(πx)',
        mistakeType: 'Falacia de negación del antecedente',
        explanation:
          'De $P \\implies Q$ y $\\neg P$ no se deduce $\\neg Q$. Aquí $\\lim_{x\\to+\\infty} \\sen(\\pi x)$ no existe, pero $\\lim_{n\\to\\infty} \\sen(n\\pi) = 0$ sí existe.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Excelente pregunta típica de final teórico: la cátedra evalúa si entendés que $a_n$ solo ve los valores de $f(x)$ sobre $\\N$, por lo que una oscilación entre enteros puede desaparecer al restringir el dominio.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-45-1',
        author: 'Ramiro L.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Qué pasaría con sen(n) en vez de sen(nπ)?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'En $\\sen(n)$, $n$ no es múltiplo de $\\pi$, así que ni existe $\\lim_{x\\to+\\infty}\\sen x$ ni existe $\\lim_{n\\to\\infty}\\sen(n)$ (oscila densamente en $[-1; 1]$). En $\\sen(n\\pi)$, en cambio, la frecuencia $\\pi$ sincroniza con los naturales.',
            votes: 15,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'No es posible aplicar la propiedad porque lim_{x→+∞} sen(πx) no existe (oscila); sin embargo lim_{n→∞} sen(nπ) = 0 directamente porque sen(nπ) = 0 para todo n ∈ ℕ.',
      katex: '\\text{No aplicable } (\\nexists\\lim_{x\\to+\\infty}\\sen(\\pi x)), \\quad \\text{pero } \\lim_{n\\to\\infty}\\sen(n\\pi) = 0',
    },
  },

  // =========================================================================
  // PROBLEMA 46
  // =========================================================================
  {
    id: 'am1-tp8-46',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 46,
    title: 'Aplicación física: energía potencial gravitatoria P·h como serie de Maclaurin de primer orden',
    shortTitle: 'Potencial gravitatorio vs. P·h por series',
    shortSummary:
      'Explicar mediante la serie de Maclaurin de 1/(1 + h/R) por qué la variación exacta de energía potencial gravitatoria ΔE_p = GMm/R · (1 - 1/(1+h/R)) se reduce a P·h cuando h ≪ R.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 46 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Aplicación Física', 'Maclaurin', 'Aproximación lineal', 'Gravitación'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '75% Alta (Modelado)',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `La función potencial del campo de fuerzas gravitatorio es inversamente proporcional a la distancia $r = R + h$ del objeto al centro de la Tierra, siendo $R$ el radio de la Tierra (supuesta esférica) y $h$ la altura del objeto respecto de la superficie terrestre, y con esta expresión se debería calcular la energía potencial gravitatoria. Sin embargo, el cálculo de dicha energía se realiza a partir del producto $P \\cdot h$ ($P$ peso del objeto), o sea directamente proporcional a la altura $h$. Usted puede explicar esta aparente contradicción basándose sobre los conceptos estudiados hasta aquí.`,
    initialData: [
      {
        symbol: 'U(r)',
        label: 'Energía potencial gravitatoria exacta',
        value: '-\\frac{GMm}{R + h}',
        unit: 'J (cero en ∞)',
        colorKey: 'distance',
        whyThisData: 'Modelo universal de Newton; tomando la superficie ($h = 0$) como referencia de energía nula se mide $\\Delta E_p(h) = U(R+h) - U(R)$.',
        mentionInStatement: 'inversamente proporcional a r = R + h',
      },
      {
        symbol: 'u = h/R',
        label: 'Parámetro adimensional pequeño',
        value: '0 \\le \\frac{h}{R} \\ll 1',
        unit: 'R ≈ 6370 km',
        colorKey: 'velocity',
        whyThisData: 'Para alturas cotidianas ($h$ metros o kilómetros), $h/R$ es muy pequeño y pertenece al intervalo $|u| < 1$ de la serie geométrica.',
        mentionInStatement: 'R radio de la Tierra, h altura',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'taylor-approx',
      title: 'ΔE_p normalizada 1 - 1/(1+u) vs. aproximación lineal u = h/R',
      subtitle: 'En torno a u = h/R = 0, la recta tangente P₁(u) = u (modelo P·h) coincide casi exactamente con la curva gravitatoria exacta',
      xLabel: 'u = h/R',
      yLabel: 'ΔE_p / (GMm/R)',
      xRange: [-0.2, 0.8],
      yRange: [-0.2, 0.6],
      probeInitial: 0.05,
      taylorConfig: {
        x0: 0,
        targetExpr: 'x > -0.9 ? 1 - 1/(1 + x) : NaN',
        maxDegree: 3,
        initialDegree: 1,
        polyExprs: [
          { degree: 1, expr: 'x', label: 'P₁(u) = u (equivale a P·h)' },
          { degree: 2, expr: 'x - x*x', label: 'P₂(u) = u - u²' },
          { degree: 3, expr: 'x - x*x + x*x*x', label: 'P₃(u) = u - u² + u³' },
        ],
        remainderBoundLabel: 'Converge para |h/R| < 1',
      },
    },
    strategy: {
      phenomenon:
        'Equivalencia asintótica entre la ley gravitatoria inversa de Newton y la fórmula elemental $E_p = P\\cdot h$ cuando $h \\ll R$ mediante expansión de Maclaurin.',
      referenceSystem:
        'Referencia de energía potencial nula en la superficie terrestre ($h = 0$), usando como variable adimensional $u = \\frac{h}{R}$.',
      roadmap:
        '1) Expresar la variación de energía potencial gravitatoria $\\Delta E_p(h) = E_p(h) - E_p(0)$. 2) Desarrollar $\\frac{1}{1 + h/R}$ en serie de Maclaurin para $|h/R| < 1$. 3) Identificar el término de primer orden $\\frac{GM}{R^2}mh = mgh = P\\cdot h$ y acotar el error relativo.',
    },
    glossary: [
      {
        symbol: 'g = GM/R^2',
        name: 'Aceleración gravitatoria superficial',
        description: 'Campo gravitatorio en la superficie terrestre ($\\approx 9{,}8\\text{ m/s}^2$), tal que $P = mg$.',
        value: '≈ 9,8 m/s²',
        colorKey: 'acceleration',
        status: 'Constante física',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Variación exacta de energía potencial desde la superficie h = 0',
        explanation:
          'Si la energía potencial gravitatoria respecto al infinito es $E_p(h) = -\\frac{GMm}{R+h}$ (o genéricamente $-\\frac{k}{R+h}$ con $k = GMm > 0$), la diferencia de energía al elevar el cuerpo desde la superficie ($h = 0$) hasta la altura $h$ es:',
        formulaKatex:
          '\\Delta E_p(h) = E_p(h) - E_p(0) = -\\frac{GMm}{R + h} - \\left(-\\frac{GMm}{R}\\right) = \\frac{GMm}{R}\\left(1 - \\frac{1}{1 + \\frac{h}{R}}\\right)',
        resultKatex: '\\Delta E_p(h) = \\frac{GMm}{R}\\left(1 - \\frac{1}{1 + \\frac{h}{R}}\\right)',
      },
      {
        stepNumber: 2,
        title: 'Desarrollo en serie de Maclaurin en torno a u = h/R = 0',
        explanation:
          'Para toda altura menor que el radio terrestre ($0 \\le h < R$, es decir $u = \\frac{h}{R} \\in [0; 1)$) podemos aplicar el desarrollo de Maclaurin de $\\frac{1}{1+u} = \\sum_{n=0}^\\infty (-1)^n u^n$.',
        theoremName: 'Serie de Maclaurin de 1/(1 + u) (Serie Geométrica)',
        hypotheses: [
          {
            label: 'Pertenencia al intervalo de convergencia',
            conditionKatex: '\\left|\\frac{h}{R}\\right| < 1 \\iff 0 \\le h < R',
            verified: true,
            justification: 'En problemas terrestres cotidianos $h \\ll R \\approx 6{,}37\\times 10^6\\text{ m}$.',
          },
        ],
        formulaKatex:
          '\\begin{aligned}' +
          '1 - \\frac{1}{1 + \\frac{h}{R}} &= 1 - \\left(1 - \\frac{h}{R} + \\left(\\frac{h}{R}\\right)^2 - \\left(\\frac{h}{R}\\right)^3 + \\dots\\right) = \\frac{h}{R} - \\left(\\frac{h}{R}\\right)^2 + \\dots \\\\' +
          '\\Delta E_p(h) &= \\frac{GMm}{R}\\left[\\frac{h}{R} - \\left(\\frac{h}{R}\\right)^2 + \\dots\\right] = \\underbrace{\\frac{GM}{R^2}}_{g} m h \\left(1 - \\frac{h}{R} + \\dots\\right)' +
          '\\end{aligned}',
        resultKatex: '\\Delta E_p(h) = P\\cdot h\\left(1 - \\frac{h}{R} + \\left(\\frac{h}{R}\\right)^2 - \\dots\\right)',
      },
      {
        stepNumber: 3,
        title: 'Truncamiento al primer orden y acotación del error',
        explanation:
          'Como en la superficie terrestre el peso es $P = mg = \\frac{GMm}{R^2}$, el término lineal de Maclaurin (polinomio de Taylor de grado $1$) es exactamente $P\\cdot h$. Cuando $h \\ll R$, los términos de orden $(h/R)^2$ en adelante son despreciables (por la cota de Leibniz, el error relativo es menor que $h/R$, p. ej. $< 0{,}016\\%$ para $h = 1\\text{ km}$). No hay contradicción: $P\\cdot h$ es la aproximación lineal de $-\\frac{GMm}{R+h}$ cerca de $h = 0$.',
        formulaKatex:
          '\\frac{h}{R} \\ll 1 \\implies \\Delta E_p(h) \\approx P \\cdot h \\qquad \\left(\\text{error relativo } < \\frac{h}{R}\\right)',
        resultKatex: 'P \\cdot h \\text{ es la aproximación de Maclaurin de primer orden de } \\Delta E_p(h)',
        keyTakeaway: 'Las fórmulas "elementales" de física ($P\\cdot h$, caída con $g$ constante) son truncamientos de grado 1 de leyes universales más generales.',
      },
    ],
    referenceFormula: {
      title: 'Aproximación lineal vía Maclaurin',
      formula: '1 - \\frac{1}{1+u} = \\sum_{n=1}^{\\infty} (-1)^{n+1} u^n \\approx u \\quad (|u| \\ll 1)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 16',
    },
    examTraps: [
      {
        title: 'Afirmar que P·h vale exactamente para cualquier altura h',
        mistakeType: 'Olvidar el supuesto h ≪ R',
        explanation:
          'A alturas comparables con $R$ (satélites en órbita), $h/R$ ya no es despreciable y es obligatorio usar la expresión completa $\\Delta E_p = GMm\\left(\\frac{1}{R} - \\frac{1}{R+h}\\right)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Este problema integra Análisis Matemático I con Física I: recordá plantear siempre la diferencia $\\Delta E_p = U(R+h) - U(R)$ para que el término constante $-\\frac{GMm}{R}$ se cancele antes de linealizar.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-46-1',
        author: 'Tomás E.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿También se puede justificar con Polinomio de Taylor de grado 1 y resto de Lagrange para f(h) = -k/(R+h)?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Carlos G.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí! $f(0) = -k/R$ y $f\'(0) = k/R^2 = P$, por lo que $f(h) - f(0) = f\'(0)h + R_1(h) = P\\cdot h + R_1(h)$ con $|R_1(h)| \\le \\frac{k}{R^3}h^2 = P\\cdot h\\cdot\\frac{h}{R}$. Ambas vías son equivalentes.',
            votes: 16,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'No hay contradicción: al desarrollar ΔE_p(h) = (GMm/R)(1 - 1/(1 + h/R)) en serie de Maclaurin para h/R ≪ 1, el primer término es exactamente P·h con error relativo acotado por h/R.',
      katex: '\\Delta E_p(h) = P\\cdot h\\left(1 - \\frac{h}{R} + \\left(\\frac{h}{R}\\right)^2 - \\dots\\right) \\approx P\\cdot h \\;\\left(\\frac{h}{R} \\ll 1\\right)',
    },
  },

  // =========================================================================
  // PROBLEMA 47
  // =========================================================================
  {
    id: 'am1-tp8-47',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 47,
    title: 'Área de polígono regular inscripto de n lados y límite al círculo πr²',
    shortTitle: 'Polígono regular inscripto y límite πr²',
    shortSummary:
      'Probar que cada triángulo central de un polígono regular inscripto tiene área ½ r² sen(2π/n) y demostrar que lim_{n→∞} Sₙ = πr² mediante función asociada y el límite fundamental sen(u)/u.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 47 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Sucesiones', 'Función asociada', 'Exhaución geométrica', 'Área del círculo'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Consideremos un polígono regular de $n$ lados inscripto en una circunferencia de radio $r$. Al unir los vértices con el centro de la circunferencia, obtenemos $n$ triángulos congruentes. Cada ángulo central mide $\\frac{2\\pi}{n}$.
a) Probar que el área de cada triángulo es $\\frac{1}{2}r^2 \\sen\\frac{2\\pi}{n}$.
b) Llamando $S_n$ a la suma de las áreas de los $n$ triángulos, calcular $\\lim_{n\\to\\infty} S_n$ e interpretar el resultado geométricamente.`,
    initialData: [
      {
        symbol: 'r',
        label: 'Radio de la circunferencia',
        value: 'r > 0',
        unit: 'longitud',
        colorKey: 'distance',
        whyThisData: 'Dos lados de cada triángulo isósceles miden $r$ y forman el ángulo central $\\frac{2\\pi}{n}$.',
        mentionInStatement: 'circunferencia de radio r',
      },
      {
        symbol: '\\theta_n',
        label: 'Ángulo central de cada triángulo',
        value: '\\frac{2\\pi}{n}',
        unit: 'rad (n ≥ 3)',
        colorKey: 'velocity',
        whyThisData: 'La circunferencia completa ($2\\pi$ rad) se reparte en $n$ ángulos iguales.',
        mentionInStatement: 'Cada ángulo central mide 2π/n',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Área Sₙ = ½ n r² sen(2π/n) convergiendo a πr² (para r = 1)',
      subtitle: 'Desde n = 3 (triángulo: 3√3/4 ≈ 1,299) y n = 4 (cuadrado: 2), Sₙ crece hacia π ≈ 3,1416',
      xLabel: 'n (lados)',
      yLabel: 'Sₙ / r²',
      xRange: [3, 30],
      yRange: [1, 3.4],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '0.5 * n * sin(2*PI/n)',
        nMin: 3,
        nMax: 30,
        initialN: 12,
        limitL: 3.14159,
      },
    },
    strategy: {
      phenomenon:
        'Método de exhaución de Arquímedes formalizado mediante sucesiones y límites: aproximación del área de un círculo por polígonos regulares inscriptos cuando $n \\to \\infty$.',
      referenceSystem:
        'Triángulo isósceles típico $OAB$ de lados $OA = OB = r$ y ángulo central $\\widehat{AOB} = \\frac{2\\pi}{n}$ ($n \\ge 3$).',
      roadmap:
        'a) Tomar un radio $OA = r$ como base y calcular la altura desde $B$ usando trigonometría elemental para obtener $A_{\\triangle} = \\frac{1}{2}r^2\\sen\\frac{2\\pi}{n}$. b) Multiplicar por $n$, reescribir $S_n = \\pi r^2 \\frac{\\sen(2\\pi/n)}{2\\pi/n}$ y pasar al límite con la función asociada.',
    },
    glossary: [
      {
        symbol: 'S_n',
        name: 'Área del polígono de n lados',
        description: 'Suma de las áreas de los $n$ triángulos congruentes inscriptos: $S_n = \\frac{n}{2}r^2\\sen\\left(\\frac{2\\pi}{n}\\right)$.',
        value: 'Sₙ → πr²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Área de cada triángulo central',
        questionPrompt: 'Probar que el área de cada triángulo es (1/2) r² sen(2π/n).',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de base y altura del triángulo isósceles',
            explanation:
              'Sea $O$ el centro y $OA = OB = r$ los lados iguales del triángulo con ángulo central $\\theta_n = \\frac{2\\pi}{n}$ ($0 < \\theta_n \\le \\frac{2\\pi}{3} < \\pi$ para $n \\ge 3$, luego $\\sen\\theta_n > 0$). Tomando como base $b = OA = r$, la altura trazada desde $B$ sobre la recta $OA$ mide $h = OB\\,\\sen\\!\\left(\\frac{2\\pi}{n}\\right) = r\\sen\\!\\left(\\frac{2\\pi}{n}\\right)$.',
            formulaKatex:
              'A_{\\triangle} = \\frac{\\text{base}\\cdot\\text{altura}}{2} = \\frac{1}{2}\\cdot r \\cdot \\left(r\\,\\sen\\frac{2\\pi}{n}\\right) = \\frac{1}{2}r^2 \\sen\\frac{2\\pi}{n}',
            resultKatex: 'A_{\\triangle} = \\frac{1}{2}r^2 \\sen\\frac{2\\pi}{n} \\; \\text{Q.E.D.}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Límite de Sₙ e interpretación geométrica',
        questionPrompt: 'Calcular lim_{n→∞} Sₙ e interpretar geométricamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del límite mediante función asociada y límite fundamental',
            explanation:
              'El área total del polígono es $S_n = n \\cdot A_{\\triangle} = \\frac{n}{2} r^2 \\sen\\!\\left(\\frac{2\\pi}{n}\\right)$. Consideramos la función asociada $f(x) = \\pi r^2 \\frac{\\sen(2\\pi/x)}{2\\pi/x}$ para $x \\ge 3$, y hacemos el cambio $u = \\frac{2\\pi}{x} \\to 0^+$ cuando $x \\to +\\infty$.',
            theoremName: 'Propiedad de la función asociada y límite fundamental sen(u)/u',
            hypotheses: [
              {
                label: 'Continuidad de f en [3; +∞)',
                conditionKatex: 'f(x) = \\pi r^2 \\frac{\\sen(2\\pi/x)}{2\\pi/x} \\in C^0([3; +\\infty))',
                verified: true,
                justification: 'Para $x \\ge 3$, $2\\pi/x \\ne 0$ y $f(n) = S_n$ para todo $n \\ge 3$.',
              },
              {
                label: 'Límite fundamental trigonométrico',
                conditionKatex: '\\lim_{u\\to 0} \\frac{\\sen u}{u} = 1',
                verified: true,
                justification: 'Límite fundamental visto en TP 2 (equivalentemente $1$ por serie de Maclaurin de $\\sen u / u$).',
              },
            ],
            formulaKatex:
              '\\begin{aligned}' +
              'S_n &= \\frac{n}{2}r^2 \\sen\\left(\\frac{2\\pi}{n}\\right) = \\pi r^2 \\cdot \\frac{\\sen\\left(\\frac{2\\pi}{n}\\right)}{\\frac{2\\pi}{n}}, \\\\' +
              '\\lim_{n\\to\\infty} S_n &= \\pi r^2 \\lim_{x\\to+\\infty} \\frac{\\sen(2\\pi/x)}{2\\pi/x} = \\pi r^2 \\lim_{u\\to 0^+} \\frac{\\sen u}{u} = \\pi r^2 \\cdot 1 = \\pi r^2' +
              '\\end{aligned}',
            resultKatex: '\\lim_{n\\to\\infty} S_n = \\pi r^2',
          },
          {
            stepNumber: 2,
            title: 'Interpretación geométrica',
            explanation:
              'Al crecer indefinidamente el número de lados $n$ del polígono regular inscripto, la longitud de cada lado tiende a $0$ y la región poligonal cubre cada vez mejor el interior de la circunferencia sin superarla ($S_n < \\pi r^2$). El límite $\\pi r^2$ es exactamente el área del círculo de radio $r$.',
            formulaKatex:
              'S_3 < S_4 < \\dots < S_n \\xrightarrow{n\\to\\infty} \\text{Área del círculo} = \\pi r^2',
            resultKatex: '\\text{Área del círculo de radio } r',
            keyTakeaway: 'El método de exhaución clásico coincide exactamente con el límite de la sucesión de áreas poligonales inscriptas.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límite trigonométrico fundamental y función asociada',
      formula: '\\lim_{x\\to+\\infty} \\frac{\\sen(2\\pi/x)}{2\\pi/x} = \\lim_{u\\to 0} \\frac{\\sen u}{u} = 1',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Tratar ∞ · 0 como cero al tomar lim_{n→∞} n · sen(2π/n)',
        mistakeType: 'Indeterminación 0 · ∞ mal resuelta',
        explanation:
          'Cuando $n \\to \\infty$, $n \\to +\\infty$ y $\\sen(2\\pi/n) \\to 0$: es una indeterminación $\\infty \\cdot 0$, nunca da $0$! Hay que llevarla al cociente $\\frac{\\sen(2\\pi/n)}{2\\pi/n}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Para $n = 4$ (cuadrado inscripto de diagonal $2r$), $S_4 = \\frac{4}{2}r^2\\sen(\\pi/2) = 2r^2$; para $n = 6$ (hexágono regular), $S_6 = 3r^2\\frac{\\sqrt{3}}{2} \\approx 2{,}598 r^2$: buena forma de chequear tu fórmula.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-47-1',
        author: 'Camila D.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿También se puede probar que sen(2π/n) > 0 cuando n = 2?',
        votes: 4,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Un polígono tiene al menos $n \\ge 3$ lados (para $n = 2$ serían dos radios colineales de área $0$, coincidente con $\\sen\\pi = 0$).',
            votes: 8,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Área de cada triángulo = ½ r² sen(2π/n). b) lim_{n→∞} Sₙ = πr², que representa el área del círculo de radio r.',
      katex: 'a)\\; A_{\\triangle} = \\frac{1}{2}r^2\\sen\\frac{2\\pi}{n}, \\qquad b)\\; \\lim_{n\\to\\infty} S_n = \\pi r^2',
    },
  },
];
