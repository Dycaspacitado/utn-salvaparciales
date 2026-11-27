import { Exercise } from '@/types/exercise';

export const DINAMICA_P120_P136: Exercise[] = [
  // =========================================================================
  // PROBLEMA 120: CENTRO DE MASA DE LA MOLÉCULA DE MONÓXIDO DE CARBONO (CO)
  // =========================================================================
  {
    id: 'dinamica-120',
    unitId: 'dinamica-punto',
    number: 120,
    title: 'Problema 120: Centro de Masa de la Molécula Diatómica de Monóxido de Carbono (CO)',
    shortTitle: 'Centro de masa molécula CO',
    shortSummary: 'Dos átomos de carbono (12 g) y oxígeno (16 g) separados 1,2·10⁻⁸ cm; determinar la distancia desde el oxígeno al centro de masa.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 120 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Centro de Masa', 'Sistema Discreto', 'Molécula CO', 'Unidades Atómicas', 'Unidimensional'],
    statement: `La separación entre los dos átomos de la molécula de monóxido de carbono (CO) es aproximadamente, $1{,}2\\cdot 10^{-8}\\text{ cm}$. Determinar la distancia del centro del átomo de oxígeno al centro de masa de la molécula, sabiendo que las masas atómicas expresadas en gramos son de $12\\text{ g}$ para el carbono y $16\\text{ g}$ el oxígeno.`,
    initialData: [
      {
        label: 'Separación Interatómica',
        symbol: 'd',
        value: '1,2 · 10⁻⁸',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia entre los centros de los núcleos de carbono y oxígeno en el enlace CO.',
        mentionInStatement: '1,2 10^{-8} cm',
      },
      {
        label: 'Masa Atómica del Carbono',
        symbol: 'm_C',
        value: '12',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa molar de referencia del carbono (1 mol), proporcional a la masa de un átomo individual.',
        mentionInStatement: '12 g para el carbono',
      },
      {
        label: 'Masa Atómica del Oxígeno',
        symbol: 'm_O',
        value: '16',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa molar de referencia del oxígeno (1 mol), proporcional a la masa de un átomo individual.',
        mentionInStatement: '16 g el oxígeno',
      },
    ],
    simulation: {
      type: 'co-molecule-center-of-mass',
      massCarbonG: 12,
      massOxygenG: 16,
      bondLengthCmExp: 1.2,
    },
    strategy: {
      phenomenon: 'Centro de masa discreto de un sistema binario (Resumen p. 19): la posición del CM pondera las coordenadas por cada masa ($x_{\\text{CM}} = \\sum m_i x_i / m_t$), desplazándose hacia el átomo más pesado.',
      referenceSystem: 'Eje $x$ unidimensional con origen $x = 0$ en el centro del átomo de oxígeno ($m_{\\text{O}} = 16\\text{ u}$, $x_{\\text{O}} = 0$) y el carbono en $x_{\\text{C}} = 1{,}2\\cdot 10^{-8}\\text{ cm}$.',
      roadmap: 'Expresar las masas relativas ($16$ y $12$) → Aplicar $x_{\\text{CM}} = \\frac{m_{\\text{C}} d}{m_{\\text{O}} + m_{\\text{C}}}$ → Evaluar en $\\text{cm}$.',
    },
    sections: [
      {
        letter: '',
        title: 'Posición del Centro de Masa respecto del Oxígeno',
        questionPrompt: 'Determinar la distancia desde el centro del átomo de oxígeno al centro de masa.',
        steps: [
          {
            stepNumber: 1,
            title: 'Elección del Sistema de Referencia Unidimensional',
            explanation:
              'Ubicamos el eje $x$ a lo largo del enlace molecular y fijamos el origen $x = 0$ en el centro del átomo de oxígeno ($x_O = 0$). De este modo, el átomo de carbono se encuentra en $x_C = d = 1{,}2 \\cdot 10^{-8}\\text{ cm}$, y el valor de $x_{CM}$ coincidirá directamente con la distancia buscada.',
            formulaKatex: 'x_O = 0 \\quad ; \\quad x_C = d = 1{,}2 \\cdot 10^{-8}\\text{ cm}',
            didacticNotes: [
              'Como la razón entre masas atómicas individuales es idéntica a la razón entre sus masas molares ($12\\text{ g}$ y $16\\text{ g}$), el factor número de Avogadro $N_A$ se cancela en el cociente.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Coordenada del Centro de Masa',
            explanation:
              'Aplicamos la definición de centro de masa para un sistema discreto de dos partículas puntuales:',
            formulaKatex: 'x_{CM} = \\frac{m_O \\cdot x_O + m_C \\cdot x_C}{m_O + m_C}',
            substitutionKatex: 'x_{CM} = \\frac{16\\text{ g} \\cdot 0 + 12\\text{ g} \\cdot (1{,}2 \\cdot 10^{-8}\\text{ cm})}{16\\text{ g} + 12\\text{ g}} = \\frac{14{,}4}{28} \\cdot 10^{-8}\\text{ cm}',
            resultKatex: 'x_{CM} = 0{,}514 \\cdot 10^{-8}\\text{ cm} \\approx 0{,}5 \\cdot 10^{-8}\\text{ cm}',
            didacticNotes: [
              'El resultado exacto con tres cifras significativas es $0{,}514 \\cdot 10^{-8}\\text{ cm}$; la respuesta impresa en la guía ($0{,}5 \\cdot 10^{-8}\\text{ cm}$) redondea a una cifra significativa.',
              'Como el oxígeno es más masivo que el carbono ($16 > 12$), el centro de masa queda más próximo al oxígeno ($0{,}514 < 0{,}60$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Centro de Masa de un Sistema Discreto en 1D',
      formula: 'x_{CM} = \\frac{\\sum_{i=1}^{N} m_i x_i}{\\sum_{i=1}^{N} m_i}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Puntos Materiales',
    },
    examTraps: [
      {
        title: 'Invertir los Pesos en el Numerador al Poner el Origen en O',
        explanation:
          'Si el origen está en el oxígeno ($x_O = 0$), el término $m_O \\cdot x_O$ se anula y en el numerador queda $m_C \\cdot d$, no $m_O \\cdot d$. Usar $16/28$ daría la distancia desde el carbono ($0{,}686 \\cdot 10^{-8}\\text{ cm}$).',
        mistakeType: 'Inversión de Coordenadas de Referencia',
      },
      {
        title: 'Dividir por el Número de Avogadro Innecesariamente',
        explanation:
          'Intentar convertir gramos molares a kilogramos por átomo introduciendo $6{,}022\\cdot 10^{23}$ agrega pasos propensos a error numérico, ya que la constante aparece multiplicando tanto numerador como denominador.',
        mistakeType: 'Complejidad Aritmética Innecesaria',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Verifica siempre tu resultado cualitativamente: el centro de masa debe quedar más cerca de la partícula más pesada. Si da más allá de la mitad hacia el átomo liviano, invertiste el origen.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-120',
        author: 'Lucía R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la guía dice 0,5·10⁻⁸ cm si la cuenta 14,4 / 28 da 0,514·10⁻⁸ cm?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es un redondeo a una cifra decimal de la guía oficial: $14{,}4 / 28 = 0{,}51428... \\approx 0{,}5$. En parciales conviene escribir $0{,}514 \\cdot 10^{-8}\\text{ cm}$.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El centro de masa se ubica a 0,514·10⁻⁸ cm del centro del átomo de oxígeno (la guía redondea a 0,5·10⁻⁸ cm).',
      katex: 'x_G = 0{,}514 \\cdot 10^{-8}\\text{ cm} \\; (\\text{guía: } 0{,}5 \\cdot 10^{-8}\\text{ cm})',
    },
    examFrequency: '65% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 121: CENTRO DE MASA DEL SISTEMA TIERRA - LUNA
  // =========================================================================
  {
    id: 'dinamica-121',
    unitId: 'dinamica-punto',
    number: 121,
    title: 'Problema 121: Posición del Baricentro del Sistema Tierra - Luna',
    shortTitle: 'Baricentro Tierra y Luna',
    shortSummary: 'Con masa terrestre 77 veces la lunar y distancia de 60 radios terrestres (6370 km), calcular a qué distancia de la Tierra está el CM.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 121 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Centro de Masa', 'Baricentro', 'Tierra-Luna', 'Sistema Binario', 'Gravitación'],
    statement: `La masa de la Tierra es , aproximadamente, $77$ veces la de la Luna y la distancia del centro de la Tierra al centro de la Luna es sesenta veces el radio terrestre ($R_T = 6370\\text{ km}$). Determinar a qué distancia del centro de la Tierra está el centro de masa del sistema Tierra - Luna.`,
    initialData: [
      {
        label: 'Relación de Masas Tierra / Luna',
        symbol: 'M_T / M_L',
        value: '77',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Proporción aproximada entre la masa terrestre y la masa lunar establecida en el enunciado.',
        mentionInStatement: '77 veces la de la Luna',
      },
      {
        label: 'Separación Centros Tierra-Luna',
        symbol: 'd_{TL}',
        value: '60 R_T',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Distancia centro a centro expresada en múltiplos del radio terrestre.',
        mentionInStatement: 'sesenta veces el radio terrestre',
      },
      {
        label: 'Radio Terrestre',
        symbol: 'R_T',
        value: '6370',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Valor canónico del radio de la Tierra utilizado en la guía para obtener el valor numérico en km.',
        mentionInStatement: 'R_T = 6370 km',
      },
    ],
    simulation: {
      type: 'earth-moon-barycenter',
      massRatioEarthMoon: 77,
      distanceInEarthRadii: 60,
      earthRadiusKm: 6370,
    },
    strategy: {
      phenomenon: 'Baricentro del sistema Tierra–Luna (Resumen p. 19): con origen en el centro terrestre, la distancia al CM es $x_{\\text{CM}} = m_L d / (m_T + m_L)$ usando la razón de masas $m_T = 77\\,m_L$.',
      referenceSystem: 'Eje radial con origen en el centro de la Tierra ($x_T = 0$), centro lunar en $x_L = 60\\,R_T$ y $R_T \\approx 6370\\text{ km}$.',
      roadmap: 'Sustituir $m_T = 77\\,m_L$ en $x_{\\text{CM}}$ → Obtener $x_{\\text{CM}} = \\frac{60}{78}R_T$ → Verificar su ubicación dentro del radio terrestre.',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo del Baricentro Tierra - Luna',
        questionPrompt: 'Determinar la distancia r desde el centro de la Tierra al centro de masa del sistema.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Simbólico desde el Centro de la Tierra',
            explanation:
              'Fijamos el origen de coordenadas en el centro de la Tierra ($x_T = 0$), por lo que el centro de la Luna se ubica en $x_L = 60 R_T$. Expresamos la masa de la Tierra como $M_T = 77 M_L$:',
            formulaKatex: 'r_{CM} = \\frac{M_T \\cdot 0 + M_L \\cdot d_{TL}}{M_T + M_L} = \\frac{M_L \\cdot 60 R_T}{77 M_L + M_L}',
            didacticNotes: [
              'La masa lunar $M_L$ se simplifica directamente sin necesidad de buscar su valor absoluto en kilogramos.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Simplificación y Evaluación Numérica en Kilómetros',
            explanation:
              'Reducimos la fracción algebraica y sustituimos $R_T = 6370\\text{ km}$:',
            formulaKatex: 'r_{CM} = \\frac{60}{78} R_T = \\frac{10}{13} R_T',
            substitutionKatex: 'r_{CM} = \\frac{10}{13} \\cdot 6370\\text{ km} = 10 \\cdot 490\\text{ km}',
            resultKatex: 'r_{CM} = 4900\\text{ km}',
            didacticNotes: [
              'Notar que $6370 / 13 = 490$ exacto, por lo que $4900\\text{ km}$ es un valor exacto con los datos del enunciado.',
              'Como $r_{CM} = 4900\\text{ km} < R_T = 6370\\text{ km}$, el baricentro Tierra-Luna se encuentra en el interior del planeta Tierra (a $1470\\text{ km}$ bajo la superficie).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Baricentro de un Sistema Binario desde el Cuerpo Primario',
      formula: 'r_{CM} = \\frac{m_2}{m_1 + m_2} \\cdot d',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Centro de Masa de Dos Cuerpos',
    },
    examTraps: [
      {
        title: 'Dividir por 77 en Lugar de 78 en el Denominador',
        explanation:
          'La masa total del sistema es $M_T + M_L = 77 M_L + M_L = 78 M_L$. Dividir $60 R_T$ por $77$ arroja $4963{,}6\\text{ km}$ y rompe la simplificación exacta.',
        mistakeType: 'Error en la Masa Total del Sistema',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Trabajar con razones simbólicas antes de reemplazar números evita errores de potencia de diez: aquí 60/78 = 10/13 y 6370 es múltiplo exacto de 13.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-121',
        author: 'Tomás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Que el centro de masa dé menor que 6370 km significa que está adentro de la Tierra?',
        votes: 22,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Exacto: el centro de masa está a 4900 km del centro terrestre, es decir, a unos 1470 km por debajo de la superficie, y ambos astros giran en torno a ese punto interior.',
            votes: 29,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El centro de masa del sistema Tierra-Luna se encuentra a 4900 km del centro de la Tierra (dentro del planeta).',
      katex: 'r = 4900\\text{ km}',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 122: ATRACCIÓN INTERNA ENTRE DOS PARTÍCULAS Y POSICIÓN DEL CM
  // =========================================================================
  {
    id: 'dinamica-122',
    unitId: 'dinamica-punto',
    number: 122,
    title: 'Problema 122: Movimiento del Centro de Masa Bajo Fuerzas Puramente Internas',
    shortTitle: 'Atracción interna y CM fijo',
    shortSummary: 'Dos masas de 1 kg y 2 kg en reposo separadas 1,2 m se atraen con 0,1 N sin fuerzas externas; describir el CM y hallar dónde chocan.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 122 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Centro de Masa', 'Fuerzas Internas', 'Sistema Aislado', 'Choque', 'Conservación'],
    statement: `Dos partículas A y B están inicialmente en reposo y separadas por una distancia de $1{,}2\\text{ m}$ atrayéndose con una fuerza constante de $0{,}1\\text{ N}$, no actuando sobre el sistema fuerzas exteriores. Se pide:
a) describir el movimiento del centro de masa;
b) a qué distancia de la posición inicial de A chocarán las dos partículas?
$m_A = 1\\text{ kg}$ $\\qquad m_B = 2\\text{ kg}$`,
    initialData: [
      {
        label: 'Separación Inicial',
        symbol: 'd_0',
        value: '1,2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia inicial entre A y B antes de comenzar a acercarse.',
        mentionInStatement: '1,2 m',
      },
      {
        label: 'Fuerza Mutua Interna',
        symbol: 'F',
        value: '0,1',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Par de fuerzas internas de acción y reacción cuya suma vectorial sobre el sistema es nula.',
        mentionInStatement: '0,1 N',
      },
      {
        label: 'Masa de la Partícula A',
        symbol: 'm_A',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo A ubicado en el origen de referencia.',
        mentionInStatement: 'm_A = 1 kg',
      },
      {
        label: 'Masa de la Partícula B',
        symbol: 'm_B',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo B ubicado a 1,2 m de A.',
        mentionInStatement: 'm_B = 2 kg',
      },
    ],
    simulation: {
      type: 'two-particles-mutual-attraction-cm',
      massAKg: 1,
      massBKg: 2,
      initialSeparationM: 1.2,
      forceN: 0.1,
    },
    strategy: {
      phenomenon: 'Dinámica del centro de masa (Resumen pp. 19–20): como las fuerzas entre $A$ y $B$ son puramente internas ($\\sum \\vec{F}_{\\text{ext}} = \\vec{0}$) y parten del reposo, $\\vec{a}_{\\text{CM}} = \\vec{0}$ y el CM permanece inmóvil en su posición inicial.',
      referenceSystem: 'Eje $x$ unidimensional con origen en la partícula $A$ ($x_A(0) = 0$) y partícula $B$ en $x_B(0) = 1{,}2\\text{ m}$ ($m_B = 2\\,m_A$).',
      roadmap: 'Justificar $\\vec{v}_{\\text{CM}} = \\vec{0}$ por ausencia de fuerzas externas → Calcular $x_{\\text{CM}}(0)$ → Identificar el punto de encuentro con $x_{\\text{CM}}(0)$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Descripción del Movimiento del Centro de Masa',
        questionPrompt: 'Describir el movimiento del centro de masa cuando no actúan fuerzas exteriores.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Dinámica del Centro de Masa',
            explanation:
              'Según la Segunda Ley de Newton para un sistema de partículas, la aceleración del centro de masa depende exclusivamente de la resultante de fuerzas exteriores. Las fuerzas de atracción mutua $\\vec{F}_{AB}$ y $\\vec{F}_{BA}$ forman un par de acción-reacción interno y se cancelan entre sí:',
            formulaKatex: '\\sum \\vec{F}_{\\text{ext}} = M \\cdot \\vec{a}_{CM} = \\vec{0} \\implies \\vec{a}_{CM} = \\vec{0}',
            didacticNotes: [
              'Como el sistema parte del reposo ($\\vec{v}_A(0) = \\vec{v}_B(0) = \\vec{0}$), la velocidad inicial del centro de masa también es nula: $\\vec{v}_{CM}(0) = \\vec{0}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Conclusión Cinemática para el CM',
            explanation:
              'Con $\\vec{v}_{CM}(0) = \\vec{0}$ y $\\vec{a}_{CM} = \\vec{0}$, el centro de masa permanece permanentemente en reposo en su posición inicial durante todo el movimiento.',
            formulaKatex: '\\vec{v}_{CM}(t) = \\vec{0} \\quad ; \\quad \\vec{r}_{CM}(t) = \\vec{r}_{CM}(0) = \\text{cte}',
            resultKatex: '\\text{El centro de masa permanece en reposo en su posición inicial.}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Posición de Colisión respecto de A',
        questionPrompt: 'Hallar a qué distancia de la posición inicial de A chocan ambas partículas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Coincidencia del Punto de Choque con el CM',
            explanation:
              'Cuando las dos partículas puntuales colisionan, ocupan la misma coordenada ($x_A = x_B = x_{\\text{choque}}$), la cual coincide necesariamente con la posición invariante del centro de masa. Tomando $x_A(0) = 0$ y $x_B(0) = 1{,}2\\text{ m}$:',
            formulaKatex: 'x_{\\text{choque}} = x_{CM} = \\frac{m_A \\cdot 0 + m_B \\cdot d_0}{m_A + m_B}',
            substitutionKatex: 'x_{\\text{choque}} = \\frac{1\\text{ kg} \\cdot 0 + 2\\text{ kg} \\cdot 1{,}2\\text{ m}}{1\\text{ kg} + 2\\text{ kg}} = \\frac{2{,}4}{3}\\text{ m}',
            resultKatex: '\\Delta x_A = 0{,}8\\text{ m}',
            didacticNotes: [
              'Verificación cinemática: $a_A = 0{,}1 / 1 = 0{,}1\\text{ m/s}^2$, $a_B = -0{,}1 / 2 = -0{,}05\\text{ m/s}^2$; chocan en $t = 4\\text{ s}$, recorriendo A una distancia $\\frac{1}{2}(0{,}1)(4^2) = 0{,}8\\text{ m}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica del Centro de Masa en Sistemas Aislados',
      formula: '\\sum \\vec{F}_{\\text{ext}} = M \\vec{a}_{CM} = \\vec{0} \\;\\land\\; \\vec{v}_{CM}(0) = \\vec{0} \\implies \\Delta \\vec{r}_{CM} = \\vec{0}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Partículas',
    },
    examTraps: [
      {
        title: 'Suponer que Chocan en el Punto Medio (0,6 m)',
        explanation:
          'Solo chocarían en la mitad si tuvieran masas iguales. Como $m_A = 1\\text{ kg}$ y $m_B = 2\\text{ kg}$, A experimenta el doble de aceleración que B y recorre el doble de distancia ($0{,}8\\text{ m}$ vs $0{,}4\\text{ m}$).',
        mistakeType: 'Error de Simetría Geométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'El dato F = 0,1 N sirve para confirmar si querés el tiempo de encuentro (t = 4 s), pero no hace falta para hallar dónde chocan: la posición del CM es independiente de la intensidad de la fuerza interna.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-122',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué no usamos el dato de la fuerza de 0,1 N para el inciso b)?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque la relación $a_A / a_B = m_B / m_A$ hace que el punto de encuentro dependa solo de las masas y la separación inicial, aunque la fuerza valiera 0,1 N o 100 N.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) El centro de masa permanece en reposo en su posición inicial; b) chocan a 0,8 m de la posición inicial de A.',
      katex: '\\text{a) } \\vec{v}_{CM} = \\vec{0} \\text{ (reposo)} \\quad ; \\quad \\text{b) } \\Delta x = 0{,}8\\text{ m}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 123: TRES PARTÍCULAS DE IGUAL MASA SOBRE EL EJE X
  // =========================================================================
  {
    id: 'dinamica-123',
    unitId: 'dinamica-punto',
    number: 123,
    title: 'Problema 123: Centro de Masa de Tres Partículas Idénticas en el Eje X',
    shortTitle: 'Tres masas iguales en eje X',
    shortSummary: 'Tres partículas de igual masa m están ubicadas sobre el eje x en 1 m, 5 m y 6 m; determinar la posición del centro de masa.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 123 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Centro de Masa', 'Masas Iguales', 'Promedio Aritmético', 'Sistema Discreto'],
    statement: `Tres partículas de igual masa $m$ se encuentran sobre el eje $x$ en las posiciones $1\\text{ m}$ , $5\\text{ m}$ y $6\\text{ m}$. Determinar la posición del centro de masas del sistema.`,
    initialData: [
      {
        label: 'Posición Partícula 1',
        symbol: 'x_1',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Coordenada de la primera partícula de masa m sobre el eje x.',
        mentionInStatement: '1 m',
      },
      {
        label: 'Posición Partícula 2',
        symbol: 'x_2',
        value: '5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Coordenada de la segunda partícula de masa m sobre el eje x.',
        mentionInStatement: '5 m',
      },
      {
        label: 'Posición Partícula 3',
        symbol: 'x_3',
        value: '6',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Coordenada de la tercera partícula de masa m sobre el eje x.',
        mentionInStatement: '6 m',
      },
    ],
    simulation: {
      type: 'three-equal-masses-axis-cm',
      positionsM: [1, 5, 6],
    },
    strategy: {
      phenomenon: 'Centro de masa de partículas idénticas sobre una recta (Resumen p. 19): al ser iguales las masas ($m_1 = m_2 = m_3 = m$), $m$ se simplifica y $x_{\\text{CM}}$ coincide con el promedio aritmético de las posiciones.',
      referenceSystem: 'Eje $x$ unidimensional con las tres partículas en $x_1 = 1\\text{ m}$, $x_2 = 5\\text{ m}$ y $x_3 = 6\\text{ m}$.',
      roadmap: 'Plantear $x_{\\text{CM}} = \\frac{\\sum m_i x_i}{\\sum m_i}$ → Simplificar $m$ → Promediar las tres coordenadas.',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo Directo del Centro de Masa',
        questionPrompt: 'Determinar la coordenada x_CM del sistema de tres partículas iguales.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simplificación Algebraica para Masas Iguales',
            explanation:
              'Como todas las partículas tienen la misma masa $m_1 = m_2 = m_3 = m$, la masa común $m$ se factoriza y se cancela con el denominador $3m$, reduciendo el centro de masa al promedio aritmético de las posiciones:',
            formulaKatex: 'x_{CM} = \\frac{m x_1 + m x_2 + m x_3}{m + m + m} = \\frac{x_1 + x_2 + x_3}{3}',
            substitutionKatex: 'x_{CM} = \\frac{1\\text{ m} + 5\\text{ m} + 6\\text{ m}}{3} = \\frac{12\\text{ m}}{3}',
            resultKatex: 'x_{CM} = 4\\text{ m}',
            didacticNotes: [
              'Verificación de momentos respecto al CM: $(1 - 4) + (5 - 4) + (6 - 4) = -3 + 1 + 2 = 0$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Centro de Masa para N Partículas Idénticas',
      formula: 'x_{CM} = \\frac{1}{N} \\sum_{i=1}^{N} x_i',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Puntos Materiales',
    },
    examTraps: [
      {
        title: 'Confundir el Centro de Masa con la Mediana Geométrica',
        explanation:
          'La partícula central está en $x_2 = 5\\text{ m}$, pero el centro de masa es la media ponderada ($4\\text{ m}$), desplazado hacia $x_1 = 1\\text{ m}$ para compensar su mayor brazo de palanca.',
        mistakeType: 'Error Conceptual entre Media y Mediana',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Siempre que todas las masas sean iguales, el centro de masa coincide con el centroide geométrico de las posiciones y es completamente independiente del valor numérico de m.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-123',
        author: 'Federico L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Hace falta asignar un valor numérico arbitrario a m, como m = 1 kg?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No hace falta: es mejor dejar $m$ simbólico, sacarlo como factor común en el numerador y simplificarlo con $3m$ en el denominador.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El centro de masas del sistema se encuentra en x_cm = 4 m.',
      katex: 'x_{CM} = 4\\text{ m}',
    },
    examFrequency: '55% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 124: CUATRO MASAS EN LOS VÉRTICES DE UN RECTÁNGULO
  // =========================================================================
  {
    id: 'dinamica-124',
    unitId: 'dinamica-punto',
    number: 124,
    title: 'Problema 124: Coordenadas 2D del Centro de Masa en Marco Rectangular',
    shortTitle: 'Centro de masa en rectángulo',
    shortSummary: 'Cuatro masas puntuales ocupan los vértices de un rectángulo de 4 m por 5 m; hallar las coordenadas del CM respecto de la masa m4.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 124 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Centro de Masa 2D', 'Coordenadas Cartesianas', 'Sistema Discreto', 'Rectángulo'],
    statement: `Determinar las coordenadas de la posición del centro de masa del sistema de la figura, con referencia a la masa $m_4$.
$m_4 = 2\\, m_2 = 4\\text{ kg}$
$m_3 = 3\\, m_1 = 3\\text{ kg}$
$a = 4\\text{ m} \\qquad b = 5\\text{ m}$`,
    initialData: [
      {
        label: 'Masa m₄ (Origen)',
        symbol: 'm_4',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Vértice inferior izquierdo tomado como origen de coordenadas (0; 0).',
        mentionInStatement: 'm_4 = 2 m_2 = 4 kg',
      },
      {
        label: 'Masa m₂ (Sup. Derecha)',
        symbol: 'm_2',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Se deduce de 2 m₂ = 4 kg, ubicada en el vértice (5 m; 4 m).',
        mentionInStatement: '2 m_2 = 4 kg',
      },
      {
        label: 'Masa m₃ (Sup. Izquierda)',
        symbol: 'm_3',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Vértice superior izquierdo ubicado en (0 m; 4 m).',
        mentionInStatement: 'm_3 = 3 m_1 = 3 kg',
      },
      {
        label: 'Masa m₁ (Inf. Derecha)',
        symbol: 'm_1',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Se deduce de 3 m₁ = 3 kg, ubicada en el vértice (5 m; 0 m).',
        mentionInStatement: '3 m_1 = 3 kg',
      },
      {
        label: 'Altura y Base del Marco',
        symbol: 'a, b',
        value: '4 ; 5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Dimensiones vertical (a = 4 m) y horizontal (b = 5 m) del rectángulo.',
        mentionInStatement: 'a = 4 m   b = 5 m',
      },
    ],
    simulation: {
      type: 'four-corner-masses-rectangle-cm',
      m1Kg: 1,
      m2Kg: 2,
      m3Kg: 3,
      m4Kg: 4,
      heightAM: 4,
      widthBM: 5,
    },
    strategy: {
      phenomenon: 'Centro de masa en el plano 2D (Resumen p. 19): descomponemos la definición vectorial $\\vec{r}_{\\text{CM}} = \\frac{\\sum m_i \\vec{r}_i}{m_t}$ en sus dos coordenadas cartesianas $(x_{\\text{CM}}, y_{\\text{CM}})$ respecto del origen pedido.',
      referenceSystem: 'Ejes $(\\check{i}, \\check{j})$ con origen en la masa $m_4$ ($0; 0$), $+x$ hacia $m_3$ ($3\\text{ m}$) y $+y$ hacia $m_1$ ($4\\text{ m}$).',
      roadmap: 'Expresar todas las masas en función de $m_1$ → Listar coordenadas $(x_i, y_i)$ → Calcular $x_{\\text{CM}}$ e $y_{\\text{CM}}$ por separado.',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de Coordenadas Cartesianas del CM',
        questionPrompt: 'Determinar (x_CM; y_CM) tomando como origen la masa m_4.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificación de Masas y Coordenadas de Cada Vértice',
            explanation:
              'De las igualdades $m_4 = 2 m_2 = 4\\text{ kg}$ y $m_3 = 3 m_1 = 3\\text{ kg}$ obtenemos las cuatro masas y sus posiciones respecto de $m_4 = (0; 0)$ según la figura de la guía:\n- $m_4 = 4\\text{ kg}$ en $(0; 0)\\text{ m}$\n- $m_1 = 1\\text{ kg}$ en $(b; 0) = (5; 0)\\text{ m}$\n- $m_2 = 2\\text{ kg}$ en $(b; a) = (5; 4)\\text{ m}$\n- $m_3 = 3\\text{ kg}$ en $(0; a) = (0; 4)\\text{ m}$\nLa masa total es $M = 1 + 2 + 3 + 4 = 10\\text{ kg}$.',
            formulaKatex: 'M = m_1 + m_2 + m_3 + m_4 = 10\\text{ kg}',
          },
          {
            stepNumber: 2,
            title: 'Cálculo Independiente de x_CM e y_CM',
            explanation:
              'Calculamos cada componente cartesiana del centro de masa:',
            formulaKatex: 'x_{CM} = \\frac{\\sum m_i x_i}{M} \\quad ; \\quad y_{CM} = \\frac{\\sum m_i y_i}{M}',
            substitutionKatex: 'x_{CM} = \\frac{4(0) + 3(0) + 1(5) + 2(5)}{10} = \\frac{15}{10}\\text{ m} \\quad ; \\quad y_{CM} = \\frac{4(0) + 1(0) + 3(4) + 2(4)}{10} = \\frac{20}{10}\\text{ m}',
            resultKatex: '\\vec{r}_{CM} = (1{,}5\\text{ m};\\; 2\\text{ m})',
            didacticNotes: [
              'En el eje vertical, $m_4 + m_1 = 5\\text{ kg}$ abajo y $m_3 + m_2 = 5\\text{ kg}$ arriba; por simetría de masas horizontales, $y_{CM}$ cae justo a la mitad ($2\\text{ m}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Vector Posición del Centro de Masa en 2D',
      formula: '\\vec{r}_{CM} = \\frac{\\sum m_i x_i}{M} \\check{i} + \\frac{\\sum m_i y_i}{M} \\check{j}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Centro de Masa Bidimensional',
    },
    examTraps: [
      {
        title: 'Leer Mal las Masas en Cadena (m4 = 2 m2 = 4 kg)',
        explanation:
          'Un descuido clásico es leer $m_2 = 4\\text{ kg}$ en vez de despejar $2 m_2 = 4\\text{ kg} \\implies m_2 = 2\\text{ kg}$ (y análogamente $m_1 = 1\\text{ kg}$).',
        mistakeType: 'Error de Lectura de Ecuación Encadenada',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Armá siempre una tabla con columnas (partícula, masa, x, y) antes de sustituir. Esto evita intercambiar los vértices m₁, m₂, m₃ y m₄ de la figura.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-124',
        author: 'Camila V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo sabemos qué vértice corresponde a b = 5 m y cuál a a = 4 m en el dibujo?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En el gráfico de la guía, la etiqueta "a" está sobre el lado vertical izquierdo (entre m₄ y m₃) y "b" sobre el lado horizontal superior (entre m₃ y m₂).',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las coordenadas del centro de masa respecto de m₄ son (1,5 m ; 2 m).',
      katex: '\\vec{r}_{CM} = (1{,}5\\text{ m}\\;;\\; 2\\text{ m})',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 125: CINEMÁTICA Y ENERGÍA DEL CENTRO DE MASA (3 PARTÍCULAS 2D)
  // =========================================================================
  {
    id: 'dinamica-125',
    unitId: 'dinamica-punto',
    number: 125,
    title: 'Problema 125: Cinemática y Energía Cinética del Centro de Masa en 2D',
    shortTitle: 'Cinemática y energía del CM',
    shortSummary: 'Tres partículas parten de y = 2, 0, -2 m con velocidades constantes dadas en tabla y gráfico; hallar rCM, vCM, aCM y energías cinéticas.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 125 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Centro de Masa', 'Velocidad CM', 'Energía Cinética', 'Sistema de Partículas', 'Vectores 2D'],
    statement: `En el instante inicial un sistema de tres partículas se encuentra en la posición indicada en la figura, con las masas y velocidades constantes que se indican en la tabla.
- Partícula 1: $m_1 = 1\\text{ kg}$, $|\\vec{v}_1| = 0{,}8\\text{ m/s}$ (vertical hacia $+y$, desde $y = 2\\text{ m}$)
- Partícula 2: $m_2 = 2\\text{ kg}$, $|\\vec{v}_2| = 1\\text{ m/s}$ (horizontal hacia $+x$, desde el origen)
- Partícula 3: $m_3 = 2\\text{ kg}$, $|\\vec{v}_3| = \\frac{\\sqrt{2}}{2}\\text{ m/s}$ (formando $\\alpha = 45^\\circ$ con $+y$ en el primer cuadrante, desde $y = -2\\text{ m}$)

Dato: $\\alpha = 45^\\circ$
Hallar:
a) La posición, velocidad y aceleración del centro de masa del sistema de partículas, en el instante inicial.
b) La posición, velocidad y aceleración del centro de masa del sistema de partículas $4$ segundos después.
c) La energía del sistema de partículas y la energía del centro de masa.`,
    initialData: [
      {
        label: 'Partícula 1 (m₁, r₁(0), v₁)',
        symbol: 'm_1',
        value: '1 kg; (0; 2) m; 0,8 ĵ',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Ubicada sobre el eje y en +2 m moviéndose en dirección +y a 0,8 m/s.',
        mentionInStatement: '1 | 1 | 0,8',
      },
      {
        label: 'Partícula 2 (m₂, r₂(0), v₂)',
        symbol: 'm_2',
        value: '2 kg; (0; 0) m; 1 î',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Ubicada en el origen moviéndose sobre el eje +x a 1 m/s.',
        mentionInStatement: '2 | 2 | 1',
      },
      {
        label: 'Partícula 3 (m₃, r₃(0), v₃)',
        symbol: 'm_3',
        value: '2 kg; (0; -2) m; 0,5î+0,5ĵ',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Parte de y = -2 m con rapidez √2/2 m/s a 45°, es decir componentes (0,5; 0,5) m/s.',
        mentionInStatement: '√2/2 ... α = 45°',
      },
      {
        label: 'Instante de Evaluación b)',
        symbol: 't',
        value: '4',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo transcurrido con velocidades constantes para calcular la nueva posición del CM.',
        mentionInStatement: '4 segundos después',
      },
    ],
    simulation: {
      type: 'three-moving-particles-2d-cm-energy',
      tEvalS: 4,
    },
    strategy: {
      phenomenon: 'Cinemática y energía de un sistema de partículas (Resumen pp. 19–20): con velocidades constantes $\\vec{a}_{\\text{CM}} = \\vec{0}$ (MRU del CM), y distinguimos la energía cinética total $\\sum E_{ci} = \\sum \\frac{1}{2}m_i v_i^2$ de la del CM $E_{c,\\text{CM}} = \\frac{1}{2}m_t V_{\\text{CM}}^2$.',
      referenceSystem: 'Ejes cartesianos $(\\check{i}, \\check{j})$ con origen en la posición inicial de $m_2$, $+y$ vertical y $+x$ horizontal ($t_0 = 0$).',
      roadmap: 'Calcular $\\vec{r}_{\\text{CM}}(0)$, $\\vec{v}_{\\text{CM}}(0)$ y $\\vec{a}_{\\text{CM}}$ → Avanzar $\\vec{r}_{\\text{CM}}(4\\text{ s})$ por MRU → Comparar $\\sum E_{ci}$ y $E_{c,\\text{CM}}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Posición, Velocidad y Aceleración del CM en t = 0',
        questionPrompt: 'Calcular r_CM(0), v_CM(0) y a_CM(0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Posición Inicial del Centro de Masa r_CM(0)',
            explanation:
              'La masa total es $M = 1 + 2 + 2 = 5\\text{ kg}$. Todas las partículas arrancan sobre el eje $y$ ($x_i = 0$):',
            formulaKatex: '\\vec{r}_{CM}(0) = \\frac{m_1 \\vec{r}_1(0) + m_2 \\vec{r}_2(0) + m_3 \\vec{r}_3(0)}{M}',
            substitutionKatex: '\\vec{r}_{CM}(0) = \\frac{1(0; 2) + 2(0; 0) + 2(0; -2)}{5} = \\frac{(0; -2)}{5}\\text{ m}',
            resultKatex: '\\vec{r}_{CM}(0) = -0{,}4\\text{ m } \\check{j}',
          },
          {
            stepNumber: 2,
            title: 'Descomposición de Velocidades y Cálculo de v_CM(0) y a_CM(0)',
            explanation:
              'Descomponemos $\\vec{v}_3 = \\frac{\\sqrt{2}}{2}(\\sin 45^\\circ \\check{i} + \\cos 45^\\circ \\check{j}) = (0{,}5\\check{i} + 0{,}5\\check{j})\\text{ m/s}$. Calculamos la velocidad del centro de masa:',
            formulaKatex: '\\vec{v}_{CM}(0) = \\frac{m_1 \\vec{v}_1 + m_2 \\vec{v}_2 + m_3 \\vec{v}_3}{M}',
            substitutionKatex: '\\vec{v}_{CM}(0) = \\frac{1(0; 0{,}8) + 2(1; 0) + 2(0{,}5; 0{,}5)}{5} = \\frac{(3; 1{,}8)}{5}\\text{ m/s}',
            resultKatex: '\\vec{v}_{CM}(0) = (0{,}6;\\; 0{,}36)\\text{ m/s} \\quad ; \\quad \\vec{a}_{CM}(0) = \\vec{0}',
            didacticNotes: [
              'Como las velocidades de las tres partículas son constantes ($\\vec{a}_i = \\vec{0}$), resulta $\\vec{a}_{CM} = \\vec{0}$ en todo instante.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Estado del Centro de Masa en t = 4 s',
        questionPrompt: 'Determinar r_CM(4 s), v_CM(4 s) y a_CM(4 s).',
        steps: [
          {
            stepNumber: 1,
            title: 'MRU del Centro de Masa',
            explanation:
              'Al ser $\\vec{a}_{CM} = \\vec{0}$, el centro de masa describe un Movimiento Rectilíneo Uniforme con velocidad constante $\\vec{v}_{CM} = (0{,}6;\\; 0{,}36)\\text{ m/s}$:',
            formulaKatex: '\\vec{r}_{CM}(t) = \\vec{r}_{CM}(0) + \\vec{v}_{CM} \\cdot t',
            substitutionKatex: '\\vec{r}_{CM}(4\\text{ s}) = (0;\\; -0{,}4)\\text{ m} + (0{,}6;\\; 0{,}36)\\text{ m/s} \\cdot 4\\text{ s} = (2{,}4;\\; -0{,}4 + 1{,}44)\\text{ m}',
            resultKatex: '\\vec{r}_{CM}(4\\text{ s}) = (2{,}4;\\; 1{,}04)\\text{ m} \\quad ; \\quad \\vec{v}_{CM}(4\\text{ s}) = (0{,}6;\\; 0{,}36)\\text{ m/s} \\quad ; \\quad \\vec{a}_{CM}(4\\text{ s}) = \\vec{0}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Energía Cinética del Sistema vs Energía del CM',
        questionPrompt: 'Comparar la energía cinética total del sistema con la energía cinética del CM.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Cinética Total del Sistema E_c',
            explanation:
              'Sumamos las energías cinéticas individuales de las tres partículas:',
            formulaKatex: 'E_c = \\frac{1}{2} m_1 v_1^2 + \\frac{1}{2} m_2 v_2^2 + \\frac{1}{2} m_3 v_3^2',
            substitutionKatex: 'E_c = \\frac{1}{2}(1)(0{,}8)^2 + \\frac{1}{2}(2)(1)^2 + \\frac{1}{2}(2)\\left(\\frac{\\sqrt{2}}{2}\\right)^2 = 0{,}32 + 1{,}00 + 0{,}50',
            resultKatex: 'E_c = 1{,}82\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Energía Cinética del Centro de Masa E_c,CM',
            explanation:
              'Evaluamos la energía asociada a la masa total concentrada en el CM moviéndose con rapidez $|\\vec{v}_{CM}|^2 = 0{,}6^2 + 0{,}36^2 = 0{,}36 + 0{,}1296 = 0{,}4896\\text{ m}^2/\\text{s}^2$:',
            formulaKatex: 'E_{c,CM} = \\frac{1}{2} M |\\vec{v}_{CM}|^2',
            substitutionKatex: 'E_{c,CM} = \\frac{1}{2} (5\\text{ kg}) (0{,}6^2 + 0{,}36^2)\\text{ m}^2/\\text{s}^2 = 2{,}5 \\cdot 0{,}4896\\text{ J}',
            resultKatex: 'E_{c,CM} = 1{,}224\\text{ J}',
            didacticNotes: [
              'Nota de errata en la guía impresa (página 47): figura "Ec_CM(t) = 1,244 J", lo cual es una transposición tipográfica de dígitos respecto al valor exacto 1,224 J.',
              'La energía cinética del sistema $\\sum E_{ci} = 1{,}82\\text{ J}$ supera a la energía cinética del centro de masa $E_{c,CM} = \\frac{1}{2} m_t V_{CM}^2 = 1{,}224\\text{ J}$ porque las partículas poseen movimiento respecto del CM.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Energía Cinética del Sistema vs Energía del Centro de Masa',
      formula: 'E_{c,\\text{sist}} = \\sum E_{ci} = \\sum \\frac{1}{2} m_i v_i^2 \\quad ; \\quad E_{c,CM} = \\frac{1}{2} m_t V_{CM}^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Unidad VIII — Sistemas de partículas (p. 20)',
    },
    examTraps: [
      {
        title: 'Suponer que la Energía del Sistema es Igual a la del CM',
        explanation:
          'Un error conceptual grave es afirmar $E_c = \\frac{1}{2} M v_{CM}^2$. Como $E_c$ es escalar y cuadrática en la velocidad, siempre se cumple $E_c \\ge E_{c,CM}$ (aquí $1{,}82\\text{ J} > 1{,}224\\text{ J}$).',
        mistakeType: 'Error Conceptual Energético',
      },
      {
        title: 'Confundir la Errata de la Guía (1,244 J vs 1,224 J)',
        explanation:
          'Al multiplicar $2{,}5 \\times (0{,}36 + 0{,}1296) = 2{,}5 \\times 0{,}4896$, el valor exacto es $1{,}224\\text{ J}$; la guía impresa tiene un error de tipeo en la segunda cifra decimal.',
        mistakeType: 'Verificación Aritmética',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Aunque en el inciso b) podrías calcular r₁(4 s), r₂(4 s) y r₃(4 s) por separado y luego promediar, es mucho más rápido usar directamente el MRU del centro de masa: r_CM(t) = r_CM(0) + v_CM·t.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-125',
        author: 'Ignacio B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿A mí me dio 1,224 J para Ec_CM pero en las respuestas de atrás dice 1,244 J, qué hice mal?',
        votes: 38,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'No hiciste nada mal: $0{,}5 \\cdot 5 \\cdot (0{,}36 + 0{,}1296) = 1{,}224\\text{ J}$ exacto. El "1,244 J" en las respuestas finales de la guía es una errata de imprenta.',
            votes: 52,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) rCM(0) = -0,4 j m, vCM = (0,6; 0,36) m/s, aCM = 0; b) rCM(4 s) = (2,4; 1,04) m; c) Ec = 1,82 J y Ec,CM = 1,224 J (guía imprime erróneamente 1,244 J).',
      katex: '\\vec{r}_{CM}(0) = -0{,}4\\check{j}\\text{ m},\\; \\vec{r}_{CM}(4) = (2{,}4; 1{,}04)\\text{ m},\\; E_c = 1{,}82\\text{ J},\\; E_{c,CM} = 1{,}224\\text{ J}',
    },
    examFrequency: '95% Muy Alta (Clásico de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 126: BARRA RÍGIDA SIN MASA CON DOS MASAS PUNTUALES
  // =========================================================================
  {
    id: 'dinamica-126',
    unitId: 'dinamica-punto',
    number: 126,
    title: 'Problema 126: Posición de Equilibrio sobre Barra Rígida Sin Masa AB',
    shortTitle: 'Dos masas en barra sin masa',
    shortSummary: 'Sobre una barra rígida AB de 8 m y masa despreciable hay 12 kg en A y 8 kg en C (AC = 3 m); hallar el CM y reubicar m2 para CM en 3 m.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 126 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Centro de Masa', 'Barra Sin Masa', 'Palanca', 'Sistema Unidimensional'],
    statement: `Dos masas puntuales se encuentran apoyadas sobre una barra rígida de masa despreciable AB como se indica en la figura.
a) Hallar la posición del centro de masa del sistema respecto de A
b) Hallar qué posición deberá tener la masa 2 para que el centro de masa se encuentre a $3\\text{ m}$ a la derecha de A.
Datos: $m_1 = 12\\text{ kg}$ , $m_2 = 8\\text{ kg}$ $\\quad AB = 8\\text{ m}$ $\\quad AC = 3\\text{ m}$`,
    initialData: [
      {
        label: 'Masa 1 en Extremo A',
        symbol: 'm_1',
        value: '12',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Bloque ubicado en el extremo izquierdo A de la barra (x₁ = 0).',
        mentionInStatement: 'm_1 = 12 kg',
      },
      {
        label: 'Masa 2 en Punto C',
        symbol: 'm_2',
        value: '8',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Bloque móvil sobre la barra, inicialmente situado en C.',
        mentionInStatement: 'm_2 = 8 kg',
      },
      {
        label: 'Longitud de la Barra AB',
        symbol: 'AB',
        value: '8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Largo total disponible de la barra rígida para verificar que la nueva posición AC\' es físicamente posible.',
        mentionInStatement: 'AB = 8 m',
      },
      {
        label: 'Posición Inicial de m₂',
        symbol: 'AC',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia inicial desde el extremo A hasta la masa 2.',
        mentionInStatement: 'AC = 3 m',
      },
    ],
    simulation: {
      type: 'two-masses-massless-bar-cm',
      m1Kg: 12,
      m2Kg: 8,
      barLengthM: 8,
      initialPos2M: 3,
      targetCmM: 3,
    },
    strategy: {
      phenomenon: 'Equilibrio de momentos respecto al punto de apoyo en barra sin masa (Resumen pp. 19 y 21): el punto de apoyo que equilibra dos masas puntuales coincide con el centro de masa $C$, y los pesos generan momentos iguales y opuestos ($m_1 d_1 = m_2 d_2$).',
      referenceSystem: 'Eje $x$ a lo largo de la barra $AB$ con origen en $A$ ($x_A = 0$, $x_B = 2\\text{ m}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Ubicar $x_C = x_{\\text{CM}}$ para equilibrio con $m_1$ y $m_2$ → Recalcular $x_{C\'}$ al variar $m_2$ manteniendo $AC\'$ pedido.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Posición Inicial del Centro de Masa respecto de A',
        questionPrompt: 'Calcular x_CM tomando como origen el extremo A.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de la Fórmula de CM con Origen en A',
            explanation:
              'Como la barra tiene masa despreciable, solo contribuyen las dos masas puntuales con $x_1 = 0$ y $x_2 = AC = 3\\text{ m}$:',
            formulaKatex: 'x_{CM} = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}',
            substitutionKatex: 'x_{CM} = \\frac{12\\text{ kg} \\cdot 0 + 8\\text{ kg} \\cdot 3\\text{ m}}{12\\text{ kg} + 8\\text{ kg}} = \\frac{24}{20}\\text{ m}',
            resultKatex: 'x_{CM} = 1{,}2\\text{ m a la derecha de A}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Nueva Posición AC\' de la Masa 2',
        questionPrompt: 'Despejar AC\' para que el nuevo centro de masa quede a 3 m de A.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje de la Coordenada x₂\'',
            explanation:
              'Imponemos la condición $x_{CM}\' = 3\\text{ m}$ manteniendo $m_1$ fija en A ($x_1 = 0$):',
            formulaKatex: 'x_{CM}\' = \\frac{m_1 \\cdot 0 + m_2 \\cdot AC\'}{m_1 + m_2} \\implies AC\' = \\frac{(m_1 + m_2) \\cdot x_{CM}\'}{m_2}',
            substitutionKatex: 'AC\' = \\frac{20\\text{ kg} \\cdot 3\\text{ m}}{8\\text{ kg}} = \\frac{60}{8}\\text{ m}',
            resultKatex: 'AC\' = 7{,}5\\text{ m}',
            didacticNotes: [
              'Verificamos que $AC\' = 7{,}5\\text{ m} \\le AB = 8\\text{ m}$, por lo tanto la masa 2 aún cabe sobre la barra rígida.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Desplazamiento del Centro de Masa por Reubicación de Masa',
      formula: 'x_{CM}\' = \\frac{m_1 x_1 + m_2 x_2\'}{m_1 + m_2} \\implies \\Delta x_{CM} = \\frac{m_2}{M} \\Delta x_2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Puntos Materiales',
    },
    examTraps: [
      {
        title: 'No Verificar si la Posición Hallada Cabe en la Barra AB',
        explanation:
          'Si el enunciado pidiera un $x_{CM}\'$ mayor a $3{,}2\\text{ m}$, $AC\'$ superaría los $8\\text{ m}$ de la barra. Siempre es obligatorio comparar el valor despejado con $AB = 8\\text{ m}$.',
        mistakeType: 'Falta de Validación Geométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Observa que desplazar el CM en +1,8 m (de 1,2 m a 3,0 m) requiere mover m₂ = 8 kg una distancia Δx₂ = (M/m₂)·Δx_CM = (20/8)·1,8 = +4,5 m, llegando de 3 m a 7,5 m.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-126',
        author: 'Valeria S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Para qué sirve el dato AB = 8 m si no entra en la fórmula?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sirve para comprobar que la solución del punto b) ($AC\' = 7{,}5\\text{ m}$) pertenece físicamente a la barra AB, ya que si diera 9 m sería imposible.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) A 1,2 m a la derecha de A; b) AC\' = 7,5 m desde A.',
      katex: '\\text{a) } x_{CM} = 1{,}2\\text{ m de A} \\quad ; \\quad \\text{b) } AC\' = 7{,}5\\text{ m}',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 127: PERRO CAMINANDO SOBRE UN BOTE EN EL AGUA
  // =========================================================================
  {
    id: 'dinamica-127',
    unitId: 'dinamica-punto',
    number: 127,
    title: 'Problema 127: Perro Sobre un Bote Sin Rozamiento y Conservación del CM',
    shortTitle: 'Perro en bote sobre el agua',
    shortSummary: 'Un perro de 50 N en un bote de 200 N camina 2 m hacia la orilla desde 6 m sin roce con el agua; trazar DCL y hallar distancia final.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 127 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Centro de Masa', 'Fuerzas Interiores y Exteriores', 'Acción y Reacción', 'Bote', 'Desplazamiento Relativo'],
    statement: `Un perro que pesa $50\\text{ N}$ está parado en un bote de fondo plano a una distancia de $6\\text{ m}$ de la orilla. Camina $2\\text{ m}$ sobre el bote hacia la orilla y se detiene. Si el bote pesa $200\\text{ N}$ y se supone que no hay rozamiento entre él y el agua,
a) realizar un diagrama de cuerpo libre indicando en él las fuerzas interiores, exteriores y los pares de interacción.
b) ¿A qué distancia de la orilla estará el perro al terminar su recorrido?`,
    initialData: [
      {
        label: 'Peso del Perro',
        symbol: 'P_p',
        value: '50',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Equivale a una masa m_p = P_p / g = 5 kg (con g = 10 m/s²).',
        mentionInStatement: '50 N',
      },
      {
        label: 'Peso del Bote',
        symbol: 'P_b',
        value: '200',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Equivale a una masa m_b = P_b / g = 20 kg (con g = 10 m/s²).',
        mentionInStatement: '200 N',
      },
      {
        label: 'Distancia Inicial a la Orilla',
        symbol: 'd_0',
        value: '6',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Posición inicial del perro medida desde la orilla (x = 0).',
        mentionInStatement: '6 m de la orilla',
      },
      {
        label: 'Desplazamiento Relativo Sobre Bote',
        symbol: '\\Delta x_{p/b}',
        value: '-2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Lo que camina el perro respecto de la cubierta del bote hacia la orilla.',
        mentionInStatement: 'Camina 2 m sobre el bote',
      },
    ],
    simulation: {
      type: 'dog-boat-water-cm',
      dogWeightN: 50,
      boatWeightN: 200,
      initialShoreDistM: 6,
      dogWalkM: 2,
    },
    strategy: {
      phenomenon: 'Conservación de la posición del CM bajo fuerzas internas (Resumen p. 19): sin rozamiento con el agua ($\\sum F_{\\text{ext},x} = 0$), el CM del sistema perro–bote queda fijo respecto de la orilla al caminar el perro.',
      referenceSystem: 'Eje $x$ horizontal desde la orilla ($x = 0$), con perro inicialmente a $6\\text{ m}$, masa relativa $m_{\\text{perro}} = 5\\text{ kg}$ ($50\\text{ N}$ con $|g| = 10\\text{ m/s}^2$) y bote $20\\text{ kg}$.',
      roadmap: 'Imponer $\\Delta x_{\\text{CM}} = 0$ → Vincular $\\Delta x_{\\text{perro}} = -2\\text{ m} + \\Delta x_{\\text{bote}}$ → Despejar $\\Delta x_{\\text{bote}}$ y posición final.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Diagrama de Cuerpo Libre: Fuerzas Exteriores vs Interiores',
        questionPrompt: 'Identificar fuerzas exteriores, interiores y pares de interacción en el sistema perro-bote.',
        steps: [
          {
            stepNumber: 1,
            title: 'Clasificación de Fuerzas Actuantes',
            explanation:
              'Tomando como sistema al conjunto {Perro + Bote} (eje $+x$ alejándose de la orilla):\n- **Fuerzas Exteriores**: Peso del perro $\\vec{P}_p$ (hacia abajo, par con la Tierra), peso del bote $\\vec{P}_b$ (hacia abajo, par con la Tierra) y empuje hidrostático del agua $\\vec{E}$ sobre el bote (hacia arriba, par con el agua). En el eje horizontal no hay fuerzas exteriores por ser despreciable el roce con el agua.\n- **Fuerzas Interiores (Pares de Acción-Reacción entre Perro y Bote)**:\n  1) Normal $\\vec{N}_{b\\to p}$ (arriba sobre el perro) y $\\vec{N}_{p\\to b}$ (abajo sobre el bote).\n  2) Rozamiento estático entre patas y cubierta: $\\vec{f}_{b\\to p}$ (hacia la orilla, impulsa al perro) y $\\vec{f}_{p\\to b}$ (alejándose de la orilla, hace retroceder al bote).',
            formulaKatex: '\\sum F_{\\text{ext}, x} = 0 \\quad ; \\quad \\sum F_{\\text{ext}, y} = E - P_p - P_b = 0',
            didacticNotes: [
              'El par horizontal de rozamiento interno permite que ambos se muevan respecto del agua manteniendo fija la coordenada $x_{CM}$ del sistema.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de la Distancia Final del Perro a la Orilla',
        questionPrompt: 'Calcular la distancia d respecto de la orilla luego de caminar 2 m sobre el bote.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre Desplazamientos Absolutos y Relativo',
            explanation:
              'Colocamos el origen $x = 0$ en la orilla y el eje $+x$ mar adentro ($x_p(0) = 6\\text{ m}$). Al caminar $2\\text{ m}$ sobre el bote hacia la orilla, el desplazamiento relativo del perro respecto al bote es $\\Delta x_p - \\Delta x_b = -2\\text{ m}$, de donde:',
            formulaKatex: '\\Delta x_b = \\Delta x_p + 2\\text{ m}',
          },
          {
            stepNumber: 2,
            title: 'Conservación de la Posición del Centro de Masa',
            explanation:
              'Como $\\sum F_{\\text{ext},x} = 0$ y el sistema parte del reposo, $\\Delta x_{CM} = 0$:',
            formulaKatex: 'm_p \\Delta x_p + m_b \\Delta x_b = 0 \\iff P_p \\Delta x_p + P_b \\Delta x_b = 0',
            substitutionKatex: '50\\text{ N} \\cdot \\Delta x_p + 200\\text{ N} \\cdot (\\Delta x_p + 2\\text{ m}) = 0 \\implies 250\\, \\Delta x_p = -400\\text{ m}',
            resultKatex: '\\Delta x_p = -1{,}6\\text{ m} \\implies d = 6\\text{ m} - 1{,}6\\text{ m} = 4{,}4\\text{ m}',
            didacticNotes: [
              'Mientras el perro avanza $1{,}6\\text{ m}$ hacia la orilla respecto del agua, el bote retrocede $\\Delta x_b = +0{,}4\\text{ m}$ hacia mar abierto.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Invariancia del CM con Desplazamiento Relativo',
      formula: 'm_1 \\Delta x_1 + m_2 \\Delta x_2 = 0 \\quad \\text{con} \\quad \\Delta x_1 - \\Delta x_2 = \\Delta x_{\\text{rel}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Partículas Aislados Horizontalmente',
    },
    examTraps: [
      {
        title: 'Suponer que el Bote no Retrocede (Responder d = 4 m)',
        explanation:
          'Si el bote estuviera amarrado al muelle habría una fuerza externa horizontal y el perro quedaría a $6 - 2 = 4\\text{ m}$. Al flotar libremente sin roce, el bote retrocede $0{,}4\\text{ m}$ y el perro solo se acerca $1{,}6\\text{ m}$.',
        mistakeType: 'Error de Sistema de Referencia Fijo vs Móvil',
      },
      {
        title: 'Equivocar el Signo en Δx_p - Δx_b = -2 m',
        explanation:
          'Si el perro se mueve hacia la orilla ($-x$), debe cumplirse $\\Delta x_p < 0$ y $\\Delta x_b > 0$ con $|\\Delta x_p| + |\\Delta x_b| = 2\\text{ m}$.',
        mistakeType: 'Error de Signo en Movimiento Relativo',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'En este tipo de problemas podés trabajar directamente con los pesos en newtons en vez de pasar a masas, ya que la gravedad g se cancela en m_p·Δx_p + m_b·Δx_b = 0.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-127',
        author: 'Nicolás P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Hace falta saber cuánto mide de largo el bote o dónde está su propio CM?',
        votes: 27,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'No hace falta, porque usamos la forma incremental $m_p \\Delta x_p + m_b \\Delta x_b = 0$: solo importan los desplazamientos respecto al agua, asumiendo que el perro no se cae del bote.',
            votes: 34,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El perro estará a 4,4 m de la orilla al finalizar su recorrido (el bote retrocede 0,4 m).',
      katex: 'd = 4{,}4\\text{ m}',
    },
    examFrequency: '90% Muy Alta (Clásico de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 128: PARTÍCULA EN ÓRBITA POR TUBO VERTICAL Y TRABAJO
  // =========================================================================
  {
    id: 'dinamica-128',
    unitId: 'dinamica-punto',
    number: 128,
    title: 'Problema 128: Conservación del Momento Angular y Trabajo en Fuerza Central',
    shortTitle: 'Órbita con cuerda por tubo',
    shortSummary: 'Una masa de 200 g gira a 2 m/s con radio 40 cm atada a una cuerda por un tubo; al tirar hasta radio 20 cm, hallar F inicial, v final y trabajo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 128 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Momento Angular', 'Fuerza Central', 'Dinámica Circular', 'Trabajo Mecánico', 'Conservación'],
    statement: `Un punto material de masa $m = 200\\text{ g}$, se encuentra sujeto al extremo de una cuerda de masa despreciable que pasa por un tubo vertical y describe una órbita circular sobre un plano horizontal. La masa $m$ tiene una velocidad cuyo módulo es $2\\text{ m/s}$ cuando el radio de su trayectoria es $40\\text{ cm}$, en este caso es necesario ejercer una fuerza $\\vec{F}$ en el otro extremo de la cuerda. Se incrementa luego dicha fuerza para lograr que el punto material describa una trayectoria de radio $20\\text{ cm}$. Calcular :
a) El valor inicial de la fuerza
b) El módulo de la velocidad del punto material cuando el radio de su trayectoria es $20\\text{ cm}$.
c) El trabajo realizado por la fuerza sobre $m$ en ese intervalo.
Sugerencia: Utilizar el teorema de conservación del momento de la cantidad de movimiento.`,
    initialData: [
      {
        label: 'Masa del Punto Material',
        symbol: 'm',
        value: '0,2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Conversión de 200 g al SI para calcular fuerza en newtons y energía en joules.',
        mentionInStatement: 'm = 200 g',
      },
      {
        label: 'Velocidad Orbital Inicial',
        symbol: 'v_1',
        value: '2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez tangencial inicial correspondiente al radio de 40 cm.',
        mentionInStatement: '2 m/s',
      },
      {
        label: 'Radio Inicial',
        symbol: 'r_1',
        value: '0,4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de la órbita inicial (40 cm = 0,40 m).',
        mentionInStatement: '40 cm',
      },
      {
        label: 'Radio Final',
        symbol: 'r_2',
        value: '0,2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio reducido tras incrementar la tracción sobre la cuerda (20 cm = 0,20 m).',
        mentionInStatement: '20 cm',
      },
    ],
    simulation: {
      type: 'orbital-string-tube-angular-momentum',
      massKg: 0.2,
      r1M: 0.4,
      v1Ms: 2,
      r2M: 0.2,
    },
    strategy: {
      phenomenon: 'Fuerza central y conservación del momento angular (Resumen pp. 12 y 20–21): la tensión pasa siempre por el orificio $O$ ($\\sum \\vec{M}_{\\text{ext}}^O = \\vec{0} \\implies \\vec{L}_O = \\text{cte}$); al variar $r$, la fuerza realiza trabajo $L_F = \\Delta E_c$.',
      referenceSystem: 'Plano horizontal sin roce con polo $O$ en el tubo, radios $r_1 = 0{,}4\\text{ m}$ y $r_2 = 0{,}2\\text{ m}$.',
      roadmap: 'Hallar $F_1 = m v_1^2/r_1$ en MCU inicial → Conservar $m r_1 v_1 = m r_2 v_2$ para obtener $v_2$ → Calcular $L_F = \\Delta E_c$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Valor Inicial de la Fuerza Centrípeta',
        questionPrompt: 'Calcular el módulo de la fuerza F necesaria para mantener el radio r₁ = 40 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dinámica del Movimiento Circular Uniforme Inicial',
            explanation:
              'En el plano horizontal sin roce, el peso se equilibra con la normal del plano y la tensión de la cuerda ($T = F$) actúa como única fuerza radial hacia el orificio O:',
            formulaKatex: 'F_1 = m \\frac{v_1^2}{r_1}',
            substitutionKatex: 'F_1 = 0{,}2\\text{ kg} \\cdot \\frac{(2\\text{ m/s})^2}{0{,}4\\text{ m}} = 0{,}2 \\cdot \\frac{4}{0{,}4}\\text{ N}',
            resultKatex: 'F_1 = 2\\text{ N}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Orbital al Reducir el Radio a 20 cm',
        questionPrompt: 'Hallar el módulo de la velocidad v₂ mediante conservación del momento angular.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento de Fuerza Nulo Respecto de O',
            explanation:
              'La tensión aplicada por la cuerda es siempre una fuerza central dirigida hacia el punto O ($\\vec{r} \\parallel \\vec{T}$), por lo cual su momento respecto de O es nulo ($\\vec{M}_F^O = \\vec{r} \\times \\vec{T} = \\vec{0}$). Como $\\sum \\vec{M}_{\\text{ext}}^O = \\vec{0}$, se conserva el momento angular $\\vec{L}_O$ (págs. 20–21):',
            formulaKatex: 'L_{O,1} = L_{O,2} \\implies m v_1 r_1 = m v_2 r_2',
            substitutionKatex: 'v_2 = v_1 \\frac{r_1}{r_2} = 2\\text{ m/s} \\cdot \\frac{0{,}4\\text{ m}}{0{,}2\\text{ m}}',
            resultKatex: 'v_2 = 4\\text{ m/s}',
            didacticNotes: [
              'Al reducir el radio a la mitad, la rapidez se duplica y la nueva tensión centrípeta sube a $F_2 = 0{,}2 \\cdot 4^2 / 0{,}2 = 16\\text{ N}$ (8 veces mayor).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Trabajo Realizado por la Fuerza sobre la Masa',
        questionPrompt: 'Calcular el trabajo L_F al pasar de r₁ = 40 cm a r₂ = 20 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema del Trabajo y la Energía Cinética',
            explanation:
              'Como la fuerza $F$ varía continuamente durante la contracción radial, calculamos su trabajo directamente mediante la variación de energía cinética (no hay cambio de energía potencial gravitatoria en el plano horizontal):',
            formulaKatex: 'L_F = \\Delta E_c = \\frac{1}{2} m v_2^2 - \\frac{1}{2} m v_1^2',
            substitutionKatex: 'L_F = \\frac{1}{2} (0{,}2\\text{ kg}) \\left[ (4\\text{ m/s})^2 - (2\\text{ m/s})^2 \\right] = 0{,}1 \\cdot (16 - 4)\\text{ J}',
            resultKatex: 'L_F = 1{,}2\\text{ J}',
            didacticNotes: [
              'La pág. 10 del Resumen define $L = F\\cdot d$ para fuerza constante; al ser $F(r) = \\frac{L_O^2}{m r^3}$ variable con la distancia, la extensión mediante integral definida $\\int_{0{,}4}^{0{,}2} (-\\frac{L_O^2}{m r^3})\\,dr = \\frac{L_O^2}{2m}(\\frac{1}{r_2^2} - \\frac{1}{r_1^2}) = 1{,}2\\text{ J}$ confirma el resultado obtenido por $L_F = \\Delta E_c$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación del Momento Angular en Fuerza Central y Trabajo',
      formula: '\\sum \\vec{M}_{\\text{ext}}^O = \\vec{0} \\implies \\vec{L}_{\\text{sist}} = \\text{cte} \\; (m r_1 v_1 = m r_2 v_2) \\quad ; \\quad L_F = \\Delta E_c',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Págs. 10, 12 y 20–21 (Trabajo, Energía y Momento Angular)',
    },
    examTraps: [
      {
        title: 'Aplicar Conservación de Energía Cinética (v₂ = v₁)',
        explanation:
          'Error gravísimo: durante el tirón, la trayectoria es una espiral hacia adentro, por lo que $\\vec{T}$ ya no es perpendicular a $\\vec{v}$ y realiza trabajo positivo ($1{,}2\\text{ J}$). La energía cinética NO se conserva; lo que se conserva es el momento angular $\\vec{L}_O$.',
        mistakeType: 'Confusión entre Conservación de L y de Energía',
      },
      {
        title: 'Intentar Calcular L_F = F_1 · Δr',
        explanation:
          'La fuerza $F(r)$ crece proporcionalmente a $1/r^3$ (pasa de $2\\text{ N}$ a $16\\text{ N}$), por lo que no es constante y no se puede multiplicar por $\\Delta r$.',
        mistakeType: 'Uso Indebido de Fórmula para Fuerza Constante',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Cuando te pidan el trabajo de una fuerza central variable entre dos radios, evitá la integral usando ΔEc luego de obtener la velocidad final por conservación de L.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-128',
        author: 'Matías D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la tensión realiza trabajo si siempre apunta al centro?',
        votes: 25,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Solo es perpendicular a la velocidad mientras el radio es constante. Mientras tirás de la cuerda hacia abajo, la partícula tiene una componente radial de velocidad hacia adentro, paralela a la tensión, y por eso $dL = \\vec{T}\\cdot d\\vec{r} > 0$.',
            votes: 31,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F = 2 N; b) v = 4 m/s; c) LF = 1,2 J.',
      katex: '\\text{a) } F = 2\\text{ N} \\quad ; \\quad \\text{b) } v = 4\\text{ m/s} \\quad ; \\quad \\text{c) } L_F = 1{,}2\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 129: SATÉLITE EN ÓRBITA ELÍPTICA (APOGEO Y PERIGEO)
  // =========================================================================
  {
    id: 'dinamica-129',
    unitId: 'dinamica-punto',
    number: 129,
    title: 'Problema 129: Satélite en Órbita Elíptica y Conservación del Momento Angular',
    shortTitle: 'Satélite en apogeo y perigeo',
    shortSummary: 'Un satélite orbita la Tierra (RT = 6380 km) entre alturas de 350 km y 2550 km con v máx 29740 km/h; hallar rapideces en apogeo y perigeo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 129 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Momento Angular', 'Órbita Elíptica', 'Apogeo y Perigeo', 'Segunda Ley de Kepler', 'Fuerza Gravitatoria'],
    statement: `Un satélite terrestre describe una órbita elíptica. Sus distancias mínima y máxima a la superficie terrestre son $350\\text{ km}$ y $2550\\text{ km}$ respectivamente. Su velocidad máxima es de módulo $29740\\text{ km/h}$. Adoptando para el radio terrestre el valor de $6380\\text{ km}$ determinar las velocidades del satélite en el apogeo y el perigeo.
Sugerencia: Utilizar el teorema de conservación del momento de la cantidad de movimiento.`,
    initialData: [
      {
        label: 'Altura Mínima (Perigeo)',
        symbol: 'h_P',
        value: '350',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Altitud sobre la superficie terrestre en el punto más cercano al centro de la Tierra.',
        mentionInStatement: '350 km',
      },
      {
        label: 'Altura Máxima (Apogeo)',
        symbol: 'h_A',
        value: '2550',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Altitud sobre la superficie terrestre en el punto más alejado del centro de la Tierra.',
        mentionInStatement: '2550 km',
      },
      {
        label: 'Velocidad Máxima',
        symbol: 'v_{\\max}',
        value: '29740',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Por conservación de L, la rapidez máxima ocurre necesariamente en el perigeo (menor radio).',
        mentionInStatement: '29740 km/h',
      },
      {
        label: 'Radio Terrestre',
        symbol: 'R_T',
        value: '6380',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Debe sumarse a las altitudes h_P y h_A para medir distancias desde el centro de fuerzas (centro terrestre).',
        mentionInStatement: '6380 km',
      },
    ],
    simulation: {
      type: 'elliptical-satellite-apogee-perigee',
      earthRadiusKm: 6380,
      perigeeAltKm: 350,
      apogeeAltKm: 2550,
      vMaxKmh: 29740,
    },
    strategy: {
      phenomenon: 'Órbita elíptica bajo atracción gravitatoria central (Resumen pp. 20–21): la fuerza apunta siempre al centro terrestre ($\\sum \\vec{M}_{\\text{ext}}^O = \\vec{0}$), conservando $L_O = m r v$ entre el perigeo y el apogeo donde $\\vec{r} \\perp \\vec{v}$.',
      referenceSystem: 'Origen en el centro de la Tierra ($R_T = 6380\\text{ km}$), sumando las altitudes para obtener $r_P = R_T + h_P$ y $r_A = R_T + h_A$.',
      roadmap: 'Calcular $r_P$ y $r_A$ desde el centro terrestre → Identificar $v_{\\max}$ en el perigeo → Despejar $v_A = v_P (r_P/r_A)$.',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de Velocidades en Perigeo (B) y Apogeo (A)',
        questionPrompt: 'Determinar las rapideces en apogeo y perigeo usando conservación del momento angular.',
        steps: [
          {
            stepNumber: 1,
            title: 'Radios Orbitales desde el Centro de la Tierra',
            explanation:
              'La atracción gravitatoria es una fuerza central dirigida hacia el centro de la Tierra, por lo que los radios $r_P$ y $r_A$ se miden desde el centro terrestre sumando $R_T$:',
            formulaKatex: 'r_P = R_T + h_P \\quad ; \\quad r_A = R_T + h_A',
            substitutionKatex: 'r_P = 6380\\text{ km} + 350\\text{ km} = 6730\\text{ km} \\quad ; \\quad r_A = 6380\\text{ km} + 2550\\text{ km} = 8930\\text{ km}',
          },
          {
            stepNumber: 2,
            title: 'Conservación del Momento Angular entre Ápsides',
            explanation:
              'Tanto en el perigeo ($B$) como en el apogeo ($A$), la velocidad es perpendicular al vector posición ($\\sin 90^\\circ = 1$). Como la fuerza gravitatoria es central respecto al centro terrestre ($\\sum \\vec{M}_{\\text{ext}}^O = \\vec{0}$), $\\vec{L}_O$ se conserva:',
            formulaKatex: 'm \\, r_P \\, v_P = m \\, r_A \\, v_A',
            didacticNotes: [
              'Como $r_P < r_A$, la rapidez máxima $29740\\text{ km/h}$ corresponde al perigeo ($v_B = v_P = 29740\\text{ km/h}$).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Velocidad en el Apogeo v_A',
            explanation:
              'Despejamos $v_A$ manteniendo las unidades homogéneas (los factores de km y masa se simplifican):',
            formulaKatex: 'v_A = v_P \\cdot \\frac{r_P}{r_A}',
            substitutionKatex: 'v_A = 29740\\text{ km/h} \\cdot \\frac{6730\\text{ km}}{8930\\text{ km}} = 22413{,}24\\text{ km/h}',
            resultKatex: 'v_A \\approx 22413\\text{ km/h} \\quad ; \\quad v_B = 29740\\text{ km/h}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relación de Velocidades en Perigeo y Apogeo',
      formula: 'r_P \\cdot v_P = r_A \\cdot v_A \\quad (\\text{conservación de } \\vec{L}_O)',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Fuerza Central y Gravitación',
    },
    examTraps: [
      {
        title: 'Olvidar Sumar el Radio Terrestre (Usar 350 km / 2550 km)',
        explanation:
          'El error más común es plantear $350 \\cdot 29740 = 2550 \\cdot v_A$, obteniendo $4082\\text{ km/h}$. Las distancias del enunciado son altitudes sobre la superficie, no radios orbitales desde el centro de la Tierra.',
        mistakeType: 'Error de Origen del Centro de Fuerzas',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'En el cociente r_P / r_A las unidades de longitud se cancelan y m también, así que podés trabajar directamente en km y km/h sin pasar a metros ni m/s.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-129',
        author: 'Julián K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿En la respuesta de la guía por qué llaman v_B a la del perigeo y v_A a la del apogeo?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Simplemente denotan A al apogeo ($22413\\text{ km/h}$) y B al perigeo ($29740\\text{ km/h}$), donde alcanza la velocidad máxima por estar a menor distancia del centro terrestre.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'En el apogeo vA ≈ 22413 km/h y en el perigeo vB = 29740 km/h.',
      katex: 'v_A \\approx 22413\\text{ km/h} \\quad ; \\quad v_B = 29740\\text{ km/h}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 130: PERSONA QUE GIRA SUJETA A UNA CUERDA ALREDEDOR DE UN POSTE
  // =========================================================================
  {
    id: 'dinamica-130',
    unitId: 'dinamica-punto',
    number: 130,
    title: 'Problema 130: Giro Espiral Alrededor de un Poste y Trabajo de Tracción',
    shortTitle: 'Persona gira atada a poste',
    shortSummary: 'Una persona de 60 kg a 3 m/s toma una cuerda de 2 m atada a un poste liso y tira hasta quedar a 1 m; hallar su velocidad en B y el trabajo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 130 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Momento Angular', 'Fuerza Central', 'Trabajo y Energía', 'Espiral', 'Conservación de L'],
    statement: `Una persona de masa $60\\text{ kg}$ se desliza sobre una superficie horizontal exenta de rozamiento con una velocidad cuyo módulo es $3\\text{ m/s}$. Se ase al extremo (A) de una cuerda estirada cuya longitud es $2\\text{ m}$ y cuyo otro extremo está unido a un anillo que puede deslizar sin rozamiento alrededor de un poste (C).
Mientras gira, tira de la cuerda hasta quedar a una distancia de $1\\text{ m}$ del poste. Cuando la dirección de su velocidad es perpendicular a la de su velocidad inicial , suelta la cuerda (B).
a) ¿Cuál es el módulo de su velocidad en ese instante?
b) Calcular el trabajo realizado por la persona sobre la cuerda.
Sugerencia: Utilizar el teorema de conservación del momento de la cantidad de movimiento.`,
    initialData: [
      {
        label: 'Masa de la Persona',
        symbol: 'm',
        value: '60',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial necesaria para calcular la variación de energía cinética y el trabajo.',
        mentionInStatement: '60 kg',
      },
      {
        label: 'Velocidad Inicial en A',
        symbol: 'v_A',
        value: '3',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez tangencial inicial perpendicular al radio CA en el instante de tomar la cuerda.',
        mentionInStatement: '3 m/s',
      },
      {
        label: 'Longitud Inicial de Cuerda',
        symbol: 'r_A',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia inicial al centro del poste C en el punto A.',
        mentionInStatement: '2 m',
      },
      {
        label: 'Distancia Final en B',
        symbol: 'r_B',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio final al poste C cuando suelta la cuerda con velocidad perpendicular a la inicial.',
        mentionInStatement: '1 m del poste',
      },
    ],
    simulation: {
      type: 'person-post-spiral-rope-release',
      massKg: 60,
      rInitialM: 2,
      vInitialMs: 3,
      rFinalM: 1,
    },
    strategy: {
      phenomenon: 'Movimiento plano bajo tensión central alrededor de un poste liso (Resumen pp. 12 y 20–21): el anillo sin roce mantiene la cuerda pasando por el eje del poste $C$ ($\\sum \\vec{M}_{\\text{ext}}^C = \\vec{0}$), conservando $L_C$ mientras la tracción realiza trabajo $L_F = \\Delta E_c$.',
      referenceSystem: 'Plano horizontal sin roce con polo $C$ en el centro del poste, radios $r_A = 2\\text{ m}$ y $r_B = 1\\text{ m}$.',
      roadmap: 'Conservar $m r_A v_A = m r_B v_B$ entre $A$ y $B$ → Despejar $v_B$ → Evaluar $L_F = \\frac{1}{2}m(v_B^2 - v_A^2)$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad de la Persona al Soltar la Cuerda en B',
        questionPrompt: 'Calcular el módulo de la velocidad v_B mediante conservación del momento angular.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación del Momento Angular Respecto al Poste C',
            explanation:
              'Como el anillo gira sin roce alrededor del poste C, la tensión de la cuerda siempre pasa por C ($\\sum \\vec{M}_{\\text{ext}}^C = \\vec{0}$). Tanto en A como en B la velocidad es perpendicular al radio vector ($\\vec{r}_A \\perp \\vec{v}_A$ y $\\vec{r}_B \\perp \\vec{v}_B$), por lo que:',
            formulaKatex: 'L_{C,A} = L_{C,B} \\implies m \\, r_A \\, v_A = m \\, r_B \\, v_B',
            substitutionKatex: 'v_B = v_A \\frac{r_A}{r_B} = 3\\text{ m/s} \\cdot \\frac{2\\text{ m}}{1\\text{ m}}',
            resultKatex: 'v_B = 6\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Trabajo Realizado al Tirar de la Cuerda',
        questionPrompt: 'Calcular el trabajo L_F realizado entre A y B.',
        steps: [
          {
            stepNumber: 1,
            title: 'Variación de Energía Cinética del Sistema',
            explanation:
              'Sobre el plano horizontal sin rozamiento, la única fuerza que realiza trabajo sobre la persona es la tensión de la cuerda traccionada por sus brazos. Por el Teorema del Trabajo y la Energía Cinética:',
            formulaKatex: 'L_F = \\Delta E_c = \\frac{1}{2} m v_B^2 - \\frac{1}{2} m v_A^2',
            substitutionKatex: 'L_F = \\frac{1}{2} (60\\text{ kg}) \\left[ (6\\text{ m/s})^2 - (3\\text{ m/s})^2 \\right] = 30 \\cdot (36 - 9)\\text{ J}',
            resultKatex: 'L_F = 810\\text{ J}',
            didacticNotes: [
              'Por acción y reacción, la fuerza interna muscular de la persona entrega exactamente $810\\text{ J}$ de energía cinética traslacional al cuerpo.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento Angular y Trabajo en Trayectoria Espiral Central',
      formula: 'r_A v_A = r_B v_B \\quad ; \\quad L_F = \\frac{1}{2} m (v_B^2 - v_A^2)',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Conservación de L y Energía',
    },
    examTraps: [
      {
        title: 'Creer que la Cuerda se Enrolla en el Poste',
        explanation:
          'El enunciado especifica que la cuerda está unida a un *anillo que desliza sin rozamiento* alrededor del poste. Si se enrollara en un poste fijo, el radio disminuiría sin trabajo muscular y la rapidez sería constante ($3\\text{ m/s}$), pero aquí la persona tira activamente hacia el centro.',
        mistakeType: 'Lectura Incompleta del Mecanismo Físico',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Este ejercicio es idéntico en estructura matemática al Problema 128: cada vez que una fuerza central acorta el radio orbital desde r_A hasta r_B, la rapidez aumenta en razón inversa (r_A/r_B) y el trabajo positivo coincide con ΔEc.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-130',
        author: 'Agustín T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Importa que al llegar a B su velocidad sea perpendicular a la inicial para aplicar r_A v_A = r_B v_B?',
        votes: 17,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Sirve para confirmar la geometría del punto B: en la figura, A está a la derecha de C con velocidad vertical hacia arriba y B está arriba de C con velocidad horizontal hacia la izquierda (90°), siendo allí tangente a la circunferencia de radio 1 m.',
            votes: 23,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) v = 6 m/s; b) LF = 810 J.',
      katex: '\\text{a) } v = 6\\text{ m/s} \\quad ; \\quad \\text{b) } L_F = 810\\text{ J}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 131: INVARIANCIA DEL CM ANTES Y DESPUÉS DE CHOQUES 1D
  // =========================================================================
  {
    id: 'dinamica-131',
    unitId: 'dinamica-punto',
    number: 131,
    title: 'Problema 131: Movimiento del Centro de Masa en Choques Plásticos y Elásticos',
    shortTitle: 'CM en choques plástico y elástico',
    shortSummary: 'Dos masas de 5 kg y 10 kg separadas 3 m chocan en tres casos; hallar xCM(t), vCM y pCM antes y después en choque plástico y elástico.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 131 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Centro de Masa', 'Cantidad de Movimiento', 'Choque Plástico', 'Choque Elástico', 'Invariancia'],
    statement: `Dos masas puntuales se encuentran sobre una trayectoria rectilínea. En el instante inicial se encuentran a $3\\text{ m}$ uno de otro. Hallar la posición, velocidad y cantidad de movimiento del centro de masa antes y después de producido el choque para cada uno de los casos dados. Tomar como origen el punto A y el sentido positivo hacia la derecha.

I) si el choque es perfectamente plástico
II) si el choque es perfectamente elástico

a) $v_1 = 4\\text{ m/s} \\qquad v_2 = 0\\text{ m/s}$
b) $v_1 = 4\\text{ m/s} \\qquad v_2 = -4\\text{ m/s}$
c) $v_1 = 4\\text{ m/s} \\qquad v_2 = -2\\text{ m/s}$

Datos: $AB = 3\\text{ m}$ ; $m_1 = 5\\text{ kg}$ y $m_2 = 10\\text{ kg}$. Tomar el punto A como el origen de x.`,
    initialData: [
      {
        label: 'Masa 1 en A (x₁(0) = 0)',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Partícula izquierda ubicada inicialmente en el origen A (x = 0).',
        mentionInStatement: 'm_1 = 5 kg',
      },
      {
        label: 'Masa 2 en B (x₂(0) = 3 m)',
        symbol: 'm_2',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Partícula derecha ubicada inicialmente a 3 m a la derecha de A.',
        mentionInStatement: 'm_2 = 10 kg ... AB = 3 m',
      },
      {
        label: 'Casos de Velocidades Iniciales',
        symbol: '(v_1; v_2)',
        value: '(4;0), (4;-4), (4;-2)',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Tres configuraciones de acercamiento inicial antes de la colisión.',
        mentionInStatement: 'a) v_1=4, v_2=0; b) v_1=4, v_2=-4; c) v_1=4, v_2=-2',
      },
    ],
    simulation: {
      type: 'linear-collision-cm-invariance',
      m1Kg: 5,
      m2Kg: 10,
      initialDistanceM: 3,
    },
    strategy: {
      phenomenon: 'Invariancia del movimiento del centro de masa en colisiones aisladas (Resumen pp. 19 y 22): al ser nulas las fuerzas externas ($\\sum \\vec{F}_{\\text{ext}} = \\vec{0}$), $\\vec{P}_{\\text{sist}}$, $\\vec{v}_{\\text{CM}}$ y $x_{\\text{CM}}(t)$ son idénticos antes y después tanto en choque plástico como elástico.',
      referenceSystem: 'Eje $x$ rectilíneo con masa $m_1 = 5\\text{ kg}$ en $x_1(0) = 0$ y $m_2 = 10\\text{ kg}$ en $x_2(0) = 3\\text{ m}$.',
      roadmap: 'Calcular $x_{\\text{CM}}(0) = 2\\text{ m}$ → Evaluar $P_{\\text{CM}}$ y $v_{\\text{CM}}$ en los tres casos (a–c) → Verificar identidad entre choque plástico y elástico.',
    },
    sections: [
      {
        letter: 'I',
        title: 'Choque Perfectamente Plástico (Casos a, b y c)',
        questionPrompt: 'Determinar x_CM(t), v_CM y p_CM antes y después del choque plástico.',
        steps: [
          {
            stepNumber: 1,
            title: 'Principio de Invariancia del Centro de Masa en Colisiones',
            explanation:
              'Durante la colisión solo actúan fuerzas internas de contacto ($\\sum F_{\\text{ext}} = 0$). Por lo tanto, la cantidad de movimiento total $\\vec{p}_{CM} = \\vec{p}_1 + \\vec{p}_2$, la velocidad $\\vec{v}_{CM} = \\vec{p}_{CM}/M$ y la ecuación horaria $x_{CM}(t)$ son exactamente las mismas **antes y después** del choque. En $t = 0$:\n$$x_{CM}(0) = \\frac{5(0) + 10(3)}{5 + 10} = \\frac{30}{15} = 2\\text{ m}$$',
            formulaKatex: 'M = 15\\text{ kg} \\quad ; \\quad x_{CM}(0) = 2\\text{ m} \\quad ; \\quad x_{CM}(t) = 2\\text{ m} + v_{CM}\\, t',
          },
          {
            stepNumber: 2,
            title: 'Evaluación de los Casos a), b) y c) para Choque Plástico',
            explanation:
              'Calculamos $p_{CM} = m_1 v_1 + m_2 v_2$ y $v_{CM} = p_{CM}/15$ (en choque plástico ambas masas quedan unidas moviéndose juntas a $v\' = v_{CM}$):\n- **Caso a)** ($v_1=4, v_2=0$): $p_{CM} = 5(4)+10(0) = 20\\text{ kg}\\cdot\\text{m/s}$, $v_{CM} = 20/15 = 1{,}33\\text{ m/s}$, $x_{CM}(t) = 2\\text{ m} + 1{,}33\\text{ m/s}\\, t$.\n- **Caso b)** ($v_1=4, v_2=-4$): $p_{CM} = 5(4)+10(-4) = -20\\text{ kg}\\cdot\\text{m/s}$, $v_{CM} = -1{,}33\\text{ m/s}$, $x_{CM}(t) = 2\\text{ m} - 1{,}33\\text{ m/s}\\, t$.\n- **Caso c)** ($v_1=4, v_2=-2$): $p_{CM} = 5(4)+10(-2) = 0$, $v_{CM} = 0\\text{ m/s}$, $x_{CM}(t) = 2\\text{ m}$.',
            formulaKatex: '\\vec{p}_{CM} = m_1\\vec{v}_1 + m_2\\vec{v}_2 = M\\vec{v}_{CM}',
            resultKatex: '\\text{a) } 2 + 1{,}33t \\; (20)\\quad ; \\quad \\text{b) } 2 - 1{,}33t \\; (-20)\\quad ; \\quad \\text{c) } 2\\text{ m} \\; (0)',
          },
        ],
      },
      {
        letter: 'II',
        title: 'Choque Perfectamente Elástico (Casos a, b y c)',
        questionPrompt: 'Determinar x_CM(t), v_CM y p_CM antes y después del choque elástico.',
        steps: [
          {
            stepNumber: 1,
            title: 'Idéntica Evolución del CM que en el Choque Plástico',
            explanation:
              'Aunque las velocidades individuales post-choque cambian respecto al caso plástico (a: $v_1\'=-1{,}33$, $v_2\'=2{,}67\\text{ m/s}$; b: $v_1\'=-6{,}67$, $v_2\'=1{,}33\\text{ m/s}$; c: $v_1\'=-4$, $v_2\'=+2\\text{ m/s}$), el impulso interno neto es cero en ambos regímenes. Por ello, $x_{CM}(t)$, $v_{CM}$ y $p_{CM}$ permanecen completamente inalterados e idénticos al apartado I:',
            formulaKatex: '\\left(x_{CM}(t),\\; v_{CM},\\; p_{CM}\\right)_{\\text{elástico}} \\equiv \\left(x_{CM}(t),\\; v_{CM},\\; p_{CM}\\right)_{\\text{plástico}}',
            resultKatex: '\\text{a) } 2 + 1{,}33t,\\; 1{,}33\\text{ m/s},\\; 20 \\;;\\; \\text{b) } 2 - 1{,}33t,\\; -1{,}33\\text{ m/s},\\; -20 \\;;\\; \\text{c) } 2,\\; 0,\\; 0',
            didacticNotes: [
              'La diferencia entre I y II reside únicamente en la conservación de la energía cinética total, no en la cantidad de movimiento ni en el movimiento del centro de masa.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación del Movimiento del CM en Todo Tipo de Choques',
      formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\implies \\vec{p}_{CM,\\text{antes}} = \\vec{p}_{CM,\\text{después}} \\;\\land\\; \\vec{v}_{CM} = \\text{cte}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Choques y Conservación de p',
    },
    examTraps: [
      {
        title: 'Calcular Todas las Velocidades Post-Choque Elástico para Recién Hallar v_CM',
        explanation:
          'Muchos estudiantes resuelven cuadráticas de choque elástico en I y II para recalcular el CM después del choque. Eso es innecesario (salvo para verificar): el CM ignora por completo si el choque fue plástico o elástico.',
        mistakeType: 'Pérdida de Tiempo y Riesgo de Error Algebraico',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'El objetivo didáctico de este problema es demostrar que las fuerzas internas de colisión (sean elásticas o plásticas) jamás alteran la trayectoria x_CM(t) ni el momento lineal total p_CM.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-131',
        author: 'Paula R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué las respuestas de I y II en la página 47 son exactamente iguales?',
        votes: 31,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque en todo sistema aislado ($\\sum F_{ext}=0$), la cantidad de movimiento total y la velocidad del centro de masa se conservan sin importar si se conserva o no la energía cinética.',
            votes: 42,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'En ambos regímenes (I y II), antes y después del choque: a) xCM = 2 + 1,33t, vCM = 1,33 m/s, pCM = 20 kg·m/s; b) xCM = 2 - 1,33t, vCM = -1,33 m/s, pCM = -20 kg·m/s; c) xCM = 2 m, vCM = 0, pCM = 0.',
      katex: '\\text{I y II: a) } x_{CM}=2+1{,}33t,\\; p=20 \\;;\\; \\text{b) } x_{CM}=2-1{,}33t,\\; p=-20 \\;;\\; \\text{c) } x_{CM}=2\\text{ m},\\; p=0',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 132: RESORTE, ROZAMIENTO, CHOQUE PLÁSTICO Y RAMPA SIN ROCE
  // =========================================================================
  {
    id: 'dinamica-132',
    unitId: 'dinamica-punto',
    number: 132,
    title: 'Problema 132: Resorte con Rozamiento, Choque Plástico y Ascenso por Rampa',
    shortTitle: 'Resorte, roce, choque y rampa',
    shortSummary: 'Bloque de 4 kg comprimido 50 cm en resorte (600 N/m) recorre 75 cm con roce 25 N, choca plásticamente con 1 kg a 5 m/s y sube 40 cm.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 132 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Energía Elástica', 'Rozamiento', 'Choque Plástico', 'Conservación de Energía', 'Problema Integrador'],
    statement: `Un cuerpo de $4\\text{ kg}$ de masa comprime $50\\text{ cm}$ un resorte horizontal de constante elástica $600\\text{ N/m}$. Se destraba el resorte y el cuerpo se desplaza sobre una superficie horizontal con rozamiento de módulo $25\\text{ N}$. En esas condiciones recorre $75\\text{ cm}$ hasta que choca con otro cuerpo de masa $1\\text{ kg}$ que se dirigía en sentido contrario con velocidad de módulo $5\\text{ m/s}$ en forma perfectamente plástica. Luego el conjunto se desplaza sobre una superficie sin rozamiento y asciende oblicuamente. Hallar la velocidad del conjunto cuando está a $40\\text{ cm}$ de altura.`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1',
        symbol: 'm_1',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cuerpo impulsado inicialmente por el resorte sobre el tramo rugoso.',
        mentionInStatement: '4 kg',
      },
      {
        label: 'Constante y Compresión del Resorte',
        symbol: 'k ; \\Delta x',
        value: '600 N/m ; 0,5 m',
        unit: 'SI',
        colorKey: 'distance',
        whyThisData: 'Determina la energía potencial elástica inicial acumulada (75 J).',
        mentionInStatement: '50 cm ... 600 N/m',
      },
      {
        label: 'Fuerza y Tramo de Rozamiento',
        symbol: 'f_r ; d',
        value: '25 N ; 0,75 m',
        unit: 'SI',
        colorKey: 'force',
        whyThisData: 'Disipa 18,75 J de energía mecánica antes de la colisión.',
        mentionInStatement: '25 N ... 75 cm',
      },
      {
        label: 'Cuerpo 2 (Choque Plástico)',
        symbol: 'm_2 ; v_2',
        value: '1 kg ; -5 m/s',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Viene en sentido opuesto (-î) impactando plásticamente contra m₁.',
        mentionInStatement: '1 kg ... sentido contrario ... 5 m/s',
      },
      {
        label: 'Altura Final en Rampa Lisa',
        symbol: 'h',
        value: '0,4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desnivel alcanzado sobre el plano oblicuo sin rozamiento (40 cm).',
        mentionInStatement: '40 cm de altura',
      },
    ],
    simulation: {
      type: 'spring-friction-plastic-ramp',
      m1Kg: 4,
      m2Kg: 1,
      kNm: 600,
      compressionM: 0.5,
      frictionN: 25,
      roughDistM: 0.75,
      v2Ms: 5,
      targetHeightM: 0.4,
    },
    strategy: {
      phenomenon: 'Problema en 3 etapas sin conservar energía en el choque (Resumen pp. 12 y 22–23): primero $L_{FNC} = E_{mf} - E_{m0}$ con roce, luego conservación de cantidad de movimiento en el choque plástico y finalmente $E_{mf} = E_{m0}$ en la rampa lisa.',
      referenceSystem: 'Eje $+x$ hacia el segundo cuerpo ($v_2 = -5\\text{ m/s}$), nivel $h = 0$ en el plano horizontal inicial, $\\Delta x = 0{,}5\\text{ m}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $v_1$ pre-choque con $L_{f_r} = \\Delta E_m$ → Despejar $v_c$ por choque plástico → Hallar $v_f$ en $h = 0{,}4\\text{ m}$ por $E_{mf} = E_{m0}$.',
    },
    sections: [
      {
        letter: '',
        title: 'Resolución por Etapas (Energía → Cantidad de Movimiento → Energía)',
        questionPrompt: 'Determinar la rapidez del conjunto unido cuando alcanza h = 40 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Etapa 1: Descompresión del Resorte y Tramo con Rozamiento',
            explanation:
              'Aplicamos el Teorema de la Energía Mecánica entre el instante en que se destraba el resorte ($E_{c,0} = 0$, $\\Delta x = 0{,}5\\text{ m}$) y el instante inmediatamente previo al choque ($d = 0{,}75\\text{ m}$):',
            formulaKatex: '\\Delta E_M = L_{f_r} \\implies \\frac{1}{2} m_1 v_1^2 - \\frac{1}{2} k (\\Delta x)^2 = -f_r \\cdot d',
            substitutionKatex: '\\frac{1}{2}(4) v_1^2 = \\frac{1}{2}(600)(0{,}5)^2 - 25(0{,}75) = 75\\text{ J} - 18{,}75\\text{ J} = 56{,}25\\text{ J}',
            resultKatex: 'v_1 = \\sqrt{\\frac{56{,}25}{2}} = \\sqrt{28{,}125} \\approx 5{,}303\\text{ m/s}',
          },
          {
            stepNumber: 2,
            title: 'Etapa 2: Choque Perfectamente Plástico',
            explanation:
              'En el instante del choque se conserva la cantidad de movimiento horizontal ($m_1 = 4\\text{ kg}$, $v_1 = 5{,}3033\\text{ m/s}$, $m_2 = 1\\text{ kg}$, $v_2 = -5\\text{ m/s}$). Aquí NO se conserva la energía mecánica:',
            formulaKatex: 'm_1 v_1 + m_2 v_2 = (m_1 + m_2) v_c',
            substitutionKatex: 'v_c = \\frac{4(5{,}3033) + 1(-5)}{4 + 1} = \\frac{21{,}2132 - 5}{5} = \\frac{16{,}2132}{5}\\text{ m/s}',
            resultKatex: 'v_c \\approx 3{,}243\\text{ m/s}',
          },
          {
            stepNumber: 3,
            title: 'Etapa 3: Ascenso por la Superficie Oblicua Sin Rozamiento',
            explanation:
              'Desde la base hasta $h = 0{,}40\\text{ m}$ (con $g = 10\\text{ m/s}^2$) se conserva la energía mecánica del conjunto de $M = 5\\text{ kg}$ ($E_{mf} = E_{m0}$, pág. 12):',
            formulaKatex: 'E_{mf} = E_{m0} \\implies \\frac{1}{2} M v_f^2 + M g h = \\frac{1}{2} M v_c^2',
            substitutionKatex: 'v_f = \\sqrt{(3{,}2426)^2 - 2(10)(0{,}40)} = \\sqrt{10{,}5147 - 8} = \\sqrt{2{,}5147}\\text{ m/s}',
            resultKatex: 'v_f \\approx 1{,}59\\text{ m/s}',
            didacticNotes: [
              'Con cálculo exacto sin truncamientos intermedios resulta $v_f = 1{,}5858 \\approx 1{,}59\\text{ m/s}$. Si se trunca $v_c = 3{,}24\\text{ m/s}$, se obtiene $\\sqrt{3{,}24^2 - 8} = 1{,}5804 \\approx 1{,}58\\text{ m/s}$, valor impreso en la página 47 de la guía.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cadena Energía - Choque Plástico - Conservación Mecánica',
      formula: '\\Delta E_M = L_{f_r} \\;\\longrightarrow\\; \\sum p_i = \\sum p_f \\;\\longrightarrow\\; \\Delta E_M = 0',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo, Energía y Choques',
    },
    examTraps: [
      {
        title: 'Intentar Resolver Todo por Conservación Global de Energía',
        explanation:
          'El choque plástico disipa energía cinética interna, por lo que no se puede igualar la energía antes del choque con la energía después del choque. Es obligatorio dividir el problema en tres etapas independientes.',
        mistakeType: 'Violación de Conservación en Choque Inelástico',
      },
      {
        title: 'Sumar las Cantidades de Movimiento con el Mismo Signo',
        explanation:
          'El segundo bloque viene en *sentido contrario* ($v_2 = -5\\text{ m/s}$). Usar $+5\\text{ m/s}$ cambia por completo la velocidad post-choque.',
        mistakeType: 'Error de Signo Vectorial en 1D',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Este es el formato por excelencia de segundo parcial: separa claramente en tu hoja "Antes del choque (Energía + Roce)", "Durante el choque (Cantidad de movimiento)" y "Después del choque (Energía mecánica)".',
    },
    qaDiscussion: [
      {
        id: 'qa-din-132',
        author: 'Martina C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿A mí me dio 1,59 m/s y en la guía dice 1,58 m/s, es por los decimales?',
        votes: 28,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Sí: el valor exacto es $1{,}5858\\text{ m/s} \\approx 1{,}59\\text{ m/s}$. En la guía se truncó $v_c \\approx 3{,}24\\text{ m/s}$ antes de elevar al cuadrado, obteniendo $1{,}5804 \\approx 1{,}58\\text{ m/s}$. Ambos son aceptados en examen.',
            votes: 35,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La velocidad del conjunto a 40 cm de altura es 1,59 m/s exacto (la guía trunca a 1,58 m/s).',
      katex: 'v \\approx 1{,}59\\text{ m/s} \\; (\\text{guía truncada: } 1{,}58\\text{ m/s})',
    },
    examFrequency: '95% Muy Alta (Típico de Parcial y Final)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 133: CHOQUE ELÁSTICO DE DOS CARRITOS E IMPULSO RECIBIDO
  // =========================================================================
  {
    id: 'dinamica-133',
    unitId: 'dinamica-punto',
    number: 133,
    title: 'Problema 133: Choque Elástico entre Carritos e Impulso de Interacción',
    shortTitle: 'Choque elástico de dos carritos',
    shortSummary: 'Un carrito de 100 kg a 10 m/s choca elásticamente contra otro de 150 kg en reposo; calcular velocidades finales e impulso en cada carrito.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 133 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Choque Elástico', 'Impulso', 'Cantidad de Movimiento', 'Energía Cinética', 'Carritos'],
    statement: `Un carrito de masa $100\\text{ kg}$ que se desplaza por una vía rectilínea a una velocidad constante de $10\\text{ m/s}$ choca elásticamente con otro de masa $150\\text{ kg}$, que se hallaba en reposo . Hallar:
a) la velocidad de ambos carritos después de efectuar un choque perfectamente elástico.
b) el impulso que recibió cada carrito durante el choque.`,
    initialData: [
      {
        label: 'Masa y Velocidad Inicial Carrito A',
        symbol: 'm_A ; v_{iA}',
        value: '100 kg ; 10 m/s',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Carrito incidente desplazándose hacia el sentido positivo (+x).',
        mentionInStatement: '100 kg ... 10 m/s',
      },
      {
        label: 'Masa y Velocidad Inicial Carrito B',
        symbol: 'm_B ; v_{iB}',
        value: '150 kg ; 0 m/s',
        unit: 'SI',
        colorKey: 'force',
        whyThisData: 'Carrito blanco inicialmente en reposo sobre la misma vía rectilínea.',
        mentionInStatement: '150 kg, que se hallaba en reposo',
      },
    ],
    simulation: {
      type: 'two-carts-elastic-collision-impulse',
      mAKg: 100,
      vIAMs: 10,
      mBKg: 150,
      vIBMs: 0,
    },
    strategy: {
      phenomenon: 'Choque elástico unidimensional e impulso mutuo (Resumen pp. 21 y 23–24): resolvemos el sistema 2×2 de conservación de cantidad de movimiento ($P_{\\text{antes}} = P_{\\text{después}}$) y restitución ($e = 1$), y luego calculamos $\\vec{I}_i = \\Delta\\vec{p}_i$.',
      referenceSystem: 'Eje $+x$ en el sentido de marcha inicial del carrito $A$ ($v_{iA} = +10\\text{ m/s}$, $v_{iB} = 0$).',
      roadmap: 'Plantear $P_{\\text{antes}} = P_{\\text{después}}$ y $v\'_B - v\'_A = v_{iA}$ → Resolver el sistema 2×2 → Calcular $I_A = -I_B$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidades Finales tras el Choque Perfectamente Elástico',
        questionPrompt: 'Hallar v\'_A y v\'_B después de la colisión elástica.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sistema Canónico: Cantidad de Movimiento y Coeficiente de Restitución',
            explanation:
              'Por ser un choque elástico 1D sin fuerzas exteriores horizontales ($v_{iB} = 0$, $e = 1$, $\\Delta E_c = 0$), planteamos el sistema de ecuaciones de págs. 23–24:',
            formulaKatex: 'P_{\\text{sist antes}} = P_{\\text{sist después}} \\implies m_A v_{iA} = m_A v\'_A + m_B v\'_B \\quad ; \\quad -\\frac{v\'_B - v\'_A}{v_{iB} - v_{iA}} = e = 1',
            substitutionKatex: '100(10) = 100\\,v\'_A + 150\\,v\'_B \\quad ; \\quad v\'_B - v\'_A = 10 \\implies v\'_B = v\'_A + 10',
          },
          {
            stepNumber: 2,
            title: 'Resolución del Sistema 2×2 para v\'_A y v\'_B',
            explanation:
              'Sustituimos $v\'_B = v\'_A + 10\\text{ m/s}$ en la ecuación de cantidad de movimiento y despejamos ambas velocidades:',
            formulaKatex: '1000 = 100\\,v\'_A + 150(v\'_A + 10) = 250\\,v\'_A + 1500',
            substitutionKatex: '250\\,v\'_A = -500 \\implies v\'_A = -2\\text{ m/s} \\quad ; \\quad v\'_B = -2 + 10 = 8\\text{ m/s}',
            resultKatex: 'v\'_A = -2\\text{ m/s} \\quad ; \\quad v\'_B = 8\\text{ m/s}',
            didacticNotes: [
              'El signo negativo en $v\'_A = -2\\text{ m/s}$ indica que el carrito A rebota hacia la izquierda (aunque el esquema genérico de la guía dibujaba la flecha hacia la derecha). Comprobación energética: $E_{ci} = 5000\\text{ J}$ y $E_{cf} = \\frac{1}{2}(100)(-2)^2 + \\frac{1}{2}(150)(8)^2 = 200 + 4800 = 5000\\text{ J}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Impulso Recibido por Cada Carrito',
        questionPrompt: 'Calcular I_A e I_B durante la interacción.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema del Impulso y la Cantidad de Movimiento',
            explanation:
              'Calculamos la variación de cantidad de movimiento de cada carrito:',
            formulaKatex: 'I_A = m_A (v\'_A - v_{iA}) \\quad ; \\quad I_B = m_B (v\'_B - v_{iB})',
            substitutionKatex: 'I_A = 100\\text{ kg}(-2 - 10)\\text{ m/s} = -1200\\text{ N}\\cdot\\text{s} \\quad ; \\quad I_B = 150\\text{ kg}(8 - 0)\\text{ m/s} = 1200\\text{ N}\\cdot\\text{s}',
            resultKatex: 'I_A = -1200\\text{ N}\\cdot\\text{s} \\quad ; \\quad I_B = 1200\\text{ N}\\cdot\\text{s}',
            didacticNotes: [
              'Se verifica la Tercera Ley de Newton: $I_A = -I_B$, ya que las fuerzas internas de contacto son iguales y opuestas en cada instante del choque.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choque Elástico 1D: Cantidad de Movimiento, Restitución e Impulso',
      formula: 'P_{\\text{sist antes}} = P_{\\text{sist después}} \\;;\\; -\\frac{v\'_B - v\'_A}{v_{iB} - v_{iA}} = e = 1 \\;;\\; \\Delta E_c = 0 \\;;\\; \\vec{I}_A = -\\vec{I}_B',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Unidad VIII — Choques elásticos e impulso (pp. 23–24)',
    },
    examTraps: [
      {
        title: 'Olvidar el Signo Negativo en v\'_A al Rebote',
        explanation:
          'Cuando un cuerpo más liviano ($100\\text{ kg}$) choca elásticamente contra uno más pesado en reposo ($150\\text{ kg}$), necesariamente rebota hacia atrás ($v\'_A < 0$). Ignorar el signo arroja un impulso erróneo $I_A = -800\\text{ N}\\cdot\\text{s}$ que viola $I_A = -I_B$.',
        mistakeType: 'Error de Signo en Velocidad de Rebote',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Usá siempre el impulso I_A = -I_B como prueba de control: si la suma de impulsos no te da cero, revisá los signos de las velocidades finales antes de entregar.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-133',
        author: 'Leandro F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: 'En la figura de la página 34, la flecha v_fA apunta hacia la derecha, ¿por qué dio -2 m/s?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es un dibujo esquemático previo a resolver el problema donde se asumen ambos vectores en +x. Al despejar, el signo negativo corrige el sentido real: el carrito A rebota hacia la izquierda.',
            votes: 28,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) v\'A = -2 m/s y v\'B = 8 m/s; b) IA = -1200 N·s e IB = +1200 N·s.',
      katex: '\\text{a) } v\'_A = -2\\text{ m/s},\\; v\'_B = 8\\text{ m/s} \\quad ; \\quad \\text{b) } I_A = -1200\\text{ N}\\cdot\\text{s},\\; I_B = 1200\\text{ N}\\cdot\\text{s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 134: IMPULSO DE UNA PARED SOBRE UNA PELOTA EN TRES REGÍMENES
  // =========================================================================
  {
    id: 'dinamica-134',
    unitId: 'dinamica-punto',
    number: 134,
    title: 'Problema 134: Impulso Aplicado por una Pared en Choques Normales y Oblicuos',
    shortTitle: 'Impulso de pared sobre pelota',
    shortSummary: 'Una pelota de 0,8 kg a 10 m/s choca contra una pared; hallar módulo del impulso en choque normal elástico, normal plástico y oblicuo a 30°.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 134 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Impulso', 'Cantidad de Movimiento', 'Choque contra Pared', 'Rebote Oblicuo', 'Vectores 2D'],
    statement: `Una pelota de masa $0{,}8\\text{ kg}$ que se desplaza paralelamente al piso con una velocidad de $10\\text{ m/s}$ choca sobre una pared y rebota. Hallar en cada caso el módulo del impulso que la pared le aplica a la pelota.
a) Si la incidencia es perpendicular a la pared y choca en forma perfectamente elástica.
b) Si la incidencia es perpendicular a la pared y choca en forma perfectamente plástica.
c) Si incide sobre la pared formando un ángulo de $30^\\circ$ con la normal a la pared y choca en forma perfectamente elástica.`,
    initialData: [
      {
        label: 'Masa de la Pelota',
        symbol: 'm',
        value: '0,8',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial para obtener la cantidad de movimiento p = m·v.',
        mentionInStatement: '0,8 kg',
      },
      {
        label: 'Rapidez de Incidencia',
        symbol: 'v',
        value: '10',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Módulo de la velocidad previa al impacto (y posterior en choques elásticos).',
        mentionInStatement: '10 m/s',
      },
      {
        label: 'Ángulo con la Normal (Caso c)',
        symbol: '\\theta',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación respecto a la dirección perpendicular a la pared en el inciso c).',
        mentionInStatement: '30° con la normal',
      },
    ],
    simulation: {
      type: 'ball-wall-collision-impulse-cases',
      massKg: 0.8,
      speedMs: 10,
      angleDeg: 30,
    },
    strategy: {
      phenomenon: 'Impulso mecánico en choques con pared rígida (Resumen pp. 21 y 24): el impulso recibido por la pelota iguala su variación vectorial de cantidad de movimiento $\\vec{I} = m(\\vec{v}_f - \\vec{v}_i)$, variando según el régimen elástico, plástico u oblicuo.',
      referenceSystem: 'Eje $+x$ normal a la pared hacia afuera (sentido del rebote) y eje $+y$ paralelo a la pared para el impacto a $30^\\circ$.',
      roadmap: 'Calcular $\\vec{I} = \\Delta\\vec{p}$ en rebote elástico normal → Repetir en choque plástico ($v_f = 0$) → Proyectar componentes en impacto oblicuo a $30^\\circ$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Incidencia Perpendicular y Choque Perfectamente Elástico',
        questionPrompt: 'Hallar el módulo del impulso cuando rebota perpendicularmente sin pérdida de energía.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cambio de Signo de la Velocidad Normal',
            explanation:
              'Tomamos el eje $+x$ hacia la pared (normal entrante): $v_i = +10\\text{ m/s}$ y $v_f = -10\\text{ m/s}$. Por el Teorema del Impulso:',
            formulaKatex: '\\vec{I} = m (\\vec{v}_f - \\vec{v}_i)',
            substitutionKatex: 'I_x = 0{,}8\\text{ kg} (-10 - 10)\\text{ m/s} = -16\\text{ N}\\cdot\\text{s}',
            resultKatex: '|\\vec{I}| = 16\\text{ N}\\cdot\\text{s} \\quad (\\text{perpendicular a la pared})',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Incidencia Perpendicular y Choque Perfectamente Plástico',
        questionPrompt: 'Hallar el módulo del impulso si queda adherida a la pared tras el choque.',
        steps: [
          {
            stepNumber: 1,
            title: 'Anulación de la Velocidad Final',
            explanation:
              'En un choque plástico contra una pared fija, la velocidad final de la pelota es $v_f = 0$:',
            formulaKatex: 'I_x = m (0 - v_i)',
            substitutionKatex: 'I_x = 0{,}8\\text{ kg} (0 - 10)\\text{ m/s} = -8\\text{ N}\\cdot\\text{s}',
            resultKatex: '|\\vec{I}| = 8\\text{ N}\\cdot\\text{s} \\quad (\\text{perpendicular a la pared})',
            didacticNotes: [
              'El choque elástico transfiere el doble de impulso que el choque plástico ($16\\text{ N}\\cdot\\text{s}$ vs $8\\text{ N}\\cdot\\text{s}$).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Incidencia Oblicua a 30° de la Normal (Elástico)',
        questionPrompt: 'Calcular el módulo del impulso en rebote elástico a 30° respecto de la normal.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición Normal y Tangencial a la Pared',
            explanation:
              'Sin rozamiento contra la pared, la componente paralela ($v_y = v \\sin 30^\\circ$) no cambia ($\\Delta p_y = 0$). La componente normal se invierte de $+v\\cos 30^\\circ$ a $-v\\cos 30^\\circ$:',
            formulaKatex: 'I_x = m (-v\\cos 30^\\circ - v\\cos 30^\\circ) = -2 m v \\cos 30^\\circ \\quad ; \\quad I_y = 0',
            substitutionKatex: '|\\vec{I}| = 2 (0{,}8\\text{ kg})(10\\text{ m/s}) \\cos 30^\\circ = 16 \\cdot \\frac{\\sqrt{3}}{2}\\text{ N}\\cdot\\text{s}',
            resultKatex: '|\\vec{I}| = 8\\sqrt{3}\\text{ N}\\cdot\\text{s} \\approx 13{,}86\\text{ N}\\cdot\\text{s}',
            didacticNotes: [
              'En los tres casos, la dirección del vector impulso es estrictamente perpendicular a la pared (saliente de ella).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Impulso en Rebote Elástico Oblicuo sin Fricción',
      formula: '|\\vec{I}| = 2 m v \\cos\\theta \\quad (\\theta \\text{ medido respecto a la normal})',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Impulso y Cantidad de Movimiento',
    },
    examTraps: [
      {
        title: 'Restar Módulos y Decir que el Impulso en a) es Cero',
        explanation:
          'Como la rapidez antes y después es $10\\text{ m/s}$, un error típico es hacer $p_f - p_i = 8 - 8 = 0$. El impulso es variación del VECTOR cantidad de movimiento: $p_{fx} - p_{ix} = (-8) - (+8) = -16\\text{ N}\\cdot\\text{s}$.',
        mistakeType: 'Error Escalar en Magnitud Vectorial',
      },
      {
        title: 'Confundir Seno y Coseno en el Caso c)',
        explanation:
          'El ángulo $30^\\circ$ está medido respecto a la *normal* a la pared, por lo que la componente normal es $v\\cos 30^\\circ$ (no $v\\sin 30^\\circ$).',
        mistakeType: 'Error Trigonométrico de Referencia Angular',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Recordá la conclusión de la guía: la dirección del impulso es siempre perpendicular a la pared (porque la reacción normal de una pared lisa es normal a la superficie).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-134',
        author: 'Rocío G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la componente paralela a la pared no aporta impulso en el caso c)?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el choque elástico contra una pared lisa solo ejerce fuerza normal (eje x). La componente $v_y = 10\\sin 30^\\circ$ entra y sale igual ($5\\text{ m/s}$), así que $\\Delta p_y = 0$.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 16 N·s; b) 8 N·s; c) 13,86 N·s; dirección siempre perpendicular a la pared.',
      katex: '\\text{a) } 16\\text{ N}\\cdot\\text{s} \\quad ; \\quad \\text{b) } 8\\text{ N}\\cdot\\text{s} \\quad ; \\quad \\text{c) } 13{,}86\\text{ N}\\cdot\\text{s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 135: DOS MASAS SEPARADAS POR UN RESORTE COMPRIMIDO
  // =========================================================================
  {
    id: 'dinamica-135',
    unitId: 'dinamica-punto',
    number: 135,
    title: 'Problema 135: Reparto de Energía Cinética al Liberar Resorte Entre Dos Masas',
    shortTitle: 'Resorte comprimido entre masas',
    shortSummary: 'Dos masas de 200 g y 500 g comprimen 10 cm un resorte de 700 N/m sobre mesa lisa y se liberan; hallar la energía cinética de cada cuerpo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 135 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Energía Elástica', 'Cantidad de Movimiento', 'Resorte', 'Conservación', 'Reparto de Energía'],
    statement: `Dos cuerpos de masas $200\\text{ g}$ y $500\\text{ g}$ se colocan sobre una superficie horizontal sin rozamiento. Entre ellos se dispone un resorte de constante elástica $700\\text{ N/m}$. Se toman los cuerpos y se comprime el resorte de manera que sufra un acortamiento de $10\\text{ cm}$ y luego se liberan. Hallar las energías cinéticas de ambos cuerpos luego de haber perdido contacto con el resorte.`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1',
        symbol: 'm_1',
        value: '0,2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Conversión de 200 g al Sistema Internacional.',
        mentionInStatement: '200 g',
      },
      {
        label: 'Masa del Cuerpo 2',
        symbol: 'm_2',
        value: '0,5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Conversión de 500 g al Sistema Internacional.',
        mentionInStatement: '500 g',
      },
      {
        label: 'Constante Elástica',
        symbol: 'k',
        value: '700',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte comprimido entre ambos bloques.',
        mentionInStatement: '700 N/m',
      },
      {
        label: 'Acortamiento Inicial',
        symbol: '\\Delta x',
        value: '0,1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Deformación inicial de 10 cm que define la energía elástica total (3,5 J).',
        mentionInStatement: '10 cm',
      },
    ],
    simulation: {
      type: 'compressed-spring-two-blocks-energy',
      m1Kg: 0.2,
      m2Kg: 0.5,
      kNm: 700,
      compressionM: 0.1,
    },
    strategy: {
      phenomenon: 'Expansión de resorte entre dos cuerpos libres desde el reposo (Resumen pp. 12 y 22): con $\\sum F_{\\text{ext},x} = 0$ se conserva $p_x = 0$ ($m_1 v_1 = m_2 v_2$), mientras la energía elástica inicial se reparte íntegramente como $E_{c1} + E_{c2} = E_{PE,0}$.',
      referenceSystem: 'Eje $x$ horizontal sin rozamiento con velocidades opuestas tras soltarse ambos bloques desde el reposo ($v_0 = 0$).',
      roadmap: 'Plantear $m_1 v_1 = m_2 v_2$ para relacionar $E_{c1}/E_{c2} = m_2/m_1$ → Sumar $E_{c1} + E_{c2} = 3{,}5\\text{ J}$ → Despejar ambas energías cinéticas.',
    },
    sections: [
      {
        letter: '',
        title: 'Conservación Simultánea de Cantidad de Movimiento y Energía Mecánica',
        questionPrompt: 'Calcular E_1 y E_2 una vez que los cuerpos se separan del resorte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Cantidad de Movimiento',
            explanation:
              'Sobre el plano horizontal liso no actúan fuerzas exteriores horizontales y el sistema parte del reposo ($p_{\\text{tot}} = 0$). Al perder contacto con el resorte, ambos cuerpos adquieren cantidades de movimiento opuestas de igual módulo $p$:',
            formulaKatex: 'm_1 v_1 - m_2 v_2 = 0 \\implies |p_1| = |p_2| = p',
            didacticNotes: [
              'Expresando la energía cinética como $E_c = \\frac{p^2}{2m}$, vemos que al tener igual $|p|$, la energía se reparte en proporción inversa a las masas.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Relación entre Energías Cinéticas y Energía Elástica Total',
            explanation:
              'Calculamos la energía elástica inicial almacenada en el resorte:',
            formulaKatex: 'E_{el} = \\frac{1}{2} k (\\Delta x)^2 = E_1 + E_2',
            substitutionKatex: 'E_{el} = \\frac{1}{2} (700\\text{ N/m})(0{,}10\\text{ m})^2 = 3{,}5\\text{ J}',
          },
          {
            stepNumber: 3,
            title: 'Cálculo de E₁ y E₂',
            explanation:
              'De $|p_1| = |p_2|$ obtenemos la razón $\\frac{E_1}{E_2} = \\frac{m_2}{m_1} = \\frac{0{,}5}{0{,}2} = 2{,}5 \\implies E_1 = 2{,}5\\, E_2$. Sustituimos en la suma total:',
            formulaKatex: '2{,}5\\, E_2 + E_2 = 3{,}5\\text{ J} \\implies 3{,}5\\, E_2 = 3{,}5\\text{ J}',
            resultKatex: 'E_2 = 1\\text{ J} \\quad ; \\quad E_1 = 2{,}5\\text{ J}',
            didacticNotes: [
              'El cuerpo más liviano ($200\\text{ g}$) se lleva la mayor parte de la energía ($2{,}5\\text{ J}$, con $v_1 = 5\\text{ m/s}$), mientras que el más pesado ($500\\text{ g}$) recibe $1\\text{ J}$ (con $v_2 = 2\\text{ m/s}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Reparto de Energía por Igualdad de Momento Lineal',
      formula: 'E_c = \\frac{p^2}{2m} \\;\\land\\; |p_1|=|p_2| \\implies \\frac{E_1}{E_2} = \\frac{m_2}{m_1}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Conservación de p y Energía Mecánica',
    },
    examTraps: [
      {
        title: 'Repartir los 3,5 J en Partes Iguales (1,75 J cada uno)',
        explanation:
          'Solo recibirían la misma energía si tuvieran la misma masa. Lo que es igual en módulo para ambos cuerpos es la cantidad de movimiento $p$ (y el impulso recibido), nunca la energía cinética cuando $m_1 \\ne m_2$.',
        mistakeType: 'Error de Reparto Equitativo de Energía',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra Física I',
      text: 'Recordá la fórmula Ec = p²/(2m): en toda explosión o expansión de resorte desde el reposo en dos fragmentos, el cuerpo más liviano siempre se queda con la mayor fracción de energía cinética.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-135',
        author: 'Bruno H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta conocer la longitud natural del resorte para resolver este problema?',
        votes: 14,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'No hace falta: la energía elástica depende únicamente de $k$ y del acortamiento $\\Delta x = 10\\text{ cm}$. Al recuperar su longitud natural, toda esa energía pasó a los bloques.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las energías cinéticas luego de perder contacto son E₁ = 2,5 J (200 g) y E₂ = 1 J (500 g).',
      katex: 'E_1 = 2{,}5\\text{ J} \\quad ; \\quad E_2 = 1\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 136: DOS MASAS FIJAS A UN RESORTE ESTIRADO (OSCILACIÓN LIBRE)
  // =========================================================================
  {
    id: 'dinamica-136',
    unitId: 'dinamica-punto',
    number: 136,
    title: 'Problema 136: Dinámica y Energía de Dos Masas Fijas a un Resorte Estirado',
    shortTitle: 'Dos masas fijas a resorte',
    shortSummary: 'Masas de 100 g y 400 g fijadas a un resorte (l0 = 20 cm, k = 1 N/cm) se sueltan desde 40 cm; hallar velocidades y aceleraciones al medir 30 cm.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 136 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Resorte', 'Cantidad de Movimiento', 'Energía Mecánica', 'Segunda Ley de Newton'],
    statement: `Un cuerpo de $100\\text{ g}$ se fija a uno de los extremos de un resorte (de masa despreciable) y otro de $400\\text{ g}$ al otro extremo . El resorte sin deformar tiene $20\\text{ cm}$ de longitud. La constante elástica del resorte es de $1\\text{ N/cm}$. Se toman los dos cuerpos y se separan hasta que la longitud del resorte sea $40\\text{ cm}$ y se liberan. Hallar las velocidades y aceleraciones de cada cuerpo cuando la longitud del resorte es de $30\\text{ cm}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1',
        symbol: 'm_1',
        value: '0,1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cuerpo de 100 g unido a un extremo del resorte.',
        mentionInStatement: '100 g',
      },
      {
        label: 'Masa del Cuerpo 2',
        symbol: 'm_2',
        value: '0,4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cuerpo de 400 g unido al extremo opuesto del resorte.',
        mentionInStatement: '400 g',
      },
      {
        label: 'Constante Elástica',
        symbol: 'k',
        value: '100',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Conversión de 1 N/cm a unidades del SI (100 N/m).',
        mentionInStatement: '1 N/cm',
      },
      {
        label: 'Longitud Natural y Estiramiento Inicial',
        symbol: 'l_0 ; l_i',
        value: '20 cm ; 40 cm',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Elongación inicial Δx_i = 40 - 20 = 20 cm = 0,20 m.',
        mentionInStatement: '20 cm ... 40 cm',
      },
      {
        label: 'Longitud en el Instante Pedido',
        symbol: 'l',
        value: '30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Elongación residual Δx = 30 - 20 = 10 cm = 0,10 m en el instante evaluado.',
        mentionInStatement: '30 cm',
      },
    ],
    simulation: {
      type: 'stretched-spring-two-blocks-oscillation',
      m1Kg: 0.1,
      m2Kg: 0.4,
      kNm: 100,
      naturalLengthM: 0.2,
      initialLengthM: 0.4,
      evalLengthM: 0.3,
    },
    strategy: {
      phenomenon: 'Oscilación acoplada de dos masas unidas por un resorte sin fuerzas externas (Resumen pp. 8, 12 y 22): al liberarse del reposo $m_1 v_1 = m_2 v_2$ en todo instante, la energía mecánica se conserva con energía elástica residual en $l = 30\\text{ cm}$, y $a_i = F_{el}/m_i$.',
      referenceSystem: 'Eje horizontal $x$ sin rozamiento, deformaciones medidas respecto a $l_0 = 20\\text{ cm}$ ($\\Delta x_i = 0{,}20\\text{ m}$, $\\Delta x = 0{,}10\\text{ m}$) y $k = 100\\text{ N/m}$.',
      roadmap: 'Calcular $F_{el} = k\\Delta x$ y $a_1, a_2$ → Relacionar $v_1 = 4 v_2$ por $p_x = 0$ → Despejar $v_1, v_2$ desde $\\Delta E_m = 0$.',
    },
    sections: [
      {
        letter: '',
        title: 'Velocidades y Aceleraciones al Pasar por L = 30 cm',
        questionPrompt: 'Calcular v₁, v₂, a₁ y a₂ cuando la longitud del resorte es 30 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerza Elástica y Aceleraciones Instantáneas en L = 30 cm',
            explanation:
              'Cuando el resorte mide $30\\text{ cm}$, su estiramiento respecto a $l_0 = 20\\text{ cm}$ es $\\Delta x = 0{,}30 - 0{,}20 = 0{,}10\\text{ m}$. Con $k = 1\\text{ N/cm} = 100\\text{ N/m}$, la fuerza elástica que tira hacia adentro sobre cada extremo es $F_{el} = k \\Delta x = 10\\text{ N}$. Aplicamos la Segunda Ley de Newton a cada masa:',
            formulaKatex: 'a_1 = \\frac{F_{el}}{m_1} \\quad ; \\quad a_2 = \\frac{F_{el}}{m_2}',
            substitutionKatex: 'a_1 = \\frac{10\\text{ N}}{0{,}1\\text{ kg}} \\quad ; \\quad a_2 = \\frac{10\\text{ N}}{0{,}4\\text{ kg}}',
            resultKatex: 'a_1 = 100\\text{ m/s}^2 \\quad ; \\quad a_2 = 25\\text{ m/s}^2',
            didacticNotes: [
              'Ambas aceleraciones apuntan en sentidos opuestos hacia el centro de masa del sistema.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Relación de Velocidades por Conservación de Cantidad de Movimiento',
            explanation:
              'Al partir del reposo sin fuerzas exteriores horizontales ($p_{\\text{tot}} = 0$), en todo instante se cumple $m_1 v_1 = m_2 v_2$:',
            formulaKatex: '0{,}1\\, v_1 = 0{,}4\\, v_2 \\implies v_1 = 4\\, v_2',
          },
          {
            stepNumber: 3,
            title: 'Cálculo de Velocidades por Conservación de la Energía Mecánica',
            explanation:
              'Como todavía queda energía elástica almacenada en $\\Delta x = 0{,}10\\text{ m}$, planteamos la conservación entre la liberación ($\\Delta x_i = 0{,}20\\text{ m}$) y el instante $l = 30\\text{ cm}$:',
            formulaKatex: '\\frac{1}{2} k \\Delta x_i^2 = \\frac{1}{2} k \\Delta x^2 + \\frac{1}{2} m_1 v_1^2 + \\frac{1}{2} m_2 v_2^2',
            substitutionKatex: '\\frac{1}{2}(100)(0{,}2^2 - 0{,}1^2) = \\frac{1}{2}(0{,}1)(4 v_2)^2 + \\frac{1}{2}(0{,}4) v_2^2 \\implies 1{,}5\\text{ J} = 1{,}0\\, v_2^2',
            resultKatex: 'v_2 = \\sqrt{1{,}5} \\approx 1{,}225\\text{ m/s} \\quad ; \\quad v_1 = 4\\, v_2 \\approx 4{,}9\\text{ m/s}',
            didacticNotes: [
              'El valor exacto para $v_2$ es $\\sqrt{1{,}5} = 1{,}2247\\text{ m/s} \\approx 1{,}225\\text{ m/s}$ (la guía trunca a $1{,}224\\text{ m/s}$) y $v_1 = 4{,}899 \\approx 4{,}9\\text{ m/s}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Oscilador Acoplado de Dos Masas Sin Fuerzas Externas',
      formula: 'm_1 v_1 = m_2 v_2 \\quad ; \\quad \\frac{1}{2} k (\\Delta x_i^2 - \\Delta x^2) = \\frac{1}{2} m_1 v_1^2 + \\frac{1}{2} m_2 v_2^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas Conservativos de Partículas',
    },
    examTraps: [
      {
        title: 'Usar Δx = 30 cm en Lugar de la Deformación (30 - 20 = 10 cm)',
        explanation:
          'La longitud de $30\\text{ cm}$ es la longitud total del resorte; su estiramiento respecto de la longitud natural ($20\\text{ cm}$) es $\\Delta x = 10\\text{ cm} = 0{,}10\\text{ m}$ (y al principio era $40 - 20 = 20\\text{ cm}$).',
        mistakeType: 'Confusión entre Longitud Total y Elongación',
      },
      {
        title: 'Olvidar que Aún Queda Energía Elástica en L = 30 cm',
        explanation:
          'Al no estar en la longitud natural ($20\\text{ cm}$), el resorte conserva $\\frac{1}{2}(100)(0{,}1)^2 = 0{,}5\\text{ J}$ de energía potencial elástica; solo $1{,}5\\text{ J}$ (de los $2{,}0\\text{ J}$ iniciales) se transformaron en energía cinética.',
        mistakeType: 'Omisión de Energía Potencial Residual',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Convertí siempre k de N/cm a N/m (1 N/cm = 100 N/m) y todas las longitudes a metros antes de operar con joules y m/s².',
    },
    qaDiscussion: [
      {
        id: 'qa-din-136',
        author: 'Santiago V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Las aceleraciones a₁ y a₂ son constantes mientras el resorte se encoge?',
        votes: 23,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, son variables porque $F_{el} = k \\Delta x$ disminuye a medida que el resorte se acerca a $20\\text{ cm}$. Los valores $100\\text{ m/s}^2$ y $25\\text{ m/s}^2$ son las aceleraciones instantáneas justo cuando mide $30\\text{ cm}$, por eso las velocidades deben hallarse por energía, no por MRUV.',
            votes: 34,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Cuando L = 30 cm: v₁ = 4,9 m/s, v₂ = 1,225 m/s (guía: 1,224 m/s), a₁ = 100 m/s² y a₂ = 25 m/s².',
      katex: 'v_1 = 4{,}9\\text{ m/s},\\; v_2 = 1{,}225\\text{ m/s},\\; a_1 = 100\\text{ m/s}^2,\\; a_2 = 25\\text{ m/s}^2',
    },
    examFrequency: '90% Muy Alta (Clásico de Segundo Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];

