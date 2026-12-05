import { Exercise } from '@/types/exercise';

export const AM1_TP3_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: ASÍNTOTAS LINEALES (A.V., A.H., A.O.) — 12 INCISOS
  // =========================================================================
  {
    id: 'am1-tp3-01',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Cálculo de Asíntotas Verticales, Horizontales y Oblicuas (12 Incisos)',
    shortTitle: 'Asíntotas lineales (1a–1l)',
    shortSummary:
      'Hallar A.V., A.H. y A.O. (analizando por separado x→+∞ y x→-∞ cuando hay módulos, exponenciales o raíces) en las 12 funciones del Problema 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Asíntota Vertical', 'Asíntota Horizontal', 'Asíntota Oblicua', 'Ramas al Infinito'],
    statement: `Hallar las asíntotas lineales de las gráficas de las siguientes funciones:
a) $f(x) = \\frac{x^2 + 2x + 3}{x + 2}$
b) $f(x) = \\ln\\left[\\frac{e \\cdot x^2 + 2}{x^2 + 6}\\right]$
c) $f(x) = \\frac{x^2}{\\sqrt{x^2 - 1}}$
d) $f(x) = \\frac{x^2 + 1}{x^2 - 1}$
e) $f(x) = \\frac{2^{\\frac{1}{x}} - 5}{2^{\\frac{1}{x}} + 5}$
f) $f(x) = e^{\\frac{1}{x + 1}}$
g) $f(x) = \\ln(1 - x^2)$
h) $f(x) = \\frac{4x^3 - 1}{2x^2 - 1}$
i) $f(x) = \\frac{3^{-x} + 2}{3^{-x} - 2}$
j) $f(x) = \\frac{9 - x^2}{x(|x| - 3)}$
k) $f(x) = \\frac{|x|}{x^2 - 1}$
l) $f(x) = \\frac{2}{\\ln(x + 3)}$`,
    initialData: [
      {
        label: 'Asíntota Vertical (A.V.)',
        symbol: 'x = a',
        value: '\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Basta que al menos uno de los límites laterales en $a$ sea $+\\infty$ o $-\\infty$ (A.V. bilateral o unilateral).',
        mentionInStatement: 'asíntotas lineales',
      },
      {
        label: 'Asíntota Horizontal (A.H.)',
        symbol: 'y = L',
        value: '\\lim_{x\\to \\pm\\infty} f(x) = L \\in \\R',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Se evalúan $x \\to +\\infty$ y $x \\to -\\infty$ por separado; la existencia de A.H. en una rama excluye A.O. en esa misma rama.',
        mentionInStatement: 'asíntotas lineales',
      },
      {
        label: 'Asíntota Oblicua (A.O.)',
        symbol: 'y = mx + b',
        value: 'm=\\lim \\tfrac{f(x)}{x},\\; b=\\lim[f(x)-mx]',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Requiere $m \\in \\R - \\{0\\}$ y $b \\in \\R$; si $\\sqrt{x^2}=|x|$ o hay exponenciales, las ramas $+\\infty$ y $-\\infty$ pueden tener distinta A.O.',
        mentionInStatement: 'asíntotas lineales',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Visualización de Asíntotas: Incisos 1a (A.O.) y 1c (Doble A.O. ±x)',
      subtitle: 'Observá cómo 1a tiene A.V. x=-2 y A.O. y=x, mientras 1c tiene A.V. x=±1 y A.O. y=x (derecha) e y=-x (izquierda).',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-6, 6],
      yRange: [-6, 8],
      probeInitial: 2.5,
      curves: [
        { id: 'f1a', label: '1a: (x²+2x+3)/(x+2)', expr: '(x * x + 2 * x + 3) / (x + 2)', color: '#38bdf8' },
        { id: 'f1c', label: '1c: x²/√(x²-1)', expr: 'x * x / sqrt(x * x - 1)', color: '#34d399' },
      ],
      asymptotes: [
        { type: 'vertical', value: -2, label: 'AV 1a: x = -2', color: '#38bdf8' },
        { type: 'vertical', value: -1, label: 'AV 1c: x = -1', color: '#34d399' },
        { type: 'vertical', value: 1, label: 'AV 1c: x = 1', color: '#34d399' },
        { type: 'oblique', slope: 1, intercept: 0, label: 'AO: y = x', color: '#fbbf24' },
        { type: 'oblique', slope: -1, intercept: 0, label: 'AO 1c izq: y = -x', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Determinación sistemática de las rectas asíntotas ($A.V.$, $A.H.$ y $A.O.$) mediante el cálculo de límites en los bordes del dominio y en $\\pm\\infty$, analizando por separado cada rama infinita.',
      referenceSystem:
        'Por cada rama ($x \\to +\\infty$ y $x \\to -\\infty$), la existencia de $A.H.$ es incompatible con $A.O.$; además todo punto excluido del dominio se verifica por límite (no todo cero del denominador es $A.V.$, como en 1j).',
      roadmap:
        'Hallar $\\Dom(f)$ de cada inciso → estudiar límites laterales en puntos excluidos/frontera para $A.V.$ → evaluar $x \\to +\\infty$ y $x \\to -\\infty$ por separado para $A.H.$ → cuando dé $\\pm\\infty$, calcular $m$ y $b$ de la $A.O.$',
    },
    glossary: [
      {
        symbol: 'A.V.',
        name: 'Asíntota Vertical',
        description: 'Recta $x = a$ cuando $\\lim_{x\\to a^+} f(x) = \\pm\\infty$ o $\\lim_{x\\to a^-} f(x) = \\pm\\infty$.',
        value: 'x = a',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'A.H.',
        name: 'Asíntota Horizontal',
        description: 'Recta $y = L$ cuando $\\lim_{x\\to+\\infty} f(x) = L$ o $\\lim_{x\\to-\\infty} f(x) = L$ con $L \\in \\R$.',
        value: 'y = L',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'A.O.',
        name: 'Asíntota Oblicua',
        description: 'Recta $y = mx + b$ con $m = \\lim_{x\\to\\pm\\infty}\\frac{f(x)}{x} \\in \\R - \\{0\\}$ y $b = \\lim_{x\\to\\pm\\infty}[f(x) - mx] \\in \\R$.',
        value: 'y = mx + b',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$f(x) = \\frac{x^2 + 2x + 3}{x + 2}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso a).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V., A.H. y A.O.',
            explanation:
              'El dominio es $\\R - \\{-2\\}$. En $x = -2$ el numerador vale $3 \\ne 0$ y el denominador tiende a $0$, dando asíntota vertical. Al infinito tiende a $\\pm\\infty$, por lo que buscamos A.O.:',
            formulaKatex:
              '\\lim_{x\\to -2^\\pm}\\frac{x^2+2x+3}{x+2} = \\pm\\infty \\implies \\text{A.V.: } x = -2',
            substitutionKatex:
              'm = \\lim_{x\\to\\pm\\infty}\\frac{x^2+2x+3}{x^2+2x} = 1 \\quad ; \\quad b = \\lim_{x\\to\\pm\\infty}\\left(\\frac{x^2+2x+3}{x+2} - x\\right) = \\lim_{x\\to\\pm\\infty}\\frac{3}{x+2} = 0',
            resultKatex: '\\text{A.V.: } x = -2 \\quad ; \\quad \\text{A.O.: } y = x \\quad (\\text{no } \\exists \\text{ A.H.})',
          },
        ],
      },
      {
        letter: 'b',
        title: '$f(x) = \\ln\\left[\\frac{e \\cdot x^2 + 2}{x^2 + 6}\\right]$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso b).',
        steps: [
          {
            stepNumber: 1,
            title: 'Ausencia de A.V. y Cálculo de A.H.',
            explanation:
              'Como $ex^2 + 2 > 0$ y $x^2 + 6 > 0$ para todo $x \\in \\R$, resulta $\\Dom(f) = \\R$ y la función es continua en todo $\\R$ (sin A.V.). Evaluamos $x \\to \\pm\\infty$:',
            formulaKatex:
              '\\lim_{x\\to\\pm\\infty}\\frac{e x^2 + 2}{x^2 + 6} = \\lim_{x\\to\\pm\\infty}\\frac{e + 2/x^2}{1 + 6/x^2} = e \\implies \\lim_{x\\to\\pm\\infty} f(x) = \\ln e = 1',
            resultKatex: '\\text{A.H.: } y = 1 \\quad (\\text{no } \\exists \\text{ A.V. ni A.O.})',
          },
        ],
      },
      {
        letter: 'c',
        title: '$f(x) = \\frac{x^2}{\\sqrt{x^2 - 1}}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso c).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V. Unilaterales en $x = 1$ y $x = -1$',
            explanation:
              'El dominio es $(-\\infty; -1) \\cup (1; +\\infty)$. Analizamos los dos bordes interiores:',
            formulaKatex:
              '\\lim_{x\\to 1^+}\\frac{x^2}{\\sqrt{x^2-1}} = +\\infty \\quad ; \\quad \\lim_{x\\to -1^-}\\frac{x^2}{\\sqrt{x^2-1}} = +\\infty',
            resultKatex: '\\text{A.V. por derecha: } x = 1 \\quad ; \\quad \\text{A.V. por izquierda: } x = -1',
          },
          {
            stepNumber: 2,
            title: 'A.O. Diferenciada por Rama ($x \\to +\\infty$ y $x \\to -\\infty$)',
            explanation:
              'Como $\\lim_{x\\to\\pm\\infty} f(x) = +\\infty$, no hay A.H. Calculamos $m$ usando $\\sqrt{x^2} = |x|$:',
            formulaKatex:
              'm_+ = \\lim_{x\\to+\\infty}\\frac{x^2}{x\\cdot x\\sqrt{1-1/x^2}} = 1 \\quad ; \\quad m_- = \\lim_{x\\to-\\infty}\\frac{x^2}{x(-x)\\sqrt{1-1/x^2}} = -1',
            substitutionKatex:
              'b_+ = \\lim_{x\\to+\\infty}\\frac{x^2 - x\\sqrt{x^2-1}}{\\sqrt{x^2-1}}\\cdot\\frac{x^2 + x\\sqrt{x^2-1}}{x^2 + x\\sqrt{x^2-1}} = \\lim_{x\\to+\\infty}\\frac{x^2}{\\sqrt{x^2-1}(x^2 + x\\sqrt{x^2-1})} = 0',
            resultKatex:
              'b_- = \\lim_{x\\to-\\infty}\\left(\\frac{x^2}{\\sqrt{x^2-1}} + x\\right) = 0 \\implies \\text{A.O. derecha: } y = x,\\; \\text{A.O. izquierda: } y = -x',
          },
        ],
      },
      {
        letter: 'd',
        title: '$f(x) = \\frac{x^2 + 1}{x^2 - 1}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso d).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V. en $x = \\pm 1$ y A.H. en $y = 1$',
            explanation:
              'El dominio es $\\R - \\{-1, 1\\}$. En $x = \\pm 1$ el numerador vale $2 \\ne 0$ y el denominador se anula; al infinito dividimos por $x^2$:',
            formulaKatex:
              '\\lim_{x\\to \\pm 1} |f(x)| = +\\infty \\implies \\text{A.V.: } x = 1,\\; x = -1 \\quad ; \\quad \\lim_{x\\to\\pm\\infty}\\frac{1 + 1/x^2}{1 - 1/x^2} = 1',
            resultKatex: '\\text{A.V.: } x = 1,\\; x = -1 \\quad ; \\quad \\text{A.H.: } y = 1',
          },
        ],
      },
      {
        letter: 'e',
        title: '$f(x) = \\frac{2^{1/x} - 5}{2^{1/x} + 5}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso e).',
        steps: [
          {
            stepNumber: 1,
            title: 'Laterales en $x = 0$ (Sin A.V.) y A.H. en $\\pm\\infty$',
            explanation:
              'El dominio es $\\R - \\{0\\}$. En $x = 0$, $1/x \\to \\pm\\infty$, por lo que $2^{1/x} \\to +\\infty$ por derecha y $2^{1/x} \\to 0$ por izquierda (ambos límites finitos). Al infinito, $1/x \\to 0 \\implies 2^{1/x} \\to 1$:',
            formulaKatex:
              '\\lim_{x\\to 0^+} f(x) = 1 \\quad ; \\quad \\lim_{x\\to 0^-} f(x) = -1 \\quad (\\text{no } \\exists \\text{ A.V.})',
            substitutionKatex:
              '\\lim_{x\\to\\pm\\infty}\\frac{2^{1/x} - 5}{2^{1/x} + 5} = \\frac{2^0 - 5}{2^0 + 5} = \\frac{-4}{6} = -\\frac{2}{3}',
            resultKatex: '\\text{A.H.: } y = -\\frac{2}{3} \\quad (\\text{no } \\exists \\text{ A.V. ni A.O.})',
          },
        ],
      },
      {
        letter: 'f',
        title: '$f(x) = e^{\\frac{1}{x + 1}}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso f).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V. por Derecha en $x = -1$ y A.H. $y = 1$',
            explanation:
              'El dominio es $\\R - \\{-1\\}$. Evaluamos los laterales en $x = -1$ y el límite en $\\pm\\infty$:',
            formulaKatex:
              '\\lim_{x\\to -1^+} e^{\\frac{1}{x+1}} = +\\infty \\quad ; \\quad \\lim_{x\\to -1^-} e^{\\frac{1}{x+1}} = 0 \\implies \\text{A.V. por derecha: } x = -1',
            substitutionKatex:
              '\\lim_{x\\to\\pm\\infty} e^{\\frac{1}{x+1}} = e^0 = 1',
            resultKatex: '\\text{A.V. por derecha: } x = -1 \\quad ; \\quad \\text{A.H.: } y = 1',
          },
        ],
      },
      {
        letter: 'g',
        title: '$f(x) = \\ln(1 - x^2)$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso g).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio Acotado $(-1; 1)$ y A.V. Unilaterales',
            explanation:
              'Exigimos $1 - x^2 > 0 \\iff \\Dom(f) = (-1; 1)$. Al ser acotado, no existen A.H. ni A.O. En los extremos:',
            formulaKatex:
              '\\lim_{x\\to -1^+}\\ln(1 - x^2) = -\\infty \\quad ; \\quad \\lim_{x\\to 1^-}\\ln(1 - x^2) = -\\infty',
            resultKatex: '\\text{A.V. por derecha: } x = -1 \\quad ; \\quad \\text{A.V. por izquierda: } x = 1',
          },
        ],
      },
      {
        letter: 'h',
        title: '$f(x) = \\frac{4x^3 - 1}{2x^2 - 1}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso h).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V. en $\\pm\\frac{\\sqrt{2}}{2}$ y A.O. $y = 2x$',
            explanation:
              'El denominador se anula en $x = \\pm\\frac{\\sqrt{2}}{2}$, donde el numerador es no nulo ($\\pm\\sqrt{2}-1 \\ne 0$). Para $x \\to \\pm\\infty$ da $\\pm\\infty$, calculamos A.O.:',
            formulaKatex:
              '\\text{A.V.: } x = \\frac{\\sqrt{2}}{2},\\; x = -\\frac{\\sqrt{2}}{2} \\quad ; \\quad m = \\lim_{x\\to\\pm\\infty}\\frac{4x^3-1}{2x^3-x} = 2',
            substitutionKatex:
              'b = \\lim_{x\\to\\pm\\infty}\\left(\\frac{4x^3-1}{2x^2-1} - 2x\\right) = \\lim_{x\\to\\pm\\infty}\\frac{2x - 1}{2x^2 - 1} = 0',
            resultKatex: '\\text{A.V.: } x = \\pm\\frac{\\sqrt{2}}{2} \\quad ; \\quad \\text{A.O.: } y = 2x',
          },
        ],
      },
      {
        letter: 'i',
        title: '$f(x) = \\frac{3^{-x} + 2}{3^{-x} - 2}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso i).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V. en $x = -\\frac{\\ln 2}{\\ln 3}$ y Doble A.H. ($y = -1$ e $y = 1$)',
            explanation:
              'El denominador se anula cuando $3^{-x} = 2 \\iff x = -\\log_3 2 = -\\frac{\\ln 2}{\\ln 3}$ (con numerador $4 \\ne 0$). En los infinitos:',
            formulaKatex:
              '\\lim_{x\\to+\\infty}\\frac{3^{-x}+2}{3^{-x}-2} = \\frac{0+2}{0-2} = -1 \\quad ; \\quad \\lim_{x\\to-\\infty}\\frac{1 + 2\\cdot 3^x}{1 - 2\\cdot 3^x} = 1',
            resultKatex:
              '\\text{A.V.: } x = -\\frac{\\ln 2}{\\ln 3} \\quad ; \\quad \\text{A.H. derecha: } y = -1 \\quad ; \\quad \\text{A.H. izquierda: } y = 1',
          },
        ],
      },
      {
        letter: 'j',
        title: '$f(x) = \\frac{9 - x^2}{x(|x| - 3)}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso j).',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Candidatos a A.V. ($x = 0, 3, -3$) y Doble A.H.',
            explanation:
              'El dominio es $\\R - \\{-3, 0, 3\\}$. Separando por el signo de $x$:',
            formulaKatex:
              '\\begin{cases} x > 0 \\implies f(x) = \\frac{(3-x)(3+x)}{x(x-3)} = -\\frac{x+3}{x} & (x \\ne 3) \\\\ x < 0 \\implies f(x) = \\frac{(3-x)(3+x)}{x(-x-3)} = -\\frac{3-x}{x} & (x \\ne -3) \\end{cases}',
            substitutionKatex:
              '\\lim_{x\\to 3} f(x) = -2,\\; \\lim_{x\\to -3} f(x) = 2 \\;(\\text{no A.V.}) \\quad ; \\quad \\lim_{x\\to 0^\\pm} f(x) = \\mp\\infty \\implies \\text{A.V.: } x = 0',
            resultKatex:
              '\\text{A.V.: } x = 0 \\quad ; \\quad \\text{A.H. derecha: } y = -1 \\quad ; \\quad \\text{A.H. izquierda: } y = 1',
          },
        ],
      },
      {
        letter: 'k',
        title: '$f(x) = \\frac{|x|}{x^2 - 1}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso k).',
        steps: [
          {
            stepNumber: 1,
            title: 'A.V. en $x = \\pm 1$ y A.H. $y = 0$',
            explanation:
              'El dominio es $\\R - \\{-1, 1\\}$. En $x = \\pm 1$ el numerador es $1 \\ne 0$ y el denominador tiende a $0$; en $\\pm\\infty$ el grado del denominador domina:',
            formulaKatex:
              '\\lim_{x\\to\\pm 1}|f(x)| = +\\infty \\implies \\text{A.V.: } x = 1,\\; x = -1 \\quad ; \\quad \\lim_{x\\to\\pm\\infty}\\frac{|x|/x^2}{1 - 1/x^2} = 0',
            resultKatex: '\\text{A.V.: } x = 1,\\; x = -1 \\quad ; \\quad \\text{A.H.: } y = 0',
          },
        ],
      },
      {
        letter: 'l',
        title: '$f(x) = \\frac{2}{\\ln(x + 3)}$',
        questionPrompt: 'Hallar las asíntotas lineales del inciso l).',
        steps: [
          {
            stepNumber: 1,
            title: 'Bordes $(-3; -2) \\cup (-2; +\\infty)$ y A.H. Derecha',
            explanation:
              'El dominio es $(-3; -2) \\cup (-2; +\\infty)$. Evaluamos los límites en $x = -3^+$, $x = -2$ y $x \\to +\\infty$:',
            formulaKatex:
              '\\lim_{x\\to -3^+}\\frac{2}{\\ln(x+3)} = 0 \\;(\\text{no A.V.}) \\quad ; \\quad \\lim_{x\\to -2^\\pm}\\frac{2}{\\ln(x+3)} = \\pm\\infty \\implies \\text{A.V.: } x = -2',
            substitutionKatex:
              '\\lim_{x\\to+\\infty}\\frac{2}{\\ln(x + 3)} = 0',
            resultKatex: '\\text{A.V.: } x = -2 \\quad ; \\quad \\text{A.H. hacia derecha: } y = 0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cálculo de Asíntotas Lineales (A.V., A.H. y A.O.)',
      formula: 'A.V.: \\lim_{x\\to a^\\pm} f(x)=\\pm\\infty \\;;\\; A.H.: y=\\lim_{x\\to\\pm\\infty}f(x) \\;;\\; A.O.: m=\\lim_{x\\to\\pm\\infty}\\frac{f(x)}{x},\\; b=\\lim_{x\\to\\pm\\infty}[f(x)-mx]',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 8–9 de 26',
    },
    examTraps: [
      {
        title: 'Asumir que todo cero del denominador es A.V. (como x = ±3 en 1j)',
        mistakeType: 'Falsa asíntota vertical',
        explanation:
          'En $1j$, $x = 3$ y $x = -3$ anulan también el numerador produciendo límites finitos ($-2$ y $2$): son discontinuidades evitables, no asíntotas.',
      },
      {
        title: 'Olvidar que √(x²) = |x| al calcular m en 1c para x → -∞',
        mistakeType: 'Signo en raíz par',
        explanation:
          'Para $x < 0$, $\\sqrt{x^2} = -x$, lo que cambia el signo de la pendiente $m_- = -1$ generando dos asíntotas oblicuas distintas ($y = x$ e $y = -x$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre que aparezcan raíces pares de $x^2$, valores absolutos $|x|$ o exponenciales como $3^{-x}$ y $2^{1/x}$, separá obligatoriamente las ramas $x \\to +\\infty$ y $x \\to -\\infty$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-01',
        author: 'Ramiro L.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 1l, ¿por qué $x = -3$ no es asíntota vertical si es un extremo abierto del dominio?',
        votes: 14,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque cuando $x \\to -3^+$, $\\ln(x+3) \\to -\\infty$ en el denominador, de modo que $2/(-\\infty) \\to 0$ (límite finito, no infinito).',
            votes: 19,
          },
        ],
      },
    ],
    linearResolution: {
      subtitle: 'Estudio lineal completo de asíntotas · 12 incisos (a–l)',
      overviewLegend: [
        { color: 'red', label: 'Candidatos y Asíntotas Verticales (A.V.)' },
        { color: 'blue', label: 'Rama $x \\to +\\infty$ y Asíntotas Horizontales (A.H.)' },
        { color: 'purple', label: 'Rama $x \\to -\\infty$ y signo de $|x|$ o $3^{-x}$' },
        { color: 'teal', label: 'Cálculo de Asíntota Oblicua ($m$, $b$) o factorización' },
        { color: 'amber', label: 'Advertencia de signo / trampa algebraica' },
        { color: 'emerald', label: 'Asíntotas confirmadas en el inciso' },
      ],
      incisos: [
        {
          letter: 'a',
          title: 'f(x) = (x² + 2x + 3)/(x + 2)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{x^2 + 2x + 3}{x + 2}$.',
          colorLegend: [
            { color: 'red', label: 'Denominador y Asíntota Vertical' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$' },
            { color: 'teal', label: 'Pendiente $m$ y ordenada $b$ de la A.O.' },
            { color: 'emerald', label: 'Asíntota confirmada' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Buscamos todas las asíntotas lineales de este cociente de polinomios en tres pasos:',
                  items: [
                    'Hallar $\\Dom(f)$ y evaluar los límites laterales en el punto excluido para decidir si hay A.V.',
                    'Calcular $\\lim_{x \\to +\\infty} f(x)$ y $\\lim_{x \\to -\\infty} f(x)$ sacando factor común de mayor grado para buscar A.H.',
                    'Si no hay A.H., calcular la Asíntota Oblicua $y = mx + b$ mediante $m = \\lim \\frac{f(x)}{x}$ y $b = \\lim [f(x) - mx]$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'A.V. en $x = a$: al menos uno de los laterales en $a$ debe dar $+\\infty$ o $-\\infty$.',
                    'En cocientes de polinomios cuando $x \\to \\pm\\infty$, sacamos factor común la mayor potencia de $x$ en numerador y denominador.',
                    'Si existe A.H. en una rama, en esa rama no puede existir A.O. (son incompatibles).',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y estudio de Asíntota Vertical (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio y candidato',
                },
                {
                  kind: 'prose',
                  text: 'El denominador $\\cRed{x + 2}$ no puede valer cero. Restamos $\\cAmber{-2}$ en ambos miembros para despejar la restricción:',
                },
                {
                  kind: 'math',
                  katex: 'x + 2 \\ne 0 \\implies x + \\cancel{2} \\cAmber{- \\cancel{2}} \\ne 0 \\cAmber{- 2} \\implies x \\ne -2 \\implies \\Dom(f) = \\R - \\{-2\\}',
                },
                {
                  kind: 'prose',
                  text: 'El único candidato a asíntota vertical es $\\cRed{x = -2}$.',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Análisis de signos en los límites laterales en x = -2',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos primero el numerador en $x = -2$:',
                },
                {
                  kind: 'math',
                  katex: '(-2)^2 + 2(-2) + 3 = 4 - 4 + 3 = 0 + 3 = 3 > 0',
                },
                {
                  kind: 'prose',
                  text: 'Para el signo de $\\cRed{x + 2}$, sumamos $\\cAmber{+2}$ en ambos miembros de $x > -2$ (derecha) y de $x < -2$ (izquierda):',
                },
                {
                  kind: 'math',
                  katex: 'x > -2 \\implies x \\cAmber{+ 2} > -2 \\cAmber{+ 2} = 0 \\;(\\to \\cRed{0^+}) \\qquad ; \\qquad x < -2 \\implies x \\cAmber{+ 2} < -2 \\cAmber{+ 2} = 0 \\;(\\to \\cRed{0^-})',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to -2^+} \\frac{x^2 + 2x + 3}{\\cRed{x + 2}} = \\frac{3}{\\cRed{0^+}} = +\\infty \\qquad ; \\qquad \\lim_{x \\to -2^-} \\frac{x^2 + 2x + 3}{\\cRed{x + 2}} = \\frac{3}{\\cRed{0^-}} = -\\infty',
                },
                {
                  kind: 'prose',
                  text: 'Ambos laterales divergen a infinito, así que confirmamos la asíntota vertical:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = -2}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. bilateral confirmada: x = -2.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Para estudiar $x \\to \\pm\\infty$ sacamos factor común la mayor potencia arriba ($x^2$) y abajo ($x$), y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = \\frac{x^2\\left(\\frac{x^2}{x^2} + \\frac{2x}{x^2} + \\frac{3}{x^2}\\right)}{x\\left(\\frac{x}{x} + \\frac{2}{x}\\right)} = \\frac{x^2\\left(\\frac{\\cancel{x^2}}{\\cancel{x^2}} + \\frac{2\\cancel{x}}{x^{\\cancel{2}}} + \\frac{3}{x^2}\\right)}{x\\left(\\frac{\\cancel{x}}{\\cancel{x}} + \\frac{2}{x}\\right)} = \\frac{x^{\\cancel{2}}\\left(1 + \\frac{2}{x} + \\frac{3}{x^2}\\right)}{\\cancel{x}\\left(1 + \\frac{2}{x}\\right)} = x \\cdot \\frac{1 + \\frac{2}{x} + \\frac{3}{x^2}}{1 + \\frac{2}{x}}',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Rama x → +∞ y rama x → -∞ por separado',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $x \\to \\pm\\infty$, las fracciones $\\frac{2}{x} \\to 0$ y $\\frac{3}{x^2} \\to 0$, así que el factor fraccionario tiende a $1$ y el signo lo define $x$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\pm\\infty} \\frac{1 + \\frac{2}{x} + \\frac{3}{x^2}}{1 + \\frac{2}{x}} = \\frac{1 + 0 + 0}{1 + 0} = \\frac{1}{1} = 1',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} f(x) = (\\cBlue{+\\infty}) \\cdot \\frac{1 + 0 + 0}{1 + 0} = (\\cBlue{+\\infty}) \\cdot 1 = \\cBlue{+\\infty} \\qquad ; \\qquad \\lim_{x \\to \\cPurple{-\\infty}} f(x) = (\\cPurple{-\\infty}) \\cdot \\frac{1 + 0 + 0}{1 + 0} = (\\cPurple{-\\infty}) \\cdot 1 = \\cPurple{-\\infty}',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.H. en ninguna de las dos ramas (ambas tienden a infinito).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Cálculo de Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como ambas ramas dan infinito, buscamos la recta $y = \\cTeal{m}x + \\cTeal{b}$ en $x \\to \\pm\\infty$.',
                },
                {
                  kind: 'subhead',
                  title: '3.1 · Pendiente m = lím f(x)/x',
                },
                {
                  kind: 'prose',
                  text: 'Dividimos $f(x)$ por $x$ y sacamos factor común $x^2$ arriba y abajo:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{m} = \\lim_{x \\to \\pm\\infty} \\frac{\\frac{x^2 + 2x + 3}{x + 2}}{x} = \\lim_{x \\to \\pm\\infty} \\frac{x^2 + 2x + 3}{x(x + 2)} = \\lim_{x \\to \\pm\\infty} \\frac{x^2 + 2x + 3}{x^2 + 2x}',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{m} = \\lim_{x \\to \\pm\\infty} \\frac{x^2\\left(\\frac{x^2}{x^2} + \\frac{2x}{x^2} + \\frac{3}{x^2}\\right)}{x^2\\left(\\frac{x^2}{x^2} + \\frac{2x}{x^2}\\right)} = \\lim_{x \\to \\pm\\infty} \\frac{\\cancel{x^2}\\left(1 + \\frac{2\\cancel{x}}{x^{\\cancel{2}}} + \\frac{3}{x^2}\\right)}{\\cancel{x^2}\\left(1 + \\frac{2\\cancel{x}}{x^{\\cancel{2}}}\\right)} = \\lim_{x \\to \\pm\\infty} \\frac{1 + \\frac{2}{x} + \\frac{3}{x^2}}{1 + \\frac{2}{x}} = \\frac{1 + 0 + 0}{1 + 0} = \\frac{1}{1} = \\cTeal{1}',
                },
                {
                  kind: 'prose',
                  text: 'Como $m = 1 \\in \\R - \\{0\\}$, pasamos a calcular la ordenada al origen $b$.',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Ordenada al origen b = lím [f(x) - mx]',
                },
                {
                  kind: 'prose',
                  text: 'Restamos $mx = x$ sacando denominador común $x + 2$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{b} = \\lim_{x \\to \\pm\\infty} \\left(\\frac{x^2 + 2x + 3}{x + 2} - x\\right) = \\lim_{x \\to \\pm\\infty} \\left(\\frac{x^2 + 2x + 3}{x + 2} - \\frac{x(x + 2)}{x + 2}\\right) = \\lim_{x \\to \\pm\\infty} \\frac{x^2 + 2x + 3 - \\big(x^2 + 2x\\big)}{x + 2}',
                },
                {
                  kind: 'prose',
                  text: 'Distribuimos el signo menos y cancelamos los términos opuestos:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{b} = \\lim_{x \\to \\pm\\infty} \\frac{\\cancel{x^2} + \\cancel{2x} + 3 \\cancel{- x^2} \\cancel{- 2x}}{x + 2} = \\lim_{x \\to \\pm\\infty} \\frac{3}{x + 2} = \\frac{3}{\\pm\\infty} = \\cTeal{0}',
                },
                {
                  kind: 'prose',
                  text: 'Como ambos límites valen igual para $+\\infty$ y para $-\\infty$, la misma recta es A.O. en ambas ramas:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.O.: } y = x}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.O. confirmada (ambas ramas): y = x.',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso a)',
            lines: [
              { color: 'red', text: 'A.V.: $x = -2$ (bilateral).' },
              { color: 'amber', text: 'A.H.: no existe.' },
              { color: 'emerald', text: 'A.O.: $y = x$ (para $x \\to +\\infty$ y $x \\to -\\infty$).' },
            ],
          },
        },
        {
          letter: 'b',
          title: 'f(x) = ln[(e·x² + 2)/(x² + 6)]',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\ln\\left[\\frac{e \\cdot x^2 + 2}{x^2 + 6}\\right]$.',
          colorLegend: [
            { color: 'red', label: 'Restricciones de dominio y A.V.' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$' },
            { color: 'emerald', label: 'Asíntota Horizontal confirmada' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Analizamos este logaritmo compuesto con una función racional par:',
                  items: [
                    'Verificar que el argumento del logaritmo sea positivo y su denominador no se anule para determinar $\\Dom(f)$ y buscar candidatos a A.V.',
                    'Evaluar las ramas $x \\to +\\infty$ y $x \\to -\\infty$ sacando factor común $x^2$ dentro del argumento.',
                    'Concluir sobre A.H. y compatibilidad con A.O.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Para el logaritmo $\\ln(u)$ exigimos $u > 0$.',
                    'Continuidad del logaritmo: si $u(x) \\to L > 0$, entonces $\\lim \\ln(u(x)) = \\ln(L)$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y estudio de Asíntota Vertical (A.V.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Para todo $x \\in \\R$ se cumple $x^2 \\ge 0$. Construimos el numerador multiplicando por $e > 0$ (mantiene el sentido) y sumando $\\cAmber{+2}$ en ambos miembros; para el denominador sumamos $\\cAmber{+6}$ en ambos miembros:',
                },
                {
                  kind: 'math',
                  katex: 'x^2 \\ge 0 \\implies e \\cdot x^2 \\ge 0 \\implies e \\cdot x^2 \\cAmber{+ 2} \\ge 0 \\cAmber{+ 2} = 2 > 0',
                },
                {
                  kind: 'math',
                  katex: 'x^2 \\ge 0 \\implies x^2 \\cAmber{+ 6} \\ge 0 \\cAmber{+ 6} = 6 > 0 \\quad (\\text{por lo que } x^2 + 6 \\ne 0)',
                },
                {
                  kind: 'prose',
                  text: 'Como numerador y denominador son estrictamente positivos para todo $x \\in \\R$, su cociente es siempre positivo: $\\frac{e \\cdot x^2 + 2}{x^2 + 6} > 0$, luego $\\Dom(f) = \\R$. Al ser composición de funciones continuas en todo $\\R$, no hay puntos excluidos ni bordes abiertos donde el límite pueda diverger.',
                },
                {
                  kind: 'verdictPill',
                  color: 'red',
                  text: 'No existe A.V. (Dom(f) = R y f es continua en todo R).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Dentro del logaritmo sacamos factor común $x^2$ arriba y abajo y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{e \\cdot x^2 + 2}{x^2 + 6} = \\frac{x^2\\left(\\frac{e \\cdot x^2}{x^2} + \\frac{2}{x^2}\\right)}{x^2\\left(\\frac{x^2}{x^2} + \\frac{6}{x^2}\\right)} = \\frac{\\cancel{x^2}\\left(e \\cdot \\frac{\\cancel{x^2}}{\\cancel{x^2}} + \\frac{2}{x^2}\\right)}{\\cancel{x^2}\\left(\\frac{\\cancel{x^2}}{\\cancel{x^2}} + \\frac{6}{x^2}\\right)} = \\frac{e + \\frac{2}{x^2}}{1 + \\frac{6}{x^2}}',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Rama x → +∞',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cBlue{x \\to +\\infty}$, $x^2 \\to +\\infty$, luego $\\frac{2}{x^2} \\to 0$ y $\\frac{6}{x^2} \\to 0$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} f(x) = \\ln\\left(\\frac{e + 0}{1 + 0}\\right) = \\ln\\left(\\frac{e}{1}\\right) = \\ln(e) = \\cBlue{1}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Rama x → -∞',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cPurple{x \\to -\\infty}$, también ocurre $x^2 \\to +\\infty$, de modo que $\\frac{2}{x^2} \\to 0$ y $\\frac{6}{x^2} \\to 0$ repitiendo el límite:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} f(x) = \\ln\\left(\\frac{e + 0}{1 + 0}\\right) = \\ln\\left(\\frac{e}{1}\\right) = \\ln(e) = \\cPurple{1}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.H.: } y = 1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.H. bilateral confirmada: y = 1 (para +∞ y -∞).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como existen límites finitos (A.H. $y = 1$) tanto en $x \\to +\\infty$ como en $x \\to -\\infty$, en ninguna de las dos ramas puede haber asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (incompatible con la A.H. y = 1 en ambas ramas).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso b)',
            lines: [
              { color: 'red', text: 'A.V.: no existe ($\\Dom(f) = \\R$, continua).' },
              { color: 'emerald', text: 'A.H.: $y = 1$ (en $x \\to +\\infty$ y $x \\to -\\infty$).' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'c',
          title: 'f(x) = x² / √(x² - 1)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{x^2}{\\sqrt{x^2 - 1}}$.',
          colorLegend: [
            { color: 'red', label: 'Bordes del dominio y A.V. unilaterales' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$ ($|x| = x$)' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$ ($|x| = -x$)' },
            { color: 'amber', label: 'Identidad clave $\\sqrt{x^2} = |x|$' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Esta función combina raíz par en el denominador y crecimiento lineal en $\\pm\\infty$:',
                  items: [
                    'Hallar $\\Dom(f)$ exigiendo radicando estrictamente positivo y estudiar los bordes $1^+$ y $-1^-$.',
                    'Usar $\\sqrt{x^2} = |x|$ para separar obligatoriamente las ramas $x \\to +\\infty$ y $x \\to -\\infty$.',
                    'Calcular la A.O. $y = mx + b$ por separado en $+\\infty$ y en $-\\infty$ multiplicando por el conjugado para salvar $\\infty - \\infty$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Identidad fundamental: $\\sqrt{x^2} = |x|$, que vale $+x$ si $x > 0$ y $-x$ si $x < 0$.',
                    'Diferencia de cuadrados para conjugado: $(A - B)(A + B) = A^2 - B^2$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntotas Verticales (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Restricción del radicando en el denominador',
                },
                {
                  kind: 'prose',
                  text: 'Por estar dentro de una raíz cuadrada y además en el denominador, exigimos $x^2 - 1 > 0$. Sumamos $\\cAmber{+1}$ en ambos miembros y luego aplicamos raíz cuadrada usando $\\sqrt{x^2} = |x|$:',
                },
                {
                  kind: 'math',
                  katex: 'x^2 - \\cancel{1} \\cAmber{+ \\cancel{1}} > 0 \\cAmber{+ 1} \\implies x^2 > 1 \\implies \\sqrt{x^2} > \\sqrt{1} \\implies |x| > 1',
                },
                {
                  kind: 'math',
                  katex: '|x| > 1 \\iff x < -1 \\;\\text{ o }\\; x > 1 \\implies \\Dom(f) = (-\\infty; -1) \\cup (1; +\\infty)',
                },
                {
                  kind: 'prose',
                  text: 'Entre $-1$ y $1$ la función no existe, así que solo podemos acercarnos a $\\cRed{x = 1}$ por derecha ($1^+$) y a $\\cRed{x = -1}$ por izquierda ($-1^-$).',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Laterales en x = 1⁺ y x = -1⁻',
                },
                {
                  kind: 'prose',
                  text: 'Para $x \\to 1^+$ ($x > 1 > 0$) vale $x^2 > 1$; para $x \\to -1^-$ ($x < -1 < 0$) también vale $x^2 > (-1)^2 = 1$. En ambos casos, restando $\\cAmber{-1}$ en ambos miembros obtenemos $x^2 \\cAmber{- 1} > 1 \\cAmber{- 1} = 0$, así que $x^2 - 1 \\to 0^+$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{1^+}} \\frac{x^2}{\\sqrt{x^2 - 1}} = \\frac{1^2}{\\sqrt{0^+}} = \\frac{1}{0^+} = +\\infty \\qquad ; \\qquad \\lim_{x \\to \\cRed{-1^-}} \\frac{x^2}{\\sqrt{x^2 - 1}} = \\frac{(-1)^2}{\\sqrt{0^+}} = \\frac{1}{0^+} = +\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V. por derecha: } x = 1}} \\qquad \\boxed{\\cEmerald{\\text{A.V. por izquierda: } x = -1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. unilaterales: x = 1 (por derecha) y x = -1 (por izquierda).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Para $|x| > 1$, sacamos factor común $x^2$ dentro de la raíz y aplicamos $\\sqrt{x^2} = |x|$:',
                },
                {
                  kind: 'math',
                  katex: '\\sqrt{x^2 - 1} = \\sqrt{x^2\\left(\\frac{x^2}{x^2} - \\frac{1}{x^2}\\right)} = \\sqrt{x^2\\left(1 - \\frac{1}{x^2}\\right)} = \\cAmber{\\sqrt{x^2}} \\sqrt{1 - \\frac{1}{x^2}} = \\cAmber{|x|} \\sqrt{1 - \\frac{1}{x^2}}',
                },
                {
                  kind: 'callout',
                  title: '¡Trampa clásica! ¿Por qué sale -x cuando x → -∞?',
                  text: 'El símbolo $\\sqrt{\\;\\;}$ representa siempre la raíz cuadrada **no negativa**. Por eso $|x| = \\cBlue{x}$ cuando $x > 0$ y $|x| = \\cPurple{-x}$ cuando $x < 0$ (por ejemplo, para $x = -5$):',
                  katex: '\\sqrt{(-5)^2} = \\sqrt{25} = 5 = -(-5) = \\cPurple{-x}',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Rama x → +∞ (|x| = x)',
                },
                {
                  kind: 'prose',
                  text: 'Si $\\cBlue{x \\to +\\infty}$ ($x > 0$), reemplazamos $|x| = \\cBlue{x}$ y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^2}{\\cAmber{|x|}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^{\\cancel{2}}}{\\cBlue{\\cancel{x}}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\cBlue{x}}{\\sqrt{1 - \\frac{1}{x^2}}} = \\frac{+\\infty}{\\sqrt{1 - 0}} = \\frac{+\\infty}{1} = +\\infty',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Rama x → -∞ (|x| = -x)',
                },
                {
                  kind: 'prose',
                  text: 'Si $\\cPurple{x \\to -\\infty}$ ($x < 0$), reemplazamos $|x| = \\cPurple{-x}$ y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^2}{\\cAmber{|x|}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^{\\cancel{2}}}{\\cPurple{(-\\cancel{x})}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cPurple{-x}}{\\sqrt{1 - \\frac{1}{x^2}}} = \\frac{-(-\\infty)}{\\sqrt{1 - 0}} = \\frac{+\\infty}{1} = +\\infty',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.H. en ninguna rama (ambas tienden a +∞).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntotas Oblicuas por ramas separadas',
              blocks: [
                {
                  kind: 'subhead',
                  title: '3.1 · Rama derecha (x → +∞, con |x| = x)',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos $\\cBlue{m_+}$ usando $|x| = \\cBlue{x}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{m_+} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\frac{x^2}{\\sqrt{x^2 - 1}}}{x} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^2}{x \\cdot \\cBlue{x}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\cancel{x^2}}{\\cancel{x^2}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{1}{\\sqrt{1 - \\frac{1}{x^2}}} = \\frac{1}{\\sqrt{1 - 0}} = \\frac{1}{1} = \\cBlue{1}',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos $\\cBlue{b_+} = \\lim_{x \\to +\\infty} [f(x) - 1 \\cdot x]$ llevando a común denominador $\\sqrt{x^2 - 1}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{b_+} = \\lim_{x \\to \\cBlue{+\\infty}} \\left(\\frac{x^2}{\\sqrt{x^2 - 1}} - \\frac{x\\sqrt{x^2 - 1}}{\\sqrt{x^2 - 1}}\\right) = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^2 - x\\sqrt{x^2 - 1}}{\\sqrt{x^2 - 1}}',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos y dividimos por el conjugado $x^2 + x\\sqrt{x^2 - 1}$ para salvar la indeterminación $\\infty - \\infty$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{b_+} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{(x^2)^2 - (x\\sqrt{x^2 - 1})^2}{\\sqrt{x^2 - 1}\\,(x^2 + x\\sqrt{x^2 - 1})} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^4 - x^2(x^2 - 1)}{\\sqrt{x^2 - 1}\\,(x^2 + x\\sqrt{x^2 - 1})} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\cancel{x^4} \\cancel{- x^4} + x^2}{\\sqrt{x^2 - 1}\\,(x^2 + x\\sqrt{x^2 - 1})}',
                },
                {
                  kind: 'prose',
                  text: 'Como $x > 0$, usamos $\\sqrt{x^2 - 1} = \\cBlue{x}\\sqrt{1 - \\frac{1}{x^2}}$, sacamos factor común $x^2$ y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{b_+} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^2}{\\cBlue{x}\\sqrt{1 - \\frac{1}{x^2}} \\cdot x^2\\left(\\frac{x^2}{x^2} + \\frac{x^2\\sqrt{1 - \\frac{1}{x^2}}}{x^2}\\right)} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\cancel{x^2}}{x\\sqrt{1 - \\frac{1}{x^2}} \\cdot \\cancel{x^2}\\left(1 + \\sqrt{1 - \\frac{1}{x^2}}\\right)}',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{b_+} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{1}{x\\sqrt{1 - \\frac{1}{x^2}}\\left(1 + \\sqrt{1 - \\frac{1}{x^2}}\\right)} = \\frac{1}{(+\\infty)\\cdot 1 \\cdot (1 + 1)} = \\frac{1}{+\\infty} = \\cBlue{0}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.O. derecha (} x \\to +\\infty \\text{): } y = x}}',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Rama izquierda (x → -∞, con |x| = -x)',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos $\\cPurple{m_-}$ usando $\\sqrt{x^2} = |x|$ con $|x| = \\cPurple{-x}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{m_-} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\frac{x^2}{\\sqrt{x^2 - 1}}}{x} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^2}{x \\cdot \\cPurple{(-x)}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cancel{x^2}}{-\\cancel{x^2}\\sqrt{1 - \\frac{1}{x^2}}} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{-1}{\\sqrt{1 - \\frac{1}{x^2}}} = \\frac{-1}{\\sqrt{1 - 0}} = \\cPurple{-1}',
                },
                {
                  kind: 'prose',
                  text: 'Planteamos $\\cPurple{b_-}$ restando $m_- \\cdot x = (-1)x$, llevamos a común denominador $\\sqrt{x^2 - 1}$ y multiplicamos por el conjugado $x^2 - x\\sqrt{x^2 - 1}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_-} = \\lim_{x \\to \\cPurple{-\\infty}} [f(x) - (-1)x] = \\lim_{x \\to \\cPurple{-\\infty}} [f(x) + x]',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_-} = \\lim_{x \\to \\cPurple{-\\infty}} \\left(\\frac{x^2}{\\sqrt{x^2 - 1}} + \\frac{x\\sqrt{x^2 - 1}}{\\sqrt{x^2 - 1}}\\right) = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^2 + x\\sqrt{x^2 - 1}}{\\sqrt{x^2 - 1}} \\cdot \\frac{x^2 - x\\sqrt{x^2 - 1}}{x^2 - x\\sqrt{x^2 - 1}}',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_-} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{(x^2)^2 - (x\\sqrt{x^2 - 1})^2}{\\sqrt{x^2 - 1}\\,(x^2 - x\\sqrt{x^2 - 1})} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^4 - x^2(x^2 - 1)}{\\sqrt{x^2 - 1}\\,(x^2 - x\\sqrt{x^2 - 1})} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cancel{x^4} \\cancel{- x^4} + x^2}{\\sqrt{x^2 - 1}\\,(x^2 - x\\sqrt{x^2 - 1})}',
                },
                {
                  kind: 'prose',
                  text: 'Como $x < 0$, usamos $\\sqrt{x^2 - 1} = \\cPurple{-x}\\sqrt{1 - \\frac{1}{x^2}}$, sacamos factor común $x^2$ y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_-} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^2}{(-x)\\sqrt{1 - \\frac{1}{x^2}} \\cdot x^2\\left(\\frac{x^2}{x^2} + \\frac{x^2\\sqrt{1 - \\frac{1}{x^2}}}{x^2}\\right)} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cancel{x^2}}{(-x)\\sqrt{1 - \\frac{1}{x^2}} \\cdot \\cancel{x^2}\\left(1 + \\sqrt{1 - \\frac{1}{x^2}}\\right)}',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_-} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{1}{(-x)\\sqrt{1 - \\frac{1}{x^2}}\\left(1 + \\sqrt{1 - \\frac{1}{x^2}}\\right)} = \\frac{1}{(+\\infty)\\cdot 1 \\cdot (1 + 1)} = \\frac{1}{+\\infty} = \\cPurple{0}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.O. izquierda (} x \\to -\\infty \\text{): } y = -x}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Dos A.O. distintas: y = x (para x → +∞) e y = -x (para x → -∞).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso c)',
            lines: [
              { color: 'red', text: 'A.V.: $x = 1$ (por derecha) y $x = -1$ (por izquierda).' },
              { color: 'amber', text: 'A.H.: no existe.' },
              { color: 'emerald', text: 'A.O.: $y = x$ para $x \\to +\\infty$, e $y = -x$ para $x \\to -\\infty$.' },
            ],
          },
        },
        {
          letter: 'd',
          title: 'f(x) = (x² + 1)/(x² - 1)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{x^2 + 1}{x^2 - 1}$.',
          colorLegend: [
            { color: 'red', label: 'Factores del denominador y A.V.' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Estudiamos esta función racional par:',
                  items: [
                    'Factorizar $x^2 - 1$ para obtener $\\Dom(f)$ y los candidatos a A.V.',
                    'Analizar los cuatro límites laterales en $x = 1$ y $x = -1$ con su signo.',
                    'Sacar factor común $x^2$ para calcular las ramas $x \\to +\\infty$ y $x \\to -\\infty$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Diferencia de cuadrados: $x^2 - 1 = (x - 1)(x + 1)$.',
                    'En cocientes de igual grado, el límite en $\\pm\\infty$ es la razón de los coeficientes principales.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntotas Verticales (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio, factorización y despeje',
                },
                {
                  kind: 'prose',
                  text: 'Factorizamos el denominador $x^2 - 1 = \\cRed{(x - 1)(x + 1)} \\ne 0$, de donde $x - 1 \\ne 0$ y $x + 1 \\ne 0$. Sumamos $\\cAmber{+1}$ en ambos miembros de la primera condición y restamos $\\cAmber{-1}$ en ambos miembros de la segunda:',
                },
                {
                  kind: 'math',
                  katex: 'x - \\cancel{1} \\cAmber{+ \\cancel{1}} \\ne 0 \\cAmber{+ 1} \\implies x \\ne 1 \\qquad ; \\qquad x + \\cancel{1} \\cAmber{- \\cancel{1}} \\ne 0 \\cAmber{- 1} \\implies x \\ne -1',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(f) = \\R - \\{-1; 1\\}',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos el numerador en ambos candidatos ($x = 1$ y $x = -1$) y luego analizamos el signo del denominador cerca de cada raíz:',
                },
                {
                  kind: 'math',
                  katex: '1^2 + 1 = 1 + 1 = 2 > 0 ; (-1)^2 + 1 = 1 + 1 = 2 > 0',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Laterales en x = 1',
                },
                {
                  kind: 'prose',
                  text: 'Restando $\\cAmber{-1}$ en ambos miembros de $x > 1$ (derecha) y $x < 1$ (izquierda), tenemos $x - 1 \\to 0^+$ y $x - 1 \\to 0^-$ respectivamente, mientras que $x + 1 \\to 1 + 1 = 2 > 0$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to 1^+} \\frac{x^2 + 1}{\\cRed{(x - 1)(x + 1)}} = \\frac{2}{(0^+)(2)} = \\frac{2}{0^+} = +\\infty \\qquad ; \\qquad \\lim_{x \\to 1^-} \\frac{x^2 + 1}{\\cRed{(x - 1)(x + 1)}} = \\frac{2}{(0^-)(2)} = \\frac{2}{0^-} = -\\infty',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Laterales en x = -1',
                },
                {
                  kind: 'prose',
                  text: 'Sumando $\\cAmber{+1}$ en ambos miembros de $x > -1$ (derecha) y $x < -1$ (izquierda), tenemos $x + 1 \\to 0^+$ y $x + 1 \\to 0^-$ respectivamente, mientras que $x - 1 \\to -1 - 1 = -2 < 0$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to -1^+} \\frac{x^2 + 1}{\\cRed{(x - 1)(x + 1)}} = \\frac{2}{(-2)(0^+)} = \\frac{2}{0^-} = -\\infty \\qquad ; \\qquad \\lim_{x \\to -1^-} \\frac{x^2 + 1}{\\cRed{(x - 1)(x + 1)}} = \\frac{2}{(-2)(0^-)} = \\frac{2}{0^+} = +\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = 1}} \\qquad \\boxed{\\cEmerald{\\text{A.V.: } x = -1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. bilaterales confirmadas: x = 1 y x = -1.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $x^2$ arriba y abajo y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = \\frac{x^2\\left(\\frac{x^2}{x^2} + \\frac{1}{x^2}\\right)}{x^2\\left(\\frac{x^2}{x^2} - \\frac{1}{x^2}\\right)} = \\frac{\\cancel{x^2}\\left(1 + \\frac{1}{x^2}\\right)}{\\cancel{x^2}\\left(1 - \\frac{1}{x^2}\\right)} = \\frac{1 + \\frac{1}{x^2}}{1 - \\frac{1}{x^2}}',
                },
                {
                  kind: 'prose',
                  text: 'Tanto cuando $\\cBlue{x \\to +\\infty}$ como cuando $\\cPurple{x \\to -\\infty}$, el término $\\frac{1}{x^2} \\to 0$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} f(x) = \\frac{1 + 0}{1 - 0} = \\frac{1}{1} = \\cBlue{1} \\qquad ; \\qquad \\lim_{x \\to \\cPurple{-\\infty}} f(x) = \\frac{1 + 0}{1 - 0} = \\frac{1}{1} = \\cPurple{1}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.H.: } y = 1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.H. bilateral confirmada: y = 1.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Al existir la A.H. $y = 1$ en ambas ramas ($+\\infty$ y $-\\infty$), no existe asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (hay A.H. en ambas ramas).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso d)',
            lines: [
              { color: 'red', text: 'A.V.: $x = 1$ y $x = -1$ (bilaterales).' },
              { color: 'emerald', text: 'A.H.: $y = 1$ (en $x \\to +\\infty$ y $x \\to -\\infty$).' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'e',
          title: 'f(x) = (2^(1/x) - 5)/(2^(1/x) + 5)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{2^{1/x} - 5}{2^{1/x} + 5}$.',
          colorLegend: [
            { color: 'red', label: 'Exponente $1/x$ en $x = 0$ (candidato a A.V.)' },
            { color: 'amber', label: 'Comportamiento asimétrico de $2^{1/x}$ en $0^+$ vs $0^-$' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$' },
            { color: 'emerald', label: 'Asíntota Horizontal confirmada' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Esta exponencial en el exponente $1/x$ exige separar laterales cerca de $0$:',
                  items: [
                    'Hallar $\\Dom(f)$ y verificar si el denominador $2^{1/x} + 5$ se anula alguna vez.',
                    'Analizar los laterales $x \\to 0^+$ y $x \\to 0^-$ para decidir si $x = 0$ es A.V.',
                    'Evaluar $x \\to +\\infty$ y $x \\to -\\infty$ usando $\\frac{1}{x} \\to 0$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Exponencial $2^u$: si $u \\to +\\infty$ entonces $2^u \\to +\\infty$; si $u \\to -\\infty$ entonces $2^u \\to 0^+$; si $u \\to 0$ entonces $2^u \\to 2^0 = 1$.',
                    'Para todo $x \\ne 0$, $2^{1/x} > 0$, por lo que $2^{1/x} + 5 > 5 > 0$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y análisis en x = 0 (candidato a A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio',
                },
                {
                  kind: 'prose',
                  text: 'Imponemos dos condiciones: primero, en el exponente $\\frac{1}{x}$ el denominador exige $x \\ne 0$. Segundo, el denominador de $f$ requiere $2^{1/x} + 5 \\ne 0$. Como toda potencia de base positiva cumple $2^{1/x} > 0$, sumamos $\\cAmber{+5}$ en ambos miembros:',
                },
                {
                  kind: 'math',
                  katex: '2^{1/x} > 0 \\implies 2^{1/x} \\cAmber{+ 5} > 0 \\cAmber{+ 5} = 5 > 0 \\quad (\\text{nunca se anula}) \\implies \\Dom(f) = \\R - \\{0\\}',
                },
                {
                  kind: 'prose',
                  text: 'Así el único punto excluido del dominio a investigar es $\\cRed{x = 0}$.',
                },
                {
                  kind: 'callout',
                  title: '¡Cuidado con 2^(1/x) por derecha vs. por izquierda!',
                  text: 'Según el signo de $x$ al acercarse a $0$, el exponente $\\frac{1}{x}$ diverge con signo opuesto y los límites laterales cambian por completo:',
                  katex: '\\cAmber{x \\to 0^+} \\implies \\frac{1}{x} \\to +\\infty \\implies 2^{1/x} \\to +\\infty ; \\cAmber{x \\to 0^-} \\implies \\frac{1}{x} \\to -\\infty \\implies 2^{1/x} \\to 2^{-\\infty} = \\frac{1}{2^{+\\infty}} = 0',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Límite lateral por derecha (x → 0⁺)',
                },
                {
                  kind: 'prose',
                  text: 'Como $2^{1/x} \\to +\\infty$, tenemos una indeterminación $\\frac{\\infty}{\\infty}$; sacamos factor común $2^{1/x}$ arriba y abajo:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{0^+}} \\frac{\\cAmber{2^{1/x}} - 5}{\\cAmber{2^{1/x}} + 5} = \\lim_{x \\to \\cRed{0^+}} \\frac{2^{1/x}\\left(\\frac{2^{1/x}}{2^{1/x}} - \\frac{5}{2^{1/x}}\\right)}{2^{1/x}\\left(\\frac{2^{1/x}}{2^{1/x}} + \\frac{5}{2^{1/x}}\\right)} = \\lim_{x \\to \\cRed{0^+}} \\frac{\\cancel{2^{1/x}}\\left(1 - \\frac{5}{2^{1/x}}\\right)}{\\cancel{2^{1/x}}\\left(1 + \\frac{5}{2^{1/x}}\\right)} = \\frac{1 - 0}{1 + 0} = \\frac{1}{1} = 1 \\quad (\\text{finito})',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Límite lateral por izquierda (x → 0⁻)',
                },
                {
                  kind: 'prose',
                  text: 'Como $2^{1/x} \\to 2^{-\\infty} = 0$, evaluamos directo:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{0^-}} \\frac{\\cAmber{2^{1/x}} - 5}{\\cAmber{2^{1/x}} + 5} = \\frac{0 - 5}{0 + 5} = \\frac{-5}{5} = -\\frac{\\cancel{5}}{\\cancel{5}} = -1 \\quad (\\text{finito})',
                },
                {
                  kind: 'prose',
                  text: 'Ninguno de los dos límites laterales en $x = 0$ es $\\pm\\infty$ (ambos son finitos: $1$ y $-1$).',
                },
                {
                  kind: 'verdictPill',
                  color: 'red',
                  text: 'No existe A.V. (en x = 0 ambos laterales son finitos: 1 y -1).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tanto cuando $\\cBlue{x \\to +\\infty}$ como cuando $\\cPurple{x \\to -\\infty}$, el exponente $\\frac{1}{x} \\to \\frac{1}{\\pm\\infty} = 0$, por lo que $2^{1/x} \\to 2^0 = 1$. Sustituimos y simplificamos la fracción por $2$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} f(x) = \\frac{2^0 - 5}{2^0 + 5} = \\frac{1 - 5}{1 + 5} = \\frac{-4}{6} = \\frac{-\\cancel{2} \\cdot 2}{\\cancel{2} \\cdot 3} = \\cBlue{-\\frac{2}{3}}',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} f(x) = \\frac{2^0 - 5}{2^0 + 5} = \\frac{1 - 5}{1 + 5} = \\frac{-4}{6} = \\frac{-\\cancel{2} \\cdot 2}{\\cancel{2} \\cdot 3} = \\cPurple{-\\frac{2}{3}}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.H.: } y = -\\frac{2}{3}}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.H. bilateral confirmada: y = -2/3.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como existe A.H. en ambas ramas ($x \\to +\\infty$ y $x \\to -\\infty$), no puede haber asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (incompatible con la A.H. y = -2/3).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso e)',
            lines: [
              { color: 'red', text: 'A.V.: no existe ($L^+ = 1$ y $L^- = -1$ en $x = 0$, ambos finitos).' },
              { color: 'emerald', text: 'A.H.: $y = -\\frac{2}{3}$ (en $x \\to +\\infty$ y $x \\to -\\infty$).' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'f',
          title: 'f(x) = e^(1/(x + 1))',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = e^{\\frac{1}{x + 1}}$.',
          colorLegend: [
            { color: 'red', label: 'Exponente en $x = -1$ y A.V. unilateral' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Estudiamos esta exponencial con argumento racional:',
                  items: [
                    'Determinar $\\Dom(f)$ y el candidato a A.V.',
                    'Evaluar los laterales $x \\to -1^+$ y $x \\to -1^-$ para observar la asimetría de $e^u$.',
                    'Evaluar $x \\to +\\infty$ y $x \\to -\\infty$ para hallar la A.H.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Basta que **al menos uno** de los límites laterales en $a$ sea $\\pm\\infty$ para afirmar que $x = a$ es Asíntota Vertical (unilateral).',
                    '$\\lim_{u \\to +\\infty} e^u = +\\infty$, $\\lim_{u \\to -\\infty} e^u = 0$ y $\\lim_{u \\to 0} e^u = 1$ (pues $e^0 = 1$).',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntota Vertical (A.V.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'El denominador del exponente exige $x + 1 \\ne 0$. Restamos $\\cAmber{-1}$ en ambos miembros para despejar:',
                },
                {
                  kind: 'math',
                  katex: 'x + \\cancel{1} \\cAmber{- \\cancel{1}} \\ne 0 \\cAmber{- 1} \\implies x \\ne -1 \\implies \\Dom(f) = \\R - \\{-1\\}',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos los dos límites laterales en $\\cRed{x = -1}$:',
                },
                {
                  kind: 'subhead',
                  title: '1.1 · Lateral por derecha (x → -1⁺)',
                },
                {
                  kind: 'prose',
                  text: 'Si $x \\to -1^+$, entonces $x > -1$. Sumando $\\cAmber{+1}$ en ambos miembros obtenemos $x \\cAmber{+ 1} > -1 \\cAmber{+ 1} = 0$, de modo que $x + 1 \\to 0^+$ y $\\frac{1}{x + 1} \\to \\frac{1}{0^+} = +\\infty$. Como la base $e > 1$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{-1^+}} e^{\\frac{1}{x + 1}} = e^{\\frac{1}{0^+}} = e^{+\\infty} = +\\infty',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Lateral por izquierda (x → -1⁻)',
                },
                {
                  kind: 'prose',
                  text: 'Si $x \\to -1^-$, entonces $x < -1$. Sumando $\\cAmber{+1}$ en ambos miembros obtenemos $x \\cAmber{+ 1} < -1 \\cAmber{+ 1} = 0$, de modo que $x + 1 \\to 0^-$ y $\\frac{1}{x + 1} \\to \\frac{1}{0^-} = -\\infty$. Usando $e^{-u} = \\frac{1}{e^u}$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{-1^-}} e^{\\frac{1}{x + 1}} = e^{\\frac{1}{0^-}} = e^{-\\infty} = \\frac{1}{e^{+\\infty}} = \\frac{1}{+\\infty} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Como el límite por derecha da $+\\infty$, hay asíntota vertical unilateral por derecha en $x = -1$:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V. por derecha: } x = -1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. unilateral por derecha confirmada: x = -1.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Cuando $\\cBlue{x \\to +\\infty}$, $x + 1 \\to +\\infty$ y $\\frac{1}{x + 1} \\to \\frac{1}{+\\infty} = 0$. Cuando $\\cPurple{x \\to -\\infty}$, $x + 1 \\to -\\infty$ y $\\frac{1}{x + 1} \\to \\frac{1}{-\\infty} = 0$. En ambos casos:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} e^{\\frac{1}{x + 1}} = e^0 = \\cBlue{1} \\qquad ; \\qquad \\lim_{x \\to \\cPurple{-\\infty}} e^{\\frac{1}{x + 1}} = e^0 = \\cPurple{1}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.H.: } y = 1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.H. bilateral confirmada: y = 1.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Al existir A.H. $y = 1$ en ambas ramas infinitas, no existe asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (incompatible con la A.H. y = 1).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso f)',
            lines: [
              { color: 'red', text: 'A.V.: $x = -1$ (unilateral por derecha: $L^+ = +\\infty$, $L^- = 0$).' },
              { color: 'emerald', text: 'A.H.: $y = 1$ (en $x \\to +\\infty$ y $x \\to -\\infty$).' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'g',
          title: 'f(x) = ln(1 - x²)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\ln(1 - x^2)$.',
          colorLegend: [
            { color: 'red', label: 'Bordes del dominio acotado y A.V. unilaterales' },
            { color: 'amber', label: 'Dominio acotado $(-1; 1)$ sin ramas infinitas' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Estudiamos este logaritmo con dominio acotado:',
                  items: [
                    'Hallar $\\Dom(f)$ imponiendo $1 - x^2 > 0$.',
                    'Evaluar los únicos límites laterales posibles en los extremos $-1^+$ y $1^-$.',
                    'Justificar por qué no pueden existir A.H. ni A.O.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Para $\\ln(u)$ se exige $u > 0$; además $\\lim_{u \\to 0^+} \\ln(u) = -\\infty$.',
                    'Solo tiene sentido estudiar $x \\to +\\infty$ (o $-\\infty$) si el dominio contiene semirrectas no acotadas $(M; +\\infty)$ (o $(-\\infty; M)$).',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntotas Verticales (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio del logaritmo',
                },
                {
                  kind: 'prose',
                  text: 'Exigimos argumento positivo $1 - x^2 > 0$. Sumamos $\\cAmber{+x^2}$ en ambos miembros y aplicamos raíz cuadrada usando $\\sqrt{x^2} = |x|$:',
                },
                {
                  kind: 'math',
                  katex: '1 - \\cancel{x^2} \\cAmber{+ \\cancel{x^2}} > 0 \\cAmber{+ x^2} \\implies 1 > x^2 \\iff x^2 < 1 \\implies \\sqrt{x^2} < \\sqrt{1} \\implies |x| < 1',
                },
                {
                  kind: 'math',
                  katex: '|x| < 1 \\iff -1 < x < 1 \\implies \\Dom(f) = \\cAmber{(-1; 1)}',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Límites laterales interiores en los extremos -1⁺ y 1⁻',
                },
                {
                  kind: 'prose',
                  text: 'Factorizamos $1 - x^2 = (1 - x)(1 + x)$ y analizamos cada borde interior de $(-1; 1)$:',
                },
                {
                  kind: 'math',
                  katex: 'x \\to \\cRed{-1^+} \\;(-1 < x): \\quad x \\cAmber{+ 1} > -1 \\cAmber{+ 1} = 0 \\;(\\text{luego } 1 + x \\to 0^+) ; 1 - (-1) = 1 + 1 = 2 > 0 ; x \\to \\cRed{1^-} \\;(x < 1): \\quad 1 \\cAmber{- x} > x \\cAmber{- x} = 0 \\;(\\text{luego } 1 - x \\to 0^+) ; 1 + 1 = 2 > 0',
                },
                {
                  kind: 'prose',
                  text: 'En ambos bordes el producto tiende a $0^+$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{-1^+}} \\ln\\big((1 - x)(1 + x)\\big) = \\ln(2 \\cdot 0^+) = \\ln(0^+) = -\\infty \\qquad ; \\qquad \\lim_{x \\to \\cRed{1^-}} \\ln\\big((1 - x)(1 + x)\\big) = \\ln(0^+ \\cdot 2) = \\ln(0^+) = -\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V. por derecha: } x = -1}} \\qquad \\boxed{\\cEmerald{\\text{A.V. por izquierda: } x = 1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. unilaterales: x = -1 (por derecha) y x = 1 (por izquierda).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito: Asíntota Horizontal (A.H.) y Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como $\\Dom(f) = \\cAmber{(-1; 1)}$ es un intervalo acotado, la función no está definida para $|x| \\ge 1$, por lo que no existen las ramas $x \\to +\\infty$ ni $x \\to -\\infty$.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existen A.H. ni A.O. (dominio acotado (-1; 1)).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso g)',
            lines: [
              { color: 'emerald', text: 'A.V.: $x = -1$ (por derecha) y $x = 1$ (por izquierda).' },
              { color: 'amber', text: 'A.H. y A.O.: no existen (dominio acotado $(-1; 1)$).' },
            ],
          },
        },
        {
          letter: 'h',
          title: 'f(x) = (4x³ - 1)/(2x² - 1)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{4x^3 - 1}{2x^2 - 1}$.',
          colorLegend: [
            { color: 'red', label: 'Raíces del denominador y A.V.' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$' },
            { color: 'teal', label: 'Cálculo de $m$ y $b$ de la A.O.' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Cociente de grado $3$ sobre grado $2$:',
                  items: [
                    'Igualar $2x^2 - 1 = 0$ para hallar $\\Dom(f)$ y los candidatos a A.V.',
                    'Evaluar los cuatro límites laterales con análisis cuidadoso de signos.',
                    'Estudiar $x \\to \\pm\\infty$ para descartar A.H. y calcular la A.O. $y = mx + b$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Racionalización: $\\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.',
                    'Signo de $2x^2 - 1$: es positivo si $|x| > \\frac{\\sqrt{2}}{2}$ y negativo si $|x| < \\frac{\\sqrt{2}}{2}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntotas Verticales (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio y raíces del denominador',
                },
                {
                  kind: 'prose',
                  text: 'Buscamos los ceros del denominador $2x^2 - 1 = 0$: sumamos $\\cAmber{+1}$ en ambos miembros y luego dividimos ambos miembros por $\\cAmber{2}$:',
                },
                {
                  kind: 'math',
                  katex: '2x^2 - \\cancel{1} \\cAmber{+ \\cancel{1}} = 0 \\cAmber{+ 1} \\implies 2x^2 = 1 \\implies \\frac{\\cancel{2}x^2}{\\cancel{\\cAmber{2}}} = \\frac{1}{\\cAmber{2}} \\implies x^2 = \\frac{1}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Aplicamos raíz cuadrada en ambos miembros ($\\sqrt{x^2} = |x|$) y racionalizamos multiplicando numerador y denominador por $\\cAmber{\\sqrt{2}}$:',
                },
                {
                  kind: 'math',
                  katex: '\\sqrt{x^2} = \\sqrt{\\frac{1}{2}} \\implies |x| = \\frac{1}{\\sqrt{2}} \\cdot \\frac{\\cAmber{\\sqrt{2}}}{\\cAmber{\\sqrt{2}}} = \\frac{\\sqrt{2}}{(\\sqrt{2})^2} = \\frac{\\sqrt{2}}{2} \\implies x = \\pm\\frac{\\sqrt{2}}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Así $\\Dom(f) = \\R - \\left\\{-\\frac{\\sqrt{2}}{2};\\; \\frac{\\sqrt{2}}{2}\\right\\}$. Además factorizamos el denominador para leer fácilmente sus signos:',
                },
                {
                  kind: 'math',
                  katex: '2x^2 - 1 = 2\\left(x^2 - \\frac{1}{2}\\right) = 2\\left(x - \\frac{\\sqrt{2}}{2}\\right)\\left(x + \\frac{\\sqrt{2}}{2}\\right)',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Laterales en x = √2/2',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos el numerador en $x = \\frac{\\sqrt{2}}{2}$:',
                },
                {
                  kind: 'math',
                  katex: '4\\left(\\frac{\\sqrt{2}}{2}\\right)^3 - 1 = 4 \\cdot \\frac{2\\sqrt{2}}{8} - 1 = \\frac{\\cancel{8}\\sqrt{2}}{\\cancel{8}} - 1 = \\sqrt{2} - 1 > 0 \\quad (\\sqrt{2} \\approx 1{,}41 > 1)',
                },
                {
                  kind: 'prose',
                  text: 'En el denominador factorizado, evaluamos el factor que no se anula mientras $x - \\frac{\\sqrt{2}}{2} \\to 0^+$ por derecha y $0^-$ por izquierda:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2} = \\frac{2\\sqrt{2}}{2} = \\frac{\\cancel{2}\\sqrt{2}}{\\cancel{2}} = \\sqrt{2} > 0',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\left(\\cRed{\\frac{\\sqrt{2}}{2}}\\right)^+} f(x) = \\frac{\\sqrt{2} - 1}{2(0^+)(\\sqrt{2})} = \\frac{\\sqrt{2} - 1}{0^+} = +\\infty \\qquad ; \\qquad \\lim_{x \\to \\left(\\cRed{\\frac{\\sqrt{2}}{2}}\\right)^-} f(x) = \\frac{\\sqrt{2} - 1}{2(0^-)(\\sqrt{2})} = \\frac{\\sqrt{2} - 1}{0^-} = -\\infty',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Laterales en x = -√2/2 (¡atención al signo negativo!)',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos el numerador en $x = -\\frac{\\sqrt{2}}{2}$:',
                },
                {
                  kind: 'math',
                  katex: '4\\left(-\\frac{\\sqrt{2}}{2}\\right)^3 - 1 = 4 \\cdot \\left(-\\frac{2\\sqrt{2}}{8}\\right) - 1 = -\\frac{\\cancel{8}\\sqrt{2}}{\\cancel{8}} - 1 = -\\sqrt{2} - 1 < 0',
                },
                {
                  kind: 'prose',
                  text: 'En el denominador factorizado, $x - \\frac{\\sqrt{2}}{2} \\to -\\frac{\\sqrt{2}}{2} - \\frac{\\sqrt{2}}{2} = -\\sqrt{2} < 0$, mientras que $x + \\frac{\\sqrt{2}}{2} \\to 0^+$ por derecha y $0^-$ por izquierda:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\left(\\cRed{-\\frac{\\sqrt{2}}{2}}\\right)^+} f(x) = \\frac{-\\sqrt{2} - 1}{2(-\\sqrt{2})(0^+)} = \\frac{-\\sqrt{2} - 1}{0^-} = +\\infty \\qquad ; \\qquad \\lim_{x \\to \\left(\\cRed{-\\frac{\\sqrt{2}}{2}}\\right)^-} f(x) = \\frac{-\\sqrt{2} - 1}{2(-\\sqrt{2})(0^-)} = \\frac{-\\sqrt{2} - 1}{0^+} = -\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = \\frac{\\sqrt{2}}{2}}} \\qquad \\boxed{\\cEmerald{\\text{A.V.: } x = -\\frac{\\sqrt{2}}{2}}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. bilaterales confirmadas: x = √2/2 y x = -√2/2.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $x^3$ arriba y $x^2$ abajo, y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = \\frac{x^3\\left(\\frac{4x^3}{x^3} - \\frac{1}{x^3}\\right)}{x^2\\left(\\frac{2x^2}{x^2} - \\frac{1}{x^2}\\right)} = \\frac{x^{\\cancel{3}}\\left(4 - \\frac{1}{x^3}\\right)}{\\cancel{x^2}\\left(2 - \\frac{1}{x^2}\\right)} = x \\cdot \\frac{4 - \\frac{1}{x^3}}{2 - \\frac{1}{x^2}}',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} f(x) = (\\cBlue{+\\infty}) \\cdot \\frac{4 - 0}{2 - 0} = (\\cBlue{+\\infty}) \\cdot \\frac{\\cancel{2}\\cdot 2}{\\cancel{2}\\cdot 1} = (\\cBlue{+\\infty}) \\cdot 2 = +\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} f(x) = (\\cPurple{-\\infty}) \\cdot \\frac{4 - 0}{2 - 0} = (\\cPurple{-\\infty}) \\cdot \\frac{\\cancel{2}\\cdot 2}{\\cancel{2}\\cdot 1} = (\\cPurple{-\\infty}) \\cdot 2 = -\\infty',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.H. en ninguna rama (ambas tienden a infinito).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Cálculo de Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '3.1 · Pendiente m = lím f(x)/x',
                },
                {
                  kind: 'prose',
                  text: 'Dividimos $f(x)$ por $x$ y sacamos factor común $x^3$ arriba y abajo:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{m} = \\lim_{x \\to \\pm\\infty} \\frac{\\frac{4x^3 - 1}{2x^2 - 1}}{x} = \\lim_{x \\to \\pm\\infty} \\frac{4x^3 - 1}{x(2x^2 - 1)} = \\lim_{x \\to \\pm\\infty} \\frac{4x^3 - 1}{2x^3 - x}',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{m} = \\lim_{x \\to \\pm\\infty} \\frac{x^3\\left(\\frac{4x^3}{x^3} - \\frac{1}{x^3}\\right)}{x^3\\left(\\frac{2x^3}{x^3} - \\frac{x}{x^3}\\right)} = \\lim_{x \\to \\pm\\infty} \\frac{\\cancel{x^3}\\left(4 - \\frac{1}{x^3}\\right)}{\\cancel{x^3}\\left(2 - \\frac{\\cancel{x}}{x^{\\cancel{3}}}\\right)} = \\lim_{x \\to \\pm\\infty} \\frac{4 - \\frac{1}{x^3}}{2 - \\frac{1}{x^2}} = \\frac{4 - 0}{2 - 0} = \\frac{\\cancel{2}\\cdot 2}{\\cancel{2}\\cdot 1} = \\cTeal{2}',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Ordenada al origen b = lím [f(x) - 2x]',
                },
                {
                  kind: 'prose',
                  text: 'Restamos $2x$ sacando denominador común $2x^2 - 1$ y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{b} = \\lim_{x \\to \\pm\\infty} \\left(\\frac{4x^3 - 1}{2x^2 - 1} - 2x\\right) = \\lim_{x \\to \\pm\\infty} \\left(\\frac{4x^3 - 1}{2x^2 - 1} - \\frac{2x(2x^2 - 1)}{2x^2 - 1}\\right) = \\lim_{x \\to \\pm\\infty} \\frac{4x^3 - 1 - \\big(4x^3 - 2x\\big)}{2x^2 - 1}',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{b} = \\lim_{x \\to \\pm\\infty} \\frac{\\cancel{4x^3} - 1 \\cancel{- 4x^3} + 2x}{2x^2 - 1} = \\lim_{x \\to \\pm\\infty} \\frac{2x - 1}{2x^2 - 1}',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $x^2$ arriba y abajo para calcular el límite:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{b} = \\lim_{x \\to \\pm\\infty} \\frac{x^2\\left(\\frac{2x}{x^2} - \\frac{1}{x^2}\\right)}{x^2\\left(\\frac{2x^2}{x^2} - \\frac{1}{x^2}\\right)} = \\lim_{x \\to \\pm\\infty} \\frac{\\cancel{x^2}\\left(\\frac{2\\cancel{x}}{x^{\\cancel{2}}} - \\frac{1}{x^2}\\right)}{\\cancel{x^2}\\left(2 - \\frac{1}{x^2}\\right)} = \\lim_{x \\to \\pm\\infty} \\frac{\\frac{2}{x} - \\frac{1}{x^2}}{2 - \\frac{1}{x^2}} = \\frac{0 - 0}{2 - 0} = \\frac{0}{2} = \\cTeal{0}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.O.: } y = 2x}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.O. confirmada (ambas ramas): y = 2x.',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso h)',
            lines: [
              { color: 'red', text: 'A.V.: $x = \\frac{\\sqrt{2}}{2}$ y $x = -\\frac{\\sqrt{2}}{2}$ (bilaterales).' },
              { color: 'amber', text: 'A.H.: no existe.' },
              { color: 'emerald', text: 'A.O.: $y = 2x$ (para $x \\to +\\infty$ y $x \\to -\\infty$).' },
            ],
          },
        },
        {
          letter: 'i',
          title: 'f(x) = (3⁻ˣ + 2)/(3⁻ˣ - 2)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{3^{-x} + 2}{3^{-x} - 2}$.',
          colorLegend: [
            { color: 'red', label: 'Raíz del denominador y A.V.' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$ ($3^{-x} \\to 0$)' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$ ($3^{-x} \\to +\\infty$)' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Estudiamos esta función racional en la variable exponencial $3^{-x}$:',
                  items: [
                    'Resolver $3^{-x} - 2 = 0$ con logaritmos para hallar $\\Dom(f)$ y el candidato a A.V.',
                    'Evaluar los laterales en $x_0 = -\\frac{\\ln 2}{\\ln 3}$ usando que $3^{-x}$ es estrictamente decreciente.',
                    'Calcular las ramas $x \\to +\\infty$ y $x \\to -\\infty$ por separado para detectar las dos A.H. distintas.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Si $a^u = b$ (con $a > 0$, $a \\ne 1$, $b > 0$), entonces $u = \\log_a b$, que equivale a $u = \\frac{\\ln b}{\\ln a}$.',
                    'Como $3^{-x} = \\left(\\frac{1}{3}\\right)^x$ tiene base $\\frac{1}{3} < 1$, es estrictamente decreciente: si $x > x_0$ entonces $3^{-x} < 3^{-x_0}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntota Vertical (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio y candidato a A.V.',
                },
                {
                  kind: 'prose',
                  text: 'Igualamos el denominador a cero: sumamos $\\cAmber{+2}$ en ambos miembros, aplicamos $\\ln(\\cdot)$ en ambos miembros usando $\\ln(3^{-x}) = -x \\cdot \\ln 3$, y dividimos ambos miembros por $\\cAmber{-\\ln 3}$:',
                },
                {
                  kind: 'math',
                  katex: '3^{-x} - \\cancel{2} \\cAmber{+ \\cancel{2}} = 0 \\cAmber{+ 2} \\implies 3^{-x} = 2 \\implies \\ln(3^{-x}) = \\ln 2 \\implies -x \\cdot \\ln 3 = \\ln 2',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cancel{(-\\ln 3)}\\cdot x}{\\cancel{\\cAmber{-\\ln 3}}} = \\frac{\\ln 2}{\\cAmber{-\\ln 3}} \\implies \\cRed{x_0 = -\\frac{\\ln 2}{\\ln 3}}',
                },
                {
                  kind: 'prose',
                  text: 'Así $\\Dom(f) = \\R - \\left\\{-\\frac{\\ln 2}{\\ln 3}\\right\\}$. En $x_0$, $3^{-x_0} = 2$, luego el numerador vale $2 + 2 = 4 > 0$.',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Signo de los laterales en x₀',
                },
                {
                  kind: 'prose',
                  text: 'Como $3^{-x} = \\left(\\frac{1}{3}\\right)^x$ decrece al aumentar $x$: a la derecha ($x > x_0$) cumple $3^{-x} < 3^{-x_0} = 2$, y restando $\\cAmber{-2}$ en ambos miembros resulta $3^{-x} \\cAmber{- 2} < 2 \\cAmber{- 2} = 0$ ($\\to 0^-$). A la izquierda ($x < x_0$) cumple $3^{-x} > 2$, y restando $\\cAmber{-2}$ en ambos miembros resulta $3^{-x} \\cAmber{- 2} > 0$ ($\\to 0^+$):',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{x_0^+}} f(x) = \\frac{4}{0^-} = -\\infty \\qquad ; \\qquad \\lim_{x \\to \\cRed{x_0^-}} f(x) = \\frac{4}{0^+} = +\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = -\\frac{\\ln 2}{\\ln 3}}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. bilateral confirmada: x = -ln(2)/ln(3).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntotas Horizontales (A.H.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Rama derecha (x → +∞)',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cBlue{x \\to +\\infty}$, el exponente $-x \\to -\\infty$ y la exponencial se anula:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} 3^{-x} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{1}{3^x} = \\frac{1}{+\\infty} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Sustituimos en $f(x)$ y simplificamos el $2$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} \\frac{3^{-x} + 2}{3^{-x} - 2} = \\frac{0 + 2}{0 - 2} = \\frac{2}{-2} = -\\frac{\\cancel{2}}{\\cancel{2}} = \\cBlue{-1} \\implies \\boxed{\\cEmerald{\\text{A.H. derecha: } y = -1}}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Rama izquierda (x → -∞)',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cPurple{x \\to -\\infty}$, $-x \\to +\\infty$ y $3^{-x} \\to +\\infty$ ($\\frac{\\infty}{\\infty}$); sacamos factor común $3^{-x}$ arriba y abajo:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} \\frac{3^{-x} + 2}{3^{-x} - 2} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{3^{-x}\\left(\\frac{3^{-x}}{3^{-x}} + \\frac{2}{3^{-x}}\\right)}{3^{-x}\\left(\\frac{3^{-x}}{3^{-x}} - \\frac{2}{3^{-x}}\\right)} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cancel{3^{-x}}(1 + 2 \\cdot 3^x)}{\\cancel{3^{-x}}(1 - 2 \\cdot 3^x)} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{1 + 2 \\cdot 3^x}{1 - 2 \\cdot 3^x}',
                },
                {
                  kind: 'prose',
                  text: 'Como $x \\to -\\infty$, la potencia $3^x$ tiende a $0$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} 3^x = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{1}{3^{-x}} = \\frac{1}{+\\infty} = 0',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} \\frac{1 + 2 \\cdot 3^x}{1 - 2 \\cdot 3^x} = \\frac{1 + 2 \\cdot 0}{1 - 2 \\cdot 0} = \\frac{1}{1} = \\cPurple{1} \\implies \\boxed{\\cEmerald{\\text{A.H. izquierda: } y = 1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Dos A.H. distintas: y = -1 (para x → +∞) e y = 1 (para x → -∞).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como ambas ramas tienen su propia asíntota horizontal, ninguna rama admite asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (ambas ramas poseen A.H.).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso i)',
            lines: [
              { color: 'red', text: 'A.V.: $x = -\\frac{\\ln 2}{\\ln 3}$ (bilateral).' },
              { color: 'blue', text: 'A.H. derecha ($x \\to +\\infty$): $y = -1$.' },
              { color: 'purple', text: 'A.H. izquierda ($x \\to -\\infty$): $y = 1$.' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'j',
          title: 'f(x) = (9 - x²)/[x(|x| - 3)]',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{9 - x^2}{x(|x| - 3)}$.',
          colorLegend: [
            { color: 'red', label: 'Candidatos a A.V. ($0, 3, -3$) y factor cancelado' },
            { color: 'blue', label: 'Tramo $x > 0$ ($|x| = x$)' },
            { color: 'purple', label: 'Tramo $x < 0$ ($|x| = -x$)' },
            { color: 'amber', label: 'Falsa A.V. (huecos en $x = \\pm 3$)' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Aquí aparecen tres ceros en el denominador y un valor absoluto $|x|$:',
                  items: [
                    'Hallar $\\Dom(f)$ y listar los tres candidatos a A.V. ($x = 0, 3, -3$).',
                    'Reescribir $f(x)$ sin valor absoluto en dos tramos ($x > 0$ y $x < 0$) y factorizar $9 - x^2 = (3 - x)(3 + x)$.',
                    'Evaluar los límites en $3$, $-3$ y $0$ para distinguir huecos de la verdadera A.V.',
                    'Evaluar cada tramo en su rama al infinito ($+\\infty$ y $-\\infty$).',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Definición de módulo: $|x| = x$ si $x > 0$ y $|x| = -x$ si $x < 0$.',
                    'No todo cero del denominador es A.V.: si el límite resulta finito, el punto es un hueco (discontinuidad evitable), no una asíntota.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio, tramos y análisis de candidatos a A.V.',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio, descomposición de 9 - x² y tramos',
                },
                {
                  kind: 'prose',
                  text: 'El denominador exige $x \\ne 0$ y $|x| - 3 \\ne 0$. Sumamos $\\cAmber{+3}$ en ambos miembros de la segunda condición:',
                },
                {
                  kind: 'math',
                  katex: '|x| - \\cancel{3} \\cAmber{+ \\cancel{3}} \\ne 0 \\cAmber{+ 3} \\implies |x| \\ne 3 \\iff x \\ne 3 \\;\\text{ y }\\; x \\ne -3 \\implies \\Dom(f) = \\R - \\{-3;\\; 0;\\; 3\\}',
                },
                {
                  kind: 'prose',
                  text: 'Factorizamos $9 - x^2 = (3 - x)(3 + x)$ y abrimos $|x|$ según el signo de $x$. Para $\\cBlue{x > 0}$ ($|x| = x$), sacamos $-1$ de factor común en el numerador y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\text{Si } \\cBlue{x > 0} \\;(x \\ne 3):\\; f(x) = \\frac{(3 - x)(3 + x)}{x(x - 3)} = \\frac{-\\cRed{(\\cancel{x - 3})}(x + 3)}{x\\cRed{(\\cancel{x - 3})}} = \\cBlue{-\\frac{x + 3}{x}}',
                },
                {
                  kind: 'prose',
                  text: 'Para $\\cPurple{x < 0}$ ($|x| = -x$), sacamos $-1$ de factor común en el denominador, simplificamos $(x + 3)$ y distribuimos el signo menos:',
                },
                {
                  kind: 'math',
                  katex: '\\text{Si } \\cPurple{x < 0} \\;(x \\ne -3):\\; f(x) = \\frac{(3 - x)(3 + x)}{x(-x - 3)} = \\frac{(3 - x)\\cRed{(\\cancel{x + 3})}}{-x\\cRed{(\\cancel{x + 3})}} = -\\frac{3 - x}{x} = \\frac{-(3 - x)}{x} = \\frac{-3 + x}{x} = \\cPurple{\\frac{x - 3}{x}}',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Evaluación de x = 3 y x = -3 (¡no son A.V.!)',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to 3} f(x) = \\lim_{x \\to 3} \\left(\\cBlue{-\\frac{x + 3}{x}}\\right) = -\\frac{3 + 3}{3} = -\\frac{6}{3} = -\\frac{\\cancel{3}\\cdot 2}{\\cancel{3}\\cdot 1} = \\cAmber{-2} \\qquad ; \\qquad \\lim_{x \\to -3} f(x) = \\lim_{x \\to -3} \\left(\\cPurple{\\frac{x - 3}{x}}\\right) = \\frac{-3 - 3}{-3} = \\frac{-6}{-3} = \\frac{\\cancel{-3}\\cdot 2}{\\cancel{-3}\\cdot 1} = \\cAmber{2}',
                },
                {
                  kind: 'callout',
                  title: 'Trampa típica de parcial: x = ±3 no son asíntotas',
                  text: 'Tanto en $x = 3$ como en $x = -3$, los factores $(x - 3)$ y $(x + 3)$ se cancelan y los límites son **finitos** ($-2$ y $2$). Son huecos, no asíntotas verticales.',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Evaluación de los laterales en x = 0',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{0^+}} \\left(\\cBlue{-\\frac{x + 3}{x}}\\right) = -\\frac{0 + 3}{0^+} = \\frac{-3}{0^+} = -\\infty \\qquad ; \\qquad \\lim_{x \\to \\cRed{0^-}} \\left(\\cPurple{\\frac{x - 3}{x}}\\right) = \\frac{0 - 3}{0^-} = \\frac{-3}{0^-} = +\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = 0}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Única A.V. confirmada: x = 0 (x = ±3 son huecos).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntotas Horizontales (A.H.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Rama derecha (x → +∞, tramo x > 0)',
                },
                {
                  kind: 'prose',
                  text: 'Separamos el cociente término a término y calculamos el límite:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} \\left(\\cBlue{-\\frac{x + 3}{x}}\\right) = \\lim_{x \\to \\cBlue{+\\infty}} \\left[-\\left(\\frac{\\cancel{x}}{\\cancel{x}} + \\frac{3}{x}\\right)\\right] = \\lim_{x \\to \\cBlue{+\\infty}} \\left(-1 - \\frac{3}{x}\\right) = -1 - 0 = \\cBlue{-1} \\implies \\boxed{\\cEmerald{\\text{A.H. derecha: } y = -1}}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Rama izquierda (x → -∞, tramo x < 0)',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} \\left(\\cPurple{\\frac{x - 3}{x}}\\right) = \\lim_{x \\to \\cPurple{-\\infty}} \\left(\\frac{\\cancel{x}}{\\cancel{x}} - \\frac{3}{x}\\right) = \\lim_{x \\to \\cPurple{-\\infty}} \\left(1 - \\frac{3}{x}\\right) = 1 - 0 = \\cPurple{1} \\implies \\boxed{\\cEmerald{\\text{A.H. izquierda: } y = 1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Dos A.H. distintas: y = -1 (para x → +∞) e y = 1 (para x → -∞).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como existen A.H. en ambas ramas ($+\\infty$ y $-\\infty$), no existe asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (ambas ramas tienen A.H.).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso j)',
            lines: [
              { color: 'red', text: 'A.V.: $x = 0$ (en $x = \\pm 3$ hay límites finitos $-2$ y $2$, no son A.V.).' },
              { color: 'blue', text: 'A.H. derecha ($x \\to +\\infty$): $y = -1$.' },
              { color: 'purple', text: 'A.H. izquierda ($x \\to -\\infty$): $y = 1$.' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'k',
          title: 'f(x) = |x|/(x² - 1)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{|x|}{x^2 - 1}$.',
          colorLegend: [
            { color: 'red', label: 'Raíces del denominador y A.V.' },
            { color: 'blue', label: 'Rama $x \\to +\\infty$ ($|x| = x$)' },
            { color: 'purple', label: 'Rama $x \\to -\\infty$ ($|x| = -x$)' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Estudiamos esta función par con módulo en el numerador:',
                  items: [
                    'Factorizar $x^2 - 1$ para obtener $\\Dom(f)$ y los dos candidatos a A.V.',
                    'Evaluar los cuatro laterales en $x = 1$ y $x = -1$ con análisis de signos.',
                    'Separar $x \\to +\\infty$ ($|x| = x$) y $x \\to -\\infty$ ($|x| = -x$) sacando factor común $x^2$ en el denominador.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'En $x = \\pm 1$, el numerador $|\\pm 1| = 1 > 0$ nunca se anula.',
                    'Al dividir numerador de grado $1$ por denominador de grado $2$, el límite en $\\pm\\infty$ da $0$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y Asíntotas Verticales (A.V.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Factorizamos $x^2 - 1 = \\cRed{(x - 1)(x + 1)} \\ne 0$, de donde $x - 1 \\ne 0$ y $x + 1 \\ne 0$. Sumamos $\\cAmber{+1}$ en la primera y restamos $\\cAmber{-1}$ en la segunda:',
                },
                {
                  kind: 'math',
                  katex: 'x - \\cancel{1} \\cAmber{+ \\cancel{1}} \\ne 0 \\cAmber{+ 1} \\implies x \\ne 1 \\qquad ; \\qquad x + \\cancel{1} \\cAmber{- \\cancel{1}} \\ne 0 \\cAmber{- 1} \\implies x \\ne -1 \\implies \\Dom(f) = \\R - \\{-1; 1\\}',
                },
                {
                  kind: 'prose',
                  text: 'El numerador vale $|1| = 1 > 0$ en $x = 1$ y $|-1| = 1 > 0$ en $x = -1$. Analizamos el signo de cada factor del denominador en los cuatro laterales:',
                },
                {
                  kind: 'subhead',
                  title: '1.1 · Laterales en x = 1',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to 1^+} \\frac{|x|}{\\cRed{(x - 1)(x + 1)}} = \\frac{1}{(0^+)(2)} = \\frac{1}{0^+} = +\\infty \\qquad ; \\qquad \\lim_{x \\to 1^-} \\frac{|x|}{\\cRed{(x - 1)(x + 1)}} = \\frac{1}{(0^-)(2)} = \\frac{1}{0^-} = -\\infty',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Laterales en x = -1',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to -1^+} \\frac{|x|}{\\cRed{(x - 1)(x + 1)}} = \\frac{1}{(-2)(0^+)} = \\frac{1}{0^-} = -\\infty \\qquad ; \\qquad \\lim_{x \\to -1^-} \\frac{|x|}{\\cRed{(x - 1)(x + 1)}} = \\frac{1}{(-2)(0^-)} = \\frac{1}{0^+} = +\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = 1}} \\qquad \\boxed{\\cEmerald{\\text{A.V.: } x = -1}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.V. bilaterales confirmadas: x = 1 y x = -1.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Ramas al infinito y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Rama derecha (x → +∞, con |x| = x)',
                },
                {
                  kind: 'prose',
                  text: 'Como $x > 0$, reemplazamos $|x| = \\cBlue{x}$, sacamos factor común $x^2$ arriba y abajo y simplificamos:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\cBlue{x}}{x^2 - 1} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{x^2\\left(\\frac{\\cBlue{x}}{x^2}\\right)}{x^2\\left(\\frac{x^2}{x^2} - \\frac{1}{x^2}\\right)} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\cancel{x^2}\\left(\\frac{\\cancel{x}}{x^{\\cancel{2}}}\\right)}{\\cancel{x^2}\\left(1 - \\frac{1}{x^2}\\right)} = \\lim_{x \\to \\cBlue{+\\infty}} \\frac{\\frac{1}{x}}{1 - \\frac{1}{x^2}} = \\frac{0}{1 - 0} = \\frac{0}{1} = \\cBlue{0}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Rama izquierda (x → -∞, con |x| = -x)',
                },
                {
                  kind: 'prose',
                  text: 'Como $x < 0$, reemplazamos $|x| = \\cPurple{-x}$ y sacamos factor común $x^2$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cPurple{-x}}{x^2 - 1} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{x^2\\left(\\frac{\\cPurple{-x}}{x^2}\\right)}{x^2\\left(\\frac{x^2}{x^2} - \\frac{1}{x^2}\\right)} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{\\cancel{x^2}\\left(-\\frac{\\cancel{x}}{x^{\\cancel{2}}}\\right)}{\\cancel{x^2}\\left(1 - \\frac{1}{x^2}\\right)} = \\lim_{x \\to \\cPurple{-\\infty}} \\frac{-\\frac{1}{x}}{1 - \\frac{1}{x^2}} = \\frac{0}{1 - 0} = \\frac{0}{1} = \\cPurple{0}',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.H.: } y = 0}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.H. bilateral confirmada: y = 0.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como ambas ramas convergen a la A.H. $y = 0$, no existe asíntota oblicua.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (incompatible con la A.H. y = 0).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso k)',
            lines: [
              { color: 'red', text: 'A.V.: $x = 1$ y $x = -1$ (bilaterales).' },
              { color: 'emerald', text: 'A.H.: $y = 0$ (en $x \\to +\\infty$ y $x \\to -\\infty$).' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
        {
          letter: 'l',
          title: 'f(x) = 2 / ln(x + 3)',
          statementPrompt: 'Hallar las asíntotas lineales de $f(x) = \\frac{2}{\\ln(x + 3)}$.',
          colorLegend: [
            { color: 'red', label: 'Candidato A.V. $x = -2$ (donde $\\ln = 0$)' },
            { color: 'amber', label: 'Borde $x = -3^+$ (no es A.V.) y dominio sin $-\\infty$' },
            { color: 'blue', label: 'Única rama infinita ($x \\to +\\infty$)' },
            { color: 'emerald', label: 'Asíntotas confirmadas' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Estudiamos esta función con logaritmo en el denominador:',
                  items: [
                    'Imponer simultáneamente argumento positivo ($x + 3 > 0$) y denominador no nulo ($\\ln(x + 3) \\ne 0$) para hallar $\\Dom(f)$.',
                    'Evaluar los candidatos a A.V.: el borde abierto $-3^+$ y el cero del denominador $x = -2$.',
                    'Evaluar únicamente la rama $x \\to +\\infty$ (explicando por qué no existe rama $x \\to -\\infty$).',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '$\\ln(u) = 0$ si y solo si $u = 1$.',
                    '$\\lim_{u \\to 0^+} \\ln(u) = -\\infty$, $\\lim_{u \\to 1^+} \\ln(u) = 0^+$, $\\lim_{u \\to 1^-} \\ln(u) = 0^-$, $\\lim_{u \\to +\\infty} \\ln(u) = +\\infty$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y estudio de Asíntota Vertical (A.V.)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Dominio',
                },
                {
                  kind: 'prose',
                  text: 'Imponemos argumento positivo ($x + 3 > 0$) y denominador no nulo ($\\ln(x + 3) \\ne 0$). En la primera restamos $\\cAmber{-3}$ en ambos miembros; en la segunda aplicamos $e^{(\\cdot)}$ en ambos miembros (usando $e^{\\ln(u)} = u$ y $e^0 = 1$) y luego restamos $\\cAmber{-3}$ en ambos miembros:',
                },
                {
                  kind: 'math',
                  katex: 'x + \\cancel{3} \\cAmber{- \\cancel{3}} > 0 \\cAmber{- 3} \\implies x > -3',
                },
                {
                  kind: 'math',
                  katex: '\\ln(x + 3) \\ne 0 \\implies e^{\\ln(x + 3)} \\ne e^0 \\implies x + 3 \\ne 1 \\implies x + \\cancel{3} \\cAmber{- \\cancel{3}} \\ne 1 \\cAmber{- 3} \\implies x \\ne -2',
                },
                {
                  kind: 'math',
                  katex: '\\implies \\Dom(f) = (-3; -2) \\cup (-2; +\\infty)',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Análisis del borde x = -3⁺ (¡no es A.V.!)',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cAmber{x \\to -3^+}$ ($x > -3$), sumamos $\\cAmber{+3}$ en ambos miembros: $x \\cAmber{+ 3} > -3 \\cAmber{+ 3} = 0$, luego $x + 3 \\to 0^+$ y $\\ln(x + 3) \\to -\\infty$ en el denominador:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cAmber{-3^+}} \\frac{2}{\\ln(x + 3)} = \\frac{2}{-\\infty} = 0 \\quad (\\text{límite finito } \\implies \\text{no hay A.V. en } x = -3)',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Laterales en x = -2',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos $\\cAmber{+3}$ en ambos miembros de $x > -2$ (derecha) y de $x < -2$ (izquierda) para ver cómo tiende el denominador:',
                },
                {
                  kind: 'math',
                  katex: 'x > -2 \\implies x \\cAmber{+ 3} > -2 \\cAmber{+ 3} = 1 \\implies x + 3 \\to 1^+ \\implies \\ln(x + 3) \\to 0^+ ; x < -2 \\implies x \\cAmber{+ 3} < -2 \\cAmber{+ 3} = 1 \\implies x + 3 \\to 1^- \\implies \\ln(x + 3) \\to 0^-',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{-2^+}} \\frac{2}{\\ln(x + 3)} = \\frac{2}{0^+} = +\\infty \\qquad ; \\qquad \\lim_{x \\to \\cRed{-2^-}} \\frac{2}{\\ln(x + 3)} = \\frac{2}{0^-} = -\\infty',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\text{A.V.: } x = -2}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Única A.V. confirmada: x = -2 (en x = -3⁺ el límite es 0).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Rama hacia +∞ y Asíntota Horizontal (A.H.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como $\\Dom(f) \\subseteq (-3; +\\infty)$, **no existe la rama $x \\to -\\infty$**. Solo analizamos $\\cBlue{x \\to +\\infty}$, donde $x + 3 \\to +\\infty$ y $\\ln(x + 3) \\to +\\infty$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cBlue{+\\infty}} \\frac{2}{\\ln(x + 3)} = \\frac{2}{+\\infty} = \\cBlue{0} \\implies \\boxed{\\cEmerald{\\text{A.H. hacia derecha: } y = 0}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'A.H. unilateral hacia +∞ confirmada: y = 0.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Asíntota Oblicua (A.O.)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Hacia $+\\infty$ ya existe la A.H. $y = 0$, y hacia $-\\infty$ la función no está definida. Por lo tanto no existe A.O.',
                },
                {
                  kind: 'verdictPill',
                  color: 'amber',
                  text: 'No existe A.O. (hay A.H. hacia +∞ y no existe dominio hacia -∞).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Asíntotas · Inciso l)',
            lines: [
              { color: 'red', text: 'A.V.: $x = -2$ (bilateral; en $x = -3^+$ el límite es $0$).' },
              { color: 'emerald', text: 'A.H. hacia $+\\infty$: $y = 0$ (sin rama hacia $-\\infty$).' },
              { color: 'amber', text: 'A.O.: no existe.' },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Resumen general de asíntotas · Problema 1 (incisos a–l)',
        lines: [
          { color: 'emerald', text: 'a) A.V.: $x = -2$; A.O.: $y = x$. | b) A.H.: $y = 1$. | c) A.V.: $x = 1$ (der.), $x = -1$ (izq.); A.O.: $y = x$ ($+\\infty$), $y = -x$ ($-\\infty$).' },
          { color: 'blue', text: 'd) A.V.: $x = \\pm 1$; A.H.: $y = 1$. | e) A.H.: $y = -\\frac{2}{3}$. | f) A.V.: $x = -1$ (der.); A.H.: $y = 1$.' },
          { color: 'purple', text: 'g) A.V.: $x = -1$ (der.), $x = 1$ (izq.). | h) A.V.: $x = \\pm\\frac{\\sqrt{2}}{2}$; A.O.: $y = 2x$. | i) A.V.: $x = -\\frac{\\ln 2}{\\ln 3}$; A.H.: $y = -1$ ($+\\infty$), $y = 1$ ($-\\infty$).' },
          { color: 'teal', text: 'j) A.V.: $x = 0$; A.H.: $y = -1$ ($+\\infty$), $y = 1$ ($-\\infty$). | k) A.V.: $x = \\pm 1$; A.H.: $y = 0$. | l) A.V.: $x = -2$; A.H. ($+\\infty$): $y = 0$.' },
        ],
      },
    },
    finalAnswer: {
      text: 'a) AV x=-2, AO y=x; b) AH y=1; c) AV x=1(der), x=-1(izq), AO y=x(der), y=-x(izq); d) AV x=±1, AH y=1; e) AH y=-2/3; f) AV x=-1(der), AH y=1; g) AV x=±1(unilat); h) AV x=±√2/2, AO y=2x; i) AV x=-ln2/ln3, AH y=-1(der), y=1(izq); j) AV x=0, AH y=-1(der), y=1(izq); k) AV x=±1, AH y=0; l) AV x=-2, AH y=0(der).',
      katex:
        '\\text{a) } x=-2,\\; y=x \\;;\\; \\text{b) } y=1 \\;;\\; \\text{c) } x=\\pm 1,\\; y=\\pm x \\;;\\; \\text{d) } x=\\pm 1,\\; y=1 \\;;\\; \\text{e) } y=-\\frac{2}{3} \\;;\\; \\text{f) } x=-1,\\; y=1 \\;;\\; \\text{g) } x=\\pm 1 \\;;\\; \\text{h) } x=\\pm\\frac{\\sqrt{2}}{2},\\; y=2x \\;;\\; \\text{i) } x=-\\frac{\\ln 2}{\\ln 3},\\; y=\\mp 1 \\;;\\; \\text{j) } x=0,\\; y=\\mp 1 \\;;\\; \\text{k) } x=\\pm 1,\\; y=0 \\;;\\; \\text{l) } x=-2,\\; y=0',
    },
  },

  // =========================================================================
  // PROBLEMA 2: VERDADERO O FALSO SOBRE ASÍNTOTAS (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp3-02',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Proposiciones Verdadero/Falso sobre Asíntotas',
    shortTitle: 'V o F sobre asíntotas (2a–2d)',
    shortSummary:
      'Evaluar y justificar cuatro proposiciones teóricas sobre asíntotas verticales en cocientes polinómicos, funciones racionales, polinómicas y definición puntual en x=b.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 3)',
    difficulty: 'Básico',
    tags: ['Verdadero o Falso', 'Asíntota Vertical', 'Racionales', 'Polinómicas', 'Contraejemplo'],
    statement: `Indicar si es V o F justificando la respuesta:
a) Si $P$ es un polinomio cualquiera, entonces la función $f(x) = \\frac{P(x)}{x - 2}$ tiene asíntota vertical de ecuación $x = 2$.
b) Todas las funciones racionales tienen por lo menos una asíntota vertical.
c) Las funciones polinómicas no tienen asíntotas.
d) Si $f$ tiene asíntota vertical en $x = b$, entonces no está definida en $b$.`,
    initialData: [
      {
        label: 'Contraejemplo 2a',
        symbol: 'f_a(x)',
        value: '\\frac{x^2 - 4}{x - 2}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Polinomio $P(x)$ con $P(2) = 0$: genera un hueco en $(2; 4)$ en vez de una asíntota vertical.',
        mentionInStatement: 'f(x) = \\frac{P(x)}{x - 2}',
      },
      {
        label: 'Contraejemplo 2b',
        symbol: 'f_b(x)',
        value: '\\frac{1}{x^2 + 1}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Función racional cuyo denominador nunca se anula en $\\R$.',
        mentionInStatement: 'funciones racionales',
      },
      {
        label: 'Contraejemplo 2d',
        symbol: 'f_d(x)',
        value: '\\begin{cases}\\frac{1}{x-b} & x\\ne b\\\\ 0 & x=b\\end{cases}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Tiene A.V. en $x = b$ (por límite infinito en $E\'(b; \\delta)$) y a la vez está definida en $x = b$.',
        mentionInStatement: 'no está definida en b',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Contraejemplos de 2a, 2b y 2d',
      subtitle: '(x²-4)/(x-2) tiene hueco en (2; 4) sin AV; 1/(x²+1) carece de AV; 1/(x-1) con f(1)=0 tiene AV y está definida.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 5],
      yRange: [-4, 6],
      probeInitial: 2,
      curves: [
        { id: 'c2a', label: '2a: (x²-4)/(x-2) (sin AV en x=2)', expr: '(x * x - 4) / (x - 2)', color: '#38bdf8' },
        { id: 'c2b', label: '2b: 1/(x²+1) (racional sin AV)', expr: '1 / (x * x + 1)', color: '#34d399' },
        { id: 'c2d', label: '2d: 1/(x-1) con f(1)=0', expr: '1 / (x - 1)', color: '#f43f5e' },
      ],
      asymptotes: [
        { type: 'vertical', value: 1, label: 'AV 2d: x = 1', color: '#f43f5e' },
      ],
      points: [
        { x: 2, y: 4, label: '2a: hueco (2; 4)', style: 'open', color: '#38bdf8' },
        { x: 1, y: 0, label: '2d: f(1) = 0 definido', style: 'closed', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Análisis lógico de las condiciones necesarias y suficientes para la existencia de asíntotas verticales y de la ausencia de asíntotas en funciones polinómicas.',
      referenceSystem:
        'La A.V. en $x = a$ depende del límite en $E\'(a; \\delta)$ ($\\lim_{x\\to a^\\pm} f(x) = \\pm\\infty$), nunca de $f(a)$ ni de la sola presencia de $(x - a)$ en un denominador.',
      roadmap:
        'Refutar (a) con $P(2)=0$ → refutar (b) con denominador sin raíces reales → demostrar (c) para polinomios → refutar (d) definiendo $f(b) = 0$ por tramos.',
    },
    glossary: [
      {
        symbol: 'P(2) = 0',
        name: 'Anulación simultánea en 2a',
        description: 'Si $P(2) = 0$, el factor $(x - 2)$ se simplifica y el límite en $x = 2$ puede ser finito.',
        value: '\\text{Sin A.V.}',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '¿$f(x) = \\frac{P(x)}{x - 2}$ siempre tiene A.V. en $x = 2$?',
        questionPrompt: 'Indicar si es V o F y justificar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Contraejemplo',
            explanation:
              'FALSA. Si $P(2) = 0$, $(x - 2)$ es factor de $P(x)$ y el límite puede ser finito. Por ejemplo, para $P(x) = x^2 - 4$:',
            formulaKatex: 'f(x) = \\frac{x^2 - 4}{x - 2} = x + 2 \\; (x \\ne 2) \\implies \\lim_{x \\to 2} f(x) = 4 \\ne \\pm\\infty',
            resultKatex: '\\text{Falsa (no tiene A.V. en } x = 2\\text{)}',
          },
        ],
      },
      {
        letter: 'b',
        title: '¿Todas las funciones racionales tienen al menos una A.V.?',
        questionPrompt: 'Indicar si es V o F y justificar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Contraejemplo',
            explanation:
              'FALSA. Una función racional $f(x) = \\frac{P(x)}{Q(x)}$ cuyo denominador $Q(x)$ no tenga raíces reales (por ejemplo $Q(x) = x^2 + 1$) tiene dominio $\\R$ y es continua en todo $\\R$:',
            formulaKatex: 'f(x) = \\frac{1}{x^2 + 1} \\implies \\Dom(f) = \\R \\implies \\forall a \\in \\R,\\; \\lim_{x\\to a} f(x) = \\frac{1}{a^2+1} \\in \\R',
            resultKatex: '\\text{Falsa (sin asíntotas verticales)}',
          },
        ],
      },
      {
        letter: 'c',
        title: '¿Las funciones polinómicas no tienen asíntotas?',
        questionPrompt: 'Indicar si es V o F y justificar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Justificación Completa por Grados',
            explanation:
              'VERDADERA. Todo polinomio $P(x) = a_n x^n + \\dots + a_0$ es continuo en todo $\\R$, por lo que $\\lim_{x\\to a} P(x) = P(a) \\in \\R$ para todo $a \\in \\R$ (no tiene A.V.). Al infinito: si $n \\ge 1$, $\\lim_{x\\to\\pm\\infty} P(x) = \\pm\\infty$ (sin A.H.); si $n \\ge 2$, $\\lim_{x\\to\\pm\\infty} \\frac{P(x)}{x} = \\pm\\infty$ (sin A.O.); y si $n = 0$ o $n = 1$, la gráfica ya es una recta y no es asíntota de ninguna rama curva.',
            formulaKatex: '\\forall a \\in \\R:\\; \\lim_{x\\to a} P(x) = P(a) \\in \\R \\quad \\land \\quad \\text{grado } \\ge 2 \\implies \\lim_{x\\to\\pm\\infty} \\frac{P(x)}{x} = \\pm\\infty',
            resultKatex: '\\text{Verdadera}',
          },
        ],
      },
      {
        letter: 'd',
        title: '¿Si $f$ tiene A.V. en $x = b$, entonces no está definida en $b$?',
        questionPrompt: 'Indicar si es V o F y justificar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Contraejemplo por Tramos',
            explanation:
              'FALSA. La definición de A.V. solo evalúa $\\lim_{x\\to b^\\pm} f(x) = \\pm\\infty$ en un entorno reducido $E\'(b; \\delta)$, sin importar el valor $f(b)$. Contraejemplo para $b = 1$:',
            formulaKatex:
              'f(x) = \\begin{cases} \\frac{1}{x - 1} & \\text{si } x \\ne 1 \\\\ 0 & \\text{si } x = 1 \\end{cases} \\implies \\lim_{x\\to 1^+} f(x) = +\\infty \\; \\land \\; f(1) = 0',
            resultKatex: '\\text{Falsa (puede tener A.V. en } x=b \\text{ y estar definida en } b\\text{)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Asíntota Vertical',
      formula: 'x = b \\text{ es A.V.} \\iff \\lim_{x\\to b^+} f(x) = \\pm\\infty \\; \\lor \\; \\lim_{x\\to b^-} f(x) = \\pm\\infty',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 26',
    },
    examTraps: [
      {
        title: 'Pensar que x = b es A.V. implica b ∉ Dom(f)',
        mistakeType: 'Error conceptual',
        explanation:
          'Una función por tramos (como la del Problema 5-10 de esta misma práctica) puede tener un punto aislado definido en $x = b$ y a la vez presentar una A.V. en $x = b$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En toda pregunta V/F sobre racionales o asíntotas, probá primero qué pasa si el numerador y denominador comparten una raíz o si el denominador es irreducible como $x^2 + 1$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-02',
        author: 'Tomás G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 2c, ¿una recta como $f(x) = 2x + 1$ no tiene a $y = 2x + 1$ como asíntota oblicua?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'En la convención de nuestra guía (p. 54), 2c es Verdadero: una recta no se considera asíntota de sí misma sino que coincide con la función (y la propia definición geométrica pide que la curva se acerque a la recta sin coincidir idénticamente con ella).',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Falso; b) Falso; c) Verdadero; d) Falso.',
      katex: '\\text{a) Falso} \\quad ; \\quad \\text{b) Falso} \\quad ; \\quad \\text{c) Verdadero} \\quad ; \\quad \\text{d) Falso}',
    },
  },

  // =========================================================================
  // PROBLEMA 3: DISEÑO INVERSO DE FUNCIONES CON ASÍNTOTAS DADAS (3 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp3-03',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Construcción Analítica de Funciones con Asíntotas Prefijadas',
    shortTitle: 'Construir funciones según asíntotas',
    shortSummary:
      'Escribir la expresión analítica y graficar funciones que posean las asíntotas verticales, horizontales y oblicuas indicadas en los incisos a, b y c.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Construcción de Funciones', 'Asíntota Vertical', 'Asíntota Horizontal', 'Asíntota Oblicua'],
    statement: `Escribir la expresión analítica de una función que tenga las siguientes características y graficarla:
a) Asíntota vertical de ecuación $x = 3$ y asíntota horizontal de ecuación $y = 1$.
b) Asíntota vertical de ecuación $x = 2$ y asíntota oblicua de ecuación $y = x$.
c) Asíntota vertical de ecuación $x = 3$, asíntota horizontal a izquierda ($x \\to -\\infty$) de ecuación $y = 1$ y oblicua a derecha ($x \\to +\\infty$) de ecuación $y = x$.`,
    initialData: [
      {
        label: 'Estructura aditiva para A.V. + A.H.',
        symbol: 'f_a(x)',
        value: '1 + \\frac{1}{x - 3}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'El término $\\frac{1}{x-3}$ diverge en $x = 3$ y se anula en $\\pm\\infty$, dejando exactamente $y = 1$.',
        mentionInStatement: 'x=3 y asíntota horizontal de ecuación y=1',
      },
      {
        label: 'Estructura aditiva para A.V. + A.O.',
        symbol: 'f_b(x)',
        value: 'x + \\frac{1}{x - 2}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Sumar la parte lineal $x$ a un polo $\\frac{1}{x-2}$ garantiza $\\lim_{x\\to\\pm\\infty}[f(x)-x]=0$.',
        mentionInStatement: 'x=2 y asíntota oblicua de ecuación y=x',
      },
      {
        label: 'Función por tramos (c)',
        symbol: 'f_c(x)',
        value: '\\begin{cases}1+\\frac{1}{x-3}&x<3\\\\ x+\\frac{1}{x-3}&x>3\\end{cases}',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Separa de forma transparente el comportamiento hacia $-\\infty$ (A.H. $y=1$) y hacia $+\\infty$ (A.O. $y=x$) manteniendo el polo en $x = 3$.',
        mentionInStatement: 'horizontal a izquierda y oblicua a derecha',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Funciones Construidas para 3a, 3b y 3c',
      subtitle: 'Observá cómo 3c combina la rama izquierda de 3a (tende a y=1) y una rama derecha oblicua (tende a y=x).',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-4, 8],
      yRange: [-4, 8],
      probeInitial: 4,
      curves: [
        { id: 'c3a', label: '3a: 1 + 1/(x-3)', expr: '1 + 1 / (x - 3)', color: '#38bdf8' },
        { id: 'c3b', label: '3b: x + 1/(x-2)', expr: 'x + 1 / (x - 2)', color: '#34d399' },
        {
          id: 'c3c',
          label: '3c: 1+1/(x-3) (x<3) / x+1/(x-3) (x>3)',
          expr: 'x < 3 ? (1 + 1 / (x - 3)) : (x + 1 / (x - 3))',
          color: '#c084fc',
          dashed: true,
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 3, label: 'AV 3a, 3c: x = 3', color: '#c084fc' },
        { type: 'vertical', value: 2, label: 'AV 3b: x = 2', color: '#34d399' },
        { type: 'horizontal', value: 1, label: 'AH 3a, 3c(izq): y = 1', color: '#38bdf8' },
        { type: 'oblique', slope: 1, intercept: 0, label: 'AO 3b, 3c(der): y = x', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Síntesis inversa de funciones: dado un comportamiento asintótico prescrito, se construye la fórmula sumando la parte principal en el infinito ($L$ o $mx+b$) más un término racional $\\frac{1}{x - a}$ que aporte la $A.V.$ en $x = a$ y tienda a $0$ en el infinito.',
      referenceSystem:
        'Para comportamientos distintos en $-\\infty$ y $+\\infty$ (inciso c), se parte la ley en el polo $x = 3$ evitando introducir asíntotas no pedidas.',
      roadmap:
        'Construir $f_a(x) = 1 + \\frac{1}{x-3}$ y verificar los límites → construir $f_b(x) = x + \\frac{1}{x-2}$ y verificar $m=1, b=0$ → definir $f_c(x)$ por tramos para $x<3$ y $x>3$ y verificar ambos infinitos y el polo $x=3$.',
    },
    glossary: [
      {
        symbol: 'y_{\\text{asint}}(x) + \\frac{k}{x - a}',
        name: 'Plantilla constructiva de asíntotas',
        description: 'Produce A.V. en $x = a$ (para $k \\ne 0$) y tiene por asíntota en $\\pm\\infty$ a la recta $y_{\\text{asint}}(x)$.',
        value: '\\text{A.V. } x=a,\\; \\text{asínt. } y_{\\text{asint}}',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'A.V. $x = 3$ y A.H. $y = 1$',
        questionPrompt: 'Escribir la expresión analítica con A.V. x=3 y A.H. y=1 y graficar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Construcción y Verificación',
            explanation:
              'Sumamos a la recta horizontal $y = 1$ el término $\\frac{1}{x - 3}$:',
            formulaKatex: 'f(x) = 1 + \\frac{1}{x - 3} = \\frac{x - 2}{x - 3} \\quad (\\Dom(f) = \\R - \\{3\\})',
            substitutionKatex:
              '\\lim_{x\\to 3^\\pm} f(x) = \\pm\\infty \\; (\\text{A.V. } x=3) \\quad ; \\quad \\lim_{x\\to\\pm\\infty} f(x) = 1 + 0 = 1 \\; (\\text{A.H. } y=1)',
            resultKatex: 'f(x) = 1 + \\frac{1}{x - 3}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'A.V. $x = 2$ y A.O. $y = x$',
        questionPrompt: 'Escribir la expresión analítica con A.V. x=2 y A.O. y=x y graficar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Construcción y Verificación',
            explanation:
              'Sumamos a la recta oblicua $y = x$ el término $\\frac{1}{x - 2}$:',
            formulaKatex: 'f(x) = x + \\frac{1}{x - 2} = \\frac{x^2 - 2x + 1}{x - 2} \\quad (\\Dom(f) = \\R - \\{2\\})',
            substitutionKatex:
              '\\lim_{x\\to 2^\\pm} f(x) = \\pm\\infty \\; (\\text{A.V. } x=2) \\quad ; \\quad m = \\lim_{x\\to\\pm\\infty}\\frac{f(x)}{x} = 1,\\; b = \\lim_{x\\to\\pm\\infty}\\frac{1}{x - 2} = 0',
            resultKatex: 'f(x) = x + \\frac{1}{x - 2} \\quad (\\text{A.O. } y = x)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'A.V. $x = 3$, A.H. izquierda $y = 1$ y A.O. derecha $y = x$',
        questionPrompt: 'Escribir la expresión analítica con A.V. x=3, A.H. izquierda y=1 y A.O. derecha y=x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Construcción por Tramos y Verificación Completa',
            explanation:
              'Definimos la función partida exactamente en $x = 3$ (usando la rama de 3a para $x < 3$ y una rama análoga para $x > 3$):',
            formulaKatex:
              'f(x) = \\begin{cases} 1 + \\frac{1}{x - 3} & \\text{si } x < 3 \\\\ x + \\frac{1}{x - 3} & \\text{si } x > 3 \\end{cases} \\quad (\\Dom(f) = \\R - \\{3\\})',
            substitutionKatex:
              '\\lim_{x\\to 3^-} f(x) = -\\infty,\\; \\lim_{x\\to 3^+} f(x) = +\\infty \\; (\\text{A.V. } x=3) \\quad ; \\quad \\lim_{x\\to-\\infty} f(x) = 1 \\; (\\text{A.H. izq}) \\quad ; \\quad \\lim_{x\\to+\\infty}[f(x) - x] = 0 \\; (\\text{A.O. der})',
            resultKatex: '\\text{Cumple exactamente las tres condiciones sin asíntotas extra}',
            keyTakeaway:
              'La solución no es única; usar la forma aditiva $y_{\\text{asíntota}} + \\frac{1}{x-a}$ evita cuentas pesadas y hace evidente la verificación.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Construcción Aditiva de Funciones con Asíntotas',
      formula: 'f(x) = mx + b + \\frac{1}{x - a} \\implies \\text{A.V. } x=a,\\; \\text{asíntota } y=mx+b',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 8–9 de 26',
    },
    examTraps: [
      {
        title: 'Agregar involuntariamente otra A.V. al dividir por un polinomio extra',
        mistakeType: 'Asíntota espuria',
        explanation:
          'Si usás un denominador como $x(x-3)$ sin cuidado, introducís una segunda A.V. en $x = 0$ que el enunciado no pide.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En problemas de construcción de funciones ("dar una función que cumpla..."), elegí la fórmula más simple posible y verificá siempre que no aparezcan asíntotas adicionales no solicitadas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-03',
        author: 'Martina Z.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: 'En 3c, ¿es válido definir la función por tramos o tiene que ser una sola fórmula sin llaves?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es totalmente válido definirla por tramos. Si quisieras una sola fórmula cerrada también podrías usar $\\frac{x + |x|}{2}$ o exponenciales, pero la definición por tramos es la más clara y recomendada en parciales.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Ejemplos válidos: a) f(x) = 1 + 1/(x-3); b) f(x) = x + 1/(x-2); c) f(x) = {1+1/(x-3) si x<3; x+1/(x-3) si x>3}.',
      katex:
        '\\text{a) } f(x)=1+\\frac{1}{x-3} \\quad ; \\quad \\text{b) } f(x)=x+\\frac{1}{x-2} \\quad ; \\quad \\text{c) } f(x)=\\begin{cases}1+\\frac{1}{x-3} & x<3\\\\ x+\\frac{1}{x-3} & x>3\\end{cases}',
    },
  },

  // =========================================================================
  // PROBLEMA 4: MODELADO DE CONCENTRACIÓN SALINA Y ASÍNTOTA HORIZONTAL
  // =========================================================================
  {
    id: 'am1-tp3-04',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Evolución Asintótica de la Concentración Salina en un Tanque',
    shortTitle: 'Concentración salina C(t) y asíntota',
    shortSummary:
      'Modelar la concentración C(t) = 5t/(1000+t) de sal en un tanque con 1000 l iniciales e inyección de 5 g/l a 1 l/min, graficar y estudiar t → +∞.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 3)',
    difficulty: 'Básico',
    tags: ['Modelado Matemático', 'Asíntota Horizontal', 'Concentración', 'Límite al Infinito'],
    statement: `En un tanque que tiene $1000\\text{ l}$ de agua destilada se inyecta una solución salina cuya concentración es de $5\\text{ gr/l}$ a razón de $1\\text{ litro}$ por cada minuto. Suponiendo que la mezcla se realiza tan rápido que se considera instantánea:
Escribir una función que describa la evolución en el tiempo de la concentración de sal dentro del tanque. Graficar. ¿Qué sucede con esa concentración cuando el proceso se mantiene en el tiempo?`,
    initialData: [
      {
        label: 'Volumen inicial de agua destilada',
        symbol: 'V_0',
        value: '1000',
        unit: 'l',
        colorKey: 'distance',
        whyThisData: 'Aporta la masa de agua pura inicial ($0\\text{ g}$ de sal) y fija el volumen total $V(t) = 1000 + t$.',
        mentionInStatement: '1000\\text{ l} de agua destilada',
      },
      {
        label: 'Concentración inyectada',
        symbol: 'c_{\\text{in}}',
        value: '5',
        unit: 'gr/l',
        colorKey: 'force',
        whyThisData: 'Marca el tope asintótico de la concentración cuando $t \\to +\\infty$.',
        mentionInStatement: '5\\text{ gr/l}',
      },
      {
        label: 'Caudal de ingreso',
        symbol: 'Q',
        value: '1',
        unit: 'l/min',
        colorKey: 'velocity',
        whyThisData: 'Cada minuto entran $1\\text{ l}$ de solución y $1 \\cdot 5 = 5\\text{ g}$ de sal.',
        mentionInStatement: '1\\text{ litro} por cada minuto',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Concentración Salina C(t) = 5t / (1000 + t) y Límite Asintótico 5 g/l',
      subtitle: 'La concentración crece desde 0 g/l acercándose asintóticamente a la concentración de entrada C = 5 g/l.',
      xLabel: 't (min)',
      yLabel: 'C(t) (g/l)',
      xRange: [0, 6000],
      yRange: [0, 6],
      probeInitial: 1000,
      curves: [
        { id: 'ct', label: 'C(t) = 5x / (1000 + x)', expr: '5 * x / (1000 + x)', domain: [0, 6000], color: '#38bdf8' },
      ],
      asymptotes: [
        { type: 'horizontal', value: 5, label: 'A.H.: C = 5 g/l', color: '#34d399' },
      ],
      points: [
        { x: 0, y: 0, label: 'Inicio (0; 0)', style: 'closed', color: '#38bdf8' },
        { x: 1000, y: 2.5, label: 't=1000 min → 2,5 g/l', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Dilución de una solución inyectada a caudal y concentración constantes en un volumen inicial de solvente puro: tanto la masa de soluto como el volumen crecen linealmente con el tiempo.',
      referenceSystem:
        'Tiempo $t \\ge 0$ medido en minutos; masa de sal $M(t)$ en gramos; volumen $V(t)$ en litros; concentración $C(t) = M(t)/V(t)$ en $\\text{g/l}$.',
      roadmap:
        'Expresar $M(t) = 5t$ y $V(t) = 1000 + t$ → formar $C(t) = \\frac{5t}{1000 + t}$ para $t \\ge 0$ → calcular $\\lim_{t\\to+\\infty} C(t)$ para interpretar la A.H.',
    },
    glossary: [
      {
        symbol: 'C(t)',
        name: 'Concentración de sal en el tanque',
        description: 'Cociente entre la masa total de sal ingresada y el volumen total acumulado en el instante $t$.',
        value: '\\frac{5t}{1000 + t}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'C_{\\infty}',
        name: 'Concentración límite (A.H.)',
        description: 'Valor al que tiende $C(t)$ cuando $t \\to +\\infty$; coincide con la concentración de entrada.',
        value: '5\\text{ g/l}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo de Masa de Sal y Volumen en Función del Tiempo',
        explanation:
          'Al inicio ($t = 0$) hay $1000\\text{ l}$ de agua destilada ($0\\text{ g}$ de sal). Transcurridos $t \\ge 0$ minutos ingresaron $Q\\cdot t = 1\\cdot t = t$ litros de solución, aportando $5t$ gramos de sal:',
        formulaKatex: 'M(t) = 5t \\; [\\text{g}] \\quad ; \\quad V(t) = 1000 + t \\; [\\text{l}]',
        substitutionKatex: 'C(t) = \\frac{M(t)}{V(t)} = \\frac{5t}{1000 + t} \\quad (t \\ge 0)',
        resultKatex: 'C: [0; +\\infty) \\to [0; 5) \\;/\\; C(t) = \\frac{5t}{1000 + t}',
      },
      {
        stepNumber: 2,
        title: 'Estudio Asintótico cuando $t \\to +\\infty$',
        explanation:
          'Calculamos el límite cuando el proceso se mantiene indefinidamente en el tiempo ($t \\to +\\infty$), dividiendo numerador y denominador por $t$:',
        formulaKatex:
          '\\lim_{t \\to +\\infty} C(t) = \\lim_{t \\to +\\infty} \\frac{5t}{1000 + t} = \\lim_{t \\to +\\infty} \\frac{5}{\\frac{1000}{t} + 1} = 5',
        resultKatex: '\\text{A.H. derecha: } C = 5\\text{ g/l}',
        didacticNotes: [
          'En $t = 1000\\text{ min}$ la concentración alcanza exactamente la mitad del límite: $C(1000) = 2{,}5\\text{ g/l}$.',
          'Como $\\frac{5t}{1000+t} < 5$ para todo $t \\ge 0$, la curva se aproxima siempre por debajo de la asíntota $C = 5$.',
        ],
        keyTakeaway:
          'Cuando el tiempo tiende a infinito, los $1000\\text{ l}$ iniciales se vuelven despreciables frente al volumen inyectado y la concentración tiende a la de la solución entrante ($5\\text{ g/l}$).',
      },
    ],
    referenceFormula: {
      title: 'Concentración de Mezcla y Asíntota Horizontal',
      formula: 'C(t) = \\frac{M(t)}{V(t)} \\quad ; \\quad \\lim_{t\\to+\\infty} \\frac{5t}{1000+t} = 5',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar sumar el volumen ingresado t al denominador 1000',
        mistakeType: 'Error físico de modelado',
        explanation:
          'Como el enunciado indica que entra solución a $1\\text{ l/min}$ sin desagote, el volumen crece como $1000 + t$. Escribir $5t/1000$ haría crecer la concentración sin límite.',
      },
      {
        title: 'Graficar para t < 0 o mencionar la A.V. t = -1000 como parte del fenómeno',
        mistakeType: 'Dominio contextual',
        explanation:
          'El modelo solo tiene sentido físico para $t \\ge 0$; el polo algebraico $t = -1000$ queda fuera del dominio.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En problemas aplicados, explicitá siempre el dominio contextual ($t \\ge 0$) y las unidades de cada variable antes de tomar el límite al infinito.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-04',
        author: 'Lucas B.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Llega en algún minuto finito a valer exactamente $5\\text{ g/l}$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: $\\frac{5t}{1000+t} = 5 \\iff 5t = 5000 + 5t \\iff 0 = 5000$, absurdo. Se acerca todo lo que queramos a $5\\text{ g/l}$, pero siempre por debajo.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'C(t) = 5t/(1000 + t) para t ≥ 0; cuando t → +∞ la concentración tiende asintóticamente a 5 gr/l (A.H. C = 5).',
      katex: 'C(t) = \\frac{5t}{1000 + t} \\; (t \\ge 0) \\quad ; \\quad \\lim_{t\\to+\\infty} C(t) = 5\\text{ gr/l}',
    },
  },

  // =========================================================================
  // PROBLEMA 5: CLASIFICACIÓN GRÁFICA DE DISCONTINUIDADES (13 GRÁFICOS)
  // =========================================================================
  {
    id: 'am1-tp3-05',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Taxonomía UTN de Discontinuidades a partir de 13 Gráficos',
    shortTitle: 'Clasificación gráfica (f₁–f₁₃)',
    shortSummary:
      'Clasificar y justificar los 13 casos gráficos de discontinuidad en x = a usando la taxonomía oficial UTN (evitable, esencial 1ª especie salto finito/infinito, esencial 2ª especie, continua).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 3)',
    difficulty: 'Básico',
    tags: ['Taxonomía UTN', 'Discontinuidad Evitable', 'Salto Finito', 'Salto Infinito', 'Segunda Especie'],
    statement: `En cada caso ($f_1$ a $f_{13}$ de las gráficas de la guía) clasificar la discontinuidad que presenta la función en $x = a$ y justificar.`,
    initialData: [
      {
        label: 'Condiciones de continuidad en x = a',
        symbol: 'C_1, C_2, C_3',
        value: '\\exists f(a) \\;;\\; \\exists \\lim_{x\\to a} f(x) \\;;\\; \\lim = f(a)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'La taxonomía UTN clasifica según cuál de las 3 condiciones falla y si los límites laterales existen finitos, infinitos o no existen.',
        mentionInStatement: 'clasificar la discontinuidad',
      },
      {
        label: 'Gráficos 12 y 13 (x = 0)',
        symbol: 'f_{12}, f_{13}',
        value: '\\sen(1/x) \\;;\\; x\\sen(1/x)',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'El gráfico 12 oscila entre $-1$ y $1$ (2ª especie); el gráfico 13 oscila amortiguado hacia $0$ con $f_{13}(0)=0$ (continua).',
        mentionInStatement: 'en x = a',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comparación Crítica: f₁₂ = sen(1/x) (2ª Especie) vs. f₁₃ = x·sen(1/x) (Continua)',
      subtitle: 'Observá las dos últimas gráficas del Problema 5: en f₁₂ no existe el límite en 0; en f₁₃ las oscilaciones quedan encerradas entre ±|x|.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.35, 0.35],
      yRange: [-1.2, 1.2],
      probeInitial: 0.1,
      curves: [
        { id: 'f12', label: 'Gráfico 12: sen(1/x) (2ª especie)', expr: 'sin(1 / x)', color: '#f43f5e' },
        { id: 'f13', label: 'Gráfico 13: x·sen(1/x) (continua con f(0)=0)', expr: 'x * sin(1 / x)', color: '#34d399' },
        { id: 'env1', label: 'Envolvente +|x|', expr: 'abs(x)', color: '#94a3b8', dashed: true, lineWidth: 1 },
        { id: 'env2', label: 'Envolvente -|x|', expr: '-abs(x)', color: '#94a3b8', dashed: true, lineWidth: 1 },
      ],
      points: [
        { x: 0, y: 0, label: 'f₁₃(0) = 0 (continua)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Lectura geométrica de las 3 condiciones de continuidad puntual en $x = a$ para clasificar cada caso dentro del cuadro canónico UTN FRBA.',
      referenceSystem:
        'Evitable: $\\exists \\lim_{x\\to a} f(x) \\in \\R$ pero falta $f(a)$ o difiere. Esencial 1ª especie salto finito: $L^+ \\ne L^-$ ambos finitos. Esencial 1ª especie salto infinito: al menos un lateral es $\\pm\\infty$. Esencial 2ª especie: no existe (ni finito ni infinito) al menos un lateral.',
      roadmap:
        'Inspeccionar los 13 gráficos uno por uno ($f_1$ a $f_{13}$) verificando $\\exists f(a)$, $L^+$, $L^-$ y asignando la categoría exacta de cátedra.',
    },
    glossary: [
      {
        symbol: 'D.E.',
        name: 'Discontinuidad Evitable',
        description: 'Existe el límite finito $L \\in \\R$, pero no existe $f(a)$ o $f(a) \\ne L$.',
        value: 'f_1, f_9',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'D.E. 1^a \\text{ (salto } \\infty)',
        name: 'Esencial 1ª especie salto infinito',
        description: 'Al menos uno de los límites laterales en $x = a$ es $+\\infty$ o $-\\infty$.',
        value: 'f_4, f_6, f_7, f_8, f_{10}, f_{11}',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Casos $f_1$ a $f_6$',
        questionPrompt: 'Clasificar y justificar las discontinuidades de f₁ a f₆ en x = a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Clasificación de $f_1$, $f_2$ y $f_3$',
            explanation:
              'Analizamos los tres primeros gráficos de la fila superior:',
            formulaKatex:
              '\\begin{aligned} &f_1: \\text{Discontinuidad evitable (}\\exists \\lim_{x\\to a} f_1(x) \\in \\R,\\; \\nexists\\, f_1(a)\\text{)}. \\\\ &f_2: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto finito (}L^+ \\ne L^- \\text{ finitos, } f_2(a) \\text{ aislado)}. \\\\ &f_3: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto finito (}L^+ \\ne L^- \\text{ finitos, } L^+ = f_3(a)\\text{)}. \\end{aligned}',
            resultKatex: '\\text{1) Evitable; 2) 1ª esp. salto finito; 3) 1ª esp. salto finito}',
          },
          {
            stepNumber: 2,
            title: 'Clasificación de $f_4$, $f_5$ y $f_6$',
            explanation:
              'Analizamos los tres gráficos de la segunda fila:',
            formulaKatex:
              '\\begin{aligned} &f_4: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto infinito (}L^+ = L^- = -\\infty,\\; \\nexists\\, f_4(a)\\text{)}. \\\\ &f_5: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto finito (}L^+ \\ne L^- \\text{ finitos, } \\nexists\\, f_5(a)\\text{)}. \\\\ &f_6: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto infinito (}L^- = +\\infty,\\; L^+ = -\\infty,\\; \\exists\\, f_6(a)\\text{)}. \\end{aligned}',
            resultKatex: '\\text{4) 1ª esp. salto } \\infty\\text{; 5) 1ª esp. salto finito; 6) 1ª esp. salto } \\infty',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Casos $f_7$ a $f_{13}$',
        questionPrompt: 'Clasificar y justificar las discontinuidades de f₇ a f₁₃ en x = a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Clasificación de $f_7$, $f_8$, $f_9$, $f_{10}$ y $f_{11}$',
            explanation:
              'Analizamos las filas tercera y cuarta:',
            formulaKatex:
              '\\begin{aligned} &f_7: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto infinito (}L^- = +\\infty,\\; L^+ \\in \\R,\\; \\nexists\\, f_7(a)\\text{)}. \\\\ &f_8: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto infinito (}L^- = +\\infty,\\; L^+ = f_8(a) \\in \\R\\text{)}. \\\\ &f_9: \\text{Discontinuidad evitable (}L^+ = L^- \\in \\R,\\; \\nexists\\, f_9(a)\\text{)}. \\\\ &f_{10}: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto infinito (}L^- \\in \\R,\\; L^+ = -\\infty,\\; \\exists\\, f_{10}(a)\\text{)}. \\\\ &f_{11}: \\text{Esencial de } 1^{\\text{a}} \\text{ especie con salto infinito (}L^- = +\\infty,\\; L^+ \\in \\R,\\; \\nexists\\, f_{11}(a)\\text{)}. \\end{aligned}',
            resultKatex: '\\text{7, 8, 10, 11) 1ª esp. salto } \\infty\\text{; 9) Evitable}',
          },
          {
            stepNumber: 2,
            title: 'Clasificación de los Gráficos Oscilantes 12 y 13',
            explanation:
              'Analizamos los dos últimos gráficos cercanos al origen $x = a = 0$:',
            formulaKatex:
              '\\begin{aligned} &\\text{12) } \\text{Esencial de } 2^{\\text{a}} \\text{ especie: la función oscila entre } -1 \\text{ y } 1 \\text{ sin tender a valor finito ni } \\pm\\infty. \\\\ &\\text{13) } \\text{Es continua en } x = a: \\text{ oscila amortiguada con } \\lim_{x\\to 0} f_{13}(x) = 0 = f_{13}(0). \\end{aligned}',
            resultKatex: '\\text{12) Esencial de 2ª especie; 13) Continua en } x = a',
            keyTakeaway:
              'En la taxonomía UTN, incluso si $L^+ = L^- = -\\infty$ (caso $f_4$), sigue siendo esencial de 1ª especie con salto infinito.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Taxonomía Oficial de Discontinuidades UTN FRBA',
      formula: '\\text{Evitable } (\\exists\\, L\\in\\R) \\;;\\; 1^{\\text{a}} \\text{ esp. salto finito } (L^+\\ne L^-\\in\\R) \\;;\\; 1^{\\text{a}} \\text{ esp. salto } \\infty \\;;\\; 2^{\\text{a}} \\text{ esp. } (\\nexists\\, L^\\pm)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 9–10 de 26',
    },
    examTraps: [
      {
        title: 'Llamar "salto infinito" a 2ª especie o viceversa',
        mistakeType: 'Confusión de taxonomía',
        explanation:
          'En UTN FRBA, la 1ª especie incluye tanto el salto finito ($L^+ \\ne L^-$ finitos) como el salto infinito (algún lateral es $\\pm\\infty$). La 2ª especie se reserva para cuando NO existe al menos un límite lateral (ni finito ni infinito), como en las funciones oscilantes.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para justificar en el parcial, escribí siempre qué ocurre con las tres condiciones: (1) $f(a)$, (2) $\\lim_{x\\to a^+} f(x)$ y $\\lim_{x\\to a^-} f(x)$, y (3) comparación.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-05',
        author: 'Valentín O.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Por qué en $f_4$ los dos lados van a $-\\infty$ y la guía lo llama "salto infinito"?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es el nombre estándar en la cátedra para toda discontinuidad donde alguno de los límites laterales es $+\\infty$ o $-\\infty$, incluso cuando ambos tienden a $-\\infty$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '1) Evitable; 2) Esencial 1ª especie salto finito; 3) Esencial 1ª especie salto finito; 4) Esencial 1ª especie salto infinito; 5) Esencial 1ª especie salto finito; 6) Esencial 1ª especie salto infinito; 7) Esencial 1ª especie salto infinito; 8) Esencial 1ª especie salto infinito; 9) Evitable; 10) Esencial 1ª especie salto infinito; 11) Esencial 1ª especie salto infinito; 12) Esencial 2ª especie; 13) Es continua en x = a.',
      katex:
        '\\text{Evitable: } f_1, f_9 \\;;\\; 1^a\\text{ salto finito: } f_2, f_3, f_5 \\;;\\; 1^a\\text{ salto }\\infty: f_4, f_6, f_7, f_8, f_{10}, f_{11} \\;;\\; 2^a\\text{ esp.: } f_{12} \\;;\\; \\text{Continua: } f_{13}',
    },
  },

  // =========================================================================
  // PROBLEMA 6: CONTINUIDAD EN MODELOS DE APLICACIÓN (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp3-06',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Continuidad en Modelos Físicos, Cotidianos y Geométricos',
    shortTitle: 'Continuidad en modelos reales (6a–6d)',
    shortSummary:
      'Determinar si son continuas en su dominio natural las funciones de posición en MRUA, altura de una persona, tarifa de taxi y área sombreada del Ej. 15 TP 2.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 3)',
    difficulty: 'Básico',
    tags: ['Continuidad', 'Modelado', 'MRUA', 'Función Escalonada', 'Área Geométrica'],
    statement: `Indicar si las siguientes funciones son continuas en cada punto de su dominio natural:
a) El espacio recorrido por un móvil que se desplaza con movimiento rectilíneo uniformemente acelerado, en función del tiempo.
b) La altura de una persona en función del tiempo.
c) El costo de un viaje en taxi como función de la distancia recorrida.
d) El área de la región sombreada del problema 15 de la práctica 2 como función de $x$.`,
    initialData: [
      {
        label: 'Posición en MRUA (a)',
        symbol: 'x(t)',
        value: 'v_0 t + \\frac{1}{2}a t^2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Función polinómica cuadrática del tiempo sobre $[0; +\\infty)$.',
        mentionInStatement: 'movimiento rectilíneo uniformemente acelerado',
      },
      {
        label: 'Área sombreada (d)',
        symbol: 'A(x)',
        value: '\\frac{(10-x)^2}{2} + x^2',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Expresión obtenida en el Problema 15 de Práctica 2 sobre el dominio abierto $(0; 10)$.',
        mentionInStatement: 'problema 15 de la práctica 2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Modelo Continuo (6d: Área A(x)) vs. Modelo Discontinuo (6c: Tarifa Escalonada)',
      subtitle: 'Compará la variación suave polinómica de A(x) en (0; 10) frente a los saltos discretos de una tarifa por fichas.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0, 10],
      yRange: [0, 110],
      probeInitial: 4,
      curves: [
        { id: 'area', label: '6d: A(x) = (10-x)²/2 + x²', expr: 'pow(10 - x, 2) / 2 + x * x', domain: [0.01, 9.99], color: '#38bdf8' },
        { id: 'taxi', label: '6c: tarifa escalonada ejemplo', expr: '20 + 8 * floor(x)', domain: [0, 10], color: '#f43f5e' },
      ],
      points: [
        { x: 0, y: 50, label: '6d: borde abierto (0; 50)', style: 'open', color: '#38bdf8' },
        { x: 10, y: 100, label: '6d: borde abierto (10; 100)', style: 'open', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Distinción conceptual entre fenómenos físicos/geométricos continuos (polinomios y crecimiento biológico gradual) y procesos tarifarios discretos (funciones escalonadas por tramos).',
      referenceSystem:
        'Cada inciso se analiza sobre su dominio natural: $[0; +\\infty)$ en MRUA, $[0; T]$ para una persona, $[0; +\\infty)$ para distancia de viaje y $(0; 10)$ para el problema geométrico.',
      roadmap:
        'Escribir la ley polinómica de MRUA (a) → justificar crecimiento gradual sin saltos (b) → explicar el cobro por fichas en saltos discretos (c) → retomar $A(x) = \\frac{(10-x)^2}{2} + x^2$ en $(0; 10)$ (d).',
    },
    glossary: [
      {
        symbol: 'A(x)',
        name: 'Área sombreada (TP 2 Ej. 15)',
        description: 'Polinomio de segundo grado con dominio $(0; 10)$, continuo en todos sus puntos.',
        value: '\\frac{(10-x)^2}{2}+x^2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Espacio recorrido en MRUA en función del tiempo',
        questionPrompt: 'Indicar si es continua en su dominio natural.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función Polinómica en $[0; +\\infty)$',
            explanation:
              'La ley horaria del espacio recorrido desde $t = 0$ es $e(t) = v_0 t + \\frac{1}{2} a t^2$ con $\\Dom(e) = [0; +\\infty)$. Al ser una función polinómica, es continua en todo $(0; +\\infty)$ y continua por derecha en $t = 0$:',
            formulaKatex: '\\forall t_0 \\in (0; +\\infty):\\; \\lim_{t\\to t_0} e(t) = e(t_0) \\quad \\land \\quad \\lim_{t\\to 0^+} e(t) = 0 = e(0)',
            resultKatex: '\\text{Continua en su dominio natural}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Altura de una persona en función del tiempo',
        questionPrompt: 'Indicar si es continua en su dominio natural.',
        steps: [
          {
            stepNumber: 1,
            title: 'Crecimiento Biológico sin Saltos Instantáneos',
            explanation:
              'En el intervalo de vida $[0; T]$, una persona no pasa instantáneamente de una altura a otra sin atravesar los valores intermedios: no existen saltos verticales en un instante $t_0$.',
            formulaKatex: '\\forall t_0 \\in (0; T):\\; \\lim_{t\\to t_0} h(t) = h(t_0)',
            resultKatex: '\\text{Continua en su dominio natural}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Costo de un viaje en taxi en función de la distancia',
        questionPrompt: 'Indicar si es continua en su dominio natural.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función Escalonada por Fichas',
            explanation:
              'El reloj taxímetro parte de una bajada de bandera y suma un monto fijo recién cada vez que se completa una fracción fija de distancia $\\Delta d$ (por ejemplo cada $200\\text{ m}$). Esto produce una función escalonada con saltos finitos en cada múltiplo $k\\Delta d$:',
            formulaKatex: '\\lim_{d\\to (k\\Delta d)^-} C(d) \\ne \\lim_{d\\to (k\\Delta d)^+} C(d)',
            resultKatex: '\\text{Discontinua (discontinuidades esenciales de 1ª especie con salto finito)}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Área sombreada del Problema 15 (Práctica 2) en función de $x$',
        questionPrompt: 'Indicar si es continua en su dominio natural.',
        steps: [
          {
            stepNumber: 1,
            title: 'Polinomio en $(0; 10)$',
            explanation:
              'En el Problema 15 de Práctica 2, sobre un cuadrado de lado $10$ con $x \\in (0; 10)$, el área sombreada resultó $A(x) = \\frac{(10 - x)^2}{2} + x^2$. Al tratarse de un polinomio sobre un intervalo abierto:',
            formulaKatex: '\\forall x_0 \\in (0; 10):\\; \\lim_{x\\to x_0} A(x) = A(x_0)',
            resultKatex: '\\text{Continua en su dominio natural } (0; 10)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Continuidad de Polinomios y Funciones Escalonadas',
      formula: 'P(x) \\text{ polinómica} \\implies \\text{continua en } \\R \\quad ; \\quad \\text{escalonada} \\implies \\text{discontinua en puntos de salto}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 26',
    },
    examTraps: [
      {
        title: 'Suponer que el costo del taxi crece linealmente de manera continua',
        mistakeType: 'Error de modelado cotidiano',
        explanation:
          'Aunque haya una tarifa por kilómetro de referencia, el taxímetro factura por saltos discretos al caer cada ficha.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para responder el inciso (d) correctamente es indispensable recordar la ley $A(x)$ y el dominio $(0; 10)$ hallados en la Práctica 2.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-06',
        author: 'Nadia C.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 6a, ¿en $t = 0$ no hay problema de discontinuidad por no existir límite por izquierda?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, porque el dominio natural del tiempo es $[0; +\\infty)$ y en el extremo izquierdo $t = 0$ la continuidad se define mediante el límite lateral derecho: $\\lim_{t\\to 0^+} e(t) = e(0)$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Continua; b) Continua; c) Discontinua (escalonada por fichas); d) Continua.',
      katex: '\\text{a) Continua} \\quad ; \\quad \\text{b) Continua} \\quad ; \\quad \\text{c) Discontinua} \\quad ; \\quad \\text{d) Continua}',
    },
  },

  // =========================================================================
  // PROBLEMA 7: TARIFA DE ESTACIONAMIENTO CON PARTE ENTERA [2x]
  // =========================================================================
  {
    id: 'am1-tp3-07',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Tarifa de Estacionamiento por Fracciones de Media Hora',
    shortTitle: 'Estacionamiento: ley con [2x] y saltos',
    shortSummary:
      'Definir analíticamente y graficar la tarifa de estacionamiento hasta 5 horas (8 pesos por hora y 4 pesos por fracción ≤ 1/2 hora), y clasificar sus discontinuidades.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Función Parte Entera', 'Modelado', 'Discontinuidad Salto Finito', 'Estacionamiento'],
    statement: `En un estacionamiento se cobra $8$ pesos la hora o fracción mayor a media hora y $4$ pesos por fracción menor o igual a media hora.
a) Graficar el costo de estacionar un automóvil durante un intervalo de hasta $5$ horas y definir analíticamente la función.
b) Indicar si la función de a) es continua y en caso contrario analizar las discontinuidades.`,
    initialData: [
      {
        label: 'Tarifa media hora (≤ 0,5 h)',
        symbol: 'c_{1/2}',
        value: '4',
        unit: 'pesos',
        colorKey: 'distance',
        whyThisData: 'Cada bloque de media hora $(\\frac{n-1}{2}; \\frac{n}{2}]$ agrega $4$ pesos al costo acumulado.',
        mentionInStatement: '4 pesos por fracción menor o igual a media hora',
      },
      {
        label: 'Tarifa hora completa (> 0,5 h)',
        symbol: 'c_1',
        value: '8',
        unit: 'pesos',
        colorKey: 'time',
        whyThisData: 'Equivale a dos bloques de $4$ pesos por hora completa.',
        mentionInStatement: '8 pesos la hora o fracción mayor a media hora',
      },
      {
        label: 'Duración máxima',
        symbol: 'T_{\\text{máx}}',
        value: '5',
        unit: 'h',
        colorKey: 'velocity',
        whyThisData: 'Fija el dominio del modelo en $(0; 5]$ (o $[0; 5]$ si $f(0) = 0$).',
        mentionInStatement: 'hasta 5 horas',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Costo de Estacionamiento f(x) en (0; 5]',
      subtitle: 'Cada tramo horizontal cerrado por derecha y abierto por izquierda salta 4 pesos cada 0,5 horas.',
      xLabel: 'x (horas)',
      yLabel: 'f(x) (pesos)',
      xRange: [0, 5.2],
      yRange: [0, 44],
      probeInitial: 1.25,
      curves: [
        {
          id: 'park',
          label: 'f(x) = 4·ceil(2x)',
          expr: '4 * ceil(2 * x)',
          domain: [0.001, 5],
          color: '#38bdf8',
        },
      ],
      points: [
        { x: 0.5, y: 4, label: '(0,5; 4) cerrado', style: 'closed', color: '#38bdf8' },
        { x: 1, y: 8, label: '(1; 8) cerrado', style: 'closed', color: '#38bdf8' },
        { x: 1.5, y: 12, label: '(1,5; 12) cerrado', style: 'closed', color: '#38bdf8' },
        { x: 2, y: 16, label: '(2; 16) cerrado', style: 'closed', color: '#38bdf8' },
        { x: 5, y: 40, label: '(5; 40) cerrado', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Tarifa escalonada continua por izquierda en cada múltiplo de media hora $x = n/2$: en $x \\in (0; 0{,}5]$ se cobran $4$ pesos, en $(0{,}5; 1]$ se cobran $8$ pesos, en $(1; 1{,}5]$ se cobran $12$ pesos, y así sucesivamente hasta $(4{,}5; 5] \\mapsto 40$ pesos.',
      referenceSystem:
        'La guía oficial expresa esta función techo mediante la parte entera $[2x]$ separando los múltiplos exactos $x = \\frac{n}{2}$ ($n \\in \\N$) del resto de los puntos.',
      roadmap:
        'Verificar los primeros escalones numéricamente → escribir la fórmula analítica oficial con $[2x]$ sobre $(0; 5]$ → evaluar $L^-, L^+, f(x_0)$ en $x_0 = n/2$ ($1 \\le n \\le 9$) para clasificar las discontinuidades.',
    },
    glossary: [
      {
        symbol: '[2x]',
        name: 'Parte entera de 2x',
        description: 'Mayor entero menor o igual que $2x$; permite construir saltos cada $0{,}5\\text{ h}$.',
        value: '\\text{Entero cada } 0{,}5\\text{ h}',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Gráfica y Definición Analítica de la Tarifa hasta $5$ Horas',
        questionPrompt: 'Graficar el costo y definir analíticamente la función.',
        steps: [
          {
            stepNumber: 1,
            title: 'Construcción de Escalones y Fórmula Oficial con $[2x]$',
            explanation:
              'Para $0 < x \\le 0{,}5$ se pagan $4$ pesos; para $0{,}5 < x \\le 1$ se pagan $8$ pesos; para $1 < x \\le 1{,}5$ se pagan $8 + 4 = 12$ pesos, y en general sobre $(\\frac{n-1}{2}; \\frac{n}{2}]$ ($n = 1, 2, \\dots, 10$) se cobra $4n$. Usando la función parte entera $[2x]$ (y tomando $x \\in (0; 5]$, o $f(0) = 0$):',
            formulaKatex:
              'f(x) = \\begin{cases} 4 \\cdot [2x] & \\text{si } x = \\frac{n}{2} \\; (n \\in \\N,\\; 1 \\le n \\le 10) \\\\ 4 \\cdot [2x] + 4 & \\text{si } x \\ne \\frac{n}{2} \\; (n \\in \\N),\\; x \\in (0; 5] \\end{cases}',
            substitutionKatex:
              '\\text{Comprobación: } x=0{,}3 \\implies 4[0{,}6]+4 = 4 \\;;\\; x=0{,}5 \\implies 4[1]=4 \\;;\\; x=0{,}7 \\implies 4[1{,}4]+4 = 8',
            resultKatex: '\\text{10 escalones de altura } 4, 8, 12, \\dots, 40 \\text{ sobre } (0; 5]',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Análisis de Continuidad y Discontinuidades',
        questionPrompt: 'Indicar si la función es continua y analizar sus discontinuidades.',
        steps: [
          {
            stepNumber: 1,
            title: 'Discontinuidades en los Puntos $x_0 = \\frac{n}{2}$ ($n = 1, \\dots, 9$)',
            explanation:
              'En el interior de cada intervalo $(\\frac{n-1}{2}; \\frac{n}{2})$ la función es constante y por ende continua. En cada múltiplo interior de media hora $x_0 = \\frac{n}{2}$ ($n \\in \\{1, 2, \\dots, 9\\}$):',
            formulaKatex:
              'f\\left(\\frac{n}{2}\\right) = 4n \\quad ; \\quad \\lim_{x \\to (n/2)^-} f(x) = 4n \\quad ; \\quad \\lim_{x \\to (n/2)^+} f(x) = 4n + 4',
            resultKatex:
              'L^- = 4n \\ne 4n + 4 = L^+ \\implies \\text{Discontinuidad esencial de 1ª especie con salto finito (salto } = 4\\text{)}',
            didacticNotes: [
              'En $x = 5$, que es el extremo derecho del dominio, $\\lim_{x\\to 5^-} f(x) = 40 = f(5)$, por lo que allí es continua por izquierda.',
              'Si se incluye $f(0) = 0$, en el extremo $x = 0^+$ hay discontinuidad porque $\\lim_{x\\to 0^+} f(x) = 4 \\ne 0 = f(0)$.',
            ],
            keyTakeaway:
              'Cada extremo de fracción de media hora marca un salto finito de $4$ pesos; la función es continua por izquierda en cada $n/2$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ley Oficial de Tarifa por Fracciones de Media Hora',
      formula: 'f(x) = \\begin{cases} 4[2x] & x = \\frac{n}{2} \\\\ 4[2x]+4 & x \\ne \\frac{n}{2} \\end{cases}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 9–10 de 26',
    },
    examTraps: [
      {
        title: 'Invertir los extremos abiertos y cerrados de cada escalón',
        mistakeType: 'Error de lectura del enunciado',
        explanation:
          '"Fracción menor o igual a media hora" significa que $x = 0{,}5\\text{ h}$ todavía paga $4$ pesos, no $8$ pesos. Por eso los intervalos son abiertos a izquierda y cerrados a derecha: $(0; 0{,}5], (0{,}5; 1], \\dots$',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para pasar de la parte entera estándar $[2x]$ (que salta hacia arriba en el punto cerrado) a un cobro cerrado por derecha, la guía separa explícitamente $x = n/2$ con $4[2x]$ y $x \\ne n/2$ con $4[2x]+4$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-07',
        author: 'Paula E.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'Si alguien estaciona $1{,}5\\text{ horas}$ exactas, ¿paga $12$ pesos o $16$ pesos?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Paga $12$ pesos: $1\\text{ hora}$ ($8$ pesos) más exactamente $1/2\\text{ hora}$ ($4$ pesos porque es "menor o igual a media hora"). Con la fórmula: $x = 3/2 \\implies 4[2(3/2)] = 4[3] = 12$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f(x) = 4[2x] si x=n/2 (n∈ℕ) y 4[2x]+4 si x≠n/2 (n∈ℕ) para x ∈ (0; 5]; b) Discontinua en x = n/2 (n=1..9) con discontinuidades esenciales de 1ª especie con salto finito igual a 4.',
      katex:
        'f(x)=\\begin{cases}4[2x]&x=\\frac{n}{2}\\\\4[2x]+4&x\\ne\\frac{n}{2}\\end{cases} \\quad ; \\quad \\text{Discontinua (1ª esp. salto finito } 4\\text{) en } x=\\frac{n}{2}\\; (n=1,\\dots,9)',
    },
  },

  // =========================================================================
  // PROBLEMA 8: CONTINUIDAD PUNTUAL Y CLASIFICACIÓN (9 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp3-08',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Continuidad Puntual y Clasificación de Discontinuidades (9 Incisos)',
    shortTitle: 'Continuidad puntual (8a–8i)',
    shortSummary:
      'Estudiar las 3 condiciones de continuidad y clasificar las discontinuidades en las 9 funciones del Problema 8 (racional, logaritmo, tramos, exponencial, oscilantes y Dirichlet).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Continuidad Puntual', 'Evitable', 'Salto Infinito', 'Segunda Especie', 'Cero por Acotada'],
    statement: `Dadas las siguientes funciones, estudiar la continuidad en los puntos que se indica y clasificar las discontinuidades que se presenten:
a) $f(x) = \\begin{cases} \\frac{x^2 - 1}{x + 1} & \\text{si } x \\ne -1 \\\\ 3 & \\text{si } x = -1 \\end{cases}$ en $x = -1$
b) $f(x) = \\ln(x - 2)$ en $x = 2$
c) $f(x) = \\begin{cases} x^2 - 3 & \\text{si } x \\ge 2 \\\\ 2x - 3 & \\text{si } x < 2 \\end{cases}$ en $x = 2$
d) $f(x) = \\frac{2}{x - 3}$ en $x = 3$
e) $f(x) = e^{\\frac{1}{x}}$ en $x = 0$
f) $f(x) = \\sen\\frac{\\pi}{x}$ en $x = 0$
g) $f(x) = x\\sen\\frac{\\pi}{x}$ en $x = 0$
h) $f(x) = e^{\\frac{1}{x}} \\cdot \\sen\\frac{\\pi}{x}$ en $x = 0$
i) $f(x) = \\begin{cases} -1 & \\text{si } x \\in \\Q \\\\ 1 & \\text{si } x \\notin \\Q \\end{cases}$ en $x = 3$`,
    initialData: [
      {
        label: 'Criterio 3 condiciones',
        symbol: 'C_1, C_2, C_3',
        value: 'f(a),\\; \\lim_{x\\to a} f(x),\\; \\lim=f(a)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Toda función es continua en $x = a$ si y solo si cumple las tres condiciones simultáneamente.',
        mentionInStatement: 'estudiar la continuidad en los puntos',
      },
      {
        label: 'Caso crítico h',
        symbol: 'f_h(x)',
        value: 'e^{1/x}\\sen(\\pi/x)',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Por izquierda $e^{1/x}\\to 0$ (cero por acotada $\\implies 0$), pero por derecha $e^{1/x}\\to +\\infty$ con $\\sen(\\pi/x)$ oscilante (no existe $L^+$, luego 2ª especie).',
        mentionInStatement: 'e^{\\frac{1}{x}} \\cdot \\sen\\frac{\\pi}{x}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Casos Oscilantes y Esenciales en x = 0: 8e, 8g y 8h',
      subtitle: 'Compará 8g (evitable → 0), 8e (salto infinito por derecha, 0 por izquierda) y 8h (2ª especie por derecha).',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-1.5, 1.5],
      yRange: [-4, 6],
      probeInitial: 0.3,
      curves: [
        { id: 'f8e', label: '8e: exp(1/x)', expr: 'exp(1 / x)', color: '#fbbf24' },
        { id: 'f8g', label: '8g: x·sen(π/x)', expr: 'x * sin(PI / x)', color: '#34d399' },
        { id: 'f8h', label: '8h: exp(1/x)·sen(π/x)', expr: 'exp(1 / x) * sin(PI / x)', color: '#f43f5e' },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'x = 0', color: '#fbbf24' },
      ],
      points: [
        { x: 0, y: 0, label: '8g: hueco evitable (0; 0)', style: 'open', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Evaluación rigurosa de las 3 condiciones de continuidad puntual y aplicación exacta de la taxonomía UTN (evitable, esencial 1ª especie salto finito/infinito, esencial 2ª especie).',
      referenceSystem:
        'En cada inciso se verifican: (1) existencia de $f(a)$, (2) existencia y finitud de $\\lim_{x\\to a} f(x)$ mediante laterales o cero por acotada, y (3) igualdad $\\lim_{x\\to a} f(x) = f(a)$.',
      roadmap:
        'Evaluar los 9 incisos (a–i) aplicando factoreo en (a), límite unilateral en (b), empalme en (c), polos en (d, e), oscilación en (f), cero por acotada en (g), combinación lateral asimétrica en (h) y densidad de $\\Q$ e $I$ en (i).',
    },
    glossary: [
      {
        symbol: '0 \\times \\text{acotada} = 0',
        name: 'Propiedad en 8g y 8h⁻',
        description: 'Válida porque $|\\sen(\\pi/x)| \\le 1$; NO aplica cuando el primer factor tiende a $+\\infty$ (8h⁺).',
        value: '0',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$f(x) = \\begin{cases} \\frac{x^2-1}{x+1} & x\\ne -1\\\\ 3 & x=-1\\end{cases}$ en $x = -1$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = -1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de las 3 Condiciones',
            explanation:
              '1) $\\exists\\, f(-1) = 3$. 2) $\\lim_{x\\to -1}\\frac{(x-1)(x+1)}{x+1} = \\lim_{x\\to -1}(x-1) = -2 \\in \\R$. 3) $\\lim_{x\\to -1} f(x) = -2 \\ne 3 = f(-1)$:',
            formulaKatex: '\\exists\\, f(-1) = 3 \\quad \\land \\quad \\lim_{x\\to -1} f(x) = -2 \\ne f(-1)',
            resultKatex: '\\text{Discontinuidad evitable en } x = -1',
          },
        ],
      },
      {
        letter: 'b',
        title: '$f(x) = \\ln(x - 2)$ en $x = 2$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio $(2; +\\infty)$ y Salto Infinito',
            explanation:
              '1) $2 \\notin \\Dom(f) \\implies \\nexists\\, f(2)$. 2) $\\lim_{x\\to 2^+} \\ln(x - 2) = -\\infty$ (y no existe por izquierda por estar fuera de dominio):',
            formulaKatex: '\\nexists\\, f(2) \\quad \\land \\quad \\lim_{x\\to 2^+} \\ln(x - 2) = -\\infty',
            resultKatex: '\\text{Discontinuidad esencial de 1ª especie con salto infinito en } x = 2',
          },
        ],
      },
      {
        letter: 'c',
        title: '$f(x) = \\begin{cases} x^2-3 & x\\ge 2\\\\ 2x-3 & x<2\\end{cases}$ en $x = 2$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Empalme Continuo',
            explanation:
              '1) $f(2) = 2^2 - 3 = 1$. 2) Calculamos los límites laterales:',
            formulaKatex:
              'L^+ = \\lim_{x\\to 2^+}(x^2 - 3) = 1 \\quad ; \\quad L^- = \\lim_{x\\to 2^-}(2x - 3) = 1 \\implies \\lim_{x\\to 2} f(x) = 1',
            resultKatex: '\\lim_{x\\to 2} f(x) = 1 = f(2) \\implies f \\text{ es continua en } x = 2',
          },
        ],
      },
      {
        letter: 'd',
        title: '$f(x) = \\frac{2}{x - 3}$ en $x = 3$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 3.',
        steps: [
          {
            stepNumber: 1,
            title: 'Polo Simple en $x = 3$',
            explanation:
              '1) $\\nexists\\, f(3)$. 2) $\\lim_{x\\to 3^+}\\frac{2}{x-3} = +\\infty$ y $\\lim_{x\\to 3^-}\\frac{2}{x-3} = -\\infty$:',
            formulaKatex: '\\nexists\\, f(3) \\quad \\land \\quad \\lim_{x\\to 3^\\pm} f(x) = \\pm\\infty',
            resultKatex: '\\text{Discontinuidad esencial de 1ª especie con salto infinito en } x = 3',
          },
        ],
      },
      {
        letter: 'e',
        title: '$f(x) = e^{\\frac{1}{x}}$ en $x = 0$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites Laterales Asimétricos en $x = 0$',
            explanation:
              '1) $\\nexists\\, f(0)$. 2) Evaluamos ambos laterales:',
            formulaKatex: '\\lim_{x\\to 0^+} e^{\\frac{1}{x}} = +\\infty \\quad ; \\quad \\lim_{x\\to 0^-} e^{\\frac{1}{x}} = 0',
            resultKatex: '\\text{Discontinuidad esencial de 1ª especie con salto infinito en } x = 0',
          },
        ],
      },
      {
        letter: 'f',
        title: '$f(x) = \\sen\\frac{\\pi}{x}$ en $x = 0$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Oscilación Sin Límite en $x = 0$',
            explanation:
              '1) $\\nexists\\, f(0)$. 2) Cuando $x \\to 0^+$ (o $0^-$), $\\frac{\\pi}{x} \\to \\pm\\infty$ y $\\sen(\\pi/x)$ oscila infinitas veces entre $-1$ y $1$ (p. ej. vale $0$ en $x_k = 1/k$ y vale $1$ en $y_k = \\frac{1}{2k + 1/2}$):',
            formulaKatex: '\\text{No } \\exists \\lim_{x\\to 0^+} \\sen\\frac{\\pi}{x} \\quad \\land \\quad \\text{No } \\exists \\lim_{x\\to 0^-} \\sen\\frac{\\pi}{x}',
            resultKatex: '\\text{Discontinuidad esencial de 2ª especie en } x = 0',
          },
        ],
      },
      {
        letter: 'g',
        title: '$f(x) = x\\sen\\frac{\\pi}{x}$ en $x = 0$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cero por Acotada y Redefinibilidad',
            explanation:
              '1) $0 \\notin \\Dom(f) \\implies \\nexists\\, f(0)$. 2) Como $\\lim_{x\\to 0} x = 0$ y $|\\sen(\\pi/x)| \\le 1$ para todo $x \\ne 0$, por infinitésimo por acotada:',
            formulaKatex: '\\lim_{x\\to 0} x\\sen\\frac{\\pi}{x} = 0 \\in \\R',
            resultKatex: '\\text{Discontinuidad evitable en } x = 0 \\; (\\text{redefinible con } f^*(0) = 0)',
          },
        ],
      },
      {
        letter: 'h',
        title: '$f(x) = e^{\\frac{1}{x}} \\cdot \\sen\\frac{\\pi}{x}$ en $x = 0$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis Lateral: $0$ por Izquierda vs. Oscilación No Acotada por Derecha',
            explanation:
              '1) $\\nexists\\, f(0)$. 2) Por izquierda ($x \\to 0^-$), $e^{1/x} \\to 0$ y $\\sen(\\pi/x)$ está acotado, luego $L^- = 0$. Por derecha ($x \\to 0^+$), $e^{1/x} \\to +\\infty$ mientras $\\sen(\\pi/x)$ cambia de signo y se anula infinitas veces ($x_k = 1/k \\mapsto 0$, $y_k = \\frac{1}{2k+1/2} \\mapsto +\\infty$, $z_k = \\frac{1}{2k+3/2} \\mapsto -\\infty$):',
            formulaKatex:
              'L^- = \\lim_{x\\to 0^-} e^{1/x}\\sen\\frac{\\pi}{x} = 0 \\quad ; \\quad \\text{No } \\exists \\lim_{x\\to 0^+} e^{1/x}\\sen\\frac{\\pi}{x} \\; (\\text{ni finito ni } \\pm\\infty)',
            resultKatex: '\\text{Discontinuidad esencial de 2ª especie en } x = 0',
          },
        ],
      },
      {
        letter: 'i',
        title: '$f(x) = \\begin{cases} -1 & x \\in \\Q \\\\ 1 & x \\notin \\Q \\end{cases}$ en $x = 3$',
        questionPrompt: 'Estudiar continuidad y clasificar en x = 3.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inexistencia de Laterales por Densidad de $\\Q$ e $I$',
            explanation:
              '1) $f(3) = -1$ ($3 \\in \\Q$). 2) En todo semientorno derecho o izquierdo de $3$ hay infinitos racionales (donde $f=-1$) e infinitos irracionales (donde $f=1$), por lo que no existe ningún límite lateral:',
            formulaKatex: '\\exists\\, f(3) = -1 \\quad \\land \\quad \\text{No } \\exists L^+,\\; \\text{No } \\exists L^-',
            resultKatex: '\\text{Discontinuidad esencial de 2ª especie en } x = 3',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condiciones de Continuidad Puntual',
      formula: 'f \\text{ continua en } a \\iff 1)\\; \\exists\\, f(a),\\; 2)\\; \\exists\\, \\lim_{x\\to a} f(x) \\in \\R,\\; 3)\\; \\lim_{x\\to a} f(x) = f(a)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 9–10 de 26',
    },
    examTraps: [
      {
        title: 'Creer que 8h da ∞ en x → 0⁺ porque e^{1/x} → +∞',
        mistakeType: 'Error de álgebra de infinitos',
        explanation:
          'Recordar la fe de erratas del Canon: $\\infty \\times \\text{acotada}$ NO es $\\infty$ ni $0$ si la función acotada cambia de signo o se anula infinitas veces. Como $\\sen(\\pi/x)$ pasa por $0$, $+1$ y $-1$, $\\lim_{x\\to 0^+} e^{1/x}\\sen(\\pi/x)$ NO existe (2ª especie).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para clasificar una discontinuidad en 2ª especie, recordá que basta con que UNO solo de los límites laterales no exista (ni finito ni infinito), como ocurre por derecha en el inciso (h).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-08',
        author: 'Gabriel S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 8g, ¿la función ya es continua en $0$ o es discontinua evitable?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es discontinua evitable en $x = 0$ porque $0 \\notin \\Dom(f)$ (no se puede dividir por $x=0$ en $\\sen(\\pi/x)$). Solo pasa a ser continua si la redefinimos asignando $f^*(0) = 0$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Evitable; b) Esencial 1ª esp. salto ∞; c) Continua; d) Esencial 1ª esp. salto ∞; e) Esencial 1ª esp. salto ∞; f) Esencial 2ª esp.; g) Evitable; h) Esencial 2ª esp.; i) Esencial 2ª esp.',
      katex:
        '\\text{a, g) Evitable} \\;;\\; \\text{c) Continua} \\;;\\; \\text{b, d, e) 1ª esp. salto } \\infty \\;;\\; \\text{f, h, i) 2ª especie}',
    },
  },

  // =========================================================================
  // PROBLEMA 9: CONTINUIDAD DE LA FUNCIÓN PARTE ENTERA EN INTERVALOS
  // =========================================================================
  {
    id: 'am1-tp3-09',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Continuidad de f(x) = [x] en Intervalos Abiertos, Semiabiertos y Cerrados',
    shortTitle: 'Continuidad de [x] en intervalos (9a–9f)',
    shortSummary:
      'Graficar f(x) = [x] y analizar su continuidad en [3/2; 5/2], (1; 2), [1; 2), (1; 2], [1; 2], [n; n+1] y en todo su dominio ℝ.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Parte Entera', 'Continuidad en Intervalos', 'Continuidad Lateral', 'Salto Finito'],
    statement: `Sea $f(x) = [x]$ (parte entera). Graficar la función y teniendo en cuenta su gráfica analizar la continuidad de $f(x)$ en:
a) $[3/2; 5/2]$
b) $(1; 2)$
c) $[1; 2)$
d) $(1; 2]$
e) $[1; 2]$
f) $[n; n + 1]$ con $n \\in \\Z$
y responder: ¿Es $f(x)$ continua en su dominio?`,
    initialData: [
      {
        label: 'Función parte entera',
        symbol: 'f(x)',
        value: '[x]',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'En cada intervalo $[n; n+1)$ vale constantemente $n$ y salta a $n+1$ en $x = n + 1$.',
        mentionInStatement: 'f(x) = [x]',
      },
      {
        label: 'Propiedad en enteros',
        symbol: 'L^-, L^+',
        value: '\\lim_{x\\to n^-}[x]=n-1 \\;;\\; \\lim_{x\\to n^+}[x]=n',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Es continua por derecha en todo entero $n$, pero discontinua por izquierda en todo entero $n$.',
        mentionInStatement: '[n; n+1] con n \\in Z',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Escalones de f(x) = [x] y Continuidad Lateral en [1; 2]',
      subtitle: 'Sobre [1; 2) vale constantemente 1 (continua); al cerrar el extremo derecho x = 2 salta de 1 a 2 (discontinua en x = 2).',
      xLabel: 'x',
      yLabel: '[x]',
      xRange: [-1.5, 4],
      yRange: [-2, 4.5],
      probeInitial: 1.5,
      curves: [
        { id: 'floorf', label: 'f(x) = [x]', expr: 'floor(x)', color: '#38bdf8' },
      ],
      points: [
        { x: 1, y: 1, label: '(1; 1) cerrado (cont. derecha)', style: 'closed', color: '#34d399' },
        { x: 2, y: 1, label: '(2; 1) abierto (L⁻ = 1)', style: 'open', color: '#f43f5e' },
        { x: 2, y: 2, label: '(2; 2) cerrado (f(2) = 2)', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Análisis de continuidad sobre intervalos abiertos, semiabiertos y cerrados: en el extremo izquierdo $a$ de $[a; b]$ solo se exige $\\lim_{x\\to a^+} f(x) = f(a)$ y en el extremo derecho $b$ solo se exige $\\lim_{x\\to b^-} f(x) = f(b)$.',
      referenceSystem:
        'Cada intervalo $[n; n+1)$ tiene valor constante $n$, por lo que $f(x) = [x]$ es continua por derecha en $x = n$ y discontinua por izquierda en $x = n + 1$.',
      roadmap:
        'Identificar los puntos enteros dentro o en los bordes de cada intervalo (a–f) → verificar continuidad interior y lateral en extremos → concluir que en $\\Dom(f) = \\R$ es discontinua en $\\Z$.',
    },
    glossary: [
      {
        symbol: '\\text{Continuidad en } [a; b]',
        name: 'Definición en intervalo cerrado',
        description: 'Continua en $(a; b)$, continua por derecha en $a$ y continua por izquierda en $b$.',
        value: 'L^+(a)=f(a) \\land L^-(b)=f(b)',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Continuidad en $[3/2; 5/2]$',
        questionPrompt: 'Analizar la continuidad de [x] en [3/2; 5/2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Salto Interior en $x = 2$',
            explanation:
              'El intervalo $[1{,}5; 2{,}5]$ contiene en su interior al entero $x = 2$, donde $[x]$ vale $1$ en $[1{,}5; 2)$ y $2$ en $[2; 2{,}5]$:',
            formulaKatex: '\\lim_{x\\to 2^-} [x] = 1 \\ne 2 = \\lim_{x\\to 2^+} [x] = [2]',
            resultKatex: '\\text{Es discontinua en } x = 2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Continuidad en $(1; 2)$',
        questionPrompt: 'Analizar la continuidad de [x] en (1; 2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Intervalo Abierto sin Enteros',
            explanation:
              'Para todo $x \\in (1; 2)$ se cumple $[x] = 1$ (función constante):',
            formulaKatex: '\\forall x_0 \\in (1; 2):\\; \\lim_{x\\to x_0} [x] = 1 = [x_0]',
            resultKatex: '\\text{Es continua en } (1; 2)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Continuidad en $[1; 2)$',
        questionPrompt: 'Analizar la continuidad de [x] en [1; 2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Continuidad por Derecha en $x = 1$',
            explanation:
              'En $(1; 2)$ es continua por ser constante $1$, y en el extremo izquierdo $x = 1$ también vale $[1] = 1$:',
            formulaKatex: '\\lim_{x\\to 1^+} [x] = 1 = [1]',
            resultKatex: '\\text{Es continua en } [1; 2)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Continuidad en $(1; 2]$',
        questionPrompt: 'Analizar la continuidad de [x] en (1; 2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Fallo de Continuidad por Izquierda en $x = 2$',
            explanation:
              'Es continua en $(1; 2)$, pero al incluir el extremo derecho $x = 2$ falla el límite lateral izquierdo:',
            formulaKatex: '\\lim_{x\\to 2^-} [x] = 1 \\ne 2 = [2]',
            resultKatex: '\\text{Es discontinua en } x = 2',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Continuidad en $[1; 2]$',
        questionPrompt: 'Analizar la continuidad de [x] en [1; 2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Continua en $[1; 2)$ y Discontinua en $x = 2$',
            explanation:
              'Es continua por derecha en $x = 1$ y en $(1; 2)$, pero en el extremo derecho $x = 2$ no es continua por izquierda:',
            formulaKatex: '\\lim_{x\\to 2^-} [x] = 1 \\ne 2 = [2]',
            resultKatex: '\\text{Es discontinua en } x = 2',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Continuidad en $[n; n + 1]$ ($n \\in \\Z$) y en $\\Dom(f) = \\R$',
        questionPrompt: 'Analizar la continuidad en [n; n+1] y responder si [x] es continua en su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Generalización a $[n; n + 1]$ y Respuesta Global',
            explanation:
              'En $[n; n+1)$ vale constantemente $n$ (siendo continua por derecha en $x = n$), pero en el extremo derecho $x = n + 1$ se produce un salto de $n$ a $n + 1$:',
            formulaKatex:
              '\\lim_{x\\to (n+1)^-} [x] = n \\ne n + 1 = [n + 1] \\implies \\text{discontinua en } x = n + 1',
            resultKatex:
              '\\text{En } \\Dom(f) = \\R \\text{ NO es continua: tiene discontinuidades esenciales de 1ª especie salto finito } \\forall x \\in \\Z',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Continuidad en Intervalo Cerrado [a; b]',
      formula: 'f \\text{ continua en } [a; b] \\iff \\text{continua en } (a; b),\\; \\lim_{x\\to a^+} f(x)=f(a) \\;\\land\\; \\lim_{x\\to b^-} f(x)=f(b)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 10–11 de 26',
    },
    examTraps: [
      {
        title: 'Creer que [x] es continua en [1; 2] porque en el dibujo se ve un segmento recto hasta 2',
        mistakeType: 'Error en borde derecho',
        explanation:
          'El segmento a altura $1$ termina con punto ABIERTO en $(2; 1)$, mientras que el punto CERRADO está en $(2; 2)$. Por eso es continua en $[1; 2)$ pero discontinua en $[1; 2]$ y $(1; 2]$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este ejercicio es clave antes de aplicar Bolzano o Weierstrass: en $[1; 2]$ la función $[x]$ es continua por derecha en $1$ y continua en $[1; 2)$, pero NO cumple continuidad en el intervalo cerrado $[1; 2]$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-09',
        author: 'Julián P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Por qué en $[1; 2)$ es continua si en $x = 1$ hay un salto cuando vengo desde $x < 1$?',
        votes: 14,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque al restringirnos al intervalo $[1; 2)$, los puntos $x < 1$ están fuera del conjunto de estudio: en el borde izquierdo $x = 1$ solo se analiza $\\lim_{x\\to 1^+} [x] = 1 = [1]$.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Discontinua en x=2; b) Continua; c) Continua; d) Discontinua en x=2; e) Discontinua en x=2; f) Discontinua en x=n+1. No es continua en su dominio ℝ (es discontinua en todo ℤ).',
      katex:
        '\\text{a, d, e) Disc. en } x=2 \\;;\\; \\text{b, c) Continua} \\;;\\; \\text{f) Disc. en } x=n+1 \\;;\\; \\text{No es continua en } \\R\\; (\\text{disc. en } \\Z)',
    },
  },

  // =========================================================================
  // PROBLEMA 10: EMPALME CONTINUO EN [a; c] (DISCUSIÓN TEÓRICA)
  // =========================================================================
  {
    id: 'am1-tp3-10',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Buena Definición y Continuidad de Funciones Empalmadas en [a; c]',
    shortTitle: 'Empalme de funciones continuas (10a–10c)',
    shortSummary:
      'Discutir tres proposiciones sobre la buena definición y continuidad en [a; c] del pegado h(x) de dos funciones continuas en [a; b] y [b; c].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Pegado de Funciones', 'Buena Definición', 'Continuidad en Cerrado', 'Verdadero o Falso'],
    statement: `Discutir las siguientes afirmaciones:
a) Si $f$ es continua en $[a; b]$ y $g$ es continua en $[b; c]$ entonces la función $h(x) = \\begin{cases} f(x) & \\text{si } a \\le x \\le b \\\\ g(x) & \\text{si } b \\le x \\le c \\end{cases}$ está bien definida y es continua en $[a; c]$.
b) Si $f$ es continua en $[a; b]$ y $g$ es continua en $[b; c]$ entonces la función $h(x) = \\begin{cases} f(x) & \\text{si } a \\le x \\le b \\\\ g(x) & \\text{si } b < x \\le c \\end{cases}$ está bien definida y es continua en $[a; c]$.
c) Si $f$ es continua en $[a; b]$ y $g$ es continua en $[b; c]$ y $f(b) = g(b)$ entonces la función $h(x) = \\begin{cases} f(x) & \\text{si } a \\le x \\le b \\\\ g(x) & \\text{si } b < x \\le c \\end{cases}$ está bien definida y es continua en $[a; c]$.`,
    initialData: [
      {
        label: 'Hipótesis en a y b',
        symbol: 'f(b) \\text{ vs } g(b)',
        value: 'No se exige f(b) = g(b)',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Sin la condición $f(b) = g(b)$, en (a) falla la unicidad de función en $x = b$ y en (b) falla la continuidad en $x = b$.',
        mentionInStatement: 'f(b) = g(b)',
      },
      {
        label: 'Hipótesis completa en c',
        symbol: 'f(b) = g(b)',
        value: 'L^- = f(b) = g(b) = L^+',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Garantiza simultáneamente partición disjunta de $[a; c]$ y coincidencia de los dos límites laterales en $x = b$.',
        mentionInStatement: 'f(b) = g(b)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Empalme Discontinuo (10b) vs. Empalme Continuo (10c)',
      subtitle: 'En 10b f(1)=0 ≠ g(1)=1 produce salto; en 10c f(1)=1=g(1) empalma de forma continua sobre [0; 2].',
      xLabel: 'x',
      yLabel: 'h(x)',
      xRange: [-0.2, 2.2],
      yRange: [-0.5, 3],
      probeInitial: 1,
      curves: [
        { id: 'h10b', label: '10b: 0 (x≤1) / 1 (x>1) [salto en x=1]', expr: 'x <= 1 ? 0 : 1', domain: [0, 2], color: '#f43f5e' },
        { id: 'h10c', label: '10c: x (x≤1) / 2-x (x>1) [f(1)=g(1)=1]', expr: 'x <= 1 ? x : 2 - x', domain: [0, 2], color: '#34d399' },
      ],
      points: [
        { x: 1, y: 0, label: '10b: h(1) = 0 (cerrado)', style: 'closed', color: '#f43f5e' },
        { x: 1, y: 1, label: '10c: empalme continuo (1; 1)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Lema del pegado en intervalos contiguos $[a; b]$ y $[b; c]$: se requieren dos condiciones independientes (dominios disjuntos para unicidad de función, y coincidencia de valores en el punto de empalme $b$ para continuidad).',
      referenceSystem:
        'Unicidad de función ($\\forall x \\in [a; c]$ existe una única imagen $h(x)$) + las 3 condiciones de continuidad en el punto interior $x = b$ y continuidad lateral en los extremos $a$ y $c$.',
      roadmap:
        'Refutar (a) mostrando doble asignación en $x = b$ cuando $f(b) \\ne g(b)$ → refutar (b) mostrando salto finito en $x = b$ cuando $f(b) \\ne g(b)$ → demostrar (c) en $[a; b)$, $(b; c]$ y en el empalme $x = b$.',
    },
    glossary: [
      {
        symbol: 'f(b) = g(b)',
        name: 'Condición de empalme continuo',
        description: 'Igualdad en la frontera común $x = b$ que hace coincidir $L^- = f(b)$ con $L^+ = g(b)$.',
        value: '\\text{Necesaria y suficiente}',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Discusión de la Afirmación (a) — Doble Desigualdad en $b$',
        questionPrompt: 'Discutir si h(x) está bien definida y es continua en [a; c].',
        steps: [
          {
            stepNumber: 1,
            title: 'Falsa: Puede No Estar Bien Definida como Función',
            explanation:
              'FALSA. Ambos tramos incluyen al punto $x = b$ ($a \\le x \\le b$ y $b \\le x \\le c$). Si $f(b) \\ne g(b)$ (por ejemplo $f(x) = 0$ en $[0; 1]$ y $g(x) = 1$ en $[1; 2]$), entonces $h(1)$ recibiría dos valores distintos ($0$ y $1$), violando la condición de unicidad de función:',
            formulaKatex: 'x = b \\text{ pertenece a ambos tramos} \\; \\land \\; f(b) \\ne g(b) \\implies h \\text{ no es función}',
            resultKatex: '\\text{Falsa (ni siquiera está garantizado que } h \\text{ esté bien definida)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Discusión de la Afirmación (b) — Desigualdad Estricta sin $f(b) = g(b)$',
        questionPrompt: 'Discutir si h(x) está bien definida y es continua en [a; c].',
        steps: [
          {
            stepNumber: 1,
            title: 'Falsa: Está Bien Definida pero Puede Ser Discontinua en $x = b$',
            explanation:
              'FALSA. Como $[a; b]$ y $(b; c]$ son disjuntos y su unión es $[a; c]$, la función $h$ SÍ está bien definida. Sin embargo, puede ser discontinua en $x = b$. Contraejemplo en $[0; 2]$: $f(x) = 0$ en $[0; 1]$ y $g(x) = 1$ en $[1; 2]$:',
            formulaKatex:
              'h(1) = f(1) = 0 \\;;\\; \\lim_{x\\to 1^-} h(x) = 0 \\;;\\; \\lim_{x\\to 1^+} h(x) = \\lim_{x\\to 1^+} g(x) = 1 \\ne 0',
            resultKatex: '\\text{Falsa (}h\\text{ está bien definida pero falla la continuidad en } x=b\\text{ si } f(b)\\ne g(b)\\text{)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Discusión de la Afirmación (c) — Partición Disjunta con $f(b) = g(b)$',
        questionPrompt: 'Discutir si h(x) está bien definida y es continua en [a; c] cuando f(b) = g(b).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verdadera: Buena Definición y Continuidad en Todo $[a; c]$',
            explanation:
              'VERDADERA. (1) Como $[a; b] \\cap (b; c] = \\emptyset$ y $[a; b] \\cup (b; c] = [a; c]$, cada $x \\in [a; c]$ tiene una única imagen: $h$ está bien definida. (2) En $[a; b)$ coincide con $f$ (continua en $(a; b)$ y por derecha en $a$); en $(b; c]$ coincide con $g$ (continua en $(b; c)$ y por izquierda en $c$). (3) En el punto de empalme $x = b$:',
            formulaKatex:
              'h(b) = f(b) \\quad ; \\quad \\lim_{x\\to b^-} h(x) = \\lim_{x\\to b^-} f(x) = f(b) \\quad ; \\quad \\lim_{x\\to b^+} h(x) = \\lim_{x\\to b^+} g(x) = g(b)',
            substitutionKatex:
              '\\text{Por hipótesis } f(b) = g(b) \\implies \\lim_{x\\to b^-} h(x) = \\lim_{x\\to b^+} h(x) = h(b)',
            resultKatex: '\\lim_{x\\to b} h(x) = h(b) \\implies h \\text{ está bien definida y es continua en } [a; c] \\; \\blacksquare',
            keyTakeaway:
              'Para empalmar dos funciones continuas en $[a; b]$ y $[b; c]$ en una única función continua sobre $[a; c]$, la condición necesaria y suficiente es $f(b) = g(b)$ con intervalos disjuntos.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Empalme Continuo en un Punto Frontera b',
      formula: 'h \\text{ continua en } [a;c] \\iff [a;b]\\cap(b;c]=\\emptyset \\;\\land\\; f(b) = g(b)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 10–11 de 26',
    },
    examTraps: [
      {
        title: 'Confundir "bien definida" con "continua" en 10a y 10b',
        mistakeType: 'Imprecisión lógica',
        explanation:
          'En (a) falla ya la buena definición como función si $f(b) \\ne g(b)$; en (b) la buena definición sí se cumple, pero falla la continuidad.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este resultado es exactamente el que aplicás en los ejercicios de hallar parámetros $a, b$ para que una función por tramos resulte continua (como los Problemas 17 y 18 de esta práctica).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-10',
        author: 'Ignacio V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 10a, si además supiera que $f(b) = g(b)$, ¿entonces sí estaría bien definida?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: cuando $f(b) = g(b)$, las dos ramas asignan el mismo valor en $x = b$ (no hay ambigüedad) y además es continua en $[a; c]$. Por eso (a) sin esa hipótesis es falsa.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Falsa (sin f(b)=g(b) ni siquiera está bien definida); b) Falsa (está bien definida pero puede ser discontinua en b); c) Verdadera (está bien definida y es continua en [a; c]).',
      katex:
        '\\text{a) Falsa} \\quad ; \\quad \\text{b) Falsa} \\quad ; \\quad \\text{c) Verdadera}',
    },
  },
];
