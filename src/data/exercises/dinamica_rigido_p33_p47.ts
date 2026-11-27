import { Exercise } from '@/types/exercise';

export const DINAMICA_RIGIDO_P33_P47: Exercise[] = [
  // =========================================================================
  // PROBLEMA 33: ENERGÍA CINÉTICA DE ROTACIÓN DE LA TIERRA
  // =========================================================================
  {
    id: 'dinamica-rigido-33',
    unitId: 'dinamica-rigido-2',
    number: 33,
    title: 'Problema 33: Energía Cinética de Rotación Terrestre',
    shortTitle: 'Energía rotacional de la Tierra',
    shortSummary: 'Modelando la Tierra como esfera uniforme de masa 5,98×10²⁴ kg y radio 6,4×10⁶ m, hallar su energía cinética de rotación.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 33 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Energía Rotacional', 'Momento de Inercia', 'Esfera Homogénea', 'Cuerpo Rígido'],
    statement: `Considerando a la Tierra como una esfera uniforme ($I_{\\text{CM}} = \\frac{2}{5}MR^2$) de masa $M = 5{,}98 \\cdot 10^{24}\\text{ kg}$ y radio $R = 6{,}4 \\cdot 10^{6}\\text{ m}$ que gira alrededor de su eje polar con período $T = 86400\\text{ s}$, determinar su energía cinética de rotación.`,
    initialData: [
      {
        label: 'Masa de la Tierra',
        symbol: 'M',
        value: '5,98 × 10²⁴',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Determina directamente la inercia rotacional junto al cuadrado del radio medio terrestre.',
        mentionInStatement: '5{,}98 \\cdot 10^{24}\\text{ kg}',
      },
      {
        label: 'Radio terrestre',
        symbol: 'R',
        value: '6,4 × 10⁶',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de la esfera uniforme necesario para calcular I = (2/5) M R².',
        mentionInStatement: '6{,}4 \\cdot 10^{6}\\text{ m}',
      },
      {
        label: 'Período de rotación',
        symbol: 'T',
        value: '86400',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Un día solar equivale a 24 h = 86400 s y fija la velocidad angular ω = 2π / T.',
        mentionInStatement: '86400\\text{ s}',
      },
    ],
    simulation: {
      type: 'earth-rotation-kinetic-energy',
      massKg: 5.98e24,
      radiusM: 6.4e6,
      periodS: 86400,
    },
    glossary: [
      {
        symbol: 'I_{\\text{CM}}',
        name: 'Momento de inercia esférico',
        description: 'Resistencia de la esfera homogénea a modificar su rotación respecto de un diámetro.',
        value: '9,80 × 10³⁷ kg·m²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega',
        name: 'Velocidad angular terrestre',
        description: 'Rapidez angular de giro alrededor del eje polar.',
        value: '7,27 × 10⁻⁵ s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E_{c,\\text{rot}}',
        name: 'Energía cinética rotacional',
        description: 'Energía almacenada en el movimiento de rotación puro alrededor del eje propio.',
        value: '2,59 × 10²⁹ J',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Rotación pura alrededor de eje fijo ($\\vec{v}_{\\text{CM}} = \\vec{0}$): toda la energía cinética es rotacional $E_{c,\\text{rot}} = \\frac{1}{2} I_{\\text{CM}} \\omega^2$ (Resumen pág. 31) con esfera maciza $I_{\\text{CM}} = \\frac{2}{5}MR^2$ (pág. 29).',
      referenceSystem: 'Eje polar fijo pasando por el centro de masa terrestre; unidades del SI ($\\text{kg}$, $\\text{m}$, $\\text{s}$).',
      roadmap: 'Calcular $I_{\\text{CM}} = \\frac{2}{5}MR^2$ $\\rightarrow$ hallar $\\omega = 2\\pi/T$ $\\rightarrow$ evaluar $E_{c,\\text{rot}} = \\frac{1}{2}I_{\\text{CM}}\\omega^2$.',
    },
    sections: [
      {
        letter: '',
        title: 'Momento de Inercia, Velocidad Angular y Energía Cinética de Rotación',
        questionPrompt: 'Calcular la energía cinética rotacional E_{c,rot} de la Tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del Momento de Inercia de la Esfera Uniforme',
            explanation:
              'Para una esfera maciza homogénea respecto de un eje que pasa por su centro de masa se aplica $I_{\\text{CM}} = \\frac{2}{5}MR^2$:',
            formulaKatex: 'I_{\\text{CM}} = \\frac{2}{5} M R^2',
            substitutionKatex: 'I_{\\text{CM}} = \\frac{2}{5} \\cdot (5{,}98 \\cdot 10^{24}\\text{ kg}) \\cdot (6{,}4 \\cdot 10^{6}\\text{ m})^2',
            resultKatex: 'I_{\\text{CM}} \\approx 9{,}7976 \\cdot 10^{37}\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Velocidad Angular de Rotación',
            explanation:
              'El cuerpo rígido completa una vuelta ($2\\pi\\text{ rad}$) en $T = 86400\\text{ s}$:',
            formulaKatex: '\\omega = \\frac{2\\pi}{T}',
            substitutionKatex: '\\omega = \\frac{2\\pi}{86400\\text{ s}}',
            resultKatex: '\\omega \\approx 7{,}2722 \\cdot 10^{-5}\\text{ s}^{-1}',
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Energía Cinética de Rotación',
            explanation:
              'Aplicando la expresión canónica de energía cinética rotacional $E_{c,\\text{rot}} = \\frac{1}{2} I_{\\text{CM}} \\omega^2$:',
            formulaKatex: 'E_{c,\\text{rot}} = \\frac{1}{2} I_{\\text{CM}} \\omega^2',
            substitutionKatex: 'E_{c,\\text{rot}} = \\frac{1}{2} (9{,}7976 \\cdot 10^{37}\\text{ kg}\\cdot\\text{m}^2)(7{,}2722 \\cdot 10^{-5}\\text{ s}^{-1})^2',
            resultKatex: 'E_{c,\\text{rot}} \\approx 2{,}59 \\cdot 10^{29}\\text{ J}',
            keyTakeaway: 'El centro de masa permanece fijo en el marco geocéntrico (v_CM = 0), por lo que toda la energía cinética es puramente rotacional.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Energía Cinética de Rotación Pura',
      formula: 'E_{c,\\text{rot}} = \\frac{1}{2} I_{\\text{CM}} \\omega^2 \\quad ; \\quad I_{\\text{esfera}} = \\frac{2}{5} M R^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Energía cinética del rígido en rotación pura (p. 31)',
    },
    examTraps: [
      {
        title: 'Usar el momento de inercia de un disco o cilindro (1/2 M R²) en lugar de una esfera (2/5 M R²)',
        explanation:
          'Confundir el factor geométrico $2/5$ con $1/2$ sobrestima la energía cinética en un $25\\%$ ($3{,}24 \\cdot 10^{29}\\text{ J}$).',
        mistakeType: 'Factor Geométrico Incorrecto',
      },
      {
        title: 'Omitir el cuadrado en el radio R o en la velocidad angular ω',
        explanation:
          'Trabajar con exponentes del orden de $10^{24}$ y $10^6$ exige elevar correctamente $(6{,}4\\cdot 10^6)^2 = 4{,}096\\cdot 10^{13}\\text{ m}^2$.',
        mistakeType: 'Error de Potencia Científica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Separen las mantisas de las potencias de diez al operar con datos astronómicos para controlar rápidamente el orden de magnitud ($10^{29}\\text{ J}$).',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-33',
        author: 'Lucía V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta incluir la energía de traslación alrededor del Sol?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Gabriel Torres',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No. El enunciado solicita exclusivamente la energía cinética de rotación propia alrededor de su eje (período $T = 86400\\text{ s}$).',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$E_{c,\\text{rot}} = 2{,}59 \\cdot 10^{29}\\text{ J}$',
      katex: 'E_{c,\\text{rot}} = 2{,}59 \\cdot 10^{29}\\text{ J}',
    },
    examFrequency: '65% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 34: ARO RODANDO COLINA ABAJO VS PARTÍCULA SIN ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-rigido-34',
    unitId: 'dinamica-rigido-2',
    number: 34,
    title: 'Problema 34: Aro Rodando sin Deslizar frente a Partícula Lisa',
    shortTitle: 'Aro en colina vs partícula lisa',
    shortSummary: 'Un aro parte del reposo por una colina y alcanza 8 m/s en la base; hallar la altura h y comparar con una partícula sin roce.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 34 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Conservación de la Energía', 'Rodadura Pura', 'Aro', 'Cuerpo Rígido'],
    statement: `Un aro de masa $m$ y radio $R$ ($I_{\\text{CM}} = mR^2$) rueda sin deslizar colina abajo partiendo del reposo, y llega a la base con una velocidad de $8\\text{ m/s}$. Determinar la altura $h$ de la colina, calcular la velocidad $v_p$ que alcanzaría una partícula que desliza sin rozamiento desde la misma altura y comparar ambos resultados.`,
    initialData: [
      {
        label: 'Rapidez final del aro',
        symbol: 'v',
        value: '8',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad del centro de masa del aro en la base de la colina bajo condición de rodadura pura.',
        mentionInStatement: '8\\text{ m/s}',
      },
      {
        label: 'Momento de inercia del aro',
        symbol: 'I_{\\text{CM}}',
        value: 'mR²',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Toda la masa del aro dista R del eje, lo que iguala la energía rotacional con la traslacional.',
        mentionInStatement: 'mR^2',
      },
      {
        label: 'Aceleración gravitatoria',
        symbol: '|g|',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico adoptado por la guía oficial UTN FRBA para problemas de dinámica.',
      },
    ],
    simulation: {
      type: 'hoop-vs-particle-hill',
      vBottomMs: 8,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura de la colina',
        description: 'Desnivel vertical recorrido por el centro de masa del aro desde el reposo.',
        value: '6,4 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_p',
        name: 'Rapidez de la partícula sin roce',
        description: 'Velocidad final cuando toda la energía potencial se convierte en traslación.',
        value: '11,3 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'En rodadura pura el rozamiento estático no realiza trabajo ($L_{f_r} = 0$, Resumen pág. 30), por lo que $E_{m,f} = E_{m,0}$: el aro reparte $E_{PG}$ mitad en traslación y mitad en rotación, mientras la partícula lisa la transforma íntegra en traslación.',
      referenceSystem: 'Nivel de referencia gravitatoria $h = 0$ en la base de la colina; eje vertical positivo hacia arriba y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Plantear $E_c = \\frac{1}{2}mv^2 + \\frac{1}{2}I_{\\text{CM}}\\omega^2 = mv^2$ para despejar $h$ $\\rightarrow$ igualar $mgh = \\frac{1}{2}mv_p^2$ $\\rightarrow$ comparar $v_p = \\sqrt{2}\\,v$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Altura de la Colina mediante Conservación de la Energía en Rodadura',
        questionPrompt: 'Calcular la altura h desde la que parte el aro.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo Nulo del Rozamiento Estático y Energía Cinética Total del Aro',
            explanation:
              'En rodadura pura el punto de contacto es el CIR ($v_{\\text{CIR}} = 0$), por lo que la fuerza de rozamiento estático no realiza trabajo ($L_{f_r} = 0$) y la energía mecánica se conserva. Como $\\omega = v/R$ e $I_{\\text{CM}} = mR^2$:',
            formulaKatex: 'E_c = \\frac{1}{2} m v^2 + \\frac{1}{2} I_{\\text{CM}} \\omega^2 = \\frac{1}{2} m v^2 + \\frac{1}{2} (mR^2)\\left(\\frac{v}{R}\\right)^2 = m v^2',
            resultKatex: 'E_c = m v^2',
          },
          {
            stepNumber: 2,
            title: 'Despeje de la Altura h',
            explanation:
              'Igualando la energía potencial gravitatoria inicial con la energía cinética total en la base ($|g| = 10\\text{ m/s}^2$):',
            formulaKatex: 'm g h = m v^2 \\implies h = \\frac{v^2}{g}',
            substitutionKatex: 'h = \\frac{(8\\text{ m/s})^2}{10\\text{ m/s}^2}',
            resultKatex: 'h = 6{,}4\\text{ m}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad de la Partícula Lisa y Comparación Energética',
        questionPrompt: 'Determinar v_p y compararla con la velocidad v del aro.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de v_p para una Partícula sin Rozamiento',
            explanation:
              'Para la partícula que desliza sin roce toda la energía potencial gravitatoria se transforma en energía cinética de traslación:',
            formulaKatex: 'm g h = \\frac{1}{2} m v_p^2 \\implies v_p = \\sqrt{2 g h}',
            substitutionKatex: 'v_p = \\sqrt{2 \\cdot 10\\text{ m/s}^2 \\cdot 6{,}4\\text{ m}} = \\sqrt{128}\\text{ m/s}',
            resultKatex: 'v_p \\approx 11{,}3\\text{ m/s} \\quad (11{,}31\\text{ m/s})',
          },
          {
            stepNumber: 2,
            title: 'Comparación Física entre Ambos Móviles',
            explanation:
              'Relacionando ambas rapideces vemos que la partícula llega con rapidez $\\sqrt{2}$ veces mayor ($v_p = \\sqrt{2}\\,v \\approx 1{,}414\\,v$), porque el aro reparte la energía disponible mitad en traslación y mitad en rotación:',
            formulaKatex: '\\frac{E_{c,\\text{tras}}}{E_M} = \\frac{1}{2} \\quad ; \\quad \\frac{E_{c,\\text{rot}}}{E_M} = \\frac{1}{2} \\implies v_p = \\sqrt{2}\\,v > v',
            resultKatex: 'v_p = 11{,}3\\text{ m/s} > v = 8\\text{ m/s}',
            keyTakeaway: 'Cualquier cuerpo que rueda sin resbalar llega abajo más lento que una partícula lisa porque parte de ΔE_{PG} debe destinarse a E_{c,rot}.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de la Energía Mecánica en Rodadura Pura',
      formula: 'L_{\\text{FNC}} = \\Delta E_M = 0 \\quad ; \\quad E_c = \\frac{1}{2} m v_{\\text{CM}}^2 + \\frac{1}{2} I_{\\text{CM}} \\omega^2 = \\frac{1}{2} I_{\\text{CIR}} \\omega^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Rodadura pura sin trabajo de fricción (pp. 30–31)',
    },
    examTraps: [
      {
        title: 'Olvidar el término de energía cinética rotacional en el aro',
        explanation:
          'Si se plantea $mgh = \\frac{1}{2}mv^2$, se obtiene erróneamente $h = 3{,}2\\text{ m}$ (la mitad de la altura real).',
        mistakeType: 'Omisión de Energía Rotacional',
      },
      {
        title: 'Suponer que el rozamiento estático disipa energía mecánica',
        explanation:
          'Aunque actúa $f_r$ para generar la rotación, el punto de contacto tiene velocidad nula instantánea y $L_{f_r} = 0$.',
        mistakeType: 'Error Conceptual de Rodadura',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pueden plantear directamente $E_c = \\frac{1}{2} I_{\\text{CIR}} \\omega^2$ tomando $I_{\\text{CIR}} = I_{\\text{CM}} + mR^2 = 2mR^2$, lo que simplifica el álgebra en un solo paso.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-34',
        author: 'Tomás E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿El resultado cambia si el aro tiene mayor masa o mayor radio?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Sofía Benítez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No. Tanto $m$ como $R$ se cancelan en la ecuación de conservación de energía; solo importa la forma geométrica ($I_{\\text{CM}}/(mR^2) = 1$).',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$h = 6{,}4\\text{ m}$ ; $v_p = 11{,}3\\text{ m/s}$ ($v_p = \\sqrt{2}\\,v > v$)',
      katex: 'h = 6{,}4\\text{ m} \\quad ; \\quad v_p = 11{,}3\\text{ m/s} \\quad (v_p = \\sqrt{2}\\,v)',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 35: VOLANTE ACCIONADO POR FUERZA CONSTANTE VS MASA COLGANTE
  // =========================================================================
  {
    id: 'dinamica-rigido-35',
    unitId: 'dinamica-rigido-2',
    number: 35,
    title: 'Problema 35: Volante con Fuerza Constante vs Masa Colgante',
    shortTitle: 'Volante: fuerza Q vs masa colgante',
    shortSummary: 'Un volante de 4 kg y radio 0,1 m gira 1 vuelta por una fuerza Q = 2 N o por un cuerpo de peso 2 N; hallar trabajos y velocidades angulares.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 35 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Trabajo y Energía', 'Volante', 'Tensión de Cuerda', 'Cuerpo Rígido'],
    statement: `Un volante de masa $M = 4\\text{ kg}$ y radio $r = 0{,}1\\text{ m}$ ($I = \\frac{1}{2}Mr^2$), inicialmente en reposo, posee una cuerda arrollada en su periferia y da una vuelta completa bajo la acción de: a) una fuerza constante $Q = 2\\text{ N}$ aplicada al extremo de la cuerda; b) un cuerpo de peso $P = 2\\text{ N}$ colgado del extremo de la cuerda.
a) Calcular el trabajo realizado por la cuerda sobre el volante en el caso a).
b) Calcular el trabajo realizado por la cuerda sobre el volante en el caso b).
c) Determinar la velocidad angular adquirida por el volante en ambos casos.`,
    initialData: [
      {
        label: 'Masa del volante',
        symbol: 'M',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Permite calcular el momento de inercia del disco volante I = (1/2) M r² = 0,02 kg·m².',
        mentionInStatement: '4\\text{ kg}',
      },
      {
        label: 'Radio del volante',
        symbol: 'r',
        value: '0,1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Fija la longitud de cuerda desenrollada en una vuelta completa: s = 2π r ≈ 0,628 m.',
        mentionInStatement: '0{,}1\\text{ m}',
      },
      {
        label: 'Fuerza aplicada / Peso colgante',
        symbol: 'Q = P',
        value: '2',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'En a) la tensión iguala a Q = 2 N; en b) el bloque acelera hacia abajo y T < P.',
        mentionInStatement: '2\\text{ N}',
      },
    ],
    simulation: {
      type: 'flywheel-force-vs-hanging-mass',
      flywheelMassKg: 4,
      radiusM: 0.1,
      forceN: 2,
      turns: 1,
    },
    glossary: [
      {
        symbol: 'I',
        name: 'Momento de inercia del volante',
        description: 'Inercia rotacional del disco respecto de su eje fijo.',
        value: '0,02 kg·m²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_a',
        name: 'Trabajo en el caso a)',
        description: 'Trabajo ejercido por la tensión constante Q = 2 N a lo largo de 2π r.',
        value: '1,256 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_b',
        name: 'Trabajo en el caso b)',
        description: 'Trabajo de la tensión dinámica T ≈ 1,818 N (guía: 1,13 J usando T ≈ 1,8 N; exacto: 1,142 J).',
        value: '1,13 J (exacto 1,142 J)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega_a,\\; \\omega_b',
        name: 'Velocidades angulares finales',
        description: 'Rapideces angulares tras completar 1 revolución en cada situación.',
        value: '11,2 s⁻¹ ; 10,69 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Teorema del trabajo y energía cinética en rotación $L_{\\text{ext}} = \\Delta E_c$: en a) la cuerda transmite directamente $T_a = Q = 2\\text{ N}$; en b) la masa colgante acelera hacia abajo, por lo que $T_b < P$ y se halla con las cardinales antes de calcular el trabajo.',
      referenceSystem: 'Sentido positivo de giro acompañando el desenrollado de la cuerda ($s = 2\\pi r$); eje vertical positivo hacia abajo para la masa colgante en b) con $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'En a) calcular $L_a = Q\\cdot 2\\pi r$ $\\rightarrow$ en b) resolver $P - T_b = ma$ y $T_b r = I\\gamma$ para hallar $L_b = T_b\\cdot 2\\pi r$ $\\rightarrow$ en c) despejar $\\omega = \\sqrt{2L/I}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo de la Cuerda con Fuerza Constante Q = 2 N',
        questionPrompt: 'Calcular el trabajo L_a sobre el volante tras una vuelta completa.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desplazamiento Tangencial de la Cuerda y Trabajo L_a',
            explanation:
              'En una vuelta completa ($\\Delta\\theta = 2\\pi\\text{ rad}$), la cuerda se desenrolla una longitud $s = 2\\pi r \\approx 2 \\cdot 3{,}14 \\cdot 0{,}1\\text{ m} = 0{,}628\\text{ m}$. Al no haber masa colgada, la tensión en la cuerda vale $T_a = Q = 2\\text{ N}$:',
            formulaKatex: 'L_a = Q \\cdot s = Q \\cdot (2\\pi r)',
            substitutionKatex: 'L_a = 2\\text{ N} \\cdot 0{,}628\\text{ m}',
            resultKatex: 'L_a = 1{,}256\\text{ J}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Trabajo de la Cuerda cuando Cuelga un Cuerpo de Peso P = 2 N',
        questionPrompt: 'Calcular el trabajo L_b realizado por la cuerda sobre el volante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Tensión Dinámica de la Cuerda con Masa Colgante',
            explanation:
              'Un cuerpo de peso $P = 2\\text{ N}$ tiene masa $m = P/|g| = 2/10 = 0{,}2\\text{ kg}$. Como el bloque desciende acelerado ($a = \\gamma r$), la tensión $T_b$ es menor que el peso. Aplicando dinámica al bloque y al volante ($I = \\frac{1}{2}Mr^2 = 0{,}02\\text{ kg}\\cdot\\text{m}^2$):',
            formulaKatex: 'P - T_b = m a \\quad ; \\quad T_b r = I \\gamma = \\frac{1}{2} M r^2 \\left(\\frac{a}{r}\\right) \\implies T_b = \\frac{1}{2} M a',
            substitutionKatex: '2\\text{ N} - 2a = 0{,}2 a \\implies a = \\frac{2}{2{,}2} = \\frac{10}{11}\\text{ m/s}^2 \\implies T_b = 2 \\cdot \\frac{10}{11}\\text{ N}',
            resultKatex: 'T_b = \\frac{20}{11}\\text{ N} \\approx 1{,}818\\text{ N}',
          },
          {
            stepNumber: 2,
            title: 'Trabajo de la Tensión T_b en Una Vuelta',
            explanation:
              'El trabajo sobre el volante es $L_b = T_b \\cdot s$. También puede verificarse por energía: $P s = \\frac{1}{2}I\\omega_b^2 + \\frac{1}{2}mv_b^2$:',
            formulaKatex: 'L_b = T_b \\cdot (2\\pi r)',
            substitutionKatex: 'L_b = 1{,}818\\text{ N} \\cdot 0{,}6283\\text{ m} \\approx 1{,}142\\text{ J} \\quad (\\text{con } T_b \\approx 1{,}8\\text{ N}:\\; 1{,}8 \\cdot 0{,}628 = 1{,}13\\text{ J})',
            resultKatex: 'L_b = 1{,}13\\text{ J} \\;\\; (\\text{valor analítico exacto: } 1{,}142\\text{ J})',
            didacticNotes: [
              'La guía oficial redondea $T_b \\approx 1{,}8\\text{ N}$ y reporta $L_b = 1{,}13\\text{ J}$. El valor analítico sin redondeo intermedio es $1{,}142\\text{ J}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Velocidades Angulares Adquiridas en Ambos Casos',
        questionPrompt: 'Hallar ω_a y ω_b aplicando el teorema trabajo-energía cinética.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de L = ΔE_{c,rot} para Ambos Casos',
            explanation:
              'Partiendo del reposo ($\\omega_0 = 0$) y con $I = \\frac{1}{2}(4)(0{,}1)^2 = 0{,}02\\text{ kg}\\cdot\\text{m}^2$, despejamos $\\omega = \\sqrt{2L/I}$:',
            formulaKatex: 'L = \\frac{1}{2} I \\omega^2 \\implies \\omega = \\sqrt{\\frac{2 L}{I}}',
            substitutionKatex: '\\omega_a = \\sqrt{\\frac{2 \\cdot 1{,}256\\text{ J}}{0{,}02\\text{ kg}\\cdot\\text{m}^2}} = \\sqrt{125{,}6} \\quad ; \\quad \\omega_b = \\sqrt{\\frac{2 \\cdot 1{,}1424\\text{ J}}{0{,}02\\text{ kg}\\cdot\\text{m}^2}} = \\sqrt{114{,}24}',
            resultKatex: '\\omega_a = 11{,}2\\text{ s}^{-1} \\quad ; \\quad \\omega_b = 10{,}69\\text{ s}^{-1}',
            didacticNotes: [
              'Nótese que usando el valor analítico $L_b = 1{,}1424\\text{ J}$ se obtiene exactamente $\\omega_b = 10{,}69\\text{ s}^{-1}$ (idéntico al publicado en la guía), mientras que usando $1{,}13\\text{ J}$ daría $10{,}63\\text{ s}^{-1}$.',
            ],
            keyTakeaway: 'Una masa colgante de peso P aporta menos energía al volante que una fuerza constante Q = P porque parte de la energía potencial gravitatoria queda como energía cinética de la masa que desciende.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema del Trabajo y Energía Cinética Rotacional',
      formula: 'L_{\\text{ext}} = \\Delta E_c = \\frac{1}{2} I (\\omega_f^2 - \\omega_0^2) \\quad ; \\quad L = T \\cdot r\\,\\Delta\\theta',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Trabajo en rotación y dinámica acoplada (pp. 29–31)',
    },
    examTraps: [
      {
        title: 'Suponer que en el caso b) la tensión de la cuerda vale P = 2 N',
        explanation:
          'Si la masa acelera hacia abajo, necesariamente $P - T = m a > 0 \\implies T < 2\\text{ N}$. Igualar $T = P$ arroja los mismos valores que el inciso a).',
        mistakeType: 'Confusión Peso vs Tensión Dinámica',
      },
      {
        title: 'No incluir la energía cinética de la masa colgante al plantear energía en b)',
        explanation:
          'Si se resuelve por conservación energética $P s = \\frac{1}{2}I\\omega_b^2 + \\frac{1}{2}m(\\omega_b r)^2$, es indispensable sumar $\\frac{1}{2}mv^2$.',
        mistakeType: 'Balance Energético Incompleto',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para comprobar $\\omega_b$ sin depender de redondeos de $T_b$, planteen directamente $P s = \\frac{1}{2}(I + m r^2)\\omega_b^2$ y luego calculen $L_b = \\frac{1}{2}I\\omega_b^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-35',
        author: 'Federico M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué en la respuesta dice 1,13 J pero luego ω_b = 10,69 s⁻¹?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En el inciso b) redondearon $T_b = 20/11\\text{ N}$ a $1{,}8\\text{ N}$ ($1{,}8 \\cdot 0{,}628 = 1{,}13\\text{ J}$), mientras que en el inciso c) calcularon $\\omega_b$ desde la ecuación energética completa sin redondear ($1{,}142\\text{ J}$), obteniendo $10{,}69\\text{ s}^{-1}$.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $L_a = 1{,}256\\text{ J}$ ; b) $L_b = 1{,}13\\text{ J}$ (exacto $1{,}142\\text{ J}$) ; c) $\\omega_a = 11{,}2\\text{ s}^{-1}$, $\\omega_b = 10{,}69\\text{ s}^{-1}$',
      katex: 'a)\\; L_a = 1{,}256\\text{ J} \\quad ; \\quad b)\\; L_b = 1{,}13\\text{ J} \\; (1{,}142\\text{ J}) \\quad ; \\quad c)\\; \\omega_a = 11{,}2\\text{ s}^{-1},\\; \\omega_b = 10{,}69\\text{ s}^{-1}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 36: ESFERA SUBIENDO PLANO INCLINADO RODANDO SIN RESBALAR
  // =========================================================================
  {
    id: 'dinamica-rigido-36',
    unitId: 'dinamica-rigido-2',
    number: 36,
    title: 'Problema 36: Esfera Rodando Plano Arriba por Inclinación de 30°',
    shortTitle: 'Esfera subiendo plano inclinado 30°',
    shortSummary: 'Una esfera homogénea sube rodando sin resbalar un plano de 30° pasando con 10 m/s; calcular la distancia l y el tiempo de regreso.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 36 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Plano Inclinado', 'Rodadura Pura', 'Esfera Homogénea', 'Cuerpo Rígido'],
    statement: `Una esfera homogénea ($I_{\\text{CM}} = \\frac{2}{5}mr^2$) asciende rodando sin resbalar por un plano inclinado $30^\\circ$ respecto de la horizontal. Si en cierto instante pasa por un punto con rapidez $v_0 = 10\\text{ m/s}$, determinar:
a) La distancia $l$ que recorre a lo largo del plano hasta detenerse.
b) El tiempo que tarda en volver al punto de partida.`,
    initialData: [
      {
        label: 'Ángulo del plano inclinado',
        symbol: '\\alpha',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Fija la componente paralela del peso (sen 30° = 0,5) que frena al centro de masa.',
        mentionInStatement: '30^\\circ',
      },
      {
        label: 'Rapidez inicial del CM',
        symbol: 'v_0',
        value: '10',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Condición inicial en el punto de partida sobre el plano.',
        mentionInStatement: '10\\text{ m/s}',
      },
      {
        label: 'Inercia de esfera maciza',
        symbol: 'I_{\\text{CM}}',
        value: '(2/5) mr²',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Aporta una energía rotacional de (1/5) m v² en rodadura pura, llevando E_c total a (7/10) m v².',
        mentionInStatement: '\\frac{2}{5}mr^2',
      },
    ],
    simulation: {
      type: 'sphere-up-incline-energy',
      angleDeg: 30,
      v0Ms: 10,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: 'l',
        name: 'Distancia máxima sobre el plano',
        description: 'Recorrido del centro de masa desde v₀ hasta v = 0.',
        value: '14 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '|a_{\\text{CM}}|',
        name: 'Módulo de aceleración',
        description: 'Desaceleración constante durante subida y bajada en rodadura pura.',
        value: '3,57 m/s² (25/7)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't',
        name: 'Tiempo de regreso',
        description: 'Tiempo desde la altura máxima hasta el punto de partida (igual al de subida).',
        value: '2,8 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Rodadura pura en plano inclinado: como $L_{f_r} = 0$, $E_{m,f} = E_{m,0}$ da la distancia $l$; para el tiempo deducimos $a_{\\text{CM}}$ desde las ecuaciones cardinales ($\\sum F_x = m a_{\\text{CM}}$, $\\sum M_{F,\\text{CM}} = I_{\\text{CM}}\\gamma$) y $a_{\\text{CM}} = \\gamma r$ (Resumen págs. 28–31).',
      referenceSystem: 'Nivel $h = 0$ en la posición inicial; eje paralelo al plano y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Igualar $\\frac{7}{10}m v_0^2 = m g l \\sin 30^\\circ$ para hallar $l$ $\\rightarrow$ deducir $a_{\\text{CM}} = \\frac{5}{7}g\\sin 30^\\circ$ desde cardinales $\\rightarrow$ calcular $t = v_0/a_{\\text{CM}}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Distancia Recorrida hasta Detenerse',
        questionPrompt: 'Calcular el desplazamiento l a lo largo del plano inclinado hasta v = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Cinética Total y Conservación de la Energía Mecánica',
            explanation:
              'Sin deslizamiento el rozamiento estático no realiza trabajo ($L_{f_r} = 0$). La energía cinética total de la esfera maciza vale:',
            formulaKatex: 'E_{c0} = \\frac{1}{2} m v_0^2 + \\frac{1}{2} \\left(\\frac{2}{5} m r^2\\right)\\left(\\frac{v_0}{r}\\right)^2 = \\frac{7}{10} m v_0^2',
            resultKatex: 'E_{c0} = \\frac{7}{10} m v_0^2',
          },
          {
            stepNumber: 2,
            title: 'Conservación de Energía Mecánica (E_{mf} = E_{m0}) y Despeje de l',
            explanation:
              'Al detenerse a distancia $l$, la altura alcanzada es $h = l \\sin 30^\\circ = 0{,}5\\,l$. Aplicando $E_{m,f} = E_{m,0}$ (Resumen pág. 31) con $|g| = 10\\text{ m/s}^2$:',
            formulaKatex: 'E_{m,f} = E_{m,0} \\implies m g l \\sin 30^\\circ = \\frac{7}{10} m v_0^2 \\implies l = \\frac{7 v_0^2}{10 g \\sin 30^\\circ}',
            substitutionKatex: 'l = \\frac{7 \\cdot (10\\text{ m/s})^2}{10 \\cdot 10\\text{ m/s}^2 \\cdot 0{,}5}',
            resultKatex: 'l = 14\\text{ m}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tiempo de Regreso desde la Altura Máxima',
        questionPrompt: 'Hallar el tiempo de retorno al punto de partida.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción de a_{\\text{CM}} desde las Ecuaciones Cardinales y Rodadura Pura',
            explanation:
              'Tanto al subir como al bajar rodando sin resbalar, planteamos las ecuaciones cardinales de traslación y rotación junto con el vínculo de rodadura sin deslizamiento (Resumen págs. 28–29):',
            formulaKatex: 'm g \\sin 30^\\circ - f_r = m a_{\\text{CM}} \\quad ; \\quad f_r r = I_{\\text{CM}}\\gamma = \\frac{2}{5} m r^2 \\left(\\frac{a_{\\text{CM}}}{r}\\right) \\implies f_r = \\frac{2}{5} m a_{\\text{CM}}',
            substitutionKatex: 'm g \\sin 30^\\circ - \\frac{2}{5} m a_{\\text{CM}} = m a_{\\text{CM}} \\implies \\frac{7}{5} a_{\\text{CM}} = g \\sin 30^\\circ \\implies a_{\\text{CM}} = \\frac{5}{7} g \\sin 30^\\circ = \\frac{25}{7}\\text{ m/s}^2',
            resultKatex: 't = \\frac{v_0}{a_{\\text{CM}}} = \\frac{10\\text{ m/s}}{(25/7)\\text{ m/s}^2} = 2{,}8\\text{ s}',
            didacticNotes: [
              'La respuesta oficial $t = 2{,}8\\text{ s}$ corresponde al tiempo del tramo de regreso (desde la altura máxima hasta el punto inicial), idéntico al tiempo de subida. Si el problema preguntara por el tiempo total ida y vuelta desde el instante inicial sería $2t = 5{,}6\\text{ s}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales y Conservación de Energía en Rodadura',
      formula: 'E_{m,f} = E_{m,0} \\quad ; \\quad \\sum \\vec{F}_{\\text{ext}} = m\\vec{a}_{\\text{CM}} \\quad ; \\quad \\sum M_{F,\\text{CM}} = I_{\\text{CM}}\\gamma \\quad ; \\quad a_{\\text{CM}} = \\gamma r',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Ecuaciones cardinales y conservación de energía mecánica (pp. 28–31)',
    },
    examTraps: [
      {
        title: 'Calcular el movimiento como partícula puntual sin considerar la rotación',
        explanation:
          'Con $a = g \\sin 30^\\circ = 5\\text{ m/s}^2$ se obtendría $l = 10\\text{ m}$ y $t = 2\\text{ s}$, ignorando la inercia rotacional de la esfera.',
        mistakeType: 'Modelo de Partícula Incorrecto',
      },
      {
        title: 'Invertir el sentido de la fuerza de rozamiento estático al subir vs bajar',
        explanation:
          'En ambos tramos (subida frenando y bajada acelerando) el torque respecto al CM debe oponerse al cambio de $\\omega$ producido en sentido contrario: $f_r$ siempre apunta plano arriba.',
        mistakeType: 'Error de Signo en DCL',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para desplazamientos y velocidades usen conservación de energía; para tiempos usen $l = \\frac{1}{2}(v_0 + 0)t$ directamente una vez hallado $l = 14\\text{ m}$: $t = 2\\cdot 14 / 10 = 2{,}8\\text{ s}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-36',
        author: 'Mateo P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo sé rápido si es 2,8 s o 5,6 s en un parcial?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Gabriel Torres',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En la guía oficial se toma el tiempo de regreso desde el punto de detención ($2{,}8\\text{ s}$). Dejen explicitado $t_{\\text{subida}} = t_{\\text{bajada}} = 2{,}8\\text{ s}$ y $t_{\\text{ida y vuelta}} = 5{,}6\\text{ s}$ para evitar ambigüedades.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $l = 14\\text{ m}$ ; b) $t = 2{,}8\\text{ s}$ (ida y vuelta: $5{,}6\\text{ s}$)',
      katex: 'a)\\; l = 14\\text{ m} \\quad ; \\quad b)\\; t = 2{,}8\\text{ s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 37: CILINDRO EN RAMPA CON TRAMO RUGOSO Y TRAMO LISO
  // =========================================================================
  {
    id: 'dinamica-rigido-37',
    unitId: 'dinamica-rigido-2',
    number: 37,
    title: 'Problema 37: Cilindro en Tramo Rugoso A→B y Tramo Liso B→C',
    shortTitle: 'Cilindro en tramo rugoso y liso',
    shortSummary: 'Un cilindro parte del reposo en A: baja 2R rodando sin resbalar hasta B y luego 2R por pista lisa hasta C; hallar vB, ωB, ωC y vC.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 37 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rodadura y Deslizamiento', 'Conservación de la Energía', 'Torque Nulo', 'Cuerpo Rígido'],
    statement: `Un cilindro homogéneo de masa $m$ y radio $R$ ($I_{\\text{CM}} = \\frac{1}{2}mR^2$) parte del reposo desde el punto $A$ y desciende un desnivel vertical $2R$ hasta $B$ rodando sin resbalar. A continuación desciende otro desnivel vertical $2R$ desde $B$ hasta $C$ por una superficie completamente lisa (sin rozamiento). Determinar:
a) El módulo de la velocidad $v_B$ del centro de masa en $B$.
b) La velocidad angular $\\omega_B$ del cilindro en $B$.
c) La velocidad angular $\\omega_C$ y la velocidad del centro de masa $v_C$ en $C$.`,
    initialData: [
      {
        label: 'Desnivel tramo A → B',
        symbol: '\\Delta h_{AB}',
        value: '2R',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Primer descenso con rozamiento estático suficiente para rodar sin resbalar.',
        mentionInStatement: '2R',
      },
      {
        label: 'Desnivel tramo B → C',
        symbol: '\\Delta h_{BC}',
        value: '2R',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Segundo descenso sin rozamiento: ninguna fuerza ejerce torque respecto del CM.',
        mentionInStatement: '2R',
      },
      {
        label: 'Inercia del cilindro',
        symbol: 'I_{\\text{CM}}',
        value: '(1/2) mR²',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Aporta una energía rotacional igual a la mitad de la traslacional mientras rueda sin deslizar.',
        mentionInStatement: '\\frac{1}{2}mR^2',
      },
    ],
    simulation: {
      type: 'cylinder-rough-then-smooth-ramp',
      radiusM: 1,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: 'v_B',
        name: 'Rapidez en B',
        description: 'Velocidad del centro de masa al concluir el tramo de rodadura pura.',
        value: '√(8gR / 3)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega_B = \\omega_C',
        name: 'Velocidad angular conservada',
        description: 'Al entrar en el tramo liso B→C no hay torque externo respecto del CM y ω permanece constante.',
        value: '√(8g / (3R))',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_C',
        name: 'Rapidez en C',
        description: 'Velocidad del CM en C tras convertirse todo el desnivel B→C en energía traslacional.',
        value: '√(20gR / 3)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Conservación de energía mecánica por tramos: de $A$ a $B$ rueda sin resbalar ($v_B = \\omega_B R$); de $B$ a $C$ la pista es lisa ($f_r = 0 \\implies \\sum M_{F,\\text{CM}} = 0$), por lo que $\\omega$ permanece constante y solo aumenta $E_{c,\\text{tras}}$.',
      referenceSystem: 'Nivel de referencia gravitatoria en cada tramo según el desnivel $2R$; el vínculo $v = \\omega R$ rige únicamente en $A\\to B$.',
      roadmap: 'De $A\\to B$ hallar $v_B$ con $\\frac{3}{4}mv_B^2 = mg(2R)$ $\\rightarrow$ obtener $\\omega_B = v_B/R$ $\\rightarrow$ en $B\\to C$ fijar $\\omega_C = \\omega_B$ y convertir $mg(2R)$ en $\\Delta E_{c,\\text{tras}}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad del Centro de Masa en B (Rodadura Pura)',
        questionPrompt: 'Determinar v_B tras descender el primer desnivel 2R.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Energía Mecánica en A → B',
            explanation:
              'En el tramo rugoso con rodadura pura $L_{f_r} = 0$ y $\\omega_B = v_B/R$. Planteando $E_M(A) = E_M(B)$:',
            formulaKatex: 'm g (2R) = \\frac{1}{2} m v_B^2 + \\frac{1}{2} \\left(\\frac{1}{2} m R^2\\right)\\left(\\frac{v_B}{R}\\right)^2 = \\frac{3}{4} m v_B^2',
            resultKatex: 'v_B = \\sqrt{\\frac{8 g R}{3}}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Angular en B',
        questionPrompt: 'Calcular ω_B usando la condición de rodadura sin deslizamiento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Vínculo Cinemático de Rodadura en B',
            explanation:
              'Dividiendo la velocidad del centro de masa por el radio $R$ del cilindro:',
            formulaKatex: '\\omega_B = \\frac{v_B}{R} = \\frac{1}{R}\\sqrt{\\frac{8 g R}{3}}',
            resultKatex: '\\omega_B = \\sqrt{\\frac{8 g}{3 R}}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Velocidad Angular y Traslacional en C (Tramo Liso)',
        questionPrompt: 'Hallar ω_C y v_C al completar el segundo desnivel 2R sin roce.',
        steps: [
          {
            stepNumber: 1,
            title: 'Invariancia de la Velocidad Angular en el Tramo Liso',
            explanation:
              'Entre $B$ y $C$ la pista es lisa ($f_r = 0$). Las únicas fuerzas sobre el cilindro son el peso (aplicado en el CM) y la normal (perpendicular a la pista, cuya línea de acción pasa por el CM), por lo que el momento de fuerzas resultante respecto del CM es nulo:',
            formulaKatex: '\\sum M_{F,\\text{CM}} = 0 \\implies \\gamma = 0 \\implies \\omega_C = \\omega_B',
            resultKatex: '\\omega_C = \\sqrt{\\frac{8 g}{3 R}}',
          },
          {
            stepNumber: 2,
            title: 'Aumento Exclusivo de la Energía Cinética Traslacional entre B y C',
            explanation:
              'Como $E_{c,\\text{rot}}(C) = E_{c,\\text{rot}}(B)$, la disminución de energía potencial gravitatoria $mg(2R)$ incrementa únicamente la energía cinética de traslación:',
            formulaKatex: 'm g (2R) = \\frac{1}{2} m v_C^2 - \\frac{1}{2} m v_B^2 \\implies v_C^2 = v_B^2 + 4 g R = \\frac{8}{3} g R + 4 g R',
            resultKatex: 'v_C = \\sqrt{\\frac{20}{3} g R}',
            keyTakeaway: 'Sin fuerza de rozamiento en B→C el cilindro desliza mientras mantiene constante su giro ω_B; la condición v = ωR deja de cumplirse en C.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Desacoplamiento Traslación-Rotación sin Momento Externo',
      formula: '\\sum M_{F,\\text{CM}} = 0 \\implies \\omega = \\text{cte} \\quad ; \\quad \\Delta E_{c,\\text{tras}} = -\\Delta E_{PG}',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Dinámica y energía con superficie lisa (pp. 30–32)',
    },
    examTraps: [
      {
        title: 'Seguir aplicando v_C = ω_C R en el tramo liso B→C',
        explanation:
          'Si se impone rodadura pura hasta $C$ con desnivel total $4R$, se obtiene erróneamente $v_C = \\sqrt{16gR/3}$ en lugar de $\\sqrt{20gR/3}$.',
        mistakeType: 'Vínculo de Rodadura Mal Aplicado',
      },
      {
        title: 'Suponer que el cilindro deja de rotar al pasar a la superficie lisa',
        explanation:
          'Al entrar sin roce no existe ningún torque que frene el giro que ya traía en $B$; por inercia rotacional conserva $\\omega_C = \\omega_B$.',
        mistakeType: 'Error Conceptual de Inercia Rotacional',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pregúntense siempre qué fuerzas generan torque respecto del CM antes de asumir si $\\omega$ cambia o permanece constante.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-37',
        author: 'Camila R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿También se puede calcular v_C conservando la energía total desde A hasta C?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Sofía Benítez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí: $mg(4R) = \\frac{1}{2}mv_C^2 + \\frac{1}{2}I_{\\text{CM}}\\omega_B^2$. Como $\\frac{1}{2}I_{\\text{CM}}\\omega_B^2 = \\frac{1}{4}m(\\frac{8}{3}gR) = \\frac{2}{3}mgR$, queda $\\frac{1}{2}mv_C^2 = \\frac{10}{3}mgR$, dando el mismo resultado.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v_B = \\sqrt{\\frac{8gR}{3}}$ ; b) $\\omega_B = \\sqrt{\\frac{8g}{3R}}$ ; c) $\\omega_C = \\omega_B$, $v_C = \\sqrt{\\frac{20}{3}gR}$',
      katex: 'a)\\; v_B = \\sqrt{\\frac{8gR}{3}} \\quad ; \\quad b)\\; \\omega_B = \\sqrt{\\frac{8g}{3R}} \\quad ; \\quad c)\\; \\omega_C = \\omega_B,\\; v_C = \\sqrt{\\frac{20}{3}gR}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 38: ESFERA QUE RUEDA EN RAMPA Y SALE HORIZONTALMENTE EN B
  // =========================================================================
  {
    id: 'dinamica-rigido-38',
    unitId: 'dinamica-rigido-2',
    number: 38,
    title: 'Problema 38: Esfera en Rampa y Tiro Horizontal desde B',
    shortTitle: 'Esfera en rampa con salto horizontal',
    shortSummary: 'Una esfera maciza rueda sin resbalar desde reposo a 54 m y sale horizontalmente a 14 m de altura; hallar su alcance horizontal d.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 38 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rodadura Pura', 'Tiro Horizontal', 'Conservación de la Energía', 'Esfera Maciza'],
    statement: `Una esfera maciza homogénea ($I_{\\text{CM}} = \\frac{2}{5}mr^2$) parte del reposo desde el punto $A$ situado a altura $h_A = 54\\text{ m}$ y rueda sin resbalar por una pista curva hasta salir horizontalmente por el borde $B$ ubicado a altura $h_B = 14\\text{ m}$ del piso. Calcular el alcance horizontal $d$ medido desde la vertical de $B$ hasta el punto de impacto en el suelo.`,
    initialData: [
      {
        label: 'Altura inicial en A',
        symbol: 'h_A',
        value: '54',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Fija la energía potencial inicial antes de iniciar la rodadura sin deslizamiento.',
        mentionInStatement: '54\\text{ m}',
      },
      {
        label: 'Altura de salida en B',
        symbol: 'h_B',
        value: '14',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Define tanto el desnivel de aceleración (Δh = 40 m) como la altura de caída en tiro horizontal.',
        mentionInStatement: '14\\text{ m}',
      },
      {
        label: 'Aceleración gravitatoria',
        symbol: '|g|',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad estándar de la cátedra para energía mecánica y cinemática de caída libre.',
      },
    ],
    simulation: {
      type: 'sphere-ramp-horizontal-launch',
      heightAM: 54,
      heightBM: 14,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: 'v_B',
        name: 'Rapidez horizontal de salida',
        description: 'Velocidad del CM de la esfera al abandonar el borde horizontal B.',
        value: '23,9 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't_{\\text{vuelo}}',
        name: 'Tiempo de caída libre',
        description: 'Duración del vuelo parabólico desde h_B = 14 m hasta y = 0.',
        value: '1,67 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'd',
        name: 'Alcance horizontal',
        description: 'Distancia horizontal recorrida durante la caída libre.',
        value: '39,9 m (exacto 40,0 m)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Dos etapas: rodadura pura sin trabajo de fricción entre $A$ y $B$ ($E_{m,B} = E_{m,A}$ con $E_c = \\frac{7}{10}mv^2$), seguida de tiro horizontal del centro de masa desde $B$ bajo gravedad.',
      referenceSystem: 'Nivel $h = 0$ en el piso; origen horizontal en la vertical de $B$ con $+x$ en el sentido de salida, $+y$ vertical y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $v_B$ con $\\frac{7}{10}mv_B^2 = mg(h_A - h_B)$ $\\rightarrow$ hallar $t_{\\text{vuelo}}$ desde $h_B = \\frac{1}{2}gt^2$ $\\rightarrow$ multiplicar $d = v_B\\,t$.',
    },
    sections: [
      {
        letter: '',
        title: 'Velocidad en el Borde B y Alcance del Tiro Horizontal',
        questionPrompt: 'Determinar la distancia horizontal d de impacto en el suelo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Rapidez de Salida v_B por Conservación de la Energía',
            explanation:
              'Entre $A$ y $B$ el desnivel descendido es $\\Delta h = h_A - h_B = 54\\text{ m} - 14\\text{ m} = 40\\text{ m}$. Con rodadura pura ($E_c = \\frac{7}{10}m v_B^2$):',
            formulaKatex: 'm g (h_A - h_B) = \\frac{7}{10} m v_B^2 \\implies v_B = \\sqrt{\\frac{10 g \\Delta h}{7}}',
            substitutionKatex: 'v_B = \\sqrt{\\frac{10 \\cdot 10\\text{ m/s}^2 \\cdot 40\\text{ m}}{7}} = \\sqrt{\\frac{4000}{7}}\\text{ m/s}',
            resultKatex: 'v_B \\approx 23{,}905\\text{ m/s} \\; (\\text{guía: } 23{,}9\\text{ m/s})',
          },
          {
            stepNumber: 2,
            title: 'Tiempo de Vuelo desde h_B = 14 m',
            explanation:
              'En $B$ la esfera sale horizontalmente ($v_{By} = 0$), por lo que su centro de masa describe un tiro horizontal bajo $|g| = 10\\text{ m/s}^2$:',
            formulaKatex: 'h_B = \\frac{1}{2} g t^2 \\implies t = \\sqrt{\\frac{2 h_B}{g}}',
            substitutionKatex: 't = \\sqrt{\\frac{2 \\cdot 14\\text{ m}}{10\\text{ m/s}^2}} = \\sqrt{2{,}8}\\text{ s}',
            resultKatex: 't \\approx 1{,}6733\\text{ s} \\; (\\text{guía: } 1{,}67\\text{ s})',
          },
          {
            stepNumber: 3,
            title: 'Alcance Horizontal d',
            explanation:
              'Multiplicando la velocidad horizontal constante $v_B$ por el tiempo de vuelo $t$:',
            formulaKatex: 'd = v_B \\cdot t = \\sqrt{\\frac{4000}{7} \\cdot \\frac{28}{10}} = \\sqrt{1600}',
            substitutionKatex: 'd_{\\text{guía}} = 23{,}9\\text{ m/s} \\cdot 1{,}67\\text{ s} = 39{,}91\\text{ m}',
            resultKatex: 'd = 39{,}9\\text{ m} \\quad (\\text{valor algebraico exacto: } 40{,}0\\text{ m})',
            didacticNotes: [
              'Algebraicamente el producto bajo raíz simplifica exactamente a $\\sqrt{1600} = 40{,}0\\text{ m}$; la respuesta impresa $39{,}9\\text{ m}$ proviene de redondear $v_B \\approx 23{,}9\\text{ m/s}$ y $t \\approx 1{,}67\\text{ s}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rodadura Pura Acoplada a Tiro Horizontal',
      formula: 'v_B = \\sqrt{\\frac{10}{7} g (h_A - h_B)} \\quad ; \\quad d = v_B \\sqrt{\\frac{2 h_B}{g}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Energía en rodadura y movimiento balístico del CM (pp. 30–31)',
    },
    examTraps: [
      {
        title: 'Usar v_B = √(2g Δh) olvidando la energía cinética de rotación',
        explanation:
          'Si se omite el factor $7/10$, se obtiene $v_B = 28{,}28\\text{ m/s}$ y un alcance erróneo de $47{,}3\\text{ m}$.',
        mistakeType: 'Omisión de Rotación',
      },
      {
        title: 'Considerar que la rotación en el aire modifica el alcance del CM',
        explanation:
          'Durante el vuelo libre la única fuerza es el peso en el CM, por lo que $\\omega$ permanece constante y no altera la parábola del CM.',
        mistakeType: 'Error Conceptual de Movimiento del CM',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Mantengan las raíces exactas hasta el último paso: $\\sqrt{4000/7}\\cdot\\sqrt{28/10}$ cancela el $7$ y entrega directamente $\\sqrt{1600} = 40\\text{ m}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-38',
        author: 'Julián K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el parcial conviene poner 39,9 m o 40 m?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Si trabajás en forma simbólica da exactamente $40{,}0\\text{ m}$; si redondeás $v_B$ y $t$ a 3 cifras significativas da $39{,}9\\text{ m}$ (el resultado de la guía). Ambos son plenamente correctos.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$d = 39{,}9\\text{ m}$ (exacto algebraico: $40{,}0\\text{ m}$)',
      katex: 'd = 39{,}9\\text{ m} \\quad (\\text{exacto: } 40{,}0\\text{ m})',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 39: BLOQUES A Y C, POLEA CILÍNDRICA B, ROCE Y RESORTE
  // =========================================================================
  {
    id: 'dinamica-rigido-39',
    unitId: 'dinamica-rigido-2',
    number: 39,
    title: 'Problema 39: Sistema A-B-C con Polea, Roce Cinético y Resorte',
    shortTitle: 'Sistema A-B-C con polea y resorte',
    shortSummary: 'El bloque A (3 kg) desciende a 5 m/s tirando de la polea B (2 kg) y del bloque C (2 kg, μ=0,35) con resorte k=50 N/m; hallar vA tras 1 m.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 39 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Trabajo de Fuerzas No Conservativas', 'Energía Elástica', 'Polea Masiva', 'Cuerpo Rígido'],
    statement: `El cuerpo $A$ ($m_A = 3\\text{ kg}$) desciende en cierto instante con velocidad $v_{A0} = 5\\text{ m/s}$ conectado mediante una cuerda inextensible que pasa sin deslizar por la polea cilíndrica homogénea $B$ ($m_B = 2\\text{ kg}$) hacia el bloque $C$ ($m_C = 2\\text{ kg}$) apoyado sobre una mesa horizontal con rozamiento ($\\mu = 0{,}35$). El bloque $C$ está unido a un resorte de constante $k = 50\\text{ N/m}$ que inicialmente se encuentra estirado $x_0 = 0{,}5\\text{ m}$. Calcular la rapidez $v_A$ luego de que $A$ desciende $1\\text{ m}$.`,
    initialData: [
      {
        label: 'Masa del bloque A',
        symbol: 'm_A',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Al descender 1 m aporta energía potencial gravitatoria ΔE_{PG} = -30 J.',
        mentionInStatement: '3\\text{ kg}',
      },
      {
        label: 'Masa de la polea cilíndrica B',
        symbol: 'm_B',
        value: '2',
        unit: 'kg',
        colorKey: 'optics',
        whyThisData: 'Su inercia I = (1/2) m_B R² aporta una masa efectiva rotacional m_B/2 = 1 kg.',
        mentionInStatement: '2\\text{ kg}',
      },
      {
        label: 'Masa y roce del bloque C',
        symbol: 'm_C,\\; \\mu',
        value: '2 kg ; 0,35',
        unit: '-',
        colorKey: 'acceleration',
        whyThisData: 'Genera trabajo disipativo L_fr = -μ m_C g d = -7 J a lo largo de d = 1 m.',
        mentionInStatement: '0{,}35',
      },
      {
        label: 'Constante y estiramiento inicial del resorte',
        symbol: 'k,\\; x_0',
        value: '50 N/m ; 0,5 m',
        unit: '-',
        colorKey: 'distance',
        whyThisData: 'Al avanzar d = 1 m el estiramiento pasa de 0,5 m a 1,5 m.',
        mentionInStatement: '50\\text{ N/m}',
      },
      {
        label: 'Rapidez inicial de A',
        symbol: 'v_{A0}',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Fija la energía cinética inicial del sistema completo.',
        mentionInStatement: '5\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'pulley-spring-friction-blocks',
      massAKg: 3,
      massBKg: 2,
      massCKg: 2,
      muK: 0.35,
      kNm: 50,
      x0M: 0.5,
      v0Ms: 5,
      dropM: 1,
    },
    glossary: [
      {
        symbol: 'E_{c,0}',
        name: 'Energía cinética inicial',
        description: 'Suma cinética de A, C y rotación de la polea B para v₀ = 5 m/s.',
        value: '75 J',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_{f_r}',
        name: 'Trabajo de rozamiento sobre C',
        description: 'Energía mecánica disipada en la mesa horizontal rugosa.',
        value: '-7 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Delta E_{PE}',
        name: 'Variación de energía elástica',
        description: 'Incremento elástico al pasar de x₀ = 0,5 m a x₁ = 1,5 m.',
        value: '+50 J',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_A',
        name: 'Rapidez tras descender 1 m',
        description: 'Velocidad final común de A, C y periferia de B.',
        value: '4 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Teorema de fuerzas no conservativas $L_{\\text{FNC}} = \\Delta E_m$ (Resumen pág. 31): el rozamiento cinético sobre $C$ disipa energía, mientras $A$ aporta $\\Delta E_{PG}$, el resorte absorbe $\\Delta E_{PE}$ y la polea cilíndrica aporta energía cinética rotacional.',
      referenceSystem: 'Referencia elástica $\\Delta x = 0$ en la longitud natural del resorte ($x_0 = 0{,}5\\text{ m} \\to x_1 = 1{,}5\\text{ m}$); ligadura $v_A = v_C = \\omega_B R$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Evaluar $E_{c,0}$ con masa efectiva $m_A + m_C + \\frac{1}{2}m_B$ $\\rightarrow$ calcular $\\Delta E_{PG}$, $\\Delta E_{PE}$ y $L_{f_r}$ $\\rightarrow$ despejar $E_{c,1}$ y $v_A$.',
    },
    sections: [
      {
        letter: '',
        title: 'Aplicación de L_{FNC} = ΔE_M al Sistema Completo',
        questionPrompt: 'Calcular la velocidad v_A luego de un desplazamiento d = 1 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Cinética del Sistema en Función de v_A',
            explanation:
              'Como la cuerda es inextensible y no resbala sobre la polea, $v_C = v_A$ y $\\omega_B = v_A / R$. Usando $I_B = \\frac{1}{2}m_B R^2$:',
            formulaKatex: 'E_c = \\frac{1}{2} m_A v_A^2 + \\frac{1}{2} m_C v_A^2 + \\frac{1}{2} \\left(\\frac{1}{2} m_B R^2\\right)\\left(\\frac{v_A}{R}\\right)^2 = \\frac{1}{2}\\left(m_A + m_C + \\frac{1}{2}m_B\\right) v_A^2',
            substitutionKatex: 'm_{\\text{ef}} = 3 + 2 + 1 = 6\\text{ kg} \\implies E_{c,0} = \\frac{1}{2}(6\\text{ kg})(5\\text{ m/s})^2',
            resultKatex: 'E_{c,0} = 75\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Variaciones de Energía Potencial y Trabajo de Rozamiento',
            explanation:
              'Para un desplazamiento $d = 1\\text{ m}$, el bloque $C$ avanza $1\\text{ m}$ estirando el resorte hasta $x_1 = 0{,}5 + 1 = 1{,}5\\text{ m}$ ($|g| = 10\\text{ m/s}^2$):',
            formulaKatex: '\\Delta E_{PG} = -m_A g d \\quad ; \\quad \\Delta E_{PE} = \\frac{1}{2}k(x_1^2 - x_0^2) \\quad ; \\quad L_{f_r} = -\\mu m_C g d',
            substitutionKatex: '\\Delta E_{PG} = -3\\cdot 10\\cdot 1 = -30\\text{ J} \\quad ; \\quad \\Delta E_{PE} = 25(1{,}5^2 - 0{,}5^2) = +50\\text{ J} \\quad ; \\quad L_{f_r} = -0{,}35\\cdot 2\\cdot 10\\cdot 1 = -7\\text{ J}',
            resultKatex: '\\Delta E_{PG} = -30\\text{ J},\\; \\Delta E_{PE} = +50\\text{ J},\\; L_{f_r} = -7\\text{ J}',
          },
          {
            stepNumber: 3,
            title: 'Despeje de la Velocidad Final v_A',
            explanation:
              'Aplicamos el teorema general $L_{\\text{FNC}} = \\Delta E_c + \\Delta E_{PG} + \\Delta E_{PE}$:',
            formulaKatex: 'L_{f_r} = (E_{c,1} - E_{c,0}) + \\Delta E_{PG} + \\Delta E_{PE} \\implies E_{c,1} = E_{c,0} - \\Delta E_{PG} - \\Delta E_{PE} + L_{f_r}',
            substitutionKatex: 'E_{c,1} = 75 + 30 - 50 - 7 = 48\\text{ J} \\implies \\frac{1}{2}(6\\text{ kg}) v_A^2 = 48\\text{ J} \\implies v_A^2 = 16',
            resultKatex: 'v_A = 4\\text{ m/s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema Trabajo-Energía Mecánica con Fuerzas No Conservativas',
      formula: 'L_{\\text{FNC}} = \\Delta E_M = \\Delta E_c + \\Delta E_{PG} + \\Delta E_{PE}',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Teorema de conservación y trabajo no conservativo (p. 31)',
    },
    examTraps: [
      {
        title: 'Calcular ΔE_{PE} como (1/2) k d² ignorando el estiramiento previo x₀ = 0,5 m',
        explanation:
          'Si se usa $\\frac{1}{2}(50)(1)^2 = 25\\text{ J}$ en lugar de $\\frac{1}{2}(50)(1{,}5^2 - 0{,}5^2) = 50\\text{ J}$, el sistema parece ganar energía y da $v_A = 4{,}93\\text{ m/s}$.',
        mistakeType: 'Error de Referencia Elástica',
      },
      {
        title: 'Omitir la energía rotacional de la polea B',
        explanation:
          'Una polea de masa $2\\text{ kg}$ aporta $\\frac{1}{2}m_B = 1\\text{ kg}$ a la inercia equivalente del sistema.',
        mistakeType: 'Inercia de Polea Ignorada',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Siempre que un resorte ya esté deformado inicialmente ($x_0 \\neq 0$), evalúen $\\Delta E_{PE} = \\frac{1}{2}k(x_f^2 - x_0^2)$ y jamás $\\frac{1}{2}k(\\Delta x)^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-39',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la energía cinética de la polea no depende del radio R?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Gabriel Torres',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque $I_B = \\frac{1}{2}m_B R^2$ y $\\omega_B = v_A / R$, de modo que $R^2$ se simplifica exactamente en $\\frac{1}{2}I_B \\omega_B^2 = \\frac{1}{4}m_B v_A^2$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$v_A = 4\\text{ m/s}$',
      katex: 'v_A = 4\\text{ m/s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 40: ARO CON RESORTE UNIDO AL BORDE SUPERIOR EN PLANO DE 37°
  // =========================================================================
  {
    id: 'dinamica-rigido-40',
    unitId: 'dinamica-rigido-2',
    number: 40,
    title: 'Problema 40: Aro Bajando Plano de 37° con Resorte en Borde Superior',
    shortTitle: 'Aro con resorte en borde superior',
    shortSummary: 'Un aro de 20 N rueda bajando un plano de 37° desde v₀=1 m/s con resorte k=100 N/m unido al borde superior (x₀=0,2 m); hallar xM.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 40 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Rodadura Pura', 'Vínculo Geométrico 2x', 'Energía Elástica', 'Cuerpo Rígido'],
    statement: `Un aro homogéneo de peso $P = 20\\text{ N}$ y radio $R = 0{,}5\\text{ m}$ ($I_{\\text{CM}} = mR^2$) rueda sin resbalar descendiendo por un plano inclinado $\\alpha = 37^\\circ$. En el instante en que su centro de masa posee rapidez $v_0 = 1\\text{ m/s}$, un resorte de constante $k = 100\\text{ N/m}$ conectado a su borde superior y paralelo al plano se encuentra estirado $x_0 = 0{,}2\\text{ m}$. Calcular el alargamiento máximo $x_M$ que alcanza el resorte antes de detenerse el aro.`,
    initialData: [
      {
        label: 'Peso y masa del aro',
        symbol: 'P,\\; m',
        value: '20 N ; 2 kg',
        unit: '-',
        colorKey: 'force',
        whyThisData: 'Con |g| = 10 m/s², m = 2 kg y E_c = m v².',
        mentionInStatement: '20\\text{ N}',
      },
      {
        label: 'Ángulo del plano',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Para el triángulo 3-4-5 canónico de la cátedra, sen 37° = 0,6.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Rapidez inicial del CM',
        symbol: 'v_0',
        value: '1',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Entrega E_{c0} = m v_0² = 2 J entre traslación y rotación.',
        mentionInStatement: '1\\text{ m/s}',
      },
      {
        label: 'Resorte conectado al tope superior',
        symbol: 'k,\\; x_0',
        value: '100 N/m ; 0,2 m',
        unit: '-',
        colorKey: 'distance',
        whyThisData: 'Como el borde superior tiene v_tope = 2 v_CM, el resorte se estira el doble que el avance del CM.',
        mentionInStatement: '100\\text{ N/m}',
      },
    ],
    simulation: {
      type: 'hoop-top-spring-incline',
      weightN: 20,
      radiusM: 0.5,
      angleDeg: 37,
      v0Ms: 1,
      kNm: 100,
      x0M: 0.2,
    },
    glossary: [
      {
        symbol: '\\Delta s_{\\text{CM}}',
        name: 'Desplazamiento del CM',
        description: 'Equivale a la mitad del estiramiento adicional del resorte: (x_M - x₀)/2.',
        value: '0,052 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x_M',
        name: 'Alargamiento máximo del resorte',
        description: 'Deformación total en el instante de detención instantánea del aro.',
        value: '0,304 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Conservación de energía mecánica $E_{m,f} = E_{m,0}$ (Resumen pág. 31) acoplada al vínculo del CIR: al fijar el resorte al borde superior del aro, el estiramiento duplica el avance del centro de masa.',
      referenceSystem: 'Referencia elástica en longitud natural ($x_0 = 0{,}2\\text{ m}$); $\\sin 37^\\circ = 0{,}6$, vínculo $\\Delta x_{\\text{res}} = 2\\,\\Delta s_{\\text{CM}}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Expresar $\\Delta s_{\\text{CM}} = (x_M - x_0)/2$ $\\rightarrow$ plantear $E_{c,0} + E_{PE,0} + P\\,\\Delta s_{\\text{CM}}\\sin 37^\\circ = \\frac{1}{2}kx_M^2$ $\\rightarrow$ resolver la cuadrática para $x_M > x_0$.',
    },
    sections: [
      {
        letter: '',
        title: 'Vínculo Cinemático del Borde Superior y Ecuación de Energía',
        questionPrompt: 'Hallar el alargamiento máximo x_M del resorte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre Alargamiento del Resorte y Desplazamiento del CM',
            explanation:
              'En rodadura pura el punto de contacto es el CIR, por lo que el borde superior (situado a distancia $2R$ del CIR) tiene velocidad $v_{\\text{sup}} = 2\\,v_{\\text{CM}}$. En consecuencia, cuando el centro de masa desciende $\\Delta s_{\\text{CM}}$, el extremo del resorte avanza $\\Delta x = x_M - x_0 = 2\\,\\Delta s_{\\text{CM}}$:',
            formulaKatex: 'v_{\\text{sup}} = 2\\,v_{\\text{CM}} \\implies \\Delta s_{\\text{CM}} = \\frac{x_M - x_0}{2} = \\frac{x_M - 0{,}2\\text{ m}}{2}',
            resultKatex: '\\Delta s_{\\text{CM}} = \\frac{x_M - 0{,}2}{2}\\text{ m}',
          },
          {
            stepNumber: 2,
            title: 'Balance de Energía Mecánica hasta la Detención',
            explanation:
              'Calculamos la energía inicial ($m = 2\\text{ kg}$, $E_{c,0} = m v_0^2 = 2\\text{ J}$, $E_{PE,0} = \\frac{1}{2}\\cdot 100 \\cdot 0{,}2^2 = 2\\text{ J}$) y el trabajo gravitatorio al bajar $\\Delta h = \\Delta s_{\\text{CM}}\\sin 37^\\circ$ ($\\sin 37^\\circ = 0{,}6$):',
            formulaKatex: 'E_{c,0} + E_{PE,0} + P\\,\\Delta s_{\\text{CM}}\\sin 37^\\circ = \\frac{1}{2} k x_M^2',
            substitutionKatex: '2 + 2 + 20\\left(\\frac{x_M - 0{,}2}{2}\\right)(0{,}6) = 50 x_M^2 \\implies 4 + 6(x_M - 0{,}2) = 50 x_M^2',
            resultKatex: '50 x_M^2 - 6 x_M - 2{,}8 = 0',
          },
          {
            stepNumber: 3,
            title: 'Resolución de la Ecuación Cuadrática',
            explanation:
              'Tomamos la raíz física positiva ($x_M > x_0$):',
            formulaKatex: 'x_M = \\frac{6 + \\sqrt{(-6)^2 - 4(50)(-2{,}8)}}{2 \\cdot 50} = \\frac{6 + \\sqrt{596}}{100}',
            substitutionKatex: 'x_M = \\frac{6 + 24{,}413}{100}',
            resultKatex: 'x_M = 0{,}304\\text{ m}',
            keyTakeaway: 'Cuando un vínculo actúa sobre el borde superior de un cuerpo que rueda sin deslizar, su desplazamiento es el doble que el del centro de masa.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Vínculo de Rodadura en Borde Superior y Energía Mecánica',
      formula: 'v_{\\text{sup}} = 2 v_{\\text{CM}} \\implies \\Delta x_{\\text{res}} = 2\\,\\Delta s_{\\text{CM}} \\quad ; \\quad \\Delta E_M = 0',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Cinemática del CIR aplicada a energía potencial elástica (pp. 26, 31)',
    },
    examTraps: [
      {
        title: 'Suponer que el resorte se estira lo mismo que avanza el CM (Δx = Δs_CM)',
        explanation:
          'Este error clásico de parcial omite la rotación del aro y lleva a la ecuación errónea $50 x_M^2 - 12 x_M - 1{,}6 = 0$, dando $x_M = 0{,}335\\text{ m}$.',
        mistakeType: 'Error de Vínculo en Borde Superior',
      },
      {
        title: 'Olvidar la energía cinética rotacional inicial del aro',
        explanation:
          'Con $v_0 = 1\\text{ m/s}$, la energía cinética total es $E_{c0} = \\frac{1}{2}mv_0^2 + \\frac{1}{2}I\\omega_0^2 = mv_0^2 = 2\\text{ J}$, no $1\\text{ J}$.',
        mistakeType: 'Omisión de Energía Rotacional',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Ante resortes o cuerdas atadas al borde de un cilindro o aro, dibujen primero el CIR en el punto de apoyo: verán al instante que $r_{\\text{sup}}/r_{\\text{CM}} = 2R/R = 2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-40',
        author: 'Valentina D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo sería si el resorte estuviera enganchado en el eje (CM) en lugar del borde superior?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Sofía Benítez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En ese caso sí valdría $\\Delta x = \\Delta s_{\\text{CM}}$ porque el extremo del resorte acompañaría al CM directamente.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$x_M = 0{,}304\\text{ m}$',
      katex: 'x_M = 0{,}304\\text{ m}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 41: MÁQUINA DE ATWOOD CON POLEA CILÍNDRICA, RESORTE Y ROCE EN EJE
  // =========================================================================
  {
    id: 'dinamica-rigido-41',
    unitId: 'dinamica-rigido-2',
    number: 41,
    title: 'Problema 41: Máquina de Atwood con Polea Masiva, Resorte y Roce',
    shortTitle: 'Atwood con polea, resorte y roce',
    shortSummary: 'En una máquina de Atwood (M=2 kg, m₁=8 kg con resorte k=20 N/m estirado 1 m, m₂=15 kg a 4 m), hallar v₂ al llegar al piso y L_fr si frena.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 41 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Máquina de Atwood', 'Polea Cilíndrica', 'Energía Elástica', 'Trabajo de Rozamiento'],
    statement: `En una máquina de Atwood cuya polea cilíndrica homogénea tiene masa $M = 2\\text{ kg}$ ($I = \\frac{1}{2}MR^2$), cuelgan dos bloques de masas $m_1 = 8\\text{ kg}$ y $m_2 = 15\\text{ kg}$. El bloque $m_1$ está unido por su parte inferior al piso mediante un resorte de constante $k = 20\\text{ N/m}$ que inicialmente se encuentra estirado $x_0 = 1\\text{ m}$, mientras que $m_2$ parte del reposo a una altura $h = 4\\text{ m}$ del piso.
a) Despreciando el rozamiento en el eje de la polea, calcular la rapidez $v_2$ con la que $m_2$ llega al piso.
b) Si debido al rozamiento en el eje de la polea el bloque $m_2$ llega al piso con velocidad nula, determinar el trabajo de la fuerza de rozamiento $L_{f_r}$.`,
    initialData: [
      {
        label: 'Masa de la polea cilíndrica',
        symbol: 'M',
        value: '2',
        unit: 'kg',
        colorKey: 'optics',
        whyThisData: 'Aporta una masa equivalente rotacional M/2 = 1 kg a la energía cinética total.',
        mentionInStatement: '2\\text{ kg}',
      },
      {
        label: 'Masas colgantes',
        symbol: 'm_1,\\; m_2',
        value: '8 kg ; 15 kg',
        unit: '-',
        colorKey: 'force',
        whyThisData: 'Al bajar m₂ una altura h = 4 m, m₁ asciende 4 m y la variación gravitatoria neta vale ΔE_{PG} = (m₁ - m₂)gh = -280 J.',
        mentionInStatement: '8\\text{ kg}',
      },
      {
        label: 'Constante y elongación inicial del resorte',
        symbol: 'k,\\; x_0',
        value: '20 N/m ; 1 m',
        unit: '-',
        colorKey: 'distance',
        whyThisData: 'Al subir m₁ unos 4 m, el resorte pasa de x₀ = 1 m a x₁ = 5 m.',
        mentionInStatement: '20\\text{ N/m}',
      },
      {
        label: 'Altura inicial de m₂',
        symbol: 'h',
        value: '4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia de descenso de m₂ hasta tocar el piso.',
        mentionInStatement: '4\\text{ m}',
      },
    ],
    simulation: {
      type: 'atwood-pulley-spring-friction',
      pulleyMassKg: 2,
      mass1Kg: 8,
      mass2Kg: 15,
      kNm: 20,
      x0M: 1,
      heightM: 4,
    },
    glossary: [
      {
        symbol: 'm_{\\text{ef}}',
        name: 'Masa efectiva total',
        description: 'Suma de masas traslacionales más M/2 de la polea cilíndrica.',
        value: '24 kg',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_2',
        name: 'Rapidez de llegada al piso',
        description: 'Velocidad final de m₂ sin roce en el eje (√(40/12) ≈ 1,826 m/s, guía: 1,82 m/s).',
        value: '1,82 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_{f_r}',
        name: 'Trabajo de fricción en el eje',
        description: 'Energía disipada cuando el sistema llega al piso con velocidad nula.',
        value: '-40 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Balance energético del sistema Atwood con polea cilíndrica y resorte: en a) $L_{\\text{FNC}} = 0 \\implies E_{m,f} = E_{m,0}$; en b) al detenerse al llegar al piso ($\\Delta E_c = 0$), todo el déficit mecánico equivale a $L_{f_r} = \\Delta E_m$ (Resumen pág. 31).',
      referenceSystem: 'Referencia gravitatoria en el piso; referencia elástica en longitud natural del resorte ($x_0 = 1\\text{ m} \\to x_1 = 5\\text{ m}$), ligadura $v_1 = v_2 = \\omega R$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $\\Delta E_{PG}$ y $\\Delta E_{PE}$ $\\rightarrow$ en a) igualar $\\frac{1}{2}(m_1 + m_2 + \\frac{1}{2}M)v_2^2 = -(\\Delta E_{PG} + \\Delta E_{PE})$ $\\rightarrow$ en b) evaluar $L_{f_r} = \\Delta E_{PG} + \\Delta E_{PE}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad de m₂ al Llegar al Piso sin Rozamiento',
        questionPrompt: 'Calcular v₂ cuando m₂ desciende h = 4 m desde el reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Variaciones de Energía Potencial Gravitatoria y Elástica',
            explanation:
              'Cuando $m_2$ desciende $h = 4\\text{ m}$, el bloque $m_1$ asciende $4\\text{ m}$ y estira el resorte desde $x_0 = 1\\text{ m}$ hasta $x_1 = 1 + 4 = 5\\text{ m}$ ($|g| = 10\\text{ m/s}^2$):',
            formulaKatex: '\\Delta E_{PG} = (m_1 - m_2) g h \\quad ; \\quad \\Delta E_{PE} = \\frac{1}{2} k (x_1^2 - x_0^2)',
            substitutionKatex: '\\Delta E_{PG} = (8 - 15)\\cdot 10 \\cdot 4 = -280\\text{ J} \\quad ; \\quad \\Delta E_{PE} = \\frac{1}{2}(20)(5^2 - 1^2) = +240\\text{ J}',
            resultKatex: '\\Delta E_{PG} + \\Delta E_{PE} = -280\\text{ J} + 240\\text{ J} = -40\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Conservación de Energía Mecánica y Despeje de v₂',
            explanation:
              'La energía cinética del sistema (incluyendo la rotación de la polea con $I = \\frac{1}{2}MR^2$ y $\\omega = v_2/R$) es $E_{c,f} = \\frac{1}{2}(m_1 + m_2 + \\frac{1}{2}M)v_2^2 = \\frac{1}{2}(24\\text{ kg})v_2^2 = 12\\,v_2^2$:',
            formulaKatex: '\\Delta E_c = -(\\Delta E_{PG} + \\Delta E_{PE}) \\implies 12\\,v_2^2 = 40\\text{ J}',
            substitutionKatex: 'v_2 = \\sqrt{\\frac{40}{12}}\\text{ m/s} = \\sqrt{\\frac{10}{3}}\\text{ m/s} \\approx 1{,}8257\\text{ m/s}',
            resultKatex: 'v_2 = 1{,}82\\text{ m/s}',
            didacticNotes: [
              'La guía oficial trunca $\\sqrt{40/12} = 1{,}8257\\text{ m/s}$ a dos decimales ($1{,}82\\text{ m/s}$).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Trabajo de Rozamiento en el Eje cuando se Detiene en el Piso',
        questionPrompt: 'Determinar L_{fr} si m₂ arriba al suelo con rapidez nula.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de L_{FNC} = ΔE_M con ΔE_c = 0',
            explanation:
              'Si parte del reposo y llega al piso con $v_2 = 0$, entonces $\\Delta E_c = 0$ y todo el excedente de energía mecánica fue disipado por la fricción en el eje:',
            formulaKatex: 'L_{f_r} = \\Delta E_M = \\Delta E_c + \\Delta E_{PG} + \\Delta E_{PE}',
            substitutionKatex: 'L_{f_r} = 0 - 280\\text{ J} + 240\\text{ J}',
            resultKatex: 'L_{f_r} = -40\\text{ J}',
            keyTakeaway: 'El trabajo no conservativo que detiene el sistema en el piso equivale exactamente en módulo a la energía cinética que tendría el sistema ideal sin roce.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Balance de Energía Mecánica en Máquina de Atwood Masiva',
      formula: 'L_{\\text{FNC}} = \\frac{1}{2}\\left(m_1 + m_2 + \\frac{1}{2}M\\right) v^2 + (m_1 - m_2)gh + \\frac{1}{2}k(x_1^2 - x_0^2)',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Teorema de fuerzas no conservativas (p. 31)',
    },
    examTraps: [
      {
        title: 'Tomar la elongación final del resorte como 4 m en vez de 5 m',
        explanation:
          'Al estar ya estirado $x_0 = 1\\text{ m}$ al inicio, un ascenso de $4\\text{ m}$ lleva al resorte a $x_1 = 5\\text{ m}$ ($\\Delta E_{PE} = 240\\text{ J}$ y no $160\\text{ J}$).',
        mistakeType: 'Error de Deformación Inicial',
      },
      {
        title: 'Olvidar el signo negativo en el trabajo de rozamiento L_{fr}',
        explanation:
          'El rozamiento en el eje siempre disipa energía mecánica del sistema, por lo que $L_{f_r} = -40\\text{ J} < 0$.',
        mistakeType: 'Signo de Trabajo Disipativo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pueden responder el inciso b) en una sola línea notando que $\\Delta E_{c,\\text{con roce}} = 0$, luego $L_{f_r} = -E_{c,\\text{ideal}} = -40\\text{ J}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-41',
        author: 'Agustín R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Hace falta conocer el radio R de la polea para resolver el problema?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Gabriel Torres',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, porque $\\frac{1}{2}I\\omega^2 = \\frac{1}{2}(\\frac{1}{2}MR^2)(v/R)^2 = \\frac{1}{4}Mv^2$, donde $R$ se cancela completamente.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v_2 = 1{,}82\\text{ m/s}$ ($\\sqrt{10/3} \\approx 1{,}826\\text{ m/s}$) ; b) $L_{f_r} = -40\\text{ J}$',
      katex: 'a)\\; v_2 = 1{,}82\\text{ m/s} \\quad ; \\quad b)\\; L_{f_r} = -40\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 42: CILINDRO EN PISTA SEMICILÍNDRICA MITAD CON ROCE Y MITAD LISA
  // =========================================================================
  {
    id: 'dinamica-rigido-42',
    unitId: 'dinamica-rigido-2',
    number: 42,
    title: 'Problema 42: Cilindro en Pista Semicilíndrica Rugosa/Lisa',
    shortTitle: 'Cilindro en pista mitad rugosa y lisa',
    shortSummary: 'Un cilindro (r=5 cm) parte en la mitad derecha con roce de una pista (R=60 cm) a altura 30 cm y sube por la mitad izquierda lisa; hallar altura.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 42 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Pista Semicilíndrica', 'Rodadura y Superficie Lisa', 'Torque Nulo', 'Cuerpo Rígido'],
    statement: `Un cilindro homogéneo de radio $r = 5\\text{ cm}$ ($I_{\\text{CM}} = \\frac{1}{2}mr^2$) se suelta desde el reposo en el punto $A$ de la mitad derecha de una pista semicilíndrica de radio $R = 60\\text{ cm}$, a una altura $h_A = R/2 = 30\\text{ cm}$ sobre el plano horizontal de base $BC$. La mitad derecha posee rozamiento suficiente para rodar sin resbalar, mientras que la mitad izquierda es completamente lisa. Determinar la altura que alcanza el cilindro respecto del plano $BC$ en la mitad izquierda.`,
    initialData: [
      {
        label: 'Radio de la pista semicilíndrica',
        symbol: 'R',
        value: '60',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija la geometría de la cavidad; en la parte inferior el plano BC es tangente a la pista.',
        mentionInStatement: '60\\text{ cm}',
      },
      {
        label: 'Radio del cilindro',
        symbol: 'r',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'En el fondo de la pista el centro de masa queda a altura r = 5 cm sobre el plano BC.',
        mentionInStatement: '5\\text{ cm}',
      },
      {
        label: 'Altura inicial en A',
        symbol: 'h_A = R/2',
        value: '30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Nivel de partida en la mitad derecha con rodadura pura.',
        mentionInStatement: '30\\text{ cm}',
      },
    ],
    simulation: {
      type: 'cylinder-semicircular-track-rough-smooth',
      trackRadiusCm: 60,
      cylinderRadiusCm: 5,
      initialHeightCm: 30,
    },
    glossary: [
      {
        symbol: 'E_{c,\\text{tras}}',
        name: 'Fracción traslacional en el fondo',
        description: 'En el cilindro (I = 1/2 mr²), exactamente 2/3 de la energía mecánica en el fondo son traslacionales.',
        value: '2/3 de ΔE_{PG}',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'h_{\\text{guía}}',
        name: 'Altura oficial de la guía',
        description: 'Valor publicado por la guía al tomar Δh = 30 cm o h = (2/3)·30 + 5 = 25 cm.',
        value: '25 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'h_{\\text{CM,exacto}}',
        name: 'Altura física exacta del CM',
        description: 'Considerando que el CM desciende Δh = 30 - 5 = 25 cm y sube (2/3)·25 = 16,67 cm sobre el fondo.',
        value: '21,67 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Cambio de régimen entre dos tramos: en la mitad derecha con roce rueda sin resbalar ($E_{c,\\text{tras}} = \\frac{2}{3}\\Delta E_{PG}$); en la mitad izquierda lisa $M_{F,\\text{CM}} = 0 \\implies \\omega$ permanece constante y solo $E_{c,\\text{tras}}$ se convierte en altura.',
      referenceSystem: 'Nivel $h = 0$ en el plano tangente inferior $BC$; el CM está a altura $r = 5\\text{ cm}$ en el fondo de la pista.',
      roadmap: 'Separar $E_c = E_{c,\\text{tras}} + E_{c,\\text{rot}}$ en el fondo ($2/3$ y $1/3$) $\\rightarrow$ igualar $m g \\Delta h_{\\text{subida}} = E_{c,\\text{tras}}$ $\\rightarrow$ comparar cota del CM ($21{,}67\\text{ cm}$) con el criterio de la guía ($25\\text{ cm}$).',
    },
    sections: [
      {
        letter: '',
        title: 'Análisis Energético en el Tramo Rugoso y en el Tramo Liso',
        questionPrompt: 'Calcular la altura máxima alcanzada respecto de BC en la mitad izquierda lisa.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reparto de Energía en el Fondo de la Pista (Mitad Derecha con Roce)',
            explanation:
              'Al descender rodando sin resbalar hasta la parte inferior, la energía cinética total del cilindro se reparte entre traslación y rotación según $E_c = \\frac{1}{2}mv^2 + \\frac{1}{2}(\\frac{1}{2}mr^2)(v/r)^2 = \\frac{3}{4}mv^2$. Por lo tanto, la fracción de energía traslacional vale $\\frac{2}{3}$ y la rotacional vale $\\frac{1}{3}$ del descenso gravitatorio:',
            formulaKatex: 'E_{c,\\text{tras,fondo}} = \\frac{2}{3}\\,m g \\,\\Delta h_{\\text{bajada}} \\quad ; \\quad E_{c,\\text{rot,fondo}} = \\frac{1}{3}\\,m g \\,\\Delta h_{\\text{bajada}}',
            resultKatex: 'E_{c,\\text{tras}} = \\frac{2}{3}\\,\\Delta E_{PG}',
          },
          {
            stepNumber: 2,
            title: 'Ascenso por la Mitad Izquierda Lisa con ω Constante',
            explanation:
              'En la mitad izquierda sin rozamiento, el peso y la normal pasan por el CM ($\\sum M_{F,\\text{CM}} = 0$), por lo que el cilindro sigue girando con la misma $\\omega$ alcanzada en el fondo y únicamente su energía cinética traslacional se convierte en altura ascendente:',
            formulaKatex: 'm g \\,\\Delta h_{\\text{subida}} = E_{c,\\text{tras,fondo}} = \\frac{2}{3}\\,m g \\,\\Delta h_{\\text{bajada}} \\implies \\Delta h_{\\text{subida}} = \\frac{2}{3}\\,\\Delta h_{\\text{bajada}}',
            resultKatex: '\\Delta h_{\\text{subida}} = \\frac{2}{3}\\,\\Delta h_{\\text{bajada}}',
          },
          {
            stepNumber: 3,
            title: 'Cómputo respecto de BC: Valor Exacto del CM vs Criterio Oficial de la Guía',
            explanation:
              'Si se ubica el CM inicialmente a $y_{\\text{CM},A} = 30\\text{ cm}$ sobre $BC$, en el fondo de la pista el CM está a $y_{\\text{CM,fondo}} = r = 5\\text{ cm}$ sobre $BC$, por lo que desciende $\\Delta h_{\\text{bajada}} = 30 - 5 = 25\\text{ cm}$ y asciende $\\frac{2}{3}(25) = 16{,}67\\text{ cm}$ sobre el fondo:',
            formulaKatex: 'h_{\\text{CM,exacto}} = r + \\frac{2}{3}(h_A - r) \\quad ; \\quad h_{\\text{guía}} = \\frac{2}{3} h_A + r',
            substitutionKatex: 'h_{\\text{CM,exacto}} = 5 + \\frac{2}{3}(30 - 5) = 21{,}67\\text{ cm} \\quad ; \\quad h_{\\text{guía}} = \\frac{2}{3}(30) + 5 = 25\\text{ cm}',
            resultKatex: 'h_{\\text{oficial}} = 25\\text{ cm} \\quad (\\text{análisis físico exacto del CM: } 21{,}67\\text{ cm})',
            didacticNotes: [
              'La guía oficial publica $h = 25\\text{ cm}$, valor que surge si el punto inferior del cilindro (en lugar del CM) parte a $30\\text{ cm}$ sobre $BC$ ($y_{\\text{CM},A} = 35\\text{ cm} \\implies \\Delta h_{\\text{bajada}} = 30\\text{ cm} \\implies y_{\\text{CM,izq}} = 5 + 20 = 25\\text{ cm}$, o bien si $\\frac{2}{3}(30)+5 = 25\\text{ cm}$).',
              'En cambio, si es el centro de masa el que parte a $30\\text{ cm}$ sobre $BC$, el descenso efectivo es $25\\text{ cm}$ y la altura final del CM sobre $BC$ es $21{,}67\\text{ cm}$ ($16{,}67\\text{ cm}$ para el punto de contacto). Conviene detallar ambos criterios en el parcial.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Separación de Energía Rotacional y Traslacional en Pista Lisa',
      formula: '\\Delta E_{PG,\\text{subida}} = E_{c,\\text{tras}} = \\frac{2}{3}\\,\\Delta E_{PG,\\text{bajada}} \\quad (\\omega = \\text{cte en tramo liso})',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Conservación con cambios de rozamiento en pistas curvas (pp. 30–32)',
    },
    examTraps: [
      {
        title: 'Suponer que vuelve a alcanzar los 30 cm iniciales por conservación de energía',
        explanation:
          'Aunque no hay disipación, al subir por el tramo liso el cilindro sigue rotando en el punto más alto ($E_{c,\\text{rot}} \\neq 0$), por lo que nunca puede recuperar la altura inicial.',
        mistakeType: 'Energía Rotacional Residual Ignorada',
      },
      {
        title: 'No distinguir si la cota de 30 cm corresponde al CM o a la base del cilindro',
        explanation:
          'Conviene aclarar explícitamente que con $\\Delta h = 30\\text{ cm}$ de la base se obtiene $h_{\\text{CM}} = 25\\text{ cm}$ (guía), mientras que con $y_{\\text{CM},A} = 30\\text{ cm}$ resulta $h_{\\text{CM}} = 21{,}67\\text{ cm}$.',
        mistakeType: 'Ambigüedad de Nivel de Referencia',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Expliquen claramente que en el punto más alto de la mitad izquierda el cilindro NO está en reposo instantáneo: $v_{\\text{CM}} = 0$, pero $\\omega = \\omega_{\\text{fondo}} \\neq 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-42',
        author: 'Nicolás H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la respuesta de la guía dice 25 cm si 2/3 de 30 es 20?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque en el fondo de la pista el centro de masa está a una distancia $r = 5\\text{ cm}$ del plano $BC$. Al sumar $20\\text{ cm} + 5\\text{ cm}$ da $25\\text{ cm}$ (correspondiente a un descenso efectivo del CM de $30\\text{ cm}$, es decir partiendo con su base a $30\\text{ cm}$).',
            votes: 26,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$h = 25\\text{ cm}$ (respuesta oficial de guía; con $y_{\\text{CM},A}=30\\text{ cm}$ da $h_{\\text{CM}} = 21{,}67\\text{ cm}$)',
      katex: 'h = 25\\text{ cm} \\quad (h_{\\text{CM,exacto}} = 21{,}67\\text{ cm})',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 43: ESFERA RODANDO DESDE LA CIMA DE UN CILINDRO FIJO
  // =========================================================================
  {
    id: 'dinamica-rigido-43',
    unitId: 'dinamica-rigido-2',
    number: 43,
    title: 'Problema 43: Despegue de una Esfera sobre un Cilindro Fijo',
    shortTitle: 'Despegue de esfera sobre cilindro',
    shortSummary: 'Una esfera homogénea parte del reposo desde la cima de un cilindro de radio R rodando sin resbalar; hallar el ángulo φ de despegue.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 43 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Despegue', 'Movimiento Circular', 'Rodadura Pura', 'Esfera Homogénea'],
    statement: `Una esfera homogénea de masa $m$ y radio $r$ ($I_{\\text{CM}} = \\frac{2}{5}mr^2$) parte prácticamente del reposo desde el punto más alto de la superficie exterior de un cilindro fijo de radio $R$ y rueda sin resbalar hacia abajo. Determinar el ángulo $\\phi$ respecto de la vertical en el cual la esfera pierde contacto con el cilindro.`,
    initialData: [
      {
        label: 'Inercia de la esfera homogénea',
        symbol: 'I_{\\text{CM}}',
        value: '(2/5) mr²',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Fija la energía cinética total de rodadura como (7/10) m v².',
        mentionInStatement: '\\frac{2}{5}mr^2',
      },
      {
        label: 'Distancia entre centros',
        symbol: 'R + r',
        value: 'R + r',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de la trayectoria circular que describe el centro de masa de la esfera mientras hay contacto.',
        mentionInStatement: 'R',
      },
    ],
    simulation: {
      type: 'sphere-rolling-off-cylinder',
      cylinderRadiusM: 1,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: '\\phi',
        name: 'Ángulo de despegue',
        description: 'Ángulo medido desde la vertical superior donde la reacción normal se anula (N = 0).',
        value: '54° (53,97°)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'N',
        name: 'Reacción normal de apoyo',
        description: 'Fuerza radial ejercida por el cilindro sobre la esfera; en el despegue N → 0.',
        value: '0 N en φ',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
    ],
    strategy: {
      phenomenon: 'Condición límite de despegue ($N = 0$) combinada con conservación de la energía mecánica en rodadura pura ($E_{m,f} = E_{m,0}$ con $E_c = \\frac{7}{10}mv^2$, Resumen págs. 29–31).',
      referenceSystem: 'Trayectoria circular del CM de radio $R + r$; eje radial centrípeto positivo hacia el centro del cilindro fijo y ángulo $\\phi$ medido desde la vertical superior.',
      roadmap: 'Plantear $\\sum F_n = m v^2/(R+r)$ con $N = 0$ $\\rightarrow$ expresar $v^2$ por energía con $\\Delta h = (R+r)(1 - \\cos\\phi)$ $\\rightarrow$ igualar y despejar $\\cos\\phi = 10/17$.',
    },
    sections: [
      {
        letter: '',
        title: 'Condición Dinámica de Despegue y Conservación de la Energía',
        questionPrompt: 'Determinar el ángulo φ para el cual N = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Radial de Newton en el Instante de Despegue (N = 0)',
            explanation:
              'Mientras la esfera mantiene contacto con el cilindro, su centro de masa describe una circunferencia de radio $R + r$. Proyectando fuerzas en la dirección radial centrípeta e imponiendo la condición límite de despegue $N = 0$:',
            formulaKatex: 'm g \\cos\\phi - N = m \\frac{v^2}{R + r} \\;\\xrightarrow{N = 0}\\; v^2 = g (R + r) \\cos\\phi',
            resultKatex: 'v^2 = g (R + r) \\cos\\phi',
          },
          {
            stepNumber: 2,
            title: 'Conservación de la Energía Mecánica desde la Cima hasta φ',
            explanation:
              'Desde la cima ($\\phi = 0$) hasta el ángulo $\\phi$, el centro de masa desciende una altura $\\Delta h = (R + r)(1 - \\cos\\phi)$. Con rodadura pura ($E_c = \\frac{7}{10}m v^2$):',
            formulaKatex: 'm g (R + r)(1 - \\cos\\phi) = \\frac{7}{10} m v^2 \\implies v^2 = \\frac{10}{7} g (R + r)(1 - \\cos\\phi)',
            resultKatex: 'v^2 = \\frac{10}{7} g (R + r)(1 - \\cos\\phi)',
          },
          {
            stepNumber: 3,
            title: 'Igualación y Cálculo del Ángulo φ',
            explanation:
              'Igualamos ambas expresiones de $v^2$; nótese que $m$, $g$, $R$ y $r$ se cancelan completamente:',
            formulaKatex: 'g (R + r) \\cos\\phi = \\frac{10}{7} g (R + r)(1 - \\cos\\phi) \\implies \\cos\\phi = \\frac{10}{7} - \\frac{10}{7}\\cos\\phi',
            substitutionKatex: '\\frac{17}{7}\\cos\\phi = \\frac{10}{7} \\implies \\cos\\phi = \\frac{10}{17} \\implies \\phi = \\arccos\\left(\\frac{10}{17}\\right)',
            resultKatex: '\\phi \\approx 53{,}97^\\circ \\approx 54^\\circ',
            keyTakeaway: 'El ángulo de despegue depende únicamente del factor de inercia: resulta 54° para la esfera maciza, frente a 48,2° (arccos 2/3) para una partícula lisa.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Despegue sobre Superficie Cilíndrica',
      formula: 'N = 0 \\implies m g \\cos\\phi = \\frac{m v^2}{R + r} \\quad ; \\quad \\Delta E_M = 0',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Dinámica del CM y energía en trayectorias curvas (pp. 30–31)',
    },
    examTraps: [
      {
        title: 'Olvidar la rotación y obtener arccos(2/3) ≈ 48,2°',
        explanation:
          'Ese es el resultado para una partícula sin roce. Al rodar sin resbalar la esfera tiene menor $v^2$ a igual descenso y permanece adherida hasta un ángulo mayor ($54^\\circ$).',
        mistakeType: 'Modelo de Partícula Incorrecto',
      },
      {
        title: 'Usar R en la ecuación centrípeta y (R+r) en el descenso (o viceversa)',
        explanation:
          'Tanto la energía potencial del CM como la aceleración centrípeta del CM se miden con el radio de trayectoria $R + r$; si se mantiene consistente, $R + r$ se cancela exactamente.',
        mistakeType: 'Inconsistencia Geométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Recuerden siempre los dos pasos de todo problema de despegue: 1) Dinámica radial con $N = 0$ para hallar $v^2$, y 2) Energía mecánica para eliminar $v^2$ en función de $\\cos\\phi$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-43',
        author: 'Paula L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Antes del ángulo φ se pierde la condición de rodadura pura?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Sofía Benítez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En un modelo real, justo antes de $N \\to 0$ puede comenzar a deslizar si $f_{r,\\text{req}} > \\mu_e N$. El modelo de la guía asume adherencia ideal hasta el despegue ($N = 0$).',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\phi = \\arccos(10/17) \\approx 54^\\circ$ ($53{,}97^\\circ$)',
      katex: '\\phi = \\arccos\\left(\\frac{10}{17}\\right) \\approx 54^\\circ',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 44: DISCO CON BARRA Y MASA PUNTUAL OSCILANDO HASTA VERTICAL
  // =========================================================================
  {
    id: 'dinamica-rigido-44',
    unitId: 'dinamica-rigido-2',
    number: 44,
    title: 'Problema 44: Disco con Barra sin Masa y Partícula m',
    shortTitle: 'Disco con barra sin masa y partícula',
    shortSummary: 'Un disco de inercia I₀ lleva fija una partícula m a distancia L mediante barra sin masa y cae desde la horizontal; hallar la velocidad lineal v.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 44 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Péndulo Físico', 'Momento de Inercia', 'Conservación de la Energía', 'Cuerpo Rígido'],
    statement: `Un disco que puede girar libremente sin rozamiento alrededor de su eje horizontal fijo posee un momento de inercia $I_0$ respecto de dicho eje. Solidaria al disco se fija una masa puntual $m$ a una distancia $L$ del eje mediante una barra rígida de masa despreciable. Si el conjunto parte del reposo con la barra en posición horizontal, hallar la velocidad lineal $v$ de la masa $m$ cuando pasa por la posición vertical inferior.`,
    initialData: [
      {
        label: 'Inercia del disco respecto al eje',
        symbol: 'I_0',
        value: 'I₀',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Contribuye directamente al momento de inercia total I_sist = I₀ + m L².',
        mentionInStatement: 'I_0',
      },
      {
        label: 'Masa puntual y distancia al eje',
        symbol: 'm,\\; L',
        value: 'm ; L',
        unit: 'kg ; m',
        colorKey: 'distance',
        whyThisData: 'Al bajar desde la horizontal hasta la vertical inferior, m desciende una altura L.',
        mentionInStatement: 'L',
      },
    ],
    simulation: {
      type: 'disc-rod-mass-swing',
      discInertiaKgM2: 2,
      massKg: 1,
      rodLengthM: 1.5,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: 'I_{\\text{sist}}',
        name: 'Inercia rotacional del sistema',
        description: 'Suma de la inercia propia del disco más m L² de la masa puntual.',
        value: 'I₀ + m L²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega',
        name: 'Velocidad angular en la vertical',
        description: 'Rapidez angular compartida por el disco y la barra al pasar por abajo.',
        value: '√(2mgL / (I₀ + mL²))',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v',
        name: 'Velocidad lineal de la masa m',
        description: 'Rapidez tangencial v = ω L en la posición más baja.',
        value: '√(2mgL³ / (I₀ + mL²))',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Conservación de energía mecánica en rotación alrededor de eje fijo sin roce ($E_{m,f} = E_{m,0}$): el disco no varía su altura y toda la variación gravitatoria de $m$ se convierte en $E_c = \\frac{1}{2}(I_0 + mL^2)\\omega^2$.',
      referenceSystem: 'Nivel $h = 0$ en la posición vertical inferior de $m$; rotación alrededor del eje fijo del disco con $v = \\omega L$.',
      roadmap: 'Calcular $I_{\\text{sist}} = I_0 + mL^2$ $\\rightarrow$ igualar $\\frac{1}{2}I_{\\text{sist}}\\omega^2 = mgL$ para hallar $\\omega$ $\\rightarrow$ multiplicar por $L$ para obtener $v$.',
    },
    sections: [
      {
        letter: '',
        title: 'Conservación de la Energía y Velocidad Tangencial en la Vertical',
        questionPrompt: 'Expresar la velocidad lineal v de la masa m en función de I₀, m, g y L.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento de Inercia Total y Variación de Energía Potencial',
            explanation:
              'Como el centro de masa del disco permanece en el eje fijo ($\\Delta E_{PG,\\text{disco}} = 0$), únicamente cambia la altura de la masa puntual $m$, que desciende una distancia vertical $L$. El momento de inercia total respecto del eje fijo vale:',
            formulaKatex: 'I_{\\text{sist}} = I_0 + m L^2 \\quad ; \\quad \\Delta E_{PG} = -m g L',
            resultKatex: 'I_{\\text{sist}} = I_0 + m L^2',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de ω y de la Velocidad Lineal v = ω L',
            explanation:
              'Igualando la pérdida de energía potencial con la energía cinética rotacional del sistema ($\\frac{1}{2} I_{\\text{sist}} \\omega^2 = m g L$):',
            formulaKatex: '\\omega = \\sqrt{\\frac{2 m g L}{I_0 + m L^2}} \\implies v = \\omega L = L \\sqrt{\\frac{2 m g L}{I_0 + m L^2}}',
            resultKatex: 'v = \\sqrt{\\frac{2 m g L^3}{I_0 + m L^2}}',
            didacticNotes: [
              'Nota editorial: en las respuestas impresas de la guía aparece tipográficamente una letra $\\beta$ suelta delante de la raíz; el resultado físico y dimensionalmente correcto es exclusivamente $\\sqrt{\\frac{2 m g L^3}{I_0 + m L^2}}$ (con unidades de $\\text{m/s}$).',
            ],
            keyTakeaway: 'Cuando I₀ → 0 el resultado se reduce exactamente al de un péndulo simple: v = √(2gL).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de Energía en Rotación alrededor de Eje Fijo',
      formula: 'm g L = \\frac{1}{2} (I_0 + m L^2) \\omega^2 \\quad ; \\quad v = \\omega L',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Energía potencial y rotacional en eje fijo (p. 31)',
    },
    examTraps: [
      {
        title: 'Olvidar multiplicar ω por L y responder √(2mgL / (I₀ + mL²))',
        explanation:
          'Esa expresión corresponde a la velocidad angular $\\omega$ (en $\\text{s}^{-1}$), no a la velocidad lineal $v$ (en $\\text{m/s}$) solicitada por el problema.',
        mistakeType: 'Confusión Velocidad Angular vs Lineal',
      },
      {
        title: 'Introducir L² dentro de la raíz sin mantener el exponente cúbico',
        explanation:
          'Al ingresar $L$ dentro del radical como $L^2$, el numerador $2mgL \\cdot L^2$ resulta necesariamente $2mgL^3$.',
        mistakeType: 'Error Algebraico de Radical',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Verifiquen siempre las dimensiones de toda expresión simbólica: $[m g L^3 / (I_0 + mL^2)] = \\text{kg}\\cdot(\\text{m/s}^2)\\cdot\\text{m}^3 / (\\text{kg}\\cdot\\text{m}^2) = \\text{m}^2/\\text{s}^2$, cuya raíz da $\\text{m/s}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-44',
        author: 'Ramiro S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Qué significa la β que aparece impresa en la respuesta de la guía?',
        votes: 17,
        answers: [
          {
            author: 'Ing. Gabriel Torres',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es una errata tipográfica de impresión en esa edición de la guía; el símbolo $\\beta$ no representa ninguna magnitud del enunciado y debe omitirse.',
            votes: 23,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$v = \\sqrt{\\dfrac{2 m g L^3}{I_0 + m L^2}}$',
      katex: 'v = \\sqrt{\\frac{2 m g L^3}{I_0 + m L^2}}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 45: DISCO CON DOS BARRAS Y MASAS UNIDAS AL BORDE DEL DISCO
  // =========================================================================
  {
    id: 'dinamica-rigido-45',
    unitId: 'dinamica-rigido-2',
    number: 45,
    title: 'Problema 45: Disco con Dos Masas Puntuales Unidas a su Borde',
    shortTitle: 'Disco con dos masas unidas al borde',
    shortSummary: 'Un disco (R=0,5 m, M=19 kg) lleva barras en su borde con m₁=1 kg (L₁=1 m arriba) y m₂=2 kg (L₂=2 m derecha); hallar v₂ cuando m₂ baja.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 45 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Momento de Inercia Compuesto', 'Conservación de la Energía', 'Rotación en Eje Fijo', 'Cuerpo Rígido'],
    statement: `Un disco homogéneo de radio $R = 0{,}5\\text{ m}$ y masa $M = 19\\text{ kg}$ gira libremente sin rozamiento alrededor de su eje horizontal fijo $O$. Solidarias y radialmente unidas al borde del disco se encuentran dos barras rígidas de masa despreciable: una vertical hacia arriba de longitud $L_1 = 1\\text{ m}$ con una masa puntual $m_1 = 1\\text{ kg}$ en su extremo, y otra horizontal hacia la derecha de longitud $L_2 = 2\\text{ m}$ con una masa puntual $m_2 = 2\\text{ kg}$ en su extremo. Si el sistema parte del reposo desde esa posición, calcular la rapidez $v_2$ de la masa $m_2$ cuando pasa por su posición más baja.`,
    initialData: [
      {
        label: 'Disco central',
        symbol: 'M,\\; R',
        value: '19 kg ; 0,5 m',
        unit: '-',
        colorKey: 'optics',
        whyThisData: 'Su momento de inercia vale I_disco = (1/2) M R² = 2,375 kg·m² y no cambia su energía potencial.',
        mentionInStatement: '19\\text{ kg}',
      },
      {
        label: 'Masa m₁ y distancia total al eje',
        symbol: 'm_1,\\; r_1',
        value: '1 kg ; 1,5 m',
        unit: '-',
        colorKey: 'distance',
        whyThisData: 'Como L₁ = 1 m parte del borde del disco (R = 0,5 m), la distancia al eje O es r₁ = R + L₁ = 1,5 m.',
        mentionInStatement: '1\\text{ m}',
      },
      {
        label: 'Masa m₂ y distancia total al eje',
        symbol: 'm_2,\\; r_2',
        value: '2 kg ; 2,5 m',
        unit: '-',
        colorKey: 'distance',
        whyThisData: 'Como L₂ = 2 m parte del borde del disco, la distancia al eje O es r₂ = R + L₂ = 2,5 m.',
        mentionInStatement: '2\\text{ m}',
      },
    ],
    simulation: {
      type: 'disc-two-radial-masses',
      discMassKg: 19,
      discRadiusM: 0.5,
      mass1Kg: 1,
      rod1LengthM: 1,
      mass2Kg: 2,
      rod2LengthM: 2,
    },
    glossary: [
      {
        symbol: 'I_O',
        name: 'Inercia total respecto de O',
        description: 'Suma de I_disco + m₁ r₁² + m₂ r₂².',
        value: '17,125 kg·m²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Delta E_{PG}',
        name: 'Variación de energía potencial',
        description: 'Descenso conjunto al girar 90° en sentido horario.',
        value: '-65 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_2',
        name: 'Rapidez de m₂ en la vertical inferior',
        description: 'Velocidad tangencial v₂ = ω r₂ cuando m₂ pasa por el punto más bajo.',
        value: '6,89 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Rotación sin roce alrededor de eje fijo $O$: conservación de energía mecánica $E_{m,f} = E_{m,0}$ con momento de inercia compuesto $I_O = \\frac{1}{2}MR^2 + m_1 r_1^2 + m_2 r_2^2$ (Resumen págs. 29 y 31).',
      referenceSystem: 'Origen en el eje $O$; como las varillas nacen en el borde del disco, $r_1 = R + L_1 = 1{,}5\\text{ m}$ y $r_2 = R + L_2 = 2{,}5\\text{ m}$, con $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Evaluar $I_O$ total $\\rightarrow$ calcular $\\Delta E_{PG}$ cuando el conjunto gira $90^\\circ$ horario $\\rightarrow$ despejar $\\omega$ de $\\frac{1}{2}I_O\\omega^2 = |\\Delta E_{PG}|$ y hallar $v_2 = \\omega r_2$.',
    },
    sections: [
      {
        letter: '',
        title: 'Inercia Compuesta, Descenso de Ambas Masas y Rapidez de m₂',
        questionPrompt: 'Determinar v₂ cuando m₂ alcanza su posición inferior.',
        steps: [
          {
            stepNumber: 1,
            title: 'Distancias Radiales al Eje O y Momento de Inercia Total',
            explanation:
              'Como las barras nacen en el borde del disco ($R = 0{,}5\\text{ m}$), los radios efectivos respecto del eje $O$ son $r_1 = R + L_1 = 1{,}5\\text{ m}$ y $r_2 = R + L_2 = 2{,}5\\text{ m}$. Luego:',
            formulaKatex: 'I_O = \\frac{1}{2} M R^2 + m_1 r_1^2 + m_2 r_2^2',
            substitutionKatex: 'I_O = \\frac{1}{2}(19)(0{,}5)^2 + 1(1{,}5)^2 + 2(2{,}5)^2 = 2{,}375 + 2{,}25 + 12{,}5',
            resultKatex: 'I_O = 17{,}125\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Variación de Energía Potencial tras Girar 90° Horario',
            explanation:
              'Cuando $m_2$ pasa de horizontal derecha a vertical inferior, el sistema rota $90^\\circ$ en sentido horario: $m_2$ desciende $r_2 = 2{,}5\\text{ m}$ y simultáneamente $m_1$ pasa de vertical superior a horizontal derecha, descendiendo $r_1 = 1{,}5\\text{ m}$ ($|g| = 10\\text{ m/s}^2$):',
            formulaKatex: '\\Delta E_{PG} = -m_1 g r_1 - m_2 g r_2',
            substitutionKatex: '\\Delta E_{PG} = -1\\cdot 10\\cdot 1{,}5 - 2\\cdot 10\\cdot 2{,}5 = -15\\text{ J} - 50\\text{ J}',
            resultKatex: '\\Delta E_{PG} = -65\\text{ J}',
          },
          {
            stepNumber: 3,
            title: 'Velocidad Angular y Rapidez Lineal v₂',
            explanation:
              'Igualando $\\frac{1}{2} I_O \\omega^2 = |\\Delta E_{PG}|$ y multiplicando por $r_2 = 2{,}5\\text{ m}$:',
            formulaKatex: '\\omega = \\sqrt{\\frac{2 |\\Delta E_{PG}|}{I_O}} \\quad ; \\quad v_2 = \\omega \\cdot r_2',
            substitutionKatex: '\\omega = \\sqrt{\\frac{2 \\cdot 65}{17{,}125}} = \\sqrt{7{,}5912} \\approx 2{,}7552\\text{ s}^{-1} \\implies v_2 = 2{,}7552 \\cdot 2{,}5\\text{ m}',
            resultKatex: 'v_2 = 6{,}89\\text{ m/s}',
            keyTakeaway: 'Tanto las longitudes L₁ y L₂ para la energía potencial como para el momento de inercia deben sumarse al radio R del disco porque las barras parten del borde.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de la Energía en Sólido Compuesto con Eje Fijo',
      formula: 'I_O = \\frac{1}{2} M R^2 + \\sum m_i (R + L_i)^2 \\quad ; \\quad \\frac{1}{2} I_O \\omega^2 = -\\Delta E_{PG}',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Cálculo de inercia aditiva y balance energético (pp. 28–31)',
    },
    examTraps: [
      {
        title: 'Medir r₁ = 1 m y r₂ = 2 m desde el centro O olvidando sumar R = 0,5 m',
        explanation:
          'Las varillas están fijadas al borde del disco, no a su centro; usar $1\\text{ m}$ y $2\\text{ m}$ cambia tanto $I_O$ como $\\Delta E_{PG}$ y arroja un valor erróneo.',
        mistakeType: 'Error de Lectura Geométrica',
      },
      {
        title: 'Olvidar que m₁ también desciende 1,5 m al girar el sistema 90°',
        explanation:
          'Al estar unidas rígidamente al disco, cuando $m_2$ gira $90^\\circ$ hacia abajo, $m_1$ gira $90^\\circ$ desde arriba hacia la horizontal y aporta $15\\text{ J}$ adicionales.',
        mistakeType: 'Desplazamiento Simultáneo Ignorado',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Dibujen la configuración inicial y la final superpuestas en el mismo esquema: verán de inmediato que ambas masas bajan ($\\Delta y_1 = -1{,}5\\text{ m}$ y $\\Delta y_2 = -2{,}5\\text{ m}$).',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-45',
        author: 'Ezequiel V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿El disco cambia su energía potencial gravitatoria al rotar?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Sofía Benítez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, porque es homogéneo y gira alrededor de su centro geométrico fijo $O$, de manera que la altura de su centro de masa no varía.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$v_2 = 6{,}89\\text{ m/s}$',
      katex: 'v_2 = 6{,}89\\text{ m/s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 46: POLEA Y BLOQUE SOBRE MESA CON ROZAMIENTO FRENANDO EN 0,5 M
  // =========================================================================
  {
    id: 'dinamica-rigido-46',
    unitId: 'dinamica-rigido-2',
    number: 46,
    title: 'Problema 46: Frenado de Bloque y Polea por Rozamiento en Mesa',
    shortTitle: 'Frenado de bloque y polea con roce',
    shortSummary: 'Una polea (I=2 kg·m², R=0,5 m) acoplada a un bloque de 5 kg sobre mesa con roce parte a 3 m/s y frena en 0,5 m; hallar f_r.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 46 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Trabajo de Rozamiento', 'Energía Cinética Total', 'Polea', 'Cuerpo Rígido'],
    statement: `Una polea de momento de inercia $I = 2\\text{ kg}\\cdot\\text{m}^2$ y radio $R = 0{,}5\\text{ m}$ puede girar sin rozamiento alrededor de su eje horizontal fijo. Una cuerda arrollada en ella tira de un bloque de masa $m = 5\\text{ kg}$ que se desliza sobre una mesa horizontal con rozamiento. Si en cierto instante el bloque se mueve con rapidez $v_0 = 3\\text{ m/s}$ y se detiene luego de recorrer $d = 0{,}5\\text{ m}$, determinar el módulo de la fuerza de rozamiento $f_r$ que actúa sobre el bloque.`,
    initialData: [
      {
        label: 'Inercia y radio de la polea',
        symbol: 'I,\\; R',
        value: '2 kg·m² ; 0,5 m',
        unit: '-',
        colorKey: 'optics',
        whyThisData: 'Para v₀ = 3 m/s la polea gira con ω₀ = v₀/R = 6 s⁻¹ y aporta 36 J de energía cinética.',
        mentionInStatement: '2\\text{ kg}\\cdot\\text{m}^2',
      },
      {
        label: 'Masa y rapidez inicial del bloque',
        symbol: 'm,\\; v_0',
        value: '5 kg ; 3 m/s',
        unit: '-',
        colorKey: 'velocity',
        whyThisData: 'Aporta (1/2) m v₀² = 22,5 J de energía traslacional inicial.',
        mentionInStatement: '3\\text{ m/s}',
      },
      {
        label: 'Distancia hasta detenerse',
        symbol: 'd',
        value: '0,5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Trayecto sobre el cual actúa la fuerza de rozamiento para disipar toda la energía cinética.',
        mentionInStatement: '0{,}5\\text{ m}',
      },
    ],
    simulation: {
      type: 'table-block-pulley-braking',
      pulleyInertiaKgM2: 2,
      pulleyRadiusM: 0.5,
      blockMassKg: 5,
      v0Ms: 3,
      stopDistM: 0.5,
    },
    glossary: [
      {
        symbol: '\\omega_0',
        name: 'Velocidad angular inicial de la polea',
        description: 'Rapidez de giro inicial vinculada por ω₀ = v₀ / R.',
        value: '6 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E_{c,0}',
        name: 'Energía cinética inicial del sistema',
        description: 'Suma de energía cinética del bloque (22,5 J) y de la polea (36 J).',
        value: '58,5 J',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Fuerza de rozamiento cinético',
        description: 'Fuerza opuesta al movimiento del bloque sobre la mesa.',
        value: '117 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Teorema del trabajo y la energía mecánica $L_{\\text{FNC}} = \\Delta E_m$ (Resumen pág. 31): el rozamiento cinético sobre el bloque disipa tanto su energía cinética traslacional como la rotacional de la polea.',
      referenceSystem: 'Desplazamiento horizontal ($\\Delta E_{PG} = 0$); ligadura $\\omega_0 = v_0/R$ y sentido de $f_r$ opuesto al avance ($L_{f_r} = -f_r\\,d$).',
      roadmap: 'Sumar $E_{c,0} = \\frac{1}{2}mv_0^2 + \\frac{1}{2}I(v_0/R)^2$ $\\rightarrow$ igualar $-f_r\\,d = 0 - E_{c,0}$ $\\rightarrow$ despejar $f_r$.',
    },
    sections: [
      {
        letter: '',
        title: 'Teorema Trabajo-Energía Mecánica en el Sistema Bloque-Polea',
        questionPrompt: 'Calcular el módulo de la fuerza de rozamiento f_r.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Cinética Inicial del Bloque y de la Polea',
            explanation:
              'Mientras la cuerda permanece tensa sin resbalar sobre la polea, $\\omega_0 = v_0 / R = 3 / 0{,}5 = 6\\text{ s}^{-1}$. Sumando la energía cinética traslacional del bloque y rotacional de la polea:',
            formulaKatex: 'E_{c,0} = \\frac{1}{2} m v_0^2 + \\frac{1}{2} I \\left(\\frac{v_0}{R}\\right)^2',
            substitutionKatex: 'E_{c,0} = \\frac{1}{2}(5\\text{ kg})(3\\text{ m/s})^2 + \\frac{1}{2}(2\\text{ kg}\\cdot\\text{m}^2)(6\\text{ s}^{-1})^2 = 22{,}5\\text{ J} + 36\\text{ J}',
            resultKatex: 'E_{c,0} = 58{,}5\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Disipación Total por Rozamiento',
            explanation:
              'Como el movimiento es horizontal ($\\Delta E_{PG} = 0$) y el sistema se detiene ($E_{c,f} = 0$), aplicamos $L_{\\text{FNC}} = \\Delta E_M$:',
            formulaKatex: '-f_r \\cdot d = 0 - E_{c,0} \\implies f_r = \\frac{E_{c,0}}{d}',
            substitutionKatex: 'f_r = \\frac{58{,}5\\text{ J}}{0{,}5\\text{ m}}',
            resultKatex: 'f_r = 117\\text{ N}',
            keyTakeaway: 'El rozamiento debe frenar no solo al bloque sino también a la polea conectada mediante la tensión de la cuerda.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Rozamiento en Sistema Acoplado',
      formula: 'L_{f_r} = -f_r\\,d = -\\left(\\frac{1}{2} m v_0^2 + \\frac{1}{2} I \\omega_0^2\\right)',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Teorema de fuerzas no conservativas (p. 31)',
    },
    examTraps: [
      {
        title: 'Considerar solo la energía cinética del bloque (22,5 J)',
        explanation:
          'Si se ignora el giro de la polea ($36\\text{ J}$), se obtiene erróneamente $f_r = 45\\text{ N}$.',
        mistakeType: 'Inercia de Polea Ignorada',
      },
      {
        title: 'Confundir el dato I = 2 kg·m² con la masa de la polea',
        explanation:
          'El enunciado brinda directamente el momento de inercia $I$, por lo que NO debe multiplicarse por $\\frac{1}{2}R^2$.',
        mistakeType: 'Lectura Errónea de Dato',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Presten atención a las unidades: si aparece en $\\text{kg}\\cdot\\text{m}^2$ ya es momento de inercia $I$, no masa $M$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-46',
        author: 'Santiago C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Se puede hallar también el coeficiente de roce cinético μ?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No hace falta para el problema, pero como $N = mg = 50\\text{ N}$, implicaría un coeficiente elevado $\\mu = 117/50 = 2{,}34$ (posible en freno o superficie adherente especial).',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$f_r = 117\\text{ N}$',
      katex: 'f_r = 117\\text{ N}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 47: BARRA HOMOGÉNEA QUE SE DESPRENDE DEL EJE AL PASAR LA VERTICAL
  // =========================================================================
  {
    id: 'dinamica-rigido-47',
    unitId: 'dinamica-rigido-2',
    number: 47,
    title: 'Problema 47: Péndulo de Barra Homogénea que se Desprende en la Vertical',
    shortTitle: 'Barra péndulo que se suelta del eje',
    shortSummary: 'Una barra homogénea (L=3 m) con varilla (d=1,5 m) al eje E cae desde la horizontal y se suelta en la vertical; hallar ω tras 1 s.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 47 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Teorema de Steiner', 'Torque Nulo en Caída Libre', 'Conservación de la Energía', 'Cuerpo Rígido'],
    statement: `Una barra rígida homogénea de masa $m$ y longitud $L = 3\\text{ m}$ ($I_{\\text{CM}} = \\frac{1}{12}mL^2$) se encuentra vinculada a un eje horizontal fijo sin rozamiento $E$ mediante una varilla colineal de masa despreciable y longitud $d = 1{,}5\\text{ m}$. El conjunto se suelta desde el reposo en posición horizontal y, al pasar exactamente por la posición vertical inferior, la barra se desprende del eje $E$. Determinar el módulo de la velocidad angular $\\omega$ de la barra $1\\text{ s}$ después de haber pasado por la posición vertical.`,
    initialData: [
      {
        label: 'Longitud de la barra homogénea',
        symbol: 'L',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Fija I_CM = (1/12) m L² = 0,75 m y ubica el CM a L/2 = 1,5 m del extremo próximo.',
        mentionInStatement: '3\\text{ m}',
      },
      {
        label: 'Longitud de la varilla sin masa',
        symbol: 'd',
        value: '1,5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Separa el extremo de la barra respecto del eje E, de modo que r_CM = d + L/2 = 3 m.',
        mentionInStatement: '1{,}5\\text{ m}',
      },
      {
        label: 'Tiempo posterior al desprendimiento',
        symbol: 't',
        value: '1',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Durante la caída libre solo actúa el peso en el CM, por lo que el torque respecto del CM es nulo.',
        mentionInStatement: '1\\text{ s}',
      },
    ],
    simulation: {
      type: 'rod-pendulum-detachment',
      rodLengthM: 3,
      offsetLengthM: 1.5,
      postDetachTimeS: 1,
      gMs2: 10,
    },
    glossary: [
      {
        symbol: 'r_{\\text{CM}}',
        name: 'Distancia del CM al eje E',
        description: 'Suma de la varilla d y la mitad de la barra L/2.',
        value: '3 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_E',
        name: 'Momento de inercia respecto de E',
        description: 'Calculado por el teorema de Steiner: I_CM + m r_CM².',
        value: '9,75·m kg·m²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega',
        name: 'Velocidad angular constante en vuelo',
        description: 'Rapidez angular al pasar por la vertical, conservada tras soltarse.',
        value: '2,48 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    strategy: {
      phenomenon: 'Dos etapas: de la horizontal a la vertical conserva energía ($E_{m,f} = E_{m,0}$) con inercia de Steiner $I_E = I_{\\text{CM}} + m\\,r_{\\text{CM}}^2$ (pág. 28); tras desprenderse, el peso pasa por el CM ($M_{F,\\text{CM}} = 0 \\implies \\omega = \\text{cte}$).',
      referenceSystem: 'Eje $E$ fijo en la primera etapa con $r_{\\text{CM}} = d + L/2 = 3\\text{ m}$ y $|g| = 10\\text{ m/s}^2$; tras soltarse, eje libre en el CM.',
      roadmap: 'Hallar $I_E$ por Steiner $\\rightarrow$ despejar $\\omega_0$ en la vertical desde $\\frac{1}{2}I_E\\omega_0^2 = m g r_{\\text{CM}}$ $\\rightarrow$ justificar $\\omega(1\\text{ s}) = \\omega_0$ por $M_{F,\\text{CM}} = 0$.',
    },
    sections: [
      {
        letter: '',
        title: 'Velocidad Angular en la Vertical (Steiner) e Invariancia en Caída Libre',
        questionPrompt: 'Determinar ω de la barra 1 s después de soltarse en la vertical.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento de Inercia respecto del Eje E mediante Steiner',
            explanation:
              'El centro de masa de la barra homogénea está en su punto medio, a una distancia $r_{\\text{CM}} = d + \\frac{L}{2} = 1{,}5\\text{ m} + 1{,}5\\text{ m} = 3\\text{ m}$ del eje $E$. Aplicando el teorema de Steiner:',
            formulaKatex: 'I_E = I_{\\text{CM}} + m\\,r_{\\text{CM}}^2 = \\frac{1}{12} m L^2 + m\\,r_{\\text{CM}}^2',
            substitutionKatex: 'I_E = \\frac{1}{12} m (3)^2 + m (3)^2 = 0{,}75\\,m + 9\\,m',
            resultKatex: 'I_E = 9{,}75\\,m \\;\\text{kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Velocidad Angular al Pasar por la Posición Vertical',
            explanation:
              'Desde la horizontal hasta la vertical inferior el CM desciende una altura $r_{\\text{CM}} = 3\\text{ m}$. Por conservación de la energía mecánica ($|g| = 10\\text{ m/s}^2$):',
            formulaKatex: 'm g r_{\\text{CM}} = \\frac{1}{2} I_E \\omega_0^2 \\implies \\omega_0 = \\sqrt{\\frac{2 m g r_{\\text{CM}}}{I_E}}',
            substitutionKatex: '\\omega_0 = \\sqrt{\\frac{2 \\cdot m \\cdot 10\\text{ m/s}^2 \\cdot 3\\text{ m}}{9{,}75\\,m}} = \\sqrt{\\frac{60}{9{,}75}}\\text{ s}^{-1}',
            resultKatex: '\\omega_0 \\approx 2{,}4807\\text{ s}^{-1}',
          },
          {
            stepNumber: 3,
            title: 'Velocidad Angular 1 s después de Desprenderse',
            explanation:
              'Una vez que la barra se desprende en la vertical, la única fuerza externa que actúa durante la caída libre es el peso $m\\vec{g}$ aplicado en el centro de masa. Su brazo de palanca respecto del CM es nulo:',
            formulaKatex: '\\sum M_{F,\\text{CM}} = 0 \\implies \\gamma = 0 \\implies \\omega(t) = \\omega_0 = \\text{cte}',
            substitutionKatex: '\\omega(1\\text{ s}) = \\omega_0',
            resultKatex: '\\omega = 2{,}48\\text{ s}^{-1}',
            keyTakeaway: 'Durante la caída libre de un cuerpo rígido el CM describe una parábola, mientras el cuerpo gira alrededor del CM con velocidad angular constante.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Steiner y Rotación Libre bajo Gravedad',
      formula: 'I_E = I_{\\text{CM}} + m r_{\\text{CM}}^2 \\quad ; \\quad \\sum \\vec{M}_{F,\\text{CM}} = \\vec{0} \\implies \\vec{\\omega} = \\text{cte}',
      canonDoc: 'Resumen Oficial UTN FRBA — Teoremas de Conservación del Cuerpo Rígido',
      canonPage: 'Teorema de Steiner y conservación del momento angular respecto al CM (pp. 28, 33)',
    },
    examTraps: [
      {
        title: 'Calcular I_E como (1/3) m L² como si el eje estuviera en el extremo de la barra',
        explanation:
          'Entre el eje $E$ y la barra hay una varilla sin masa de $1{,}5\\text{ m}$; debe usarse Steiner con $r_{\\text{CM}} = 3\\text{ m}$ para obtener $I_E = 9{,}75\\,m$.',
        mistakeType: 'Error al Aplicar Steiner',
      },
      {
        title: 'Suponer que el peso acelera angularmente la barra luego de desprenderse',
        explanation:
          'El peso está aplicado en el centro de masa, por lo que no produce momento de fuerzas respecto del CM ($M_{F,\\text{CM}} = 0$); tras soltarse, la barra sigue girando con $\\omega = 2{,}48\\text{ s}^{-1}$ constante.',
        mistakeType: 'Momento del Peso en el CM',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'El dato $t = 1\\text{ s}$ sirve para poner a prueba el concepto físico: mientras cae libremente en el aire, un cuerpo rígido conserva tanto su momento angular respecto del CM como su rapidez angular $\\omega$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-47',
        author: 'Bruno T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la barra no cambia su velocidad angular si la gravedad la acelera hacia abajo?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Gabriel Torres',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque la fuerza peso actúa igualmente sobre cada elemento de masa, resultando equivalente a una sola fuerza aplicada en el CM; por ello acelera linealmente al CM ($\\vec{a}_{\\text{CM}} = \\vec{g}$), pero produce torque nulo alrededor de dicho punto.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\omega = 2{,}48\\text{ s}^{-1}$ (constante tras el desprendimiento)',
      katex: '\\omega = 2{,}48\\text{ s}^{-1}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
