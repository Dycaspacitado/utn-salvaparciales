import { Exercise } from '@/types/exercise';

export const AM1_TP6_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: EVALUACIÓN GEOMÉTRICA DE INTEGRALES DEFINIDAS (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-01',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Evaluación Geométrica de Integrales Definidas (4 Incisos)',
    shortTitle: 'Área geométrica e integral (1a–1d)',
    shortSummary:
      'Dibujar la región asociada a cuatro integrales definidas y evaluarlas mediante fórmulas de rectángulo, trapecio, semicírculo y triángulos con signo.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 6)',
    difficulty: 'Básico',
    tags: ['Integral Definida', 'Interpretación Geométrica', 'Área Neta', 'Geometría Plana'],
    statement: `Dibujar la región asociada a cada integral definida y evaluarlas a través de alguna fórmula geométrica:
a) $\\int_1^2 5\\,dx$
b) $\\int_0^2 (x+3)\\,dx$
c) $\\int_{-1}^1 \\sqrt{1-x^2}\\,dx$
d) $\\int_{-1}^3 x\\,dx$`,
    initialData: [
      {
        label: 'Inciso a)',
        symbol: 'I_a',
        value: '\\int_1^2 5\\,dx',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Función constante positiva $f(x)=5$ sobre $[1; 2]$: región rectangular de base $1$ y altura $5$.',
        mentionInStatement: '5\\,dx',
      },
      {
        label: 'Inciso b)',
        symbol: 'I_b',
        value: '\\int_0^2 (x+3)\\,dx',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Función lineal positiva sobre $[0; 2]$: limita un trapecio rectángulo con alturas $3$ y $5$ y ancho $2$.',
        mentionInStatement: '(x+3)',
      },
      {
        label: 'Inciso c)',
        symbol: 'I_c',
        value: '\\int_{-1}^1 \\sqrt{1-x^2}\\,dx',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'La curva $y=\\sqrt{1-x^2} \\ge 0$ describe el semicírculo superior de radio $r=1$ centrado en $(0;0)$.',
        mentionInStatement: '\\sqrt{1-x^2}',
      },
      {
        label: 'Inciso d)',
        symbol: 'I_d',
        value: '\\int_{-1}^3 x\\,dx',
        unit: '',
        colorKey: 'force',
        whyThisData: 'La recta $y=x$ cambia de signo en $x=0$: forma un triángulo negativo en $[-1; 0]$ y uno positivo en $[0; 3]$.',
        mentionInStatement: 'x\\,dx',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Área neta geométrica: triángulo negativo y positivo en y = x',
      subtitle: 'Mové el límite superior b para ver cómo la integral neta cancela el triángulo en [-1; 0] antes de sumar el de [0; 3].',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.5, 3.5],
      yRange: [-1.5, 5.5],
      probeInitial: 1,
      curves: [
        { id: 'curve1d', label: 'd) y = x', expr: 'x', color: '#38bdf8' },
        { id: 'curve1b', label: 'b) y = x + 3', expr: 'x + 3', domain: [0, 2], color: '#34d399', dashed: true },
        { id: 'curve1c', label: 'c) y = sqrt(1-x^2)', expr: 'sqrt(1 - pow(x, 2))', domain: [-1, 1], color: '#fbbf24', dashed: true },
      ],
      shadedRegion: {
        upperExpr: 'x',
        xMin: -1,
        xMax: 3,
        label: 'Integral neta de y=x desde -1 hasta b',
        interactiveUpperSlider: { min: 0, max: 3, step: 0.25, initial: 3, label: 'Límite superior b (inciso d)' },
      },
      points: [
        { x: -1, y: -1, label: '(-1, -1)', style: 'closed' },
        { x: 0, y: 0, label: 'Raíz (0, 0)', style: 'critical' },
        { x: 3, y: 3, label: '(3, 3)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: '\\int_a^b f(x)\\,dx',
        name: 'Integral definida (área neta)',
        description: 'Suma algebraica de áreas: las regiones con $f(x)\\ge 0$ suman y las regiones con $f(x)<0$ restan.',
        value: 'A_{\\text{sup}} - A_{\\text{inf}}',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
      {
        symbol: 'y = \\sqrt{r^2 - x^2}',
        name: 'Semicírculo superior',
        description: 'Mitad superior de la circunferencia de radio $r$ centrada en el origen, de área $\\frac{1}{2}\\pi r^2$.',
        value: 'A = \\frac{\\pi r^2}{2}',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Interpretación geométrica de la integral definida como área neta con signo entre la curva $y=f(x)$ y el eje $x$, evaluada sin usar aún la Regla de Barrow.',
      referenceSystem:
        'Plano cartesiano $(x,y)$ con fronteras verticales en los límites de integración $x=a$ y $x=b$.',
      roadmap:
        'Graficar cada curva en $[a;b]$ → identificar rectángulo, trapecio, semicírculo o triángulos → calcular cada área elemental asignando signo negativo debajo del eje $x$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Rectángulo para $f(x)=5$ en $[1; 2]$',
        questionPrompt: 'Evaluar geométricamente ∫₁² 5 dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificar base, altura y calcular el área',
            explanation:
              'La recta horizontal $y=5$ se mantiene por encima del eje $x$ en $[1; 2]$. Limita un rectángulo de base $b=2-1=1$ y altura $h=5$.',
            formulaKatex: '\\int_1^2 5\\,dx = (2-1)\\cdot 5',
            resultKatex: '5',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Trapecio rectángulo para $f(x)=x+3$ en $[0; 2]$',
        questionPrompt: 'Evaluar geométricamente ∫₀² (x+3) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar las bases verticales y aplicar área del trapecio',
            explanation:
              'En $[0; 2]$, la recta $y=x+3$ es positiva con ordenadas $f(0)=3$ y $f(2)=5$. La región es un trapecio rectángulo de bases paralelas verticales $B_1=3$, $B_2=5$ y altura horizontal $h=2-0=2$.',
            formulaKatex: '\\int_0^2 (x+3)\\,dx = \\frac{f(0)+f(2)}{2}\\cdot (2-0) = \\frac{3+5}{2}\\cdot 2',
            resultKatex: '8',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Semicírculo unitario superior para $f(x)=\\sqrt{1-x^2}$ en $[-1; 1]$',
        questionPrompt: 'Evaluar geométricamente ∫₋₁¹ √(1-x²) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reconocer la semicircunferencia y hallar su área',
            explanation:
              'Como $y=\\sqrt{1-x^2} \\iff x^2+y^2=1$ con $y\\ge 0$, la región sobre $[-1; 1]$ es el semicírculo superior de radio $r=1$.',
            formulaKatex: '\\int_{-1}^1 \\sqrt{1-x^2}\\,dx = \\frac{1}{2}\\pi r^2 = \\frac{1}{2}\\pi\\cdot 1^2',
            resultKatex: '\\frac{\\pi}{2}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Triángulos con signo para $f(x)=x$ en $[-1; 3]$',
        questionPrompt: 'Evaluar geométricamente ∫₋₁³ x dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar por signo en $x=0$ y sumar áreas algebraicas',
            explanation:
              'En $[-1; 0]$, $y=x\\le 0$ forma un triángulo rectángulo debajo del eje $x$ de base $1$ y altura $1$ (aporta $-\\frac{1}{2}$). En $[0; 3]$, $y=x\\ge 0$ forma un triángulo rectángulo sobre el eje $x$ de base $3$ y altura $3$ (aporta $+\\frac{9}{2}$).',
            formulaKatex: '\\int_{-1}^3 x\\,dx = -\\frac{1\\cdot 1}{2} + \\frac{3\\cdot 3}{2} = -\\frac{1}{2} + \\frac{9}{2}',
            resultKatex: '4',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Área neta vs. área geométrica',
      formula: '\\int_a^b f(x)\\,dx = \\text{Área}(R^+) - \\text{Área}(R^-)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Sumar ambos triángulos como positivos en el inciso d)',
        mistakeType: 'Confusión entre integral definida y área geométrica',
        explanation:
          'Si sumás $1/2 + 9/2 = 5$, calculaste $\\int_{-1}^3 |x|\\,dx$, pero la integral $\\int_{-1}^3 x\\,dx$ resta la parte bajo el eje $x$ y vale $4$.',
      },
      {
        title: 'Tomar el círculo completo en el inciso c)',
        mistakeType: 'Error de signo de la raíz cuadrada',
        explanation:
          'La expresión $\\sqrt{1-x^2}$ es siempre no negativa, por lo que describe solo el semicírculo superior ($\\pi/2$) y no la circunferencia completa ($\\pi$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Cuando la guía pide usar fórmulas geométricas, rotulá las coordenadas de los vértices o el radio en el dibujo: eso deja claro por qué la integral coincide o difiere del área geométrica.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-01',
        author: 'Tomás G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en el inciso d) la integral vale $4$ si el área total de los dos triángulos es $5$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque la integral definida asigna signo negativo a los subintervalos donde $f(x)<0$: el triángulo en $[-1;0]$ resta $1/2$ al área $+9/2$ de $[0;3]$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 5; b) 8; c) π/2; d) 4.',
      katex: '\\text{a) } 5 \\quad ; \\quad \\text{b) } 8 \\quad ; \\quad \\text{c) } \\frac{\\pi}{2} \\quad ; \\quad \\text{d) } 4',
    },
    linearResolution: {
      subtitle: 'Evaluación geométrica de integrales definidas identificando techo, piso, figuras planas y área neta con signo',
      incisos: [
        {
          letter: 'a',
          title: 'Rectángulo bajo $f(x) = 5$ en $[1; 2]$',
          statementPrompt: 'Dibujar la región asociada a $\\int_1^2 5\\,dx$ y evaluarla mediante una fórmula geométrica.',
          colorLegend: [
            { color: 'blue', label: 'Extremos de integración $[1; 2]$ y base del rectángulo $b = 2 - 1$' },
            { color: 'purple', label: 'Techo constante $y = 5$ y altura $h = 5$' },
            { color: 'teal', label: 'Piso sobre el eje $x$ ($y = 0$)' },
            { color: 'emerald', label: 'Área del rectángulo e integral definida' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La región y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Vamos a evaluar la integral sin usar primitivas, interpretándola como área geométrica:',
                  items: [
                    'Identificar el techo $y = f(x)$, el piso y los extremos $[1; 2]$.',
                    'Describir la figura geométrica que queda encerrada en el plano $(x; y)$.',
                    'Calcular la base y la altura y aplicar la fórmula del área.',
                    'Confirmar el signo de la integral según si la región queda arriba o abajo del eje $x$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Interpretación geométrica: si $f(x) \\ge 0$ en $[a; b]$, entonces $\\int_a^b f(x)\\,dx = \\text{Área}(R)$ donde $R$ tiene techo $y = f(x)$ y piso $y = 0$.',
                    'Área del rectángulo: $A = \\text{base} \\cdot \\text{altura}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Identificar techo, piso, extremos y dibujar la figura',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Observamos las cuatro fronteras de la región en el plano:',
                },
                {
                  kind: 'bullets',
                  items: [
                    'Techo: recta horizontal $\\cPurple{y = 5}$ (estrictamente positiva, por encima del eje $x$).',
                    'Piso: el eje $x$, es decir la recta $\\cTeal{y = 0}$.',
                    'Paredes laterales: las rectas verticales $\\cBlue{x = 1}$ y $\\cBlue{x = 2}$.',
                  ],
                },
                {
                  kind: 'prose',
                  text: 'Uniendo esos cuatro bordes obtenemos un rectángulo apoyado sobre el eje $x$ cuyos vértices son $(1; 0)$, $(2; 0)$, $(2; 5)$ y $(1; 5)$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Medir base y altura y evaluar la integral',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Calculamos el ancho de la base sobre $[\\cBlue{1}; \\cBlue{2}]$ y la altura vertical hasta el techo $\\cPurple{y = 5}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{b} = \\cBlue{2} - \\cBlue{1} = \\cBlue{1}, \\qquad \\cPurple{h} = \\cPurple{5} - \\cTeal{0} = \\cPurple{5}',
                },
                {
                  kind: 'prose',
                  text: 'Como toda la región está por encima del eje $x$, la integral definida coincide con el área positiva del rectángulo:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{\\cBlue{1}}^{\\cBlue{2}} \\cPurple{5}\\,dx = \\cBlue{b} \\cdot \\cPurple{h} = (\\cBlue{2} - \\cBlue{1}) \\cdot \\cPurple{5} = \\cBlue{1} \\cdot \\cPurple{5} = \\boxed{\\cEmerald{5}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Integral definida = 5 (rectángulo sobre el eje x)',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso a)',
            lines: [
              {
                color: 'emerald',
                text: '$\\int_1^2 5\\,dx = 5$ (área del rectángulo de base $1$ y altura $5$).',
              },
            ],
          },
        },
        {
          letter: 'b',
          title: 'Trapecio rectángulo bajo $f(x) = x + 3$ en $[0; 2]$',
          statementPrompt: 'Dibujar la región asociada a $\\int_0^2 (x+3)\\,dx$ y evaluarla mediante una fórmula geométrica.',
          colorLegend: [
            { color: 'blue', label: 'Extremos $[0; 2]$ y altura del trapecio $h = 2 - 0$' },
            { color: 'purple', label: 'Techo lineal $y = x + 3$ y bases paralelas verticales $b_1 = 3$, $b_2 = 5$' },
            { color: 'teal', label: 'Piso sobre el eje $x$ ($y = 0$)' },
            { color: 'emerald', label: 'Área del trapecio rectángulo e integral definida' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La región y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'La función integrando es lineal en $[0; 2]$. Vamos a resolverlo geométricamente:',
                  items: [
                    'Evaluar $f(x) = x + 3$ en los extremos $x = 0$ y $x = 2$ para ubicar el techo.',
                    'Reconocer el trapecio rectángulo formado entre el techo, el piso $y = 0$ y las paredes verticales.',
                    'Identificar las dos alturas/bases paralelas verticales $b_1$, $b_2$ y la altura horizontal del trapecio $h$.',
                    'Reemplazar en $\\frac{(b_1 + b_2) \\cdot h}{2}$ y simplificar.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Interpretación geométrica ($f \\ge 0$): $\\int_a^b f(x)\\,dx = \\text{Área}(R)$.',
                    'Área del trapecio: $A = \\frac{(b_1 + b_2) \\cdot h}{2}$, donde $b_1, b_2$ son los lados paralelos y $h$ la distancia perpendicular entre ellos.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Techo, piso, extremos y dibujo de la figura',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Evaluamos las alturas del techo $\\cPurple{f(x) = x + 3}$ en los extremos del intervalo $[\\cBlue{0}; \\cBlue{2}]$:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_1} = \\cPurple{f}(\\cBlue{0}) = \\cBlue{0} + 3 = \\cPurple{3}, \\qquad \\cPurple{b_2} = \\cPurple{f}(\\cBlue{2}) = \\cBlue{2} + 3 = \\cPurple{5}',
                },
                {
                  kind: 'bullets',
                  items: [
                    'Techo: segmento recto inclinado que sube desde $(\\cBlue{0}; \\cPurple{3})$ hasta $(\\cBlue{2}; \\cPurple{5})$, siempre sobre el eje $x$.',
                    'Piso: segmento horizontal sobre el eje $x$ ($\\cTeal{y = 0}$) desde $(0; 0)$ hasta $(2; 0)$.',
                    'Paredes verticales paralelas: en $\\cBlue{x = 0}$ (altura $\\cPurple{b_1 = 3}$) y en $\\cBlue{x = 2}$ (altura $\\cPurple{b_2 = 5}$), perpendiculares al eje $x$.',
                  ],
                },
                {
                  kind: 'prose',
                  text: 'Por lo tanto, la región dibujada es un trapecio rectángulo acostado sobre el eje $x$ con vértices $(0; 0)$, $(2; 0)$, $(2; 5)$ y $(0; 3)$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Calcular bases, altura y área del trapecio',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Las dos bases paralelas del trapecio son las alturas verticales $\\cPurple{b_1 = 3}$ y $\\cPurple{b_2 = 5}$, y la altura del trapecio es la distancia horizontal entre $\\cBlue{x = 0}$ y $\\cBlue{x = 2}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{b_1} = \\cPurple{3}, \\qquad \\cPurple{b_2} = \\cPurple{5}, \\qquad \\cBlue{h} = \\cBlue{2} - \\cBlue{0} = \\cBlue{2}',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos en la fórmula del área del trapecio y simplificamos el $2$:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{\\cBlue{0}}^{\\cBlue{2}} (x+3)\\,dx = \\frac{(\\cPurple{b_1} + \\cPurple{b_2}) \\cdot \\cBlue{h}}{2} = \\frac{(\\cPurple{3} + \\cPurple{5}) \\cdot \\cBlue{2}}{2} = \\frac{8 \\cdot \\cancel{\\cBlue{2}}}{\\cancel{2}} = \\boxed{\\cEmerald{8}}',
                },
                {
                  kind: 'callout',
                  title: 'Verificación alternativa (rectángulo + triángulo)',
                  text: 'También podés partir el trapecio con la recta horizontal $y = 3$: abajo queda un rectángulo y arriba un triángulo rectángulo:',
                  katex: 'A_{\\text{rect}} = (2 - 0) \\cdot (3 - 0) = 2 \\cdot 3 = 6 ; A_{\\text{tri}} = \\frac{(2 - 0) \\cdot (5 - 3)}{2} = \\frac{2 \\cdot 2}{2} = \\frac{2 \\cdot \\cancel{2}}{\\cancel{2}} = 2 ; A_{\\text{total}} = 6 + 2 = 8',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Integral definida = 8 (trapecio rectángulo sobre el eje x)',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso b)',
            lines: [
              {
                color: 'emerald',
                text: '$\\int_0^2 (x+3)\\,dx = \\frac{(3+5)\\cdot 2}{2} = \\frac{8 \\cdot \\cancel{2}}{\\cancel{2}} = 8$ (trapecio rectángulo de alturas $3$ y $5$ y ancho $2$).',
              },
            ],
          },
        },
        {
          letter: 'c',
          title: 'Semicírculo superior $f(x) = \\sqrt{1 - x^2}$ en $[-1; 1]$',
          statementPrompt: 'Dibujar la región asociada a $\\int_{-1}^1 \\sqrt{1-x^2}\\,dx$ y evaluarla mediante una fórmula geométrica.',
          colorLegend: [
            { color: 'blue', label: 'Extremos $[-1; 1]$ y radio $r = 1$' },
            { color: 'purple', label: 'Techo semicircular $y = \\sqrt{1 - x^2}$ ($x^2 + y^2 = 1$)' },
            { color: 'amber', label: 'Condición $y \\ge 0$ y término $+x^2$ sumado en ambos miembros' },
            { color: 'teal', label: 'Piso sobre el eje $x$ ($y = 0$, diámetro $[-1; 1]$)' },
            { color: 'emerald', label: 'Área del semicírculo e integral definida' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La región y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Al ver $\\sqrt{1-x^2}$, identificamos la figura geométrica pasando a su ecuación cartesiana:',
                  items: [
                    'Plantear $y = \\sqrt{1-x^2}$ teniendo en cuenta la condición de signo $y \\ge 0$.',
                    'Elevar ambos miembros al cuadrado y sumar $+x^2$ en ambos lados para despejar $x^2 + y^2 = 1$.',
                    'Verificar que los extremos $[-1; 1]$ cubren exactamente el diámetro horizontal de longitud $2$ (radio $r = 1$).',
                    'Calcular el área del semicírculo superior reemplazando el radio $r = 1$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Circunferencia centrada en el origen: $x^2 + y^2 = r^2$ tiene centro $(0; 0)$ y radio $r$.',
                    'Área del semicírculo: $A_{\\text{semi}} = \\frac{\\pi r^2}{2}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Identificar la curva, techo/piso y dibujar la figura',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Llamamos $y = \\cPurple{\\sqrt{1 - x^2}}$, donde necesariamente $\\cAmber{y \\ge 0}$. Elevamos ambos miembros al cuadrado:',
                },
                {
                  kind: 'math',
                  katex: 'y = \\cPurple{\\sqrt{1 - x^2}} \\quad (\\cAmber{y \\ge 0}) \\implies y^2 = \\left(\\cPurple{\\sqrt{1 - x^2}}\\right)^2 = 1 - x^2',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos $\\cAmber{x^2}$ en ambos miembros y despejamos:',
                },
                {
                  kind: 'math',
                  katex: 'y^2 \\cAmber{+ x^2} = 1 - x^2 \\cAmber{+ x^2} \\implies \\cPurple{x^2 + y^2} = 1 - \\cancel{x^2} + \\cancel{\\cAmber{x^2}} = 1 - 0 = 1 = 1^2 \\quad (\\cAmber{y \\ge 0})',
                },
                {
                  kind: 'bullets',
                  items: [
                    'Techo: arco semicircular superior de centro $(0; 0)$ y radio $\\cBlue{r} = 1$, que pasa por $(-1; 0)$, $(0; 1)$ y $(1; 0)$.',
                    'Piso: el diámetro horizontal sobre el eje $x$ ($\\cTeal{y = 0}$) entre $\\cBlue{x = -1}$ y $\\cBlue{x = 1}$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: '¡Atención! No es el círculo completo',
                  text: 'La expresión $\\sqrt{1-x^2}$ devuelve únicamente valores $\\cAmber{y \\ge 0}$. La mitad inferior ($y \\le 0$) correspondería a $-\\sqrt{1-x^2}$. Por eso el área es la mitad del círculo, no $\\pi$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Sustituir el radio y calcular el área',
              blocks: [
                {
                  kind: 'prose',
                  text: 'El diámetro va de $\\cBlue{-1}$ a $\\cBlue{1}$. Calculamos el diámetro y el radio:',
                },
                {
                  kind: 'math',
                  katex: 'd = 1 - (-1) = 1 + 1 = 2 ; \\cBlue{r} = \\frac{2}{2} = \\cBlue{1}',
                },
                {
                  kind: 'prose',
                  text: 'Como la región está por encima del eje $x$:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{\\cBlue{-1}}^{\\cBlue{1}} \\cPurple{\\sqrt{1 - x^2}}\\,dx = \\frac{\\pi \\cdot \\cBlue{r}^2}{2} = \\frac{\\pi \\cdot \\cBlue{1}^2}{2} = \\frac{\\pi \\cdot 1}{2} = \\boxed{\\cEmerald{\\frac{\\pi}{2}}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Integral definida = π/2 (semicírculo superior de radio 1)',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso c)',
            lines: [
              {
                color: 'emerald',
                text: '$\\int_{-1}^1 \\sqrt{1-x^2}\\,dx = \\frac{\\pi \\cdot 1^2}{2} = \\frac{\\pi}{2}$ (semicírculo superior de centro $(0; 0)$ y radio $1$).',
              },
            ],
          },
        },
        {
          letter: 'd',
          title: 'Triángulos con signo para $f(x) = x$ en $[-1; 3]$',
          statementPrompt: 'Dibujar la región asociada a $\\int_{-1}^3 x\\,dx$ y evaluarla mediante fórmulas geométricas, distinguiendo área neta de área total.',
          colorLegend: [
            { color: 'purple', label: 'Raíz $x = 0$ donde la recta $y = x$ cruza el eje $x$' },
            { color: 'red', label: 'Triángulo negativo $R^-$ en $[-1; 0]$ debajo del eje $x$ ($A_- = \\frac{1}{2}$)' },
            { color: 'blue', label: 'Triángulo positivo $R^+$ en $[0; 3]$ sobre el eje $x$ ($A_+ = \\frac{9}{2}$)' },
            { color: 'emerald', label: 'Integral definida = área neta con signo ($4$)' },
            { color: 'amber', label: 'Área geométrica total sin signo ($5$)' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La región y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Aquí la función $f(x) = x$ cambia de signo dentro de $[-1; 3]$. Seguimos estos pasos:',
                  items: [
                    'Despejar el corte con el eje $x$ ($f(x) = 0$) y armar la tabla de signos/valores en $[-1; 3]$.',
                    'Identificar los dos triángulos rectángulos: $R^-$ (debajo del eje $x$) y $R^+$ (arriba del eje $x$).',
                    'Calcular la base, altura y área de cada triángulo ($A_-$ y $A_+$).',
                    'Sumar las contribuciones con su signo para obtener la integral definida ($4$) y contrastarla con el área geométrica total ($5$).',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Aditividad de la integral: $\\int_{-1}^3 x\\,dx = \\int_{-1}^0 x\\,dx + \\int_0^3 x\\,dx$.',
                    'Área neta con signo: la región sobre el eje $x$ ($f \\ge 0$) aporta $+A_+$ y la región debajo del eje $x$ ($f \\le 0$) aporta $-A_-$.',
                    'Área del triángulo: $A = \\frac{\\text{base} \\cdot \\text{altura}}{2}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Corte con el eje $x$, tabla de signos/valores y regiones',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Primero hallamos el punto donde la recta $f(x) = x$ corta al eje $x$ igualando la ordenada a cero:',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = 0 \\iff x = \\cPurple{0} \\in [-1; 3]',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos los extremos y un punto de prueba en cada subintervalo:',
                },
                {
                  kind: 'math',
                  katex: 'f(-1) = -1 < 0 ; f(-0{,}5) = -0{,}5 < 0 \\quad (x = -0{,}5 \\in (-1; 0)) ; f(0) = 0 ; f(1) = 1 > 0 \\quad (x = 1 \\in (0; 3)) ; f(3) = 3 > 0',
                },
                {
                  kind: 'math',
                  katex: '\\begin{array}{c|ccccc} x & -1 & (-1; 0) & \\cPurple{0} & (0; 3) & 3 \\\\ \\hline f(x) = x & -1 & \\cRed{-}\\;\\big(f(-0{,}5) = -0{,}5\\big) & \\cPurple{0} & \\cBlue{+}\\;\\big(f(1) = 1\\big) & 3 \\\\ \\hline \\text{Región} & (-1; -1) & \\cRed{R^- \\text{ (bajo eje } x\\text{)}} & \\text{corte } (0; 0) & \\cBlue{R^+ \\text{ (sobre eje } x\\text{)}} & (3; 3) \\end{array}',
                },
                {
                  kind: 'bullets',
                  items: [
                    'En $[-1; \\cPurple{0}]$ (región $\\cRed{R^-}$): la recta queda por debajo del eje $x$ ($y \\le 0$). El techo de la figura es el eje $x$ ($y = 0$) y el piso es $y = x$; sus vértices son $(-1; 0)$, $(0; 0)$ y $(-1; -1)$.',
                    'En $[\\cPurple{0}; 3]$ (región $\\cBlue{R^+}$): la recta queda por encima del eje $x$ ($y \\ge 0$). El techo es $y = x$ y el piso es el eje $x$ ($y = 0$); sus vértices son $(0; 0)$, $(3; 0)$ y $(3; 3)$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Calcular cada triángulo reemplazando base y altura',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Triángulo $\\cRed{R^-}$ en $[-1; 0]$ (debajo del eje $x$)',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos su base y su altura geométrica (distancia vertical desde el eje $x$ hasta $f(-1) = -1$):',
                },
                {
                  kind: 'math',
                  katex: '\\cRed{b_-} = \\cPurple{0} - (-1) = 0 + 1 = \\cRed{1}, \\qquad \\cRed{h_-} = |f(-1)| = |-1| = \\cRed{1}',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos su área $A_-$ y le asignamos signo negativo en la integral:',
                },
                {
                  kind: 'math',
                  katex: '\\cRed{A_-} = \\frac{\\cRed{b_-} \\cdot \\cRed{h_-}}{2} = \\frac{\\cRed{1} \\cdot \\cRed{1}}{2} = \\cRed{\\frac{1}{2}} \\implies \\int_{-1}^{\\cPurple{0}} x\\,dx = -\\cRed{A_-} = -\\cRed{\\frac{1}{2}}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Triángulo $\\cBlue{R^+}$ en $[0; 3]$ (sobre el eje $x$)',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos su base y su altura en $x = 3$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{b_+} = 3 - \\cPurple{0} = \\cBlue{3}, \\qquad \\cBlue{h_+} = f(3) = \\cBlue{3}',
                },
                {
                  kind: 'prose',
                  text: 'Como está sobre el eje $x$, aporta su área $A_+$ con signo positivo:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{A_+} = \\frac{\\cBlue{b_+} \\cdot \\cBlue{h_+}}{2} = \\frac{\\cBlue{3} \\cdot \\cBlue{3}}{2} = \\cBlue{\\frac{9}{2}} \\implies \\int_{\\cPurple{0}}^3 x\\,dx = +\\cBlue{A_+} = +\\cBlue{\\frac{9}{2}}',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Integral definida (área neta) vs. área geométrica total',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Para evaluar la integral definida combinamos $-A_- + A_+$:',
                },
                {
                  kind: 'math',
                  katex: '\\int_{-1}^3 x\\,dx = -\\cRed{A_-} + \\cBlue{A_+} = -\\cRed{\\frac{1}{2}} + \\cBlue{\\frac{9}{2}} = \\frac{-1 + 9}{2} = \\frac{8}{2} = \\frac{\\cancel{2} \\cdot 4}{\\cancel{2} \\cdot 1} = \\boxed{\\cEmerald{4}}',
                },
                {
                  kind: 'prose',
                  text: 'En cambio, el área geométrica total de las dos regiones encerradas (que equivale a $\\int_{-1}^3 |x|\\,dx$) resulta de sumar ambas áreas con signo positivo:',
                },
                {
                  kind: 'math',
                  katex: '\\text{Área total} = \\cRed{A_-} + \\cBlue{A_+} = \\cRed{\\frac{1}{2}} + \\cBlue{\\frac{9}{2}} = \\frac{1 + 9}{2} = \\frac{10}{2} = \\frac{\\cancel{2} \\cdot 5}{\\cancel{2} \\cdot 1} = \\cAmber{5}',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué la integral vale $4$ y no $5$?',
                  text: 'La integral definida $\\int_{-1}^3 x\\,dx = \\cEmerald{4}$ representa el área neta con signo ($-A_- + A_+$): la porción debajo del eje $x$ cuenta negativo porque $f(x) < 0$. El área geométrica total $\\cAmber{5}$ solo aparece si integramos $|f(x)|$ o si el enunciado pide el área encerrada entre la curva y el eje $x$.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Integral definida (área neta) = 4 · Área geométrica total = 5',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso d)',
            lines: [
              {
                color: 'emerald',
                text: 'Integral definida (área neta con signo): $\\int_{-1}^3 x\\,dx = -\\frac{1}{2} + \\frac{9}{2} = \\frac{-1 + 9}{2} = \\frac{8}{2} = 4$.',
              },
              {
                color: 'amber',
                text: 'Diferencia con el área geométrica total: sumando ambos triángulos en valor absoluto resulta $\\frac{1}{2} + \\frac{9}{2} = \\frac{1 + 9}{2} = \\frac{10}{2} = 5$.',
              },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Respuesta global · Evaluaciones geométricas (1a–1d)',
        lines: [
          { color: 'emerald', text: 'a) $\\int_1^2 5\\,dx = 1 \\cdot 5 = 5$ (rectángulo de base $1$ y altura $5$).' },
          { color: 'emerald', text: 'b) $\\int_0^2 (x+3)\\,dx = \\frac{(3+5)\\cdot 2}{2} = 8$ (trapecio rectángulo de alturas $3$, $5$ y ancho $2$).' },
          { color: 'emerald', text: 'c) $\\int_{-1}^1 \\sqrt{1-x^2}\\,dx = \\frac{\\pi \\cdot 1^2}{2} = \\frac{\\pi}{2}$ (semicírculo superior de radio $1$).' },
          { color: 'emerald', text: 'd) $\\int_{-1}^3 x\\,dx = -\\frac{1}{2} + \\frac{9}{2} = \\frac{-1+9}{2} = \\frac{8}{2} = 4$ (área neta con signo; área geométrica total $= \\frac{1+9}{2} = 5$).' },
        ],
      },
    },
  },

  // =========================================================================
  // PROBLEMA 2: CRITERIOS DE INTEGRABILIDAD RIEMANN (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-02',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Integrabilidad de Riemann y Cálculo de Integrales (4 Incisos)',
    shortTitle: 'Integrabilidad Riemann (2a–2d)',
    shortSummary:
      'Decidir si cuatro funciones (continua en abierto, signo, Dirichlet y parte entera) son integrables Riemann en sus intervalos y calcular la integral cuando corresponda.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Integrabilidad Riemann', 'Darboux', 'Dirichlet', 'Parte Entera', 'Función Signo'],
    statement: `Determinar si las funciones dadas son integrables en el intervalo dado. Justificar. En caso afirmativo calcular el valor de la integral definida en dicho intervalo:
a) $f(x) = x^3 + 3\\sqrt{x-2} + 2\\sen\\left(\\frac{\\pi}{2}x\\right)$ en $(2; 3)$
b) $f(x) = \\sg(x)$ en $[-1; 1]$
c) $f(x) = \\begin{cases} 1 & \\text{si } x \\in \\Q \\\\ -1 & \\text{si } x \\notin \\Q \\end{cases}$ en $[0; 1]$
d) $f(x) = [x]$ en $[-3; 1{,}5]$`,
    initialData: [
      {
        label: 'Inciso a)',
        symbol: 'f_a(x)',
        value: 'x^3+3\\sqrt{x-2}+2\\sen\\left(\\frac{\\pi}{2}x\\right)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Continua y acotada en $[2;3]$: la exclusión de los extremos en $(2;3)$ no afecta ni integrabilidad ni valor.',
        mentionInStatement: 'en (2; 3)',
      },
      {
        label: 'Inciso b)',
        symbol: 'f_b(x)',
        value: '\\sg(x),\\; [-1;1]',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Función acotada ($|\\sg(x)|\\le 1$) con una única discontinuidad de salto finito en $x=0$.',
        mentionInStatement: '\\sg(x)',
      },
      {
        label: 'Inciso c)',
        symbol: 'f_c(x)',
        value: '\\pm 1\\ (\\Q\\text{ vs }\\R\\setminus\\Q)',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Función de tipo Dirichlet: discontinua en todo punto de $[0;1]$ por densidad de racionales e irracionales.',
        mentionInStatement: 'x \\in \\Q',
      },
      {
        label: 'Inciso d)',
        symbol: 'f_d(x)',
        value: '[x],\\; [-3;1{,}5]',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Función escalonada acotada con exactamente $4$ saltos finitos en $x=-2,-1,0,1$.',
        mentionInStatement: '[x]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Función escalonada integrable: integral neta de f(x) = [x] en [-3; 1,5]',
      subtitle: 'Aunque floor(x) tiene 4 discontinuidades de salto finito, es acotada e integrable sumando rectángulos.',
      xLabel: 'x',
      yLabel: '[x]',
      xRange: [-3.2, 2],
      yRange: [-3.5, 2],
      probeInitial: 0.5,
      curves: [
        { id: 'floor2d', label: 'f(x) = [x]', expr: 'floor(x)', color: '#38bdf8' },
      ],
      shadedRegion: {
        upperExpr: 'floor(x)',
        xMin: -3,
        xMax: 1.5,
        label: 'Integral neta de [x] en [-3; b]',
        interactiveUpperSlider: { min: -2, max: 1.5, step: 0.5, initial: 1.5, label: 'Límite superior b' },
      },
      points: [
        { x: -3, y: -3, label: '(-3, -3)', style: 'closed' },
        { x: 1.5, y: 1, label: '(1.5, 1)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: '\\sg(x)',
        name: 'Función signo',
        description: 'Vale $-1$ si $x<0$, $+1$ si $x>0$ y $0$ (o indefinida) en $x=0$.',
        value: '\\pm 1',
        colorKey: 'velocity',
        status: 'Dato inicial',
      },
      {
        symbol: '[x]',
        name: 'Función parte entera',
        description: 'Mayor entero menor o igual que $x$; constante igual a $k$ en cada intervalo $[k; k+1)$.',
        value: 'k \\le x < k+1',
        colorKey: 'optics',
        status: 'Dato inicial',
      },
    ],
    strategy: {
      phenomenon:
        'Distinción entre funciones acotadas con finitas discontinuidades (integrables Riemann) y funciones cuyas sumas superior e inferior de Darboux nunca coinciden.',
      referenceSystem:
        'Particiones $P$ del intervalo y criterio de acotación + conjunto finito de discontinuidades.',
      roadmap:
        'Verificar acotación y cantidad de discontinuidades → calcular a) por Barrow y b), d) sumando intervalos constantes → en c) comparar sumas superior e inferior de Darboux.',
    },
    sections: [
      {
        letter: 'a',
        title: '$f(x) = x^3 + 3\\sqrt{x-2} + 2\\sen(\\frac{\\pi}{2}x)$ en $(2; 3)$',
        questionPrompt: 'Determinar integrabilidad y calcular la integral en (2; 3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar integrabilidad en $(2; 3)$',
            theoremName: 'Criterio de integrabilidad por continuidad y acotación',
            hypotheses: [
              {
                label: 'Continuidad en $[2; 3]$',
                conditionKatex: 'x-2\\ge 0\\;\\forall x\\in[2;3]',
                verified: true,
                justification: 'Cada término es continuo en $[2;3]$, luego $f$ es continua en $(2;3)$ con límites laterales finitos en $2^+$ ($8$) y $3^-$ ($28$).',
              },
              {
                label: 'Acotación e invariancia en extremos',
                conditionKatex: 'f \\text{ acotada en } (2;3)',
                verified: true,
                justification: 'Toda función acotada en $[2;3]$ y continua en $(2;3)$ es integrable Riemann; excluir los extremos no altera el valor.',
              },
            ],
            explanation:
              'La función es integrable en $(2;3)$ con el mismo valor que sobre $[2;3]$.',
            formulaKatex: '\\exists\\,\\int_2^3 f(x)\\,dx',
            resultKatex: '\\text{Es integrable en } (2; 3)',
          },
          {
            stepNumber: 2,
            title: 'Evaluar mediante Regla de Barrow',
            explanation:
              'Una primitiva de $f(x)$ es $F(x) = \\frac{x^4}{4} + 2(x-2)^{3/2} - \\frac{4}{\\pi}\\cos\\left(\\frac{\\pi}{2}x\\right)$. Evaluando entre $2$ y $3$:',
            formulaKatex: '\\left[\\frac{x^4}{4} + 2(x-2)^{3/2} - \\frac{4}{\\pi}\\cos\\left(\\frac{\\pi}{2}x\\right)\\right]_2^3 = \\left(\\frac{81}{4}+2-0\\right) - \\left(\\frac{16}{4}+0+\\frac{4}{\\pi}\\right)',
            resultKatex: '\\frac{73}{4} - \\frac{4}{\\pi}',
          },
        ],
      },
      {
        letter: 'b',
        title: '$f(x) = \\sg(x)$ en $[-1; 1]$',
        questionPrompt: 'Determinar integrabilidad y calcular la integral de sg(x) en [-1; 1].',
        steps: [
          {
            stepNumber: 1,
            title: 'Justificar integrabilidad por discontinuidades finitas y calcular',
            theoremName: 'Integrabilidad de funciones acotadas con finitas discontinuidades',
            hypotheses: [
              {
                label: 'Acotación en $[-1; 1]$',
                conditionKatex: '|\\sg(x)| \\le 1\\;\\forall x\\in[-1;1]',
                verified: true,
                justification: 'Solo toma los valores $-1$, $0$ y $1$.',
              },
              {
                label: 'Número finito de discontinuidades',
                conditionKatex: '\\text{Único salto en } x=0',
                verified: true,
                justification: 'Es constante (luego continua) en $[-1;0)$ y en $(0;1]$.',
              },
            ],
            explanation:
              'Es integrable en $[-1;1]$. Partiendo el intervalo en $x=0$ las dos integrales se compensan:',
            formulaKatex: '\\int_{-1}^1 \\sg(x)\\,dx = \\int_{-1}^0 (-1)\\,dx + \\int_0^1 1\\,dx = -1 + 1',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Función tipo Dirichlet en $[0; 1]$',
        questionPrompt: 'Determinar si la función ±1 según x∈ℚ o x∉ℚ es integrable en [0; 1].',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparar sumas superiores e inferiores de Darboux',
            explanation:
              'Para toda partición $P=\\{x_0,\\dots,x_n\\}$ de $[0;1]$, en cada subintervalo $[x_{i-1};x_i]$ con $\\Delta x_i>0$ existen tanto racionales como irracionales por densidad de $\\Q$ y $\\R\\setminus\\Q$. Luego el supremo es $M_i=1$ y el ínfimo es $m_i=-1$ en todo subintervalo:',
            formulaKatex: 'S(P,f)=\\sum_{i=1}^n 1\\cdot\\Delta x_i = 1, \\qquad s(P,f)=\\sum_{i=1}^n (-1)\\cdot\\Delta x_i = -1',
            resultKatex: '\\overline{\\int_0^1}f = 1 \\ne -1 = \\underline{\\int_0^1}f \\implies \\text{No es integrable}',
          },
        ],
      },
      {
        letter: 'd',
        title: '$f(x) = [x]$ en $[-3; 1{,}5]$',
        questionPrompt: 'Determinar integrabilidad y calcular la integral de [x] en [-3; 1,5].',
        steps: [
          {
            stepNumber: 1,
            title: 'Justificar integrabilidad y sumar los tramos constantes',
            explanation:
              'En $[-3; 1{,}5]$, $[x]$ está acotada ($-3\\le [x]\\le 1$) y posee solo $4$ discontinuidades de salto finito ($x=-2,-1,0,1$), luego es integrable. Sumando los rectángulos de cada tramo:',
            formulaKatex: '\\int_{-3}^{1{,}5}[x]\\,dx = (-3)\\cdot 1 + (-2)\\cdot 1 + (-1)\\cdot 1 + 0\\cdot 1 + 1\\cdot 0{,}5 = -6 + \\frac{1}{2}',
            resultKatex: '-\\frac{11}{2}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición suficiente de integrabilidad Riemann',
      formula: 'f \\text{ acotada en } [a;b] \\text{ con finitas discontinuidades } \\implies f \\text{ integrable en } [a;b]',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Afirmar que b) o d) no son integrables por tener saltos',
        mistakeType: 'Confusión entre continuidad e integrabilidad',
        explanation:
          'La continuidad es suficiente pero no necesaria para integrar: basta estar acotada y tener finitos (o numerables de medida nula) puntos de discontinuidad.',
      },
      {
        title: 'Evaluar a) omitiendo el factor 2/π en la primitiva trigonométrica',
        mistakeType: 'Error de sustitución lineal',
        explanation:
          '$\\int 2\\sen(\\frac{\\pi}{2}x)\\,dx = -\\frac{4}{\\pi}\\cos(\\frac{\\pi}{2}x) + C$ y $\\cos\\pi = -1$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'El inciso c) es la prueba estándar de no integrabilidad Riemann: apoyate explícitamente en la densidad de $\\Q$ e irracionales dentro de cada subintervalo $[x_{i-1}; x_i]$ de una partición cualquiera.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-02',
        author: 'Lucía M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: 'En el inciso a), ¿por qué se puede aplicar Barrow si el intervalo es abierto $(2;3)$?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque los límites laterales en $2^+$ y $3^-$ son finitos, de modo que $f$ coincide en $(2;3)$ con la función continua en $[2;3]$; cambiar o quitar los extremos no modifica la integral de Riemann.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Sí, 73/4 - 4/π; b) Sí, 0; c) No es integrable; d) Sí, -11/2.',
      katex: '\\text{a) Sí: } \\frac{73}{4}-\\frac{4}{\\pi} \\quad ; \\quad \\text{b) Sí: } 0 \\quad ; \\quad \\text{c) No} \\quad ; \\quad \\text{d) Sí: } -\\frac{11}{2}',
    },
  },

  // =========================================================================
  // PROBLEMA 3: ADITIVIDAD Y LINEALIDAD DE INTEGRALES DEFINIDAS (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-03',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Propiedades de Aditividad y Linealidad (4 Incisos)',
    shortTitle: 'Aditividad y linealidad (3a–3d)',
    shortSummary:
      'Calcular cuatro integrales a partir de los valores ∫₋₁¹ f = 0 y ∫₀¹ f = 2 aplicando aditividad respecto del intervalo y extracción de constantes.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 6)',
    difficulty: 'Básico',
    tags: ['Propiedades de Integrales', 'Aditividad de Intervalos', 'Linealidad'],
    statement: `Sabiendo que $\\int_{-1}^1 f(x)\\,dx = 0$ y $\\int_0^1 f(x)\\,dx = 2$, hallar:
a) $\\int_{-1}^0 f(x)\\,dx$
b) $\\int_0^1 f(x)\\,dx - \\int_{-1}^0 f(x)\\,dx$
c) $\\int_{-1}^1 3f(x)\\,dx$
d) $\\int_0^1 3f(x)\\,dx$`,
    initialData: [
      {
        label: 'Integral en [-1; 1]',
        symbol: 'I_{[-1;1]}',
        value: '\\int_{-1}^1 f(x)\\,dx = 0',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Representa la suma de las integrales en $[-1;0]$ y $[0;1]$.',
        mentionInStatement: '\\int_{-1}^1 f(x)\\,dx = 0',
      },
      {
        label: 'Integral en [0; 1]',
        symbol: 'I_{[0;1]}',
        value: '\\int_0^1 f(x)\\,dx = 2',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Permite despejar $\\int_{-1}^0 f(x)\\,dx$ por aditividad.',
        mentionInStatement: '\\int_0^1 f(x)\\,dx = 2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Ejemplo compatible: f(x) = 4x cumple ∫₋₁¹ f = 0 y ∫₀¹ f = 2',
      subtitle: 'La integral en [-1; 0] vale -2 y cancela exactamente el +2 del intervalo [0; 1].',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-1.3, 1.3],
      yRange: [-4.5, 4.5],
      probeInitial: 0.5,
      curves: [
        { id: 'ex3', label: 'Ejemplo f(x) = 4x', expr: '4 * x', color: '#38bdf8' },
      ],
      shadedRegion: {
        upperExpr: '4 * x',
        xMin: -1,
        xMax: 1,
        label: 'Integral acumulada en [-1; b]',
        interactiveUpperSlider: { min: -1, max: 1, step: 0.1, initial: 1, label: 'Límite superior b' },
      },
      points: [
        { x: -1, y: -4, label: '(-1, -4)', style: 'closed' },
        { x: 0, y: 0, label: '(0, 0)', style: 'critical' },
        { x: 1, y: 4, label: '(1, 4)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: '\\int_a^b f = \\int_a^c f + \\int_c^b f',
        name: 'Aditividad del intervalo',
        description: 'Descompone la integral sobre $[a;b]$ en subintervalos adyacentes.',
        value: '\\text{Partición en } c',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Cálculo algebraico con integrales definidas usando aditividad en $c=0$ y homogeneidad respecto del producto por escalar.',
      referenceSystem:
        'Descomposición del dominio $[-1;1]=[-1;0]\\cup[0;1]$.',
      roadmap:
        'Despejar $\\int_{-1}^0 f(x)\\,dx$ desde $\\int_{-1}^1 f = \\int_{-1}^0 f + \\int_0^1 f$ → sustituir en b) → extraer la constante $3$ en c) y d).',
    },
    sections: [
      {
        letter: 'a',
        title: 'Despejar $\\int_{-1}^0 f(x)\\,dx$',
        questionPrompt: 'Hallar ∫₋₁⁰ f(x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar aditividad en $c=0$',
            explanation: 'Separamos $[-1; 1]$ en $[-1; 0]$ y $[0; 1]$:',
            formulaKatex: '\\int_{-1}^1 f(x)\\,dx = \\int_{-1}^0 f(x)\\,dx + \\int_0^1 f(x)\\,dx \\implies 0 = \\int_{-1}^0 f(x)\\,dx + 2',
            resultKatex: '-2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Calcular $\\int_0^1 f(x)\\,dx - \\int_{-1}^0 f(x)\\,dx$',
        questionPrompt: 'Evaluar ∫₀¹ f(x) dx - ∫₋₁⁰ f(x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustituir ambos valores respetando el doble signo negativo',
            explanation: 'Reemplazamos $\\int_0^1 f = 2$ y $\\int_{-1}^0 f = -2$:',
            formulaKatex: '2 - (-2) = 2 + 2',
            resultKatex: '4',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Calcular $\\int_{-1}^1 3f(x)\\,dx$',
        questionPrompt: 'Evaluar ∫₋₁¹ 3f(x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extraer la constante por homogeneidad',
            explanation: 'Multiplicamos la integral en $[-1; 1]$ por $3$:',
            formulaKatex: '3\\int_{-1}^1 f(x)\\,dx = 3\\cdot 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Calcular $\\int_0^1 3f(x)\\,dx$',
        questionPrompt: 'Evaluar ∫₀¹ 3f(x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extraer la constante en $[0; 1]$',
            explanation: 'Multiplicamos la integral en $[0; 1]$ por $3$:',
            formulaKatex: '3\\int_0^1 f(x)\\,dx = 3\\cdot 2',
            resultKatex: '6',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Aditividad y homogeneidad de la integral definida',
      formula: '\\int_a^b k f(x)\\,dx = k\\left(\\int_a^c f(x)\\,dx + \\int_c^b f(x)\\,dx\\right)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Error de signo en la resta del inciso b)',
        mistakeType: 'Error algebraico de signos',
        explanation:
          'Al restar un resultado negativo hay que escribir $2 - (-2) = 4$, no $2 - 2 = 0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'No asumas que $f$ es impar por tener integral nula en $[-1;1]$: solo se usan propiedades lineales y aditivas válidas para toda función integrable.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-03',
        author: 'Mateo R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 4 días',
        question: '¿El dato $\\int_{-1}^1 f(x)\\,dx = 0$ implica que $f$ es impar?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, solo significa que el área neta positiva y negativa en $[-1; 1]$ se equilibran.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) -2; b) 4; c) 0; d) 6.',
      katex: '\\text{a) } -2 \\quad ; \\quad \\text{b) } 4 \\quad ; \\quad \\text{c) } 0 \\quad ; \\quad \\text{d) } 6',
    },
  },

  // =========================================================================
  // PROBLEMA 4: TRASLACIÓN Y PARIDAD EN INTEGRALES DEFINIDAS (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-04',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Linealidad, Traslación Horizontal y Paridad (4 Incisos)',
    shortTitle: 'Traslación y simetría (4a–4d)',
    shortSummary:
      'Usar linealidad, cambio de variable u=x+1 y simetrías de función par e impar en [-3; 3] sabiendo que ∫₀³ f(x) dx = 5.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Simetría Par e Impar', 'Sustitución en Definida', 'Linealidad'],
    statement: `Dada $f$ continua en el intervalo $[-3; 3]$ y si se sabe que $\\int_0^3 f(x)\\,dx = 5$, hallar:
a) $\\int_0^3 (f(x)+1)\\,dx$
b) $\\int_{-1}^2 f(x+1)\\,dx$
c) $\\int_{-3}^3 f(x)\\,dx$ suponiendo que $f$ es par
d) $\\int_{-3}^3 f(x)\\,dx$ suponiendo que $f$ es impar`,
    initialData: [
      {
        label: 'Continuidad en [-3; 3]',
        symbol: 'f \\in C([-3;3])',
        unit: '',
        value: '[-3; 3]',
        colorKey: 'distance',
        whyThisData: 'Asegura la integrabilidad de $f$ y la validez de las sustituciones sobre el dominio.',
        mentionInStatement: 'continua en el intervalo [-3; 3]',
      },
      {
        label: 'Integral conocida',
        symbol: 'I_{[0;3]}',
        value: '\\int_0^3 f(x)\\,dx = 5',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Referencia base para evaluar linealidad, desplazamiento $x+1$ y paridad.',
        mentionInStatement: '\\int_0^3 f(x)\\,dx = 5',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Ejemplo par con integral 5 en [0; 3]: f(x) = (5/9)x²',
      subtitle: 'Cuando f es par, ∫₋₃³ f = 2∫₀³ f = 10; además la traslación f(x+1) en [-1; 2] conserva el valor 5.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3.3, 3.3],
      yRange: [-0.5, 6],
      probeInitial: 1.5,
      curves: [
        { id: 'par4', label: 'Par f(x) = (5/9)x^2', expr: '(5/9) * pow(x, 2)', color: '#38bdf8' },
        { id: 'shift4', label: 'Trasladada f(x+1)', expr: '(5/9) * pow(x + 1, 2)', domain: [-1, 2], color: '#34d399', dashed: true },
      ],
      shadedRegion: {
        upperExpr: '(5/9) * pow(x, 2)',
        xMin: -3,
        xMax: 3,
        label: 'Integral par desde -3 hasta b',
        interactiveUpperSlider: { min: 0, max: 3, step: 0.25, initial: 3, label: 'Límite superior b' },
      },
      points: [
        { x: 0, y: 0, label: '(0, 0)', style: 'closed' },
        { x: 3, y: 5, label: '(3, 5)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: 'f(-x)=f(x)',
        name: 'Simetría par',
        description: 'En un intervalo simétrico $[-a;a]$, el tramo negativo duplica exactamente al tramo $[0;a]$.',
        value: '2\\int_0^a f(x)\\,dx',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'f(-x)=-f(x)',
        name: 'Simetría impar',
        description: 'En $[-a;a]$, las áreas a izquierda y derecha del origen tienen signo opuesto y se anulan.',
        value: '0',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Efecto de sumar una constante, trasladar el argumento y utilizar paridad en una integral definida.',
      referenceSystem:
        'Intervalo simétrico $[-3; 3]$ y subintervalos $[0; 3]$ y $[-1; 2]$.',
      roadmap:
        'Separar la suma en a) → sustituir $u=x+1$ actualizando límites en b) → usar $u=-x$ para deducir paridad en c) y d).',
    },
    sections: [
      {
        letter: 'a',
        title: 'Linealidad de $\\int_0^3 (f(x)+1)\\,dx$',
        questionPrompt: 'Hallar ∫₀³ (f(x)+1) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Distribuir la integral respecto de la suma',
            explanation: 'Integramos $f(x)$ y la constante $1$ sobre el intervalo $[0;3]$ de longitud $3$:',
            formulaKatex: '\\int_0^3 (f(x)+1)\\,dx = \\int_0^3 f(x)\\,dx + \\int_0^3 1\\,dx = 5 + (3-0)',
            resultKatex: '8',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Traslación horizontal $\\int_{-1}^2 f(x+1)\\,dx$',
        questionPrompt: 'Hallar ∫₋₁² f(x+1) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar cambio de variable $u=x+1$ con nuevos límites',
            explanation:
              'Sea $u=x+1 \\implies du=dx$. Si $x=-1$ entonces $u=0$, y si $x=2$ entonces $u=3$. La curva se desplazó $1$ unidad a la izquierda sin deformar el área:',
            formulaKatex: '\\int_{-1}^2 f(x+1)\\,dx = \\int_0^3 f(u)\\,du',
            resultKatex: '5',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Integral de función par en $[-3; 3]$',
        questionPrompt: 'Hallar ∫₋₃³ f(x) dx suponiendo f par.',
        steps: [
          {
            stepNumber: 1,
            title: 'Duplicar la integral sobre $[0; 3]$',
            explanation:
              'Partiendo en $0$ y sustituyendo $u=-x$ en $[-3;0]$, como $f(-u)=f(u)$ resulta $\\int_{-3}^0 f(x)\\,dx = \\int_0^3 f(u)\\,du = 5$:',
            formulaKatex: '\\int_{-3}^3 f(x)\\,dx = 2\\int_0^3 f(x)\\,dx = 2\\cdot 5',
            resultKatex: '10',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Integral de función impar en $[-3; 3]$',
        questionPrompt: 'Hallar ∫₋₃³ f(x) dx suponiendo f impar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Anulación por antisimetría',
            explanation:
              'Si $f(-u)=-f(u)$, entonces $\\int_{-3}^0 f(x)\\,dx = -\\int_0^3 f(u)\\,du = -5$, por lo que la suma en $[-3;3]$ es nula:',
            formulaKatex: '\\int_{-3}^3 f(x)\\,dx = -\\int_0^3 f(x)\\,dx + \\int_0^3 f(x)\\,dx = -5 + 5',
            resultKatex: '0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Simetría par/impar y traslación',
      formula: 'f \\text{ par} \\implies \\int_{-a}^a f = 2\\int_0^a f, \\quad f \\text{ impar} \\implies \\int_{-a}^a f = 0',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Sumar +1 en vez de +3 en el inciso a)',
        mistakeType: 'Omisión del largo del intervalo',
        explanation:
          'Al integrar la constante $1$ en $[0;3]$ se suma el área de un rectángulo de base $3$ y altura $1$, es decir $+3$.',
      },
      {
        title: 'No actualizar los límites en la sustitución u = x + 1',
        mistakeType: 'Error de límites en cambio de variable',
        explanation:
          'Al pasar a la variable $u$, los extremos $[-1;2]$ se transforman en $[0;3]$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En toda sustitución dentro de una integral definida, cambiá los extremos de integración en el mismo renglón en que escribís el nuevo diferencial.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-04',
        author: 'Sofía P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué $\\int_0^3 (f(x)+1)\\,dx$ da $8$ y no $6$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $\\int_0^3 1\\,dx = 3-0 = 3$, no $1$. Sumar $1$ a la función agrega un rectángulo de altura $1$ y ancho $3$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 8; b) 5; c) 10; d) 0.',
      katex: '\\text{a) } 8 \\quad ; \\quad \\text{b) } 5 \\quad ; \\quad \\text{c) } 10 \\quad ; \\quad \\text{d) } 0',
    },
  },

  // =========================================================================
  // PROBLEMA 5: FUNCIÓN INTEGRAL DESDE GRÁFICO POLIGONAL (2 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-05',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Función Integral F(x) a Partir de un Gráfico (2 Incisos)',
    shortTitle: 'Función integral gráfica (5a–5b)',
    shortSummary:
      'Evaluar F(4) y F(7) para F(x) = ∫₀ˣ f(t) dt a partir de la poligonal dada en [0; 7] y hallar la expresión por tramos y el gráfico de F.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Función Integral', 'Acumulación de Área', 'Gráfico por Tramos', 'TFCI'],
    statement: `La figura representa el gráfico de una función $f: [0,7] \\to \\R$ (constante $y=1$ en $[0;4]$, segmento recto de $(4;1)$ a $(6;-1)$ pasando por $(5;0)$, y constante $y=-1$ en $[6;7]$). Considere $F: [0,7] \\to \\R$ la función definida por $F(x) = \\int_0^x f(t)\\,dt$.
a) Calcular $F(4)$ y $F(7)$.
b) Realizar un gráfico de $F$.`,
    initialData: [
      {
        label: 'Tramo [0; 4]',
        symbol: 'f(t)',
        value: '1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Altura constante positiva $1$: $F(x)$ crece linealmente con pendiente $+1$.',
        mentionInStatement: '[0,7]',
      },
      {
        label: 'Tramo [4; 6]',
        symbol: 'f(t)',
        value: '-t + 5',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Segmento decreciente con raíz en $t=5$, donde $F(x)$ alcanza un máximo local y absoluto.',
        mentionInStatement: 'f',
      },
      {
        label: 'Tramo [6; 7]',
        symbol: 'f(t)',
        value: '-1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Altura constante $-1$: $F(x)$ decrece linealmente con pendiente $-1$.',
        mentionInStatement: 'F(x) = \\int_0^x f(t)\\,dt',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Integrando f(t) y su función acumulación F(x) en [0; 7]',
      subtitle: 'La curva azul F(x) tiene pendiente igual a f(t) (punteada verde), alcanzando su máximo F(5) = 4,5.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.3, 7.3],
      yRange: [-1.5, 5],
      probeInitial: 5,
      curves: [
        {
          id: 'F5',
          label: 'F(x) acumulada',
          expr: 'x <= 4 ? x : (x <= 6 ? -0.5*pow(x, 2) + 5*x - 8 : -x + 10)',
          domain: [0, 7],
          color: '#38bdf8',
        },
        {
          id: 'f5',
          label: 'f(t) integrando',
          expr: 'x <= 4 ? 1 : (x <= 6 ? -x + 5 : -1)',
          domain: [0, 7],
          color: '#34d399',
          dashed: true,
        },
      ],
      shadedRegion: {
        upperExpr: 'x <= 4 ? 1 : (x <= 6 ? -x + 5 : -1)',
        xMin: 0,
        xMax: 7,
        label: 'Área neta acumulada F(b)',
        interactiveUpperSlider: { min: 0, max: 7, step: 0.25, initial: 4, label: 'Extremo x = b' },
      },
      points: [
        { x: 4, y: 4, label: 'F(4)=4', style: 'closed' },
        { x: 5, y: 4.5, label: 'Máx F(5)=4.5', style: 'critical' },
        { x: 6, y: 4, label: 'F(6)=4', style: 'closed' },
        { x: 7, y: 3, label: 'F(7)=3', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: 'F(x)=\\int_0^x f(t)\\,dt',
        name: 'Función integral',
        description: 'Área neta acumulada desde $t=0$ hasta $t=x$; su derivada $F\'(x)=f(x)$ indica crecimiento y concavidad de $F$.',
        value: 'F\'(x) = f(x)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon:
        'Relación geométrica y analítica entre un integrando continuo por tramos $f(t)$ y su función integral $F(x)=\\int_0^x f(t)\\,dt$.',
      referenceSystem:
        'Intervalo $[0; 7]$ particionado en $[0; 4]$, $(4; 6]$ y $(6; 7]$.',
      roadmap:
        'Evaluar $F(4)$ y $F(7)$ con áreas de rectángulo y triángulos → integrar cada tramo acumulando $F(4)=4$ y $F(6)=4$ → graficar recta, parábola con máximo en $x=5$ y recta final.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Evaluación geométrica de $F(4)$ y $F(7)$',
        questionPrompt: 'Calcular F(4) y F(7).',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $F(4)$ como área del rectángulo en $[0; 4]$',
            explanation: 'Sobre $[0; 4]$, $f(t)=1$ encierra un rectángulo de base $4$ y altura $1$:',
            formulaKatex: 'F(4) = \\int_0^4 1\\,dt = 4\\cdot 1',
            resultKatex: 'F(4) = 4',
          },
          {
            stepNumber: 2,
            title: 'Calcular $F(7)$ sumando las áreas con signo en $[4; 7]$',
            explanation:
              'Entre $4$ y $5$ hay un triángulo positivo de área $+1/2$ y entre $5$ y $6$ uno simétrico negativo de aporte $-1/2$ (se cancelan); entre $6$ y $7$ hay un cuadrado debajo del eje que resta $1$:',
            formulaKatex: 'F(7) = 4 + \\frac{1\\cdot 1}{2} - \\frac{1\\cdot 1}{2} - 1\\cdot 1',
            resultKatex: 'F(7) = 3',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Expresión analítica por tramos y gráfico de $F(x)$',
        questionPrompt: 'Realizar un gráfico de F.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integrar explícitamente en $[0;4]$, $(4;6]$ y $(6;7]$',
            explanation:
              'En $[0;4]$: $F(x)=\\int_0^x 1\\,dt=x$. En $(4;6]$: $F(x)=F(4)+\\int_4^x (-t+5)\\,dt=4+\\left[-\\frac{t^2}{2}+5t\\right]_4^x=-\\frac{x^2}{2}+5x-8$. En $(6;7]$: $F(x)=F(6)+\\int_6^x (-1)\\,dt=4-(x-6)=-x+10$.',
            formulaKatex: 'F(x) = \\begin{cases} x & \\text{si } 0\\le x\\le 4 \\\\ -\\frac{x^2}{2}+5x-8 & \\text{si } 4< x\\le 6 \\\\ -x+10 & \\text{si } 6< x\\le 7 \\end{cases}',
            resultKatex: 'F(0)=0,\\; F(4)=4,\\; F(5)=4{,}5,\\; F(6)=4,\\; F(7)=3',
          },
          {
            stepNumber: 2,
            title: 'Describir el trazado continuo de $F$',
            explanation:
              'Recta creciente de $(0;0)$ a $(4;4)$; arco parabólico cóncavo hacia abajo ($F\'\'=f\'=-1<0$) con vértice máximo en $(5; 4{,}5)$ hasta $(6;4)$; y recta decreciente hasta $(7;3)$.',
            formulaKatex: 'F\'(x) = f(x) \\implies \\text{Máximo en } x=5\\ (F(5)=4{,}5)',
            resultKatex: '\\text{Curva } C^1([0;7])',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acumulación por tramos y extremos de la función integral',
      formula: 'F(x) = F(c) + \\int_c^x f(t)\\,dt, \\qquad F\'(x)=f(x)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar sumar la constante acumulada F(4)=4 al integrar el segundo tramo',
        mistakeType: 'Discontinuidad artificial en F(x)',
        explanation:
          'Sin sumar $F(4)=4$, las ramas quedarían desconectadas en $x=4$; toda función integral es continua.',
      },
      {
        title: 'Pasar por alto el máximo en x = 5 al graficar',
        mistakeType: 'Gráfico incompleto',
        explanation:
          'En $x=5$, $F\'(5)=f(5)=0$ y pasa de positivo a negativo, generando un máximo en $(5; 4{,}5)$ superior a $F(4)=4$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre chequeá que tu fórmula por tramos de $F(x)$ dé el mismo valor a izquierda y derecha en los puntos de empalme ($x=4$ y $x=6$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-05',
        author: 'Julián V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿$F(x)$ tiene puntos angulosos en $x=4$ y $x=6$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, porque $f$ es continua en $x=4$ y $x=6$; por el TFCI la derivada $F\'(x)=f(x)$ existe y vale $1$ en $x=4$ y $-1$ en $x=6$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F(4) = 4, F(7) = 3; b) F(x) = x en [0;4], -x²/2 + 5x - 8 en (4;6], -x + 10 en (6;7].',
      katex: 'F(4)=4,\\ F(7)=3;\\quad F(x)=\\begin{cases}x & 0\\le x\\le 4 \\\\ -\\frac{x^2}{2}+5x-8 & 4<x\\le 6 \\\\ -x+10 & 6<x\\le 7\\end{cases}',
    },
  },

  // =========================================================================
  // PROBLEMA 6: FUNCIONES INTEGRALES DE INTEGRANDOS CON SALTOS (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-06',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Funciones Integrales con Integrandos Discontinuos (4 Incisos)',
    shortTitle: 'Acumulación con saltos y módulo (6a–6d)',
    shortSummary:
      'Calcular Fᵢ(x) = ∫₋₁ˣ fᵢ(t) dt para funciones por tramos con saltos finitos y distinguir el área neta F₁(5) del área geométrica F₃(5).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Función Integral', 'Funciones por Tramos', 'Área vs Integral', 'Valor Absoluto'],
    statement: `Calcular y graficar la función $F_i(x) = \\int_{-1}^x f_i(t)\\,dt$ para las funciones $f_i$ dadas, en el intervalo que corresponda:
a) $f_1(x) = \\begin{cases} -1 & \\text{si } -1 \\le x < 0 \\\\ 2 & \\text{si } 0 \\le x < 4 \\\\ 1/2 & \\text{si } 4 \\le x \\le 6 \\end{cases}$
b) $f_2(x) = \\begin{cases} -2 & \\text{si } -1 \\le x \\le 0 \\\\ x+3 & \\text{si } 0 < x < 2 \\end{cases}$
c) ¿Qué representa $F_1(5)$?
d) $f_3(x) = |f_1(x)|$ ¿Qué representa $F_3(5)$?`,
    initialData: [
      {
        label: 'Límite inferior',
        symbol: 'F_i(-1)',
        value: '0',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Toda acumulación parte de $t=-1$, fijando $F_i(-1)=0$.',
        mentionInStatement: 'F_i(x) = \\int_{-1}^x f_i(t)\\,dt',
      },
      {
        label: 'Intervalo de f₁',
        symbol: '\\Dom(f_1)',
        value: '[-1; 6]',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Función escalonada con saltos finitos en $x=0$ y $x=4$.',
        mentionInStatement: 'f_1(x)',
      },
      {
        label: 'Intervalo de f₂',
        symbol: '\\Dom(f_2)',
        value: '[-1; 2)',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Salto finito en $x=0$: genera tramo lineal seguido de arco cuadrático continuo en $[-1; 2]$.',
        mentionInStatement: 'f_2(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Poligonal continua F₁(x) e integrando escalonado f₁(t) en [-1; 6]',
      subtitle: 'F₁(x) es continua con puntos angulosos en x=0 y x=4 donde salta f₁(t). En x=5, F₁(5)=7,5 es área neta.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.3, 6.3],
      yRange: [-1.8, 8.5],
      probeInitial: 5,
      curves: [
        {
          id: 'F1_6',
          label: 'F₁(x)',
          expr: 'x < 0 ? -x - 1 : (x <= 4 ? 2*x - 1 : 0.5*x + 5)',
          domain: [-1, 6],
          color: '#38bdf8',
        },
        {
          id: 'f1_6',
          label: 'f₁(t)',
          expr: 'x < 0 ? -1 : (x < 4 ? 2 : 0.5)',
          domain: [-1, 6],
          color: '#34d399',
          dashed: true,
        },
      ],
      shadedRegion: {
        upperExpr: 'x < 0 ? -1 : (x < 4 ? 2 : 0.5)',
        xMin: -1,
        xMax: 6,
        label: 'F₁(b) desde -1 hasta b',
        interactiveUpperSlider: { min: -1, max: 6, step: 0.25, initial: 5, label: 'Extremo superior b' },
      },
      points: [
        { x: 0, y: -1, label: 'F₁(0)=-1', style: 'critical' },
        { x: 4, y: 7, label: 'F₁(4)=7', style: 'critical' },
        { x: 5, y: 7.5, label: 'F₁(5)=7.5', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: 'F_3(5) = \\int_{-1}^5 |f_1(t)|\\,dt',
        name: 'Área geométrica encerrada',
        description: 'Integrar el valor absoluto convierte en positivas las regiones debajo del eje $x$.',
        value: '\\frac{19}{2}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon:
        'Integración acumulada de funciones seccionalmente continuas con saltos y contraste entre área neta e integral del valor absoluto.',
      referenceSystem:
        'Intervalos $[-1; 6]$ para $f_1$ y $[-1; 2]$ para $f_2$.',
      roadmap:
        'Integrar $f_1$ en $[-1;0)$, $[0;4]$ y $(4;6]$ manteniendo continuidad en $0$ y $4$ → integrar $f_2$ en $[-1;0]$ y $(0;2]$ → comparar signo de $f_1$ vs $|f_1|$ en $[-1; 5]$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Cálculo y gráfico de $F_1(x)$ en $[-1; 6]$',
        questionPrompt: 'Calcular y graficar F₁(x) = ∫₋₁ˣ f₁(t) dt.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar los tres tramos acumulando desde $t=-1$',
            explanation:
              'Para $-1\\le x<0$: $F_1(x)=\\int_{-1}^x(-1)\\,dt=-x-1$ (llega a $F_1(0)=-1$). Para $0\\le x\\le 4$: $F_1(x)=-1+\\int_0^x 2\\,dt=2x-1$ (llega a $F_1(4)=7$). Para $4<x\\le 6$: $F_1(x)=7+\\int_4^x \\frac{1}{2}\\,dt=\\frac{x}{2}+5$ ($F_1(6)=8$). Es una poligonal continua con puntos angulosos en $x=0$ y $x=4$.',
            formulaKatex: 'F_1(x) = \\begin{cases} -x - 1 & \\text{si } -1 \\le x < 0 \\\\ 2x - 1 & \\text{si } 0 \\le x \\le 4 \\\\ \\frac{x}{2} + 5 & \\text{si } 4 < x \\le 6 \\end{cases}',
            resultKatex: 'F_1(-1)=0,\\; F_1(0)=-1,\\; F_1(4)=7,\\; F_1(6)=8',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo y gráfico de $F_2(x)$ en $[-1; 2]$',
        questionPrompt: 'Calcular y graficar F₂(x) = ∫₋₁ˣ f₂(t) dt.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integrar ambos tramos empalmando continuamente en $x=0$',
            explanation:
              'Para $-1\\le x\\le 0$: $F_2(x)=\\int_{-1}^x(-2)\\,dt=-2x-2$, por lo que $F_2(0)=-2$. Para $0<x<2$ (extensible continuamente a $x=2$): $F_2(x)=-2+\\int_0^x(t+3)\\,dt=\\frac{x^2}{2}+3x-2$.',
            formulaKatex: 'F_2(x) = \\begin{cases} -2x - 2 & \\text{si } -1 \\le x \\le 0 \\\\ \\frac{x^2}{2} + 3x - 2 & \\text{si } 0 < x \\le 2 \\end{cases}',
            resultKatex: 'F_2(-1)=0,\\; F_2(0)=-2,\\; F_2(2)=6',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Interpretación de $F_1(5)$',
        questionPrompt: '¿Qué representa F₁(5)?',
        steps: [
          {
            stepNumber: 1,
            title: 'Analizar el cambio de signo de $f_1(t)$ en $[-1; 5]$',
            explanation:
              'Como $f_1(t)=-1<0$ en $[-1;0)$ y $f_1(t)>0$ en $[0;5]$, $F_1(5)=\\frac{15}{2}$ no representa el área geométrica de la región sino la diferencia entre el área sobre el eje ($8{,}5$) y el área bajo el eje ($1$).',
            formulaKatex: 'F_1(5) = \\int_{-1}^0 (-1)\\,dt + \\int_0^5 f_1(t)\\,dt = -1 + \\frac{17}{2} = \\frac{15}{2}',
            resultKatex: '\\text{No es el área: es el área neta con signo}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Interpretación de $F_3(5)$ para $f_3(x)=|f_1(x)|$',
        questionPrompt: 'Si f₃(x) = |f₁(x)|, ¿qué representa F₃(5)?',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar no negatividad de $|f_1(t)|$ en $[-1; 5]$',
            explanation:
              'Como $f_3(t)=|f_1(t)|\\ge 0$ para todo $t\\in[-1;5]$, no hay cancelación en $[-1;0)$, por lo que $F_3(5)=\\int_{-1}^5 |f_1(t)|\\,dt = 1 + 8 + 0{,}5 = 9{,}5$ sí representa el área geométrica limitada por $y=f_1(x)$, el eje $x$ y $-1\\le x\\le 5$.',
            formulaKatex: 'F_3(5) = \\int_{-1}^5 |f_1(t)|\\,dt = 1 + 8 + \\frac{1}{2} = \\frac{19}{2}',
            resultKatex: '\\text{Representa el área geométrica en } [-1; 5]',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Área geométrica mediante valor absoluto',
      formula: '\\text{Área}(R) = \\int_a^b |f(t)|\\,dt',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Pensar que F₁ tiene saltos donde f₁ tiene saltos',
        mistakeType: 'Confusión entre continuidad de f y de F',
        explanation:
          'Los saltos finitos de $f_1$ en $x=0$ y $x=4$ producen puntos angulosos en $F_1$, pero $F_1$ sigue siendo continua en todo $[-1;6]$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para los incisos c) y d), respondé con precisión de examen: $F_1(5)$ no es el área porque $f_1$ toma valores negativos en $[-1;0)$, mientras que $F_3(5)$ sí lo es porque $|f_1|\\ge 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-06',
        author: 'Nadia B.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué $F_2$ incluye $x=2$ en las respuestas si el enunciado da $0 < x < 2$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque el integrando $t+3$ está acotado al acercarse a $2^-$ y la integral hasta $x=2$ existe como límite finito $\\lim_{x\\to 2^-} F_2(x)=6$.',
            votes: 10,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F₁ por tramos (-x-1, 2x-1, x/2+5); b) F₂ por tramos (-2x-2, x²/2+3x-2); c) No es el área (es área neta); d) Sí es el área de la región limitada por y=f₁(x), eje x y -1≤x≤5.',
      katex: '\\text{c) No es el área};\\quad \\text{d) Sí es el área limitada por } y=f_1(x),\\text{ eje }x \\text{ y } -1\\le x\\le 5',
    },
  },

  // =========================================================================
  // PROBLEMA 7: REGLA DE LEIBNIZ / TFCI CON LÍMITES COMPUESTOS (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-07',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Regla de Leibniz (TFCI Compuesto) y Aplicaciones (4 Incisos)',
    shortTitle: 'Regla de Leibniz y TFCI (7a–7c2)',
    shortSummary:
      'Demostrar la derivación de integrales con límites compuestos mediante el TFCI y Regla de la Cadena, y aplicarla para calcular F\'(2) y F\'(0).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 6)',
    difficulty: 'Típico de Parcial',
    tags: ['TFCI', 'Regla de Leibniz', 'Regla de la Cadena', 'Derivada de Integral'],
    statement: `Si $g, h: [c, d] \\to [a, b]$ con derivada continua, y $f: [a, b] \\to \\R$ es continua, utilizando la regla de derivación de una función compuesta y el teorema fundamental, pruebe que si $F(u) = \\int_a^u f(t)\\,dt$ entonces:
a) $\\frac{d}{dx}\\left(\\int_a^{g(x)} f(t)\\,dt\\right) = f(g(x))\\cdot g'(x)$
b) $\\frac{d}{dx}\\left(\\int_{h(x)}^{g(x)} f(t)\\,dt\\right) = f(g(x))\\cdot g'(x) - f(h(x))\\cdot h'(x)$
c) Utilizando los resultados de a) y b) calcular:
c1) $F'(2)$ siendo $F(x) = \\int_{-3}^{x^2+5x} t e^{-t}\\,dt$
c2) $F'(0)$ siendo $F(x) = \\int_{x^2+5}^{\\cos(x)} e^t\\,dt$`,
    initialData: [
      {
        label: 'Integrando continuo',
        symbol: 'f',
        value: 'f \\in C([a; b])',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Habilita el TFCI: $F\'(u)=f(u)$ en $[a; b]$.',
        mentionInStatement: 'f : [a,b] \\to R es continua',
      },
      {
        label: 'Límites derivables',
        symbol: 'g, h',
        value: 'g, h \\in C^1([c; d])',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Permite aplicar Regla de la Cadena en $F(g(x))$ y $F(h(x))$.',
        mentionInStatement: 'con derivada continua',
      },
      {
        label: 'Función en c1)',
        symbol: 'F_{c1}(x)',
        value: '\\int_{-3}^{x^2+5x} t e^{-t}\\,dt',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Límite inferior constante $-3$ y límite superior $g(x)=x^2+5x$.',
        mentionInStatement: 'x^2+5x',
      },
      {
        label: 'Función en c2)',
        symbol: 'F_{c2}(x)',
        value: '\\int_{x^2+5}^{\\cos x} e^t\\,dt',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Ambos límites dependen de $x$: $h(x)=x^2+5$ y $g(x)=\\cos x$.',
        mentionInStatement: '\\cos(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Derivada F\'(x) del inciso c2 alrededor de x = 0',
      subtitle: 'F\'(x) = -e^(cos x) sen(x) - 2x e^(x^2+5) pasa por (0, 0) cumpliendo F\'(0) = 0.',
      xLabel: 'x',
      yLabel: 'F\'(x)',
      xRange: [-0.6, 0.6],
      yRange: [-50, 50],
      probeInitial: 0,
      curves: [
        { id: 'df7c2', label: 'c2) F\'(x)', expr: '-exp(cos(x))*sin(x) - 2*x*exp(pow(x, 2)+5)', color: '#38bdf8' },
      ],
      points: [
        { x: 0, y: 0, label: 'F\'(0) = 0', style: 'critical' },
      ],
    },
    glossary: [
      {
        symbol: '(F\\circ g)\'(x)',
        name: 'Regla de Leibniz (extremo superior)',
        description: 'Derivada de $\\int_a^{g(x)} f(t)\\,dt$ evaluando $f$ en $g(x)$ y multiplicando por $g\'(x)$.',
        value: 'f(g(x))g\'(x)',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Derivación directa de funciones integrales con límites variables sin calcular primitivas, combinando TFCI y Regla de la Cadena.',
      referenceSystem:
        'Composición de $F(u)=\\int_a^u f(t)\\,dt$ con $g(x)$ y $h(x)$.',
      roadmap:
        'Verificar hipótesis de continuidad de $f$ y derivabilidad de $g,h$ → demostrar a) por Regla de la Cadena → deducir b) partiendo la integral en $a$ → aplicar a c1) y c2).',
    },
    sections: [
      {
        letter: 'a',
        title: 'Demostración con extremo superior $g(x)$',
        questionPrompt: 'Probar que d/dx ∫ₐ^{g(x)} f(t) dt = f(g(x))·g\'(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar TFCI y Regla de la Cadena a $F(g(x))$',
            theoremName: 'Primer Teorema Fundamental del Cálculo Integral (TFCI) + Regla de la Cadena',
            hypotheses: [
              {
                label: 'Continuidad de $f$',
                conditionKatex: 'f \\in C([a; b])',
                verified: true,
                justification: 'Garantiza que $F(u)=\\int_a^u f(t)\\,dt$ sea derivable con $F\'(u)=f(u)$.',
              },
              {
                label: 'Derivabilidad de $g$',
                conditionKatex: 'g:[c;d]\\to[a;b] \\text{ derivable}',
                verified: true,
                justification: 'Por hipótesis $g\\in C^1([c;d])$ y su imagen está contenida en $[a;b]$.',
              },
            ],
            explanation:
              'Como $\\int_a^{g(x)} f(t)\\,dt = (F\\circ g)(x)$, derivamos la función compuesta:',
            formulaKatex: '\\frac{d}{dx}\\left(\\int_a^{g(x)} f(t)\\,dt\\right) = F\'(g(x))\\cdot g\'(x)',
            resultKatex: 'f(g(x))\\cdot g\'(x)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Demostración con ambos extremos variables',
        questionPrompt: 'Probar que d/dx ∫_{h(x)}^{g(x)} f(t) dt = f(g(x))g\'(x) - f(h(x))h\'(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Partir la integral en un punto fijo $a\\in[a;b]$',
            theoremName: 'Aditividad de la integral + Regla de Leibniz (inciso a)',
            hypotheses: [
              {
                label: 'Continuidad de $f$',
                conditionKatex: 'f \\in C([a; b])',
                verified: true,
                justification: 'Asegura $F\'(u)=f(u)$ en ambos extremos compuestos.',
              },
              {
                label: 'Derivabilidad de $g$ y $h$',
                conditionKatex: 'g, h \\in C^1([c; d])',
                verified: true,
                justification: 'Permite derivar tanto $F(g(x))$ como $F(h(x))$.',
              },
            ],
            explanation:
              'Usando aditividad e inversión de límites ($\\int_{h(x)}^a = -\\int_a^{h(x)}$), separamos la integral y aplicamos el inciso a) a cada término:',
            formulaKatex: '\\int_{h(x)}^{g(x)} f(t)\\,dt = \\int_a^{g(x)} f(t)\\,dt - \\int_a^{h(x)} f(t)\\,dt = F(g(x)) - F(h(x))',
            resultKatex: 'f(g(x))\\cdot g\'(x) - f(h(x))\\cdot h\'(x)',
          },
        ],
      },
      {
        letter: 'c1',
        title: 'Cálculo de $F\'(2)$ para $F(x) = \\int_{-3}^{x^2+5x} t e^{-t}\\,dt$',
        questionPrompt: 'Calcular F\'(2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar hipótesis y aplicar a) en $x=2$',
            theoremName: 'TFCI con extremo superior compuesto',
            hypotheses: [
              {
                label: 'Continuidad del integrando',
                conditionKatex: 'f(t)=t e^{-t} \\in C(\\R)',
                verified: true,
                justification: 'Producto de funciones continuas en $\\R$.',
              },
              {
                label: 'Derivabilidad del extremo',
                conditionKatex: 'g(x)=x^2+5x \\in C^1(\\R)',
                verified: true,
                justification: 'Polinomio derivable con $g\'(x)=2x+5$.',
              },
            ],
            explanation:
              'En $x=2$ tenemos $g(2)=4+10=14$ y $g\'(2)=4+5=9$:',
            formulaKatex: 'F\'(x) = (x^2+5x)e^{-(x^2+5x)}(2x+5) \\implies F\'(2) = 14 e^{-14}\\cdot 9',
            resultKatex: '126 e^{-14}',
          },
        ],
      },
      {
        letter: 'c2',
        title: 'Cálculo de $F\'(0)$ para $F(x) = \\int_{x^2+5}^{\\cos x} e^t\\,dt$',
        questionPrompt: 'Calcular F\'(0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar hipótesis y aplicar b) en $x=0$',
            theoremName: 'Regla de Leibniz con ambos extremos variables',
            hypotheses: [
              {
                label: 'Continuidad del integrando',
                conditionKatex: 'f(t)=e^t \\in C(\\R)',
                verified: true,
                justification: 'Exponencial continua en todo $\\R$.',
              },
              {
                label: 'Derivabilidad de $g$ y $h$',
                conditionKatex: 'g(x)=\\cos x,\\; h(x)=x^2+5 \\in C^1(\\R)',
                verified: true,
                justification: 'Sus derivadas son $g\'(x)=-\\sen x$ y $h\'(x)=2x$.',
              },
            ],
            explanation:
              'Aplicamos la regla de Leibniz y evaluamos en $x=0$ ($\\sen 0 = 0$, $2\\cdot 0 = 0$):',
            formulaKatex: 'F\'(x) = e^{\\cos x}(-\\sen x) - e^{x^2+5}(2x) \\implies F\'(0) = e^1\\cdot 0 - e^5\\cdot 0',
            resultKatex: '0',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Regla de Leibniz (TFCI compuesto)',
      formula: '\\frac{d}{dx}\\left(\\int_{h(x)}^{g(x)} f(t)\\,dt\\right) = f(g(x))g\'(x) - f(h(x))h\'(x)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Omitir el factor g\'(x) = 2x + 5 en c1)',
        mistakeType: 'Olvido de Regla de la Cadena',
        explanation:
          'Si solo se sustituye $g(2)=14$ sin multiplicar por $g\'(2)=9$, se obtiene $14e^{-14}$ en lugar del valor correcto $126e^{-14}$.',
      },
      {
        title: 'Intentar hallar primitivas antes de derivar',
        mistakeType: 'Pérdida de tiempo en parcial',
        explanation:
          'El TFCI permite derivar directamente sin integrar previamente.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En parciales, justificá explícitamente que $f$ es continua y $g, h$ son derivables antes de escribir la fórmula de Leibniz.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-07',
        author: 'Martín L.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Cómo se elige el punto fijo $a$ al demostrar el inciso b)?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Cualquier punto fijo $a$ del dominio $[a;b]$ de $f$ sirve, porque $\\int_{h}^{g} = \\int_{h}^{a} + \\int_{a}^{g} = \\int_{a}^{g} - \\int_{a}^{h}$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f(g(x))g\'(x); b) f(g(x))g\'(x) - f(h(x))h\'(x); c1) 126 e⁻¹⁴; c2) 0.',
      katex: '\\text{c1) } F\'(2)=126e^{-14} \\quad ; \\quad \\text{c2) } F\'(0)=0',
    },
  },

  // =========================================================================
  // PROBLEMA 8: PUNTO DE INFLEXIÓN DE FUNCIÓN INTEGRAL (SIN INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-08',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Punto de Inflexión de F(x) = 3 - ∫ₓ⁰ e^(-t²) dt mediante TFCI',
    shortTitle: 'Inflexión con TFCI (P8)',
    shortSummary:
      'Invertir los límites de integración de F(x), calcular F\'(x) y F\'\'(x) por el TFCI y verificar si cambia de concavidad en x = 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 6)',
    difficulty: 'Típico de Parcial',
    tags: ['TFCI', 'Punto de Inflexión', 'Concavidad', 'Campana de Gauss'],
    statement:
      'La función $F(x) = 3 - \\int_x^0 e^{-t^2}\\,dt$ ¿presenta un punto de inflexión en $x=0$?',
    initialData: [
      {
        label: 'Función dada',
        symbol: 'F(x)',
        value: '3 - \\int_x^0 e^{-t^2}\\,dt',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'La variable $x$ está en el límite inferior: invertir límites cambia el signo de la integral.',
        mentionInStatement: 'F(x) = 3 - \\int_x^0 e^{-t^2}\\,dt',
      },
      {
        label: 'Integrando no elemental',
        symbol: 'f(t)',
        value: 'e^{-t^2}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'No posee primitiva elemental, pero es $C^\\infty(\\R)$, habilitando derivar con el TFCI.',
        mentionInStatement: 'e^{-t^2}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Campana F\'(x) = e^(-x²) y segunda derivada F\'\'(x) = -2x e^(-x²)',
      subtitle: 'F\'\'(x) pasa de positiva (cóncava hacia arriba) a negativa (cóncava hacia abajo) en x = 0.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2.5, 2.5],
      yRange: [-1.2, 1.4],
      probeInitial: 0,
      curves: [
        { id: 'f8p', label: 'F\'(x) = e^(-x^2)', expr: 'exp(-pow(x, 2))', color: '#38bdf8' },
        { id: 'f8pp', label: 'F\'\'(x) = -2x e^(-x^2)', expr: '-2*x*exp(-pow(x, 2))', color: '#f43f5e', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: 'F\'\'(0) = 0', style: 'inflection' },
        { x: 0, y: 1, label: 'Máx F\'(0) = 1', style: 'critical' },
      ],
    },
    glossary: [
      {
        symbol: '\\int_x^0 f = -\\int_0^x f',
        name: 'Inversión de límites',
        description: 'Permite llevar la variable $x$ al límite superior cambiando el signo de la integral.',
        value: 'F(x)=3+\\int_0^x e^{-t^2}\\,dt',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon:
        'Análisis de concavidad e inflexión de una función definida por integral cuyo integrando carece de primitiva elemental.',
      referenceSystem:
        'Recta real $\\R$ en un entorno de $x=0$.',
      roadmap:
        'Invertir límites en $F(x)$ → aplicar el TFCI para obtener $F\'(x)$ y derivar para $F\'\'(x)$ → verificar $F\'\'(0)=0$ y cambio de signo de $F\'\'(x)$ en $x=0$.',
    },
    sections: [
      {
        letter: '',
        title: 'Estudio de concavidad y punto de inflexión en $x=0$',
        questionPrompt: 'Determinar si F presenta un punto de inflexión en x = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Invertir los límites y hallar $F\'(x)$ por el TFCI',
            theoremName: 'Primer Teorema Fundamental del Cálculo Integral (TFCI)',
            hypotheses: [
              {
                label: 'Continuidad del integrando',
                conditionKatex: 'f(t)=e^{-t^2} \\in C(\\R)',
                verified: true,
                justification: 'La composición exponencial es continua y derivable en todo $\\R$.',
              },
              {
                label: 'Forma estándar del extremo variable',
                conditionKatex: 'F(x) = 3 + \\int_0^x e^{-t^2}\\,dt',
                verified: true,
                justification: 'Al invertir los límites, $x$ queda en el extremo superior con signo $+$.',
              },
            ],
            explanation:
              'Usando $\\int_x^0 = -\\int_0^x$, obtenemos $F(x) = 3 + \\int_0^x e^{-t^2}\\,dt$. Derivando respecto de $x$:',
            formulaKatex: 'F\'(x) = 0 + e^{-x^2} = e^{-x^2}',
            resultKatex: 'F\'(x) = e^{-x^2}',
          },
          {
            stepNumber: 2,
            title: 'Calcular $F\'\'(x)$ y verificar el cambio de signo en $x=0$',
            explanation:
              'Derivamos una vez más: $F\'\'(x) = -2x e^{-x^2}$. En el origen vale $F\'\'(0) = 0$. Como $e^{-x^2} > 0$ para todo $x\\in\\R$: para $x<0$ es $F\'\'(x)>0$ (cóncava hacia arriba) y para $x>0$ es $F\'\'(x)<0$ (cóncava hacia abajo). Al haber cambio de concavidad en $x=0$ y ser $F$ continua allí ($F(0)=3$), hay punto de inflexión.',
            formulaKatex: 'F\'\'(x) = -2x e^{-x^2} \\implies \\begin{cases} F\'\'(x)>0 & \\text{si } x<0 \\\\ F\'\'(0)=0 & \\\\ F\'\'(x)<0 & \\text{si } x>0 \\end{cases}',
            resultKatex: '\\text{Sí, presenta punto de inflexión en } (0; 3)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'TFCI con extremo inferior variable',
      formula: '\\frac{d}{dx}\\left(\\int_x^a f(t)\\,dt\\right) = -f(x)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el signo menos al derivar un límite inferior',
        mistakeType: 'Error de signo en TFCI',
        explanation:
          'Si derivás directamente sin invertir los límites, podrías equivocar el signo y concluir erróneamente $F\'(x) = -e^{-x^2}$.',
      },
      {
        title: 'No comprobar el cambio de signo de F\'\'(x)',
        mistakeType: 'Condición necesaria insuficiente',
        explanation:
          '$F\'\'(0)=0$ no garantiza punto de inflexión por sí solo; es obligatorio demostrar que $F\'\'$ cambia de signo alrededor de $0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Reescribí siempre $\\int_x^0$ como $-\\int_0^x$ antes de derivar: te protege del error de signo más frecuente en este tipo de ejercicios.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-08',
        author: 'Federico A.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿El valor $3$ de $F(x) = 3 - \\int_x^0 e^{-t^2}\\,dt$ influye en si hay o no punto de inflexión?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No influye en la existencia (se anula al derivar), pero fija la ordenada del punto de inflexión: $F(0)=3$, es decir, $(0;3)$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Sí, porque F\'\'(0) = 0 y F\'\'(x) = -2x e^(-x²) cambia de signo en x = 0 (concavidad hacia arriba para x<0 y hacia abajo para x>0).',
      katex: '\\text{Sí: } F\'\'(0)=0 \\text{ con cambio de concavidad en } (0; 3)',
    },
  },

  // =========================================================================
  // PROBLEMA 9: ECUACIÓN INTEGRAL RESUELTA CON TFCI (SIN INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-09',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Ecuación Integral Resuelta mediante el TFCI',
    shortTitle: 'Ecuación integral lineal (P9)',
    shortSummary:
      'Hallar la función continua f(x) que satisface ∫₀ˣ f(u) du = x e^(2x) - ∫₀ˣ e^(-t) f(t) dt derivando ambos miembros con el TFCI.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 6)',
    difficulty: 'Intermedio',
    tags: ['Ecuación Integral', 'TFCI', 'Regla del Producto'],
    statement:
      'Hallar $f$ si se sabe que es continua en $\\R$ y $\\int_0^x f(u)\\,du = x e^{2x} - \\int_0^x e^{-t} f(t)\\,dt$.',
    initialData: [
      {
        label: 'Continuidad de f',
        symbol: 'f',
        value: 'f \\in C(\\R)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Asegura que tanto $f(u)$ como $e^{-t}f(t)$ admiten derivada de su integral mediante el TFCI.',
        mentionInStatement: 'continua en R',
      },
      {
        label: 'Ecuación integral',
        symbol: 'I(x)',
        value: '\\int_0^x f(u)\\,du = x e^{2x} - \\int_0^x e^{-t}f(t)\\,dt',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Identidad válida para todo $x\\in\\R$, por lo que las derivadas de ambos miembros también coinciden.',
        mentionInStatement: 'x e^{2x}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Solución f(x) = e^(2x)(1 + 2x) / (1 + e^(-x))',
      subtitle: 'Función continua en R con raíz única en x = -0,5 y valor f(0) = 0,5.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-2.5, 1.2],
      yRange: [-1, 10],
      probeInitial: 0,
      curves: [
        { id: 'sol9', label: 'f(x) solución', expr: '(exp(2*x)*(1 + 2*x)) / (1 + exp(-x))', color: '#38bdf8' },
      ],
      points: [
        { x: -0.5, y: 0, label: 'Raíz (-0.5, 0)', style: 'closed' },
        { x: 0, y: 0.5, label: '(0, 0.5)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: '\\frac{d}{dx}\\int_0^x e^{-t}f(t)\\,dt',
        name: 'TFCI sobre integrando compuesto',
        description: 'Reemplaza la variable muda $t$ por el extremo superior $x$ dando $e^{-x}f(x)$.',
        value: 'e^{-x}f(x)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon:
        'Eliminación simultánea de dos términos integrales mediante derivación con el TFCI para despejar algebraicamente $f(x)$.',
      referenceSystem:
        'Recta real $\\R$ (identidad para todo $x\\in\\R$).',
      roadmap:
        'Verificar continuidad de $f(u)$ y $e^{-t}f(t)$ → derivar ambos miembros respecto de $x$ → agrupar y despejar $f(x)$.',
    },
    sections: [
      {
        letter: '',
        title: 'Despeje de $f(x)$ mediante derivación con el TFCI',
        questionPrompt: 'Hallar la función f(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar hipótesis del TFCI y derivar ambos miembros',
            theoremName: 'Primer Teorema Fundamental del Cálculo Integral (TFCI)',
            hypotheses: [
              {
                label: 'Continuidad de $f$',
                conditionKatex: 'f \\in C(\\R)',
                verified: true,
                justification: 'Dato del enunciado; permite derivar $\\int_0^x f(u)\\,du$ como $f(x)$.',
              },
              {
                label: 'Continuidad de $e^{-t}f(t)$',
                conditionKatex: 't \\mapsto e^{-t}f(t) \\in C(\\R)',
                verified: true,
                justification: 'Producto de funciones continuas en $\\R$; su integral deriva a $e^{-x}f(x)$.',
              },
            ],
            explanation:
              'Derivamos respecto de $x$ aplicando TFCI en ambas integrales y regla del producto en $x e^{2x}$:',
            formulaKatex: 'f(x) = e^{2x} + 2xe^{2x} - e^{-x}f(x)',
            resultKatex: 'f(x)\\left(1 + e^{-x}\\right) = e^{2x}(1 + 2x)',
          },
          {
            stepNumber: 2,
            title: 'Despejar $f(x)$ y comprobar consistencia en $x=0$',
            explanation:
              'Como $1 + e^{-x} > 1 > 0$ para todo $x\\in\\R$, dividimos sin restricciones. Además en $x=0$ ambos miembros de la ecuación integral valen $0$.',
            formulaKatex: 'f(x) = \\frac{e^{2x}(1 + 2x)}{1 + e^{-x}}',
            resultKatex: 'f(x) = \\frac{e^{2x}(1 + 2x)}{1 + e^{-x}}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Resolución de ecuaciones integrales por TFCI',
      formula: '\\int_a^x \\varphi(t)\\,dt = g(x) \\implies \\varphi(x) = g\'(x) \\quad (\\varphi \\text{ continua})',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Derivar mal el producto x e^(2x)',
        mistakeType: 'Error de derivación',
        explanation:
          'Recordá aplicar $(u\\cdot v)\' = u\'v + uv\'$ obteniendo $e^{2x} + 2xe^{2x} = e^{2x}(1+2x)$.',
      },
      {
        title: 'Conservar la variable t dentro de la derivada',
        mistakeType: 'Confusión entre variable muda y libre',
        explanation:
          'Al derivar respecto de $x$, la variable muda $t$ desaparece y se reemplaza por $x$: $e^{-x}f(x)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre revisá que el punto $x=0$ satisfaga la ecuación integral dada: en ecuaciones con $\\int_0^x$ en ambos lados y $x e^{2x}$, en $x=0$ da $0=0$ automáticamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-09',
        author: 'Valentina K.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Es equivalente escribir $\\frac{e^{3x}(1+2x)}{e^x+1}$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, multiplicando numerador y denominador por $e^x$ se obtiene esa forma idéntica en todo $\\R$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'f(x) = e^(2x)(1 + 2x) / (1 + e^(-x)).',
      katex: 'f(x) = \\frac{e^{2x}(1 + 2x)}{1 + e^{-x}}',
    },
  },

  // =========================================================================
  // PROBLEMA 10: ECUACIÓN INTEGRAL CON LÍMITE x² (SIN INCISOS)
  // =========================================================================
  {
    id: 'am1-tp6-10',
    unitId: 'am1-tp6',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Determinación de f(1) y f(4) desde una Integral con Límite x²',
    shortTitle: 'Valores puntuales por TFCI (P10)',
    shortSummary:
      'Derivar la identidad x sen(πx) = ∫₀^{x²} f(t) dt aplicando el TFCI compuesto y evaluar en x = 1 y x = 2 para hallar f(1) y f(4).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 6)',
    difficulty: 'Típico de Parcial',
    tags: ['TFCI', 'Regla de Leibniz', 'Ecuación Integral', 'Evaluación Puntual'],
    statement:
      'Si $f$ es continua en $\\R$ determinar los valores $f(1)$ y $f(4)$ si se sabe que $x\\sen(\\pi x) = \\int_0^{x^2} f(t)\\,dt$.',
    initialData: [
      {
        label: 'Continuidad de f',
        symbol: 'f',
        value: 'f \\in C(\\R)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Habilita el TFCI para el límite superior $g(x)=x^2$.',
        mentionInStatement: 'f es continua en R',
      },
      {
        label: 'Identidad integral',
        symbol: 'g(x)',
        value: 'x^2',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Como el extremo superior es $x^2$, para obtener $f(1)$ se evalúa en $x=1$ y para $f(4)$ en $x=2$.',
        mentionInStatement: '\\int_0^{x^2} f(t)\\,dt',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Curva f(t) = (sen(pi*sqrt(t)) + pi*sqrt(t)*cos(pi*sqrt(t))) / (2*sqrt(t))',
      subtitle: 'Pasa por (1, -pi/2) y (4, pi/2), tendiendo a pi cuando t tiende a 0+.',
      xLabel: 't',
      yLabel: 'f(t)',
      xRange: [-0.2, 5],
      yRange: [-2.5, 3.8],
      probeInitial: 1,
      curves: [
        {
          id: 'ft10',
          label: 'f(t) para t > 0',
          expr: '(sin(PI*sqrt(x)) + PI*sqrt(x)*cos(PI*sqrt(x))) / (2*sqrt(x))',
          domain: [0.001, 5],
          color: '#38bdf8',
        },
      ],
      points: [
        { x: 1, y: -1.570796, label: 'f(1) = -pi/2', style: 'closed' },
        { x: 4, y: 1.570796, label: 'f(4) = pi/2', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: '\\frac{d}{dx}\\int_0^{x^2} f(t)\\,dt',
        name: 'Derivada con límite x²',
        description: 'Por Regla de Leibniz, equivale a $f(x^2)\\cdot 2x$.',
        value: '2x\\,f(x^2)',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon:
        'Obtención de valores puntuales $f(1)$ y $f(4)$ derivando una identidad integral cuyo límite superior es $g(x)=x^2$.',
      referenceSystem:
        'Relación $t = x^2$ entre la variable de derivación $x \\ne 0$ y el argumento de $f(t)$.',
      roadmap:
        'Verificar hipótesis del TFCI compuesto → derivar ambos miembros respecto de $x$ → evaluar en $x=1$ (da $x^2=1$) y en $x=2$ (da $x^2=4$).',
    },
    sections: [
      {
        letter: '',
        title: 'Derivación mediante TFCI compuesto y evaluación en $x=1$ y $x=2$',
        questionPrompt: 'Determinar los valores f(1) y f(4).',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificar hipótesis del TFCI y derivar la identidad',
            theoremName: 'TFCI con extremo superior compuesto (Regla de Leibniz)',
            hypotheses: [
              {
                label: 'Continuidad de $f$',
                conditionKatex: 'f \\in C(\\R)',
                verified: true,
                justification: 'Garantiza que $F(u)=\\int_0^u f(t)\\,dt$ sea derivable con $F\'(u)=f(u)$.',
              },
              {
                label: 'Derivabilidad de $g(x)=x^2$',
                conditionKatex: 'g(x)=x^2 \\in C^1(\\R)',
                verified: true,
                justification: 'Su derivada es $g\'(x)=2x$, válida en todo $\\R$.',
              },
            ],
            explanation:
              'Derivamos el miembro izquierdo (producto y cadena) y el derecho (TFCI + cadena):',
            formulaKatex: '\\sen(\\pi x) + \\pi x\\cos(\\pi x) = 2x\\,f(x^2)',
            resultKatex: 'f(x^2) = \\frac{\\sen(\\pi x) + \\pi x\\cos(\\pi x)}{2x} \\quad (x\\ne 0)',
          },
          {
            stepNumber: 2,
            title: 'Evaluar en $x=1$ para $f(1)$ y en $x=2$ para $f(4)$',
            explanation:
              'Para $x=1$ ($x^2=1$): $\\sen\\pi=0$ y $\\cos\\pi=-1$, luego $f(1)=\\frac{0-\\pi}{2}=-\\frac{\\pi}{2}$. Para $x=2$ ($x^2=4$): $\\sen(2\\pi)=0$ y $\\cos(2\\pi)=1$, luego $f(4)=\\frac{0+2\\pi}{4}=\\frac{\\pi}{2}$. (Evaluar en $x=-1$ y $x=-2$ da exactamente los mismos resultados por paridad).',
            formulaKatex: 'f(1) = \\frac{\\sen\\pi + \\pi\\cos\\pi}{2} = -\\frac{\\pi}{2}, \\qquad f(4) = \\frac{\\sen(2\\pi) + 2\\pi\\cos(2\\pi)}{4} = \\frac{\\pi}{2}',
            resultKatex: 'f(1) = -\\frac{\\pi}{2}, \\qquad f(4) = \\frac{\\pi}{2}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'TFCI con límite superior cuadrático',
      formula: '\\frac{d}{dx}\\left(\\int_0^{x^2} f(t)\\,dt\\right) = 2x\\,f(x^2)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Sustituir x = 4 directamente en lugar de x = 2',
        mistakeType: 'Confusión entre x y x²',
        explanation:
          'Si reemplazás $x=4$ en $f(x^2)$ estás calculando $f(16)$, no $f(4)$. Para $f(4)$ se necesita $x^2=4$, es decir $x=2$ (o $x=-2$).',
      },
      {
        title: 'Olvidar el factor 2x de la derivada interna (x²)\'',
        mistakeType: 'Olvido de Regla de la Cadena',
        explanation:
          'Sin el $2x$ en el denominador, ambos resultados quedarían multiplicados por un factor erróneo.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Como verificación rápida, probá también con $x=-1$ y $x=-2$: al ser $\\frac{\\sen(\\pi x) + \\pi x\\cos(\\pi x)}{2x}$ una función par en $x$, debe devolver exactamente los mismos valores.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp6-10',
        author: 'Ignacio D.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿También se podría calcular $f(0)$ con los datos del enunciado?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: como $f$ es continua en $\\R$, $f(0)=\\lim_{x\\to 0}f(x^2)=\\lim_{x\\to 0}\\left(\\frac{\\sen(\\pi x)}{2x}+\\frac{\\pi\\cos(\\pi x)}{2}\\right)=\\frac{\\pi}{2}+\\frac{\\pi}{2}=\\pi$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'f(1) = -π/2, f(4) = π/2.',
      katex: 'f(1) = -\\frac{\\pi}{2} \\quad ; \\quad f(4) = \\frac{\\pi}{2}',
    },
  },
];
