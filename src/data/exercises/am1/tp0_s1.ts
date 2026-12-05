import { Exercise } from '@/types/exercise';

export const AM1_TP0_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: DOMINIO DE FUNCIONES CON MÓDULO, RAÍZ PAR Y COCIENTES
  // =========================================================================
  {
    id: 'am1-tp0-01',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Dominio con Denominadores, Módulo y Raíces Pares',
    shortTitle: 'Dominio: cocientes y raíces pares',
    shortSummary:
      'Hallar el dominio natural de tres funciones combinando restricciones de denominador no nulo, módulo y radicando no negativo en raíces de índice par.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 0)',
    difficulty: 'Básico',
    tags: ['Dominio', 'Restricciones Algebraicas', 'Raíz Par', 'Módulo', 'Tabla de Signos'],
    statement: `Determinar el dominio de las siguientes funciones:
a) $y = \\frac{x - 1}{|x|} + \\frac{1}{\\sqrt{4 - x^2}}$
b) $y = \\frac{\\sqrt{x - 1}}{\\sqrt{x + 1}}$
c) $y = \\sqrt{\\frac{x - 1}{x + 1}}$`,
    initialData: [
      {
        label: 'Función del inciso a',
        symbol: 'y_a',
        value: '\\frac{x-1}{|x|} + \\frac{1}{\\sqrt{4-x^2}}',
        unit: '',
        colorKey: 'distance',
        whyThisData:
          'Combina un denominador con módulo ($|x| \\ne 0$) y una raíz cuadrada en el denominador ($4 - x^2 > 0$).',
        mentionInStatement: 'y = \\frac{x - 1}{|x|} + \\frac{1}{\\sqrt{4 - x^2}}',
      },
      {
        label: 'Función del inciso b',
        symbol: 'y_b',
        value: '\\frac{\\sqrt{x-1}}{\\sqrt{x+1}}',
        unit: '',
        colorKey: 'velocity',
        whyThisData:
          'Posee dos raíces cuadradas independientes: el numerador admite cero ($x - 1 \\ge 0$) y el denominador exige positividad estricta ($x + 1 > 0$).',
        mentionInStatement: 'y = \\frac{\\sqrt{x - 1}}{\\sqrt{x + 1}}',
      },
      {
        label: 'Función del inciso c',
        symbol: 'y_c',
        value: '\\sqrt{\\frac{x-1}{x+1}}',
        unit: '',
        colorKey: 'optics',
        whyThisData:
          'A diferencia del inciso b, el cociente completo está bajo una única raíz cuadrada: también es válido cuando numerador y denominador son simultáneamente negativos.',
        mentionInStatement: 'y = \\sqrt{\\frac{x - 1}{x + 1}}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comparación de Dominios: Incisos 1a, 1b y 1c',
      subtitle: 'Observá cómo √(x-1)/√(x+1) solo existe para x ≥ 1, mientras √((x-1)/(x+1)) también existe en (-∞; -1).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-5, 5],
      probeInitial: 1.5,
      curves: [
        {
          id: 'p1a',
          label: '1a: (x-1)/|x| + 1/√(4-x²)',
          expr: '(x - 1) / abs(x) + 1 / sqrt(4 - x * x)',
          color: '#38bdf8',
        },
        {
          id: 'p1b',
          label: '1b: √(x-1) / √(x+1)',
          expr: 'sqrt(x - 1) / sqrt(x + 1)',
          color: '#34d399',
        },
        {
          id: 'p1c',
          label: '1c: √((x-1)/(x+1))',
          expr: 'sqrt((x - 1) / (x + 1))',
          color: '#c084fc',
          dashed: true,
        },
      ],
      asymptotes: [
        { type: 'vertical', value: -2, label: 'x = -2 (AV 1a)', color: '#38bdf8' },
        { type: 'vertical', value: 0, label: 'x = 0 (AV 1a)', color: '#f87171' },
        { type: 'vertical', value: 2, label: 'x = 2 (AV 1a)', color: '#38bdf8' },
        { type: 'vertical', value: -1, label: 'x = -1 (AV 1c)', color: '#c084fc' },
      ],
      points: [
        { x: 1, y: 0, label: '(1; 0) ∈ Dom(1b) ∩ Dom(1c)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Determinación del dominio natural de funciones reales mediante la intersección de todas las restricciones algebraicas que impiden dividir por cero o calcular raíces de índice par de números negativos.',
      referenceSystem:
        'Recta real $\\R$ con notación de intervalos UTN; cada condición se traduce en una inecuación o exclusión puntual y se intersecan simultáneamente.',
      roadmap:
        'En (a) exigir $|x| \\ne 0$ y $4 - x^2 > 0$ → en (b) intersecar $x - 1 \\ge 0$ con $x + 1 > 0$ → en (c) armar tabla de signos para $\\frac{x - 1}{x + 1} \\ge 0$ con $x + 1 \\ne 0$.',
    },
    glossary: [
      {
        symbol: '\\Dom(y_a)',
        name: 'Dominio del inciso a',
        description: 'Intervalo abierto $(-2; 2)$ excluyendo $x = 0$ donde se anula $|x|$.',
        value: '(-2; 2) - \\{0\\}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Dom(y_b)',
        name: 'Dominio del inciso b',
        description: 'Intersección de $x \\ge 1$ y $x > -1$, donde ambas raíces existen por separado.',
        value: '[1; +\\infty)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Dom(y_c)',
        name: 'Dominio del inciso c',
        description: 'Conjunto donde $\\frac{x-1}{x+1} \\ge 0$ y $x \\ne -1$; incluye la rama $(-\\infty; -1)$ de regla de signos $(-)/(-) = (+)$.',
        value: '(-\\infty; -1) \\cup [1; +\\infty)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Dominio de $y = \\frac{x - 1}{|x|} + \\frac{1}{\\sqrt{4 - x^2}}$',
        questionPrompt: 'Determinar el dominio de $y = \\frac{x - 1}{|x|} + \\frac{1}{\\sqrt{4 - x^2}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de Restricciones Simultáneas',
            explanation:
              'La función es suma de dos términos. Para que exista en $\\R$, deben cumplirse simultáneamente la condición del primer denominador (no nulo) y la del segundo denominador (radicando estrictamente positivo por estar dentro de una raíz par en el denominador):',
            formulaKatex: '|x| \\ne 0 \\quad \\land \\quad 4 - x^2 > 0',
            substitutionKatex: 'x \\ne 0 \\quad \\land \\quad x^2 < 4 \\iff |x| < 2',
            resultKatex: 'x \\ne 0 \\quad \\land \\quad -2 < x < 2',
            didacticNotes: [
              'Como $\\sqrt{4-x^2}$ está en el denominador, no alcanza con $4-x^2 \\ge 0$: si $x = \\pm 2$ se anula el denominador.',
              'Recordar la propiedad del módulo: $x^2 < a^2 \\iff |x| < a \\iff -a < x < a$ (para $a > 0$).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Intersección de Condiciones',
            explanation:
              'Intersecamos el intervalo abierto $(-2; 2)$ con la exclusión $x \\ne 0$:',
            formulaKatex: '\\Dom(y_a) = (-2; 2) \\cap (\\R - \\{0\\})',
            resultKatex: '\\Dom(y_a) = (-2; 2) - \\{0\\} = (-2; 0) \\cup (0; 2)',
            keyTakeaway:
              'Toda raíz de índice par en un denominador impone desigualdad estricta ($> 0$), nunca $\\ge 0$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Dominio de $y = \\frac{\\sqrt{x - 1}}{\\sqrt{x + 1}}$',
        questionPrompt: 'Determinar el dominio de $y = \\frac{\\sqrt{x - 1}}{\\sqrt{x + 1}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Restricciones de Numerador y Denominador por Separado',
            explanation:
              'Cada raíz cuadrada debe existir individualmente en $\\R$, y además la del denominador no puede anularse:',
            formulaKatex: 'x - 1 \\ge 0 \\quad \\land \\quad x + 1 > 0',
            substitutionKatex: 'x \\ge 1 \\quad \\land \\quad x > -1',
            resultKatex: '\\Dom(y_b) = [1; +\\infty) \\cap (-1; +\\infty) = [1; +\\infty)',
            didacticNotes: [
              'Un error clásico es reescribir $\\frac{\\sqrt{x-1}}{\\sqrt{x+1}}$ como $\\sqrt{\\frac{x-1}{x+1}}$ antes de hallar el dominio. Esa identidad solo vale cuando ambos radicandos son no negativos; para $x < -1$ los dos radicandos son negativos y las raíces del enunciado no existen en $\\R$.',
            ],
            keyTakeaway:
              'El dominio se calcula siempre sobre la expresión original, nunca después de aplicar propiedades algebraicas de raíces o logaritmos.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Dominio de $y = \\sqrt{\\frac{x - 1}{x + 1}}$',
        questionPrompt: 'Determinar el dominio de $y = \\sqrt{\\frac{x - 1}{x + 1}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición del Radicando y Puntos Críticos',
            explanation:
              'Aquí hay una única raíz cuadrada que encierra al cociente. Exigimos que el cociente completo sea mayor o igual que cero y que el denominador sea distinto de cero:',
            formulaKatex: '\\frac{x - 1}{x + 1} \\ge 0 \\quad \\land \\quad x + 1 \\ne 0',
            resultKatex: '\\text{Raíz del numerador: } x = 1 \\quad ; \\quad \\text{Raíz excluida del denominador: } x = -1',
          },
          {
            stepNumber: 2,
            title: 'Tabla de Signos por Intervalos',
            explanation:
              'Particionamos $\\R$ con los puntos críticos $x = -1$ (abierto, anula el denominador) y $x = 1$ (cerrado, anula el numerador):',
            formulaKatex:
              '\\begin{array}{c|ccccc} x & (-\\infty; -1) & -1 & (-1; 1) & 1 & (1; +\\infty) \\\\ \\hline x - 1 & - & - & - & 0 & + \\\\ x + 1 & - & 0 & + & + & + \\\\ \\hline \\frac{x - 1}{x + 1} & + & \\nexists & - & 0 & + \\end{array}',
            resultKatex: '\\Dom(y_c) = (-\\infty; -1) \\cup [1; +\\infty)',
            keyTakeaway:
              'A diferencia del inciso (b), en (c) el intervalo $(-\\infty; -1)$ pertenece al dominio porque el cociente de dos negativos es positivo.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Restricciones Algebraicas de Dominio en ℝ',
      formula: 'q(x) \\ne 0 \\; ; \\quad \\sqrt[2k]{u(x)} \\implies u(x) \\ge 0 \\; ; \\quad \\frac{1}{\\sqrt[2k]{u(x)}} \\implies u(x) > 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Confundir √(x-1)/√(x+1) con √((x-1)/(x+1))',
        mistakeType: 'Álgebra prematura',
        explanation:
          'Aplicar $\\frac{\\sqrt{A}}{\\sqrt{B}} = \\sqrt{\\frac{A}{B}}$ antes de buscar el dominio agrega falsamente la rama $(-\\infty; -1)$ al inciso (b). Las expresiones solo coinciden para $x \\ge 1$.',
      },
      {
        title: 'Incluir el borde del denominador en una raíz',
        mistakeType: 'Desigualdad no estricta',
        explanation:
          'En (a) escribir $4 - x^2 \\ge 0$ incluiría $x = \\pm 2$, provocando división por cero; en (c) el punto $x = -1$ debe quedar con paréntesis abierto aunque el signo sea $\\ge 0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para cocientes o productos dentro de una raíz par o inecuación, evitá "pasar multiplicando el denominador" sin separar signos: usá siempre la tabla de signos por intervalos para no perder soluciones negativas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-01',
        author: 'Martín G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question:
          '¿En el inciso c) no puedo multiplicar ambos lados de $\\frac{x-1}{x+1} \\ge 0$ por $(x+1)$ para despejar $x - 1 \\ge 0$?',
        votes: 14,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No directamente, porque $(x+1)$ cambia de signo. Si $x+1 < 0$, al multiplicar se invierte la desigualdad y de ahí aparece justamente la rama $(-\\infty; -1)$. La tabla de signos contempla ambos casos de una sola vez.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) D = (-2; 2) - {0}; b) D = [1; +∞); c) D = (-∞; -1) ∪ [1; +∞).',
      katex:
        '\\text{a) } D = (-2; 2) - \\{0\\} \\quad ; \\quad \\text{b) } D = [1; +\\infty) \\quad ; \\quad \\text{c) } D = (-\\infty; -1) \\cup [1; +\\infty)',
    },
    linearResolution: {
      subtitle: 'Dominio natural con módulo, raíces pares y cocientes',
      overviewLegend: [
        { color: 'blue', label: 'Primer denominador o numerador ($|x|$, $x - 1$)' },
        { color: 'purple', label: 'Segundo radicando o denominador ($4 - x^2$, $x + 1$)' },
        { color: 'amber', label: 'Operación aplicada en ambos miembros' },
        { color: 'red', label: 'Puntos excluidos o intervalos inválidos' },
        { color: 'emerald', label: 'Dominio válido obtenido' },
      ],
      incisos: [
        {
          letter: 'a',
          title: 'Dominio de suma con módulo y raíz en el denominador',
          statementPrompt: 'Determinar el dominio natural de $y = \\frac{x - 1}{|x|} + \\frac{1}{\\sqrt{4 - x^2}}$.',
          colorLegend: [
            { color: 'blue', label: 'Primer denominador: $|x|$ (no puede valer $0$)' },
            { color: 'purple', label: 'Radicando en el denominador: $4 - x^2$ (debe ser $> 0$)' },
            { color: 'amber', label: 'Operación aplicada en ambos miembros' },
            { color: 'red', label: 'Valores prohibidos ($x = 0$, $x = -2$, $x = 2$)' },
            { color: 'emerald', label: 'Dominio resultante $\\Dom(y_a)$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La función y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tenemos una suma de dos fracciones y nos piden el **dominio natural**, es decir, todos los números reales $x \\in \\R$ para los cuales toda la cuenta se puede hacer en $\\R$ sin dividir por cero ni sacar raíces cuadradas de números negativos.',
                },
                {
                  kind: 'math',
                  katex: 'y = \\frac{x - 1}{\\cBlue{|x|}} + \\frac{1}{\\sqrt{\\cPurple{4 - x^2}}}',
                },
                {
                  kind: 'planList',
                  intro: 'Qué vamos a buscar:',
                  items: [
                    'Pedir que el denominador $\\cBlue{|x|}$ del primer término no sea cero.',
                    'Pedir que el radicando $\\cPurple{4 - x^2}$ del segundo término sea estrictamente positivo.',
                    'Resolver $\\cPurple{4 - x^2} > 0$ para ver qué valores de $x$ cumplen la segunda condición.',
                    'Juntar las dos condiciones para escribir el dominio y probar algunos valores.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '**Denominador no nulo:** en $\\frac{A}{B}$, siempre debe cumplirse $B \\ne 0$.',
                    '**Raíz par en un denominador:** $\\frac{1}{\\sqrt{u}}$ exige $u > 0$ (desigualdad estricta, porque si $u = 0$ queda $\\frac{1}{0}$).',
                    '**Propiedad del módulo:** $\\sqrt{x^2} = |x|$, y para $a > 0$ vale $|x| < a \\iff -a < x < a$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Restricción del primer término: denominador con módulo',
              blocks: [
                {
                  kind: 'prose',
                  text: 'En la primera fracción, el numerador $x - 1$ existe para cualquier $x \\in \\R$. El denominador $\\cBlue{|x|}$ no puede valer cero:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{|x|} \\ne 0',
                },
                {
                  kind: 'prose',
                  text: 'Por definición de valor absoluto ($|x| = x$ si $x \\ge 0$ y $|x| = -x$ si $x < 0$), revisamos los casos:',
                },
                {
                  kind: 'prose',
                  text: 'Si $x > 0$:',
                },
                {
                  kind: 'math',
                  katex: '|x| = x > 0 \\ne 0',
                },
                {
                  kind: 'prose',
                  text: 'Para cualquier positivo es válido. Ahora revisamos si $x < 0$ (por ejemplo, $x = -5$):',
                },
                {
                  kind: 'math',
                  katex: '|-5| = -(-5) = +5 \\ne 0',
                },
                {
                  kind: 'prose',
                  text: 'En general, para cualquier negativo $|x| = -x > 0$, así que tampoco es cero. En cambio, si $\\cRed{x = 0}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(\\cRed{0}) = \\frac{0 - 1}{|0|} + \\frac{1}{\\sqrt{4 - 0^2}} = \\frac{-1}{0} + \\frac{1}{\\sqrt{4}}',
                },
                {
                  kind: 'prose',
                  text: 'Queda división por $0$ en el primer término, así que ese valor queda excluido:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cRed{x \\ne 0}}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Restricción del segundo término: raíz par en el denominador',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Desigualdad estricta en el denominador',
                },
                {
                  kind: 'prose',
                  text: 'En $\\frac{1}{\\sqrt{\\cPurple{4 - x^2}}}$ la raíz está en el denominador, así que el radicando debe ser estrictamente positivo:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{4 - x^2} > 0',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Despejar $x^2$',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos $\\cAmber{x^2}$ en los dos lados para despejarlo con signo positivo:',
                },
                {
                  kind: 'math',
                  katex: '4 - x^2 \\cAmber{+ x^2} > 0 \\cAmber{+ x^2}',
                },
                {
                  kind: 'prose',
                  text: 'Cancelamos $-x^2 + x^2$ en el lado izquierdo:',
                },
                {
                  kind: 'math',
                  katex: '4 - \\cancel{x^2} + \\cancel{\\cAmber{x^2}} > 0 + \\cAmber{x^2}',
                },
                {
                  kind: 'math',
                  katex: '4 + 0 > x^2 \\quad \\implies \\quad 4 > x^2',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Pasar a $x^2 < 4$',
                },
                {
                  kind: 'prose',
                  text: 'Damos vuelta la lectura (si $4$ es mayor que $x^2$, entonces $x^2$ es menor que $4$):',
                },
                {
                  kind: 'math',
                  katex: '4 > x^2 \\quad \\Longleftrightarrow \\quad x^2 < 4',
                },
                {
                  kind: 'subhead',
                  title: '2.4 · Sacar raíz cuadrada',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos raíz cuadrada en los dos lados (como $x^2 \\ge 0$ y $4 > 0$, el signo $<$ se mantiene):',
                },
                {
                  kind: 'math',
                  katex: '\\cAmber{\\sqrt{x^2}} < \\cAmber{\\sqrt{4}}',
                },
                {
                  kind: 'prose',
                  text: 'Simplificamos cada lado por separado (recordando que $\\sqrt{x^2} = \\cBlue{|x|}$):',
                },
                {
                  kind: 'math',
                  katex: '\\sqrt{x^2} = \\cBlue{|x|} \\qquad ; \\qquad \\sqrt{4} = \\sqrt{2^2} = 2',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos en la desigualdad:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{|x|} < 2',
                },
                {
                  kind: 'prose',
                  text: 'El módulo de $x$ menor que $2$ significa que su distancia al cero es menor que $2$, es decir, $x$ está entre $\\cRed{-2}$ y $\\cRed{2}$:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{-2 < x < 2} \\quad \\Longleftrightarrow \\quad x \\in \\cPurple{(-2; 2)}',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué $-2$ y $2$ llevan paréntesis abiertos?',
                  text: 'Si reemplazamos $x = 2$ o $x = -2$ en $4 - x^2$, el radicando se anula y queda $\\frac{1}{\\sqrt{0}} = \\frac{1}{0}$, que no existe:',
                  katex: 'x = 2 \\implies 4 - 2^2 = 4 - 4 = 0 \\quad ; \\quad x = -2 \\implies 4 - (-2)^2 = 4 - 4 = 0',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Intersección de condiciones y comprobación',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Juntamos las dos condiciones ($\\cRed{x \\ne 0}$ y $x \\in \\cPurple{(-2; 2)}$): al intervalo $\\cPurple{(-2; 2)}$ le quitamos el $\\cRed{0}$:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(y_a) = \\cPurple{(-2; 2)} \\cap (\\R - \\{\\cRed{0}\\}) = \\boxed{\\cEmerald{(-2; 0) \\cup (0; 2)}}',
                },
                {
                  kind: 'subhead',
                  title: '3.1 · Comprobar',
                },
                {
                  kind: 'prose',
                  text: 'Probamos $x = 1$, que está en $\\cEmerald{(0; 2)}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(1) = \\frac{1 - 1}{|1|} + \\frac{1}{\\sqrt{4 - 1^2}} = \\frac{0}{1} + \\frac{1}{\\sqrt{4 - 1}} = 0 + \\frac{1}{\\sqrt{3}} = \\frac{1}{\\sqrt{3}} \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'Da un número real, así que $x = 1$ pertenece al dominio. Probamos ahora $x = -1$, en $\\cEmerald{(-2; 0)}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(-1) = \\frac{-1 - 1}{|-1|} + \\frac{1}{\\sqrt{4 - (-1)^2}} = \\frac{-2}{1} + \\frac{1}{\\sqrt{4 - 1}} = -2 + \\frac{1}{\\sqrt{3}} \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'También existe en $\\R$. Veamos qué pasa en $\\cRed{x = 0}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(\\cRed{0}) = \\frac{0 - 1}{|0|} + \\frac{1}{\\sqrt{4 - 0^2}} = \\frac{-1}{0} + \\frac{1}{\\sqrt{4}} = \\frac{-1}{0} + \\frac{1}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Falla por división por $0$ en el primer término. Por último, probamos un punto afuera, como $x = 3 \\notin (-2; 2)$:',
                },
                {
                  kind: 'math',
                  katex: '4 - 3^2 = 4 - 9 = -5 < 0',
                },
                {
                  kind: 'math',
                  katex: '\\sqrt{4 - 3^2} = \\sqrt{-5} \\notin \\R',
                },
                {
                  kind: 'prose',
                  text: 'Queda raíz par de número negativo, así que $x = 3$ tampoco entra.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Dominio hallado: $\\Dom(y_a) = (-2; 0) \\cup (0; 2)$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso a)',
            lines: [
              { color: 'emerald', text: '$\\Dom(y_a) = (-2; 2) - \\{0\\} = (-2; 0) \\cup (0; 2)$' },
            ],
          },
        },
        {
          letter: 'b',
          title: 'Dominio de cociente de dos raíces cuadradas separadas',
          statementPrompt: 'Determinar el dominio natural de $y = \\frac{\\sqrt{x - 1}}{\\sqrt{x + 1}}$.',
          colorLegend: [
            { color: 'blue', label: 'Radicando del numerador: $x - 1$ (debe ser $\\ge 0$)' },
            { color: 'purple', label: 'Radicando del denominador: $x + 1$ (debe ser $> 0$)' },
            { color: 'amber', label: 'Operación aplicada en ambos miembros' },
            { color: 'red', label: 'Error clásico: juntar raíces antes de buscar el dominio' },
            { color: 'emerald', label: 'Dominio resultante $\\Dom(y_b)$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La función y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Aquí tenemos dos raíces cuadradas por separado: la del numerador puede valer cero, pero la del denominador tiene que ser estrictamente positiva.',
                },
                {
                  kind: 'math',
                  katex: 'y = \\frac{\\sqrt{\\cBlue{x - 1}}}{\\sqrt{\\cPurple{x + 1}}}',
                },
                {
                  kind: 'planList',
                  intro: 'Qué vamos a hacer:',
                  items: [
                    'Plantear $\\cBlue{x - 1} \\ge 0$ en el numerador para ver desde dónde existe la raíz de arriba.',
                    'Plantear $\\cPurple{x + 1} > 0$ en el denominador para evitar raíces negativas y división por cero.',
                    'Juntar las dos condiciones en la recta real para escribir el dominio.',
                    'Probar algunos valores y ver por qué no se pueden unir las dos raíces antes.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '**Raíz par en numerador:** $\\sqrt{u} \\in \\R \\iff u \\ge 0$ (el $0$ sí está permitido, pues $\\sqrt{0} = 0$).',
                    '**Raíz par en denominador:** $\\frac{1}{\\sqrt{v}} \\in \\R \\iff v > 0$ (no puede valer $0$).',
                    '**Criterio de cátedra:** el dominio se calcula siempre sobre la fórmula original, sin aplicar propiedades algebraicas previas.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Restricciones de numerador y denominador por separado',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Numerador: raíz cuadrada arriba',
                },
                {
                  kind: 'prose',
                  text: 'Como $\\sqrt{\\cBlue{x - 1}}$ está en el numerador, admite el cero. Sumamos $\\cAmber{1}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{x - 1} \\ge 0 \\quad \\implies \\quad x - 1 \\cAmber{+ 1} \\ge 0 \\cAmber{+ 1}',
                },
                {
                  kind: 'prose',
                  text: 'Cancelamos $-1 + 1$ a la izquierda:',
                },
                {
                  kind: 'math',
                  katex: 'x - \\cancel{1} + \\cancel{\\cAmber{1}} \\ge 0 + \\cAmber{1} \\quad \\implies \\quad x + 0 \\ge 1 \\quad \\implies \\quad \\boxed{x \\ge 1} \\quad \\Longleftrightarrow \\quad x \\in \\cBlue{[1; +\\infty)}',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Denominador: raíz cuadrada abajo',
                },
                {
                  kind: 'prose',
                  text: 'Como $\\sqrt{\\cPurple{x + 1}}$ está en el denominador, exigimos positividad estricta y restamos $\\cAmber{1}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{x + 1} > 0 \\quad \\implies \\quad x + 1 \\cAmber{- 1} > 0 \\cAmber{- 1}',
                },
                {
                  kind: 'prose',
                  text: 'Cancelamos $+1 - 1$ a la izquierda:',
                },
                {
                  kind: 'math',
                  katex: 'x + \\cancel{1} - \\cancel{\\cAmber{1}} > 0 - \\cAmber{1} \\quad \\implies \\quad x + 0 > -1 \\quad \\implies \\quad \\boxed{x > -1} \\quad \\Longleftrightarrow \\quad x \\in \\cPurple{(-1; +\\infty)}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Intersección y advertencia sobre raíces separadas',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Deben cumplirse **simultáneamente** $x \\ge 1$ y $x > -1$. Como todo número mayor o igual que $1$ automáticamente supera a $-1$ (pues $1 > -1$), la intersección es el intervalo más exigente:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(y_b) = \\cBlue{[1; +\\infty)} \\cap \\cPurple{(-1; +\\infty)} = \\boxed{\\cEmerald{[1; +\\infty)}}',
                },
                {
                  kind: 'callout',
                  title: '¡Cuidado con juntar las raíces antes de tiempo!',
                  text: 'Un error muy frecuente es reescribir $\\frac{\\sqrt{x - 1}}{\\sqrt{x + 1}} = \\sqrt{\\frac{x - 1}{x + 1}}$ antes de buscar el dominio. Si evaluás la expresión original en $x = -2$, el numerador da $-3$ y el denominador $-1$: **ninguna de las dos raíces existe en $\\R$**, aunque el cociente $\\frac{-3}{-1}$ dé positivo ($3$). La propiedad $\\frac{\\sqrt{A}}{\\sqrt{B}} = \\sqrt{\\frac{A}{B}}$ solo vale cuando ya sabés que $A \\ge 0$ y $B > 0$.',
                  katex: 'x = -2 \\implies \\frac{\\sqrt{-2 - 1}}{\\sqrt{-2 + 1}} = \\cRed{\\frac{\\sqrt{-3}}{\\sqrt{-1}} \\notin \\R} \\quad ; \\quad \\frac{-3}{-1} = +\\frac{3}{1} = 3',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Comprobar',
                },
                {
                  kind: 'prose',
                  text: 'Probamos en el borde $x = 1$:',
                },
                {
                  kind: 'math',
                  katex: 'y(1) = \\frac{\\sqrt{1 - 1}}{\\sqrt{1 + 1}} = \\frac{\\sqrt{0}}{\\sqrt{2}} = \\frac{0}{\\sqrt{2}} = 0 \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'El extremo $1$ pertenece al dominio (va con corchete). Probamos $x = 3 \\in \\cEmerald{[1; +\\infty)}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(3) = \\frac{\\sqrt{3 - 1}}{\\sqrt{3 + 1}} = \\frac{\\sqrt{2}}{\\sqrt{4}} = \\frac{\\sqrt{2}}{\\sqrt{2^2}} = \\frac{\\sqrt{2}}{2} \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'En cambio, en $x = 0$ falla la raíz de arriba (aunque la de abajo dé $\\sqrt{1} = 1$):',
                },
                {
                  kind: 'math',
                  katex: '\\sqrt{0 - 1} = \\sqrt{-1} \\notin \\R',
                },
                {
                  kind: 'prose',
                  text: 'Y en $x = -2$ fallan ambas raíces:',
                },
                {
                  kind: 'math',
                  katex: '\\sqrt{-2 - 1} = \\sqrt{-3} \\notin \\R \\quad ; \\quad \\sqrt{-2 + 1} = \\sqrt{-1} \\notin \\R',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Dominio hallado: $\\Dom(y_b) = [1; +\\infty)$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso b)',
            lines: [
              { color: 'emerald', text: '$\\Dom(y_b) = [1; +\\infty)$' },
            ],
          },
        },
        {
          letter: 'c',
          title: 'Dominio de una única raíz que encierra al cociente',
          statementPrompt: 'Determinar el dominio natural de $y = \\sqrt{\\frac{x - 1}{x + 1}}$.',
          colorLegend: [
            { color: 'blue', label: 'Numerador del cociente: $x - 1$' },
            { color: 'purple', label: 'Denominador del cociente: $x + 1$ (exige $x \\ne -1$)' },
            { color: 'amber', label: 'Operación aplicada en ambos miembros' },
            { color: 'red', label: 'Zona negativa o indefinida (fuera del dominio)' },
            { color: 'emerald', label: 'Zona con cociente $\\ge 0$ (dominio válido)' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La función y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Compará este inciso con el (b): ahora hay **una sola raíz cuadrada** que encierra a toda la fracción. Primero se calcula el cociente $\\frac{\\cBlue{x - 1}}{\\cPurple{x + 1}}$ y después se toma la raíz. Por eso, si arriba y abajo dan ambos negativos, la división da positiva ($- / - = +$) y la raíz sí existe.',
                },
                {
                  kind: 'math',
                  katex: 'y = \\sqrt{\\frac{\\cBlue{x - 1}}{\\cPurple{x + 1}}}',
                },
                {
                  kind: 'planList',
                  intro: 'Qué vamos a hacer:',
                  items: [
                    'Plantear que la fracción completa sea $\\ge 0$ y que su denominador no sea cero.',
                    'Buscar dónde se anulan el numerador y el denominador para ubicar los puntos de corte.',
                    'Evaluar un valor de prueba en cada intervalo y armar la tabla de signos.',
                    'Unir los tramos con signo $\\ge 0$ ($x = 1$ incluido, $x = -1$ excluido) y comprobar.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '**Radicando de raíz par:** $\\sqrt{\\frac{A}{B}} \\in \\R \\iff \\frac{A}{B} \\ge 0$ y $B \\ne 0$.',
                    '**Prohibido pasar multiplicando el denominador:** como $(x + 1)$ cambia de signo según cuánto valga $x$, multiplicarlo directo ocultaría las soluciones donde $x + 1 < 0$.',
                    '**Regla de signos del cociente:** $(+)/(+) = (+)$ y $(-)/(-) = (+)$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Condición del radicando y puntos críticos',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Pedimos que toda la fracción dentro de la raíz sea mayor o igual que cero, aclarando que el denominador nunca puede ser cero:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cBlue{x - 1}}{\\cPurple{x + 1}} \\ge 0 \\quad \\land \\quad \\cPurple{x + 1} \\ne 0',
                },
                {
                  kind: 'prose',
                  text: 'Buscamos dónde se anulan el numerador y el denominador para ubicar los puntos donde cambia el signo:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{x - 1} = 0 \\implies x - 1 \\cAmber{+ 1} = 0 \\cAmber{+ 1} \\implies x - \\cancel{1} + \\cancel{\\cAmber{1}} = 1 \\implies \\boxed{\\cEmerald{x = 1}} \\; (\\text{anula la fracción})',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{x + 1} = 0 \\implies x + 1 \\cAmber{- 1} = 0 \\cAmber{- 1} \\implies x + \\cancel{1} - \\cancel{\\cAmber{1}} = -1 \\implies \\boxed{\\cRed{x = -1}} \\; (\\text{anula el denominador})',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué NO podemos despejar multiplicando por $(x+1)$?',
                  text: 'Si multiplicaras directo por $(x + 1)$ como si siempre fuera positivo, perderías toda la zona $x < -1$, donde $(x + 1) < 0$ invierte la desigualdad. La tabla de signos contempla los dos casos a la vez.',
                  katex: '\\frac{x - 1}{x + 1} \\ge 0 \\implies x - 1 \\ge 0 \\implies x \\ge 1 \\; \\cRed{\\text{(incompleto si } x + 1 < 0\\text{)}}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Evaluación con valores de prueba y tabla de signos',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Los puntos $\\cRed{-1}$ y $\\cEmerald{1}$ dividen la recta en tres tramos: $(-\\infty; -1)$, $(-1; 1)$ y $(1; +\\infty)$. Evaluamos un valor de prueba en cada tramo:',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Tramo $(-\\infty; -1)$ (probamos $x = -2$)',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{-2 - 1} = -3 < 0 \\quad ; \\quad \\cPurple{-2 + 1} = -1 < 0 \\quad ; \\quad \\frac{-3}{-1} = +\\frac{3}{1} = 3 > 0 \\; (\\cEmerald{+})',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · En el corte $\\cRed{x = -1}$',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{-1 - 1} = -2 \\quad ; \\quad \\cPurple{-1 + 1} = 0 \\quad ; \\quad \\frac{-2}{0} \\; (\\cRed{\\nexists})',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Tramo $(-1; 1)$ (probamos $x = 0$)',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{0 - 1} = -1 < 0 \\quad ; \\quad \\cPurple{0 + 1} = +1 > 0 \\quad ; \\quad \\frac{-1}{1} = -1 < 0 \\; (\\cRed{-})',
                },
                {
                  kind: 'subhead',
                  title: '2.4 · En el corte $\\cEmerald{x = 1}$',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{1 - 1} = 0 \\quad ; \\quad \\cPurple{1 + 1} = 2 \\quad ; \\quad \\frac{0}{2} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Como $\\sqrt{0} = 0 \\in \\R$, este punto sí pertenece al dominio.',
                },
                {
                  kind: 'subhead',
                  title: '2.5 · Tramo $(1; +\\infty)$ (probamos $x = 2$)',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{2 - 1} = +1 > 0 \\quad ; \\quad \\cPurple{2 + 1} = +3 > 0 \\quad ; \\quad \\frac{1}{3} > 0 \\; (\\cEmerald{+})',
                },
                {
                  kind: 'prose',
                  text: 'Volcamos esos resultados en la tabla de signos por intervalos:',
                },
                {
                  kind: 'math',
                  katex: '\\begin{array}{c|ccccc} x & (-\\infty; -1) & \\cRed{-1} & (-1; 1) & \\cEmerald{1} & (1; +\\infty) \\\\ \\hline \\cBlue{x - 1} & - & -2 & - & 0 & + \\\\ \\cPurple{x + 1} & - & 0 & + & 2 & + \\\\ \\hline \\dfrac{\\cBlue{x - 1}}{\\cPurple{x + 1}} & \\cEmerald{+} & \\cRed{\\nexists} & \\cRed{-} & \\cEmerald{0} & \\cEmerald{+} \\end{array}',
                },
                {
                  kind: 'prose',
                  text: 'Leemos la última fila buscando dónde el cociente existe y es mayor o igual que cero: sirven $\\cEmerald{(-\\infty; -1)}$ (signo $+$), $\\cEmerald{x = 1}$ (vale $0$, va con corchete) y $\\cEmerald{(1; +\\infty)}$ (signo $+$). En $\\cRed{x = -1}$ no existe (va con paréntesis abierto) y en $\\cRed{(-1; 1)}$ es negativo.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Dominio final y comprobación',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Unimos los dos intervalos donde el cociente es no negativo y existe:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(y_c) = \\boxed{\\cEmerald{(-\\infty; -1) \\cup [1; +\\infty)}}',
                },
                {
                  kind: 'subhead',
                  title: '3.1 · Comprobar y comparar con el inciso b)',
                },
                {
                  kind: 'prose',
                  text: 'Probamos $x = -3$, que está en $\\cEmerald{(-\\infty; -1)}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(-3) = \\sqrt{\\frac{-3 - 1}{-3 + 1}} = \\sqrt{\\frac{-4}{-2}} = \\sqrt{+\\frac{4}{2}} = \\sqrt{\\frac{\\cancel{2} \\cdot 2}{\\cancel{2} \\cdot 1}} = \\sqrt{2} \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'Existe en (c), a diferencia de lo que pasaba en (b). En $x = 0 \\in \\cRed{(-1; 1)}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(0) = \\sqrt{\\frac{0 - 1}{0 + 1}} = \\sqrt{\\frac{-1}{1}} = \\sqrt{-1} \\notin \\R',
                },
                {
                  kind: 'prose',
                  text: 'Queda excluido. En el borde $x = 1$:',
                },
                {
                  kind: 'math',
                  katex: 'y(1) = \\sqrt{\\frac{1 - 1}{1 + 1}} = \\sqrt{\\frac{0}{2}} = \\sqrt{0} = 0 \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'Queda incluido. Y en $x = 3 \\in \\cEmerald{(1; +\\infty)}$:',
                },
                {
                  kind: 'math',
                  katex: 'y(3) = \\sqrt{\\frac{3 - 1}{3 + 1}} = \\sqrt{\\frac{2}{4}} = \\sqrt{\\frac{\\cancel{2} \\cdot 1}{\\cancel{2} \\cdot 2}} = \\sqrt{\\frac{1}{2}} = \\frac{1}{\\sqrt{2}} \\in \\R',
                },
                {
                  kind: 'prose',
                  text: 'Da un número real, así que pertenece al dominio.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Dominio hallado: $\\Dom(y_c) = (-\\infty; -1) \\cup [1; +\\infty)$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso c)',
            lines: [
              { color: 'emerald', text: '$\\Dom(y_c) = (-\\infty; -1) \\cup [1; +\\infty)$' },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Resumen de los tres dominios',
        lines: [
          { color: 'blue', text: '**Inciso a):** $\\Dom(y_a) = (-2; 2) - \\{0\\} = (-2; 0) \\cup (0; 2)$' },
          { color: 'emerald', text: '**Inciso b):** $\\Dom(y_b) = [1; +\\infty)$' },
          { color: 'purple', text: '**Inciso c):** $\\Dom(y_c) = (-\\infty; -1) \\cup [1; +\\infty)$' },
        ],
      },
    },
  },

  // =========================================================================
  // PROBLEMA 2: IMAGEN, CEROS Y SIGNOS (CUADRÁTICA Y FUNCIÓN SIGNO)
  // =========================================================================
  {
    id: 'am1-tp0-02',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Imagen, Ceros y Conjuntos de Positividad/Negatividad',
    shortTitle: 'Imagen, ceros y signos (con sg)',
    shortSummary:
      'Hallar imagen, C⁰, C⁺ y C⁻ para una función cuadrática y una función racional con la función signo sg[(x+2)(x-3)]/(x-1).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 0)',
    difficulty: 'Intermedio',
    tags: ['Conjunto Imagen', 'Ceros', 'Positividad', 'Negatividad', 'Función Signo', 'Tabla de Signos'],
    statement: `Determinar el conjunto imagen, los ceros y signos de la función:
a) $y = -3 - x^2 + 4x$
b) $y = \\frac{\\sg[(x + 2)(x - 3)]}{x - 1}$ ($\\sg$ se lee "signo")`,
    initialData: [
      {
        label: 'Función cuadrática (a)',
        symbol: 'f_a(x)',
        value: '-x^2 + 4x - 3',
        unit: '',
        colorKey: 'distance',
        whyThisData:
          'Parábola con coeficiente principal negativo ($a = -1 < 0$): su vértice fija el máximo de la imagen y sus dos raíces dividen el eje $x$ en $C^+$ y $C^-$.',
        mentionInStatement: 'y = -3 - x^2 + 4x',
      },
      {
        label: 'Función con signo (b)',
        symbol: 'f_b(x)',
        value: '\\frac{\\sg[(x+2)(x-3)]}{x-1}',
        unit: '',
        colorKey: 'force',
        whyThisData:
          'En la guía UTN, $\\sg(u) = \\frac{|u|}{u}$ toma valores $\\pm 1$ y no está definida en $u = 0$; por ello los puntos $x = -2$, $x = 3$ y $x = 1$ quedan fuera del dominio.',
        mentionInStatement: 'y = \\frac{\\sg[(x + 2)(x - 3)]}{x - 1}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Ceros, Signos e Imagen: Cuadrática (2a) y Racional con Signo (2b)',
      subtitle: 'Observá en 2b las 4 ramas hiperbólicas y el hueco en la imagen [-1/2; -1/3] ∪ {0}.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-5, 6],
      yRange: [-4, 4],
      probeInitial: 2,
      curves: [
        {
          id: 'p2a',
          label: '2a: -x² + 4x - 3',
          expr: '-3 - x * x + 4 * x',
          color: '#38bdf8',
        },
        {
          id: 'p2b',
          label: '2b: sg[(x+2)(x-3)] / (x-1)',
          expr: 'abs((x + 2) * (x - 3)) / ((x + 2) * (x - 3) * (x - 1))',
          color: '#f43f5e',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 1, label: 'x = 1 (AV 2b)', color: '#f43f5e' },
        { type: 'horizontal', value: 0, label: 'y = 0 (AH 2b)', color: '#fbbf24' },
      ],
      points: [
        { x: 1, y: 0, label: '(1; 0) ∈ C⁰(2a)', style: 'closed', color: '#38bdf8' },
        { x: 3, y: 0, label: '(3; 0) ∈ C⁰(2a)', style: 'closed', color: '#38bdf8' },
        { x: 2, y: 1, label: 'Vértice 2a (2; 1)', style: 'critical', color: '#34d399' },
        { x: -2, y: -1 / 3, label: '(-2; -1/3) abierto 2b', style: 'open', color: '#f43f5e' },
        { x: -2, y: 1 / 3, label: '(-2; 1/3) abierto 2b', style: 'open', color: '#f43f5e' },
        { x: 3, y: -0.5, label: '(3; -1/2) abierto 2b', style: 'open', color: '#f43f5e' },
        { x: 3, y: 0.5, label: '(3; 1/2) abierto 2b', style: 'open', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Estudio de conjunto imagen, raíces ($C^0$) y conjuntos de positividad ($C^+$) y negatividad ($C^-$) sin cálculo diferencial: completando cuadrados en la parábola y descomponiendo por tramos la función signo.',
      referenceSystem:
        'Eje real particionado por ceros y puntos de discontinuidad/exclusión; en UTN FRBA la función signo de la Práctica 0 se define como $\\sg(u) = \\frac{|u|}{u}$ con dominio $\\R - \\{0\\}$.',
      roadmap:
        'En (a) pasar a forma canónica para hallar $\\Imf$ y factorizar para armar la tabla de signos → en (b) excluir $x \\in \\{-2, 1, 3\\}$, armar la tabla de signos en las cuatro regiones y calcular la imagen de cada rama de $\\pm\\frac{1}{x-1}$.',
    },
    glossary: [
      {
        symbol: 'C^0',
        name: 'Conjunto de ceros',
        description: 'Valores $x \\in \\Dom(f)$ donde $f(x) = 0$. En (2b) es vacío porque $|u|/u = \\pm 1 \\ne 0$.',
        value: '2a: \\{1, 3\\} \\;;\\; 2b: \\emptyset',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'C^+ \\; ; \\; C^-',
        name: 'Conjuntos de positividad y negatividad',
        description: 'Subconjuntos del dominio donde $f(x) > 0$ y $f(x) < 0$ respectivamente.',
        value: '2a: C^+=(1;3) \\;;\\; 2b: C^+=(-2;1)\\cup(3;+\\infty)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Imf(f_b)',
        name: 'Imagen del inciso b',
        description: 'Unión de las imágenes de las 4 ramas hiperbólicas; el intervalo $[-1/2; -1/3]$ y el $0$ quedan sin alcanzar.',
        value: '\\R - (\\{0\\} \\cup [-\\frac{1}{2}; -\\frac{1}{3}])',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Imagen, Ceros y Signos de $y = -3 - x^2 + 4x$',
        questionPrompt: 'Determinar el conjunto imagen, los ceros y signos de $y = -3 - x^2 + 4x$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio y Conjunto Imagen (Completando Cuadrados)',
            explanation:
              'Es una función polinómica cuadrática, por lo que $\\Dom(f_a) = \\R$. Ordenamos y completamos cuadrados para obtener la forma canónica y el vértice:',
            formulaKatex: 'y = -x^2 + 4x - 3 = -(x^2 - 4x + 4) + 4 - 3',
            substitutionKatex: 'y = -(x - 2)^2 + 1',
            resultKatex: 'V = (2; 1) \\implies \\Imf(f_a) = (-\\infty; 1]',
            didacticNotes: [
              'Como $(x-2)^2 \\ge 0$ para todo $x \\in \\R$, se tiene $-(x-2)^2 \\le 0$ y por ende $y \\le 1$, alcanzándose $y = 1$ en $x = 2$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ceros y Factorización',
            explanation:
              'Igualamos $y = 0$ (resolviendo la cuadrática o despejando desde la forma canónica):',
            formulaKatex: '-(x - 2)^2 + 1 = 0 \\iff (x - 2)^2 = 1',
            substitutionKatex: '|x - 2| = 1 \\iff x = 3 \\; \\lor \\; x = 1',
            resultKatex: 'C^0 = \\{1; 3\\} \\quad ; \\quad y = -(x - 1)(x - 3)',
          },
          {
            stepNumber: 3,
            title: 'Tabla de Signos ($C^+$ y $C^-$)',
            explanation:
              'Analizamos el signo de $y = -(x - 1)(x - 3)$ en los intervalos determinados por sus ceros:',
            formulaKatex:
              '\\begin{array}{c|ccccc} x & (-\\infty; 1) & 1 & (1; 3) & 3 & (3; +\\infty) \\\\ \\hline -(x - 1) & + & 0 & - & - & - \\\\ (x - 3) & - & - & - & 0 & + \\\\ \\hline y & - & 0 & + & 0 & - \\end{array}',
            resultKatex: 'C^+ = (1; 3) \\quad ; \\quad C^- = (-\\infty; 1) \\cup (3; +\\infty)',
            keyTakeaway:
              'Para toda cuadrática con $a < 0$ y dos raíces reales $r_1 < r_2$, es positiva entre raíces y negativa fuera de ellas.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Imagen, Ceros y Signos de $y = \\frac{\\sg[(x + 2)(x - 3)]}{x - 1}$',
        questionPrompt:
          'Determinar el conjunto imagen, los ceros y signos de $y = \\frac{\\sg[(x + 2)(x - 3)]}{x - 1}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio con la Convención UTN de Signo',
            explanation:
              'En la Práctica 0 de UTN FRBA (véase también el Problema 13), la función signo se define como $\\sg(u) = \\frac{|u|}{u}$, por lo que no está definida en $u = 0$. Además, el denominador $x - 1$ no puede anularse:',
            formulaKatex: '(x + 2)(x - 3) \\ne 0 \\quad \\land \\quad x - 1 \\ne 0',
            resultKatex: '\\Dom(f_b) = \\R - \\{-2; 1; 3\\}',
            didacticNotes: [
              'Como $\\sg(u) \\in \\{-1; 1\\}$ siempre que $u \\ne 0$, el numerador nunca vale $0$. Por eso no existen raíces: $C^0 = \\emptyset$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Definición por Tramos y Tabla de Signos',
            explanation:
              'Evaluamos el signo del argumento $u(x) = (x+2)(x-3)$ y del cociente completo en las cuatro regiones del dominio:',
            formulaKatex:
              '\\begin{array}{c|ccccccc} x & (-\\infty; -2) & -2 & (-2; 1) & 1 & (1; 3) & 3 & (3; +\\infty) \\\\ \\hline (x+2)(x-3) & + & 0 & - & - & - & 0 & + \\\\ \\sg[(x+2)(x-3)] & +1 & \\nexists & -1 & -1 & -1 & \\nexists & +1 \\\\ x - 1 & - & - & - & 0 & + & + & + \\\\ \\hline y & -\\frac{1}{1-x} < 0 & \\nexists & \\frac{1}{1-x} > 0 & \\nexists & -\\frac{1}{x-1} < 0 & \\nexists & \\frac{1}{x-1} > 0 \\end{array}',
            resultKatex:
              'C^0 = \\{\\} \\quad ; \\quad C^+ = (-2; 1) \\cup (3; +\\infty) \\quad ; \\quad C^- = (-\\infty; -2) \\cup (1; 3)',
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Conjunto Imagen Rama por Rama',
            explanation:
              'Acotamos algebraicamente $y(x)$ en cada uno de los cuatro intervalos abiertos del dominio:',
            formulaKatex:
              '\\begin{cases} x \\in (-\\infty; -2) \\implies x - 1 < -3 \\implies y = \\frac{1}{x-1} \\in \\left(-\\frac{1}{3}; 0\\right) \\\\ x \\in (-2; 1) \\implies -3 < x - 1 < 0 \\implies y = \\frac{-1}{x-1} \\in \\left(\\frac{1}{3}; +\\infty\\right) \\\\ x \\in (1; 3) \\implies 0 < x - 1 < 2 \\implies y = \\frac{-1}{x-1} \\in \\left(-\\infty; -\\frac{1}{2}\\right) \\\\ x \\in (3; +\\infty) \\implies x - 1 > 2 \\implies y = \\frac{1}{x-1} \\in \\left(0; \\frac{1}{2}\\right) \\end{cases}',
            substitutionKatex:
              '\\Imf(f_b) = \\left(-\\infty; -\\frac{1}{2}\\right) \\cup \\left(-\\frac{1}{3}; 0\\right) \\cup \\left(0; \\frac{1}{2}\\right) \\cup \\left(\\frac{1}{3}; +\\infty\\right)',
            resultKatex:
              '\\Imf(f_b) = \\R - \\left(\\{0\\} \\cup \\left[-\\frac{1}{2}; -\\frac{1}{3}\\right]\\right)',
            didacticNotes: [
              'En los valores positivos, $\\left(0; \\frac{1}{2}\\right)$ y $\\left(\\frac{1}{3}; +\\infty\\right)$ se solapan porque $\\frac{1}{3} < \\frac{1}{2}$, cubriendo todo $(0; +\\infty)$.',
              'En los valores negativos, queda un salto sin imagen entre $-\\frac{1}{2}$ y $-\\frac{1}{3}$ (ambos extremos excluidos de la imagen porque $x = 3$ y $x = -2$ no están en el dominio).',
            ],
            keyTakeaway:
              'En funciones por tramos homográficas, la imagen total es la unión de las imágenes de cada rama, cuidando solapamientos y extremos abiertos.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Signo, Ceros y Conjuntos de Signo',
      formula: '\\sg(u) = \\frac{|u|}{u} \\; (u \\ne 0) \\quad ; \\quad C^0 = \\{x \\in \\Dom(f) : f(x) = 0\\}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Suponer sg(0) = 0 en la Práctica 0',
        mistakeType: 'Convención de cátedra',
        explanation:
          'Algunos textos definen $\\sg(0)=0$, pero en esta guía UTN FRBA $\\sg(x) = \\frac{|x|}{x}$ (no definida en $0$). Si tomaras $\\sg(0)=0$, dirías erróneamente $C^0 = \\{-2, 3\\}$ y $0 \\in \\Imf$, contradiciendo las respuestas oficiales.',
      },
      {
        title: 'Olvidar que los extremos -1/2 y -1/3 quedan fuera de la imagen',
        mistakeType: 'Intervalo abierto vs cerrado',
        explanation:
          'Al quedar excluidos $x = -2$ y $x = 3$ del dominio, la función nunca toma $y = -\\frac{1}{3}$ ni $y = -\\frac{1}{2}$. Por eso en el complemento $\\R - (\\{0\\} \\cup [-\\frac{1}{2}; -\\frac{1}{3}])$ el intervalo excluido lleva corchetes cerrados.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para hallar la imagen de funciones por tramos sin usar herramientas avanzadas, acotá $x - 1$ en cada subintervalo y luego invertí la desigualdad respetando el signo de $x - 1$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-02',
        author: 'Lucía R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 4 días',
        question: '¿Por qué la respuesta de 2b dice que la imagen excluye $[-1/2; -1/3]$ pero no excluye nada entre $1/3$ y $1/2$?',
        votes: 17,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en $(3; +\\infty)$ la función recorre $(0; 1/2)$ y en $(-2; 1)$ recorre $(1/3; +\\infty)$. Como $1/3 < 1/2$, ambos intervalos se superponen en $(1/3; 1/2)$ y su unión cubre todo $(0; +\\infty)$ sin huecos.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) C⁰ = {1, 3}, C⁺ = (1; 3), C⁻ = (-∞; 1) ∪ (3; +∞), Im = (-∞; 1]; b) C⁰ = {}, C⁺ = (-2; 1) ∪ (3; +∞), C⁻ = (-∞; -2) ∪ (1; 3), Im = ℝ - ({0} ∪ [-1/2; -1/3]).',
      katex:
        '\\text{a) } C^0 = \\{1,3\\},\\; C^+ = (1;3),\\; C^- = (-\\infty;1)\\cup(3;+\\infty),\\; \\Imf = (-\\infty;1] \\quad ; \\quad \\text{b) } C^0 = \\emptyset,\\; C^+ = (-2;1)\\cup(3;+\\infty),\\; C^- = (-\\infty;-2)\\cup(1;3),\\; \\Imf = \\R - \\left(\\{0\\} \\cup \\left[-\\frac{1}{2}; -\\frac{1}{3}\\right]\\right)',
    },
  },

  // =========================================================================
  // PROBLEMA 3: RESTRICCIÓN PARA BIYECTIVIDAD Y FUNCIÓN INVERSA
  // =========================================================================
  {
    id: 'am1-tp0-03',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Restricción de Dominio/Codominio y Función Inversa',
    shortTitle: 'Biyectividad y función inversa',
    shortSummary:
      'Restringir dominio e imagen (codominio) de f(x)=3|x-1|² y g(x)=1/(x-2)+1 para garantizar biyectividad y obtener sus inversas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 0)',
    difficulty: 'Intermedio',
    tags: ['Función Inversa', 'Inyectividad', 'Sobreyectividad', 'Biyectividad', 'Módulo'],
    statement: `Determinar dominio e imagen de manera que exista la función inversa y hallarla:
a) $f(x) = 3|x - 1|^2$
b) $g(x) = \\frac{1}{x - 2} + 1$`,
    initialData: [
      {
        label: 'Función del inciso a',
        symbol: 'f(x)',
        value: '3|x-1|^2',
        unit: '',
        colorKey: 'distance',
        whyThisData:
          'Como $|x-1|^2 = (x-1)^2$, es una parábola simétrica respecto de $x = 1$: no es inyectiva en $\\R$ ni sobreyectiva sobre $\\R$.',
        mentionInStatement: 'f(x) = 3|x - 1|^2',
      },
      {
        label: 'Función homográfica (b)',
        symbol: 'g(x)',
        value: '\\frac{1}{x-2} + 1',
        unit: '',
        colorKey: 'velocity',
        whyThisData:
          'Es inyectiva en su dominio natural $\\R - \\{2\\}$, pero requiere restringir el codominio a $\\Imf(g) = \\R - \\{1\\}$ para ser sobreyectiva.',
        mentionInStatement: 'g(x) = \\frac{1}{x - 2} + 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Simetría respecto de y = x: Ramas Inversas de 3a y Homográfica 3b',
      subtitle: 'Compará las gráficas de f₁, f₁⁻¹ y g, g⁻¹ reflejadas respecto de la recta identidad y = x.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 7],
      yRange: [-3, 7],
      probeInitial: 2,
      curves: [
        {
          id: 'f1',
          label: 'f₁(x) = 3(x-1)² (x ≥ 1)',
          expr: '3 * pow(x - 1, 2)',
          domain: [1, 7],
          color: '#38bdf8',
        },
        {
          id: 'f1inv',
          label: 'f₁⁻¹(x) = 1 + √(x/3)',
          expr: '1 + sqrt(x / 3)',
          color: '#fbbf24',
        },
        {
          id: 'f2',
          label: 'f₂(x) = 3(x-1)² (x ≤ 1)',
          expr: '3 * pow(x - 1, 2)',
          domain: [-3, 1],
          color: '#c084fc',
        },
        {
          id: 'f2inv',
          label: 'f₂⁻¹(x) = 1 - √(x/3)',
          expr: '1 - sqrt(x / 3)',
          color: '#f472b6',
        },
        {
          id: 'gb',
          label: 'g(x) = 1/(x-2) + 1',
          expr: '1 / (x - 2) + 1',
          color: '#34d399',
        },
        {
          id: 'ginv',
          label: 'g⁻¹(x) = 1/(x-1) + 2',
          expr: '1 / (x - 1) + 2',
          color: '#f87171',
          dashed: true,
        },
        {
          id: 'ident',
          label: 'Eje de simetría y = x',
          expr: 'x',
          color: '#94a3b8',
          dashed: true,
          lineWidth: 1,
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 2, label: 'AV g: x=2', color: '#34d399' },
        { type: 'horizontal', value: 1, label: 'AH g: y=1', color: '#34d399' },
      ],
      points: [
        { x: 1, y: 0, label: 'Vértice f (1; 0)', style: 'critical', color: '#38bdf8' },
        { x: 0, y: 1, label: 'Inicio f₁⁻¹, f₂⁻¹ (0; 1)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Una función admite inversa si y solo si es biyectiva (inyectiva y sobreyectiva sobre su codominio). Cuando no lo es en $\\R \\to \\R$, se restringe el dominio al intervalo de monotonía y el codominio a la imagen.',
      referenceSystem:
        'Para $f: A \\to B$ biyectiva, su inversa es $f^{-1}: B \\to A$ y cumple $f^{-1}(f(x)) = x$ e $f(f^{-1}(y)) = y$.',
      roadmap:
        'En (a) observar $3|x-1|^2 = 3(x-1)^2$, partir el dominio en el vértice $x = 1$ en dos ramas $[1; +\\infty)$ y $(-\\infty; 1]$ con codominio $\\R_0^+$, y despejar $x$ → en (b) probar inyectividad, fijar codominio $\\R - \\{1\\}$ y despejar $x$.',
    },
    glossary: [
      {
        symbol: 'f_1^{-1}(x)',
        name: 'Inversa de la rama derecha (3a)',
        description: 'Inversa de $f_1: [1; +\\infty) \\to \\R_0^+$, definida de $\\R_0^+ \\to [1; +\\infty)$.',
        value: '1 + \\sqrt{x/3}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_2^{-1}(x)',
        name: 'Inversa de la rama izquierda (3a)',
        description: 'Inversa de $f_2: (-\\infty; 1] \\to \\R_0^+$, definida de $\\R_0^+ \\to (-\\infty; 1]$.',
        value: '1 - \\sqrt{x/3}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'g^{-1}(x)',
        name: 'Inversa de la función homográfica (3b)',
        description: 'Biyectiva de $\\R - \\{1\\} \\to \\R - \\{2\\}$.',
        value: '\\frac{1}{x-1} + 2',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Restricciones e Inversa de $f(x) = 3|x - 1|^2$',
        questionPrompt:
          'Determinar dominio e imagen de $f(x) = 3|x - 1|^2$ para que exista función inversa y hallarla.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Inyectividad y Sobreyectividad',
            explanation:
              'Como $|u|^2 = u^2$ para todo $u \\in \\R$, se tiene $f(x) = 3(x - 1)^2$, cuyo dominio natural es $\\R$ y cuya imagen es $\\Imf(f) = [0; +\\infty) = \\R_0^+$. No es inyectiva en $\\R$ porque existen puntos distintos con igual imagen, por ejemplo $f(0) = 3 = f(2)$. Tampoco es sobreyectiva si el codominio es $\\R$, pues $f(x) \\ge 0$.',
            formulaKatex: 'f(x) = 3|x - 1|^2 = 3(x - 1)^2 \\ge 0',
            resultKatex: '\\text{No es biyectiva en } \\R \\to \\R',
          },
          {
            stepNumber: 2,
            title: 'Dos Restricciones Maximales e Inversas',
            explanation:
              'Partimos el dominio en el eje de simetría $x = 1$ y fijamos como codominio la imagen $\\R_0^+ = [0; +\\infty)$. Al despejar $x$ de $y = 3(x - 1)^2$ obtenemos $|x - 1| = \\sqrt{y/3}$:',
            formulaKatex:
              '\\text{Rama 1: } f_1: [1; +\\infty) \\to \\R_0^+ \\; ; \\quad \\text{Rama 2: } f_2: (-\\infty; 1] \\to \\R_0^+',
            substitutionKatex:
              '\\begin{cases} x \\ge 1 \\implies x - 1 = +\\sqrt{\\frac{y}{3}} \\implies x = 1 + \\sqrt{\\frac{y}{3}} \\\\ x \\le 1 \\implies 1 - x = +\\sqrt{\\frac{y}{3}} \\implies x = 1 - \\sqrt{\\frac{y}{3}} \\end{cases}',
            resultKatex:
              'f_1^{-1}: \\R_0^+ \\to [1; +\\infty) \\;/\\; f_1^{-1}(x) = 1 + \\sqrt{\\frac{x}{3}} \\quad ; \\quad f_2^{-1}: \\R_0^+ \\to (-\\infty; 1] \\;/\\; f_2^{-1}(x) = 1 - \\sqrt{\\frac{x}{3}}',
            didacticNotes: [
              'En la hoja de respuestas impresa de la guía hay una errata tipográfica en el inciso a2: imprime $[1; +\\infty)$ en lugar de $(-\\infty; 1]$ para el dominio de $f_2$ y el codominio de $f_2^{-1}$. Con $f_2^{-1}(x) = 1 - \\sqrt{x/3} \\le 1$, el conjunto correspondiente es necesariamente $(-\\infty; 1]$.',
            ],
            keyTakeaway:
              'Toda cuadrática admite dos restricciones maximales biyectivas, una a cada lado de su vértice.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Dominio, Imagen e Inversa de $g(x) = \\frac{1}{x - 2} + 1$',
        questionPrompt:
          'Determinar dominio e imagen de $g(x) = \\frac{1}{x - 2} + 1$ para que exista función inversa y hallarla.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio Natural, Imagen e Inyectividad',
            explanation:
              'Exigimos $x - 2 \\ne 0$, luego $\\Dom(g) = \\R - \\{2\\}$. Como $\\frac{1}{x - 2}$ nunca puede ser cero, $g(x) \\ne 1$, y para todo $y \\ne 1$ existe un único $x \\ne 2$ que lo alcanza:',
            formulaKatex:
              'g(x_1) = g(x_2) \\implies \\frac{1}{x_1 - 2} + 1 = \\frac{1}{x_2 - 2} + 1 \\implies x_1 = x_2',
            resultKatex: '\\Dom(g) = \\R - \\{2\\} \\quad ; \\quad \\Imf(g) = \\R - \\{1\\} \\quad (g \\text{ es inyectiva})',
            didacticNotes: [
              'Solo hace falta restringir el codominio de $\\R$ a $\\Imf(g) = \\R - \\{1\\}$ para que $g$ sea biyectiva.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Función Inversa',
            explanation:
              'Partimos de $y = \\frac{1}{x - 2} + 1$, despejamos $x$ en función de $y$ e intercambiamos las variables $x \\leftrightarrow y$:',
            formulaKatex: 'y - 1 = \\frac{1}{x - 2} \\iff x - 2 = \\frac{1}{y - 1}',
            substitutionKatex: 'x = \\frac{1}{y - 1} + 2',
            resultKatex:
              'g^{-1}: \\R - \\{1\\} \\to \\R - \\{2\\} \\;/\\; g^{-1}(x) = \\frac{1}{x - 1} + 2',
            keyTakeaway:
              'En una función homográfica inyectiva, basta igualar el codominio a $\\Imf(g)$ para garantizar biyectividad; el dominio de $g^{-1}$ es siempre $\\Imf(g)$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Existencia de Inversa (Biyectividad)',
      formula: 'f: A \\to B \\text{ biyectiva} \\iff \\exists\\, f^{-1}: B \\to A \\text{ tal que } f^{-1}(f(x))=x \\; \\land \\; f(f^{-1}(y))=y',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Dar solo la fórmula de f⁻¹ sin especificar dominio ni codominio',
        mistakeType: 'Definición incompleta',
        explanation:
          'Una función queda definida por su terna (dominio, codominio, ley). Escribir $f_1^{-1}(x) = 1 + \\sqrt{x/3}$ sin indicar $[1; +\\infty)$ y $\\R_0^+$ resta puntaje en parciales de AM I.',
      },
      {
        title: 'Errata de tipeo en la guía impresa (inciso 3 a2)',
        mistakeType: 'Fe de erratas oficial',
        explanation:
          'La guía impresa repite $[1; +\\infty)$ en el renglón de $f_2$; matemáticamente la rama con signo menos en la raíz corresponde a $(-\\infty; 1]$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Al despejar $x$ de un cuadrado, conservá siempre el valor absoluto $|x - a| = \\sqrt{\\dots}$ antes de quitar las barras usando la restricción elegida para el dominio.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-03',
        author: 'Federico P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: 'En 3b, ¿por qué se dice que "la función no es biyectiva" si el gráfico ya pasa la prueba de la recta horizontal?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque si el codominio implícito es $\\R$, el valor $y = 1$ no tiene preimagen, luego no es sobreyectiva. Al redefinir el codominio como $\\R - \\{1\\}$ pasa a ser biyectiva.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a1) f₁:[1;+∞)→ℝ₀⁺, f₁⁻¹(x)=1+√(x/3); a2) f₂:(-∞;1]→ℝ₀⁺, f₂⁻¹(x)=1-√(x/3); b) g:ℝ-{2}→ℝ-{1}, g⁻¹:ℝ-{1}→ℝ-{2}, g⁻¹(x)=1/(x-1)+2.',
      katex:
        '\\text{a1) } f_1^{-1}: \\R_0^+ \\to [1; +\\infty),\\; f_1^{-1}(x)=1+\\sqrt{\\frac{x}{3}} \\quad ; \\quad \\text{a2) } f_2^{-1}: \\R_0^+ \\to (-\\infty; 1],\\; f_2^{-1}(x)=1-\\sqrt{\\frac{x}{3}} \\quad ; \\quad \\text{b) } g^{-1}: \\R-\\{1\\} \\to \\R-\\{2\\},\\; g^{-1}(x)=\\frac{1}{x-1}+2',
    },
  },

  // =========================================================================
  // PROBLEMA 4: PARIDAD ANALÍTICA (PAR / IMPAR / NI PAR NI IMPAR)
  // =========================================================================
  {
    id: 'am1-tp0-04',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Estudio Analítico de Paridad',
    shortTitle: 'Paridad analítica (5 incisos)',
    shortSummary:
      'Verificar simetría del dominio respecto del origen y evaluar f(-x) frente a ±f(x) en cinco funciones polinómicas, racionales, logarítmicas y con módulo.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 0)',
    difficulty: 'Básico',
    tags: ['Paridad', 'Función Par', 'Función Impar', 'Dominio Simétrico', 'Logaritmos'],
    statement: `Determinar analíticamente si las funciones son pares o impares:
a) $f(x) = x - 3x^3$
b) $f(x) = 2x^4 + 3x^2 - 5$
c) $f(x) = \\frac{1 - x}{1 + x}$
d) $f(x) = \\ln\\frac{1 - x}{1 + x}$
e) $f(x) = \\frac{x}{|x|}$`,
    initialData: [
      {
        label: 'Inciso a (polinómica cúbica)',
        symbol: 'f_a(x)',
        value: 'x - 3x^3',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Solo contiene potencias impares de $x$ sobre dominio simétrico $\\R$.',
        mentionInStatement: 'f(x) = x - 3x^3',
      },
      {
        label: 'Inciso b (polinómica cuártica)',
        symbol: 'f_b(x)',
        value: '2x^4 + 3x^2 - 5',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Solo contiene potencias pares de $x$ y término independiente ($-5 = -5x^0$) sobre $\\R$.',
        mentionInStatement: 'f(x) = 2x^4 + 3x^2 - 5',
      },
      {
        label: 'Inciso c (homográfica)',
        symbol: 'f_c(x)',
        value: '\\frac{1-x}{1+x}',
        unit: '',
        colorKey: 'acceleration',
        whyThisData: 'Su dominio $\\R - \\{-1\\}$ no es simétrico respecto del origen ($1$ pertenece pero $-1$ no).',
        mentionInStatement: 'f(x) = \\frac{1 - x}{1 + x}',
      },
      {
        label: 'Inciso d (logarítmica)',
        symbol: 'f_d(x)',
        value: '\\ln\\left(\\frac{1-x}{1+x}\\right)',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'La restricción $\\frac{1-x}{1+x} > 0$ da el dominio simétrico $(-1; 1)$, donde invertir el cociente cambia el signo del logaritmo.',
        mentionInStatement: 'f(x) = \\ln\\frac{1 - x}{1 + x}',
      },
      {
        label: 'Inciso e (signo)',
        symbol: 'f_e(x)',
        value: '\\frac{x}{|x|}',
        unit: '',
        colorKey: 'time',
        whyThisData: 'Dominio $\\R - \\{0\\}$ simétrico respecto de $0$; como $|-x| = |x|$, cambiar $x$ por $-x$ invierte el signo.',
        mentionInStatement: 'f(x) = \\frac{x}{|x|}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Simetría Axial (Par) y Simetría Central (Impar) — Incisos 4a a 4e',
      subtitle: 'Las funciones impares son simétricas respecto del origen (0; 0); la par, respecto del eje y; 4c no es simétrica.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-2.5, 2.5],
      yRange: [-5, 5],
      probeInitial: 0.5,
      curves: [
        { id: 'p4a', label: '4a: x - 3x³ (Impar)', expr: 'x - 3 * pow(x, 3)', color: '#38bdf8' },
        { id: 'p4b', label: '4b: 2x⁴ + 3x² - 5 (Par)', expr: '2 * pow(x, 4) + 3 * pow(x, 2) - 5', color: '#34d399' },
        { id: 'p4c', label: '4c: (1-x)/(1+x) (Ninguna)', expr: '(1 - x) / (1 + x)', color: '#f87171', dashed: true },
        { id: 'p4d', label: '4d: ln((1-x)/(1+x)) (Impar)', expr: 'ln((1 - x) / (1 + x))', color: '#c084fc' },
        { id: 'p4e', label: '4e: x/|x| (Impar)', expr: 'x / abs(x)', color: '#fbbf24' },
      ],
      asymptotes: [
        { type: 'vertical', value: -1, label: 'x = -1 (AV 4c y 4d)', color: '#f87171' },
        { type: 'vertical', value: 1, label: 'x = 1 (AV 4d)', color: '#c084fc' },
      ],
      points: [
        { x: 0, y: 0, label: '(0; 0) centro simetría impares', style: 'closed', color: '#c084fc' },
        { x: 0, y: -5, label: 'Vértice 4b (0; -5)', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Clasificación de paridad mediante las dos condiciones definitorias: (1) simetría del dominio respecto de $x = 0$ ($x \\in \\Dom(f) \\implies -x \\in \\Dom(f)$) y (2) comparación algebraica entre $f(-x)$, $f(x)$ y $-f(x)$.',
      referenceSystem:
        'Función par: $f(-x) = f(x)$ (simetría axial respecto del eje $y$). Función impar: $f(-x) = -f(x)$ (simetría central respecto del origen).',
      roadmap:
        'Verificar dominio simétrico en cada inciso (descartando 4c de inmediato por $x = -1 \\notin \\Dom$) → sustituir $x \\mapsto -x$ y operar algebraicamente usando $(-x)^k$ y $\\ln(u^{-1}) = -\\ln u$.',
    },
    glossary: [
      {
        symbol: 'f(-x) = f(x)',
        name: 'Condición de función par',
        description: 'Válida para todo $x \\in \\Dom(f)$ en un dominio simétrico respecto del origen.',
        value: '4b \\text{ es par}',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'f(-x) = -f(x)',
        name: 'Condición de función impar',
        description: 'Válida para todo $x \\in \\Dom(f)$ en un dominio simétrico respecto del origen.',
        value: '4a, 4d, 4e \\text{ son impares}',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
      {
        symbol: '\\Dom(f_d)',
        name: 'Dominio de ln((1-x)/(1+x))',
        description: 'Intervalo abierto simétrico donde el argumento del logaritmo es positivo.',
        value: '(-1; 1)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Paridad de $f(x) = x - 3x^3$',
        questionPrompt: 'Determinar analíticamente si $f(x) = x - 3x^3$ es par o impar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simetría del Dominio y Evaluación en $-x$',
            explanation:
              'Como es polinómica, $\\Dom(f) = \\R$, que es simétrico respecto del origen ($x \\in \\R \\iff -x \\in \\R$). Evaluamos $f(-x)$:',
            formulaKatex: 'f(-x) = (-x) - 3(-x)^3',
            substitutionKatex: 'f(-x) = -x - 3(-x^3) = -x + 3x^3 = -(x - 3x^3)',
            resultKatex: 'f(-x) = -f(x) \\implies f \\text{ es impar}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Paridad de $f(x) = 2x^4 + 3x^2 - 5$',
        questionPrompt: 'Determinar analíticamente si $f(x) = 2x^4 + 3x^2 - 5$ es par o impar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simetría del Dominio y Evaluación en $-x$',
            explanation:
              'El dominio es $\\Dom(f) = \\R$ (simétrico). Evaluamos $f(-x)$:',
            formulaKatex: 'f(-x) = 2(-x)^4 + 3(-x)^2 - 5',
            substitutionKatex: 'f(-x) = 2x^4 + 3x^2 - 5',
            resultKatex: 'f(-x) = f(x) \\implies f \\text{ es par}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Paridad de $f(x) = \\frac{1 - x}{1 + x}$',
        questionPrompt: 'Determinar analíticamente si $f(x) = \\frac{1 - x}{1 + x}$ es par o impar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Falta de Simetría en el Dominio',
            explanation:
              'El denominador exige $1 + x \\ne 0 \\implies \\Dom(f) = \\R - \\{-1\\}$. Este dominio NO es simétrico respecto de $0$, porque $1 \\in \\Dom(f)$ ($f(1) = 0$) mientras que su opuesto $-1 \\notin \\Dom(f)$. Además, para $x \\notin \\{-1; 1\\}$:',
            formulaKatex: 'f(-x) = \\frac{1 + x}{1 - x} \\ne f(x) \\quad \\land \\quad f(-x) \\ne -f(x)',
            resultKatex: 'f \\text{ no es par ni impar}',
            keyTakeaway:
              'Si el dominio no es simétrico respecto de $0$, la función no puede ser par ni impar sin necesidad de hacer más cuentas.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Paridad de $f(x) = \\ln\\frac{1 - x}{1 + x}$',
        questionPrompt: 'Determinar analíticamente si $f(x) = \\ln\\frac{1 - x}{1 + x}$ es par o impar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo y Simetría del Dominio',
            explanation:
              'El argumento del logaritmo natural debe ser estrictamente positivo: $\\frac{1 - x}{1 + x} > 0$. Armamos la tabla de signos con puntos críticos $x = -1$ y $x = 1$:',
            formulaKatex:
              '\\begin{array}{c|ccccc} x & (-\\infty; -1) & -1 & (-1; 1) & 1 & (1; +\\infty) \\\\ \\hline 1 - x & + & + & + & 0 & - \\\\ 1 + x & - & 0 & + & + & + \\\\ \\hline \\frac{1-x}{1+x} & - & \\nexists & + & 0 & - \\end{array}',
            resultKatex: '\\Dom(f) = (-1; 1) \\quad (\\text{simétrico respecto de } 0)',
          },
          {
            stepNumber: 2,
            title: 'Evaluación en $-x$ con Propiedades de Logaritmos',
            explanation:
              'Para todo $x \\in (-1; 1)$, se cumple $-x \\in (-1; 1)$ y además $\\frac{1+x}{1-x} = \\left(\\frac{1-x}{1+x}\\right)^{-1}$:',
            formulaKatex: 'f(-x) = \\ln\\left(\\frac{1 - (-x)}{1 + (-x)}\\right) = \\ln\\left(\\frac{1 + x}{1 - x}\\right)',
            substitutionKatex:
              'f(-x) = \\ln\\left[\\left(\\frac{1 - x}{1 + x}\\right)^{-1}\\right] = -\\ln\\left(\\frac{1 - x}{1 + x}\\right)',
            resultKatex: 'f(-x) = -f(x) \\implies f \\text{ es impar}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Paridad de $f(x) = \\frac{x}{|x|}$',
        questionPrompt: 'Determinar analíticamente si $f(x) = \\frac{x}{|x|}$ es par o impar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simetría del Dominio y Evaluación en $-x$',
            explanation:
              'Exigimos $|x| \\ne 0 \\implies \\Dom(f) = \\R - \\{0\\}$, que es simétrico respecto de $0$. Usando la propiedad $|-x| = |x|$ para todo $x \\ne 0$:',
            formulaKatex: 'f(-x) = \\frac{-x}{|-x|} = \\frac{-x}{|x|} = -\\frac{x}{|x|}',
            resultKatex: 'f(-x) = -f(x) \\implies f \\text{ es impar}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición Analítica de Paridad',
      formula: '(\\forall x \\in \\Dom(f): -x \\in \\Dom(f)) \\; \\land \\; \\begin{cases} f(-x) = f(x) & \\text{(par)} \\\\ f(-x) = -f(x) & \\text{(impar)} \\end{cases}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Omitir el chequeo de simetría del dominio',
        mistakeType: 'Error conceptual',
        explanation:
          'Comprobar $f(-x) = \\pm f(x)$ solo con la fórmula sin verificar que $-x \\in \\Dom(f)$ puede engañar en funciones restringidas o racionales como el inciso (c).',
      },
      {
        title: 'Olvidar que el término constante en 4b también es par',
        mistakeType: 'Confusión con polinomios',
        explanation:
          'En $2x^4 + 3x^2 - 5$, el $-5$ no cambia de signo al reemplazar $x$ por $-x$ (equivale a $-5x^0$). Solo un término constante distinto de cero rompe la imparidad, nunca la paridad.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el inciso (d), notar cómo el logaritmo convierte el cociente recíproco $\\frac{1+x}{1-x}$ (que en (c) no era ni par ni impar) en un signo menos multiplicativo gracias a $\\ln(u^{-1}) = -\\ln u$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-04',
        author: 'Camila V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 5 días',
        question: 'En el inciso d), ¿por qué $f_c(x) = \\frac{1-x}{1+x}$ no era impar pero $\\ln\\left(\\frac{1-x}{1+x}\\right)$ sí lo es?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por dos motivos: primero, $\\ln$ restringe el dominio al intervalo simétrico $(-1; 1)$ excluyendo ambos extremos; segundo, $f_c(-x) = 1/f_c(x)$ y el logaritmo transforma esa inversión multiplicativa en un opuesto aditivo $-f_d(x)$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Impar; b) Par; c) Ni par ni impar; d) Impar; e) Impar.',
      katex:
        '\\text{a) Impar} \\quad ; \\quad \\text{b) Par} \\quad ; \\quad \\text{c) Ni par ni impar} \\quad ; \\quad \\text{d) Impar} \\quad ; \\quad \\text{e) Impar}',
    },
  },

  // =========================================================================
  // PROBLEMA 5: CUESTIONES CONCEPTUALES (INYECTIVIDAD, PARIDAD, PERIODICIDAD)
  // =========================================================================
  {
    id: 'am1-tp0-05',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Verdadero o Falso sobre Inyectividad, Paridad y Periodicidad',
    shortTitle: 'Inyectividad, paridad y periodicidad',
    shortSummary:
      'Analizar cinco proposiciones teóricas sobre funciones inyectivas, pares, impares, biyectivas y periódicas mediante contraejemplos y demostraciones.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 0)',
    difficulty: 'Intermedio',
    tags: ['Verdadero o Falso', 'Contraejemplo', 'Inyectividad', 'Paridad', 'Periodicidad'],
    statement: `Para cuestionarse:
a) ¿Toda función inyectiva es impar?
b) ¿Toda función impar es inyectiva?
c) ¿Una función par puede ser periódica? ¿Y una impar?
d) ¿Una función puede ser par y biyectiva?
e) ¿Una función puede ser periódica e inyectiva?`,
    initialData: [
      {
        label: 'Contraejemplo 5a (inyectiva no impar)',
        symbol: 'f_1(x)',
        value: 'x + 1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Recta biyectiva en $\\R$ cuya ordenada al origen $f_1(0)=1 \\ne 0$ impide que sea impar.',
        mentionInStatement: '¿Toda función inyectiva es impar?',
      },
      {
        label: 'Ejemplo 5c1 (par y periódica)',
        symbol: 'f_2(x)',
        value: '\\cos x',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Cumple $\\cos(-x) = \\cos x$ y $\\cos(x + 2\\pi) = \\cos x$ para todo $x \\in \\R$.',
        mentionInStatement: '¿Una función par puede ser periódica?',
      },
      {
        label: 'Ejemplo 5b y 5c2 (impar, periódica, no inyectiva)',
        symbol: 'f_3(x)',
        value: '\\sen x',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Cumple $\\sen(-x) = -\\sen x$ y período $2\\pi$, pero $\\sen(0) = \\sen(\\pi) = 0$ muestra que no es inyectiva.',
        mentionInStatement: '¿Toda función impar es inyectiva?',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Contraejemplos y Testigos de las Proposiciones 5a–5e',
      subtitle: 'Visualizá rectas horizontales que cortan dos veces a cos(x) y sen(x), refutando biyectividad e inyectividad.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-6.5, 6.5],
      yRange: [-3, 4],
      probeInitial: 1.05,
      curves: [
        { id: 'ex1', label: '5a: x + 1 (inyectiva, no impar)', expr: 'x + 1', color: '#38bdf8' },
        { id: 'ex2', label: '5c1: cos(x) (par y periódica)', expr: 'cos(x)', color: '#34d399' },
        { id: 'ex3', label: '5b/5c2: sen(x) (impar y periódica)', expr: 'sin(x)', color: '#c084fc' },
      ],
      asymptotes: [
        { type: 'horizontal', value: 0.5, label: 'y = 0.5 (corta ∞ veces)', color: '#fbbf24' },
      ],
      points: [
        { x: -1, y: 0, label: 'f₁(-1) = 0 ≠ -f₁(1)', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 0, label: 'sen(0) = 0', style: 'closed', color: '#c084fc' },
        { x: 3.14159, y: 0, label: 'sen(π) = 0 (no iny.)', style: 'closed', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Evaluación lógica de implicaciones y compatibilidades entre propiedades funcionales globales: para refutar un "toda/puede" universal basta un contraejemplo explícito; para negar una posibilidad se deduce una contradicción de las definiciones.',
      referenceSystem:
        'Definiciones sobre $\\Dom(f) \\subseteq \\R$: inyectiva ($x_1 \\ne x_2 \\implies f(x_1) \\ne f(x_2)$), periódica de período $T > 0$ ($f(x + T) = f(x)$), par ($f(-x) = f(x)$), impar ($f(-x) = -f(x)$).',
      roadmap:
        'Refutar (a) con $x+1$ → refutar (b) con $\\sen x$ → confirmar (c) con $\\cos x$ y $\\sen x$ → demostrar imposibilidad en (d) usando $x \\ne -x$ para $x \\ne 0$ → demostrar imposibilidad en (e) usando $x + T \\ne x$.',
    },
    glossary: [
      {
        symbol: 'f(x + T) = f(x)',
        name: 'Definición de función periódica',
        description: 'Existe $T > 0$ tal que para todo $x \\in \\Dom(f)$, $x + T \\in \\Dom(f)$ y las imágenes coinciden.',
        value: 'T > 0',
        colorKey: 'time',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'x_1 \\ne x_2 \\implies f(x_1) \\ne f(x_2)',
        name: 'Inyectividad',
        description: 'Elementos distintos del dominio tienen imágenes distintas; falla si dos puntos distintos comparten imagen.',
        value: '\\text{Test recta horizontal}',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '¿Toda función inyectiva es impar?',
        questionPrompt: '¿Toda función inyectiva es impar?',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Contraejemplo',
            explanation:
              'La afirmación es FALSA. Consideremos $f: \\R \\to \\R$ dada por $f(x) = x + 1$ (también sirve $f(x) = e^x$). Es inyectiva porque $x_1 + 1 = x_2 + 1 \\implies x_1 = x_2$, pero no es impar:',
            formulaKatex: 'f(-1) = -1 + 1 = 0 \\quad \\land \\quad -f(1) = -(1 + 1) = -2',
            resultKatex: 'f(-1) \\ne -f(1) \\implies \\text{Falsa}',
          },
        ],
      },
      {
        letter: 'b',
        title: '¿Toda función impar es inyectiva?',
        questionPrompt: '¿Toda función impar es inyectiva?',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Contraejemplo',
            explanation:
              'La afirmación es FALSA. Tomemos $f: \\R \\to \\R$ definida por $f(x) = \\sen x$ (o el polinomio $f(x) = x^3 - x$). Verificamos que es impar y no inyectiva:',
            formulaKatex: '\\sen(-x) = -\\sen x \\quad \\text{(impar)}',
            substitutionKatex: '\\sen(0) = 0 = \\sen(\\pi) \\quad \\text{con } 0 \\ne \\pi',
            resultKatex: '\\text{No es inyectiva} \\implies \\text{Falsa}',
          },
        ],
      },
      {
        letter: 'c',
        title: '¿Una función par puede ser periódica? ¿Y una impar?',
        questionPrompt: '¿Una función par puede ser periódica? ¿Y una impar?',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso Par y Periódica (c1)',
            explanation:
              'Sí es posible. El ejemplo canónico es $f(x) = \\cos x$ con dominio $\\R$:',
            formulaKatex: '\\cos(-x) = \\cos x \\; (\\text{par}) \\quad \\land \\quad \\cos(x + 2\\pi) = \\cos x \\; (\\text{período } T = 2\\pi)',
            resultKatex: '\\text{Sí, por ejemplo } f(x) = \\cos x',
          },
          {
            stepNumber: 2,
            title: 'Caso Impar y Periódica (c2)',
            explanation:
              'Sí es posible. El ejemplo canónico es $f(x) = \\sen x$ con dominio $\\R$:',
            formulaKatex: '\\sen(-x) = -\\sen x \\; (\\text{impar}) \\quad \\land \\quad \\sen(x + 2\\pi) = \\sen x \\; (\\text{período } T = 2\\pi)',
            resultKatex: '\\text{Sí, por ejemplo } f(x) = \\sen x',
          },
        ],
      },
      {
        letter: 'd',
        title: '¿Una función puede ser par y biyectiva?',
        questionPrompt: '¿Una función puede ser par y biyectiva?',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración de Imposibilidad (para dominios no triviales)',
            explanation:
              'La respuesta es FALSA (para toda función definida sobre un intervalo o dominio que contenga al menos un $x \\ne 0$). Si $f$ es par, su dominio es simétrico y para todo $x \\ne 0$ en $\\Dom(f)$ se cumple:',
            formulaKatex: '-x \\ne x \\quad \\land \\quad f(-x) = f(x)',
            resultKatex: 'f \\text{ no es inyectiva} \\implies \\text{no puede ser biyectiva (Falsa)}',
            didacticNotes: [
              'Como observación puramente conjuntista, la función degenerada de dominio puntual $f: \\{0\\} \\to \\{0\\}$ con $f(0) = 0$ es par y biyectiva, pero en Cálculo sobre subconjuntos no triviales de $\\R$ siempre existe algún $x \\ne 0$ y la inyectividad falla.',
            ],
          },
        ],
      },
      {
        letter: 'e',
        title: '¿Una función puede ser periódica e inyectiva?',
        questionPrompt: '¿Una función puede ser periódica e inyectiva?',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración por Contradicción',
            explanation:
              'La respuesta es FALSA. Por definición, una función periódica posee un período $T > 0$ tal que para todo $x \\in \\Dom(f)$ también $x + T \\in \\Dom(f)$ y se satisface:',
            formulaKatex: 'f(x + T) = f(x) \\quad \\text{con } x + T \\ne x \\; (T > 0)',
            resultKatex: '\\text{Viola la inyectividad} \\implies \\text{Falsa}',
            keyTakeaway:
              'Tanto la paridad (en dominios con $x \\ne 0$) como la periodicidad ($T > 0$) fuerzan colisiones de imágenes para puntos distintos del dominio.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedades Globales: Inyectividad, Paridad y Periodicidad',
      formula: 'f \\text{ periódica } (T > 0) \\implies f(x+T)=f(x) \\quad ; \\quad f \\text{ par } \\implies f(-x)=f(x)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Confundir "toda impar es inyectiva" por pensar en f(x) = x³',
        mistakeType: 'Generalización apresurada',
        explanation:
          'Aunque $x$ y $x^3$ son impares e inyectivas, $\\sen x$ o $x^3 - x$ son impares y tienen infinitas o múltiples raíces, refutando la implicación.',
      },
      {
        title: 'Olvidar que biyectiva implica inyectiva en 5d',
        mistakeType: 'Cadena lógica',
        explanation:
          'Una función par puede parecer "restringible" si se parte en $x \\ge 0$, pero ya restringida deja de tener dominio simétrico y deja de ser par.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En preguntas de "Verdadero o Falso", un solo contraejemplo con dominio explícito refuta la afirmación, pero un ejemplo aislado nunca demuestra una propiedad universal.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-05',
        author: 'Tomás M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 6 días',
        question: '¿Si restrinjo $f(x)=x^2$ a $[0; +\\infty)$ ya es biyectiva sobre $\\R_0^+$, entonces no sería par y biyectiva?',
        votes: 16,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Al restringir el dominio a $[0; +\\infty)$, este deja de ser simétrico respecto de $0$: para $x = 2$ el punto $-2$ ya no está en el dominio, por lo tanto deja de ser función par.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Falsa; b) Falsa; c1) Sí, p. ej. cos x; c2) Sí, p. ej. sen x; d) Falsa; e) Falsa.',
      katex:
        '\\text{a) Falsa} \\;;\\; \\text{b) Falsa} \\;;\\; \\text{c1) Sí (}\\cos x\\text{)} \\;;\\; \\text{c2) Sí (}\\sen x\\text{)} \\;;\\; \\text{d) Falsa} \\;;\\; \\text{e) Falsa}',
    },
  },

  // =========================================================================
  // PROBLEMA 6: COMPOSICIÓN DE FUNCIONES Y RESTRICCIÓN DE DOMINIO E IMAGEN
  // =========================================================================
  {
    id: 'am1-tp0-06',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Composición f∘g y g∘f con Restricción de Dominios',
    shortTitle: 'Composición f∘g y g∘f',
    shortSummary:
      'Determinar dominio e imagen de f y g (restringiéndolas cuando sea necesario) para que existan f∘g y g∘f y hallar sus leyes.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 0)',
    difficulty: 'Avanzado',
    tags: ['Composición de Funciones', 'Dominio de Composición', 'Restricción', 'Logaritmos'],
    statement: `Dadas las funciones $f(x)$ y $g(x)$, determinar dominio e imagen de cada una para que existan $f \\circ g$ y $g \\circ f$ y hallarlas:
a) $f(x) = \\sqrt{x + 3} \\;;\\; g(x) = (x - 4)^2$
b) $f(x) = \\ln(x^2 - 1) \\;;\\; g(x) = \\sqrt{3 - x}$
c) $f(x) = \\sen x \\;;\\; g(x) = x^2$`,
    initialData: [
      {
        label: 'Par (a)',
        symbol: 'f_a, g_a',
        value: '\\sqrt{x+3} \\;;\\; (x-4)^2',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Las imágenes naturales ya están incluidas en los dominios de la otra función, sin requerir restricciones.',
        mentionInStatement: 'f(x) = \\sqrt{x + 3} \\;;\\; g(x) = (x - 4)^2',
      },
      {
        label: 'Par (b)',
        symbol: 'f_b, g_b',
        value: '\\ln(x^2-1) \\;;\\; \\sqrt{3-x}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Ni $\\Imf(g_b) \\subseteq \\Dom(f_b)$ ni $\\Imf(f_b) \\subseteq \\Dom(g_b)$ se cumplen naturalmente: hay que restringir a $g^*$ y $f^*$.',
        mentionInStatement: 'f(x) = \\ln(x^2 - 1) \\;;\\; g(x) = \\sqrt{3 - x}',
      },
      {
        label: 'Par (c)',
        symbol: 'f_c, g_c',
        value: '\\sen x \\;;\\; x^2',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Ambas tienen dominio $\\R$, por lo que ambas composiciones existen en todo $\\R$ sin restricciones.',
        mentionInStatement: 'f(x) = \\sen x \\;;\\; g(x) = x^2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Composiciones con Restricción de Dominio (Incisos 6a y 6b)',
      subtitle: 'Observá cómo (f∘g*)(x) = ln(2-x) solo existe en (-∞; 2) y (g∘f*)(x) solo en [-√(e³+1); -1) ∪ (1; √(e³+1)].',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-6, 6],
      yRange: [-3, 6],
      probeInitial: -2,
      curves: [
        {
          id: 'c6afg',
          label: '6a: (f∘g)(x) = √((x-4)²+3)',
          expr: 'sqrt(pow(x - 4, 2) + 3)',
          color: '#38bdf8',
        },
        {
          id: 'c6agf',
          label: '6a: (g∘f)(x) = (√(x+3)-4)²',
          expr: 'pow(sqrt(x + 3) - 4, 2)',
          color: '#34d399',
        },
        {
          id: 'c6bfg',
          label: '6b: (f∘g*)(x) = ln(2-x)',
          expr: 'ln(3 - x - 1)',
          color: '#f43f5e',
        },
        {
          id: 'c6bgf',
          label: '6b: (g∘f*)(x) = √(3 - ln(x²-1))',
          expr: 'sqrt(3 - ln(x * x - 1))',
          color: '#c084fc',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 2, label: 'AV (f∘g*): x = 2', color: '#f43f5e' },
        { type: 'vertical', value: -1, label: 'AV (g∘f*): x = -1', color: '#c084fc' },
        { type: 'vertical', value: 1, label: 'AV (g∘f*): x = 1', color: '#c084fc' },
      ],
      points: [
        { x: -4.5919, y: 0, label: '(-√(e³+1); 0)', style: 'closed', color: '#c084fc' },
        { x: 4.5919, y: 0, label: '(√(e³+1); 0)', style: 'closed', color: '#c084fc' },
        { x: 1, y: 0, label: '(1; 0) raíz f∘g* (6b)', style: 'closed', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'La composición $f \\circ g$ (definida como $(f \\circ g)(x) = f(g(x))$) existe únicamente si $\\Imf(g) \\subseteq \\Dom(f)$. De lo contrario, se debe restringir el dominio de la función interna $g$ a $g^*$ imponiendo $x \\in \\Dom(g) \\land g(x) \\in \\Dom(f)$.',
      referenceSystem:
        'Condición exacta de existencia: $\\Dom(f \\circ g) = \\{x \\in \\Dom(g) : g(x) \\in \\Dom(f)\\}$; análogamente para $g \\circ f$.',
      roadmap:
        'Calcular primero dominio e imagen naturales de $f$ y $g$ → verificar si $\\Imf(\\text{interna}) \\subseteq \\Dom(\\text{externa})$ → si falla (inciso b), resolver la inecuación $g(x) \\in \\Dom(f)$ y $f(x) \\in \\Dom(g)$ para definir $g^*$ y $f^*$.',
    },
    glossary: [
      {
        symbol: '\\Dom(g^*)',
        name: 'Dominio restringido de g en 6b',
        description: 'Valores $x \\le 3$ tales que $\\sqrt{3 - x} \\in (-\\infty; -1) \\cup (1; +\\infty)$, es decir $x < 2$.',
        value: '(-\\infty; 2)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Dom(f^*)',
        name: 'Dominio restringido de f en 6b',
        description: 'Valores $|x| > 1$ tales que $\\ln(x^2 - 1) \\le 3$, es decir $1 < |x| \\le \\sqrt{e^3 + 1}$.',
        value: '[-\\sqrt{e^3+1}; -1) \\cup (1; \\sqrt{e^3+1}]',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Composiciones para $f(x) = \\sqrt{x + 3}$ y $g(x) = (x - 4)^2$',
        questionPrompt:
          'Determinar dominio e imagen de $f(x) = \\sqrt{x+3}$ y $g(x) = (x-4)^2$ y hallar $f \\circ g$ y $g \\circ f$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio e Imagen de Cada Función',
            explanation:
              'Para $f$, exigimos $x + 3 \\ge 0$; para $g$, es polinómica cuadrática no negativa:',
            formulaKatex:
              'f: [-3; +\\infty) \\to \\R_{\\ge 0} \\quad ; \\quad g: \\R \\to \\R_{\\ge 0}',
            resultKatex: '\\Dom(f) = [-3; +\\infty),\\; \\Imf(f) = \\R_{\\ge 0} \\;;\\; \\Dom(g) = \\R,\\; \\Imf(g) = \\R_{\\ge 0}',
          },
          {
            stepNumber: 2,
            title: 'Existencia y Leyes de $f \\circ g$ y $g \\circ f$',
            explanation:
              'Verificamos ambas inclusiones $\\Imf(\\text{interna}) \\subseteq \\Dom(\\text{externa})$:',
            formulaKatex:
              '\\Imf(g) = [0; +\\infty) \\subseteq [-3; +\\infty) = \\Dom(f) \\quad \\land \\quad \\Imf(f) = [0; +\\infty) \\subseteq \\R = \\Dom(g)',
            substitutionKatex:
              '(f \\circ g)(x) = f(g(x)) = \\sqrt{(x - 4)^2 + 3} \\quad ; \\quad (g \\circ f)(x) = g(f(x)) = (\\sqrt{x + 3} - 4)^2',
            resultKatex:
              '\\Dom(f \\circ g) = \\R \\quad ; \\quad \\Dom(g \\circ f) = [-3; +\\infty)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Composiciones para $f(x) = \\ln(x^2 - 1)$ y $g(x) = \\sqrt{3 - x}$',
        questionPrompt:
          'Determinar dominio e imagen (con las restricciones necesarias) de $f(x) = \\ln(x^2-1)$ y $g(x) = \\sqrt{3-x}$ y hallar $f \\circ g$ y $g \\circ f$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominios e Imágenes Naturales',
            explanation:
              'En $f$, exigimos $x^2 - 1 > 0 \\iff |x| > 1$; en $g$, exigimos $3 - x \\ge 0 \\iff x \\le 3$:',
            formulaKatex:
              'f: (-\\infty; -1) \\cup (1; +\\infty) \\to \\R \\quad ; \\quad g: (-\\infty; 3] \\to \\R_{\\ge 0}',
            resultKatex:
              '\\Imf(g) = [0; +\\infty) \\not\\subseteq \\Dom(f) \\quad \\land \\quad \\Imf(f) = \\R \\not\\subseteq \\Dom(g)',
            didacticNotes: [
              'Ninguna de las dos composiciones existe sin restringir previamente las funciones.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Restricción $g^*$ para que Exista $f \\circ g^*$',
            explanation:
              'Imponemos $x \\in \\Dom(g)$ y $g(x) \\in \\Dom(f)$:',
            formulaKatex:
              'x \\le 3 \\quad \\land \\quad \\sqrt{3 - x} \\in (-\\infty; -1) \\cup (1; +\\infty)',
            substitutionKatex:
              '\\text{Como } \\sqrt{3 - x} \\ge 0 \\implies \\sqrt{3 - x} > 1 \\iff 3 - x > 1 \\iff x < 2',
            resultKatex:
              'g^*: (-\\infty; 2) \\to (1; +\\infty) \\quad ; \\quad (f \\circ g^*)(x) = \\ln\\left((\\sqrt{3 - x})^2 - 1\\right) = \\ln(2 - x)',
          },
          {
            stepNumber: 3,
            title: 'Restricción $f^*$ para que Exista $g \\circ f^*$',
            explanation:
              'Imponemos $x \\in \\Dom(f)$ y $f(x) \\in \\Dom(g) = (-\\infty; 3]$:',
            formulaKatex:
              '|x| > 1 \\quad \\land \\quad \\ln(x^2 - 1) \\le 3',
            substitutionKatex:
              '0 < x^2 - 1 \\le e^3 \\iff 1 < x^2 \\le e^3 + 1 \\iff 1 < |x| \\le \\sqrt{e^3 + 1}',
            resultKatex:
              'f^*: \\left[-\\sqrt{e^3+1}; -1\\right) \\cup \\left(1; \\sqrt{e^3+1}\\right] \\to (-\\infty; 3] \\quad ; \\quad (g \\circ f^*)(x) = \\sqrt{3 - \\ln(x^2 - 1)}',
            keyTakeaway:
              'En $(f \\circ g^*)(x) = \\ln(2-x)$, recordar que la simplificación $(\\sqrt{3-x})^2 = 3-x$ solo es válida sobre $\\Dom(g^*) = (-\\infty; 2)$.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Composiciones para $f(x) = \\sen x$ y $g(x) = x^2$',
        questionPrompt:
          'Determinar dominio e imagen de $f(x) = \\sen x$ y $g(x) = x^2$ y hallar $f \\circ g$ y $g \\circ f$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominios, Imágenes y Composiciones Directas',
            explanation:
              'Ambas funciones tienen dominio $\\R$, por lo que las inclusiones $\\Imf(g) \\subseteq \\Dom(f)$ y $\\Imf(f) \\subseteq \\Dom(g)$ se cumplen automáticamente:',
            formulaKatex:
              'f: \\R \\to [-1; 1] \\quad ; \\quad g: \\R \\to \\R_{\\ge 0}',
            substitutionKatex:
              '(f \\circ g)(x) = \\sen(x^2) \\quad ; \\quad (g \\circ f)(x) = (\\sen x)^2 = \\sen^2 x',
            resultKatex: '\\Dom(f \\circ g) = \\R \\quad ; \\quad \\Dom(g \\circ f) = \\R',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Existencia y Dominio de la Función Compuesta',
      formula: '\\exists\\, (f \\circ g) \\iff \\Imf(g) \\subseteq \\Dom(f) \\quad ; \\quad \\Dom(f \\circ g) = \\{x \\in \\Dom(g) : g(x) \\in \\Dom(f)\\}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Simplificar √(3-x)² y olvidar el dominio original en 6b',
        mistakeType: 'Pérdida de dominio',
        explanation:
          'En $(f \\circ g^*)(x) = \\ln(2 - x)$, la fórmula $\\ln(2-x)$ por sí sola coincide con el dominio $(-\\infty; 2)$, pero en otros casos (como $(\\sqrt{x})^2$) simplificar oculta restricciones.',
      },
      {
        title: 'Olvidar el extremo inferior |x| > 1 al despejar ln(x² - 1) ≤ 3',
        mistakeType: 'Inecuación logarítmica',
        explanation:
          'De $\\ln(x^2 - 1) \\le 3$ no sale $x^2 - 1 \\le e^3$ a secas, sino $0 < x^2 - 1 \\le e^3$: si $x \\in [-1; 1]$ el logaritmo no existe en $\\R$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Escribí siempre la doble verificación $x \\in \\Dom(\\text{interna}) \\land \\text{interna}(x) \\in \\Dom(\\text{externa})$ antes de sustituir expresiones algebraicas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-06',
        author: 'Julián D.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 6b, para $g^*$, ¿la imagen es $[1; +\\infty)$ o $(1; +\\infty)$?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es $(1; +\\infty)$ porque $x < 2$ es estricto ($x = 2$ anularía el argumento de $\\ln$), de modo que $\\sqrt{3 - x} > 1$ nunca toma el valor $1$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) (f∘g)(x)=√((x-4)²+3), (g∘f)(x)=(√(x+3)-4)²; b) g*:(-∞;2)→(1;+∞), (f∘g*)(x)=ln(2-x) y f*:[-√(e³+1);-1)∪(1;√(e³+1)]→(-∞;3], (g∘f*)(x)=√(3-ln(x²-1)); c) (f∘g)(x)=sen(x²), (g∘f)(x)=(sen x)².',
      katex:
        '\\text{a) } (f\\circ g)(x)=\\sqrt{(x-4)^2+3},\\; (g\\circ f)(x)=(\\sqrt{x+3}-4)^2 \\;;\\; \\text{b) } (f\\circ g^*)(x)=\\ln(2-x),\\; (g\\circ f^*)(x)=\\sqrt{3-\\ln(x^2-1)} \\;;\\; \\text{c) } (f\\circ g)(x)=\\sen(x^2),\\; (g\\circ f)(x)=(\\sen x)^2',
    },
  },

  // =========================================================================
  // PROBLEMA 7: DESCOMPOSICIÓN DE UNA FUNCIÓN COMPUESTA
  // =========================================================================
  {
    id: 'am1-tp0-07',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Descomposición de f∘g(x) = √(sen(x² - 4))',
    shortTitle: 'Descomposición de composición',
    shortSummary:
      'Proponer al menos dos pares de funciones (f, g) tales que f∘g(x) = √(sen(x²-4)), hallar sus dominios e imágenes y calcular g∘f(x).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 0)',
    difficulty: 'Intermedio',
    tags: ['Descomposición de Funciones', 'Composición', 'Trigonometría', 'Dominio', 'Imagen'],
    statement: `Si $f \\circ g(x) = \\sqrt{\\sen(x^2 - 4)}$:
a) Dar al menos dos posibles funciones $f$ y dos funciones $g$ que satisfagan la composición anterior.
b) Hallar dominio e imagen de las funciones $f$ y $g$ halladas.
c) Determinar $g \\circ f(x)$, si es posible.`,
    initialData: [
      {
        label: 'Composición dada',
        symbol: '(f \\circ g)(x)',
        value: '\\sqrt{\\sen(x^2 - 4)}',
        unit: '',
        colorKey: 'distance',
        whyThisData:
          'Tiene tres operaciones encadenadas: cuadrática ($x^2 - 4$), seno trigonométrico y raíz cuadrada, lo que permite agruparlas de al menos dos formas.',
        mentionInStatement: 'f \\circ g(x) = \\sqrt{\\sen(x^2 - 4)}',
      },
      {
        label: 'Par 1 elegido',
        symbol: '(f_1, g_1)',
        value: 'f_1(x)=\\sqrt{x} \\;;\\; g_1(x)=\\sen(x^2-4)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Separa la raíz exterior como $f_1$ y deja toda la parte trigonométrica-cuadrática en $g_1$.',
        mentionInStatement: 'al menos dos posibles funciones f y dos funciones g',
      },
      {
        label: 'Par 2 elegido',
        symbol: '(f_2, g_2)',
        value: 'f_2(x)=\\sqrt{\\sen x} \\;;\\; g_2(x)=x^2-4',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Agrupa raíz y seno en $f_2$ y deja la parábola interior como $g_2$.',
        mentionInStatement: 'al menos dos posibles funciones f y dos funciones g',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Composición Original (f∘g) y Composiciones Inversas (g₁∘f₁, g₂∘f₂)',
      subtitle: 'Notá cómo g₁∘f₁(x) = sen(x - 4) solo existe para x ≥ 0 y g₂∘f₂(x) = sen(x) - 4 solo donde sen(x) ≥ 0.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2, 8],
      yRange: [-4.5, 2],
      probeInitial: 1,
      curves: [
        {
          id: 'fg',
          label: 'f∘g(x) = √(sen(x² - 4))',
          expr: 'sqrt(sin(x * x - 4))',
          color: '#38bdf8',
        },
        {
          id: 'g1f1',
          label: 'g₁∘f₁(x) = sen((√x)² - 4) [x ≥ 0]',
          expr: 'sin(pow(sqrt(x), 2) - 4)',
          color: '#34d399',
        },
        {
          id: 'g2f2',
          label: 'g₂∘f₂(x) = (√sen x)² - 4 [sen x ≥ 0]',
          expr: 'pow(sqrt(sin(x)), 2) - 4',
          color: '#c084fc',
        },
      ],
      points: [
        { x: 0, y: 0.7568, label: 'Inicio g₁∘f₁ en x = 0', style: 'closed', color: '#34d399' },
        { x: 2, y: 0, label: '(2; 0) raíz de f∘g', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'La descomposición de una composición de tres capas $h_3(h_2(h_1(x)))$ no es única: puede agruparse como $(h_3) \\circ (h_2 \\circ h_1)$ o como $(h_3 \\circ h_2) \\circ (h_1)$.',
      referenceSystem:
        'Para cada par $(f_i, g_i)$, la existencia de $g_i \\circ f_i$ se analiza comprobando $\\Imf(f_i) \\subseteq \\Dom(g_i)$ y conservando el dominio de la función interna $f_i$.',
      roadmap:
        'Proponer dos pares $(f_1, g_1)$ y $(f_2, g_2)$ → determinar dominio e imagen naturales de las cuatro funciones → verificar $g_1 \\circ f_1$ y $g_2 \\circ f_2$ cuidando no perder las restricciones de $\\sqrt{x}$ y $\\sqrt{\\sen x}$.',
    },
    glossary: [
      {
        symbol: '\\Dom(f_2)',
        name: 'Dominio de √(sen x)',
        description: 'Unión de intervalos donde $\\sen x \\ge 0$.',
        value: '\\bigcup_{k\\in\\Z}[2k\\pi; (2k+1)\\pi]',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Imf(g_2)',
        name: 'Imagen de x² - 4',
        description: 'Como $x^2 \\ge 0$, resulta $x^2 - 4 \\ge -4$.',
        value: '[-4; +\\infty)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Dos Pares Posibles $(f_1, g_1)$ y $(f_2, g_2)$',
        questionPrompt:
          'Dar al menos dos posibles funciones $f$ y dos funciones $g$ que satisfagan $f \\circ g(x) = \\sqrt{\\sen(x^2 - 4)}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Elección de Dos Descomposiciones',
            explanation:
              'Asociando de dos maneras las tres operaciones ($x^2 - 4$, $\\sen(\\cdot)$ y $\\sqrt{\\cdot}$), obtenemos dos pares válidos (donde para la validez de $f_i \\circ g_i$ se entiende luego $g_i$ restringida a los $x$ con $\\sen(x^2 - 4) \\ge 0$):',
            formulaKatex:
              '\\text{Par 1: } f_1(x) = \\sqrt{x} \\quad ; \\quad g_1(x) = \\sen(x^2 - 4)',
            substitutionKatex:
              '\\text{Par 2: } f_2(x) = \\sqrt{\\sen x} \\quad ; \\quad g_2(x) = x^2 - 4',
            resultKatex:
              '(f_1 \\circ g_1)(x) = \\sqrt{\\sen(x^2 - 4)} \\quad \\land \\quad (f_2 \\circ g_2)(x) = \\sqrt{\\sen(x^2 - 4)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Dominio e Imagen de las Funciones Halladas',
        questionPrompt: 'Hallar dominio e imagen de las funciones $f$ y $g$ halladas en (a).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio e Imagen del Par 1: $f_1(x) = \\sqrt{x}$ y $g_1(x) = \\sen(x^2 - 4)$',
            explanation:
              'Para $f_1$, exigimos $x \\ge 0$. Para $g_1$, no hay restricciones sobre $x$; como $x^2 - 4$ recorre $[-4; +\\infty)$ (un intervalo de longitud infinita mayor que $2\\pi$), $\\sen(x^2 - 4)$ alcanza todos los valores entre $-1$ y $1$:',
            formulaKatex:
              '\\Dom(f_1) = [0; +\\infty) \\; ; \\; \\Imf(f_1) = [0; +\\infty)',
            resultKatex:
              '\\Dom(g_1) = \\R \\; ; \\; \\Imf(g_1) = [-1; 1]',
            didacticNotes: [
              'Si se exige que $f_1 \\circ g_1$ exista sin valores negativos bajo la raíz, debe restringirse $g_1^*$ a los $x$ donde $\\sen(x^2 - 4) \\ge 0$ (con imagen $[0; 1]$).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Dominio e Imagen del Par 2: $f_2(x) = \\sqrt{\\sen x}$ y $g_2(x) = x^2 - 4$',
            explanation:
              'Para $f_2$, exigimos $\\sen x \\ge 0$, lo que ocurre en cada intervalo $[2k\\pi; (2k+1)\\pi]$ ($k \\in \\Z$). En esos intervalos $\\sen x \\in [0; 1]$, luego $\\sqrt{\\sen x} \\in [0; 1]$. Para $g_2$, el dominio es $\\R$ y como $x^2 \\ge 0$, $x^2 - 4 \\ge -4$:',
            formulaKatex:
              '\\Dom(f_2) = \\bigcup_{k \\in \\Z} [2k\\pi; (2k+1)\\pi] \\; ; \\; \\Imf(f_2) = [0; 1]',
            resultKatex:
              '\\Dom(g_2) = \\R \\; ; \\; \\Imf(g_2) = [-4; +\\infty)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Determinación de $g \\circ f(x)$ para Ambos Pares',
        questionPrompt: 'Determinar $g \\circ f(x)$, si es posible.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de $(g_1 \\circ f_1)(x)$',
            explanation:
              'Comprobamos la inclusión $\\Imf(f_1) = [0; +\\infty) \\subseteq \\R = \\Dom(g_1)$, que se cumple sin restricciones adicionales:',
            formulaKatex: '(g_1 \\circ f_1)(x) = g_1(\\sqrt{x}) = \\sen\\left((\\sqrt{x})^2 - 4\\right)',
            resultKatex: '(g_1 \\circ f_1)(x) = \\sen(x - 4) \\quad \\text{con } \\Dom(g_1 \\circ f_1) = [0; +\\infty)',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de $(g_2 \\circ f_2)(x)$',
            explanation:
              'Comprobamos $\\Imf(f_2) = [0; 1] \\subseteq \\R = \\Dom(g_2)$, que también se cumple directamente:',
            formulaKatex: '(g_2 \\circ f_2)(x) = g_2(\\sqrt{\\sen x}) = (\\sqrt{\\sen x})^2 - 4',
            resultKatex:
              '(g_2 \\circ f_2)(x) = \\sen x - 4 \\quad \\text{con } \\Dom(g_2 \\circ f_2) = \\bigcup_{k \\in \\Z} [2k\\pi; (2k+1)\\pi]',
            keyTakeaway:
              'Al cancelar $(\\sqrt{u})^2 = u$ dentro de una composición, el dominio sigue siendo el de la función interna $f_i$, nunca $\\R$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Regla de Composición y Conservación de Dominio',
      formula: '(\\sqrt{u(x)})^2 = u(x) \\quad \\text{solo si } u(x) \\ge 0 \\quad ; \\quad \\Dom(g \\circ f) = \\{x \\in \\Dom(f) : f(x) \\in \\Dom(g)\\}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Escribir Dom(g₁∘f₁) = ℝ tras simplificar (√x)² = x',
        mistakeType: 'Pérdida de dominio al simplificar',
        explanation:
          'Si evaluás $g_1(f_1(-1))$, $f_1(-1) = \\sqrt{-1}$ no existe en $\\R$. Aunque $\\sen(x-4)$ esté definida en $-1$, la composición $(g_1 \\circ f_1)$ no lo está.',
      },
      {
        title: 'Creer que Im(sen(x²-4)) es más chica que [-1; 1]',
        mistakeType: 'Error de imagen trigonométrica',
        explanation:
          'Como $x^2 - 4$ recorre todo el intervalo $[-4; +\\infty)$, cubre infinitos períodos completos de $2\\pi$, por lo que $\\sen(x^2 - 4)$ alcanza tanto $+1$ como $-1$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Indicá siempre el dominio junto a la expresión simplificada de $g \\circ f$, aclarando que $(\\sqrt{u})^2 = u$ vale únicamente donde $u \\ge 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-07',
        author: 'Sofía L.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Podría elegir $f(x) = \\sqrt{\\sen(x - 4)}$ y $g(x) = x^2$ como otra descomposición válida?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, perfectamente: $f(g(x)) = f(x^2) = \\sqrt{\\sen(x^2 - 4)}$. El enunciado pide al menos dos pares porque hay varias descomposiciones válidas.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f₁(x)=√x, g₁(x)=sen(x²-4) y f₂(x)=√(sen x), g₂(x)=x²-4; b) Dom(f₁)=Im(f₁)=[0;+∞), Dom(g₁)=ℝ, Im(g₁)=[-1;1]; Dom(f₂)=∪[2kπ;(2k+1)π], Im(f₂)=[0;1], Dom(g₂)=ℝ, Im(g₂)=[-4;+∞); c) (g₁∘f₁)(x)=sen(x-4) para x≥0 y (g₂∘f₂)(x)=sen x - 4 para sen x ≥ 0.',
      katex:
        'f_1(x)=\\sqrt{x},\\; g_1(x)=\\sen(x^2-4) \\implies (g_1\\circ f_1)(x)=\\sen(x-4)\\; (x\\ge 0) \\quad ; \\quad f_2(x)=\\sqrt{\\sen x},\\; g_2(x)=x^2-4 \\implies (g_2\\circ f_2)(x)=\\sen x - 4\\; (\\sen x\\ge 0)',
    },
  },

  // =========================================================================
  // PROBLEMA 8: ÁLGEBRA DE FUNCIONES, INVERSA Y COMPOSICIÓN
  // =========================================================================
  {
    id: 'am1-tp0-08',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Función Inversa, Operaciones Algebraicas y Composición',
    shortTitle: 'Inversa, suma, producto y composición',
    shortSummary:
      'Para f(x)=2x+3 y g(x)=x² definidas de ℝ en ℝ, calcular f⁻¹, f+g, f·g, f∘g y g∘f.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 0)',
    difficulty: 'Básico',
    tags: ['Función Inversa', 'Álgebra de Funciones', 'Composición', 'Función Lineal', 'Cuadrática'],
    statement: `Dadas las funciones $f: \\R \\to \\R \\;/\\; f(x) = 2x + 3$ y $g: \\R \\to \\R \\;/\\; g(x) = x^2$, calcular:
a) $f^{-1}$
b) $f + g$ y $f \\cdot g$
c) $f \\circ g$ y $g \\circ f$`,
    initialData: [
      {
        label: 'Función lineal f',
        symbol: 'f(x)',
        value: '2x + 3',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Función lineal de pendiente $2 \\ne 0$: es biyectiva de $\\R$ en $\\R$, por lo que admite inversa en todo $\\R$.',
        mentionInStatement: 'f: \\R \\to \\R / f(x) = 2x + 3',
      },
      {
        label: 'Función cuadrática g',
        symbol: 'g(x)',
        value: 'x^2',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Definida en todo $\\R$ con imagen $\\R_{\\ge 0}$, lo que habilita operar $(f+g)$, $(f\\cdot g)$, $(f\\circ g)$ y $(g\\circ f)$ en $\\R$.',
        mentionInStatement: 'g: \\R \\to \\R / g(x) = x^2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Inversa de f y No Conmutatividad de la Composición (f∘g ≠ g∘f)',
      subtitle: 'Compará f(x) y f⁻¹(x) simétricas respecto de y = x, y observá que 2x²+3 ≠ (2x+3)².',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-5, 4],
      yRange: [-5, 10],
      probeInitial: 0,
      curves: [
        { id: 'f', label: 'f(x) = 2x + 3', expr: '2 * x + 3', color: '#38bdf8' },
        { id: 'finv', label: 'f⁻¹(x) = 0.5x - 1.5', expr: '0.5 * x - 1.5', color: '#fbbf24' },
        { id: 'fog', label: '(f∘g)(x) = 2x² + 3', expr: '2 * x * x + 3', color: '#34d399' },
        { id: 'gof', label: '(g∘f)(x) = (2x + 3)²', expr: 'pow(2 * x + 3, 2)', color: '#c084fc' },
        { id: 'id', label: 'y = x', expr: 'x', color: '#94a3b8', dashed: true, lineWidth: 1 },
      ],
      points: [
        { x: -3, y: -3, label: 'Punto fijo f y f⁻¹ (-3; -3)', style: 'closed', color: '#fbbf24' },
        { x: 0, y: 3, label: '(f∘g)(0) = 3', style: 'closed', color: '#34d399' },
        { x: 0, y: 9, label: '(g∘f)(0) = 9', style: 'closed', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Cálculo de función inversa de una función lineal biyectiva, operaciones puntuales ($f+g$, $f\\cdot g$) y verificación explícita de que la composición de funciones no es conmutativa.',
      referenceSystem:
        'Ambas funciones tienen dominio $\\R$, por lo que $\\Dom(f + g) = \\Dom(f \\cdot g) = \\Dom(f \\circ g) = \\Dom(g \\circ f) = \\R$.',
      roadmap:
        'Despejar $x$ en $y = 2x + 3$ para obtener $f^{-1}$ → sumar y multiplicar punto a punto para (b) → evaluar $f(g(x))$ y $g(f(x))$ para (c).',
    },
    glossary: [
      {
        symbol: 'f^{-1}(x)',
        name: 'Función inversa de f',
        description: 'Recta biyectiva de $\\R \\to \\R$ que deshace la transformación lineal $2x + 3$.',
        value: '\\frac{1}{2}x - \\frac{3}{2}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '(f \\circ g)(x)',
        name: 'Composición f aplicada a g',
        description: 'Sustituye $x$ por $g(x) = x^2$ dentro de $f$.',
        value: '2x^2 + 3',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '(g \\circ f)(x)',
        name: 'Composición g aplicada a f',
        description: 'Sustituye $x$ por $f(x) = 2x + 3$ dentro de $g$.',
        value: '(2x + 3)^2',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de $f^{-1}$',
        questionPrompt: 'Calcular $f^{-1}$ para $f: \\R \\to \\R / f(x) = 2x + 3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Biyectividad y Despeje',
            explanation:
              'La función $f$ es lineal con pendiente $m = 2 \\ne 0$, luego es biyectiva de $\\R$ en $\\R$. Despejamos $x$ de $y = 2x + 3$ y luego intercambiamos las variables:',
            formulaKatex: 'y = 2x + 3 \\iff 2x = y - 3 \\iff x = \\frac{1}{2}y - \\frac{3}{2}',
            resultKatex: 'f^{-1}: \\R \\to \\R \\;/\\; f^{-1}(x) = \\frac{1}{2}x - \\frac{3}{2}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de $f + g$ y $f \\cdot g$',
        questionPrompt: 'Calcular $f + g$ y $f \\cdot g$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma y Producto Punto a Punto',
            explanation:
              'Como $\\Dom(f) \\cap \\Dom(g) = \\R \\cap \\R = \\R$, operamos directamente:',
            formulaKatex: '(f + g)(x) = f(x) + g(x) \\quad ; \\quad (f \\cdot g)(x) = f(x) \\cdot g(x)',
            substitutionKatex:
              '(f + g)(x) = (2x + 3) + x^2 \\quad ; \\quad (f \\cdot g)(x) = (2x + 3) \\cdot x^2',
            resultKatex:
              '(f + g)(x) = x^2 + 2x + 3 \\quad ; \\quad (f \\cdot g)(x) = 2x^3 + 3x^2 \\quad (\\Dom = \\R)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Cálculo de $f \\circ g$ y $g \\circ f$',
        questionPrompt: 'Calcular $f \\circ g$ y $g \\circ f$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación de Ambas Composiciones',
            explanation:
              'Como $\\Imf(g) = [0; +\\infty) \\subseteq \\R = \\Dom(f)$ y $\\Imf(f) = \\R \\subseteq \\R = \\Dom(g)$, ambas composiciones tienen dominio $\\R$:',
            formulaKatex: '(f \\circ g)(x) = f(g(x)) \\quad ; \\quad (g \\circ f)(x) = g(f(x))',
            substitutionKatex:
              '(f \\circ g)(x) = 2(x^2) + 3 \\quad ; \\quad (g \\circ f)(x) = (2x + 3)^2 = 4x^2 + 12x + 9',
            resultKatex:
              '(f \\circ g)(x) = 2x^2 + 3 \\quad ; \\quad (g \\circ f)(x) = (2x + 3)^2',
            keyTakeaway:
              'En general $f \\circ g \\ne g \\circ f$: la composición de funciones no es conmutativa.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Álgebra de Funciones y Composición',
      formula: '(f + g)(x) = f(x) + g(x) \\;;\\; (f \\cdot g)(x) = f(x)g(x) \\;;\\; (f \\circ g)(x) = f(g(x))',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Invertir el orden en la lectura de f∘g',
        mistakeType: 'Notación de composición',
        explanation:
          '$(f \\circ g)(x)$ significa $f(g(x))$ (primero actúa $g$, luego $f$), no $g(f(x))$.',
      },
      {
        title: 'Distribuir mal la división al despejar f⁻¹',
        mistakeType: 'Error aritmético',
        explanation:
          'De $2x = y - 3$ se obtiene $\\frac{y-3}{2} = \\frac{1}{2}y - \\frac{3}{2}$, no $\\frac{1}{2}y - 3$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Verificá siempre tu inversa comprobando mentalmente que $(f \\circ f^{-1})(x) = 2(\\frac{1}{2}x - \\frac{3}{2}) + 3 = x$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-08',
        author: 'Nicolás B.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: 'En 8c, ¿conviene dejar $(g \\circ f)(x) = (2x+3)^2$ o desarrollarlo como $4x^2 + 12x + 9$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Ambas expresiones son idénticas y correctas; en la guía figura $(2x + 3)^2$ porque muestra directamente la sustitución en $g(x) = x^2$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f⁻¹(x) = (1/2)x - 3/2; b) (f+g)(x) = x² + 2x + 3, (f·g)(x) = 2x³ + 3x²; c) (f∘g)(x) = 2x² + 3, (g∘f)(x) = (2x + 3)².',
      katex:
        '\\text{a) } f^{-1}(x)=\\frac{1}{2}x-\\frac{3}{2} \\;;\\; \\text{b) } (f+g)(x)=x^2+2x+3,\\; (f\\cdot g)(x)=2x^3+3x^2 \\;;\\; \\text{c) } (f\\circ g)(x)=2x^2+3,\\; (g\\circ f)(x)=(2x+3)^2',
    },
  },

  // =========================================================================
  // PROBLEMA 9: DOMINIO, GRÁFICA E INTERSECCIÓN DE |x|-1 Y -x²+1
  // =========================================================================
  {
    id: 'am1-tp0-09',
    unitId: 'am1-tp0',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Dominio, Gráfica e Intersección de f(x)=|x|-1 y h(x)=-x²+1',
    shortTitle: 'Gráfica e intersección con módulo',
    shortSummary:
      'Determinar el dominio, trazar las gráficas por tramos/vértice y calcular los puntos de intersección entre f(x) = |x| - 1 y h(x) = -x² + 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 0)',
    difficulty: 'Básico',
    tags: ['Módulo', 'Parábola', 'Intersección de Curvas', 'Gráfica', 'Ecuación con Módulo'],
    statement: `Dadas las funciones $f(x) = |x| - 1$ y $h(x) = -x^2 + 1$, determinar:
a) Dominio de cada una de ellas.
b) Gráfica de cada una de ellas.
c) Las coordenadas de los puntos de intersección.`,
    initialData: [
      {
        label: 'Función con módulo',
        symbol: 'f(x)',
        value: '|x| - 1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Gráfica en forma de "V" simétrica respecto del eje $y$, desplazada $1$ unidad hacia abajo con vértice en $(0; -1)$.',
        mentionInStatement: 'f(x) = |x| - 1',
      },
      {
        label: 'Parábola cuadrática',
        symbol: 'h(x)',
        value: '-x^2 + 1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Parábola con ramas hacia abajo, vértice en $(0; 1)$ y raíces en $x = \\pm 1$.',
        mentionInStatement: 'h(x) = -x^2 + 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Intersección entre f(x) = |x| - 1 y h(x) = -x² + 1',
      subtitle: 'Las curvas se cortan exactamente sobre sus raíces comunes (-1; 0) y (1; 0), encerrando una región simétrica.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3.5, 3.5],
      yRange: [-3, 3],
      probeInitial: 1,
      curves: [
        { id: 'f', label: 'f(x) = |x| - 1', expr: 'abs(x) - 1', color: '#38bdf8' },
        { id: 'h', label: 'h(x) = -x² + 1', expr: '-x * x + 1', color: '#f43f5e' },
      ],
      points: [
        { x: -1, y: 0, label: 'Intersección (-1; 0)', style: 'closed', color: '#34d399' },
        { x: 1, y: 0, label: 'Intersección (1; 0)', style: 'closed', color: '#34d399' },
        { x: 0, y: -1, label: 'Vértice f (0; -1)', style: 'critical', color: '#38bdf8' },
        { x: 0, y: 1, label: 'Vértice h (0; 1)', style: 'critical', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Caracterización gráfica y analítica de dos funciones elementales pares: la función valor absoluto trasladada y una parábola cuadrática invertida, hallando su intersección mediante sustitución $u = |x| \\ge 0$.',
      referenceSystem:
        'Plano cartesiano $(x; y)$; usamos la identidad $x^2 = |x|^2$ para resolver $|x| - 1 = -x^2 + 1$ sin necesidad de abrir casos repetidos.',
      roadmap:
        'Verificar dominio $\\R$ para ambas → escribir $f$ por tramos y hallar vértices/raíces para graficar → igualar $f(x) = h(x)$, resolver la cuadrática en $u = |x| \\ge 0$ y evaluar $y$.',
    },
    glossary: [
      {
        symbol: 'V_f \\; ; \\; V_h',
        name: 'Vértices de f y h',
        description: 'Puntos extremos sobre el eje de simetría $x = 0$.',
        value: 'V_f=(0;-1) \\;;\\; V_h=(0;1)',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'P_1, P_2',
        name: 'Puntos de intersección',
        description: 'Soluciones de $f(x) = h(x)$, que coinciden con los ceros de ambas funciones.',
        value: '(-1; 0) \\text{ y } (1; 0)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Dominio de $f(x) = |x| - 1$ y $h(x) = -x^2 + 1$',
        questionPrompt: 'Determinar el dominio de cada una de ellas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ausencia de Restricciones Algebraicas',
            explanation:
              'Ninguna de las dos funciones presenta divisiones, raíces de índice par ni logaritmos, por lo que están definidas para todo número real:',
            formulaKatex: '\\Dom(f) = \\R \\quad ; \\quad \\Dom(h) = \\R',
            resultKatex: 'D_f = \\R \\quad ; \\quad D_h = \\R',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Gráfica de $f(x) = |x| - 1$ y $h(x) = -x^2 + 1$',
        questionPrompt: 'Determinar la gráfica de cada una de ellas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición por Tramos de $f(x)$ y Forma Canónica de $h(x)$',
            explanation:
              'Para graficar $f$ aplicamos la definición de módulo; para $h$ identificamos su vértice, ramas hacia abajo e intersecciones con los ejes:',
            formulaKatex:
              'f(x) = \\begin{cases} x - 1 & \\text{si } x \\ge 0 \\\\ -x - 1 & \\text{si } x < 0 \\end{cases} \\quad ; \\quad h(x) = -(x - 0)^2 + 1',
            resultKatex:
              'f: \\text{vértice } (0; -1), \\text{ raíces } (\\pm 1; 0) \\quad ; \\quad h: \\text{vértice } (0; 1), \\text{ raíces } (\\pm 1; 0)',
            didacticNotes: [
              'Ambas funciones son pares ($f(-x) = f(x)$ y $h(-x) = h(x)$), por lo que sus gráficas son simétricas respecto del eje $y$ (ver simulador interactivo).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Coordenadas de los Puntos de Intersección',
        questionPrompt: 'Determinar las coordenadas de los puntos de intersección.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolución de $f(x) = h(x)$ usando $x^2 = |x|^2$',
            explanation:
              'Igualamos las expresiones y, aprovechando que $x^2 = |x|^2$, introducimos $u = |x| \\ge 0$:',
            formulaKatex: '|x| - 1 = -x^2 + 1 \\iff |x|^2 + |x| - 2 = 0',
            substitutionKatex: 'u^2 + u - 2 = 0 \\iff (u + 2)(u - 1) = 0',
            resultKatex: 'u = |x| = 1 \\; (\\text{descartando } u = -2 < 0) \\implies x = 1 \\; \\lor \\; x = -1',
          },
          {
            stepNumber: 2,
            title: 'Evaluación de las Ordenadas $y$',
            explanation:
              'Reemplazamos $x = 1$ y $x = -1$ en cualquiera de las dos funciones (por ejemplo en $f$):',
            formulaKatex: 'f(1) = |1| - 1 = 0 \\quad ; \\quad f(-1) = |-1| - 1 = 0',
            resultKatex: '\\text{Puntos de intersección: } (1; 0) \\text{ y } (-1; 0)',
            keyTakeaway:
              'La identidad $x^2 = |x|^2$ convierte cualquier ecuación cuadrática con $|x|$ en una cuadrática estándar en $u = |x| \\ge 0$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Valor Absoluto y Propiedad x² = |x|²',
      formula: '|x| = \\begin{cases} x & x \\ge 0 \\\\ -x & x < 0 \\end{cases} \\quad ; \\quad x^2 = |x|^2',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Aceptar la raíz negativa u = -2 en |x|² + |x| - 2 = 0',
        mistakeType: 'Restricción de signo en sustitución',
        explanation:
          'Como $u = |x| \\ge 0$ por definición de módulo, la solución $u = -2$ es incompatible y no aporta soluciones reales.',
      },
      {
        title: 'Dar solo los valores de x = ±1 en vez de las coordenadas (x; y)',
        mistakeType: 'Respuesta incompleta',
        explanation:
          'El enunciado pide "las coordenadas de los puntos de intersección": siempre hay que expresar los pares ordenados completos $(1; 0)$ y $(-1; 0)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este tipo de intersección aparece luego en TP 6 para calcular el área encerrada entre una parábola y un módulo; acostumbrate a graficarla con precisión desde TP 0.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp0-09',
        author: 'Valentina S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿También se puede resolver 9c separando en dos tramos ($x \\ge 0$ y $x < 0$)?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: para $x \\ge 0$ queda $x^2 + x - 2 = 0$ (raíces $1$ y $-2$, se descarta $-2 < 0$), y para $x < 0$ queda $x^2 - x - 2 = 0$ (raíces $-1$ y $2$, se descarta $2 \\ge 0$). Ambos métodos dan $(1; 0)$ y $(-1; 0)$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $D_f = \\R$, $D_h = \\R$; b) $f$ es "V" con vértice $(0; -1)$ y $h$ es parábola hacia abajo con vértice $(0; 1)$; c) Puntos de intersección: $(1; 0)$ y $(-1; 0)$.',
      katex:
        '\\text{a) } D_f = \\R,\\; D_h = \\R \\quad ; \\quad \\text{c) } (1; 0) \\text{ y } (-1; 0)',
    },
  },
];
