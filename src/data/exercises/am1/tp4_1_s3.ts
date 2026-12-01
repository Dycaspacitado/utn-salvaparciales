import { Exercise } from '@/types/exercise';

export const AM1_TP4_1_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 26: FUNCIÓN PAR DERIVABLE ⇒ DERIVADA IMPAR
  // =========================================================================
  {
    id: 'am1-tp4-1-26',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 26,
    title: 'Problema 26: Paridad de la Derivada de una Función Par',
    shortTitle: 'Si f es par, f\' es impar',
    shortSummary:
      'Demostrar mediante la regla de la cadena y mediante el cociente incremental que la derivada de toda función par derivable en R es una función impar.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 26 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Regla de la Cadena', 'Paridad', 'Demostración'],
    statement: `Sea $f$ una función derivable sobre $\\R$ y par, demostrar que $f'$ es una función impar.`,
    initialData: [
      {
        label: 'Hipótesis de paridad',
        symbol: 'f(-x)',
        value: 'f(x) \\quad \\forall x \\in \\R',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Define la simetría axial de $f$ respecto del eje $y$; es la igualdad que se deriva respecto de $x$ para relacionar $f\'(-x)$ con $f\'(x)$.',
        mentionInStatement: 'par',
      },
      {
        label: 'Hipótesis de derivabilidad',
        symbol: 'f \\in D(\\R)',
        value: '\\exists f\'(x) \\in \\R \\; \\forall x \\in \\R',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Garantiza la existencia de $f\'$ en todo punto y habilita aplicar la regla de la cadena sobre $f(-x)$.',
        mentionInStatement: 'derivable sobre \\R',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Ejemplo Canónico: f(x) = x² (Par) y f\'(x) = 2x (Impar)',
      subtitle: 'Pendientes opuestas en puntos opuestos: f\'(−x) = −f\'(x)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2.5, 2.5],
      yRange: [-5, 6],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'x*x',
        showSecant: false,
        showDerivativeCurve: true,
      },
      points: [
        { x: 1, y: 1, label: 'f(1)=1, m=2', style: 'closed', color: '#38bdf8' },
        { x: -1, y: 1, label: 'f(-1)=1, m=-2', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Transformación de simetría al derivar: la composición con $u(x) = -x$ introduce un factor $-1$ por regla de la cadena, invirtiendo el signo de la pendiente en puntos simétricos.',
      referenceSystem:
        'Recta real $\\R$ (simétrica respecto de $0$); derivamos miembro a miembro $f(-x) = f(x)$ y verificamos por cociente incremental.',
      roadmap:
        'Plantear $f(-x) = f(x)$ $\\to$ derivar ambos miembros aplicando regla de la cadena a $f(-x)$ $\\to$ despejar $f\'(-x) = -f\'(x)$ y corroborar por definición.',
    },
    glossary: [
      {
        symbol: 'f\'(-x) = -f\'(x)',
        name: 'Definición de derivada impar',
        description: 'Las rectas tangentes en x y en −x tienen pendientes opuestas.',
        value: '\\forall x \\in \\R',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Derivación por Regla de la Cadena',
        explanation:
          'Como $f$ es par en todo $\\R$, se cumple la identidad $f(-x) = f(x)$ para todo $x \\in \\R$. Al ser $f$ derivable en $\\R$ y $u(x) = -x$ derivable con $u\'(x) = -1$, derivamos ambos miembros respecto de $x$ aplicando la regla de la cadena en el miembro izquierdo:',
        formulaKatex: '\\frac{d}{dx}[f(-x)] = \\frac{d}{dx}[f(x)] \\implies f\'(-x) \\cdot (-1) = f\'(x)',
        resultKatex: 'f\'(-x) = -f\'(x) \\quad \\forall x \\in \\R',
      },
      {
        stepNumber: 2,
        title: 'Verificación Alternativa por Definición de Derivada',
        explanation:
          'También podemos probarlo directamente con el cociente incremental en $-x$. Usando el cambio $u = -h$ (cuando $h \\to 0$, $u \\to 0$) y la paridad $f(-x + h) = f(x - h)$:',
        formulaKatex:
          'f\'(-x) = \\lim_{h \\to 0} \\frac{f(-x + h) - f(-x)}{h} = \\lim_{h \\to 0} \\frac{f(x - h) - f(x)}{h} = \\lim_{u \\to 0} \\frac{f(x + u) - f(x)}{-u}',
        substitutionKatex: '= -\\lim_{u \\to 0} \\frac{f(x + u) - f(x)}{u} = -f\'(x)',
        resultKatex: 'f\' \\text{ es una función impar en } \\R',
        keyTakeaway:
          'De forma análoga, si f es impar y derivable en R, entonces su derivada f\' es par (y por lo tanto las derivadas sucesivas alternan paridad).',
      },
    ],
    referenceFormula: {
      title: 'Regla de la Cadena (Regla 5) y Paridad',
      formula: '[f(g(x))]^{\'} = f\'(g(x)) \\cdot g\'(x) \\quad ; \\quad f(-x) = f(x) \\implies f\'(-x) = -f\'(x)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar el factor (−1) de la derivada interna al derivar f(−x)',
        explanation:
          'Escribir $[f(-x)]\' = f\'(-x)$ sin multiplicar por $(-x)\' = -1$ llevaría a la conclusión falsa de que $f\'$ también es par.',
        mistakeType: 'Error de Regla de la Cadena',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En demostraciones de paridad de derivadas, recuerden verificar que el dominio de $f\'$ sea simétrico respecto de $0$ (aquí $\\Dom(f\') = \\R$ lo es por hipótesis).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-26',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué valor toma necesariamente $f\'(0)$ cuando $f$ es par y derivable en $0$?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Al ser $f\'$ impar y estar definida en $0$, $f\'(0) = -f\'(0) \\implies 2f\'(0) = 0 \\implies f\'(0) = 0$: toda función par derivable en $x = 0$ tiene tangente horizontal allí.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Derivando $f(-x) = f(x)$ por regla de la cadena se obtiene $-f\'(-x) = f\'(x)$, es decir $f\'(-x) = -f\'(x) \\; \\forall x \\in \\R$: $f\'$ es impar.',
      katex: 'f(-x) = f(x) \\implies f\'(-x) = -f\'(x) \\; (f\' \\text{ es impar})',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: RAZONES DE CAMBIO RELACIONADAS (ESCALERA, RECTÁNGULO, ESFERA, TANQUE)
  // =========================================================================
  {
    id: 'am1-tp4-1-27',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 27,
    title: 'Problema 27: Razones de Cambio Relacionadas (4 Aplicaciones)',
    shortTitle: 'Razones de cambio relacionadas',
    shortSummary:
      'Resolver cuatro problemas de tasas relacionadas mediante derivación en función del tiempo o del radio: escalera deslizante, diagonal rectangular, esfera/círculo y llenado cilíndrico.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 27 (Práctica 4 - 1ª Parte)',
    difficulty: 'Típico de Parcial',
    tags: ['Tasas Relacionadas', 'Regla de la Cadena', 'Geometría y Física'],
    statement: `a) Una escalera de $5$ metros de largo está apoyada sobre una pared vertical, hallándose su extremo superior a $4\\text{ m}$ del piso. Si la parte inferior de la escalera empieza a resbalar sobre el piso a una velocidad de $1\\text{ m/seg}$, expresar en función del tiempo la velocidad con que desciende el extremo superior.

b) Uno de los lados de un rectángulo tiene una longitud fija de $10\\text{ cm}$. Y el otro variable llamado $x$, que aumenta a una velocidad constante de $4\\text{ cm/seg}$:
b1) Determinar a qué velocidad crecerá la diagonal del rectángulo para $x = 10\\text{ cm}$.
b2) Ídem para $x = 40\\text{ cm}$.

c) Una esfera de radio $R$ tiene volumen $V(R) = \\frac{4}{3}\\pi R^3$ y superficie $S(R) = 4\\pi R^2$:
c1) Muestre que $S(R) = \\frac{dV}{dR}$.
c2) Halle una relación análoga entre el área de un círculo de radio $R$ y la longitud de su circunferencia.

d) Un tanque cilíndrico de $2\\text{ m}$ de radio se está llenando a razón de $1\\text{ m}^3$ cada $2$ minutos. ¿Cuál es la velocidad con que aumenta la altura del líquido en el tanque si dicha altura se mide en metros y el tiempo en minutos?`,
    initialData: [
      {
        label: 'Escalera en a)',
        symbol: 'L',
        value: '5\\text{ m}, \\; y(0) = 4\\text{ m}, \\; x\'(t) = 1\\text{ m/s}',
        unit: 'SI',
        colorKey: 'distance',
        whyThisData:
          'Por Pitágoras $x(0) = \\sqrt{5^2 - 4^2} = 3\\text{ m}$, luego $x(t) = 3 + t$ y $x^2(t) + y^2(t) = 25$.',
        mentionInStatement: '5 metros de largo',
      },
      {
        label: 'Rectángulo en b)',
        symbol: 'b_0, \\; x\'(t)',
        value: 'b_0 = 10\\text{ cm}, \\; x\'(t) = 4\\text{ cm/s}',
        unit: 'CGS',
        colorKey: 'velocity',
        whyThisData:
          'La diagonal cumple $D(t) = \\sqrt{10^2 + x(t)^2}$, variando con el tiempo a través de $x(t)$.',
        mentionInStatement: '10 cm',
      },
      {
        label: 'Tanque cilíndrico en d)',
        symbol: 'R, \\; V\'(t)',
        value: 'R = 2\\text{ m}, \\; V\'(t) = 0{,}5\\text{ m}^3/\\text{min}',
        unit: 'm, min',
        colorKey: 'time',
        whyThisData:
          'Como el radio $R = 2\\text{ m}$ es constante, $V(t) = 4\\pi h(t)$ vincula linealmente $V\'(t)$ con $h\'(t)$.',
        mentionInStatement: '2m. de radio',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Inciso a): Altura y(t) = √(25 − (3 + t)²) del Extremo de la Escalera',
      subtitle: 'La pendiente de la recta tangente y\'(t) = −(3+t)/√(25−(3+t)²) da la velocidad vertical',
      xLabel: 't (s)',
      yLabel: 'y(t) (m)',
      xRange: [0, 1.98],
      yRange: [0, 4.5],
      probeInitial: 0.5,
      derivativeConfig: {
        x0: 0.5,
        expr: 'sqrt(25 - (3 + x)*(3 + x))',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 0, y: 4, label: 't=0: y=4 m, v=-0,75 m/s', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Variables geométricas acopladas respecto del tiempo $t$ (o del radio $R$): al derivar la ecuación de ligadura mediante la regla de la cadena, las tasas de variación instantánea quedan ligadas algebraicamente.',
      referenceSystem:
        'Unidades consistentes en cada inciso: $\\text{m}$ y $\\text{s}$ en a); $\\text{cm}$ y $\\text{s}$ en b); longitud $R$ en c); $\\text{m}$ y $\\text{min}$ en d).',
      roadmap:
        'Escribir la relación geométrica ($x^2+y^2=25$, $D=\\sqrt{100+x^2}$, $V(R)$, $V=\\pi R^2 h$) $\\to$ derivar respecto de la variable independiente ($t$ o $R$) $\\to$ despejar y evaluar.',
    },
    glossary: [
      {
        symbol: 'v(t) = y\'(t)',
        name: 'Velocidad vertical de la escalera',
        description: 'Tasa de descenso en función del tiempo t ∈ [0; 2) s (negativa porque y decrece).',
        value: '-\\frac{3 + t}{\\sqrt{25 - (3 + t)^2}}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'dh/dt',
        name: 'Velocidad de ascenso en el tanque',
        description: 'Razón de cambio de la altura del líquido en m/min.',
        value: '\\frac{1}{8\\pi}\\text{ m/min}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Velocidad de Descenso de la Escalera en Función del Tiempo',
        questionPrompt: 'Expresar v(t) = dy/dt en función de t para la escalera de 5 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Posición Horizontal x(t) y Altura y(t)',
            explanation:
              'En $t = 0$, $y(0) = 4\\text{ m}$ y $x(0) = \\sqrt{5^2 - 4^2} = 3\\text{ m}$. Como el pie de la escalera se aleja de la pared a velocidad constante $x\'(t) = 1\\text{ m/s}$, su posición horizontal en el instante $t$ (hasta que toca el piso en $x = 5 \\iff t = 2\\text{ s}$) es $x(t) = 3 + t$. Por Pitágoras:',
            formulaKatex: 'x(t)^2 + y(t)^2 = 5^2 = 25 \\implies y(t) = \\sqrt{25 - (3 + t)^2} \\quad (0 \\le t < 2)',
            resultKatex: 'x(t) = 3 + t \\quad ; \\quad y(t) = \\sqrt{25 - (3 + t)^2}',
          },
          {
            stepNumber: 2,
            title: 'Derivación Temporal y Velocidad Vertical v(t)',
            explanation:
              'Derivamos ambos miembros de $x(t)^2 + y(t)^2 = 25$ respecto de $t$ (con $x\'(t) = 1$):',
            formulaKatex: '2x(t)x\'(t) + 2y(t)y\'(t) = 0 \\implies v(t) = y\'(t) = -\\frac{x(t)\\cdot x\'(t)}{y(t)}',
            substitutionKatex: 'v(t) = -\\frac{(3 + t) \\cdot 1}{\\sqrt{25 - (3 + t)^2}}',
            resultKatex: 'v(t) = -\\frac{3 + t}{\\sqrt{25 - (3 + t)^2}}\\text{ m/s} \\quad (0 \\le t < 2)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Crecimiento de la Diagonal del Rectángulo (b1 y b2)',
        questionPrompt: 'Calcular la velocidad de crecimiento de la diagonal para x = 10 cm y x = 40 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Expresión General de D\'(t)',
            explanation:
              'La diagonal cumple $D(t) = \\sqrt{10^2 + x(t)^2} = \\sqrt{100 + x(t)^2}$. Derivando respecto del tiempo $t$ con $x\'(t) = 4\\text{ cm/s}$:',
            formulaKatex: 'D\'(t) = \\frac{2x(t)\\cdot x\'(t)}{2\\sqrt{100 + x(t)^2}} = \\frac{4x}{\\sqrt{100 + x^2}}',
            resultKatex: 'D\'(t) = \\frac{4x}{\\sqrt{100 + x^2}}\\text{ cm/s}',
          },
          {
            stepNumber: 2,
            title: 'Evaluación en b1) x = 10 cm y b2) x = 40 cm',
            explanation:
              'Sustituimos ambos valores de $x$:',
            formulaKatex:
              '\\begin{aligned} b1) \\; x = 10\\text{ cm}: &\\quad D\' = \\frac{4 \\cdot 10}{\\sqrt{100 + 100}} = \\frac{40}{\\sqrt{200}} = 2\\sqrt{2}\\text{ cm/s} \\\\ b2) \\; x = 40\\text{ cm}: &\\quad D\' = \\frac{4 \\cdot 40}{\\sqrt{100 + 1600}} = \\frac{160}{\\sqrt{1700}} = \\frac{16}{\\sqrt{17}}\\text{ cm/s} \\end{aligned}',
            resultKatex: 'b1)\\; \\frac{40}{\\sqrt{200}}\\text{ cm/s} \\quad ; \\quad b2)\\; \\frac{16}{\\sqrt{17}}\\text{ cm/s}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Volumen/Superficie de Esfera (c1) y Área/Circunferencia (c2)',
        questionPrompt: 'Mostrar S(R) = dV/dR en la esfera y hallar la relación análoga en el círculo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración c1) y Analogía Bidimensional c2)',
            explanation:
              'Derivando respecto del radio $R$ las fórmulas geométricas de la esfera y del círculo ($A(R) = \\pi R^2$, longitud $L(R) = 2\\pi R$):',
            formulaKatex:
              '\\begin{aligned} c1) \\; \\frac{dV}{dR} &= \\frac{d}{dR}\\left(\\frac{4}{3}\\pi R^3\\right) = \\frac{4}{3}\\pi (3R^2) = 4\\pi R^2 = S(R) \\\\ c2) \\; \\frac{dA}{dR} &= \\frac{d}{dR}\\left(\\pi R^2\\right) = 2\\pi R = L(R) \\end{aligned}',
            resultKatex: 'c1)\\; \\frac{dV}{dR} = S(R) \\quad ; \\quad c2)\\; \\frac{dA}{dR} = 2\\pi R = L(R)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Velocidad de Ascenso en el Tanque Cilíndrico',
        questionPrompt: 'Determinar dh/dt en m/min para un cilindro de radio 2 m llenado a 1 m³ cada 2 min.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación del Volumen Cilíndrico',
            explanation:
              'Con radio constante $R = 2\\text{ m}$, el volumen de líquido es $V(t) = \\pi R^2 h(t) = 4\\pi h(t)$. El caudal volumétrico es $\\frac{dV}{dt} = \\frac{1\\text{ m}^3}{2\\text{ min}} = \\frac{1}{2}\\text{ m}^3/\\text{min}$. Derivando respecto de $t$:',
            formulaKatex: '\\frac{dV}{dt} = 4\\pi \\frac{dh}{dt} \\implies \\frac{dh}{dt} = \\frac{1}{4\\pi}\\cdot\\frac{dV}{dt}',
            substitutionKatex: '\\frac{dh}{dt} = \\frac{1/2}{4\\pi} = \\frac{1}{8\\pi}',
            resultKatex: '\\frac{dh}{dt} = \\frac{1}{8\\pi}\\text{ m/min} \\approx 0{,}0398\\text{ m/min}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Derivación de Magnitudes Relacionadas (Regla de la Cadena)',
      formula: '\\frac{dy}{dt} = \\frac{dy}{dx} \\cdot \\frac{dx}{dt} \\quad ; \\quad x^2(t) + y^2(t) = L^2 \\implies x x\' + y y\' = 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 26',
    },
    examTraps: [
      {
        title: 'Reemplazar x = 10 o x = 40 ANTES de derivar en el inciso b)',
        explanation:
          'Si sustituyen un valor numérico fijo antes de derivar, la diagonal da una constante y su derivada sería $0$. Siempre se deriva la expresión con las variables $x(t), y(t)$ y recién después se evalúa en el instante dado.',
        mistakeType: 'Error Clásico de Tasas Relacionadas',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso a), verifiquen el signo negativo de $v(t)$: como el extremo superior desciende, $y(t)$ decrece y $y\'(t) < 0$. Cuando $t \\to 2^-$, $y(t) \\to 0^+$ y la velocidad de caída crece sin límite en módulo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-27',
        author: 'Camila P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué en c1) y c2) la derivada del volumen/área coincide con la superficie/perímetro?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Geométricamente, al aumentar el radio en un $\\Delta R$ muy pequeño, se agrega una cáscara esférica (o corona circular) de espesor $\\Delta R$ y volumen aproximado $S(R)\\Delta R$ (o área $L(R)\\Delta R$).',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v(t) = -\\frac{3+t}{\\sqrt{25-(3+t)^2}}$ m/s; b1) $\\frac{40}{\\sqrt{200}}$ cm/s, b2) $\\frac{16}{\\sqrt{17}}$ cm/s; c1) $V\'(R)=S(R)$, c2) $A\'(R)=2\\pi R=L(R)$; d) $\\frac{1}{8\\pi}$ m/min.',
      katex:
        'a)\\,-\\frac{3+t}{\\sqrt{25-(3+t)^2}} \\; ; \\; b)\\,\\frac{40}{\\sqrt{200}},\\,\\frac{16}{\\sqrt{17}} \\; ; \\; c)\\,A\'(R)=2\\pi R \\; ; \\; d)\\,\\frac{1}{8\\pi}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: DERIVABILIDAD EN EMPALMES Y CONTRAEJEMPLO x² sen(1/x)
  // =========================================================================
  {
    id: 'am1-tp4-1-28',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 28,
    title: 'Problema 28: Derivada por Definición en Empalmes y Contraejemplo x² sen(1/x)',
    shortTitle: 'Empalmes y contraejemplo x² sen(1/x)',
    shortSummary:
      'Calcular f\'(1) por definición en una función por tramos verificando continuidad previa, refutar f\'(a⁺) = lim g\'(x) con x² sen(1/x) en x = 0 y enunciar las hipótesis válidas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 28 (Práctica 4 - 1ª Parte)',
    difficulty: 'Avanzado',
    tags: ['Derivada por Definición', 'Función por Tramos', 'Continuidad Previa'],
    statement: `a) Calcule por definición si existe $f'(1)$ para $f(x) = \\begin{cases} (x - 2)^2 - 3 & \\text{si } x \\ge 1 \\\\ -2x & \\text{si } x < 1 \\end{cases}$

b) ¿Es correcto decir que si $f(x) = \\begin{cases} g(x) & \\text{si } x \\ge a \\\\ h(x) & \\text{si } x < a \\end{cases}$ entonces $f'(a^+) = \\lim_{x \\to a^+} g'(x)$ y $f'(a^-) = \\lim_{x \\to a^-} h'(x)$?

c) Verifique que no es cierto b) para $f(x) = \\begin{cases} x^2\\sen(1/x) & \\text{si } x < 0 \\\\ x^2 & \\text{si } x \\ge 0 \\end{cases}$ en $x = 0$.

d) ¿Bajo qué hipótesis es válida la propiedad citada en b)?`,
    initialData: [
      {
        label: 'Regla de empalme',
        symbol: '\\text{Paso 1: } f \\in C(a)',
        value: 'Luego cocientes incrementales laterales',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'La continuidad en el punto de empalme es condición necesaria de derivabilidad y evita concluir falsas derivadas cuando hay un salto.',
        mentionInStatement: 'por definición',
      },
      {
        label: 'Contraejemplo oscilante en c)',
        symbol: 'x^2\\sen(1/x)',
        value: 'f\'(0) = 0, \\; \\nexists \\lim_{x\\to 0^-} f\'(x)',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Posee derivada finita en $0$ por definición, pero la derivada para $x < 0$ contiene $-\\cos(1/x)$ que oscila sin límite.',
        mentionInStatement: 'x^2\\sen(1/x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Inciso a): Empalme Suave en x = 1 con f\'(1) = −2',
      subtitle: 'La parábola (x−2)²−3 y la recta −2x comparten punto (1; −2) y pendiente −2',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-1, 4],
      yRange: [-4, 3],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'x >= 1 ? (x - 2)*(x - 2) - 3 : -2*x',
        showSecant: true,
        secantHInitial: 0.8,
        showDerivativeCurve: false,
      },
      points: [
        { x: 1, y: -2, label: 'Empalme (1; -2), f\'(1) = -2', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Rigor en puntos de empalme: calcular derivadas laterales siempre por definición de cociente incremental (previa verificación de continuidad), ya que el límite lateral de las fórmulas derivadas puede no existir o fallar si hay discontinuidad.',
      referenceSystem:
        'Cocientes incrementales $\\lim_{x\\to a^\\pm} \\frac{f(x) - f(a)}{x - a}$ sin usar tabla en el punto de empalme ni teoremas adelantados.',
      roadmap:
        'En a) verificar continuidad en $x=1$ y calcular $f\'(1^+), f\'(1^-)$ por definición $\\to$ en b) refutar la regla general $\\to$ en c) exhibir $f\'(0)=0$ vs $\\nexists\\lim_{x\\to 0^-} h\'(x)$ $\\to$ en d) enunciar las hipótesis suficientes.',
    },
    glossary: [
      {
        symbol: 'f\'(1)',
        name: 'Derivada en el empalme x = 1',
        description: 'Valor común de las derivadas laterales derecha e izquierda.',
        value: '-2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Continuidad y Derivada por Definición en x = 1',
        questionPrompt: 'Verificar continuidad y calcular f\'(1) por definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Paso 1: Verificación Previa de Continuidad en x = 1',
            explanation:
              'Antes de derivar en un punto de empalme verificamos que $f$ sea continua en $x = 1$:',
            formulaKatex:
              'f(1) = (1 - 2)^2 - 3 = -2 \\; ; \\quad \\lim_{x \\to 1^+} [(x - 2)^2 - 3] = -2 \\; ; \\quad \\lim_{x \\to 1^-} (-2x) = -2',
            resultKatex: '\\lim_{x \\to 1} f(x) = f(1) = -2 \\implies f \\text{ es continua en } x = 1',
          },
          {
            stepNumber: 2,
            title: 'Paso 2: Cocientes Incrementales Laterales por Definición',
            explanation:
              'Evaluamos las derivadas laterales por derecha e izquierda mediante el límite del cociente incremental:',
            formulaKatex:
              '\\begin{aligned} f\'(1^+) &= \\lim_{x \\to 1^+} \\frac{[(x - 2)^2 - 3] - (-2)}{x - 1} = \\lim_{x \\to 1^+} \\frac{x^2 - 4x + 3}{x - 1} = \\lim_{x \\to 1^+} \\frac{(x - 1)(x - 3)}{x - 1} = 1 - 3 = -2 \\\\ f\'(1^-) &= \\lim_{x \\to 1^-} \\frac{-2x - (-2)}{x - 1} = \\lim_{x \\to 1^-} \\frac{-2(x - 1)}{x - 1} = -2 \\end{aligned}',
            resultKatex: 'f\'(1^+) = f\'(1^-) = -2 \\implies \\exists f\'(1) = -2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Refutación de la Regla de Límites de Derivadas',
        questionPrompt: 'Explicar si es correcto igualar f\'(a⁺) = lim g\'(x) y f\'(a⁻) = lim h\'(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Por qué NO es Correcto en General',
            explanation:
              'No es correcto en general por dos motivos independientes: (1) si $f$ es discontinua en $a$ ($\\lim_{x\\to a^-} h(x) \\ne g(a)$), la derivada lateral izquierda $f\'(a^-)$ no existe como número finito aunque $\\lim_{x\\to a^-} h\'(x)$ sí exista (por ejemplo un escalón constante tiene $h\'(x) = 0$ pero salto en $a$); (2) incluso si $f$ es continua y derivable en $a$, el límite $\\lim_{x\\to a^-} h\'(x)$ puede no existir, como ocurre en el inciso c).',
            formulaKatex: 'f\'(a^-) = \\lim_{x \\to a^-} \\frac{h(x) - g(a)}{x - a} \\; \\text{(puede diferir o existir sin que exista } \\lim_{x\\to a^-} h\'(x)\\text{)}',
            resultKatex: '\\text{No es correcto en general}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Contraejemplo con x² sen(1/x) en x = 0',
        questionPrompt: 'Verificar que falla b) para f(x) = x² sen(1/x) (x < 0), x² (x ≥ 0) en x = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Existencia de f\'(0) = 0 por Definición vs Inexistencia de lim h\'(x)',
            explanation:
              'Primero verificamos continuidad en $x = 0$: $f(0) = 0$, $\\lim_{x\\to 0^+} x^2 = 0$ y $\\lim_{x\\to 0^-} x^2\\sen(1/x) = 0$ ($0 \\times \\text{acotada}$). Luego calculamos las derivadas laterales en $x = 0$ por definición:',
            formulaKatex:
              'f\'(0^+) = \\lim_{x \\to 0^+} \\frac{x^2 - 0}{x} = 0 \\quad ; \\quad f\'(0^-) = \\lim_{x \\to 0^-} \\frac{x^2\\sen(1/x) - 0}{x} = \\lim_{x \\to 0^-} x\\sen\\left(\\frac{1}{x}\\right) = 0 \\implies f\'(0) = 0',
            substitutionKatex:
              '\\text{Sin embargo, para } x < 0: \\; h\'(x) = 2x\\sen\\left(\\frac{1}{x}\\right) + x^2\\cos\\left(\\frac{1}{x}\\right)\\left(-\\frac{1}{x^2}\\right) = 2x\\sen\\left(\\frac{1}{x}\\right) - \\cos\\left(\\frac{1}{x}\\right)',
            resultKatex: '\\exists f\'(0^-) = 0, \\; \\text{pero } \\nexists \\lim_{x \\to 0^-} h\'(x) \\; (\\cos(1/x) \\text{ oscila en } [-1; 1])',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Hipótesis Suficientes para que Valga b)',
        questionPrompt: 'Indicar bajo qué hipótesis sí es válida la propiedad de b).',
        steps: [
          {
            stepNumber: 1,
            title: 'Condiciones Necesarias de Continuidad y Existencia del Límite',
            explanation:
              'La propiedad $f\'(a^+) = \\lim_{x\\to a^+} g\'(x)$ y $f\'(a^-) = \\lim_{x\\to a^-} h\'(x)$ resulta válida (consecuencia del Teorema del Valor Medio de Lagrange) bajo las siguientes tres hipótesis conjuntas:',
            formulaKatex:
              '1)\\; f \\text{ continua en } a \\quad \\land \\quad 2)\\; g, h \\text{ derivables en } E\'(a; \\delta) \\quad \\land \\quad 3)\\; \\exists \\lim_{x\\to a^+} g\'(x) \\text{ y } \\exists \\lim_{x\\to a^-} h\'(x)',
            resultKatex: '\\text{Continuidad en } a + \\text{derivabilidad en } E\'(a;\\delta) + \\text{existencia de } \\lim_{x\\to a^\\pm} f\'(x)',
            keyTakeaway:
              'En exámenes de TP 4a, usen SIEMPRE el cociente incremental por definición en los puntos de empalme; la tabla de derivación solo se aplica en el interior de cada intervalo.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Derivabilidad en Puntos de Empalme (Por Definición)',
      formula: 'f\'(a^\\pm) = \\lim_{x \\to a^\\pm} \\frac{f(x) - f(a)}{x - a} \\quad (\\text{previa continuidad en } a)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 17 de 26',
    },
    examTraps: [
      {
        title: 'Derivar por tabla ambos tramos y evaluar sin comprobar continuidad ni existencia de límite',
        explanation:
          'Si un tramo tiene discontinuidad de salto en $x = a$, evaluar $h\'(a)$ da un número falso; y en $x^2\\sen(1/x)$, evaluar $\\lim_{x\\to 0^-} h\'(x)$ no existe aunque $f\'(0) = 0$.',
        mistakeType: 'Trampa Clásica de Parcial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'El ejemplo $x^2\\sen(1/x)$ es el contraejemplo oficial de cátedra de una función derivable en todo $\\R$ pero cuya derivada $f\'$ no es continua en $0$ (no pertenece a $C^1$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-28',
        author: 'Damián G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso a) qué habría pasado si $f(x) = -2x + 5$ para $x < 1$?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Habría tenido un salto en $x = 1$ ($-2 \\ne 3$), por lo que $f$ no sería continua en $1$ y por lo tanto no existiría $f\'(1)$, aunque las pendientes laterales por tabla dieran $-2$ a ambos lados.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $f\'(1) = -2$; b) No es correcto en general; c) $f\'(0) = 0$ existe por definición, pero $\\nexists \\lim_{x\\to 0^-} h\'(x)$; d) Válido si $f$ es continua en $a$, derivable en $E\'(a;\\delta)$ y existen los límites laterales de $g\'$ y $h\'$.',
      katex: 'a)\\,f\'(1) = -2 \\; ; \\quad b)\\,\\text{No} \\; ; \\quad c)\\,f\'(0)=0, \\; \\nexists \\lim_{x\\to 0^-} h\'(x)',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 29: DERIVACIÓN LOGARÍTMICA Y DOMINIOS
  // =========================================================================
  {
    id: 'am1-tp4-1-29',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 29,
    title: 'Problema 29: Dominio y Derivación Logarítmica de Funciones Potencial-Exponenciales',
    shortTitle: 'Derivación logarítmica u(x)^v(x)',
    shortSummary:
      'Determinar el dominio (base > 0) y calcular la derivada mediante logaritmos para x^x, (x−2)^(sen x) y (sen x)^(x+3).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 29 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Derivación Logarítmica', 'Potencial-Exponencial', 'Dominio'],
    statement: `Hallar el dominio de las siguientes funciones y calcule sus derivadas:

$f(x) = x^x$   ;   $g(x) = (x - 2)^{\\sen x}$   ;   $h(x) = [\\sen x]^{(x + 3)}$`,
    initialData: [
      {
        label: 'Criterio de dominio u(x)^{v(x)}',
        symbol: 'u(x) > 0',
        value: 'Base estrictamente positiva para exponente real',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'En Análisis I una función potencial-exponencial $u(x)^{v(x)}$ se define como $e^{v(x)\\ln u(x)}$, exigiendo $u(x) > 0$.',
        mentionInStatement: 'x^x',
      },
      {
        label: 'Regla 6 (derivación logarítmica)',
        symbol: '\\frac{y\'}{y}',
        value: 'v\'(x)\\ln u(x) + v(x)\\frac{u\'(x)}{u(x)}',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Aplicar $\\ln$ transforma la potencia variable en producto $v(x)\\ln u(x)$, derivable mediante regla del producto y cadena.',
        mentionInStatement: 'calcule sus derivadas',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Curva f(x) = x^x y su Derivada f\'(x) = x^x (ln x + 1)',
      subtitle: 'Dominio (0; +∞); en x = 1, f(1) = 1 y f\'(1) = 1 (mínimo en x = 1/e ≈ 0,368)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.02, 2.5],
      yRange: [-1.5, 4.5],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'x > 0 ? pow(x, x) : NaN',
        showSecant: false,
        showDerivativeCurve: true,
      },
      points: [
        { x: 1, y: 1, label: '(1; 1), f\'(1) = 1', style: 'closed', color: '#38bdf8' },
        { x: 1 / Math.E, y: Math.pow(1 / Math.E, 1 / Math.E), label: 'x=1/e: f\'=0', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Derivación de funciones potencial-exponenciales $y = u(x)^{v(x)}$ donde tanto la base como el exponente dependen de $x$: ninguna regla elemental de potencia ($x^n$) ni de exponencial ($a^x$) aplica por separado.',
      referenceSystem:
        'Dominio natural con $u(x) > 0$; toma de logaritmo natural $\\ln y = v(x)\\ln u(x)$, derivación implícita $\\frac{y\'}{y}$ y despeje de $y\'$.',
      roadmap:
        'Determinar dominio ($u(x) > 0$) en $f, g, h$ $\\to$ aplicar $\\ln$ en ambos miembros $\\to$ derivar producto y cadena $\\to$ multiplicar por $y = u(x)^{v(x)}$.',
    },
    glossary: [
      {
        symbol: 'D_h',
        name: 'Dominio de (sen x)^{x+3}',
        description: 'Unión de intervalos abiertos donde sen(x) > 0.',
        value: '\\{x \\in \\R : \\sen x > 0\\}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Dominio y Derivada de f(x) = x^x',
        questionPrompt: 'Hallar Df y f\'(x) para f(x) = x^x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio y Derivación Logarítmica de x^x',
            explanation:
              'La base debe ser estrictamente positiva ($x > 0$), luego $D_f = (0; +\\infty)$. Tomamos $\\ln$ en ambos miembros (como $y > 0$):',
            formulaKatex: '\\ln f(x) = \\ln(x^x) = x\\ln x \\implies \\frac{f\'(x)}{f(x)} = 1 \\cdot \\ln x + x \\cdot \\frac{1}{x} = \\ln x + 1',
            resultKatex: 'D_f = (0; +\\infty) \\quad ; \\quad f\'(x) = x^x(\\ln x + 1)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Dominio y Derivada de g(x) = (x − 2)^{sen x}',
        questionPrompt: 'Hallar Dg y g\'(x) para g(x) = (x − 2)^{sen x}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio y Derivación Logarítmica de (x − 2)^{sen x}',
            explanation:
              'Exigimos base positiva $x - 2 > 0 \\iff x > 2$, por lo que $D_g = (2; +\\infty)$. Aplicando $\\ln$ y derivando:',
            formulaKatex:
              '\\ln g(x) = \\sen x \\cdot \\ln(x - 2) \\implies \\frac{g\'(x)}{g(x)} = \\cos x \\cdot \\ln(x - 2) + \\sen x \\cdot \\frac{1}{x - 2}',
            resultKatex: 'D_g = (2; +\\infty) \\quad ; \\quad g\'(x) = (x - 2)^{\\sen x}\\left[\\cos x \\cdot \\ln(x - 2) + \\frac{\\sen x}{x - 2}\\right]',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Dominio y Derivada de h(x) = (sen x)^{x + 3}',
        questionPrompt: 'Hallar Dh y h\'(x) para h(x) = (sen x)^{x + 3}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio y Derivación Logarítmica de (sen x)^{x + 3}',
            explanation:
              'La base exige $\\sen x > 0$, es decir $D_h = \\{x \\in \\R : \\sen x > 0\\} = \\bigcup_{k \\in \\Z} (2k\\pi; (2k + 1)\\pi)$. Aplicando $\\ln$ y derivando:',
            formulaKatex:
              '\\ln h(x) = (x + 3)\\ln(\\sen x) \\implies \\frac{h\'(x)}{h(x)} = 1 \\cdot \\ln(\\sen x) + (x + 3)\\frac{\\cos x}{\\sen x}',
            resultKatex:
              'D_h = \\{x \\in \\R : \\sen x > 0\\} \\; ; \\quad h\'(x) = (\\sen x)^{x+3}\\left[\\ln(\\sen x) + (x + 3)\\frac{\\cos x}{\\sen x}\\right]',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Regla 6: Derivación Logarítmica',
      formula: 'y = [u(x)]^{v(x)} \\; (u>0) \\implies \\ln y = v(x)\\ln u(x) \\implies y\' = u^{v}\\left[v\'\\ln u + v\\frac{u\'}{u}\\right]',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 16 de 26',
    },
    examTraps: [
      {
        title: 'Derivar x^x como x·x^{x−1} o como x^x·ln x',
        explanation:
          'Aplicar solo la regla de la potencia o solo la de la exponencial es incorrecto porque tanto la base como el exponente varían. Siempre usen derivación logarítmica.',
        mistakeType: 'Error de Regla de Derivación',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el canon UTN FRBA, toda función potencial-exponencial $u(x)^{v(x)}$ tiene dominio determinado por la condición $u(x) > 0$ (donde además el exponente $v(x)$ esté definido).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-29',
        author: 'Lucía V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿También puedo reescribir $x^x = e^{x\\ln x}$ y derivar con regla de la cadena?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, es exactamente equivalente: $(e^{x\\ln x})\' = e^{x\\ln x}(\\ln x + 1) = x^x(\\ln x + 1)$, y además deja explícito por qué el dominio es $x > 0$.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$D_f=(0;+\\infty)$, $f\'(x)=x^x(\\ln x+1)$; $D_g=(2;+\\infty)$, $g\'(x)=(x-2)^{\\sen x}[\\cos x\\ln(x-2)+\\frac{\\sen x}{x-2}]$; $D_h=\\{x\\in\\R:\\sen x>0\\}$, $h\'(x)=(\\sen x)^{x+3}[\\ln(\\sen x)+(x+3)\\frac{\\cos x}{\\sen x}]$.',
      katex:
        'f\'(x)=x^x(\\ln x + 1) \\; ; \\quad g\'(x)=(x-2)^{\\sen x}\\left[\\cos x\\ln(x-2)+\\frac{\\sen x}{x-2}\\right]',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 30: INVERSA DE x³ + 5 Y (f⁻¹)'(6) POR DOS MÉTODOS
  // =========================================================================
  {
    id: 'am1-tp4-1-30',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 30,
    title: 'Problema 30: Derivada de la Función Inversa de x³ + 5 por Dos Métodos',
    shortTitle: 'Derivada de inversa de x³ + 5',
    shortSummary:
      'Hallar f⁻¹(x) = ∛(x − 5) y calcular (f⁻¹)\'(6) = 1/3 tanto derivando directamente f⁻¹ como aplicando el Teorema de la Derivada de la Función Inversa.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 30 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Función Inversa', 'Teorema de la Función Inversa', 'Regla 7'],
    statement: `Sea $f(x) = x^3 + 5$:

a) Hallar $f^{-1}(x)$.

b) Calcular $(f^{-1})'(6)$ por dos métodos distintos.`,
    initialData: [
      {
        label: 'Función biyectiva dada',
        symbol: 'f(x)',
        value: 'x^3 + 5',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Estrictamente creciente y continua en todo $\\R$, por lo que admite inversa global $f^{-1}: \\R \\to \\R$.',
        mentionInStatement: 'f(x) = x^3 + 5',
      },
      {
        label: 'Punto de evaluación de f⁻¹',
        symbol: 'y_0',
        value: '6',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Su preimagen $x_0 = f^{-1}(6)$ cumple $x_0^3 + 5 = 6 \\implies x_0 = 1$, donde $f\'(1) = 3 \\ne 0$.',
        mentionInStatement: '(f^{-1})\'(6)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Simetría respecto de y = x entre f(x) = x³ + 5 y f⁻¹(x) = ∛(x − 5)',
      subtitle: 'En (1; 6) la pendiente de f es 3; en (6; 1) la pendiente de f⁻¹ es 1/3',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1, 8],
      yRange: [-1, 8],
      probeInitial: 6,
      derivativeConfig: {
        x0: 6,
        expr: 'cbrt(x - 5)',
        showSecant: false,
        showDerivativeCurve: false,
      },
      curves: [
        {
          id: 'inv-f',
          label: 'f⁻¹(x) = ∛(x - 5)',
          expr: 'cbrt(x - 5)',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'orig-f',
          label: 'f(x) = x³ + 5',
          expr: 'x*x*x + 5',
          color: '#34d399',
          dashed: true,
          domain: [-1.5, 1.4],
          lineWidth: 2,
        },
        {
          id: 'identidad',
          label: 'y = x',
          expr: 'x',
          color: '#94a3b8',
          dashed: true,
          lineWidth: 1.4,
        },
      ],
      points: [
        { x: 6, y: 1, label: '(6; 1), (f⁻¹)\'(6) = 1/3', style: 'closed', color: '#38bdf8' },
        { x: 1, y: 6, label: '(1; 6), f\'(1) = 3', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Relación recíproca entre las pendientes de las rectas tangentes en puntos simétricos $(x_0; y_0) \\in G_f$ y $(y_0; x_0) \\in G_{f^{-1}}$: $(f^{-1})\'(y_0) = \\frac{1}{f\'(x_0)}$.',
      referenceSystem:
        'Despeje algebraico de $f^{-1}(x)$ y verificación de hipótesis del Teorema de la Derivada de la Función Inversa ($f\'(x_0) \\ne 0$).',
      roadmap:
        'Despejar $x$ en $y = x^3 + 5$ para obtener $f^{-1}(x)$ $\\to$ derivar $f^{-1}$ directamente y evaluar en $6$ $\\to$ calcular $x_0 = f^{-1}(6) = 1$ y aplicar $1/f\'(1)$.',
    },
    glossary: [
      {
        symbol: '(f^{-1})\'(6)',
        name: 'Derivada de la inversa en 6',
        description: 'Recíproca de f\'(1) = 3.',
        value: '\\frac{1}{3}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Obtención de f⁻¹(x)',
        questionPrompt: 'Hallar la función inversa de f(x) = x³ + 5.',
        steps: [
          {
            stepNumber: 1,
            title: 'Biyectividad y Despeje Algebraico',
            explanation:
              'Como $f: \\R \\to \\R$ es estrictamente creciente en todo $\\R$ y su imagen es $\\R$, es biyectiva. Despejamos $x$ en $y = x^3 + 5$ e intercambiamos variables:',
            formulaKatex: 'y = x^3 + 5 \\iff x^3 = y - 5 \\iff x = \\sqrt[3]{y - 5}',
            resultKatex: 'f^{-1}: \\R \\to \\R \\; / \\; f^{-1}(x) = \\sqrt[3]{x - 5}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Cálculo de (f⁻¹)\'(6) por Dos Métodos',
        questionPrompt: 'Calcular (f⁻¹)\'(6) derivando f⁻¹ directamente y usando el teorema de la inversa.',
        steps: [
          {
            stepNumber: 1,
            title: 'Método 1: Derivación Directa de f⁻¹(x)',
            explanation:
              'Escribiendo $f^{-1}(x) = (x - 5)^{1/3}$, derivamos por regla de la potencia y cadena (válido para $x \\ne 5$; en $x = 5$ tiene tangente vertical):',
            formulaKatex: '(f^{-1})\'(x) = \\frac{1}{3}(x - 5)^{-\\frac{2}{3}} = \\frac{1}{3\\sqrt[3]{(x - 5)^2}} \\quad (x \\ne 5)',
            substitutionKatex: '(f^{-1})\'(6) = \\frac{1}{3\\sqrt[3]{(6 - 5)^2}} = \\frac{1}{3 \\cdot 1}',
            resultKatex: '(f^{-1})\'(6) = \\frac{1}{3}',
          },
          {
            stepNumber: 2,
            title: 'Método 2: Teorema de la Derivada de la Función Inversa (Regla 7)',
            explanation:
              'Verificamos las hipótesis del teorema en $y_0 = 6$:',
            theoremName: 'Teorema de la Derivada de la Función Inversa',
            hypotheses: [
              {
                label: 'Existencia de preimagen y continuidad/invertibilidad',
                conditionKatex: 'f(x_0) = 6 \\iff x_0^3 + 5 = 6 \\iff x_0 = 1',
                verified: true,
                justification: 'f es continua y estrictamente creciente en R, con única preimagen x₀ = 1.',
              },
              {
                label: 'Derivabilidad de f en x₀ con derivada no nula',
                conditionKatex: 'f\'(1) \\ne 0',
                verified: true,
                justification: 'f\'(x) = 3x² existe en x₀ = 1 y f\'(1) = 3(1)² = 3 ≠ 0.',
              },
            ],
            formulaKatex: '(f^{-1})\'(6) = \\frac{1}{f\'(x_0)} = \\frac{1}{f\'(1)}',
            substitutionKatex: '= \\frac{1}{3(1)^2}',
            resultKatex: '(f^{-1})\'(6) = \\frac{1}{3}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Regla 7: Derivada de la Función Inversa',
      formula: 'f(x_0) = y_0 \\land f\'(x_0) \\ne 0 \\implies (f^{-1})\'(y_0) = \\frac{1}{f\'(x_0)}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 17 de 26',
    },
    examTraps: [
      {
        title: 'Evaluar 1 / f\'(6) en lugar de 1 / f\'(x₀) con f(x₀) = 6',
        explanation:
          'El error más común es sustituir $y_0 = 6$ directamente dentro de $f\'(x) = 3x^2$ (lo que daría $1/108$). Siempre hay que buscar primero $x_0 = f^{-1}(6) = 1$ y evaluar $f\'(x_0)$.',
        mistakeType: 'Error de Variable en Regla 7',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Observen que en $x = 5$, $f^{-1}(5) = 0$ corresponde a $x_0 = 0$ donde $f\'(0) = 0$; por eso allí la inversa no es derivable y presenta recta tangente vertical.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-30',
        author: 'Martina S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Para qué sirve el Método 2 si en este ejercicio ya pudimos despejar $f^{-1}(x)$?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'En el siguiente problema ($x^3 + x + 3$) no se puede despejar $f^{-1}(x)$ elementalmente, y el Método 2 sigue funcionando a la perfección.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $f^{-1}(x) = \\sqrt[3]{x - 5}$; b) $(f^{-1})\'(6) = \\frac{1}{3}$ por ambos métodos.',
      katex: 'a)\\; f^{-1}(x) = \\sqrt[3]{x - 5} \\quad ; \\quad b)\\; (f^{-1})\'(6) = \\frac{1}{3}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 31: DERIVADA DE LA INVERSA SIN DESPEJAR f⁻¹ (f(x) = x³ + x + 3)
  // =========================================================================
  {
    id: 'am1-tp4-1-31',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 31,
    title: 'Problema 31: Derivada de Función Inversa sin Expresión Explícita',
    shortTitle: 'Calcular (f⁻¹)\'(3) sin despejar f⁻¹',
    shortSummary:
      'Aplicar el Teorema de la Derivada de la Función Inversa a f(x) = x³ + x + 3 en y₀ = 3 hallando x₀ = 0 y evaluando 1/f\'(0) = 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 31 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Función Inversa', 'Regla 7', 'Sin Despeje Explícito'],
    statement: `Sea $f(x) = x^3 + x + 3$, hallar $(f^{-1})'(3)$.`,
    initialData: [
      {
        label: 'Función polinómica invertible',
        symbol: 'f(x)',
        value: 'x^3 + x + 3',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Al ser suma de $x^3$ y $x + 3$ (ambas estrictamente crecientes), $f$ es estrictamente creciente en $\\R$ y por lo tanto biyectiva, aunque no tenga inversa despejable de forma simple.',
        mentionInStatement: 'f(x) = x^3 + x + 3',
      },
      {
        label: 'Imagen objetivo y₀',
        symbol: 'y_0',
        value: '3',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Buscamos por tanteo/factorización $x_0$ tal que $f(x_0) = 3$.',
        mentionInStatement: '(f^{-1})\'(3)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'f(x) = x³ + x + 3 y su Recta Tangente en (0; 3)',
      subtitle: 'f(0) = 3 con pendiente f\'(0) = 1 ⇒ (f⁻¹)\'(3) = 1/1 = 1',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-2, 2],
      yRange: [-5, 11],
      probeInitial: 0,
      derivativeConfig: {
        x0: 0,
        expr: 'x*x*x + x + 3',
        showSecant: false,
        showDerivativeCurve: true,
      },
      points: [
        { x: 0, y: 3, label: '(0; 3), f\'(0) = 1', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Cálculo exacto de la derivada de una función inversa en un punto cuando la ecuación cúbica $y = x^3 + x + 3$ no admite despeje sencillo, resolviendo primero $f(x_0) = 3$ y aplicando $(f^{-1})\'(3) = 1/f\'(x_0)$.',
      referenceSystem:
        'Teorema de la Derivada de la Función Inversa verificando biyectividad de $f$ en $\\R$ y $f\'(x_0) \\ne 0$.',
      roadmap:
        'Probar que $f$ es invertible y resolver $x_0^3 + x_0 + 3 = 3$ $\\to$ calcular $f\'(x) = 3x^2 + 1$ y verificar $f\'(0) \\ne 0$ $\\to$ aplicar $(f^{-1})\'(3) = 1/f\'(0)$.',
    },
    glossary: [
      {
        symbol: 'x_0 = f^{-1}(3)',
        name: 'Preimagen de 3',
        description: 'Única solución real de x³ + x + 3 = 3.',
        value: '0',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Invertibilidad de f y Búsqueda de la Preimagen x₀',
        explanation:
          'La función $f(x) = x^3 + x + 3$ es continua y suma de funciones estrictamente crecientes en $\\R$, por lo que es estrictamente creciente en $\\R$ y sobreyectiva sobre $\\R$ (biyectiva). Buscamos el único $x_0 \\in \\R$ tal que $f(x_0) = 3$:',
        formulaKatex: 'x_0^3 + x_0 + 3 = 3 \\iff x_0^3 + x_0 = 0 \\iff x_0(x_0^2 + 1) = 0',
        substitutionKatex: '\\text{Como } x_0^2 + 1 \\ge 1 > 0 \\; \\forall x_0 \\in \\R, \\text{ resulta } x_0 = 0',
        resultKatex: 'f(0) = 3 \\iff f^{-1}(3) = 0',
      },
      {
        stepNumber: 2,
        title: 'Aplicación del Teorema de la Derivada de la Función Inversa',
        explanation:
          'Verificamos formalmente las hipótesis del teorema y aplicamos la fórmula:',
        theoremName: 'Teorema de la Derivada de la Función Inversa',
        hypotheses: [
          {
            label: 'Continuidad e invertibilidad de f',
            conditionKatex: 'f \\text{ continua y biyectiva en } \\R \\text{ con } f(0) = 3',
            verified: true,
            justification: 'f(x) = x³ + x + 3 es polinómica y estrictamente creciente (f\'(x) = 3x² + 1 > 0).',
          },
          {
            label: 'Derivada no nula en x₀ = 0',
            conditionKatex: 'f\'(0) \\ne 0',
            verified: true,
            justification: 'f\'(x) = 3x² + 1, luego f\'(0) = 3(0)² + 1 = 1 ≠ 0.',
          },
        ],
        formulaKatex: '(f^{-1})\'(3) = \\frac{1}{f\'(0)} = \\frac{1}{3(0)^2 + 1}',
        resultKatex: '(f^{-1})\'(3) = 1',
        keyTakeaway:
          'Este es el típico ejercicio de examen donde no hace falta (ni conviene) despejar f⁻¹(x): basta resolver f(x₀) = y₀ y verificar f\'(x₀) ≠ 0.',
      },
    ],
    referenceFormula: {
      title: 'Regla 7: Derivada de la Función Inversa',
      formula: '(f^{-1})\'(y_0) = \\frac{1}{f\'(x_0)} \\quad \\text{donde } f(x_0) = y_0 \\land f\'(x_0) \\ne 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 17 de 26',
    },
    examTraps: [
      {
        title: 'Evaluar 1 / f\'(3) en vez de 1 / f\'(0)',
        explanation:
          'El valor $3$ es la variable de $f^{-1}$, es decir una imagen de $f$ ($y_0 = 3$), no un valor de $x$. Evaluar $1/f\'(3) = 1/28$ es incorrecto.',
        mistakeType: 'Confusión entre Dominio e Imagen',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Justifiquen siempre por qué $x_0 = 0$ es la única solución de $f(x_0) = 3$ (factorizando $x_0(x_0^2+1)=0$ o notando que $f$ es estrictamente creciente en $\\R$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-31',
        author: 'Ramiro L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo sabemos sin usar derivada que $f(x) = x^3 + x + 3$ es inyectiva?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Si $x_1 < x_2$, entonces $x_1^3 < x_2^3$ y $x_1 + 3 < x_2 + 3$, sumando queda $f(x_1) < f(x_2)$: es estrictamente creciente en todo $\\R$ y además $f\'(x) = 3x^2 + 1 \\ge 1 > 0$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Como $f(0) = 3$ y $f\'(0) = 1 \\ne 0$, por el Teorema de la Derivada de la Función Inversa resulta $(f^{-1})\'(3) = 1$.',
      katex: '(f^{-1})\'(3) = 1',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 32: DERIVADAS DE ARCSEN, ARCCOS, ARCTG Y SUS DOMINIOS
  // =========================================================================
  {
    id: 'am1-tp4-1-32',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 32,
    title: 'Problema 32: Derivadas y Dominios de arcsen(x), arccos(x) y arctg(x)',
    shortTitle: 'Derivadas de arcsen, arccos y arctg',
    shortSummary:
      'Deducir las derivadas de arcsen(x), arccos(x) y arctg(x) aplicando el teorema de la función inversa e identidades pitagóricas, indicando los dominios de derivabilidad.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 32 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Trigonométricas Inversas', 'Función Inversa', 'Dominio de Derivabilidad'],
    statement: `Calcular la derivada de las siguientes funciones, indicando sus dominios:

a) $f(x) = \\arcsen x$   b) $g(x) = \\arccos x$   c) $h(x) = \\arctg(x)$`,
    initialData: [
      {
        label: 'Restricción principal de sen',
        symbol: '\\arcsen: [-1; 1] \\to [-\\tfrac{\\pi}{2}; \\tfrac{\\pi}{2}]',
        value: '\\cos y \\ge 0',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Al pertenecer $y = \\arcsen x$ al intervalo $[-\\pi/2; \\pi/2]$, $\\cos y$ es no negativo y vale $+\\sqrt{1 - \\sen^2 y} = \\sqrt{1 - x^2}$.',
        mentionInStatement: '\\arcsen x',
      },
      {
        label: 'Restricción principal de cos',
        symbol: '\\arccos: [-1; 1] \\to [0; \\pi]',
        value: '\\sen y \\ge 0',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'En $[0; \\pi]$, $\\sen y = +\\sqrt{1 - \\cos^2 y} = \\sqrt{1 - x^2} \\ge 0$.',
        mentionInStatement: '\\arccos x',
      },
      {
        label: 'Restricción principal de tg',
        symbol: '\\arctg: \\R \\to (-\\tfrac{\\pi}{2}; \\tfrac{\\pi}{2})',
        value: '\\sec^2 y = 1 + \\tg^2 y',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Permite escribir $\\cos^2 y = \\frac{1}{1 + \\tg^2 y} = \\frac{1}{1 + x^2}$ sin restricciones de dominio.',
        mentionInStatement: '\\arctg(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'arcsen(x) y su Derivada 1/√(1 − x²) en (−1; 1)',
      subtitle: 'En los extremos x = ±1 la derivada diverge (tangente vertical)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.1, 1.1],
      yRange: [-2, 4],
      probeInitial: 0,
      derivativeConfig: {
        x0: 0,
        expr: 'abs(x) <= 1 ? asin(x) : NaN',
        showSecant: false,
        showDerivativeCurve: true,
      },
      asymptotes: [
        { type: 'vertical', value: -1, label: 'x = -1', color: '#f472b6' },
        { type: 'vertical', value: 1, label: 'x = 1', color: '#f472b6' },
      ],
      points: [
        { x: 0, y: 0, label: 'arcsen(0)=0, m=1', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Deducción canónica de las derivadas de las funciones trigonométricas inversas mediante la Regla 7 (función inversa) e identidades pitagóricas, determinando dónde la derivada de la función directa se anula.',
      referenceSystem:
        'Intervalos principales donde $\\sen$, $\\cos$ y $\\tg$ son biyectivas; exclusión de los extremos $x = \\pm 1$ en $D_{f\'}$ y $D_{g\'}$.',
      roadmap:
        'Verificar hipótesis del Teorema de la Función Inversa para $\\arcsen, \\arccos, \\arctg$ $\\to$ aplicar $1/(\\text{derivada directa})$ $\\to$ expresar en $x$ usando signo de $\\cos y$ o $\\sen y$ $\\to$ precisar $D_{f\'}, D_{g\'}, D_{h\'}$.',
    },
    glossary: [
      {
        symbol: 'D_{f\'}',
        name: 'Dominio de derivabilidad de arcsen y arccos',
        description: 'Intervalo abierto (−1; 1), excluyendo los extremos ±1 por tangente vertical.',
        value: '(-1; 1)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Derivada y Dominio de f(x) = arcsen x',
        questionPrompt: 'Deducir f\'(x) e indicar su dominio para f(x) = arcsen x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción por Función Inversa en (−1; 1)',
            explanation:
              'Sea $y = \\arcsen x \\iff x = \\sen y$ con $y \\in [-\\frac{\\pi}{2}; \\frac{\\pi}{2}]$ y $x \\in [-1; 1]$. Verificamos el teorema de la función inversa:',
            theoremName: 'Teorema de la Derivada de la Función Inversa',
            hypotheses: [
              {
                label: 'Biyectividad de la función directa',
                conditionKatex: '\\sen: [-\\tfrac{\\pi}{2}; \\tfrac{\\pi}{2}] \\to [-1; 1] \\text{ biyectiva}',
                verified: true,
                justification: 'sen(y) es continua y estrictamente creciente en [−π/2; π/2].',
              },
              {
                label: 'Derivada directa no nula en (−π/2; π/2)',
                conditionKatex: '(\\sen y)\' = \\cos y > 0 \\iff x \\in (-1; 1)',
                verified: true,
                justification: 'cos(y) = 0 en y = ±π/2 (correspondientes a x = ±1), donde no es derivable.',
              },
            ],
            formulaKatex: 'f\'(x) = \\frac{1}{\\cos y} = \\frac{1}{+\\sqrt{1 - \\sen^2 y}} = \\frac{1}{\\sqrt{1 - x^2}}',
            resultKatex: 'f\'(x) = \\frac{1}{\\sqrt{1 - x^2}} \\quad ; \\quad D_{f\'} = (-1; 1)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Derivada y Dominio de g(x) = arccos x',
        questionPrompt: 'Deducir g\'(x) e indicar su dominio para g(x) = arccos x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción por Función Inversa en (−1; 1)',
            explanation:
              'Sea $y = \\arccos x \\iff x = \\cos y$ con $y \\in [0; \\pi]$ y $x \\in [-1; 1]$. En $(0; \\pi)$ se cumple $\\sen y = +\\sqrt{1 - \\cos^2 y} = \\sqrt{1 - x^2} > 0$, mientras que en $y = 0, \\pi$ ($x = \\pm 1$) la derivada $-\\sen y$ se anula:',
            theoremName: 'Teorema de la Derivada de la Función Inversa',
            hypotheses: [
              {
                label: 'Biyectividad de cos(y) en [0; π]',
                conditionKatex: '\\cos: [0; \\pi] \\to [-1; 1] \\text{ biyectiva}',
                verified: true,
                justification: 'cos(y) es continua y estrictamente decreciente en [0; π].',
              },
              {
                label: 'Derivada directa no nula en (0; π)',
                conditionKatex: '(\\cos y)\' = -\\sen y < 0 \\iff x \\in (-1; 1)',
                verified: true,
                justification: '−sen(y) = 0 en x = ±1, excluidos de D_{g\'}.',
              },
            ],
            formulaKatex: 'g\'(x) = \\frac{1}{-\\sen y} = \\frac{-1}{+\\sqrt{1 - \\cos^2 y}} = \\frac{-1}{\\sqrt{1 - x^2}}',
            resultKatex: 'g\'(x) = \\frac{-1}{\\sqrt{1 - x^2}} \\quad ; \\quad D_{g\'} = (-1; 1)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Derivada y Dominio de h(x) = arctg x',
        questionPrompt: 'Deducir h\'(x) e indicar su dominio para h(x) = arctg x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción por Función Inversa en Todo R',
            explanation:
              'Sea $y = \\arctg x \\iff x = \\tg y$ con $y \\in (-\\frac{\\pi}{2}; \\frac{\\pi}{2})$ y $x \\in \\R$. En todo $(-\\frac{\\pi}{2}; \\frac{\\pi}{2})$, $(\\tg y)\' = \\frac{1}{\\cos^2 y} = 1 + \\tg^2 y > 0$:',
            theoremName: 'Teorema de la Derivada de la Función Inversa',
            hypotheses: [
              {
                label: 'Biyectividad de tg(y) en (−π/2; π/2)',
                conditionKatex: '\\tg: (-\\tfrac{\\pi}{2}; \\tfrac{\\pi}{2}) \\to \\R \\text{ biyectiva}',
                verified: true,
                justification: 'tg(y) es continua y estrictamente creciente sobre (−π/2; π/2).',
              },
              {
                label: 'Derivada directa nunca nula',
                conditionKatex: '(\\tg y)\' = 1 + \\tg^2 y = 1 + x^2 \\ge 1 > 0 \\; \\forall x \\in \\R',
                verified: true,
                justification: '1 + x² no tiene raíces reales, por lo que arctg(x) es derivable en todo R.',
              },
            ],
            formulaKatex: 'h\'(x) = \\frac{1}{\\frac{1}{\\cos^2 y}} = \\frac{1}{1 + \\tg^2 y} = \\frac{1}{1 + x^2}',
            resultKatex: 'h\'(x) = \\frac{1}{1 + x^2} \\quad ; \\quad D_{h\'} = \\R',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tabla Oficial de Derivadas de Inversas Trigonométricas',
      formula: '(\\arcsen x)\' = \\frac{1}{\\sqrt{1-x^2}} \\; ; \\quad (\\arccos x)\' = \\frac{-1}{\\sqrt{1-x^2}} \\; ; \\quad (\\arctg x)\' = \\frac{1}{1+x^2}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 14 de 26',
    },
    examTraps: [
      {
        title: 'Escribir el dominio de (arcsen x)\' como cerrado [−1; 1]',
        explanation:
          'Aunque $D_f = [-1; 1]$, el denominador $\\sqrt{1 - x^2}$ se anula en $x = \\pm 1$, por lo que $D_{f\'} = (-1; 1)$ es abierto.',
        mistakeType: 'Error de Dominio de Derivada',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Noten que $\\arcsen x + \\arccos x = \\frac{\\pi}{2}$ en $[-1; 1]$; por eso sus derivadas son exactamente opuestas: $f\'(x) + g\'(x) = 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-32',
        author: 'Federico A. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué al reemplazar $\\cos y = \\pm\\sqrt{1 - \\sen^2 y}$ elegimos siempre el signo $+$?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque la imagen de $\\arcsen x$ es $[-\\pi/2; \\pi/2]$ (1º y 4º cuadrante), donde $\\cos y \\ge 0$. Análogamente en $\\arccos x$ la imagen es $[0; \\pi]$ (1º y 2º cuadrante), donde $\\sen y \\ge 0$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $f\'(x) = \\frac{1}{\\sqrt{1-x^2}}$, $D_{f\'}=(-1;1)$; b) $g\'(x) = \\frac{-1}{\\sqrt{1-x^2}}$, $D_{g\'}=(-1;1)$; c) $h\'(x) = \\frac{1}{1+x^2}$, $D_{h\'}=\\R$.',
      katex:
        'a)\\,\\frac{1}{\\sqrt{1-x^2}} \\; (-1;1) \\; ; \\quad b)\\,\\frac{-1}{\\sqrt{1-x^2}} \\; (-1;1) \\; ; \\quad c)\\,\\frac{1}{1+x^2} \\; (\\R)',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 33: CÁLCULO DE 8 DERIVADAS POR REGLAS Y CADENA (a..h)
  // =========================================================================
  {
    id: 'am1-tp4-1-33',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 33,
    title: 'Problema 33: Cálculo de Derivadas Compuestas y Logarítmicas (8 Incisos)',
    shortTitle: '8 derivadas por reglas y cadena',
    shortSummary:
      'Calcular las derivadas de ocho funciones compuestas combinando hiperbólicas, inversas trigonométricas, exponenciales, logarítmicas y cocientes.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 33 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Regla de la Cadena', 'Derivación Logarítmica', 'Regla del Cociente'],
    statement: `Hallar la derivada de las siguientes funciones:

a) $f(x) = \\senh x + \\arctg\\left(\\frac{1}{x}\\right)$   b) $f(x) = x^{\\sen(x)} - 2$

c) $f(x) = (\\ln x)^{\\cos x}$   d) $f(x) = \\arcsen(x^3 + 2)$

e) $f(x) = \\cos(\\sqrt{x^4 + 7})$   f) $f(x) = \\frac{1 + \\sqrt{\\sen(3x)}}{1 - x + x^5}$

g) $f(x) = \\cos(x \\cdot \\ln x)$   h) $f(x) = e^{\\cos(\\ln x + 1)} - \\ln(2)$`,
    initialData: [
      {
        label: 'Regla 5 (Cadena)',
        symbol: '[f(g(x))]^{\'}',
        value: 'f\'(g(x)) \\cdot g\'(x)',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Permite derivar composiciones anidadas de fuera hacia adentro en todos los incisos a)..h).',
        mentionInStatement: 'derivada',
      },
      {
        label: 'Constantes aditivas en b) y h)',
        symbol: '(-2)\', \\; (-\\ln 2)\'',
        value: '0',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Tanto $2$ como $\\ln(2)$ son números reales constantes, por lo que su derivada es exactamente $0$ (evitar aplicar $1/u$ a $\\ln 2$).',
        mentionInStatement: '- \\ln(2)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Inciso a): f(x) = senh(x) + arctg(1/x) y su Derivada cosh(x) − 1/(x² + 1)',
      subtitle: 'En x > 0 ambas son suaves; arctg(1/x) aporta salto en x = 0 pero su derivada −1/(x²+1) coincide',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.15, 2.5],
      yRange: [-1, 6],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'abs(x) > 0.02 ? sinh(x) + atan(1/x) : NaN',
        showSecant: false,
        showDerivativeCurve: true,
      },
      points: [
        { x: 1, y: Math.sinh(1) + Math.PI / 4, label: 'x=1, f\'(1)=cosh(1)−1/2', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Aplicación sistemática de la tabla de derivadas junto con las reglas de suma, cociente, cadena y derivación logarítmica sobre ocho expresiones compuestas.',
      referenceSystem:
        'Cálculo simbólico respetando dominios implícitos de raíces, logaritmos y $\\arcsen$.',
      roadmap:
        'Identificar en cada inciso la estructura externa (suma, potencia-exponencial, cociente, trigonométrica) $\\to$ aplicar la regla correspondiente $\\to$ simplificar algebraicamente.',
    },
    glossary: [
      {
        symbol: '(\\ln 2)\'',
        name: 'Derivada de constante logarítmica',
        description: 'ln(2) es un número real fijo (~0,693), cuya derivada vale 0.',
        value: '0',
        colorKey: 'force',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): f(x) = senh x + arctg(1/x)',
        questionPrompt: 'Derivar f(x) = senh x + arctg(1/x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivada de Suma y Cadena en arctg(1/x)',
            explanation:
              'Para $x \\ne 0$, derivamos $(\\senh x)\' = \\cosh x$ y aplicamos regla de la cadena a $\\arctg(1/x)$:',
            formulaKatex:
              'f\'(x) = \\cosh x + \\frac{1}{1 + \\left(\\frac{1}{x}\\right)^2} \\cdot \\left(-\\frac{1}{x^2}\\right) = \\cosh x - \\frac{1}{x^2\\left(1 + \\frac{1}{x^2}\\right)}',
            resultKatex: 'f\'(x) = \\cosh x - \\frac{1}{x^2 + 1} \\quad (x \\ne 0)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): f(x) = x^{sen(x)} − 2',
        questionPrompt: 'Derivar f(x) = x^{sen(x)} − 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación Logarítmica del Término Variable',
            explanation:
              'Para $x > 0$, llamamos $u(x) = x^{\\sen x}$ y aplicamos $\\ln u = \\sen x \\cdot \\ln x$. La derivada de $-2$ es $0$:',
            formulaKatex:
              '\\frac{u\'(x)}{u(x)} = \\cos x \\cdot \\ln x + \\sen x \\cdot \\frac{1}{x} \\implies u\'(x) = x^{\\sen x}\\left[\\cos x \\cdot \\ln x + \\frac{\\sen x}{x}\\right]',
            resultKatex: 'f\'(x) = x^{\\sen x}\\left[\\cos x \\cdot \\ln x + \\frac{\\sen x}{x}\\right]',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): f(x) = (ln x)^{cos x}',
        questionPrompt: 'Derivar f(x) = (ln x)^{cos x}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación Logarítmica en x > 1',
            explanation:
              'Para $\\ln x > 0 \\iff x > 1$, tomamos logaritmo natural: $\\ln y = \\cos x \\cdot \\ln(\\ln x)$ y derivamos el producto:',
            formulaKatex:
              '\\frac{f\'(x)}{f(x)} = -\\sen x \\cdot \\ln(\\ln x) + \\cos x \\cdot \\frac{1}{\\ln x} \\cdot \\frac{1}{x}',
            resultKatex: 'f\'(x) = (\\ln x)^{\\cos x}\\left[-\\sen x \\cdot \\ln(\\ln x) + \\frac{\\cos x}{x \\ln x}\\right]',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): f(x) = arcsen(x³ + 2)',
        questionPrompt: 'Derivar f(x) = arcsen(x³ + 2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Regla de la Cadena sobre arcsen(u)',
            explanation:
              'Para $|x^3 + 2| < 1$ (es decir $-\\sqrt[3]{3} < x < -1$), aplicamos $(\\arcsen u)\' = \\frac{u\'}{\\sqrt{1 - u^2}}$:',
            formulaKatex: 'f\'(x) = \\frac{(x^3 + 2)\'}{\\sqrt{1 - (x^3 + 2)^2}}',
            resultKatex: 'f\'(x) = \\frac{3x^2}{\\sqrt{1 - (x^3 + 2)^2}}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): f(x) = cos(√(x⁴ + 7))',
        questionPrompt: 'Derivar f(x) = cos(√(x⁴ + 7)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Triple Cadena (coseno → raíz → polinomio)',
            explanation:
              'Como $x^4 + 7 \\ge 7 > 0$ para todo $x \\in \\R$, derivamos de afuera hacia adentro y simplificamos el $4$ con el $2$:',
            formulaKatex:
              'f\'(x) = -\\sen\\left(\\sqrt{x^4 + 7}\\right) \\cdot \\frac{1}{2\\sqrt{x^4 + 7}} \\cdot 4x^3',
            resultKatex: 'f\'(x) = \\frac{-\\sen\\left(\\sqrt{x^4 + 7}\\right)}{\\sqrt{x^4 + 7}} \\cdot 2x^3',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): f(x) = (1 + √(sen(3x))) / (1 − x + x⁵)',
        questionPrompt: 'Derivar f(x) = (1 + √(sen(3x))) / (1 − x + x⁵).',
        steps: [
          {
            stepNumber: 1,
            title: 'Regla del Cociente y Cadena en el Numerador',
            explanation:
              'Para $\\sen(3x) > 0$ y $1 - x + x^5 \\ne 0$, derivamos primero el numerador $[1 + \\sqrt{\\sen(3x)}]\' = \\frac{3\\cos(3x)}{2\\sqrt{\\sen(3x)}}$ y el denominador $(1 - x + x^5)\' = 5x^4 - 1$, aplicando luego la regla del cociente:',
            formulaKatex:
              'f\'(x) = \\frac{\\dfrac{3\\cos(3x)}{2\\sqrt{\\sen(3x)}}(1 - x + x^5) - \\left(1 + \\sqrt{\\sen(3x)}\\right)(5x^4 - 1)}{(1 - x + x^5)^2}',
            resultKatex:
              'f\'(x) = \\frac{\\dfrac{3\\cos(3x)\\cdot(1 - x + x^5)}{2\\sqrt{\\sen(3x)}} - (1 + \\sqrt{\\sen(3x)})(5x^4 - 1)}{(1 - x + x^5)^2}',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): f(x) = cos(x · ln x)',
        questionPrompt: 'Derivar f(x) = cos(x · ln x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Regla de la Cadena y Producto Interno',
            explanation:
              'Para $x > 0$, aplicamos $(\\cos u)\' = -\\sen(u) \\cdot u\'$ con $(x\\ln x)\' = 1\\cdot\\ln x + x\\cdot\\frac{1}{x} = \\ln x + 1$:',
            formulaKatex: 'f\'(x) = -\\sen(x\\ln x) \\cdot \\left(\\ln x + x\\cdot\\frac{1}{x}\\right)',
            resultKatex: 'f\'(x) = -\\sen(x\\ln x)(\\ln x + 1) \\quad (x > 0)',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): f(x) = e^{cos(ln x + 1)} − ln(2)',
        questionPrompt: 'Derivar f(x) = e^{cos(ln x + 1)} − ln(2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Cadena Múltiple y Derivada Nula de ln(2)',
            explanation:
              'Para $x > 0$, derivamos la exponencial compuesta por regla de la cadena y recordamos que $\\ln(2)$ es una constante cuya derivada es $0$:',
            formulaKatex:
              'f\'(x) = e^{\\cos(\\ln x + 1)} \\cdot [-\\sen(\\ln x + 1)] \\cdot \\frac{1}{x} - 0',
            resultKatex: 'f\'(x) = -e^{\\cos(\\ln x + 1)} \\cdot \\frac{\\sen(\\ln x + 1)}{x} \\quad (x > 0)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Reglas de Derivación: Cociente, Cadena y Logarítmica',
      formula: '\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - u v\'}{v^2} \\quad ; \\quad [f(g(x))]\' = f\'(g(x))\\,g\'(x)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 15–16 de 26',
    },
    examTraps: [
      {
        title: 'Derivar −ln(2) como −1/2 en el inciso h)',
        explanation:
          '$\\ln(2)$ no depende de $x$; es un número real fijo, por lo que $(\\ln 2)\' = 0$, no $1/2$. De manera análoga, en b) no hay que aplicar derivación logarítmica sobre $x^{\\sen x} - 2$ completo sin separar antes el $-2$, pues $\\ln(u - 2) \\ne \\ln u - \\ln 2$.',
        mistakeType: 'Error con Constantes y Logaritmos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En funciones como $x^{\\sen x} - 2$ (inciso b), jamás apliquen $\\ln$ a una resta: deriven primero cada término por separado y apliquen derivación logarítmica únicamente al término $x^{\\sen x}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-33',
        author: 'Solange K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso a) por qué simplificó $\\frac{1}{1+(1/x)^2}(-1/x^2) = -\\frac{1}{x^2+1}$?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque multiplicando el denominador $1 + \\frac{1}{x^2}$ por $x^2$ queda exactamente $x^2 + 1$ (siempre que $x \\ne 0$).',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\cosh x - \\frac{1}{x^2+1}$; b) $x^{\\sen x}[\\cos x\\ln x + \\frac{\\sen x}{x}]$; c) $(\\ln x)^{\\cos x}[-\\sen x\\ln(\\ln x)+\\frac{\\cos x}{x\\ln x}]$; d) $\\frac{3x^2}{\\sqrt{1-(x^3+2)^2}}$; e) $\\frac{-2x^3\\sen\\sqrt{x^4+7}}{\\sqrt{x^4+7}}$; f) regla del cociente; g) $-\\sen(x\\ln x)(\\ln x+1)$; h) $-e^{\\cos(\\ln x+1)}\\frac{\\sen(\\ln x+1)}{x}$.',
      katex: 'a)\\,\\cosh x - \\frac{1}{x^2+1} \\; ; \\quad g)\\,-\\sen(x\\ln x)(\\ln x + 1) \\; ; \\quad h)\\,-e^{\\cos(\\ln x + 1)}\\frac{\\sen(\\ln x + 1)}{x}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 34: GRÁFICAS DE CURVAS PARAMÉTRICAS (6 INCISOS a..f)
  // =========================================================================
  {
    id: 'am1-tp4-1-34',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 34,
    title: 'Problema 34: Gráficas e Identificación Cartesiana de Curvas Paramétricas',
    shortTitle: 'Gráficas de 6 curvas paramétricas',
    shortSummary:
      'Eliminar el parámetro t e identificar gráfica, orientación y recorrido de seis curvas paramétricas (recta, semirrecta, parábola, circunferencia, arco y elipse).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 34 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Curvas Paramétricas', 'Eliminación del Parámetro', 'Cónicas'],
    statement: `Graficar las siguientes funciones definidas en forma paramétrica:

a) $\\begin{cases} x = t - 2 \\\\ y = 2t + 3 \\end{cases} \\; t \\in \\R$   b) $\\begin{cases} x = t - 1 \\\\ y = 2t^2 + 3 \\end{cases} \\; t \\in \\R$

c) $\\begin{cases} x = 3\\cos t \\\\ y = 3\\sen t + 2 \\end{cases} \\; t \\in [0; 2\\pi]$   d) $\\begin{cases} x = 3\\cos t \\\\ y = 4\\sen t \\end{cases} \\; t \\in [0; 2\\pi]$

e) $\\begin{cases} x = 3\\cos t \\\\ y = 3\\sen t + 2 \\end{cases} \\; t \\in \\left[0; \\frac{3\\pi}{2}\\right]$   f) $\\begin{cases} x = t - 2 \\\\ y = 2t + 3 \\end{cases} \\; t \\in \\R_{\\ge 2}$`,
    initialData: [
      {
        label: 'Eliminación trigonométrica',
        symbol: '\\cos^2 t + \\sen^2 t',
        value: '1',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Permite pasar de ecuaciones paramétricas con $\\cos t$ y $\\sen t$ a circunferencias o elipses cartesianas, cuidando el intervalo del parámetro $t$.',
        mentionInStatement: '3\\cos t',
      },
      {
        label: 'Restricción del parámetro',
        symbol: 't \\in [t_0; t_1]',
        value: 'Define arco o semirrecta y su orientación',
        unit: 'adim.',
        colorKey: 'time',
        whyThisData:
          'Aunque dos curvas compartan la misma ecuación cartesiana (como a/f o c/e), el intervalo de $t$ recorta la porción graficada.',
        mentionInStatement: 't \\in \\left[0; \\frac{3\\pi}{2}\\right]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'parametric-polar',
      title: 'Explorador Paramétrico: Arco de Circunferencia (Inciso e)',
      subtitle: 'x(t) = 3 cos(t), y(t) = 3 sen(t) + 2 para t ∈ [0; 3π/2] (sentido antihorario)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4.5, 4.5],
      yRange: [-2.5, 6],
      parametricConfig: {
        kind: 'parametric',
        xExpr: '3*cos(t)',
        yExpr: '3*sin(t) + 2',
        tRange: [0, (3 * Math.PI) / 2],
        initialT: Math.PI / 2,
        tLabel: 't (rad)',
        showTangent: true,
      },
      points: [
        { x: 3, y: 2, label: 't=0: (3; 2)', style: 'closed', color: '#34d399' },
        { x: 0, y: 5, label: 't=π/2: (0; 5)', style: 'closed', color: '#38bdf8' },
        { x: 0, y: -1, label: 't=3π/2: (0; -1)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Representación geométrica en el plano $(x; y)$ a partir de leyes paramétricas $(x(t), y(t))$: eliminación del parámetro $t$ para reconocer la curva cartesiana e inspección del rango de $t$ para determinar extremos y sentido de recorrido.',
      referenceSystem:
        'Plano cartesiano $\\R^2$ orientado según valores crecientes del parámetro $t$.',
      roadmap:
        'Despejar $t$ en a), b) y f) $\\to$ usar $\\cos^2 t + \\sen^2 t = 1$ en c), d) y e) $\\to$ indicar centro, vértice, semiejes y recorte del intervalo de $t$.',
    },
    glossary: [
      {
        symbol: 'x^2 + (y-2)^2 = 9',
        name: 'Ecuación cartesiana de c) y e)',
        description: 'Circunferencia de centro (0; 2) y radio 3.',
        value: 'r = 3',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Recta y = 2x + 7',
        questionPrompt: 'Identificar y graficar x = t − 2, y = 2t + 3 con t ∈ R.',
        steps: [
          {
            stepNumber: 1,
            title: 'Eliminación del Parámetro t',
            explanation:
              'Despejamos $t = x + 2$ y sustituimos en $y$. Como $t$ recorre todo $\\R$, $x$ también recorre todo $\\R$:',
            formulaKatex: 'y = 2(x + 2) + 3 = 2x + 7 \\quad (x \\in \\R)',
            resultKatex: '\\text{Recta completa } y = 2x + 7 \\text{ (pendiente } 2, \\text{ ordenada al origen } 7\\text{)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Parábola y = 2(x + 1)² + 3',
        questionPrompt: 'Identificar y graficar x = t − 1, y = 2t² + 3 con t ∈ R.',
        steps: [
          {
            stepNumber: 1,
            title: 'Eliminación del Parámetro t',
            explanation:
              'Despejamos $t = x + 1$ y reemplazamos en $y$:',
            formulaKatex: 'y = 2(x + 1)^2 + 3 \\quad (x \\in \\R)',
            resultKatex: '\\text{Parábola hacia arriba con vértice en } (-1; 3) \\text{ y corte en } (0; 5)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Circunferencia x² + (y − 2)² = 9',
        questionPrompt: 'Identificar y graficar x = 3 cos t, y = 3 sen t + 2 con t ∈ [0; 2π].',
        steps: [
          {
            stepNumber: 1,
            title: 'Identidad Pitagórica y Orientación',
            explanation:
              'Despejamos $\\cos t = \\frac{x}{3}$ y $\\sen t = \\frac{y - 2}{3}$, elevamos al cuadrado y sumamos:',
            formulaKatex: '\\left(\\frac{x}{3}\\right)^2 + \\left(\\frac{y - 2}{3}\\right)^2 = 1 \\iff x^2 + (y - 2)^2 = 9',
            resultKatex: '\\text{Circunferencia completa de centro } (0; 2) \\text{ y radio } 3 \\text{ (recorrido antihorario)}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Elipse x²/9 + y²/16 = 1',
        questionPrompt: 'Identificar y graficar x = 3 cos t, y = 4 sen t con t ∈ [0; 2π].',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Canónica de la Elipse',
            explanation:
              'Con $\\cos t = \\frac{x}{3}$ y $\\sen t = \\frac{y}{4}$:',
            formulaKatex: '\\frac{x^2}{9} + \\frac{y^2}{16} = 1',
            resultKatex: '\\text{Elipse centrada en } (0; 0) \\text{ con semiejes } a = 3 \\; (x) \\text{ y } b = 4 \\; (y)',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): Tres Cuartos de Circunferencia (t ∈ [0; 3π/2])',
        questionPrompt: 'Identificar y graficar x = 3 cos t, y = 3 sen t + 2 para t ∈ [0; 3π/2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Arco Recorrido de la Circunferencia de c)',
            explanation:
              'Sigue la misma ecuación $x^2 + (y - 2)^2 = 9$, pero restringida a $t \\in [0; \\frac{3\\pi}{2}]$: comienza en $(3; 2)$ ($t=0$), pasa por $(0; 5)$ ($t=\\pi/2$) y $(-3; 2)$ ($t=\\pi$), y finaliza en $(0; -1)$ ($t=3\\pi/2$). Faltan los puntos del cuarto cuadrante respecto del centro $(0; 2)$:',
            formulaKatex: 'x^2 + (y - 2)^2 = 9 \\quad \\text{con } (x \\le 0 \\; \\lor \\; y \\ge 2) \\text{ en } t \\in \\left[0; \\frac{3\\pi}{2}\\right]',
            resultKatex: '\\text{Arco de } 270^\\circ \\text{ desde } (3; 2) \\text{ hasta } (0; -1) \\text{ en sentido antihorario}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): Semirrecta sobre y = 2x + 7 (t ≥ 2)',
        questionPrompt: 'Identificar y graficar x = t − 2, y = 2t + 3 para t ≥ 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Restricción de Semirrecta a partir de (0; 7)',
            explanation:
              'Como $x = t - 2$ y $t \\ge 2$, resulta $x \\ge 0$. La curva es únicamente la semirrecta de $y = 2x + 7$ con origen en el punto lleno $(0; 7)$ y pendiente $2$ hacia el primer cuadrante:',
            formulaKatex: 'y = 2x + 7 \\quad \\text{con } x \\ge 0',
            resultKatex: '\\text{Semirrecta } y = 2x + 7 \\text{ desde } (0; 7) \\text{ hacia } +\\infty',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Parametrización de Recta, Parábola, Circunferencia y Elipse',
      formula: '\\begin{cases} x = h + a\\cos t \\\\ y = k + b\\sen t \\end{cases} \\iff \\frac{(x-h)^2}{a^2} + \\frac{(y-k)^2}{b^2} = 1',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 19–20 de 26',
    },
    examTraps: [
      {
        title: 'Dibujar toda la recta en f) o toda la circunferencia en e) ignorando el dominio de t',
        explanation:
          'El dominio del parámetro $t$ define exactamente qué porción de la curva cartesiana pertenece a la gráfica.',
        mistakeType: 'Omisión de Restricción Paramétrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Indiquen siempre en el gráfico paramétrico el punto inicial, el punto final (si el intervalo de $t$ es acotado) y una flecha con el sentido de recorrido creciente de $t$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-34',
        author: 'Julieta C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Si intercambio $\\cos t$ y $\\sen t$ en una circunferencia cambia la ecuación cartesiana?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No cambia la ecuación cartesiana ($x^2 + y^2 = r^2$), pero sí cambia el punto de partida ($t = 0$) y el sentido de recorrido (pasa de antihorario a horario).',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Recta $y=2x+7$; b) Parábola $y=2(x+1)^2+3$; c) Circunferencia $x^2+(y-2)^2=9$; d) Elipse $x^2/9+y^2/16=1$; e) Arco $t\\in[0; 3\\pi/2]$ de c); f) Semirrecta $y=2x+7$ con $x\\ge 0$.',
      katex:
        'a)\\,y=2x+7 \\; ; \\quad b)\\,y=2(x+1)^2+3 \\; ; \\quad c)\\,x^2+(y-2)^2=9 \\; ; \\quad d)\\,\\frac{x^2}{9}+\\frac{y^2}{16}=1',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 35: DERIVADA DE CURVAS PARAMÉTRICAS dy/dx = y'(t)/x'(t)
  // =========================================================================
  {
    id: 'am1-tp4-1-35',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 35,
    title: 'Problema 35: Derivada dy/dx de Curvas Dadas en Forma Paramétrica',
    shortTitle: 'Derivada paramétrica dy/dx = y\'(t)/x\'(t)',
    shortSummary:
      'Calcular f\'(x(t)) = y\'(t)/x\'(t) para cuatro pares de ecuaciones paramétricas (elipse, exponencial-parábola, logaritmo-raíz y segmento recto).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 35 (Práctica 4 - 1ª Parte)',
    difficulty: 'Básico',
    tags: ['Derivación Paramétrica', 'Regla de la Cadena'],
    statement: `Calcular la derivada de las funciones dadas en forma paramétrica:

a) $\\begin{cases} x = a\\sen t \\\\ y = b\\cos t \\end{cases}$   b) $\\begin{cases} x = e^t \\\\ y = 1 - t^2 \\end{cases}$

c) $\\begin{cases} x = \\ln t \\\\ y = \\sqrt{t} \\end{cases}$   d) $\\begin{cases} x = 1 + t^2 \\\\ y = 1 - t^2 \\end{cases}$`,
    initialData: [
      {
        label: 'Fórmula de derivación paramétrica',
        symbol: 'f\'(x(t)) = \\frac{dy}{dx}',
        value: '\\frac{y\'(t)}{x\'(t)} \\quad (x\'(t) \\ne 0)',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Surge de derivar $y(t) = f(x(t))$ respecto de $t$ por regla de la cadena ($y\'(t) = f\'(x(t)) \\cdot x\'(t)$) y dividir por $x\'(t) \\ne 0$.',
        mentionInStatement: 'forma paramétrica',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'parametric-polar',
      title: 'Inciso b): Curva Paramétrica x(t) = e^t, y(t) = 1 − t²',
      subtitle: 'La pendiente de la tangente en cada t vale dy/dx = −2t / e^t',
      xLabel: 'x = e^t',
      yLabel: 'y = 1 - t²',
      xRange: [0, 8],
      yRange: [-4, 2],
      parametricConfig: {
        kind: 'parametric',
        xExpr: 'exp(t)',
        yExpr: '1 - t*t',
        tRange: [-2, 2],
        initialT: 0.5,
        tLabel: 't',
        showTangent: true,
      },
      points: [{ x: 1, y: 1, label: 't=0: (1; 1), m=0', style: 'critical', color: '#34d399' }],
    },
    strategy: {
      phenomenon:
        'Cálculo de la pendiente $dy/dx$ sin necesidad de despejar $y(x)$ explícitamente, dividiendo las tasas de cambio $y\'(t)$ y $x\'(t)$ allí donde $x\'(t) \\ne 0$.',
      referenceSystem:
        'Cociente paramétrico $f\'(x(t)) = \\frac{y\'(t)}{x\'(t)}$ especificando las restricciones de parámetro ($x\'(t) \\ne 0$ y dominio de $x, y$).',
      roadmap:
        'Derivar $x\'(t)$ e $y\'(t)$ en cada inciso $\\to$ formar el cociente $y\'(t)/x\'(t)$ $\\to$ simplificar y anotar restricciones sobre $t$.',
    },
    glossary: [
      {
        symbol: 'x\'(t) \\ne 0',
        name: 'Condición de regularidad horizontal',
        description: 'Garantiza que x(t) sea localmente invertible y no haya tangente vertical.',
        value: 'x\'(t) \\ne 0',
        colorKey: 'force',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): x = a sen t, y = b cos t',
        questionPrompt: 'Calcular dy/dx para x = a sen t, y = b cos t.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Paramétrico',
            explanation:
              'Con $a \\ne 0$ y $\\cos t \\ne 0$, derivamos $x(t)$ e $y(t)$ respecto de $t$:',
            formulaKatex: 'x\'(t) = a\\cos t \\; ; \\quad y\'(t) = -b\\sen t \\implies f\'(x(t)) = \\frac{-b\\sen t}{a\\cos t}',
            resultKatex: 'f\'(x(t)) = -\\frac{b}{a}\\tg t \\quad (a\\cos t \\ne 0)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): x = e^t, y = 1 − t²',
        questionPrompt: 'Calcular dy/dx para x = e^t, y = 1 − t².',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Paramétrico',
            explanation:
              'Como $x\'(t) = e^t > 0$ para todo $t \\in \\R$:',
            formulaKatex: 'x\'(t) = e^t \\; ; \\quad y\'(t) = -2t \\implies f\'(x(t)) = \\frac{-2t}{e^t}',
            resultKatex: 'f\'(x(t)) = \\frac{-2t}{e^t} \\quad (t \\in \\R)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): x = ln t, y = √t',
        questionPrompt: 'Calcular dy/dx para x = ln t, y = √t.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Paramétrico en t > 0',
            explanation:
              'Para $t > 0$, tenemos $x\'(t) = \\frac{1}{t} > 0$ y $y\'(t) = \\frac{1}{2\\sqrt{t}}$:',
            formulaKatex: 'f\'(x(t)) = \\frac{\\frac{1}{2\\sqrt{t}}}{\\frac{1}{t}} = \\frac{t}{2\\sqrt{t}}',
            resultKatex: 'f\'(x(t)) = \\frac{\\sqrt{t}}{2} \\quad (t > 0)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): x = 1 + t², y = 1 − t²',
        questionPrompt: 'Calcular dy/dx para x = 1 + t², y = 1 − t².',
        steps: [
          {
            stepNumber: 1,
            title: 'Cociente Paramétrico para t ≠ 0',
            explanation:
              'Derivando ambas coordenadas respecto de $t$ (para $t \\ne 0$, donde $x\'(t) \\ne 0$):',
            formulaKatex: 'x\'(t) = 2t \\; ; \\quad y\'(t) = -2t \\implies f\'(x(t)) = \\frac{-2t}{2t}',
            resultKatex: 'f\'(x(t)) = -1 \\quad (t \\ne 0)',
            didacticNotes: [
              'Verificación cartesiana: sumando las dos ecuaciones resulta x + y = 2, es decir y = 2 − x (semirrecta con x ≥ 1 y pendiente constante −1).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Derivada de Función Definida Paramétricamente',
      formula: '\\frac{dy}{dx} = f\'(x(t)) = \\frac{y\'(t)}{x\'(t)} \\quad \\text{con } x\'(t) \\ne 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 20 de 26',
    },
    examTraps: [
      {
        title: 'Invertir el cociente escribiendo x\'(t) / y\'(t)',
        explanation:
          'La derivada $\\frac{dy}{dx}$ lleva siempre $y\'(t)$ en el numerador y $x\'(t)$ en el denominador.',
        mistakeType: 'Error de Fórmula Paramétrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso d), nunca simplifiquen $\\frac{-2t}{2t} = -1$ sin aclarar $t \\ne 0$: en $t = 0$ (punto $(1; 1)$) la curva paramétrica termina y $x\'(0) = y\'(0) = 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-35',
        author: 'Ignacio V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso c) podría despejar $t = e^x \\implies y = e^{x/2}$ y derivar?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, y sirve para verificar: $y\' = \\frac{1}{2}e^{x/2} = \\frac{1}{2}e^{\\frac{\\ln t}{2}} = \\frac{\\sqrt{t}}{2}$, idéntico a la fórmula paramétrica.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $-\\frac{b}{a}\\tg t$; b) $\\frac{-2t}{e^t}$; c) $\\frac{\\sqrt{t}}{2}$; d) $-1$ ($t \\ne 0$).',
      katex: 'a)\\,-\\frac{b}{a}\\tg t \\; ; \\quad b)\\,\\frac{-2t}{e^t} \\; ; \\quad c)\\,\\frac{\\sqrt{t}}{2} \\; ; \\quad d)\\,-1 \\; (t\\ne 0)',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 36: RECTAS TANGENTE Y NORMAL PARAMÉTRICAS Y RECONOCIMIENTO DE GRÁFICAS
  // =========================================================================
  {
    id: 'am1-tp4-1-36',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 36,
    title: 'Problema 36: Rectas Tangente y Normal en Curvas Paramétricas y Gráficas',
    shortTitle: 'Tangente/normal paramétrica y gráficas',
    shortSummary:
      'Hallar rectas tangente y normal en puntos dados de una parábola, elipse, cicloide (con punto cuspidal B=(0;0)) y astroide, y asociar cada curva a los 4 gráficos de la guía.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 36 (Práctica 4 - 1ª Parte)',
    difficulty: 'Avanzado',
    tags: ['Tangente y Normal', 'Paramétricas', 'Cicloide', 'Astroide'],
    statement: `Obtener las ecuaciones de las rectas tangente y normal a las curvas definidas en forma paramétrica, en los puntos indicados, cuando sea posible:

a) $\\begin{cases} x = 2 + t \\\\ y = 3t^2 \\end{cases}$ en $A = (1; 3)$

b) $\\begin{cases} x = 2\\cos t \\\\ y = 3\\sen t \\end{cases} \\; 0 \\le t \\le 2\\pi$ (elipse) en $A = (0; 3)$, $B = \\left(-\\sqrt{2}; \\frac{3\\sqrt{2}}{2}\\right)$

c) $\\begin{cases} x = a(t - \\sen t) \\\\ y = a(1 - \\cos t) \\end{cases} \\; -\\pi \\le t \\le 2\\pi$ (cicloide) en $A = \\left(a\\frac{\\pi - 2\\sqrt{2}}{4}; \\; a\\frac{2 - \\sqrt{2}}{2}\\right)$, $B = (0; 0)$

d) $\\begin{cases} x = \\cos^3 t \\\\ y = \\sen^3 t \\end{cases} \\; 0 \\le t \\le 2\\pi$ (astroide) en $A = \\left(x\\left(\\frac{\\pi}{4}\\right); y\\left(\\frac{\\pi}{4}\\right)\\right)$, $B = \\left(x\\left(\\frac{2\\pi}{3}\\right); y\\left(\\frac{2\\pi}{3}\\right)\\right)$

Reconozca la gráfica de cada una de las curvas anteriores y señale los puntos $A$ y $B$ elegidos para cada una y grafique las rectas tangentes en esos puntos.`,
    initialData: [
      {
        label: 'Pendiente tangente paramétrica',
        symbol: 'm_t(t_0)',
        value: '\\frac{y\'(t_0)}{x\'(t_0)} \\quad (x\'(t_0) \\ne 0)',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Primero se halla $t_0$ tal que $(x(t_0); y(t_0))$ coincida con el punto pedido; si $x\'(t_0) = y\'(t_0) = 0$ (como $B=(0;0)$ en la cicloide), hay que analizar el punto singular.',
        mentionInStatement: 'rectas tangente y normal',
      },
      {
        label: 'Pendiente normal perpendicular',
        symbol: 'm_n',
        value: '-\\frac{1}{m_t} \\quad (m_t \\ne 0)',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Si $m_t = 0$ (tangente horizontal $y = y_0$), la normal es vertical $x = x_0$.',
        mentionInStatement: 'normal',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'parametric-polar',
      title: 'Inciso d): Astroide x = cos³(t), y = sen³(t) y Tangente en A y B',
      subtitle: 'Curva estrellada en [−1; 1] × [−1; 1] con 4 cúspides en los ejes',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.3, 1.3],
      yRange: [-1.3, 1.3],
      parametricConfig: {
        kind: 'parametric',
        xExpr: 'pow(cos(t), 3)',
        yExpr: 'pow(sin(t), 3)',
        tRange: [0, 2 * Math.PI],
        initialT: (2 * Math.PI) / 3,
        tLabel: 't (rad)',
        showTangent: true,
      },
      points: [
        { x: Math.sqrt(2) / 4, y: Math.sqrt(2) / 4, label: 'A (t=π/4)', style: 'closed', color: '#38bdf8' },
        { x: -1 / 8, y: (3 * Math.sqrt(3)) / 8, label: 'B (t=2π/3)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Determinación de rectas tangente y normal en curvas paramétricas (incluyendo el caso límite de tangente horizontal en la elipse y el punto cuspidal de la cicloide) y asociación visual con sus gráficas.',
      referenceSystem:
        'Rectas $y_t = m_t(x - x_0) + y_0$ y $y_n = -\\frac{1}{m_t}(x - x_0) + y_0$ usando el parámetro $t_0$ correspondiente a cada punto.',
      roadmap:
        'Hallar $t_0$ y $m_t, m_n$ en a), b), c) y d) $\\to$ analizar el punto cuspidal $B = (0; 0)$ de la cicloide $\\to$ identificar el orden exacto de los 4 gráficos impresos en la guía.',
    },
    glossary: [
      {
        symbol: 'B = (0; 0)',
        name: 'Punto cuspidal de la cicloide',
        description: 'En t = 0 se anulan x\'(0) y y\'(0); la curva forma un pico vertical.',
        value: 'x\'(0) = y\'(0) = 0',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Parábola x = 2 + t, y = 3t² en A = (1; 3)',
        questionPrompt: 'Hallar tangente y normal en A = (1; 3) e identificar su gráfica.',
        steps: [
          {
            stepNumber: 1,
            title: 'Parámetro t₀ = −1, Pendientes y Rectas',
            explanation:
              'Igualamos $2 + t = 1 \\implies t_0 = -1$ (verificando $y(-1) = 3(-1)^2 = 3$). Derivamos $x\'(t) = 1$, $y\'(t) = 6t$:',
            formulaKatex:
              'm_t = \\frac{y\'(-1)}{x\'(-1)} = \\frac{6(-1)}{1} = -6 \\quad ; \\quad m_n = -\\frac{1}{-6} = \\frac{1}{6}',
            substitutionKatex:
              'y_t = -6(x - 1) + 3 = -6x + 9 \\quad ; \\quad y_n = \\frac{1}{6}(x - 1) + 3 = \\frac{1}{6}x + \\frac{17}{6}',
            resultKatex: 'y_t = -6x + 9 \\quad ; \\quad y_n = \\frac{1}{6}x + \\frac{17}{6} \\quad (\\text{cuarta gráfica: abajo derecha})',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Elipse x = 2 cos t, y = 3 sen t en A y B',
        questionPrompt: 'Hallar tangente y normal en A = (0; 3) y B = (−√2; 3√2/2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis en A = (0; 3) (t = π/2)',
            explanation:
              'De $2\\cos t = 0$ y $3\\sen t = 3$ en $[0; 2\\pi]$ obtenemos $t_A = \\frac{\\pi}{2}$. Con $x\'(t) = -2\\sen t$ y $y\'(t) = 3\\cos t$:',
            formulaKatex: 'x\'(\\pi/2) = -2 \\ne 0 \\; ; \\quad y\'(\\pi/2) = 0 \\implies m_t = 0',
            resultKatex: 'y_t = 3 \\; (\\text{tangente horizontal}) \\quad ; \\quad x_n = 0 \\; (\\text{normal vertical})',
          },
          {
            stepNumber: 2,
            title: 'Análisis en B = (−√2; 3√2/2) (t = 3π/4)',
            explanation:
              'De $\\cos t = -\\frac{\\sqrt{2}}{2}$ y $\\sen t = \\frac{\\sqrt{2}}{2}$ resulta $t_B = \\frac{3\\pi}{4}$. Evaluamos derivadas y rectas:',
            formulaKatex:
              'm_t = \\frac{3\\cos(3\\pi/4)}{-2\\sen(3\\pi/4)} = \\frac{-3\\sqrt{2}/2}{-\\sqrt{2}} = \\frac{3}{2} \\quad ; \\quad m_n = -\\frac{2}{3}',
            substitutionKatex:
              'y_t = \\frac{3}{2}(x + \\sqrt{2}) + \\frac{3\\sqrt{2}}{2} = \\frac{3}{2}x + 3\\sqrt{2} \\; ; \\quad y_n = -\\frac{2}{3}(x + \\sqrt{2}) + \\frac{3\\sqrt{2}}{2} = -\\frac{2}{3}x + \\frac{5\\sqrt{2}}{6}',
            resultKatex: 'y_t = \\frac{3}{2}x + 3\\sqrt{2} \\quad ; \\quad y_n = -\\frac{2}{3}x + \\frac{5\\sqrt{2}}{6} \\quad (\\text{segunda gráfica: arriba derecha})',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Cicloide en A y Punto Cuspidal B = (0; 0)',
        questionPrompt: 'Hallar tangente y normal de la cicloide en A y analizar B = (0; 0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Tangente y Normal en A (t = π/4)',
            explanation:
              'Igualando $y(t) = a(1 - \\cos t) = a\\frac{2 - \\sqrt{2}}{2} = a\\left(1 - \\frac{\\sqrt{2}}{2}\\right)$ y verificando $x(\\pi/4) = a\\left(\\frac{\\pi}{4} - \\frac{\\sqrt{2}}{2}\\right) = a\\frac{\\pi - 2\\sqrt{2}}{4}$, corresponde $t_A = \\frac{\\pi}{4}$. Derivando $x\'(t) = a(1 - \\cos t)$ y $y\'(t) = a\\sen t$ ($a > 0$):',
            formulaKatex:
              'm_t = \\frac{a\\sen(\\pi/4)}{a(1 - \\cos(\\pi/4))} = \\frac{\\frac{\\sqrt{2}}{2}}{\\frac{2 - \\sqrt{2}}{2}} = \\frac{\\sqrt{2}}{2 - \\sqrt{2}} = \\sqrt{2} + 1 \\quad ; \\quad m_n = -\\frac{2 - \\sqrt{2}}{\\sqrt{2}} = 1 - \\sqrt{2}',
            substitutionKatex:
              'y_t = \\frac{\\sqrt{2}}{2 - \\sqrt{2}}\\left(x - a\\frac{\\pi - 2\\sqrt{2}}{4}\\right) + a\\frac{2 - \\sqrt{2}}{2} \\; ; \\quad y_n = -\\frac{2 - \\sqrt{2}}{\\sqrt{2}}\\left(x - a\\frac{\\pi - 2\\sqrt{2}}{4}\\right) + a\\frac{2 - \\sqrt{2}}{2}',
            resultKatex: 'm_t = \\sqrt{2} + 1 \\; , \\quad m_n = 1 - \\sqrt{2}',
            didacticNotes: [
              'Nota sobre la guía impresa: en la respuesta de y_n de la guía se omitió tipográficamente el signo menos delante de (2 − √2)/√2; la normal a una recta de pendiente positiva m_t = √2 + 1 tiene pendiente negativa m_n = −(2 − √2)/√2 = 1 − √2.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Análisis del Punto Cuspidal B = (0; 0) (t = 0)',
            explanation:
              'En $B = (0; 0)$ corresponde $t_B = 0$. Pero $x\'(0) = a(1 - 1) = 0$ y $y\'(0) = a\\sen 0 = 0$: es un punto no regular (cuspidal) de la cicloide donde no se puede aplicar $y\'(0)/x\'(0)$ (y $\\lim_{t\\to 0^\\pm} \\frac{\\sen t}{1 - \\cos t} = \\pm\\infty$, formando un pico con tangente vertical $x = 0$). Corresponde a la 1ª gráfica (arriba izquierda, con $a = 2$).',
            formulaKatex: 'x\'(0) = 0 \\; \\land \\; y\'(0) = 0 \\implies \\text{punto cuspidal (no es derivable como } y = f(x)\\text{)}',
            resultKatex: '\\text{En } B=(0;0) \\text{ no es posible mediante la fórmula } y\'(t)/x\'(t) \\; (\\text{primera gráfica con } a=2)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Astroide x = cos³ t, y = sen³ t en A y B, y Orden de Gráficas',
        questionPrompt: 'Hallar tangente y normal del astroide en t = π/4 y t = 2π/3 e identificar las 4 gráficas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivada General y Rectas en A (t = π/4)',
            explanation:
              'Para $\\sen t \\ne 0$ y $\\cos t \\ne 0$: $x\'(t) = -3\\cos^2 t\\sen t$ y $y\'(t) = 3\\sen^2 t\\cos t$, luego $\\frac{dy}{dx} = -\\tg t$. En $A$ ($t = \\frac{\\pi}{4}$): $x_A = y_A = \\left(\\frac{\\sqrt{2}}{2}\\right)^3 = \\frac{\\sqrt{2}}{4}$, $m_t = -\\tg(\\pi/4) = -1$ y $m_n = 1$:',
            formulaKatex:
              'y_t = -\\left(x - \\frac{\\sqrt{2}}{4}\\right) + \\frac{\\sqrt{2}}{4} = -x + \\frac{\\sqrt{2}}{2} \\quad ; \\quad y_n = 1\\left(x - \\frac{\\sqrt{2}}{4}\\right) + \\frac{\\sqrt{2}}{4} = x',
            resultKatex: 'A = \\left(\\frac{\\sqrt{2}}{4}; \\frac{\\sqrt{2}}{4}\\right): \\; y_t = -x + \\frac{\\sqrt{2}}{2}, \\; y_n = x',
          },
          {
            stepNumber: 2,
            title: 'Rectas en B (t = 2π/3) y Reconocimiento de las 4 Gráficas',
            explanation:
              'En $B$ ($t = \\frac{2\\pi}{3}$): $\\cos(2\\pi/3) = -\\frac{1}{2}$ y $\\sen(2\\pi/3) = \\frac{\\sqrt{3}}{2}$, luego $B = \\left(-\\frac{1}{8}; \\; \\frac{3\\sqrt{3}}{8}\\right)$. Las pendientes son $m_t = -\\tg(2\\pi/3) = \\sqrt{3}$ y $m_n = -\\frac{1}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}$:',
            formulaKatex:
              'y_t = \\sqrt{3}\\left(x + \\frac{1}{8}\\right) + \\frac{3\\sqrt{3}}{8} = \\sqrt{3}x + \\frac{\\sqrt{3}}{2} \\; ; \\quad y_n = -\\frac{\\sqrt{3}}{3}\\left(x + \\frac{1}{8}\\right) + \\frac{3\\sqrt{3}}{8} = -\\frac{\\sqrt{3}}{3}x + \\frac{\\sqrt{3}}{3}',
            resultKatex:
              '\\text{Orden en el cuadro: primera (arriba-izq.) } c) \\; (a=2); \\; \\text{segunda (arriba-der.) } b); \\; \\text{tercera (abajo-izq.) } d); \\; \\text{cuarta (abajo-der.) } a)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rectas Tangente y Normal Paramétricas',
      formula: 'y_t = \\frac{y\'(t_0)}{x\'(t_0)}(x - x(t_0)) + y(t_0) \\quad ; \\quad y_n = -\\frac{x\'(t_0)}{y\'(t_0)}(x - x(t_0)) + y(t_0)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Páginas 13 y 20 de 26',
    },
    examTraps: [
      {
        title: 'Intentar dividir y\'(0)/x\'(0) en el punto cuspidal de la cicloide',
        explanation:
          'Cuando tanto $x\'(t_0)$ como $y\'(t_0)$ valen $0$, la curva tiene un punto singular (cuspidal en la cicloide y en los vértices del astroide) donde $y$ no es función derivable de $x$.',
        mistakeType: 'Error en Punto Singular',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para reconocer rápido las 4 gráficas de la guía: miren los rangos de $x$ e $y$. La cicloide con $a=2$ alcanza altura máxima $2a=4$ y tiene arcos repetidos; la elipse está en $[-2; 2] \\times [-3; 3]$; el astroide en $[-1; 1] \\times [-1; 1]$; y la parábola tiene vértice en $(2; 0)$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-36',
        author: 'Paula N. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso b) punto $A=(0;3)$, por qué la normal se escribe $x_n = 0$?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque la tangente en $(0; 3)$ es horizontal ($m_t = 0$, ecuación $y = 3$), y toda recta perpendicular a una horizontal es una recta vertical de ecuación $x = x_0 = 0$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $y_t=-6x+9, y_n=\\frac{1}{6}x+\\frac{17}{6}$; b) $A: y_t=3, x_n=0$ y $B: y_t=\\frac{3}{2}x+3\\sqrt{2}, y_n=-\\frac{2}{3}x+\\frac{5\\sqrt{2}}{6}$; c) $A: m_t=\\sqrt{2}+1, m_n=1-\\sqrt{2}$, $B$: no es posible; d) $A: y_t=-x+\\frac{\\sqrt{2}}{2}, y_n=x$ y $B: y_t=\\sqrt{3}x+\\frac{\\sqrt{3}}{2}, y_n=-\\frac{\\sqrt{3}}{3}x+\\frac{\\sqrt{3}}{3}$. Orden gráficas: c, b, d, a.',
      katex:
        'a)\\,y_t=-6x+9 \\; ; \\quad b)\\,A: y_t=3,x_n=0 \\; ; \\quad d)\\,B: y_n=-\\frac{\\sqrt{3}}{3}x+\\frac{\\sqrt{3}}{3} \\; ; \\quad \\text{Gráficas: c, b, d, a}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 37: DERIVACIÓN IMPLÍCITA (3 INCISOS a, b, c)
  // =========================================================================
  {
    id: 'am1-tp4-1-37',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 37,
    title: 'Problema 37: Derivación de Funciones Definidas Implícitamente',
    shortTitle: 'Derivación implícita (3 incisos)',
    shortSummary:
      'Calcular y\' = dy/dx mediante derivación implícita término a término respecto de x para x² + 2cos(xy) = 6, y = (x − y)² y x − y = sen(xy).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 37 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Derivación Implícita', 'Regla de la Cadena', 'Producto xy'],
    statement: `Hallar la derivada de las siguientes funciones definidas implícitamente:

a) $x^2 + 2\\cos(xy) = 6$   b) $y = (x - y)^2$   c) $x - y = \\sen(xy)$`,
    initialData: [
      {
        label: 'Regla del producto en xy',
        symbol: '(x \\cdot y(x))\'',
        value: 'y + x\\,y\'',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Al considerar $y = y(x)$ como función diferenciable de $x$, toda aparición de $x y$ dentro de $\\cos(xy)$ o $\\sen(xy)$ se deriva con la regla del producto.',
        mentionInStatement: '\\cos(xy)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Inciso b): Rama Inferior y = (2x + 1 − √(4x + 1))/2 de y = (x − y)²',
      subtitle: 'Curva y = (x − y)² es una parábola rotada 45° con pendiente y\' = 2(x−y)/(1+2x−2y)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.24, 4],
      yRange: [-0.5, 4],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: '4*x + 1 >= 0 ? (2*x + 1 - sqrt(4*x + 1))/2 : NaN',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [{ x: 0, y: 0, label: '(0; 0), y\'=0', style: 'closed', color: '#38bdf8' }],
    },
    strategy: {
      phenomenon:
        'Obtención de $y\' = dy/dx$ en ecuaciones $F(x, y) = 0$ donde $y$ no está despejada explícitamente, derivando ambos miembros respecto de $x$ y tratando a $y = y(x)$ mediante la regla de la cadena.',
      referenceSystem:
        'Derivación respecto de $x$ seguida de agrupación algebraica de todos los términos con factor $y\'$ y despeje cuando su coeficiente es no nulo.',
      roadmap:
        'Derivar término a término respecto de $x$ en a), b) y c) $\\to$ aplicar producto $(xy)\' = y + xy\'$ $\\to$ agrupar términos con $y\'$ y despejar.',
    },
    glossary: [
      {
        symbol: 'y\' = \\frac{dy}{dx}',
        name: 'Derivada implícita',
        description: 'Expresión de la pendiente en función de (x; y) sobre la curva.',
        value: '\\text{Cociente en } x, y',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): x² + 2 cos(xy) = 6',
        questionPrompt: 'Hallar y\' implícitamente de x² + 2 cos(xy) = 6.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación Término a Término y Despeje de y\'',
            explanation:
              'Derivamos ambos miembros respecto de $x$ recordando que $(6)\' = 0$ y $(xy)\' = y + xy\'$:',
            formulaKatex: '2x - 2\\sen(xy)\\cdot (y + x\\,y\') = 0 \\implies x - y\\sen(xy) - x\\sen(xy)\\,y\' = 0',
            substitutionKatex: 'x\\sen(xy)\\,y\' = x - y\\sen(xy)',
            resultKatex: 'y\' = \\frac{x - y\\sen(xy)}{x\\sen(xy)} \\quad (x\\sen(xy) \\ne 0)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): y = (x − y)²',
        questionPrompt: 'Hallar y\' implícitamente de y = (x − y)².',
        steps: [
          {
            stepNumber: 1,
            title: 'Cadena en (x − y)² y Despeje de y\'',
            explanation:
              'Derivamos ambos miembros respecto de $x$, aplicando regla de la cadena en $(x - y)^2$:',
            formulaKatex: 'y\' = 2(x - y)(1 - y\') = 2(x - y) - 2(x - y)y\'',
            substitutionKatex: 'y\'\\,[1 + 2(x - y)] = 2(x - y)',
            resultKatex: 'y\' = \\frac{2(x - y)}{1 + 2x - 2y} \\quad (1 + 2x - 2y \\ne 0)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): x − y = sen(xy)',
        questionPrompt: 'Hallar y\' implícitamente de x − y = sen(xy).',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación y Despeje de y\'',
            explanation:
              'Derivamos ambos miembros respecto de $x$:',
            formulaKatex: '1 - y\' = \\cos(xy)\\cdot (y + x\\,y\') = y\\cos(xy) + x\\cos(xy)\\,y\'',
            substitutionKatex: '1 - y\\cos(xy) = y\'\\,[1 + x\\cos(xy)]',
            resultKatex: 'y\' = \\frac{1 - y\\cos(xy)}{1 + x\\cos(xy)} \\quad (1 + x\\cos(xy) \\ne 0)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Procedimiento de Derivación Implícita',
      formula: '\\frac{d}{dx}[F(x, y(x))] = 0 \\implies \\text{agrupar } y\' \\text{ y despejar } y\' = \\frac{N(x,y)}{D(x,y)}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 17 de 26',
    },
    examTraps: [
      {
        title: 'Tratar y como constante al derivar el término xy o (x − y)²',
        explanation:
          'Al derivar respecto de $x$, $y$ es función de $x$: $(xy)\' = y + xy\'$ (no $y$) y $(x - y)\' = 1 - y\'$ (no $1$).',
        mistakeType: 'Olvido de Regla de la Cadena',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Indiquen siempre la condición de denominador no nulo al despejar $y\'$: en los puntos donde el denominador se anula la curva suele tener recta tangente vertical.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-37',
        author: 'Mateo B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso a) se puede dejar el $2$ multiplicando arriba y abajo o conviene simplificarlo?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Siempre conviene simplificar el factor común $2$ en toda la ecuación antes de despejar $y\'$, quedando $\\frac{x - y\\sen(xy)}{x\\sen(xy)}$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $y\' = \\frac{x - y\\sen(xy)}{x\\sen(xy)}$; b) $y\' = \\frac{2(x - y)}{1 + 2x - 2y}$; c) $y\' = \\frac{1 - y\\cos(xy)}{1 + x\\cos(xy)}$.',
      katex:
        'a)\\,y\'=\\frac{x-y\\sen(xy)}{x\\sen(xy)} \\; ; \\quad b)\\,y\'=\\frac{2(x-y)}{1+2x-2y} \\; ; \\quad c)\\,y\'=\\frac{1-y\\cos(xy)}{1+x\\cos(xy)}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 38: RECTAS TANGENTE Y NORMAL IMPLÍCITAS EN (1, 2)
  // =========================================================================
  {
    id: 'am1-tp4-1-38',
    unitId: 'am1-tp4-1',
    subjectId: 'am1',
    number: 38,
    title: 'Problema 38: Rectas Tangente y Normal Implícitas en (1; 2)',
    shortTitle: 'Tangente y normal implícitas en (1; 2)',
    shortSummary:
      'Derivar implícitamente y x⁴ + x³ y² − 3x = 3, evaluar y\'(1) = −17/5 en el punto (1; 2) y escribir las ecuaciones de las rectas tangente y normal.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 38 (Práctica 4 - 1ª Parte)',
    difficulty: 'Intermedio',
    tags: ['Recta Tangente', 'Recta Normal', 'Derivación Implícita'],
    statement: `Hallar la ecuación de las rectas tangente y normal al gráfico de la función $f(x)$ en el punto $(1, 2)$, si $f(x)$ está definida implícitamente por la ecuación:

$$y x^4 + x^3 y^2 - 3x = 3$$`,
    initialData: [
      {
        label: 'Punto de tangencia',
        symbol: 'P_0',
        value: '(1; 2)',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Verificamos pertenencia a la curva: $2(1)^4 + (1)^3(2)^2 - 3(1) = 2 + 4 - 3 = 3$.',
        mentionInStatement: '(1, 2)',
      },
      {
        label: 'Ecuación implícita',
        symbol: 'F(x, y) = 0',
        value: 'y x^4 + x^3 y^2 - 3x = 3',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Al derivar término a término respecto de $x$ y evaluar inmediatamente en $(1; 2)$, obtenemos $m_t = y\'(1)$ con aritmética simple.',
        mentionInStatement: 'yx^4 + x^3 y^2 - 3x = 3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Rama Local y = (−x⁴ + √(x⁸ + 4x³(3x+3)))/(2x³) y Tangente en (1; 2)',
      subtitle: 'Pendiente tangente m_t = −17/5 = −3,4; recta normal m_n = 5/17',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.3, 2],
      yRange: [0, 4.5],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: 'x > 0 ? (-pow(x, 4) + sqrt(pow(x, 8) + 4*pow(x, 3)*(3*x + 3))) / (2*pow(x, 3)) : NaN',
        showSecant: false,
        showDerivativeCurve: false,
      },
      curves: [
        {
          id: 'curva-imp',
          label: 'f(x) implícita (rama y > 0)',
          expr: 'x > 0 ? (-pow(x, 4) + sqrt(pow(x, 8) + 4*pow(x, 3)*(3*x + 3))) / (2*pow(x, 3)) : NaN',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'normal-38',
          label: 'Normal: y = (5/17)x + 29/17',
          expr: '(5/17)*x + 29/17',
          color: '#34d399',
          dashed: true,
          lineWidth: 1.9,
        },
      ],
      points: [{ x: 1, y: 2, label: 'P(1; 2), m_t = -17/5', style: 'closed', color: '#fbbf24' }],
    },
    strategy: {
      phenomenon:
        'Cálculo de recta tangente y normal en un punto específico de una curva implícita evaluando $(x; y) = (1; 2)$ directamente tras derivar para evitar despejes algebraicos pesados.',
      referenceSystem:
        'Plano cartesiano $(x; y)$ en torno al punto $P_0 = (1; 2)$ con $m_t = f\'(1)$ y $m_n = -1/f\'(1)$.',
      roadmap:
        'Comprobar que $(1; 2)$ satisface la ecuación $\\to$ derivar implícitamente respecto de $x$ $\\to$ reemplazar $x = 1, y = 2$ para despejar $y\'(1)$ $\\to$ escribir rectas tangente y normal.',
    },
    glossary: [
      {
        symbol: 'm_t = f\'(1)',
        name: 'Pendiente tangente en (1; 2)',
        description: 'Valor de dy/dx evaluado en x = 1, y = 2.',
        value: '-\\frac{17}{5}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'm_n',
        name: 'Pendiente normal en (1; 2)',
        description: 'Opuesta e inversa de m_t.',
        value: '\\frac{5}{17}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Verificación del Punto y Derivación Implícita',
        explanation:
          'Primero verificamos que $(1; 2)$ pertenece a la curva: $2\\cdot 1^4 + 1^3\\cdot 2^2 - 3\\cdot 1 = 2 + 4 - 3 = 3$. Luego derivamos término a término respecto de $x$ usando la regla del producto en $yx^4$ y en $x^3 y^2$:',
        formulaKatex:
          '(y\' x^4 + 4x^3 y) + (3x^2 y^2 + 2x^3 y\\,y\') - 3 = 0',
        resultKatex: 'y\'(x^4 + 2x^3 y) + 4x^3 y + 3x^2 y^2 - 3 = 0',
      },
      {
        stepNumber: 2,
        title: 'Evaluación Directa en (x; y) = (1; 2)',
        explanation:
          'Reemplazamos $x = 1$ e $y = 2 = f(1)$ para despejar la pendiente $m_t = f\'(1)$:',
        formulaKatex: 'y\'(1)\\,(1^4 + 2\\cdot 1^3\\cdot 2) + 4\\cdot 1^3\\cdot 2 + 3\\cdot 1^2\\cdot 2^2 - 3 = 0',
        substitutionKatex: '5\\,y\'(1) + 8 + 12 - 3 = 0 \\implies 5\\,y\'(1) + 17 = 0',
        resultKatex: 'm_t = f\'(1) = -\\frac{17}{5}',
      },
      {
        stepNumber: 3,
        title: 'Ecuaciones de las Rectas Tangente y Normal',
        explanation:
          'Con $m_t = -\\frac{17}{5}$ y $m_n = -\\frac{1}{m_t} = \\frac{5}{17}$ pasando por $(1; 2)$:',
        formulaKatex:
          '\\begin{aligned} y_t &= -\\frac{17}{5}(x - 1) + 2 = -\\frac{17}{5}x + \\frac{17}{5} + \\frac{10}{5} \\\\ y_n &= \\frac{5}{17}(x - 1) + 2 = \\frac{5}{17}x - \\frac{5}{17} + \\frac{34}{17} \\end{aligned}',
        resultKatex: 'y_t = -\\frac{17}{5}x + \\frac{27}{5} \\quad ; \\quad y_n = \\frac{5}{17}x + \\frac{29}{17}',
        keyTakeaway:
          'Cuando solo piden la pendiente numérica en un punto (x₀; y₀), sustituir x₀ e y₀ justo después de derivar ahorra tiempo y evita errores algebraicos.',
      },
    ],
    referenceFormula: {
      title: 'Rectas Tangente y Normal Implícitas',
      formula: 'y_t = y\'(x_0)(x - x_0) + y_0 \\quad ; \\quad y_n = -\\frac{1}{y\'(x_0)}(x - x_0) + y_0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 18 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar el factor y\' al derivar y² en x³ y²',
        explanation:
          'Por regla de la cadena, $(y^2)\' = 2y \\cdot y\'$. Omitir $y\'$ allí elimina uno de los términos de la pendiente y da un valor erróneo.',
        mistakeType: 'Error de Derivación Implícita',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Comprueben siempre al final que ambas rectas pasen por el punto dato: en $x = 1$, $y_t(1) = -17/5 + 27/5 = 10/5 = 2$ y $y_n(1) = 5/17 + 29/17 = 34/17 = 2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp4-38',
        author: 'Santiago P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Hace falta despejar $y\'$ en forma simbólica antes de reemplazar $(1; 2)$?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No es obligatorio: reemplazar $x = 1$ e $y = 2$ inmediatamente después de derivar es completamente válido y mucho más rápido en un parcial.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Recta tangente: $y = -\\frac{17}{5}x + \\frac{27}{5}$; recta normal: $y = \\frac{5}{17}x + \\frac{29}{17}$.',
      katex: 'y_t = -\\frac{17}{5}x + \\frac{27}{5} \\quad ; \\quad y_n = \\frac{5}{17}x + \\frac{29}{17}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
