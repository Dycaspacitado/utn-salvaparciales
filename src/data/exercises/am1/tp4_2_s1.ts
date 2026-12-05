import { Exercise } from '@/types/exercise';

export const AM1_TP4_2_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: TEOREMA DE ROLLE EN FUNCIÓN POR TRAMOS
  // =========================================================================
  {
    id: 'am1-tp4-2-01',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Verificación del Teorema de Rolle en Función por Tramos',
    shortTitle: 'Rolle en función por tramos',
    shortSummary:
      'Verificar las tres hipótesis del Teorema de Rolle para una función partida en x = 1 sobre [-0,5; 4] y hallar el valor intermedio c donde f\'(c) = 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Teorema de Rolle', 'Hipótesis de Teorema', 'Función por Tramos', 'Tangente Horizontal'],
    statement: `Determinar si la siguiente función satisface las hipótesis del Teorema de Rolle en $[-0{,}5; 4]$:
$$f(x) = \\begin{cases} 2x + 2 & \\text{si } -0{,}5 \\le x \\le 1 \\\\ 5 - (x - 2)^2 & \\text{si } 1 < x \\le 4 \\end{cases}$$
En caso afirmativo, encuentre el valor intermedio.`,
    initialData: [
      {
        label: 'Intervalo cerrado',
        symbol: '[a; b]',
        value: '[-0{,}5; 4]',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Exige verificar continuidad en todo $[-0{,}5; 4]$, derivabilidad en $(-0{,}5; 4)$ e igualdad $f(-0{,}5) = f(4)$.',
        mentionInStatement: '-0{,}5 \\le x \\le 1',
      },
      {
        label: 'Punto de empalme interior',
        symbol: 'x_e',
        value: '1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Único punto interior donde cambia la ley analítica; allí deben comprobarse continuidad y derivadas laterales.',
        mentionInStatement: '1 < x \\le 4',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Teorema de Rolle en [-0,5; 4] con Tangente Horizontal en c = 2',
      subtitle: 'La recta secante entre (-0,5; 1) y (4; 1) es horizontal; el empalme en (1; 4) es suave (f\'(1)=2) y la tangente horizontal aparece en x = 2.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-1, 4.5],
      yRange: [0, 6],
      probeInitial: 2,
      derivativeConfig: {
        x0: 2,
        expr: 'x <= 1 ? 2 * x + 2 : 5 - pow(x - 2, 2)',
        showSecant: false,
        rolleInterval: [-0.5, 4],
      },
      curves: [
        {
          id: 'f1',
          label: 'f(x): 2x+2 (x≤1) / 5-(x-2)² (x>1)',
          expr: 'x <= 1 ? 2 * x + 2 : 5 - pow(x - 2, 2)',
          domain: [-0.5, 4],
          color: '#38bdf8',
        },
      ],
      points: [
        { x: -0.5, y: 1, label: '(-0,5; 1)', style: 'closed', color: '#34d399' },
        { x: 1, y: 4, label: 'Empalme suave (1; 4)', style: 'closed', color: '#fbbf24' },
        { x: 2, y: 5, label: 'Rolle c = 2 (2; 5)', style: 'critical', color: '#f43f5e' },
        { x: 4, y: 1, label: '(4; 1)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Aplicación del Teorema de Rolle sobre una función partida: no basta mirar los extremos $f(a)=f(b)$, sino chequear continuidad y derivabilidad en el punto de empalme interior $x = 1$.',
      referenceSystem:
        'Intervalo $[-0{,}5; 4]$ dividido en $[-0{,}5; 1]$ y $(1; 4]$; derivadas laterales en $x = 1$ evaluadas por cociente incremental o límites laterales de $f\'$.',
      roadmap:
        'Verificar las 3 hipótesis de Rolle (incluyendo continuidad y derivabilidad en $x=1$) → construir tabla de signos de $f\'(x)$ → resolver $f\'(c) = 0$ en $(-0{,}5; 4)$ para hallar $c = 2$.',
    },
    glossary: [
      {
        symbol: 'c = 2',
        name: 'Valor intermedio de Rolle',
        description: 'Punto interior de $(-0{,}5; 4)$ donde $f\'(c) = 0$.',
        value: '2',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificación de las Tres Hipótesis del Teorema de Rolle',
        theoremName: 'Teorema de Rolle',
        hypotheses: [
          {
            label: 'Continuidad en [-0,5; 4]',
            conditionKatex: 'f \\in C([-0{,}5; 4])',
            verified: true,
            justification:
              'En $[-0{,}5; 1)$ y $(1; 4]$ es polinómica (continua). En $x = 1$: $f(1) = 4$, $\\lim_{x\\to 1^-}(2x+2)=4$ y $\\lim_{x\\to 1^+}(5-(x-2)^2)=4$.',
          },
          {
            label: 'Derivabilidad en (-0,5; 4)',
            conditionKatex: 'f \\text{ derivable en } (-0{,}5; 4)',
            verified: true,
            justification:
              'En $(-0{,}5; 1)$ vale $f\'(x)=2$ y en $(1; 4)$ vale $f\'(x)=-2(x-2)$. En $x=1$: $f\'(1^-)=2$ y $f\'(1^+)=-2(1-2)=2$, luego $\\exists f\'(1)=2$.',
          },
          {
            label: 'Igualdad en los extremos',
            conditionKatex: 'f(-0{,}5) = f(4)',
            verified: true,
            justification:
              '$f(-0{,}5) = 2(-0{,}5)+2 = 1$ y $f(4) = 5 - (4-2)^2 = 1$.',
          },
        ],
        explanation:
          'Comprobamos las tres hipótesis en el intervalo $[-0{,}5; 4]$, prestando especial atención al punto de empalme $x = 1$:',
        formulaKatex:
          '\\lim_{x\\to 1^-} f(x) = 4 = \\lim_{x\\to 1^+} f(x) = f(1) \\quad \\land \\quad f\'(1^-) = 2 = f\'(1^+) \\quad \\land \\quad f(-0{,}5) = f(4) = 1',
        resultKatex: '\\text{Sí cumple las 3 hipótesis del Teorema de Rolle}',
      },
      {
        stepNumber: 2,
        title: 'Búsqueda del Valor Intermedio $c$ donde $f\'(c) = 0$',
        explanation:
          'Al cumplirse Rolle, existe al menos un $c \\in (-0{,}5; 4)$ con $f\'(c) = 0$. Analizamos la tabla de signos de $f\'(x)$ en ambos tramos:',
        formulaKatex:
          '\\begin{array}{c|ccccc} x & (-0{,}5; 1) & 1 & (1; 2) & 2 & (2; 4) \\\\ \\hline f\'(x) & +2 & +2 & + & 0 & - \\\\ \\hline f(x) & \\nearrow & 4 & \\nearrow & 5\\text{ (Máx)} & \\searrow \\end{array}',
        substitutionKatex:
          '\\text{En } (-0{,}5; 1]:\\; 2 \\ne 0 \\quad ; \\quad \\text{En } (1; 4):\\; -2(c - 2) = 0 \\iff c = 2 \\in (1; 4)',
        resultKatex: 'c = 2 \\in (-0{,}5; 4)',
        keyTakeaway:
          'En funciones por tramos, la continuidad y derivabilidad en el empalme deben probarse explícitamente antes de aplicar Rolle.',
      },
    ],
    referenceFormula: {
      title: 'Teorema de Rolle',
      formula: 'f \\in C([a;b]) \\;\\land\\; f \\text{ deriv. en } (a;b) \\;\\land\\; f(a)=f(b) \\implies \\exists\\, c\\in(a;b): f\'(c)=0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 24–25 de 26',
    },
    examTraps: [
      {
        title: 'Omitir el chequeo de derivabilidad en x = 1',
        mistakeType: 'Hipótesis incompleta',
        explanation:
          'Que los polinomios sean derivables por separado no garantiza derivabilidad en el empalme $x = 1$; siempre hay que comparar $f\'(1^-)$ y $f\'(1^+)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este ejercicio es el contraste directo del Problema 2: aquí las dos pendientes en $x=1$ coinciden ($2=2$), mientras que en el Problema 2 fallan ($4\\ne 3$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-01',
        author: 'Mateo S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Alcanza con evaluar $-2(x-2)$ en $x=1$ para probar $f\'(1^+)=2$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como ya probaste continuidad en $x=1$ y existe $\\lim_{x\\to 1^+} f\'(x) = 2$, el cociente incremental lateral también vale $2$ (aunque escribir el cociente incremental $\\lim_{h\\to 0^+}\\frac{5-(h-1)^2-4}{h}=2$ es lo más directo y seguro).',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Sí cumple las hipótesis del Teorema de Rolle en [-0,5; 4]; el valor intermedio es x = 2.',
      katex: '\\text{Sí cumple} \\quad ; \\quad c = 2',
    },
    linearResolution: {
      subtitle: 'Verificación de las 3 hipótesis en función por tramos y cálculo del valor intermedio c',
      incisos: [
        {
          letter: '',
          title: 'Teorema de Rolle en [-0,5; 4] para una función definida por tramos',
          colorLegend: [
            { color: 'blue', label: 'Tramo izquierdo ($-0{,}5 \\le x \\le 1$): $2x + 2$' },
            { color: 'red', label: 'Punto de empalme interior: $x = 1$' },
            { color: 'purple', label: 'Tramo derecho ($1 < x \\le 4$): $5 - (x - 2)^2$' },
            { color: 'amber', label: 'Extremos del intervalo ($a = -0{,}5$, $b = 4$) y término auxiliar de despeje' },
            { color: 'emerald', label: 'Valor intermedio $c$ donde $f\'(c) = 0$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La función partida y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tenemos una función definida en dos tramos sobre el intervalo cerrado $[\\cAmber{-0{,}5}; \\cAmber{4}]$ y debemos comprobar si satisface las tres hipótesis del Teorema de Rolle. En caso afirmativo, hay que encontrar el punto intermedio $\\cEmerald{c} \\in (-0{,}5; 4)$ donde $f\'(\\cEmerald{c}) = 0$.',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = \\begin{cases} \\cBlue{2x + 2} & \\text{si } \\cAmber{-0{,}5} \\le x \\le \\cRed{1} \\\\ \\cPurple{5 - (x - 2)^2} & \\text{si } \\cRed{1} < x \\le \\cAmber{4} \\end{cases}',
                },
                {
                  kind: 'planList',
                  intro: 'Al haber un cambio de fórmula en $\\cRed{x = 1}$, procedemos en cuatro pasos:',
                  items: [
                    'Continuidad en $[\\cAmber{-0{,}5}; \\cAmber{4}]$: justificarla en los tramos polinómicos y verificarla en el empalme $\\cRed{x = 1}$ comparando $f(\\cRed{1})$ con los dos límites laterales.',
                    'Derivabilidad en $(\\cAmber{-0{,}5}; \\cAmber{4})$: derivar cada tramo abierto y calcular las derivadas laterales en $\\cRed{x = 1}$ por cociente incremental.',
                    'Igualdad en los extremos: calcular $f(\\cAmber{-0{,}5})$ y $f(\\cAmber{4})$ para verificar que $f(\\cAmber{-0{,}5}) = f(\\cAmber{4})$.',
                    'Hallar $\\cEmerald{c}$: plantear $f\'(\\cEmerald{c}) = 0$ en cada tramo, despejar $\\cEmerald{c}$ y comprobar en $f\'(x)$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Hipótesis del Teorema de Rolle en $[a; b]$: $f \\in C([a; b])$, $f$ derivable en $(a; b)$ y $f(a) = f(b)$.',
                    'Tesis del Teorema de Rolle: si se verifican las 3 hipótesis, existe al menos un $\\cEmerald{c} \\in (a; b)$ tal que $f\'(\\cEmerald{c}) = 0$.',
                    'Continuidad en el empalme $\\cRed{x = 1}$: deben existir iguales ambos límites laterales $\\lim_{x \\to \\cRed{1}^-} f(x)$, $\\lim_{x \\to \\cRed{1}^+} f(x)$ y el valor puntual $f(\\cRed{1})$. ',
                    'Derivabilidad en $\\cRed{x = 1}$: calcular $f\'(\\cRed{1}^-) = \\lim_{x \\to \\cRed{1}^-} \\frac{f(x) - f(\\cRed{1})}{x - \\cRed{1}}$ y $f\'(\\cRed{1}^+) = \\lim_{x \\to \\cRed{1}^+} \\frac{f(x) - f(\\cRed{1})}{x - \\cRed{1}}$ y verificar que sean finitas e iguales.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Hipótesis 1 · Continuidad en [−0,5; 4]',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Continuidad en el interior de cada tramo y extremos',
                },
                {
                  kind: 'prose',
                  text: 'En $[\\cAmber{-0{,}5}; \\cRed{1})$, la función es $\\cBlue{2x + 2}$ (un polinomio de grado $1$), por lo que es continua en todo ese tramo, incluida la continuidad por derecha en el extremo $\\cAmber{x = -0{,}5}$.',
                },
                {
                  kind: 'prose',
                  text: 'En $(\\cRed{1}; \\cAmber{4}]$, la función es $\\cPurple{5 - (x - 2)^2}$ (un polinomio de grado $2$), por lo que es continua en todo ese tramo, incluida la continuidad por izquierda en el extremo $\\cAmber{x = 4}$.',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Continuidad en el punto de empalme x = 1',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos $f(\\cRed{1})$ usando el tramo izquierdo ($x \\le \\cRed{1}$):',
                },
                {
                  kind: 'math',
                  katex: 'f(\\cRed{1}) = \\cBlue{2 \\cdot \\cRed{1} + 2} = 2 + 2 = 4',
                },
                {
                  kind: 'prose',
                  text: 'Ahora calculamos los dos límites laterales: por izquierda ($x < \\cRed{1}$, tramo azul) y por derecha ($x > \\cRed{1}$, tramo violeta):',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{1}^-} f(x) = \\lim_{x \\to \\cRed{1}^-} (\\cBlue{2x + 2}) = 2 \\cdot \\cRed{1} + 2 = 2 + 2 = 4',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{1}^+} f(x) = \\lim_{x \\to \\cRed{1}^+} \\big(\\cPurple{5 - (x - 2)^2}\\big) = 5 - (\\cRed{1} - 2)^2 = 5 - (-1)^2 = 5 - \\big((-1) \\cdot (-1)\\big) = 5 - (+1) = 5 - 1 = 4',
                },
                {
                  kind: 'callout',
                  title: 'Cuidado con el cuadrado de −1',
                  text: 'Primero resolvemos la resta dentro del paréntesis ($\\cRed{1} - 2 = -1$), luego calculamos la potencia y recién después restamos de $5$:',
                  katex: '(-1)^2 = (-1) \\cdot (-1) = +1 \\quad ; \\quad 5 - 1 = 4',
                },
                {
                  kind: 'prose',
                  text: 'Como ambos límites laterales existen y coinciden con la imagen $f(\\cRed{1}) = 4$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to \\cRed{1}^-} f(x) = \\lim_{x \\to \\cRed{1}^+} f(x) = f(\\cRed{1}) = 4',
                },
                {
                  kind: 'prose',
                  text: 'Entonces $f$ es continua en $\\cRed{x = 1}$ y por lo tanto $f \\in C([\\cAmber{-0{,}5}; \\cAmber{4}])$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Hipótesis 2 · Derivabilidad en (−0,5; 4)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Derivadas en los tramos abiertos',
                },
                {
                  kind: 'prose',
                  text: 'En el intervalo abierto $(\\cAmber{-0{,}5}; \\cRed{1})$, la función polinómica $\\cBlue{2x + 2}$ es derivable y su derivada vale:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(x) = (\\cBlue{2x + 2})\' = 2 \\cdot 1 + 0 = \\cBlue{2} \\qquad \\text{si } \\cAmber{-0{,}5} < x < \\cRed{1}',
                },
                {
                  kind: 'prose',
                  text: 'En el intervalo abierto $(\\cRed{1}; \\cAmber{4})$, la función polinómica $\\cPurple{5 - (x - 2)^2}$ es derivable. Aplicamos regla de la cadena en $(x - 2)^2$ (donde $(x - 2)\' = 1$):',
                },
                {
                  kind: 'math',
                  katex: 'f\'(x) = \\big(\\cPurple{5 - (x - 2)^2}\\big)\' = 0 - 2(x - 2) \\cdot 1 = \\cPurple{-2(x - 2)} \\qquad \\text{si } \\cRed{1} < x < \\cAmber{4}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Derivabilidad en el punto de empalme x = 1 por cociente incremental',
                },
                {
                  kind: 'prose',
                  text: 'Como ya probamos que $f$ es continua en $\\cRed{x = 1}$ con $f(\\cRed{1}) = 4$, verificamos si las derivadas laterales coinciden planteando el cociente incremental $\\frac{f(x) - f(1)}{x - 1}$ a izquierda y a derecha.',
                },
                {
                  kind: 'prose',
                  text: 'Derivada lateral por izquierda ($x \\to \\cRed{1}^-$, tramo $\\cBlue{2x + 2}$): agrupamos las constantes, sacamos factor común $2$ y simplificamos $(x - 1) \\ne 0$:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(\\cRed{1}^-) = \\lim_{x \\to \\cRed{1}^-} \\frac{(\\cBlue{2x + 2}) - 4}{x - \\cRed{1}} = \\lim_{x \\to \\cRed{1}^-} \\frac{2x - 2}{x - 1} = \\lim_{x \\to \\cRed{1}^-} \\frac{2(\\cancel{x - 1})}{\\cancel{x - 1}} = \\lim_{x \\to \\cRed{1}^-} 2 = \\cBlue{2}',
                },
                {
                  kind: 'prose',
                  text: 'Derivada lateral por derecha ($x \\to \\cRed{1}^+$, tramo $\\cPurple{5 - (x - 2)^2}$): planteamos el cociente incremental:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(\\cRed{1}^+) = \\lim_{x \\to \\cRed{1}^+} \\frac{[\\cPurple{5 - (x - 2)^2}] - 4}{x - \\cRed{1}}',
                },
                {
                  kind: 'prose',
                  text: 'Desarrollamos el cuadrado del binomio $(x - 2)^2$:',
                },
                {
                  kind: 'math',
                  katex: '(x - 2)^2 = x^2 - 2 \\cdot x \\cdot 2 + 2^2 = x^2 - 4x + 4',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos en el numerador, distribuimos el signo menos y agrupamos las constantes:',
                },
                {
                  kind: 'math',
                  katex: '5 - (x^2 - 4x + 4) - 4 = 5 - x^2 + 4x - 4 - 4 = -x^2 + 4x + (5 - 4 - 4) = -x^2 + 4x - 3',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos $-1$ de factor común y factorizamos el trinomio buscando dos números que sumen $-4$ y multipliquen $+3$ (esos números son $-1$ y $-3$):',
                },
                {
                  kind: 'math',
                  katex: '-x^2 + 4x - 3 = -(x^2 - 4x + 3) = -(x - 1)(x - 3)',
                },
                {
                  kind: 'callout',
                  title: 'Comprobación por propiedad distributiva',
                  text: 'Multiplicamos los factores y al distribuir el $-1$ recuperamos $-x^2 + 4x - 3$:',
                  katex: '(x - 1)(x - 3) = x \\cdot x - 3x - 1x + (-1) \\cdot (-3) = x^2 - 4x + 3',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos en el cociente incremental, simplificamos $(x - 1) \\ne 0$ y evaluamos el límite:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(\\cRed{1}^+) = \\lim_{x \\to \\cRed{1}^+} \\frac{-(\\cancel{x - 1})(x - 3)}{\\cancel{x - 1}} = \\lim_{x \\to \\cRed{1}^+} -(x - 3) = -(\\cRed{1} - 3) = -(-2) = +2 = \\cPurple{2}',
                },
                {
                  kind: 'prose',
                  text: 'Como ambas derivadas laterales son finitas e iguales:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(\\cRed{1}^-) = \\cBlue{2} = \\cPurple{2} = f\'(\\cRed{1}^+) \\implies \\exists\\, f\'(\\cRed{1}) = 2',
                },
                {
                  kind: 'prose',
                  text: 'Así, el empalme en $(\\cRed{1}; 4)$ es suave (sin punto anguloso) y $f$ es derivable en todo $(\\cAmber{-0{,}5}; \\cAmber{4})$.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Hipótesis 3 · Igualdad en extremos y verificación de Rolle',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Evaluamos la función en los dos extremos. En $\\cAmber{x = -0{,}5}$ usamos el tramo izquierdo (pasando $-0{,}5 = -\\frac{1}{2}$):',
                },
                {
                  kind: 'math',
                  katex: '2(\\cAmber{-0{,}5}) = 2 \\cdot \\left(-\\frac{1}{2}\\right) = -\\frac{\\cancel{2}}{\\cancel{2}} = -1 \\implies f(\\cAmber{-0{,}5}) = \\cBlue{2(\\cAmber{-0{,}5}) + 2} = -1 + 2 = 1',
                },
                {
                  kind: 'prose',
                  text: 'En $\\cAmber{x = 4}$ usamos el tramo derecho ($4 > 1$):',
                },
                {
                  kind: 'math',
                  katex: 'f(\\cAmber{4}) = \\cPurple{5 - (\\cAmber{4} - 2)^2} = 5 - 2^2 = 5 - 4 = 1',
                },
                {
                  kind: 'prose',
                  text: 'Los valores en ambos extremos coinciden en $1$ ($f(\\cAmber{-0{,}5}) = 1$ y $f(\\cAmber{4}) = 1$). Reunimos la verificación formal de las tres hipótesis:',
                },
                {
                  kind: 'hypotheses',
                  theoremName: 'Teorema de Rolle',
                  items: [
                    {
                      label: 'Continuidad en el cerrado $[-0{,}5; 4]$',
                      conditionKatex: 'f \\in C([-0{,}5; 4])',
                      verified: true,
                      justification:
                        'Continua en $[-0{,}5; 1)$ y $(1; 4]$ por ser polinómica; en $x = 1$ vale $\\lim_{x\\to 1^-} f(x) = 4$, $\\lim_{x\\to 1^+} f(x) = 4$ y $f(1) = 4$.',
                    },
                    {
                      label: 'Derivabilidad en el abierto $(-0{,}5; 4)$',
                      conditionKatex: 'f \\text{ derivable en } (-0{,}5; 4)',
                      verified: true,
                      justification:
                        'En $(-0{,}5; 1)$ es $f\'(x)=2$, en $(1; 4)$ es $f\'(x)=-2(x-2)$ y en el empalme ambos laterales valen $2$ ($f\'(1^-) = 2$ y $f\'(1^+) = 2$).',
                    },
                    {
                      label: 'Igualdad de imágenes en los extremos',
                      conditionKatex: 'f(-0{,}5) = f(4)',
                      verified: true,
                      justification:
                        'Al evaluar en los dos extremos ambos dan $1$: $f(-0{,}5) = 1$ y $f(4) = 1$ (calculado arriba).',
                    },
                  ],
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Cumple las 3 hipótesis: el Teorema de Rolle garantiza al menos un c ∈ (−0,5; 4) con f\'(c) = 0',
                },
              ],
            },
            {
              stepNumber: 4,
              title: 'Hallar el valor intermedio c donde f\'(c) = 0',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Con lo obtenido en el Paso 2, ya conocemos la expresión de $f\'(x)$ en todo el intervalo abierto $(-0{,}5; 4)$:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(x) = \\begin{cases} \\cBlue{2} & \\text{si } \\cAmber{-0{,}5} < x \\le \\cRed{1} \\\\ \\cPurple{-2(x - 2)} & \\text{si } \\cRed{1} < x < \\cAmber{4} \\end{cases}',
                },
                {
                  kind: 'subhead',
                  title: '4.1 · Búsqueda en el tramo izquierdo (−0,5; 1]',
                },
                {
                  kind: 'prose',
                  text: 'Si $\\cEmerald{c} \\in (\\cAmber{-0{,}5}; \\cRed{1}]$, la derivada es constantemente igual a $\\cBlue{2}$:',
                },
                {
                  kind: 'math',
                  katex: 'f\'(\\cEmerald{c}) = 0 \\implies \\cBlue{2} = 0 \\qquad \\text{(contradicción: no hay solución en este tramo)}',
                },
                {
                  kind: 'prose',
                  text: 'En el tramo lineal la pendiente es siempre $2 \\ne 0$, por lo que allí no existe tangente horizontal.',
                },
                {
                  kind: 'subhead',
                  title: '4.2 · Búsqueda en el tramo derecho (1; 4)',
                },
                {
                  kind: 'prose',
                  text: 'Si $\\cEmerald{c} \\in (\\cRed{1}; \\cAmber{4})$, igualamos a cero la derivada del tramo cuadrático:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{-2(\\cEmerald{c} - 2)} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Dividimos ambos lados por $-2$:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cancel{-2}(\\cEmerald{c} - 2)}{\\cancel{-2}} = \\frac{0}{-2} \\implies \\cEmerald{c} - 2 = 0',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos $\\cAmber{2}$ en ambos lados para despejar $\\cEmerald{c}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cEmerald{c} - \\cancel{2} + \\cancel{\\cAmber{2}} = 0 + \\cAmber{2} \\implies \\boxed{\\cEmerald{c} = 2}',
                },
                {
                  kind: 'subhead',
                  title: '4.3 · Comprobación en f\'(x) y pertenencia al intervalo',
                },
                {
                  kind: 'prose',
                  text: 'Verificamos que $\\cEmerald{c = 2} \\in (1; 4) \\subset (-0{,}5; 4)$ y comprobamos en $f\'(x)$:',
                },
                {
                  kind: 'math',
                  katex: '\\cRed{1} < \\cEmerald{2} < \\cAmber{4} \\implies \\cEmerald{2} \\in (1; 4) \\subset (-0{,}5; 4)',
                },
                {
                  kind: 'math',
                  katex: 'f\'(\\cEmerald{2}) = -2(\\cEmerald{2} - 2) = -2 \\cdot 0 = 0 \\quad \\checkmark',
                },
                {
                  kind: 'callout',
                  title: 'Interpretación geométrica del resultado',
                  text: 'En $\\cEmerald{c = 2}$, la función alcanza el vértice de la parábola (punto $(2; 5)$), donde la recta tangente es horizontal ($f\'(2) = 0$) y paralela a la secante que une $(-0{,}5; 1)$ con $(4; 1)$:',
                  katex: 'f(2) = \\cPurple{5 - (2 - 2)^2} = 5 - 0^2 = 5',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Sí satisface el Teorema de Rolle · Valor intermedio único: c = 2 ∈ (−0,5; 4)',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final',
            lines: [
              { color: 'emerald', text: 'Sí satisface las tres hipótesis del Teorema de Rolle en $[-0{,}5; 4]$.' },
              { color: 'emerald', text: 'El único valor intermedio garantizado por el teorema es $c = 2 \\in (-0{,}5; 4)$.' },
            ],
          },
        },
      ],
    },
  },

  // =========================================================================
  // PROBLEMA 2: CONTRAEJEMPLO DE ROLLE (CONDICIÓN SUFICIENTE, NO NECESARIA)
  // =========================================================================
  {
    id: 'am1-tp4-2-02',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Fallo de Hipótesis de Rolle y Existencia de f\'(a) = 0',
    shortTitle: 'Rolle no cumplido pero ∃ a con f\'(a)=0',
    shortSummary:
      'Verificar que f no cumple derivabilidad en x = 2 (punto anguloso) para Rolle en [-3; 11/3], y hallar igualmente a = 0 donde f\'(a) = 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Teorema de Rolle', 'Punto Anguloso', 'Condición Suficiente', 'Función por Tramos'],
    statement: `a) Determinar si la siguiente función satisface las hipótesis del Teorema de Rolle en $[-3; 11/3]$:
$$f(x) = \\begin{cases} x^2 - 4 & \\text{si } -3 \\le x \\le 2 \\\\ 3x - 6 & \\text{si } 2 \\le x \\le 11/3 \\end{cases}$$
b) Hallar, si existe, $a \\in (-3; 11/3)$ tal que $f'(a) = 0$.`,
    initialData: [
      {
        label: 'Intervalo de estudio',
        symbol: '[x_1; x_2]',
        value: '[-3; 11/3]',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'En ambos extremos vale $f(-3) = 5$ y $f(11/3) = 5$, pero el empalme interior $x = 2$ quiebra la derivabilidad.',
        mentionInStatement: '-3 \\le x \\le 2',
      },
      {
        label: 'Empalme en x = 2',
        symbol: 'f\'(2^-), f\'(2^+)',
        value: '4 \\ne 3',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Las derivadas laterales son distintas en $x = 2 \\in (-3; 11/3)$, formando un punto anguloso.',
        mentionInStatement: '2 \\le x \\le 11/3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Rolle No Aplicable (Punto Anguloso en x = 2) con Mínimo en a = 0',
      subtitle: 'Aunque falla la derivabilidad en x = 2 (f\'(2⁻)=4 ≠ f\'(2⁺)=3), existe igualmente a = 0 con f\'(0) = 0.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-3.5, 4.2],
      yRange: [-5, 6],
      probeInitial: 0,
      derivativeConfig: {
        x0: 0,
        expr: 'x <= 2 ? x * x - 4 : 3 * x - 6',
        showSecant: false,
        rolleInterval: [-3, 11 / 3],
      },
      curves: [
        {
          id: 'f2',
          label: 'f(x): x²-4 (x≤2) / 3x-6 (x≥2)',
          expr: 'x <= 2 ? x * x - 4 : 3 * x - 6',
          domain: [-3, 11 / 3],
          color: '#38bdf8',
        },
      ],
      points: [
        { x: -3, y: 5, label: '(-3; 5)', style: 'closed', color: '#34d399' },
        { x: 0, y: -4, label: 'a = 0 con f\'(0) = 0', style: 'critical', color: '#f43f5e' },
        { x: 2, y: 0, label: 'Punto anguloso (2; 0)', style: 'critical', color: '#fbbf24' },
        { x: 11 / 3, y: 5, label: '(11/3; 5)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Ilustración de que el Teorema de Rolle es una condición SUFICIENTE pero NO NECESARIA: que falle una hipótesis ($\nexists f\'(2)$) impide garantizar $f\'(a)=0$ por el teorema, pero no impide que exista tal punto por inspección directa.',
      referenceSystem:
        'Intervalo $[-3; 11/3]$; el punto $x = 2$ pertenece a ambos tramos con imagen común $0$, por lo que $f$ está bien definida y es continua.',
      roadmap:
        'Chequear continuidad, derivabilidad en $x=2$ e igualdad en extremos (a) → resolver $f\'(a) = 0$ en cada tramo abierto $(-3; 2)$ y $(2; 11/3)$ (b).',
    },
    glossary: [
      {
        symbol: 'a = 0',
        name: 'Punto con derivada nula',
        description: 'Vértice de la rama parabólica $x^2 - 4$ dentro de $(-3; 2)$.',
        value: '0',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Verificación de las Hipótesis de Rolle en $[-3; 11/3]$',
        questionPrompt: 'Determinar si satisface las hipótesis del Teorema de Rolle.',
        steps: [
          {
            stepNumber: 1,
            title: 'Checklist de Hipótesis de Rolle',
            theoremName: 'Teorema de Rolle',
            hypotheses: [
              {
                label: 'Continuidad en [-3; 11/3]',
                conditionKatex: 'f \\in C([-3; 11/3])',
                verified: true,
                justification:
                  'En $x = 2$: $f(2) = 2^2 - 4 = 0$, $\\lim_{x\\to 2^-}(x^2-4)=0$ y $\\lim_{x\\to 2^+}(3x-6)=0$.',
              },
              {
                label: 'Derivabilidad en (-3; 11/3)',
                conditionKatex: 'f \\text{ derivable en } (-3; 11/3)',
                verified: false,
                justification:
                  'En $x = 2 \\in (-3; 11/3)$: $f\'(2^-) = 2(2) = 4$ y $f\'(2^+) = 3$. Como $4 \\ne 3$, no existe $f\'(2)$.',
              },
              {
                label: 'Igualdad en extremos',
                conditionKatex: 'f(-3) = f(11/3)',
                verified: true,
                justification:
                  '$f(-3) = (-3)^2 - 4 = 5$ y $f(11/3) = 3(11/3) - 6 = 5$.',
              },
            ],
            explanation:
              'Aunque $f$ es continua en el cerrado e igual en ambos extremos ($5 = 5$), falla la derivabilidad en el punto interior $x = 2$:',
            formulaKatex: 'f\'(2^-) = 4 \\ne 3 = f\'(2^+) \\implies \\text{No } \\exists\\, f\'(2)',
            resultKatex: '\\text{No cumple las hipótesis de Rolle (no } \\exists\\, f\'(2)\\text{)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Búsqueda Directa de $a \\in (-3; 11/3)$ tal que $f\'(a) = 0$',
        questionPrompt: 'Hallar, si existe, a ∈ (-3; 11/3) tal que f\'(a) = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Derivada y Signos en Ambos Tramos',
            explanation:
              'Calculamos $f\'(x)$ donde existe ($x \\ne 2$) y armamos la tabla de monotonía:',
            formulaKatex:
              '\\begin{array}{c|ccccc} x & (-3; 0) & 0 & (0; 2) & 2 & (2; 11/3) \\\\ \\hline f\'(x) & - & 0 & + & \\nexists & +3 \\\\ \\hline f(x) & \\searrow & -4\\text{ (Mín)} & \\nearrow & 0\\text{ (ang.)} & \\nearrow \\end{array}',
            substitutionKatex:
              '\\text{En } (-3; 2):\\; 2a = 0 \\iff a = 0 \\in (-3; 2) \\quad ; \\quad \\text{En } (2; 11/3):\\; 3 \\ne 0',
            resultKatex: '\\exists\\, a = 0 \\in (-3; 11/3) \\text{ tal que } f\'(0) = 0',
            keyTakeaway:
              'Que fallen las hipótesis de Rolle significa que el teorema no se puede aplicar, pero NO implica que no exista un punto con $f\'(a)=0$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Carácter Suficiente (No Necesario) de Rolle',
      formula: '\\text{Hipótesis Rolle} \\implies \\exists\\, c\\in(a;b): f\'(c)=0 \\quad (\\text{implicación } \\implies,\\; \\text{no } \\iff)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 24–25 de 26',
    },
    examTraps: [
      {
        title: 'Concluir en (b) que "no existe a" solo porque falló Rolle en (a)',
        mistakeType: 'Error lógico (negación del antecedente)',
        explanation:
          'El Teorema de Rolle da una condición suficiente, no necesaria. Hay que revisar la derivada en los tramos donde sí existe y allí aparece $a = 0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En toda pregunta de "si no cumple Rolle, ¿igual existe $c$ tal que $f\'(c)=0$?", calculá $f\'(x)$ en cada subintervalo abierto donde sea derivable.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-02',
        author: 'Carla M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Está bien definida $f$ si el enunciado pone $x \\le 2$ arriba y $2 \\le x$ abajo?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, porque en $x = 2$ ambas fórmulas dan el mismo valor ($2^2 - 4 = 0$ y $3(2) - 6 = 0$), así que no hay ambigüedad.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) No cumple las hipótesis de Rolle (no existe f\'(2)); b) Sí existe a = 0 tal que f\'(0) = 0.',
      katex: '\\text{a) No cumple (}\\nexists\\, f\'(2)\\text{)} \\quad ; \\quad \\text{b) } a = 0',
    },
  },

  // =========================================================================
  // PROBLEMA 3: TEOREMA DE LAGRANGE EN f(x) = (x - 1)^(4/5) EN [0; 2]
  // =========================================================================
  {
    id: 'am1-tp4-2-03',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Fallo de Lagrange por Punto Cuspidal en (x - 1)^(4/5)',
    shortTitle: 'Lagrange en (x - 1)^(4/5) sobre [0; 2]',
    shortSummary:
      'Analizar las hipótesis del Teorema de Lagrange para f(x) = (x - 1)^(4/5) en [0; 2], mostrando que falla la derivabilidad en x = 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 4 - 2ª Parte)',
    difficulty: 'Básico',
    tags: ['Teorema de Lagrange', 'Punto Cuspidal', 'No Derivabilidad', 'Hipótesis de Teorema'],
    statement: `Analice si la función $f(x) = (x - 1)^{4/5}$ satisface las condiciones del Teorema de Lagrange en el intervalo $[0; 2]$. En caso afirmativo, encuentre el valor intermedio.`,
    initialData: [
      {
        label: 'Función con exponente 4/5',
        symbol: 'f(x)',
        value: '\\sqrt[5]{(x - 1)^4}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Raíz quinta (índice impar) definida y continua en todo $\\R$, pero con pico cuspidal en $x = 1$.',
        mentionInStatement: 'f(x) = (x - 1)^{4/5}',
      },
      {
        label: 'Intervalo cerrado',
        symbol: '[a; b]',
        value: '[0; 2]',
        unit: '',
        colorKey: 'time',
        whyThisData: 'Contiene al punto singular $x = 1$ en su interior $(0; 2)$.',
        mentionInStatement: '[0, 2]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Punto Cuspidal en x = 1 de f(x) = (x - 1)^(4/5)',
      subtitle: 'La secante entre (0; 1) y (2; 1) tiene pendiente 0, pero f no es derivable en x = 1 (f\'(1⁺)=+∞, f\'(1⁻)=-∞) y nunca vale f\'(c)=0.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-0.2, 2.2],
      yRange: [-0.2, 1.4],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'pow(abs(x - 1), 0.8)',
        showSecant: false,
        lagrangeInterval: [0, 2],
      },
      curves: [
        { id: 'f3', label: 'f(x) = (x-1)^(4/5)', expr: 'pow(abs(x - 1), 0.8)', domain: [0, 2], color: '#38bdf8' },
      ],
      asymptotes: [
        { type: 'vertical', value: 1, label: 'Tangente cuspidal x = 1', color: '#f43f5e' },
      ],
      points: [
        { x: 0, y: 1, label: '(0; 1)', style: 'closed', color: '#34d399' },
        { x: 1, y: 0, label: 'Cúspide (1; 0)', style: 'critical', color: '#f43f5e' },
        { x: 2, y: 1, label: '(2; 1)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Contraejemplo clásico (análoga a $1 - \\sqrt[5]{x^4}$ del Resumen p. 24): $f(x) = (x-1)^{4/5}$ es continua en $[0; 2]$ pero presenta un punto cuspidal en $x = 1$, donde $f\'(1^-) = -\\infty$ y $f\'(1^+) = +\\infty$, haciendo inaplicable el Teorema de Lagrange.',
      referenceSystem:
        'Intervalo $[0; 2]$ con punto singular interior $x_0 = 1 \\in (0; 2)$.',
      roadmap:
        'Verificar continuidad en $[0; 2]$ → calcular $f\'(x)$ para $x \\ne 1$ y analizar el cociente incremental en $x = 1$ → concluir que no cumple las hipótesis de Lagrange.',
    },
    glossary: [
      {
        symbol: 'f\'(1^\\pm) = \\pm\\infty',
        name: 'Punto cuspidal en x = 1',
        description: 'Derivadas laterales infinitas de distinto signo en $x = 1 \\in (0; 2)$.',
        value: '\\nexists\\, f\'(1)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificación de las Hipótesis del Teorema de Lagrange',
        theoremName: 'Teorema de Lagrange',
        hypotheses: [
          {
            label: 'Continuidad en [0; 2]',
            conditionKatex: 'f \\in C([0; 2])',
            verified: true,
            justification:
              '$f(x) = \\sqrt[5]{(x - 1)^4}$ es continua en todo $\\R$ por ser composición de un polinomio con una raíz de índice impar.',
          },
          {
            label: 'Derivabilidad en (0; 2)',
            conditionKatex: 'f \\text{ derivable en } (0; 2)',
            verified: false,
            justification:
              'En $x = 1 \\in (0; 2)$ el cociente incremental tiende a $+\\infty$ por derecha y a $-\\infty$ por izquierda: no existe $f\'(1)$.',
          },
        ],
        explanation:
          'Calculamos $f\'(x)$ para $x \\ne 1$ y analizamos qué ocurre en $x_0 = 1 \\in (0; 2)$ mediante el cociente incremental:',
        formulaKatex:
          'f\'(x) = \\frac{4}{5}(x - 1)^{-1/5} = \\frac{4}{5\\sqrt[5]{x - 1}} \\quad (x \\ne 1)',
        substitutionKatex:
          '\\lim_{h\\to 0^+}\\frac{h^{4/5}}{h} = \\lim_{h\\to 0^+}\\frac{1}{h^{1/5}} = +\\infty \\quad ; \\quad \\lim_{h\\to 0^-}\\frac{(h^4)^{1/5}}{h} = \\lim_{h\\to 0^-}\\frac{|h|^{4/5}}{-|h|} = -\\infty',
        resultKatex: '\\text{No cumple las hipótesis de Lagrange (no es derivable en } x_0 = 1 \\in [0; 2]\\text{)}',
        didacticNotes: [
          'Además, si intentáramos buscar $c$ igualando $f\'(c) = \\frac{f(2)-f(0)}{2-0} = 0$, la ecuación $\\frac{4}{5\\sqrt[5]{c-1}} = 0$ no tiene solución: la tesis tampoco se cumple.',
        ],
        keyTakeaway:
          'Una potencia fraccionaria $(x - a)^{p/q}$ con $0 < p/q < 1$ es continua en $x = a$, pero nunca es derivable en $x = a$.',
      },
    ],
    referenceFormula: {
      title: 'Teorema de Lagrange (Valor Medio del Cálculo Diferencial)',
      formula: 'f \\in C([a;b]) \\;\\land\\; f \\text{ deriv. en } (a;b) \\implies \\exists\\, c \\in (a;b) : f\'(c) = \\frac{f(b)-f(a)}{b-a}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 24–25 de 26',
    },
    examTraps: [
      {
        title: 'Evaluar f(x) solo con las reglas en x ≠ 1 y decir que es derivable en todo [0; 2]',
        mistakeType: 'Omisión de dominio de f\'',
        explanation:
          'Al bajar el exponente $4/5 - 1 = -1/5$, $(x - 1)$ pasa al denominador y excluye obligatoriamente a $x = 1$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre que te den una función con exponente racional menor que $1$, chequeá de inmediato el dominio de $f\'(x)$ para ver si el punto donde se anula la base cae dentro del intervalo abierto $(a; b)$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-03',
        author: 'Julián M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo sé que $(x - 1)^{4/5}$ existe también para $x < 1$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque el denominador del exponente es $5$ (impar) y el numerador es $4$ (par): $\\sqrt[5]{(x - 1)^4}$ tiene radicando no negativo $(x - 1)^4 \\ge 0$ para todo $x \\in \\R$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'No satisface las condiciones del Teorema de Lagrange en [0; 2], porque no es derivable en x₀ = 1 ∈ (0; 2).',
      katex: '\\text{No cumple (no es derivable en } x_0 = 1 \\in (0; 2)\\text{)}',
    },
  },

  // =========================================================================
  // PROBLEMA 4: TEOREMA DE LAGRANGE EN f(x) = x³ - 9x SOBRE [-5; 5]
  // =========================================================================
  {
    id: 'am1-tp4-2-04',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Teorema de Lagrange en x³ - 9x y Multiplicidad del Punto Intermedio',
    shortTitle: 'Lagrange en x³ - 9x sobre [-5; 5]',
    shortSummary:
      'Verificar las hipótesis del Teorema de Lagrange para f(x) = x³ - 9x en [-5; 5], hallar los dos valores intermedios ±5√3/3 y concluir que no es único.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 4 - 2ª Parte)',
    difficulty: 'Básico',
    tags: ['Teorema de Lagrange', 'Valor Intermedio', 'Recta Secante', 'Polinomio Cúbico'],
    statement: `a) Determinar si la función $f(x) = x^3 - 9x$ satisface las hipótesis del Teorema de Lagrange en el intervalo $[-5; 5]$.
b) Hallar el punto intermedio. ¿Es único?`,
    initialData: [
      {
        label: 'Función polinómica',
        symbol: 'f(x)',
        value: 'x^3 - 9x',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Polinomio impar que cumple continuidad y derivabilidad en todo $\\R$.',
        mentionInStatement: 'f(x) = x^3 - 9x',
      },
      {
        label: 'Pendiente de la secante',
        symbol: 'm_{\\text{sec}}',
        value: '16',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Cociente incremental $\\frac{f(5)-f(-5)}{5-(-5)} = \\frac{80 - (-80)}{10} = 16$.',
        mentionInStatement: '[-5, 5]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Dos Puntos de Lagrange en [-5; 5] para f(x) = x³ - 9x',
      subtitle: 'Tanto en x₁ = 5√3/3 ≈ 2,89 como en x₂ = -5√3/3 ≈ -2,89 la tangente es paralela a la secante (pendiente 16).',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-5.5, 5.5],
      yRange: [-90, 90],
      probeInitial: 2.88675,
      derivativeConfig: {
        x0: 2.88675,
        expr: 'pow(x, 3) - 9 * x',
        showSecant: false,
        lagrangeInterval: [-5, 5],
      },
      curves: [
        { id: 'f4', label: 'f(x) = x³ - 9x', expr: 'pow(x, 3) - 9 * x', domain: [-5, 5], color: '#38bdf8' },
        { id: 'sec4', label: 'Secante: y = 16x', expr: '16 * x', color: '#34d399', dashed: true },
      ],
      points: [
        { x: -5, y: -80, label: '(-5; -80)', style: 'closed', color: '#34d399' },
        { x: 5, y: 80, label: '(5; 80)', style: 'closed', color: '#34d399' },
        { x: -5 / Math.sqrt(3), y: -2 / Math.sqrt(3), label: 'x₂ = -5√3/3', style: 'critical', color: '#f43f5e' },
        { x: 5 / Math.sqrt(3), y: 2 / Math.sqrt(3), label: 'x₁ = 5√3/3', style: 'critical', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'El Teorema de Lagrange garantiza "al menos un" $c \\in (a; b)$ tal que $f\'(c) = \\frac{f(b)-f(a)}{b-a}$, pero ese valor no tiene por qué ser único: en una cúbica impar sobre un intervalo simétrico aparecen dos puntos simétricos.',
      referenceSystem:
        'Intervalo $[-5; 5]$, donde $f(-5) = -80$ y $f(5) = 80$.',
      roadmap:
        'Verificar las 2 hipótesis de Lagrange (a) → calcular $f\'(x) = 3x^2 - 9$, igualar a $\\frac{f(5)-f(-5)}{10} = 16$, verificar que ambas raíces caen en $(-5; 5)$ y concluir que no es único (b).',
    },
    glossary: [
      {
        symbol: 'x_{1,2} = \\pm\\frac{5\\sqrt{3}}{3}',
        name: 'Puntos intermedios de Lagrange',
        description: 'Soluciones de $3x^2 - 9 = 16$ dentro de $(-5; 5)$.',
        value: '\\pm\\frac{5\\sqrt{3}}{3}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Verificación de las Hipótesis del Teorema de Lagrange en $[-5; 5]$',
        questionPrompt: 'Determinar si f(x)=x³-9x satisface las hipótesis de Lagrange en [-5; 5].',
        steps: [
          {
            stepNumber: 1,
            title: 'Checklist de Hipótesis de Lagrange',
            theoremName: 'Teorema de Lagrange',
            hypotheses: [
              {
                label: 'Continuidad en [-5; 5]',
                conditionKatex: 'f \\in C([-5; 5])',
                verified: true,
                justification: '$f(x) = x^3 - 9x$ es polinómica, luego continua en todo $\\R$ y en particular en $[-5; 5]$.',
              },
              {
                label: 'Derivabilidad en (-5; 5)',
                conditionKatex: 'f \\text{ derivable en } (-5; 5)',
                verified: true,
                justification: 'Todo polinomio es derivable en $\\R$ con $f\'(x) = 3x^2 - 9$.',
              },
            ],
            explanation:
              'Al ser polinómica, $f$ cumple ambas hipótesis del Teorema de Lagrange en $[-5; 5]$:',
            formulaKatex: '\\exists\\, c \\in (-5; 5) : f\'(c) = \\frac{f(5) - f(-5)}{5 - (-5)}',
            resultKatex: '\\text{Sí satisface las hipótesis del Teorema de Lagrange}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de los Puntos Intermedios y Unicidad',
        questionPrompt: 'Hallar el punto intermedio y responder si es único.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolución de $f\'(c) = \\frac{f(5) - f(-5)}{10}$',
            explanation:
              'Calculamos la pendiente de la recta secante y la igualamos a $f\'(x) = 3x^2 - 9$:',
            formulaKatex:
              '\\frac{f(5) - f(-5)}{5 - (-5)} = \\frac{(125 - 45) - (-125 + 45)}{10} = \\frac{80 - (-80)}{10} = 16',
            substitutionKatex:
              '3x^2 - 9 = 16 \\iff 3x^2 = 25 \\iff x^2 = \\frac{25}{3} \\iff x = \\pm\\frac{5}{\\sqrt{3}} = \\pm\\frac{5\\sqrt{3}}{3}',
            resultKatex:
              'x_1 = +\\frac{5\\sqrt{3}}{3} \\approx 2{,}89 \\in (-5; 5) \\quad ; \\quad x_2 = -\\frac{5\\sqrt{3}}{3} \\approx -2{,}89 \\in (-5; 5) \\quad (\\text{No es único})',
            didacticNotes: [
              'El signo de $f\'(x) - 16 = 3(x - \\frac{5\\sqrt{3}}{3})(x + \\frac{5\\sqrt{3}}{3})$ muestra cómo $f\'(x)$ pasa de $>16$ a $<16$ y nuevamente a $>16$:',
            ],
          },
          {
            stepNumber: 2,
            title: 'Tabla de Signos de $f\'(x) - 16$ en $[-5; 5]$',
            explanation: 'Confirmamos ambos cruces por pendiente $16$:',
            formulaKatex:
              '\\begin{array}{c|ccccc} x & (-5; -\\frac{5\\sqrt{3}}{3}) & -\\frac{5\\sqrt{3}}{3} & (-\\frac{5\\sqrt{3}}{3}; \\frac{5\\sqrt{3}}{3}) & \\frac{5\\sqrt{3}}{3} & (\\frac{5\\sqrt{3}}{3}; 5) \\\\ \\hline f\'(x) - 16 & + & 0 & - & 0 & + \\\\ \\hline f\'(x) & >16 & 16 & <16 & 16 & >16 \\end{array}',
            resultKatex: '\\text{Existen dos valores intermedios en } (-5; 5)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tesis del Teorema de Lagrange',
      formula: 'f\'(c) = \\frac{f(b) - f(a)}{b - a} \\; (\\text{al menos un } c \\in (a; b))',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 25 de 26',
    },
    examTraps: [
      {
        title: 'Descartar el signo negativo al sacar raíz cuadrada de x² = 25/3',
        mistakeType: 'Pérdida de solución',
        explanation:
          'Tanto $+\\frac{5\\sqrt{3}}{3}$ como $-\\frac{5\\sqrt{3}}{3}$ caen dentro de $(-5; 5)$, por lo que hay que conservar ambos y responder "No es único".',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre que resuelvas $f\'(c) = m_{\\text{sec}}$, verificá explícitamente cuáles raíces pertenecen al intervalo ABIERTO $(a; b)$ y cuáles quedan fuera.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-04',
        author: 'Ramiro C.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo sé rápido que $\\frac{5\\sqrt{3}}{3} < 5$ sin calculadora?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $\\frac{5\\sqrt{3}}{3} = \\frac{5}{\\sqrt{3}}$ y como $\\sqrt{3} > 1$, dividir $5$ por $\\sqrt{3}$ da necesariamente un número menor que $5$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Satisface las hipótesis del Teorema de Lagrange en [-5; 5]; b) No es único: x₁ = 5√3/3 y x₂ = -5√3/3.',
      katex:
        '\\text{a) Satisface Lagrange} \\quad ; \\quad \\text{b) No es único: } x_1 = +\\frac{5\\sqrt{3}}{3},\\; x_2 = -\\frac{5\\sqrt{3}}{3}',
    },
  },

  // =========================================================================
  // PROBLEMA 5: APLICACIÓN DE ROLLE SIN DERIVAR (TEMPERATURA DE LÍQUIDO)
  // =========================================================================
  {
    id: 'am1-tp4-2-05',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Existencia de Velocidad de Variación Nula de Temperatura (Sin Derivar)',
    shortTitle: 'Rolle sin derivar: temperatura T(t)',
    shortSummary:
      'Mostrar sin calcular la derivada que en algún instante de [0; 4] la variación de T(t) = 30 + 4t - t² fue nula, aplicando directamente el Teorema de Rolle.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 4 - 2ª Parte)',
    difficulty: 'Básico',
    tags: ['Teorema de Rolle', 'Modelado Térmico', 'Sin Derivar', 'Hipótesis de Teorema'],
    statement: `La temperatura de un líquido (medida en grados centígrados) varía en un lapso de $4$ horas de acuerdo con la siguiente ley:
$$T(t) = 30 + 4t - t^2$$
donde $T$ es la temperatura y $t$ el tiempo medido en horas. Sin usar la derivada, mostrar que en algún instante del lapso $[0; 4]$ la velocidad de variación de $T$ fue nula.`,
    initialData: [
      {
        label: 'Ley de temperatura',
        symbol: 'T(t)',
        value: '30 + 4t - t^2',
        unit: '^\\circ\\text{C}',
        colorKey: 'force',
        whyThisData: 'Función polinómica en $[0; 4]$ con $T(0) = T(4) = 30\\,^\\circ\\text{C}$.',
        mentionInStatement: 'T(t) = 30 + 4t - t^2',
      },
      {
        label: 'Lapso de observación',
        symbol: '[t_1; t_2]',
        value: '[0; 4]',
        unit: 'h',
        colorKey: 'time',
        whyThisData: 'En ambos extremos del intervalo la temperatura toma el mismo valor $30\\,^\\circ\\text{C}$.',
        mentionInStatement: 'lapso [0 ; 4]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Temperatura T(t) = 30 + 4t - t² en [0; 4] y Teorema de Rolle',
      subtitle: 'T(0) = T(4) = 30 °C y T es polinómica: Rolle garantiza T\'(t₀) = 0 en (0; 4) sin derivar (por simetría ocurre en t = 2 h).',
      xLabel: 't (h)',
      yLabel: 'T(t) (°C)',
      xRange: [-0.3, 4.3],
      yRange: [28, 36],
      probeInitial: 2,
      derivativeConfig: {
        x0: 2,
        expr: '30 + 4 * x - x * x',
        showSecant: false,
        rolleInterval: [0, 4],
      },
      curves: [
        { id: 'temp', label: 'T(t) = 30 + 4t - t²', expr: '30 + 4 * x - x * x', domain: [0, 4], color: '#f43f5e' },
      ],
      points: [
        { x: 0, y: 30, label: '(0; 30 °C)', style: 'closed', color: '#34d399' },
        { x: 2, y: 34, label: 'Máximo (2 h; 34 °C)', style: 'critical', color: '#fbbf24' },
        { x: 4, y: 30, label: '(4; 30 °C)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'La consigna prohíbe calcular la derivada explícitamente ("Sin usar la derivada"): se debe justificar la existencia de un instante con $T\'(t_0) = 0$ verificando las tres hipótesis del Teorema de Rolle en $[0; 4]$.',
      referenceSystem:
        'Tiempo $t \\in [0; 4]$ en horas; la velocidad de variación de $T$ es $T\'(t)$.',
      roadmap:
        'Verificar continuidad en $[0; 4]$ y derivabilidad en $(0; 4)$ por ser polinómica → comprobar $T(0) = T(4) = 30$ → invocar el Teorema de Rolle para concluir $\\exists\\, t_0 \\in (0; 4)$ con $T\'(t_0) = 0$.',
    },
    glossary: [
      {
        symbol: 'T\'(t_0) = 0',
        name: 'Velocidad de variación nula',
        description: 'Garantizada por el Teorema de Rolle en $(0; 4)$; por simetría parabólica corresponde a $t_0 = 2\\text{ h}$.',
        value: 't_0 \\in (0; 4)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Aplicación del Teorema de Rolle sin Calcular la Derivada',
        theoremName: 'Teorema de Rolle',
        hypotheses: [
          {
            label: 'Continuidad en [0; 4]',
            conditionKatex: 'T \\in C([0; 4])',
            verified: true,
            justification: '$T(t) = 30 + 4t - t^2$ es una función polinómica, por lo tanto continua en todo $\\R$ y en $[0; 4]$.',
          },
          {
            label: 'Derivabilidad en (0; 4)',
            conditionKatex: 'T \\text{ derivable en } (0; 4)',
            verified: true,
            justification: 'Todo polinomio es derivable en $\\R$ y por ende en $(0; 4)$ (sin necesidad de calcular su expresión).',
          },
          {
            label: 'Igualdad en extremos',
            conditionKatex: 'T(0) = T(4)',
            verified: true,
            justification: '$T(0) = 30 + 0 - 0 = 30\\,^\\circ\\text{C}$ y $T(4) = 30 + 16 - 16 = 30\\,^\\circ\\text{C}$.',
          },
        ],
        explanation:
          'Verificadas las tres hipótesis del Teorema de Rolle sobre $[0; 4]$, el teorema asegura directamente la existencia de al menos un instante interior $t_0 \\in (0; 4)$ donde la rapidez de variación se anula:',
        formulaKatex: 'T(0) = T(4) = 30 \\implies \\exists\\, t_0 \\in (0; 4) \\text{ tal que } T\'(t_0) = 0 \\; \\blacksquare',
        resultKatex: '\\text{Demostrado por Teorema de Rolle sin derivar (por simetría, } t_0 = 2\\text{ h)}',
        didacticNotes: [
          'Nota sobre la guía impresa: la hoja de respuestas (p. 62) anota `t = 2 seg` por errata de unidades; el enunciado mide $t$ en horas ($t = 2\\text{ h}$, que también surge sin derivar completando cuadrados $T(t) = 34 - (t - 2)^2$).',
        ],
      },
    ],
    referenceFormula: {
      title: 'Existencia vía Teorema de Rolle',
      formula: 'T(0)=T(4) \\;\\land\\; T \\text{ polinómica} \\implies \\exists\\, t_0 \\in (0; 4): T\'(t_0)=0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 24–25 de 26',
    },
    examTraps: [
      {
        title: 'Calcular T\'(t) = 4 - 2t = 0 ignorando la restricción "Sin usar la derivada"',
        mistakeType: 'Incumplimiento de consigna',
        explanation:
          'La consigna pide explícitamente no derivar; el objetivo del problema es evaluar el manejo teórico del Teorema de Rolle.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para justificar continuidad y derivabilidad de un polinomio sin derivar, basta citar que toda función polinómica es continua y derivable en $\\R$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-05',
        author: 'Franco D.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'Si no derivo, ¿cómo sé cuál es el valor $t = 2$ que aparece en las respuestas?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'El enunciado solo pide mostrar que existe algún instante, lo cual se prueba únicamente con Rolle. Si querés identificarlo sin derivar, completás cuadrados $T(t)=34-(t-2)^2$, cuyo vértice es $t=2\\text{ h}$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Por el Teorema de Rolle en [0; 4] (T polinómica y T(0)=T(4)=30), existe t₀ ∈ (0; 4) donde T\'(t₀) = 0 (t = 2 horas).',
      katex: '\\exists\\, t_0 \\in (0; 4) : T\'(t_0) = 0 \\quad (t_0 = 2\\text{ h})',
    },
  },

  // =========================================================================
  // PROBLEMA 6: DESIGUALDADES DEMOSTRADAS CON TEOREMA DE LAGRANGE (a y b)
  // =========================================================================
  {
    id: 'am1-tp4-2-06',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Demostración de Desigualdades mediante el Teorema de Lagrange',
    shortTitle: 'Desigualdades con Lagrange (6a–6b)',
    shortSummary:
      'Usar el Teorema de Lagrange para demostrar (a-b)/a < ln(a/b) < (a-b)/b para 0 < a < b, y x < tg(x) en (0; π/2).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 4 - 2ª Parte)',
    difficulty: 'Avanzado',
    tags: ['Teorema de Lagrange', 'Desigualdades', 'Logaritmo', 'Tangente', 'Demostración'],
    statement: `Utilizando el Teorema de Lagrange:
a) Probar que $\\forall b > a > 0 : \\frac{a - b}{a} < \\ln\\frac{a}{b} < \\frac{a - b}{b}$.
b) Probar que $x < \\tg x \\; \\forall x \\in (0; \\pi/2)$.`,
    initialData: [
      {
        label: 'Función auxiliar en (a)',
        symbol: 'f(t)',
        value: '\\ln t',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Sobre $[a; b] \\subset (0; +\\infty)$, Lagrange produce $\\frac{\\ln b - \\ln a}{b - a} = \\frac{1}{c}$ con $a < c < b$.',
        mentionInStatement: '\\ln\\frac{a}{b}',
      },
      {
        label: 'Función auxiliar en (b)',
        symbol: 'g(t)',
        value: '\\tg t',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Sobre $[0; x] \\subset (-\\pi/2; \\pi/2)$, Lagrange produce $\\frac{\\tg x - 0}{x - 0} = \\frac{1}{\\cos^2 c} > 1$.',
        mentionInStatement: 'x < tg x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Visualización de 6b: tg(x) > x en (0; π/2)',
      subtitle: 'Por Lagrange, la pendiente secante tg(x)/x iguala a sec²(c) > 1 en algún c ∈ (0; x), manteniendo la curva y = tg(x) estrictamente por encima de y = x.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0, 1.5],
      yRange: [0, 6],
      probeInitial: 0.9,
      curves: [
        { id: 'tgx', label: 'y = tg(x)', expr: 'tan(x)', domain: [0, 1.48], color: '#38bdf8' },
        { id: 'lin', label: 'y = x', expr: 'x', domain: [0, 1.5], color: '#34d399', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: '(0; 0)', style: 'closed', color: '#34d399' },
        { x: Math.PI / 4, y: 1, label: '(π/4; 1) > π/4', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Uso del Teorema de Lagrange como herramienta de acotación: al expresar un cociente incremental como $f\'(c)$ para algún $c \\in (a; b)$, acotar $f\'(c)$ en el intervalo $(a; b)$ genera desigualdades exactas.',
      referenceSystem:
        'En (a) intervalo $[a; b] \\subset (0; +\\infty)$ con $a < b$; en (b) intervalo $[0; x] \\subset [0; \\pi/2)$.',
      roadmap:
        'Elegir $f(t)=\\ln t$ en $[a; b]$, verificar hipótesis de Lagrange y acotar $1/b < 1/c < 1/a$ (a) → elegir $g(t)=\\tg t$ en $[0; x]$, verificar hipótesis y acotar $1/\\cos^2 c > 1$ (b).',
    },
    glossary: [
      {
        symbol: '\\sec^2 c > 1',
        name: 'Cota en (0; π/2)',
        description: 'Como $0 < \\cos c < 1$ en $(0; \\pi/2)$, su inverso al cuadrado es estrictamente mayor que $1$.',
        value: '> 1',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Prueba de $\\frac{a - b}{a} < \\ln\\frac{a}{b} < \\frac{a - b}{b}$ para $b > a > 0$',
        questionPrompt: 'Probar la doble desigualdad usando el Teorema de Lagrange.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de Lagrange a $f(t) = \\ln t$ en $[a; b]$',
            theoremName: 'Teorema de Lagrange',
            hypotheses: [
              {
                label: 'Continuidad en [a; b]',
                conditionKatex: 'f \\in C([a; b])',
                verified: true,
                justification: 'Como $0 < a < b$, $[a; b] \\subset (0; +\\infty)$, donde $\\ln t$ es continua.',
              },
              {
                label: 'Derivabilidad en (a; b)',
                conditionKatex: 'f \\text{ derivable en } (a; b)',
                verified: true,
                justification: '$f\'(t) = \\frac{1}{t}$ existe en todo $(0; +\\infty)$, luego en $(a; b)$.',
              },
            ],
            explanation:
              'Por el Teorema de Lagrange existe $c \\in (a; b)$ tal que:',
            formulaKatex: '\\frac{\\ln b - \\ln a}{b - a} = \\frac{1}{c} \\quad \\text{con } 0 < a < c < b',
            substitutionKatex:
              '\\frac{1}{b} < \\frac{1}{c} < \\frac{1}{a} \\implies \\frac{b - a}{b} < \\ln b - \\ln a < \\frac{b - a}{a} \\quad (\\text{pues } b - a > 0)',
            resultKatex:
              '\\text{Multiplicando por } (-1):\\; \\frac{a - b}{a} < \\ln\\frac{a}{b} < \\frac{a - b}{b} \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Prueba de $x < \\tg x$ para todo $x \\in (0; \\pi/2)$',
        questionPrompt: 'Probar que x < tg x para todo x ∈ (0; π/2) usando Lagrange.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de Lagrange a $g(t) = \\tg t$ en $[0; x]$',
            theoremName: 'Teorema de Lagrange',
            hypotheses: [
              {
                label: 'Continuidad en [0; x]',
                conditionKatex: 'g \\in C([0; x])',
                verified: true,
                justification: 'Para todo $x \\in (0; \\pi/2)$, $[0; x] \\subset (-\\pi/2; \\pi/2)$, donde $\\tg t$ es continua.',
              },
              {
                label: 'Derivabilidad en (0; x)',
                conditionKatex: 'g \\text{ derivable en } (0; x)',
                verified: true,
                justification: '$g\'(t) = \\frac{1}{\\cos^2 t}$ existe en todo $(-\\pi/2; \\pi/2)$.',
              },
            ],
            explanation:
              'Fijado cualquier $x \\in (0; \\pi/2)$, por el Teorema de Lagrange existe $c \\in (0; x)$ tal que:',
            formulaKatex: '\\frac{\\tg x - \\tg 0}{x - 0} = \\frac{1}{\\cos^2 c} \\implies \\frac{\\tg x}{x} = \\frac{1}{\\cos^2 c}',
            substitutionKatex: 'c \\in (0; \\pi/2) \\implies 0 < \\cos c < 1 \\implies 0 < \\cos^2 c < 1 \\implies \\frac{1}{\\cos^2 c} > 1',
            resultKatex: '\\frac{\\tg x}{x} > 1 \\; (\\text{con } x > 0) \\implies x < \\tg x \\; \\blacksquare',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acotación de Cocientes Incrementales vía Lagrange',
      formula: 'm \\le f\'(t) \\le M \\text{ en } (a;b) \\implies m(b-a) \\le f(b)-f(a) \\le M(b-a)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 25 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar invertir el sentido de la desigualdad al multiplicar por -1 en 6a',
        mistakeType: 'Error en inecuaciones',
        explanation:
          'De $\\frac{b-a}{b} < \\ln(b/a) < \\frac{b-a}{a}$, al multiplicar por $-1$ se invierten las desigualdades y $-\\ln(b/a) = \\ln(a/b)$ queda acotado entre $\\frac{a-b}{a}$ y $\\frac{a-b}{b}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para demostrar una desigualdad con Lagrange, identificá primero la función $f$ cuya variación $f(b)-f(a)$ aparece (aquí $\\ln b - \\ln a$ y $\\tg x - \\tg 0$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-06',
        author: 'Solange F.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en (b) el intervalo tiene que ser $[0; x]$ y no $[0; \\pi/2]$?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $\\tg t$ no está definida ni es continua en $\\pi/2$. Fijando un $x$ arbitrario en $(0; \\pi/2)$, $[0; x]$ sí queda totalmente contenido dentro del dominio $(-\\pi/2; \\pi/2)$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Demostradas ambas desigualdades aplicando Lagrange a f(t)=ln t en [a; b] y a g(t)=tg t en [0; x].',
      katex: '\\frac{a-b}{a} < \\ln\\frac{a}{b} < \\frac{a-b}{b} \\quad \\land \\quad x < \\tg x \\; \\forall x \\in (0; \\pi/2)',
    },
  },

  // =========================================================================
  // PROBLEMA 7: RAÍCES DE f Y f' + EXISTENCIA Y UNICIDAD (BOLZANO + ROLLE)
  // =========================================================================
  {
    id: 'am1-tp4-2-07',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Ceros de f\' por Rolle y Raíz Única de x⁷ + 3x⁵ + 2x + 1 = 0',
    shortTitle: 'Ceros entre raíces y raíz única (Bolzano + Rolle)',
    shortSummary:
      'Probar que entre dos raíces de f hay un cero de f\', generalizar a r raíces, y demostrar por Bolzano y Rolle que x⁷ + 3x⁵ + 2x + 1 = 0 tiene exactamente una raíz real.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Teorema de Rolle', 'Teorema de Bolzano', 'Existencia y Unicidad', 'Raíces'],
    statement: `Sea $f$ una función derivable en $\\R$:
a) Probar que si $a$ y $b$ ($a < b$) son raíces de $f$, entonces existe $c \\in (a; b)$ tal que $f'(c) = 0$.
b) Usando la parte a) deducir si $f(a_1) = f(a_2) = \\dots = f(a_r) = 0$ ($a_1 < a_2 < \\dots < a_r$), entonces $f'$ tiene al menos $r - 1$ ceros, es decir, existen números $b_1, \\dots, b_{r-1}$ tales que $f'(b_1) = f'(b_2) = \\dots = f'(b_{r-1}) = 0$.
c) Pruebe que la ecuación $x^7 + 3x^5 + 2x + 1 = 0$ tiene exactamente una raíz real.`,
    initialData: [
      {
        label: 'Hipótesis general',
        symbol: 'f \\text{ derivable en } \\R',
        value: 'f \\in C(\\R)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Garantiza continuidad y derivabilidad en todo subintervalo cerrado $[a; b] \\subset \\R$.',
        mentionInStatement: 'f una función derivable en R',
      },
      {
        label: 'Polinomio del inciso (c)',
        symbol: 'p(x)',
        value: 'x^7 + 3x^5 + 2x + 1',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Cambia de signo en $[-1; 0]$ ($p(-1)=-5, p(0)=1$) y su derivada $7x^6+15x^4+2 \\ge 2$ nunca se anula.',
        mentionInStatement: 'x^7 + 3x^5 + 2x + 1 = 0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Raíz Única de p(x) = x⁷ + 3x⁵ + 2x + 1 en (-1; 0)',
      subtitle: 'p(-1) = -5 < 0 y p(0) = 1 > 0 garantizan al menos una raíz por Bolzano; p\'(x) ≥ 2 > 0 impide que exista una segunda raíz por Rolle.',
      xLabel: 'x',
      yLabel: 'p(x)',
      xRange: [-1.2, 0.6],
      yRange: [-8, 5],
      probeInitial: -0.45,
      curves: [
        { id: 'p7', label: 'p(x) = x⁷ + 3x⁵ + 2x + 1', expr: 'pow(x, 7) + 3 * pow(x, 5) + 2 * x + 1', color: '#38bdf8' },
      ],
      points: [
        { x: -1, y: -5, label: '(-1; -5) < 0', style: 'closed', color: '#f43f5e' },
        { x: 0, y: 1, label: '(0; 1) > 0', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Conexión clásica entre el Teorema de Bolzano (existencia de al menos una raíz) y el Teorema de Rolle por reducción al absurdo (unicidad de raíz cuando $p\'(x) \\ne 0$).',
      referenceSystem:
        'Recta real $\\R$: ordenamiento creciente de raíces $a_1 < a_2 < \\dots < a_r$ y partición en subintervalos abiertos disjuntos $(a_i; a_{i+1})$.',
      roadmap:
        'Aplicar Rolle en $[a; b]$ (a) → reiterar en los $r-1$ subintervalos $[a_i; a_{i+1}]$ (b) → probar existencia en $[-1; 0]$ con Bolzano y unicidad por contradicción con Rolle y $p\'(x) \\ge 2$ (c).',
    },
    glossary: [
      {
        symbol: 'p\'(x) \\ge 2 > 0',
        name: 'Derivada estrictamente positiva',
        description: 'Impide que existan dos raíces distintas por el Teorema de Rolle.',
        value: '7x^6+15x^4+2 \\ge 2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Existencia de un Cero de $f\'$ entre Dos Raíces $a < b$ de $f$',
        questionPrompt: 'Probar que existe c ∈ (a; b) tal que f\'(c) = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación Directa del Teorema de Rolle en $[a; b]$',
            theoremName: 'Teorema de Rolle',
            hypotheses: [
              {
                label: 'Continuidad en [a; b]',
                conditionKatex: 'f \\in C([a; b])',
                verified: true,
                justification: 'Como $f$ es derivable en $\\R$, es continua en $\\R$ y en particular en $[a; b]$.',
              },
              {
                label: 'Derivabilidad en (a; b)',
                conditionKatex: 'f \\text{ derivable en } (a; b)',
                verified: true,
                justification: 'Por hipótesis $f$ es derivable en todo $\\R$.',
              },
              {
                label: 'Igualdad en extremos',
                conditionKatex: 'f(a) = f(b)',
                verified: true,
                justification: '$a$ y $b$ son raíces de $f$, luego $f(a) = f(b) = 0$.',
              },
            ],
            explanation:
              'Cumplidas las tres hipótesis del Teorema de Rolle en $[a; b]$, existe al menos un punto $c \\in (a; b)$ tal que:',
            formulaKatex: 'f\'(c) = 0 \\; \\blacksquare',
            resultKatex: '\\exists\\, c \\in (a; b) : f\'(c) = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Generalización a $r$ Raíces Distintas ($a_1 < a_2 < \\dots < a_r$)',
        questionPrompt: 'Deducir que f\' tiene al menos r - 1 ceros.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de (a) en los $r - 1$ Subintervalos Consecutivos',
            explanation:
              'Ordenando las $r$ raíces como $a_1 < a_2 < \\dots < a_r$, quedan determinados $r - 1$ intervalos $[a_1; a_2], [a_2; a_3], \\dots, [a_{r-1}; a_r]$. Aplicando el inciso (a) a cada $[a_i; a_{i+1}]$ ($i = 1, \\dots, r - 1$), existe $b_i \\in (a_i; a_{i+1})$ con $f\'(b_i) = 0$:',
            formulaKatex: 'a_1 < b_1 < a_2 < b_2 < \\dots < a_{r-1} < b_{r-1} < a_r',
            resultKatex: '\\text{Como los intervalos } (a_i; a_{i+1}) \\text{ son disjuntos, } b_1, \\dots, b_{r-1} \\text{ son } r-1 \\text{ ceros distintos de } f\' \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Existencia y Unicidad de Raíz Real de $x^7 + 3x^5 + 2x + 1 = 0$',
        questionPrompt: 'Probar que x⁷ + 3x⁵ + 2x + 1 = 0 tiene exactamente una raíz real.',
        steps: [
          {
            stepNumber: 1,
            title: 'Existencia mediante el Teorema de Bolzano',
            theoremName: 'Teorema de Bolzano',
            hypotheses: [
              {
                label: 'Continuidad en [-1; 0]',
                conditionKatex: 'p \\in C([-1; 0])',
                verified: true,
                justification: '$p(x) = x^7 + 3x^5 + 2x + 1$ es un polinomio, continuo en todo $\\R$.',
              },
              {
                label: 'Cambio de signo en extremos',
                conditionKatex: 'p(-1) \\cdot p(0) < 0',
                verified: true,
                justification: '$p(-1) = -1 - 3 - 2 + 1 = -5 < 0$ y $p(0) = 1 > 0$.',
              },
            ],
            explanation:
              'Por el Teorema de Bolzano existe al menos una raíz real $r \\in (-1; 0)$ tal que $p(r) = 0$.',
            formulaKatex: 'p(-1) = -5 < 0 \\;\\land\\; p(0) = 1 > 0 \\implies \\exists\\, r \\in (-1; 0) : p(r) = 0',
            resultKatex: '\\text{Existe al menos una raíz real}',
          },
          {
            stepNumber: 2,
            title: 'Unicidad por Reducción al Absurdo y Teorema de Rolle',
            explanation:
              'Supongamos por el absurdo que existieran al menos dos raíces reales distintas $a < b$ de $p$. Por el inciso (a) (Rolle en $[a; b]$), debería existir $c \\in (a; b)$ con $p\'(c) = 0$. Sin embargo, analizamos el signo de $p\'(x)$ en $\\R$:',
            formulaKatex:
              '\\begin{array}{c|c} x & (-\\infty; +\\infty) \\\\ \\hline p\'(x) = 7x^6 + 15x^4 + 2 & + \\; (\\ge 2 > 0) \\\\ \\hline p(x) & \\nearrow \\text{ estrictamente creciente} \\end{array}',
            substitutionKatex: 'p\'(c) = 7c^6 + 15c^4 + 2 \\ge 2 > 0 \\ne 0 \\; (\\text{absurdo})',
            resultKatex: '\\text{La ecuación tiene exactamente una raíz real } \\blacksquare',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Existencia (Bolzano) + Unicidad (Rolle)',
      formula: '\\exists\\text{ raíz (Bolzano)} \\;\\land\\; f\'(x)\\ne 0 \\;\\forall x \\implies \\text{raíz única (Rolle)}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 11 y 24–25 de 26',
    },
    examTraps: [
      {
        title: 'Probar solo Bolzano (existencia) o solo p\'(x) > 0 (unicidad) en 7c',
        mistakeType: 'Demostración incompleta',
        explanation:
          '"Exactamente una" exige dos pruebas separadas: existencia (Bolzano) y unicidad (Rolle). Por ejemplo $e^x = 0$ cumple $f\'(x)>0$ pero no tiene ninguna raíz.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'El patrón de demostración del inciso (c) (Bolzano + Rolle por absurdo) es uno de los ejercicios teóricos más tomados en finales de AM I.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-07',
        author: 'Renato G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 7b, ¿por qué dice "al menos $r - 1$ ceros" y no "exactamente $r - 1$"?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque Rolle garantiza al menos un cero de $f\'$ dentro de cada $(a_i; a_{i+1})$, pero $f\'$ podría tener más de un cero en alguno de ellos o ceros fuera de $[a_1; a_r]$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Por Rolle en [a; b]; b) Aplicando (a) a cada [aᵢ; aᵢ₊₁] se obtienen r-1 ceros distintos de f\'; c) Bolzano en [-1; 0] prueba existencia y Rolle con p\'(x) ≥ 2 > 0 prueba unicidad.',
      katex: '\\text{Existencia (Bolzano en } [-1;0]\\text{)} \\;\\land\\; \\text{Unicidad (Rolle pues } p\'(x)\\ge 2>0\\text{)}',
    },
  },

  // =========================================================================
  // PROBLEMA 8: CONSECUENCIAS DEL TEOREMA DE LAGRANGE (CONSTANTE / DECRECIENTE)
  // =========================================================================
  {
    id: 'am1-tp4-2-08',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Consecuencias de Lagrange — Función Constante y Monotonía Decreciente',
    shortTitle: 'Consecuencias de Lagrange (8a–8c)',
    shortSummary:
      'Demostrar usando el Teorema de Lagrange que f\'=0 en (a; b) implica f constante, explicar por qué una función escalonada en R-{0} no lo contradice, y probar que f\'<0 implica f estrictamente decreciente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Teorema de Lagrange', 'Función Constante', 'Monotonía', 'Dominio Conexo'],
    statement: `Probar que:
a) Si $f: (a; b) \\to \\R$ es derivable y $f'(x) = 0 \\; \\forall x \\in (a; b)$, entonces $f$ es constante en $(a; b)$.
b) Sea $f(x) = \\begin{cases} 5 & \\text{si } x \\ge 0 \\\\ 3 & \\text{si } x < 0 \\end{cases}$: ¿contradice lo demostrado en a)?
c) Si $f: (a; b) \\to \\R$ es derivable y $f'(x) < 0 \\; \\forall x \\in (a; b)$, entonces $f$ es estrictamente decreciente en $(a; b)$.`,
    initialData: [
      {
        label: 'Fórmula de incrementos finitos',
        symbol: 'f(x_2)-f(x_1)',
        value: 'f\'(c)(x_2-x_1)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Para cualesquiera $x_1 < x_2$ en $(a; b)$, el signo o nulidad de $f\'(c)$ decide el signo de $f(x_2)-f(x_1)$.',
        mentionInStatement: 'f:(a,b)->R es derivable',
      },
      {
        label: 'Función escalón (8b)',
        symbol: 'f_b(x)',
        value: '\\begin{cases}5&x\\ge 0\\\\ 3&x<0\\end{cases}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Su derivada es $0$ en $(-\\infty; 0) \\cup (0; +\\infty)$, que NO es un único intervalo conexo.',
        mentionInStatement: 'contradice lo demostrado en a)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Escalonada de 8b (Dominio Disconexo para f\') vs. Estrictamente Decreciente 8c',
      subtitle: 'En 8b f es constante por separado en (-∞; 0) y (0; +∞) sin contradecir 8a; en 8c f\'<0 fuerza f(x₂) < f(x₁).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 3],
      yRange: [-2, 6],
      probeInitial: 0,
      curves: [
        { id: 'c8b', label: '8b: 3 (x<0) / 5 (x≥0)', expr: 'x >= 0 ? 5 : 3', color: '#f43f5e' },
        { id: 'c8c', label: '8c ejemplo: 2 - x - 0.2x³ (f\'<0)', expr: '2 - x - 0.2 * pow(x, 3)', color: '#38bdf8' },
      ],
      points: [
        { x: 0, y: 3, label: '8b: L⁻ = 3 (abierto)', style: 'open', color: '#f43f5e' },
        { x: 0, y: 5, label: '8b: f(0) = 5 (cerrado)', style: 'closed', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Demostración rigurosa de dos pilares del cálculo diferencial (criterio de función constante y criterio de monotonía) aplicando Lagrange sobre subintervalos arbitrarios $[x_1; x_2] \\subset (a; b)$, junto con la importancia topológica de que el dominio sea un intervalo conexo.',
      referenceSystem:
        'Un único intervalo abierto $(a; b)$ garantiza que todo par $x_1 < x_2$ determina $[x_1; x_2] \\subset (a; b)$.',
      roadmap:
        'Probar $f(x_1) = f(x_2)$ con Lagrange en $[x_1; x_2]$ (a) → señalar falta de derivabilidad en $x=0$ / dominio partido en (b) → probar $f(x_2) - f(x_1) < 0$ con Lagrange cuando $f\'(c) < 0$ (c).',
    },
    glossary: [
      {
        symbol: 'x_1 < x_2 \\implies f(x_1) > f(x_2)',
        name: 'Estrictamente decreciente',
        description: 'Definición de decrecimiento estricto en un intervalo $(a; b)$.',
        value: 'f\'(c) < 0',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Si $f\'(x) = 0$ en $(a; b)$, entonces $f$ es constante en $(a; b)$',
        questionPrompt: 'Probar que f es constante en (a; b).',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de Lagrange en $[x_1; x_2] \\subset (a; b)$',
            theoremName: 'Teorema de Lagrange',
            hypotheses: [
              {
                label: 'Continuidad en [x₁; x₂]',
                conditionKatex: 'f \\in C([x_1; x_2])',
                verified: true,
                justification: 'Al ser derivable en $(a; b)$ y $[x_1; x_2] \\subset (a; b)$, es continua en $[x_1; x_2]$.',
              },
              {
                label: 'Derivabilidad en (x₁; x₂)',
                conditionKatex: 'f \\text{ derivable en } (x_1; x_2)',
                verified: true,
                justification: 'Por hipótesis $f$ es derivable en todo $(a; b)$.',
              },
            ],
            explanation:
              'Sean $x_1, x_2 \\in (a; b)$ arbitrarios con $x_1 < x_2$. Por Lagrange en $[x_1; x_2]$, existe $c \\in (x_1; x_2) \\subset (a; b)$ tal que:',
            formulaKatex: 'f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) = 0 \\cdot (x_2 - x_1) = 0',
            resultKatex: '\\forall x_1, x_2 \\in (a; b):\\; f(x_1) = f(x_2) \\implies f \\text{ es constante en } (a; b) \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'b',
        title: '¿La función partida en $x = 0$ contradice a (a)?',
        questionPrompt: 'Indicar si f(x)={5 si x≥0; 3 si x<0} contradice lo demostrado en a).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio No Conexo para la Derivabilidad',
            explanation:
              'NO lo contradice. En $x = 0$ la función es discontinua ($L^- = 3 \\ne 5 = L^+$), por lo que NO es derivable en $x = 0$. El conjunto donde $f$ es derivable y cumple $f\'(x) = 0$ es $\\R - \\{0\\} = (-\\infty; 0) \\cup (0; +\\infty)$, que NO es un único intervalo $(a; b)$:',
            formulaKatex:
              '\\text{En } (-\\infty; 0):\\; f(x) = 3 \\;(\\text{cte}) \\quad ; \\quad \\text{En } (0; +\\infty):\\; f(x) = 5 \\;(\\text{cte})',
            resultKatex: '\\text{No contradice (a): falla la hipótesis de derivabilidad en un único intervalo } (a; b)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Si $f\'(x) < 0$ en $(a; b)$, entonces $f$ es estrictamente decreciente',
        questionPrompt: 'Probar que f es estrictamente decreciente en (a; b).',
        steps: [
          {
            stepNumber: 1,
            title: 'Signo del Incremento vía Teorema de Lagrange',
            theoremName: 'Teorema de Lagrange',
            hypotheses: [
              {
                label: 'Continuidad y derivabilidad en [x₁; x₂]',
                conditionKatex: 'f \\in C([x_1; x_2]) \\;\\land\\; \\text{deriv. en } (x_1; x_2)',
                verified: true,
                justification: 'Para cualesquiera $x_1 < x_2$ en $(a; b)$, $[x_1; x_2] \\subset (a; b)$ hereda derivabilidad y continuidad.',
              },
            ],
            explanation:
              'Sean $x_1, x_2 \\in (a; b)$ cualesquiera con $x_1 < x_2$. Aplicando Lagrange en $[x_1; x_2]$, existe $c \\in (x_1; x_2)$ tal que:',
            formulaKatex:
              '\\begin{array}{c|ccc} \\text{Factor} & f\'(c) & (x_2 - x_1) & f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) \\\\ \\hline \\text{Signo} & - & + & - \\; (< 0) \\end{array}',
            substitutionKatex: 'f(x_2) - f(x_1) < 0 \\iff f(x_1) > f(x_2)',
            resultKatex: 'x_1 < x_2 \\implies f(x_1) > f(x_2) \\implies f \\text{ es estrictamente decreciente } \\blacksquare',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterios Diferenciales de Constancia y Monotonía',
      formula: 'f\'(x)=0 \\text{ en } (a;b) \\implies f=\\text{cte} \\quad ; \\quad f\'(x)<0 \\text{ en } (a;b) \\implies f \\downarrow \\text{ estricta}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 20 y 25 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar que el dominio debe ser un intervalo conexo al integrar f\' = 0',
        mistakeType: 'Error de constante única',
        explanation:
          'Si $\\Dom(f)$ tiene dos o más intervalos separados (como $\\R - \\{0\\}$), la primitiva de $0$ puede tomar constantes distintas ($C_1$ y $C_2$) en cada componente.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este teorema del inciso (c) es el fundamento exacto de las tablas de intervalos de crecimiento $I\\uparrow$ y decrecimiento $I\\downarrow$ que usarás en todo el estudio de funciones.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-08',
        author: 'Lucía T.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo se probaría la versión para $f$ estrictamente creciente si $f\'(x) > 0$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Idéntico al inciso (c): $f(x_2) - f(x_1) = f\'(c)(x_2 - x_1) > 0$ porque ambos factores son positivos, luego $f(x_1) < f(x_2)$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Demostrado por Lagrange en [x₁; x₂]; b) No contradice (no es derivable en x=0, dominio disconexo); c) Demostrado por Lagrange (f\'(c)(x₂-x₁) < 0).',
      katex: '\\text{a) } f=\\text{cte en } (a;b) \\;;\\; \\text{b) No contradice} \\;;\\; \\text{c) } f(x_2) < f(x_1)',
    },
  },

  // =========================================================================
  // PROBLEMA 9: REGLA DE L'HÔPITAL — TODOS LOS 18 INCISOS (a..p, r)
  // =========================================================================
  {
    id: 'am1-tp4-2-09',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Cálculo de Límites por Regla de L\'Hôpital (18 Incisos)',
    shortTitle: 'Regla de L\'Hôpital (9a–9r)',
    shortSummary:
      'Resolver las 18 indeterminaciones del Problema 9 (0/0, ∞/∞, 0·∞, ∞-∞, 0⁰, 1^∞, ∞⁰) verificando tipo de indeterminación y reconversión a cociente antes de derivar.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 4 - 2ª Parte)',
    difficulty: 'Avanzado',
    tags: ['Regla de L\'Hôpital', 'Indeterminaciones', 'Potencial-Exponencial', 'Hipótesis de Teorema'],
    statement: `Calcule los siguientes límites aplicando el Teorema de L'Hôpital:
a) $\\lim_{x\\to 0}\\frac{\\ln(x+1)}{x}$
b) $\\lim_{x\\to 0}\\frac{\\ln(x+1)}{x^2}$
c) $\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2}$
d) $\\lim_{x\\to\\infty}\\frac{e^x}{x^{10}}$
e) $\\lim_{x\\to\\infty}\\frac{\\ln x}{x^4}$
f) $\\lim_{x\\to\\infty}\\frac{\\sen(1/x)}{1/x}$
g) $\\lim_{x\\to 0^+} x^2\\ln x$
h) $\\lim_{x\\to 0^+} x e^{1/x}$
i) $\\lim_{x\\to 0^+} (\\sen x)^x$
j) $\\lim_{x\\to 0}\\left(\\frac{\\tg x}{x}\\right)^{1/x^2}$
k) $\\lim_{x\\to+\\infty}\\left(\\frac{\\pi}{2} - \\arctg x\\right)^{1/x}$
l) $\\lim_{x\\to 0}\\left(\\frac{1}{x} - \\frac{\\cos x}{\\sen x}\\right)$
m) $\\lim_{x\\to\\pi/2} (\\sen x)^{\\tg x}$
n) $\\lim_{x\\to\\pi/2} \\frac{\\ln(\\sen x)}{\\pi - 2x}$
ñ) $\\lim_{x\\to 1^+}\\left(\\frac{x}{x - 1} - \\frac{1}{\\ln x}\\right)$
o) $\\lim_{x\\to 0} (1 + x)^{\\cotg x}$
p) $\\lim_{x\\to+\\infty} (\\ln x)^{\\frac{1}{1 - \\ln x}}$
r) *(impreso r en guía, q en respuestas)* $\\lim_{x\\to 0^+}\\frac{\\ln(x)}{\\cotg x}$`,
    initialData: [
      {
        label: 'Formas directas',
        symbol: '\\frac{0}{0} \\;;\\; \\frac{\\infty}{\\infty}',
        value: 'Aplicación directa',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Únicas dos formas donde la Regla de L\'Hôpital puede aplicarse directamente (incisos a–f, n, r).',
        mentionInStatement: 'Teorema de L\'Hôpital',
      },
      {
        label: 'Formas a reconvertir',
        symbol: '0\\cdot\\infty,\\; \\infty-\\infty,\\; 0^0,\\; 1^\\infty,\\; \\infty^0',
        value: 'Cociente o ln(y)',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Exigen transformar primero a producto/resta en cociente (g, h, l, ñ) o aplicar logaritmo natural (i, j, k, m, o, p).',
        mentionInStatement: 'Teorema de L\'Hôpital',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Indeterminaciones por L\'Hôpital: 9c (→ 1/2) y 9j (→ e^(1/3))',
      subtitle: 'Explorá cómo (1 - cos x)/x² tiende a 1/2 y (tg x / x)^(1/x²) tiende a e^(1/3) ≈ 1,396 cuando x → 0.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.2, 1.2],
      yRange: [-0.2, 2.5],
      probeInitial: 0,
      limitConfig: {
        x0: 0,
        limitValue: Math.exp(1 / 3),
        epsilon: 0.25,
        deltaInitial: 0.4,
        deltaMin: 0.05,
        deltaMax: 0.9,
        showEpsilonDelta: true,
        expr: 'pow(tan(x) / x, 1 / (x * x))',
      },
      curves: [
        { id: 'c9j', label: '9j: (tg x / x)^(1/x²) → e^(1/3)', expr: 'pow(tan(x) / x, 1 / (x * x))', color: '#38bdf8' },
        { id: 'c9c', label: '9c: (1 - cos x)/x² → 1/2', expr: '(1 - cos(x)) / (x * x)', color: '#34d399' },
        { id: 'c9o', label: '9o: (1 + x)^cotg(x) → e', expr: 'pow(1 + x, 1 / tan(x))', color: '#fbbf24' },
      ],
      points: [
        { x: 0, y: Math.exp(1 / 3), label: '9j: e^(1/3)', style: 'open', color: '#38bdf8' },
        { x: 0, y: 0.5, label: '9c: 1/2', style: 'open', color: '#34d399' },
        { x: 0, y: Math.E, label: '9o: e', style: 'open', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Aplicación sistemática de la Regla de L\'Hôpital sobre cocientes indeterminados $0/0$ o $\\infty/\\infty$ verificando previamente las hipótesis (derivabilidad en entorno reducido, $g\'(x) \\ne 0$, existencia del límite del cociente de derivadas) y convirtiendo toda indeterminación no fraccionaria.',
      referenceSystem:
        'Para $0\\cdot\\infty$: llevar un factor al denominador ($f/(1/g)$). Para $\\infty - \\infty$: común denominador. Para $0^0, 1^\\infty, \\infty^0$: $\\ln y = g(x)\\ln f(x)$ y luego $L = e^{\\lim \\ln y}$.',
      roadmap:
        'Verificar hipótesis de L\'Hôpital → resolver formas directas $0/0$ y $\\infty/\\infty$ (a–f, n, r) → convertir $0\\cdot\\infty$ y $\\infty-\\infty$ (g, h, l, ñ) → resolver exponenciales con $\\ln y$ (i, j, k, m, o, p) señalando las dos erratas de la guía impresa en (k) y (o).',
    },
    glossary: [
      {
        symbol: 'L = e^{\\lim \\ln y}',
        name: 'Método logarítmico en 0⁰, 1^∞, ∞⁰',
        description: 'Convierte la potencia indeterminada en $0\\cdot\\infty$ y recupera $L$ exponenciando el límite de $\\ln y$.',
        value: 'e^{\\lim \\ln y}',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$\\lim_{x\\to 0}\\frac{\\ln(x+1)}{x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Hipótesis y L\'Hôpital ($0/0$)',
            theoremName: 'Regla de L\'Hôpital',
            hypotheses: [
              {
                label: 'Indeterminación 0/0',
                conditionKatex: '\\lim_{x\\to 0}\\ln(x+1)=0 \\;\\land\\; \\lim_{x\\to 0} x=0',
                verified: true,
                justification: 'Ambas funciones son derivables en $E\'(0; 1/2)$ con $(x)\'=1 \\ne 0$.',
              },
              {
                label: 'Existencia del límite derivado',
                conditionKatex: '\\exists\\lim_{x\\to 0}\\frac{1/(x+1)}{1}',
                verified: true,
                justification: 'El cociente de derivadas tiende a $1$ (finito).',
              },
            ],
            explanation: 'Derivamos numerador y denominador:',
            formulaKatex: '\\lim_{x\\to 0}\\frac{\\ln(x+1)}{x} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{\\frac{1}{x+1}}{1} = 1',
            resultKatex: '1',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\lim_{x\\to 0}\\frac{\\ln(x+1)}{x^2}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'L\'Hôpital ($0/0$) y Estudio de Laterales',
            explanation:
              'Es $0/0$ con funciones derivables en $E\'(0; 1/2)$ y $(x^2)\' = 2x \\ne 0$:',
            formulaKatex: '\\lim_{x\\to 0}\\frac{\\ln(x+1)}{x^2} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{1}{2x(x+1)}',
            substitutionKatex:
              '\\lim_{x\\to 0^+}\\frac{1}{2x(x+1)} = +\\infty \\quad ; \\quad \\lim_{x\\to 0^-}\\frac{1}{2x(x+1)} = -\\infty',
            resultKatex: '\\infty \\; (\\text{por derecha } +\\infty,\\; \\text{por izquierda } -\\infty)',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Doble Aplicación de L\'Hôpital ($0/0 \\to 0/0$)',
            explanation:
              'Aplicamos L\'Hôpital dos veces verificando $0/0$ en cada etapa:',
            formulaKatex:
              '\\lim_{x\\to 0}\\frac{1 - \\cos x}{x^2} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{\\sen x}{2x} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{\\cos x}{2} = \\frac{1}{2}',
            resultKatex: '\\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\lim_{x\\to\\infty}\\frac{e^x}{x^{10}}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Rama $x \\to +\\infty$ ($\\infty/\\infty$ aplicado 10 veces)',
            explanation:
              'Para $x \\to +\\infty$ es $\\infty/\\infty$; al derivar $10$ veces consecutivas, el denominador se vuelve $10!$ constante (mientras que para $x \\to -\\infty$ no es indeterminación: $0 / (+\\infty) = 0$):',
            formulaKatex:
              '\\lim_{x\\to+\\infty}\\frac{e^x}{x^{10}} \\stackrel{10\\times L\'H}{=} \\lim_{x\\to+\\infty}\\frac{e^x}{10!} = +\\infty',
            resultKatex: '+\\infty \\; (\\text{para } x \\to +\\infty)',
          },
        ],
      },
      {
        letter: 'e',
        title: '$\\lim_{x\\to\\infty}\\frac{\\ln x}{x^4}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'L\'Hôpital en $x \\to +\\infty$ ($\\infty/\\infty$)',
            explanation: 'El dominio $(0; +\\infty)$ habilita $x \\to +\\infty$ ($\\infty/\\infty$):',
            formulaKatex:
              '\\lim_{x\\to+\\infty}\\frac{\\ln x}{x^4} \\stackrel{L\'H}{=} \\lim_{x\\to+\\infty}\\frac{1/x}{4x^3} = \\lim_{x\\to+\\infty}\\frac{1}{4x^4} = 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'f',
        title: '$\\lim_{x\\to\\infty}\\frac{\\sen(1/x)}{1/x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'L\'Hôpital ($0/0$) con Regla de la Cadena',
            explanation: 'Cuando $x \\to \\pm\\infty$, $1/x \\to 0$, dando $0/0$:',
            formulaKatex:
              '\\lim_{x\\to\\infty}\\frac{\\sen(1/x)}{1/x} \\stackrel{L\'H}{=} \\lim_{x\\to\\infty}\\frac{\\cos(1/x)(-1/x^2)}{-1/x^2} = \\lim_{x\\to\\infty}\\cos\\left(\\frac{1}{x}\\right) = \\cos 0 = 1',
            resultKatex: '1',
          },
        ],
      },
      {
        letter: 'g',
        title: '$\\lim_{x\\to 0^+} x^2\\ln x$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de $0\\cdot(-\\infty)$ a $-\\infty/\\infty$',
            explanation: 'Reescribimos $x^2 \\ln x = \\frac{\\ln x}{x^{-2}}$ para habilitar L\'Hôpital:',
            formulaKatex:
              '\\lim_{x\\to 0^+}\\frac{\\ln x}{x^{-2}} \\stackrel{L\'H}{=} \\lim_{x\\to 0^+}\\frac{1/x}{-2x^{-3}} = \\lim_{x\\to 0^+}\\left(-\\frac{x^2}{2}\\right) = 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'h',
        title: '$\\lim_{x\\to 0^+} x\\,e^{1/x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de $0\\cdot(+\\infty)$ a $+\\infty/+\\infty$',
            explanation: 'Pasamos $x$ al denominador como $1/x$:',
            formulaKatex:
              '\\lim_{x\\to 0^+}\\frac{e^{1/x}}{1/x} \\stackrel{L\'H}{=} \\lim_{x\\to 0^+}\\frac{e^{1/x}(-1/x^2)}{-1/x^2} = \\lim_{x\\to 0^+} e^{1/x} = +\\infty',
            resultKatex: '+\\infty',
          },
        ],
      },
      {
        letter: 'i',
        title: '$\\lim_{x\\to 0^+} (\\sen x)^x$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método Logarítmico ($0^0$)',
            explanation: 'Llamamos $y = (\\sen x)^x > 0$ para $x \\in (0; \\pi)$ y tomamos $\\ln y$:',
            formulaKatex:
              '\\lim_{x\\to 0^+}\\ln y = \\lim_{x\\to 0^+}\\frac{\\ln(\\sen x)}{1/x} \\stackrel{L\'H}{=} \\lim_{x\\to 0^+}\\frac{\\cos x / \\sen x}{-1/x^2} = \\lim_{x\\to 0^+}\\left(-x\\cdot\\frac{x}{\\sen x}\\cdot\\cos x\\right) = 0',
            resultKatex: '\\lim_{x\\to 0^+} y = e^0 = 1',
          },
        ],
      },
      {
        letter: 'j',
        title: '$\\lim_{x\\to 0}\\left(\\frac{\\tg x}{x}\\right)^{1/x^2}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método Logarítmico ($1^\\infty$)',
            explanation: 'Para $y = (\\tg x / x)^{1/x^2}$, evaluamos $\\lim_{x\\to 0} \\ln y = \\lim_{x\\to 0}\\frac{\\ln(\\tg x / x)}{x^2}$ ($0/0$):',
            formulaKatex:
              '\\lim_{x\\to 0}\\frac{\\ln(\\tg x) - \\ln x}{x^2} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{\\frac{1}{\\sen x\\cos x} - \\frac{1}{x}}{2x} = \\lim_{x\\to 0}\\frac{2x - \\sen(2x)}{2x^2\\sen(2x)}',
            substitutionKatex:
              '\\stackrel{0/0}{=} \\lim_{x\\to 0}\\left(\\frac{2x}{\\sen(2x)}\\right)\\cdot\\lim_{x\\to 0}\\frac{2x - \\sen(2x)}{4x^3} \\stackrel{L\'H}{=} 1\\cdot\\lim_{x\\to 0}\\frac{2 - 2\\cos(2x)}{12x^2} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{4\\sen(2x)}{24x} = \\frac{1}{3}',
            resultKatex: '\\lim_{x\\to 0} y = e^{1/3}',
          },
        ],
      },
      {
        letter: 'k',
        title: '$\\lim_{x\\to+\\infty}\\left(\\frac{\\pi}{2} - \\arctg x\\right)^{1/x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método Logarítmico ($0^0$)',
            explanation: 'Con $\\ln y = \\frac{\\ln(\\pi/2 - \\arctg x)}{x}$ ($-\\infty/+\\infty$), aplicamos L\'Hôpital dos veces:',
            formulaKatex:
              '\\lim_{x\\to+\\infty}\\frac{\\ln(\\frac{\\pi}{2}-\\arctg x)}{x} \\stackrel{L\'H}{=} \\lim_{x\\to+\\infty}\\frac{-\\frac{1}{1+x^2}}{\\frac{\\pi}{2}-\\arctg x} \\stackrel{L\'H}{=} \\lim_{x\\to+\\infty}\\frac{\\frac{2x}{(1+x^2)^2}}{-\\frac{1}{1+x^2}} = \\lim_{x\\to+\\infty}\\frac{-2x}{1+x^2} = 0',
            resultKatex: '\\lim_{x\\to+\\infty} y = e^0 = 1',
            didacticNotes: [
              'Fe de erratas en la guía impresa (p. 62): la respuesta impresa dice `k) 0` porque dejó el resultado de $\\lim \\ln y = 0$ sin aplicar la exponencial $e^0 = 1$. El límite exacto de la función es $1$.',
            ],
          },
        ],
      },
      {
        letter: 'l',
        title: '$\\lim_{x\\to 0}\\left(\\frac{1}{x} - \\frac{\\cos x}{\\sen x}\\right)$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de $\\infty - \\infty$ a $0/0$',
            explanation: 'Sacamos común denominador $x\\sen x$ y aplicamos L\'Hôpital dos veces:',
            formulaKatex:
              '\\lim_{x\\to 0}\\frac{\\sen x - x\\cos x}{x\\sen x} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{\\cos x - (\\cos x - x\\sen x)}{\\sen x + x\\cos x} = \\lim_{x\\to 0}\\frac{x\\sen x}{\\sen x + x\\cos x}',
            substitutionKatex:
              '\\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{\\sen x + x\\cos x}{2\\cos x - x\\sen x} = \\frac{0}{2}',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'm',
        title: '$\\lim_{x\\to\\pi/2}(\\sen x)^{\\tg x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método Logarítmico ($1^\\infty$)',
            explanation: 'Para $\\ln y = \\tg x\\ln(\\sen x) = \\frac{\\ln(\\sen x)}{\\cotg x}$ ($0/0$):',
            formulaKatex:
              '\\lim_{x\\to\\pi/2}\\frac{\\ln(\\sen x)}{\\cotg x} \\stackrel{L\'H}{=} \\lim_{x\\to\\pi/2}\\frac{\\cos x / \\sen x}{-1/\\sen^2 x} = \\lim_{x\\to\\pi/2}(-\\sen x\\cos x) = 0',
            resultKatex: '\\lim_{x\\to\\pi/2} y = e^0 = 1',
          },
        ],
      },
      {
        letter: 'n',
        title: '$\\lim_{x\\to\\pi/2}\\frac{\\ln(\\sen x)}{\\pi - 2x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'L\'Hôpital Directo ($0/0$)',
            explanation: 'En $x = \\pi/2$, $\\ln(1) = 0$ y $\\pi - 2(\\pi/2) = 0$:',
            formulaKatex:
              '\\lim_{x\\to\\pi/2}\\frac{\\ln(\\sen x)}{\\pi - 2x} \\stackrel{L\'H}{=} \\lim_{x\\to\\pi/2}\\frac{\\cos x / \\sen x}{-2} = \\frac{0}{-2} = 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'ñ',
        title: '$\\lim_{x\\to 1^+}\\left(\\frac{x}{x - 1} - \\frac{1}{\\ln x}\\right)$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de $\\infty - \\infty$ y Doble L\'Hôpital',
            explanation: 'Sacamos común denominador $(x-1)\\ln x$:',
            formulaKatex:
              '\\lim_{x\\to 1^+}\\frac{x\\ln x - x + 1}{(x-1)\\ln x} \\stackrel{L\'H}{=} \\lim_{x\\to 1^+}\\frac{\\ln x + 1 - 1}{\\ln x + \\frac{x-1}{x}} = \\lim_{x\\to 1^+}\\frac{x\\ln x}{x\\ln x + x - 1}',
            substitutionKatex:
              '\\stackrel{L\'H}{=} \\lim_{x\\to 1^+}\\frac{\\ln x + 1}{\\ln x + 1 + 1} = \\frac{1}{2}',
            resultKatex: '\\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'o',
        title: '$\\lim_{x\\to 0}(1 + x)^{\\cotg x}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método Logarítmico ($1^\\infty$)',
            explanation: 'Para $\\ln y = \\cotg x\\ln(1+x) = \\frac{\\ln(1+x)}{\\tg x}$ ($0/0$):',
            formulaKatex:
              '\\lim_{x\\to 0}\\frac{\\ln(1+x)}{\\tg x} \\stackrel{L\'H}{=} \\lim_{x\\to 0}\\frac{1/(1+x)}{\\sec^2 x} = \\frac{1}{1} = 1',
            resultKatex: '\\lim_{x\\to 0}(1 + x)^{\\cotg x} = e^1 = e',
            didacticNotes: [
              'Fe de erratas en la guía impresa (p. 62): la respuesta impresa dice `o) 1` porque olvidó exponenciar $\\lim \\ln y = 1$; el límite real es $e^1 = e$.',
            ],
          },
        ],
      },
      {
        letter: 'p',
        title: '$\\lim_{x\\to+\\infty}(\\ln x)^{\\frac{1}{1 - \\ln x}}$',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método Logarítmico ($\\infty^0$)',
            explanation: 'Para $\\ln y = \\frac{\\ln(\\ln x)}{1 - \\ln x}$ ($+\\infty/-\\infty$):',
            formulaKatex:
              '\\lim_{x\\to+\\infty}\\frac{\\ln(\\ln x)}{1 - \\ln x} \\stackrel{L\'H}{=} \\lim_{x\\to+\\infty}\\frac{\\frac{1}{x\\ln x}}{-\\frac{1}{x}} = \\lim_{x\\to+\\infty}\\frac{-1}{\\ln x} = 0',
            resultKatex: '\\lim_{x\\to+\\infty} y = e^0 = 1',
          },
        ],
      },
      {
        letter: 'r',
        title: '$\\lim_{x\\to 0^+}\\frac{\\ln(x)}{\\cotg x}$ *(etiquetado q en respuestas)*',
        questionPrompt: 'Calcular el límite aplicando L\'Hôpital.',
        steps: [
          {
            stepNumber: 1,
            title: 'L\'Hôpital Directo ($-\\infty/+\\infty$)',
            explanation: 'Derivamos numerador y denominador para $x \\to 0^+$:',
            formulaKatex:
              '\\lim_{x\\to 0^+}\\frac{\\ln x}{\\cotg x} \\stackrel{L\'H}{=} \\lim_{x\\to 0^+}\\frac{1/x}{-1/\\sen^2 x} = \\lim_{x\\to 0^+}\\left(-\\frac{\\sen x}{x}\\cdot\\sen x\\right) = -1\\cdot 0 = 0',
            resultKatex: '0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Regla de L\'Hôpital y Conversión de Indeterminaciones',
      formula: '0/0 \\text{ o } \\infty/\\infty \\implies \\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f\'(x)}{g\'(x)} \\;(\\text{si } \\exists \\text{ el 2° límite})',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 26 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar volver con e^(L) tras calcular L = lím ln y',
        mistakeType: 'Error en 0⁰, 1^∞, ∞⁰',
        explanation:
          'Incluso la planilla impresa de respuestas (p. 62) cometió ese descuido en los incisos (k) y (o), anotando $0$ y $1$ en lugar de $e^0=1$ y $e^1=e$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Después de cada aplicación de L\'Hôpital, simplificá algebraicamente el cociente (como pasar $-1/\\sen^2 x$ multiplicando arriba) antes de volver a derivar.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-09',
        author: 'Agustín L.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en el inciso (f) no conviene usar L\'Hôpital aunque el enunciado lo pida?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Si hacés el cambio $u = 1/x \\to 0$ es directamente $\\lim_{u\\to 0}\\frac{\\sen u}{u}=1$. Con L\'Hôpital respecto de $x$ también funciona porque $(-1/x^2)$ se cancela entre numerador y denominador.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 1; b) ∞; c) 1/2; d) +∞ (x→+∞); e) 0; f) 1; g) 0; h) +∞; i) 1; j) e^(1/3); k) 1 (errata guía: 0); l) 0; m) 1; n) 0; ñ) 1/2; o) e (errata guía: 1); p) 1; r) 0.',
      katex:
        '\\text{a) } 1 \\;;\\; \\text{b) } \\infty \\;;\\; \\text{c) } \\tfrac{1}{2} \\;;\\; \\text{d) } +\\infty \\;;\\; \\text{e) } 0 \\;;\\; \\text{f) } 1 \\;;\\; \\text{g) } 0 \\;;\\; \\text{h) } +\\infty \\;;\\; \\text{i) } 1 \\;;\\; \\text{j) } e^{1/3} \\;;\\; \\text{k) } 1 \\;;\\; \\text{l) } 0 \\;;\\; \\text{m) } 1 \\;;\\; \\text{n) } 0 \\;;\\; \\text{ñ) } \\tfrac{1}{2} \\;;\\; \\text{o) } e \\;;\\; \\text{p) } 1 \\;;\\; \\text{r) } 0',
    },
  },

  // =========================================================================
  // PROBLEMA 10: CONTRAEJEMPLO DONDE FALLA L'HÔPITAL (NO EXISTE lím f'/g')
  // =========================================================================
  {
    id: 'am1-tp4-2-10',
    unitId: 'am1-tp4-2',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Límite Sin L\'Hôpital y Fallo de Hipótesis de L\'Hôpital',
    shortTitle: 'Contraejemplo donde falla L\'Hôpital',
    shortSummary:
      'Probar que lím_{x→0} [x²·sen(1/x)] / sen(x) = 0 mediante álgebra y cero por acotada, y mostrar por qué L\'Hôpital no es aplicable al no existir lím f\'(x)/g\'(x).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 4 - 2ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Regla de L\'Hôpital', 'Contraejemplo', 'Hipótesis de Teorema', 'Cero por Acotada'],
    statement: `Probar que $\\lim_{x\\to 0}\\frac{x^2\\sen\\left(\\frac{1}{x}\\right)}{\\sen x} = 0$ sin aplicar la regla de L'Hôpital. ¿Qué sucede si se aplica la regla?`,
    initialData: [
      {
        label: 'Numerador',
        symbol: 'f(x)',
        value: 'x^2\\sen(1/x)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Al derivarlo en $x \\ne 0$ aparece $-\\cos(1/x)$, que oscila sin límite cuando $x \\to 0$.',
        mentionInStatement: 'x^2 sen(1/x)',
      },
      {
        label: 'Denominador',
        symbol: 'g(x)',
        value: '\\sen x',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Permite factorizar $\\frac{x}{\\sen x} \\to 1$ para resolver sin derivar.',
        mentionInStatement: 'sen x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Convergencia a 0 de x²·sen(1/x) / sen(x) pese al Fallo de L\'Hôpital',
      subtitle: 'La curva original tiende suavemente a 0 entre ±|x|, aunque f\'(x)/g\'(x) oscila entre -1 y +1 sin límite.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.5, 0.5],
      yRange: [-0.5, 0.5],
      probeInitial: 0,
      limitConfig: {
        x0: 0,
        limitValue: 0,
        epsilon: 0.15,
        deltaInitial: 0.15,
        deltaMin: 0.03,
        deltaMax: 0.4,
        showEpsilonDelta: true,
        expr: '(x * x * sin(1 / x)) / sin(x)',
      },
      curves: [
        { id: 'orig10', label: 'f(x)/g(x) = x²sen(1/x)/sen(x) → 0', expr: '(x * x * sin(1 / x)) / sin(x)', color: '#38bdf8' },
        { id: 'der10', label: 'f\'(x)/g\'(x) (oscila, ∄ lím)', expr: '(2 * x * sin(1 / x) - cos(1 / x)) / cos(x)', color: '#f43f5e', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: 'Límite real (0; 0)', style: 'open', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'La Regla de L\'Hôpital exige como hipótesis que EXISTA (finito o infinito) el límite del cociente de derivadas $\\lim \\frac{f\'(x)}{g\'(x)}$. Cuando ese límite no existe por oscilación, L\'Hôpital simplemente no concluye nada — no significa que el límite original no exista.',
      referenceSystem:
        'Factorización algebraica en $E\'(0; \\pi/2)$ usando $\\lim_{x\\to 0}\\frac{x}{\\sen x} = 1$ y cero por acotada.',
      roadmap:
        'Reescribir como $(x/\\sen x)\\cdot (x\\sen(1/x))$ y probar límite $0$ → verificar el checklist de L\'Hôpital mostrando que $\\lim f\'(x)/g\'(x)$ oscila entre $-1$ y $1$ sin existir.',
    },
    glossary: [
      {
        symbol: '\\nexists \\lim_{x\\to 0} \\frac{f\'(x)}{g\'(x)}',
        name: 'Fallo de hipótesis de L\'Hôpital',
        description: 'El cociente derivado contiene $-\\cos(1/x)$, que oscila entre $-1$ y $1$ cuando $x \\to 0$.',
        value: '\\text{No aplicable}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Resolución sin Aplicar la Regla de L\'Hôpital',
        explanation:
          'Factorizamos la expresión en $E\'(0; \\pi/2)$ separando el límite fundamental trigonométrico y un infinitésimo por acotada:',
        formulaKatex:
          '\\lim_{x\\to 0}\\frac{x^2\\sen\\left(\\frac{1}{x}\\right)}{\\sen x} = \\lim_{x\\to 0}\\left[\\left(\\frac{x}{\\sen x}\\right)\\cdot\\left(x\\,\\sen\\left(\\frac{1}{x}\\right)\\right)\\right]',
        substitutionKatex:
          '\\lim_{x\\to 0}\\frac{x}{\\sen x} = 1 \\quad \\land \\quad \\lim_{x\\to 0}\\left(x\\,\\sen\\left(\\frac{1}{x}\\right)\\right) = 0 \\; (0 \\times \\text{acotada})',
        resultKatex: '1 \\cdot 0 = 0 \\; \\blacksquare',
      },
      {
        stepNumber: 2,
        title: 'Análisis de Hipótesis al Intentar Aplicar la Regla de L\'Hôpital',
        theoremName: 'Regla de L\'Hôpital',
        hypotheses: [
          {
            label: 'Indeterminación 0/0',
            conditionKatex: '\\lim_{x\\to 0} x^2\\sen(1/x) = 0 \\;\\land\\; \\lim_{x\\to 0}\\sen x = 0',
            verified: true,
            justification: 'Ambas son derivables en $E\'(0; \\pi/2)$ y $(\\sen x)\' = \\cos x \\ne 0$.',
          },
          {
            label: 'Existencia de lím f\'(x)/g\'(x)',
            conditionKatex: '\\exists\\lim_{x\\to 0}\\frac{2x\\sen(1/x) - \\cos(1/x)}{\\cos x}',
            verified: false,
            justification:
              'Cuando $x \\to 0$, $2x\\sen(1/x) \\to 0$ y $\\cos x \\to 1$, pero $\\cos(1/x)$ oscila infinitas veces entre $-1$ y $1$, por lo que este límite NO existe.',
          },
        ],
        explanation:
          'Derivando numerador y denominador obtenemos:',
        formulaKatex:
          '\\frac{f\'(x)}{g\'(x)} = \\frac{2x\\sen(1/x) + x^2\\cos(1/x)(-1/x^2)}{\\cos x} = \\frac{2x\\sen(1/x) - \\cos(1/x)}{\\cos x}',
        resultKatex:
          '\\text{No } \\exists \\lim_{x\\to 0}\\frac{f\'(x)}{g\'(x)} \\implies \\text{L\'Hôpital no es aplicable (aunque el límite original sí vale } 0\\text{)}',
        keyTakeaway:
          'Si $\\lim f\'(x)/g\'(x)$ no existe, la Regla de L\'Hôpital no sirve para decidir el límite; nunca se debe concluir que el límite original no existe.',
      },
    ],
    referenceFormula: {
      title: 'Condición de Aplicabilidad de L\'Hôpital',
      formula: '\\exists\\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)} \\implies \\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)} \\quad (\\text{no } \\iff)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 26 de 26',
    },
    examTraps: [
      {
        title: 'Concluir que el límite original "no existe" porque f\'/g\' oscila',
        mistakeType: 'Error lógico clásico',
        explanation:
          'L\'Hôpital es una implicación en un solo sentido: si $\\lim f\'/g\'$ no existe, la regla simplemente no aporta información y debe resolverse algebraicamente.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Guardá este contraejemplo junto con $(x+\\sen x)/(x-\\sen x)$ de la página 26 del Resumen: muestran por qué nunca hay que depender ciegamente de L\'Hôpital.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-2-10',
        author: 'Esteban Q.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo verifico rápido que $\\cos(1/x)$ no tiene límite cuando $x \\to 0$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Tomando $x_k = \\frac{1}{2k\\pi} \\to 0$ da $\\cos(2k\\pi) = 1$, mientras que con $x\'_k = \\frac{1}{(2k+1)\\pi} \\to 0$ da $\\cos((2k+1)\\pi) = -1$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El límite vale 0 por (x/sen x)·(x·sen(1/x)) → 1·0 = 0. Al aplicar L\'Hôpital queda (2x·sen(1/x) - cos(1/x))/cos x, cuyo límite no existe por oscilación; la regla no es aplicable.',
      katex: '\\lim_{x\\to 0}\\frac{x^2\\sen(1/x)}{\\sen x} = 0 \\quad ; \\quad \\nexists\\lim_{x\\to 0}\\frac{f\'(x)}{g\'(x)} \\; (\\text{L\'Hôpital no aplicable})',
    },
  },
];
