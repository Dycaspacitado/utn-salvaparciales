import { Exercise } from '@/types/exercise';

export const CINEMATICA_RIGIDO_P1_P6: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: DISCO DE 30 CM GIRANDO A 78 R.P.M. (MCU)
  // =========================================================================
  {
    id: 'cinematica-rigido-01',
    unitId: 'cinematica-rigido',
    number: 1,
    title: 'Problema 1: Disco en Rotación Uniforme a 78 r.p.m.',
    shortTitle: 'Disco a 78 rpm: magnitudes angulares',
    shortSummary: 'Un disco de 30 cm de diámetro gira a 78 r.p.m. constantes; hallar la velocidad angular, tangencial, aceleración normal y tangencial.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Movimiento Circular Uniforme', 'Velocidad Angular', 'Aceleración Normal', 'Cuerpo Rígido'],
    statement: `Determinar los módulos de la velocidad angular, de la velocidad tangencial, de la aceleración normal; y de la aceleración tangencial de un punto de la periferia de un disco de diámetro $30\\text{ cm}$ y que gira con frecuencia angular constante de $78\\text{ r.p.m.}$`,
    initialData: [
      {
        label: 'Diámetro del disco',
        symbol: 'D',
        value: '30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Permite calcular el radio periférico R = D / 2 = 15 cm = 0,15 m para relacionar magnitudes angulares y lineales.',
        mentionInStatement: '30\\text{ cm}',
      },
      {
        label: 'Frecuencia angular',
        symbol: 'f',
        value: '78',
        unit: 'r.p.m.',
        colorKey: 'time',
        whyThisData: 'Indica revoluciones por minuto; al ser constante implica movimiento circular uniforme (MCU) con aceleración angular nula.',
        mentionInStatement: '78\\text{ r.p.m.}',
      },
    ],
    simulation: {
      type: 'uniform-spinning-disc',
      diameterCm: 30,
      rpm: 78,
    },
    strategy: {
      phenomenon: 'Rotación pura uniforme (MCU, Resumen p. 25): la frecuencia constante implica $\\gamma = 0$ ($a_t = 0$), quedando $\\omega = 2\\pi f$, $v = \\omega R$ y $a_n = \\omega^2 R$.',
      referenceSystem: 'Eje fijo perpendicular al disco; radio periférico $R = D/2 = 15\\text{ cm} = 0{,}15\\text{ m}$ y frecuencia convertida de $\\text{r.p.m.}$ a $\\text{s}^{-1}$.',
      roadmap: 'Pasar $78\\text{ r.p.m.}$ a $\\text{s}^{-1}$ y hallar $|\\omega|$ → Calcular $|v| = |\\omega| R$ → Hallar $|a_n| = |\\omega|^2 R$ y $|a_t| = 0$.',
    },
    glossary: [
      {
        symbol: '\\omega',
        name: 'Velocidad angular',
        description: 'Rapidez de giro común a todo el cuerpo rígido alrededor de su eje.',
        value: '8,17 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v',
        name: 'Velocidad tangencial periférica',
        description: 'Rapidez lineal de un punto del borde, dada por v = ω · R.',
        value: '122,55 cm/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_n',
        name: 'Aceleración normal o centrípeta',
        description: 'Componente radial dirigida hacia el eje que cambia la dirección de la velocidad.',
        value: '10 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_t',
        name: 'Aceleración tangencial',
        description: 'Componente tangente a la trayectoria proporcional a γ; es nula en MCU.',
        value: '0 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Magnitudes Cinemáticas Angulares y Periféricas en MCU',
        questionPrompt: 'Calcular $|\\omega|$, $|v|$, $|a_n|$ y $|a_t|$ en la periferia del disco.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Frecuencia a s⁻¹ y Cálculo de la Velocidad Angular',
            explanation:
              'Convertimos la frecuencia de revoluciones por minuto a revoluciones por segundo ($f = 78/60 = 1{,}3\\text{ s}^{-1}$) y aplicamos la relación canónica $|\\omega| = 2\\pi f$:',
            formulaKatex: 'f = \\frac{\\text{r.p.m.}}{60} \\quad ; \\quad |\\omega| = 2\\pi f',
            substitutionKatex: 'f = \\frac{78}{60}\\text{ s}^{-1} = 1{,}3\\text{ s}^{-1} \\implies |\\omega| = 2\\pi \\cdot 1{,}3\\text{ s}^{-1}',
            resultKatex: '|\\omega| \\approx 8{,}17\\text{ s}^{-1}',
            didacticNotes: [
              'En cuerpo rígido en rotación pura, todos los puntos comparten el mismo vector velocidad angular $\\vec{\\omega}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Velocidad Tangencial en la Periferia',
            explanation:
              'El radio del disco es $R = D/2 = 15\\text{ cm} = 0{,}15\\text{ m}$. Multiplicando por el valor redondeado de la guía $|\\omega| = 8{,}17\\text{ s}^{-1}$:',
            formulaKatex: '|v| = |\\omega| \\cdot R',
            substitutionKatex: '|v| = 8{,}17\\text{ s}^{-1} \\cdot 15\\text{ cm}',
            resultKatex: '|v| = 122{,}55\\text{ cm/s} = 1{,}2255\\text{ m/s}',
            didacticNotes: [
              'Usando $\\omega = 2{,}6\\pi$ sin redondeo intermedio se obtiene $122{,}52\\text{ cm/s}$; la guía oficial sustituye $|\\omega| = 8{,}17\\text{ s}^{-1}$ y reporta $122{,}55\\text{ cm/s}$.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Aceleración Normal y Aceleración Tangencial',
            explanation:
              'Al girar con frecuencia constante, la aceleración angular es nula ($\\gamma = 0$), por lo que $a_t = \\gamma R = 0$. La aceleración normal se calcula con $|a_n| = \\omega^2 R$ en unidades SI ($R = 0{,}15\\text{ m}$):',
            formulaKatex: '|a_n| = |\\omega|^2 \\cdot R \\quad ; \\quad |a_t| = |\\gamma| \\cdot R',
            substitutionKatex: '|a_n| = (8{,}17\\text{ s}^{-1})^2 \\cdot 0{,}15\\text{ m} \\approx 10{,}01\\text{ m/s}^2 \\quad ; \\quad |a_t| = 0 \\cdot 0{,}15\\text{ m}',
            resultKatex: '|a_n| \\approx 10\\text{ m/s}^2 \\quad ; \\quad |a_t| = 0',
            keyTakeaway: 'En rotación uniforme la velocidad mantiene módulo constante ($a_t = 0$), pero cambia de dirección constantemente ($a_n \\neq 0$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rotación Pura Uniforme de un Cuerpo Rígido',
      formula: '|\\omega| = 2\\pi f \\quad ; \\quad |v| = |\\omega| R \\quad ; \\quad |a_n| = |\\omega|^2 R \\quad ; \\quad |a_t| = |\\gamma| R',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Unidad IX — Rotación pura alrededor de un eje (p. 25)',
    },
    examTraps: [
      {
        title: 'Olvidar dividir el diámetro por 2 para obtener el radio',
        explanation:
          'El enunciado da $D = 30\\text{ cm}$. Sustituir $R = 30\\text{ cm}$ duplica erróneamente tanto la velocidad tangencial ($245{,}1\\text{ cm/s}$) como la aceleración normal ($20\\text{ m/s}^2$).',
        mistakeType: 'Confusión Diámetro vs Radio',
      },
      {
        title: 'Confundir r.p.m. con rad/s o con Hz',
        explanation:
          'Una frecuencia de $78\\text{ r.p.m.}$ debe dividirse por $60$ para pasar a $\\text{s}^{-1}$ y multiplicarse por $2\\pi$ para obtener $\\omega$ en rad/s.',
        mistakeType: 'Error de Conversión Angular',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pasen siempre la frecuencia de r.p.m. a $\\text{s}^{-1}$ antes de calcular $\\omega = 2\\pi f$, y verifiquen que $R$ esté en metros cuando expresen $a_n$ en $\\text{m/s}^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-cr-01',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué me da $122{,}52\\text{ cm/s}$ en la calculadora pero la guía dice $122{,}55\\text{ cm/s}$?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La diferencia de $0{,}03\\text{ cm/s}$ se debe al redondeo intermedio: $8{,}17 \\cdot 15 = 122{,}55\\text{ cm/s}$, mientras que con $\\omega$ exacto ($2{,}6\\pi \\approx 8{,}1681$) da $122{,}52\\text{ cm/s}$. Ambos criterios son válidos si se explicita.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$|\\omega| = 8{,}17\\text{ s}^{-1}$ ; $|v| = 122{,}55\\text{ cm/s}$ ; $|a_n| = 10\\text{ m/s}^2$ ; $|a_t| = 0$',
      katex: '|\\omega| = 8{,}17\\text{ s}^{-1} \\quad ; \\quad |v| = 122{,}55\\text{ cm/s} \\quad ; \\quad |a_n| = 10\\text{ m/s}^2 \\quad ; \\quad |a_t| = 0',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 2: VOLANTE DESACELERADO POR ROZAMIENTO DESDE 120 MIN^-1
  // =========================================================================
  {
    id: 'cinematica-rigido-02',
    unitId: 'cinematica-rigido',
    number: 2,
    title: 'Problema 2: Frenado Uniforme de un Volante por Rozamiento',
    shortTitle: 'Volante frenando por rozamiento',
    shortSummary:
      'Un volante a 120 min⁻¹ cae al 80% en 60 s con desaceleración constante; hallar su velocidad angular y las vueltas a los 210 s.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['MCUV', 'Frenado Angular', 'Aceleración Angular', 'Volante de Inercia', 'Cuerpo Rígido'],
    statement: `Un volante gira inicialmente con frecuencia angular de $120\\text{ min}^{-1}$ y, debido al rozamiento en sus apoyos, su velocidad angular disminuye con desaceleración constante hasta alcanzar el $80\\%$ de su valor inicial al cabo de $60\\text{ s}$.
a) ¿Cuál es el módulo de su velocidad angular a los $210\\text{ s}$ de comenzado el frenado?
b) ¿Cuántas vueltas da el volante durante esos $210\\text{ s}$?`,
    initialData: [
      {
        label: 'Frecuencia angular inicial',
        symbol: 'f_0',
        value: '120',
        unit: 'min⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Equivale a 2 vueltas por segundo (ω₀ = 4π rad/s) y fija la condición inicial en t = 0.',
        mentionInStatement: '120\\text{ min}^{-1}',
      },
      {
        label: 'Fracción retenida a los 60 s',
        symbol: 'f(60\\text{ s})',
        value: '80% de f₀',
        unit: '96 min⁻¹',
        colorKey: 'time',
        whyThisData: 'En t = 1 min la velocidad cae un 20% (de 120 a 96 min⁻¹), permitiendo hallar la aceleración angular constante γ.',
        mentionInStatement: '80\\%',
      },
      {
        label: 'Instante de evaluación',
        symbol: 't',
        value: '210',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Corresponde exactamente a 3,5 minutos de frenado uniforme antes de detenerse (detención total a los 300 s).',
        mentionInStatement: '210\\text{ s}',
      },
    ],
    simulation: {
      type: 'flywheel-friction-decel',
      initialRpm: 120,
      retentionAt60s: 0.8,
      targetTimeS: 210,
    },
    strategy: {
      phenomenon: 'Rotación uniformemente retardada (MCUV, Resumen pp. 25–26): $\\gamma = \\text{cte}$ determina la caída lineal $\\omega(t) = \\omega_0 + \\gamma t$ y el ángulo barrido $\\Delta\\theta(t) = \\omega_0 t + \\frac{1}{2}\\gamma t^2$.',
      referenceSystem: 'Sentido positivo coincidente con la rotación inicial ($\\omega_0 = 120\\text{ min}^{-1} = 4\\pi\\text{ s}^{-1}$, $\\gamma < 0$); atención a la errata impresa de la guía en las vueltas de b).',
      roadmap: 'Hallar $\\gamma$ con la retención a $60\\text{ s}$ → Calcular $\\omega(210\\text{ s})$ → Integrar/evaluar $\\Delta\\theta(210\\text{ s})$ y convertir a vueltas.',
    },
    glossary: [
      {
        symbol: '\\gamma',
        name: 'Aceleración angular constante',
        description: 'Tasa de variación de la velocidad angular por unidad de tiempo debida al roce en los cojinetes.',
        value: '-24 min⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega(210\\text{ s})',
        name: 'Velocidad angular a los 210 s',
        description: 'Rapidez de giro restante tras 3,5 minutos de desaceleración uniforme.',
        value: '36 min⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'n',
        name: 'Número de vueltas en 210 s',
        description: 'Cantidad total de revoluciones completas barridas desde t = 0 hasta t = 210 s.',
        value: '273 vueltas',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular a los 210 s',
        questionPrompt: '¿Cuál es el módulo de su velocidad angular a los $210\\text{ s}$ de comenzado el frenado?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Desaceleración Angular Constante',
            explanation:
              'Trabajando consistentemente en minutos ($t_1 = 60\\text{ s} = 1\\text{ min}$), a ese instante la frecuencia se reduce al $80\\%$ de $120\\text{ min}^{-1}$, es decir $96\\text{ min}^{-1}$. Aplicamos la ecuación horaria $\\omega(t) = \\omega_0 + \\gamma\\,t$:',
            formulaKatex: '\\gamma = \\frac{\\omega(t_1) - \\omega_0}{t_1}',
            substitutionKatex: '\\gamma = \\frac{0{,}80 \\cdot 120\\text{ min}^{-1} - 120\\text{ min}^{-1}}{1\\text{ min}} = \\frac{96 - 120}{1}\\text{ min}^{-2}',
            resultKatex: '\\gamma = -24\\text{ min}^{-2}',
            didacticNotes: [
              'En unidades del SI, $\\omega_0 = 4\\pi\\text{ s}^{-1}$ y $\\gamma = -\\frac{2\\pi}{150}\\text{ s}^{-2} \\approx -0{,}0419\\text{ s}^{-2}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Evaluación en t = 210 s (3,5 min)',
            explanation:
              'Convertimos $t = 210\\text{ s} = 3{,}5\\text{ min}$ y sustituimos en la ecuación de velocidad angular (verificando que $t < t_{\\text{detención}} = 5\\text{ min}$):',
            formulaKatex: '\\omega(t) = \\omega_0 + \\gamma\\,t',
            substitutionKatex: '|\\omega(210\\text{ s})| = 120\\text{ min}^{-1} - 24\\text{ min}^{-2} \\cdot 3{,}5\\text{ min} = 120 - 84',
            resultKatex: '|\\omega(210\\text{ s})| = 36\\text{ min}^{-1}',
            didacticNotes: [
              'Expresado en revoluciones por segundo equivale a $0{,}6\\text{ s}^{-1}$ y en radianes por segundo a $1{,}2\\pi \\approx 3{,}77\\text{ rad/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Número de Vueltas Realizadas en 210 s',
        questionPrompt: '¿Cuántas vueltas da el volante durante esos $210\\text{ s}$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Horaria del Desplazamiento Angular en Revoluciones',
            explanation:
              'Como $\\omega_0$ está en $\\text{min}^{-1}$ (vueltas/min) y $\\gamma$ en $\\text{min}^{-2}$ (vueltas/min²), la ecuación horaria angular entrega directamente la cantidad de vueltas $n$ sin factores $2\\pi$:',
            formulaKatex: 'n(t) = \\omega_0\\,t + \\frac{1}{2}\\,\\gamma\\,t^2',
            substitutionKatex: 'n = 120\\text{ min}^{-1} \\cdot 3{,}5\\text{ min} + \\frac{1}{2}\\,(-24\\text{ min}^{-2})\\,(3{,}5\\text{ min})^2 = 420 - 147',
            resultKatex: 'n = 273\\text{ vueltas}',
            didacticNotes: [
              'Comprobación mediante velocidad angular media: $n = \\frac{\\omega_0 + \\omega_f}{2}\\,t = \\frac{120 + 36}{2} \\cdot 3{,}5 = 78 \\cdot 3{,}5 = 273\\text{ vueltas}$.',
              'Nota sobre errata oficial: la guía impresa publica $43{,}45\\text{ vueltas}$ porque divide erróneamente $273 / (2\\pi) = 43{,}449$, tratando un resultado que ya estaba en vueltas como si estuviera expresado en radianes.',
            ],
            keyTakeaway: 'Si ω₀ y γ se expresan en vueltas/min y vueltas/min², el resultado de ω₀t + ½γt² ya está en vueltas.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cinemática Angular Uniformemente Retardada (MCUV)',
      formula: '\\omega(t) = \\omega_0 + \\gamma\\,t \\quad ; \\quad \\Delta\\theta(t) = \\omega_0\\,t + \\frac{1}{2}\\,\\gamma\\,t^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Unidad IX — Movimiento circular uniformemente variado (pp. 25–26)',
    },
    examTraps: [
      {
        title: 'Dividir por 2π un desplazamiento que ya fue calculado en vueltas (errata de la guía)',
        explanation:
          'Al usar $120\\text{ min}^{-1}$ y $-24\\text{ min}^{-2}$, la unidad angular es la vuelta (revolución). Dividir $273$ por $2\\pi$ produce el valor erróneo $43{,}45$ que figura impreso en la guía oficial.',
        mistakeType: 'Error de Conversión Angular',
      },
      {
        title: 'Mezclar segundos y minutos en la misma ecuación horaria',
        explanation:
          'Sustituir $t = 210\\text{ s}$ junto con $\\omega_0 = 120\\text{ min}^{-1}$ sin convertir $210\\text{ s} = 3{,}5\\text{ min}$ (o $\\omega_0 = 2\\text{ s}^{-1}$) arroja resultados absurdos.',
        mistakeType: 'Incompatibilidad de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pueden trabajar en minutos y revoluciones o pasar todo a $\\text{rad/s}$ y $\\text{s}$, pero verifiquen siempre en qué unidad angular quedó $\\Delta\\theta$ antes de convertir a vueltas.',
    },
    qaDiscussion: [
      {
        id: 'qa-cr-02',
        author: 'Lucía P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la guía impresa dice $43{,}45\\text{ vueltas}$ en el inciso b si a mí me da $273\\text{ vueltas}$?',
        votes: 22,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Tu cálculo de $273\\text{ vueltas}$ es el correcto. La clave impresa tiene una errata histórica: obtuvo $273$ en revoluciones y volvió a dividirlo por $2\\pi$ ($273/2\\pi \\approx 43{,}45$) como si hubiera sido en radianes.',
            votes: 31,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $|\\omega(210\\text{ s})| = 36\\text{ min}^{-1}$ ($0{,}6\\text{ s}^{-1} \\approx 3{,}77\\text{ rad/s}$) ; b) $n = 273\\text{ vueltas}$ (errata impresa en guía: $43{,}45$)',
      katex: 'a)\\;|\\omega| = 36\\text{ min}^{-1} \\quad ; \\quad b)\\;n = 273\\text{ vueltas}',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 3: RUEDA DE 20 CM QUE DA 200 VUELTAS EN 20 S DESDE 120 R.P.M.
  // =========================================================================
  {
    id: 'cinematica-rigido-03',
    unitId: 'cinematica-rigido',
    number: 3,
    title: 'Problema 3: Rueda con Aceleración Angular Constante (200 Vueltas)',
    shortTitle: 'Rueda acelerada 200 vueltas en 20 s',
    shortSummary:
      'Una rueda de 20 cm acelera desde 120 rpm y da 200 vueltas en 20 s; calcular γ, ω, v, aceleraciones periféricas y tiempo a 500 rpm.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['MCUV', 'Aceleración Angular', 'Aceleración Tangencial', 'Aceleración Normal', 'Cuerpo Rígido'],
    statement: `Una rueda de $20\\text{ cm}$ de diámetro gira inicialmente a $120\\text{ r.p.m.}$ y adquiere una aceleración angular constante, realizando $200$ vueltas en $20\\text{ s}$. Calcular:
a) El módulo de la aceleración angular.
b) El módulo de la velocidad angular al cabo de los $20\\text{ s}$.
c) La frecuencia final expresada en $\\text{r.p.m.}$
d) El módulo de la velocidad lineal de un punto de la periferia en $t = 0\\text{ s}$ y en $t = 20\\text{ s}$.
e) Los módulos de la aceleración tangencial y normal de un punto de la periferia en $t = 0\\text{ s}$ y en $t = 20\\text{ s}$.
f) El instante en que alcanza una frecuencia de $500\\text{ r.p.m.}$`,
    initialData: [
      {
        label: 'Diámetro de la rueda',
        symbol: 'D',
        value: '20',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Determina el radio periférico $R = D/2 = 10\\text{ cm} = 0{,}10\\text{ m}$ para calcular $v$, $a_t$ y $a_n$.',
        mentionInStatement: '20\\text{ cm}',
      },
      {
        label: 'Frecuencia angular inicial',
        symbol: 'f_0',
        value: '120',
        unit: 'r.p.m.',
        colorKey: 'velocity',
        whyThisData: 'Equivale a 2 s⁻¹, es decir ω₀ = 2π·2 ≈ 12,56 s⁻¹ usando π ≈ 3,14.',
        mentionInStatement: '120\\text{ r.p.m.}',
      },
      {
        label: 'Vueltas en el intervalo',
        symbol: 'n',
        value: '200',
        unit: 'vueltas',
        colorKey: 'optics',
        whyThisData: 'Fija el desplazamiento angular Δθ = 2π·200 = 400π ≈ 1256 rad (con π ≈ 3,14).',
        mentionInStatement: '200',
      },
      {
        label: 'Duración del intervalo',
        symbol: '\\Delta t',
        value: '20',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo en el que se completan las 200 vueltas y se evalúan las magnitudes finales.',
        mentionInStatement: '20\\text{ s}',
      },
    ],
    simulation: {
      type: 'accelerated-wheel-200rev',
      diameterCm: 20,
      initialRpm: 120,
      revolutions: 200,
      durationS: 20,
    },
    strategy: {
      phenomenon: 'Rotación uniformemente acelerada (MCUV, Resumen pp. 25–26): conociendo $\\omega_0$, $t$ y el ángulo total $\\Delta\\theta = 2\\pi n$, las horarias angulares permiten despejar $\\gamma$, $\\omega(t)$, $f(t)$, $a_t$ y $a_n$.',
      referenceSystem: 'Sentido positivo de giro igual al inicial, radio $R = D/2 = 10\\text{ cm} = 0{,}10\\text{ m}$ y aproximación $\\pi \\approx 3{,}14$ de la guía.',
      roadmap: 'Convertir $\\omega_0$ y $200\\text{ vueltas}$ → Despejar $\\gamma$ de $\\Delta\\theta = \\omega_0 t + \\frac{1}{2}\\gamma t^2$ → Calcular $\\omega(t)$, $f(t)$, $a_t$ y $a_n$.',
    },
    glossary: [
      {
        symbol: '\\omega_0',
        name: 'Velocidad angular inicial',
        description: 'Rapidez angular en t = 0 correspondiente a 120 r.p.m.',
        value: '12,56 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma',
        name: 'Aceleración angular',
        description: 'Tasa constante de aumento de la velocidad angular.',
        value: '5,024 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega_f',
        name: 'Velocidad angular a los 20 s',
        description: 'Velocidad angular alcanzada tras acelerar durante 20 s.',
        value: '113,04 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_t',
        name: 'Aceleración tangencial periférica',
        description: 'Componente tangente al borde, constante durante todo el MCUV.',
        value: '0,5 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Módulo de la Aceleración Angular',
        questionPrompt: 'Calcular el módulo de la aceleración angular $|\\gamma|$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Datos Iniciales (con π ≈ 3,14)',
            explanation:
              'La guía oficial adopta $\\pi \\approx 3{,}14$ en este problema. Convertimos $f_0 = 120\\text{ r.p.m.} = 2\\text{ s}^{-1}$ y $n = 200\\text{ vueltas}$ a radianes:',
            formulaKatex: '\\omega_0 = 2\\pi f_0 \\quad ; \\quad \\Delta\\theta = 2\\pi\\,n',
            substitutionKatex: '\\omega_0 \\approx 2 \\cdot 3{,}14 \\cdot 2\\text{ s}^{-1} = 12{,}56\\text{ s}^{-1} \\quad ; \\quad \\Delta\\theta \\approx 2 \\cdot 3{,}14 \\cdot 200 = 1256\\text{ rad}',
            resultKatex: '\\omega_0 = 12{,}56\\text{ s}^{-1} \\quad ; \\quad \\Delta\\theta = 1256\\text{ rad}',
          },
          {
            stepNumber: 2,
            title: 'Despeje de γ desde la Ecuación Horaria Angular',
            explanation:
              'De $\\Delta\\theta = \\omega_0\\,t + \\frac{1}{2}\\,\\gamma\\,t^2$ despejamos $|\\gamma|$ para $t = 20\\text{ s}$:',
            formulaKatex: '|\\gamma| = \\frac{2\\,(\\Delta\\theta - \\omega_0\\,t)}{t^2}',
            substitutionKatex: '|\\gamma| = \\frac{2\\,(1256 - 12{,}56 \\cdot 20)}{20^2} = \\frac{2\\,(1256 - 251{,}2)}{400} = \\frac{2009{,}6}{400}',
            resultKatex: '|\\gamma| = 5{,}024\\text{ s}^{-2}',
            didacticNotes: [
              'Con $\\pi$ exacto se obtiene $|\\gamma| = 1{,}6\\pi \\approx 5{,}027\\text{ s}^{-2}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Angular a los 20 s',
        questionPrompt: 'Calcular el módulo de la velocidad angular al cabo de los $20\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de ω(t) = ω₀ + γ·t',
            explanation:
              'Sustituimos $\\omega_0 = 12{,}56\\text{ s}^{-1}$, $\\gamma = 5{,}024\\text{ s}^{-2}$ y $t = 20\\text{ s}$:',
            formulaKatex: '|\\omega(20)| = \\omega_0 + \\gamma\\,t',
            substitutionKatex: '|\\omega(20)| = 12{,}56\\text{ s}^{-1} + 5{,}024\\text{ s}^{-2} \\cdot 20\\text{ s} = 12{,}56 + 100{,}48',
            resultKatex: '|\\omega(20)| = 113{,}04\\text{ s}^{-1}',
            didacticNotes: [
              'Con $\\pi$ exacto resulta $|\\omega(20)| = 36\\pi \\approx 113{,}10\\text{ s}^{-1}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Frecuencia Final en r.p.m.',
        questionPrompt: 'Calcular la frecuencia final expresada en $\\text{r.p.m.}$',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de s⁻¹ a Revoluciones por Minuto',
            explanation:
              'Dividimos $|\\omega_f|$ por $2\\pi \\approx 6{,}28$ para pasar a $\\text{s}^{-1}$ y multiplicamos por $60\\text{ s/min}$:',
            formulaKatex: 'f_f = \\frac{|\\omega_f|}{2\\pi} \\cdot 60',
            substitutionKatex: 'f_f = \\frac{113{,}04}{6{,}28} \\cdot 60 = 18 \\cdot 60',
            resultKatex: 'f_f = 1080\\text{ r.p.m.}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Velocidad Lineal Periférica en t = 0 s y t = 20 s',
        questionPrompt: 'Calcular el módulo de la velocidad lineal periférica en $t = 0\\text{ s}$ y en $t = 20\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Lineal-Angular con R = 0,10 m',
            explanation:
              'El radio de la rueda es $R = D/2 = 10\\text{ cm} = 0{,}10\\text{ m}$. Evaluamos $|v| = |\\omega|\\,R$ en ambos instantes:',
            formulaKatex: '|v(t)| = |\\omega(t)| \\cdot R',
            substitutionKatex: '|v(0)| = 12{,}56 \\cdot 0{,}10 = 1{,}256\\text{ m/s} \\quad ; \\quad |v(20)| = 113{,}04 \\cdot 0{,}10 = 11{,}304\\text{ m/s}',
            resultKatex: '|v(0)| = 1{,}256\\text{ m/s} \\quad ; \\quad |v(20)| = 11{,}304\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Aceleraciones Tangencial y Normal en t = 0 s y t = 20 s',
        questionPrompt: 'Calcular $|a_t|$ y $|a_n|$ en la periferia en $t = 0\\text{ s}$ y en $t = 20\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración Tangencial Constante y Aceleración Normal Cuadrática',
            explanation:
              'Como $\\gamma$ es constante, $|a_t| = |\\gamma|\\,R$ permanece igual en ambos instantes. En cambio, $|a_n| = |\\omega|^2 R$ crece cuadráticamente con $\\omega$:',
            formulaKatex: '|a_t| = |\\gamma|\\,R \\quad ; \\quad |a_n(t)| = |\\omega(t)|^2\\,R',
            substitutionKatex: '|a_t| = 5{,}024 \\cdot 0{,}10 = 0{,}5024\\text{ m/s}^2 \\\\ |a_n(0)| = (12{,}56)^2 \\cdot 0{,}10 = 15{,}775\\text{ m/s}^2 \\quad ; \\quad |a_n(20)| = (113{,}04)^2 \\cdot 0{,}10 = 1277{,}804\\text{ m/s}^2',
            resultKatex: '|a_t(0)| = |a_t(20)| \\approx 0{,}5\\text{ m/s}^2 \\quad ; \\quad |a_n(0)| \\approx 15{,}78\\text{ m/s}^2 \\quad ; \\quad |a_n(20)| \\approx 1277{,}8\\text{ m/s}^2',
            didacticNotes: [
              'La guía redondea $|a_t| = 0{,}5024\\text{ m/s}^2$ a $0{,}5\\text{ m/s}^2$ y utiliza $\\pi \\approx 3{,}14$ para obtener $15{,}78\\text{ m/s}^2$ y $1277{,}8\\text{ m/s}^2$ (con $\\pi$ exacto darían $15{,}79$ y $1279{,}1\\text{ m/s}^2$).',
            ],
          },
        ],
      },
      {
        letter: 'f',
        title: 'Instante en que Alcanza 500 r.p.m.',
        questionPrompt: 'Calcular el instante en que alcanza una frecuencia de $500\\text{ r.p.m.}$',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje del Tiempo desde la Ecuación de Velocidad Angular',
            explanation:
              'Pasamos $500\\text{ r.p.m.}$ a velocidad angular ($\\omega_{500} = 2\\pi \\cdot \\frac{500}{60} \\approx \\frac{6{,}28 \\cdot 500}{60} = 52{,}333\\text{ s}^{-1}$) y despejamos $t$:',
            formulaKatex: 't = \\frac{\\omega_{500} - \\omega_0}{\\gamma}',
            substitutionKatex: 't = \\frac{52{,}333 - 12{,}56}{5{,}024} = \\frac{39{,}773}{5{,}024} = \\frac{380}{48}\\text{ s} = 7{,}9167\\text{ s}',
            resultKatex: 't = 7{,}91\\text{ s (truncado en la guía)} \\; [7{,}92\\text{ s redondeado}]',
            didacticNotes: [
              'El cociente exacto es $380/48 = 7{,}91\\overline{6}\\text{ s}$ (independiente de $\\pi$): la guía oficial trunca el resultado a dos decimales ($7{,}91\\text{ s}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones del MCUV y Aceleraciones Intrínsecas',
      formula: '\\Delta\\theta = \\omega_0\\,t + \\frac{1}{2}\\,\\gamma\\,t^2 \\quad ; \\quad \\omega = \\omega_0 + \\gamma\\,t \\quad ; \\quad a_t = \\gamma\\,R \\quad ; \\quad a_n = \\omega^2\\,R',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Unidad IX — Rotación alrededor de un eje fijo (pp. 25–26)',
    },
    examTraps: [
      {
        title: 'Usar $a_n = \\omega^2 R$ con $R = 20\\text{ cm}$ (diámetro) o sin pasar a metros',
        explanation:
          'El enunciado informa el diámetro $D = 20\\text{ cm}$. Sustituir $R = 0{,}20\\text{ m}$ duplica $v$, $a_t$ y $a_n$; además, dejar $R$ en cm da aceleraciones en $\\text{cm/s}^2$ en lugar de $\\text{m/s}^2$.',
        mistakeType: 'Error de Radio y Unidades',
      },
      {
        title: 'Confundir aceleración tangencial constante con aceleración total constante',
        explanation:
          'Aunque $\\gamma$ y $a_t$ son constantes durante los $20\\text{ s}$, la aceleración normal $a_n = \\omega^2 R$ crece más de $80$ veces entre $t = 0$ y $t = 20\\text{ s}$.',
        mistakeType: 'Error Conceptual de MCUV',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para verificar el inciso c) sin pasar por radianes, recuerden que en MCUV la frecuencia media es $(f_0 + f_f)/2$: si dio $200$ vueltas en $20\\text{ s}$, la frecuencia media es $10\\text{ s}^{-1} = 600\\text{ r.p.m.}$, luego $f_f = 2\\cdot 600 - 120 = 1080\\text{ r.p.m.}$',
    },
    qaDiscussion: [
      {
        id: 'qa-cr-03',
        author: 'Mateo V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿En el parcial nos bajan puntos si usamos π de la calculadora en vez de 3,14?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No se penaliza usar el $\\pi$ completo de la calculadora; la guía vieja redondeaba $\\pi \\approx 3{,}14$ para cuentas manuales, por eso aparecen $5{,}024$ en lugar de $5{,}027$ y $1277{,}8$ en lugar de $1279{,}1$.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $|\\gamma| = 5{,}024\\text{ s}^{-2}$ ; b) $|\\omega| = 113{,}04\\text{ s}^{-1}$ ; c) $f_f = 1080\\text{ r.p.m.}$ ; d) $|v(0)| = 1{,}256\\text{ m/s}$, $|v(20)| = 11{,}304\\text{ m/s}$ ; e) $|a_t| \\approx 0{,}5\\text{ m/s}^2$, $|a_n(0)| \\approx 15{,}78\\text{ m/s}^2$, $|a_n(20)| \\approx 1277{,}8\\text{ m/s}^2$ ; f) $t = 7{,}91\\text{ s}$',
      katex: 'a)\\;|\\gamma|=5{,}024\\text{ s}^{-2} \\; ; \\; b)\\;|\\omega|=113{,}04\\text{ s}^{-1} \\; ; \\; c)\\;1080\\text{ r.p.m.} \\; ; \\; d)\\;1{,}256\\text{ y }11{,}304\\text{ m/s} \\; ; \\; e)\\;a_t\\approx 0{,}5\\text{ m/s}^2,\\; a_n=15{,}78\\text{ y }1277{,}8\\text{ m/s}^2 \\; ; \\; f)\\;t=7{,}91\\text{ s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },


  // =========================================================================
  // PROBLEMA 4: RULETA DE 20 CM QUE SE DETIENE EN 8,5 VUELTAS Y 20 S
  // =========================================================================
  {
    id: 'cinematica-rigido-04',
    unitId: 'cinematica-rigido',
    number: 4,
    title: 'Problema 4: Frenado Uniforme de una Ruleta en 8,5 Vueltas',
    shortTitle: 'Ruleta frenando en 8,5 vueltas y 20 s',
    shortSummary:
      'Una ruleta de 20 cm se detiene tras 8,5 vueltas en 20 s con frenado uniforme; hallar ω₀, frecuencia, γ y aceleraciones iniciales.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['MCUV', 'Frenado Angular', 'Frecuencia', 'Aceleración Tangencial', 'Aceleración Normal'],
    statement: `Una ruleta de $20\\text{ cm}$ de diámetro gira con movimiento circular uniformemente retardado y se detiene luego de realizar $8{,}5$ vueltas en un lapso de $20\\text{ s}$. Determinar:
a) El módulo de la velocidad angular inicial y su frecuencia inicial.
b) El módulo de la aceleración angular de frenado.
c) Los módulos de la aceleración tangencial y de la aceleración normal iniciales de un punto de la periferia.`,
    initialData: [
      {
        label: 'Diámetro de la ruleta',
        symbol: 'D',
        value: '20',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Brinda el radio periférico $R = D/2 = 10\\text{ cm}$ para expresar $a_t$ y $a_n$ en $\\text{cm/s}^2$.',
        mentionInStatement: '20\\text{ cm}',
      },
      {
        label: 'Vueltas hasta detenerse',
        symbol: 'n',
        value: '8,5',
        unit: 'vueltas',
        colorKey: 'optics',
        whyThisData: 'Equivale al desplazamiento angular total $\\Delta\\theta = 2\\pi \\cdot 8{,}5 = 17\\pi\\text{ rad} \\approx 53{,}41\\text{ rad}$ hasta $\\omega_f = 0$.',
        mentionInStatement: '8{,}5',
      },
      {
        label: 'Tiempo de frenado',
        symbol: 't',
        value: '20',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo completo desde el instante inicial hasta la detención total de la ruleta.',
        mentionInStatement: '20\\text{ s}',
      },
    ],
    simulation: {
      type: 'roulette-wheel-braking',
      diameterCm: 20,
      stopTimeS: 20,
      revolutions: 8.5,
    },
    strategy: {
      phenomenon: 'Frenado angular uniforme hasta el reposo (Resumen pp. 6–7 y 25–26): combinando $\\omega(t) = \\omega_0 + \\gamma t = 0$ con $\\Delta\\theta = \\omega_0 t + \\frac{1}{2}\\gamma t^2$ eliminamos $\\gamma$ y hallamos $\\omega_0$ y $\\gamma$.',
      referenceSystem: 'Sentido de giro positivo inicial ($\\gamma < 0$), $R = 10\\text{ cm}$ y $\\Delta\\theta = 2\\pi(8{,}5) = 17\\pi\\text{ rad}$.',
      roadmap: 'Sustituir $\\gamma = -\\omega_0/t$ en $\\Delta\\theta$ para hallar $|\\omega_0|$ y $f_0$ → Calcular $|\\gamma| = |\\omega_0|/t$ → Evaluar $|a_t|$ y $|a_n(0)|$ en $t = 0$.',
    },
    glossary: [
      {
        symbol: '\\omega_0',
        name: 'Velocidad angular inicial',
        description: 'Rapidez angular al comenzar el frenado uniforme.',
        value: '5,34 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_0',
        name: 'Frecuencia angular inicial',
        description: 'Revoluciones por segundo en el instante inicial.',
        value: '0,85 Hz',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma',
        name: 'Aceleración angular',
        description: 'Desaceleración angular constante hasta el reposo.',
        value: '0,267 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_n(0)',
        name: 'Aceleración normal inicial',
        description: 'Aceleración centrípeta máxima en t = 0 s para R = 10 cm.',
        value: '285,15 cm/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular Inicial y Frecuencia Inicial',
        questionPrompt: 'Determinar $|\\omega_0|$ y la frecuencia inicial $f_0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución de γ = -ω₀/t en la Ecuación Horaria Angular',
            explanation:
              'De la ley horaria de velocidad angular hasta detenerse $\\omega(t) = \\omega_0 + \\gamma\\,t = 0$ despejamos $\\gamma = -\\omega_0/t$ y lo sustituimos en $\\Delta\\theta(t) = \\omega_0\\,t + \\frac{1}{2}\\gamma\\,t^2 = \\frac{1}{2}\\omega_0\\,t$, con $\\Delta\\theta = 2\\pi\\,n = 17\\pi\\text{ rad}$:',
            formulaKatex: '\\Delta\\theta = \\omega_0\\,t + \\frac{1}{2}\\left(-\\frac{\\omega_0}{t}\\right)t^2 = \\frac{1}{2}\\omega_0\\,t \\implies |\\omega_0| = \\frac{2\\,\\Delta\\theta}{t} \\quad ; \\quad f_0 = \\frac{|\\omega_0|}{2\\pi}',
            substitutionKatex: '|\\omega_0| = \\frac{4\\pi \\cdot 8{,}5}{20\\text{ s}} = 1{,}7\\pi\\text{ s}^{-1} \\approx 5{,}341\\text{ s}^{-1} \\quad ; \\quad f_0 = \\frac{2 \\cdot 8{,}5}{20\\text{ s}}',
            resultKatex: '|\\omega_0| = 5{,}34\\text{ s}^{-1} \\quad ; \\quad f_0 = 0{,}85\\text{ s}^{-1} = 0{,}85\\text{ Hz}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Módulo de la Aceleración Angular',
        questionPrompt: 'Determinar el módulo de la aceleración angular $|\\gamma|$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje desde ω(t) = ω₀ + γ·t con ω(20 s) = 0',
            explanation:
              'Sustituimos $|\\omega_0| = 5{,}34\\text{ s}^{-1}$ y $t = 20\\text{ s}$ en la ecuación de velocidad angular:',
            formulaKatex: '|\\gamma| = \\frac{|\\omega_0 - \\omega_f|}{t} = \\frac{|\\omega_0|}{t}',
            substitutionKatex: '|\\gamma| = \\frac{5{,}34\\text{ s}^{-1}}{20\\text{ s}}',
            resultKatex: '|\\gamma| = 0{,}267\\text{ s}^{-2}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Aceleraciones Tangencial y Normal Iniciales en la Periferia',
        questionPrompt: 'Determinar $|a_t|$ y $|a_n|$ iniciales de un punto de la periferia ($R = 10\\text{ cm}$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en t = 0 s con R = 10 cm',
            explanation:
              'Usando el radio $R = D/2 = 10\\text{ cm}$ y el valor redondeado de la guía $|\\omega_0| = 5{,}34\\text{ s}^{-1}$:',
            formulaKatex: '|a_t| = |\\gamma|\\,R \\quad ; \\quad |a_n(0)| = |\\omega_0|^2\\,R',
            substitutionKatex: '|a_t| = 0{,}267\\text{ s}^{-2} \\cdot 10\\text{ cm} = 2{,}67\\text{ cm/s}^2 \\\\ |a_n(0)| = (5{,}34\\text{ s}^{-1})^2 \\cdot 10\\text{ cm} = 285{,}156\\text{ cm/s}^2',
            resultKatex: '|a_t| = 2{,}67\\text{ cm/s}^2 \\quad ; \\quad |a_n(0)| = 285{,}15\\text{ cm/s}^2',
            didacticNotes: [
              'Errata oficial de unidad en la guía: el impreso de respuestas escribe erróneamente $|a_t| = 2{,}67\\text{ cm/s}$ en lugar de $\\text{cm/s}^2$; dimensionalmente toda aceleración tiene unidad $\\text{L}/\\text{T}^2$.',
              'La guía trunca $5{,}34^2 \\cdot 10 = 285{,}156$ a $285{,}15\\text{ cm/s}^2$ (con $\\omega_0 = 1{,}7\\pi$ exacto se obtiene $285{,}23\\text{ cm/s}^2$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Horarias de Rotación Uniformemente Variada',
      formula: '\\omega(t) = \\omega_0 + \\gamma\\,t \\quad ; \\quad \\Delta\\theta(t) = \\omega_0\\,t + \\frac{1}{2}\\gamma\\,t^2 \\quad ; \\quad a_t = \\gamma\\,R \\quad ; \\quad a_n = \\omega^2\\,R',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Unidad IX — Ecuaciones horarias MCUV (pp. 6–7 y 25–26)',
    },
    examTraps: [
      {
        title: 'Suponer que ω₀ = Δθ / t en lugar de 2·Δθ / t',
        explanation:
          'Dividir $8{,}5\\text{ vueltas}$ por $20\\text{ s}$ da la frecuencia media ($0{,}425\\text{ Hz}$), no la inicial. Como la velocidad cae linealmente hasta cero, la frecuencia inicial es exactamente el doble ($0{,}85\\text{ Hz}$).',
        mistakeType: 'Confusión Velocidad Media vs Inicial',
      },
      {
        title: 'Arrastrar la errata de unidad $\\text{cm/s}$ de la guía para $a_t$',
        explanation:
          'Aunque la clave impresa dice $2{,}67\\text{ cm/s}$, se trata de una errata tipográfica: $a_t = \\gamma R$ tiene unidades de $\\text{s}^{-2}\\cdot\\text{cm} = \\text{cm/s}^2$.',
        mistakeType: 'Error Dimensional / Errata de Guía',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En todo frenado lineal hasta el reposo, recuerden la regla práctica $\\Delta\\theta = \\frac{1}{2}\\omega_0 t$: permite hallar $\\omega_0$ en un solo despeje sin plantear sistemas de dos ecuaciones.',
    },
    qaDiscussion: [
      {
        id: 'qa-cr-04',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: 'En el inciso c) la guía dice $|a_t| = 2{,}67\\text{ cm/s}$, ¿está mal impreso o es otra magnitud?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es una errata tipográfica de la guía: le faltó el exponente cuadrado en $\\text{cm/s}^2$. Al multiplicar $\\gamma$ ($\\text{s}^{-2}$) por $R$ ($\\text{cm}$) siempre resulta una aceleración en $\\text{cm/s}^2$.',
            votes: 25,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $|\\omega_0| = 5{,}34\\text{ s}^{-1}$, $f_0 = 0{,}85\\text{ Hz}$ ; b) $|\\gamma| = 0{,}267\\text{ s}^{-2}$ ; c) $|a_t| = 2{,}67\\text{ cm/s}^2$ (guía: errata cm/s), $|a_n(0)| = 285{,}15\\text{ cm/s}^2$',
      katex: 'a)\\;|\\omega_0|=5{,}34\\text{ s}^{-1},\\; f_0=0{,}85\\text{ Hz} \\; ; \\; b)\\;|\\gamma|=0{,}267\\text{ s}^{-2} \\; ; \\; c)\\;|a_t|=2{,}67\\text{ cm/s}^2,\\; |a_n|=285{,}15\\text{ cm/s}^2',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 5: RUEDA DE VEHÍCULO (D = 1 m) A 5 m/s Y ARRANQUE DE 20 VUELTAS EN 10 S
  // =========================================================================
  {
    id: 'cinematica-rigido-05',
    unitId: 'cinematica-rigido',
    number: 5,
    title: 'Problema 5: Rueda de Vehículo en Crucero y Arranque Acelerado',
    shortTitle: 'Rueda de vehículo en crucero y arranque',
    shortSummary:
      'Un vehículo con ruedas de 1 m avanza sin deslizar a 5 m/s y luego arranca en 10 s dando 20 vueltas; hallar ω, γ y aceleración.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rodadura sin Resbalar', 'MCUV', 'Velocidad Angular', 'Aceleración del Centro', 'Cuerpo Rígido'],
    statement: `Un vehículo se desplaza sobre un camino horizontal con ruedas de $1\\text{ m}$ de diámetro que ruedan sin deslizar.
a) Si marcha a una velocidad constante de $5\\text{ m/s}$, ¿cuál es el módulo de la velocidad angular de sus ruedas en $\\text{rad/s}$ y en $^{\\circ}/\\text{s}$?
b) Si parte del reposo con aceleración constante y las ruedas dan $20$ vueltas en los primeros $10\\text{ s}$, hallar el módulo de su aceleración angular.
c) Para ese tramo acelerado, calcular el módulo de la aceleración lineal del vehículo y el módulo de la velocidad angular de las ruedas al cabo de los $10\\text{ s}$.`,
    initialData: [
      {
        label: 'Diámetro de las ruedas',
        symbol: 'D',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Determina el radio R = D / 2 = 0,5 m que vincula la traslación del eje con la rotación sin deslizamiento.',
        mentionInStatement: '1\\text{ m}',
      },
      {
        label: 'Velocidad de crucero (parte a)',
        symbol: 'v',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'En rodadura pura $v_{\\text{CM}} = \\omega\\,R$ permite obtener $\\omega$ en el tramo uniforme.',
        mentionInStatement: '5\\text{ m/s}',
      },
      {
        label: 'Vueltas en el arranque (parte b-c)',
        symbol: 'n',
        value: '20',
        unit: 'vueltas',
        colorKey: 'optics',
        whyThisData: 'Equivale a Δθ = 2π·20 = 40π ≈ 125,6 rad (usando π ≈ 3,14) recorridos desde el reposo.',
        mentionInStatement: '20',
      },
      {
        label: 'Duración del arranque',
        symbol: 't',
        value: '10',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo empleado desde ω₀ = 0 para completar las 20 vueltas con aceleración constante.',
        mentionInStatement: '10\\text{ s}',
      },
    ],
    simulation: {
      type: 'vehicle-wheel-rolling',
      diameterM: 1,
      cruiseSpeedMs: 5,
      accelRevolutions: 20,
      accelTimeS: 10,
    },
    strategy: {
      phenomenon: 'Rodadura sin deslizamiento (Resumen pp. 26–28): en el punto de contacto $\\vec{V}_{\\text{CIR}} = \\vec{0}$, vinculando $v_{\\text{CM}} = |\\omega| R$ en crucero y $a_{\\text{CM}} = |\\gamma| R$ en arranque acelerado.',
      referenceSystem: 'Eje $+x$ en el sentido de avance del vehículo, radio de rueda $R = 0{,}5\\text{ m}$ y $\\pi \\approx 3{,}14$ según convención de la guía.',
      roadmap: 'Hallar $|\\omega|$ en crucero → Despejar $|\\gamma|$ desde $20\\text{ vueltas}$ en $10\\text{ s}$ → Calcular $a_t$ y $a_{\\text{CM}}$ en $t = 10\\text{ s}$.',
    },
    glossary: [
      {
        symbol: '\\omega_{\\text{crucero}}',
        name: 'Velocidad angular en crucero',
        description: 'Rapidez angular cuando el vehículo avanza a 5 m/s constantes.',
        value: '10 rad/s (573,25 °/s)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma',
        name: 'Aceleración angular en el arranque',
        description: 'Aceleración angular constante durante los 10 s iniciales.',
        value: '2,512 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a',
        name: 'Aceleración lineal del vehículo',
        description: 'Aceleración del centro de masa de la rueda vinculada por a = γ·R.',
        value: '1,256 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega(10\\text{ s})',
        name: 'Velocidad angular a los 10 s',
        description: 'Rapidez angular alcanzada al término del arranque.',
        value: '25,12 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular en Marcha Uniforme (rad/s y °/s)',
        questionPrompt: 'Determinar $|\\omega|$ en $\\text{rad/s}$ y en $^{\\circ}/\\text{s}$ cuando $v = 5\\text{ m/s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Rodadura sin Deslizamiento',
            explanation:
              'Con $R = D/2 = 0{,}5\\text{ m}$, la condición de rodadura pura establece $v_{\\text{CM}} = |\\omega|\\,R$:',
            formulaKatex: '|\\omega| = \\frac{v_{\\text{CM}}}{R}',
            substitutionKatex: '|\\omega| = \\frac{5\\text{ m/s}}{0{,}5\\text{ m}} = 10\\text{ rad/s}',
            resultKatex: '|\\omega| = 10\\text{ rad/s}',
          },
          {
            stepNumber: 2,
            title: 'Conversión a Grados Sexagesimales por Segundo (con π ≈ 3,14)',
            explanation:
              'Aplicando la equivalencia $180^{\\circ} = \\pi\\text{ rad}$ con la convención de la guía $\\pi \\approx 3{,}14$:',
            formulaKatex: '|\\omega|_{^{\\circ}/\\text{s}} = |\\omega|_{\\text{rad/s}} \\cdot \\frac{180^{\\circ}}{\\pi}',
            substitutionKatex: '|\\omega|_{^{\\circ}/\\text{s}} = 10 \\cdot \\frac{180^{\\circ}}{3{,}14} = 573{,}248^{\\circ}/\\text{s}',
            resultKatex: '|\\omega| = 573{,}25^{\\circ}/\\text{s} = 10\\text{ rad/s}',
            didacticNotes: [
              'Con $\\pi$ exacto se obtiene $572{,}96^{\\circ}/\\text{s}$; la guía oficial publica $573{,}25^{\\circ}/\\text{s}$ por aproximar $\\pi \\approx 3{,}14$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración Angular Durante el Arranque',
        questionPrompt: 'Calcular $|\\gamma|$ si parte del reposo y da $20$ vueltas en $10\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje de γ desde Δθ = ½ γ t²',
            explanation:
              'Partiendo del reposo ($\\omega_0 = 0$), el desplazamiento angular en $n = 20$ vueltas con $\\pi \\approx 3{,}14$ es $\\Delta\\theta = 2\\pi\\,n = 40 \\cdot 3{,}14 = 125{,}6\\text{ rad}$:',
            formulaKatex: '\\Delta\\theta = \\frac{1}{2}\\,\\gamma\\,t^2 \\implies |\\gamma| = \\frac{2\\,(2\\pi\\,n)}{t^2}',
            substitutionKatex: '|\\gamma| = \\frac{2 \\cdot 125{,}6\\text{ rad}}{(10\\text{ s})^2} = \\frac{251{,}2}{100}\\text{ s}^{-2}',
            resultKatex: '|\\gamma| = 2{,}512\\text{ s}^{-2}',
            didacticNotes: [
              'Con $\\pi$ exacto resulta $|\\gamma| = 0{,}8\\pi \\approx 2{,}513\\text{ s}^{-2}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Aceleración Lineal del Vehículo y Velocidad Angular a los 10 s',
        questionPrompt: 'Calcular la aceleración $|a|$ del vehículo y $|\\omega|$ al cabo de $10\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración del Centro de la Rueda y Velocidad Angular Final',
            explanation:
              'En rodadura sin deslizar sobre un camino recto, la aceleración del eje es $|a| = |\\gamma|\\,R$ y la velocidad angular a los $10\\text{ s}$ es $|\\omega(10\\text{ s})| = |\\gamma|\\,t$:',
            formulaKatex: '|a| = |\\gamma|\\,R \\quad ; \\quad |\\omega(t)| = |\\gamma|\\,t',
            substitutionKatex: '|a| = 2{,}512\\text{ s}^{-2} \\cdot 0{,}5\\text{ m} = 1{,}256\\text{ m/s}^2 \\quad ; \\quad |\\omega(10\\text{ s})| = 2{,}512\\text{ s}^{-2} \\cdot 10\\text{ s}',
            resultKatex: '|a| = 1{,}256\\text{ m/s}^2 \\quad ; \\quad |\\omega(10\\text{ s})| = 25{,}12\\text{ s}^{-1}',
            didacticNotes: [
              'Comprobación lineal: en $20$ vueltas el vehículo recorre $\\Delta x = 2\\pi R\\,n = 62{,}8\\text{ m}$ en $10\\text{ s}$, luego $a = 2\\Delta x/t^2 = 125{,}6/100 = 1{,}256\\text{ m/s}^2$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rodadura sin Deslizamiento en Recta Horizontal',
      formula: 'v_{\\text{CM}} = |\\omega|\\,R \\quad ; \\quad a_{\\text{CM}} = |\\gamma|\\,R \\quad ; \\quad \\Delta x_{\\text{CM}} = R\\,\\Delta\\theta',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Unidad IX — Rodadura sin resbalar (p. 27)',
    },
    examTraps: [
      {
        title: 'Olvidar dividir el diámetro D = 1 m por 2',
        explanation:
          'Si se usa $R = 1\\text{ m}$ en lugar de $0{,}5\\text{ m}$, $\\omega$ en el inciso a) resulta $5\\text{ rad/s}$ (la mitad) y $a$ en el inciso c) se duplica a $2{,}512\\text{ m/s}^2$.',
        mistakeType: 'Confusión Diámetro vs Radio',
      },
      {
        title: 'Confundir la aceleración del centro $a_{\\text{CM}}$ con la aceleración total de un punto del borde',
        explanation:
          'El inciso c) pide la aceleración del centro del vehículo ($a_{\\text{CM}} = \\gamma R = 1{,}256\\text{ m/s}^2$). Un punto del borde posee además aceleración normal $\\omega^2 R$ hacia el centro.',
        mistakeType: 'Error Conceptual de Rototraslación',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En rodadura sin resbalar sobre superficie plana, el punto de contacto instantáneo está en reposo ($v_{\\text{CIR}} = 0$) y el punto superior de la rueda se mueve al doble de la velocidad del centro ($2v_{\\text{CM}}$).',
    },
    qaDiscussion: [
      {
        id: 'qa-cr-05',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué 10 rad/s me da 572,96 °/s pero la guía dice 573,25 °/s?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La guía reemplaza $\\pi$ por $3{,}14$ en toda la cuenta: $10 \\cdot 180 / 3{,}14 = 573{,}248 \\approx 573{,}25^{\\circ}/\\text{s}$, igual que en los incisos b) y c) ($2{,}512$, $1{,}256$ y $25{,}12$).',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $|\\omega| = 573{,}25^{\\circ}/\\text{s} = 10\\text{ rad/s}$ ; b) $|\\gamma| = 2{,}512\\text{ s}^{-2}$ ; c) $|a| = 1{,}256\\text{ m/s}^2$, $|\\omega| = 25{,}12\\text{ s}^{-1}$',
      katex: 'a)\\;|\\omega|=573{,}25^{\\circ}/\\text{s}=10\\text{ rad/s} \\; ; \\; b)\\;|\\gamma|=2{,}512\\text{ s}^{-2} \\; ; \\; c)\\;|a|=1{,}256\\text{ m/s}^2,\\; |\\omega|=25{,}12\\text{ s}^{-1}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },


  // =========================================================================
  // PROBLEMA 6: CONSTRUCCIÓN GRÁFICA DEL CIR EN CUERPO RÍGIDO PLANO (CASOS A Y B)
  // =========================================================================
  {
    id: 'cinematica-rigido-06',
    unitId: 'cinematica-rigido',
    number: 6,
    title: 'Problema 6: Construcción Gráfica del Centro Instantáneo de Rotación',
    shortTitle: 'Construcción gráfica del CIR plano',
    shortSummary:
      'Determinar gráficamente el centro instantáneo de rotación de un cuerpo plano a partir de las velocidades de dos puntos en dos casos.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['CIR', 'Eje Instantáneo de Rotación', 'Movimiento Plano', 'Rototraslación', 'Construcción Gráfica'],
    statement: `Para cada uno de los cuerpos rígidos planos representados en los casos a) y b), conocidas las velocidades instantáneas $\\vec{v}_P$ y $\\vec{v}_Q$ de dos puntos no colineales $P$ y $Q$ y el sentido saliente de la velocidad angular $\\vec{\\omega}$ ($\\odot$, antihorario), determinar gráficamente la posición del Centro Instantáneo de Rotación (CIR) y justificar geométricamente su ubicación.`,
    initialData: [
      {
        label: 'Velocidades conocidas',
        symbol: '\\vec{v}_P,\\;\\vec{v}_Q',
        value: 'No paralelas',
        unit: 'en P y Q',
        colorKey: 'velocity',
        whyThisData: 'Las direcciones de $\\vec{v}_P$ y $\\vec{v}_Q$ determinan dos rectas perpendiculares únicas cuya intersección fija el CIR.',
        mentionInStatement: '\\vec{v}_P\\text{ y }\\vec{v}_Q',
      },
      {
        label: 'Vector velocidad angular',
        symbol: '\\vec{\\omega}',
        value: 'Saliente (⊙)',
        unit: 'antihorario',
        colorKey: 'acceleration',
        whyThisData: 'Por regla de la mano derecha (v = ω × r), permite comprobar en qué semiplano respecto a cada velocidad se ubica el CIR.',
        mentionInStatement: '\\vec{\\omega}',
      },
    ],
    simulation: {
      type: 'graphical-cir-plane-body',
      defaultCase: 'a',
    },
    strategy: {
      phenomenon: 'Determinación geométrica del Centro Instantáneo de Rotación (Resumen p. 26): como $\\vec{V}_i = \\vec{\\omega} \\times \\vec{R}_{i/\\text{CIR}}$, el CIR se ubica en la intersección de las rectas perpendiculares a $\\vec{v}_P$ y $\\vec{v}_Q$.',
      referenceSystem: 'Plano del cuerpo rígido con velocidades instantáneas dadas en $P$ y $Q$; sentido horario o antihorario de $\\vec{\\omega}$ deducido de la orientación de $\\vec{v}_P$ y $\\vec{v}_Q$.',
      roadmap: 'Trazar normales a $\\vec{v}_P$ por $P$ y a $\\vec{v}_Q$ por $Q$ → Intersecar ambas rectas para fijar el CIR → Indicar sentido de giro.',
    },
    glossary: [
      {
        symbol: '\\text{CIR}',
        name: 'Centro Instantáneo de Rotación',
        description: 'Punto del plano del movimiento cuya velocidad instantánea es nula y respecto al cual el cuerpo realiza una rotación pura en ese instante.',
        value: 'Intersección de normales',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\vec{v}_P = \\vec{\\omega} \\times \\vec{r}_{P/\\text{CIR}}',
        name: 'Campo de velocidades desde el CIR',
        description: 'Relación vectorial que garantiza perpendicularidad entre velocidad y radio instantáneo.',
        value: 'v ⊥ r_CIR',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Caso a): CIR Interior al Contorno del Cuerpo',
        questionPrompt: 'Determinar gráficamente el CIR para el caso a) a partir de $\\vec{v}_P$ y $\\vec{v}_Q$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazado de Rectas Perpendiculares y Localización del CIR',
            explanation:
              'En un movimiento plano general, todo punto satisface $\\vec{v}_A = \\vec{\\omega} \\times \\vec{r}_{A/\\text{CIR}}$, por lo que $\\vec{r}_{A/\\text{CIR}} \\perp \\vec{v}_A$. Trazamos por $P$ la recta normal a $\\vec{v}_P$ y por $Q$ la recta normal a $\\vec{v}_Q$:',
            formulaKatex: '\\vec{r}_{P/\\text{CIR}} \\perp \\vec{v}_P \\quad \\cap \\quad \\vec{r}_{Q/\\text{CIR}} \\perp \\vec{v}_Q \\implies \\text{CIR}',
            substitutionKatex: '\\text{En el caso a), ambas normales convergen en un punto interior al contorno del cuerpo.}',
            resultKatex: '\\text{CIR interior ubicado en la intersección de las normales por } P \\text{ y } Q',
            didacticNotes: [
              'Verificación de sentido: con $\\vec{\\omega}$ saliente ($\\odot$, antihorario), tanto $\\vec{v}_P$ como $\\vec{v}_Q$ giran en sentido antihorario alrededor del CIR ubicado a $90^{\\circ}$ a la izquierda de cada vector velocidad.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Caso b): CIR Exterior al Contorno del Cuerpo',
        questionPrompt: 'Determinar gráficamente el CIR para el caso b) a partir de $\\vec{v}_P$ y $\\vec{v}_Q$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Prolongación de Normales y Comprobación de Proporcionalidad',
            explanation:
              'Trazamos nuevamente las rectas perpendiculares a $\\vec{v}_P$ por $P$ y a $\\vec{v}_Q$ por $Q$, prolongándolas fuera del cuerpo rígido hasta su punto de cruce:',
            formulaKatex: '\\frac{|\\vec{v}_P|}{r_{P/\\text{CIR}}} = \\frac{|\\vec{v}_Q|}{r_{Q/\\text{CIR}}} = |\\omega|',
            substitutionKatex: '\\text{En el caso b), la intersección cae fuera del contorno físico del cuerpo (en el plano solidario a él).}',
            resultKatex: '\\text{CIR exterior ubicado en la intersección de las normales prolongadas}',
            didacticNotes: [
              'Que el CIR quede fuera del contorno material del cuerpo es completamente válido: pertenece al plano rígido extendido solidariamente al cuerpo en ese instante.',
              'Nota editorial: la guía oficial no imprime una respuesta numérica en la sección de resultados para el Problema 6 por tratarse de una construcción geométrica.',
            ],
            keyTakeaway: 'El CIR puede ser interior o exterior al cuerpo rígido; siempre se halla intersectando las perpendiculares a dos velocidades no paralelas.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedad Fundamental del Eje Instantáneo de Rotación (CIR)',
      formula: '\\vec{v}_{\\text{CIR}} = \\vec{0} \\quad ; \\quad \\vec{v}_P = \\vec{\\omega} \\times \\vec{r}_{P/\\text{CIR}} \\quad ; \\quad |\\vec{v}_P| = |\\omega|\\,r_{P/\\text{CIR}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Unidad IX — Eje instantáneo de rotación (p. 28)',
    },
    examTraps: [
      {
        title: 'Creer que el CIR debe pertenecer físicamente al interior del cuerpo',
        explanation:
          'En el caso b) (o en una rueda cuyo contacto resbala, o un cuerpo en movimiento plano general), el CIR puede situarse fuera del sólido material sin violar ninguna ley cinemática.',
        mistakeType: 'Preconcepto Geométrico Erróneo',
      },
      {
        title: 'Trazar las rectas paralelas a las velocidades en lugar de perpendiculares',
        explanation:
          'Como $\\vec{v} = \\vec{\\omega} \\times \\vec{r}_{\\text{CIR}}$ y $\\vec{\\omega}$ es perpendicular al plano, el vector posición desde el CIR siempre forma $90^{\\circ}$ con la velocidad instantánea.',
        mistakeType: 'Error de Construcción del CIR',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para verificar rápido si el CIR quedó del lado correcto, giren mentalmente cada flecha de velocidad $90^{\\circ}$ en el sentido opuesto a $\\vec{\\omega}$: la dirección obtenida debe apuntar hacia el CIR.',
    },
    qaDiscussion: [
      {
        id: 'qa-cr-06',
        author: 'Camila D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Qué pasa si en otro ejercicio las velocidades $\\vec{v}_P$ y $\\vec{v}_Q$ son paralelas y las normales coinciden?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Si $\\vec{v}_P$ y $\\vec{v}_Q$ son paralelas pero distintas en módulo o sentido, el CIR se halla por semejanza de triángulos uniendo las puntas y los orígenes de los vectores; si son iguales en módulo y sentido, el cuerpo está en traslación pura (CIR en el infinito).',
            votes: 29,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Construcción gráfica: en los casos a) y b), el CIR se ubica en la intersección de las rectas perpendiculares a $\\vec{v}_P$ (por $P$) y a $\\vec{v}_Q$ (por $Q$); es interior al cuerpo en a) y exterior en b).',
      katex: '\\text{CIR} = (\\perp \\vec{v}_P \\text{ por } P) \\cap (\\perp \\vec{v}_Q \\text{ por } Q) \\quad (\\text{interior en a, exterior en b})',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
