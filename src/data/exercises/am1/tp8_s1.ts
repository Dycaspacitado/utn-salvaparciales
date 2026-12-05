import { Exercise } from '@/types/exercise';

export const AM1_TP8_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: TÉRMINO GENERAL, SUBÍNDICES Y RECURRENCIA (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-01',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Término General, Términos Iniciales y Recurrencia (4 Incisos)',
    shortTitle: 'Término general y recurrencia (1a–1d)',
    shortSummary:
      'Hallar el término general de dos sucesiones alternadas, calcular los seis primeros términos desde k≥5 en un esquema par/impar y definir una sucesión por recurrencia.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Sucesiones Numéricas', 'Término General', 'Recurrencia', 'Signo Alternado'],
    statement: `1) a) Si $a_1 = 1,\\; a_2 = -1/3,\\; a_3 = 1/5,\\; a_4 = -1/7, \\dots$, hallar $a_n$
b) Si $b_1 = -1/2,\\; b_2 = 1/2,\\; b_3 = -3/8,\\; b_4 = 1/4, \\dots$, hallar $b_n$
c) Si $c_{2k} = \\frac{(-1)^k}{k},\\; c_{2k-1} = \\frac{(-1)^{k+1}}{2k}$, escribir los seis primeros términos de la sucesión si se sabe que $k \\in \\N \\land k \\ge 5$
d) Definir por recurrencia la sucesión $(1, 4, 3, 2, 1, 0, -1, -2, \\dots)$.`,
    initialData: [
      {
        label: 'Sucesión (aₙ)',
        symbol: 'a_1\\dots a_4',
        value: '1,\\;-\\frac{1}{3},\\;\\frac{1}{5},\\;-\\frac{1}{7}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Los denominadores crecen como impares $2n-1$ y el signo alterna comenzando en positivo.',
        mentionInStatement: 'a_1 = 1, a_2 = -1/3',
      },
      {
        label: 'Sucesión (bₙ)',
        symbol: 'b_1\\dots b_4',
        value: '-\\frac{1}{2},\\;\\frac{2}{4},\\;-\\frac{3}{8},\\;\\frac{4}{16}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Al amplificar $b_2=2/4$ y $b_4=4/16$ se revela el patrón $n/2^n$ con signo $(-1)^n$.',
        mentionInStatement: 'b_1 = -1/2, b_2 = 1/2',
      },
      {
        label: 'Restricción en c)',
        symbol: 'k',
        value: 'k \\in \\N,\\; k \\ge 5',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'El primer parámetro es $k=5$, generando $c_9, c_{10}$ (luego $k=6,7$ para $c_{11}, c_{12}, c_{13}, c_{14}$).',
        mentionInStatement: 'k \\ge 5',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión alternada bₙ = (-1)ⁿ · n / 2ⁿ (inciso b)',
      subtitle: 'Observá cómo oscila entre valores positivos (n par) y negativos (n impar) amortiguándose hacia 0.',
      xLabel: 'n',
      yLabel: 'bₙ',
      xRange: [0.5, 13],
      yRange: [-0.65, 0.65],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow(-1, n) * n / pow(2, n)',
        nMin: 1,
        nMax: 12,
        initialN: 10,
        limitL: 0,
      },
    },
    glossary: [
      {
        symbol: '(-1)^n,\\; (-1)^{n+1}',
        name: 'Factores de alternancia de signo',
        description: '$(-1)^n$ arranca negativo en $n=1$; $(-1)^{n+1}$ (o $(-1)^{n-1}$) arranca positivo en $n=1$.',
        value: '\\pm 1',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'a_n = f(a_{n-1})',
        name: 'Definición por recurrencia',
        description: 'Especifica uno o más términos semilla y una regla que vincula cada término con los anteriores.',
        value: '\\forall n \\ge 3',
        colorKey: 'velocity',
        status: 'Dato inicial',
      },
    ],
    strategy: {
      phenomenon:
        'Identificación de leyes cerradas (explícitas) y recursivas a partir de los primeros términos de una sucesión real.',
      referenceSystem:
        'Índices naturales $n \\in \\N = \\{1, 2, 3, \\dots\\}$.',
      roadmap:
        'Separar signo y magnitud en a) y b) → evaluar en $k=5,6,7$ respetando el orden creciente de subíndices $2k-1 < 2k$ en c) → fijar semillas $a_1, a_2$ y paso constante en d).',
    },
    sections: [
      {
        letter: 'a',
        title: 'Término general $a_n$ de $(1, -1/3, 1/5, -1/7, \\dots)$',
        questionPrompt: 'Hallar el término general aₙ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificar signo alternado y denominadores impares',
            explanation:
              'Para $n=1,2,3,4$, los signos son $+,-,+,-$, modelados por $(-1)^{n+1}$ (ya que $(-1)^{1+1}=+1$). Los denominadores son los impares $1,3,5,7$, dados por $2n-1$.',
            formulaKatex: 'a_1=\\frac{(-1)^2}{2(1)-1}=1,\\; a_2=\\frac{(-1)^3}{2(2)-1}=-\\frac{1}{3},\\; a_3=\\frac{1}{5},\\; a_4=-\\frac{1}{7}',
            resultKatex: 'a_n = \\frac{(-1)^{n+1}}{2n-1}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Término general $b_n$ de $(-1/2, 1/2, -3/8, 1/4, \\dots)$',
        questionPrompt: 'Hallar el término general bₙ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reescribir fracciones equivalentes con potencias de $2$',
            explanation:
              'Expresamos $b_2=\\frac{1}{2}=\\frac{2}{4}$ y $b_4=\\frac{1}{4}=\\frac{4}{16}$. Los numeradores son $1,2,3,4$ ($n$), los denominadores son $2,4,8,16$ ($2^n$), y los signos son $-,+,-,+$ ($\\left(-1\\right)^n$).',
            formulaKatex: 'b_1=-\\frac{1}{2^1},\\; b_2=+\\frac{2}{2^2},\\; b_3=-\\frac{3}{2^3},\\; b_4=+\\frac{4}{2^4}',
            resultKatex: 'b_n = (-1)^n \\frac{n}{2^n}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Seis primeros términos de $(c_n)$ para $k \\ge 5$',
        questionPrompt: 'Escribir los seis primeros términos para k ∈ ℕ ∧ k ≥ 5.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar los subíndices impares $2k-1$ y pares $2k$ para $k=5,6,7$',
            explanation:
              'Como $2k-1 < 2k$, para cada $k$ el término $c_{2k-1}$ precede a $c_{2k}$. Evaluamos desde $k=5$ hasta $k=7$:',
            formulaKatex: '\\begin{aligned} k=5: &\\quad c_9 = \\frac{(-1)^6}{2\\cdot 5}=\\frac{1}{10},\\quad c_{10}=\\frac{(-1)^5}{5}=-\\frac{1}{5} \\\\ k=6: &\\quad c_{11} = \\frac{(-1)^7}{2\\cdot 6}=-\\frac{1}{12},\\quad c_{12}=\\frac{(-1)^6}{6}=\\frac{1}{6} \\\\ k=7: &\\quad c_{13} = \\frac{(-1)^8}{2\\cdot 7}=\\frac{1}{14},\\quad c_{14}=\\frac{(-1)^7}{7}=-\\frac{1}{7} \\end{aligned}',
            resultKatex: '\\left\\{\\frac{1}{10},\\; -\\frac{1}{5},\\; -\\frac{1}{12},\\; \\frac{1}{6},\\; \\frac{1}{14},\\; -\\frac{1}{7}\\right\\}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Definición por recurrencia de $(1, 4, 3, 2, 1, 0, -1, -2, \\dots)$',
        questionPrompt: 'Definir la sucesión por recurrencia.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar el primer término anómalo y formular la regla para $n \\ge 3$',
            explanation:
              'Entre $a_1=1$ y $a_2=4$ hay un salto inicial, pero desde $a_2=4$ en adelante cada término se obtiene restando $1$ al anterior: $4, 3, 2, 1, 0, -1, -2, \\dots$',
            formulaKatex: '\\begin{cases} a_1 = 1 \\\\ a_2 = 4 \\\\ a_n = a_{n-1} - 1 & \\forall n \\ge 3 \\end{cases}',
            resultKatex: 'a_1=1;\\; a_2=4;\\; a_n=a_{n-1}-1\\;\\forall n\\ge 3',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Término general y recurrencia de sucesiones',
      formula: '(-1)^n \\text{ alterna } (-,+,\\dots);\\quad (-1)^{n+1} \\text{ alterna } (+,-, \\dots)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Escribir c₂ₖ antes que c₂ₖ₋₁ en el inciso c)',
        mistakeType: 'Error de ordenamiento de subíndices',
        explanation:
          'Para $k=5$, el subíndice $2k-1=9$ es menor que $2k=10$, por lo que $c_9 = 1/10$ va primero que $c_{10} = -1/5$.',
      },
      {
        title: 'No reconocer la fracción simplificada en b)',
        mistakeType: 'Falta de amplificación',
        explanation:
          'Escribir $1/2 = 2/4$ y $1/4 = 4/16$ revela inmediatamente el patrón $\\frac{n}{2^n}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Cuando te den una sucesión con denominadores aparentemente irregulares como $(2, 2, 8, 4)$, probá amplificar los términos para llevarlos a una progresión geométrica o factorial común.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-01',
        author: 'Ramiro G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿En 1a es equivalente escribir $(-1)^{n-1}/(2n-1)$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, $(-1)^{n-1}$ y $(-1)^{n+1}$ toman exactamente el mismo valor para todo entero $n$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) (-1)^(n+1)/(2n-1); b) (-1)^n n/2^n; c) {1/10, -1/5, -1/12, 1/6, 1/14, -1/7}; d) a₁=1, a₂=4, aₙ=aₙ₋₁-1 (n≥3).',
      katex: 'a_n=\\frac{(-1)^{n+1}}{2n-1},\\; b_n=(-1)^n\\frac{n}{2^n},\\; c:\\left\\{\\frac{1}{10},-\\frac{1}{5},-\\frac{1}{12},\\frac{1}{6},\\frac{1}{14},-\\frac{1}{7}\\right\\},\\; d: a_1=1,a_2=4,a_n=a_{n-1}-1\\ (n\\ge 3)',
    },
    linearResolution: {
      subtitle: 'Término general, sucesiones por paridad y definición por recurrencia',
      overviewLegend: [
        { color: 'red', label: 'Signo alternado $(-1)^n$ o $(-1)^{n+1}$' },
        { color: 'blue', label: 'Patrón lineal / subíndice impar' },
        { color: 'purple', label: 'Potencia $2^n$ / subíndice par' },
        { color: 'emerald', label: 'Fórmula final y comprobación' },
      ],
      incisos: [
        {
          letter: 'a',
          title: 'Término general $a_n$',
          statementPrompt: 'Si $a_1 = 1,\\; a_2 = -\\frac{1}{3},\\; a_3 = \\frac{1}{5},\\; a_4 = -\\frac{1}{7},\\; \\dots$, hallar $a_n$.',
          colorLegend: [
            { color: 'red', label: 'Signo alternado $(-1)^{n+1}$ ($+, -, +, -$)' },
            { color: 'blue', label: 'Denominador impar $(2n - 1)$' },
            { color: 'teal', label: 'Índice natural $n \\in \\N$' },
            { color: 'emerald', label: 'Comprobación término a término' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La sucesión y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Disponemos de los primeros cuatro términos de la sucesión $(a_n)_{n \\in \\N}$:',
                },
                {
                  kind: 'math',
                  katex: 'a_1 = 1,\\quad a_2 = -\\frac{1}{3},\\quad a_3 = \\frac{1}{5},\\quad a_4 = -\\frac{1}{7}',
                },
                {
                  kind: 'planList',
                  intro: 'Para deducir la fórmula general $a_n$, analizamos cada componente por separado:',
                  items: [
                    'Identificar el factor de signo alternado $\\cRed{(-1)^{n+1}}$ que empieza positivo en $\\cTeal{n=1}$.',
                    'Escribir $1 = \\frac{1}{1}$ para notar que el numerador vale siempre $1$.',
                    'Describir los denominadores impares $1, 3, 5, 7, \\dots$ con $\\cBlue{2n - 1}$.',
                    'Comprobar la fórmula obtenida evaluando $\\cTeal{n = 1, 2, 3, 4}$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Potencias de $(-1)$: $(-1)^k = +1$ si $k$ es par y $(-1)^k = -1$ si $k$ es impar. Por eso $\\cRed{(-1)^{n+1}}$ (o $(-1)^{n-1}$) arranca en $+1$ para $n=1$.',
                    'Sucesión de impares: Para $\\cTeal{n} = 1, 2, 3, 4, \\dots$, la expresión $\\cBlue{2\\cTeal{n} - 1}$ genera $1, 3, 5, 7, \\dots$',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Separar signo, numerador constante y denominador impar',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Signo alternado',
                },
                {
                  kind: 'prose',
                  text: 'Registramos el signo de cada término según su posición $\\cTeal{n}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{n=1} \\to \\cRed{+},\\quad \\cTeal{n=2} \\to \\cRed{-},\\quad \\cTeal{n=3} \\to \\cRed{+},\\quad \\cTeal{n=4} \\to \\cRed{-}',
                },
                {
                  kind: 'prose',
                  text: 'Si usáramos $(-1)^{\\cTeal{n}}$, en $\\cTeal{n=1}$ obtendríamos $(-1)^1 = -1$, contrario al signo $+1$ de $a_1 = 1$. Desfasando el exponente en $1$ unidad obtenemos $\\cRed{(-1)^{\\cTeal{n}+1}}$, cuyos exponentes y signos para $\\cTeal{n = 1, 2, 3, 4}$ son:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cTeal{n = 1}: &\\quad 1 + 1 = 2\\; (\\text{par}) \\implies \\cRed{(-1)^{1+1}} = (-1)^2 = \\cRed{+1} \\\\ \\cTeal{n = 2}: &\\quad 2 + 1 = 3\\; (\\text{impar}) \\implies \\cRed{(-1)^{2+1}} = (-1)^3 = \\cRed{-1} \\\\ \\cTeal{n = 3}: &\\quad 3 + 1 = 4\\; (\\text{par}) \\implies \\cRed{(-1)^{3+1}} = (-1)^4 = \\cRed{+1} \\\\ \\cTeal{n = 4}: &\\quad 4 + 1 = 5\\; (\\text{impar}) \\implies \\cRed{(-1)^{4+1}} = (-1)^5 = \\cRed{-1} \\end{aligned}',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Numerador constante $1$ y denominador impar $\\cBlue{2n-1}$',
                },
                {
                  kind: 'prose',
                  text: 'Escribimos $a_1 = 1$ como $\\frac{1}{1}$ para ver todas las fracciones con igual estructura:',
                },
                {
                  kind: 'math',
                  katex: 'a_1 = \\cRed{(+1)}\\frac{1}{\\cBlue{1}},\\quad a_2 = \\cRed{(-1)}\\frac{1}{\\cBlue{3}},\\quad a_3 = \\cRed{(+1)}\\frac{1}{\\cBlue{5}},\\quad a_4 = \\cRed{(-1)}\\frac{1}{\\cBlue{7}}',
                },
                {
                  kind: 'prose',
                  text: 'Los numeradores son siempre $1$, mientras que los denominadores impares $1, 3, 5, 7$ avanzan de a $2$ unidades a partir de $1$, por lo que responden a la expresión lineal $\\cBlue{2\\cTeal{n} - 1}$:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cTeal{n = 1}: &\\quad \\cBlue{2(1) - 1} = 2 - 1 = \\cBlue{1} \\\\ \\cTeal{n = 2}: &\\quad \\cBlue{2(2) - 1} = 4 - 1 = \\cBlue{3} \\\\ \\cTeal{n = 3}: &\\quad \\cBlue{2(3) - 1} = 6 - 1 = \\cBlue{5} \\\\ \\cTeal{n = 4}: &\\quad \\cBlue{2(4) - 1} = 8 - 1 = \\cBlue{7} \\end{aligned}',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Término general',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{a_{\\cTeal{n}} = \\frac{\\cRed{(-1)^{\\cTeal{n}+1}}}{\\cBlue{2\\cTeal{n} - 1}}} \\quad (\\cTeal{n} \\in \\N)',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Comprobación para $n = 1, 2, 3, 4$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Evaluamos los primeros cuatro términos en la fórmula hallada para verificar:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} a_{\\cTeal{1}} &= \\frac{\\cRed{(-1)^{\\cTeal{1}+1}}}{\\cBlue{2(\\cTeal{1}) - 1}} = \\frac{(-1)^2}{2 - 1} = \\frac{+1}{1} = \\cEmerald{1} \\\\ a_{\\cTeal{2}} &= \\frac{\\cRed{(-1)^{\\cTeal{2}+1}}}{\\cBlue{2(\\cTeal{2}) - 1}} = \\frac{(-1)^3}{4 - 1} = \\frac{-1}{3} = \\cEmerald{-\\frac{1}{3}} \\\\ a_{\\cTeal{3}} &= \\frac{\\cRed{(-1)^{\\cTeal{3}+1}}}{\\cBlue{2(\\cTeal{3}) - 1}} = \\frac{(-1)^4}{6 - 1} = \\frac{+1}{5} = \\cEmerald{\\frac{1}{5}} \\\\ a_{\\cTeal{4}} &= \\frac{\\cRed{(-1)^{\\cTeal{4}+1}}}{\\cBlue{2(\\cTeal{4}) - 1}} = \\frac{(-1)^5}{8 - 1} = \\frac{-1}{7} = \\cEmerald{-\\frac{1}{7}} \\end{aligned}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verificado para $n = 1, 2, 3, 4$: coincide exactamente con $(1; -1/3; 1/5; -1/7)$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso a)',
            lines: [
              {
                color: 'emerald',
                text: '$a_n = \\frac{(-1)^{n+1}}{2n - 1},\\; \\forall n \\in \\N$ (equivalentemente $\\frac{(-1)^{n-1}}{2n - 1}$).',
              },
            ],
          },
        },
        {
          letter: 'b',
          title: 'Término general $b_n$',
          statementPrompt: 'Si $b_1 = -\\frac{1}{2},\\; b_2 = \\frac{1}{2},\\; b_3 = -\\frac{3}{8},\\; b_4 = \\frac{1}{4},\\; \\dots$, hallar $b_n$.',
          colorLegend: [
            { color: 'red', label: 'Signo alternado $(-1)^n$ ($-, +, -, +$)' },
            { color: 'blue', label: 'Numerador ($n$)' },
            { color: 'purple', label: 'Denominador potencia de $2$ ($2^n$)' },
            { color: 'amber', label: 'Fracciones simplificadas ($b_2, b_4$)' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La sucesión y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Observamos los primeros cuatro términos dados para $(b_n)_{n \\in \\N}$:',
                },
                {
                  kind: 'math',
                  katex: 'b_1 = -\\frac{1}{2},\\quad b_2 = \\cAmber{\\frac{1}{2}},\\quad b_3 = -\\frac{3}{8},\\quad b_4 = \\cAmber{\\frac{1}{4}}',
                },
                {
                  kind: 'planList',
                  intro: 'Los denominadores $2, 2, 8, 4$ parecen irregulares porque $b_2$ y $b_4$ fueron simplificados. Vamos a:',
                  items: [
                    'Amplificar $\\cAmber{b_2 = \\frac{1}{2}}$ y $\\cAmber{b_4 = \\frac{1}{4}}$ para descubrir las potencias de $2$ ocultas.',
                    'Separar el signo $\\cRed{(-1)^n}$, el numerador $\\cBlue{n}$ y el denominador $\\cPurple{2^n}$.',
                    'Comprobar la fórmula sustituyendo $n = 1, 2, 3, 4$ y simplificando.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Amplificación de fracciones: $\\frac{p}{q} = \\frac{p \\cdot m}{q \\cdot m}$ ($m \\neq 0$). Permite ver el patrón antes de la simplificación.',
                    'Signo alternado desde negativo: $\\cRed{(-1)^n}$ vale $-1$ en $n=1$, $+1$ en $n=2$, $-1$ en $n=3$ y $+1$ en $n=4$.',
                    'Potencias de $2$: $\\cPurple{2^1} = 2$, $\\cPurple{2^2} = 4$, $\\cPurple{2^3} = 8$, $\\cPurple{2^4} = 16$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Amplificar $b_2$ y $b_4$ para revelar el patrón $\\cRed{(-1)^n}\\frac{\\cBlue{n}}{\\cPurple{2^n}}$',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Revertir la simplificación en los términos pares',
                },
                {
                  kind: 'prose',
                  text: 'En los índices impares $b_1 = -\\frac{1}{2}$ y $b_3 = -\\frac{3}{8}$, el numerador coincide con el índice ($1$ y $3$) y el denominador es una potencia de $2$ (con $2^1 = 2$ y $2^3 = 8$). Amplificamos $b_2$ y $b_4$ multiplicando numerador y denominador por un mismo número ($2$ en $b_2$ y $4$ en $b_4$) para que el numerador coincida con el índice:',
                },
                {
                  kind: 'math',
                  katex: 'b_2 = \\cAmber{\\frac{1}{2}} = \\frac{1 \\cdot 2}{2 \\cdot 2} = \\frac{\\cBlue{2}}{\\cPurple{4}} = \\frac{\\cBlue{2}}{\\cPurple{2^2}}, \\qquad b_4 = \\cAmber{\\frac{1}{4}} = \\frac{1 \\cdot 4}{4 \\cdot 4} = \\frac{\\cBlue{4}}{\\cPurple{16}} = \\frac{\\cBlue{4}}{\\cPurple{2^4}}',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Potencias de $2$, signos $(-1)^n$ y lectura uniforme',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos las potencias $\\cPurple{2^n}$ y los signos $\\cRed{(-1)^n}$ para $n = 1, 2, 3, 4$:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cPurple{2^1} &= 2,\\quad \\cPurple{2^2} = 2 \\cdot 2 = 4,\\quad \\cPurple{2^3} = 2 \\cdot 2 \\cdot 2 = 8,\\quad \\cPurple{2^4} = 2 \\cdot 2 \\cdot 2 \\cdot 2 = 16 \\\\ \\cRed{(-1)^1} &= -1,\\quad \\cRed{(-1)^2} = +1,\\quad \\cRed{(-1)^3} = -1,\\quad \\cRed{(-1)^4} = +1 \\end{aligned}',
                },
                {
                  kind: 'prose',
                  text: 'Al alinear las cuatro fracciones amplificadas, aparece la estructura signo $\\cdot \\frac{\\text{índice}}{2^{\\text{índice}}}$:',
                },
                {
                  kind: 'math',
                  katex: 'b_1 = \\cRed{(-1)^1}\\frac{\\cBlue{1}}{\\cPurple{2^1}},\\quad b_2 = \\cRed{(-1)^2}\\frac{\\cBlue{2}}{\\cPurple{2^2}},\\quad b_3 = \\cRed{(-1)^3}\\frac{\\cBlue{3}}{\\cPurple{2^3}},\\quad b_4 = \\cRed{(-1)^4}\\frac{\\cBlue{4}}{\\cPurple{2^4}}',
                },
                {
                  kind: 'prose',
                  text: 'Como el signo empieza negativo en $n=1$ ($-, +, -, +$), el factor de alternancia es $\\cRed{(-1)^n}$. Así resulta:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{b_n = \\cRed{(-1)^n}\\frac{\\cBlue{n}}{\\cPurple{2^n}}} \\quad (n \\in \\N)',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Comprobación para $n = 1, 2, 3, 4$ y camino inverso',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Evaluamos la fórmula para $n = 1, 2, 3, 4$ y simplificamos las fracciones pares para verificar que coincide con los datos del enunciado:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} b_1 &= \\cRed{(-1)^1}\\frac{\\cBlue{1}}{\\cPurple{2^1}} = (-1) \\cdot \\frac{1}{2} = \\cEmerald{-\\frac{1}{2}} \\\\ b_2 &= \\cRed{(-1)^2}\\frac{\\cBlue{2}}{\\cPurple{2^2}} = (+1) \\cdot \\frac{2}{4} = \\frac{2}{4} = \\frac{1 \\cdot 2}{2 \\cdot 2} = \\frac{1 \\cdot \\cancel{2}}{2 \\cdot \\cancel{2}} = \\cAmber{\\frac{1}{2}} \\\\ b_3 &= \\cRed{(-1)^3}\\frac{\\cBlue{3}}{\\cPurple{2^3}} = (-1) \\cdot \\frac{3}{8} = \\cEmerald{-\\frac{3}{8}} \\\\ b_4 &= \\cRed{(-1)^4}\\frac{\\cBlue{4}}{\\cPurple{2^4}} = (+1) \\cdot \\frac{4}{16} = \\frac{4}{16} = \\frac{1 \\cdot 4}{4 \\cdot 4} = \\frac{1 \\cdot \\cancel{4}}{4 \\cdot \\cancel{4}} = \\cAmber{\\frac{1}{4}} \\end{aligned}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verificado para $n = 1, 2, 3, 4$: tras simplificar reproduce los cuatro términos',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso b)',
            lines: [
              {
                color: 'emerald',
                text: '$b_n = (-1)^n \\frac{n}{2^n},\\; \\forall n \\in \\N$.',
              },
            ],
          },
        },
        {
          letter: 'c',
          title: 'Seis primeros términos de $(c_n)$ para $k \\ge 5$',
          statementPrompt: 'Si $c_{2k} = \\frac{(-1)^k}{k},\\; c_{2k-1} = \\frac{(-1)^{k+1}}{2k}$, escribir los seis primeros términos de la sucesión si se sabe que $k \\in \\N \\land k \\ge 5$.',
          colorLegend: [
            { color: 'blue', label: 'Subíndice impar $\\cBlue{c_{2k-1}}$ ($c_9, c_{11}, c_{13}$)' },
            { color: 'purple', label: 'Subíndice par $\\cPurple{c_{2k}}$ ($c_{10}, c_{12}, c_{14}$)' },
            { color: 'teal', label: 'Parámetro $\\cTeal{k = 5, 6, 7}$' },
            { color: 'red', label: 'Potencias $\\cRed{(-1)^{k+1}}$ y $\\cRed{(-1)^k}$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'El planteo y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'La sucesión está definida por dos reglas según si el subíndice es impar ($2k-1$) o par ($2k$), comenzando en $\\cTeal{k = 5}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{c_{2k-1} = \\frac{(-1)^{k+1}}{2k}}, \\qquad \\cPurple{c_{2k} = \\frac{(-1)^k}{k}} \\qquad (\\cTeal{k \\in \\N \\land k \\ge 5})',
                },
                {
                  kind: 'planList',
                  intro: 'Para escribir los seis primeros términos sin errores de orden ni de signo:',
                  items: [
                    'Identificar qué subíndices producen $\\cTeal{k = 5, 6, 7}$ y respetar que $\\cBlue{2k-1} < \\cPurple{2k}$.',
                    'Evaluar $\\cBlue{c_{2k-1}}$ y $\\cPurple{c_{2k}}$ para $\\cTeal{k = 5, 6, 7}$.',
                    'Ordenar los 6 términos resultantes de $c_9$ a $c_{14}$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Orden creciente de subíndices: Como $2k - 1 < 2k$, para cada $\\cTeal{k}$ aparece primero $\\cBlue{c_{2k-1}}$ y luego $\\cPurple{c_{2k}}$.',
                    'Potencias de $(-1)$: Evaluar primero el exponente $\\cRed{k+1}$ o $\\cRed{k}$ y luego decidir el signo ($+1$ si es par, $-1$ si es impar).',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Ubicar los subíndices correspondientes a $k = 5, 6, 7$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como $\\cTeal{k \\in \\N}$ y $\\cTeal{k \\ge 5}$, el primer valor válido es $\\cTeal{k = 5}$. Cada entero $\\cTeal{k}$ genera un par de términos consecutivos (un subíndice impar y el par siguiente), por lo que 3 valores consecutivos de $\\cTeal{k}$ producen exactamente los $6$ primeros términos:',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos los subíndices impares y pares para $\\cTeal{k = 5}$, $\\cTeal{6}$ y $\\cTeal{7}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{k = 5} \\implies \\cBlue{2(5) - 1} = 10 - 1 = \\cBlue{9}\\;(c_9) \\quad \\land \\quad \\cPurple{2(5)} = \\cPurple{10}\\;(c_{10}) ; \\cTeal{k = 6} \\implies \\cBlue{2(6) - 1} = 12 - 1 = \\cBlue{11}\\;(c_{11}) \\quad \\land \\quad \\cPurple{2(6)} = \\cPurple{12}\\;(c_{12}) ; \\cTeal{k = 7} \\implies \\cBlue{2(7) - 1} = 14 - 1 = \\cBlue{13}\\;(c_{13}) \\quad \\land \\quad \\cPurple{2(7)} = \\cPurple{14}\\;(c_{14})',
                },
                {
                  kind: 'callout',
                  title: '¡Atención al orden!',
                  text: 'Aunque el enunciado nombra primero a $c_{2k}$ y después a $c_{2k-1}$, en la sucesión el subíndice $9$ precede al $10$: el primer término de esta sucesión es $\\cBlue{c_9}$, no $\\cPurple{c_{10}}$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Calcular los términos correspondientes a $k = 5, 6, 7$',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Para $k = 5$ (términos $c_9$ y $c_{10}$)',
                },
                {
                  kind: 'prose',
                  text: 'Para $k = 5$, el exponente $5 + 1 = 6$ es par y el exponente $5$ es impar:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{c_{2(\\cTeal{5})-1}} = \\cBlue{c_{10-1}} = \\cBlue{c_9} = \\frac{\\cRed{(-1)^{\\cTeal{5}+1}}}{2 \\cdot \\cTeal{5}} = \\frac{\\cRed{(-1)^6}}{2 \\cdot 5} = \\frac{+1}{2 \\cdot 5} = +\\frac{1}{2 \\cdot 5} = \\frac{1}{10} = \\boxed{\\frac{1}{10}}',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{c_{2(\\cTeal{5})}} = \\cPurple{c_{10}} = \\frac{\\cRed{(-1)^{\\cTeal{5}}}}{\\cTeal{5}} = \\frac{-1}{5} = \\boxed{-\\frac{1}{5}}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Para $k = 6$ (términos $c_{11}$ y $c_{12}$)',
                },
                {
                  kind: 'prose',
                  text: 'Para $k = 6$, el exponente $6 + 1 = 7$ es impar y el exponente $6$ es par:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{c_{2(\\cTeal{6})-1}} = \\cBlue{c_{12-1}} = \\cBlue{c_{11}} = \\frac{\\cRed{(-1)^{\\cTeal{6}+1}}}{2 \\cdot \\cTeal{6}} = \\frac{\\cRed{(-1)^7}}{2 \\cdot 6} = \\frac{-1}{2 \\cdot 6} = -\\frac{1}{2 \\cdot 6} = -\\frac{1}{12} = \\boxed{-\\frac{1}{12}}',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{c_{2(\\cTeal{6})}} = \\cPurple{c_{12}} = \\frac{\\cRed{(-1)^{\\cTeal{6}}}}{\\cTeal{6}} = \\frac{+1}{6} = +\\frac{1}{6} = \\boxed{\\frac{1}{6}}',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Para $k = 7$ (términos $c_{13}$ y $c_{14}$)',
                },
                {
                  kind: 'prose',
                  text: 'Para $k = 7$, el exponente $7 + 1 = 8$ es par y el exponente $7$ es impar:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{c_{2(\\cTeal{7})-1}} = \\cBlue{c_{14-1}} = \\cBlue{c_{13}} = \\frac{\\cRed{(-1)^{\\cTeal{7}+1}}}{2 \\cdot \\cTeal{7}} = \\frac{\\cRed{(-1)^8}}{2 \\cdot 7} = \\frac{+1}{2 \\cdot 7} = +\\frac{1}{2 \\cdot 7} = \\frac{1}{14} = \\boxed{\\frac{1}{14}}',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{c_{2(\\cTeal{7})}} = \\cPurple{c_{14}} = \\frac{\\cRed{(-1)^{\\cTeal{7}}}}{\\cTeal{7}} = \\frac{-1}{7} = \\boxed{-\\frac{1}{7}}',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Ordenar los 6 términos resultantes',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Escribimos los seis términos en el orden estricto de sus subíndices $(c_9; c_{10}; c_{11}; c_{12}; c_{13}; c_{14})$:',
                },
                {
                  kind: 'math',
                  katex: '\\left(\\cBlue{\\frac{1}{10}};\\; \\cPurple{-\\frac{1}{5}};\\; \\cBlue{-\\frac{1}{12}};\\; \\cPurple{\\frac{1}{6}};\\; \\cBlue{\\frac{1}{14}};\\; \\cPurple{-\\frac{1}{7}}\\right)',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Los 6 primeros términos son $1/10;\\; -1/5;\\; -1/12;\\; 1/6;\\; 1/14;\\; -1/7$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso c)',
            lines: [
              {
                color: 'emerald',
                text: '$c_9 = \\frac{1}{10},\\; c_{10} = -\\frac{1}{5},\\; c_{11} = -\\frac{1}{12},\\; c_{12} = \\frac{1}{6},\\; c_{13} = \\frac{1}{14},\\; c_{14} = -\\frac{1}{7}$.',
              },
            ],
          },
        },
        {
          letter: 'd',
          title: 'Definición por recurrencia',
          statementPrompt: 'Definir por recurrencia la sucesión $(1;\\; 4;\\; 3;\\; 2;\\; 1;\\; 0;\\; -1;\\; -2;\\; \\dots)$.',
          colorLegend: [
            { color: 'amber', label: 'Primer término aislado $a_1 = 1$' },
            { color: 'blue', label: 'Arranque del tramo regular $a_2 = 4$' },
            { color: 'purple', label: 'Paso constante $(-1)$ desde $n \\ge 3$' },
            { color: 'emerald', label: 'Comprobación hasta $a_8 = -2$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La sucesión y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Queremos describir mediante una relación de recurrencia la sucesión cuyos ocho primeros términos son:',
                },
                {
                  kind: 'math',
                  katex: '\\cAmber{a_1 = 1},\\; \\cBlue{a_2 = 4},\\; a_3 = 3,\\; a_4 = 2,\\; a_5 = 1,\\; a_6 = 0,\\; a_7 = -1,\\; a_8 = -2,\\; \\dots',
                },
                {
                  kind: 'planList',
                  intro: 'Para formular correctamente la recurrencia:',
                  items: [
                    'Calcular la variación entre términos consecutivos para ver dónde empieza la regularidad.',
                    'Separar $\\cAmber{a_1 = 1}$ y fijar $\\cBlue{a_2 = 4}$ como punto de partida del tramo que decrece de a $1$.',
                    'Escribir la regla $a_n = a_{n-1} \\cPurple{- 1}$ para $n \\ge 3$ y comprobar todos los términos hasta $a_8 = -2$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Definición por recurrencia: Consta de uno o más valores iniciales (semillas) y de una fórmula que expresa $a_n$ en función de términos anteriores a partir de un índice $n_0$.',
                    'Progresión de paso constante: Si $a_n - a_{n-1} = -1$ desde $n \\ge 3$, entonces $a_n = a_{n-1} - 1$ para todo $n \\ge 3$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Detectar el cambio de comportamiento en $n \\ge 2$ y armar la recurrencia',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Comparar cada término con el anterior',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos la diferencia $a_n - a_{n-1}$ entre términos consecutivos:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cBlue{a_2} - \\cAmber{a_1} &= \\cBlue{4} - \\cAmber{1} = +3 \\quad \\text{(salto inicial)} \\\\ a_3 - \\cBlue{a_2} &= 3 - \\cBlue{4} = \\cPurple{-1} \\\\ a_4 - a_3 &= 2 - 3 = \\cPurple{-1} \\\\ a_5 - a_4 &= 1 - 2 = \\cPurple{-1} \\\\ a_6 - a_5 &= 0 - 1 = \\cPurple{-1} \\\\ a_7 - a_6 &= -1 - 0 = \\cPurple{-1} \\\\ a_8 - a_7 &= -2 - (-1) = -2 + 1 = \\cPurple{-1} \\end{aligned}',
                },
                {
                  kind: 'prose',
                  text: 'Tras $\\cAmber{a_1 = 1}$, a partir de $n \\ge 2$ la sucesión arranca en $\\cBlue{a_2 = 4}$ y baja $1$ unidad en cada paso. Como la regla de restar $1$ recién rige desde $n = 3$, fijamos $\\cAmber{a_1 = 1}$ y $\\cBlue{a_2 = 4}$ como condiciones iniciales:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\begin{cases} \\cAmber{a_1 = 1} \\\\ \\cBlue{a_2 = 4} \\\\ a_n = a_{n-1} \\cPurple{- 1} & \\forall n \\in \\N,\\; n \\ge 3 \\end{cases}}',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué necesitamos dos semillas ($a_1$ y $a_2$)?',
                  text: 'Si solo fijáramos $\\cAmber{a_1 = 1}$ y aplicáramos $a_n = a_{n-1} - 1$ desde $n = 2$, obtendríamos un valor distinto de $\\cBlue{4}$:',
                  katex: 'a_2 = 1 - 1 = 0 \\neq \\cBlue{4}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Comprobación término a término hasta $a_8 = -2$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Verificamos los ocho primeros términos a partir de la recurrencia:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cAmber{a_1} &= \\cEmerald{1} \\quad \\text{(dato base)} \\\\ \\cBlue{a_2} &= \\cEmerald{4} \\quad \\text{(dato base para } n \\ge 2\\text{)} \\\\ a_3 &= \\cBlue{a_2} \\cPurple{- 1} = 4 - 1 = \\cEmerald{3} \\\\ a_4 &= a_3 \\cPurple{- 1} = 3 - 1 = \\cEmerald{2} \\\\ a_5 &= a_4 \\cPurple{- 1} = 2 - 1 = \\cEmerald{1} \\\\ a_6 &= a_5 \\cPurple{- 1} = 1 - 1 = \\cEmerald{0} \\\\ a_7 &= a_6 \\cPurple{- 1} = 0 - 1 = \\cEmerald{-1} \\\\ a_8 &= a_7 \\cPurple{- 1} = -1 - 1 = \\cEmerald{-2} \\end{aligned}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verificado hasta $a_8 = -2$: reproduce la sucesión $(1; 4; 3; 2; 1; 0; -1; -2; \\dots)$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso d)',
            lines: [
              {
                color: 'emerald',
                text: '$a_1 = 1,\\; a_2 = 4,\\; a_n = a_{n-1} - 1\\; (\\forall n \\in \\N,\\; n \\ge 3)$.',
              },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Resumen de respuestas · Problema 1',
        lines: [
          {
            color: 'blue',
            text: 'a) $a_n = \\frac{(-1)^{n+1}}{2n - 1}\\; (n \\in \\N)$.',
          },
          {
            color: 'purple',
            text: 'b) $b_n = (-1)^n \\frac{n}{2^n}\\; (n \\in \\N)$.',
          },
          {
            color: 'teal',
            text: 'c) $\\left(\\frac{1}{10};\\; -\\frac{1}{5};\\; -\\frac{1}{12};\\; \\frac{1}{6};\\; \\frac{1}{14};\\; -\\frac{1}{7}\\right)$.',
          },
          {
            color: 'emerald',
            text: 'd) $a_1 = 1,\\; a_2 = 4,\\; a_n = a_{n-1} - 1\\; (\\forall n \\in \\N,\\; n \\ge 3)$.',
          },
        ],
      },
    },
  },

  // =========================================================================
  // PROBLEMA 2: TABLA, GRÁFICO Y NOCIÓN DE ENTORNO DE LÍMITE (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-02',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Tabla Numérica, Límite Intuitivo y Cotas ε (4 Incisos)',
    shortTitle: 'Tabla y entorno ε en sucesión (2a–2d)',
    shortSummary:
      'Completar la tabla para aₙ = 2 + (-1)ⁿ/n (n=1..10), inferir su límite 2 y determinar desde qué índice |aₙ - 2| < 1/4 y < 0,1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Límite de Sucesiones', 'Tabla de Valores', 'Distancia al Límite', 'Entorno'],
    statement: `Dada la sucesión de término general $a_n = 2 + \\frac{(-1)^n}{n},\\; n \\in \\N$:
a) Completar el cuadro para $n=1,2,\\dots,10$ ($a_n$ y $|a_n-2|$) y representar gráficamente
b) De acuerdo con lo que se puede observar en la tabla ¿cuánto vale $\\lim_{n\\to\\infty} a_n$?
c) ¿A partir de qué término se cumple que $|a_n - 2| < \\frac{1}{4}$?
d) ¿Para qué valores de $n$ se cumple que la distancia entre $a_n$ y $2$ es inferior a $0{,}1$?`,
    initialData: [
      {
        label: 'Término general',
        symbol: 'a_n',
        value: '2 + \\frac{(-1)^n}{n}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'La desviación respecto de $2$ vale exactamente $|a_n-2|=\\frac{1}{n}$.',
        mentionInStatement: 'a_n = 2 + \\frac{(-1)^n}{n}',
      },
      {
        label: 'Tolerancia inciso c)',
        symbol: '\\varepsilon_c',
        value: '\\frac{1}{4}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Equivale a exigir $\\frac{1}{n} < \\frac{1}{4}$, es decir $n > 4$.',
        mentionInStatement: '|a_n - 2| < \\frac{1}{4}',
      },
      {
        label: 'Tolerancia inciso d)',
        symbol: '\\varepsilon_d',
        value: '0{,}1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Equivale a exigir $\\frac{1}{n} < \\frac{1}{10}$, es decir $n > 10$.',
        mentionInStatement: 'inferior a 0,1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Convergencia oscilante de aₙ = 2 + (-1)ⁿ / n hacia L = 2',
      subtitle: 'Los puntos alternan arriba y abajo de la recta verde y = 2, ingresando en la banda de radio 0,1 desde n = 11.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 16],
      yRange: [0.8, 2.7],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '2 + pow(-1, n) / n',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 2,
      },
    },
    glossary: [
      {
        symbol: '|a_n - L| < \\varepsilon',
        name: 'Distancia al límite menor que ε',
        description: 'Condición métrica que expresa que el término $a_n$ pertenece al entorno $(L-\\varepsilon; L+\\varepsilon)$.',
        value: '\\frac{1}{n} < \\varepsilon',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Acercamiento oscilante de una sucesión a su límite $L=2$ y vínculo cuantitativo entre el radio $\\varepsilon$ del entorno y el umbral natural $n_0$.',
      referenceSystem:
        'Recta real centrada en $L=2$ y valores discretos $n \\in \\N$.',
      roadmap:
        'Calcular $a_n$ y $|a_n-2|=1/n$ para $n=1\\dots 10$ → identificar tendencia hacia $2$ → resolver $1/n < 1/4$ y $1/n < 1/10$ en $\\N$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Cuadro de valores para $n=1\\dots 10$ y representación gráfica',
        questionPrompt: 'Completar el cuadro de aₙ y |aₙ - 2| y graficar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar $a_n = 2 + \\frac{(-1)^n}{n}$ y $|a_n-2|=\\frac{1}{n}$',
            explanation:
              'Los términos pares se ubican por encima de $2$ y los impares por debajo, mientras que la distancia al límite $|a_n-2|=\\frac{1}{n}$ decrece monótonamente hacia $0$:',
            formulaKatex: '\\begin{array}{c|cccccccccc} n & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\\\ \\hline a_n & 1 & \\frac{5}{2} & \\frac{5}{3} & \\frac{9}{4} & \\frac{9}{5} & \\frac{13}{6} & \\frac{13}{7} & \\frac{17}{8} & \\frac{17}{9} & \\frac{21}{10} \\\\ |a_n-2| & 1 & \\frac{1}{2} & \\frac{1}{3} & \\frac{1}{4} & \\frac{1}{5} & \\frac{1}{6} & \\frac{1}{7} & \\frac{1}{8} & \\frac{1}{9} & \\frac{1}{10} \\end{array}',
            resultKatex: '\\text{Los puntos oscilan amortiguándose hacia } y=2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Valor de $\\lim_{n\\to\\infty} a_n$',
        questionPrompt: 'Indicar cuánto vale lim aₙ según la tabla.',
        steps: [
          {
            stepNumber: 1,
            title: 'Concluir el límite desde la tendencia de $|a_n-2|$',
            explanation:
              'En la fila $|a_n-2|=\\frac{1}{n}$ la distancia a $2$ se hace cada vez más pequeña ($1, 1/2, \\dots, 1/10 \\to 0$), por lo que $a_n$ converge a $2$:',
            formulaKatex: '\\lim_{n\\to\\infty}\\left(2 + \\frac{(-1)^n}{n}\\right) = 2 + 0',
            resultKatex: '2',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Términos que cumplen $|a_n - 2| < \\frac{1}{4}$',
        questionPrompt: '¿A partir de qué término se cumple |aₙ - 2| < 1/4?',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver la desigualdad estricta en $\\N$',
            explanation:
              'Como la desigualdad es estricta ($<$), el término $n=4$ da igualdad $|a_4-2|=1/4$ y no sirve; recién a partir del quinto término ($n\\ge 5$) se cumple estrictamente:',
            formulaKatex: '\\left|2 + \\frac{(-1)^n}{n} - 2\\right| = \\frac{1}{n} < \\frac{1}{4} \\iff n > 4',
            resultKatex: 'n \\ge 5\\ (\\text{a partir de } a_5)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Valores de $n$ con $|a_n - 2| < 0{,}1$',
        questionPrompt: '¿Para qué valores de n se cumple |aₙ - 2| < 0,1?',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver $\\frac{1}{n} < \\frac{1}{10}$ en $\\N$',
            explanation:
              'En $n=10$ la distancia es exactamente $0{,}1$, por lo que la condición estricta inferior a $0{,}1$ se verifica desde el término $11$ en adelante:',
            formulaKatex: '\\frac{1}{n} < 0{,}1 = \\frac{1}{10} \\iff n > 10',
            resultKatex: 'n \\ge 11',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición métrica de convergencia de sucesiones',
      formula: '\\lim_{n\\to\\infty} a_n = L \\iff \\forall\\varepsilon>0,\\; \\exists n_0\\in\\N : n\\ge n_0 \\implies |a_n-L|<\\varepsilon',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Incluir n = 4 en c) o n = 10 en d) por desigualdad estricta',
        mistakeType: 'Error de borde < vs ≤',
        explanation:
          'En $n=4$ vale $|a_4-2|=1/4$ (no es $<1/4$), y en $n=10$ vale $|a_{10}-2|=0{,}1$ (no es $<0{,}1$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este ejercicio construye la intuición del $n_0(\\varepsilon)$: achicar $\\varepsilon$ de $0{,}25$ a $0{,}1$ simplemente empuja el umbral de $n_0=5$ a $n_0=11$, dejando siempre finitos términos afuera.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-02',
        author: 'Camila P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo se grafica una sucesión en el plano $(n, a_n)$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Se marcan únicamente puntos aislados $(n, a_n)$ para $n\\in\\N$, sin unirlos con una curva continua.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Tabla completa para n=1..10; b) 2; c) n ≥ 5; d) n ≥ 11.',
      katex: '\\text{b) } 2 \\quad ; \\quad \\text{c) } n \\ge 5 \\quad ; \\quad \\text{d) } n \\ge 11',
    },
  },

  // =========================================================================
  // PROBLEMA 3: TÉRMINOS EN EL INTERVALO (0,9; 1,1) (SIN INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-03',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Acotación en el Entorno (0,9; 1,1) desde n = 11',
    shortTitle: 'Términos en (0,9; 1,1) (P3)',
    shortSummary:
      'Demostrar analíticamente que todos los términos de ((n+1)/n), excepto los diez primeros, pertenecen al intervalo abierto (0,9; 1,1).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Sucesiones Numéricas', 'Entorno', 'Desigualdades'],
    statement:
      'Demostrar que todos los términos de la sucesión $\\left(\\frac{n+1}{n}\\right)_{n\\in\\N}$, salvo los diez primeros, están contenidos en el intervalo $(0{,}9; 1{,}1)$.',
    initialData: [
      {
        label: 'Término general',
        symbol: 'a_n',
        value: '\\frac{n+1}{n} = 1 + \\frac{1}{n}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Separar la parte entera $1$ deja explícita la distancia $1/n$ respecto del centro del intervalo.',
        mentionInStatement: '\\left(\\frac{n+1}{n}\\right)_{n\\in\\N}',
      },
      {
        label: 'Intervalo abierto',
        symbol: 'E(1; 0{,}1)',
        value: '(0{,}9; 1{,}1)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Es el entorno centrado en $1$ de radio $\\varepsilon = 0{,}1 = \\frac{1}{10}$.',
        mentionInStatement: '(0,9; 1,1)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión aₙ = (n+1)/n entrando al intervalo (0,9; 1,1) en n = 11',
      subtitle: 'Para n = 1..10 vale aₙ ≥ 1,1 (fuera del intervalo abierto); desde n = 11 todo término cumple 1 < aₙ < 1,1.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 18],
      yRange: [0.8, 2.1],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '(n + 1) / n',
        nMin: 1,
        nMax: 16,
        initialN: 15,
        limitL: 1,
      },
    },
    glossary: [
      {
        symbol: 'a_n \\in (0{,}9; 1{,}1)',
        name: 'Pertenencia al entorno abierto',
        description: 'Equivale a $0{,}9 < a_n < 1{,}1$, es decir $|a_n - 1| < 0{,}1$.',
        value: '|a_n - 1| < 0{,}1',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Caracterización exacta de los términos de una sucesión que quedan fuera de un entorno abierto del límite.',
      referenceSystem:
        'Entorno $E(1; 0{,}1)$ para $n \\in \\N$.',
      roadmap:
        'Reescribir $a_n = 1 + 1/n$ → plantear $0{,}9 < 1 + 1/n < 1{,}1$ → demostrar equivalencia con $n > 10$ y verificar $n=10$.',
    },
    sections: [
      {
        letter: '',
        title: 'Demostración de pertenencia a $(0{,}9; 1{,}1)$ para $n \\ge 11$',
        questionPrompt: 'Probar que aₙ ∈ (0,9; 1,1) si y solo si n ≥ 11.',
        steps: [
          {
            stepNumber: 1,
            title: 'Traducir la pertenencia al intervalo a una desigualdad sobre $n$',
            explanation:
              'Como $a_n = \\frac{n+1}{n} = 1 + \\frac{1}{n} > 1 > 0{,}9$ para todo $n\\in\\N$, la cota inferior $a_n > 0{,}9$ se cumple siempre. Solo resta exigir $a_n < 1{,}1$:',
            formulaKatex: '1 + \\frac{1}{n} < 1{,}1 \\iff \\frac{1}{n} < \\frac{1}{10} \\iff n > 10',
            resultKatex: 'a_n \\in (0{,}9; 1{,}1) \\iff n \\ge 11',
          },
          {
            stepNumber: 2,
            title: 'Verificar los diez primeros términos ($1 \\le n \\le 10$)',
            explanation:
              'Para $1 \\le n \\le 10$ resulta $\\frac{1}{n} \\ge \\frac{1}{10} = 0{,}1$, por lo que $a_n \\ge 1{,}1$ (incluso $a_{10}=1{,}1$ queda excluido porque el intervalo $(0{,}9; 1{,}1)$ es abierto). Así, exactamente los diez primeros términos quedan fuera y todos los posteriores pertenecen.',
            formulaKatex: 'a_{10} = \\frac{11}{10} = 1{,}1 \\notin (0{,}9; 1{,}1), \\qquad \\forall n\\ge 11:\\ 1 < a_n < 1{,}1',
            resultKatex: 'a_n \\in (0{,}9; 1{,}1)\\; \\forall n \\ge 11',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Caracterización de entorno abierto',
      formula: 'x \\in (L-\\varepsilon; L+\\varepsilon) \\iff |x-L| < \\varepsilon',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Dejar pasar n = 10 dentro del intervalo',
        mistakeType: 'Confusión abierto vs cerrado',
        explanation:
          '$a_{10}=1{,}1$ es extremo del intervalo abierto $(0{,}9; 1{,}1)$ y por lo tanto NO pertenece a él; los diez primeros ($a_1\\dots a_{10}$) quedan fuera.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Descomponer $\\frac{n+1}{n}=1+\\frac{1}{n}$ antes de operar simplifica las cuentas y muestra al instante el centro $1$ del entorno.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-03',
        author: 'Lucas E.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Hace falta chequear $0{,}9 < a_n$ si ya sé que $1/n > 0$?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Conviene escribir explícitamente en un renglón que $a_n = 1 + 1/n > 1 > 0{,}9\\;\\forall n\\in\\N$ para justificar por qué solo falta acotar por arriba.',
            votes: 10,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Para n ≥ 11 se cumple 0,9 < 1 < (n+1)/n < 1,1, mientras que para 1 ≤ n ≤ 10 resulta (n+1)/n ≥ 1,1.',
      katex: '\\frac{n+1}{n} \\in (0{,}9; 1{,}1) \\iff n \\ge 11',
    },
  },

  // =========================================================================
  // PROBLEMA 4: LÍMITES Y VERIFICACIÓN FORMAL POR DEFINICIÓN ε-n₀ (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-04',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Cálculo de Límites y Verificación por Definición ε–n₀ (4 Incisos)',
    shortTitle: 'Límites por definición ε-n₀ (4a–4d)',
    shortSummary:
      'Calcular los límites de cuatro sucesiones racionales (con módulo en b) y demostrar cada resultado exhibiendo n₀(ε) por definición formal.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 8)',
    difficulty: 'Típico de Parcial',
    tags: ['Definición de Límite', 'Épsilon-N₀', 'Sucesiones Racionales', 'Demostración Formal'],
    statement: `Calcular los límites de las sucesiones y verifique por definición sus resultados, si los términos generales son:
a) $\\left(\\frac{1}{n^2}\\right)$
b) $\\left(\\frac{|n-9|}{2n+5}\\right)$
c) $\\left(\\frac{n^2-1}{n^2+3}\\right)$
d) $\\left(\\frac{n^2+1+n}{3n^2+5n+1}\\right)$`,
    initialData: [
      {
        label: 'Definición formal',
        symbol: 'n_0(\\varepsilon)',
        value: 'n\\ge n_0 \\implies |a_n-L|<\\varepsilon',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Para verificar por definición se debe acotar $|a_n-L|$ superiormente hasta despejar un entero $n_0(\\varepsilon)$.',
        mentionInStatement: 'verifique por definición',
      },
      {
        label: 'Módulo en b)',
        symbol: '|n-9|',
        value: 'n-9\\quad (n\\ge 9)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Tomando $n\\ge 9$ se elimina el valor absoluto y se acota fácilmente el cociente.',
        mentionInStatement: '|n-9|',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión b) aₙ = |n - 9| / (2n + 5) convergiendo a L = 1/2',
      subtitle: 'Rebota en n = 9 donde a₉ = 0 y luego crece monótonamente hacia la asíntota horizontal L = 0,5.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 22],
      yRange: [-0.05, 0.7],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'abs(n - 9) / (2*n + 5)',
        nMin: 1,
        nMax: 20,
        initialN: 18,
        limitL: 0.5,
      },
    },
    glossary: [
      {
        symbol: '[x] + 1',
        name: 'Elección constructiva de n₀',
        description: 'Parte entera más $1$ (o $\\max$ entre varios umbrales) para garantizar que $n_0 \\in \\N$ supere estrictamente la cota real.',
        value: 'n_0 \\in \\N',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Verificación rigurosa $\\varepsilon$-$n_0$ de límites racionales de sucesiones mediante acotación limpia de $|a_n - L|$.',
      referenceSystem:
        'Para todo $\\varepsilon > 0$ dado, búsqueda de $n_0 \\in \\N$ en función de $\\varepsilon$.',
      roadmap:
        'Hallar primero el candidato $L$ dividiendo por la mayor potencia de $n$ → simplificar $|a_n - L|$ → acotar el numerador y achicar el denominador a una potencia pura de $n$ para despejar $n_0(\\varepsilon)$.',
    },
    sections: [
      {
        letter: 'a',
        title: '$a_n = \\frac{1}{n^2}$',
        questionPrompt: 'Calcular el límite de (1/n²) y verificar por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular el límite y construir $n_0(\\varepsilon)$',
            explanation:
              'Como $n^2\\to+\\infty$, $\\lim_{n\\to\\infty}\\frac{1}{n^2}=0$. Sea $\\varepsilon>0$ cualquiera; imponemos $|a_n-0|<\\varepsilon$:',
            formulaKatex: '\\left|\\frac{1}{n^2}-0\\right| = \\frac{1}{n^2} < \\varepsilon \\iff n^2 > \\frac{1}{\\varepsilon} \\iff n > \\frac{1}{\\sqrt{\\varepsilon}}',
            resultKatex: 'L = 0,\\quad n_0 = \\left[\\frac{1}{\\sqrt{\\varepsilon}}\\right] + 1',
          },
        ],
      },
      {
        letter: 'b',
        title: '$a_n = \\frac{|n-9|}{2n+5}$',
        questionPrompt: 'Calcular el límite de (|n-9|/(2n+5)) y verificar por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Hallar el límite $L=1/2$ y abrir el módulo para $n\\ge 9$',
            explanation:
              'Para $n\\ge 9$ vale $|n-9|=n-9$, luego $\\lim_{n\\to\\infty}\\frac{n-9}{2n+5}=\\lim_{n\\to\\infty}\\frac{1-9/n}{2+5/n}=\\frac{1}{2}$. Sea $\\varepsilon>0$; restringiendo a $n\\ge 9$ calculamos y acotamos la distancia:',
            formulaKatex: '\\left|\\frac{n-9}{2n+5}-\\frac{1}{2}\\right| = \\left|\\frac{2n-18-2n-5}{2(2n+5)}\\right| = \\frac{23}{2(2n+5)} < \\frac{23}{4n}',
            resultKatex: '\\frac{23}{4n}<\\varepsilon \\iff n > \\frac{23}{4\\varepsilon}',
          },
          {
            stepNumber: 2,
            title: 'Fijar $n_0$ garantizando ambas condiciones',
            explanation:
              'Tomando $n_0 = \\max\\left(9,\\; \\left[\\frac{23}{4\\varepsilon}\\right]+1\\right)$, para todo $n\\ge n_0$ vale $|n-9|=n-9$ y $|a_n-1/2| < \\frac{23}{4n} < \\varepsilon$.',
            formulaKatex: 'n \\ge n_0 = \\max\\left(9,\\; \\left[\\frac{23}{4\\varepsilon}\\right]+1\\right) \\implies |a_n - \\frac{1}{2}| < \\varepsilon',
            resultKatex: 'L = \\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'c',
        title: '$a_n = \\frac{n^2-1}{n^2+3}$',
        questionPrompt: 'Calcular el límite de ((n²-1)/(n²+3)) y verificar por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $L=1$ y acotar $|a_n-1|$',
            explanation:
              'Dividiendo por $n^2$ resulta $\\lim_{n\\to\\infty}\\frac{1-1/n^2}{1+3/n^2}=1$. Para $\\varepsilon>0$ cualquiera:',
            formulaKatex: '\\left|\\frac{n^2-1}{n^2+3}-1\\right| = \\frac{4}{n^2+3} < \\frac{4}{n^2} < \\varepsilon \\iff n > \\frac{2}{\\sqrt{\\varepsilon}}',
            resultKatex: 'L = 1,\\quad n_0 = \\left[\\frac{2}{\\sqrt{\\varepsilon}}\\right]+1',
          },
        ],
      },
      {
        letter: 'd',
        title: '$a_n = \\frac{n^2+1+n}{3n^2+5n+1}$',
        questionPrompt: 'Calcular el límite de ((n²+1+n)/(3n²+5n+1)) y verificar por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $L=1/3$ y acotar $|a_n-1/3|$ para $n\\ge 1$',
            explanation:
              'Dividiendo por $n^2$ resulta $L=\\frac{1}{3}$. Sea $\\varepsilon>0$; como $n\\ge 1$, $|2-2n|=2(n-1)<2n$ y $3(3n^2+5n+1)>9n^2$, por lo que:',
            formulaKatex: '\\left|\\frac{n^2+n+1}{3n^2+5n+1}-\\frac{1}{3}\\right| = \\frac{2(n-1)}{3(3n^2+5n+1)} < \\frac{2n}{9n^2} = \\frac{2}{9n} < \\varepsilon \\iff n > \\frac{2}{9\\varepsilon}',
            resultKatex: 'L = \\frac{1}{3},\\quad n_0 = \\left[\\frac{2}{9\\varepsilon}\\right]+1',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cota práctica en demostraciones ε–n₀',
      formula: '0 \\le |a_n - L| \\le g(n) < \\varepsilon \\implies |a_n - L| < \\varepsilon',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar exigir n ≥ 9 al abrir el módulo en el inciso b)',
        mistakeType: 'Pérdida de validez para ε grande',
        explanation:
          'Si $\\varepsilon$ es grande (por ejemplo $\\varepsilon=5$), $\\frac{23}{4\\varepsilon}$ da menor que $9$; el $\\max(9, \\dots)$ asegura que $|n-9|=n-9$ sea válido siempre.',
      },
      {
        title: 'Agrandar el denominador en lugar de achicarlo al acotar fracciones',
        mistakeType: 'Desigualdad invertida',
        explanation:
          'Para acotar $\\frac{4}{n^2+3}$ por arriba, hay que ACHICAR el denominador positivo: $\\frac{4}{n^2+3} < \\frac{4}{n^2}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En demostraciones por definición no es obligatorio hallar el $n_0$ mínimo posible: cualquier cota superior simple del tipo $\\frac{C}{n} < \\varepsilon$ que te permita despejar $n_0(\\varepsilon)$ de forma limpia es 100% válida.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-04',
        author: 'Diego F.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿En el inciso d) está bien acotar $2(n-1) < 2n$ para cancelar con $n^2$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Perfecto: como $n\\ge 1$, el numerador es $2(n-1)\\ge 0$, menor estricto que $2n$, y el denominador $3(3n^2+5n+1)>9n^2$, así que la cota $\\frac{2}{9n}$ es estricta y directa.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 0; b) 1/2; c) 1; d) 1/3 (todos verificados con su n₀(ε) explícito).',
      katex: '\\text{a) } 0 \\quad ; \\quad \\text{b) } \\frac{1}{2} \\quad ; \\quad \\text{c) } 1 \\quad ; \\quad \\text{d) } \\frac{1}{3}',
    },
  },

  // =========================================================================
  // PROBLEMA 5: LÍMITES CON RAÍZ n-ÉSIMA DE n = 1 (2 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-05',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Límites de Radicales con Índices Lineales (2 Incisos)',
    shortTitle: 'Uso de lim ⁿ√n = 1 (5a–5b)',
    shortSummary:
      'Calcular límites de (2n+1)^(5/(2n+1)) y (n+n²)^(1/(2n+1)) aplicando lim ⁿ√n = 1 y el Teorema de Intercalación.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Raíz n-ésima', 'Teorema de Intercalación', 'Subsucesiones', 'Apéndice II'],
    statement: `Sabiendo que $\\lim_{n\\to\\infty}\\sqrt[n]{n}=1$ (NOTA: ver demostración en el apéndice), calcular:
a) $\\lim_{n\\to\\infty} \\sqrt[2n+1]{(2n+1)^5}$
b) $\\lim_{n\\to\\infty} \\sqrt[2n+1]{n+n^2}$`,
    initialData: [
      {
        label: 'Límite de referencia',
        symbol: '\\lim \\sqrt[n]{n}',
        value: '1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Toda subsucesión de $\\sqrt[m]{m}$ con $m\\to+\\infty$ también tiende a $1$.',
        mentionInStatement: '\\lim_{n\\to\\infty}\\sqrt[n]{n}=1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Convergencia de bₙ = (n + n²)^(1/(2n+1)) hacia L = 1',
      subtitle: 'Crece ligeramente al inicio y luego desciende suavemente hacia 1 encerrada entre 1 y 2^(1/(2n+1))·(ⁿ√n)².',
      xLabel: 'n',
      yLabel: 'bₙ',
      xRange: [0.5, 22],
      yRange: [0.8, 1.5],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow(n + n*n, 1 / (2*n + 1))',
        nMin: 1,
        nMax: 20,
        initialN: 15,
        limitL: 1,
      },
    },
    glossary: [
      {
        symbol: '\\sqrt[n]{n} \\to 1',
        name: 'Límite fundamental radical',
        description: 'Demostrado en el Apéndice II mediante Binomio de Newton y Teorema de Intercalación.',
        value: '1',
        colorKey: 'distance',
        status: 'Constante física',
      },
    ],
    strategy: {
      phenomenon:
        'Resolución de indeterminaciones del tipo $\\infty^0$ reduciéndolas a $\\lim_{m\\to\\infty} \\sqrt[m]{m}=1$ mediante subsucesiones e intercalación.',
      referenceSystem:
        'Propiedad del límite de subsucesiones y desigualdades para $n \\ge 1$.',
      roadmap:
        'En a), identificar $m=2n+1\\to\\infty$ y aplicar continuidad de $(\\cdot)^5$ → en b), acotar $n < n+n^2 \\le 2n^2$ y aplicar intercalación.',
    },
    sections: [
      {
        letter: 'a',
        title: '$\\lim_{n\\to\\infty} \\sqrt[2n+1]{(2n+1)^5}$',
        questionPrompt: 'Calcular lim ²ⁿ⁺¹√((2n+1)⁵).',
        steps: [
          {
            stepNumber: 1,
            title: 'Extraer el exponente $5$ y usar subsucesión $m=2n+1$',
            explanation:
              'Reescribimos $\\sqrt[2n+1]{(2n+1)^5} = \\left(\\sqrt[2n+1]{2n+1}\\right)^5$. Como $m=2n+1$ es estrictamente creciente y tiende a $+\\infty$, $(\\sqrt[2n+1]{2n+1})$ es una subsucesión de $(\\sqrt[m]{m})$, por lo que converge a $1$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\left(\\sqrt[2n+1]{2n+1}\\right)^5 = \\left(\\lim_{m\\to\\infty}\\sqrt[m]{m}\\right)^5 = 1^5',
            resultKatex: '1',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\lim_{n\\to\\infty} \\sqrt[2n+1]{n+n^2}$',
        questionPrompt: 'Calcular lim ²ⁿ⁺¹√(n + n²).',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar entre potencias de $n$ y aplicar Teorema de Intercalación',
            theoremName: 'Teorema de Intercalación (Sándwich)',
            hypotheses: [
              {
                label: 'Desigualdad válida $\\forall n\\ge 1$',
                conditionKatex: '1 < n + n^2 \\le 2n^2',
                verified: true,
                justification: 'Como $n\\ge 1$, es $n\\le n^2$, luego $n+n^2 \\le n^2+n^2 = 2n^2$ y $n+n^2\\ge 2 > 1$.',
              },
              {
                label: 'Límites coincidentes en ambos extremos',
                conditionKatex: '\\lim 1 = 1 = \\lim \\sqrt[2n+1]{2}\\left(\\sqrt[2n+1]{n}\\right)^2',
                verified: true,
                justification: 'Como $2n+1 > n$, vale $1 \\le \\sqrt[2n+1]{n} \\le \\sqrt[n]{n} \\to 1$, y además $2^{1/(2n+1)} \\to 2^0 = 1$.',
              },
            ],
            explanation:
              'Tomando raíz $(2n+1)$-ésima en la cadena de desigualdades:',
            formulaKatex: '1 \\le \\sqrt[2n+1]{n+n^2} \\le \\sqrt[2n+1]{2n^2} = 2^{\\frac{1}{2n+1}}\\cdot \\left(\\sqrt[2n+1]{n}\\right)^2 \\longrightarrow 1\\cdot 1^2 = 1',
            resultKatex: '1',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límite fundamental n-ésimo (Apéndice II)',
      formula: '\\lim_{n\\to\\infty} \\sqrt[n]{n} = 1, \\qquad \\lim_{n\\to\\infty} \\sqrt[n]{c} = 1\\ (c>0)',
      canonDoc: 'Guía de TP AM I — Segunda Parte (Apéndices Oficiales UTN FRBA)',
      canonPage: 'Páginas 26–29 de 37 (Apéndice)',
    },
    examTraps: [
      {
        title: 'Evaluar ∞⁰ directamente como 1 sin justificación',
        mistakeType: 'Indeterminación ∞⁰ tratada como identidad',
        explanation:
          '$\\infty^0$ es una forma indeterminada (por ejemplo $(e^n)^{1/n}=e\\ne 1$); siempre debe reducirse a $\\sqrt[n]{n}\\to 1$ o intercalación.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para raíces de sumas de potencias como $n+n^2$, nunca separes la raíz sobre la suma; acotá siempre por el término dominante: $n^2 < n+n^2 \\le 2n^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-05',
        author: 'Paula H.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué $\\sqrt[2n+1]{n} \\le \\sqrt[n]{n}$ para $n\\ge 1$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $n\\ge 1$ y $0 < \\frac{1}{2n+1} < \\frac{1}{n}$, de modo que $n^{1/(2n+1)} \\le n^{1/n}$ por monotonía de la exponencial de base $\\ge 1$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 1; b) 1.',
      katex: '\\text{a) } 1 \\quad ; \\quad \\text{b) } 1',
    },
  },

  // =========================================================================
  // PROBLEMA 6: JERARQUÍA POTENCIA VS EXPONENCIAL n^k / a^n (2 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-06',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Jerarquía Polinómica frente a Exponencial nᵏ / aⁿ (2 Incisos)',
    shortTitle: 'Cocientes nᵏ / aⁿ (6a–6b)',
    shortSummary:
      'Calcular límites de cocientes con términos polinómicos y exponenciales dividiendo por la exponencial dominante y usando nᵏ/aⁿ → 0 (a > 1).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 8)',
    difficulty: 'Básico',
    tags: ['Jerarquía de Infinitos', 'Sucesiones Exponenciales', 'Indeterminación ∞/∞'],
    statement: `Sabiendo que $\\lim_{n\\to\\infty} \\frac{n^k}{a^n} = 0$ si $a > 1,\\; k > 0$ (la demostración de este límite se verá como aplicación del Criterio de D'Alembert en el tema Series numéricas ejercicio 29). Calcular:
a) $\\lim_{n\\to\\infty} \\frac{n^4 + 3}{3^n + 5}$
b) $\\lim_{n\\to\\infty} \\frac{n^2 + 3n + 9}{5n^2 + 3\\cdot 2^n + 7}$`,
    initialData: [
      {
        label: 'Propiedad base',
        symbol: 'n^k / a^n',
        value: '\\lim_{n\\to\\infty} \\frac{n^k}{a^n} = 0\\ (a>1, k>0)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Toda exponencial de base $a>1$ crece estrictamente más rápido que cualquier potencia $n^k$.',
        mentionInStatement: 'a > 1, k > 0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Cociente aₙ = (n⁴ + 3) / (3ⁿ + 5) (inciso a)',
      subtitle: 'Crece brevemente hasta n=3..4 y luego cae exponencialmente hacia el límite L = 0.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 13],
      yRange: [-0.2, 3.5],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '(pow(n, 4) + 3) / (pow(3, n) + 5)',
        nMin: 1,
        nMax: 12,
        initialN: 12,
        limitL: 0,
      },
    },
    glossary: [
      {
        symbol: '\\frac{n^k}{a^n} \\to 0',
        name: 'Dominancia exponencial sobre polinomial',
        description: 'Para $a>1$ y cualquier $k>0$, el denominador exponencial domina en el infinito.',
        value: '0',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
    ],
    strategy: {
      phenomenon:
        'Resolución de indeterminaciones $\\infty/\\infty$ mixtas (polinomio + exponencial) dividiendo numerador y denominador por la exponencial de mayor base.',
      referenceSystem:
        'Propiedad $\\lim_{n\\to\\infty} n^k / a^n = 0$ para $a>1, k>0$.',
      roadmap:
        'Identificar la base exponencial $a>1$ en el denominador ($3^n$ en a, $2^n$ en b) → dividir todo por $a^n$ → aplicar el límite dado a cada término.',
    },
    sections: [
      {
        letter: 'a',
        title: '$\\lim_{n\\to\\infty} \\frac{n^4 + 3}{3^n + 5}$',
        questionPrompt: 'Calcular lim (n⁴+3)/(3ⁿ+5).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dividir numerador y denominador por $3^n$',
            explanation:
              'Como $3>1$ y $k=4>0$, vale $\\frac{n^4}{3^n}\\to 0$ además de $\\frac{3}{3^n}\\to 0$ y $\\frac{5}{3^n}\\to 0$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{\\frac{n^4}{3^n} + \\frac{3}{3^n}}{1 + \\frac{5}{3^n}} = \\frac{0 + 0}{1 + 0}',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\lim_{n\\to\\infty} \\frac{n^2 + 3n + 9}{5n^2 + 3\\cdot 2^n + 7}$',
        questionPrompt: 'Calcular lim (n²+3n+9)/(5n²+3·2ⁿ+7).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dividir numerador y denominador por $2^n$',
            explanation:
              'Dividiendo por $2^n$ (con $a=2>1$) cada cociente polinómico sobre $2^n$ tiende a $0$ ($k=2$ y $k=1$):',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{\\frac{n^2}{2^n} + 3\\frac{n}{2^n} + \\frac{9}{2^n}}{5\\frac{n^2}{2^n} + 3 + \\frac{7}{2^n}} = \\frac{0 + 0 + 0}{0 + 3 + 0}',
            resultKatex: '0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Jerarquía de infinitos',
      formula: 'n^k \\ll a^n \\ll n! \\ll n^n \\quad (k>0,\\; a>1)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Dividir por n² en el inciso b) dejando 2ⁿ/n² en el denominador',
        mistakeType: 'Símbolo ∞ residual en el denominador',
        explanation:
          'Si dividís por $n^2$ en b), queda $\\frac{1}{0 + 3\\cdot (2^n/n^2) + 0}$ (forma $1/\\infty$, que también da $0$), pero dividir directamente por $2^n$ evita cocientes con $\\infty$ y usa de forma limpia la propiedad dada.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre dividí por el infinito de mayor jerarquía presente en la expresión: entre $n^k$ y $a^n$ ($a>1$), el que manda es $a^n$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-06',
        author: 'Belén T.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Puedo aplicar la Regla de L\'Hôpital en estos dos límites pasando a variable real $x$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, en función asociada habría que derivar $4$ veces en a) y $2$ en b), pero aquí el enunciado pide expresamente aplicar $\\lim n^k/a^n=0$, lo cual es mucho más directo.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 0; b) 0.',
      katex: '\\text{a) } 0 \\quad ; \\quad \\text{b) } 0',
    },
  },

  // =========================================================================
  // PROBLEMA 7: TEOREMA DE INTERCALACIÓN EN RAÍCES Y SUMAS (3 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-07',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Demostraciones por Teorema de Intercalación (3 Incisos)',
    shortTitle: 'Intercalación en sumas y raíces (7a–7c)',
    shortSummary:
      'Demostrar mediante Teorema de Intercalación (y comparación inferior) los límites de ⁿ√(aⁿ+bⁿ) y de sumas finitas de n+1 términos.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 8)',
    difficulty: 'Típico de Parcial',
    tags: ['Teorema de Intercalación', 'Sándwich', 'Sumas Variables', 'Acotación'],
    statement: `Utilizar el teorema de intercalación para probar que:
a) $\\lim_{n\\to\\infty} \\sqrt[n]{a^n + b^n} = a$ si $0 < b \\le a$
b) $\\lim_{n\\to\\infty} \\left(\\frac{1}{\\sqrt{n}} + \\frac{1}{\\sqrt{n+1}} + \\dots + \\frac{1}{\\sqrt{2n}}\\right) = \\infty$
c) $\\lim_{n\\to\\infty} \\left(\\frac{1}{n^2} + \\frac{1}{(n+1)^2} + \\dots + \\frac{1}{(2n)^2}\\right) = 0$`,
    initialData: [
      {
        label: 'Condición en a)',
        symbol: 'a, b',
        value: '0 < b \\le a',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Implica $b^n \\le a^n$, acotando la suma entre $a^n$ y $2a^n$.',
        mentionInStatement: '0 < b \\le a',
      },
      {
        label: 'Cantidad de sumandos (b, c)',
        symbol: 'N',
        value: 'n + 1 \\text{ términos}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Desde $k=n$ hasta $k=2n$ hay $(2n)-n+1 = n+1$ sumandos; como crece con $n$, no se puede distribuir el límite término a término.',
        mentionInStatement: '+ \\dots +',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Ejemplo del inciso a): (3ⁿ + 2ⁿ)^(1/n) convergiendo a a = 3',
      subtitle: 'La sucesión queda intercalada entre 3 y 3·2^(1/n), descendiendo rápidamente hacia 3.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 16],
      yRange: [2.7, 3.8],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow(pow(3, n) + pow(2, n), 1 / n)',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 3,
      },
    },
    glossary: [
      {
        symbol: 'b_n \\le a_n \\le c_n',
        name: 'Teorema de intercalación (sándwich)',
        description: 'Si $b_n \\to L$ y $c_n \\to L$, entonces $a_n \\to L$. Para $+\\infty$ basta $a_n \\ge b_n \\to +\\infty$.',
        value: '\\lim a_n = L',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Acotación uniforme de expresiones con cantidad creciente de sumandos o raíces con término dominante para encerrarlas entre sucesiones con límite conocido.',
      referenceSystem:
        'Desigualdades válidas para todo $n \\in \\N$.',
      roadmap:
        'En a), acotar $a^n < a^n+b^n \\le 2a^n$ y aplicar raíz $n$-ésima → en b), acotar los $n+1$ sumandos por el mínimo $\\frac{1}{\\sqrt{2n}}$ → en c), acotar los $n+1$ sumandos por el máximo $\\frac{1}{n^2}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Prueba de $\\lim_{n\\to\\infty}\\sqrt[n]{a^n+b^n} = a$ ($0 < b \\le a$)',
        questionPrompt: 'Probar por intercalación que ⁿ√(aⁿ+bⁿ) → a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar $a^n+b^n$ y aplicar el Teorema de Intercalación',
            theoremName: 'Teorema de Intercalación',
            hypotheses: [
              {
                label: 'Orden entre potencias',
                conditionKatex: '0 < b \\le a \\implies a^n < a^n+b^n \\le 2a^n',
                verified: true,
                justification: 'Como $b>0$ y $b^n\\le a^n$, sumar $b^n$ supera a $a^n$ y no supera a $a^n+a^n=2a^n$.',
              },
              {
                label: 'Igualdad de límites extremos',
                conditionKatex: '\\lim_{n\\to\\infty} a = a,\\quad \\lim_{n\\to\\infty} a\\sqrt[n]{2} = a\\cdot 1 = a',
                verified: true,
                justification: 'Porque $\\lim_{n\\to\\infty} 2^{1/n} = 2^0 = 1$.',
              },
            ],
            explanation:
              'Aplicando la función creciente raíz $n$-ésima positiva a la doble desigualdad:',
            formulaKatex: 'a = \\sqrt[n]{a^n} < \\sqrt[n]{a^n+b^n} \\le \\sqrt[n]{2a^n} = a\\sqrt[n]{2}',
            resultKatex: '\\lim_{n\\to\\infty} \\sqrt[n]{a^n+b^n} = a',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Prueba de $\\lim_{n\\to\\infty} \\sum_{k=n}^{2n} \\frac{1}{\\sqrt{k}} = \\infty$',
        questionPrompt: 'Probar que (1/√n + ... + 1/√(2n)) → ∞.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar inferiormente por el menor de los $n+1$ términos',
            theoremName: 'Comparación inferior (divergencia por intercalación)',
            hypotheses: [
              {
                label: 'Cantidad y cota inferior de sumandos',
                conditionKatex: '\\frac{1}{\\sqrt{k}} \\ge \\frac{1}{\\sqrt{2n}}\\;\\forall k\\in\\{n,\\dots,2n\\}',
                verified: true,
                justification: 'Son $(2n)-n+1=n+1$ sumandos decrecientes; el último es el menor de todos.',
              },
              {
                label: 'Divergencia de la cota inferior',
                conditionKatex: '\\lim_{n\\to\\infty} \\frac{n+1}{\\sqrt{2n}} = +\\infty',
                verified: true,
                justification: 'Equivale a $\\frac{1}{\\sqrt{2}}(\\sqrt{n} + \\frac{1}{\\sqrt{n}}) \\to +\\infty$.',
              },
            ],
            explanation:
              'Reemplazamos cada uno de los $n+1$ términos por el mínimo $\\frac{1}{\\sqrt{2n}}$:',
            formulaKatex: '\\frac{1}{\\sqrt{n}}+\\frac{1}{\\sqrt{n+1}}+\\dots+\\frac{1}{\\sqrt{2n}} \\ge (n+1)\\frac{1}{\\sqrt{2n}} > \\frac{n}{\\sqrt{2n}} = \\sqrt{\\frac{n}{2}} \\to +\\infty',
            resultKatex: '\\lim_{n\\to\\infty}\\left(\\frac{1}{\\sqrt{n}}+\\dots+\\frac{1}{\\sqrt{2n}}\\right) = +\\infty',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Prueba de $\\lim_{n\\to\\infty} \\sum_{k=n}^{2n} \\frac{1}{k^2} = 0$',
        questionPrompt: 'Probar por intercalación que (1/n² + ... + 1/(2n)²) → 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar entre $0$ y $(n+1)$ veces el término mayor',
            theoremName: 'Teorema de Intercalación',
            hypotheses: [
              {
                label: 'Acotación por el primer sumando',
                conditionKatex: '0 < \\frac{1}{k^2} \\le \\frac{1}{n^2}\\;\\forall k\\in\\{n,\\dots,2n\\}',
                verified: true,
                justification: 'Todos los $n+1$ sumandos son positivos y no superan al primero $\\frac{1}{n^2}$.',
              },
              {
                label: 'Límites nulos en ambos extremos',
                conditionKatex: '\\lim 0 = 0 = \\lim \\left(\\frac{1}{n}+\\frac{1}{n^2}\\right)',
                verified: true,
                justification: 'Ambas cotas convergen a $0$ cuando $n\\to\\infty$.',
              },
            ],
            explanation:
              'Multiplicando el mayor término $\\frac{1}{n^2}$ por los $n+1$ sumandos:',
            formulaKatex: '0 < \\frac{1}{n^2}+\\frac{1}{(n+1)^2}+\\dots+\\frac{1}{(2n)^2} \\le \\frac{n+1}{n^2} = \\frac{1}{n}+\\frac{1}{n^2} \\to 0',
            resultKatex: '\\lim_{n\\to\\infty}\\left(\\frac{1}{n^2}+\\dots+\\frac{1}{(2n)^2}\\right) = 0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acotación de sumas con número variable de términos',
      formula: '(n+1)\\min_k t_k \\le \\sum_{k=n}^{2n} t_k \\le (n+1)\\max_k t_k',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Distribuir el límite término a término en b) y c) diciendo "0 + 0 + ... + 0 = 0"',
        mistakeType: 'Álgebra de límites sobre cantidad variable de sumandos',
        explanation:
          'La linealidad del límite vale solo para una cantidad FIJA de términos. Aquí la cantidad es $n+1 \\to \\infty$ (en b cada término tiende a $0$, ¡pero la suma diverge a $+\\infty$!).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'El contraste entre 7b) y 7c) es pregunta clásica de final oral: explica por qué tener $n+1$ términos que individualmente tienden a $0$ es una indeterminación $\\infty\\cdot 0$ que requiere intercalación.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-07',
        author: 'Valentín S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué hay $n+1$ términos desde $n$ hasta $2n$ y no $n$?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque la cantidad de enteros entre $A$ y $B$ inclusive es $B - A + 1$: en nuestro caso $2n - n + 1 = n + 1$ (por ejemplo para $n=1$, van $1$ y $2$, dos términos).',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a; b) +∞; c) 0 (todos demostrados por intercalación/acotación).',
      katex: '\\text{a) } a \\quad ; \\quad \\text{b) } +\\infty \\quad ; \\quad \\text{c) } 0',
    },
  },

  // =========================================================================
  // PROBLEMA 8: SUCESIÓN DECIMAL PERIÓDICA 1,52; 1,522; ... (2 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-08',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Expresión Cerrada y Límite de (1,52; 1,522; 1,5222; ...)',
    shortTitle: 'Sucesión decimal periódica (8a–8b)',
    shortSummary:
      'Expresar el término general aₙ = f(n) de (1,52; 1,522; 1,5222; ...) usando suma geométrica finita y hallar su límite racional 137/90.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Progresión Geométrica', 'Suma Parcial', 'Número Periódico', 'Límite'],
    statement: `Sabiendo que $(a_n)_{n\\in\\N} = (1{,}52;\\; 1{,}522;\\; 1{,}5222;\\; \\dots)$:
a) Hallar $a_n = f(n)$
b) Calcular $\\lim_{n\\to\\infty} a_n$`,
    initialData: [
      {
        label: 'Primeros términos',
        symbol: 'a_1, a_2, a_3',
        value: '1{,}52,\\; 1{,}522,\\; 1{,}5222',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Descomponibles como $\\frac{15}{10}$ más una suma geométrica de razón $q=\\frac{1}{10}$.',
        mentionInStatement: '1,52; 1,522; 1,5222',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Aproximación decimal de 1,5222... hacia 137/90 ≈ 1,52222',
      subtitle: 'La suma geométrica finita converge exponencialmente al número racional periódico 137/90.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 8],
      yRange: [1.518, 1.523],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '137/90 - (1/45) * pow(1/10, n)',
        nMin: 1,
        nMax: 7,
        initialN: 6,
        limitL: 137 / 90,
      },
    },
    glossary: [
      {
        symbol: '\\sum_{j=0}^{n-1} q^j = \\frac{1-q^n}{1-q}',
        name: 'Suma parcial geométrica',
        description: 'Identidad algebraica exacta válida para toda razón $q \\ne 1$.',
        value: 'q = \\frac{1}{10}',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Representación de expansiones decimales periódicas crecientes mediante suma finita de una progresión geométrica y su paso al límite.',
      referenceSystem:
        'Notación decimal base $10$ para $n \\in \\N$.',
      roadmap:
        'Descomponer $a_n = \\frac{15}{10} + \\sum_{k=0}^{n-1} \\frac{2}{10^{k+2}}$ → aplicar la fórmula de suma geométrica finita → tomar límite $n\\to\\infty$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Hallar el término general $a_n = f(n)$',
        questionPrompt: 'Hallar aₙ = f(n).',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomponer en parte fija más suma geométrica de $n$ términos',
            explanation:
              'Para $n=1$: $1{,}52 = \\frac{15}{10} + \\frac{2}{10^2}$. Para $n=2$: $1{,}522 = \\frac{15}{10} + \\frac{2}{10^2} + \\frac{2}{10^3}$. En general, $a_n$ tiene exactamente $n$ dígitos $2$ después del $5$:',
            formulaKatex: 'a_n = \\frac{15}{10} + 2\\sum_{k=0}^{n-1}\\frac{1}{10^{k+2}} = \\frac{3}{2} + \\frac{2}{100}\\sum_{k=0}^{n-1}\\left(\\frac{1}{10}\\right)^k',
            didacticNotes: [
              'Nota sobre fe de erratas en Respuestas (p. 35): la guía imprime el límite superior de la sumatoria como k=n en lugar de k=n-1; la suma con n términos exactos para a₁=1,52 es k=0 hasta n-1, que coincide exactamente con la forma cerrada 137/90 - (1/45)(1/10)ⁿ.',
            ],
            resultKatex: 'a_n = \\frac{15}{10} + 2\\sum_{k=0}^{n-1}\\frac{1}{10^{k+2}}',
          },
          {
            stepNumber: 2,
            title: 'Cerrar la suma geométrica de razón $q = 1/10$',
            explanation:
              'Aplicando $\\sum_{k=0}^{n-1} q^k = \\frac{1-q^n}{1-q}$ con $q=\\frac{1}{10}$:',
            formulaKatex: 'a_n = \\frac{3}{2} + \\frac{1}{50}\\cdot \\frac{1-(1/10)^n}{1 - 1/10} = \\frac{3}{2} + \\frac{1}{45}\\left(1 - \\left(\\frac{1}{10}\\right)^n\\right)',
            resultKatex: 'a_n = \\frac{137}{90} - \\frac{1}{45}\\left(\\frac{1}{10}\\right)^n',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Calcular $\\lim_{n\\to\\infty} a_n$',
        questionPrompt: 'Calcular lim aₙ.',
        steps: [
          {
            stepNumber: 1,
            title: 'Tomar límite en la expresión cerrada',
            explanation:
              'Como $|1/10| < 1$, se cumple $\\lim_{n\\to\\infty}\\left(\\frac{1}{10}\\right)^n = 0$:',
            formulaKatex: '\\lim_{n\\to\\infty} a_n = \\frac{137}{90} - \\frac{1}{45}\\cdot 0',
            resultKatex: '\\frac{137}{90}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Suma geométrica finita y paso al límite',
      formula: '\\sum_{k=0}^{n-1} a\\,q^k = a\\frac{1-q^n}{1-q} \\xrightarrow[|q|<1]{n\\to\\infty} \\frac{a}{1-q}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 16',
    },
    examTraps: [
      {
        title: 'Desfasar el índice de la sumatoria dando a₁ = 1,522 en lugar de 1,52',
        mistakeType: 'Error de índice inicial/final',
        explanation:
          'Chequeá siempre tu fórmula evaluando en $n=1$: $\\frac{137}{90}-\\frac{1}{450} = \\frac{685-1}{450} = \\frac{684}{450} = 1{,}52$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este ejercicio anticipa el concepto de serie geométrica: el número periódico mixto $1{,}5\\widehat{2} = \\frac{152-15}{90} = \\frac{137}{90}$ es justamente el límite de sus sumas parciales.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-08',
        author: 'Solange V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo verifico rápidamente el límite $137/90$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Con la regla clásica de fracción generatriz: $1{,}5\\widehat{2} = \\frac{152-15}{90} = \\frac{137}{90}$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) aₙ = 137/90 - (1/45)(1/10)ⁿ = 15/10 + 2 ∑_{k=0}^{n-1} 10^{-(k+2)}; b) 137/90.',
      katex: '\\text{a) } a_n=\\frac{137}{90}-\\frac{1}{45}\\left(\\frac{1}{10}\\right)^n \\quad ; \\quad \\text{b) } \\frac{137}{90}',
    },
  },

  // =========================================================================
  // PROBLEMA 9: WEIERSTRASS Y LÍMITES TIPO NÚMERO e (3 INCISOS PRINCIPALES)
  // =========================================================================
  {
    id: 'am1-tp8-09',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Criterio de Weierstrass y Límites del Número e (9a–9c)',
    shortTitle: 'Weierstrass y número e (9a–9c)',
    shortSummary:
      'Enunciar las hipótesis de Weierstrass para (1+1/n)ⁿ y calcular seis límites de la forma 1^∞ reduciéndolos al límite fundamental e.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 8)',
    difficulty: 'Típico de Parcial',
    tags: ['Número e', 'Weierstrass', 'Monotonía y Acotación', 'Indeterminación 1^∞'],
    statement: `9) a) Escriba las hipótesis del criterio de Weierstrass que aseguran que la sucesión $a_n = \\left(1+\\frac{1}{n}\\right)^n$ tiene límite. (Verificación en el apéndice)
b) Teniendo en cuenta que $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n = e$, calcular:
   ba) $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^{3n}$ , bb) $\\lim_{n\\to\\infty}\\left(\\frac{n+1}{n}\\right)^{3n+2}$
c) Aceptando la propiedad: "Si $(a_n)_{n\\in\\N}$ es una sucesión tal que $\\lim a_n = +\\infty$ ó $\\lim a_n = -\\infty$, entonces $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{a_n}\\right)^{a_n} = e$", calcular:
   ca) $\\lim_{n\\to\\infty}\\left(1-\\frac{1}{n}\\right)^n$ , cb) $\\lim_{n\\to\\infty}\\left(1+\\frac{k}{n}\\right)^n\\;(k\\in\\R, k\\ne 0)$ , cc) $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{2n}\\right)^n$ , cd) $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n^2}\\right)^{2n+5}$.`,
    initialData: [
      {
        label: 'Sucesión de Euler',
        symbol: 'e',
        value: '\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Converge por ser monótona creciente y acotada superiormente en $(2; 3)$.',
        mentionInStatement: 'a_n = (1+1/n)^n',
      },
      {
        label: 'Propiedad general',
        symbol: '|a_n|\\to\\infty',
        value: '\\left(1+\\frac{1}{a_n}\\right)^{a_n}\\to e',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Vale tanto para $a_n \\to +\\infty$ como para $a_n \\to -\\infty$, resolviendo potencias $1^\\infty$ de manera sistemática.',
        mentionInStatement: '\\lim a_n = +\\infty ó -\\infty',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Convergencia monótona de aₙ = (1 + 1/n)ⁿ hacia e ≈ 2,71828',
      subtitle: 'Cada término supera al anterior (2; 2,25; 2,37...) manteniéndose acotado por debajo de 3.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 22],
      yRange: [1.8, 3.05],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow(1 + 1/n, n)',
        nMin: 1,
        nMax: 20,
        initialN: 16,
        limitL: 2.7182818,
      },
    },
    glossary: [
      {
        symbol: 'e \\in (2; 3)',
        name: 'Teorema de Weierstrass (convergencia monótona)',
        description: 'Toda sucesión real monótona y acotada es convergente (límite finito).',
        value: 'e \\approx 2{,}71828',
        colorKey: 'distance',
        status: 'Constante física',
      },
    ],
    strategy: {
      phenomenon:
        'Existencia del número $e$ por convergencia monótona y cálculo de límites $1^\\infty$ reescribiendo base y exponente para aislar el bloque $\\left(1+\\frac{1}{a_n}\\right)^{a_n}$.',
      referenceSystem:
        'Teorema de Weierstrass (monotonía + acotación) y propiedad exponencial de $e$.',
      roadmap:
        'Enunciar las 2 hipótesis de Weierstrass verificadas en el Apéndice → factorizar el exponente $3n$ en b) → identificar el recíproco $a_n$ de la fracción en c) y ajustar el exponente exterior.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Hipótesis del Criterio de Weierstrass para $a_n = \\left(1+\\frac{1}{n}\\right)^n$',
        questionPrompt: 'Escribir las hipótesis de Weierstrass que aseguran convergencia.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar monotonía y acotación (Teorema de Convergencia Monótona)',
            theoremName: 'Criterio de Weierstrass (Convergencia Monótona)',
            hypotheses: [
              {
                label: 'Monotonía creciente',
                conditionKatex: 'a_n < a_{n+1}\\;\\forall n\\in\\N',
                verified: true,
                justification: 'Demostrado en el Apéndice II (pp. 28–29) aplicando la Desigualdad de Bernoulli al cociente $a_{n+1}/a_n > 1$.',
              },
              {
                label: 'Acotación superior',
                conditionKatex: '2 \\le a_n < 3\\;\\forall n\\in\\N',
                verified: true,
                justification: 'Demostrado por desarrollo del Binomio de Newton y acotación con progresión geométrica $1 + \\sum_{k=1}^{n-1} 2^{-(k-1)} < 3$.',
              },
            ],
            explanation:
              'Por el Teorema de Weierstrass, toda sucesión monótona creciente y acotada superiormente converge a un límite finito (igual a su supremo), definiendo el número $e \\in (2; 3)$.',
            formulaKatex: '\\exists\\, \\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n = \\sup_{n\\in\\N} a_n = e \\in (2; 3)',
            resultKatex: '\\text{Monótona creciente y acotada superiormente} \\implies \\text{Convergente}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Límites derivados directamente de $\\left(1+\\frac{1}{n}\\right)^n \\to e$',
        questionPrompt: 'Calcular ba) lim (1+1/n)^(3n) y bb) lim ((n+1)/n)^(3n+2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver ba) y bb) descomponiendo potencias',
            explanation:
              'En ba) extraemos el cubo al exponente exterior. En bb) notamos que $\\frac{n+1}{n}=1+\\frac{1}{n}$ y separamos el producto de potencias $(3n)$ y $(2)$:',
            formulaKatex: '\\begin{aligned} \\text{ba) } & \\lim_{n\\to\\infty}\\left[\\left(1+\\frac{1}{n}\\right)^n\\right]^3 = e^3 \\\\ \\text{bb) } & \\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^{3n}\\left(1+\\frac{1}{n}\\right)^2 = e^3\\cdot 1^2 = e^3 \\end{aligned}',
            resultKatex: '\\text{ba) } e^3 \\quad ; \\quad \\text{bb) } e^3',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Límites mediante $\\left(1+\\frac{1}{a_n}\\right)^{a_n} \\to e$ (4 sub-incisos)',
        questionPrompt: 'Calcular ca), cb), cc) y cd).',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver ca) y cb) identificando $a_n = -n$ y $a_n = n/k$',
            explanation:
              'En ca) escribimos $1-\\frac{1}{n} = 1+\\frac{1}{-n}$ con $a_n=-n\\to-\\infty$. En cb) escribimos $1+\\frac{k}{n} = 1+\\frac{1}{n/k}$ con $a_n=\\frac{n}{k}\\to\\pm\\infty$ ($k\\ne 0$):',
            formulaKatex: '\\begin{aligned} \\text{ca) } & \\lim_{n\\to\\infty}\\left[\\left(1+\\frac{1}{-n}\\right)^{-n}\\right]^{-1} = e^{-1} \\\\ \\text{cb) } & \\lim_{n\\to\\infty}\\left[\\left(1+\\frac{1}{n/k}\\right)^{n/k}\\right]^k = e^k \\end{aligned}',
            resultKatex: '\\text{ca) } e^{-1} \\quad ; \\quad \\text{cb) } e^k',
          },
          {
            stepNumber: 2,
            title: 'Resolver cc) y cd) identificando $a_n = 2n$ y $a_n = n^2$',
            explanation:
              'En cc) usamos $a_n = 2n \\to +\\infty$ y ajustamos con exponente $1/2$. En cd) usamos $a_n = n^2 \\to +\\infty$ y notamos que el exponente restante $\\frac{2n+5}{n^2} \\to 0$:',
            formulaKatex: '\\begin{aligned} \\text{cc) } & \\lim_{n\\to\\infty}\\left[\\left(1+\\frac{1}{2n}\\right)^{2n}\\right]^{1/2} = e^{1/2} \\\\ \\text{cd) } & \\lim_{n\\to\\infty}\\left[\\left(1+\\frac{1}{n^2}\\right)^{n^2}\\right]^{\\frac{2n+5}{n^2}} = e^0 = 1 \\end{aligned}',
            resultKatex: '\\text{cc) } e^{1/2} \\quad ; \\quad \\text{cd) } 1',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedad general del número e',
      formula: '|a_n|\\to\\infty \\implies \\lim_{n\\to\\infty}\\left(1+\\frac{1}{a_n}\\right)^{a_n} = e',
      canonDoc: 'Guía de TP AM I — Segunda Parte (Apéndices Oficiales UTN FRBA)',
      canonPage: 'Páginas 26–29 de 37 (Apéndice)',
    },
    examTraps: [
      {
        title: 'Confundir el signo en ca) y responder e en lugar de e⁻¹',
        mistakeType: 'Error de signo en la base',
        explanation:
          'Cuando la fracción es $-1/n$, el recíproco es $a_n=-n$ y al compensar el exponente $n = (-n)(-1)$ queda $e^{-1}$.',
      },
      {
        title: 'Decir que cd) tiende a e² mirando el 2n del exponente',
        mistakeType: 'Desajuste de grados',
        explanation:
          'El exponente necesario para completar la forma $e$ es $n^2$, no $n$; como $(2n+5)/n^2 \\to 0$, la potencia resulta $e^0 = 1$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para toda indeterminación $1^\\infty$, multiplicá y dividí el exponente original por el recíproco exacto del término que acompaña al $1$ en la base.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-09',
        author: 'Agustín M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Basta decir "monótona" sin aclarar si es creciente o decreciente en Weierstrass?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Conviene especificar el par emparejado correctamente: para $(1+1/n)^n$ es monótona CRECIENTE y acotada SUPERIORMENTE (aunque también está acotada inferiormente por $2$).',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Monótona creciente y acotada superiormente; ba) e³; bb) e³; ca) e⁻¹; cb) eᵏ; cc) e^(1/2); cd) 1.',
      katex: '\\text{ba) } e^3,\\; \\text{bb) } e^3,\\; \\text{ca) } e^{-1},\\; \\text{cb) } e^k,\\; \\text{cc) } e^{1/2},\\; \\text{cd) } 1',
    },
  },

  // =========================================================================
  // PROBLEMA 10: VERDADERO O FALSO CON DEMOSTRACIONES Y CONTRAEJEMPLOS (8 INC.)
  // =========================================================================
  {
    id: 'am1-tp8-10',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Verdadero o Falso sobre Límites, Monotonía y Acotación (8 Incisos)',
    shortTitle: 'V o F teórico de sucesiones (10a–10h)',
    shortSummary:
      'Decidir la validez de ocho proposiciones teóricas sobre indeterminaciones, monotonía, acotación y convergencia, exhibiendo contraejemplos para las siete falsas y demostrando 10g.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 8)',
    difficulty: 'Típico de Parcial',
    tags: ['Verdadero o Falso', 'Contraejemplos', 'Convergencia y Acotación', 'Indeterminaciones'],
    statement: `Determinar si las siguientes proposiciones son verdaderas o falsas. Si son verdaderas, deberán ser demostradas; si resultan falsas alcanza con dar un contraejemplo:
a) $\\lim a_n = +\\infty \\land \\lim b_n = +\\infty \\implies \\lim(a_n - b_n) = 0$
b) $\\lim a_n = \\infty \\land \\lim b_n = \\infty \\implies \\lim(a_n / b_n) = 1$
c) $\\lim a_n = 0 \\land \\lim b_n = \\infty \\implies \\lim(a_n b_n) = 0 \\lor \\lim(a_n b_n) = \\infty$
d) $\\lim a_n = +\\infty \\land \\exists k \\in \\R^+ / |b_n| \\le k \\implies \\lim(a_n b_n) = +\\infty$
e) Toda sucesión monótona creciente es divergente
f) Toda sucesión acotada es convergente
g) Toda sucesión convergente es acotada
h) $\\nexists \\lim a_n \\land \\nexists \\lim b_n \\implies \\nexists \\lim(a_n + b_n)$`,
    initialData: [
      {
        label: 'Proposiciones a)–d)',
        symbol: '\\infty-\\infty,\\; \\frac{\\infty}{\\infty},\\; 0\\cdot\\infty',
        value: '\\text{Indeterminaciones}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Ninguna forma indeterminada tiene resultado único; basta elegir ejemplos con distinto límite.',
        mentionInStatement: 'contraejemplo',
      },
      {
        label: 'Teorema central (g)',
        symbol: 'CV \\implies \\text{Acotada}',
        value: '|a_n|\\le M',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'La convergencia implica acotación, pero el recíproco (f) es falso.',
        mentionInStatement: 'convergente es acotada',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Contraejemplo 10e) aₙ = 1 - 1/n: monótona creciente pero convergente a 1',
      subtitle: 'Crece estrictamente en todo ℕ y nunca diverge porque está acotada superiormente por L = 1.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 16],
      yRange: [-0.1, 1.15],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '1 - 1/n',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 1,
      },
    },
    glossary: [
      {
        symbol: 'CV \\implies \\text{Acotada}',
        name: 'Acotación de sucesiones convergentes',
        description: 'Todos los términos desde $n_0$ viven en $(L-1; L+1)$ y los primeros $n_0-1$ forman un conjunto finito.',
        value: 'M = \\max\\{|a_1|,\\dots,|a_{n_0-1}|,|L|+1\\}',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Evaluación lógica de implicaciones sobre convergencia, indeterminaciones, monotonía y acotación de sucesiones reales.',
      referenceSystem:
        'Definición formal de límite y construcción explícita de contraejemplos elementales.',
      roadmap:
        'Descartar a)–d) con pares de sucesiones que produzcan otro límite → refutar e) con $1-1/n$, f) con $(-1)^n$ y h) con $(-1)^n$ y $-(-1)^n$ → demostrar g) tomando $\\varepsilon=1$.',
    },
    sections: [
      {
        letter: 'a',
        title: '$\\lim a_n = +\\infty \\land \\lim b_n = +\\infty \\implies \\lim(a_n - b_n) = 0$',
        questionPrompt: 'Decidir V o F para 10a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar $\\infty - \\infty = 0$ con contraejemplo',
            explanation:
              'Tomando $a_n = n + 1$ y $b_n = n$, ambas tienden a $+\\infty$, pero su diferencia es constante igual a $1$:',
            formulaKatex: '\\lim_{n\\to\\infty}(a_n - b_n) = \\lim_{n\\to\\infty}((n+1)-n) = 1 \\ne 0',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\lim a_n = \\infty \\land \\lim b_n = \\infty \\implies \\lim(a_n/b_n) = 1$',
        questionPrompt: 'Decidir V o F para 10b.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar $\\infty / \\infty = 1$ con contraejemplo',
            explanation:
              'Tomando $a_n = 2n$ y $b_n = n$, ambas divergen a $+\\infty$, pero su cociente tiende a $2$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{2n}{n} = 2 \\ne 1',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\lim a_n = 0 \\land \\lim b_n = \\infty \\implies \\lim(a_n b_n) \\in \\{0, \\infty\\}$',
        questionPrompt: 'Decidir V o F para 10c.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar $0 \\cdot \\infty \\in \\{0, \\infty\\}$ con contraejemplo',
            explanation:
              'Tomando $a_n = \\frac{3}{n} \\to 0$ y $b_n = n \\to +\\infty$, el producto converge a una constante no nula:',
            formulaKatex: '\\lim_{n\\to\\infty}(a_n b_n) = \\lim_{n\\to\\infty}\\left(\\frac{3}{n}\\cdot n\\right) = 3 \\notin \\{0, \\infty\\}',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\lim a_n = +\\infty \\land |b_n| \\le k \\implies \\lim(a_n b_n) = +\\infty$',
        questionPrompt: 'Decidir V o F para 10d.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar con sucesión acotada oscilante o nula',
            explanation:
              'Tomando $a_n = n \\to +\\infty$ y $b_n = (-1)^n$ ($|b_n|=1 \\le 1$), el producto $a_n b_n = (-1)^n n$ oscila entre $+\\infty$ y $-\\infty$ y no tiende a $+\\infty$ (también falla con $b_n = -1$, dando $-\\infty$).',
            formulaKatex: 'a_n b_n = (-1)^n n \\implies \\nexists\\lim_{n\\to\\infty}(a_n b_n)',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Toda sucesión monótona creciente es divergente',
        questionPrompt: 'Decidir V o F para 10e.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar con una sucesión creciente y acotada',
            explanation:
              'La sucesión $a_n = 1 - \\frac{1}{n}$ es estrictamente creciente ($a_{n+1}-a_n = \\frac{1}{n(n+1)} > 0$), pero converge a $1 \\in \\R$:',
            formulaKatex: 'a_n = 1 - \\frac{1}{n} \\text{ creciente y } \\lim_{n\\to\\infty} a_n = 1',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Toda sucesión acotada es convergente',
        questionPrompt: 'Decidir V o F para 10f.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar con sucesión oscilante acotada',
            explanation:
              'La sucesión $a_n = (-1)^n$ está acotada ($|a_n| \\le 1\\;\\forall n\\in\\N$), pero alterna indefinidamente entre $-1$ y $1$ sin converger.',
            formulaKatex: 'a_n = (-1)^n:\\; |a_n|\\le 1 \\text{ y } \\nexists\\lim_{n\\to\\infty} a_n',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Toda sucesión convergente es acotada',
        questionPrompt: 'Demostrar o refutar 10g.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración formal tomando $\\varepsilon = 1$',
            theoremName: 'Acotación de toda sucesión convergente',
            hypotheses: [
              {
                label: 'Existencia de límite finito',
                conditionKatex: '\\lim_{n\\to\\infty} a_n = L \\in \\R',
                verified: true,
                justification: 'Por hipótesis la sucesión es convergente a algún $L \\in \\R$.',
              },
            ],
            explanation:
              'Aplicando la definición de límite con $\\varepsilon = 1 > 0$, existe $n_0 \\in \\N$ tal que para todo $n \\ge n_0$ vale $|a_n - L| < 1$. Por desigualdad triangular, $|a_n| \\le |a_n - L| + |L| < 1 + |L|$ para todo $n \\ge n_0$. Definiendo $M = \\max\\{|a_1|, |a_2|, \\dots, |a_{n_0-1}|, |L|+1\\}$, resulta $|a_n| \\le M$ para todo $n \\in \\N$.',
            formulaKatex: '|a_n| \\le M = \\max\\{|a_1|,\\dots,|a_{n_0-1}|,\\,|L|+1\\}\\quad \\forall n\\in\\N',
            resultKatex: '\\text{Verdadera (demostrada)}',
          },
        ],
      },
      {
        letter: 'h',
        title: '$\\nexists\\lim a_n \\land \\nexists\\lim b_n \\implies \\nexists\\lim(a_n+b_n)$',
        questionPrompt: 'Decidir V o F para 10h.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar con dos sucesiones oscilantes opuestas',
            explanation:
              'Tomando $a_n = (-1)^n$ y $b_n = -(-1)^n$, ninguna de las dos tiene límite, pero su suma es la sucesión nula:',
            formulaKatex: 'a_n + b_n = (-1)^n - (-1)^n = 0\\;\\forall n\\in\\N \\implies \\lim_{n\\to\\infty}(a_n+b_n) = 0',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Implicación Convergente ⇒ Acotada',
      formula: '\\exists\\lim_{n\\to\\infty} a_n = L\\in\\R \\implies \\exists M>0 : |a_n|\\le M\\;\\forall n\\in\\N',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 9 de 16',
    },
    examTraps: [
      {
        title: 'Creer que el recíproco 10f) es verdadero por confundir con Weierstrass',
        mistakeType: 'Omisión de hipótesis de monotonía',
        explanation:
          'Una sucesión acotada necesita además ser monótona (criterio de Weierstrass) para asegurar convergencia; si oscila como $(-1)^n$, es acotada pero no converge.',
      },
      {
        title: 'Proponer un contraejemplo particular en 10g) en lugar de demostrar',
        mistakeType: 'Error lógico en proposición verdadera',
        explanation:
          'Un ejemplo nunca demuestra una proposición universal verdadera; en 10g) es obligatorio escribir la demostración $\\varepsilon=1$ con $M=\\max\\{\\dots\\}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para refutar enunciados falsos elegí siempre los contraejemplos más simples posibles ($n$, $2n$, $1-1/n$, $(-1)^n$); así no perdés tiempo en parciales ni corrés riesgo de fallar en cuentas accesorias.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-10',
        author: 'Malena C.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿En 10d) también sirve tomar $b_n = 0$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, $b_n = 0$ cumple $|b_n| \\le 1$ y $a_n b_n = 0 \\to 0 \\ne +\\infty$; tanto $b_n = 0$, $b_n = -1$ como $b_n = (-1)^n$ son contraejemplos válidos.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F; b) F; c) F; d) F; e) F; f) F; g) V (demostrada); h) F.',
      katex: '\\text{a) F, b) F, c) F, d) F, e) F, f) F, g) V, h) F}',
    },
  },

  // =========================================================================
  // PROBLEMA 11: CÁLCULO DE 8 LÍMITES VARIADOS DE SUCESIONES (8 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-11',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 11,
    title: 'Problema 11: Cálculo de Límites de Sucesiones Variadas (8 Incisos)',
    shortTitle: 'Cálculo de límites varios (11a–11h)',
    shortSummary:
      'Resolver ocho límites de sucesiones cubriendo cocientes polinómicos, factoriales, racionalización por conjugado, sándwich trigonométrico y formas 1^∞ con número e.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 11 (Práctica 8)',
    difficulty: 'Intermedio',
    tags: ['Límites de Sucesiones', 'Factoriales', 'Conjugado', 'Número e'],
    statement: `Calcular los límites de las sucesiones, con $n \\in \\N$:
a) $\\left(\\frac{3n^2+5}{4-5n^2}\\right)$
b) $\\left(\\frac{3(n+1)!+n!}{n!-7(n+1)!-2}\\right)$
c) $\\left(\\sqrt{n^2+5}-\\sqrt{n^2+1}\\right)$
d) $\\left(\\sqrt{n}(\\sqrt{n+2}-\\sqrt{n+1})\\right)$
e) $\\left(\\frac{\\sen n}{n}\\right)$
f) $\\left(\\left(\\frac{3n-2}{3n+1}\\right)^{4n-7}\\right)$
g) $\\left(\\left(1-\\frac{1}{2n}\\right)^{n^2}\\right)$
h) $(n[\\ln(n+a)-\\ln n]),\\; a>0$`,
    initialData: [
      {
        label: 'Factorial sucesivo (b)',
        symbol: '(n+1)!',
        value: '(n+1)\\,n!',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Permite extraer factor común $n!$ (o dividir por $(n+1)!$) para cancelar la indeterminación $\\infty/\\infty$.',
        mentionInStatement: '(n+1)!',
      },
      {
        label: 'Infinitésimo × acotada (e)',
        symbol: '\\frac{1}{n}\\sen n',
        value: '|\\sen n|\\le 1',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Producto de sucesión que tiende a $0$ por una acotada.',
        mentionInStatement: '\\sen n',
      },
      {
        label: 'Formas 1^∞ (f, g, h)',
        symbol: 'e',
        value: '\\left(1+\\frac{1}{u_n}\\right)^{u_n}\\to e',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'En f) da $e^{-4}$, en g) da $e^{-\\infty}=0$, y en h) $\\ln\\left((1+a/n)^n\\right)\\to a$.',
        mentionInStatement: 'n[\\ln(n+a)-\\ln n]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Inciso f): ((3n - 2) / (3n + 1))^(4n - 7) convergiendo a e⁻⁴ ≈ 0,0183',
      subtitle: 'Aunque los primeros términos alternan o cambian rápido, rápidamente se estabiliza en e⁻⁴.',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [1.5, 21],
      yRange: [-0.04, 0.65],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow((3*n - 2) / (3*n + 1), 4*n - 7)',
        nMin: 2,
        nMax: 20,
        initialN: 16,
        limitL: Math.exp(-4),
      },
    },
    glossary: [
      {
        symbol: '\\ln(n+a)-\\ln n',
        name: 'Diferencia de logaritmos',
        description: 'Se agrupa como $\\ln\\left(\\frac{n+a}{n}\\right)=\\ln\\left(1+\\frac{a}{n}\\right)$ y el factor $n$ sube como exponente.',
        value: '\\ln\\left(1+\\frac{a}{n}\\right)^n',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Catálogo completo de indeterminaciones en sucesiones: $\\infty/\\infty$ racional y factorial, $\\infty-\\infty$ con raíces, $0\\times\\text{acotada}$ y $1^\\infty$.',
      referenceSystem:
        'Álgebra de límites, multiplicación por conjugado, Teorema de Intercalación y límite fundamental $e$.',
      roadmap:
        'Dividir por grado/factorial dominante en a), b) → racionalizar con conjugado en c), d) → acotar $|\\sen n|\\le 1$ en e) → reducir a potencia de $e$ en f), g), h).',
    },
    sections: [
      {
        letter: 'a',
        title: '$\\lim_{n\\to\\infty} \\frac{3n^2+5}{4-5n^2}$',
        questionPrompt: 'Calcular lim (3n²+5)/(4-5n²).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dividir por $n^2$',
            explanation: 'Dividimos numerador y denominador por la mayor potencia $n^2$:',
            formulaKatex: '\\lim_{n\\to\\infty}\\frac{3+5/n^2}{4/n^2-5} = \\frac{3}{-5}',
            resultKatex: '-\\frac{3}{5}',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\lim_{n\\to\\infty} \\frac{3(n+1)!+n!}{n!-7(n+1)!-2}$',
        questionPrompt: 'Calcular lim (3(n+1)!+n!)/(n!-7(n+1)!-2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Expandir $(n+1)! = (n+1)n!$ y dividir por $n\\cdot n!$',
            explanation:
              'Simplificamos escribiendo $(n+1)!=(n+1)n!$ y dividiendo todo por $(n+1)!$ (notando que $n!/(n+1)! = 1/(n+1)\\to 0$ y $2/(n+1)!\\to 0$):',
            formulaKatex: '\\lim_{n\\to\\infty}\\frac{3 + \\frac{1}{n+1}}{\\frac{1}{n+1} - 7 - \\frac{2}{(n+1)!}} = \\frac{3 + 0}{0 - 7 - 0}',
            resultKatex: '-\\frac{3}{7}',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\lim_{n\\to\\infty} (\\sqrt{n^2+5}-\\sqrt{n^2+1})$',
        questionPrompt: 'Calcular lim (√(n²+5) - √(n²+1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Multiplicar y dividir por el conjugado',
            explanation: 'Eliminamos la diferencia $\\infty-\\infty$ mediante diferencia de cuadrados:',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{(n^2+5)-(n^2+1)}{\\sqrt{n^2+5}+\\sqrt{n^2+1}} = \\lim_{n\\to\\infty} \\frac{4}{\\sqrt{n^2+5}+\\sqrt{n^2+1}}',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\lim_{n\\to\\infty} \\sqrt{n}(\\sqrt{n+2}-\\sqrt{n+1})$',
        questionPrompt: 'Calcular lim √n(√(n+2) - √(n+1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Racionalizar y dividir por $\\sqrt{n}$',
            explanation: 'Multiplicamos por el conjugado de la diferencia y sacamos factor común $\\sqrt{n}$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{\\sqrt{n}\\cdot 1}{\\sqrt{n+2}+\\sqrt{n+1}} = \\lim_{n\\to\\infty} \\frac{1}{\\sqrt{1+2/n}+\\sqrt{1+1/n}} = \\frac{1}{1+1}',
            resultKatex: '\\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'e',
        title: '$\\lim_{n\\to\\infty} \\frac{\\sen n}{n}$',
        questionPrompt: 'Calcular lim (sen n)/n.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar Teorema de Intercalación ($0 \\times$ acotada)',
            explanation:
              'Como $-1 \\le \\sen n \\le 1$ para todo $n\\in\\N$, se verifica $-\\frac{1}{n} \\le \\frac{\\sen n}{n} \\le \\frac{1}{n}$, y ambos extremos tienden a $0$:',
            formulaKatex: '-\\frac{1}{n} \\le \\frac{\\sen n}{n} \\le \\frac{1}{n} \\xrightarrow{n\\to\\infty} 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'f',
        title: '$\\lim_{n\\to\\infty} \\left(\\frac{3n-2}{3n+1}\\right)^{4n-7}$',
        questionPrompt: 'Calcular lim ((3n-2)/(3n+1))^(4n-7).',
        steps: [
          {
            stepNumber: 1,
            title: 'Reescribir la base como $1 + \\frac{-3}{3n+1}$ y reducir a $e$',
            explanation:
              'Como $\\frac{3n-2}{3n+1} = 1 - \\frac{3}{3n+1}$, definimos $u_n = -\\frac{3n+1}{3} \\to -\\infty$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\left[\\left(1+\\frac{1}{u_n}\\right)^{u_n}\\right]^{\\frac{-3(4n-7)}{3n+1}} = e^{\\lim_{n\\to\\infty}\\frac{-12n+21}{3n+1}} = e^{-4}',
            resultKatex: 'e^{-4}',
          },
        ],
      },
      {
        letter: 'g',
        title: '$\\lim_{n\\to\\infty} \\left(1-\\frac{1}{2n}\\right)^{n^2}$',
        questionPrompt: 'Calcular lim (1 - 1/(2n))^(n²).',
        steps: [
          {
            stepNumber: 1,
            title: 'Expresar en términos de $u_n = -2n$ y analizar el exponente',
            explanation:
              'Escribimos $\\left(1+\\frac{1}{-2n}\\right)^{n^2} = \\left[\\left(1+\\frac{1}{-2n}\\right)^{-2n}\\right]^{-n/2}$. La base interna tiende a $e > 1$ mientras el exponente $-\\frac{n}{2} \\to -\\infty$, por lo que el límite es $e^{-\\infty} = 0$ (rigurosamente, $\\left(1-\\frac{1}{2n}\\right)^{2n} < \\frac{1}{e} < \\frac{1}{2} \\implies a_n < 2^{-n/2} \\to 0$).',
            formulaKatex: '\\left[\\left(1+\\frac{1}{-2n}\\right)^{-2n}\\right]^{-n/2} \\longrightarrow e^{-\\infty}',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'h',
        title: '$\\lim_{n\\to\\infty} n[\\ln(n+a)-\\ln n]$ ($a>0$)',
        questionPrompt: 'Calcular lim n[ln(n+a) - ln n] con a > 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Agrupar logaritmos y usar continuidad de $\\ln$',
            explanation:
              'Por propiedades del logaritmo, $n[\\ln(n+a)-\\ln n] = n\\ln\\left(\\frac{n+a}{n}\\right) = \\ln\\left[\\left(1+\\frac{a}{n}\\right)^n\\right]$. Por el inciso 9cb) y continuidad de $\\ln$ en $e^a > 0$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\ln\\left[\\left(1+\\frac{a}{n}\\right)^n\\right] = \\ln\\left(\\lim_{n\\to\\infty}\\left(1+\\frac{a}{n}\\right)^n\\right) = \\ln(e^a)',
            resultKatex: 'a',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Álgebra de límites $1^\\infty$ en sucesiones',
      formula: 'u_n \\to \\pm\\infty,\\; v_n \\to L \\implies \\left(1+\\frac{1}{u_n}\\right)^{u_n v_n} \\to e^L',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Confundir 11e) con el límite fundamental sen(n)/n = 1',
        mistakeType: 'Confusión n → ∞ vs x → 0',
        explanation:
          'El límite fundamental $\\frac{\\sen x}{x}\\to 1$ vale cuando $x \\to 0$, NO cuando $n \\to \\infty$. Para $n\\to\\infty$, $\\sen n$ está acotado entre $-1$ y $1$, luego $\\frac{\\sen n}{n} \\to 0$.',
      },
      {
        title: 'Olvidar el signo negativo al escribir (3n-2)/(3n+1) = 1 + ...',
        mistakeType: 'Error de álgebra en fracción',
        explanation:
          '$\\frac{3n-2}{3n+1} = \\frac{(3n+1)-3}{3n+1} = 1 - \\frac{3}{3n+1}$, no $1 - \\frac{2}{3n+1}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En cocientes con factoriales como 11b), dividir directamente por $(n+1)!$ es mucho más limpio que desarrollar $n!$ y evita errores con términos constantes como el $-2$ del denominador.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-11',
        author: 'Gael R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Cómo se justifica sin usar "$e^{-\\infty}$" que $(1 - \\frac{1}{2n})^{n^2} \\to 0$ en 11g)?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como $\\left(1-\\frac{1}{2n}\\right)^{-2n} \\to e > 2$, para $n$ grande vale $\\left(1-\\frac{1}{2n}\\right)^{2n} < \\frac{1}{2}$, luego $0 < \\left(1-\\frac{1}{2n}\\right)^{n^2} < \\left(\\frac{1}{2}\\right)^{n/2} \\to 0$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) -3/5; b) -3/7; c) 0; d) 1/2; e) 0; f) e⁻⁴; g) 0; h) a.',
      katex: '\\text{a) }-\\frac{3}{5},\\; \\text{b) }-\\frac{3}{7},\\; \\text{c) }0,\\; \\text{d) }\\frac{1}{2},\\; \\text{e) }0,\\; \\text{f) }e^{-4},\\; \\text{g) }0,\\; \\text{h) }a',
    },
  },

  // =========================================================================
  // PROBLEMA 12: PARÁMETROS a Y b EN LÍMITE TIPO e^-6 (SIN INCISOS)
  // =========================================================================
  {
    id: 'am1-tp8-12',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 12,
    title: 'Problema 12: Determinación de Parámetros a y b en Límite Tipo e⁻⁶',
    shortTitle: 'Parámetros a, b en límite e⁻⁶ (P12)',
    shortSummary:
      'Hallar a, b ∈ ℝ tales que lim ((an + b)/(2n + 1))^(3n) = e⁻⁶ imponiendo primero la indeterminación 1^∞ y luego igualando exponentes.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 12 (Práctica 8)',
    difficulty: 'Típico de Parcial',
    tags: ['Parámetros en Límites', 'Número e', 'Indeterminación 1^∞'],
    statement:
      'Determinar $a$ y $b \\in \\R$ de $f(n) = \\left(\\frac{an+b}{2n+1}\\right)^{3n}$ sabiendo que $\\lim_{n\\to\\infty} f(n) = e^{-6}$.',
    initialData: [
      {
        label: 'Sucesión paramétrica',
        symbol: 'f(n)',
        value: '\\left(\\frac{an+b}{2n+1}\\right)^{3n}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Para que la potencia de exponente $3n\\to+\\infty$ converja a un número positivo distinto de $1$ ($e^{-6}$), la base debe tender a $1$.',
        mentionInStatement: 'f(n) = (\\frac{an+b}{2n+1})^{3n}',
      },
      {
        label: 'Límite objetivo',
        symbol: 'L',
        value: 'e^{-6}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Pertenece al intervalo $(0; 1)$, obligando $a/2 = 1$ y fijando luego el exponente igual a $-6$.',
        mentionInStatement: 'e^{-6}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión con parámetros óptimos a = 2, b = -3: ((2n - 3)/(2n + 1))^(3n) → e⁻⁶',
      subtitle: 'Con a=2 y b=-3 la sucesión converge suavemente a e⁻⁶ ≈ 0,002479.',
      xLabel: 'n',
      yLabel: 'f(n)',
      xRange: [0.5, 22],
      yRange: [-0.05, 0.03],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow((2*n - 3) / (2*n + 1), 3*n)',
        nMin: 1,
        nMax: 20,
        initialN: 16,
        limitL: Math.exp(-6),
      },
    },
    glossary: [
      {
        symbol: '\\lim \\text{base} = 1',
        name: 'Condición necesaria para límite L ∉ {0, 1, ∞}',
        description: 'Si $\\text{base} \\to c \\ne 1$ y exponente $\\to +\\infty$, la potencia solo puede dar $0$, $1$ o diverger.',
        value: 'a = 2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon:
        'Resolución inversa de indeterminación $1^\\infty$: fijar primero $a$ para generar la base $1$ y luego despejar $b$ igualando el exponente límite de $e$.',
      referenceSystem:
        'Límite exponencial $\\lim_{n\\to\\infty}\\left(1+\\frac{1}{u_n}\\right)^{u_n}=e$.',
      roadmap:
        'Exigir $\\lim\\frac{an+b}{2n+1}=1 \\implies a=2$ → sustituir $a=2$ y reescribir $\\frac{2n+b}{2n+1}=1+\\frac{b-1}{2n+1}$ → calcular el límite en términos de $b$ e igualarlo a $e^{-6}$.',
    },
    sections: [
      {
        letter: '',
        title: 'Determinación de $a$ y $b$ mediante condición de indeterminación $1^\\infty$',
        questionPrompt: 'Determinar los valores reales de a y b.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinar $a$ exigiendo que la base tienda a $1$',
            explanation:
              'Cuando $n\\to\\infty$, el exponente $3n\\to +\\infty$ y la base tiende a $\\frac{a}{2}$. Si $\\frac{a}{2} > 1$ el límite es $+\\infty$; si $0 \\le \\frac{a}{2} < 1$ el límite es $0$; si $\\frac{a}{2} < 0$ la sucesión alterna signos y no puede converger a $e^{-6} > 0$. Por lo tanto, es imprescindible tener indeterminación $1^\\infty$:',
            formulaKatex: '\\lim_{n\\to\\infty} \\frac{an+b}{2n+1} = \\frac{a}{2} = 1 \\implies a = 2',
            resultKatex: 'a = 2',
          },
          {
            stepNumber: 2,
            title: 'Sustituir $a=2$, llevar a la forma del número $e$ y despejar $b$',
            explanation:
              'Reemplazando $a=2$, reescribimos $\\frac{2n+b}{2n+1} = 1 + \\frac{b-1}{2n+1}$. Notando que $b=1$ daría $1^{3n}=1 \\ne e^{-6}$, tomamos $b\\ne 1$ y reducimos a la forma $e$:',
            formulaKatex: '\\lim_{n\\to\\infty}\\left[\\left(1+\\frac{1}{\\frac{2n+1}{b-1}}\\right)^{\\frac{2n+1}{b-1}}\\right]^{\\frac{3n(b-1)}{2n+1}} = e^{\\frac{3(b-1)}{2}} = e^{-6}',
            resultKatex: '\\frac{3(b-1)}{2} = -6 \\implies b-1=-4 \\implies b = -3',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Inversión de indeterminación $1^\\infty$',
      formula: '\\left(\\frac{2n+b}{2n+1}\\right)^{3n} \\xrightarrow{n\\to\\infty} e^{\\frac{3(b-1)}{2}}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 16',
    },
    examTraps: [
      {
        title: 'Suponer L\'Hôpital o derivar sin justificar primero por qué a = 2',
        mistakeType: 'Omisión de condición necesaria',
        explanation:
          'En parciales hay que justificar explícitamente por qué $\\lim\\text{base} = a/2$ debe ser igual a $1$ antes de despejar $b$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para chequear tu resultado en 10 segundos, sustituí $a=2$ y $b=-3$: la resta $(2n-3)-(2n+1) = -4$ dividida por $2n+1$ multiplicada por $3n$ da coeficiente principal $\\frac{-4\\cdot 3}{2} = -6$, logrando exactamente $e^{-6}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp8-12',
        author: 'Renata P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Qué pasa en el cálculo si en $n=1$ la base $(2n-3)/(2n+1) = -1/3$ es negativa?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No hay ningún problema porque como el exponente $3n$ es entero natural, las potencias están bien definidas en todo $\\N$, y a partir de $n\\ge 2$ la base es estrictamente positiva ($1/5, 3/7, \\dots$).',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a = 2, b = -3.',
      katex: 'a = 2 \\quad ; \\quad b = -3',
    },
  },
];
