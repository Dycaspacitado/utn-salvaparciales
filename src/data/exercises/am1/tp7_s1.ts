import { Exercise } from '@/types/exercise';

export const AM1_TP7_S1_EXERCISES: Exercise[] = [
  {
    id: 'am1-tp7-01',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 1,
    title: 'Error de Aplicar Barrow Atravesando una Discontinuidad en ∫_{-2}^3 (1/x²) dx',
    shortTitle: 'Trampa de Barrow en ∫_{-2}^3 dx/x²',
    shortSummary: 'Refutar que ∫_{-2}^3 dx/x² = -5/6 mostrando que 1/x² tiene discontinuidad esencial de salto infinito en x = 0 y ambos límites impropios divergen a +∞.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 7)',
    difficulty: 'Básico',
    tags: ['Integrales Impropias', 'Segunda Especie', 'Regla de Barrow', 'Asíntota Vertical'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `¿Se verifica que $\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = -\\frac{5}{6}$?`,
    initialData: [
      {
        label: 'Integrando y singularidad',
        symbol: 'f(x) = \\frac{1}{x^2}',
        value: '0 \\in (-2; 3)',
        unit: 'A.V. en x = 0',
        colorKey: 'acceleration',
        whyThisData: 'El integrando es estrictamente positivo ($1/x^2 > 0$) pero presenta una discontinuidad infinita en $x = 0$, interior al intervalo $[-2; 3]$.',
        mentionInStatement: '∫_{-2}^3 1/x^2 dx',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Integral Impropia de 2ª Especie ∫_{-2}^3 (1/x²) dx',
      subtitle: 'La curva 1/x² > 0 tiene asíntota vertical en x = 0: ambas ramas divergen a +∞ (jamás puede dar -5/6)',
      xLabel: 'x',
      yLabel: '1/x²',
      xRange: [-2.2, 3.2],
      yRange: [0, 8],
      probeInitial: 1,
      curves: [
        {
          id: 'invx2',
          label: 'f(x) = 1/x²',
          expr: 'x != 0 ? 1 / (x * x) : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'A.V. x = 0 (singularidad)', color: '#fbbf24' },
      ],
      shadedRegion: {
        upperExpr: 'x != 0 ? 1 / (x * x) : NaN',
        xMin: -2,
        xMax: 3,
        label: 'Área no acotada (+∞)',
      },
    },
    strategy: {
      phenomenon: 'Fallo de la Regla de Barrow cuando el integrando no es continuo (ni acotado) en el intervalo $[-2; 3]$ debido a una asíntota vertical interior en $x = 0$.',
      referenceSystem: 'Partición obligatoria en el punto singular $x = 0$ en dos integrales impropias de 2ª especie con límites laterales independientes.',
      roadmap: 'Verificamos el fallo de continuidad de Barrow en $[-2; 3]$ $\\rightarrow$ partimos en $[-2; 0)$ y $(0; 3]$ como límites independientes $\\rightarrow$ comprobamos que ambos divergen a $+\\infty$.',
    },
    glossary: [
      {
        symbol: 'x = 0',
        name: 'Punto singular interior',
        description: 'Valor donde $1/x^2 \\to +\\infty$, impidiendo aplicar Barrow directamente sobre $[-2; 3]$.',
        value: '0 ∈ (-2; 3)',
        colorKey: 'acceleration',
        status: 'Dato inicial',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificar las hipótesis de la Regla de Barrow y explicar el origen del $-5/6$',
        explanation: 'Evaluar ciegamente $[-1/x]_{-2}^3 = -1/3 - 1/2 = -5/6$ es incorrecto porque $f(x) = 1/x^2$ no cumple la hipótesis fundamental de Barrow (continuidad en $[-2; 3]$); además, como $1/x^2 > 0$, una integral convergente jamás podría dar un resultado negativo:',
        theoremName: 'Regla de Barrow (verificación de hipótesis)',
        hypotheses: [
          {
            label: 'Continuidad de f en [-2; 3]',
            conditionKatex: 'f \\in C([-2; 3])',
            verified: false,
            justification: 'En $x = 0 \\in (-2; 3)$, $f(0)$ no está definida y $\\lim_{x\\to 0} \\frac{1}{x^2} = +\\infty$ (discontinuidad esencial de salto infinito).',
          },
        ],
        formulaKatex: '[-1/x]_{-2}^3 = -\\frac{1}{3} - \\frac{1}{2} = -\\frac{5}{6} \\quad \\text{(INVÁLIDO: atraviesa } x = 0\\text{)}',
        keyTakeaway: 'Está estrictamente prohibido aplicar la Regla de Barrow atravesando una asíntota vertical.',
      },
      {
        stepNumber: 2,
        title: 'Partir en $x = 0$ y resolver como dos límites de 2ª especie independientes',
        explanation: 'Reescribimos la integral impropia de 2ª especie separando en el punto singular $x = 0$:',
        formulaKatex: '\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = \\lim_{t \\to 0^-} \\int_{-2}^{t} \\frac{1}{x^2}\\,dx + \\lim_{s \\to 0^+} \\int_{s}^{3} \\frac{1}{x^2}\\,dx',
        substitutionKatex: '= \\lim_{t \\to 0^-} \\left[-\\frac{1}{x}\\right]_{-2}^t + \\lim_{s \\to 0^+} \\left[-\\frac{1}{x}\\right]_s^3 = \\lim_{t \\to 0^-}\\left(-\\frac{1}{t} - \\frac{1}{2}\\right) + \\lim_{s \\to 0^+}\\left(-\\frac{1}{3} + \\frac{1}{s}\\right) = (+\\infty) + (+\\infty)',
        resultKatex: '\\text{NO se verifica: } \\int_{-2}^{3} \\frac{1}{x^2}\\,dx \\text{ diverge a } +\\infty',
        keyTakeaway: 'Como ambos límites divergen a $+\\infty$, la integral diverge y no vale $-5/6$.',
      },
    ],
    referenceFormula: {
      title: 'Integral Impropia de 2ª Especie con Discontinuidad Interior',
      formula: '\\int_a^b f(x)\\,dx = \\lim_{t\\to c^-}\\int_a^t f(x)\\,dx + \\lim_{s\\to c^+}\\int_s^b f(x)\\,dx \\qquad (c \\in (a; b))',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 16',
    },
    examTraps: [
      {
        title: 'Aplicar Barrow directamente sin chequear las raíces del denominador',
        mistakeType: 'Error grave (violación de hipótesis)',
        explanation: 'Antes de integrar en $[a; b]$, revisá SIEMPRE si el integrando tiene asíntotas verticales dentro de $[a; b]$. Aquí $x = 0$ parte la integral en dos impropias divergentes.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Este primer ejercicio existe para vacunarte contra la trampa número uno de integrales definidas: ver una integral entre $-2$ y $3$ de $1/x^2$ (o $1/x$ en el Resumen p. 8) y aplicar Barrow sin mirar que el $0$ está en el medio!',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-01-1',
        author: 'Lucas R.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 semana',
        question: '¿Y aunque solo divergiera una de las dos mitades ([-2; 0) o (0; 3]), ya diverge toda la integral?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Exacto! Para que una integral partida en $c$ converja, AMBOS límites laterales independientes deben ser finitos. Si al menos uno diverge, toda la integral diverge.',
            votes: 20,
            timeAgo: 'Hace 1 semana',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'NO se verifica. El integrando $1/x^2 > 0$ presenta una asíntota vertical en $x = 0 \\in (-2; 3)$, por lo que no aplica Barrow directamente; al separar en $x = 0$ ambos límites divergen a $+\\infty$.',
      katex: '\\text{No se verifica: } \\int_{-2}^3 \\frac{1}{x^2}\\,dx \\text{ diverge a } +\\infty \\;(\\neq -5/6)',
    },
    linearResolution: {
      subtitle: 'Integral impropia de 2ª especie con discontinuidad infinita interior',
      incisos: [
        {
          letter: '',
          title: 'Verificación de $\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = -\\frac{5}{6}$',
          colorLegend: [
            { color: 'red', label: 'Punto singular $x = 0$ y resultado inválido $-\\frac{5}{6}$' },
            { color: 'blue', label: 'Límite izquierdo $\\cBlue{b \\to 0^-}$ en $[-2; b]$' },
            { color: 'purple', label: 'Límite derecho $\\cPurple{a \\to 0^+}$ en $[a; 3]$' },
            { color: 'teal', label: 'Primitiva $F(x) = -\\frac{1}{x}$' },
            { color: 'emerald', label: 'Conclusión de divergencia ($+\\infty$)' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La integral y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Queremos determinar si es verdadera o falsa la igualdad propuesta:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = \\cRed{-\\frac{5}{6}}',
                },
                {
                  kind: 'planList',
                  intro: 'Vamos a analizar el problema por dos caminos complementarios:',
                  items: [
                    'Chequear el signo del integrando $f(x) = \\frac{1}{x^2}$ y verificar las hipótesis de la Regla de Barrow en $[-2; 3]$.',
                    'Desdoblar la integral en la discontinuidad interior $\\cRed{x = 0}$ como dos integrales impropias de 2ª especie con límites $\\cBlue{b \\to 0^-}$ y $\\cPurple{a \\to 0^+}$.',
                    'Hallar la primitiva $\\cTeal{F(x) = -\\frac{1}{x}}$, evaluar cada límite lateral cuidando los signos y concluir.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Positividad de la integral: Si $f(x) > 0$ en su dominio dentro de $[a; b]$, toda integral convergente debe dar un número positivo; jamás puede resultar negativa.',
                    'Regla de Barrow: Exige que $f$ sea continua en todo el intervalo cerrado $[a; b]$ (en particular, definida y acotada en cada punto de $[a; b]$).',
                    'Integral impropia de 2ª especie con punto interior $c \\in (a; b)$: Se parte en $\\int_a^b f(x)\\,dx = \\lim_{\\cBlue{b_1 \\to c^-}}\\int_a^{\\cBlue{b_1}} f(x)\\,dx + \\lim_{\\cPurple{a_1 \\to c^+}}\\int_{\\cPurple{a_1}}^b f(x)\\,dx$. Converge únicamente si ambos límites existen finitos.',
                    'Primitiva de potencia: $\\int x^k\\,dx = \\frac{x^{k+1}}{k+1} + C$ ($k \\neq -1$).',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Chequeo de signo y verificación de la Regla de Barrow',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Primer alerta: el signo del integrando',
                },
                {
                  kind: 'prose',
                  text: 'Observamos que para todo real distinto de cero, el cuadrado en el denominador es estrictamente positivo:',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = \\frac{1}{x^2} > 0 \\quad \\forall x \\in \\R - \\{0\\}',
                },
                {
                  kind: 'prose',
                  text: 'Como la función está siempre por encima del eje $x$, si la integral entre $-2$ y $3$ existiera como número real tendría que ser positiva. Por eso el resultado $\\cRed{-\\frac{5}{6} < 0}$ es imposible.',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · ¿De dónde sale el $-\\frac{5}{6}$? Error de aplicar Barrow sin hipótesis',
                },
                {
                  kind: 'prose',
                  text: 'El número $\\cRed{-\\frac{5}{6}}$ aparece al buscar la primitiva de $\\frac{1}{x^2} = x^{-2}$ y evaluar directamente en los extremos $3$ y $-2$ sin verificar la continuidad en el medio:',
                },
                {
                  kind: 'math',
                  katex: '\\int \\frac{1}{x^2}\\,dx = \\int x^{-2}\\,dx = \\frac{x^{-2+1}}{-2+1} + C = \\frac{x^{-1}}{-1} + C = -x^{-1} + C = \\cTeal{-\\frac{1}{x}} + C',
                },
                {
                  kind: 'prose',
                  text: 'Si evaluamos esa primitiva directamente en $3$ y $-2$ (como si la Regla de Barrow aplicara) y sacamos común denominador $6$:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\left[\\cTeal{-\\frac{1}{x}}\\right]_{-2}^{3} &= \\left(-\\frac{1}{3}\\right) - \\left(-\\frac{1}{-2}\\right) = -\\frac{1}{3} - \\left(+\\frac{1}{2}\\right) = -\\frac{1}{3} - \\frac{1}{2} \\\\ &= -\\frac{1 \\cdot 2}{3 \\cdot 2} - \\frac{1 \\cdot 3}{2 \\cdot 3} = -\\frac{2}{6} - \\frac{3}{6} = \\frac{-2 - 3}{6} = \\cRed{-\\frac{5}{6}} \\quad \\text{(PROHIBIDO)} \\end{aligned}',
                },
                {
                  kind: 'prose',
                  text: 'Este cálculo está estrictamente prohibido porque viola las hipótesis de continuidad y acotación de la Regla de Barrow en $[-2; 3]$ al existir la singularidad $\\cRed{x = 0} \\in (-2; 3)$:',
                },
                {
                  kind: 'hypotheses',
                  theoremName: 'Regla de Barrow',
                  items: [
                    {
                      label: 'Definición y acotación en $[-2; 3]$',
                      conditionKatex: 'f(x) = \\frac{1}{x^2} \\text{ definida y acotada en } [-2; 3]',
                      verified: false,
                      justification: 'En $\\cRed{x = 0 \\in [-2; 3]}$, $f(0)$ no existe (anula el denominador) y $\\lim_{x \\to 0} \\frac{1}{x^2} = +\\infty$.',
                    },
                    {
                      label: 'Continuidad en el intervalo cerrado $[-2; 3]$',
                      conditionKatex: 'f \\in C([-2; 3])',
                      verified: false,
                      justification: 'Aunque $f$ es continua en $[-2; 0) \\cup (0; 3]$, presenta una discontinuidad esencial de 1ª especie con salto infinito (asíntota vertical) en $\\cRed{x = 0 \\in (-2; 3)}$.',
                    },
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Cuidado clave:',
                  text: 'Está estrictamente prohibido aplicar la Regla de Barrow atravesando una asíntota vertical interior. Que la primitiva exista en los bordes $-2$ y $3$ no autoriza a restarlos si $f$ explota dentro de $(-2; 3)$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Desdoblar la integral impropia de 2ª especie en $x = 0$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como la singularidad está en el punto interior $\\cRed{x = 0} \\in (-2; 3)$, partimos el intervalo en $[-2; 0)$ y $(0; 3]$ y escribimos cada tramo como un límite lateral independiente:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = \\int_{-2}^{\\cRed{0}} \\frac{1}{x^2}\\,dx + \\int_{\\cRed{0}}^{3} \\frac{1}{x^2}\\,dx = \\lim_{\\cBlue{b \\to 0^-}} \\int_{-2}^{\\cBlue{b}} \\frac{1}{x^2}\\,dx + \\lim_{\\cPurple{a \\to 0^+}} \\int_{\\cPurple{a}}^{3} \\frac{1}{x^2}\\,dx',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué usamos dos límites independientes ($b \\to 0^-$ y $a \\to 0^+$)?',
                  text: 'Porque en $[-2; \\cBlue{b}]$ ($b < 0$) y en $[\\cPurple{a}; 3]$ ($a > 0$) la función sí es continua, y ambos límites deben existir como números reales por separado para que la integral completa converja.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Hallar la primitiva y evaluar ambos límites laterales',
              blocks: [
                {
                  kind: 'subhead',
                  title: '3.1 · Primitiva de $\\frac{1}{x^2}$',
                },
                {
                  kind: 'prose',
                  text: 'Reescribimos $\\frac{1}{x^2}$ como $x^{-2}$ e integramos como potencia:',
                },
                {
                  kind: 'math',
                  katex: '\\int \\frac{1}{x^2}\\,dx = \\int x^{-2}\\,dx = \\frac{x^{-2+1}}{-2+1} + C = \\frac{x^{-1}}{-1} + C = -x^{-1} + C = \\cTeal{-\\frac{1}{x}} + C',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Tramo izquierdo: límite cuando $\\cBlue{b \\to 0^-}$',
                },
                {
                  kind: 'prose',
                  text: 'En $[-2; \\cBlue{b}]$ ($-2 < \\cBlue{b} < 0$) el integrando es continuo, así que aplicamos la Regla de Barrow entre $-2$ y $\\cBlue{b}$:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{-2}^{\\cBlue{b}} \\frac{1}{x^2}\\,dx = \\left[\\cTeal{-\\frac{1}{x}}\\right]_{-2}^{\\cBlue{b}} = \\left(-\\frac{1}{\\cBlue{b}}\\right) - \\left(-\\frac{1}{-2}\\right) = -\\frac{1}{\\cBlue{b}} - \\left(+\\frac{1}{2}\\right) = -\\frac{1}{\\cBlue{b}} - \\frac{1}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Ahora tomamos $\\cBlue{b \\to 0^-}$ y analizamos el signo del cociente: como $\\cBlue{b}$ se acerca a $0$ por valores negativos ($0^-$), el cociente $\\frac{1}{\\cBlue{b}}$ tiende a $-\\infty$, y con el signo menos adelante tiende a $+\\infty$:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cBlue{b \\to 0^-} &\\implies -\\frac{1}{\\cBlue{b}} \\to -\\frac{1}{0^-} = -(-\\infty) = +\\infty \\\\ \\lim_{\\cBlue{b \\to 0^-}} \\left(-\\frac{1}{\\cBlue{b}} - \\frac{1}{2}\\right) &= \\left(-\\frac{1}{0^-}\\right) - \\frac{1}{2} = (+\\infty) - \\frac{1}{2} = \\boxed{\\cEmerald{+\\infty}} \\end{aligned}',
                },
                {
                  kind: 'subhead',
                  title: '3.3 · Tramo derecho: límite cuando $\\cPurple{a \\to 0^+}$',
                },
                {
                  kind: 'prose',
                  text: 'En $[\\cPurple{a}; 3]$ ($0 < \\cPurple{a} < 3$) el integrando también es continuo, así que aplicamos la Regla de Barrow entre $\\cPurple{a}$ y $3$:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{\\cPurple{a}}^{3} \\frac{1}{x^2}\\,dx = \\left[\\cTeal{-\\frac{1}{x}}\\right]_{\\cPurple{a}}^{3} = \\left(-\\frac{1}{3}\\right) - \\left(-\\frac{1}{\\cPurple{a}}\\right) = -\\frac{1}{3} + \\frac{1}{\\cPurple{a}}',
                },
                {
                  kind: 'prose',
                  text: 'Ahora analizamos el signo cuando $\\cPurple{a \\to 0^+}$: como $\\cPurple{a}$ se acerca a $0$ por valores positivos ($0^+$), el cociente $+\\frac{1}{\\cPurple{a}}$ tiende a $+\\frac{1}{0^+} = +\\infty$:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{aligned} \\cPurple{a \\to 0^+} &\\implies +\\frac{1}{\\cPurple{a}} \\to +\\frac{1}{0^+} = +\\infty \\\\ \\lim_{\\cPurple{a \\to 0^+}} \\left(-\\frac{1}{3} + \\frac{1}{\\cPurple{a}}\\right) &= -\\frac{1}{3} + \\left(+\\frac{1}{0^+}\\right) = -\\frac{1}{3} + (+\\infty) = \\boxed{\\cEmerald{+\\infty}} \\end{aligned}',
                },
              ],
            },
            {
              stepNumber: 4,
              title: 'Conclusión',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como ambos límites laterales independientes existen en sentido amplio y dan $+\\infty$, la suma de los dos límites que dan $+\\infty$ diverge a $+\\infty$:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = \\lim_{\\cBlue{b \\to 0^-}} \\int_{-2}^{\\cBlue{b}} \\frac{1}{x^2}\\,dx + \\lim_{\\cPurple{a \\to 0^+}} \\int_{\\cPurple{a}}^{3} \\frac{1}{x^2}\\,dx = (+\\infty) + (+\\infty) = \\cEmerald{+\\infty} \\neq \\cRed{-\\frac{5}{6}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'red',
                  text: 'Falso: no se verifica el $-\\frac{5}{6}$ porque la integral diverge a $+\\infty$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final',
            lines: [
              {
                color: 'red',
                text: 'Falso: no se verifica que $\\int_{-2}^{3} \\frac{1}{x^2}\\,dx = -\\frac{5}{6}$.',
              },
              {
                text: 'La Regla de Barrow no aplica directamente en $[-2; 3]$ porque $f(x) = \\frac{1}{x^2}$ presenta una asíntota vertical en $x = 0 \\in (-2; 3)$.',
              },
              {
                color: 'emerald',
                text: 'Al desdoblar en $x = 0$, ambos límites laterales divergen a $+\\infty$, por lo que $\\int_{-2}^{3} \\frac{1}{x^2}\\,dx$ diverge a $+\\infty$.',
              },
            ],
          },
        },
      ],
    },
  },

  {
    id: 'am1-tp7-02',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 2,
    title: 'Clasificación de Integrales Impropias (1ª Especie, 2ª Especie, Mixta o Propia)',
    shortTitle: 'Clasificación de 8 integrales (a–h)',
    shortSummary: 'Determinar cuáles de las 8 integrales son impropias (a, b, g, h) y cuáles son propias (c, d por discontinuidad evitable; e, f por raíces fuera del intervalo).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 7)',
    difficulty: 'Intermedio',
    tags: ['Integrales Impropias', 'Taxonomía de Especie', 'Discontinuidad Evitable', 'Acotación'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Determinar si las siguientes integrales son impropias justificando la respuesta. En caso afirmativo indicar su especie:
a) $\\int_{0}^{+\\infty} \\frac{1}{x^4 + 1}\\,dx$
b) $\\int_{0}^{+\\infty} \\frac{1}{x^4 - 1}\\,dx$
c) $\\int_{-\\pi}^{\\pi/2} \\frac{\\sen x}{x}\\,dx$
d) $\\int_{0}^{\\pi/2} (\\sec x - \\tg x)\\,dx$
e) $\\int_{0}^{1} \\frac{1}{2x^2 - 3x - 2}\\,dx$
f) $\\int_{\\pi/4}^{\\pi/2} \\frac{1}{1 - 2\\sen x}\\,dx$
g) $\\int_{-1}^{4} \\frac{1}{\\sqrt{|x - 2|}}\\,dx$
h) $\\int_{-\\infty}^{2} \\frac{1}{x^2 - 1}\\,dx$`,
    initialData: [
      {
        label: 'Criterio de integral impropia',
        symbol: '\\text{1ª / 2ª especie}',
        value: 'Intervalo infinito o integrando no acotado',
        unit: 'definición',
        colorKey: 'time',
        whyThisData: 'Una integral es impropia de 1ª especie si algún extremo es $\\pm\\infty$, y de 2ª especie si el integrando no es acotado (asíntota vertical) en algún punto del intervalo. Las discontinuidades evitables (límites finitos) NO generan integral impropia.',
        mentionInStatement: 'Determinar si las siguientes integrales son impropias',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Comparación: 2a) Impropia 1/(x⁴+1) en [0; +∞) vs 2c) Propia sen(x)/x en [-π; π/2]',
      subtitle: '1/(x⁴+1) es impropia de 1ª especie por el intervalo infinito; sen(x)/x es acotada (límite 1 en x=0) y es propia',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3.2, 5],
      yRange: [-0.3, 1.3],
      probeInitial: 0,
      curves: [
        {
          id: 'i2a',
          label: '2a) 1/(x⁴ + 1) (impropia 1ª esp.)',
          expr: '1 / (pow(x, 4) + 1)',
          color: '#38bdf8',
        },
        {
          id: 'i2c',
          label: '2c) sen(x)/x (propia, evitable en 0)',
          expr: 'x != 0 ? sin(x) / x : NaN',
          color: '#34d399',
          dashed: true,
        },
      ],
      shadedRegion: {
        upperExpr: '1 / (pow(x, 4) + 1)',
        xMin: 0,
        xMax: 5,
        label: '2a) 1ª especie',
      },
    },
    strategy: {
      phenomenon: 'Discriminación entre verdaderas singularidades no acotadas/intervalos infinitos y falsas alarmas (discontinuidades evitables o raíces fuera del intervalo de integración).',
      referenceSystem: 'Integrabilidad de Riemann (funciones acotadas con finitas discontinuidades en $[a; b]$ son propias) frente a límites infinitos en extremos o puntos interiores.',
      roadmap: 'Inspeccionamos intervalo $[a; b]$ (¿hay $\\pm\\infty$?) $\\rightarrow$ buscamos ceros de denominadores o asíntotas dentro de $[a; b]$ $\\rightarrow$ en los puntos problemáticos calculamos el límite para distinguir evitable (propia) de salto infinito (2ª especie).',
    },
    glossary: [
      {
        symbol: '\\text{1ª especie}',
        name: 'Intervalo no acotado',
        description: 'Al menos un extremo de integración es $+\\infty$ o $-\\infty$, siendo el integrando acotado.',
        value: '2a)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\text{2ª especie}',
        name: 'Integrando no acotado',
        description: 'Intervalo finito $[a; b]$ donde el integrando tiene límite infinito en al menos un punto de $[a; b]$.',
        value: '2g)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\text{Mixta (1ª y 2ª)}',
        name: 'Intervalo infinito + asíntota vertical',
        description: 'Combina extremo $\\pm\\infty$ con singularidad no acotada en el dominio de integración.',
        value: '2b), 2h)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): ∫₀^{+∞} 1/(x⁴ + 1) dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} \\frac{1}{x^4 + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar intervalo y continuidad del integrando',
            explanation: 'Como $x^4 + 1 \\ge 1 > 0$ para todo $x \\in \\R$, el integrando es continuo y acotado en todo $[0; +\\infty)$, pero el intervalo de integración es infinito:',
            formulaKatex: '\\text{Intervalo } [0; +\\infty) \\text{ no acotado}, \\qquad x^4 + 1 \\ge 1 > 0',
            resultKatex: '\\text{ES IMPROPIA de 1ª especie}',
            keyTakeaway: 'Intervalo no acotado con integrando continuo define una impropia de 1ª especie.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): ∫₀^{+∞} 1/(x⁴ - 1) dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} \\frac{1}{x^4 - 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Detectar extremo $+\\infty$ y raíz interior $x = 1$',
            explanation: 'El intervalo $[0; +\\infty)$ no es acotado, y además $x^4 - 1 = (x-1)(x+1)(x^2+1)$ se anula en $x = 1 \\in (0; +\\infty)$, donde $\\lim_{x\\to 1}\\frac{1}{x^4-1} = \\pm\\infty$:',
            formulaKatex: '\\text{Extremo } +\\infty \\;(\\text{1ª especie}) \\;\\land\\; \\lim_{x\\to 1^{\\pm}}\\frac{1}{x^4 - 1} = \\pm\\infty \\;(\\text{2ª especie en } x=1)',
            resultKatex: '\\text{ES IMPROPIA mixta (de 1ª y 2ª especie)}',
            keyTakeaway: 'Reúne simultáneamente intervalo infinito y asíntota vertical interior.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): ∫_{-π}^{π/2} (sen x / x) dx',
        questionPrompt: 'Analizar $\\int_{-\\pi}^{\\pi/2} \\frac{\\sen x}{x}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar acotación en el punto $x = 0$',
            explanation: 'El intervalo $[-\\pi; \\pi/2]$ es cerrado y acotado. El único punto donde el integrando no está definido es $x = 0$, pero allí presenta discontinuidad evitable con límite finito:',
            formulaKatex: '\\lim_{x \\to 0} \\frac{\\sen x}{x} = 1 \\;(\\text{finito}) \\implies f \\text{ es acotada en } [-\\pi; \\pi/2]',
            resultKatex: '\\text{NO es impropia (integral propia)}',
            keyTakeaway: 'Una discontinuidad evitable en un intervalo acotado mantiene la integrabilidad de Riemann (no es impropia).',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): ∫₀^{π/2} (sec x - tg x) dx',
        questionPrompt: 'Analizar $\\int_{0}^{\\pi/2} (\\sec x - \\tg x)\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver la indeterminación $\\infty - \\infty$ en $x \\to \\frac{\\pi}{2}^-$',
            explanation: 'Aunque por separado $\\sec x$ y $\\tg x$ divergen en $x = \\pi/2$, su diferencia tiende a un límite finito:',
            formulaKatex: '\\sec x - \\tg x = \\frac{1 - \\sen x}{\\cos x} = \\frac{1 - \\sen^2 x}{\\cos x(1 + \\sen x)} = \\frac{\\cos x}{1 + \\sen x} \\xrightarrow{x \\to \\frac{\\pi}{2}^-} \\frac{0}{2} = 0',
            resultKatex: '\\text{NO es impropia (discontinuidad evitable en } \\pi/2\\text{; función acotada)}',
            keyTakeaway: 'No juzgar por términos aislados: siempre simplificá $\\sec x - \\tg x$ antes de asumir una asíntota vertical.',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): ∫₀¹ 1/(2x² - 3x - 2) dx',
        questionPrompt: 'Analizar $\\int_{0}^{1} \\frac{1}{2x^2 - 3x - 2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Hallar las raíces del denominador y comparar con $[0; 1]$',
            explanation: 'Resolvemos $2x^2 - 3x - 2 = 0$: $x = \\frac{3 \\pm \\sqrt{9 + 16}}{4}$, dando $x_1 = 2$ y $x_2 = -1/2$. Ninguna pertenece a $[0; 1]$:',
            formulaKatex: '2x^2 - 3x - 2 = 2(x - 2)\\left(x + \\frac{1}{2}\\right) \\neq 0 \\quad \\forall x \\in [0; 1]',
            resultKatex: '\\text{NO es impropia (integrando continuo en } [0; 1]\\text{)}',
            keyTakeaway: 'Las raíces fuera del intervalo de integración no afectan a la integral definida.',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): ∫_{π/4}^{π/2} 1/(1 - 2 sen x) dx',
        questionPrompt: 'Analizar $\\int_{\\pi/4}^{\\pi/2} \\frac{1}{1 - 2\\sen x}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar si $1 - 2\\sen x$ se anula en $[\\pi/4; \\pi/2]$',
            explanation: 'En el intervalo cerrado $[\\pi/4; \\pi/2]$, $\\sen x$ crece desde $\\frac{\\sqrt{2}}{2} \\approx 0{,}707$ hasta $1$. Como nunca vale $1/2 = 0{,}5$, el denominador no se anula:',
            formulaKatex: 'x \\in \\left[\\frac{\\pi}{4};\\, \\frac{\\pi}{2}\\right] \\implies \\frac{\\sqrt{2}}{2} \\le \\sen x \\le 1 \\implies -1 \\le 1 - 2\\sen x \\le 1 - \\sqrt{2} < 0',
            resultKatex: '\\text{NO es impropia (integrando continuo en } [\\pi/4; \\pi/2]\\text{)}',
            keyTakeaway: 'Las raíces $\\pi/6$ y $5\\pi/6$ quedan fuera de $[\\pi/4; \\pi/2]$.',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): ∫_{-1}^4 1/√|x - 2| dx',
        questionPrompt: 'Analizar $\\int_{-1}^{4} \\frac{1}{\\sqrt{|x - 2|}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Detectar singularidad no acotada en $x = 2 \\in (-1; 4)$',
            explanation: 'El intervalo $[-1; 4]$ es acotado, pero en el punto interior $x = 2$ el denominador se anula y el integrando crece sin cota:',
            formulaKatex: '\\lim_{x \\to 2} \\frac{1}{\\sqrt{|x - 2|}} = +\\infty \\qquad (2 \\in [-1; 4])',
            resultKatex: '\\text{ES IMPROPIA de 2ª especie}',
            keyTakeaway: 'Intervalo acotado con asíntota vertical interior en $x = 2$ caracteriza a la 2ª especie.',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): ∫_{-∞}^2 1/(x² - 1) dx',
        questionPrompt: 'Analizar $\\int_{-\\infty}^{2} \\frac{1}{x^2 - 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Detectar extremo $-\\infty$ y asíntotas verticales en $x = -1$ y $x = 1$',
            explanation: 'El intervalo $(-\\infty; 2]$ es no acotado (1ª especie) y además contiene a las dos raíces $x = -1$ y $x = 1$ de $x^2 - 1 = 0$, donde el integrando tiende a $\\pm\\infty$:',
            formulaKatex: '\\text{Extremo } -\\infty \\;(\\text{1ª especie}) \\;\\land\\; x = \\pm 1 \\in (-\\infty; 2] \\;(\\text{2ª especie})',
            resultKatex: '\\text{ES IMPROPIA mixta (de 1ª y 2ª especie)}',
            keyTakeaway: 'Contiene tanto extremo infinito como discontinuidades esenciales de salto infinito interiores.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Clasificación Oficial de Integrales Impropias',
      formula: '\\text{1ª especie: } \\pm\\infty \\text{ en extremos}; \\qquad \\text{2ª especie: } \\lim_{x\\to c} |f(x)| = +\\infty \\; (c\\in[a;b])',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Clasificar c) y d) como impropias solo porque el denominador se anula',
        mistakeType: 'Error clásico con discontinuidades evitables',
        explanation: 'Que un punto no pertenezca al dominio ($x=0$ en $\\sen x / x$, o $x=\\pi/2$ en $\\sec x - \\tg x$) NO alcanza para que sea impropia: el integrando debe ser NO ACOTADO (límite infinito), y en ambos incisos el límite es finito.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'El ejercicio 2 está diseñado como filtro conceptual de parcial: de los 8 ítems, solo a), b), g) y h) son impropias; c) y d) tienen discontinuidad evitable, y e) y f) tienen raíces fuera del intervalo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-02-1',
        author: 'Carla M.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Cómo me di cuenta rápido en d) de que sec x - tg x no tiende a infinito en π/2?',
        votes: 14,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Siempre que veas $\\sec x - \\tg x$ como $\\infty - \\infty$, pasalo a senos y cosenos ($\\frac{1-\\sen x}{\\cos x}$) y multiplicá por el conjugado $1 + \\sen x$: queda $\\frac{\\cos x}{1+\\sen x} \\to 0$!',
            votes: 22,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Son impropias únicamente a) (1ª especie), b) (mixta: 1ª y 2ª especie), g) (2ª especie) y h) (mixta: 1ª y 2ª especie). Los ítems c), d), e) y f) son integrales propias.',
      katex: '\\text{Impropias: a) 1ª esp., b) mixta, g) 2ª esp., h) mixta; } \\quad \\text{Propias: c), d), e), f)}',
    },
  },

  {
    id: 'am1-tp7-03',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 3,
    title: 'Convergencia de 12 Integrales Impropias por Definición (Límites Explícitos)',
    shortTitle: 'Convergencia por definición (a–l)',
    shortSummary: 'Resolver las 12 integrales impropias a)–l) reescribiéndolas como límites de integrales propias e indicando el valor exacto cuando convergen.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 7)',
    difficulty: 'Avanzado',
    tags: ['Integrales Impropias', 'Definición por Límite', 'Sustitución y Partes', 'Convergencia y Divergencia'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Analice la convergencia de las siguientes integrales impropias utilizando la definición, y en el caso que converja indique a qué valor:
a) $\\int_{0}^{+\\infty} \\frac{\\arctg x}{x^2 + 1}\\,dx$
b) $\\int_{0}^{2} \\frac{x^5}{\\sqrt{4 - x^2}}\\,dx$
c) $\\int_{1}^{+\\infty} \\frac{\\sqrt{x}}{x + 1}\\,dx$
d) $\\int_{0}^{+\\infty} e^{-x}\\sen x\\,dx$
e) $\\int_{-\\infty}^{0} x e^{-3x^2}\\,dx$
f) $\\int_{1}^{+\\infty} \\frac{x}{(x^2 + 1)^4}\\,dx$
g) $\\int_{0}^{1} \\ln x\\,dx$
h) $\\int_{0}^{+\\infty} \\ln x\\,dx$
i) $\\int_{0}^{2} \\frac{1}{(x - 1)(x - 3)}\\,dx$
j) $\\int_{-\\infty}^{+\\infty} e^{-|x - 2|}\\,dx$
k) $\\int_{0}^{+\\infty} \\sen x\\,dx$
l) $\\int_{0}^{+\\infty} (2 + \\sen x)\\,dx$`,
    initialData: [
      {
        label: 'Método obligatorio',
        symbol: '\\lim \\int',
        value: 'Definición explícita',
        unit: '1ª y 2ª especie',
        colorKey: 'velocity',
        whyThisData: 'Toda integral impropia debe reescribirse como límite de una integral propia sobre un intervalo cerrado interior al dominio de continuidad (partiendo si hay dos extremos impropios o singularidad interior).',
        mentionInStatement: 'utilizando la definición',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Ejemplo Convergente 3a): ∫₀ᵇ arctg(x)/(x² + 1) dx → π²/8 ≈ 1,2337',
      subtitle: 'Mové el límite superior b para comprobar cómo el área acumulada se estabiliza hacia π²/8',
      xLabel: 'x',
      yLabel: 'arctg(x)/(x²+1)',
      xRange: [0, 8],
      yRange: [0, 0.7],
      probeInitial: 2,
      curves: [
        {
          id: 'f3a',
          label: 'f(x) = arctg(x) / (x² + 1)',
          expr: 'x >= 0 ? atan(x) / (x*x + 1) : NaN',
          color: '#38bdf8',
        },
      ],
      shadedRegion: {
        upperExpr: 'atan(x) / (x*x + 1)',
        xMin: 0,
        xMax: 8,
        label: 'Área acumulada hasta b',
        interactiveUpperSlider: {
          min: 1,
          max: 8,
          step: 0.5,
          initial: 5,
          label: 'Límite superior b',
        },
      },
    },
    strategy: {
      phenomenon: 'Evaluación directa de convergencia o divergencia mediante cálculo de primitivas (sustitución, partes, fracciones simples) seguido de paso al límite en los extremos impropios.',
      referenceSystem: 'Definición de integral impropia de 1ª especie ($b\\to+\\infty$, $a\\to-\\infty$), 2ª especie ($t\\to a^+$, $t\\to b^-$) y partición obligatoria en singularidades interiores (i) o integrales doblemente impropias (h, j).',
      roadmap: 'Reescribimos cada inciso como límite explícito $\\rightarrow$ aplicamos Barrow en el intervalo propio $\\rightarrow$ evaluamos el límite resultante (pudiendo usar L\'Hôpital en $t\\ln t$ en g).',
    },
    glossary: [
      {
        symbol: '\\text{CV / No CV}',
        name: 'Convergente / No convergente',
        description: 'Converge si el límite (o la suma de límites independientes) existe finito; diverge si da $\\pm\\infty$ o no existe.',
        value: 'a,b,d,e,f,g,j CV; c,h,i,k,l No CV',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): ∫₀^{+∞} arctg(x)/(x² + 1) dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} \\frac{\\arctg x}{x^2 + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $u = \\arctg x$ y paso al límite $b \\to +\\infty$',
            explanation: 'Con $u = \\arctg x$, $du = \\frac{dx}{x^2 + 1}$, la primitiva es $\\frac{(\\arctg x)^2}{2}$:',
            formulaKatex: '\\lim_{b \\to +\\infty} \\int_{0}^{b} \\frac{\\arctg x}{x^2 + 1}\\,dx = \\lim_{b \\to +\\infty} \\left[\\frac{(\\arctg x)^2}{2}\\right]_{0}^{b} = \\lim_{b \\to +\\infty} \\frac{(\\arctg b)^2}{2}',
            resultKatex: '\\text{Converge a } \\frac{(\\pi/2)^2}{2} = \\frac{\\pi^2}{8}',
            keyTakeaway: 'Recordá que $\\lim_{b\\to+\\infty}\\arctg b = \\pi/2$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): ∫₀² x⁵ / √(4 - x²) dx',
        questionPrompt: 'Analizar $\\int_{0}^{2} \\frac{x^5}{\\sqrt{4 - x^2}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: '2ª especie en $x = 2^-$; sustituir $u = 4 - x^2$',
            explanation: 'El denominador se anula en $x = 2$. Con $u = 4 - x^2$, $x^2 = 4 - u$, $x\\,dx = -\\frac{du}{2}$:',
            formulaKatex: '\\lim_{t \\to 2^-} \\int_{0}^{t} \\frac{x^5}{\\sqrt{4 - x^2}}\\,dx = \\lim_{t \\to 2^-} \\frac{1}{2}\\int_{4 - t^2}^{4} \\left(16 u^{-1/2} - 8 u^{1/2} + u^{3/2}\\right)du',
            substitutionKatex: '= \\lim_{t \\to 2^-} \\left[16 u^{1/2} - \\frac{8}{3}u^{3/2} + \\frac{1}{5}u^{5/2}\\right]_{4 - t^2}^{4} = \\left(32 - \\frac{64}{3} + \\frac{32}{5}\\right) - 0',
            resultKatex: '\\text{Converge a } \\frac{256}{15}',
            keyTakeaway: 'El exponente impar $x^5$ deja libre un factor $x\\,dx$, facilitando la sustitución $u = 4 - x^2$.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): ∫₁^{+∞} √x / (x + 1) dx',
        questionPrompt: 'Analizar $\\int_{1}^{+\\infty} \\frac{\\sqrt{x}}{x + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $u = \\sqrt{x}$ ($x = u^2, dx = 2u\\,du$) y división previa',
            explanation: 'Al sustituir $u = \\sqrt{x}$ obtenemos una fracción impropia de polinomios que dividimos antes de integrar:',
            formulaKatex: '\\lim_{b \\to +\\infty} \\int_{1}^{\\sqrt{b}} \\frac{2u^2}{u^2 + 1}\\,du = \\lim_{b \\to +\\infty} 2\\int_{1}^{\\sqrt{b}} \\left(1 - \\frac{1}{u^2 + 1}\\right)du',
            substitutionKatex: '= \\lim_{b \\to +\\infty} 2\\left(\\sqrt{b} - \\arctg\\sqrt{b} - 1 + \\frac{\\pi}{4}\\right) = +\\infty',
            resultKatex: '\\text{Diverge (No CV)}',
            keyTakeaway: 'Asintóticamente el integrando se comporta como $1/\\sqrt{x}$ ($p = 1/2 \\le 1$), por eso diverge.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): ∫₀^{+∞} e^{-x} sen x dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} e^{-x}\\sen x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integrar por partes cíclica y tomar límite $b \\to +\\infty$',
            explanation: 'Aplicando dos veces integración por partes resulta la primitiva $-\\frac{e^{-x}}{2}(\\sen x + \\cos x)$. Evaluando de $0$ a $b$:',
            formulaKatex: '\\lim_{b \\to +\\infty} \\left[-\\frac{e^{-x}}{2}(\\sen x + \\cos x)\\right]_{0}^{b} = \\lim_{b \\to +\\infty} \\left(-\\frac{e^{-b}}{2}(\\sen b + \\cos b)\\right) + \\frac{1}{2}(0 + 1)',
            resultKatex: '\\text{Converge a } \\frac{1}{2}',
            keyTakeaway: 'Como $e^{-b} \\to 0$ y $|\\sen b + \\cos b| \\le 2$, el primer término se anula por infinitésimo por acotada.',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): ∫_{-∞}⁰ x e^{-3x²} dx',
        questionPrompt: 'Analizar $\\int_{-\\infty}^{0} x e^{-3x^2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $u = -3x^2$ ($du = -6x\\,dx$) y límite $a \\to -\\infty$',
            explanation: 'Calculamos la primitiva $-\\frac{1}{6}e^{-3x^2}$ y tomamos el límite en el extremo inferior:',
            formulaKatex: '\\lim_{a \\to -\\infty} \\left[-\\frac{1}{6}e^{-3x^2}\\right]_{a}^{0} = \\lim_{a \\to -\\infty} \\left(-\\frac{1}{6} + \\frac{1}{6}e^{-3a^2}\\right)',
            resultKatex: '\\text{Converge a } -\\frac{1}{6}',
            keyTakeaway: 'Para $a \\to -\\infty$, $-3a^2 \\to -\\infty$ y por ello $e^{-3a^2} \\to 0$.',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): ∫₁^{+∞} x / (x² + 1)⁴ dx',
        questionPrompt: 'Analizar $\\int_{1}^{+\\infty} \\frac{x}{(x^2 + 1)^4}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $u = x^2 + 1$ ($du = 2x\\,dx$)',
            explanation: 'La primitiva es $\\frac{1}{2}\\cdot\\frac{(x^2+1)^{-3}}{-3} = -\\frac{1}{6(x^2+1)^3}$:',
            formulaKatex: '\\lim_{b \\to +\\infty} \\left[-\\frac{1}{6(x^2 + 1)^3}\\right]_{1}^{b} = \\lim_{b \\to +\\infty} \\left(-\\frac{1}{6(b^2 + 1)^3} + \\frac{1}{6 \\cdot 2^3}\\right)',
            resultKatex: '\\text{Converge a } \\frac{1}{48}',
            keyTakeaway: 'El término en $b$ tiende a $0$ y queda $1/(6\\cdot 8) = 1/48$.',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): ∫₀¹ ln x dx',
        questionPrompt: 'Analizar $\\int_{0}^{1} \\ln x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: '2ª especie en $x = 0^+$; integrar por partes ($u = \\ln x, dv = dx$)',
            explanation: 'Con primitiva $x\\ln x - x$, tomamos el límite $t \\to 0^+$ aplicando L\'Hôpital en $\\lim_{t\\to 0^+} t\\ln t = \\lim_{t\\to 0^+}\\frac{\\ln t}{1/t} = \\lim_{t\\to 0^+} (-t) = 0$:',
            formulaKatex: '\\lim_{t \\to 0^+} \\big[x\\ln x - x\\big]_{t}^{1} = (0 - 1) - \\lim_{t \\to 0^+}(t\\ln t - t) = -1 - 0',
            resultKatex: '\\text{Converge a } -1',
            keyTakeaway: 'Aunque $\\ln x \\to -\\infty$ en $0^+$, su área neta encerrada hasta $1$ es finita e igual a $-1$.',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): ∫₀^{+∞} ln x dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} \\ln x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar en $c = 1$ (mixta: 2ª especie en $0^+$ y 1ª en $+\\infty$)',
            explanation: 'Partimos en $x = 1$: ya sabemos del inciso g) que $\\int_0^1 \\ln x\\,dx = -1$, pero en $[1; +\\infty)$:',
            formulaKatex: '\\int_{1}^{+\\infty} \\ln x\\,dx = \\lim_{b \\to +\\infty} \\big[x\\ln x - x\\big]_{1}^{b} = \\lim_{b \\to +\\infty} \\big(b(\\ln b - 1) + 1\\big) = +\\infty',
            resultKatex: '\\text{Diverge (No CV)}',
            keyTakeaway: 'Que la primera mitad converja no basta: como diverge en $[1; +\\infty)$, toda la integral diverge.',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i): ∫₀² 1 / ((x - 1)(x - 3)) dx',
        questionPrompt: 'Analizar $\\int_{0}^{2} \\frac{1}{(x - 1)(x - 3)}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Detectar singularidad interior en $x = 1 \\in (0; 2)$ y partir',
            explanation: 'Por fracciones simples $\\frac{1}{(x-1)(x-3)} = \\frac{1/2}{x-3} - \\frac{1/2}{x-1}$, cuya primitiva es $\\frac{1}{2}\\ln\\left|\\frac{x-3}{x-1}\\right|$. Analizando ya la primera integral en $[0; 1)$:',
            formulaKatex: '\\int_{0}^{1} \\frac{dx}{(x-1)(x-3)} = \\lim_{t \\to 1^-} \\left[\\frac{1}{2}\\ln\\left|\\frac{x-3}{x-1}\\right|\\right]_{0}^{t} = \\lim_{t \\to 1^-} \\frac{1}{2}\\left(\\ln\\left|\\frac{t-3}{t-1}\\right| - \\ln 3\\right) = +\\infty',
            resultKatex: '\\text{Diverge (No CV)}',
            keyTakeaway: 'Apenas una de las dos integrales partidas en $x = 1$ diverge, toda la integral impropia diverge.',
          },
        ],
      },
      {
        letter: 'j',
        title: 'Inciso j): ∫_{-∞}^{+∞} e^{-|x - 2|} dx',
        questionPrompt: 'Analizar $\\int_{-\\infty}^{+\\infty} e^{-|x - 2|}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Partir en $x = 2$ (vértice del valor absoluto y doble impropia)',
            explanation: 'Separamos en $(-\\infty; 2]$ (donde $|x-2| = 2 - x$) y $[2; +\\infty)$ (donde $|x-2| = x - 2$) con límites independientes:',
            formulaKatex: '\\lim_{a \\to -\\infty} \\int_{a}^{2} e^{x - 2}\\,dx + \\lim_{b \\to +\\infty} \\int_{2}^{b} e^{-(x - 2)}\\,dx',
            substitutionKatex: '= \\lim_{a \\to -\\infty}\\big(1 - e^{a - 2}\\big) + \\lim_{b \\to +\\infty}\\big(-e^{-(b - 2)} + 1\\big) = 1 + 1',
            resultKatex: '\\text{Converge a } 2',
            keyTakeaway: 'Ambas colas exponenciales convergen independientemente a $1$, sumando $2$.',
          },
        ],
      },
      {
        letter: 'k',
        title: 'Inciso k): ∫₀^{+∞} sen x dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} \\sen x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar el límite oscilante de $-\\cos x$ cuando $b \\to +\\infty$',
            explanation: 'Calculamos el límite de la integral propia en $[0; b]$:',
            formulaKatex: '\\lim_{b \\to +\\infty} \\int_{0}^{b} \\sen x\\,dx = \\lim_{b \\to +\\infty} \\big[-\\cos x\\big]_{0}^{b} = \\lim_{b \\to +\\infty} (1 - \\cos b)',
            resultKatex: '\\text{Diverge por oscilación (No CV; } \\nexists \\lim_{b\\to+\\infty}(1-\\cos b)\\text{)}',
            keyTakeaway: 'Aunque $\\sen x$ es acotada y promedia $0$, su integral indefinida oscila entre $0$ y $2$ sin límite.',
          },
        ],
      },
      {
        letter: 'l',
        title: 'Inciso l): ∫₀^{+∞} (2 + sen x) dx',
        questionPrompt: 'Analizar $\\int_{0}^{+\\infty} (2 + \\sen x)\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar $\\lim_{b \\to +\\infty} [2x - \\cos x]_0^b$',
            explanation: 'Integrando $2 + \\sen x$ en $[0; b]$ resulta $2b - \\cos b + 1$. Como $|\\cos b| \\le 1$ y $2b \\to +\\infty$:',
            formulaKatex: '\\lim_{b \\to +\\infty} \\int_{0}^{b} (2 + \\sen x)\\,dx = \\lim_{b \\to +\\infty} (2b - \\cos b + 1) = +\\infty',
            resultKatex: '\\text{Diverge a } +\\infty \\text{ (No CV)}',
            keyTakeaway: 'Como $2 + \\sen x \\ge 1$, el área bajo la curva crece al menos linealmente sin cota.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definiciones de Convergencia de 1ª y 2ª Especie',
      formula: '\\int_a^{+\\infty} f(x)\\,dx = \\lim_{b\\to+\\infty}\\int_a^b f(x)\\,dx, \\qquad \\int_a^b f(x)\\,dx = \\lim_{t\\to b^-}\\int_a^t f(x)\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Evaluar ∫_{-∞}^{+∞} tomando un único límite simétrico lim_{b→+∞} ∫_{-b}^b en lugar de partir en c',
        mistakeType: 'Confusión entre convergencia estricta y Valor Principal',
        explanation: 'Para convergencia estricta de $\\int_{-\\infty}^{+\\infty} f(x)\\,dx$, los límites $a \\to -\\infty$ y $b \\to +\\infty$ deben existir por SEPARADO. Aquí en j) ambos existen y suman $2$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En el parcial siempre identificá primero si hay singularidad interior (como en h e i) antes de calcular ninguna primitiva: partir la integral al inicio evita el error grave de atravesar una asíntota.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-03-1',
        author: 'Martín V.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿En el inciso i) hace falta calcular también la segunda parte ∫₁² si ∫₀¹ ya dio +∞?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No hace falta! Al demostrar rigurosamente que $\\int_0^1 \\frac{dx}{(x-1)(x-3)} = +\\infty$, por definición la integral completa en $[0; 2]$ ya diverge (además la parte en $(1; 2]$ da $-\\infty$, nunca se pueden cancelar $+\\infty - \\infty$).',
            votes: 18,
            timeAgo: 'Hace 5 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Convergen: a) $\\pi^2/8$, b) $256/15$, d) $1/2$, e) $-1/6$, f) $1/48$, g) $-1$, j) $2$. Divergen (No CV): c), h), i), k), l).',
      katex: 'a)\\tfrac{\\pi^2}{8},\\; b)\\tfrac{256}{15},\\; c)\\text{No CV},\\; d)\\tfrac{1}{2},\\; e)-\\tfrac{1}{6},\\; f)\\tfrac{1}{48},\\; g)-1,\\; h)\\text{No CV},\\; i)\\text{No CV},\\; j)2,\\; k)\\text{No CV},\\; l)\\text{No CV}',
    },
  },

  {
    id: 'am1-tp7-04',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 4,
    title: 'Convergencia Estricta vs Valor Principal de Cauchy (VP)',
    shortTitle: 'Convergencia vs Valor Principal (a1–a4, b)',
    shortSummary: 'Distinguir convergencia estricta de Valor Principal de Cauchy en 4 integrales impropias (1/x, x^{-1/3}, x/(x²+1), función por tramos) e interpretar gráficamente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 7)',
    difficulty: 'Avanzado',
    tags: ['Valor Principal de Cauchy', 'Integrales Impropias', 'Cancelación Simétrica', 'Interpretación Geométrica'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `a) Analizar la convergencia de las siguientes integrales impropias. Calcular los valores principales de las mismas:
a.1) $\\int_{-2}^{3} \\frac{1}{x}\\,dx$
a.2) $\\int_{-8}^{1} \\frac{1}{\\sqrt[3]{x}}\\,dx$
a.3) $\\int_{-\\infty}^{+\\infty} \\frac{x}{x^2 + 1}\\,dx$
a.4) $\\int_{-\\infty}^{+\\infty} f(x)\\,dx$ con $f(x) = \\begin{cases} \\frac{1}{x^2} & \\text{si } x > 1 \\\\ x & \\text{si } |x| \\le 1 \\\\ \\frac{1}{x^3} & \\text{si } x < -1 \\end{cases}$
b) Visualizar en un gráfico las respuestas de a).`,
    initialData: [
      {
        label: 'Valor Principal (VP) en singularidad c',
        symbol: '\\operatorname{VP}\\int_a^b f',
        value: '\\lim_{\\varepsilon\\to 0^+}\\left(\\int_a^{c-\\varepsilon}f + \\int_{c+\\varepsilon}^b f\\right)',
        unit: 'límite simétrico',
        colorKey: 'time',
        whyThisData: 'El Valor Principal acopla ambos límites con un mismo parámetro simétrico $\\varepsilon \\to 0^+$ (o $b \\to +\\infty$ en $[-b; b]$), por lo que puede existir incluso cuando la integral impropia estricta diverge.',
        mentionInStatement: 'Calcular los valores principales',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Visualización de a.1): f(x) = 1/x en [-2; 3] (DV, pero VP = ln(3/2))',
      subtitle: 'Las áreas en [-2; -ε] y [ε; 2] se cancelan por simetría impar, dejando únicamente el área neta en [2; 3] = ln(3/2)',
      xLabel: 'x',
      yLabel: '1/x',
      xRange: [-2.2, 3.2],
      yRange: [-5, 5],
      probeInitial: 1,
      curves: [
        {
          id: 'invx',
          label: 'f(x) = 1/x',
          expr: 'x != 0 ? 1 / x : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'A.V. x = 0', color: '#fbbf24' },
      ],
      shadedRegion: {
        upperExpr: 'x != 0 ? 1 / x : NaN',
        xMin: -2,
        xMax: 3,
        label: 'Área simétrica en [-2; 2] cancelada en VP',
      },
    },
    strategy: {
      phenomenon: 'Diferencia fundamental entre convergencia estricta (límites independientes en cada extremo/singularidad) y Valor Principal de Cauchy (límite único simétrico).',
      referenceSystem: 'Partición independiente para convergencia vs acoplamiento simétrico $\\varepsilon \\to 0^+$ o $[-b; b]$ para $\\operatorname{VP}$.',
      roadmap: 'En cada ítem de a) evaluamos primero los límites independientes (si alguno diverge, es DV); luego calculamos el límite simétrico del VP; en b) explicamos la interpretación geométrica de áreas con signo.',
    },
    glossary: [
      {
        symbol: '\\operatorname{VP}',
        name: 'Valor Principal de Cauchy',
        description: 'Si la integral converge estrictamente, el VP coincide con el valor de la integral; si diverge por compensación $\\pm\\infty$, el VP puede igualmente existir.',
        value: 'ln(3/2), -9/2, 0, 1/2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a.1',
        title: 'Inciso a.1): ∫_{-2}^3 (1/x) dx',
        questionPrompt: 'Analizar convergencia y calcular el Valor Principal de $\\int_{-2}^{3} \\frac{1}{x}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar convergencia estricta separando en $x = 0$',
            explanation: 'Separamos en el punto singular interior $x = 0$ con dos límites independientes $t \\to 0^-$ y $s \\to 0^+$:',
            formulaKatex: '\\lim_{t\\to 0^-}\\int_{-2}^t \\frac{dx}{x} = \\lim_{t\\to 0^-}\\ln\\left|\\frac{t}{2}\\right| = -\\infty; \\qquad \\lim_{s\\to 0^+}\\int_s^3 \\frac{dx}{x} = \\lim_{s\\to 0^+}\\ln\\left|\\frac{3}{s}\\right| = +\\infty',
            resultKatex: '\\text{La integral impropia DIVERGE (prohibido cancelar }-\\infty + \\infty\\text{)}',
            keyTakeaway: 'Este es exactamente el error advertido en la fe de erratas del Resumen 2º p. 8: estrictamente la integral diverge.',
          },
          {
            stepNumber: 2,
            title: 'Calcular el Valor Principal de Cauchy',
            explanation: 'Retiramos un entorno simétrico $(-\\varepsilon; \\varepsilon)$ alrededor de $x = 0$ y tomamos un único límite $\\varepsilon \\to 0^+$:',
            formulaKatex: '\\operatorname{VP}\\int_{-2}^{3}\\frac{1}{x}\\,dx = \\lim_{\\varepsilon\\to 0^+}\\left(\\int_{-2}^{-\\varepsilon}\\frac{dx}{x} + \\int_{\\varepsilon}^{3}\\frac{dx}{x}\\right) = \\lim_{\\varepsilon\\to 0^+}\\big(\\ln\\varepsilon - \\ln 2 + \\ln 3 - \\ln\\varepsilon\\big)',
            resultKatex: '\\operatorname{VP} = \\ln\\left(\\frac{3}{2}\\right)',
            keyTakeaway: 'En el VP, las contribuciones simétricas en $[-2; -\\varepsilon]$ y $[\\varepsilon; 2]$ se cancelan exactamente.',
          },
        ],
      },
      {
        letter: 'a.2',
        title: 'Inciso a.2): ∫_{-8}^1 x^{-1/3} dx',
        questionPrompt: 'Analizar convergencia y calcular el Valor Principal de $\\int_{-8}^{1} \\frac{1}{\\sqrt[3]{x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar ambos límites independientes en $x = 0$',
            explanation: 'Con primitiva $\\frac{3}{2}x^{2/3}$, partimos en $x = 0$:',
            formulaKatex: '\\lim_{t\\to 0^-}\\int_{-8}^{t} x^{-1/3}\\,dx = \\lim_{t\\to 0^-}\\left[\\frac{3}{2}x^{2/3}\\right]_{-8}^{t} = 0 - \\frac{3}{2}(-8)^{2/3} = -6',
            substitutionKatex: '\\lim_{s\\to 0^+}\\int_{s}^{1} x^{-1/3}\\,dx = \\lim_{s\\to 0^+}\\left[\\frac{3}{2}x^{2/3}\\right]_{s}^{1} = \\frac{3}{2} - 0 = \\frac{3}{2}',
            resultKatex: '\\text{Converge a } -6 + \\frac{3}{2} = -\\frac{9}{2}; \\qquad \\operatorname{VP} = -\\frac{9}{2}',
            keyTakeaway: 'Cuando la integral converge estrictamente, su Valor Principal coincide con el valor de la integral.',
          },
        ],
      },
      {
        letter: 'a.3',
        title: 'Inciso a.3): ∫_{-∞}^{+∞} x / (x² + 1) dx',
        questionPrompt: 'Analizar convergencia y calcular el Valor Principal de $\\int_{-\\infty}^{+\\infty} \\frac{x}{x^2 + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar en $x = 0$ para convergencia y usar $[-b; b]$ para el VP',
            explanation: 'Partiendo en $x = 0$ con límites independientes $a \\to -\\infty$ y $b \\to +\\infty$, y primitiva $\\frac{1}{2}\\ln(x^2 + 1)$:',
            formulaKatex: '\\lim_{a\\to -\\infty}\\left[\\frac{1}{2}\\ln(x^2+1)\\right]_a^0 = -\\infty, \\qquad \\lim_{b\\to +\\infty}\\left[\\frac{1}{2}\\ln(x^2+1)\\right]_0^b = +\\infty \\implies \\text{Diverge}',
            substitutionKatex: '\\operatorname{VP}\\int_{-\\infty}^{+\\infty}\\frac{x}{x^2+1}\\,dx = \\lim_{b\\to +\\infty}\\int_{-b}^{b}\\frac{x}{x^2+1}\\,dx = \\lim_{b\\to +\\infty} 0 = 0',
            resultKatex: '\\text{Diverge}; \\qquad \\operatorname{VP} = 0',
            keyTakeaway: 'Como $\\frac{x}{x^2+1}$ es impar, el VP sobre $[-b; b]$ da $0$ aunque la integral estricta diverja.',
          },
        ],
      },
      {
        letter: 'a.4',
        title: 'Inciso a.4): ∫_{-∞}^{+∞} f(x) dx (función por tramos)',
        questionPrompt: 'Analizar convergencia y calcular el Valor Principal de $\\int_{-\\infty}^{+\\infty} f(x)\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Partir en $x = -1$ y $x = 1$ evaluando cada tramo independientemente',
            explanation: 'Descomponemos en $(-\\infty; -1)$, $[-1; 1]$ y $(1; +\\infty)$:',
            formulaKatex: '\\int_{-\\infty}^{-1}\\frac{dx}{x^3} = \\lim_{a\\to-\\infty}\\left[-\\frac{1}{2x^2}\\right]_{a}^{-1} = -\\frac{1}{2}; \\quad \\int_{-1}^{1} x\\,dx = 0; \\quad \\int_{1}^{+\\infty}\\frac{dx}{x^2} = \\lim_{b\\to+\\infty}\\left[-\\frac{1}{x}\\right]_{1}^{b} = 1',
            resultKatex: '\\text{Converge a } -\\frac{1}{2} + 0 + 1 = \\frac{1}{2}; \\qquad \\operatorname{VP} = \\frac{1}{2}',
            keyTakeaway: 'Las tres partes son finitas, por lo que la integral converge estrictamente a $1/2$ y $\\operatorname{VP} = 1/2$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Interpretación gráfica de los resultados de a)',
        questionPrompt: 'Visualizar en un gráfico las respuestas de a).',
        steps: [
          {
            stepNumber: 1,
            title: 'Interpretar geométricamente las áreas con signo y la simetría en el VP',
            explanation: 'En a.1) ($1/x$ en $[-2; 3]$), el área negativa infinita de $[-2; 0)$ y el área positiva infinita de $(0; 3]$ impiden la convergencia, pero al cortar simétricamente $[-2; -\\varepsilon]$ con $[\\varepsilon; 2]$ por imparidad solo sobrevive el área finita de $[2; 3]$, que vale $\\ln 3 - \\ln 2 = \\ln(3/2)$. En a.2) ($x^{-1/3}$), las áreas hasta $x = 0$ son finitas ($-6$ y $+3/2$, total $-9/2$). En a.3) ($x/(x^2+1)$), las colas izquierda y derecha tienen área infinita opuesta que se anula en el VP ($0$). En a.4), las tres regiones tienen área finita ($-1/2 + 0 + 1 = 1/2$):',
            formulaKatex: '\\operatorname{VP}\\int_{-2}^3 \\frac{dx}{x} = \\int_2^3 \\frac{dx}{x} = \\ln\\left(\\frac{3}{2}\\right), \\qquad \\operatorname{VP}\\int_{-\\infty}^{+\\infty} \\frac{x}{x^2+1}\\,dx = 0',
            resultKatex: '\\text{Interpretación de cancelación por simetría impar en a.1) y a.3), y áreas finitas totales en a.2) y a.4)}',
            keyTakeaway: 'El VP mide el área neta sobreviviente tras cancelar lóbulos impares de igual distancia al punto singular o al origen.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Valor Principal de Cauchy vs Convergencia Estricta',
      formula: '\\text{CV estricta} \\implies \\operatorname{VP} = \\int f; \\qquad \\text{pero } \\exists \\operatorname{VP} \\not\\implies \\text{CV estricta}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 16',
    },
    examTraps: [
      {
        title: 'Decir que ∫_{-2}^3 dx/x converge a ln(3/2)',
        mistakeType: 'Error grave advertido en CANON_AM1.md (Resumen 2º p. 8)',
        explanation: 'La integral $\\int_{-2}^3 \\frac{1}{x}\\,dx$ DIVERGE; $\\ln(3/2)$ es únicamente su Valor Principal de Cauchy!',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Nunca escribas $\\int_{-2}^3 dx/x = \\ln(3/2)$ sin el símbolo $\\operatorname{VP}$ delante: en el examen siempre hay que aclarar primero que la integral impropia diverge y luego que su Valor Principal vale $\\ln(3/2)$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-04-1',
        author: 'Diego T.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 días',
        question: '¿En a.2) no diverge aunque x = 0 anule el denominador?',
        votes: 15,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No! Es impropia de 2ª especie en $x = 0$, pero como la potencia es $p = 1/3 < 1$, el área cerca de $x = 0$ es finita y converge a $-9/2$.',
            votes: 21,
            timeAgo: 'Hace 6 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a.1) Diverge, $\\operatorname{VP} = \\ln(3/2)$. a.2) Converge a $-9/2$ ($\\operatorname{VP} = -9/2$). a.3) Diverge, $\\operatorname{VP} = 0$. a.4) Converge a $1/2$ ($\\operatorname{VP} = 1/2$).',
      katex: 'a.1)\\; \\text{DV},\\; \\operatorname{VP}=\\ln\\frac{3}{2}; \\quad a.2)\\; \\text{CV } -\\frac{9}{2}; \\quad a.3)\\; \\text{DV},\\; \\operatorname{VP}=0; \\quad a.4)\\; \\text{CV } \\frac{1}{2}',
    },
  },

  {
    id: 'am1-tp7-05',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 5,
    title: 'Fallo de Linealidad en Integrales Impropias Divergentes y Área Entre Curvas',
    shortTitle: 'Linealidad en ∫₁^{+∞} [1/x - 1/(x+1)] dx',
    shortSummary: 'Verificar que ∫₁^{+∞}[1/x - 1/(x+1)]dx = ln 2 mientras ∫₁^{+∞}(1/x)dx y ∫₁^{+∞}1/(x+1)dx divergen a +∞, e interpretar geométricamente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 7)',
    difficulty: 'Básico',
    tags: ['Integrales Impropias', 'Linealidad', 'Área Entre Curvas', 'Indeterminación ∞ - ∞'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `a) Verificar que $\\int_{1}^{+\\infty} \\left[\\frac{1}{x} - \\frac{1}{x + 1}\\right]dx \\neq \\int_{1}^{+\\infty} \\frac{1}{x}\\,dx - \\int_{1}^{+\\infty} \\frac{1}{x + 1}\\,dx$.
b) Interpretar geométricamente.`,
    initialData: [
      {
        label: 'Integrando diferencia',
        symbol: 'f(x) - g(x)',
        value: '\\frac{1}{x} - \\frac{1}{x+1} = \\frac{1}{x(x+1)}',
        unit: 'orden 1/x²',
        colorKey: 'velocity',
        whyThisData: 'Restadas primero, forman $\\frac{1}{x(x+1)}$ que decae como $1/x^2$ (convergente), mientras que cada término suelto decae como $1/x$ (divergente).',
        mentionInStatement: '1/x - 1/(x+1)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Área Entre 1/x y 1/(x + 1) en [1; +∞) → ln 2 ≈ 0,693',
      subtitle: 'El área bajo cada curva por separado es infinita, pero el área sombreada entre ambas converge a ln 2',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.8, 8],
      yRange: [0, 1.2],
      probeInitial: 2,
      curves: [
        {
          id: 'invx',
          label: 'y = 1/x',
          expr: 'x > 0 ? 1 / x : NaN',
          color: '#38bdf8',
        },
        {
          id: 'invx1',
          label: 'y = 1/(x + 1)',
          expr: 'x > -1 ? 1 / (x + 1) : NaN',
          color: '#fbbf24',
        },
      ],
      shadedRegion: {
        upperExpr: '1 / x',
        lowerExpr: '1 / (x + 1)',
        xMin: 1,
        xMax: 8,
        label: 'Área entre 1/x y 1/(x+1) → ln 2',
        interactiveUpperSlider: {
          min: 2,
          max: 8,
          step: 0.5,
          initial: 5,
          label: 'Límite superior b',
        },
      },
    },
    strategy: {
      phenomenon: 'Ilustración de que la propiedad aditiva/lineal $\\int_a^{+\\infty}(f - g) = \\int_a^{+\\infty} f - \\int_a^{+\\infty} g$ solo rige si ambas integrales impropias convergen.',
      referenceSystem: 'Definición de integral impropia en $[1; +\\infty)$ aplicada antes y después de separar los términos.',
      roadmap: 'Calculamos el miembro izquierdo agrupando los logaritmos en $\\ln\\frac{b}{b+1}$ $\\rightarrow$ comprobamos que las dos integrales separadas de la derecha divergen a $+\\infty$ $\\rightarrow$ interpretamos la franja entre ambas curvas.',
    },
    glossary: [
      {
        symbol: '\\ln 2',
        name: 'Valor de la integral agrupada',
        description: 'Área finita comprendida entre $y = 1/x$ e $y = 1/(x+1)$ para $x \\ge 1$.',
        value: '≈ 0,6931',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Verificación analítica de la desigualdad',
        questionPrompt: 'Verificar que $\\int_{1}^{+\\infty} \\left[\\frac{1}{x} - \\frac{1}{x + 1}\\right]dx \\neq \\int_{1}^{+\\infty} \\frac{1}{x}\\,dx - \\int_{1}^{+\\infty} \\frac{1}{x + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular la integral izquierda (converge a $\\ln 2$)',
            explanation: 'Aplicamos la definición en $[1; b]$ y combinamos los logaritmos antes de tomar el límite $b \\to +\\infty$:',
            formulaKatex: '\\int_{1}^{+\\infty} \\left[\\frac{1}{x} - \\frac{1}{x + 1}\\right]dx = \\lim_{b \\to +\\infty} \\big[\\ln x - \\ln(x + 1)\\big]_{1}^{b} = \\lim_{b \\to +\\infty} \\left(\\ln\\left(\\frac{b}{b + 1}\\right) - \\ln\\left(\\frac{1}{2}\\right)\\right)',
            resultKatex: '= \\ln(1) + \\ln 2 = \\ln 2',
            keyTakeaway: 'Como $\\lim_{b\\to+\\infty}\\frac{b}{b+1} = 1$, la integral agrupada converge a $\\ln 2$.',
          },
          {
            stepNumber: 2,
            title: 'Evaluar por separado las dos integrales del miembro derecho',
            explanation: 'Si se pretende distribuir la integral antes de pasar al límite, cada integral impropia diverge a $+\\infty$:',
            formulaKatex: '\\int_{1}^{+\\infty} \\frac{1}{x}\\,dx = \\lim_{b\\to+\\infty} \\ln b = +\\infty, \\qquad \\int_{1}^{+\\infty} \\frac{1}{x + 1}\\,dx = \\lim_{b\\to+\\infty} \\ln\\left(\\frac{b + 1}{2}\\right) = +\\infty',
            resultKatex: '\\ln 2 \\neq (+\\infty) - (+\\infty) \\;(\\text{indeterminado / no existe})',
            keyTakeaway: 'La propiedad de linealidad $\\int(f - g) = \\int f - \\int g$ falla cuando las integrales componentes divergen.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Interpretación geométrica',
        questionPrompt: 'Interpretar geométricamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparar las áreas individuales frente al área de la franja entre curvas',
            explanation: 'Como $\\frac{1}{x} > \\frac{1}{x + 1} > 0$ para todo $x \\ge 1$, la región bajo $y = 1/x$ tiene área infinita y la región bajo $y = 1/(x+1)$ también tiene área infinita; sin embargo, al aproximarse rápidamente entre sí (su diferencia es $\\frac{1}{x(x+1)}$), la franja comprendida ENTRE ambas curvas encierra un área finita igual a $\\ln 2$:',
            formulaKatex: '\\text{Área}\\big(1/(x+1) \\le y \\le 1/x,\\; x \\ge 1\\big) = \\ln 2 < +\\infty',
            resultKatex: '\\text{Dos regiones de área infinita pueden encerrar entre sí un área finita (}\\ln 2\\text{).}',
            keyTakeaway: 'Restar dentro de la integral propia $[1; b]$ mide el área de la franja finita antes de pasar al límite.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Linealidad Condicionada en Integrales Impropias',
      formula: '\\int_a^{+\\infty} f \\text{ CV} \\;\\land\\; \\int_a^{+\\infty} g \\text{ CV} \\implies \\int_a^{+\\infty} (f - g) = \\int_a^{+\\infty} f - \\int_a^{+\\infty} g',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Distribuir la integral impropia en términos divergentes y cancelar ∞ - ∞',
        mistakeType: 'Uso inválido de linealidad',
        explanation: 'Nunca separes $\\int_a^{+\\infty}(f - g)$ en dos integrales sin comprobar primero que cada una converge por separado.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Este ejercicio es el equivalente en integrales impropias a la linealidad en series (TP 8) y en límites (TP 2): solo se puede separar si las partes existen finitas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-05-1',
        author: 'Julieta N.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Si el integrando fuera 1/x - 1/x² en [1; +∞), ahí daría divergente aunque la segunda converja?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí! Porque si una converge y la otra diverge, la suma/resta necesariamente diverge ($+\\infty - 1 = +\\infty$). La trampa de $\\infty - \\infty$ ocurre cuando ambas divergen.',
            votes: 16,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) El miembro izquierdo converge a $\\ln 2$, mientras que en el derecho ambas integrales divergen a $+\\infty$ (expresión indefinida $+\\infty - \\infty$). b) Geométricamente, las áreas bajo $1/x$ y $1/(x+1)$ son infinitas por separado, pero la franja entre ambas curvas tiene área finita $\\ln 2$.',
      katex: '\\int_1^{+\\infty}\\left(\\frac{1}{x}-\\frac{1}{x+1}\\right)dx = \\ln 2 \\neq (+\\infty) - (+\\infty)',
    },
  },

  {
    id: 'am1-tp7-06',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 6,
    title: 'Parámetros de Convergencia k ∈ R para Integrales Impropias de 1ª Especie',
    shortTitle: 'Parámetro k ∈ R (e^{kx}, 1/x^k, (kx+3)/(x²+1))',
    shortSummary: 'Determinar todos los valores de k ∈ R para que converjan ∫₀^{+∞} e^{kx} dx (k < 0), ∫₁^{+∞} x^{-k} dx (k > 1) y ∫₀^{+∞} (kx+3)/(x²+1) dx (k = 0).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 7)',
    difficulty: 'Intermedio',
    tags: ['Parámetro de Convergencia', 'Integrales p', 'Exponenciales', 'Separación de Casos'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Analizar para qué valores de $k \\in \\R$ las siguientes integrales son convergentes:
a) $\\int_{0}^{+\\infty} e^{k x}\\,dx$
b) $\\int_{1}^{+\\infty} \\frac{1}{x^k}\\,dx$
c) $\\int_{0}^{+\\infty} \\frac{k x + 3}{x^2 + 1}\\,dx$`,
    initialData: [
      {
        label: 'Parámetro real a determinar',
        symbol: 'k \\in \\R',
        value: 'k < 0 \\;/\\; k > 1 \\;/\\; k = 0',
        unit: 'condición de convergencia',
        colorKey: 'time',
        whyThisData: 'En cada inciso la fórmula de la primitiva cambia para un valor crítico de $k$ ($k = 0$ en a y c, $k = 1$ en b), por lo que debemos analizar ese caso por separado.',
        mentionInStatement: 'para que valores de k ∈ R',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Inciso b): Integral p  ∫₁^{+∞} (1 / x^k) dx (Converge si k > 1)',
      subtitle: 'Deslizá k: para k > 1 el área converge a 1/(k - 1); para k ≤ 1 la cola es demasiado gruesa y diverge',
      xLabel: 'x',
      yLabel: '1 / x^k',
      xRange: [0.8, 8],
      yRange: [0, 1.2],
      probeInitial: 2,
      constantCConfig: {
        min: 0.5,
        max: 3,
        step: 0.25,
        initial: 2,
        label: 'k (exponente)',
      },
      curves: [
        {
          id: 'pk',
          label: 'f(x) = 1 / x^k',
          expr: 'x > 0 ? pow(x, -C) : NaN',
          color: '#38bdf8',
        },
      ],
      shadedRegion: {
        upperExpr: 'pow(x, -C)',
        xMin: 1,
        xMax: 8,
        label: 'Área en [1; b]',
        interactiveUpperSlider: {
          min: 2,
          max: 8,
          step: 0.5,
          initial: 5,
          label: 'Límite superior b',
        },
      },
    },
    strategy: {
      phenomenon: 'Deducción paramétrica de criterios de convergencia (incluido el criterio fundamental de la $p$-integral en $[1; +\\infty)$) separando casos críticos.',
      referenceSystem: 'Definición de impropia de 1ª especie en $[a; +\\infty)$ con estudio exhaustivo de $k > k_0$, $k = k_0$ y $k < k_0$.',
      roadmap: 'En cada inciso distinguimos el valor especial de $k$ donde cambia la primitiva ($k = 0$ en a, $k = 1$ en b) $\\rightarrow$ evaluamos el límite en $b \\to +\\infty$ para cada caso $\\rightarrow$ concluimos el conjunto de $k$ convergentes.',
    },
    glossary: [
      {
        symbol: '\\int_1^{+\\infty} x^{-p}dx',
        name: 'p-integral de 1ª especie',
        description: 'Converge si y solo si $p > 1$ (al valor $\\frac{1}{p - 1}$), y diverge si $p \\le 1$.',
        value: 'CV ⟺ k > 1',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): ∫₀^{+∞} e^{kx} dx',
        questionPrompt: 'Analizar para qué valores de $k \\in \\R$ converge $\\int_{0}^{+\\infty} e^{k x}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar el caso $k = 0$ del caso $k \\neq 0$',
            explanation: 'Si $k = 0$, el integrando es $e^0 = 1$; si $k \\neq 0$, la primitiva es $\\frac{e^{kx}}{k}$:',
            formulaKatex: '\\text{Si } k = 0: \\lim_{b\\to+\\infty}\\int_{0}^{b} 1\\,dx = \\lim_{b\\to+\\infty} b = +\\infty \\;(\\text{diverge})',
            substitutionKatex: '\\text{Si } k \\neq 0: \\lim_{b\\to+\\infty}\\left[\\frac{e^{kx}}{k}\\right]_{0}^{b} = \\lim_{b\\to+\\infty}\\frac{e^{kb} - 1}{k} = \\begin{cases} +\\infty & \\text{si } k > 0 \\;(\\text{diverge}) \\\\ -\\frac{1}{k} & \\text{si } k < 0 \\;(\\text{converge}) \\end{cases}',
            resultKatex: '\\text{Converge si y solo si } k < 0 \\;\\left(\\text{a } -\\frac{1}{k}\\right)',
            keyTakeaway: 'La exponencial $e^{kx}$ decae en $+\\infty$ únicamente cuando $k < 0$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): ∫₁^{+∞} (1 / x^k) dx (p-integral de 1ª especie)',
        questionPrompt: 'Analizar para qué valores de $k \\in \\R$ converge $\\int_{1}^{+\\infty} \\frac{1}{x^k}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar el caso $k = 1$ (logaritmo) del caso $k \\neq 1$ (potencia)',
            explanation: 'Analizamos ambos casos explícitamente mediante la definición:',
            formulaKatex: '\\text{Si } k = 1: \\lim_{b\\to+\\infty}\\int_{1}^{b} \\frac{dx}{x} = \\lim_{b\\to+\\infty} \\ln b = +\\infty \\;(\\text{diverge})',
            substitutionKatex: '\\text{Si } k \\neq 1: \\lim_{b\\to+\\infty}\\left[\\frac{x^{1 - k}}{1 - k}\\right]_{1}^{b} = \\lim_{b\\to+\\infty} \\frac{b^{1 - k} - 1}{1 - k} = \\begin{cases} +\\infty & \\text{si } k < 1 \\;(\\text{pues } 1-k > 0) \\\\ \\frac{1}{k - 1} & \\text{si } k > 1 \\;(\\text{pues } 1-k < 0) \\end{cases}',
            resultKatex: '\\text{Converge si y solo si } k > 1 \\;\\left(\\text{a } \\frac{1}{k - 1}\\right)',
            keyTakeaway: 'Este resultado funda el criterio de la $p$-integral en $[1; +\\infty)$ que usarás en comparaciones (ej. 7).',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): ∫₀^{+∞} (kx + 3) / (x² + 1) dx',
        questionPrompt: 'Analizar para qué valores de $k \\in \\R$ converge $\\int_{0}^{+\\infty} \\frac{k x + 3}{x^2 + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomponer la primitiva en $\\frac{k}{2}\\ln(x^2 + 1) + 3\\arctg x$ y pasar al límite',
            explanation: 'Separamos la integral propia en $[0; b]$ en dos integrales propias inmediatas antes de tomar $b \\to +\\infty$:',
            formulaKatex: '\\lim_{b\\to+\\infty}\\int_{0}^{b}\\left(\\frac{kx}{x^2+1} + \\frac{3}{x^2+1}\\right)dx = \\lim_{b\\to+\\infty}\\left(\\frac{k}{2}\\ln(b^2 + 1) + 3\\arctg b\\right)',
            substitutionKatex: '\\lim_{b\\to+\\infty} 3\\arctg b = \\frac{3\\pi}{2} \\;(\\text{finito}); \\qquad \\lim_{b\\to+\\infty}\\frac{k}{2}\\ln(b^2+1) = \\begin{cases} 0 & \\text{si } k = 0 \\\\ \\pm\\infty & \\text{si } k \\neq 0 \\end{cases}',
            resultKatex: '\\text{Converge si y solo si } k = 0 \\;\\left(\\text{a } \\frac{3\\pi}{2}\\right)',
            keyTakeaway: 'Cualquier $k \\neq 0$ introduce un término logarítmico divergente en $+\\infty$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio Fundamental de la p-Integral en [1; +∞)',
      formula: '\\int_{1}^{+\\infty}\\frac{dx}{x^p} \\text{ converge} \\iff p > 1 \\quad \\left(\\text{valor } \\frac{1}{p - 1}\\right)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar estudiar aparte k = 0 en a) o k = 1 en b)',
        mistakeType: 'División por cero en la primitiva',
        explanation: 'Las primitivas $\\frac{e^{kx}}{k}$ y $\\frac{x^{1-k}}{1-k}$ no existen cuando $k = 0$ o $k = 1$ respectivamente; en un examen hay que analizar esos valores por separado.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Memorizá bien el resultado del inciso b) ($\\int_1^{+\\infty} x^{-p}dx$ converge $\\iff p > 1$): lo vas a usar todo el tiempo en el ejercicio 7 para comparar integrales sin primitiva elemental, como $e^{-x^2}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-06-1',
        author: 'Agustín E.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En el inciso c) puedo separar ∫ kx/(x²+1) + ∫ 3/(x²+1) recién al final?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Exacto: en el intervalo propio $[0; b]$ sí podés separar linealmente, y luego ves que el término $3\\arctg b$ converge a $3\\pi/2$ mientras $\\frac{k}{2}\\ln(b^2+1)$ diverge salvo que $k = 0$.',
            votes: 15,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $k < 0$ (converge a $-1/k$). b) $k > 1$ (converge a $\\frac{1}{k-1}$). c) $k = 0$ (converge a $3\\pi/2$).',
      katex: 'a)\\; k < 0, \\qquad b)\\; k > 1, \\qquad c)\\; k = 0',
    },
  },
];
