import { Exercise } from '@/types/exercise';

export const MOA_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: CINEMÁTICA DEL MAS A PARTIR DE x(t) EN FORMA COSENO
  // =========================================================================
  {
    id: 'moa-01',
    unitId: 'moa',
    number: 1,
    title: 'Problema 1: Ecuación Horaria Cosenoidal en M.A.S.',
    shortTitle: 'Ecuación horaria cosenoidal en MAS',
    shortSummary: 'Dada la ley horaria x(t) = 5 cos(100t + 2,1) cm, determinar amplitud, período, posición inicial y ecuaciones de velocidad y aceleración.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['M.A.S.', 'Ecuación Horaria', 'Velocidad', 'Aceleración'],
    statement: `Una partícula describe un movimiento armónico simple según la función horaria $x(t) = 5\\cos(100\\,t\\text{ s}^{-1} + 2{,}1)\\text{ cm}$. a) Determinar la amplitud, el período y la posición inicial. b) Escribir las ecuaciones horarias de la velocidad y la aceleración expresadas en unidades del Sistema Internacional.`,
    initialData: [
      {
        label: 'Amplitud de oscilación',
        symbol: 'A',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Coeficiente que multiplica a la función coseno; equivale a 0,05 m en unidades SI.',
        mentionInStatement: '5',
      },
      {
        label: 'Frecuencia angular',
        symbol: '\\omega',
        value: '100',
        unit: 's⁻¹',
        colorKey: 'time',
        whyThisData: 'Coeficiente temporal dentro del argumento trigonométrico; determina el período T = 2π/ω.',
        mentionInStatement: '100\\,t\\text{ s}^{-1}',
      },
      {
        label: 'Fase inicial',
        symbol: '\\theta',
        value: '2,1',
        unit: 'rad',
        colorKey: 'optics',
        whyThisData: 'Ángulo en radianes en t = 0 s que fija la posición inicial x₀ = A cos(θ).',
        mentionInStatement: '2{,}1',
      },
    ],
    simulation: {
      type: 'moa-cos-kinematics',
      amplitudeCm: 5,
      omegaRadS: 100,
      phaseRad: 2.1,
    },
    strategy: {
      phenomenon: 'Movimiento armónico simple ya expresado en la forma cosenoidal canónica $x(t) = A\\cos(\\omega t + \\theta)$ (Resumen p. 34); derivando respecto de $t$ obtenemos $v(t)$ y $a(t)$.',
      referenceSystem: 'Eje $x$ unidimensional con $x = 0$ en el equilibrio, fases medidas en radianes ($\\theta = 2{,}1\\text{ rad}$) y amplitudes pasadas a metros ($0{,}05\\text{ m}$) para expresar $v$ y $a$ en el SI.',
      roadmap: 'Leer $A$, $\\omega$ y $\\theta$ → Calcular $T = 2\\pi/\\omega$ y $x_0 = A\\cos\\theta$ → Derivar $v(t)$ y $a(t)$ en $\\text{m/s}$ y $\\text{m/s}^2$.',
    },
    glossary: [
      {
        symbol: 'A',
        name: 'Amplitud',
        description: 'Desplazamiento máximo respecto de la posición de equilibrio.',
        value: '5 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
      {
        symbol: 'T',
        name: 'Período',
        description: 'Tiempo requerido para completar una oscilación íntegra.',
        value: '0,0628 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x_0',
        name: 'Posición inicial',
        description: 'Elongación del oscilador evaluada en t = 0 s.',
        value: '-2,52 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_{\\max}',
        name: 'Amplitud de velocidad',
        description: 'Módulo máximo de velocidad v_max = ω·A al pasar por el equilibrio.',
        value: '5 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Amplitud, Período y Posición Inicial',
        questionPrompt: 'Determinar $A$, $T$ y $x_0$ por identificación con la forma canónica.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificación de Parámetros en la Ecuación Canónica',
            explanation:
              'Contrastamos la expresión dada con la ecuación horaria oficial $x(t) = A\\cos(\\omega t + \\theta)$ para extraer directamente amplitud, pulsación angular y fase inicial:',
            formulaKatex: 'x(t) = A\\cos(\\omega t + \\theta) \\quad ; \\quad T = \\frac{2\\pi}{\\omega}',
            substitutionKatex: 'A = 5\\text{ cm} \\quad ; \\quad \\omega = 100\\text{ s}^{-1} \\implies T = \\frac{2\\pi}{100\\text{ s}^{-1}}',
            resultKatex: 'A = 5\\text{ cm} \\quad ; \\quad T \\approx 0{,}0628\\text{ s}',
            didacticNotes: [
              'Con $\\pi \\approx 3{,}14$ se obtiene $T = 0{,}0628\\text{ s}$ (exacto $0{,}06283\\text{ s}$).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Evaluación de la Posición Inicial (t = 0)',
            explanation:
              'Sustituimos $t = 0\\text{ s}$ en la ley de posición recordando que la calculadora debe estar en modo radianes:',
            formulaKatex: 'x_0 = x(0) = A\\cos(\\theta)',
            substitutionKatex: 'x_0 = 5\\text{ cm} \\cdot \\cos(2{,}1\\text{ rad})',
            resultKatex: 'x_0 \\approx -2{,}52\\text{ cm}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Ecuaciones Horarias de Velocidad y Aceleración en SI',
        questionPrompt: 'Derivar $v(t)$ y $a(t)$ expresando las amplitudes en $\\text{m/s}$ y $\\text{m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Amplitud y Derivación de Velocidad y Aceleración',
            explanation:
              'Pasamos $A = 5\\text{ cm} = 0{,}05\\text{ m}$ y aplicamos las derivadas temporales canónicas del M.A.S.:',
            formulaKatex: 'v(t) = -A\\omega\\sin(\\omega t + \\theta) \\quad ; \\quad a(t) = -A\\omega^2\\cos(\\omega t + \\theta)',
            substitutionKatex: 'A\\omega = 0{,}05\\cdot 100 = 5\\text{ m/s} \\quad ; \\quad A\\omega^2 = 0{,}05\\cdot 100^2 = 5\\cdot 10^2\\text{ m/s}^2',
            resultKatex: 'v(t) = -5\\text{ m/s}\\,\\sin(100\\,t\\text{ s}^{-1} + 2{,}1) \\quad ; \\quad a(t) = -5\\cdot 10^2\\text{ m/s}^2\\,\\cos(100\\,t\\text{ s}^{-1} + 2{,}1)',
            keyTakeaway: 'La aceleración es proporcional y opuesta al desplazamiento: $a(t) = -\\omega^2 x(t)$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cinemática del Movimiento Oscilatorio Armónico',
      formula: 'x(t) = A\\cos(\\omega t + \\theta) \\quad ; \\quad v(t) = -A\\omega\\sin(\\omega t + \\theta) \\quad ; \\quad a(t) = -A\\omega^2\\cos(\\omega t + \\theta)',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Ecuaciones horarias del M.A.S. (pp. 34–35)',
    },
    examTraps: [
      {
        title: 'Calcular cos(2,1) en modo grados (DEG) en vez de radianes (RAD)',
        explanation:
          'La fase $\\theta = 2{,}1$ carece de símbolo de grado sexagesimal, por lo que está en radianes. En DEG daría $+4{,}997\\text{ cm}$ en lugar de $-2{,}52\\text{ cm}$.',
        mistakeType: 'Modo Angular Erróneo',
      },
      {
        title: 'Omitir el pasaje de cm a m al informar v(t) y a(t) en SI',
        explanation:
          'Si se multiplica $5\\text{ cm}$ por $100$ y $100^2$ sin convertir a metros se obtienen $500\\text{ cm/s}$ y $5\\cdot 10^4\\text{ cm/s}^2$, que no están en $\\text{m/s}$ ni $\\text{m/s}^2$.',
        mistakeType: 'Inconsistencia de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pongan siempre la calculadora en RAD cuando evalúen fases numéricas como $2{,}1$ y conviertan $A$ a metros antes de escribir $v(t)$ y $a(t)$ en el Sistema Internacional.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-01',
        author: 'Lucía P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En el resumen oficial la ecuación usa cos y no sen; influye en el cálculo de x₀?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Aquí el propio enunciado ya define $x(t)$ con $\\cos(\\dots)$, coincidiendo directamente con la convención estándar del resumen UTN FRBA.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $A = 5\\text{ cm}$; $T = 0{,}0628\\text{ s}$; $x_0 = -2{,}52\\text{ cm}$ · b) $v(t) = -5\\text{ m/s}\\,\\sin(100\\,t\\text{ s}^{-1} + 2{,}1)$; $a(t) = -5\\cdot 10^2\\text{ m/s}^2\\,\\cos(100\\,t\\text{ s}^{-1} + 2{,}1)$',
      katex: 'A = 5\\text{ cm} \\,;\\; T = 0{,}0628\\text{ s} \\,;\\; x_0 = -2{,}52\\text{ cm} \\,;\\; v(t) = -5\\sin(100t+2{,}1)\\text{ m/s} \\,;\\; a(t) = -500\\cos(100t+2{,}1)\\text{ m/s}^2',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 2: ECUACIÓN HORARIA SENOIDAL Y EQUIVALENCIA CON COSENO
  // =========================================================================
  {
    id: 'moa-02',
    unitId: 'moa',
    number: 2,
    title: 'Problema 2: Función Senoidal y Evaluación en t = 2 s',
    shortTitle: 'Ley senoidal y evaluación en t = 2 s',
    shortSummary: 'Dada x(t) = 8 sen(3πt/2 + π/2) cm, hallar condiciones iniciales, parámetros armónicos y estado completo del móvil en t = 2 s.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['M.A.S.', 'Fase Inicial', 'Coseno vs Seno', 'Errata de Guía'],
    statement: `El movimiento armónico simple de una partícula viene dado por $x(t) = 8\\sin\\left(\\frac{3\\pi}{2}t\\text{ s}^{-1} + \\frac{\\pi}{2}\\right)\\text{ cm}$. Determinar: a) posición y velocidad iniciales; b) período, frecuencia angular, frecuencia, amplitud y fase inicial; c) posición, velocidad, aceleración y fase en $t = 2\\text{ s}$.`,
    initialData: [
      {
        label: 'Amplitud',
        symbol: 'A',
        value: '8',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Factor delante de la función seno que fija el alcance máximo respecto del equilibrio.',
        mentionInStatement: '8',
      },
      {
        label: 'Pulsación angular',
        symbol: '\\omega',
        value: '3\\pi/2',
        unit: 's⁻¹',
        colorKey: 'time',
        whyThisData: 'Coeficiente temporal que determina T = 2π/ω = 4/3 s y f = 3/4 Hz.',
        mentionInStatement: '\\frac{3\\pi}{2}t\\text{ s}^{-1}',
      },
      {
        label: 'Fase inicial (forma seno)',
        symbol: '\\phi',
        value: '\\pi/2',
        unit: 'rad',
        colorKey: 'optics',
        whyThisData: 'Desfasaje de π/2 que hace idéntica la función sen(ωt + π/2) a cos(ωt).',
        mentionInStatement: '\\frac{\\pi}{2}',
      },
    ],
    simulation: {
      type: 'moa-sin-kinematics',
      amplitudeCm: 8,
      omegaRadS: (3 * Math.PI) / 2,
      phaseRad: Math.PI / 2,
    },
    strategy: {
      phenomenon: 'Movimiento armónico simple dado en función seno $x(t) = A\\sin(\\omega t + \\phi)$, equivalente a la forma coseno estándar $8\\cos(\\omega t)$ pues $\\sin(\\alpha + \\pi/2) = \\cos\\alpha$.',
      referenceSystem: 'Eje $x$ con equilibrio en $x = 0$, fase en radianes y origen de tiempos $t = 0$ en el extremo positivo ($x_0 = +8\\text{ cm}$, $v_0 = 0$).',
      roadmap: 'Evaluar $x_0, v_0$ en $t = 0$ → Extraer $T, \\omega, f, A, \\phi$ → Evaluar fase total, $x, v, a$ en $t = 2\\text{ s}$.',
    },
    glossary: [
      {
        symbol: 'x_0',
        name: 'Elongación inicial',
        description: 'Posición en t = 0 s; coincide con +A por ser φ = π/2 en forma seno.',
        value: '8 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Período',
        description: 'Duración de un ciclo completo, igual a 2π / ω.',
        value: '4/3 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a(2\\text{ s})',
        name: 'Aceleración en t = 2 s',
        description: 'Valor positivo máximo al encontrarse la masa en el extremo negativo x = -8 cm.',
        value: '18π² cm/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Posición y Velocidad Iniciales',
        questionPrompt: 'Evaluar $x(0)$ y $v(0)$ en el instante inicial.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en t = 0 s',
            explanation:
              'Derivamos $x(t)$ para obtener $v(t) = A\\omega\\cos(\\omega t + \\phi)$ y evaluamos ambas funciones en $t = 0\\text{ s}$:',
            formulaKatex: 'x_0 = 8\\sin\\left(\\frac{\\pi}{2}\\right)\\text{ cm} \\quad ; \\quad v_0 = 8\\cdot\\frac{3\\pi}{2}\\cos\\left(\\frac{\\pi}{2}\\right)\\text{ cm/s}',
            substitutionKatex: '\\sin\\left(\\frac{\\pi}{2}\\right) = 1 \\quad ; \\quad \\cos\\left(\\frac{\\pi}{2}\\right) = 0',
            resultKatex: 'x_0 = 8\\text{ cm} \\quad ; \\quad v_0 = 0',
            didacticNotes: [
              'Nota sobre errata de guía: la hoja de respuestas imprime $A = 8\\text{ cm}$ en lugar de $x_0 = 8\\text{ cm}$ en el inciso a).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Parámetros Característicos del M.A.S.',
        questionPrompt: 'Hallar $T$, $\\omega$, $f$, $A$ y la fase inicial $\\phi$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extracción de Constantes y Relación Seno–Coseno',
            explanation:
              'Identificamos $A = 8\\text{ cm}$, $\\omega = \\frac{3\\pi}{2}\\text{ s}^{-1}$ y $\\phi = \\frac{\\pi}{2}\\text{ rad}$ en forma seno (equivalente a $\\theta = 0$ en la convención coseno $x(t) = 8\\cos(\\frac{3\\pi}{2}t)$):',
            formulaKatex: 'T = \\frac{2\\pi}{\\omega} \\quad ; \\quad f = \\frac{1}{T}',
            substitutionKatex: 'T = \\frac{2\\pi}{3\\pi/2} = \\frac{4}{3}\\text{ s} \\quad ; \\quad f = \\frac{3}{4}\\text{ Hz}',
            resultKatex: 'T = \\frac{4}{3}\\text{ s} \\,;\\; \\omega = \\frac{3\\pi}{2}\\text{ s}^{-1} \\,;\\; f = \\frac{3}{4}\\text{ Hz} \\,;\\; A = 8\\text{ cm} \\,;\\; \\phi = \\frac{\\pi}{2}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Estado Cinemático y Fase en t = 2 s',
        questionPrompt: 'Calcular $x$, $v$, $a$ y la fase total en $t = 2\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de Fase, Posición, Velocidad y Aceleración',
            explanation:
              'En $t = 2\\text{ s}$ (equivalente a $1{,}5\\,T$) la fase total vale $\\frac{3\\pi}{2}(2) + \\frac{\\pi}{2} = \\frac{7\\pi}{2}\\text{ rad}$:',
            formulaKatex: '\\varphi(2\\text{ s}) = \\omega t + \\phi \\quad ; \\quad a(t) = -\\omega^2 x(t)',
            substitutionKatex: 'x = 8\\sin\\left(\\frac{7\\pi}{2}\\right) = -8\\text{ cm} \\,;\\; v = 12\\pi\\cos\\left(\\frac{7\\pi}{2}\\right) = 0 \\,;\\; a = -\\left(\\frac{3\\pi}{2}\\right)^2(-8)',
            resultKatex: 'x = -8\\text{ cm} \\,;\\; v = 0 \\,;\\; a = 18\\pi^2\\text{ cm/s}^2 \\,;\\; \\varphi(2\\text{ s}) = \\frac{7\\pi}{2}',
            didacticNotes: [
              'Nota sobre errata de guía: la respuesta impresa omite $/\\text{s}^2$ al escribir $18\\pi^2\\text{ cm}$; la unidad física correcta de aceleración es $\\text{cm/s}^2$ ($\\approx 177{,}65\\text{ cm/s}^2$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equivalencia Seno–Coseno y Derivadas en M.A.S.',
      formula: '\\sin\\left(\\omega t + \\frac{\\pi}{2}\\right) = \\cos(\\omega t) \\quad ; \\quad a(t) = -\\omega^2 x(t)',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Ecuaciones horarias del M.A.S. (pp. 34–35)',
    },
    examTraps: [
      {
        title: 'Confundir la fase inicial de la forma seno con la de la forma coseno',
        explanation:
          'Si te piden expresar la fase en la ecuación estándar $x(t) = A\\cos(\\omega t + \\theta)$, como $\\sin(\\omega t + \\pi/2) = \\cos(\\omega t)$, la fase $\\theta$ vale $0\\text{ rad}$ (mientras que en forma seno $\\phi = \\pi/2$).',
        mistakeType: 'Convención Trigonométrica',
      },
      {
        title: 'Arrastrar la errata de unidades de aceleración de la guía',
        explanation:
          'La guía impresa omite $/\\text{s}^2$ en $18\\pi^2\\text{ cm}$; en un parcial debés consignar $\\text{cm/s}^2$ (o $1{,}78\\text{ m/s}^2$) para no perder puntaje.',
        mistakeType: 'Error de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Como $t = 2\\text{ s}$ es exactamente un período y medio ($T = 4/3\\text{ s}$), la partícula está en el extremo opuesto al inicial: $x = -A$, $v = 0$ y $a = +\\omega^2 A$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-02',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué la aceleración en t = 2 s da positiva si tiene signo menos la fórmula?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque en $t = 2\\text{ s}$ la posición es negativa ($x = -8\\text{ cm}$). Al multiplicar $a = -\\omega^2 x$, el doble signo menos da $+18\\pi^2\\text{ cm/s}^2$ apuntando hacia el equilibrio.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $x_0 = 8\\text{ cm}$; $v_0 = 0$ · b) $T = 4/3\\text{ s}$; $\\omega = 3\\pi/2\\text{ s}^{-1}$; $f = 3/4\\text{ Hz}$; $A = 8\\text{ cm}$; $\\phi = \\pi/2$ · c) $x = -8\\text{ cm}$; $v = 0$; $a = 18\\pi^2\\text{ cm/s}^2$; $\\varphi = 7\\pi/2$',
      katex: 'x_0 = 8\\text{ cm},\\; v_0 = 0 \\;;\\; T = \\frac{4}{3}\\text{ s},\\; f = \\frac{3}{4}\\text{ Hz} \\;;\\; x = -8\\text{ cm},\\; a = 18\\pi^2\\text{ cm/s}^2',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 3: VELOCIDADES Y ACELERACIONES CON A = 15 CM Y f = 4 HZ
  // =========================================================================
  {
    id: 'moa-03',
    unitId: 'moa',
    number: 3,
    title: 'Problema 3: Velocidad y Aceleración según Elongación',
    shortTitle: 'Velocidad y aceleración en función de x',
    shortSummary: 'Con amplitud 15 cm y frecuencia 4 Hz, calcular módulos máximos, valores en x = 9 cm y tiempo desde el equilibrio hasta x = 12 cm.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['M.A.S.', 'Ecuación Independiente del Tiempo', 'Frecuencia', 'Fase'],
    statement: `Un cuerpo describe un movimiento armónico simple con amplitud de $15\\text{ cm}$ y frecuencia de $4\\text{ Hz}$. Calcular: a) la velocidad máxima y la aceleración máxima; b) la velocidad y la aceleración cuando la elongación es $x = 9\\text{ cm}$; c) el tiempo mínimo que emplea para ir desde la posición de equilibrio hasta $x = 12\\text{ cm}$.`,
    initialData: [
      {
        label: 'Amplitud',
        symbol: 'A',
        value: '15',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Equivale a 0,15 m en SI; fija la máxima elongación y los picos de velocidad y aceleración.',
        mentionInStatement: '15\\text{ cm}',
      },
      {
        label: 'Frecuencia',
        symbol: 'f',
        value: '4',
        unit: 'Hz',
        colorKey: 'time',
        whyThisData: 'Permite calcular la frecuencia angular ω = 2πf = 8π s⁻¹.',
        mentionInStatement: '4\\text{ Hz}',
      },
    ],
    simulation: {
      type: 'moa-freq-amplitude',
      amplitudeCm: 15,
      freqHz: 4,
      targetXCm: 9,
      targetX2Cm: 12,
    },
    strategy: {
      phenomenon: 'Cinemática del M.A.S. sin masa dada: a partir de $A$ y $f$ fijamos $\\omega = 2\\pi f$, los picos $v_M = \\omega A$ y $a_M = \\omega^2 A$, y la relación sin tiempo $v(x) = \\pm\\omega\\sqrt{A^2 - x^2}$.',
      referenceSystem: 'Eje $x$ con $x = 0$ en el equilibrio; para tiempos desde el equilibrio conviene $x(t) = A\\sin(\\omega t)$ y $\\pi \\approx 3{,}14$ al contrastar con la guía.',
      roadmap: 'Calcular $\\omega$, $v_M$ y $a_M$ → Hallar $v$ y $a$ en $x = 9\\text{ cm}$ → Despejar $t$ para $x = 12\\text{ cm}$ desde el equilibrio.',
    },
    glossary: [
      {
        symbol: 'v_M',
        name: 'Velocidad máxima',
        description: 'Módulo alcanzado en el punto de equilibrio (x = 0): ω·A.',
        value: '3,77 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_M',
        name: 'Aceleración máxima',
        description: 'Módulo alcanzado en los extremos (x = ±A): ω²·A.',
        value: '94,65 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't',
        name: 'Tiempo desde x=0 a x=12 cm',
        description: 'Duración mínima de recorrido desde el equilibrio hasta 0,8 A.',
        value: '0,037 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Máxima y Aceleración Máxima',
        questionPrompt: 'Obtener $v_M$ y $a_M$ en unidades SI.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Frecuencia Angular y Valores Extremos',
            explanation:
              'Convertimos $A = 0{,}15\\text{ m}$ y calculamos $\\omega = 2\\pi f = 8\\pi\\text{ s}^{-1}$:',
            formulaKatex: '\\omega = 2\\pi f \\quad ; \\quad v_M = \\omega A \\quad ; \\quad a_M = \\omega^2 A',
            substitutionKatex: 'v_M = (8\\pi\\text{ s}^{-1})(0{,}15\\text{ m}) \\approx 3{,}77\\text{ m/s} \\quad ; \\quad a_M \\approx (25{,}12\\text{ s}^{-1})^2(0{,}15\\text{ m})',
            resultKatex: 'v_M = 3{,}77\\text{ m/s} \\quad ; \\quad a_M = 94{,}65\\text{ m/s}^2',
            didacticNotes: [
              'La guía redondea $\\omega \\approx 8\\cdot 3{,}14 = 25{,}12\\text{ s}^{-1}$, obteniendo $a_M = 94{,}65\\text{ m/s}^2$ (con $\\pi$ completo resulta $94{,}75\\text{ m/s}^2$).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad y Aceleración en x = 9 cm',
        questionPrompt: 'Calcular $v$ y $a$ para $x = 0{,}09\\text{ m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Cinemática Independiente del Tiempo',
            explanation:
              'Aplicamos $v(x) = \\pm\\omega\\sqrt{A^2 - x^2}$ y $a(x) = -\\omega^2 x$:',
            formulaKatex: 'v = \\pm\\omega\\sqrt{A^2 - x^2} \\quad ; \\quad a = -\\omega^2 x',
            substitutionKatex: '|v| = 8\\pi\\sqrt{0{,}15^2 - 0{,}09^2} = 8\\pi(0{,}12) \\approx 3{,}016\\text{ m/s} \\quad ; \\quad a = -(25{,}12)^2(0{,}09)',
            resultKatex: 'v \\approx -3\\text{ m/s} \\;(\\text{o }+3{,}02\\text{ m/s}) \\quad ; \\quad a = -56{,}8\\text{ m/s}^2',
            didacticNotes: [
              'La guía reporta la rama negativa $v = -3\\text{ m/s}$ (redondeando $3{,}016\\text{ m/s}$) y $a = -56{,}8\\text{ m/s}^2$ usando $\\omega = 25{,}12\\text{ s}^{-1}$ (exacto $-56{,}85\\text{ m/s}^2$).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Tiempo desde el Equilibrio hasta x = 12 cm',
        questionPrompt: 'Determinar el intervalo mínimo entre $x = 0$ y $x = 12\\text{ cm}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje desde la Ley Seno Partiendo de x = 0',
            explanation:
              'Tomando origen de tiempos en el equilibrio ($x(t) = A\\sin(\\omega t)$) hacia el semieje positivo:',
            formulaKatex: 'x(t) = A\\sin(\\omega t) \\implies t = \\frac{\\arcsin(x/A)}{\\omega}',
            substitutionKatex: 't = \\frac{\\arcsin(12/15)}{8\\pi\\text{ s}^{-1}} = \\frac{0{,}9273\\text{ rad}}{25{,}133\\text{ s}^{-1}}',
            resultKatex: 't \\approx 0{,}037\\text{ s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relaciones de Amplitud y Velocidad en Función de x',
      formula: 'v_M = \\omega A \\quad ; \\quad a_M = \\omega^2 A \\quad ; \\quad v(x) = \\pm\\omega\\sqrt{A^2 - x^2}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Cinemática del M.A.S. (pp. 34–35)',
    },
    examTraps: [
      {
        title: 'Usar regla de tres lineal para el tiempo en x = 12 cm',
        explanation:
          'El M.A.S. no tiene velocidad constante; hacer $t = (12/15)\\cdot(T/4) = 0{,}05\\text{ s}$ es incorrecto porque el cuerpo viaja más rápido cerca del equilibrio ($0{,}037\\text{ s}$).',
        mistakeType: 'Error Conceptual de Cinemática',
      },
      {
        title: 'Olvidar el doble signo en v(x)',
        explanation:
          'Al pasar por $x = 9\\text{ cm}$, la partícula puede estar alejándose ($v > 0$) o regresando ($v < 0$); por ello $|v| = 3{,}02\\text{ m/s}$ admite ambos signos.',
        mistakeType: 'Omisión de Signo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para tiempos medidos desde el punto de equilibrio es más directo usar $x(t) = A\\sin(\\omega t)$, o bien $x(t) = A\\cos(\\omega t)$ para ir desde el extremo hasta $x$ y restar a $T/4$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-03',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo sé si en el inciso b debo poner v = +3 m/s o v = -3 m/s?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Como el enunciado no indica hacia qué sentido cruza $x = 9\\text{ cm}$, físicamente corresponden ambos signos $\\pm 3{,}02\\text{ m/s}$; la guía imprime una sola de las ramas ($-3\\text{ m/s}$).',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v_M = 3{,}77\\text{ m/s}$; $a_M = 94{,}65\\text{ m/s}^2$ · b) $v = -3\\text{ m/s}$ ($\\pm 3{,}02\\text{ m/s}$); $a = -56{,}8\\text{ m/s}^2$ · c) $t = 0{,}037\\text{ s}$',
      katex: 'v_M = 3{,}77\\text{ m/s},\\; a_M = 94{,}65\\text{ m/s}^2 \\;;\\; v = -3\\text{ m/s},\\; a = -56{,}8\\text{ m/s}^2 \\;;\\; t = 0{,}037\\text{ s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 4: RESORTE VERTICAL EN EQUILIBRIO ESTÁTICO Y OSCILACIÓN
  // =========================================================================
  {
    id: 'moa-04',
    unitId: 'moa',
    number: 4,
    title: 'Problema 4: Resorte Vertical y Ecuaciones Dinámicas',
    shortTitle: 'Resorte vertical: k, ecuaciones y fuerza',
    shortSummary: 'Un resorte de 1 m se estira a 105 cm con 500 g y oscila con A = 15 cm; hallar k, T, f, leyes horarias y tiempo de fuerza máxima.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resorte Vertical', 'Ley de Hooke', 'Fuerza Restitutiva', 'M.A.S.'],
    statement: `Un resorte vertical de longitud natural $l_0 = 1\\text{ m}$ sostiene una masa $m = 500\\text{ g}$, alcanzando una longitud de equilibrio $l_{\\text{eq}} = 105\\text{ cm}$. Luego se lo aparta $15\\text{ cm}$ de la posición de equilibrio y se lo suelta. Calcular ($g = 10\\text{ m/s}^2$): a) constante elástica, período, frecuencia, amplitud y fase inicial; b) ecuaciones horarias $x(t)$, $v(t)$, $a(t)$ y fuerza $F(t)$; c) instantes en que la fuerza es máxima.`,
    initialData: [
      {
        label: 'Longitud natural',
        symbol: 'l_0',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud sin carga; junto con l_eq determina el estiramiento estático Δl_eq = 0,05 m.',
        mentionInStatement: '1\\text{ m}',
      },
      {
        label: 'Masa suspendida',
        symbol: 'm',
        value: '500',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Equivale a 0,5 kg; su peso mg equilibra al resorte en l_eq y fija ω = √(k/m).',
        mentionInStatement: '500\\text{ g}',
      },
      {
        label: 'Longitud de equilibrio',
        symbol: 'l_{\\text{eq}}',
        value: '105',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Permite hallar k = mg / (l_eq - l_0) = 100 N/m.',
        mentionInStatement: '105\\text{ cm}',
      },
      {
        label: 'Amplitud inicial',
        symbol: 'A',
        value: '15',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Al soltarse desde el reposo en x = A, la fase inicial en forma coseno es φ = 0.',
        mentionInStatement: '15\\text{ cm}',
      },
    ],
    simulation: {
      type: 'moa-vertical-spring-eq',
      naturalLengthM: 1,
      massKg: 0.5,
      eqLengthM: 1.05,
      amplitudeM: 0.15,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Sistema masa–resorte vertical (Resumen p. 35): el estiramiento estático fija $k = m g / \\Delta l_{\\text{eq}}$, y el peso se cancela al medir $x$ desde el equilibrio con $\\omega = \\sqrt{k/m}$.',
      referenceSystem: 'Eje $+x$ hacia abajo medido desde la posición de equilibrio $l_{\\text{eq}} = 105\\text{ cm}$, origen temporal en reposo en $x_0 = +15\\text{ cm}$ ($\\phi = 0$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Obtener $k$ del equilibrio estático → Hallar $\\omega, T, f$ → Escribir $x(t), v(t), a(t), F(t)$ → Ubicar $t = n T$ de fuerza máxima.',
    },
    glossary: [
      {
        symbol: 'k',
        name: 'Constante elástica',
        description: 'Rigidez del resorte obtenida del equilibrio estático k = mg / Δl.',
        value: '100 N/m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Período de oscilación',
        description: 'Período T = 2π√(m/k), independiente de la gravedad.',
        value: '0,1√2 π s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'F_{\\text{rest,máx}}',
        name: 'Fuerza restitutiva máxima',
        description: 'Módulo de la fuerza neta k·A en los extremos del movimiento.',
        value: '15 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Constante Elástica y Parámetros del Oscilador',
        questionPrompt: 'Determinar $k$, $T$, $f$, $A$ y $\\phi$ con $g = 10\\text{ m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Equilibrio Estático y Frecuencia Angular',
            explanation:
              'En el equilibrio estático el peso $mg = 0{,}5\\cdot 10 = 5\\text{ N}$ equilibra al estiramiento $\\Delta l_{\\text{eq}} = 1{,}05 - 1{,}00 = 0{,}05\\text{ m}$:',
            formulaKatex: 'k = \\frac{m g}{\\Delta l_{\\text{eq}}} \\quad ; \\quad \\omega = \\sqrt{\\frac{k}{m}} \\quad ; \\quad T = \\frac{2\\pi}{\\omega}',
            substitutionKatex: 'k = \\frac{5\\text{ N}}{0{,}05\\text{ m}} = 100\\text{ N/m} \\quad ; \\quad \\omega = \\sqrt{\\frac{100}{0{,}5}} = 10\\sqrt{2}\\text{ s}^{-1}',
            resultKatex: 'k = 100\\text{ N/m} \\,;\\; T = 0{,}1\\sqrt{2}\\pi\\text{ s} \\;(\\approx 0{,}444\\text{ s}) \\,;\\; f = \\frac{5\\sqrt{2}}{\\pi}\\text{ Hz} \\,;\\; A = 15\\text{ cm} \\,;\\; \\phi = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Ecuaciones Horarias Cinemáticas y Fuerza',
        questionPrompt: 'Escribir $x(t)$, $v(t)$, $a(t)$ y $F(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Leyes Horarias desde Reposo en x₀ = +A',
            explanation:
              'Con $A = 15\\text{ cm}$ ($0{,}15\\text{ m}$), $\\omega = 10\\sqrt{2}\\text{ s}^{-1}$ y $\\phi = 0$, la fuerza restitutiva neta vale $|F_{\\text{rest}}| = k x$ ($k\\cdot 0{,}15 = 15\\text{ N}$):',
            formulaKatex: 'x(t) = A\\cos(\\omega t) \\quad ; \\quad v(t) = -A\\omega\\sin(\\omega t) \\quad ; \\quad a(t) = -A\\omega^2\\cos(\\omega t)',
            substitutionKatex: 'A\\omega = 150\\sqrt{2}\\text{ cm/s} \\quad ; \\quad A\\omega^2 = 3000\\text{ cm/s}^2 \\quad ; \\quad m A\\omega^2 = 0{,}5\\cdot 30 = 15\\text{ N}',
            resultKatex: 'x = 15\\cos(10\\sqrt{2}t)\\text{ cm} \\,;\\; v = -150\\sqrt{2}\\sin(10\\sqrt{2}t)\\text{ cm/s} \\,;\\; a = -3000\\cos(10\\sqrt{2}t)\\text{ cm/s}^2 \\,;\\; F(t) = 15\\cos(10\\sqrt{2}t)\\text{ N}',
            didacticNotes: [
              'Aclaración de signo y fuerzas: la guía escribe $F(t) = 15\\cos(10\\sqrt{2}t)\\text{ N}$ representando la fuerza elástica restitutiva neta respecto al equilibrio ($ma = -15\\cos(\\omega t)\\text{ N}$). Si se pide la tensión total ejercida por el resorte sobre la masa (con $+x$ hacia abajo), resulta $F_{\\text{res}}(t) = mg + kx(t) = 5 + 15\\cos(\\omega t)\\text{ N}$, con pico de $20\\text{ N}$ abajo.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Instantes de Fuerza Máxima',
        questionPrompt: 'Hallar todos los instantes $t$ donde el módulo de la fuerza es máximo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extremos de Oscilación',
            explanation:
              'Si $+x$ apunta hacia abajo, el estiramiento total del resorte y la fuerza elástica total alcanzan su máximo absoluto en el extremo inferior ($\\cos(\\omega t) = +1$), mientras que la fuerza restitutiva neta $|F_{\\text{rest}}|$ es máxima en ambos extremos ($t = nT/2$). La guía consigna los instantes de fase nula:',
            formulaKatex: '\\cos(\\omega t) = 1 \\implies \\omega t = 2\\pi n \\implies t = n\\,T',
            substitutionKatex: 'n \\in \\mathbb{Z}_{\\ge 0} \\quad ; \\quad T = 0{,}1\\sqrt{2}\\pi\\text{ s}',
            resultKatex: 't = n\\,T\\text{ s} \\quad (n\\text{ entero})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Resorte Vertical en M.A.S.',
      formula: 'k = \\frac{mg}{\\Delta l_{\\text{eq}}} \\quad ; \\quad \\omega = \\sqrt{\\frac{k}{m}} \\quad ; \\quad T = 2\\pi\\sqrt{\\frac{m}{k}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Sistema masa–resorte (p. 35)',
    },
    examTraps: [
      {
        title: 'Confundir la fuerza neta restitutiva con la fuerza total del resorte',
        explanation:
          'La fuerza neta sobre la masa es $ma = -kx$ (máximo $15\\text{ N}$), mientras que la fuerza total que hace el resorte incluye el peso: $mg + kx$ (hasta $20\\text{ N}$ en el extremo inferior).',
        mistakeType: 'Fuerza Neta vs Elástica Total',
      },
      {
        title: 'Usar l_eq = 1,05 m en vez de Δl_eq = 0,05 m al calcular k',
        explanation:
          'La ley de Hooke relaciona la fuerza con el estiramiento $\\Delta l = l_{\\text{eq}} - l_0 = 5\\text{ cm}$, nunca con la longitud total.',
        mistakeType: 'Error en Ley de Hooke',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En todo resorte vertical midan $x(t)$ desde la posición de equilibrio $l_{\\text{eq}}$: así el peso se cancela con $k\\Delta l_{\\text{eq}}$ y la ecuación dinámica queda $m\\,a_x = -kx$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-04',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Por qué la respuesta dice t = nT y no nT/2 para fuerza máxima?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Con $+x$ hacia abajo desde el equilibrio, el resorte está más estirado que nunca en $x = +A$ ($t = nT$), donde la fuerza total del resorte vale $20\\text{ N}$ y la restitutiva vale $+15\\text{ N}$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $k = 100\\text{ N/m}$; $T = 0{,}1\\sqrt{2}\\pi\\text{ s}$; $f = 5\\sqrt{2}/\\pi\\text{ Hz}$; $A = 15\\text{ cm}$; $\\phi = 0$ · b) $x = 15\\cos(10\\sqrt{2}t)\\text{ cm}$; $v = -150\\sqrt{2}\\sin(10\\sqrt{2}t)\\text{ cm/s}$; $a = -3000\\cos(10\\sqrt{2}t)\\text{ cm/s}^2$; $F = 15\\cos(10\\sqrt{2}t)\\text{ N}$ · c) $t = nT$',
      katex: 'k = 100\\text{ N/m} \\,;\\; T = 0{,}1\\sqrt{2}\\pi\\text{ s} \\,;\\; F(t) = 15\\cos(10\\sqrt{2}t)\\text{ N} \\,;\\; t = nT',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 5: RESORTE VERTICAL DE 15 CM Y TIEMPO A +0,5 CM
  // =========================================================================
  {
    id: 'moa-05',
    unitId: 'moa',
    number: 5,
    title: 'Problema 5: Frecuencia y Tiempo de Tránsito en Resorte Vertical',
    shortTitle: 'Resorte vertical: frecuencia y tiempo',
    shortSummary: 'Un resorte de 15 cm se estira a 17 cm con 50 g; al apartarlo 1 cm hacia abajo y soltarlo, hallar la frecuencia y el instante en y = +0,5 cm.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resorte Vertical', 'Frecuencia', 'Tiempo de Tránsito', 'M.A.S.'],
    statement: `Un resorte vertical de longitud natural $l_0 = 15\\text{ cm}$ sostiene una masa $m = 50\\text{ g}$, alcanzando una longitud de equilibrio $l_{\\text{eq}} = 17\\text{ cm}$. Luego se lo desplaza $1\\text{ cm}$ hacia abajo desde el equilibrio y se lo suelta sin velocidad inicial ($g = 10\\text{ m/s}^2$). Calcular: a) la frecuencia de oscilación; b) el tiempo que tarda en pasar por un punto situado $0{,}5\\text{ cm}$ por encima de la posición de equilibrio.`,
    initialData: [
      {
        label: 'Longitud natural',
        symbol: 'l_0',
        value: '15',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Longitud sin carga; junto a l_eq define Δl_eq = 2 cm = 0,02 m.',
        mentionInStatement: '15\\text{ cm}',
      },
      {
        label: 'Masa suspendida',
        symbol: 'm',
        value: '50',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Equivale a 0,05 kg; permite hallar k = mg / Δl_eq = 25 N/m.',
        mentionInStatement: '50\\text{ g}',
      },
      {
        label: 'Longitud de equilibrio',
        symbol: 'l_{\\text{eq}}',
        value: '17',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija el origen y = 0 del movimiento oscilatorio armónico.',
        mentionInStatement: '17\\text{ cm}',
      },
      {
        label: 'Amplitud',
        symbol: 'A',
        value: '1',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Al soltarse desde el reposo 1 cm debajo del equilibrio, la amplitud es 1 cm.',
        mentionInStatement: '1\\text{ cm}',
      },
    ],
    simulation: {
      type: 'moa-vertical-spring-time',
      naturalLengthCm: 15,
      massG: 50,
      eqLengthCm: 17,
      amplitudeCm: 1,
      targetYCm: 0.5,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Resorte vertical en M.A.S.: del equilibrio estático sale $k = mg/\\Delta l_{\\text{eq}}$ y $f = \\frac{1}{2\\pi}\\sqrt{k/m}$; el tiempo entre posiciones se obtiene invirtiendo la fase en $y(t)$.',
      referenceSystem: 'Eje $+y$ vertical hacia arriba desde $l_{\\text{eq}} = 17\\text{ cm}$, soltado desde $y_0 = -1\\text{ cm}$ ($y(t) = -1\\cos(\\omega t)\\text{ cm}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $k$, $\\omega$ y $f$ → Plantear $y(t) = +0{,}5\\text{ cm}$ → Despejar $\\omega t = 2\\pi/3$ y hallar $t = T/3$.',
    },
    glossary: [
      {
        symbol: 'k',
        name: 'Constante elástica',
        description: 'Rigidez k = mg / Δl_eq del resorte vertical.',
        value: '25 N/m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f',
        name: 'Frecuencia',
        description: 'Oscilaciones por segundo f = ω / (2π) = √(g / Δl_eq) / (2π).',
        value: '3,56 Hz',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't',
        name: 'Instante en y = +0,5 cm',
        description: 'Corresponde a recorrer Δφ = 2π/3 rad desde el extremo inferior (T/3).',
        value: '0,0936 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Frecuencia de Oscilación',
        questionPrompt: 'Determinar $f$ a partir de la constante elástica y la masa.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de k, Pulsación Angular y Frecuencia',
            explanation:
              'Con $m = 0{,}05\\text{ kg}$, $g = 10\\text{ m/s}^2$ y $\\Delta l_{\\text{eq}} = 0{,}02\\text{ m}$, determinamos $k$ y $\\omega$ (nótese que $\\omega = \\sqrt{g/\\Delta l_{\\text{eq}}}$ no depende de $m$):',
            formulaKatex: 'k = \\frac{m g}{\\Delta l_{\\text{eq}}} \\quad ; \\quad \\omega = \\sqrt{\\frac{k}{m}} \\quad ; \\quad f = \\frac{\\omega}{2\\pi}',
            substitutionKatex: 'k = \\frac{0{,}05\\cdot 10}{0{,}02} = 25\\text{ N/m} \\quad ; \\quad \\omega = \\sqrt{\\frac{25}{0{,}05}} = 10\\sqrt{5}\\text{ s}^{-1} \\approx 22{,}36\\text{ s}^{-1}',
            resultKatex: 'f = \\frac{10\\sqrt{5}}{2\\pi}\\text{ Hz} \\approx 3{,}56\\text{ Hz}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tiempo hasta y = +0,5 cm sobre el Equilibrio',
        questionPrompt: 'Calcular el primer instante $t$ al alcanzar $0{,}5\\text{ cm}$ por encima de $l_{\\text{eq}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje de Fase en la Ecuación Horaria',
            explanation:
              'Tomando eje $+y$ hacia arriba desde el equilibrio, parte en $y_0 = -1\\text{ cm}$ ($y(t) = -1\\cos(\\omega t)\\text{ cm}$) y alcanza $y = +0{,}5\\text{ cm}$ por primera vez cuando:',
            formulaKatex: '-1\\cos(\\omega t) = +0{,}5 \\implies \\cos(\\omega t) = -\\frac{1}{2} \\implies \\omega t = \\frac{2\\pi}{3}\\text{ rad}',
            substitutionKatex: 't = \\frac{T}{3} = \\frac{1}{3\\cdot 3{,}56\\text{ Hz}} \\quad \\left(\\text{o } \\frac{2\\pi/3}{10\\sqrt{5}}\\right)',
            resultKatex: 't \\approx 0{,}0936\\text{ s}',
            keyTakeaway: 'El recorrido de $-A$ hasta $+A/2$ barre $120^\\circ$ ($2\\pi/3\\text{ rad}$), exactamente un tercio del período.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Frecuencia de Resorte Vertical desde Estiramiento Estático',
      formula: 'f = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}} = \\frac{1}{2\\pi}\\sqrt{\\frac{g}{\\Delta l_{\\text{eq}}}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Sistema masa–resorte (p. 35)',
    },
    examTraps: [
      {
        title: 'Elegir la rama arccos(+1/2) en lugar de arccos(-1/2)',
        explanation:
          'Al ir desde $1\\text{ cm}$ debajo del equilibrio hasta $0{,}5\\text{ cm}$ por encima, la masa cruza el equilibrio y cambia de signo: $\\cos(\\omega t) = -1/2$ ($120^\\circ$, $t = T/3$), no $+1/2$ ($60^\\circ$, $t = T/6$).',
        mistakeType: 'Error de Signo en Fase',
      },
      {
        title: 'Usar g = 9,8 m/s² cuando la guía emplea g = 10 m/s²',
        explanation:
          'Con $g = 9{,}8\\text{ m/s}^2$ se obtiene $f = 3{,}52\\text{ Hz}$, mientras que el resultado oficial $3{,}56\\text{ Hz}$ proviene de $g = 10\\text{ m/s}^2$.',
        mistakeType: 'Convención Gravitatoria',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En problemas de tiempos parciales dibujen la circunferencia fasorial: ir de $-A$ a $0$ son $90^\\circ$ ($T/4$) y de $0$ a $+A/2$ son $30^\\circ$ ($T/12$); sumados dan $120^\\circ$ ($T/3$).',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-05',
        author: 'Camila V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Da lo mismo si tomo el eje positivo hacia abajo en vez de hacia arriba?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí: con $+y$ hacia abajo parte en $y_0 = +1\\text{ cm}$ ($y = +1\\cos(\\omega t)$) y llega a $y = -0{,}5\\text{ cm}$, obteniendo igualmente $\\cos(\\omega t) = -1/2$ y $t = 0{,}0936\\text{ s}$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $f = 3{,}56\\text{ Hz}$ · b) $t = 0{,}0936\\text{ s}$',
      katex: 'f = 3{,}56\\text{ Hz} \\quad ; \\quad t = 0{,}0936\\text{ s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 6: TRAYECTORIA 12 CM, T = 8 S Y DETERMINACIÓN DE FASE INICIAL
  // =========================================================================
  {
    id: 'moa-06',
    unitId: 'moa',
    number: 6,
    title: 'Problema 6: Determinación de Fase Inicial y Tiempo por Cuadrante',
    shortTitle: 'Fase inicial y recorrido en M.A.S.',
    shortSummary: 'Con período 8 s, trayectoria de 12 cm y x₀ = -3 cm (v₀ > 0), hallar amplitud, fase inicial, tiempo a x = +1 cm y fase en t = 25 s.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['M.A.S.', 'Fase Inicial', 'Fasor', 'Cuadrantes'],
    statement: `Una partícula oscila con movimiento armónico simple de período $T = 8\\text{ s}$ recorriendo una trayectoria total de longitud $12\\text{ cm}$. En $t = 0$ se encuentra en $x_0 = -3\\text{ cm}$ moviéndose hacia el sentido positivo ($v_0 > 0$). Determinar: a) amplitud, frecuencia angular y fase inicial ($x(t) = A\\cos(\\omega t + \\phi)$); b) el instante en que alcanza $x = +1\\text{ cm}$; c) la fase del movimiento en $t = 25\\text{ s}$.`,
    initialData: [
      {
        label: 'Período',
        symbol: 'T',
        value: '8',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Fija la pulsación angular ω = 2π/T = π/4 ≈ 0,785 s⁻¹.',
        mentionInStatement: '8\\text{ s}',
      },
      {
        label: 'Longitud de trayectoria',
        symbol: 'L_{\\text{traj}}',
        value: '12',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia pico a pico entre extremos (-A hasta +A), igual a 2A.',
        mentionInStatement: '12\\text{ cm}',
      },
      {
        label: 'Posición inicial',
        symbol: 'x_0',
        value: '-3',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija cos(φ) = x₀/A = -1/2; con v₀ > 0 selecciona el tercer cuadrante (φ = 4π/3).',
        mentionInStatement: '-3\\text{ cm}',
      },
    ],
    simulation: {
      type: 'moa-phase-trajectory',
      periodS: 8,
      trajectoryCm: 12,
      initialXCm: -3,
      targetXCm: 1,
      evalTimeS: 25,
    },
    strategy: {
      phenomenon: 'Oscilador armónico representado por $x(t) = A\\cos(\\omega t + \\phi)$ y su fasor rotante: el largo de trayectoria da $2A$ y la condición $(x_0, v_0 > 0)$ fija el cuadrante de $\\phi$.',
      referenceSystem: 'Eje $x$ con $x = 0$ en el centro del recorrido de $12\\text{ cm}$ ($A = 6\\text{ cm}$); $v_0 > 0$ ubica $\\phi$ en el III cuadrante ($\\sin\\phi < 0$).',
      roadmap: 'Obtener $A$, $\\omega$ y $\\phi = 4\\pi/3$ → Despejar $t$ para $x = +1\\text{ cm}$ en IV cuadrante → Evaluar $\\omega t + \\phi$ en $t = 25\\text{ s}$.',
    },
    glossary: [
      {
        symbol: 'A',
        name: 'Amplitud',
        description: 'Mitad de la longitud total de la trayectoria: A = L_traj / 2.',
        value: '6 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\phi',
        name: 'Fase inicial',
        description: 'Ángulo en [0, 2π) que cumple cos(φ) = -1/2 y sen(φ) < 0 (por v₀ > 0).',
        value: '4π/3 rad',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega t + \\phi',
        name: 'Fase en t = 25 s',
        description: 'Ángulo total acumulado ω(25) + 4π/3 = 91π/12 ≈ 7,58π rad.',
        value: '7,58π rad',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Amplitud, Frecuencia Angular y Fase Inicial',
        questionPrompt: 'Hallar $A$, $\\omega$ y $\\phi$ en $x(t) = A\\cos(\\omega t + \\phi)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de A, ω y Selección del Cuadrante de φ',
            explanation:
              'La trayectoria entre extremos mide $2A = 12\\text{ cm} \\implies A = 6\\text{ cm}$, y $\\omega = 2\\pi/8 = \\pi/4 \\approx 0{,}785\\text{ s}^{-1}$. En $t = 0$ se exige simultáneamente:',
            formulaKatex: '\\cos\\phi = \\frac{x_0}{A} = -\\frac{1}{2} \\quad \\land \\quad v_0 = -A\\omega\\sin\\phi > 0 \\implies \\sin\\phi < 0',
            substitutionKatex: '\\phi \\in \\text{III Cuadrante} \\implies \\phi = 2\\pi - \\frac{2\\pi}{3} = \\frac{4\\pi}{3}\\text{ rad}',
            resultKatex: 'A = 6\\text{ cm} \\quad ; \\quad \\omega = 0{,}785\\text{ s}^{-1} \\quad ; \\quad \\phi = \\frac{4\\pi}{3}',
            didacticNotes: [
              'La guía aproxima $\\pi \\approx 3{,}14$ al expresar $\\omega = 2\\cdot 3{,}14/8 = 0{,}785\\text{ s}^{-1}$ (exacto $0{,}7854\\text{ s}^{-1}$).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Instante al Alcanzar x = +1 cm',
        questionPrompt: 'Determinar el primer instante $t > 0$ para $x = +1\\text{ cm}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolución en el Cuarto Cuadrante (v > 0)',
            explanation:
              'Partiendo de $\\phi = 4\\pi/3$ ($240^\\circ$), el fasor avanza por el III y IV cuadrante ($v > 0$) hasta $\\cos(\\omega t + \\phi) = 1/6$ en el IV cuadrante ($2\\pi - \\arccos(1/6)$):',
            formulaKatex: '\\omega t + \\frac{4\\pi}{3} = 2\\pi - \\arccos\\left(\\frac{1}{6}\\right)',
            substitutionKatex: 't = \\frac{\\frac{2\\pi}{3} - 1{,}4033}{\\pi / 4} = \\frac{0{,}6911\\text{ rad}}{0{,}7854\\text{ s}^{-1}}',
            resultKatex: 't \\approx 0{,}88\\text{ s}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fase del Movimiento en t = 25 s',
        questionPrompt: 'Evaluar la fase total $\\omega t + \\phi$ en $t = 25\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Fase Total',
            explanation: 'Sustituimos $\\omega = \\pi/4\\text{ s}^{-1}$, $t = 25\\text{ s}$ y $\\phi = 4\\pi/3$:',
            formulaKatex: '\\varphi(25\\text{ s}) = \\omega t + \\phi = \\frac{\\pi}{4}(25) + \\frac{4\\pi}{3}',
            substitutionKatex: '\\varphi(25\\text{ s}) = \\left(\\frac{25}{4} + \\frac{4}{3}\\right)\\pi = \\frac{91}{12}\\pi = 7{,}58\\overline{3}\\pi',
            resultKatex: '\\omega t + \\phi \\approx 7{,}58\\pi',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fase Inicial y Velocidad en la Representación Cosenoidal',
      formula: 'x_0 = A\\cos\\phi \\quad ; \\quad v_0 = -A\\omega\\sin\\phi \\quad ; \\quad \\varphi(t) = \\omega t + \\phi',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Cinemática del M.A.S. (pp. 34–35)',
    },
    examTraps: [
      {
        title: 'Tomar φ = 2π/3 sin verificar el signo de la velocidad inicial',
        explanation:
          'Tanto $2\\pi/3$ como $4\\pi/3$ tienen $\\cos\\phi = -1/2$, pero en $\\phi = 2\\pi/3$ resulta $v_0 = -A\\omega\\sin(2\\pi/3) < 0$. Como el móvil avanza hacia $+x$, corresponde $\\phi = 4\\pi/3$.',
        mistakeType: 'Ambigüedad de Cuadrante',
      },
      {
        title: 'Tomar A = 12 cm en lugar de A = 6 cm',
        explanation:
          'La longitud total de la trayectoria recorrida entre extremos vale $2A$, no $A$.',
        mistakeType: 'Confusión Amplitud vs Recorrido',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Dibujen siempre el círculo de referencia: el signo de $x_0$ fija el semiplano izquierdo o derecho, y el signo de $v_0$ decide entre la mitad superior ($v_0 < 0$) o inferior ($v_0 > 0$).',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-06',
        author: 'Julián K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Se puede expresar la fase inicial como -2π/3 en lugar de 4π/3?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Físicamente $\\phi = -2\\pi/3$ y $\\phi = +4\\pi/3$ son congruentes módulo $2\\pi$ y describen el mismo movimiento; la guía elige el valor positivo principal $\\phi \\in [0, 2\\pi)$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $A = 6\\text{ cm}$; $\\omega = 0{,}785\\text{ s}^{-1}$; $\\phi = 4\\pi/3$ · b) $t = 0{,}88\\text{ s}$ · c) $\\omega t + \\phi = 7{,}58\\pi$',
      katex: 'A = 6\\text{ cm},\\; \\omega = 0{,}785\\text{ s}^{-1},\\; \\phi = \\frac{4\\pi}{3} \\;;\\; t = 0{,}88\\text{ s} \\;;\\; \\omega t + \\phi = 7{,}58\\pi',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 7: RESORTE VERTICAL Y REACCIONES EN EL SOPORTE (ERRATA 0,2 N)
  // =========================================================================
  {
    id: 'moa-07',
    unitId: 'moa',
    number: 7,
    title: 'Problema 7: Resorte Vertical y Reacciones del Soporte',
    shortTitle: 'Reacciones extremas en resorte vertical',
    shortSummary: 'Un resorte de 30 cm y k = 4 N/m oscila con 20 g y amplitud 5 cm; hallar período, longitud de equilibrio y reacciones extremas del soporte.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resorte Vertical', 'Reacción del Soporte', 'Errata de Guía', 'M.A.S.'],
    statement: `Un resorte vertical de longitud natural $l_0 = 30\\text{ cm}$ y constante $k = 4\\text{ N/m}$ sostiene una masa $m = 20\\text{ g}$ que oscila armónicamente con amplitud $A = 5\\text{ cm}$ ($g = 10\\text{ m/s}^2$). Calcular: a) el período de oscilación; b) la longitud del resorte en la posición de equilibrio; c) los valores mínimo y máximo de la fuerza que el soporte superior ejerce sobre el resorte.`,
    initialData: [
      {
        label: 'Longitud natural',
        symbol: 'l_0',
        value: '30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Longitud sin deformar del resorte; coincide con el punto superior de esta oscilación.',
        mentionInStatement: '30\\text{ cm}',
      },
      {
        label: 'Constante elástica',
        symbol: 'k',
        value: '4',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Determina tanto el período como la fuerza elástica R = k(l - l_0).',
        mentionInStatement: '4\\text{ N/m}',
      },
      {
        label: 'Masa suspendida',
        symbol: 'm',
        value: '20',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Equivale a 0,02 kg; su peso es mg = 0,2 N.',
        mentionInStatement: '20\\text{ g}',
      },
      {
        label: 'Amplitud',
        symbol: 'A',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'La longitud oscila entre l_eq - 5 cm = 30 cm y l_eq + 5 cm = 40 cm.',
        mentionInStatement: '5\\text{ cm}',
      },
    ],
    simulation: {
      type: 'moa-vertical-spring-reactions',
      naturalLengthCm: 30,
      massG: 20,
      springK: 4,
      amplitudeCm: 5,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Resorte vertical en M.A.S. (Resumen p. 35): la reacción del techo iguala en módulo a la fuerza elástica $R = k(l - l_0) = mg + ky$, anulándose en $l = l_0$.',
      referenceSystem: 'Eje $+y$ hacia abajo desde $l_{\\text{eq}} = 35\\text{ cm}$ con amplitud $A = 5\\text{ cm}$ ($l \\in [30; 40]\\text{ cm}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $T = 2\\pi\\sqrt{m/k}$ → Sumar $\\Delta l_{\\text{eq}} = mg/k$ a $l_0$ → Evaluar $R_{\\min} = mg - kA$ y $R_{\\max} = mg + kA$.',
    },
    glossary: [
      {
        symbol: 'T',
        name: 'Período',
        description: 'Período T = 2π√(m/k) del sistema masa–resorte.',
        value: '0,44 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'l_{\\text{eq}}',
        name: 'Longitud de equilibrio',
        description: 'Longitud natural más el estiramiento estático mg/k.',
        value: '35 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R_{\\min}',
        name: 'Reacción mínima real',
        description: 'En el punto superior (l = l₀ = 30 cm) el resorte queda sin deformación: R_min = 0 N.',
        value: '0 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R_{\\max}',
        name: 'Reacción máxima',
        description: 'En el punto inferior (l = 40 cm, Δl = 0,10 m): R_max = mg + kA.',
        value: '0,4 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Período de Oscilación',
        questionPrompt: 'Calcular $T$ usando $m = 0{,}02\\text{ kg}$ y $k = 4\\text{ N/m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fórmula Canónica de Período',
            explanation: 'Aplicamos $T = 2\\pi\\sqrt{m/k}$ en unidades SI:',
            formulaKatex: 'T = 2\\pi\\sqrt{\\frac{m}{k}}',
            substitutionKatex: 'T = 2\\pi\\sqrt{\\frac{0{,}02\\text{ kg}}{4\\text{ N/m}}} = 2\\pi\\sqrt{0{,}005}\\text{ s} \\approx 0{,}444\\text{ s}',
            resultKatex: 'T \\approx 0{,}44\\text{ s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Longitud en la Posición de Equilibrio',
        questionPrompt: 'Determinar $l_{\\text{eq}}$ con $g = 10\\text{ m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Estiramiento Estático',
            explanation: 'Sumamos a $l_0 = 30\\text{ cm}$ el alargamiento provocado por el peso $mg = 0{,}2\\text{ N}$:',
            formulaKatex: '\\Delta l_{\\text{eq}} = \\frac{mg}{k} \\quad ; \\quad l_{\\text{eq}} = l_0 + \\Delta l_{\\text{eq}}',
            substitutionKatex: '\\Delta l_{\\text{eq}} = \\frac{0{,}02\\cdot 10}{4} = 0{,}05\\text{ m} = 5\\text{ cm} \\implies l_{\\text{eq}} = 30\\text{ cm} + 5\\text{ cm}',
            resultKatex: 'l_{\\text{eq}} = 35\\text{ cm}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Reacciones Mínima y Máxima del Soporte',
        questionPrompt: 'Calcular $R_{\\min}$ y $R_{\\max}$ en los extremos superior e inferior.',
        steps: [
          {
            stepNumber: 1,
            title: 'Tensión del Resorte en los Extremos de Oscilación',
            explanation:
              'La reacción del soporte iguala en módulo a la fuerza elástica $R = k(l - l_0) = mg + ky$ (con $+y$ hacia abajo desde el equilibrio):',
            formulaKatex: 'R_{\\min} = mg - kA \\quad ; \\quad R_{\\max} = mg + kA',
            substitutionKatex: 'R_{\\min} = 0{,}2\\text{ N} - 4(0{,}05)\\text{ N} = 0\\text{ N} \\quad ; \\quad R_{\\max} = 0{,}2\\text{ N} + 4(0{,}05)\\text{ N}',
            resultKatex: 'R_{\\min} = 0\\text{ N} \\quad ; \\quad R_{\\max} = 0{,}4\\text{ N}',
            didacticNotes: [
              'Errata oficial documentada en la guía: la hoja de respuestas imprime $R_{\\min} = 0{,}2\\text{ N}$ (valor que corresponde al equilibrio $mg$ y no al extremo superior). Como $l_{\\min} = l_{\\text{eq}} - A = 30\\text{ cm} = l_0$, la deformación es nula y la reacción mínima real es $R_{\\min} = 0\\text{ N}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tensión del Resorte Vertical y Reacción de Vínculo',
      formula: 'R(y) = k\\,(\\Delta l_{\\text{eq}} + y) = mg + ky \\quad (|y| \\le A)',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Sistema masa–resorte (p. 35)',
    },
    examTraps: [
      {
        title: 'Confundir la fuerza en el equilibrio (0,2 N) con la reacción mínima (0 N)',
        explanation:
          'Al llegar al extremo superior ($y = -5\\text{ cm}$), el resorte vuelve exactamente a su longitud natural $l_0 = 30\\text{ cm}$, por lo que no ejerce fuerza sobre el techo: $R_{\\min} = 0\\text{ N}$.',
        mistakeType: 'Errata de Guía / Concepto de Equilibrio',
      },
      {
        title: 'Olvidar sumar el peso mg en R_max',
        explanation:
          'En el extremo inferior el estiramiento total es $\\Delta l_{\\text{eq}} + A = 10\\text{ cm}$, por lo que $R_{\\max} = 4\\cdot 0{,}10 = 0{,}4\\text{ N}$, el doble del peso.',
        mistakeType: 'Omisión de Elongación Estática',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para hallar la reacción en el techo calculen siempre $R = k(l - l_0)$ con el largo instantáneo $l$: en el punto más alto $l = 30\\text{ cm} = l_0$, de modo que $R_{\\min}$ vale cero.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-07',
        author: 'Martina D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué la respuesta impresa dice R_min = 0,2 N si la cuenta da 0 N?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es una errata conocida de la guía impresa (confunde el peso $mg = 0{,}2\\text{ N}$ en el equilibrio con la reacción mínima). Físicamente en $l = l_0$ la fuerza elástica es $0\\text{ N}$.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $T = 0{,}44\\text{ s}$ · b) $l_{\\text{eq}} = 35\\text{ cm}$ · c) $R_{\\min} = 0\\text{ N}$ (errata impresa en guía: $0{,}2\\text{ N}$); $R_{\\max} = 0{,}4\\text{ N}$',
      katex: 'T = 0{,}44\\text{ s} \\,;\\; l_{\\text{eq}} = 35\\text{ cm} \\,;\\; R_{\\min} = 0\\text{ N} \\,;\\; R_{\\max} = 0{,}4\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 8: COMPARACIÓN VERTICAL VS HORIZONTAL (ERRATAS 1,5 m/s Y UNIDADES)
  // =========================================================================
  {
    id: 'moa-08',
    unitId: 'moa',
    number: 8,
    title: 'Problema 8: Oscilación Vertical vs Horizontal',
    shortTitle: 'Resorte vertical vs horizontal en MAS',
    shortSummary: 'Comparar las oscilaciones vertical y horizontal de un bloque de 1 kg sujeto a un resorte de 25 N/m con amplitud 10 cm: hallar v máx y T.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Resorte Horizontal', 'Resorte Vertical', 'Invarianza del Período', 'Errata de Guía'],
    statement: `Un cuerpo de masa $m = 1\\text{ kg}$ cuelga de un resorte de constante $k = 25\\text{ N/m}$ y oscila verticalmente con amplitud $A = 10\\text{ cm}$. Calcular: a) la velocidad máxima; b) el período de oscilación; c) ¿cuáles serían la velocidad máxima y el período si el mismo cuerpo oscilara horizontalmente sin rozamiento con igual amplitud?`,
    initialData: [
      {
        label: 'Masa del bloque',
        symbol: 'm',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial que entra en ω = √(k/m).',
        mentionInStatement: '1\\text{ kg}',
      },
      {
        label: 'Constante elástica',
        symbol: 'k',
        value: '25',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Define la rigidez del resorte en ambas configuraciones.',
        mentionInStatement: '25\\text{ N/m}',
      },
      {
        label: 'Amplitud',
        symbol: 'A',
        value: '10',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Equivale a 0,10 m; determina v_max = ω·A = 0,5 m/s.',
        mentionInStatement: '10\\text{ cm}',
      },
    ],
    simulation: {
      type: 'moa-vertical-horizontal-spring',
      massKg: 1,
      springK: 25,
      amplitudeM: 0.1,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Invarianza del sistema masa–resorte (Resumen p. 35): $\\omega = \\sqrt{k/m}$, $T = 2\\pi/\\omega$ y $v_{\\max} = \\omega A$ no dependen de la gravedad ni de la inclinación del resorte.',
      referenceSystem: 'Comparación entre eje vertical (origen en $l_{\\text{eq}}$ desplazado $mg/k$) y eje horizontal sin roce (origen en $l_0$), ambos con amplitud $A = 0{,}10\\text{ m}$.',
      roadmap: 'Calcular $\\omega = \\sqrt{k/m}$ → Obtener $v_{\\max} = \\omega A$ y $T = 2\\pi/\\omega$ → Verificar identidad para el montaje horizontal.',
    },
    glossary: [
      {
        symbol: '\\omega',
        name: 'Frecuencia angular',
        description: 'Pulsación √(k/m) idéntica en montaje vertical y horizontal.',
        value: '5 s⁻¹',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_{\\max}',
        name: 'Velocidad máxima',
        description: 'Valor ω·A al cruzar la posición de equilibrio.',
        value: '0,5 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Período',
        description: 'Duración de un ciclo completo 2π√(m/k), independiente de g.',
        value: '1,256 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Máxima en Oscilación Vertical',
        questionPrompt: 'Determinar $v_{\\max} = \\omega A$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de ω y Velocidad en el Equilibrio',
            explanation:
              'Calculamos $\\omega = \\sqrt{k/m} = 5\\text{ s}^{-1}$ y multiplicamos por $A = 0{,}10\\text{ m}$:',
            formulaKatex: '\\omega = \\sqrt{\\frac{k}{m}} \\quad ; \\quad v_{\\max} = \\omega A',
            substitutionKatex: '\\omega = \\sqrt{\\frac{25\\text{ N/m}}{1\\text{ kg}}} = 5\\text{ s}^{-1} \\implies v_{\\max} = 5\\text{ s}^{-1}\\cdot 0{,}10\\text{ m}',
            resultKatex: 'v_{\\max} = 0{,}5\\text{ m/s}',
            didacticNotes: [
              'Errata oficial en a): la hoja de respuestas de la guía imprime erróneamente $v = 1{,}5\\text{ m/s}$ en el inciso a), aunque en el inciso c) sí imprime el valor correcto $v = 0{,}5\\text{ m/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Período de Oscilación Vertical',
        questionPrompt: 'Calcular $T = 2\\pi/\\omega$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del Período en Segundos',
            explanation: 'Con $\\omega = 5\\text{ s}^{-1}$ y $\\pi \\approx 3{,}14$ (valor exacto $1{,}2566\\text{ s}$):',
            formulaKatex: 'T = 2\\pi\\sqrt{\\frac{m}{k}} = \\frac{2\\pi}{\\omega}',
            substitutionKatex: 'T = \\frac{2\\pi}{5\\text{ s}^{-1}} \\approx \\frac{6{,}28}{5}\\text{ s}',
            resultKatex: 'T = 1{,}256\\text{ s} \\;(\\text{exacto } 1{,}257\\text{ s})',
            didacticNotes: [
              'Errata de unidades en la guía: imprime $1{,}256\\text{ 1/s}$ en b) y $1{,}256\\text{ m/s}$ en c), pero la unidad física del período es el segundo ($\\text{s}$).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Comparación con el Caso Horizontal',
        questionPrompt: 'Determinar $v_{\\max}$ y $T$ en oscilación horizontal sin fricción.',
        steps: [
          {
            stepNumber: 1,
            title: 'Invarianza Respecto a la Gravedad',
            explanation:
              'La gravedad constante solo desplaza el punto de equilibrio vertical en $\\Delta l_{\\text{eq}} = mg/k = 0{,}4\\text{ m}$, sin alterar la frecuencia angular $\\omega = \\sqrt{k/m}$ ni $v_{\\max} = \\omega A$:',
            formulaKatex: 'T_{\\text{horiz}} = T_{\\text{vert}} = 2\\pi\\sqrt{\\frac{m}{k}} \\quad ; \\quad v_{\\max,\\text{horiz}} = v_{\\max,\\text{vert}} = \\omega A',
            substitutionKatex: 'v_{\\max} = 5\\cdot 0{,}10 = 0{,}5\\text{ m/s} \\quad ; \\quad T = \\frac{2\\pi}{5} \\approx 1{,}256\\text{ s}',
            resultKatex: 'v_{\\max} = 0{,}5\\text{ m/s} \\quad ; \\quad T = 1{,}256\\text{ s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Independencia de T y ω Respecto de la Orientación del Resorte',
      formula: '\\omega = \\sqrt{\\frac{k}{m}} \\quad ; \\quad T = 2\\pi\\sqrt{\\frac{m}{k}} \\quad ; \\quad v_{\\max} = \\omega A',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Sistema masa–resorte (p. 35)',
    },
    examTraps: [
      {
        title: 'Creer que el peso cambia el período de un resorte vertical',
        explanation:
          'El período $T = 2\\pi\\sqrt{m/k}$ depende solo de $m$ y $k$. Un resorte vertical oscila con el mismo período en la Tierra, en la Luna o horizontalmente.',
        mistakeType: 'Error Conceptual',
      },
      {
        title: 'Copiar el error de tipeo 1,5 m/s o las unidades 1/s y m/s de la guía',
        explanation:
          'Tanto en a) como en c) el producto $5\\text{ s}^{-1}\\cdot 0{,}1\\text{ m}$ da $0{,}5\\text{ m/s}$, y el período siempre se expresa en segundos ($\\text{s}$).',
        mistakeType: 'Erratas de Guía',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Recuerden siempre: la fuerza constante de la gravedad corre el centro de oscilación del resorte vertical, pero nunca modifica ni $\\omega$, ni $T$, ni la velocidad máxima para igual amplitud.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-08',
        author: 'Federico L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la guía dice 1,5 m/s en el inciso a y 0,5 m/s en el c si la amplitud es la misma?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es una errata tipográfica en el inciso a) de la guía impresa: $\\omega = 5\\text{ s}^{-1}$ y $A = 0{,}1\\text{ m}$, por lo tanto $v_{\\max} = 0{,}5\\text{ m/s}$ en ambos incisos.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v_{\\max} = 0{,}5\\text{ m/s}$ (errata impresa: $1{,}5\\text{ m/s}$) · b) $T = 1{,}256\\text{ s}$ (errata de unidad: $\\text{1/s}$) · c) $v_{\\max} = 0{,}5\\text{ m/s}$; $T = 1{,}256\\text{ s}$',
      katex: 'v_{\\max} = 0{,}5\\text{ m/s} \\quad ; \\quad T = 1{,}256\\text{ s}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 9: PÉNDULO IDEAL L = 2 M, m = 0,5 KG, THETA_MAX = 6°
  // =========================================================================
  {
    id: 'moa-09',
    unitId: 'moa',
    number: 9,
    title: 'Problema 9: Péndulo Simple — Energía Cinética y Tensiones Extremas',
    shortTitle: 'Péndulo ideal: energía y reacciones',
    shortSummary: 'Un péndulo de 2 m y 0,5 kg oscila con amplitud angular de 6°; hallar el período, la energía cinética máxima y las tensiones mínima y máxima.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Péndulo Ideal', 'Pequeñas Oscilaciones', 'Energía Mecánica', 'Tensión del Hilo'],
    statement: `Un péndulo ideal de longitud $L = 2\\text{ m}$ y masa $m = 0{,}5\\text{ kg}$ oscila con una amplitud angular de $6^\\circ$ ($g = 10\\text{ m/s}^2$). Calcular: a) el período y la amplitud en radianes; b) la energía cinética máxima; c) las reacciones mínima y máxima del hilo.`,
    initialData: [
      {
        label: 'Longitud del péndulo',
        symbol: 'L',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia del punto de suspensión al centro de masa; fija T = 2π√(L/g).',
        mentionInStatement: '2\\text{ m}',
      },
      {
        label: 'Masa pendular',
        symbol: 'm',
        value: '0,5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Interviene en el peso mg = 5 N, la energía cinética y la tensión del hilo.',
        mentionInStatement: '0{,}5\\text{ kg}',
      },
      {
        label: 'Amplitud angular',
        symbol: '\\theta_{\\max}',
        value: '6',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo pequeño (< 10°), válido para la aproximación armónica; equivale a π/30 rad.',
        mentionInStatement: '6^\\circ',
      },
    ],
    simulation: {
      type: 'moa-simple-pendulum-tension',
      lengthM: 2,
      massKg: 0.5,
      maxAngleDeg: 6,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Péndulo ideal en pequeñas oscilaciones ($\\theta_{\\max} = 6^\\circ$): $T = 2\\pi\\sqrt{L/g}$ (Resumen p. 35), conservación de energía para $E_{c,\\max}$ y dinámica radial para $R_{\\min}$ y $R_{\\max}$.',
      referenceSystem: 'Coordenada angular $\\theta$ medida desde la vertical inferior, amplitudes en radianes ($6^\\circ = \\pi/30\\text{ rad}$), nivel $h = 0$ en el punto más bajo y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $T$ y $A$ en radianes → Hallar $E_{c,\\max} = m g L(1 - \\cos 6^\\circ)$ → Plantear $R - mg\\cos\\theta = m v^2/L$ en extremos y vertical.',
    },
    glossary: [
      {
        symbol: 'T',
        name: 'Período pendular',
        description: 'Período en régimen de pequeñas oscilaciones: 2π√(L/g).',
        value: '2,8 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E_{c,\\max}',
        name: 'Energía cinética máxima',
        description: 'Igual a la energía potencial gravitatoria inicial mgL(1 - cos θ_max).',
        value: '0,0547 J',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R_{\\min}',
        name: 'Tensión mínima (extremos)',
        description: 'En θ = θ_max la velocidad es nula: R_min = mg cos(6°).',
        value: '4,97 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R_{\\max}',
        name: 'Tensión máxima (vertical)',
        description: 'En θ = 0 la tensión suma peso más fuerza centrípeta: mg(3 - 2 cos 6°).',
        value: '5,055 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Período y Amplitud Angular en Radianes',
        questionPrompt: 'Calcular $T$ y convertir $\\theta_{\\max} = 6^\\circ$ a radianes.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fórmula del Péndulo Ideal y Conversión Angular',
            explanation:
              'Con $g = 10\\text{ m/s}^2$, aplicamos $T = 2\\pi\\sqrt{L/g}$ y convertimos $6^\\circ$ multiplicando por $\\pi/180^\\circ$:',
            formulaKatex: 'T = 2\\pi\\sqrt{\\frac{L}{g}} \\quad ; \\quad A = \\theta_{\\max}\\cdot\\frac{\\pi}{180^\\circ}',
            substitutionKatex: 'T = 2\\pi\\sqrt{\\frac{2}{10}} \\approx 2{,}81\\text{ s} \\quad ; \\quad A = 6^\\circ\\cdot\\frac{\\pi}{180^\\circ} = \\frac{\\pi}{30}\\text{ rad}',
            resultKatex: 'T \\approx 2{,}8\\text{ s} \\quad ; \\quad A = 0{,}1047\\text{ rad}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Energía Cinética Máxima',
        questionPrompt: 'Hallar $E_{c,\\max}$ al pasar por la posición más baja.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Energía Mecánica',
            explanation:
              'En el punto más bajo toda la energía potencial gravitatoria inicial $\\Delta h = L(1 - \\cos\\theta_{\\max})$ se transforma en energía cinética:',
            formulaKatex: 'E_{c,\\max} = m g L (1 - \\cos\\theta_{\\max}) \\approx \\frac{1}{2}m g L\\,\\theta_{\\max}^2',
            substitutionKatex: 'E_{c,\\max} = 0{,}5\\cdot 10\\cdot 2\\,(1 - \\cos 6^\\circ) \\approx 0{,}05478\\text{ J}',
            resultKatex: 'E_{c,\\max} \\approx 0{,}0547\\text{ J}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Reacciones Mínima y Máxima del Hilo',
        questionPrompt: 'Determinar $R_{\\min}$ en los extremos y $R_{\\max}$ en la vertical.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dinámica Radial en los Extremos y en el Punto Más Bajo',
            explanation:
              'En $\\theta = 6^\\circ$, $v = 0$ y $a_n = 0$, luego $R_{\\min} = mg\\cos 6^\\circ$. En $\\theta = 0^\\circ$, $R_{\\max} - mg = \\frac{mv_{\\max}^2}{L} = \\frac{2E_{c,\\max}}{L}$:',
            formulaKatex: 'R_{\\min} = mg\\cos\\theta_{\\max} \\quad ; \\quad R_{\\max} = mg + \\frac{2E_{c,\\max}}{L} = mg(3 - 2\\cos\\theta_{\\max})',
            substitutionKatex: 'R_{\\min} = 5\\cos 6^\\circ \\approx 4{,}973\\text{ N} \\quad ; \\quad R_{\\max} = 5 + \\frac{2(0{,}05478)}{2} = 5 + 0{,}0548',
            resultKatex: 'R_{\\min} = 4{,}97\\text{ N} \\quad ; \\quad R_{\\max} = 5{,}055\\text{ N}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Péndulo Ideal: Período, Energía y Dinámica Radial',
      formula: 'T = 2\\pi\\sqrt{\\frac{L}{g}} \\quad ; \\quad E_{c,\\max} = mgL(1 - \\cos\\theta_{\\max}) \\quad ; \\quad R - mg\\cos\\theta = \\frac{mv^2}{L}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Péndulo ideal (p. 35)',
    },
    examTraps: [
      {
        title: 'Suponer que la tensión del hilo vale mg en la posición vertical',
        explanation:
          'Al pasar por el punto más bajo la masa posee velocidad máxima y describe un arco de radio $L$, por lo que existe aceleración centrípeta hacia arriba: $R_{\\max} = mg + mv^2/L > mg$.',
        mistakeType: 'Error en Dinámica Circular',
      },
      {
        title: 'Usar grados en lugar de radianes dentro de 1/2 m g L θ²',
        explanation:
          'La aproximación $1 - \\cos\\theta \\approx \\theta^2/2$ exige obligatoriamente $\\theta$ en radianes ($0{,}1047\\text{ rad}$), nunca $6^\\circ$.',
        mistakeType: 'Error de Unidades Angulares',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para pequeñas amplitudes usen $1 - \\cos\\theta$ con precisión de 5 decimales o directamente $E_{c,\\max}/L$ para sumar la componente centrípeta $\\Delta R = 2E_{c,\\max}/L = 0{,}055\\text{ N}$ al peso $5\\text{ N}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-09',
        author: 'Valentín S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿La reacción del hilo sobre la masa tiene el mismo módulo que la reacción del techo sobre el hilo?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí, al ser un hilo ideal inextensible y de masa despreciable, la tensión se transmite íntegramente con el mismo módulo en ambos extremos.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $T = 2{,}8\\text{ s}$; $A = 0{,}1047\\text{ rad}$ · b) $E_c = 0{,}0547\\text{ J}$ · c) $R_{\\min} = 4{,}97\\text{ N}$; $R_{\\max} = 5{,}055\\text{ N}$',
      katex: 'T = 2{,}8\\text{ s},\\; A = 0{,}1047\\text{ rad} \\;;\\; E_{c,\\max} = 0{,}0547\\text{ J} \\;;\\; R_{\\min} = 4{,}97\\text{ N},\\; R_{\\max} = 5{,}055\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 10: ENERGÍA CINÉTICA Y POTENCIAL EN RESORTE VERTICAL EN MAS
  // =========================================================================
  {
    id: 'moa-10',
    unitId: 'moa',
    number: 10,
    title: 'Problema 10: Reparto Energético en un Resorte en M.A.S.',
    shortTitle: 'Energía cinética y potencial en MAS',
    shortSummary: 'En un resorte vertical en movimiento armónico simple, hallar las fracciones de energía en x = A/2 y los puntos e instantes donde Ec = Ep.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Energía Mecánica', 'Energía Cinética', 'Energía Potencial', 'M.A.S.'],
    statement: `Un cuerpo suspendido de un resorte vertical describe un movimiento armónico simple de ecuación $x(t) = A\\cos(\\omega t + \\phi)$ medido desde el equilibrio. Calcular: a) las fracciones de energía mecánica que corresponden a energía cinética y energía potencial cuando $x = A/2$; b) las posiciones e instantes en que la energía cinética iguala a la energía potencial.`,
    initialData: [
      {
        label: 'Elongación de estudio',
        symbol: 'x',
        value: 'A/2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Mitad de la amplitud respecto del equilibrio; fija Ep/E_M = (x/A)² = 1/4.',
        mentionInStatement: 'A/2',
      },
      {
        label: 'Energía mecánica total',
        symbol: 'E_M',
        value: '\\frac{1}{2}kA^2',
        unit: 'J',
        colorKey: 'force',
        whyThisData: 'Constante de movimiento suma de Ec y Ep en el sistema conservativo.',
        mentionInStatement: 'movimiento armónico simple',
      },
    ],
    simulation: {
      type: 'moa-energy-partition',
      amplitudeCm: 10,
      omegaRadS: 4,
      phaseRad: 0,
    },
    strategy: {
      phenomenon: 'Conservación de la energía mecánica en M.A.S. (Resumen p. 35): $E_M = \\frac{1}{2}kA^2$, $E_p = \\frac{1}{2}kx^2$ y $E_c = E_M - E_p$ medidos respecto al equilibrio estático.',
      referenceSystem: 'Elongación $x(t) = A\\cos(\\omega t + \\phi)$ medida desde la posición de equilibrio del resorte vertical, donde la energía potencial efectiva es puramente cuadrática.',
      roadmap: 'Calcular $E_p/E_M = (x/A)^2$ y $E_c/E_M$ en $x = A/2$ → Imponer $E_p = \\frac{1}{2}E_M$ para hallar $x = \\pm A\\sqrt{2}/2$ e instantes.',
    },
    glossary: [
      {
        symbol: 'E_p',
        name: 'Energía potencial efectiva',
        description: 'Energía ½ k x² medida respecto al equilibrio estático.',
        value: '¼ E_M en x = A/2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E_c',
        name: 'Energía cinética',
        description: 'Energía ½ m v² = ½ k (A² - x²).',
        value: '¾ E_M en x = A/2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x_{\\text{eq}}',
        name: 'Posiciones de equipartición',
        description: 'Puntos simétricos x = ±A√2/2 donde Ec = Ep = ½ E_M.',
        value: '± A√2 / 2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Fracciones de Energía en x = A/2',
        questionPrompt: 'Expresar $E_c$ y $E_p$ en función de $E_M$ cuando $x = A/2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Potencial y Cinética por Conservación',
            explanation:
              'La energía mecánica total es $E_M = \\frac{1}{2}kA^2$. En $x = A/2$:',
            formulaKatex: 'E_p = \\frac{1}{2}k x^2 = \\left(\\frac{x}{A}\\right)^2 E_M \\quad ; \\quad E_c = E_M - E_p',
            substitutionKatex: 'E_p = \\left(\\frac{1}{2}\\right)^2 E_M = \\frac{1}{4}E_M \\quad ; \\quad E_c = E_M - \\frac{1}{4}E_M',
            resultKatex: 'E_c = \\frac{3}{4}E_M \\quad ; \\quad E_p = \\frac{1}{4}E_M',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Posiciones e Instantes de Equipartición (Ec = Ep)',
        questionPrompt: 'Determinar $x$ y $t$ cuando $E_c = E_p = \\frac{1}{2}E_M$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simetría Espacial y Condición Temporal General',
            explanation:
              'Igualando $E_p = \\frac{1}{2}E_M$ resulta $(x/A)^2 = 1/2$, que admite las dos soluciones simétricas $x = \\pm A\\frac{\\sqrt{2}}{2}$. En la ecuación $x(t) = A\\cos(\\omega t + \\phi)$:',
            formulaKatex: '\\cos(\\omega t + \\phi) = \\pm\\frac{\\sqrt{2}}{2} \\implies \\omega t + \\phi = \\frac{\\pi}{4} + k\\frac{\\pi}{2} \\quad (k \\in \\mathbb{Z})',
            substitutionKatex: 't_k = \\left(\\frac{\\pi}{4} + k\\frac{\\pi}{2} - \\phi\\right)\\frac{1}{\\omega} \\ge 0 \\quad ; \\quad \\text{rama } k=0:\\; t = \\left(\\frac{\\pi}{4} - \\phi\\right)\\frac{1}{\\omega}',
            resultKatex: 'x = \\pm A\\frac{\\sqrt{2}}{2} \\quad ; \\quad t = \\left(\\frac{\\pi}{4} + k\\frac{\\pi}{2} - \\phi\\right)\\frac{1}{\\omega}',
            didacticNotes: [
              'Nota sobre la respuesta de la guía: imprime únicamente la raíz positiva $x = +A\\frac{\\sqrt{2}}{2}$ y el instante particular para $k = 0$: $t = (\\frac{\\pi}{4} - \\phi)\\frac{1}{\\omega}$ (válido si $\\phi \\le \\pi/4$). En rigor existen cuatro instantes por período en ambas posiciones simétricas $\\pm A\\frac{\\sqrt{2}}{2}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de Energía en el Oscilador Armónico',
      formula: 'E_M = \\frac{1}{2}kA^2 = \\frac{1}{2}mv^2 + \\frac{1}{2}kx^2 \\quad ; \\quad \\frac{E_p}{E_M} = \\left(\\frac{x}{A}\\right)^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Dinámica y energía del M.A.S. (p. 35)',
    },
    examTraps: [
      {
        title: 'Suponer que en x = A/2 la energía se reparte 50% y 50%',
        explanation:
          'Como $E_p$ depende cuadráticamente de $x$, en $x = A/2$ la energía potencial es solo $1/4$ ($25\\%$), y la equipartición $50\\%/50\\%$ ocurre en $x = \\pm A\\sqrt{2}/2 \\approx \\pm 0{,}707 A$.',
        mistakeType: 'Error de Linealidad',
      },
      {
        title: 'Olvidar la solución negativa x = -A√2/2 y los cruces periódicos',
        explanation:
          'Por simetría de la parábola potencial, $E_c = E_p$ se cumple cuatro veces por período: dos veces en $+0{,}707 A$ y dos en $-0{,}707 A$.',
        mistakeType: 'Solución Incompleta',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Recuerden que al medir $x$ desde la posición de equilibrio del resorte vertical, la energía potencial gravitatoria y el término cruzado elástico se cancelan, quedando una energía potencial efectiva puramente cuadrática $\\frac{1}{2}kx^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-10',
        author: 'Paula R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En el inciso b qué pasa si φ es mayor que π/4 en la fórmula de la guía?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Si $\\phi > \\pi/4$, el término $k = 0$ da $t < 0$; el primer instante físico $t \\ge 0$ se obtiene aumentando el entero $k$ en $\\omega t + \\phi = \\frac{\\pi}{4} + k\\frac{\\pi}{2}$ hasta que $t \\ge 0$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $E_c = \\frac{3}{4}E_M$; $E_p = \\frac{1}{4}E_M$ · b) $x = \\pm A\\frac{\\sqrt{2}}{2}$; $t = (\\frac{\\pi}{4} + k\\frac{\\pi}{2} - \\phi)/\\omega$ (guía: $+A\\frac{\\sqrt{2}}{2}$ y $k=0$)',
      katex: 'E_c = \\frac{3}{4}E_M,\\; E_p = \\frac{1}{4}E_M \\;;\\; x = \\pm A\\frac{\\sqrt{2}}{2},\\; t = \\left(\\frac{\\pi}{4} + k\\frac{\\pi}{2} - \\phi\\right)\\frac{1}{\\omega}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 11: PÉNDULO SIMPLE DE 500 G, L = 1 M, THETA_0 = 7°
  // =========================================================================
  {
    id: 'moa-11',
    unitId: 'moa',
    number: 11,
    title: 'Problema 11: Péndulo de 1 m — Período y Velocidad Máxima',
    shortTitle: 'Péndulo ideal: período y v máxima',
    shortSummary: 'Un péndulo simple de 500 g y longitud 1 m se suelta desde 7°; calcular su período de oscilación y su velocidad máxima al pasar por el centro.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Péndulo Ideal', 'Conservación de Energía', 'Velocidad Máxima'],
    statement: `Un péndulo simple está formado por una esfera de masa $m = 500\\text{ g}$ suspendida de un hilo de longitud $L = 1\\text{ m}$. Se lo aparta $\\theta_0 = 7^\\circ$ de la vertical y se lo suelta desde el reposo ($g = 10\\text{ m/s}^2$). Calcular: a) el período de oscilación; b) la velocidad máxima de la esfera.`,
    initialData: [
      {
        label: 'Masa de la esfera',
        symbol: 'm',
        value: '500',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Dato adicional; ni el período ideal ni la velocidad máxima dependen de la masa.',
        mentionInStatement: '500\\text{ g}',
      },
      {
        label: 'Longitud del hilo',
        symbol: 'L',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Determina T = 2π√(L/g) y el desnivel Δh = L(1 - cos θ₀).',
        mentionInStatement: '1\\text{ m}',
      },
      {
        label: 'Ángulo inicial',
        symbol: '\\theta_0',
        value: '7',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Equivale a 0,1222 rad; satisface pequeñas oscilaciones.',
        mentionInStatement: '7^\\circ',
      },
    ],
    simulation: {
      type: 'moa-simple-pendulum-vmax',
      massKg: 0.5,
      lengthM: 1,
      maxAngleDeg: 7,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Péndulo ideal de longitud $L = 1\\text{ m}$ liberado desde $\\theta_0 = 7^\\circ$: tanto $T = 2\\pi\\sqrt{L/g}$ como $v_{\\max} = \\sqrt{2gL(1-\\cos\\theta_0)}$ son independientes de la masa.',
      referenceSystem: 'Eje angular desde la vertical inferior, nivel de energía potencial $h = 0$ en $\\theta = 0^\\circ$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $T = 2\\pi\\sqrt{L/g}$ → Igualar $E_{c,\\max} = E_{PG,0}$ en $\\theta = 0^\\circ$ para despejar $v_{\\max}$.',
    },
    glossary: [
      {
        symbol: 'T',
        name: 'Período del péndulo',
        description: 'Independiente de la masa: T = 2π√(L/g).',
        value: '1,99 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_{\\max}',
        name: 'Velocidad máxima',
        description: 'Rapidez en la vertical θ = 0°: √(2gL(1 - cos θ₀)).',
        value: '0,386 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Período de Oscilación',
        questionPrompt: 'Calcular $T = 2\\pi\\sqrt{L/g}$ con $g = 10\\text{ m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de la Fórmula de Péndulo Ideal',
            explanation: 'Sustituyendo $L = 1\\text{ m}$ y $g = 10\\text{ m/s}^2$:',
            formulaKatex: 'T = 2\\pi\\sqrt{\\frac{L}{g}}',
            substitutionKatex: 'T = 2\\pi\\sqrt{\\frac{1\\text{ m}}{10\\text{ m/s}^2}} = \\frac{2\\pi}{\\sqrt{10}}\\text{ s} \\approx 1{,}987\\text{ s}',
            resultKatex: 'T \\approx 1{,}99\\text{ s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Máxima en el Punto Más Bajo',
        questionPrompt: 'Determinar $v_{\\max}$ por conservación energética o por $v_{\\max} = \\omega L \\theta_0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Energía Mecánica',
            explanation:
              'Igualando $\\frac{1}{2}m v_{\\max}^2 = m g L(1 - \\cos 7^\\circ)$ (nótese que en aproximación armónica $\\sqrt{gL}\\,\\theta_0 = 0{,}3864\\text{ m/s}$ coincide con 3 cifras):',
            formulaKatex: 'v_{\\max} = \\sqrt{2 g L (1 - \\cos\\theta_0)}',
            substitutionKatex: 'v_{\\max} = \\sqrt{2\\cdot 10\\cdot 1\\,(1 - \\cos 7^\\circ)} = \\sqrt{20\\cdot 0{,}007454}',
            resultKatex: 'v_{\\max} \\approx 0{,}386\\text{ m/s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Péndulo Ideal — Período y Velocidad Máxima',
      formula: 'T = 2\\pi\\sqrt{\\frac{L}{g}} \\quad ; \\quad v_{\\max} = \\sqrt{2gL(1 - \\cos\\theta_0)} \\approx \\sqrt{gL}\\,\\theta_0',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Péndulo ideal (p. 35)',
    },
    examTraps: [
      {
        title: 'Incluir la masa m = 0,5 kg dentro de T o v_max',
        explanation:
          'Tanto el período como la rapidez máxima pendular son independientes de la masa; esta solo se da para verificar si aparece algún pedido posterior de energía o tensión.',
        mistakeType: 'Distractor de Enunciado',
      },
      {
        title: 'Usar g = 9,8 m/s² y obtener T = 2,01 s',
        explanation:
          'La guía adopta $g = 10\\text{ m/s}^2$, que arroja $1{,}987\\text{ s} \\approx 1{,}99\\text{ s}$.',
        mistakeType: 'Convención Gravitatoria',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para ángulos menores a $10^\\circ$, calcular $v_{\\max} = \\omega s_{\\max} = \\sqrt{g/L}\\,(L\\theta_0)$ da prácticamente el mismo resultado que la conservación exacta de energía.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-11',
        author: 'Ignacio T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Cómo verifico el redondeo de 1 - cos(7°) en la calculadora?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No redondeen $\\cos 7^\\circ$ a dos decimales porque daría $1 - 0{,}99 = 0{,}01$; trabajen con toda la memoria de la calculadora ($\\cos 7^\\circ \\approx 0{,}992546$).',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $T = 1{,}99\\text{ s}$ · b) $v_{\\max} = 0{,}386\\text{ m/s}$',
      katex: 'T = 1{,}99\\text{ s} \\quad ; \\quad v_{\\max} = 0{,}386\\text{ m/s}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 12: PÉNDULO DE T = 4 S EN LA TIERRA Y EN LA LUNA (g_L = g_T / 6)
  // =========================================================================
  {
    id: 'moa-12',
    unitId: 'moa',
    number: 12,
    title: 'Problema 12: Péndulo de 4 s en la Tierra y en la Luna',
    shortTitle: 'Péndulo de período 4 s en Tierra y Luna',
    shortSummary: 'Calcular la longitud que debe tener un péndulo ideal de período 4 s en la superficie terrestre y en la Luna donde la gravedad es g/6.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Péndulo Ideal', 'Gravedad Lunar', 'Proporcionalidad'],
    statement: `Calcular la longitud que debe poseer un péndulo ideal para que su período de oscilación sea $T = 4\\text{ s}$: a) en la Tierra ($g_T = 10\\text{ m/s}^2$); b) en la Luna, donde la aceleración gravitatoria es $g_L = g_T / 6$.`,
    initialData: [
      {
        label: 'Período deseado',
        symbol: 'T',
        value: '4',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Fija la relación L = g (T / 2π)².',
        mentionInStatement: '4\\text{ s}',
      },
      {
        label: 'Gravedad terrestre',
        symbol: 'g_T',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor estándar adoptado por la guía para la superficie terrestre.',
        mentionInStatement: 'g_T',
      },
      {
        label: 'Relación lunar',
        symbol: 'g_L',
        value: 'g_T / 6',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Al mantenerse T constante, L es directamente proporcional a g (L_L = L_T / 6).',
        mentionInStatement: 'g_T / 6',
      },
    ],
    simulation: {
      type: 'moa-earth-moon-pendulum',
      periodS: 4,
      gravityEarth: 10,
      gravityRatio: 1 / 6,
    },
    strategy: {
      phenomenon: 'Péndulo ideal de período fijo $T = 4\\text{ s}$ (Resumen p. 35): a período constante la longitud resulta directamente proporcional a la gravedad local ($L \\propto g$).',
      referenceSystem: 'Péndulo simple en pequeñas oscilaciones en Tierra ($|g_T| = 10\\text{ m/s}^2$) y en Luna ($g_L = g_T/6$).',
      roadmap: 'Despejar $L_T = g_T (T/2\\pi)^2$ → Dividir por $6$ usando proporcionalidad directa para obtener $L_L$.',
    },
    glossary: [
      {
        symbol: 'L_T',
        name: 'Longitud en la Tierra',
        description: 'Longitud necesaria para T = 4 s bajo g_T = 10 m/s².',
        value: '4,05 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_L',
        name: 'Longitud en la Luna',
        description: 'Longitud reducida en factor 6 para conservar T = 4 s.',
        value: '0,68 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Longitud del Péndulo en la Tierra',
        questionPrompt: 'Despejar $L_T$ de $T = 2\\pi\\sqrt{L_T/g_T}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje de Longitud',
            explanation: 'Elevando al cuadrado la fórmula del período pendular:',
            formulaKatex: 'T = 2\\pi\\sqrt{\\frac{L_T}{g_T}} \\implies L_T = g_T\\left(\\frac{T}{2\\pi}\\right)^2',
            substitutionKatex: 'L_T = 10\\cdot\\left(\\frac{4}{2\\pi}\\right)^2 = \\frac{40}{\\pi^2}\\text{ m} \\approx 4{,}053\\text{ m}',
            resultKatex: 'L_T \\approx 4{,}05\\text{ m}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Longitud del Péndulo en la Luna',
        questionPrompt: 'Calcular $L_L$ para $g_L = g_T/6$ conservando $T = 4\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Proporcionalidad Directa L ∝ g a Período Constante',
            explanation: 'Dividiendo la longitud terrestre por $6$:',
            formulaKatex: 'L_L = g_L\\left(\\frac{T}{2\\pi}\\right)^2 = \\frac{L_T}{6}',
            substitutionKatex: 'L_L = \\frac{4{,}053\\text{ m}}{6} = 0{,}6755\\text{ m}',
            resultKatex: 'L_L \\approx 0{,}68\\text{ m}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Longitud Pendular en Función de la Gravedad',
      formula: 'T = 2\\pi\\sqrt{\\frac{L}{g}} \\implies L = \\frac{g\\,T^2}{4\\pi^2}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Péndulo ideal (p. 35)',
    },
    examTraps: [
      {
        title: 'Multiplicar L_T por 6 en vez de dividirlo por 6 en la Luna',
        explanation:
          'Para mantener el período constante cuando $g$ disminuye 6 veces, la razón $L/g$ debe permanecer igual; por eso el péndulo lunar debe acortarse 6 veces ($0{,}68\\text{ m}$).',
        mistakeType: 'Proporcionalidad Invertida',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Cuando dos problemas comparen péndulos en distintos planetas, escriban siempre razones ($L_L/L_T = g_L/g_T$) para evitar errores numéricos al sustituir $\\pi^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-12',
        author: 'Ramiro C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Qué pasaría si lleváramos el mismo péndulo de 4,05 m a la Luna sin acortarlo?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Su período aumentaría en un factor $\\sqrt{6} \\approx 2{,}45$, pasando a oscilar más lento con $T = 4\\sqrt{6} \\approx 9{,}80\\text{ s}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $L = 4{,}05\\text{ m}$ · b) $L = 0{,}68\\text{ m}$',
      katex: 'L_T = 4{,}05\\text{ m} \\quad ; \\quad L_L = 0{,}68\\text{ m}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 13: RAZÓN DE LONGITUDES DE DOS PÉNDULOS (144 vs 180 osc/min)
  // =========================================================================
  {
    id: 'moa-13',
    unitId: 'moa',
    number: 13,
    title: 'Problema 13: Relación de Longitudes Según Frecuencia de Oscilación',
    shortTitle: 'Razón de longitudes según frecuencias',
    shortSummary: 'Dos péndulos simples realizan 144 y 180 oscilaciones por minuto respectivamente en el mismo lugar; determinar la relación de longitudes L₁/L₂.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 13 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Péndulo Ideal', 'Frecuencia', 'Razón de Longitudes'],
    statement: `En un mismo lugar geográfico, un péndulo simple realiza $N_1 = 144$ oscilaciones por minuto y otro efectúa $N_2 = 180$ oscilaciones por minuto. Determinar la relación $L_1 / L_2$ entre sus longitudes.`,
    initialData: [
      {
        label: 'Frecuencia péndulo 1',
        symbol: 'N_1',
        value: '144',
        unit: 'osc/min',
        colorKey: 'time',
        whyThisData: 'Equivale a f₁ = 2,4 Hz (T₁ = 1/2,4 s).',
        mentionInStatement: '144',
      },
      {
        label: 'Frecuencia péndulo 2',
        symbol: 'N_2',
        value: '180',
        unit: 'osc/min',
        colorKey: 'time',
        whyThisData: 'Equivale a f₂ = 3,0 Hz (T₂ = 1/3,0 s).',
        mentionInStatement: '180',
      },
    ],
    simulation: {
      type: 'moa-pendulum-length-ratio',
      oscPerMin1: 144,
      oscPerMin2: 180,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Comparación de dos péndulos ideales en un mismo lugar ($g$ común): al ser $f = \\frac{1}{2\\pi}\\sqrt{g/L}$, la longitud escala inversamente al cuadrado de la frecuencia.',
      referenceSystem: 'Mismo campo gravitatorio $g$ para ambos péndulos; frecuencias expresadas en $\\text{osc/min}$ ($N_1 = 144$, $N_2 = 180$), cuyos factores de conversión se cancelan.',
      roadmap: 'Plantear $L \\propto T^2 \\propto 1/N^2$ → Calcular el cociente $L_1/L_2 = (N_2/N_1)^2$.',
    },
    glossary: [
      {
        symbol: 'L_1 / L_2',
        name: 'Razón de longitudes',
        description: 'Proporcional al cuadrado del cociente de períodos (N₂ / N₁)².',
        value: '1,563',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Cociente de Longitudes a Partir de las Frecuencias',
        questionPrompt: 'Calcular $L_1 / L_2$ aprovechando que ambos comparten el mismo valor de $g$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Eliminación de g mediante Proporción Cuadrática',
            explanation:
              'Como $f = \\frac{1}{2\\pi}\\sqrt{g/L}$, en un mismo lugar ($g$ común) la longitud es inversamente proporcional al cuadrado de la frecuencia ($L \\propto 1/f^2 \\propto 1/N^2$):',
            formulaKatex: '\\frac{L_1}{L_2} = \\left(\\frac{T_1}{T_2}\\right)^2 = \\left(\\frac{N_2}{N_1}\\right)^2',
            substitutionKatex: '\\frac{L_1}{L_2} = \\left(\\frac{180}{144}\\right)^2 = \\left(\\frac{5}{4}\\right)^2 = \\frac{25}{16} = 1{,}5625',
            resultKatex: '\\frac{L_1}{L_2} \\approx 1{,}563',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relación Frecuencia–Longitud en Péndulos Ideales',
      formula: 'f = \\frac{1}{2\\pi}\\sqrt{\\frac{g}{L}} \\implies \\frac{L_1}{L_2} = \\left(\\frac{f_2}{f_1}\\right)^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Péndulo ideal (p. 35)',
    },
    examTraps: [
      {
        title: 'Invertir la fracción como (144 / 180)² = 0,64',
        explanation:
          'El péndulo que hace menos oscilaciones por minuto ($144 < 180$) tiene mayor período y por ende es más largo ($L_1 > L_2$), luego $L_1/L_2 > 1$.',
        mistakeType: 'Proporcionalidad Invertida',
      },
      {
        title: 'Olvidar elevar al cuadrado la razón de frecuencias',
        explanation:
          'Como $f \\propto L^{-1/2}$, despejar $L$ requiere elevar la relación de frecuencias al cuadrado: $(5/4)^2 = 1{,}5625$, no $1{,}25$.',
        mistakeType: 'Error Algebraico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Al trabajar con razones en el mismo lugar geográfico no hace falta pasar $N$ de osc/min a Hz ni sustituir $g$, porque los factores $60$ y $g$ se simplifican exactamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-13',
        author: 'Belén A. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Necesito saber cuánto vale g en ese lugar para responder L₁/L₂?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, al dividir $L_1 = g T_1^2/(4\\pi^2)$ por $L_2 = g T_2^2/(4\\pi^2)$ la aceleración gravitatoria $g$ se cancela.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$L_1 / L_2 = 1{,}563$ ($25/16 = 1{,}5625$)',
      katex: '\\frac{L_1}{L_2} = 1{,}563',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 14: VARIACIÓN PORCENTUAL DE LONGITUD AL CAMBIAR g1=9,80 -> g2=9,81
  // =========================================================================
  {
    id: 'moa-14',
    unitId: 'moa',
    number: 14,
    title: 'Problema 14: Calibración de Péndulo ante Variación de Gravedad',
    shortTitle: 'Ajuste porcentual de péndulo por g',
    shortSummary: 'Un péndulo de reloj pasa de g₁ = 9,80 m/s² a g₂ = 9,81 m/s² manteniendo su período; calcular la variación porcentual de longitud ΔL/L.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 14 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Péndulo Ideal', 'Variación Porcentual', 'Calibración Gravitatoria'],
    statement: `Un péndulo simple calibrado en un lugar donde $g_1 = 9{,}80\\text{ m/s}^2$ se traslada a otro sitio donde $g_2 = 9{,}81\\text{ m/s}^2$. ¿Qué cambio porcentual $\\Delta L / L$ debe realizarse en su longitud para que conserve exactamente el mismo período?`,
    initialData: [
      {
        label: 'Gravedad inicial',
        symbol: 'g_1',
        value: '9,80',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor explícito del enunciado en la ubicación de origen (no sustituir por 10).',
        mentionInStatement: '9{,}80\\text{ m/s}^2',
      },
      {
        label: 'Gravedad final',
        symbol: 'g_2',
        value: '9,81',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor explícito del enunciado en la ubicación de destino.',
        mentionInStatement: '9{,}81\\text{ m/s}^2',
      },
    ],
    simulation: {
      type: 'moa-gravity-length-calibration',
      g1: 9.8,
      g2: 9.81,
      periodS: 2,
    },
    strategy: {
      phenomenon: 'Calibración de péndulo ante un pequeño cambio de gravedad manteniendo $T = 2\\pi\\sqrt{L/g}$ constante, lo que exige $L/g = \\text{cte} \\implies \\Delta L/L = \\Delta g/g$.',
      referenceSystem: 'Valores locales explícitos del enunciado ($g_1 = 9{,}80\\text{ m/s}^2$ y $g_2 = 9{,}81\\text{ m/s}^2$; no aproximar a $10\\text{ m/s}^2$).',
      roadmap: 'Igualar períodos $T_1 = T_2$ → Plantear $L_2/L_1 = g_2/g_1$ → Calcular $(g_2 - g_1)/g_1$ en porcentaje.',
    },
    glossary: [
      {
        symbol: '\\Delta L / L',
        name: 'Variación porcentual de longitud',
        description: 'Cambio relativo (L₂ - L₁)/L₁ necesario para mantener T = cte.',
        value: '0,102%',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Cálculo del Cambio Porcentual de Longitud',
        questionPrompt: 'Hallar $\\frac{\\Delta L}{L_1}\\cdot 100\\%$ imponiendo $T_1 = T_2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Invarianza de L / g a Período Constante',
            explanation:
              'De $T = 2\\pi\\sqrt{L/g} = \\text{cte}$ se deduce que $L_1/g_1 = L_2/g_2$, por lo que la variación relativa de longitud iguala exactamente a la variación relativa de gravedad:',
            formulaKatex: '\\frac{L_2}{L_1} = \\frac{g_2}{g_1} \\implies \\frac{\\Delta L}{L_1} = \\frac{L_2 - L_1}{L_1} = \\frac{g_2 - g_1}{g_1}',
            substitutionKatex: '\\frac{\\Delta L}{L_1} = \\frac{9{,}81 - 9{,}80}{9{,}80} = \\frac{0{,}01}{9{,}80} \\approx 0{,}0010204',
            resultKatex: '\\frac{\\Delta L}{L} = +0{,}102\\%',
            didacticNotes: [
              'En este ejercicio deben usarse estrictamente $g_1 = 9{,}80\\text{ m/s}^2$ y $g_2 = 9{,}81\\text{ m/s}^2$ provistos por el enunciado (sin aproximar a $10\\text{ m/s}^2$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relación Diferencial a Período Constante',
      formula: 'T = 2\\pi\\sqrt{\\frac{L}{g}} = \\text{cte} \\implies \\frac{\\Delta L}{L} = \\frac{\\Delta g}{g}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Péndulo ideal (p. 35)',
    },
    examTraps: [
      {
        title: 'Expresar el cociente 0,00102 sin multiplicar por 100 para porcentaje',
        explanation:
          '$0{,}00102$ es la variación relativa adimensional; multiplicada por $100\\%$ corresponde a $0{,}102\\%$.',
        mistakeType: 'Error de Escala Porcentual',
      },
      {
        title: 'Acortar la longitud en lugar de alargarla al aumentar g',
        explanation:
          'Si $g$ aumenta, el péndulo oscila más rápido; para devolver el período a su valor original debe aumentarse la longitud ($\\Delta L > 0$).',
        mistakeType: 'Error de Signo Físico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Como $L/g$ permanece constante, cualquier pequeño incremento porcentual en $g$ exige exactamente el mismo incremento porcentual en $L$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-14',
        author: 'Marcos H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta conocer el período T o la longitud inicial L₁ del reloj?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, porque $L_1$ se cancela en el cociente $\\Delta L / L_1 = (g_2 - g_1)/g_1$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\Delta L / L = 0{,}102\\%$ (aumento de longitud)',
      katex: '\\frac{\\Delta L}{L} = 0{,}102\\%',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 15: MASA ENTRE DOS RESORTES HORIZONTALES EN PARALELO
  // =========================================================================
  {
    id: 'moa-15',
    unitId: 'moa',
    number: 15,
    title: 'Problema 15: Oscilación entre Dos Resortes Horizontales',
    shortTitle: 'Masa entre dos resortes en paralelo',
    shortSummary: 'Una masa m oscila entre dos resortes horizontales de constantes k₁ y k₂ fijados a paredes separadas d > l₁₀ + l₂₀; hallar la frecuencia f.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 15 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resortes en Paralelo', 'Constante Equivalente', 'Dinámica del M.A.S.'],
    statement: `Una masa $m$ se desliza sin rozamiento sobre un plano horizontal unida a dos resortes de constantes elásticas $k_1$ y $k_2$ y longitudes naturales $l_{10}$ y $l_{20}$, fijados a dos paredes opuestas separadas una distancia $d > l_{10} + l_{20}$ (según la figura del sistema masa entre resortes). Deducir la frecuencia $f$ de las pequeñas oscilaciones longitudinales.`,
    initialData: [
      {
        label: 'Masa del bloque',
        symbol: 'm',
        value: 'm',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del oscilador compuesto.',
        mentionInStatement: 'm',
      },
      {
        label: 'Constantes elásticas',
        symbol: 'k_1, k_2',
        value: 'k_1, k_2',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Ambos resortes ejercen fuerzas restitutivas en el mismo sentido al desplazar la masa.',
        mentionInStatement: 'k_1',
      },
      {
        label: 'Separación entre paredes',
        symbol: 'd',
        value: '> l_{10} + l_{20}',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Garantiza pretensión inicial en ambos resortes de modo que ninguno quede flojo en el equilibrio.',
        mentionInStatement: 'd > l_{10} + l_{20}',
      },
    ],
    simulation: {
      type: 'moa-two-springs-parallel',
      massKg: 1,
      k1: 100,
      k2: 150,
      amplitudeM: 0.1,
    },
    strategy: {
      phenomenon: 'Masa entre dos resortes pretensados ($d > l_{10} + l_{20}$): al desplazarla $x$ desde el equilibrio, ambos resortes ejercen fuerzas restitutivas en el mismo sentido, sumando sus constantes en paralelo ($k_{\\text{eq}} = k_1 + k_2$).',
      referenceSystem: 'Eje horizontal $x$ sin rozamiento con origen $x = 0$ en la posición de equilibrio estático donde $k_1\\Delta l_1 = k_2\\Delta l_2$.',
      roadmap: 'Plantear equilibrio estático → Escribir $\\sum F_x(x) = -(k_1 + k_2)x$ para desplazamiento $x$ → Sustituir $k_{\\text{eq}}$ en $f = \\frac{1}{2\\pi}\\sqrt{k_{\\text{eq}}/m}$.',
    },
    glossary: [
      {
        symbol: 'k_{\\text{eq}}',
        name: 'Constante equivalente',
        description: 'Rigidez total k₁ + k₂ de los dos resortes actuando en paralelo.',
        value: 'k₁ + k₂',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f',
        name: 'Frecuencia de oscilación',
        description: 'Frecuencia natural (1/2π)√((k₁ + k₂)/m).',
        value: '(1/2π)√((k₁ + k₂)/m)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Equilibrio Estático, Fuerza Restitutiva Neta y Frecuencia',
        questionPrompt: 'Plantear $\\sum F_x = m\\,a_x$ desde el equilibrio y despejar $f$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Equilibrio con Pretensión (d > l₁₀ + l₂₀)',
            explanation:
              'En el equilibrio la masa queda en $O$ con estiramientos estáticos $\\Delta l_1$ y $\\Delta l_2$ tales que las tensiones iniciales se anulan: $k_1\\Delta l_1 = k_2\\Delta l_2$.',
            formulaKatex: '\\sum F_{x,\\text{eq}} = -k_1\\Delta l_1 + k_2\\Delta l_2 = 0',
          },
          {
            stepNumber: 2,
            title: 'Desplazamiento x desde el Equilibrio y Constante Equivalente',
            explanation:
              'Si desplazamos la masa una distancia $x > 0$ hacia la derecha, el resorte izquierdo se estira $\\Delta l_1 + x$ y el derecho cede tensión a $\\Delta l_2 - x$ (si $x < \\Delta l_2$). La fuerza neta es:',
            formulaKatex: 'F_{\\text{neta}}(x) = -k_1(\\Delta l_1 + x) + k_2(\\Delta l_2 - x) = -(k_1 + k_2)\\,x',
            substitutionKatex: 'k_{\\text{eq}} = k_1 + k_2 \\implies \\omega = \\sqrt{\\frac{k_1 + k_2}{m}}',
            resultKatex: 'f = \\frac{1}{2\\pi}\\sqrt{\\frac{k_1 + k_2}{m}}',
            keyTakeaway: 'Aunque estén en lados opuestos de la masa, ambos resortes se oponen al desplazamiento $x$ con el mismo signo, por lo que trabajan mecánicamente en paralelo.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Asociación de Resortes en Paralelo',
      formula: 'k_{\\text{eq}} = k_1 + k_2 \\quad ; \\quad f = \\frac{1}{2\\pi}\\sqrt{\\frac{k_1 + k_2}{m}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Sistema masa–resorte (p. 35)',
    },
    examTraps: [
      {
        title: 'Tratar la disposición como resortes en serie (k₁k₂/(k₁+k₂))',
        explanation:
          'En serie los resortes van enganchados uno a continuación del otro compartiendo la misma fuerza. Aquí la masa está entre ambos resortes fijos a paredes distintas: comparten el mismo desplazamiento $x$ y suman sus fuerzas, por lo que están en paralelo.',
        mistakeType: 'Confusión Serie vs Paralelo',
      },
      {
        title: 'Ignorar el significado físico de d > l₁₀ + l₂₀',
        explanation:
          'Esa condición asegura que ambos resortes permanecen tensos durante la oscilación pequeña alrededor del equilibrio.',
        mistakeType: 'Omisión de Hipótesis',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para distinguir paralelo de serie sin memorizar: desplacen mentalmente la masa un $\\Delta x$ positivo; si ambos resortes sufren exactamente la misma deformación $|\\Delta x|$ y sus fuerzas tiran en el mismo sentido, $k_{\\text{eq}} = k_1 + k_2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-15',
        author: 'Esteban G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Si el bloque fuera desplazado más que Δl₂ y el resorte 2 no trabaja a compresión seguiría siendo MAS?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Si un resorte fuera solo un elástico incapaz de comprimirse y quedara flojo, perdería su fuerza y la rigidez cambiaría a $k_1$ por tramos. Por eso el enunciado aclara pequeñas oscilaciones y $d > l_{10} + l_{20}$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$f = \\frac{1}{2\\pi}\\sqrt{\\frac{k_1 + k_2}{m}}$',
      katex: 'f = \\frac{1}{2\\pi}\\sqrt{\\frac{k_1 + k_2}{m}}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 16: PÉNDULO FÍSICO — DISCO HOMOGÉNEO PIVOTADO A d = 10 CM DEL CM
  // =========================================================================
  {
    id: 'moa-16',
    unitId: 'moa',
    number: 16,
    title: 'Problema 16: Péndulo Físico — Disco Homogéneo',
    shortTitle: 'Péndulo físico: disco homogéneo',
    shortSummary: 'Un disco homogéneo de 500 g y radio 14 cm pivota a 10 cm de su centro de masa; hallar su período y la longitud del péndulo ideal equivalente.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 16 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Péndulo Físico', 'Teorema de Steiner', 'Longitud Equivalente', 'Cuerpo Rígido'],
    statement: `Un disco plano homogéneo de masa $m = 500\\text{ g}$ y radio $R = 14\\text{ cm}$ oscila libremente en un plano vertical alrededor de un eje horizontal perpendicular al disco situado a una distancia $d = 10\\text{ cm}$ de su centro de masa (dato: $I_{\\text{CM}} = \\frac{1}{2}mR^2$, $g = 10\\text{ m/s}^2$). Calcular: a) el período de las pequeñas oscilaciones; b) la longitud del péndulo ideal equivalente.`,
    initialData: [
      {
        label: 'Masa del disco',
        symbol: 'm',
        value: '500',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Equivale a 0,5 kg; se cancela en el cociente I_O / (mgd).',
        mentionInStatement: '500\\text{ g}',
      },
      {
        label: 'Radio del disco',
        symbol: 'R',
        value: '14',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija el momento de inercia centroidal I_CM = ½ m R².',
        mentionInStatement: '14\\text{ cm}',
      },
      {
        label: 'Distancia pivote–CM',
        symbol: 'd',
        value: '10',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Interviene en el teorema de Steiner y en el par gravitatorio mgd.',
        mentionInStatement: '10\\text{ cm}',
      },
    ],
    simulation: {
      type: 'moa-physical-pendulum-disc',
      massKg: 0.5,
      radiusM: 0.14,
      pivotDistM: 0.1,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Péndulo físico (Resumen p. 35): un disco rígido pivota fuera de su CM; aplicamos Steiner para $I_{\\text{CIR}}$ y $\\omega = \\sqrt{m g d / I_{\\text{CIR}}}$, igualando luego a $L_{\\text{eq}}/g$.',
      referenceSystem: 'Eje perpendicular al disco pasando por el pivote $O$ a distancia $d = 10\\text{ cm}$ del CM, pequeñas oscilaciones y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $I_{\\text{CIR}} = \\frac{1}{2}m R^2 + m d^2$ → Hallar $T = 2\\pi\\sqrt{I_{\\text{CIR}}/(mgd)}$ → Despejar $L_{\\text{eq}} = I_{\\text{CIR}}/(m d)$.',
    },
    glossary: [
      {
        symbol: 'I_{\\text{CIR}}',
        name: 'Momento de inercia respecto al pivote',
        description: 'Calculado por Steiner: I_O = ½ m R² + m d².',
        value: '0,0099 kg·m²',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_{\\text{eq}}',
        name: 'Longitud del péndulo equivalente',
        description: 'Longitud I_O / (m d) = R²/(2d) + d que produce igual período.',
        value: '19,8 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Período de oscilación',
        description: 'Período 2π√(I_CIR / (mgd)) = 2π√(L_eq / g).',
        value: '0,884 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Período de Pequeñas Oscilaciones',
        questionPrompt: 'Aplicar la fórmula oficial del péndulo físico $\\omega = \\sqrt{mgd/I_{\\text{CIR}}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento de Inercia por Teorema de Steiner',
            explanation:
              'Calculamos $I_{\\text{CIR}} = I_O$ respecto al eje de suspensión ($m = 0{,}5\\text{ kg}$, $R = 0{,}14\\text{ m}$, $d = 0{,}10\\text{ m}$):',
            formulaKatex: 'I_{\\text{CIR}} = I_{\\text{CM}} + m d^2 = \\frac{1}{2}m R^2 + m d^2',
            substitutionKatex: 'I_{\\text{CIR}} = 0{,}5\\cdot\\left(\\frac{0{,}14^2}{2} + 0{,}10^2\\right) = 0{,}5\\cdot(0{,}0098 + 0{,}0100) = 0{,}0099\\text{ kg}\\cdot\\text{m}^2',
            resultKatex: 'I_{\\text{CIR}} = 9{,}9\\cdot 10^{-3}\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Período del Péndulo Físico',
            explanation:
              'Sustituimos en $T = 2\\pi\\sqrt{\\frac{I_{\\text{CIR}}}{m g d}}$ con $g = 10\\text{ m/s}^2$:',
            formulaKatex: 'T = 2\\pi\\sqrt{\\frac{I_{\\text{CIR}}}{m g d}}',
            substitutionKatex: 'T = 2\\pi\\sqrt{\\frac{0{,}0099}{0{,}5\\cdot 10\\cdot 0{,}10}} = 2\\pi\\sqrt{0{,}0198}\\text{ s} \\approx 0{,}8841\\text{ s}',
            resultKatex: 'T = 0{,}884\\text{ s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Longitud del Péndulo Ideal Equivalente',
        questionPrompt: 'Hallar $L_{\\text{eq}}$ tal que $2\\pi\\sqrt{L_{\\text{eq}}/g} = T$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Igualación de Períodos',
            explanation: 'Igualando las raíces resulta $L_{\\text{eq}} = \\frac{I_{\\text{CIR}}}{md}$:',
            formulaKatex: 'L_{\\text{eq}} = \\frac{I_{\\text{CIR}}}{m d} = \\frac{R^2}{2d} + d',
            substitutionKatex: 'L_{\\text{eq}} = \\frac{(14\\text{ cm})^2}{2(10\\text{ cm})} + 10\\text{ cm} = 9{,}8\\text{ cm} + 10\\text{ cm}',
            resultKatex: 'L_{\\text{eq}} = 19{,}8\\text{ cm}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Péndulo Físico y Longitud Equivalente',
      formula: '\\omega = \\sqrt{\\frac{m g d}{I_{\\text{CIR}}}} \\quad ; \\quad T = 2\\pi\\sqrt{\\frac{I_{\\text{CIR}}}{m g d}} \\quad ; \\quad L_{\\text{eq}} = \\frac{I_{\\text{CIR}}}{m d}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidad XI — Péndulo físico (p. 35)',
    },
    examTraps: [
      {
        title: 'Usar I_CM = ½ m R² directamente sin sumar el término de Steiner m d²',
        explanation:
          'El disco rota alrededor del pivote desplazado una distancia $d$ del CM, nunca alrededor del CM. Omitir $m d^2$ subestima $I_{\\text{CIR}}$ a la mitad.',
        mistakeType: 'Olvido de Steiner',
      },
      {
        title: 'Tomar L_eq igual a d = 10 cm',
        explanation:
          'Un cuerpo rígido extenso tiene mayor inercia rotacional que una masa puntual en su CM, por lo que $L_{\\text{eq}} = d + I_{\\text{CM}}/(md) > d$.',
        mistakeType: 'Error Conceptual',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Observen que en todo péndulo físico $L_{\\text{eq}} = d + \\frac{I_{\\text{CM}}}{md}$ es siempre mayor que $d$, y la masa $m$ se cancela automáticamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-16',
        author: 'Daniela F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo se define la distancia d en la fórmula del péndulo físico?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: '$d$ es siempre la distancia perpendicular entre el eje de rotación (pivote o CIR) y el centro de masa del sistema oscilante.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $T = 0{,}884\\text{ s}$ · b) $L_{\\text{eq}} = 19{,}8\\text{ cm}$',
      katex: 'T = 0{,}884\\text{ s} \\quad ; \\quad L_{\\text{eq}} = 19{,}8\\text{ cm}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 17: PÉNDULO FÍSICO COMPUESTO — VARILLA + DISCO EN E
  // =========================================================================
  {
    id: 'moa-17',
    unitId: 'moa',
    number: 17,
    title: 'Problema 17: Péndulo Físico Compuesto — Varilla y Disco',
    shortTitle: 'Péndulo físico: varilla con disco',
    shortSummary: 'Una varilla de 0,2 kg y 1,4 m pivotada en un extremo lleva un disco de 1 kg y R = 0,1 m a d = 1,024 m; hallar I_E y período.',
    sourcePdf: 'guía MOA.pdf',
    officialExerciseRef: 'Problema 17 (Guía de Movimiento Oscilatorio Armónico - UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Péndulo Físico', 'Sistema Compuesto', 'Teorema de Steiner', 'Cuerpo Rígido'],
    statement: `Una varilla delgada uniforme de masa $m = 0{,}2\\text{ kg}$ y longitud $L = 1{,}4\\text{ m}$ puede oscilar libremente alrededor de un eje horizontal que pasa por su extremo superior $E$. Solidario a ella se fija un disco homogéneo de masa $M = 1\\text{ kg}$ y radio $R = 0{,}1\\text{ m}$ cuyo centro dista $d = 1{,}024\\text{ m}$ del punto $E$ (datos de guía: $I_{\\text{CM disco}} = \\frac{1}{2}MR^2$, $I_{\\text{CM varilla}} = \\frac{1}{12}ML^2$, $g = 10\\text{ m/s}^2$). Calcular: a) el momento de inercia del sistema respecto al eje en $E$; b) el período de las pequeñas oscilaciones.`,
    initialData: [
      {
        label: 'Masa de la varilla',
        symbol: 'm',
        value: '0,2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa propia de la varilla (aunque la hoja de datos imprime genéricamente M en la fórmula de barra).',
        mentionInStatement: '0{,}2\\text{ kg}',
      },
      {
        label: 'Longitud de la varilla',
        symbol: 'L',
        value: '1,4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Su centro de masa se ubica a L/2 = 0,70 m de E; I_varilla,E = ⅓ m L².',
        mentionInStatement: '1{,}4\\text{ m}',
      },
      {
        label: 'Masa del disco',
        symbol: 'M',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Aporta momento de inercia respecto a E y par gravitatorio M·g·d.',
        mentionInStatement: '1\\text{ kg}',
      },
      {
        label: 'Radio y distancia del disco',
        symbol: 'R, d',
        value: '0,1 ; 1,024',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Permiten calcular I_disco,E = ½ M R² + M d² por Steiner.',
        mentionInStatement: '1{,}024\\text{ m}',
      },
    ],
    simulation: {
      type: 'moa-physical-pendulum-rod-disc',
      rodMassKg: 0.2,
      rodLengthM: 1.4,
      discMassKg: 1,
      discRadiusM: 0.1,
      discDistM: 1.024,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Péndulo físico compuesto (Resumen pp. 19 y 35): sumamos las inercias respecto de $E$ por Steiner y ubicamos el CM del conjunto mediante $d_{\\text{CM}} = (m\\frac{L}{2} + M d)/(m+M)$.',
      referenceSystem: 'Eje horizontal fijo en el extremo superior $E$ de la varilla ($m = 0{,}2\\text{ kg}$), pequeñas oscilaciones en el plano vertical y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Sumar $I_E = \\frac{1}{3}m L^2 + \\frac{1}{2}M R^2 + M d^2$ → Calcular $m_{\\text{tot}} d_{\\text{CM}}$ → Hallar $T = 2\\pi\\sqrt{I_E/(m_{\\text{tot}} g d_{\\text{CM}})}$.',
    },
    glossary: [
      {
        symbol: 'I_E',
        name: 'Momento de inercia total en E',
        description: 'Suma aditiva de las inercias respecto de E de la varilla y del disco.',
        value: '1,1842 kg·m²',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'M_F^E',
        name: 'Factor de momento gravitatorio',
        description: 'Coeficiente (m L/2 + M d) g = m_tot g d_CM del momento restaurador respecto de E.',
        value: '11,64 N·m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Período de oscilación',
        description: 'Período 2π√(I_E / ((m L/2 + M d) g)) ≈ 2 s.',
        value: '2 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento de Inercia del Conjunto Respecto de E',
        questionPrompt: 'Calcular $I_E = I_{\\text{varilla},E} + I_{\\text{disco},E}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación Aditiva del Teorema de Steiner',
            explanation:
              'Para la varilla de masa $m = 0{,}2\\text{ kg}$ respecto de un extremo es $I_{\\text{varilla},E} = \\frac{1}{12}mL^2 + m(\\frac{L}{2})^2 = \\frac{1}{3}mL^2$. Para el disco es $I_{\\text{disco},E} = \\frac{1}{2}MR^2 + Md^2$:',
            formulaKatex: 'I_E = \\frac{1}{3}m L^2 + \\frac{1}{2}M R^2 + M d^2',
            substitutionKatex: 'I_E = \\frac{1}{3}(0{,}2)(1{,}4)^2 + \\frac{1}{2}(1)(0{,}1)^2 + (1)(1{,}024)^2 = 0{,}13067 + 0{,}005 + 1{,}04858',
            resultKatex: 'I_E = 1{,}1842\\text{ kg}\\cdot\\text{m}^2',
            didacticNotes: [
              'Observación de notación: el enunciado imprime genéricamente la fórmula estándar $\\frac{1}{12}ML^2$ para la barra, aunque en este problema su masa se designa con $m = 0{,}2\\text{ kg}$. Asimismo, la hoja de respuestas de la guía omite el valor numérico impreso del inciso a) y reporta directamente $T = 2\\text{ s}$ en b).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Período de Pequeñas Oscilaciones',
        questionPrompt: 'Aplicar la ecuación del péndulo físico compuesto $\\omega = \\sqrt{\\frac{m_{\\text{tot}} g d_{\\text{CM}}}{I_E}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de d_CM del Sistema y Período de Oscilación',
            explanation:
              'Calculamos la posición del centro de masa del conjunto respecto de $E$ ($m_{\\text{tot}} = m + M = 1{,}2\\text{ kg}$, pág. 19) y aplicamos la fórmula de péndulo físico (pág. 35) con $g = 10\\text{ m/s}^2$:',
            formulaKatex: 'd_{\\text{CM}} = \\frac{m\\frac{L}{2} + M d}{m + M} \\quad ; \\quad T = 2\\pi\\sqrt{\\frac{I_E}{m_{\\text{tot}} g d_{\\text{CM}}}} = 2\\pi\\sqrt{\\frac{I_E}{(m\\frac{L}{2} + M d)g}}',
            substitutionKatex: 'd_{\\text{CM}} = \\frac{0{,}2\\cdot 0{,}7 + 1\\cdot 1{,}024}{1{,}2} = 0{,}97\\text{ m} \\;;\\; m_{\\text{tot}} g d_{\\text{CM}} = 11{,}64\\text{ N}\\cdot\\text{m} \\implies T = 2\\pi\\sqrt{\\frac{1{,}1842}{11{,}64}} \\approx 2{,}004\\text{ s}',
            resultKatex: 'T \\approx 2\\text{ s}',
            keyTakeaway: 'El momento restaurador de la gravedad respecto de $E$ vale $M_F^E = -m_{\\text{tot}} g d_{\\text{CM}}\\sin\\theta \\approx -(m\\frac{L}{2}+Md)g\\,\\theta$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Péndulo Físico Compuesto y Centro de Masa',
      formula: 'd_{\\text{CM}} = \\frac{m\\frac{L}{2} + M d}{m + M} \\quad ; \\quad \\omega = \\sqrt{\\frac{m_{\\text{tot}} g d_{\\text{CM}}}{I_{\\text{CIR}}}} \\quad ; \\quad T = \\frac{2\\pi}{\\omega}',
      canonDoc: 'Resumen Oficial UTN FRBA — Movimiento Oscilatorio Armónico',
      canonPage: 'Unidades VIII y XI — Centro de masa (p. 19) y Péndulo físico (p. 35)',
    },
    examTraps: [
      {
        title: 'Sustituir la masa del disco M = 1 kg en I_CM de la varilla',
        explanation:
          'El enunciado cita la fórmula tabular genérica $\\frac{1}{12}ML^2$, pero la varilla tiene masa $m = 0{,}2\\text{ kg}$; usar $M = 1\\text{ kg}$ allí sobreestima el término de la barra cinco veces.',
        mistakeType: 'Confusión de Etiquetas de Masa',
      },
      {
        title: 'Tomar d = 1,024 m como distancia al CM total en m_tot g d',
        explanation:
          'La varilla también tiene masa ($0{,}2\\text{ kg}$ con CM a $0{,}7\\text{ m}$) y aporta momento restaurador $M_F^E = m g (L/2) = 1{,}4\\text{ N}\\cdot\\text{m}$ al denominador.',
        mistakeType: 'Error en Centro de Masa Compuesto',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para cualquier péndulo compuesto por varias piezas rígidas, sumen sus momentos de inercia respecto al eje $E$ por Steiner en el numerador y sumen $(m_i d_i)g$ en el denominador.',
    },
    qaDiscussion: [
      {
        id: 'qa-moa-17',
        author: 'Leandro P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la hoja de respuestas no trae el resultado del inciso a?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La hoja de respuestas impresa omite ese renglón intermedio y publica solo el período $T = 2\\text{ s}$ del inciso b); el cálculo paso a paso arroja $I_E = 1{,}1842\\text{ kg}\\cdot\\text{m}^2$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $I_E = 1{,}1842\\text{ kg}\\cdot\\text{m}^2$ (omitido en hoja impresa) · b) $T = 2\\text{ s}$ ($2{,}004\\text{ s}$)',
      katex: 'I_E = 1{,}1842\\text{ kg}\\cdot\\text{m}^2 \\quad ; \\quad T = 2\\text{ s}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
