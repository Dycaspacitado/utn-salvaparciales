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
