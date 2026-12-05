import { Exercise } from '@/types/exercise';

export const AM1_TP4_1_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: RAZÓN MEDIA DE CAMBIO DE y = 5x³ - 2x + 3 ENTRE x=1 Y x=-1
  // =========================================================================
  {
    id: 'am1-tp4-1-01',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Razón Media de Cambio de una Función Cúbica',
    shortTitle: 'Razón media de cambio en [−1; 1]',
    shortSummary:
      'Calcular el cociente incremental Δy/Δx de y = 5x³ - 2x + 3 cuando la variable x cambia de 1 a -1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Razón Media de Cambio', 'Cociente Incremental', 'Recta Secante'],
    statement: `Encuentre la razón media de cambio de la función $y = 5x^3 - 2x + 3$ cuando $x$ cambia de $1$ a $-1$.`,
    initialData: [
      {
        label: 'Función dada',
        symbol: 'f(x)',
        value: '5x^3 - 2x + 3',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Polinomio cúbico definido en todo $\\R$ cuyas ordenadas en $x_1=1$ y $x_2=-1$ fijan $\\Delta y$.',
        mentionInStatement: 'y = 5x^3 - 2x + 3',
      },
      {
        label: 'Punto inicial',
        symbol: 'x_1',
        value: '1',
        unit: '',
        colorKey: 'time',
        whyThisData: 'Valor inicial de la variable independiente ($f(1) = 6$).',
        mentionInStatement: 'cambia de 1',
      },
      {
        label: 'Punto final',
        symbol: 'x_2',
        value: '-1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Valor final de la variable independiente ($f(-1) = 0$), generando $\\Delta x = -2$.',
        mentionInStatement: 'a -1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Recta Secante entre x = -1 y x = 1 para y = 5x³ - 2x + 3',
      subtitle: 'La razón media de cambio Δy/Δx = 3 coincide con la pendiente de la recta secante que une (-1; 0) y (1; 6).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2, 2],
      yRange: [-5, 10],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: '5 * pow(x, 3) - 2 * x + 3',
        showSecant: true,
        secantHInitial: -2,
      },
      curves: [
        { id: 'f1', label: 'f(x) = 5x³ - 2x + 3', expr: '5 * pow(x, 3) - 2 * x + 3', color: '#38bdf8' },
        { id: 'sec', label: 'Secante y = 3x + 3 (m = 3)', expr: '3 * x + 3', color: '#fbbf24', dashed: true },
      ],
      points: [
        { x: -1, y: 0, label: '(-1; 0)', style: 'closed', color: '#34d399' },
        { x: 1, y: 6, label: '(1; 6)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'La razón media de cambio en un intervalo entre $x_1$ y $x_2$ es el cociente incremental $\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$, que geométricamente representa la pendiente de la recta secante.',
      referenceSystem:
        'Cambio de $x_1 = 1$ a $x_2 = -1$ ($\\Delta x = x_2 - x_1 = -2$).',
      roadmap:
        'Evaluar $f(1)$ y $f(-1)$ → calcular $\\Delta y = f(-1) - f(1)$ y $\\Delta x = -1 - 1$ → dividir $\\Delta y / \\Delta x$.',
    },
    glossary: [
      {
        symbol: '\\frac{\\Delta y}{\\Delta x}',
        name: 'Razón media de cambio',
        description: 'Cociente entre la variación de la función y la variación de la variable independiente.',
        value: '3',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Evaluación de $\\Delta y$ y $\\Delta x$',
        explanation:
          'Calculamos los valores de $f$ en $x_1 = 1$ y $x_2 = -1$:',
        formulaKatex:
          'f(1) = 5(1)^3 - 2(1) + 3 = 6 \\quad ; \\quad f(-1) = 5(-1)^3 - 2(-1) + 3 = -5 + 2 + 3 = 0',
        substitutionKatex:
          '\\Delta y = f(-1) - f(1) = 0 - 6 = -6 \\quad ; \\quad \\Delta x = -1 - 1 = -2',
        resultKatex: '\\frac{\\Delta y}{\\Delta x} = \\frac{-6}{-2} = 3',
        keyTakeaway:
          'Aunque $x$ decrece de $1$ a $-1$ ($\\Delta x < 0$), $y$ también disminuye ($\\Delta y < 0$), dando una razón media positiva ($+3$).',
      },
    ],
    referenceFormula: {
      title: 'Cociente Incremental (Razón Media de Cambio)',
      formula: '\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Invertir el orden de una sola de las restas',
        mistakeType: 'Error de signo',
        explanation:
          'Si hacés $f(1) - f(-1)$ arriba y $-1 - 1$ abajo obtenés $-3$ en lugar de $+3$. Numerador y denominador deben restarse en el mismo sentido.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'La razón media de cambio es la antesala de la derivada: al hacer $\\Delta x \\to 0$ se convierte en la razón instantánea de cambio.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-01',
        author: 'Bruno K.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Da lo mismo calcular de $-1$ a $1$ que de $1$ a $-1$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: $\\frac{f(1) - f(-1)}{1 - (-1)} = \\frac{6 - 0}{2} = 3$, porque la recta secante entre dos puntos tiene una única pendiente.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La razón media de cambio es Δy/Δx = 3.',
      katex: '\\frac{\\Delta y}{\\Delta x} = 3',
    },
    linearResolution: {
      subtitle: 'Cálculo del cociente incremental y su significado geométrico',
      incisos: [
        {
          letter: '',
          title: 'Razón media de cambio de y = 5x³ − 2x + 3 entre x = 1 y x = −1',
          colorLegend: [
            { color: 'blue', label: 'Valor inicial de la variable: $x_1 = 1$' },
            { color: 'red', label: 'Valor final de la variable: $x_2 = -1$' },
            { color: 'purple', label: 'Imagen en el punto inicial: $f(x_1)$' },
            { color: 'teal', label: 'Imagen en el punto final: $f(x_2)$' },
            { color: 'amber', label: 'Operación auxiliar de despeje o comprobación' },
            { color: 'emerald', label: 'Razón media de cambio (pendiente de la recta secante)' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La función, los datos y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tenemos la función polinómica cúbica $y = 5x^3 - 2x + 3$ y nos piden su razón media de cambio cuando la variable independiente $x$ cambia desde $\\cBlue{x_1 = 1}$ hasta $\\cRed{x_2 = -1}$.',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = 5x^3 - 2x + 3 \\qquad \\text{desde } \\cBlue{x_1 = 1} \\text{ hasta } \\cRed{x_2 = -1}',
                },
                {
                  kind: 'planList',
                  intro: 'Vamos a resolverlo en cuatro pasos ordenados:',
                  items: [
                    'Evaluar $\\cPurple{f(x_1) = f(1)}$ reemplazando $\\cBlue{x_1 = 1}$.',
                    'Evaluar $\\cTeal{f(x_2) = f(-1)}$ reemplazando $\\cRed{x_2 = -1}$, cuidando los signos.',
                    'Calcular la variación vertical $\\Delta y = \\cTeal{f(x_2)} - \\cPurple{f(x_1)}$ y la horizontal $\\Delta x = \\cRed{x_2} - \\cBlue{x_1}$ en el mismo orden.',
                    'Armar el cociente incremental $\\frac{\\Delta y}{\\Delta x}$, simplificarlo, hallar la recta secante y comprobarla en los dos puntos.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Razón media de cambio (cociente incremental): $\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$.',
                    'Potencia de base negativa con exponente impar: $(-1)^3 = -1$.',
                    'Regla de los signos en producto y división: $(-a) \\cdot (-b) = +ab$ y $\\frac{-a}{-b} = +\\frac{a}{b}$.',
                    'Recta secante punto-pendiente: $y - \\cPurple{f(x_1)} = m_{\\text{sec}}(x - \\cBlue{x_1})$, con $m_{\\text{sec}} = \\frac{\\Delta y}{\\Delta x}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Evaluar la función en el punto inicial',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Partimos de $f(x) = 5x^3 - 2x + 3$ y sustituimos cada $x$ por $\\cBlue{x_1 = 1}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{f(\\cBlue{1})} = 5(\\cBlue{1})^3 - 2(\\cBlue{1}) + 3',
                },
                {
                  kind: 'subhead',
                  title: '1.1 · Cuentas en x₁ = 1',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos cada término por separado:',
                },
                {
                  kind: 'math',
                  katex: '(\\cBlue{1})^3 = \\cBlue{1} \\cdot \\cBlue{1} \\cdot \\cBlue{1} = 1 \\cdot 1 = 1 \\quad ; \\quad 5 \\cdot (\\cBlue{1})^3 = 5 \\cdot 1 = 5 \\quad ; \\quad -2 \\cdot (\\cBlue{1}) = -2',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos cada término y sumamos:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{f(\\cBlue{1})} = 5 \\cdot 1 - 2 \\cdot 1 + 3 = 5 - 2 + 3 = (5 - 2) + 3 = 3 + 3 = \\cPurple{6}',
                },
                {
                  kind: 'prose',
                  text: 'Así, la gráfica de la función pasa por el punto inicial $P_1(\\cBlue{1}; \\cPurple{6})$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Evaluar la función en el punto final',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Ahora sustituimos cada $x$ por $\\cRed{x_2 = -1}$. Escribimos paréntesis alrededor de $\\cRed{-1}$ para separar el signo del número de los signos de la fórmula:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{f(\\cRed{-1})} = 5(\\cRed{-1})^3 - 2(\\cRed{-1}) + 3',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Cuentas y signos en x₂ = −1',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos primero la potencia cúbica y luego cada término (cuidando los signos):',
                },
                {
                  kind: 'math',
                  katex: '(\\cRed{-1})^3 = (\\cRed{-1}) \\cdot (\\cRed{-1}) \\cdot (\\cRed{-1}) = (+1) \\cdot (\\cRed{-1}) = -1 \\quad ; \\quad 5 \\cdot (\\cRed{-1})^3 = 5 \\cdot (-1) = -5 \\quad ; \\quad -2 \\cdot (\\cRed{-1}) = +2',
                },
                {
                  kind: 'callout',
                  title: 'Atención a la diferencia entre ambos signos',
                  text: 'En el primer término, el cubo conserva el signo menos ($5 \\cdot (-1) = -5$). En el segundo término, el menos de la resta se multiplica con el menos del $-1$ y pasa a sumar ($-2 \\cdot (-1) = +2$).',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos cada término y sumamos:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{f(\\cRed{-1})} = 5 \\cdot (-1) - 2 \\cdot (-1) + 3 = -5 + 2 + 3 = (-5 + 2) + 3 = -3 + 3 = \\cTeal{0}',
                },
                {
                  kind: 'prose',
                  text: 'Por lo tanto, la gráfica pasa por el punto final $P_2(\\cRed{-1}; \\cTeal{0})$.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Calcular las variaciones Δy y Δx',
              blocks: [
                {
                  kind: 'subhead',
                  title: '3.1 · Variación de la función (Δy)',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos cuánto varió $y$ restando la imagen en el punto final menos la imagen en el punto inicial:',
                },
                {
                  kind: 'math',
                  katex: '\\Delta y = \\cTeal{f(x_2)} - \\cPurple{f(x_1)} = \\cTeal{f(-1)} - \\cPurple{f(1)} = \\cTeal{0} - \\cPurple{6} = -6',
                },
                {
                  kind: 'prose',
                  text: 'El signo negativo indica que, al desplazarnos de $x = 1$ a $x = -1$, la altura $y$ disminuyó $6$ unidades (bajó de $6$ hasta $0$).',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Variación de la variable independiente (Δx)',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos cuánto varió $x$ restando exactamente en el mismo orden (valor final menos valor inicial):',
                },
                {
                  kind: 'math',
                  katex: '\\Delta x = \\cRed{x_2} - \\cBlue{x_1} = \\cRed{-1} - \\cBlue{1} = (-1) + (-1) = -2',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué el orden x₂ − x₁ es obligatorio?',
                  text: 'Porque en el numerador hicimos $\\cTeal{f(x_2)} - \\cPurple{f(x_1)}$ (final menos inicial). Si en el denominador restáramos al revés sin invertir también el numerador, cambiaríamos el signo del cociente y obtendríamos $-3$ en vez de $+3$:',
                  katex: '1 - (-1) = 1 + 1 = +2',
                },
              ],
            },
            {
              stepNumber: 4,
              title: 'Calcular el cociente incremental y comprobar la recta secante',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Armamos el cociente $\\frac{\\Delta y}{\\Delta x}$ con $\\Delta y = -6$ y $\\Delta x = -2$, aplicamos la regla de signos y simplificamos por $2$:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\Delta y}{\\Delta x} = \\frac{\\cTeal{f(x_2)} - \\cPurple{f(x_1)}}{\\cRed{x_2} - \\cBlue{x_1}} = \\frac{-6}{-2} = +\\frac{6}{2} = \\frac{\\cancel{2} \\cdot 3}{\\cancel{2} \\cdot 1} = \\frac{3}{1} = \\cEmerald{3}',
                },
                {
                  kind: 'subhead',
                  title: '4.1 · Significado geométrico como pendiente de la recta secante',
                },
                {
                  kind: 'prose',
                  text: 'El número $\\cEmerald{3}$ es la pendiente $m_{\\text{sec}}$ de la recta secante que pasa por $P_1(\\cBlue{1}; \\cPurple{6})$ y $P_2(\\cRed{-1}; \\cTeal{0})$. Aunque $x$ retrocedió $2$ unidades hacia la izquierda ($\\Delta x = -2$), la función también bajó $6$ unidades ($\\Delta y = -6$), de modo que la recta secante es creciente: de izquierda a derecha sube $3$ unidades en $y$ por cada $1$ unidad en $x$.',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\frac{\\Delta y}{\\Delta x} = \\cEmerald{3}}',
                },
                {
                  kind: 'subhead',
                  title: '4.2 · Recta secante y comprobación',
                },
                {
                  kind: 'prose',
                  text: 'Construimos la ecuación de la recta secante usando el punto $P_1(\\cBlue{1}; \\cPurple{6})$ y la pendiente $m_{\\text{sec}} = \\cEmerald{3}$:',
                },
                {
                  kind: 'math',
                  katex: 'y - \\cPurple{6} = \\cEmerald{3}(x - \\cBlue{1})',
                },
                {
                  kind: 'prose',
                  text: 'Distribuimos el $3$ y sumamos $\\cAmber{6}$ en los dos lados para despejar $y$:',
                },
                {
                  kind: 'math',
                  katex: 'y - 6 = 3x - 3 \\implies y - \\cancel{6} + \\cancel{\\cAmber{6}} = 3x - 3 \\cAmber{+ 6} \\implies y = 3x + 3',
                },
                {
                  kind: 'prose',
                  text: 'Comprobamos la recta $y_{\\text{sec}}(x) = 3x + 3$ evaluándola en $\\cBlue{x_1 = 1}$ y en $\\cRed{x_2 = -1}$:',
                },
                {
                  kind: 'math',
                  katex: 'y_{\\text{sec}}(\\cBlue{1}) = 3 \\cdot \\cBlue{1} + 3 = 3 + 3 = \\cPurple{6} = \\cPurple{f(1)} \\quad ; \\quad y_{\\text{sec}}(\\cRed{-1}) = 3 \\cdot (\\cRed{-1}) + 3 = -3 + 3 = \\cTeal{0} = \\cTeal{f(-1)}',
                },
                {
                  kind: 'callout',
                  title: 'Comprobación invirtiendo ambos sentidos de la resta',
                  text: 'Si calculamos el cociente de izquierda a derecha (de $-1$ a $1$), tanto $\\Delta y$ como $\\Delta x$ quedan positivos y se obtiene exactamente la misma pendiente:',
                  katex: '\\frac{\\cPurple{f(1)} - \\cTeal{f(-1)}}{\\cBlue{1} - (\\cRed{-1})} = \\frac{\\cPurple{6} - \\cTeal{0}}{1 + 1} = \\frac{6}{2} = \\frac{\\cancel{2} \\cdot 3}{\\cancel{2} \\cdot 1} = \\cEmerald{3}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Razón media de cambio = 3 (pendiente de la recta secante y = 3x + 3)',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final',
            lines: [
              { text: '$\\Delta y = -6 \\quad ; \\quad \\Delta x = -2$' },
              { color: 'emerald', text: 'La razón media de cambio es $\\dfrac{\\Delta y}{\\Delta x} = 3$ (recta secante $y = 3x + 3$).' },
            ],
          },
        },
      ],
    },
  },

  // =========================================================================
  // PROBLEMA 2: RAZÓN MEDIA DE CAMBIO DEL VOLUMEN DE UN CUBO
  // =========================================================================
  {
    id: 'am1-tp4-1-02',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Razón Media de Cambio del Volumen de un Cubo',
    shortTitle: 'Razón media del volumen de un cubo',
    shortSummary:
      'Calcular ΔV/Δx para un cubo cuya arista pasa de 2 cm a 2,3 cm y de forma general de x a x + Δx.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Razón Media de Cambio', 'Geometría', 'Cubo', 'Cociente Incremental'],
    statement: `Calcule la razón media de cambio del volumen de un cubo sabiendo:
a) Su arista aumenta de $2\\text{ cm}$ a $2{,}3\\text{ cm}$.
b) Su arista pasa de $x\\text{ cm}$ a $(x + \\Delta x)\\text{ cm}$.`,
    initialData: [
      {
        label: 'Volumen del cubo',
        symbol: 'V(x)',
        value: 'x^3',
        unit: 'cm^3',
        colorKey: 'distance',
        whyThisData: 'El volumen $V$ en función de la arista $x > 0$ es $V(x) = x^3$.',
        mentionInStatement: 'volumen de un cubo',
      },
      {
        label: 'Incremento en (a)',
        symbol: '\\Delta x_a',
        value: '0{,}3',
        unit: 'cm',
        colorKey: 'time',
        whyThisData: 'Diferencia entre $2{,}3\\text{ cm}$ y $2\\text{ cm}$.',
        mentionInStatement: 'de 2 cm a 2,3 cm',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Crecimiento del Volumen V(x) = x³ y Secante desde x = 2 cm',
      subtitle: 'Deslizá Δx desde 0,3 cm hacia 0 para ver cómo ΔV/Δx = 3x² + 3xΔx + Δx² converge a V\'(2) = 12.',
      xLabel: 'x (cm)',
      yLabel: 'V(x) (cm³)',
      xRange: [0.5, 3],
      yRange: [0, 22],
      probeInitial: 2,
      derivativeConfig: {
        x0: 2,
        expr: 'pow(x, 3)',
        showSecant: true,
        secantHInitial: 0.3,
      },
      curves: [
        { id: 'vol', label: 'V(x) = x³', expr: 'pow(x, 3)', domain: [0, 3], color: '#38bdf8' },
      ],
      points: [
        { x: 2, y: 8, label: '(2; 8)', style: 'closed', color: '#34d399' },
        { x: 2.3, y: 12.167, label: '(2,3; 12,167)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Cociente incremental de la función cúbica $V(x) = x^3$ primero sobre un incremento numérico ($\\Delta x = 0{,}3\\text{ cm}$) y luego simbólicamente sobre un incremento genérico $\\Delta x$.',
      referenceSystem:
        'Arista $x$ en $\\text{cm}$, volumen $V(x) = x^3$ en $\\text{cm}^3$, razón media en $\\text{cm}^3/\\text{cm} = \\text{cm}^2$.',
      roadmap:
        'Evaluar $(2{,}3^3 - 2^3)/0{,}3$ en (a) → desarrollar $(x + \\Delta x)^3 - x^3$ y dividir por $\\Delta x \\ne 0$ en (b) → verificar que sustituyendo $x=2, \\Delta x=0{,}3$ en (b) se recupera (a).',
    },
    glossary: [
      {
        symbol: '\\frac{\\Delta V}{\\Delta x}',
        name: 'Razón media de cambio del volumen',
        description: 'Variación promedio de volumen por unidad de variación de arista.',
        value: '3x^2 + 3x\\Delta x + (\\Delta x)^2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Arista de $2\\text{ cm}$ a $2{,}3\\text{ cm}$',
        questionPrompt: 'Calcular ΔV/Δx cuando la arista aumenta de 2 cm a 2,3 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo Numérico del Cociente Incremental',
            explanation:
              'Con $V(x) = x^3$, evaluamos en $x_1 = 2$ y $x_2 = 2{,}3$:',
            formulaKatex:
              '\\frac{\\Delta V}{\\Delta x} = \\frac{V(2{,}3) - V(2)}{2{,}3 - 2} = \\frac{2{,}3^3 - 2^3}{0{,}3}',
            substitutionKatex: '= \\frac{12{,}167 - 8}{0{,}3} = \\frac{4{,}167}{0{,}3}',
            resultKatex: '\\frac{\\Delta V}{\\Delta x} = 13{,}89\\text{ cm}^3/\\text{cm}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Arista de $x\\text{ cm}$ a $(x + \\Delta x)\\text{ cm}$',
        questionPrompt: 'Calcular ΔV/Δx en forma general de x a x + Δx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desarrollo del Cubo del Binomio',
            explanation:
              'Para $\\Delta x \\ne 0$, desarrollamos $(x + \\Delta x)^3 = x^3 + 3x^2\\Delta x + 3x(\\Delta x)^2 + (\\Delta x)^3$ y simplificamos:',
            formulaKatex:
              '\\frac{\\Delta V}{\\Delta x} = \\frac{(x + \\Delta x)^3 - x^3}{\\Delta x} = \\frac{3x^2\\Delta x + 3x(\\Delta x)^2 + (\\Delta x)^3}{\\Delta x}',
            resultKatex: '\\frac{\\Delta V}{\\Delta x} = 3x^2 + 3x\\Delta x + \\Delta x^2',
            didacticNotes: [
              'Comprobación con el inciso (a): para $x = 2$ y $\\Delta x = 0{,}3$ resulta $3(4) + 3(2)(0{,}3) + (0{,}3)^2 = 12 + 1{,}8 + 0{,}09 = 13{,}89$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cociente Incremental de V(x) = x³',
      formula: '\\frac{(x+\\Delta x)^3 - x^3}{\\Delta x} = 3x^2 + 3x\\Delta x + \\Delta x^2',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Desarrollar mal (x + Δx)³ como x³ + Δx³',
        mistakeType: 'Error algebraico clásico',
        explanation:
          'Faltarían los términos $3x^2\\Delta x + 3x(\\Delta x)^2$ y el cociente daría $\\Delta x^2 \\to 0$ en lugar de $3x^2$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En problemas con inciso numérico (a) y general (b), usá siempre la fórmula general del inciso (b) para verificar el resultado numérico del (a).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-02',
        author: 'Clara F.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué $\\Delta V / \\Delta x$ tiene unidades de $\\text{cm}^2$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $\\text{cm}^3 / \\text{cm} = \\text{cm}^2$: de hecho, al pasar al límite $\\Delta x \\to 0$, $V\'(x) = 3x^2$ es la mitad del área superficial $6x^2$ del cubo (solo las 3 caras que crecen desde el vértice).',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) ΔV/Δx = 13,89 cm³/cm; b) ΔV/Δx = 3x² + 3xΔx + Δx².',
      katex: '\\text{a) } \\frac{\\Delta V}{\\Delta x} = 13{,}89 \\quad ; \\quad \\text{b) } \\frac{\\Delta V}{\\Delta x} = 3x^2 + 3x\\Delta x + \\Delta x^2',
    },
  },

  // =========================================================================
  // PROBLEMA 3: VELOCIDAD MEDIA E INSTANTÁNEA DE RADIO Y ÁREA CIRCULAR
  // =========================================================================
  {
    id: 'am1-tp4-1-03',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Velocidad Media e Instantánea de Crecimiento de un Círculo',
    shortTitle: 'Crecimiento de radio y área circular',
    shortSummary:
      'Para un objeto circular de radio r(t) = 3t + 2, calcular las velocidades media e instantánea de crecimiento del radio y del área.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Razón Media', 'Velocidad Instantánea', 'Área del Círculo', 'Cociente Incremental'],
    statement: `Un objeto circular va cambiando de tamaño con el tiempo, de forma tal que su radio $r$ viene dado por $r(t) = 3t + 2$, siendo $t$ el tiempo en minutos y $r$ el radio en $\\text{cm}$:
a) ¿Cuál es la velocidad media de crecimiento del radio $r$?
b) ¿Cuál es la velocidad media de crecimiento del área?
c) ¿Cuál es la velocidad instantánea de crecimiento del radio $r$?
d) ¿Cuál es la velocidad instantánea de crecimiento del área?`,
    initialData: [
      {
        label: 'Radio en función del tiempo',
        symbol: 'r(t)',
        value: '3t + 2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Función lineal del tiempo $t \\ge 0$ (en minutos) con pendiente constante $3\\text{ cm/min}$.',
        mentionInStatement: 'r viene dado por r = 3t + 2',
      },
      {
        label: 'Área en función del tiempo',
        symbol: 'A(t)',
        value: '\\pi(3t + 2)^2',
        unit: 'cm^2',
        colorKey: 'velocity',
        whyThisData: 'Se obtiene sustituyendo $r(t)$ en $A = \\pi r^2$.',
        mentionInStatement: 'crecimiento del área',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Crecimiento del Área A(t) = π(3t+2)² y Recta Tangente en t = 1 min',
      subtitle: 'Mientras el radio crece a ritmo constante 3 cm/min, el área A(t) crece cuadráticamente con rapidez A\'(t) = 6π(3t+2).',
      xLabel: 't (min)',
      yLabel: 'A(t) (cm²)',
      xRange: [0, 3],
      yRange: [0, 400],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'PI * pow(3 * x + 2, 2)',
        showSecant: true,
        secantHInitial: 0.5,
      },
      curves: [
        { id: 'area', label: 'A(t) = π(3t+2)²', expr: 'PI * pow(3 * x + 2, 2)', domain: [0, 3], color: '#38bdf8' },
        { id: 'rad', label: 'r(t) = 3t + 2', expr: '3 * x + 2', domain: [0, 3], color: '#34d399' },
      ],
      points: [
        { x: 1, y: Math.PI * 25, label: 'A(1) = 25π cm²', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Composición de leyes de variación: el radio crece linealmente ($r\'(t) = 3$) y el área $A(t) = \\pi r(t)^2$ crece cuadráticamente, de modo que su velocidad media depende de $t$ y $\\Delta t$, y su velocidad instantánea es $\\lim_{\\Delta t\\to 0}\\frac{\\Delta A}{\\Delta t}$.',
      referenceSystem:
        'Tiempo $t \\ge 0$ en $\\text{min}$, radio en $\\text{cm}$, área en $\\text{cm}^2$.',
      roadmap:
        'Calcular $\\Delta r / \\Delta t$ (a) → sustituir $r(t)=3t+2$ en $A = \\pi r^2$ y calcular $\\Delta A / \\Delta t$ (b) → tomar $\\lim_{\\Delta t \\to 0}$ en ambos casos para (c) y (d).',
    },
    glossary: [
      {
        symbol: 'A\'(t)',
        name: 'Velocidad instantánea del área',
        description: 'Límite del cociente incremental $\\frac{\\Delta A}{\\Delta t}$ cuando $\\Delta t \\to 0$.',
        value: '6\\pi(3t + 2)\\text{ cm}^2/\\text{min}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad media de crecimiento del radio $r$',
        questionPrompt: '¿Cuál es la velocidad media de crecimiento del radio r?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental $\\Delta r / \\Delta t$',
            explanation:
              'Evaluamos entre $t$ y $t + \\Delta t$ ($\\Delta t \\ne 0$):',
            formulaKatex:
              '\\frac{\\Delta r}{\\Delta t} = \\frac{r(t + \\Delta t) - r(t)}{\\Delta t} = \\frac{[3(t + \\Delta t) + 2] - (3t + 2)}{\\Delta t} = \\frac{3\\Delta t}{\\Delta t}',
            resultKatex: '\\frac{\\Delta r}{\\Delta t} = 3\\text{ cm/min}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad media de crecimiento del área $A$',
        questionPrompt: '¿Cuál es la velocidad media de crecimiento del área?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental $\\Delta A / \\Delta t$',
            explanation:
              'Expresamos $A(t) = \\pi(3t + 2)^2 = \\pi(9t^2 + 12t + 4)$ y calculamos la variación media entre $t$ y $t + \\Delta t$:',
            formulaKatex:
              '\\frac{\\Delta A}{\\Delta t} = \\frac{\\pi(3(t + \\Delta t) + 2)^2 - \\pi(3t + 2)^2}{\\Delta t}',
            substitutionKatex:
              '= \\pi\\frac{9(t^2 + 2t\\Delta t + \\Delta t^2) + 12(t + \\Delta t) + 4 - (9t^2 + 12t + 4)}{\\Delta t} = \\pi\\frac{18t\\Delta t + 9\\Delta t^2 + 12\\Delta t}{\\Delta t}',
            resultKatex: '\\frac{\\Delta A}{\\Delta t} = \\pi(18t + 9\\Delta t + 12)\\text{ cm}^2/\\text{min}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Velocidad instantánea de crecimiento del radio $r$',
        questionPrompt: '¿Cuál es la velocidad instantánea de crecimiento del radio r?',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite del Cociente Incremental del Radio',
            explanation:
              'Tomamos $\\Delta t \\to 0$ sobre la expresión de (a):',
            formulaKatex: 'v_r(t) = r\'(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta r}{\\Delta t} = \\lim_{\\Delta t \\to 0} 3',
            resultKatex: 'r\'(t) = 3\\text{ cm/min}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Velocidad instantánea de crecimiento del área $A$',
        questionPrompt: '¿Cuál es la velocidad instantánea de crecimiento del área?',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite del Cociente Incremental del Área',
            explanation:
              'Tomamos $\\Delta t \\to 0$ sobre el resultado de (b):',
            formulaKatex:
              'v_A(t) = A\'(t) = \\lim_{\\Delta t \\to 0} \\pi(18t + 9\\Delta t + 12) = \\pi(18t + 12)',
            resultKatex: 'A\'(t) = 6\\pi(3t + 2)\\text{ cm}^2/\\text{min}',
            didacticNotes: [
              'Nota sobre unidades de la guía impresa: la hoja de respuestas (p. 56) escribe por errata `m / seg` en (c) y (d), aunque el enunciado fija $t$ en minutos y $r$ en centímetros. Numéricamente $6\\pi(3t+2)$ coincide con la guía.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Velocidad Instantánea como Límite del Cociente Incremental',
      formula: 'v_i(t) = \\lim_{\\Delta t \\to 0} \\frac{\\Delta y}{\\Delta t}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Responder solo el valor de A(t) sin expresar ΔA/Δt en (b)',
        mistakeType: 'Confusión función vs tasa de cambio',
        explanation:
          'La velocidad media depende tanto de $t$ como del ancho $\\Delta t$ del intervalo; recién al tomar $\\Delta t \\to 0$ desaparece $\\Delta t$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Notá que $A\'(t) = 6\\pi(3t + 2) = 2\\pi r(t) \\cdot r\'(t)$: exactamente la longitud de la circunferencia multiplicada por la rapidez con la que crece el radio.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-03',
        author: 'Camila P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué la respuesta impresa dice `m / seg` si el enunciado hablaba de minutos y cm?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es un error tipográfico de unidades en la planilla de respuestas; las unidades coherentes con el enunciado son $\\text{cm/min}$ para el radio y $\\text{cm}^2/\\text{min}$ para el área.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 3 cm/min; b) π(18t + 9Δt + 12) cm²/min; c) 3 cm/min; d) 6π(3t + 2) cm²/min.',
      katex:
        '\\text{a) } 3 \\;;\\; \\text{b) } \\pi(18t+9\\Delta t+12) \\;;\\; \\text{c) } 3\\text{ cm/min} \\;;\\; \\text{d) } 6\\pi(3t+2)\\text{ cm}^2/\\text{min}',
    },
  },

  // =========================================================================
  // PROBLEMA 4: TIRO VERTICAL DE UNA PIEDRA (9 INCISOS a–i)
  // =========================================================================
  {
    id: 'am1-tp4-1-04',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Tiro Vertical — Posición, Altura Máxima y Velocidades (9 Incisos)',
    shortTitle: 'Tiro vertical f(t) = -t² + 4t + 5',
    shortSummary:
      'Analizar el movimiento vertical f(t) = -t² + 4t + 5: posición inicial, gráfica, altura máxima, tiempos, velocidades medias antes y después del vértice, signos y velocidad instantánea en la cima.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Tiro Vertical', 'Velocidad Media', 'Velocidad Instantánea', 'Altura Máxima'],
    statement: `Una piedra es lanzada verticalmente hacia arriba. Su posición con respecto al tiempo está dada por la función $f(t) = -t^2 + 4t + 5$, considerando el tiempo en segundos y la posición en metros:
a) Calcular la posición inicial de la piedra.
b) Graficar la función posición en función del tiempo.
c) Hallar la altura máxima que alcanza la piedra.
d) Hallar el tiempo que tarda en alcanzar esa altura.
e) Hallar el tiempo que tarda en caer al suelo.
f) Hallar la velocidad media entre el tiempo en que alcanza altura máxima y un segundo antes.
g) Hallar la velocidad media entre el tiempo en que alcanza altura máxima y un segundo después.
h) Interpretar el signo de la velocidad en f) y en g).
i) Hallar la velocidad instantánea en el tiempo que alcanza la altura máxima.`,
    initialData: [
      {
        label: 'Función posición',
        symbol: 'f(t)',
        value: '-t^2 + 4t + 5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Parábola cuadrática en $[0; 5]$ cuyo vértice da $(t_{\\text{máx}}; h_{\\text{máx}})$ y su raíz positiva da el impacto en el suelo.',
        mentionInStatement: 'f(t) = -t^2 + 4t + 5',
      },
      {
        label: 'Dominio temporal',
        symbol: '\\Dom(f)',
        value: '[0; 5]',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Comienza en el lanzamiento $t = 0\\text{ s}$ y termina al tocar el suelo ($f(5) = 0\\text{ m}$).',
        mentionInStatement: 'tiempo en segundos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Posición Vertical f(t) = -t² + 4t + 5 y Tangente Horizontal en t = 2 s',
      subtitle: 'En la altura máxima (2; 9) la tangente es horizontal (vᵢ = 0 m/s); entre t=1 y t=2 sube (vₘ = +1) y entre t=2 y t=3 baja (vₘ = -1).',
      xLabel: 't (s)',
      yLabel: 'f(t) (m)',
      xRange: [-0.2, 5.5],
      yRange: [-0.5, 10.5],
      probeInitial: 2,
      derivativeConfig: {
        x0: 2,
        expr: '-x * x + 4 * x + 5',
        showSecant: true,
        secantHInitial: -1,
      },
      curves: [
        { id: 'pos', label: 'f(t) = -t² + 4t + 5', expr: '-x * x + 4 * x + 5', domain: [0, 5], color: '#38bdf8' },
      ],
      points: [
        { x: 0, y: 5, label: 'Inicio (0; 5)', style: 'closed', color: '#34d399' },
        { x: 1, y: 8, label: '(1; 8)', style: 'closed', color: '#fbbf24' },
        { x: 2, y: 9, label: 'Altura máx (2; 9)', style: 'critical', color: '#f43f5e' },
        { x: 3, y: 8, label: '(3; 8)', style: 'closed', color: '#fbbf24' },
        { x: 5, y: 0, label: 'Suelo (5; 0)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Cinemática vertical parabólica: $f(t) = -(t - 2)^2 + 9$ describe ascenso hasta el vértice ($t = 2\\text{ s}$, $v = 0$) y descenso posterior hasta el suelo ($t = 5\\text{ s}$).',
      referenceSystem:
        'Tiempo $t \\in [0; 5]\\text{ s}$; posición $f(t)$ medida en metros hacia arriba desde el suelo ($f = 0$).',
      roadmap:
        'Evaluar $f(0)$ (a) → completar cuadrados $-(t-2)^2 + 9$ para graficar y hallar vértice $(2; 9)$ (b, c, d) → resolver $f(t) = 0$ (e) → calcular $v_m$ en $[1; 2]$ y $[2; 3]$ e interpretar signos (f, g, h) → calcular $f\'(2)$ por definición (i).',
    },
    glossary: [
      {
        symbol: 'h_{\\text{máx}}',
        name: 'Altura máxima',
        description: 'Ordenada del vértice de la parábola $-(t-2)^2 + 9$.',
        value: '9\\text{ m}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v(2)',
        name: 'Velocidad instantánea en la cima',
        description: 'Límite del cociente incremental en $t = 2\\text{ s}$; la recta tangente es horizontal.',
        value: '0\\text{ m/s}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Posición inicial de la piedra',
        questionPrompt: 'Calcular la posición inicial de la piedra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en $t = 0$',
            explanation: 'Reemplazamos $t = 0$ en la función posición:',
            formulaKatex: 'f(0) = -0^2 + 4(0) + 5 = 5\\text{ m}',
            resultKatex: 'f(0) = 5\\text{ m}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Gráfica de la posición en función del tiempo',
        questionPrompt: 'Graficar f(t) en función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Forma Canónica y Puntos Clave en $[0; 5]$',
            explanation:
              'Completamos cuadrados para identificar vértice, intersecciones y dominio físico $[0; 5]$:',
            formulaKatex: 'f(t) = -(t^2 - 4t + 4) + 9 = -(t - 2)^2 + 9',
            resultKatex: '\\text{Arco parabólico de } (0; 5) \\text{ a } (5; 0) \\text{ con vértice } (2; 9)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Altura máxima alcanzada',
        questionPrompt: 'Hallar la altura máxima que alcanza la piedra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Lectura del Vértice',
            explanation:
              'Como $-(t - 2)^2 \\le 0$ para todo $t$, la altura máxima es la ordenada del vértice:',
            formulaKatex: 'f(t) = -(t - 2)^2 + 9 \\le 9',
            resultKatex: 'h_{\\text{máx}} = 9\\text{ m}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Tiempo en alcanzar la altura máxima',
        questionPrompt: 'Hallar el tiempo que tarda en alcanzar esa altura.',
        steps: [
          {
            stepNumber: 1,
            title: 'Abscisa del Vértice',
            explanation: 'El máximo $9\\text{ m}$ se alcanza cuando $t - 2 = 0$:',
            formulaKatex: 't - 2 = 0 \\implies t = 2\\text{ s}',
            resultKatex: 't = 2\\text{ s}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Tiempo que tarda en caer al suelo',
        questionPrompt: 'Hallar el tiempo que tarda en caer al suelo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Raíz Positiva de $f(t) = 0$',
            explanation: 'Igualamos la altura a cero:',
            formulaKatex: '-t^2 + 4t + 5 = 0 \\iff t^2 - 4t - 5 = 0 \\iff (t - 5)(t + 1) = 0',
            resultKatex: 't = 5\\text{ s} \\quad (\\text{se descarta } t = -1 < 0)',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Velocidad media entre $t = 2\\text{ s}$ y un segundo antes ($t = 1\\text{ s}$)',
        questionPrompt: 'Hallar la velocidad media entre t=2 y t=1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental en $[1; 2]$',
            explanation: 'Calculamos $f(1) = -1 + 4 + 5 = 8\\text{ m}$ y $f(2) = 9\\text{ m}$:',
            formulaKatex: 'v_m = \\frac{f(2) - f(1)}{2 - 1} = \\frac{9 - 8}{1}',
            resultKatex: 'v_m = 1\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Velocidad media entre $t = 2\\text{ s}$ y un segundo después ($t = 3\\text{ s}$)',
        questionPrompt: 'Hallar la velocidad media entre t=2 y t=3.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental en $[2; 3]$',
            explanation: 'Calculamos $f(3) = -9 + 12 + 5 = 8\\text{ m}$ y $f(2) = 9\\text{ m}$:',
            formulaKatex: 'v_m = \\frac{f(3) - f(2)}{3 - 2} = \\frac{8 - 9}{1}',
            resultKatex: 'v_m = -1\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Interpretación del signo de la velocidad en (f) y en (g)',
        questionPrompt: 'Interpretar el signo de la velocidad en f) y en g).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sentido del Movimiento respecto del Eje Vertical',
            explanation:
              'El signo indica el sentido del desplazamiento en el eje vertical positivo hacia arriba:',
            formulaKatex:
              'v_m > 0 \\text{ en } [1; 2]: \\text{la piedra asciende} \\quad ; \\quad v_m < 0 \\text{ en } [2; 3]: \\text{la piedra desciende}',
            resultKatex: '+1\\text{ m/s (subida)} \\quad ; \\quad -1\\text{ m/s (bajada)}',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Velocidad instantánea en el tiempo de altura máxima ($t = 2\\text{ s}$)',
        questionPrompt: 'Hallar la velocidad instantánea en t = 2 s.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivada por Definición en $t = 2$',
            explanation:
              'Calculamos $v_i(2) = f\'(2)$ como límite del cociente incremental:',
            formulaKatex:
              'v_i(2) = \\lim_{\\Delta t \\to 0} \\frac{f(2 + \\Delta t) - f(2)}{\\Delta t} = \\lim_{\\Delta t \\to 0} \\frac{[-(2+\\Delta t)^2 + 4(2+\\Delta t) + 5] - 9}{\\Delta t}',
            substitutionKatex:
              '= \\lim_{\\Delta t \\to 0} \\frac{-4 - 4\\Delta t - \\Delta t^2 + 8 + 4\\Delta t + 5 - 9}{\\Delta t} = \\lim_{\\Delta t \\to 0} \\frac{-\\Delta t^2}{\\Delta t} = \\lim_{\\Delta t \\to 0} (-\\Delta t)',
            resultKatex: 'v_i(2) = 0\\text{ m/s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Velocidad Media e Instantánea en Movimiento Rectilíneo',
      formula: 'v_m = \\frac{f(t_2)-f(t_1)}{t_2-t_1} \\quad ; \\quad v_i(t_0) = \\lim_{\\Delta t\\to 0} \\frac{f(t_0+\\Delta t)-f(t_0)}{\\Delta t}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Decir que la piedra llega al suelo en t = 4 s por simetría desde t = 0',
        mistakeType: 'Simetría mal aplicada',
        explanation:
          'Como la piedra partió de $f(0) = 5\\text{ m}$ (no desde el suelo $0\\text{ m}$), a los $4\\text{ s}$ vuelve a pasar por $5\\text{ m}$ y recién toca el suelo en $t = 5\\text{ s}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el punto más alto la piedra se detiene instantáneamente ($v_i = 0$) cambiando el signo de su velocidad de positivo a negativo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-04',
        author: 'Mateo L.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué la velocidad media entre $t=1$ y $t=2$ y entre $t=2$ y $t=3$ da exactamente opuestas ($+1$ y $-1$)?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por la simetría de la parábola $-(t-2)^2+9$ respecto de su eje $t = 2$: $f(1) = f(3) = 8\\text{ m}$, así que en $1\\text{ s}$ sube $1\\text{ m}$ y en el siguiente segundo baja $1\\text{ m}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f(0)=5 m; c) hm=9 m; d) t=2 s; e) t=5 s; f) vm=1 m/s; g) vm=-1 m/s; h) sube/baja; i) vi=0 m/s.',
      katex:
        '\\text{a) } 5\\text{ m} \\;;\\; \\text{c) } 9\\text{ m} \\;;\\; \\text{d) } 2\\text{ s} \\;;\\; \\text{e) } 5\\text{ s} \\;;\\; \\text{f) } 1\\text{ m/s} \\;;\\; \\text{g) } -1\\text{ m/s} \\;;\\; \\text{i) } 0\\text{ m/s}',
    },
  },

  // =========================================================================
  // PROBLEMA 5: CAÍDA LIBRE DE GALILEO (ESTIMACIÓN NUMÉRICA Y DERIVADA)
  // =========================================================================
  {
    id: 'am1-tp4-1-05',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Caída Libre de Galileo — Estimación de v(1) y Definición de Derivada',
    shortTitle: 'Caída libre e(t) = ½gt² en t = 1 s',
    shortSummary:
      'Estimar la velocidad instantánea en t = 1 s calculando velocidades medias en t = 0,9; 0,99; 1,01; 1,1 y calcularla exactamente por definición.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Caída Libre', 'Velocidad Media', 'Velocidad Instantánea', 'Definición de Derivada'],
    statement: `Galileo Galilei (1564–1642) determinó experimentalmente que el espacio recorrido por un cuerpo en caída libre es $e(t) = \\frac{1}{2} g t^2$, donde $e(t)$ es el espacio recorrido, $g$ es la aceleración de la gravedad ($g = 9{,}8\\text{ m/s}^2$) y $t$ es el tiempo.
a) A partir de la fórmula del espacio recorrido y recordando que $v_m = \\frac{\\Delta e}{\\Delta t}$, estimar el valor de la velocidad instantánea de un cuerpo en caída libre luego de $1$ segundo de recorrido, calculando la velocidad media entre $t = 1$ y los instantes: $t = 0{,}9$; $t = 0{,}99$; $t = 1{,}01$; $t = 1{,}1$.
b) Calcular la velocidad instantánea en el instante $t = 1\\text{ s}$ a partir de la definición de derivada de función en un punto.`,
    initialData: [
      {
        label: 'Espacio recorrido',
        symbol: 'e(t)',
        value: '\\frac{1}{2}gt^2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Con $g = 9{,}8\\text{ m/s}^2$ resulta $e(t) = 4{,}9 t^2$.',
        mentionInStatement: 'e(t) = \\frac{1}{2}gt^2',
      },
      {
        label: 'Gravedad estándar',
        symbol: 'g',
        value: '9{,}8',
        unit: 'm/s^2',
        colorKey: 'acceleration',
        whyThisData: 'Valor utilizado en la tabla oficial de respuestas de la guía ($4{,}9(t+1)$).',
        mentionInStatement: 'g es la aceleración de la gravedad',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Aproximación Secante → Tangente de e(t) = 4,9t² en t = 1 s',
      subtitle: 'Mové h hacia 0 y observá cómo la pendiente secante 4,9(2 + h) tiende a la pendiente tangente 9,8 m/s.',
      xLabel: 't (s)',
      yLabel: 'e(t) (m)',
      xRange: [0, 2],
      yRange: [0, 18],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: '4.9 * x * x',
        showSecant: true,
        secantHInitial: 0.1,
      },
      curves: [
        { id: 'freefall', label: 'e(t) = 4,9t²', expr: '4.9 * x * x', domain: [0, 2], color: '#38bdf8' },
      ],
      points: [
        { x: 1, y: 4.9, label: '(1; 4,9)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Aproximación numérica bilateral de una derivada ($\\lim_{t\\to 1}\\frac{e(t)-e(1)}{t-1}$) mediante cocientes incrementales en entornos cada vez más estrechos alrededor de $t = 1\\text{ s}$, seguida del cálculo exacto.',
      referenceSystem:
        'Eje vertical hacia abajo con $g = 9{,}8\\text{ m/s}^2$ ($e(t) = 4{,}9t^2$).',
      roadmap:
        'Simplificar $v_m(t) = \\frac{4{,}9(t^2-1)}{t-1} = 4{,}9(t+1)$ → evaluar la tabla para $t = 0{,}9; 0{,}99; 1{,}01; 1{,}1$ (a) → calcular $e\'(1)$ por definición $\\lim_{t\\to 1}$ (b).',
    },
    glossary: [
      {
        symbol: 'v_m(t)',
        name: 'Velocidad media entre 1 y t',
        description: 'Cociente incremental simplificado a $4{,}9(t + 1)$ para $t \\ne 1$.',
        value: '4{,}9(t+1)\\text{ m/s}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Tabla de Velocidades Medias y Estimación en $t = 1\\text{ s}$',
        questionPrompt: 'Estimar la velocidad instantánea en t=1 calculando las velocidades medias indicadas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo Simplificado y Tabla Oficial',
            explanation:
              'Con $g = 9{,}8\\text{ m/s}^2$, $e(t) = 4{,}9t^2$ y $e(1) = 4{,}9\\text{ m}$. Para $t \\ne 1$, la velocidad media entre $1$ y $t$ vale $v_m = \\frac{4{,}9(t^2 - 1)}{t - 1} = 4{,}9(t + 1)$:',
            formulaKatex:
              '\\begin{array}{c|cccc} t\\,[\\text{s}] & 0{,}9 & 0{,}99 & 1{,}01 & 1{,}1 \\\\ \\hline v_m\\,[\\text{m/s}] & 9{,}31 & 9{,}751 & 9{,}849 & 10{,}29 \\end{array}',
            resultKatex: '\\text{Estimación bilateral: } v_i(1) \\approx 9{,}8\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Instantánea en $t = 1\\text{ s}$ por Definición',
        questionPrompt: 'Calcular la velocidad instantánea en t=1 s a partir de la definición de derivada.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite del Cociente Incremental en $t = 1$',
            explanation:
              'Aplicamos la definición $e\'(1) = \\lim_{t \\to 1} \\frac{e(t) - e(1)}{t - 1}$:',
            formulaKatex:
              'v_i(1) = e\'(1) = \\lim_{t \\to 1} \\frac{\\frac{1}{2} g t^2 - \\frac{1}{2} g (1)^2}{t - 1} = \\lim_{t \\to 1} \\frac{\\frac{1}{2}g(t - 1)(t + 1)}{t - 1}',
            substitutionKatex: '= \\lim_{t \\to 1} \\frac{1}{2} g (t + 1) = \\frac{1}{2} g (2) = g',
            resultKatex: 'v_i(1) = 9{,}8\\text{ m/s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Derivada en x = a (Forma Alternativa)',
      formula: 'f\'(a) = \\lim_{x \\to a} \\frac{f(x) - f(a)}{x - a}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Usar g = 10 en lugar de 9,8 al contrastar con la tabla de la guía',
        mistakeType: 'Valor de constante física',
        explanation:
          'En Análisis Matemático I la guía utiliza $g = 9{,}8\\text{ m/s}^2$, por eso la tabla da $9{,}31; 9{,}751; 9{,}849; 10{,}29$ y $v_i(1) = 9{,}8\\text{ m/s}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Observá que la estimación de $v_i(1)$ queda acorralada entre $9{,}751$ (izquierda) y $9{,}849$ (derecha), cuyo promedio es exactamente $9{,}800\\text{ m/s}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-05',
        author: 'Sofía M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿En el inciso b) puedo usar $\\Delta t \\to 0$ con $e(1 + \\Delta t)$ en vez de $t \\to 1$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, ambas formas son equivalentes: $\\lim_{\\Delta t\\to 0} \\frac{\\frac{1}{2}g(1+\\Delta t)^2 - \\frac{1}{2}g}{\\Delta t} = \\lim_{\\Delta t\\to 0} \\frac{1}{2}g(2 + \\Delta t) = g = 9{,}8\\text{ m/s}$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) vm = 9,31; 9,751; 9,849; 10,29 m/s (estima 9,8 m/s); b) vi(1) = 9,8 m/s.',
      katex:
        '\\text{a) } 9{,}31;\\; 9{,}751;\\; 9{,}849;\\; 10{,}29\\text{ m/s} \\quad ; \\quad \\text{b) } v_i(1) = 9{,}8\\text{ m/s}',
    },
  },

  // =========================================================================
  // PROBLEMA 6: FERMENTADOR DE BACTERIAS m(t) = t² + 3
  // =========================================================================
  {
    id: 'am1-tp4-1-06',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Cultivo Bacteriano en Fermentador — Aumento y Rapidez de Crecimiento',
    shortTitle: 'Cultivo bacteriano m(t) = t² + 3',
    shortSummary:
      'Para la masa m(t) = t² + 3 gramos (t en horas), calcular Δm en [3; 3,02], aumento medio, rapidez en t=3 h por definición y masa inicial.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Biología', 'Cociente Incremental', 'Rapidez de Crecimiento', 'Derivada en un Punto'],
    statement: `Un cultivo de bacterias se desarrolla en un fermentador cuya masa en función del tiempo está expresada por $m(t) = t^2 + 3$ gramos ($t$ en horas). Calcular:
a) El aumento de la masa en el intervalo de tiempo $[3; 3{,}02]$ (horas).
b) El aumento medio de la masa de bacterias en el intervalo anterior.
c) La rapidez de crecimiento en el instante $t = 3$ horas.
d) La masa inicial de bacterias.`,
    initialData: [
      {
        label: 'Masa de bacterias',
        symbol: 'm(t)',
        value: 't^2 + 3',
        unit: 'g',
        colorKey: 'distance',
        whyThisData: 'Modelo cuadrático con inóculo inicial $m(0) = 3\\text{ g}$ y tiempo $t \\ge 0$ en horas.',
        mentionInStatement: 'm(t) = t^2 + 3 gramos',
      },
      {
        label: 'Intervalo de medición',
        symbol: '[t_1; t_2]',
        value: '[3; 3{,}02]',
        unit: 'h',
        colorKey: 'time',
        whyThisData: 'Intervalo pequeño de ancho $\\Delta t = 0{,}02\\text{ h}$ para aproximar la rapidez en $t = 3\\text{ h}$.',
        mentionInStatement: '[3, 3.02] (horas)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Masa Bacteriana m(t) = t² + 3 y Rapidez Instantánea en t = 3 h',
      subtitle: 'En [3; 3,02] el aumento medio es 6,02 g/h, muy cercano a la rapidez instantánea m\'(3) = 6 g/h.',
      xLabel: 't (h)',
      yLabel: 'm(t) (g)',
      xRange: [0, 4.5],
      yRange: [0, 22],
      probeInitial: 3,
      derivativeConfig: {
        x0: 3,
        expr: 'x * x + 3',
        showSecant: true,
        secantHInitial: 0.02,
      },
      curves: [
        { id: 'mass', label: 'm(t) = t² + 3', expr: 'x * x + 3', domain: [0, 4.5], color: '#38bdf8' },
      ],
      points: [
        { x: 0, y: 3, label: 'Inóculo inicial (0; 3)', style: 'closed', color: '#34d399' },
        { x: 3, y: 12, label: '(3; 12)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Diferencia entre incremento absoluto $\\Delta m$, tasa media $\\Delta m / \\Delta t$, tasa instantánea $m\'(3)$ y valor inicial $m(0)$.',
      referenceSystem:
        'Tiempo $t \\ge 0$ en horas ($\\text{h}$), masa $m$ en gramos ($\\text{g}$), rapidez de crecimiento en $\\text{g/h}$.',
      roadmap:
        'Calcular $\\Delta m = m(3{,}02) - m(3)$ (a) → dividir por $0{,}02$ (b) → evaluar $\\lim_{h\\to 0}\\frac{m(3+h)-m(3)}{h}$ (c) → evaluar $m(0)$ (d).',
    },
    glossary: [
      {
        symbol: 'm\'(3)',
        name: 'Rapidez de crecimiento en t = 3 h',
        description: 'Derivada de la masa en $t = 3\\text{ h}$.',
        value: '6\\text{ g/h}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aumento de la masa en $[3; 3{,}02]$',
        questionPrompt: 'Calcular el aumento de masa en [3; 3,02].',
        steps: [
          {
            stepNumber: 1,
            title: 'Incremento Absoluto $\\Delta m$',
            explanation: 'Restamos $m(3) = 12\\text{ g}$ de $m(3{,}02) = 3{,}02^2 + 3 = 12{,}1204\\text{ g}$:',
            formulaKatex: '\\Delta m = m(3{,}02) - m(3) = (9{,}1204 + 3) - (9 + 3)',
            resultKatex: '\\Delta m = 0{,}1204\\text{ g}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aumento medio en $[3; 3{,}02]$',
        questionPrompt: 'Calcular el aumento medio de la masa en el intervalo anterior.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental $\\Delta m / \\Delta t$',
            explanation: 'Dividimos $\\Delta m$ por $\\Delta t = 3{,}02 - 3 = 0{,}02\\text{ h}$:',
            formulaKatex: '\\frac{\\Delta m}{\\Delta t} = \\frac{0{,}1204\\text{ g}}{0{,}02\\text{ h}}',
            resultKatex: '\\frac{\\Delta m}{\\Delta t} = 6{,}02\\text{ g/h}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Rapidez de crecimiento en $t = 3$ horas',
        questionPrompt: 'Calcular la rapidez de crecimiento en t = 3 horas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivada por Definición en $t = 3$',
            explanation: 'Calculamos $m\'(3) = \\lim_{h\\to 0}\\frac{m(3+h)-m(3)}{h}$:',
            formulaKatex:
              'm\'(3) = \\lim_{h\\to 0} \\frac{(3 + h)^2 + 3 - 12}{h} = \\lim_{h\\to 0} \\frac{9 + 6h + h^2 - 9}{h} = \\lim_{h\\to 0}(6 + h)',
            resultKatex: 'm\'(3) = 6\\text{ g/h}',
            didacticNotes: [
              'En la hoja de respuestas impresa (p. 56) se escribe por errata `gr` en (b) y `gr / seg` en (c); dado que el tiempo está en horas, las unidades físicas correctas son $\\text{g/h}$.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Masa inicial de bacterias',
        questionPrompt: 'Calcular la masa inicial de bacterias.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en $t = 0$',
            explanation: 'El inóculo inicial corresponde a $t = 0\\text{ h}$:',
            formulaKatex: 'm(0) = 0^2 + 3 = 3\\text{ g}',
            resultKatex: 'm(0) = 3\\text{ g}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Incremento vs. Tasa Media vs. Tasa Instantánea',
      formula: '\\Delta m = m(t+\\Delta t) - m(t) \\quad ; \\quad \\bar{v} = \\frac{\\Delta m}{\\Delta t} \\quad ; \\quad m\'(t) = \\lim_{\\Delta t\\to 0} \\frac{\\Delta m}{\\Delta t}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Confundir el aumento absoluto Δm (0,1204 g) con el aumento medio (6,02 g/h)',
        mistakeType: 'Omisión de dividir por Δt',
        explanation:
          'El aumento absoluto es $\\Delta m$, mientras que el aumento medio exige dividir por $\\Delta t = 0{,}02\\text{ h}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Verificá siempre la coherencia de tus números: el aumento medio en $[3; 3{,}02]$ es $6{,}02\\text{ g/h}$, apenas $0{,}02$ por encima de la rapidez instantánea $6\\text{ g/h}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-06',
        author: 'Leandro V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en (c) las respuestas de la guía dicen `6 gr / seg`?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es un error de tipeo de unidades en la respuesta impresa: el enunciado dice explícitamente `[3, 3.02] (horas)` y `t = 3 horas`, así que la unidad correcta es $\\text{g/h}$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Δm = 0,1204 g; b) 6,02 g/h; c) 6 g/h; d) 3 g.',
      katex: '\\text{a) } 0{,}1204\\text{ g} \\quad ; \\quad \\text{b) } 6{,}02\\text{ g/h} \\quad ; \\quad \\text{c) } 6\\text{ g/h} \\quad ; \\quad \\text{d) } 3\\text{ g}',
    },
  },

  // =========================================================================
  // PROBLEMA 7: RECTAS SECANTES Y RECTA TANGENTE DE f(x) = x³ + 1 EN x = 1
  // =========================================================================
  {
    id: 'am1-tp4-1-07',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Secantes Progresivas hacia la Tangente de f(x) = x³ + 1 en x = 1',
    shortTitle: 'Secantes y tangente de x³+1 en x=1',
    shortSummary:
      'Calcular pendientes y ecuaciones de rectas secantes para x = 2; 0; 1,5; 0,5 y 1+Δx, obtener la pendiente tangente en x = 1 e interpretar gráficamente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Recta Secante', 'Recta Tangente', 'Cociente Incremental', 'Interpretación Geométrica'],
    statement: `Dada la función $f(x) = x^3 + 1$:
a) Halle la pendiente de la recta secante entre los puntos del gráfico de abscisa $x = 1$ y $x = 2$ y la ecuación de dicha recta.
b) Halle la pendiente de la recta secante entre los puntos del gráfico de abscisa $x = 1$ y $x = 0$ y la ecuación de dicha recta.
c) Halle la pendiente de la recta secante entre los puntos del gráfico de abscisa $x = 1$ y $x = 1{,}5$ y la ecuación de dicha recta.
d) Halle la pendiente de la recta secante entre los puntos del gráfico de abscisa $x = 1$ y $x = 0{,}5$ y la ecuación de dicha recta.
e) Halle la pendiente de la recta secante entre los puntos del gráfico de abscisa $x = 1$ y $x = 1 + \\Delta x$.
f) Halle la pendiente de la recta tangente al gráfico de la función en $x = 1$.
g) Interpretar los ítems anteriores en un gráfico.`,
    initialData: [
      {
        label: 'Función dada',
        symbol: 'f(x)',
        value: 'x^3 + 1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Pasa por $P_0 = (1; 2)$, punto fijo alrededor del cual pivotan las rectas secantes.',
        mentionInStatement: 'f(x) = x^3 + 1',
      },
      {
        label: 'Pendiente secante general',
        symbol: 'm(\\Delta x)',
        value: '3 + 3\\Delta x + \\Delta x^2',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Resume en una sola fórmula todos los incisos a, b, c, d al reemplazar $\\Delta x = 1; -1; 0{,}5; -0{,}5$.',
        mentionInStatement: 'x=1 y x=1+Δx',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Secantes Convergiendo a la Recta Tangente en (1; 2) para x³ + 1',
      subtitle: 'Deslizá h = Δx para reproducir las secantes de los incisos a (h=1), b (h=-1), c (h=0,5), d (h=-0,5) y la tangente (h→0, m=3).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.5, 2.5],
      yRange: [-1, 10],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'pow(x, 3) + 1',
        showSecant: true,
        secantHInitial: 0.5,
      },
      curves: [
        { id: 'f7', label: 'f(x) = x³ + 1', expr: 'pow(x, 3) + 1', color: '#38bdf8' },
        { id: 'tan7', label: 'Tangente en (1; 2): y = 3x - 1', expr: '3 * x - 1', color: '#34d399', dashed: true },
      ],
      points: [
        { x: 1, y: 2, label: 'P₀ (1; 2)', style: 'closed', color: '#34d399' },
        { x: 2, y: 9, label: '(2; 9)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Paso geométrico de la secante a la tangente: al acercar $x = 1 + \\Delta x$ al punto fijo $P_0 = (1; 2)$, las rectas secantes tienden a la recta tangente cuya pendiente es el límite $m_t = \\lim_{\\Delta x\\to 0} m(\\Delta x)$.',
      referenceSystem:
        'Ecuación punto-pendiente en $(1; 2)$: $y - 2 = m(x - 1) \\iff y = mx + (2 - m)$.',
      roadmap:
        'Calcular $m$ y recta secante para $x=2, 0, 1{,}5, 0{,}5$ (a–d) → hallar $m(\\Delta x)$ general (e) → tomar $\\lim_{\\Delta x \\to 0}$ (f) → interpretar geométricamente (g).',
    },
    glossary: [
      {
        symbol: 'm_t = f\'(1)',
        name: 'Pendiente de la recta tangente',
        description: 'Límite de la pendiente secante cuando $\\Delta x \\to 0$.',
        value: '3',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Secante entre $x = 1$ y $x = 2$',
        questionPrompt: 'Hallar pendiente y ecuación de la secante entre x=1 y x=2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de Pendiente y Recta',
            explanation: 'Con $f(1) = 2$ y $f(2) = 9$:',
            formulaKatex: 'm = \\frac{f(2) - f(1)}{2 - 1} = \\frac{9 - 2}{1} = 7',
            substitutionKatex: 'y - 2 = 7(x - 1) \\iff y = 7x - 5',
            resultKatex: 'm = 7 \\quad ; \\quad y = 7x - 5',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Secante entre $x = 1$ y $x = 0$',
        questionPrompt: 'Hallar pendiente y ecuación de la secante entre x=1 y x=0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de Pendiente y Recta',
            explanation: 'Con $f(1) = 2$ y $f(0) = 1$:',
            formulaKatex: 'm = \\frac{f(0) - f(1)}{0 - 1} = \\frac{1 - 2}{-1} = 1',
            substitutionKatex: 'y - 2 = 1(x - 1) \\iff y = x + 1',
            resultKatex: 'm = 1 \\quad ; \\quad y = x + 1',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Secante entre $x = 1$ y $x = 1{,}5$',
        questionPrompt: 'Hallar pendiente y ecuación de la secante entre x=1 y x=1,5.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de Pendiente y Recta',
            explanation: 'Con $f(1{,}5) = 1{,}5^3 + 1 = 4{,}375$:',
            formulaKatex: 'm = \\frac{4{,}375 - 2}{1{,}5 - 1} = \\frac{2{,}375}{0{,}5} = 4{,}75',
            substitutionKatex: 'y - 2 = 4{,}75(x - 1) \\iff y = 4{,}75x - 2{,}75',
            resultKatex: 'm = 4{,}75 \\quad ; \\quad y = 4{,}75x - 2{,}75',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Secante entre $x = 1$ y $x = 0{,}5$',
        questionPrompt: 'Hallar pendiente y ecuación de la secante entre x=1 y x=0,5.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de Pendiente y Recta',
            explanation: 'Con $f(0{,}5) = 0{,}5^3 + 1 = 1{,}125$:',
            formulaKatex: 'm = \\frac{1{,}125 - 2}{0{,}5 - 1} = \\frac{-0{,}875}{-0{,}5} = 1{,}75',
            substitutionKatex: 'y - 2 = 1{,}75(x - 1) \\iff y = 1{,}75x + 0{,}25',
            resultKatex: 'm = 1{,}75 \\quad ; \\quad y = 1{,}75x + 0{,}25',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Pendiente secante entre $x = 1$ y $x = 1 + \\Delta x$',
        questionPrompt: 'Hallar la pendiente de la recta secante entre x=1 y x=1+Δx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Expresión General en Función de $\\Delta x$',
            explanation: 'Desarrollamos $(1 + \\Delta x)^3 + 1 - 2$ para $\\Delta x \\ne 0$:',
            formulaKatex:
              'm(\\Delta x) = \\frac{(1 + \\Delta x)^3 + 1 - 2}{\\Delta x} = \\frac{1 + 3\\Delta x + 3\\Delta x^2 + \\Delta x^3 - 1}{\\Delta x}',
            resultKatex: 'm = 3 + 3\\Delta x + \\Delta x^2',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Pendiente de la recta tangente en $x = 1$',
        questionPrompt: 'Hallar la pendiente de la recta tangente en x=1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite $\\Delta x \\to 0$',
            explanation: 'Tomamos límite cuando $\\Delta x \\to 0$ sobre $m(\\Delta x)$:',
            formulaKatex: 'm_t = \\lim_{\\Delta x \\to 0} (3 + 3\\Delta x + \\Delta x^2) = 3',
            resultKatex: 'm_t = 3 \\quad (\\text{recta tangente: } y = 3x - 1)',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Interpretación gráfica de los ítems anteriores',
        questionPrompt: 'Interpretar los ítems anteriores en un gráfico.',
        steps: [
          {
            stepNumber: 1,
            title: 'Convergencia de Secantes hacia la Tangente',
            explanation:
              'Las pendientes por derecha ($7 \\to 4{,}75$) decrecen hacia $3$ y las pendientes por izquierda ($1 \\to 1{,}75$) crecen hacia $3$. Geométricamente, al tender $\\Delta x \\to 0$, el segundo punto $(1+\\Delta x; f(1+\\Delta x))$ se desliza sobre la cúbica hacia $P_0(1; 2)$ y las rectas secantes rotan hasta coincidir en la posición límite con la recta tangente $y = 3x - 1$.',
            formulaKatex: '1 < 1{,}75 < m_t = 3 < 4{,}75 < 7',
            resultKatex: '\\text{Posición límite: tangente } y = 3x - 1',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Pendiente de Recta Tangente como Límite de Secantes',
      formula: 'm_t = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 12–13 de 26',
    },
    examTraps: [
      {
        title: 'Dar solo la pendiente sin la ecuación de la recta secante en (a)-(d)',
        mistakeType: 'Respuesta incompleta',
        explanation:
          'Los incisos (a)-(d) piden tanto la pendiente $m$ como la ecuación $y = mx + b$ de cada recta secante.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Usá el deslizador $h = \\Delta x$ del laboratorio superior para ver en tiempo real cómo cada secante rota alrededor de $(1; 2)$ hasta fundirse con la recta tangente.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-07',
        author: 'Martín A.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo se obtiene rápido la ordenada al origen $b$ de cada secante?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como todas pasan por $(1; 2)$, usando $y - 2 = m(x - 1)$ resulta inmediatamente $b = 2 - m$. Por ejemplo para $m = 4{,}75$, $b = 2 - 4{,}75 = -2{,}75$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) m=7, y=7x-5; b) m=1, y=x+1; c) m=4,75, y=4,75x-2,75; d) m=1,75, y=1,75x+0,25; e) m=3+3Δx+Δx²; f) mt=3.',
      katex:
        '\\text{a) } m=7,\\; y=7x-5 \\;;\\; \\text{b) } m=1,\\; y=x+1 \\;;\\; \\text{c) } m=4{,}75 \\;;\\; \\text{d) } m=1{,}75 \\;;\\; \\text{e) } 3+3\\Delta x+\\Delta x^2 \\;;\\; \\text{f) } m_t=3',
    },
  },

  // =========================================================================
  // PROBLEMA 8: RECTAS TANGENTES POR DEFINICIÓN DE DERIVADA (8 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp4-1-08',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Pendientes y Rectas Tangentes por Definición de Derivada (8 Incisos)',
    shortTitle: 'Rectas tangentes por definición (8a–8h)',
    shortSummary:
      'Calcular por definición de derivada las pendientes y ecuaciones de rectas tangentes de 8 funciones elementales en los puntos indicados, y graficarlas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Definición de Derivada', 'Recta Tangente', 'Límite Notable', 'Conjugado'],
    statement: `I) Usando la definición de derivada, hallar las pendientes de las rectas tangentes a las siguientes curvas en los puntos que se indican y sus respectivas ecuaciones:
a) $y = 2x - 7$ en $(2; -3)$
b) $y = x^2$ en $(2; 4)$
c) $y = 2x^3$ en $(2; 16)$
d) $y = \\frac{1}{x}$ en $(2; \\frac{1}{2})$
e) $y = (x + 2)^{1/2}$ en $(2; 2)$
f) $y = \\ln(x)$ en $(1; 0)$
g) $y = \\sen(x)$ en $(0; 0)$
h) $y = \\frac{x}{x + 1}$ en $(1; 0{,}5)$
II) Graficar las curvas y las rectas tangentes.`,
    initialData: [
      {
        label: 'Ecuación de la recta tangente',
        symbol: 'y_t',
        value: 'f(x_0) + f\'(x_0)(x - x_0)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Una vez calculada $m = f\'(x_0)$ por cociente incremental, se reemplaza en el punto $(x_0; f(x_0))$.',
        mentionInStatement: 'pendientes de las rectas tangentes',
      },
      {
        label: 'Límites clave sin L\'Hôpital',
        symbol: '\\ln e \\;;\\; \\frac{\\sen h}{h}',
        value: '\\lim_{h\\to 0}(1+h)^{1/h}=e \\;;\\; \\lim_{h\\to 0}\\frac{\\sen h}{h}=1',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Resuelven algebraicamente los incisos (f) y (g) usando exclusivamente límites notables de Práctica 2.',
        mentionInStatement: 'Usando la definición de derivada',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Rectas Tangentes de 8e (√(x+2) en (2;2)), 8f (ln x en (1;0)) y 8g (sen x en (0;0))',
      subtitle: 'Explorá la tangente a y = ln(x) en (1; 0) de pendiente 1 (y = x - 1) y comparala con las curvas 8e y 8g.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.5, 5],
      yRange: [-2.5, 4],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'ln(x)',
        showSecant: true,
        secantHInitial: 0.8,
      },
      curves: [
        { id: 'c8f', label: '8f: ln(x)', expr: 'ln(x)', color: '#38bdf8' },
        { id: 't8f', label: 'Tangente 8f: y = x - 1', expr: 'x - 1', color: '#fbbf24', dashed: true },
        { id: 'c8e', label: '8e: √(x + 2)', expr: 'sqrt(x + 2)', color: '#34d399' },
        { id: 'c8g', label: '8g: sen(x)', expr: 'sin(x)', color: '#c084fc' },
      ],
      points: [
        { x: 1, y: 0, label: '8f: (1; 0), m=1', style: 'closed', color: '#38bdf8' },
        { x: 2, y: 2, label: '8e: (2; 2), m=1/4', style: 'closed', color: '#34d399' },
        { x: 0, y: 0, label: '8g: (0; 0), m=1', style: 'closed', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Cálculo de $m = f\'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}$ mediante métodos algebraicos y límites notables de TP 2 (sin usar todavía tabla de derivadas ni reglas prohibidas).',
      referenceSystem:
        'Punto de tangencia $(x_0; y_0)$ y ecuación $y - y_0 = m(x - x_0)$.',
      roadmap:
        'Resolver los 8 cocientes incrementales (factoreo en a–c, resta de fracciones en d y h, conjugado en e, número $e$ en f, límite trigonométrico fundamental en g) → armar las 8 rectas tangentes.',
    },
    glossary: [
      {
        symbol: 'f\'(x_0)',
        name: 'Pendiente de la recta tangente',
        description: 'Valor finito del límite del cociente incremental en $x_0$.',
        value: 'm = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$y = 2x - 7$ en $(2; -3)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental y Recta Tangente',
            explanation: 'Evaluamos en $x_0 = 2$:',
            formulaKatex: 'm = \\lim_{h\\to 0}\\frac{[2(2+h)-7] - (-3)}{h} = \\lim_{h\\to 0}\\frac{2h}{h} = 2',
            resultKatex: 'm = 2 \\quad ; \\quad y = 2(x - 2) - 3 = 2x - 7',
          },
        ],
      },
      {
        letter: 'b',
        title: '$y = x^2$ en $(2; 4)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental y Recta Tangente',
            explanation: 'Desarrollamos $(2+h)^2 - 4$:',
            formulaKatex: 'm = \\lim_{h\\to 0}\\frac{(2+h)^2 - 4}{h} = \\lim_{h\\to 0}\\frac{4h + h^2}{h} = \\lim_{h\\to 0}(4 + h) = 4',
            resultKatex: 'm = 4 \\quad ; \\quad y = 4(x - 2) + 4 = 4x - 4',
          },
        ],
      },
      {
        letter: 'c',
        title: '$y = 2x^3$ en $(2; 16)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental y Recta Tangente',
            explanation: 'Desarrollamos $2(2+h)^3 - 16$:',
            formulaKatex: 'm = \\lim_{h\\to 0}\\frac{2(8 + 12h + 6h^2 + h^3) - 16}{h} = \\lim_{h\\to 0}(24 + 12h + 2h^2) = 24',
            resultKatex: 'm = 24 \\quad ; \\quad y = 24(x - 2) + 16 = 24x - 32',
          },
        ],
      },
      {
        letter: 'd',
        title: '$y = \\frac{1}{x}$ en $(2; \\frac{1}{2})$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental y Recta Tangente',
            explanation: 'Sacamos común denominador en el numerador:',
            formulaKatex: 'm = \\lim_{h\\to 0}\\frac{\\frac{1}{2+h} - \\frac{1}{2}}{h} = \\lim_{h\\to 0}\\frac{2 - (2+h)}{2h(2+h)} = \\lim_{h\\to 0}\\frac{-1}{2(2+h)} = -\\frac{1}{4}',
            resultKatex: 'm = -\\frac{1}{4} \\quad ; \\quad y = -\\frac{1}{4}(x - 2) + \\frac{1}{2} = -\\frac{1}{4}x + 1',
          },
        ],
      },
      {
        letter: 'e',
        title: '$y = (x + 2)^{1/2}$ en $(2; 2)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conjugado y Recta Tangente',
            explanation: 'Multiplicamos por el conjugado $\\sqrt{4 + h} + 2$:',
            formulaKatex:
              'm = \\lim_{h\\to 0}\\frac{\\sqrt{4+h} - 2}{h}\\cdot\\frac{\\sqrt{4+h}+2}{\\sqrt{4+h}+2} = \\lim_{h\\to 0}\\frac{(4+h)-4}{h(\\sqrt{4+h}+2)} = \\lim_{h\\to 0}\\frac{1}{\\sqrt{4+h}+2} = \\frac{1}{4}',
            resultKatex: 'm = \\frac{1}{4} \\quad ; \\quad y = \\frac{1}{4}(x - 2) + 2 = \\frac{1}{4}x + \\frac{3}{2}',
          },
        ],
      },
      {
        letter: 'f',
        title: '$y = \\ln(x)$ en $(1; 0)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite del Número $e$ y Recta Tangente',
            explanation: 'Aplicamos propiedades de logaritmos y $\\lim_{h\\to 0}(1+h)^{1/h} = e$:',
            formulaKatex:
              'm = \\lim_{h\\to 0}\\frac{\\ln(1+h) - \\ln(1)}{h} = \\lim_{h\\to 0}\\ln\\left[(1+h)^{1/h}\\right] = \\ln e = 1',
            resultKatex: 'm = 1 \\quad ; \\quad y = 1(x - 1) + 0 = x - 1',
          },
        ],
      },
      {
        letter: 'g',
        title: '$y = \\sen(x)$ en $(0; 0)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite Trigonométrico Fundamental y Recta Tangente',
            explanation: 'Aplicamos $\\lim_{h\\to 0}\\frac{\\sen h}{h} = 1$:',
            formulaKatex: 'm = \\lim_{h\\to 0}\\frac{\\sen(0+h) - \\sen(0)}{h} = \\lim_{h\\to 0}\\frac{\\sen h}{h} = 1',
            resultKatex: 'm = 1 \\quad ; \\quad y = 1(x - 0) + 0 = x',
          },
        ],
      },
      {
        letter: 'h',
        title: '$y = \\frac{x}{x + 1}$ en $(1; 0{,}5)$',
        questionPrompt: 'Hallar pendiente y recta tangente por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental y Recta Tangente',
            explanation: 'Restamos las fracciones en el numerador:',
            formulaKatex:
              'm = \\lim_{h\\to 0}\\frac{\\frac{1+h}{2+h} - \\frac{1}{2}}{h} = \\lim_{h\\to 0}\\frac{2(1+h) - (2+h)}{2h(2+h)} = \\lim_{h\\to 0}\\frac{h}{2h(2+h)} = \\frac{1}{4}',
            resultKatex: 'm = \\frac{1}{4} \\quad ; \\quad y = \\frac{1}{4}(x - 1) + \\frac{1}{2} = \\frac{1}{4}x + \\frac{1}{4}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Recta Tangente por Cociente Incremental',
      formula: 'y - f(x_0) = f\'(x_0)(x - x_0) \\quad \\text{con } f\'(x_0) = \\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0)}{h}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 12–13 de 26',
    },
    examTraps: [
      {
        title: 'Usar reglas de derivación o L\'Hôpital cuando el enunciado exige "usando la definición"',
        mistakeType: 'Incumplimiento de consigna',
        explanation:
          'Cuando el parcial dice "por definición", escribir directamente $f\'(x)=2x$ invalida el ejercicio: debe mostrarse el límite del cociente incremental.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el inciso (f), recordá que $\\frac{1}{h}\\ln(1+h) = \\ln((1+h)^{1/h})$ convierte el cociente incremental directamente en $\\ln e = 1$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-08',
        author: 'Agustina D.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 8a, la recta tangente a $y = 2x - 7$ resulta la misma recta $y = 2x - 7$, ¿eso está bien?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, la recta tangente a cualquier función afín en cualquiera de sus puntos coincide exactamente con la propia recta.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) m=2, y=2x-7; b) m=4, y=4x-4; c) m=24, y=24x-32; d) m=-1/4, y=-x/4+1; e) m=1/4, y=x/4+3/2; f) m=1, y=x-1; g) m=1, y=x; h) m=1/4, y=x/4+1/4.',
      katex:
        '\\text{a) } y=2x-7 \\;;\\; \\text{b) } y=4x-4 \\;;\\; \\text{c) } y=24x-32 \\;;\\; \\text{d) } y=-\\tfrac{1}{4}x+1 \\;;\\; \\text{e) } y=\\tfrac{1}{4}x+\\tfrac{3}{2} \\;;\\; \\text{f) } y=x-1 \\;;\\; \\text{g) } y=x \\;;\\; \\text{h) } y=\\tfrac{1}{4}x+\\tfrac{1}{4}',
    },
  },

  // =========================================================================
  // PROBLEMA 9: DERIVABILIDAD EN (0; 0), PUNTOS ANGULOSOS/CUSPIDAL/TV Y DIRICHLET
  // =========================================================================
  {
    id: 'am1-tp4-1-09',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Derivabilidad en (0; 0), Puntos No Derivables y Funciones m(x), n(x)',
    shortTitle: 'Derivabilidad en (0;0) y m(x), n(x)',
    shortSummary:
      'Analizar continuidad y derivabilidad en (0; 0) de f, g, h, r, s, t (angulosos, tangente vertical y cuspidal) y probar que x·h(x) es continua solo en 0 y x²·h(x) derivable solo en 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 4 - 1ª Parte)',
    difficulty: 'Avanzado',
    tags: ['Derivabilidad', 'Continuidad Previa', 'Punto Anguloso', 'Tangente Vertical', 'Dirichlet'],
    statement: `Dadas las siguientes funciones definidas sobre $\\R$:
$f(x) = \\begin{cases} -x & \\text{si } x \\le 0 \\\\ x^2 & \\text{si } x > 0 \\end{cases}$, $g(x) = \\begin{cases} 0 & \\text{si } x \\le 0 \\\\ x^2 & \\text{si } x > 0 \\end{cases}$, $h(x) = \\begin{cases} 1 & \\text{si } x \\in \\Q \\\\ 0 & \\text{si } x \\in \\R - \\Q \\end{cases}$, $r(x) = \\sqrt[3]{x}$, $s(x) = \\sqrt[3]{x^2}$, $t(x) = \\begin{cases} \\sqrt[3]{x} & \\text{si } x \\ge 0 \\\\ x^2 - 3x & \\text{si } x < 0 \\end{cases}$.
a) Graficarlas, en caso de ser posible.
b) Analizar la derivabilidad de todas las funciones en $(0; 0)$. ¿$(0; 0)$ es punto anguloso de la gráfica de las funciones?
c) A partir de $h$ definimos $m: \\R \\to \\R \\;/\\; m(x) = x\\,h(x)$ y $n: \\R \\to \\R \\;/\\; n(x) = x^2\\,h(x)$. Pruebe que $m$ es continua únicamente en $x = 0$ y que $n$ es derivable únicamente en $x = 0$.`,
    initialData: [
      {
        label: 'Regla de empalme',
        symbol: '\\text{Cont.} \\leftarrow \\text{Deriv.}',
        value: 'Continuidad antes que derivabilidad',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Toda función derivable en $0$ es necesariamente continua en $0$; si es discontinua en $0$ (como $h$) queda descartada de inmediato.',
        mentionInStatement: 'derivabilidad de todas las funciones en (0,0)',
      },
      {
        label: 'Clasificación de no derivabilidad',
        symbol: 'f\'(0^+), f\'(0^-)',
        value: 'Anguloso / Cuspidal / Vertical',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Según que los límites laterales del cociente incremental sean finitos distintos, infinitos de distinto signo o infinitos de igual signo.',
        mentionInStatement: '¿(0 ; 0) es punto anguloso',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comparación en (0; 0): f (anguloso), g (derivable), r (tangente vertical) y s (cuspidal)',
      subtitle: 'Observá la suavidad de g en (0;0) frente al quiebre de f, la tangente vertical de r=∛x y la cúspide de s=∛(x²).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2, 2],
      yRange: [-2, 2.5],
      probeInitial: 0,
      curves: [
        { id: 'ff', label: 'f: -x (x≤0) / x² (x>0) [anguloso]', expr: 'x <= 0 ? -x : x * x', color: '#38bdf8' },
        { id: 'fg', label: 'g: 0 (x≤0) / x² (x>0) [g\'(0)=0]', expr: 'x <= 0 ? 0 : x * x', color: '#34d399' },
        { id: 'fr', label: 'r: ∛x [tangente vertical x=0]', expr: 'cbrt(x)', color: '#fbbf24' },
        { id: 'fs', label: 's: ∛(x²) [cuspidal]', expr: 'cbrt(x * x)', color: '#f43f5e' },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'Tangente vertical x = 0 (r, s)', color: '#fbbf24' },
      ],
      points: [
        { x: 0, y: 0, label: 'Origen (0; 0)', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Análisis completo de derivabilidad en $x = 0$ verificando primero la continuidad en $0$ y luego calculando los cocientes incrementales laterales $\\lim_{h\\to 0^\\pm}\\frac{\\varphi(h)-\\varphi(0)}{h}$ para distinguir suavidad, punto anguloso, tangente vertical y punto cuspidal.',
      referenceSystem:
        'En el inciso (c), la densidad de $\\Q$ e $I$ destruye la continuidad de $m$ y $n$ en todo $a \\ne 0$, mientras que los factores $x$ y $x^2$ amortiguan el salto en $x = 0$.',
      roadmap:
        'Explicar qué curvas se grafican y por qué $h(x)$ no puede graficarse (a) → analizar continuidad y cocientes incrementales en $x = 0$ para $f, g, h, r, s, t$ (b) → demostrar las propiedades de $m(x)$ y $n(x)$ en $x = 0$ y $x \\ne 0$ (c).',
    },
    glossary: [
      {
        symbol: 's(x) = \\sqrt[3]{x^2}',
        name: 'Punto cuspidal en (0; 0)',
        description: 'Derivadas laterales infinitas de distinto signo ($+\\infty$ y $-\\infty$); notar que la guía (p. 56) lo engloba en "punto anguloso", mientras que el Resumen p. 13 lo precisa como cuspidal.',
        value: 's\'(0^+)=+\\infty,\\; s\'(0^-)=-\\infty',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Posibilidad de Graficación de $f, g, h, r, s, t$',
        questionPrompt: 'Graficarlas, en caso de ser posible.',
        steps: [
          {
            stepNumber: 1,
            title: 'Funciones Graficables vs. Función de Dirichlet $h(x)$',
            explanation:
              'Las funciones $f$, $g$, $r$, $s$ y $t$ son continuas en $\\R$ y se grafican por tramos/raíces cúbicas sin dificultad (ver simulador). En cambio, $h(x)$ NO se puede graficar porque tanto $\\Q$ como $\\R - \\Q$ son densos en $\\R$: en cualquier tramo por pequeño que sea saltaría infinitas veces entre $y = 1$ e $y = 0$.',
            formulaKatex: '\\text{Graficables: } f, g, r, s, t \\quad ; \\quad \\text{No graficable: } h(x)',
            resultKatex: 'h(x) \\text{ no se puede graficar}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Continuidad y Derivabilidad en $(0; 0)$ para las 6 Funciones',
        questionPrompt: 'Analizar la derivabilidad de todas las funciones en (0, 0) y si (0; 0) es punto anguloso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de $f$, $g$ y $h$ en $x = 0$',
            explanation:
              'Verificamos continuidad en $0$ antes de derivar por cociente incremental:',
            formulaKatex:
              '\\begin{aligned} &f: \\lim_{x\\to 0^-} (-x) = 0 = \\lim_{x\\to 0^+} x^2 = f(0) \\text{ (continua)};\\; f\'(0^-)=-1 \\ne 0 = f\'(0^+) \\implies \\nexists f\'(0) \\text{ (punto anguloso)}. \\\\ &g: \\lim_{x\\to 0^-} 0 = 0 = \\lim_{x\\to 0^+} x^2 = g(0) \\text{ (continua)};\\; g\'(0^-)=0 = g\'(0^+) \\implies \\exists g\'(0) = 0 \\text{ (no es anguloso)}. \\\\ &h: \\text{No existe } \\lim_{x\\to 0} h(x) \\implies \\text{discontinua en } 0 \\implies \\text{no derivable en } 0 \\text{ (tampoco hay tangentes)}. \\end{aligned}',
            resultKatex: 'f \\text{ no deriv. (anguloso)} \\;;\\; g\'(0)=0 \\;;\\; h \\text{ discontinua y no deriv.}',
          },
          {
            stepNumber: 2,
            title: 'Análisis de $r$, $s$ y $t$ en $x = 0$',
            explanation:
              'Todas son continuas en $x = 0$ ($r(0)=s(0)=t(0)=0$). Calculamos sus cocientes incrementales laterales:',
            formulaKatex:
              '\\begin{aligned} &r(x)=\\sqrt[3]{x}: \\lim_{h\\to 0}\\frac{\\sqrt[3]{h}}{h} = \\lim_{h\\to 0}\\frac{1}{\\sqrt[3]{h^2}} = +\\infty \\implies \\nexists r\'(0),\\; \\text{recta tangente vertical } x = 0. \\\\ &s(x)=\\sqrt[3]{x^2}: \\lim_{h\\to 0^+}\\frac{\\sqrt[3]{h^2}}{h} = +\\infty \\;\\land\\; \\lim_{h\\to 0^-}\\frac{\\sqrt[3]{h^2}}{h} = -\\infty \\implies \\nexists s\'(0) \\text{ (punto cuspidal / quiebre vertical)}. \\\\ &t(x): t\'(0^+)=\\lim_{h\\to 0^+}\\frac{\\sqrt[3]{h}}{h} = +\\infty \\;\\land\\; t\'(0^-)=\\lim_{h\\to 0^-}\\frac{h^2-3h}{h} = -3 \\implies \\nexists t\'(0) \\text{ (punto anguloso en } (0;0)\\text{)}. \\end{aligned}',
            resultKatex: 'r: \\text{tang. vertical } x=0 \\;;\\; s, t: \\text{no derivables en } 0',
            didacticNotes: [
              'Precisiones de cátedra: en la planilla de respuestas (p. 56) tanto $s$ como $t$ figuran rotulados como "punto anguloso", mientras que el Resumen 1er Parcial (p. 13) distingue explícitamente $s(x)=\\sqrt[3]{x^2}$ como punto cuspidal (derivadas laterales infinitas de distinto signo) y $r(x)=\\sqrt[3]{x}$ como tangente vertical.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Prueba para $m(x) = x\\,h(x)$ y $n(x) = x^2\\,h(x)$',
        questionPrompt: 'Probar que m es continua únicamente en x=0 y que n es derivable únicamente en x=0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Continuidad de $m(x) = x\\,h(x)$ Únicamente en $x = 0$',
            explanation:
              'En $x = 0$: $m(0) = 0\\cdot 1 = 0$ y como $0 \\le h(x) \\le 1$ resulta $|m(x)| \\le |x|$, luego $\\lim_{x\\to 0} m(x) = 0 = m(0)$ (continua en $0$). Para todo $a \\ne 0$: en todo $E\'(a; \\delta)$, en racionales $m(x) = x \\to a \\ne 0$ y en irracionales $m(x) = 0$, por lo que $\\lim_{x\\to a} m(x)$ no existe y $m$ es discontinua en todo $a \\ne 0$.',
            formulaKatex: '\\lim_{x\\to 0} x\\,h(x) = 0 = m(0) \\quad \\land \\quad \\forall a \\ne 0:\\; \\nexists \\lim_{x\\to a} x\\,h(x)',
            resultKatex: 'm \\text{ es continua únicamente en } x = 0',
          },
          {
            stepNumber: 2,
            title: 'Derivabilidad de $n(x) = x^2\\,h(x)$ Únicamente en $x = 0$',
            explanation:
              'Para todo $a \\ne 0$, igual que antes en racionales $n(x) = x^2 \\to a^2 \\ne 0$ y en irracionales $n(x) = 0$, luego $n$ es discontinua en todo $a \\ne 0$ y por tanto NO derivable en ningún $a \\ne 0$. En $x = 0$ es continua ($n(0)=0$) y su cociente incremental es:',
            formulaKatex:
              '\\lim_{x\\to 0} \\frac{n(x) - n(0)}{x - 0} = \\lim_{x\\to 0} \\frac{x^2\\,h(x)}{x} = \\lim_{x\\to 0} x\\,h(x) = 0',
            resultKatex: 'n\'(0) = 0 \\quad \\land \\quad \\nexists\\, n\'(a)\\; \\forall a \\ne 0 \\; \\blacksquare',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Derivabilidad Implica Continuidad y Puntos de No Derivabilidad',
      formula: 'f \\text{ derivable en } a \\implies f \\text{ continua en } a \\quad ; \\quad \\text{anguloso: } f\'(a^+)\\ne f\'(a^-)\\text{ finitos}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 12–13 de 26',
    },
    examTraps: [
      {
        title: 'Confundir √[3]{x} con punto cuspidal (fe de erratas p. 13)',
        mistakeType: 'Error clásico de apuntes',
        explanation:
          'En $r(x) = \\sqrt[3]{x}$, ambos límites del cociente incremental dan $+\\infty$ (mismo signo): es tangente vertical, NO punto cuspidal. El punto cuspidal es $s(x) = \\sqrt[3]{x^2}$ ($+\\infty$ y $-\\infty$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el inciso (c), la clave es usar el contrarrecíproco del teorema fundamental: probar que $n$ es discontinua en $a \\ne 0$ ahorra calcular cocientes incrementales en $a \\ne 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-09',
        author: 'Nicolás R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué $m(x) = x\\,h(x)$ es continua en $0$ pero NO derivable en $0$?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque su cociente incremental en $0$ es $\\frac{x\\,h(x)}{x} = h(x)$, cuyo límite en $x \\to 0$ no existe. En cambio $n(x) = x^2 h(x)$ deja un factor $x$ extra que manda el cociente incremental a $0$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b) f no derivable (anguloso); g derivable (g\'(0)=0); h no derivable (discontinua); r no derivable (tang. vertical x=0); s no derivable (cuspidal / anguloso); t no derivable (anguloso). c) m continua solo en 0; n derivable solo en 0 (n\'(0)=0).',
      katex:
        'g\'(0)=0 \\;;\\; f, h, r, s, t \\text{ no derivables en } 0 \\;;\\; m \\text{ cont. solo en } 0 \\;;\\; n\'(0)=0 \\text{ únicamente}',
    },
  },

  // =========================================================================
  // PROBLEMA 10: CONSTRUCCIÓN DE FUNCIONES POR CONDICIONES DE DERIVABILIDAD
  // =========================================================================
  {
    id: 'am1-tp4-1-10',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Gráficas con Derivadas Laterales Dadas y Continuidad en Empalme',
    shortTitle: 'Construcción con derivadas laterales (10a–10c)',
    shortSummary:
      'Construir y graficar funciones continuas en x=1 con derivadas laterales (-1; 2) y (-∞; 3), y refutar que f\'(x)=0 a ambos lados de x=3 implique continuidad en x=3.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Derivadas Laterales', 'Punto Anguloso', 'Tangente Vertical', 'Contraejemplo'],
    statement: `Grafique una función que cumpla las siguientes características:
a) Continua en $x = 1$ y sus derivadas a izquierda y a derecha sean respectivamente $-1$ y $2$.
b) Continua en $x = 1$ y sus derivadas laterales sean $3$ por derecha y $-\\infty$ por izquierda.
c) Cuya derivada sea $0$ para $x < 3$ y $0$ para $x > 3$: ¿la función resultará siempre continua en $x = 3$?`,
    initialData: [
      {
        label: 'Ejemplo 10a',
        symbol: 'f_a(x)',
        value: '\\begin{cases}-(x-1)&x\\le 1\\\\ 2(x-1)&x>1\\end{cases}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Dos semirrectas unidas en $(1; 0)$ con pendientes $-1$ y $2$.',
        mentionInStatement: 'continua en x=1 y sus derivadas a izquierda y a derecha sean respectivamente -1 y 2',
      },
      {
        label: 'Ejemplo 10b',
        symbol: 'f_b(x)',
        value: '\\begin{cases}\\sqrt{1-x}&x\\le 1\\\\ 3(x-1)&x>1\\end{cases}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'La rama izquierda $\\sqrt{1-x}$ se une en $(1; 0)$ con pendiente $-\\infty$ y la derecha con pendiente $3$.',
        mentionInStatement: '3 por derecha y -∞ por izquierda',
      },
      {
        label: 'Contraejemplo 10c',
        symbol: 'f_c(x)',
        value: '\\begin{cases}1&x\\le 3\\\\ 2&x>3\\end{cases}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Tiene derivada nula a izquierda y derecha de $3$, pero salta de $1$ a $2$ en $x = 3$.',
        mentionInStatement: 'derivada sea 0 para x<3 y 0 para x>3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Gráficas de 10a, 10b (en x = 1) y Contraejemplo 10c (en x = 3)',
      subtitle: '10a y 10b empalman continuamente en (1; 0); 10c tiene derivada nula en x≠3 pero salta en x=3.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1, 5],
      yRange: [-1, 4],
      probeInitial: 1,
      curves: [
        { id: 'c10a', label: '10a: -(x-1) (x≤1) / 2(x-1) (x>1)', expr: 'x <= 1 ? -(x - 1) : 2 * (x - 1)', color: '#38bdf8' },
        { id: 'c10b', label: '10b: √(1-x) (x≤1) / 3(x-1) (x>1)', expr: 'x <= 1 ? sqrt(1 - x) : 3 * (x - 1)', color: '#34d399' },
        { id: 'c10c', label: '10c: 1 (x≤3) / 2 (x>3)', expr: 'x <= 3 ? 1 : 2', color: '#f43f5e' },
      ],
      points: [
        { x: 1, y: 0, label: 'Empalme 10a, 10b (1; 0)', style: 'closed', color: '#34d399' },
        { x: 3, y: 1, label: '10c: f(3)=1 (cerrado)', style: 'closed', color: '#f43f5e' },
        { x: 3, y: 2, label: '10c: L⁺=2 (abierto)', style: 'open', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Síntesis de gráficas con derivadas laterales prescritas y refutación de una falsa inferencia sobre continuidad en un punto aislado donde no se conoce la derivada.',
      referenceSystem:
        'Para empalmar continuamente en $x = 1$ conviene fijar $f(1) = 0$; para comprobar $f\'(1^-) = -\\infty$ en $\\sqrt{1 - x}$ se evalúa $\\lim_{h\\to 0^-}\\frac{\\sqrt{-h}}{h}$.',
      roadmap:
        'Construir semirrectas en (a) → usar $\\sqrt{1 - x}$ a izquierda en (b) verificando $f\'(1^-) = -\\infty$ → refutar (c) con función escalonada en $x = 3$.',
    },
    glossary: [
      {
        symbol: 'f\'(1^-) = -\\infty',
        name: 'Semitangente vertical descendente',
        description: 'La curva llega al punto $(1; 0)$ desde la izquierda bajando verticalmente.',
        value: '-\\infty',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Continua en $x = 1$ con $f\'(1^-) = -1$ y $f\'(1^+) = 2$',
        questionPrompt: 'Graficar y dar un ejemplo con f\'(1⁻) = -1 y f\'(1⁺) = 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Empalme en "V" Asimétrica',
            explanation:
              'Tomamos dos semirrectas continuas que se unan en $(1; 0)$:',
            formulaKatex:
              'f(x) = \\begin{cases} -(x - 1) & \\text{si } x \\le 1 \\\\ 2(x - 1) & \\text{si } x > 1 \\end{cases} \\implies f(1)=0=\\lim_{x\\to 1} f(x),\\; f\'(1^-)=-1,\\; f\'(1^+)=2',
            resultKatex: '\\text{Punto anguloso en } (1; 0)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Continua en $x = 1$ con $f\'(1^+) = 3$ y $f\'(1^-) = -\\infty$',
        questionPrompt: 'Graficar y dar un ejemplo con f\'(1⁺) = 3 y f\'(1⁻) = -∞.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de $f\'(1^-) = -\\infty$ en $\\sqrt{1 - x}$',
            explanation:
              'Definimos $f(x) = \\sqrt{1 - x}$ para $x \\le 1$ y $f(x) = 3(x - 1)$ para $x > 1$. Es continua en $x = 1$ ($f(1) = 0 = L^- = L^+$). Verificamos las derivadas laterales:',
            formulaKatex:
              'f\'(1^-) = \\lim_{h\\to 0^-}\\frac{\\sqrt{1 - (1+h)} - 0}{h} = \\lim_{h\\to 0^-}\\frac{\\sqrt{-h}}{h} = \\lim_{h\\to 0^-}\\frac{-1}{\\sqrt{-h}} = -\\infty',
            substitutionKatex: 'f\'(1^+) = \\lim_{h\\to 0^+}\\frac{3h - 0}{h} = 3',
            resultKatex: '\\text{Cumple } f\'(1^-) = -\\infty \\;\\land\\; f\'(1^+) = 3',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Si $f\'(x) = 0$ para $x < 3$ y $x > 3$, ¿siempre es continua en $x = 3$?',
        questionPrompt: 'Responder si resulta siempre continua en x=3 y justificar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Función Escalonada',
            explanation:
              'NO siempre es continua en $x = 3$. Aunque $f\'(x) = 0$ obliga a que $f$ sea constante en $(-\\infty; 3)$ y constante en $(3; +\\infty)$, esas dos constantes pueden ser distintas (o faltar $f(3)$). Contraejemplo:',
            formulaKatex:
              'f(x) = \\begin{cases} 1 & \\text{si } x \\le 3 \\\\ 2 & \\text{si } x > 3 \\end{cases} \\implies f\'(x) = 0 \\; (\\forall x \\ne 3),\\; \\text{pero } \\lim_{x\\to 3^-} f(x)=1 \\ne 2=\\lim_{x\\to 3^+} f(x)',
            resultKatex: '\\text{No necesariamente es continua en } x = 3',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Derivadas Laterales Finitas e Infinitas',
      formula: 'f\'(a^\\pm) = \\lim_{h\\to 0^\\pm} \\frac{f(a+h)-f(a)}{h}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 13 de 26',
    },
    examTraps: [
      {
        title: 'Creer que √(1-x) tiene derivada +∞ en x=1⁻',
        mistakeType: 'Signo de h → 0⁻',
        explanation:
          'Para $h < 0$, $\\sqrt{-h} > 0$ y $h = -|h| < 0$, así que el cociente $\\frac{\\sqrt{-h}}{h}$ es negativo y tiende a $-\\infty$, justamente lo pedido.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el inciso (c), la hipótesis no dice nada en $x = 3$ mismo, por lo que los dos tramos constantes quedan desconectados y pueden estar a distinta altura.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-10',
        author: 'Paula R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 10b, ¿serviría $\\sqrt[3]{x - 1}$ para la rama $x \\le 1$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Cuidado: para $h < 0$, $\\frac{\\sqrt[3]{h}}{h} = \\frac{1}{\\sqrt[3]{h^2}} \\to +\\infty$ (positivo, no $-\\infty$!). Para obtener $-\\infty$ por izquierda necesitamos $-\\sqrt[3]{x-1}$ o $\\sqrt{1-x}$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f(x)={-(x-1) si x≤1; 2(x-1) si x>1}; b) f(x)={√(1-x) si x≤1; 3(x-1) si x>1}; c) No necesariamente (contraejemplo: f(x)=1 si x≤3 y f(x)=2 si x>3).',
      katex:
        '\\text{a) } f(x)=\\begin{cases}-(x-1)&x\\le 1\\\\2(x-1)&x>1\\end{cases} \\;;\\; \\text{b) } f(x)=\\begin{cases}\\sqrt{1-x}&x\\le 1\\\\3(x-1)&x>1\\end{cases} \\;;\\; \\text{c) No siempre}',
    },
  },

  // =========================================================================
  // PROBLEMA 11: DERIVABILIDAD EN (0; 0) DE f(x)=x+|x| y g(x)=x|x|
  // =========================================================================
  {
    id: 'am1-tp4-1-11',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 11,
    title: 'Problema 11: Tangente en (0; 0) para f(x) = x + |x| y g(x) = x|x|',
    shortTitle: 'x + |x| vs. x|x| en (0; 0)',
    shortSummary:
      'Determinar gráfica y analíticamente si existe recta tangente en (0; 0) para f(x)=x+|x| (punto anguloso) y g(x)=x|x| (derivable con g\'(0)=0).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 11 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Módulo', 'Derivadas Laterales', 'Punto Anguloso', 'x|x|'],
    statement: `A partir de las gráficas de las funciones $f(x) = x + |x|$ y $g(x) = x\\,|x|$:
Determinar en cada caso si existe la tangente a la gráfica en $(0; 0)$. Luego, en ambos casos, demostrarlo analíticamente. ¿$(0; 0)$ es punto anguloso de la gráfica de las funciones?`,
    initialData: [
      {
        label: 'Función f por tramos',
        symbol: 'f(x)',
        value: '\\begin{cases}2x & x\\ge 0\\\\ 0 & x<0\\end{cases}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Empalme de dos rectas de distinta pendiente ($0$ y $2$) en el origen.',
        mentionInStatement: 'f(x) = x + |x|',
      },
      {
        label: 'Función g por tramos',
        symbol: 'g(x)',
        value: '\\begin{cases}x^2 & x\\ge 0\\\\ -x^2 & x<0\\end{cases}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Dos parábolas con pendiente nula en el vértice $(0; 0)$, generando una tangente horizontal $y = 0$.',
        mentionInStatement: 'g(x) = x.|x|',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Comparación en (0; 0): f(x) = x + |x| vs. g(x) = x|x|',
      subtitle: 'f quiebra en (0;0) con pendientes 0 y 2; g empalma suavemente con tangente horizontal y = 0.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2, 2],
      yRange: [-3, 4],
      probeInitial: 0,
      derivativeConfig: {
        x0: 0,
        expr: 'x * abs(x)',
        showSecant: true,
        secantHInitial: 0.6,
      },
      curves: [
        { id: 'fg', label: 'g(x) = x|x| (suave, g\'(0)=0)', expr: 'x * abs(x)', color: '#34d399' },
        { id: 'ff', label: 'f(x) = x + |x| (anguloso)', expr: 'x + abs(x)', color: '#f43f5e' },
      ],
      points: [
        { x: 0, y: 0, label: 'Origen (0; 0)', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Contraste clásico entre un módulo no amortiguado ($x + |x|$, punto anguloso) y un módulo multiplicado por $x$ ($x|x|$, derivable con derivada nula en $x = 0$).',
      referenceSystem:
        'Definición por tramos del módulo en $x = 0$: primero se verifica continuidad en $(0; 0)$, luego se calculan $f\'(0^+), f\'(0^-)$ y $g\'(0^+), g\'(0^-)$.',
      roadmap:
        'Abrir el valor absoluto en $f$ y $g$ → analizar gráficamente → probar continuidad en $0$ y calcular cocientes incrementales laterales → concluir sobre recta tangente y punto anguloso.',
    },
    glossary: [
      {
        symbol: 'g\'(0) = 0',
        name: 'Derivada de x|x| en el origen',
        description: 'Las dos ramas parabólicas tienen derivada lateral $0$ en $(0; 0)$, por lo que $y = 0$ es recta tangente.',
        value: '0',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Análisis Gráfico y Analítico de $f(x) = x + |x|$ en $(0; 0)$',
        questionPrompt: 'Determinar si existe tangente en (0; 0), demostrar analíticamente y decidir si es punto anguloso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Continuidad y Derivadas Laterales de $f$',
            explanation:
              'Escribimos $f(x) = \\begin{cases} 2x & x \\ge 0 \\\\ 0 & x < 0 \\end{cases}$. En el gráfico se observa una esquina en $(0; 0)$. Analíticamente, primero verificamos continuidad: $\\lim_{x\\to 0^-} 0 = 0 = \\lim_{x\\to 0^+} 2x = f(0)$. Luego calculamos las derivadas laterales:',
            formulaKatex:
              'f\'(0^+) = \\lim_{h\\to 0^+}\\frac{2h - 0}{h} = 2 \\quad ; \\quad f\'(0^-) = \\lim_{h\\to 0^-}\\frac{0 - 0}{h} = 0',
            resultKatex: 'f\'(0^+) \\ne f\'(0^-) \\implies \\text{No } \\exists f\'(0),\\; \\text{no existe recta tangente y } (0; 0) \\text{ es punto anguloso}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Análisis Gráfico y Analítico de $g(x) = x\\,|x|$ en $(0; 0)$',
        questionPrompt: 'Determinar si existe tangente en (0; 0), demostrar analíticamente y decidir si es punto anguloso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Continuidad, Derivabilidad y Recta Tangente de $g$',
            explanation:
              'Escribimos $g(x) = \\begin{cases} x^2 & x \\ge 0 \\\\ -x^2 & x < 0 \\end{cases}$. Gráficamente las dos semirramas llegan horizontalmente al origen. Analíticamente, $g$ es continua en $0$ ($\\lim_{x\\to 0^-} (-x^2) = 0 = \\lim_{x\\to 0^+} x^2 = g(0)$) y calculamos el cociente incremental (o directamente $|h|$):',
            formulaKatex:
              'g\'(0^+) = \\lim_{h\\to 0^+}\\frac{h^2 - 0}{h} = \\lim_{h\\to 0^+} h = 0 \\quad ; \\quad g\'(0^-) = \\lim_{h\\to 0^-}\\frac{-h^2 - 0}{h} = \\lim_{h\\to 0^-} (-h) = 0',
            resultKatex: '\\exists\\, g\'(0) = 0 \\implies \\text{Recta tangente en } (0;0): y = 0 \\; (\\text{NO es punto anguloso})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Derivabilidad en Punto de Empalme',
      formula: '\\exists\\, f\'(a) \\iff f \\text{ continua en } a \\; \\land \\; f\'(a^+) = f\'(a^-) \\in \\R',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 13 y 17 de 26',
    },
    examTraps: [
      {
        title: 'Asumir que todo lo que tenga |x| no es derivable en x = 0',
        mistakeType: 'Falsa heurística',
        explanation:
          'Aunque $|x|$ no es derivable en $0$, al multiplicarlo por $x$ el término $x|x|$ se vuelve suave en $(0; 0)$ con $g\'(0) = 0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En la segunda parte de Práctica 4 volverás a ver $g(x) = x|x|$ como ejemplo estrella de función derivable en $0$ ($g\'(x) = 2|x|$) pero sin derivada segunda en $0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-11',
        author: 'Lucía V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Para $g(x) = x|x|$ hace falta abrir por tramos o puedo hacer $\\lim_{h\\to 0} \\frac{h|h|}{h} = \\lim_{h\\to 0} |h| = 0$?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Hacer $\\lim_{h\\to 0} \\frac{h|h|}{h} = \\lim_{h\\to 0} |h| = 0$ es totalmente válido y muy elegante (aunque abrir en $h\\to 0^+$ y $h\\to 0^-$ también coincide con la respuesta oficial).',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'f: f\'(0⁺)=2 ≠ f\'(0⁻)=0 → No ∃ f\'(0), (0;0) es punto anguloso. g: g\'(0⁺)=g\'(0⁻)=0 → ∃ g\'(0)=0, recta tangente y = 0 (no es punto anguloso).',
      katex:
        'f: \\nexists f\'(0)\\; (\\text{anguloso}) \\quad ; \\quad g\'(0) = 0,\\; \\text{tangente } y = 0',
    },
  },

  // =========================================================================
  // PROBLEMA 12: FUNCIÓN DERIVADA POR DEFINICIÓN Y DOMINIO DE f' (6 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp4-1-12',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 12,
    title: 'Problema 12: Cálculo de la Función Derivada por Definición y Dominio de f\'',
    shortTitle: 'Función derivada por definición (12a–12f)',
    shortSummary:
      'Deducir mediante el límite del cociente incremental la función derivada f\'(x) y su dominio para √x, ∛x, cos(x), ln(x), log(x) y x/(x+1).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 12 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Función Derivada', 'Definición de Derivada', 'Dominio de Derivada', 'Logaritmos', 'Trigonométricas'],
    statement: `Calcular la función derivada utilizando la definición e indicar su dominio:
a) $f(x) = \\sqrt{x}$
b) $f(x) = \\sqrt[3]{x}$
c) $f(x) = \\cos(x)$
d) $f(x) = \\ln(x)$
e) $f(x) = \\log(x)$
f) *(impreso como segundo e)* $f(x) = \\frac{x}{x + 1}$`,
    initialData: [
      {
        label: 'Definición de función derivada',
        symbol: 'f\'(x)',
        value: '\\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'El dominio de $f\'$ es el subconjunto de $\\Dom(f)$ donde este límite existe y es finito.',
        mentionInStatement: 'función derivada utilizando la definición',
      },
      {
        label: 'Identidad para cos(x)',
        symbol: '\\cos(x+h)',
        value: '\\cos x\\cos h - \\sen x\\sen h',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Permite separar los factores en $h$ y aplicar $\\lim_{h\\to 0}\\frac{\\sen h}{h}=1$ y $\\lim_{h\\to 0}\\frac{\\cos h - 1}{h}=0$.',
        mentionInStatement: 'f(x) = cos(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Curva f(x) = √x y su Función Derivada f\'(x) = 1/(2√x)',
      subtitle: 'Observá que √x está definida en [0; +∞), pero su derivada 1/(2√x) diverge en x = 0⁺ y solo tiene dominio (0; +∞).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.5, 6],
      yRange: [-0.5, 4],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'sqrt(x)',
        showSecant: true,
        secantHInitial: 0.6,
        showDerivativeCurve: true,
      },
      curves: [
        { id: 'fx', label: 'f(x) = √x (Dom [0; +∞))', expr: 'sqrt(x)', color: '#38bdf8' },
        { id: 'dfx', label: 'f\'(x) = 1/(2√x) (Dom (0; +∞))', expr: '1 / (2 * sqrt(x))', color: '#fbbf24', dashed: true },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'AV de f\'(x): x = 0', color: '#fbbf24' },
      ],
      points: [
        { x: 0, y: 0, label: '0 ∈ Dom(f), 0 ∉ Dom(f\')', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Deducción de la tabla básica de derivadas a partir del límite del cociente incremental manteniendo $x$ genérico y verificando cuidadosamente $\\Dom(f\') \\subseteq \\Dom(f)$.',
      referenceSystem:
        'Solo se emplean herramientas algebraicas y límites notables de TP 2 (conjugados, diferencia de cubos, identidad de suma de ángulos, $\\lim (1+z)^{1/z} = e$).',
      roadmap:
        'Resolver los 6 cocientes incrementales (a–f) dejando explícita la simplificación de $h$ y determinando $\\Dom(f\')$ en cada caso (destacando la exclusión de $x=0$ en a y b).',
    },
    glossary: [
      {
        symbol: '\\Dom(f\')',
        name: 'Dominio de la función derivada',
        description: 'Siempre está incluido en $\\Dom(f)$; puede ser estrictamente menor (como en $\\sqrt{x}$ y $\\sqrt[3]{x}$ en $x=0$).',
        value: '\\Dom(f\') \\subseteq \\Dom(f)',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$f(x) = \\sqrt{x}$',
        questionPrompt: 'Calcular f\'(x) por definición e indicar su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Racionalización por Conjugado y Dominio de $f\'$',
            explanation:
              '$\\Dom(f) = [0; +\\infty)$. Para $x > 0$ multiplicamos por el conjugado:',
            formulaKatex:
              'f\'(x) = \\lim_{h\\to 0}\\frac{\\sqrt{x+h} - \\sqrt{x}}{h}\\cdot\\frac{\\sqrt{x+h}+\\sqrt{x}}{\\sqrt{x+h}+\\sqrt{x}} = \\lim_{h\\to 0}\\frac{h}{h(\\sqrt{x+h}+\\sqrt{x})} = \\frac{1}{2\\sqrt{x}}',
            resultKatex:
              'f\'(x) = \\frac{1}{2\\sqrt{x}} \\quad ; \\quad \\Dom(f\') = (0; +\\infty) \\; (\\text{en } x=0^+ \\text{ da } +\\infty)',
          },
        ],
      },
      {
        letter: 'b',
        title: '$f(x) = \\sqrt[3]{x}$',
        questionPrompt: 'Calcular f\'(x) por definición e indicar su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Factor Racionalizante Cúbico y Dominio de $f\'$',
            explanation:
              '$\\Dom(f) = \\R$. Usamos $a - b = \\frac{a^3 - b^3}{a^2 + ab + b^2}$ con $a = \\sqrt[3]{x+h}$, $b = \\sqrt[3]{x}$ para $x \\ne 0$:',
            formulaKatex:
              'f\'(x) = \\lim_{h\\to 0}\\frac{(x+h) - x}{h\\left(\\sqrt[3]{(x+h)^2} + \\sqrt[3]{(x+h)x} + \\sqrt[3]{x^2}\\right)} = \\frac{1}{3\\sqrt[3]{x^2}}',
            resultKatex: 'f\'(x) = \\frac{1}{3\\sqrt[3]{x^2}} \\quad ; \\quad \\Dom(f\') = \\R - \\{0\\}',
          },
        ],
      },
      {
        letter: 'c',
        title: '$f(x) = \\cos(x)$',
        questionPrompt: 'Calcular f\'(x) por definición e indicar su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Coseno de la Suma y Límites Fundamentales',
            explanation:
              '$\\Dom(f) = \\R$. Aplicamos $\\cos(x+h) = \\cos x\\cos h - \\sen x\\sen h$, junto con $\\lim_{h\\to 0}\\frac{\\cos h - 1}{h} = \\lim_{h\\to 0}\\frac{-\\sen^2 h}{h(\\cos h + 1)} = 0$:',
            formulaKatex:
              'f\'(x) = \\lim_{h\\to 0}\\frac{\\cos x\\cos h - \\sen x\\sen h - \\cos x}{h} = \\cos x \\lim_{h\\to 0}\\frac{\\cos h - 1}{h} - \\sen x \\lim_{h\\to 0}\\frac{\\sen h}{h}',
            substitutionKatex: '= (\\cos x)\\cdot 0 - (\\sen x)\\cdot 1',
            resultKatex: 'f\'(x) = -\\sen(x) \\quad ; \\quad \\Dom(f\') = \\R',
          },
        ],
      },
      {
        letter: 'd',
        title: '$f(x) = \\ln(x)$',
        questionPrompt: 'Calcular f\'(x) por definición e indicar su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedad de Logaritmos y Límite de $e$',
            explanation:
              '$\\Dom(f) = (0; +\\infty)$. Multiplicamos y dividimos el exponente por $x$ para llevar al límite fundamental $(1 + z)^{1/z} \\to e$ (con $z = h/x \\to 0$):',
            formulaKatex:
              'f\'(x) = \\lim_{h\\to 0}\\frac{\\ln(x+h) - \\ln(x)}{h} = \\lim_{h\\to 0}\\frac{1}{h}\\ln\\left(1 + \\frac{h}{x}\\right) = \\frac{1}{x}\\lim_{h\\to 0}\\ln\\left[\\left(1 + \\frac{h}{x}\\right)^{x/h}\\right]',
            resultKatex: 'f\'(x) = \\frac{1}{x}\\ln e = \\frac{1}{x} \\quad ; \\quad \\Dom(f\') = (0; +\\infty)',
          },
        ],
      },
      {
        letter: 'e',
        title: '$f(x) = \\log(x)$ (logaritmo decimal)',
        questionPrompt: 'Calcular f\'(x) por definición e indicar su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Paso Análogo en Base 10',
            explanation:
              '$\\Dom(f) = (0; +\\infty)$. Siguiendo exactamente los mismos pasos que en (d) con $\\log_{10}$:',
            formulaKatex:
              'f\'(x) = \\lim_{h\\to 0}\\frac{\\log(x+h) - \\log(x)}{h} = \\frac{1}{x}\\lim_{h\\to 0}\\log\\left[\\left(1 + \\frac{h}{x}\\right)^{x/h}\\right] = \\frac{1}{x}\\log e',
            resultKatex: 'f\'(x) = \\frac{\\log e}{x} = \\frac{1}{x\\ln 10} \\quad ; \\quad \\Dom(f\') = (0; +\\infty)',
          },
        ],
      },
      {
        letter: 'f',
        title: '$f(x) = \\frac{x}{x + 1}$ *(impreso como segundo e en la guía)*',
        questionPrompt: 'Calcular f\'(x) por definición e indicar su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Incremental de la Homográfica',
            explanation:
              '$\\Dom(f) = \\R - \\{-1\\}$. Para todo $x \\ne -1$:',
            formulaKatex:
              'f\'(x) = \\lim_{h\\to 0}\\frac{\\frac{x+h}{x+h+1} - \\frac{x}{x+1}}{h} = \\lim_{h\\to 0}\\frac{(x+h)(x+1) - x(x+h+1)}{h(x+h+1)(x+1)}',
            substitutionKatex: '= \\lim_{h\\to 0}\\frac{h}{h(x+h+1)(x+1)} = \\lim_{h\\to 0}\\frac{1}{(x+h+1)(x+1)}',
            resultKatex: 'f\'(x) = \\frac{1}{(x + 1)^2} \\quad ; \\quad \\Dom(f\') = \\R - \\{-1\\}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Función Derivada y Tabla Deducida por Definición',
      formula: '(\\sqrt{x})\'=\\frac{1}{2\\sqrt{x}} \\;;\\; (\\sqrt[3]{x})\'=\\frac{1}{3\\sqrt[3]{x^2}} \\;;\\; (\\cos x)\'=-\\sen x \\;;\\; (\\ln x)\'=\\frac{1}{x}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 12 y 14 de 26',
    },
    examTraps: [
      {
        title: 'Dar Dom(f\') = [0; +∞) en √x o ℝ en ∛x',
        mistakeType: 'Error de dominio en el borde',
        explanation:
          'Aunque $0 \\in \\Dom(f)$ en ambos casos, en $x = 0$ las expresiones $\\frac{1}{2\\sqrt{x}}$ y $\\frac{1}{3\\sqrt[3]{x^2}}$ dividen por cero (derivada infinita).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el inciso (c) verificá cómo $\\frac{\\cos h - 1}{h}$ se resuelve sin reglas adelantadas multiplicando por $(\\cos h + 1)$ para transformar el numerador en $-\\sen^2 h$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-12',
        author: 'Tomás E.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en (d) y (e) la derivada de $\\ln x$ no tiene la constante $\\ln 10$ y la de $\\log x$ sí?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en ambos sale $\\frac{1}{x}\\log_b e$: para $b = e$ vale $\\ln e = 1$, mientras que para $b = 10$ vale $\\log_{10} e = \\frac{1}{\\ln 10}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 1/(2√x), Dom=(0;+∞); b) 1/(3∛(x²)), Dom=ℝ-{0}; c) -sen(x), Dom=ℝ; d) 1/x, Dom=(0;+∞); e) 1/(x ln 10), Dom=(0;+∞); f) 1/(x+1)², Dom=ℝ-{-1}.',
      katex:
        '\\text{a) } \\frac{1}{2\\sqrt{x}}\\; (0;+\\infty) \\;;\\; \\text{b) } \\frac{1}{3\\sqrt[3]{x^2}}\\; \\R-\\{0\\} \\;;\\; \\text{c) } -\\sen x\\; (\\R) \\;;\\; \\text{d) } \\frac{1}{x}\\; (0;+\\infty) \\;;\\; \\text{e) } \\frac{1}{x\\ln 10}\\; (0;+\\infty) \\;;\\; \\text{f) } \\frac{1}{(x+1)^2}\\; \\R-\\{-1\\}',
    },
  },

  // =========================================================================
  // PROBLEMA 13: NO DERIVABILIDAD EN EL ORIGEN DE x·sen(π/x)
  // =========================================================================
  {
    id: 'am1-tp4-1-13',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 13,
    title: 'Problema 13: Función Continua pero No Derivable en el Origen: x·sen(π/x)',
    shortTitle: 'x·sen(π/x) continua y no derivable en 0',
    shortSummary:
      'Verificar continuidad en x = 0 y demostrar partiendo del cociente incremental que f(x) = x·sen(π/x) (con f(0)=0) no es derivable en el origen.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 13 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Cociente Incremental', 'No Derivabilidad', 'Oscilación', 'Continuidad vs Derivabilidad'],
    statement: `Partiendo del cociente incremental, probar que $f(x)$ no es derivable en el origen:
$$f(x) = \\begin{cases} x\\,\\sen(\\pi / x) & \\text{si } x \\ne 0 \\\\ 0 & \\text{si } x = 0 \\end{cases}$$`,
    initialData: [
      {
        label: 'Valor fuera del origen',
        symbol: 'f(x)',
        value: 'x\\sen(\\pi/x)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Está acotada entre $-|x|$ y $+|x|$, por lo que es continua en $x = 0$ pero su pendiente media $\\sen(\\pi/x)$ oscila entre $-1$ y $1$.',
        mentionInStatement: 'x\\,sen(\\pi/x) \\quad si \\; x\\ne 0',
      },
      {
        label: 'Valor en el origen',
        symbol: 'f(0)',
        value: '0',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Coincide con $\\lim_{x\\to 0} x\\sen(\\pi/x) = 0$, garantizando continuidad en $0$.',
        mentionInStatement: '0 \\quad si \\; x=0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Oscilación de f(x) = x·sen(π/x) entre las Envolventes ±|x|',
      subtitle: 'Las secantes desde (0; 0) a (x; f(x)) tienen pendiente sen(π/x), oscilando infinitas veces entre -1 y +1 sin estabilizarse.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-0.5, 0.5],
      yRange: [-0.5, 0.5],
      probeInitial: 0.15,
      curves: [
        { id: 'f13', label: 'f(x) = x·sen(π/x)', expr: 'x * sin(PI / x)', color: '#38bdf8' },
        { id: 'up', label: 'y = |x| (pendiente ±1)', expr: 'abs(x)', color: '#fbbf24', dashed: true, lineWidth: 1 },
        { id: 'dn', label: 'y = -|x|', expr: '-abs(x)', color: '#fbbf24', dashed: true, lineWidth: 1 },
      ],
      points: [
        { x: 0, y: 0, label: 'f(0) = 0 (continua, no derivable)', style: 'critical', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Contraejemplo fundamental de que "continuidad NO implica derivabilidad": al dividir $x\\sen(\\pi/x)$ por $h = x$ en el cociente incremental, desaparece el factor amortiguador $x$ y queda $\\sen(\\pi/h)$, que no tiene límite cuando $h \\to 0$.',
      referenceSystem:
        'Primero se comprueba la continuidad en $x = 0$ (por cero por acotada); luego se evalúa $\\lim_{h\\to 0}\\frac{f(0+h)-f(0)}{h}$ exhibiendo dos sucesiones hacia $0$ con distintos valores límite.',
      roadmap:
        'Verificar continuidad en $x = 0$ → simplificar el cociente incremental a $\\sen(\\pi/h)$ → tomar dos sucesiones $h_k = 1/k \\to 0$ y $h\'_k = \\frac{1}{2k + 1/2} \\to 0$ que dan $0$ y $1$ → concluir que $\\nexists f\'(0)$.',
    },
    glossary: [
      {
        symbol: '\\frac{f(h)-f(0)}{h}',
        name: 'Cociente incremental en 0',
        description: 'Se simplifica exactamente a $\\sen(\\pi/h)$ para $h \\ne 0$.',
        value: '\\sen(\\pi/h)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificación Previa de Continuidad en $x = 0$',
        explanation:
          'Antes de analizar derivabilidad en el punto de empalme $x = 0$, comprobamos la continuidad. Como $\\lim_{x\\to 0} x = 0$ y $|\\sen(\\pi/x)| \\le 1$ para todo $x \\ne 0$, por infinitésimo por acotada:',
        formulaKatex: '\\lim_{x\\to 0} f(x) = \\lim_{x\\to 0} x\\,\\sen\\left(\\frac{\\pi}{x}\\right) = 0 = f(0)',
        resultKatex: 'f \\text{ es continua en } x = 0',
      },
      {
        stepNumber: 2,
        title: 'Cociente Incremental en $x = 0$ y Demostración de No Existencia',
        explanation:
          'Planteamos el cociente incremental en $x_0 = 0$ ($h \\ne 0$):',
        formulaKatex: '\\frac{f(0 + h) - f(0)}{h} = \\frac{h\\,\\sen(\\pi / h) - 0}{h} = \\sen\\left(\\frac{\\pi}{h}\\right)',
        substitutionKatex:
          '\\text{Si } h_k = \\frac{1}{k} \\to 0:\\; \\sen(k\\pi) = 0 \\quad ; \\quad \\text{Si } h\'_k = \\frac{1}{2k + 1/2} \\to 0:\\; \\sen\\left(2k\\pi + \\frac{\\pi}{2}\\right) = 1',
        resultKatex:
          '\\text{No } \\exists \\lim_{h\\to 0} \\sen\\left(\\frac{\\pi}{h}\\right) \\implies \\text{No } \\exists f\'(0) \\; \\blacksquare',
        keyTakeaway:
          'La continuidad en $x = 0$ es condición necesaria para la derivabilidad, pero NO suficiente.',
      },
    ],
    referenceFormula: {
      title: 'Cociente Incremental de x·sen(π/x) en el Origen',
      formula: '\\lim_{h\\to 0}\\frac{h\\sen(\\pi/h)}{h} = \\lim_{h\\to 0}\\sen\\left(\\frac{\\pi}{h}\\right) \\; (\\nexists)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 12 de 26',
    },
    examTraps: [
      {
        title: 'Intentar derivar con la regla del producto en x = 0',
        mistakeType: 'Regla aplicada fuera de dominio',
        explanation:
          'La regla del producto solo vale en $x \\ne 0$ (y da $\\sen(\\pi/x) - \\frac{\\pi}{x}\\cos(\\pi/x)$, que ni siquiera tiene límite en $0$). En el punto de empalme $x = 0$ es obligatorio usar el cociente incremental.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Compará este Problema 13 con el Problema 14 siguiente: al subir la potencia a $x^2\\sen(\\pi/x)$, el cociente incremental queda $h\\sen(\\pi/h) \\to 0$ y allí sí existe $f\'(0) = 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-1-13',
        author: 'Gael S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Alcanza con decir que no existe $\\lim_{h\\to 0}\\sen(\\pi/h)$ o conviene mostrar dos sucesiones?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Mostrar dos sucesiones concretas ($h_k = 1/k$ y $h\'_k = 1/(2k+1/2)$) hace la demostración totalmente irrefutable en parciales y finales.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'f es continua en x=0, pero el cociente incremental se reduce a sen(π/h), cuyo límite para h→0 no existe por oscilación; por lo tanto f no es derivable en el origen.',
      katex: '\\frac{f(h)-f(0)}{h} = \\sen\\left(\\frac{\\pi}{h}\\right) \\implies \\nexists \\lim_{h\\to 0}\\frac{f(h)-f(0)}{h} \\implies \\nexists\\, f\'(0)',
    },
  },
];
