import { Exercise } from '@/types/exercise';

export const DINAMICA_RIGIDO_P48_P62: Exercise[] = [
  // =========================================================================
  // PROBLEMA 48: CILINDRO EN PLANO INCLINADO SOSTENIDO POR CUERDA TANGENTE
  // =========================================================================
  {
    id: 'dinamica-rigido-48',
    unitId: 'dinamica-rigido-2',
    number: 48,
    title: 'Problema 48: Cilindro en Equilibrio sobre Plano Inclinado con Cuerda Tangente',
    shortTitle: 'Cilindro en equilibrio con cuerda',
    shortSummary:
      'Un cilindro de masa M y radio r descansa en un plano inclinado sostenido por una cuerda tangente superior; hallar el roce mínimo y la tensión.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 48 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Estática del Rígido', 'Plano Inclinado', 'Rozamiento Estático', 'Torque Nulo'],
    statement: `Un cilindro homogéneo de masa $M$ y radio $r$ se encuentra en reposo sobre un plano inclinado de ángulo $\\alpha$, sostenido por una cuerda paralela al plano y tangente a su generatriz superior.
a) Calcular el coeficiente de rozamiento estático mínimo $\\mu_{e,\\text{mín}}$ necesario para que el cilindro no deslice.
b) Determinar el módulo de la tensión $T$ de la cuerda en equilibrio.`,
    initialData: [
      {
        label: 'Masa y radio del cilindro',
        symbol: 'M, r',
        value: 'Simbólico',
        unit: 'kg, m',
        colorKey: 'distance',
        whyThisData: 'Parámetros geométricos e inerciales del cilindro; se cancelan al calcular el coeficiente de roce adimensional.',
        mentionInStatement: 'M$ y radio $r',
      },
      {
        label: 'Ángulo del plano inclinado',
        symbol: '\\alpha',
        value: '\\alpha',
        unit: 'rad / °',
        colorKey: 'optics',
        whyThisData: 'Fija la descomposición del peso $Mg$ paralela ($Mg\\sin\\alpha$) y perpendicular ($Mg\\cos\\alpha$) al plano.',
        mentionInStatement: '\\alpha',
      },
    ],
    simulation: {
      type: 'cylinder-incline-tangent-rope',
      massKg: 10,
      radiusM: 0.3,
      angleDeg: 37,
    },
    glossary: [
      {
        symbol: '\\mu_{e,\\text{mín}}',
        name: 'Coeficiente de roce estático mínimo',
        description: 'Valor umbral por debajo del cual la fuerza de roce disponible no iguala a la tensión.',
        value: '0,5 tan α',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Tensión de la cuerda superior',
        description: 'Fuerza ejercida tangencialmente en la parte superior del cilindro paralela al plano.',
        value: '0,5 M g sen α',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Equilibrio Rototraslacional y Roce Estático Mínimo',
        questionPrompt: 'Determinar $\\mu_{e,\\text{mín}}$ para impedir el deslizamiento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Momentos respecto del Centro de Masa',
            explanation:
              'En equilibrio estático ($a_{\\text{CM}} = 0$, $\\gamma = 0$), tanto el peso $M\\vec{g}$ como la normal $\\vec{N}$ pasan por el CM, mientras que $T$ y $f_r$ actúan a distancia $r$ generando torques opuestos:',
            formulaKatex: '\\sum M_F^{\\text{CM}} = T\\,r - f_r\\,r = 0 \\implies f_r = T',
            didacticNotes: [
              'El sentido de $\\vec{f}_r$ apunta plano arriba, oponiéndose al giro que provocaría la cuerda al retener el borde superior.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones de Fuerza en Ejes Paralelo y Normal',
            explanation:
              'Planteamos el equilibrio de traslación a lo largo del plano ($X^+$ descendiendo) y en la dirección perpendicular ($Y^+$ saliente):',
            formulaKatex: 'Mg\\sin\\alpha - T - f_r = 0 \\quad ; \\quad N - Mg\\cos\\alpha = 0',
            substitutionKatex: 'f_r = T = \\frac{1}{2}Mg\\sin\\alpha \\quad ; \\quad N = Mg\\cos\\alpha',
          },
          {
            stepNumber: 3,
            title: 'Condición Límite de Rozamiento Estático',
            explanation:
              'Imponemos la desigualdad del rozamiento estático $f_r \\le \\mu_e N$ para hallar el valor mínimo requerido:',
            formulaKatex: 'f_r \\le \\mu_e N \\implies \\frac{1}{2}Mg\\sin\\alpha \\le \\mu_e Mg\\cos\\alpha',
            resultKatex: '\\mu_{e,\\text{mín}} = 0{,}5\\tan\\alpha',
            keyTakeaway: 'El equilibrio rotacional fuerza que la tensión y el rozamiento compartan exactamente la mitad de la componente peso paralela al plano.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tensión de la Cuerda',
        questionPrompt: 'Calcular el módulo de la tensión $T$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución Directa de la Tensión',
            explanation:
              'De la igualdad $T = f_r$ y $T + f_r = Mg\\sin\\alpha$ obtenida en el inciso anterior:',
            formulaKatex: '2T = Mg\\sin\\alpha',
            resultKatex: 'T = 0{,}5\\,Mg\\sin\\alpha',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condiciones Cardinales de Equilibrio del Rígido',
      formula: '\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\quad ; \\quad \\sum \\vec{M}_F^O = \\vec{0} \\quad ; \\quad f_r \\le \\mu_e N',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad IX — Equilibrio del cuerpo rígido (p. 28)',
    },
    examTraps: [
      {
        title: 'Suponer que T soporta todo el peso paralelo Mg sen α',
        explanation:
          'Si $T = Mg\\sin\\alpha$, entonces $f_r = 0$ y la cuerda ejercería un torque neto $Tr \\neq 0$ haciendo girar al cilindro.',
        mistakeType: 'Error de Equilibrio Rotacional',
      },
      {
        title: 'Dibujar el rozamiento hacia abajo del plano',
        explanation:
          'La cuerda tira hacia arriba desde el borde superior (torque horario si el plano baja a la izquierda); para equilibrar momentos, $\\vec{f}_r$ en la base también debe apuntar hacia arriba.',
        mistakeType: 'Signo de Fuerza de Roce',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Tomar momentos respecto del punto de contacto con el plano elimina $f_r$ y $N$ directamente: $T(2r) - (Mg\\sin\\alpha)r = 0 \\Rightarrow T = 0{,}5 Mg\\sin\\alpha$ en una línea.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-48',
        author: 'Lucía P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cambia el resultado de $\\mu_{e,\\text{mín}}$ si el cuerpo fuese un aro o una esfera en lugar de un cilindro?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No cambia, porque en estática $\\gamma = 0$ y el momento de inercia $I_{\\text{CM}}$ no interviene en la ecuación de equilibrio.',
            votes: 15,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Equilibrio estático del rígido: $\\sum\\vec{F}_{\\text{ext}} = \\vec{0}$ y $\\sum M_F^{\\text{CM}} = 0$ obligan a que $T = f_r$ y fijan $\\mu_{e,\\text{mín}}$ por $f_r \\le \\mu_e N$.',
      referenceSystem: 'Eje $+x$ paralelo al plano descendiendo, $+y$ normal saliente al plano de ángulo $\\alpha$ y momentos respecto del $\\text{CM}$.',
      roadmap: 'Plantear $\\sum M_F^{\\text{CM}} = 0 \\implies T = f_r$ → usar $\\sum F_x = 0$ para hallar $T$ → imponer $f_r \\le \\mu_e N$ para despejar $\\mu_{e,\\text{mín}}$.',
    },
    finalAnswer: {
      text: 'a) $\\mu_{e,\\text{mín}} = 0{,}5\\tan\\alpha$ ; b) $T = 0{,}5\\,Mg\\sin\\alpha$',
      katex: '\\text{a) } \\mu_{e,\\text{mín}} = 0{,}5\\tan\\alpha \\quad ; \\quad \\text{b) } T = 0{,}5\\,Mg\\sin\\alpha',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 49: BLOQUE EN PLANO LISO + POLEA CILÍNDRICA + RESORTE
  // =========================================================================
  {
    id: 'dinamica-rigido-49',
    unitId: 'dinamica-rigido-2',
    number: 49,
    title: 'Problema 49: Bloque en Plano Liso, Polea Cilíndrica y Resorte',
    shortTitle: 'Bloque, polea cilíndrica y resorte',
    shortSummary:
      'Un bloque desciende por un plano liso de 37° unido por una polea cilíndrica a un resorte; hallar su rapidez tras desplazarse 0,5 metros.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 49 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Conservación de Energía', 'Polea Cilíndrica', 'Resorte', 'Plano Inclinado Liso'],
    statement: `Un bloque de masa $m_1 = 1\\text{ kg}$ descansa sobre un plano inclinado liso de $37^\\circ$, unido mediante una cuerda inextensible y sin masa que pasa por una polea cilíndrica maciza de masa $M = 2\\text{ kg}$ (sin rozamiento en su eje) a un resorte ideal de constante $k = 16\\text{ N/m}$ inicialmente sin deformar. Si el sistema parte del reposo, calcular la rapidez del bloque luego de descender $0{,}5\\text{ m}$ a lo largo del plano.`,
    initialData: [
      {
        label: 'Masa del bloque',
        symbol: 'm_1',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Aporta la variación de energía potencial gravitatoria al descender por el plano inclinado.',
        mentionInStatement: 'm_1 = 1\\text{ kg}',
      },
      {
        label: 'Masa de la polea cilíndrica',
        symbol: 'M',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Polea maciza con $I = \\frac{1}{2}MR^2$; su masa inercial efectiva para la traslación de la cuerda es $M/2 = 1\\text{ kg}$.',
        mentionInStatement: 'M = 2\\text{ kg}',
      },
      {
        label: 'Ángulo del plano liso',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'En la terna canónica UTN, $\\sin 37^\\circ = 0{,}6$, por lo que $h = d\\sin 37^\\circ = 0{,}3\\text{ m}$.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Constante elástica y descenso',
        symbol: 'k, d',
        value: '16 / 0,5',
        unit: 'N/m, m',
        colorKey: 'distance',
        whyThisData: 'Fijan el estiramiento del resorte $x = d = 0{,}5\\text{ m}$ y su energía elástica almacenada $\\frac{1}{2}kd^2$.',
        mentionInStatement: 'k = 16\\text{ N/m}',
      },
    ],
    simulation: {
      type: 'incline-pulley-spring-block',
      blockMassKg: 1,
      pulleyMassKg: 2,
      angleDeg: 37,
      springK: 16,
      displacementM: 0.5,
    },
    glossary: [
      {
        symbol: 'v',
        name: 'Rapidez del bloque a d = 0,5 m',
        description: 'Velocidad compartida por el bloque y la periferia de la polea ($v = \\omega R$).',
        value: '1 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Conservación de la Energía Mecánica del Sistema',
        questionPrompt: 'Hallar la rapidez $v$ del bloque luego de descender $d = 0{,}5\\text{ m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Fuerzas No Conservativas',
            explanation:
              'El plano es liso, el eje de la polea no presenta rozamiento y la normal ni las fuerzas internas de la cuerda realizan trabajo neto. Luego se conserva la energía mecánica ($L_{\\text{FNC}} = 0 \\Rightarrow \\Delta E_M = 0$).',
            formulaKatex: '\\Delta E_c + \\Delta E_{PG} + \\Delta E_{PE} = 0',
          },
          {
            stepNumber: 2,
            title: 'Expresión de la Energía Cinética y Potencial',
            explanation:
              'Como la cuerda no desliza sobre la polea ($v = \\omega R$) y $I = \\frac{1}{2}MR^2$, la energía cinética total es:',
            formulaKatex: 'E_c = \\frac{1}{2}m_1 v^2 + \\frac{1}{2}\\left(\\frac{1}{2}MR^2\\right)\\left(\\frac{v}{R}\\right)^2 = \\frac{1}{2}\\left(m_1 + \\frac{M}{2}\\right)v^2',
            didacticNotes: [
              'El radio $R$ de la polea se cancela automáticamente en la relación energética.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Sustitución Numérica (|g| = 10 m/s²)',
            explanation:
              'Al descender $d = 0{,}5\\text{ m}$, el bloque baja $h = d\\sin 37^\\circ = 0{,}5 \\cdot 0{,}6 = 0{,}3\\text{ m}$ y el resorte se estira $x = 0{,}5\\text{ m}$:',
            formulaKatex: 'm_1 g d\\sin 37^\\circ - \\frac{1}{2}k d^2 = \\frac{1}{2}\\left(m_1 + \\frac{M}{2}\\right)v^2',
            substitutionKatex: '1 \\cdot 10 \\cdot 0{,}5 \\cdot 0{,}6 - \\frac{1}{2} \\cdot 16 \\cdot (0{,}5)^2 = \\frac{1}{2}(1 + 1)v^2 \\implies 3 - 2 = v^2',
            resultKatex: 'v = 1\\text{ m/s}',
            keyTakeaway: 'El trabajo del peso entrega $3\\text{ J}$, de los cuales $2\\text{ J}$ se acumulan en el resorte y $1\\text{ J}$ se reparte en partes iguales entre el bloque y la polea.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de la Energía Mecánica con Rotación',
      formula: '\\Delta E_c + \\Delta E_{PG} + \\Delta E_{PE} = L_{\\text{FNC}} \\quad ; \\quad E_{c,\\text{polea}} = \\frac{1}{2}I\\omega^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad IX — Teorema de conservación de la energía mecánica (p. 31)',
    },
    examTraps: [
      {
        title: 'Omitir la energía cinética rotacional de la polea',
        explanation:
          'Tratar la polea como ideal sin masa da $\\frac{1}{2}(1)v^2 = 1 \\Rightarrow v = \\sqrt{2} \\approx 1{,}41\\text{ m/s}$, ignorando la mitad de la inercia del sistema.',
        mistakeType: 'Inercia Rotacional Omitida',
      },
      {
        title: 'Tomar h = d en vez de h = d sen 37°',
        explanation:
          'El descenso vertical es la proyección del desplazamiento sobre la vertical: $0{,}5\\sin 37^\\circ = 0{,}3\\text{ m}$.',
        mistakeType: 'Error Geométrico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Cuando haya un resorte, nunca usen cinemática de aceleración constante porque la fuerza elástica varía con el desplazamiento; apliquen directamente conservación de la energía mecánica.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-49',
        author: 'Tomás V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Necesitamos conocer el radio $R$ de la polea para resolverlo?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, porque $I\\omega^2 = (\\frac{1}{2}MR^2)(v/R)^2 = \\frac{1}{2}Mv^2$ es independiente del radio $R$.',
            votes: 13,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Plano liso, polea sin roce y resorte ideal: $L_{\\text{FNC}} = 0$, luego $E_{mf} = E_{m0}$ incluyendo la energía cinética rotacional de la polea.',
      referenceSystem: 'Nivel $h = 0$ en la posición inicial ($d = 0$, $\\Delta x = 0$), ligadura $v = \\omega R$, terna $3$-$4$-$5$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Escribir $E_c = \\frac{1}{2}(m_1 + M/2)v^2$ → igualar $\\Delta E_c + \\Delta E_{PG} + \\Delta E_{PE} = 0$ en $d = 0{,}5\\text{ m}$ → despejar $v$.',
    },
    finalAnswer: {
      text: '$v = 1\\text{ m/s}$',
      katex: 'v = 1\\text{ m/s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 50: DISCO EN MESA LISA E IMPULSO ANGULAR
  // =========================================================================
  {
    id: 'dinamica-rigido-50',
    unitId: 'dinamica-rigido-2',
    number: 50,
    title: 'Problema 50: Impulso Angular y Momento de Inercia de un Disco',
    shortTitle: 'Impulso angular sobre disco horizontal',
    shortSummary:
      'Un disco en mesa lisa acelera de 20 a 100 s⁻¹ por una fuerza tangencial constante durante 1 s; hallar el impulso angular y su inercia.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 50 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Impulso Angular', 'Momento Cinético', 'Momento de Inercia', 'Disco'],
    statement: `Un disco de radio $R = 0{,}2\\text{ m}$ gira sobre una mesa horizontal lisa alrededor de un eje vertical fijo que pasa por su centro con velocidad angular inicial $\\omega_0 = 20\\text{ s}^{-1}$ en sentido horario. Se le aplica durante $\\Delta t = 1\\text{ s}$ una fuerza tangencial constante de módulo $F = 30\\text{ N}$ que aumenta su rapidez de giro hasta $\\omega_f = 100\\text{ s}^{-1}$.
a) Calcular el módulo del impulso angular $I_{MF}$ recibido por el disco.
b) Hallar el momento de inercia $I$ del disco respecto de su eje de rotación.`,
    initialData: [
      {
        label: 'Radio del disco',
        symbol: 'R',
        value: '0,2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Brazo de palanca perpendicular de la fuerza tangencial para calcular el momento $M_F = F R$.',
        mentionInStatement: 'R = 0{,}2\\text{ m}',
      },
      {
        label: 'Velocidades angulares inicial y final',
        symbol: '\\omega_0, \\omega_f',
        value: '20 / 100',
        unit: 's⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Fijan la variación de velocidad angular $\\Delta\\omega = 80\\text{ s}^{-1}$ en sentido horario.',
        mentionInStatement: '\\omega_0 = 20\\text{ s}^{-1}',
      },
      {
        label: 'Fuerza tangencial y duración',
        symbol: 'F, \\Delta t',
        value: '30 / 1',
        unit: 'N, s',
        colorKey: 'force',
        whyThisData: 'Determinan el impulso angular aplicado mediante $\\vec{I}_{MF,\\Delta t}^O = \\vec{M}_F^O \\Delta t$.',
        mentionInStatement: 'F = 30\\text{ N}',
      },
    ],
    simulation: {
      type: 'disc-tangential-impulse',
      radiusM: 0.2,
      omega0RadS: 20,
      omegaFRadS: 100,
      forceN: 30,
      durationS: 1,
    },
    glossary: [
      {
        symbol: 'I_{MF}',
        name: 'Impulso angular respecto del eje',
        description: 'Integral temporal del momento de la fuerza externa aplicada.',
        value: '6 N·m·s',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I',
        name: 'Momento de inercia del disco',
        description: 'Inercia rotacional obtenida del cociente entre el impulso angular y Δω.',
        value: '0,075 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo del Impulso Angular',
        questionPrompt: 'Calcular el módulo del impulso angular $I_{MF}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento de la Fuerza Tangencial e Impulso Angular',
            explanation:
              'Como la fuerza tangencial constante es perpendicular al radio en todo instante, su momento respecto del centro $O$ vale $M_F = F\\cdot R$ (entrante, en el sentido horario de $\\vec{\\omega}$). El impulso angular en $\\Delta t = 1\\text{ s}$ resulta:',
            formulaKatex: '\\vec{I}_{MF,\\Delta t}^O = \\int_{t_0}^{t_f} \\vec{M}_F^O\\,dt = (F\\cdot R\\cdot \\Delta t)\\,(-\\check{k})',
            substitutionKatex: 'I_{MF} = 30\\text{ N} \\cdot 0{,}2\\text{ m} \\cdot 1\\text{ s}',
            resultKatex: 'I_{MF} = 6\\text{ N}\\cdot\\text{m}\\cdot\\text{s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Momento de Inercia del Disco',
        questionPrompt: 'Determinar el momento de inercia $I$ del disco.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema del Impulso Angular y Momento Cinético',
            explanation:
              'Aplicamos el teorema canónico $\\vec{I}_{MF,\\Delta t}^O = \\Delta\\vec{L}_O = I(\\vec{\\omega}_f - \\vec{\\omega}_0)$ proyectado en la dirección horaria:',
            formulaKatex: 'I_{MF} = I\\,(\\omega_f - \\omega_0) \\implies I = \\frac{I_{MF}}{\\omega_f - \\omega_0}',
            substitutionKatex: 'I = \\frac{6\\text{ N}\\cdot\\text{m}\\cdot\\text{s}}{(100 - 20)\\text{ s}^{-1}} = \\frac{6}{80}\\text{ kg}\\cdot\\text{m}^2',
            resultKatex: 'I = 0{,}075\\text{ kg}\\cdot\\text{m}^2',
            keyTakeaway: 'Este teorema permite hallar $I$ directamente sin necesitar la masa del disco (aunque si fuese homogéneo daría $M = 2I/R^2 = 3{,}75\\text{ kg}$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema del Impulso Angular',
      formula: '\\vec{I}_{MF,\\Delta t}^O = \\int_{t_0}^{t_f} \\vec{M}_F^O\\,dt = \\Delta\\vec{L}_{\\text{CR}}^O = I_O\\Delta\\vec{\\omega}',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Impulso angular y momento cinético (p. 32)',
    },
    examTraps: [
      {
        title: 'Usar ωf en lugar de Δω = ωf − ω0',
        explanation:
          'El disco no parte del reposo sino con $\\omega_0 = 20\\text{ s}^{-1}$. Dividir por $100$ en vez de $80$ arroja un $I = 0{,}06\\text{ kg}\\cdot\\text{m}^2$ incorrecto.',
        mistakeType: 'Condición Inicial Omitida',
      },
      {
        title: 'Confundir impulso lineal F·Δt con impulso angular F·R·Δt',
        explanation:
          'Olvidar multiplicar por el brazo $R = 0{,}2\\text{ m}$ entrega un resultado en $\\text{N}\\cdot\\text{s}$ cinco veces mayor.',
        mistakeType: 'Error Dimensional',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Verifiquen siempre la consistencia dimensional del impulso angular: $[\\text{N}\\cdot\\text{m}\\cdot\\text{s}] = [\\text{kg}\\cdot\\text{m}^2/\\text{s}] = [I\\cdot\\omega]$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-50',
        author: 'Federico L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿El impulso angular tiene el mismo signo que $\\omega$ si frena o si acelera?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Si acelera el giro, $\\vec{I}_{MF}$ tiene el mismo sentido que $\\vec{\\omega}$; si frena, tiene sentido opuesto.',
            votes: 10,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Fuerza tangencial constante durante $\\Delta t$: aplicamos el teorema momento–impulso angular $\\vec{I}_{MF,\\Delta t}^O = \\Delta\\vec{L}_O = I_O\\Delta\\vec{\\omega}$.',
      referenceSystem: 'Eje fijo vertical por el centro $O$ del disco ($R = 0{,}2\\text{ m}$); sentido positivo horario coincidente con $\\omega_0$, $\\omega_f$ y el momento de $\\vec{F}$.',
      roadmap: 'a) Calcular $I_{MF} = F\\cdot R\\cdot\\Delta t$ → b) despejar $I = I_{MF}/(\\omega_f - \\omega_0)$.',
    },
    finalAnswer: {
      text: 'a) $I_{MF} = 6\\text{ N}\\cdot\\text{m}\\cdot\\text{s}$ ; b) $I = 0{,}075\\text{ kg}\\cdot\\text{m}^2$',
      katex: '\\text{a) } I_{MF} = 6\\text{ N}\\cdot\\text{m}\\cdot\\text{s} \\quad ; \\quad \\text{b) } I = 0{,}075\\text{ kg}\\cdot\\text{m}^2',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 51: HOMBRE EN PLATAFORMA GIRATORIA QUE RECOGE LOS BRAZOS
  // =========================================================================
  {
    id: 'dinamica-rigido-51',
    unitId: 'dinamica-rigido-2',
    number: 51,
    title: 'Problema 51: Conservación de L en Plataforma Giratoria',
    shortTitle: 'Plataforma giratoria: brazos recogidos',
    shortSummary:
      'Un hombre sobre una plataforma giratoria sin roce reduce su momento de inercia de 6 a 4 kg·m²; calcular la velocidad angular final y el trabajo.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 51 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Conservación de Momento Angular', 'Trabajo Interno', 'Plataforma Giratoria'],
    statement: `Un hombre se encuentra parado sobre una plataforma giratoria sin rozamiento sosteniendo dos pesas con los brazos extendidos. El conjunto gira inicialmente a $f_0 = 1\\text{ r.p.m.}$ y posee un momento de inercia $I_0 = 6\\text{ kg}\\cdot\\text{m}^2$. Al recoger los brazos hacia el cuerpo, el momento de inercia disminuye a $I_f = 4\\text{ kg}\\cdot\\text{m}^2$.
a) Hallar la velocidad angular final $\\omega_f$ del sistema.
b) Calcular el trabajo $L_F$ realizado por las fuerzas musculares internas.`,
    initialData: [
      {
        label: 'Frecuencia angular inicial',
        symbol: 'f_0',
        value: '1',
        unit: 'r.p.m.',
        colorKey: 'velocity',
        whyThisData: 'Equivale a $\\omega_0 = \\frac{2\\pi}{60} = \\frac{\\pi}{30}\\text{ s}^{-1}$.',
        mentionInStatement: 'f_0 = 1\\text{ r.p.m.}',
      },
      {
        label: 'Momentos de inercia inicial y final',
        symbol: 'I_0, I_f',
        value: '6 → 4',
        unit: 'kg·m²',
        colorKey: 'distance',
        whyThisData: 'La reducción interna de $I$ conserva $\\vec{L}$ pero incrementa la energía cinética rotacional.',
        mentionInStatement: 'I_0 = 6\\text{ kg}\\cdot\\text{m}^2',
      },
    ],
    simulation: {
      type: 'rotating-platform-arms-in',
      initialRpm: 1,
      initialInertiaKgM2: 6,
      finalInertiaKgM2: 4,
    },
    glossary: [
      {
        symbol: '\\omega_f',
        name: 'Velocidad angular final',
        description: 'Rapidez angular tras disminuir el momento de inercia conservando L.',
        value: '0,157 s⁻¹ (π/20)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_F',
        name: 'Trabajo de fuerzas internas',
        description: 'Aporte mecánico muscular igual al incremento de energía cinética ΔEc.',
        value: '0,0164 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular Final por Conservación de L',
        questionPrompt: 'Calcular $\\omega_f$ al disminuir la inercia a $I_f = 4\\text{ kg}\\cdot\\text{m}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de r.p.m. a s⁻¹',
            explanation: 'Pasamos la frecuencia inicial a radianes por segundo:',
            formulaKatex: '\\omega_0 = \\frac{2\\pi f_0}{60}',
            substitutionKatex: '\\omega_0 = \\frac{2\\pi \\cdot 1}{60}\\text{ s}^{-1} = \\frac{\\pi}{30}\\text{ s}^{-1} \\approx 0{,}1047\\text{ s}^{-1}',
          },
          {
            stepNumber: 2,
            title: 'Conservación del Momento Cinético Axial',
            explanation:
              'Al no haber rozamiento en el eje vertical, el momento de todas las fuerzas externas (peso y reacción normal del eje) respecto del eje de giro es nulo, por lo que $\\vec{L}_z$ permanece constante:',
            formulaKatex: '\\sum M_{F,\\text{ext}}^z = 0 \\implies I_0 \\omega_0 = I_f \\omega_f',
            substitutionKatex: '6\\cdot\\frac{\\pi}{30} = 4\\cdot\\omega_f \\implies \\omega_f = \\frac{6}{4}\\cdot\\frac{\\pi}{30}',
            resultKatex: '\\omega_f = \\frac{\\pi}{20}\\text{ s}^{-1} \\approx 0{,}157\\text{ s}^{-1}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Trabajo Realizado por las Fuerzas Internas',
        questionPrompt: 'Calcular el trabajo $L_F$ efectuado por el hombre.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema de las Fuerzas Vivas (Trabajo-Energía Cinética)',
            explanation:
              'Las fuerzas externas (peso y vínculo) no realizan trabajo. Por lo tanto, el trabajo de las fuerzas internas musculares es exactamente igual a la variación de energía cinética del sistema:',
            formulaKatex: 'L_F = \\Delta E_c = \\frac{1}{2}I_f\\omega_f^2 - \\frac{1}{2}I_0\\omega_0^2',
            substitutionKatex: 'L_F = \\frac{1}{2}\\cdot 4\\cdot\\left(\\frac{\\pi}{20}\\right)^2 - \\frac{1}{2}\\cdot 6\\cdot\\left(\\frac{\\pi}{30}\\right)^2 = \\frac{\\pi^2}{200} - \\frac{\\pi^2}{300} = \\frac{\\pi^2}{600}\\text{ J}',
            resultKatex: 'L_F \\approx 0{,}01645\\text{ J} \\approx 0{,}0164\\text{ J}',
            keyTakeaway: 'A diferencia del momento cinético, las fuerzas internas sí pueden variar la energía cinética total realizando trabajo positivo al acercar las masas al eje.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de L y Variación de Energía por Fuerzas Internas',
      formula: 'I_0 \\omega_0 = I_f \\omega_f \\quad ; \\quad L_{F,\\text{int}} = \\Delta E_c = \\frac{L^2}{2}\\left(\\frac{1}{I_f} - \\frac{1}{I_0}\\right)',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Conservación del momento cinético (p. 33)',
    },
    examTraps: [
      {
        title: 'Suponer que se conserva también la energía cinética',
        explanation:
          'Al conservarse $L$, $E_c = L^2 / (2I)$ aumenta inversamente con $I$; afirmar $\\Delta E_c = 0$ da erróneamente $L_F = 0$.',
        mistakeType: 'Confusión de Invariantes',
      },
      {
        title: 'Dejar f0 en r.p.m. al calcular el trabajo en Joules',
        explanation:
          'El trabajo en Joules exige convertir $\\omega$ a $\\text{s}^{-1}$ (rad/s) multiplicando por $2\\pi/60$.',
        mistakeType: 'Error de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Expresar $\\omega_0 = \\pi/30$ y $\\omega_f = \\pi/20$ en forma simbólica antes de reemplazar evita errores de redondeo en $L_F = \\pi^2/600\\text{ J}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-51',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué la guía reporta $0{,}0164\\text{ J}$ si $\\pi^2/600 = 0{,}016449\\text{ J}$?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La guía trunca a cuatro decimales (o sustituye $\\omega_f = 0{,}157$ y $\\omega_0 = 0{,}1047$: $2(0{,}157)^2 - 3(0{,}1047)^2 = 0{,}0493 - 0{,}0329 = 0{,}0164\\text{ J}$).',
            votes: 14,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sin roce en el eje vertical, $\\sum M_{F,\\text{ext}}^z = 0$ conserva $L_z = I\\omega$; las fuerzas musculares internas cambian $E_c$ realizando trabajo $L_F = \\Delta E_c$.',
      referenceSystem: 'Eje vertical $z$ sin rozamiento por el centro de la plataforma; conversión de $f_0 = 1\\text{ r.p.m.}$ a $\\text{s}^{-1}$.',
      roadmap: 'a) Convertir $f_0$ a $\\omega_0$ y despejar $\\omega_f$ de $I_0\\omega_0 = I_f\\omega_f$ → b) calcular $L_F = \\frac{1}{2}I_f\\omega_f^2 - \\frac{1}{2}I_0\\omega_0^2$.',
    },
    finalAnswer: {
      text: 'a) $\\omega_f = \\frac{\\pi}{20}\\text{ s}^{-1} = 0{,}157\\text{ s}^{-1}$ ; b) $L_F = 0{,}0164\\text{ J}$',
      katex: '\\text{a) } \\omega_f = \\frac{\\pi}{20}\\text{ s}^{-1} = 0{,}157\\text{ s}^{-1} \\quad ; \\quad \\text{b) } L_F = 0{,}0164\\text{ J}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 52: ACOPLAMIENTO COAXIAL DE DOS DISCOS
  // =========================================================================
  {
    id: 'dinamica-rigido-52',
    unitId: 'dinamica-rigido-2',
    number: 52,
    title: 'Problema 52: Acoplamiento Coaxial de Dos Discos por Rozamiento',
    shortTitle: 'Acoplamiento coaxial de dos discos',
    shortSummary:
      'Un disco de 10 kg que gira a 300 r.p.m. recibe coaxialmente otro disco de 8 kg en reposo; hallar la velocidad final y la energía perdida.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 52 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Choque Plástico Rotacional', 'Momento Angular', 'Discos Coaxiales', 'Pérdida de Energía'],
    statement: `Un disco homogéneo 1 de radio $R_1 = 0{,}5\\text{ m}$ y masa $M_1 = 10\\text{ kg}$ gira libremente sin rozamiento alrededor de su eje de simetría vertical a $300\\text{ r.p.m.}$ Se deja caer coaxialmente sobre él un segundo disco homogéneo 2 inicialmente en reposo, de radio $R_2 = 0{,}3\\text{ m}$ y masa $M_2 = 8\\text{ kg}$. Debido al rozamiento entre sus caras, ambos alcanzan finalmente una velocidad angular común.
a) Calcular la velocidad angular final $\\omega_f$ del conjunto.
b) Determinar la pérdida de energía cinética $\\Delta E_c$ en el proceso.`,
    initialData: [
      {
        label: 'Disco 1 (inferior)',
        symbol: 'R_1, M_1, f_0',
        value: '0,5 m / 10 kg / 300 rpm',
        unit: 'SI / rpm',
        colorKey: 'distance',
        whyThisData: 'Aporta el momento cinético inicial $L_0 = I_1\\omega_0$ con $I_1 = \\frac{1}{2}M_1R_1^2 = 1{,}25\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: 'R_1 = 0{,}5\\text{ m}',
      },
      {
        label: 'Disco 2 (superior, en reposo)',
        symbol: 'R_2, M_2',
        value: '0,3 m / 8 kg',
        unit: 'm, kg',
        colorKey: 'force',
        whyThisData: 'Suma inercia $I_2 = \\frac{1}{2}M_2R_2^2 = 0{,}36\\text{ kg}\\cdot\\text{m}^2$ al sistema acoplado sin aportar momento angular inicial.',
        mentionInStatement: 'R_2 = 0{,}3\\text{ m}',
      },
    ],
    simulation: {
      type: 'coaxial-discs-coupling',
      r1M: 0.5,
      m1Kg: 10,
      rpm1: 300,
      r2M: 0.3,
      m2Kg: 8,
    },
    glossary: [
      {
        symbol: '\\omega_f',
        name: 'Velocidad angular común final',
        description: 'Rapidez angular tras desaparecer el deslizamiento relativo entre discos.',
        value: '24,4 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Delta E_c',
        name: 'Pérdida de energía cinética',
        description: 'Energía disipada en calor por el rozamiento interno durante el acoplamiento.',
        value: '137 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular Final por Conservación de L',
        questionPrompt: 'Calcular la velocidad angular común $\\omega_f$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momentos de Inercia y Velocidad Angular Inicial',
            explanation:
              'Calculamos la inercia axial de cada disco ($I = \\frac{1}{2}MR^2$) y convertimos $300\\text{ r.p.m.}$ a radianes por segundo:',
            formulaKatex: 'I_1 = \\frac{1}{2}M_1 R_1^2 \\quad ; \\quad I_2 = \\frac{1}{2}M_2 R_2^2 \\quad ; \\quad \\omega_0 = \\frac{2\\pi f_0}{60}',
            substitutionKatex: 'I_1 = 0{,}5 \\cdot 10 \\cdot (0{,}5)^2 = 1{,}25\\text{ kg}\\cdot\\text{m}^2 \\quad ; \\quad I_2 = 0{,}5 \\cdot 8 \\cdot (0{,}3)^2 = 0{,}36\\text{ kg}\\cdot\\text{m}^2 \\quad ; \\quad \\omega_0 = 10\\pi \\approx 31{,}42\\text{ s}^{-1}',
          },
          {
            stepNumber: 2,
            title: 'Conservación del Momento Cinético Axial',
            explanation:
              'El rozamiento entre las caras de los discos es una fuerza interna del sistema (pares de acción y reacción iguales y opuestos), y no existen momentos externos respecto del eje vertical:',
            formulaKatex: 'I_1 \\omega_0 = (I_1 + I_2)\\omega_f \\implies \\omega_f = \\frac{I_1}{I_1 + I_2}\\omega_0',
            substitutionKatex: '\\omega_f = \\frac{1{,}25}{1{,}25 + 0{,}36} \\cdot 10\\pi\\text{ s}^{-1} = \\frac{1{,}25}{1{,}61} \\cdot 31{,}416\\text{ s}^{-1} \\approx 24{,}39\\text{ s}^{-1}',
            resultKatex: '\\omega_f = 24{,}4\\text{ s}^{-1}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Pérdida de Energía Cinética por Rozamiento Interno',
        questionPrompt: 'Hallar la energía cinética disipada $\\Delta E_c$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Diferencia de Energías Cinéticas Rotacionales',
            explanation:
              'Evaluamos la energía cinética inicial y final del conjunto. Con los valores redondeados de la guía ($\\omega_0 = 31{,}4\\text{ s}^{-1}$, $\\omega_f = 24{,}4\\text{ s}^{-1}$):',
            formulaKatex: '\\Delta E_c = E_{c0} - E_{cf} = \\frac{1}{2}I_1\\omega_0^2 - \\frac{1}{2}(I_1 + I_2)\\omega_f^2',
            substitutionKatex: 'E_{c0} = \\frac{1}{2}(1{,}25)(31{,}4)^2 \\approx 616{,}2\\text{ J} \\quad ; \\quad E_{cf} = \\frac{1}{2}(1{,}61)(24{,}4)^2 \\approx 479{,}3\\text{ J}',
            resultKatex: '\\Delta E_c \\approx 137\\text{ J}',
            didacticNotes: [
              'Sin redondeos intermedios ($\\omega_0 = 10\\pi$, $\\omega_f = 24{,}391\\text{ s}^{-1}$) el cálculo exacto arroja $137{,}9\\text{ J}$; con $\\omega_0 = 31{,}4$ y $\\omega_f = 24{,}4$ coincide exactamente con los $137\\text{ J}$ de la guía.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acoplamiento Coaxial (Choque Plástico Rotacional)',
      formula: 'I_1\\omega_0 = (I_1 + I_2)\\omega_f \\quad ; \\quad |\\Delta E_c| = \\frac{1}{2}\\frac{I_1 I_2}{I_1 + I_2}\\omega_0^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Conservación del momento cinético (p. 33)',
    },
    examTraps: [
      {
        title: 'Intentar igualar energías cinéticas en lugar de momentos angulares',
        explanation:
          'El rozamiento entre los discos disipa energía mecánica en calor; plantear $E_{c0} = E_{cf}$ arroja $\\omega_f = 27{,}68\\text{ s}^{-1}$ erróneo.',
        mistakeType: 'Conservación Indebida de Ec',
      },
      {
        title: 'Confundir el radio de giro con el radio exterior',
        explanation:
          'Para discos homogéneos debe incluirse el factor $1/2$ en $I = \\frac{1}{2}MR^2$; omitirlo no altera $\\omega_f$ pero duplica erróneamente $\\Delta E_c$.',
        mistakeType: 'Error en Momento de Inercia',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pueden verificar el resultado de $\\Delta E_c$ con la fórmula análoga a choque plástico lineal: $\\Delta E_c = \\frac{1}{2}\\mu_I\\omega_0^2$, siendo $\\mu_I = I_1 I_2 / (I_1 + I_2)$ la inercia reducida.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-52',
        author: 'Agustín R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Importa cuánto dura el deslizamiento entre discos o cuál sea el coeficiente de roce?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, mientras el roce sea interno entre los discos y no haya roce en el eje, tanto $\\omega_f$ como la energía total disipada $\\Delta E_c$ son independientes de $\\mu$.',
            votes: 16,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Choque plástico rotacional coaxial: el roce entre caras es interno y se conserva $L_z$ ($I_1\\omega_0 = (I_1+I_2)\\omega_f$), disipándose energía cinética.',
      referenceSystem: 'Eje vertical común sin fricción en los cojinetes; ambos discos con $I = \\frac{1}{2}MR^2$ y conversión de $300\\text{ r.p.m.}$ a $\\text{s}^{-1}$.',
      roadmap: 'a) Calcular $I_1, I_2$ y $\\omega_0$ → despejar $\\omega_f$ de $I_1\\omega_0 = (I_1+I_2)\\omega_f$ → b) restar $E_{c0} - E_{cf}$.',
    },
    finalAnswer: {
      text: 'a) $\\omega_f = 24{,}4\\text{ s}^{-1}$ ; b) $\\Delta E_c = 137\\text{ J}$',
      katex: '\\text{a) } \\omega_f = 24{,}4\\text{ s}^{-1} \\quad ; \\quad \\text{b) } \\Delta E_c = 137\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 53: ARO Y BALA TANGENCIAL EN MESA LISA
  // =========================================================================
  {
    id: 'dinamica-rigido-53',
    unitId: 'dinamica-rigido-2',
    number: 53,
    title: 'Problema 53: Choque Plástico Tangencial de Bala contra Aro Libre',
    shortTitle: 'Aro y bala tangencial en mesa lisa',
    shortSummary:
      'Una bala de masa m choca tangencialmente en el borde inferior de un aro de igual masa y queda adherida; hallar la velocidad del CM y giro.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 53 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Choque Rígido-Partícula', 'Sistema Libre', 'Momento Angular respecto al CM', 'Aro'],
    statement: `Un aro homogéneo de masa $m$ y radio $R$ reposa sobre una mesa horizontal perfectamente lisa. Una bala de igual masa $m$ y velocidad $\\vec{v}$ impacta tangencialmente en el punto inferior del aro y queda incrustada en él. Calcular el módulo de la velocidad del centro de masa $v_{\\text{CM}}$ y la velocidad angular $\\omega$ del sistema inmediatamente después del choque.`,
    initialData: [
      {
        label: 'Masa del aro y de la bala',
        symbol: 'm',
        value: 'm',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Al ser iguales, el centro de masa del conjunto queda exactamente a distancia $R/2$ debajo del centro geométrico $O$ del aro.',
        mentionInStatement: 'masa $m$',
      },
      {
        label: 'Radio del aro y rapidez incidente',
        symbol: 'R, v',
        value: 'Simbólico',
        unit: 'm, m/s',
        colorKey: 'velocity',
        whyThisData: 'Fijan el brazo respecto del CM ($R/2$) y la escala de la velocidad lineal y angular posterior al impacto.',
        mentionInStatement: 'radio $R$',
      },
    ],
    simulation: {
      type: 'hoop-bullet-tangent-impact',
      massKg: 2,
      radiusM: 0.5,
      bulletSpeedMs: 12,
    },
    glossary: [
      {
        symbol: 'v_{\\text{CM}}',
        name: 'Rapidez del CM tras el impacto',
        description: 'Velocidad traslacional del centro de masa del sistema compuesto aro + bala.',
        value: 'v / 2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega',
        name: 'Velocidad angular tras el impacto',
        description: 'Rapidez angular alrededor del nuevo centro de masa del conjunto.',
        value: 'v / (3R)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Conservación de P y de L en Sistema Libre sin Vínculos',
        questionPrompt: 'Determinar $v_{\\text{CM}}$ y $\\omega$ del sistema aro + bala luego del choque.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Cantidad de Movimiento Lineal',
            explanation:
              'Sobre la mesa horizontal lisa no hay vínculos ni fuerzas externas horizontales durante el impacto. Se conserva la cantidad de movimiento $\\vec{P}$:',
            formulaKatex: '\\vec{P}_i = \\vec{P}_f \\implies m\\,v = (m + m)\\,v_{\\text{CM}}',
            resultKatex: 'v_{\\text{CM}} = \\frac{v}{2}',
          },
          {
            stepNumber: 2,
            title: 'Ubicación del Nuevo CM y Momento de Inercia Baricéntrico',
            explanation:
              'Como el aro (masa $m$ en $O$) y la bala (masa $m$ en el punto inferior a distancia $R$ de $O$) tienen masas iguales, el CM común queda en el punto medio, a distancia $d = R/2$ de $O$ y $d = R/2$ de la bala. Aplicando el Teorema de Steiner:',
            formulaKatex: 'I_{\\text{CM}} = \\left(mR^2 + m\\left(\\frac{R}{2}\\right)^2\\right) + m\\left(\\frac{R}{2}\\right)^2 = \\frac{3}{2}mR^2',
          },
          {
            stepNumber: 3,
            title: 'Conservación del Momento Cinético respecto al CM',
            explanation:
              'Respecto del centro de masa del sistema (punto a distancia $R/2$ sobre la trayectoria de la bala), el momento cinético inicial de la bala iguala al momento cinético angular total posterior $I_{\\text{CM}}\\omega$:',
            formulaKatex: 'L_{\\text{CM},i} = m\\,v\\,\\left(\\frac{R}{2}\\right) = I_{\\text{CM}}\\omega = \\frac{3}{2}mR^2\\omega',
            resultKatex: '\\omega = \\frac{v}{3R}',
            keyTakeaway: 'El nuevo CM no coincide con el centro geométrico $O$ del aro; calcular el momento angular respecto de $O$ sin restar el término de traslación del CM conduce a un error clásico.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choque Plástico sin Vínculo (Conservación de P y L_CM)',
      formula: '\\sum \\vec{P}_i = \\sum \\vec{P}_f \\quad ; \\quad \\vec{L}^O_{\\text{CR}} = I_{\\text{CM}}\\vec{\\omega} + \\vec{r}_{\\text{CM}/O} \\times M\\vec{v}_{\\text{CM}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Choque cuerpo-bala libre sin vínculo (p. 34)',
    },
    examTraps: [
      {
        title: 'Calcular L respecto del centro O usando I_O = 2mR² e igualarlo a I_O·ω',
        explanation:
          'Si toman momentos respecto del punto fijo de la mesa que coincide con el centro $O$ del aro en el instante del choque, deben recordar que $\\vec{L}_O = I_{\\text{CM}}\\vec{\\omega} + \\vec{r}_{\\text{CM}/O} \\times (2m)\\vec{v}_{\\text{CM}}$, donde $r_{\\text{CM}/O} = R/2$ aporta $mvR/2$, dando el mismo $\\omega = v/(3R)$. Igualar $mvR$ a $(2mR^2)\\omega$ da erróneamente $v/(2R)$.',
        mistakeType: 'Error de Eje en Movimiento Libre',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En sistemas libres sin eje fijo, ubiquen siempre primero el nuevo CM del conjunto después del choque y calculen $I_{\\text{CM}}$ y $L_{\\text{CM}}$ respecto de ese punto.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-53',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo da si planteo la conservación de $L$ respecto de un punto fijo de la mesa coincidente con el centro $O$ del aro?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Da exactamente igual: $L_O = mvR = I_{\\text{CM}}\\omega + (R/2)(2m)(v/2) = \\frac{3}{2}mR^2\\omega + \\frac{1}{2}mvR \\implies \\frac{1}{2}mvR = \\frac{3}{2}mR^2\\omega \\implies \\omega = v/(3R)$.',
            votes: 18,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sistema libre sobre mesa lisa: sin vínculos se conservan la cantidad de movimiento $\\vec{P}$ y el momento cinético $\\vec{L}_{\\text{CM}}$ respecto del nuevo $\\text{CM}$ común.',
      referenceSystem: 'Mesa horizontal lisa; eje $+x$ según la bala, nuevo $\\text{CM}$ ubicado a $R/2$ debajo del centro $O$ del aro.',
      roadmap: 'Despejar $v_{\\text{CM}}$ de $\\vec{P}_i = \\vec{P}_f$ → calcular $I_{\\text{CM}} = \\frac{3}{2}mR^2$ por Steiner → igualar $mv(R/2) = I_{\\text{CM}}\\omega$ para hallar $\\omega$.',
    },
    finalAnswer: {
      text: '$v_{\\text{CM}} = \\frac{v}{2}$ ; $\\omega = \\frac{v}{3R}$',
      katex: 'v_{\\text{CM}} = \\frac{v}{2} \\quad ; \\quad \\omega = \\frac{v}{3R}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 54: DISCO GIRANDO APOYADO SOBRE PISO CON ROZAMIENTO CINÉTICO
  // =========================================================================
  {
    id: 'dinamica-rigido-54',
    unitId: 'dinamica-rigido-2',
    number: 54,
    title: 'Problema 54: Disco Girando Apoyado en Piso con Roce hasta Rodadura Pura',
    shortTitle: 'Disco girando apoyado en piso rugoso',
    shortSummary:
      'Un disco girando a 6 s⁻¹ se apoya sobre un piso con roce cinético 0,2; hallar el tiempo hasta rodadura pura, su rapidez final y el roce.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 54 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Transición a Rodadura Pura', 'Rozamiento Cinético', 'Rototraslación', 'Disco'],
    statement: `Un disco homogéneo de radio $R = 0{,}5\\text{ m}$ y masa $M = 5\\text{ kg}$ gira en el aire alrededor de su eje horizontal con velocidad angular $\\omega_0 = 6\\text{ s}^{-1}$ (en sentido horario) y se apoya suavemente ($v_{\\text{CM},0} = 0$) sobre un piso horizontal cuyo coeficiente de rozamiento cinético es $\\mu_c = 0{,}2$.
a) ¿Cuánto tiempo transcurre hasta que el disco comienza a rodar sin resbalar?
b) ¿Cuál es la velocidad del centro de masa $v_{\\text{CM}}$ en el régimen de rodadura pura?
c) Calcular el módulo de la fuerza de rozamiento durante el intervalo a) y durante el régimen b).`,
    initialData: [
      {
        label: 'Radio y masa del disco',
        symbol: 'R, M',
        value: '0,5 m / 5 kg',
        unit: 'm, kg',
        colorKey: 'distance',
        whyThisData: 'Definen la inercia baricéntrica $I_{\\text{CM}} = \\frac{1}{2}MR^2$ y el peso $Mg = 50\\text{ N}$ ($|g| = 10\\text{ m/s}^2$).',
        mentionInStatement: 'R = 0{,}5\\text{ m}',
      },
      {
        label: 'Velocidad angular inicial',
        symbol: '\\omega_0',
        value: '6',
        unit: 's⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Fija la velocidad tangencial inicial del borde ($\\omega_0 R = 3\\text{ m/s}$) que debe igualarse a $v_{\\text{CM}}$.',
        mentionInStatement: '\\omega_0 = 6\\text{ s}^{-1}',
      },
      {
        label: 'Coeficiente de roce cinético',
        symbol: '\\mu_c',
        value: '0,2',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData: 'Determina la fuerza de roce cinético constante $f_r = \\mu_c Mg = 10\\text{ N}$ mientras exista deslizamiento.',
        mentionInStatement: '\\mu_c = 0{,}2',
      },
    ],
    simulation: {
      type: 'spinning-disc-floor-rolling',
      radiusM: 0.5,
      massKg: 5,
      omega0RadS: 6,
      muK: 0.2,
    },
    glossary: [
      {
        symbol: 't^*',
        name: 'Tiempo hasta rodadura pura',
        description: 'Instante en que la velocidad del punto de contacto respecto del piso se anula.',
        value: '0,5 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_{\\text{CM}}',
        name: 'Velocidad tras alcanzar rodadura',
        description: 'Rapidez constante del centro de masa a partir de t*.',
        value: '1 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Fuerza de rozamiento',
        description: 'Vale 10 N durante el deslizamiento y cae a 0 N al cesar la aceleración.',
        value: '10 N / 0 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Tiempo de Transición hasta Rodadura sin Resbalar',
        questionPrompt: 'Calcular el tiempo $t^*$ hasta que se cumple $v_{\\text{CM}} = \\omega R$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración Lineal y Angular durante el Patinamiento',
            explanation:
              'Al apoyar el disco girando horario, la base patina hacia la izquierda y el piso ejerce $f_r = \\mu_c Mg = 10\\text{ N}$ hacia la derecha, acelerando el $\\text{CM}$ y frenando el giro:',
            formulaKatex: 'a_{\\text{CM}} = \\frac{f_r}{M} = \\mu_c g = 2\\text{ m/s}^2 \\quad ; \\quad |\\gamma| = \\frac{f_r R}{\\frac{1}{2}MR^2} = \\frac{2\\mu_c g}{R} = 8\\text{ s}^{-2}',
          },
          {
            stepNumber: 2,
            title: 'Condición de Rodadura Pura en t = t*',
            explanation:
              'Igualamos $v_{\\text{CM}}(t^*) = \\omega(t^*)R$:',
            formulaKatex: 'a_{\\text{CM}} t^* = (\\omega_0 - |\\gamma| t^*)R',
            substitutionKatex: '2\\,t^* = (6 - 8\\,t^*)\\cdot 0{,}5 = 3 - 4\\,t^* \\implies 6\\,t^* = 3',
            resultKatex: 't^* = 0{,}5\\text{ s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad del Centro de Masa en Rodadura Pura',
        questionPrompt: 'Hallar $v_{\\text{CM}}$ a partir de $t = 0{,}5\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en t* = 0,5 s',
            explanation:
              'Sustituyendo $t^* = 0{,}5\\text{ s}$ en la ecuación horaria de $v_{\\text{CM}}(t)$ (que coincide con $\\omega(t^*)R$):',
            formulaKatex: 'v_{\\text{CM}} = a_{\\text{CM}} t^*',
            substitutionKatex: 'v_{\\text{CM}} = 2\\text{ m/s}^2 \\cdot 0{,}5\\text{ s}',
            resultKatex: 'v_{\\text{CM}} = 1\\text{ m/s}',
            didacticNotes: [
              'El mismo resultado se obtiene conservando el momento cinético respecto de cualquier punto fijo sobre la línea del piso ($L_{\\text{piso}} = I_{\\text{CM}}\\omega_0 = \\frac{3}{2}MR v_{\\text{CM}} \\Rightarrow v_{\\text{CM}} = \\frac{1}{3}\\omega_0 R = 1\\text{ m/s}$), ya que $\\vec{f}_r$ pasa por el eje de referencia.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza de Rozamiento en Ambos Regímenes',
        questionPrompt: 'Indicar $f_r$ durante la fase de deslizamiento y durante la rodadura.',
        steps: [
          {
            stepNumber: 1,
            title: 'Roce Cinético (a) vs Roce Estático Nulo (b)',
            explanation:
              'En la fase a) actúa rozamiento cinético constante $f_r = \\mu_c Mg = 10\\text{ N}$. Una vez alcanzada la rodadura pura sobre el piso horizontal sin fuerzas horizontales externas, no hay tendencia al deslizamiento ($a_{\\text{CM}} = 0$, $\\gamma = 0$), por lo que el roce estático se anula:',
            formulaKatex: 'f_{r,\\text{a)}} = \\mu_c Mg = 10\\text{ N} \\quad ; \\quad f_{r,\\text{b)}} = 0\\text{ N}',
            resultKatex: 'f_{r,\\text{a)}} = 10\\text{ N} \\quad ; \\quad f_{r,\\text{b)}} = 0\\text{ N}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rototraslación con Transición a Rodadura Pura',
      formula: 'f_r = M a_{\\text{CM}} \\quad ; \\quad f_r R = -I_{\\text{CM}}\\gamma \\quad ; \\quad v_{\\text{CM}}(t^*) = \\omega(t^*) R',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad IX — Dinámica de rodadura y rozamiento (p. 30)',
    },
    examTraps: [
      {
        title: 'Suponer que el roce sigue valiendo μe·N durante la rodadura horizontal',
        explanation:
          'En rodadura uniforme sobre plano horizontal no hay fuerzas motrices ni frenantes: $f_r = 0$, no $\\mu_e Mg$.',
        mistakeType: 'Error Conceptual de Roce Estático',
      },
      {
        title: 'Aplicar conservación de la energía mecánica en el intervalo a)',
        explanation:
          'Mientras el disco patina sobre el piso, el rozamiento cinético disipa energía térmica; no se cumple $v_{\\text{CM}} = \\omega_0 R / \\sqrt{3}$.',
        mistakeType: 'Conservación Indebida',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para chequear rápido $v_{\\text{CM}}$ en parciales: tomen momentos respecto del piso ($\\sum M_F^{\\text{piso}} = 0$); como $\\vec{P}$ y $\\vec{N}$ se anulan y $\\vec{f}_r$ tiene brazo nulo, $\\frac{1}{2}MR^2\\omega_0 = \\frac{3}{2}MR^2(\\frac{v_{\\text{CM}}}{R}) \\Rightarrow v_{\\text{CM}} = \\frac{\\omega_0 R}{3} = 1\\text{ m/s}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-54',
        author: 'Mateo B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué se conserva el momento angular respecto del piso si el punto de contacto se mueve?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque se toma respecto de un punto fijo cualquiera perteneciente a la recta del piso: el vector $\\vec{r}$ desde ese punto al contacto es paralelo a $\\vec{f}_r$, de modo que $\\vec{r} \\times \\vec{f}_r = \\vec{0}$ en todo instante.',
            votes: 17,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Mientras patina, el roce cinético constante acelera el $\\text{CM}$ y frena el giro hasta cumplir $v_{\\text{CM}} = \\omega R$; luego en rodadura horizontal $f_r = 0$.',
      referenceSystem: 'Piso horizontal con $+x$ hacia donde avanza el $\\text{CM}$, sentido horario positivo para $\\omega$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Plantear $a_{\\text{CM}}$ y $|\\gamma|$ con $f_r = \\mu_c Mg$ e igualar $v_{\\text{CM}}(t^*) = \\omega(t^*)R$ → b) evaluar $v_{\\text{CM}}(t^*)$ → c) distinguir $f_r$ antes y después.',
    },
    finalAnswer: {
      text: 'a) $t = 0{,}5\\text{ s}$ ; b) $v_{\\text{CM}} = 1\\text{ m/s}$ ; c) $f_r = 10\\text{ N}$ en a) y $0\\text{ N}$ en b)',
      katex: '\\text{a) } t = 0{,}5\\text{ s} \\quad ; \\quad \\text{b) } v_{\\text{CM}} = 1\\text{ m/s} \\quad ; \\quad \\text{c) } f_{r,a} = 10\\text{ N},\\; f_{r,b} = 0\\text{ N}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 55: MOMENTO CINÉTICO DE PARTÍCULA Y DE DISCO + FRENADO
  // =========================================================================
  {
    id: 'dinamica-rigido-55',
    unitId: 'dinamica-rigido-2',
    number: 55,
    title: 'Problema 55: Momento Cinético de Partícula y de Disco en Rotación',
    shortTitle: 'Momento cinético: partícula y disco',
    shortSummary:
      'Calcular el momento cinético de una partícula respecto de tres puntos, el de un disco girando a 50 r.p.s. y la fuerza para frenarlo en 10 s.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 55 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Momento Cinético', 'Partícula y Rígido', 'Impulso Angular', 'Regla de Mano Derecha'],
    statement: `a) Una partícula de masa $m = 0{,}2\\text{ kg}$ se desplaza rectilíneamente hacia la derecha con velocidad constante de módulo $v = 4\\text{ m/s}$. Determinar el vector momento cinético (módulo, dirección y sentido) respecto de: $A$ (ubicado $a = 6\\text{ cm}$ debajo de la recta de acción), $B$ ($b = 8\\text{ cm}$ por encima) y $C$ (colineal sobre la recta de acción).
b) Un disco homogéneo de masa $m = 2\\text{ kg}$ y radio $R = 0{,}2\\text{ m}$ gira en sentido antihorario visto desde arriba a $f = 50\\text{ r.p.s.}$ alrededor de su eje vertical por $O$. Hallar su momento cinético $M_{p,O}$ (adoptar $\\pi \\approx 3{,}14$).
c) ¿Qué fuerza tangencial constante $F$ aplicada en el borde del disco lo detiene en $\\Delta t = 10\\text{ s}$?`,
    initialData: [
      {
        label: 'Partícula (inciso a)',
        symbol: 'm, v, a, b',
        value: '0,2 kg / 4 m/s / 6, 8 cm',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Permiten calcular $\\vec{M}_{p,P} = \\vec{r}_{/P} \\times m\\vec{v}$ usando los brazos perpendiculares $0{,}06\\text{ m}$, $0{,}08\\text{ m}$ y $0$.',
        mentionInStatement: 'm = 0{,}2\\text{ kg}',
      },
      {
        label: 'Disco (incisos b y c)',
        symbol: 'm, R, f, \\Delta t',
        value: '2 kg / 0,2 m / 50 rps / 10 s',
        unit: 'SI',
        colorKey: 'distance',
        whyThisData: 'Determinan $I_O = \\frac{1}{2}mR^2 = 0{,}04\\text{ kg}\\cdot\\text{m}^2$, $\\omega = 2\\pi f = 314\\text{ s}^{-1}$ y el impulso angular necesario para frenarlo.',
        mentionInStatement: 'f = 50\\text{ r.p.s.}',
      },
    ],
    simulation: {
      type: 'angular-momentum-particle-disc',
      particleMassKg: 0.2,
      particleSpeedMs: 4,
      distACm: 6,
      distBCm: 8,
      discMassKg: 2,
      discRadiusM: 0.2,
      discFreqRps: 50,
      brakeTimeS: 10,
    },
    glossary: [
      {
        symbol: 'M_{p,A}, M_{p,B}',
        name: 'Momentos cinéticos de la partícula',
        description: 'Vectores perpendiculares al plano de movimiento (entrante para A, saliente para B).',
        value: '0,048 / 0,064 kg·m²/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'M_{p,O}',
        name: 'Momento cinético del disco',
        description: 'Vector dirigido hacia arriba a lo largo del eje de rotación.',
        value: '12,56 kg·m²/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'F',
        name: 'Fuerza tangencial de frenado',
        description: 'Fuerza constante en el borde para anular Mp,O en 10 s.',
        value: '6,28 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento Cinético de una Partícula respecto de A, B y C',
        questionPrompt: 'Determinar $\\vec{M}_{p,A}$, $\\vec{M}_{p,B}$ y $\\vec{M}_{p,C}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Producto Vectorial r × (m v) para cada Punto',
            explanation:
              'La magnitud es $M_{p,P} = m\\,v\\,d_{\\perp}$ y el sentido sigue la regla de la mano derecha (con $\\vec{v} = v\\check{i}$): desde $A$ (debajo), $\\vec{r}_{/A}$ apunta hacia arriba-derecha ($+\\check{j}$) dando $-\\check{k}$ (entrante); desde $B$ (arriba), $\\vec{r}_{/B}$ apunta hacia abajo-derecha ($-\\check{j}$) dando $+\\check{k}$ (saliente); para $C$ colineal, $d_{\\perp} = 0$:',
            formulaKatex: 'M_{p,A} = m v a \\quad ; \\quad M_{p,B} = m v b \\quad ; \\quad M_{p,C} = 0',
            substitutionKatex: 'M_{p,A} = 0{,}2 \\cdot 4 \\cdot 0{,}06 = 0{,}048\\text{ kg}\\cdot\\text{m}^2/\\text{s} \\quad ; \\quad M_{p,B} = 0{,}2 \\cdot 4 \\cdot 0{,}08 = 0{,}064\\text{ kg}\\cdot\\text{m}^2/\\text{s}',
            resultKatex: '\\vec{M}_{p,A} = -0{,}048\\check{k}\\text{ (entrante)} \\; ; \\; \\vec{M}_{p,B} = +0{,}064\\check{k}\\text{ (saliente)} \\; ; \\; \\vec{M}_{p,C} = \\vec{0}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Momento Cinético del Disco en Rotación',
        questionPrompt: 'Calcular $M_{p,O}$ para el disco girando a $50\\text{ r.p.s.}$',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de I_O y ω (con π ≈ 3,14)',
            explanation:
              'Calculamos $I_O = \\frac{1}{2}mR^2$ y $\\omega = 2\\pi f$ (la guía adopta $\\pi = 3{,}14$):',
            formulaKatex: 'M_{p,O} = I_O\\,\\omega = \\left(\\frac{1}{2}m R^2\\right)(2\\pi f)',
            substitutionKatex: 'I_O = 0{,}5 \\cdot 2 \\cdot (0{,}2)^2 = 0{,}04\\text{ kg}\\cdot\\text{m}^2 \\quad ; \\quad \\omega = 2 \\cdot 3{,}14 \\cdot 50 = 314\\text{ s}^{-1}',
            resultKatex: 'M_{p,O} = 0{,}04 \\cdot 314 = 12{,}56\\text{ kg}\\cdot\\text{m}^2/\\text{s}\\text{ (hacia arriba)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza Tangencial para Detener el Disco en 10 s',
        questionPrompt: 'Hallar la fuerza constante $F$ necesaria para frenarlo en $\\Delta t = 10\\text{ s}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema del Impulso Angular en el Frenado',
            explanation:
              'La fuerza tangencial $F$ opuesta al giro genera un torque frenante $F R$ que anula el momento cinético en $10\\text{ s}$:',
            formulaKatex: 'F\\cdot R\\cdot \\Delta t = \\Delta M_{p,O} = M_{p,O} \\implies F = \\frac{M_{p,O}}{R\\,\\Delta t}',
            substitutionKatex: 'F = \\frac{12{,}56\\text{ kg}\\cdot\\text{m}^2/\\text{s}}{0{,}2\\text{ m} \\cdot 10\\text{ s}}',
            resultKatex: 'F = 6{,}28\\text{ N}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento Cinético de Partícula y de Cuerpo Rígido',
      formula: '\\vec{L}_P = \\vec{r}_{/P} \\times m\\vec{v} \\quad ; \\quad \\vec{L}_O = I_O\\vec{\\omega} \\quad ; \\quad \\vec{I}_{MF}^O = \\Delta\\vec{L}_O',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Momento angular de partícula y rígido (pp. 31–32)',
    },
    examTraps: [
      {
        title: 'Invertir los sentidos entrante y saliente en el inciso a)',
        explanation:
          'Si la partícula va hacia la derecha, respecto de un punto $A$ debajo gira en sentido horario (pulgar entrante, $-\\check{k}$); respecto de $B$ arriba gira en sentido antihorario (pulgar saliente, $+\\check{k}$).',
        mistakeType: 'Error de Signo Vectorial',
      },
      {
        title: 'Olvidar pasar a y b de centímetros a metros',
        explanation:
          'Usar $6$ y $8$ en lugar de $0{,}06\\text{ m}$ y $0{,}08\\text{ m}$ multiplica por $100$ los momentos cinéticos.',
        mistakeType: 'Error de Conversión SI',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En la guía oficial UTN, el momento cinético suele simbolizarse $\\vec{M}_{p,O}$ además de $\\vec{L}_O$. Noten también que usar $\\pi = 3{,}14$ reproduce exactamente $12{,}56$ y $6{,}28\\text{ N}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-55',
        author: 'Valentina C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Varía el momento cinético de la partícula en movimiento rectilíneo uniforme a medida que avanza?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No varía: aunque cambia $\\vec{r}(t)$, su componente perpendicular $d_{\\perp}$ a la recta de acción permanece constante, por lo que $\\vec{M}_{p,P}$ es invariante en el tiempo.',
            votes: 14,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'a) Momento cinético de partícula $\\vec{M}_{p,P} = \\vec{r}_{/P} \\times m\\vec{v}$; b) del rígido $M_{p,O} = I_O\\omega$; c) impulso angular $FR\\Delta t = \\Delta M_{p,O}$.',
      referenceSystem: 'Inciso a) en plano $xy$ ($+\\check{i}$ derecha, $+\\check{k}$ saliente, $-\\check{k}$ entrante); incisos b–c) con eje vertical $z$ y $\\pi \\approx 3{,}14$.',
      roadmap: 'a) Calcular $mvd_{\\perp}$ y signo con mano derecha en $A, B, C$ → b) evaluar $I_O\\omega$ → c) despejar $F = M_{p,O}/(R\\Delta t)$.',
    },
    finalAnswer: {
      text: 'a) $0{,}048$ (entrante), $0{,}064$ (saliente), $0$ ; b) $12{,}56\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ (arriba) ; c) $F = 6{,}28\\text{ N}$',
      katex: '\\text{a) } 0{,}048\\text{ (entr.)},\\; 0{,}064\\text{ (sal.)},\\; 0 \\quad ; \\quad \\text{b) } 12{,}56\\text{ kg}\\cdot\\text{m}^2/\\text{s} \\quad ; \\quad \\text{c) } F = 6{,}28\\text{ N}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 56: ESFERA EN BUCLE CIRCULAR (RODANDO VS DESLIZANDO)
  // =========================================================================
  {
    id: 'dinamica-rigido-56',
    unitId: 'dinamica-rigido-2',
    number: 56,
    title: 'Problema 56: Altura Mínima de una Esfera en un Bucle Circular',
    shortTitle: 'Esfera en rizo: rodadura vs liso',
    shortSummary:
      'Una esfera maciza de radio r ingresa a un bucle circular de radio R desde altura h; hallar la altura mínima rodando y deslizando sin roce.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 56 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Bucle Circular', 'Esfera Maciza', 'Rodadura Pura', 'Conservación de Energía'],
    statement: `Una esfera maciza homogénea de radio $r$ se suelta desde el reposo a una altura $h$ sobre la base de una pista que culmina en un bucle circular vertical de radio $R$ ($R > r$).
a) ¿Cuál es la altura mínima $h_{\\text{mín}}$ (medida sobre el nivel inicial de su centro de masa en la base) para que complete el bucle rodando sin resbalar?
b) ¿Cuál sería $h_{\\text{mín}}$ si la pista fuese perfectamente lisa y la esfera deslizara sin rodar?`,
    initialData: [
      {
        label: 'Radio de la esfera y del bucle',
        symbol: 'r, R',
        value: 'Simbólico',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El centro de masa de la esfera describe un círculo de radio efectivo $R_{\\text{eff}} = R - r$ dentro del bucle.',
        mentionInStatement: 'radio $r$',
      },
      {
        label: 'Inercia baricéntrica de esfera maciza',
        symbol: 'I_{\\text{CM}}',
        value: '2/5 m r²',
        unit: 'kg·m²',
        colorKey: 'distance',
        whyThisData: 'Agrega un $40\\%$ de energía cinética rotacional frente a la traslacional pura en rodadura sin deslizar.',
        mentionInStatement: 'esfera maciza homogénea',
      },
    ],
    simulation: {
      type: 'sphere-loop-track-rolling',
      loopRadiusM: 1.2,
      sphereRadiusM: 0.2,
    },
    glossary: [
      {
        symbol: 'h_{\\text{mín,a}}',
        name: 'Altura mínima rodando sin deslizar',
        description: 'Incluye energía potencial en la cima 2(R−r) más energía traslacional y rotacional.',
        value: '2,7 (R − r)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'h_{\\text{mín,b}}',
        name: 'Altura mínima deslizando sin roce',
        description: 'Sin rotación, equivale al resultado clásico de partícula en rizo de radio R − r.',
        value: '2,5 (R − r)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Bucle con Rodadura sin Deslizar',
        questionPrompt: 'Determinar $h_{\\text{mín}}$ cuando la esfera rueda sin resbalar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Crítica de Despegue en la Cima del Bucle',
            explanation:
              'En el punto más alto del bucle, el centro de masa de la esfera se encuentra a altura $2(R - r)$ y describe una circunferencia de radio efectivo $R - r$. La condición límite antes de despegar ocurre cuando la reacción normal se anula ($N = 0$):',
            formulaKatex: 'mg + N = m\\frac{v_{\\text{cima}}^2}{R - r} \\xrightarrow{N = 0} v_{\\text{cima}}^2 = g(R - r)',
          },
          {
            stepNumber: 2,
            title: 'Conservación de la Energía Mecánica con Rotación',
            explanation:
              'En rodadura pura el rozamiento estático no realiza trabajo ($L_{f_r} = 0$). Con $I_{\\text{CM}} = \\frac{2}{5}mr^2$ y $\\omega = v/r$, la energía cinética total vale $\\frac{1}{2}mv^2 + \\frac{1}{2}(\\frac{2}{5}mr^2)(v/r)^2 = \\frac{7}{10}mv^2$:',
            formulaKatex: 'mgh_{\\text{mín}} = mg\\,[2(R - r)] + \\frac{7}{10}m v_{\\text{cima}}^2',
            substitutionKatex: 'gh_{\\text{mín}} = 2g(R - r) + \\frac{7}{10}g(R - r)',
            resultKatex: 'h_{\\text{mín}} = 2{,}7\\,(R - r)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Bucle Liso (Deslizamiento Puro)',
        questionPrompt: 'Hallar $h_{\\text{mín}}$ si la esfera desliza sin fricción.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de Energía sin Rotación',
            explanation:
              'Sin rozamiento, no existe torque respecto del CM ($\\omega = 0$ en todo el recorrido), por lo que la energía cinética es puramente traslacional ($\\frac{1}{2}mv^2$):',
            formulaKatex: 'mgh_{\\text{mín}} = mg\\,[2(R - r)] + \\frac{1}{2}m v_{\\text{cima}}^2',
            substitutionKatex: 'gh_{\\text{mín}} = 2g(R - r) + 0{,}5g(R - r)',
            resultKatex: 'h_{\\text{mín}} = 2{,}5\\,(R - r)',
            keyTakeaway: 'La esfera que rueda requiere mayor altura inicial ($2{,}7$ vs $2{,}5$) porque parte de su energía potencial debe convertirse en energía cinética de rotación.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rodadura en Trayectoria Curva y Energía Cinética Total',
      formula: 'E_c = \\frac{1}{2}m v_{\\text{CM}}^2\\left(1 + \\frac{I_{\\text{CM}}}{mr^2}\\right) \\quad ; \\quad F_n = m\\frac{v_{\\text{CM}}^2}{R - r}',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad IX — Trabajo nulo del roce en rodadura pura (p. 30)',
    },
    examTraps: [
      {
        title: 'Usar R en lugar de R − r para el radio de giro del CM',
        explanation:
          'El enunciado incluye explícitamente el radio $r$ de la esfera; el centro de masa nunca toca la pista, sino que orbita a distancia $R - r$ del centro del bucle.',
        mistakeType: 'Error Geométrico',
      },
      {
        title: 'Igualar velocidad en la cima a cero',
        explanation:
          'Si $v_{\\text{cima}} = 0$ la esfera cae verticalmente antes de llegar arriba; la velocidad mínima en la cima debe sostener la aceleración centrípeta igual a $g$.',
        mistakeType: 'Condición Dinámica Errónea',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Midan siempre las alturas $h$ de referencia desde el centro de masa en la base hasta el centro de masa en la cima ($2(R-r)$) para cancelar correctamente el radio $r$ de la esfera.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-56',
        author: 'Nicolás H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Qué coeficiente de altura daría si en vez de una esfera maciza rodara un cilindro o un aro?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Como $h_{\\text{mín}} = [2 + \\frac{1}{2}(1 + \\frac{I_{\\text{CM}}}{mr^2})](R - r)$, un cilindro ($1/2$) da $2{,}75(R-r)$ y un aro ($1$) da $3(R-r)$.',
            votes: 15,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Rodadura pura conserva $E_m$ ($L_{f_r} = 0$) repartiendo energía en traslación y rotación; en pista lisa no hay rotación. La cima crítica impone $N = 0$.',
      referenceSystem: 'Nivel $h = 0$ en el $\\text{CM}$ en la base; órbita del $\\text{CM}$ de radio efectivo $R - r$ (cima en $2(R-r)$) y eje radial hacia el centro.',
      roadmap: 'De $N = 0$ en la cima obtener $v_{\\text{cima}}^2 = g(R-r)$ → a) igualar $mgh = mg[2(R-r)] + \\frac{7}{10}mv^2$ → b) repetir sin rotación ($\\frac{1}{2}mv^2$).',
    },
    finalAnswer: {
      text: 'a) $h_{\\text{mín}} = 2{,}7\\,(R - r)$ ; b) $h_{\\text{mín}} = 2{,}5\\,(R - r)$',
      katex: '\\text{a) } h_{\\text{mín}} = 2{,}7\\,(R - r) \\quad ; \\quad \\text{b) } h_{\\text{mín}} = 2{,}5\\,(R - r)',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 57: POLEA ESCALONADA (P16) RESUELTO POR ENERGÍA
  // =========================================================================
  {
    id: 'dinamica-rigido-57',
    unitId: 'dinamica-rigido-2',
    number: 57,
    title: 'Problema 57: Sistema de Polea Escalonada (P16) por Métodos Energéticos',
    shortTitle: 'Polea escalonada por energía (P16)',
    shortSummary:
      'Retomando el sistema de doble polea y dos bloques con roce cinético 0,1, calcular por métodos energéticos la altura descendida hasta frenar.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 57 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Trabajo y Energía', 'Polea Escalonada', 'Rozamiento Cinético', 'Sistema Acoplado'],
    statement: `Resolver mediante teoremas de trabajo y energía el dispositivo del Problema 16: dos cilindros macizos solidarios coaxiales de masas $m_3 = 2m_4 = 60\\text{ kg}$ y radios $R_3 = 2R_4 = 0{,}4\\text{ m}$ giran sin rozamiento en su eje. Del cilindro interior (4) cuelga el bloque $m_1 = 1\\text{ kg}$, y del cilindro exterior (3) tira una cuerda horizontal unida al bloque $m_2 = 20\\text{ kg}$ que desliza sobre una mesa con $\\mu_c = 0{,}1$. Si la velocidad angular inicial es $\\omega_0 = 3\\text{ s}^{-1}$ (con $m_1$ descendiendo), determinar la altura $h$ que desciende $m_1$ hasta detenerse.`,
    initialData: [
      {
        label: 'Bloques m₁ (colgante) y m₂ (mesa)',
        symbol: 'm_1, m_2, \\mu_c',
        value: '1 kg / 20 kg / 0,1',
        unit: 'kg, adim.',
        colorKey: 'force',
        whyThisData: 'Mientras $m_1$ desciende $h$, $m_2$ avanza $d_2 = (R_3/R_4)h = 2h$ venciendo un rozamiento $f_r = \\mu_c m_2 g = 20\\text{ N}$.',
        mentionInStatement: 'm_1 = 1\\text{ kg}',
      },
      {
        label: 'Polea escalonada (cilindros 3 y 4)',
        symbol: 'm_3, m_4, R_3, R_4',
        value: '60, 30 kg / 0,4, 0,2 m',
        unit: 'kg, m',
        colorKey: 'distance',
        whyThisData: 'Definen los momentos de inercia $I_3 = 4{,}8\\text{ kg}\\cdot\\text{m}^2$ e $I_4 = 0{,}6\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: 'm_3 = 2m_4 = 60\\text{ kg}',
      },
      {
        label: 'Velocidad angular inicial',
        symbol: '\\omega_0',
        value: '3',
        unit: 's⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Fija la energía cinética inicial de todo el sistema acoplado a través de $v_{1,0} = \\omega_0 R_4$ y $v_{2,0} = \\omega_0 R_3$.',
        mentionInStatement: '\\omega_0 = 3\\text{ s}^{-1}',
      },
    ],
    simulation: {
      type: 'stepped-pulley-energy-stop',
      m1Kg: 1,
      m2Kg: 20,
      muK: 0.1,
      m3Kg: 60,
      r3M: 0.4,
      m4Kg: 30,
      r4M: 0.2,
      omega0RadS: 3,
    },
    glossary: [
      {
        symbol: 'I_{\\text{eq}}',
        name: 'Inercia equivalente respecto del eje',
        description: 'Suma de inercias de los cilindros más las masas m₁R₄² y m₂R₃².',
        value: '8,64 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'h',
        name: 'Altura descendida hasta detenerse',
        description: 'Desplazamiento vertical de m₁ cuando ω = 0.',
        value: '1,297 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Teorema del Trabajo y Energía Mecánica (L_FNC = ΔE_M)',
        questionPrompt: 'Calcular la altura $h$ que desciende el bloque 1 hasta que el sistema se detiene.',
        steps: [
          {
            stepNumber: 1,
            title: 'Vínculos Cinemáticos y Energía Cinética Inicial',
            explanation:
              'Con $\\omega_0 = 3\\text{ s}^{-1}$ y radios $R_3 = 2R_4$, cuando $m_1$ baja $h$ el bloque $m_2$ avanza $d_2 = (R_3/R_4)h = 2h$. Calculamos $I_{\\text{eq}}$ y $E_{c0}$:',
            formulaKatex: 'I_{\\text{eq}} = \\frac{1}{2}m_3 R_3^2 + \\frac{1}{2}m_4 R_4^2 + m_1 R_4^2 + m_2 R_3^2 \\quad ; \\quad E_{c0} = \\frac{1}{2}I_{\\text{eq}}\\omega_0^2',
            substitutionKatex: 'I_{\\text{eq}} = 4{,}8 + 0{,}6 + 0{,}04 + 3{,}2 = 8{,}64\\text{ kg}\\cdot\\text{m}^2 \\implies E_{c0} = \\frac{1}{2}(8{,}64)(3)^2 = 38{,}88\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Balance Trabajo-Energía hasta la Detención',
            explanation:
              'La única fuerza no conservativa que realiza trabajo es el rozamiento cinético sobre $m_2$ ($L_{f_r} = -\\mu_c m_2 g\\,d_2$). En el instante de detención $E_{cf} = 0$, mientras que $m_1$ perdió energía potencial gravitatoria $\\Delta E_{PG} = -m_1 g h$:',
            formulaKatex: 'L_{f_r} = \\Delta E_c + \\Delta E_{PG} \\implies -\\mu_c m_2 g (2h) = (0 - E_{c0}) - m_1 g h',
            substitutionKatex: '-0{,}1 \\cdot 20 \\cdot 10 \\cdot (2h) = -38{,}88 - 1 \\cdot 10 \\cdot h \\implies (40 - 10)h = 38{,}88',
            resultKatex: 'h = \\frac{38{,}88}{30} = 1{,}296\\text{ m} \\approx 1{,}297\\text{ m}',
            didacticNotes: [
              'El valor analítico exacto es $1{,}296\\text{ m}$; en la guía figura $1{,}297\\text{ m}$ proveniente del cálculo dinámico del Problema 16 donde $a_1 \\approx -0{,}1388\\text{ m/s}^2$ fue truncado.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Fuerzas No Conservativas en Sistemas Acoplados',
      formula: 'L_{\\text{FNC}} = \\Delta E_c + \\Delta E_{PG} \\quad ; \\quad d_2 = \\frac{R_3}{R_4}\\,h',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad IX — Trabajo de fuerzas no conservativas (p. 31)',
    },
    examTraps: [
      {
        title: 'Suponer que m₂ recorre la misma distancia h que m₁',
        explanation:
          'Al estar enrolladas en radios distintos ($R_3 = 2 R_4$), $m_2$ recorre $d_2 = 2h$ cuando $m_1$ desciende $h$.',
        mistakeType: 'Error de Vínculo Geométrico',
      },
      {
        title: 'Olvidar que las cuerdas ejercen tensiones internas cuyo trabajo neto es cero',
        explanation:
          'No es necesario calcular $T_1$ ni $T_2$ al plantear el teorema energético para todo el sistema.',
        mistakeType: 'Planteo Redundante',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Comparar el método energético (P57) con el dinámico (P16) muestra la enorme economía de álgebra del balance $L_{\\text{FNC}} = \\Delta E_M$ cuando solo interesan posiciones y velocidades.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-57',
        author: 'Julián D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la guía dice $1{,}297\\text{ m}$ si $38{,}88 / 30 = 1{,}296\\text{ m}$ exacto?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque en el Problema 16 la guía truncó $|a_1| = 0{,}1388\\text{ m/s}^2$ antes de hacer $h = 0{,}36/(2\\cdot 0{,}1388) = 1{,}2968\\text{ m} \\approx 1{,}297\\text{ m}$ y conservó la misma respuesta numérica en P57.',
            votes: 13,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sistema vinculado con polea escalonada y roce en $m_2$: las tensiones internas no trabajan y $L_{f_r} = E_{mf} - E_{m0}$ evita calcular aceleraciones y tensiones.',
      referenceSystem: 'Vínculo geométrico $d_2 = (R_3/R_4)h = 2h$ ($m_1$ baja $h$, $m_2$ avanza $2h$), $\\omega_0 = 3\\text{ s}^{-1}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $I_{\\text{eq}}$ y $E_{c0}$ → plantear $-\\mu_c m_2 g(2h) = (0 - E_{c0}) - m_1 gh$ → despejar $h$.',
    },
    finalAnswer: {
      text: '$h = 1{,}297\\text{ m}$ (valor exacto $1{,}296\\text{ m}$)',
      katex: 'h = 1{,}297\\text{ m}\\;(\\text{exacto: } 1{,}296\\text{ m})',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 58: PLATAFORMA CIRCULAR Y HOMBRE CAMINANDO POR EL BORDE
  // =========================================================================
  {
    id: 'dinamica-rigido-58',
    unitId: 'dinamica-rigido-2',
    number: 58,
    title: 'Problema 58: Hombre Caminando por el Borde de una Plataforma Giratoria',
    shortTitle: 'Hombre camina en borde de plataforma',
    shortSummary:
      'Un hombre camina a 1 m/s respecto al suelo por el borde de una plataforma circular en reposo; hallar su giro y el ángulo respecto al suelo.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 58 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Conservación de Momento Angular', 'Plataforma', 'Movimiento Relativo Angular'],
    statement: `Una plataforma circular horizontal de radio $R = 2\\text{ m}$ y momento de inercia $I = 280\\text{ kg}\\cdot\\text{m}^2$ puede girar libremente sin rozamiento alrededor de su eje vertical. Estando todo el sistema inicialmente en reposo, un hombre de masa $m = 70\\text{ kg}$ comienza a caminar por el borde de la plataforma con una rapidez constante $v = 1\\text{ m/s}$ respecto del suelo.
a) ¿Con qué velocidad angular $\\omega$ gira la plataforma y en qué sentido?
b) ¿Qué desplazamiento angular $\\Delta\\alpha$ habrá recorrido el hombre respecto del suelo cuando haya dado una vuelta completa sobre la plataforma?`,
    initialData: [
      {
        label: 'Plataforma circular',
        symbol: 'R, I',
        value: '2 m / 280 kg·m²',
        unit: 'm, kg·m²',
        colorKey: 'distance',
        whyThisData: 'El momento cinético inicial es nulo ($L_0 = 0$) y la inercia de la plataforma resiste el retroceso angular.',
        mentionInStatement: 'R = 2\\text{ m}',
      },
      {
        label: 'Hombre en el borde',
        symbol: 'm, v',
        value: '70 kg / 1 m/s',
        unit: 'kg, m/s',
        colorKey: 'velocity',
        whyThisData: 'La velocidad $v = 1\\text{ m/s}$ está dada respecto del suelo (sistema inercial), no respecto de la plataforma.',
        mentionInStatement: '1\\text{ m/s}$ respecto del suelo',
      },
    ],
    simulation: {
      type: 'man-walking-turntable-rim',
      radiusM: 2,
      platformInertiaKgM2: 280,
      manMassKg: 70,
      manGroundSpeedMs: 1,
    },
    glossary: [
      {
        symbol: '\\omega_{\\text{plat}}',
        name: 'Velocidad angular de la plataforma',
        description: 'Giro en sentido contrario al movimiento del hombre para mantener L = 0.',
        value: '0,5 s⁻¹ (opuesta)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Delta\\alpha',
        name: 'Desplazamiento angular del hombre (suelo)',
        description: 'Ángulo barrido en el marco inercial durante una vuelta relativa sobre la plataforma.',
        value: 'π rad',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular de la Plataforma',
        questionPrompt: 'Calcular el módulo y sentido de $\\omega$ de la plataforma.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación del Momento Cinético Axial desde el Reposo',
            explanation:
              'Como no hay momentos externos respecto del eje vertical y el sistema partió del reposo ($L_0 = 0$), el momento cinético total se mantiene nulo. El hombre aporta $L_H = +m v R$, por lo que la plataforma debe girar en sentido opuesto:',
            formulaKatex: '\\vec{L}_H + \\vec{L}_{\\text{plat}} = \\vec{0} \\implies m v R - I\\,\\omega = 0',
            substitutionKatex: '\\omega = \\frac{70\\text{ kg} \\cdot 1\\text{ m/s} \\cdot 2\\text{ m}}{280\\text{ kg}\\cdot\\text{m}^2} = \\frac{140}{280}\\text{ s}^{-1}',
            resultKatex: '\\omega = 0{,}5\\text{ s}^{-1}\\text{ (en sentido opuesto al hombre)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Desplazamiento Angular del Hombre respecto del Suelo',
        questionPrompt: 'Determinar $\\Delta\\alpha$ al completar una vuelta sobre la plataforma.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad Angular Relativa Hombre–Plataforma',
            explanation:
              'Respecto del suelo, el hombre avanza con velocidad angular $\\omega_H = v/R = 1/2 = 0{,}5\\text{ s}^{-1}$ en un sentido y la plataforma gira a $\\omega = 0{,}5\\text{ s}^{-1}$ en el sentido contrario. Su velocidad angular relativa respecto de la plataforma es la suma de módulos:',
            formulaKatex: '\\omega_{\\text{rel}} = \\omega_H + \\omega_{\\text{plat}}',
            substitutionKatex: '\\omega_{\\text{rel}} = 0{,}5\\text{ s}^{-1} + 0{,}5\\text{ s}^{-1} = 1\\text{ s}^{-1}',
          },
          {
            stepNumber: 2,
            title: 'Tiempo de Una Vuelta Relativa y Ángulo en el Suelo',
            explanation:
              'El tiempo empleado en recorrer $2\\pi\\text{ rad}$ sobre la plataforma es $T = 2\\pi / \\omega_{\\text{rel}}$. En ese mismo lapso, respecto del suelo el hombre barre:',
            formulaKatex: 'T = \\frac{2\\pi}{\\omega_{\\text{rel}}} = 2\\pi\\text{ s} \\quad ; \\quad \\Delta\\alpha = \\omega_H\\,T',
            substitutionKatex: '\\Delta\\alpha = 0{,}5\\text{ s}^{-1} \\cdot 2\\pi\\text{ s}',
            resultKatex: '\\Delta\\alpha = \\pi\\text{ rad}\\;(180^\\circ)',
            keyTakeaway: 'Mientras el hombre recorre media vuelta respecto al suelo, la plataforma gira media vuelta en sentido opuesto debajo de sus pies, sumando exactamente 1 vuelta relativa.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de L = 0 y Cinemática Angular Relativa',
      formula: 'm v R = I\\,\\omega_{\\text{plat}} \\quad ; \\quad \\omega_{\\text{rel}} = \\frac{v}{R} + \\omega_{\\text{plat}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Conservación del momento cinético (p. 33)',
    },
    examTraps: [
      {
        title: 'Usar ω_rel = 1 m/s en lugar de velocidad respecto del suelo',
        explanation:
          'Si $v$ fuese relativa a la plataforma, la velocidad del hombre respecto al suelo sería $v - \\omega R$, cambiando $\\omega_{\\text{plat}}$ a $0{,}28\\text{ s}^{-1}$. Leer cuidadosamente el marco de referencia dado en el enunciado.',
        mistakeType: 'Confusión de Marco Inercial',
      },
      {
        title: 'Responder 2π rad en el inciso b)',
        explanation:
          'Dar una vuelta sobre un disco que retrocede debajo de los pies requiere barrer menos de $2\\pi$ en el suelo.',
        mistakeType: 'Olvidar Movimiento Relativo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En problemas de plataforma y caminante, anoten explícitamente qué velocidad está dada respecto del suelo (marco inercial) y cuál respecto de la plataforma (marco móvil).',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-58',
        author: 'Paula R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Qué ángulo giró la plataforma en sentido contrario durante esa misma vuelta?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Como $\\omega_{\\text{plat}} = 0{,}5\\text{ s}^{-1}$ durante $T = 2\\pi\\text{ s}$, la plataforma giró $\\Delta\\theta_{\\text{plat}} = \\pi\\text{ rad}$ en sentido opuesto; así $\\Delta\\alpha + \\Delta\\theta_{\\text{plat}} = 2\\pi$.',
            votes: 12,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sistema en reposo inicial sin momentos externos axiales: se conserva $L_z = 0$ haciendo girar la plataforma al revés; el tiempo de vuelta usa $\\omega_{\\text{rel}}$.',
      referenceSystem: 'Eje vertical $z$ sin roce; rapidez $v = 1\\text{ m/s}$ dada respecto del suelo (inercial) y ángulo $\\Delta\\alpha$ medido también respecto del suelo.',
      roadmap: 'a) Despejar $\\omega_{\\text{plat}}$ de $mvR - I\\omega_{\\text{plat}} = 0$ → b) sumar $\\omega_{\\text{rel}} = \\omega_H + \\omega_{\\text{plat}}$ para hallar $T$ y evaluar $\\Delta\\alpha = \\omega_H T$.',
    },
    finalAnswer: {
      text: 'a) $\\omega = 0{,}5\\text{ s}^{-1}$ (opuesta al hombre) ; b) $\\Delta\\alpha = \\pi\\text{ rad}$',
      katex: '\\text{a) } \\omega = 0{,}5\\text{ s}^{-1}\\text{ (opuesta)} \\quad ; \\quad \\text{b) } \\Delta\\alpha = \\pi\\text{ rad}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 59: CHOQUE ELÁSTICO DE DISCO CONTRA VARILLA EN MESA LISA
  // =========================================================================
  {
    id: 'dinamica-rigido-59',
    unitId: 'dinamica-rigido-2',
    number: 59,
    title: 'Problema 59: Choque Elástico Excéntrico entre Disco y Varilla Libre',
    shortTitle: 'Choque elástico disco contra varilla',
    shortSummary:
      'Un disco choca elásticamente sobre una mesa lisa a distancia d del centro de una varilla; hallar magnitudes conservadas y velocidades finales.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 59 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Choque Elástico', 'Varilla Libre', 'Conservación P, L y Ec', 'Mesa Lisa'],
    statement: `Sobre una mesa horizontal perfectamente lisa reposa una varilla homogénea de masa $M$ y longitud $L$ ($I_{\\text{CM}} = \\frac{1}{12}ML^2$). Un pequeño disco de masa $m$ se desliza perpendicularmente a la varilla con rapidez $v$ e impacta elásticamente contra ella a una distancia $d$ de su centro de masa.
a) Indicar qué magnitudes físicas se conservan durante el choque.
b) Hallar el valor simbólico de $m$ para que el disco quede en reposo después del choque.
c) Calcular numéricamente $m$ si $M = 1\\text{ kg}$, $L = 1\\text{ m}$, $d = 0{,}2\\text{ m}$ y $v = 20\\text{ m/s}$.
d) Con los mismos datos, calcular las velocidades finales $v_m$, $v_M$ (del CM) y $\\omega$ si $m = 1\\text{ kg}$.`,
    initialData: [
      {
        label: 'Varilla homogénea en reposo',
        symbol: 'M, L, d',
        value: '1 kg / 1 m / 0,2 m',
        unit: 'kg, m',
        colorKey: 'distance',
        whyThisData: 'La excentricidad $d$ acopla la traslación del CM con la rotación baricéntrica ($I_{\\text{CM}} = \\frac{1}{12}ML^2$).',
        mentionInStatement: 'M = 1\\text{ kg}',
      },
      {
        label: 'Disco incidente',
        symbol: 'v, m',
        value: '20 m/s / (c: incóg., d: 1 kg)',
        unit: 'm/s, kg',
        colorKey: 'velocity',
        whyThisData: 'El choque es elástico sin vínculos, conservándose simultáneamente $\\vec{P}$, $\\vec{M}_p$ y $E_c$.',
        mentionInStatement: 'v = 20\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'disc-rod-elastic-collision',
      rodMassKg: 1,
      rodLengthM: 1,
      impactOffsetM: 0.2,
      discSpeedMs: 20,
      discMassKg: 1,
    },
    glossary: [
      {
        symbol: 'm^*',
        name: 'Masa para detención del disco',
        description: 'Valor que anula v_m tras el choque elástico excéntrico.',
        value: '0,676 kg',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_m, v_M, \\omega',
        name: 'Cinemática final para m = 1 kg',
        description: 'Rapidez residual del disco, del CM de la varilla y velocidad angular de ésta.',
        value: '3,87 / 16,13 m/s ; 38,7 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Magnitudes Conservadas en Choque Elástico Libre',
        questionPrompt: 'Indicar las magnitudes físicas que permanecen constantes durante la colisión.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sistema Aislado en Plano Horizontal Liso y Choque Elástico',
            explanation:
              'Al no existir vínculos ni fuerzas externas horizontales, se conservan la cantidad de movimiento $\\vec{P}$ y el momento cinético $\\vec{M}_p$ respecto de cualquier punto fijo. Por tratarse de un choque elástico en plano horizontal ($\\Delta E_p = 0$), también se conserva la energía cinética $E_c$ (y la energía mecánica total $E_M$):',
            formulaKatex: '\\vec{P} = \\text{cte} \\quad ; \\quad \\vec{M}_p^O = \\text{cte} \\quad ; \\quad E_c = \\text{cte} \\quad (E_p = \\text{cte},\\; E_M = \\text{cte})',
            resultKatex: '\\vec{P},\\; \\vec{M}_p,\\; E_c,\\; E_p,\\; E_M',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Masa m para que el Disco Quede en Reposo',
        questionPrompt: 'Despejar $m$ en función de $M, L, d$ imponiendo $v_m = 0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones de Conservación con v_m = 0',
            explanation:
              'Si tras el choque el disco queda en reposo ($v_m = 0$), todo su impulso lineal y angular se transfiere a la varilla. Tomando el punto fijo $O$ coincidente con el CM de la varilla en el instante del impacto:',
            formulaKatex: 'mv = M v_M \\quad ; \\quad mvd = I_{\\text{CM}}\\omega = \\frac{1}{12}ML^2\\omega \\quad ; \\quad \\frac{1}{2}mv^2 = \\frac{1}{2}M v_M^2 + \\frac{1}{2}\\left(\\frac{1}{12}ML^2\\right)\\omega^2',
          },
          {
            stepNumber: 2,
            title: 'Eliminación de v_M y ω',
            explanation:
              'De las dos primeras ecuaciones, $v_M = \\frac{m}{M}v$ y $\\omega = \\frac{12md}{ML^2}v$. Reemplazando en la ecuación de energía cinética y simplificando $\\frac{1}{2}mv^2$:',
            formulaKatex: '1 = \\frac{m}{M} + \\frac{12\\,m\\,d^2}{M L^2} = \\frac{m}{M}\\left(1 + \\frac{12 d^2}{L^2}\\right)',
            resultKatex: 'm = \\frac{L^2 M}{12 d^2 + L^2}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Cálculo Numérico de m',
        questionPrompt: 'Evaluar $m$ para $M = 1\\text{ kg}$, $L = 1\\text{ m}$ y $d = 0{,}2\\text{ m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución de Valores',
            explanation: 'Reemplazamos en la fórmula hallada en el inciso b):',
            formulaKatex: 'm = \\frac{L^2 M}{12 d^2 + L^2}',
            substitutionKatex: 'm = \\frac{1^2 \\cdot 1}{12(0{,}2)^2 + 1^2} = \\frac{1}{1{,}48}\\text{ kg}',
            resultKatex: 'm = 0{,}676\\text{ kg}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Velocidades Finales para m = 1 kg',
        questionPrompt: 'Determinar $v_m$, $v_M$ y $\\omega$ si $m = 1\\text{ kg}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sistema General de Conservación para m = M = 1 kg',
            explanation:
              'Planteamos las tres leyes conservando $v_m$ como incógnita:\n1) $m v = m v_m + M v_M \\Rightarrow v - v_m = v_M$ (al ser $m = M = 1\\text{ kg}$).\n2) $m v d = m v_m d + \\frac{1}{12}ML^2\\omega \\Rightarrow \\omega = \\frac{12 d}{L^2}(v - v_m) = 2{,}4\\,v_M$.\n3) Sustituyendo en la conservación de energía cinética:',
            formulaKatex: 'm(v^2 - v_m^2) = M v_M^2 + \\frac{1}{12}ML^2\\omega^2 \\implies (v - v_m)(v + v_m) = v_M^2\\left(1 + \\frac{12d^2}{L^2}\\right)',
            substitutionKatex: 'v + v_m = 1{,}48\\,v_M \\quad ; \\quad v - v_m = v_M \\implies 2v = 2{,}48\\,v_M \\implies v_M = \\frac{40}{2{,}48} \\approx 16{,}13\\text{ m/s}',
            resultKatex: 'v_m = 3{,}87\\text{ m/s} \\quad ; \\quad v_M = 16{,}13\\text{ m/s} \\quad ; \\quad \\omega = 38{,}7\\text{ s}^{-1}',
            keyTakeaway: 'El disco no se detiene sino que continúa avanzando a $3{,}87\\text{ m/s}$ porque su masa ($1\\text{ kg}$) supera a la masa equivalente de la varilla en el punto de impacto ($0{,}676\\text{ kg}$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choque Elástico Libre contra Cuerpo Rígido',
      formula: 'm(v - v_m) = M v_M \\quad ; \\quad m(v - v_m)d = I_{\\text{CM}}\\omega \\quad ; \\quad v + v_m = v_M\\left(1 + \\frac{M d^2}{I_{\\text{CM}}}\\right)',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Choques elásticos con cuerpo rígido libre (p. 34)',
    },
    examTraps: [
      {
        title: 'Olvidar la rotación al plantear la conservación de energía',
        explanation:
          'Si se omite $\\frac{1}{2}I_{\\text{CM}}\\omega^2$, parece que $m = M = 1\\text{ kg}$ detendría al disco (como en choque 1D de partículas), lo cual es falso para $d \\neq 0$.',
        mistakeType: 'Rotación Omitida en Energía',
      },
      {
        title: 'Tomar el momento de inercia de la varilla como ML²/3 o ML²/2',
        explanation:
          'Al no estar articulada en un extremo, la varilla rota alrededor de su CM con $I_{\\text{CM}} = \\frac{1}{12}ML^2$.',
        mistakeType: 'Error de Momento de Inercia',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'El truco algebraico clave en choques elásticos con rígidos es factorizar $v^2 - v_m^2 = (v - v_m)(v + v_m)$ y dividir por la ecuación de cantidad de movimiento $m(v - v_m) = M v_M$: el sistema cuadrático se vuelve lineal.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-59',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué pasa en el caso límite $d = 0$ (choque central)?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Con $d = 0$, la fórmula del inciso b) da $m = M$ y para $m = M = 1\\text{ kg}$ da $v_m = 0$, $v_M = v = 20\\text{ m/s}$ y $\\omega = 0$: se recupera exactamente el choque elástico central entre dos masas iguales.',
            votes: 16,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Choque elástico libre sobre mesa lisa: sin vínculos ni fricción se conservan simultáneamente $\\vec{P}$, $\\vec{M}_p^O$ y $E_c$.',
      referenceSystem: 'Mesa horizontal lisa; eje $+x$ en la dirección incidente del disco, polo $O$ coincidente con el $\\text{CM}$ de la varilla ($I_{\\text{CM}} = \\frac{1}{12}ML^2$).',
      roadmap: 'a) Listar invariantes → b,c) imponer $v_m = 0$ en $\\vec{P}$, $\\vec{M}_p$ y $E_c$ para despejar $m$ → d) factorizar $v^2-v_m^2$ y resolver para $m = 1\\text{ kg}$.',
    },
    finalAnswer: {
      text: 'a) $\\vec{P}, \\vec{M}_p, E_c, E_p, E_M$ ; b) $m = \\frac{L^2 M}{12d^2 + L^2}$ ; c) $0{,}676\\text{ kg}$ ; d) $v_m = 3{,}87\\text{ m/s},\\; v_M = 16{,}13\\text{ m/s},\\; \\omega = 38{,}7\\text{ s}^{-1}$',
      katex: '\\text{b) } m = \\frac{L^2 M}{12d^2 + L^2} \\;\\; \\text{c) } 0{,}676\\text{ kg} \\;\\; \\text{d) } v_m = 3{,}87\\text{ m/s},\\; v_M = 16{,}13\\text{ m/s},\\; \\omega = 38{,}7\\text{ s}^{-1}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 60: PARTÍCULA ADHERIDA AL BORDE DE UN DISCO CON EJE FIJO EN O
  // =========================================================================
  {
    id: 'dinamica-rigido-60',
    unitId: 'dinamica-rigido-2',
    number: 60,
    title: 'Problema 60: Choque Plástico de Partícula contra Disco con Eje Fijo',
    shortTitle: 'Choque plástico en disco con eje fijo',
    shortSummary:
      'Una partícula incide tangencialmente sobre el borde de un disco articulado en su centro O y queda adherida; hallar ω y la variación de energía.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 60 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Eje Fijo', 'Choque Plástico', 'Momento Angular', 'Pérdida de Energía'],
    statement: `Una partícula de masa $m$ que se mueve con velocidad $v_0$ choca tangencialmente y queda adherida al borde de un disco homogéneo de masa $M$ y radio $R$ inicialmente en reposo, el cual puede girar sin rozamiento alrededor de un eje fijo que pasa por su centro $O$.
a) Demostrar que la velocidad angular final del sistema es $\\omega = \\dfrac{m v_0}{R\\left(\\frac{1}{2}M + m\\right)}$.
b) Calcular la variación de energía mecánica $\\Delta E$ si $R = 0{,}2\\text{ m}$, $M = 1{,}4\\text{ kg}$, $m = 0{,}1\\text{ kg}$ y $v_0 = 40\\text{ m/s}$.`,
    initialData: [
      {
        label: 'Disco con eje fijo en O',
        symbol: 'R, M',
        value: '0,2 m / 1,4 kg',
        unit: 'm, kg',
        colorKey: 'distance',
        whyThisData: 'El eje fijo en $O$ impide la conservación de $\\vec{P}$ (aparece reacción impulsiva en $O$), pero conserva $\\vec{L}_O$.',
        mentionInStatement: 'R = 0{,}2\\text{ m}',
      },
      {
        label: 'Partícula incidente',
        symbol: 'm, v_0',
        value: '0,1 kg / 40 m/s',
        unit: 'kg, m/s',
        colorKey: 'velocity',
        whyThisData: 'Aporta el momento cinético inicial $m v_0 R$ y la energía cinética inicial $\\frac{1}{2}m v_0^2 = 80\\text{ J}$.',
        mentionInStatement: 'm = 0{,}1\\text{ kg}',
      },
    ],
    simulation: {
      type: 'particle-fixed-disc-impact',
      discRadiusM: 0.2,
      discMassKg: 1.4,
      particleMassKg: 0.1,
      particleSpeedMs: 40,
    },
    glossary: [
      {
        symbol: '\\omega',
        name: 'Velocidad angular final',
        description: 'Rapidez angular común del disco y la partícula adherida.',
        value: '25 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Delta E',
        name: 'Variación de energía del sistema',
        description: 'Pérdida de energía cinética en el choque plástico.',
        value: '-70 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostración de ω por Conservación de L_O',
        questionPrompt: 'Demostrar la expresión simbólica de $\\omega$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación del Momento Cinético respecto del Eje Fijo O',
            explanation:
              'Durante la colisión, el vínculo en $O$ ejerce una fuerza impulsiva cuya recta de acción pasa por $O$, generando torque nulo respecto de ese punto ($\\vec{M}_{F,\\text{ext}}^O = \\vec{0}$). Por ello se conserva $\\vec{L}_O$:',
            formulaKatex: 'L_{O,i} = L_{O,f} \\implies m v_0 R = \\left(I_{\\text{disco}} + m R^2\\right)\\omega',
            substitutionKatex: 'm v_0 R = \\left(\\frac{1}{2}M R^2 + m R^2\\right)\\omega = R^2\\left(\\frac{1}{2}M + m\\right)\\omega',
            resultKatex: '\\omega = \\frac{m v_0}{R\\left(\\frac{1}{2}M + m\\right)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Variación de Energía en el Choque Plástico',
        questionPrompt: 'Calcular $\\Delta E$ con los datos numéricos provistos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación de ω, Ec_i y Ec_f',
            explanation:
              'Calculamos la velocidad angular posterior y comparamos las energías cinéticas (sobre plano horizontal o en el instante inmediato al choque no varía la energía potencial):',
            formulaKatex: '\\omega = \\frac{m v_0}{R(\\frac{1}{2}M + m)} \\quad ; \\quad \\Delta E = \\frac{1}{2}I_{\\text{tot}}\\omega^2 - \\frac{1}{2}m v_0^2',
            substitutionKatex: '\\omega = \\frac{0{,}1 \\cdot 40}{0{,}2(0{,}7 + 0{,}1)} = \\frac{4}{0{,}16} = 25\\text{ s}^{-1} \\quad ; \\quad I_{\\text{tot}} = 0{,}8\\cdot (0{,}2)^2 = 0{,}032\\text{ kg}\\cdot\\text{m}^2',
            resultKatex: '\\Delta E = 10\\text{ J} - 80\\text{ J} = -70\\text{ J}',
            keyTakeaway: 'El $87{,}5\\%$ de la energía cinética inicial se disipa en la deformación plástica al adherirse la partícula.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choque Plástico contra Rígido con Eje Fijo en O',
      formula: 'm v_0 R = (I_O + m R^2)\\omega \\quad ; \\quad \\Delta E = \\frac{1}{2}(I_O + m R^2)\\omega^2 - \\frac{1}{2}m v_0^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Choque cuerpo-bala con vínculo fijo en O (p. 34)',
    },
    examTraps: [
      {
        title: 'Plantear conservación de la cantidad de movimiento lineal P',
        explanation:
          'Al existir un eje fijo en $O$, el perno ejerce un impulso externo $\\vec{I}_O \\neq \\vec{0}$ durante el choque, de modo que $\\vec{P}$ no se conserva.',
        mistakeType: 'Conservación Indebida de P',
      },
      {
        title: 'Olvidar el término m R² en el momento de inercia final',
        explanation:
          'Una vez adherida al borde, la partícula también gira con el disco y aporta $mR^2$ a la inercia total respecto de $O$.',
        mistakeType: 'Inercia Incompleta',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En todo choque con cuerpo rígido articulado en un punto fijo $O$, el único punto respecto al cual el momento de las fuerzas de vínculo es nulo es precisamente $O$: conserven siempre $\\vec{L}_O$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-60',
        author: 'Enzo K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo se calcula el impulso que ejerce el eje $O$ durante el choque si lo piden en un parcial?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Con $\\vec{I}_O = \\Delta\\vec{P}_{\\text{sis}} = (m\\omega R + M v_{\\text{CM},f}) - m v_0$. Como el CM del disco está en $O$ ($v_{\\text{CM},f} = 0$), resulta $I_O = m(\\omega R - v_0) = 0{,}1(5 - 40) = -3{,}5\\text{ N}\\cdot\\text{s}$ en sentido opuesto a $v_0$.',
            votes: 15,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Disco articulado en eje fijo $O$: la reacción impulsiva del perno rompe la conservación de $\\vec{P}$, pero su momento respecto de $O$ es nulo y conserva $\\vec{L}_O$.',
      referenceSystem: 'Eje fijo $O$ en el centro del disco ($I_O = \\frac{1}{2}MR^2$); partícula incide tangencialmente a distancia $R$ en el plano del disco.',
      roadmap: 'a) Igualar $mv_0 R = (\\frac{1}{2}MR^2 + mR^2)\\omega$ y despejar $\\omega$ → b) calcular $\\Delta E = E_{cf} - E_{c0}$.',
    },
    finalAnswer: {
      text: 'a) $\\omega = \\frac{m v_0}{R(\\frac{1}{2}M + m)}$ ; b) $\\Delta E = -70\\text{ J}$',
      katex: '\\text{a) } \\omega = \\frac{m v_0}{R\\left(\\frac{1}{2}M + m\\right)} \\quad ; \\quad \\text{b) } \\Delta E = -70\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 61: HOMBRE CAMINA HACIA EL CENTRO SOBRE DISCO GIRATORIO
  // =========================================================================
  {
    id: 'dinamica-rigido-61',
    unitId: 'dinamica-rigido-2',
    number: 61,
    title: 'Problema 61: Hombre Caminando hacia el Centro de un Disco Giratorio',
    shortTitle: 'Hombre camina al centro sobre un disco',
    shortSummary:
      'Un hombre en el borde de un disco giratorio camina 3 m hacia el centro; hallar la velocidad angular final, ΔEc del sistema y el trabajo hecho.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 61 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Conservación de Momento Angular', 'Trabajo sobre el Disco', 'Energía Cinética'],
    statement: `Un disco horizontal homogéneo de radio $R = 6\\text{ m}$ y masa $M = 200\\text{ kg}$ gira libremente sin rozamiento alrededor de su eje vertical central. Un hombre de masa $m = 100\\text{ kg}$ se encuentra parado en el borde, moviéndose solidariamente con el disco a una velocidad tangencial $v_{\\text{tan}} = 0{,}2\\text{ m/s}$. A continuación el hombre camina radialmente $3\\text{ m}$ hacia el centro del disco ($r_f = 3\\text{ m}$).
a) Hallar la velocidad angular final $\\omega_f$ del sistema.
b) Calcular la variación de energía cinética $\\Delta E_c$ del sistema y el trabajo realizado por el hombre sobre el disco.`,
    initialData: [
      {
        label: 'Disco homogéneo',
        symbol: 'R, M',
        value: '6 m / 200 kg',
        unit: 'm, kg',
        colorKey: 'distance',
        whyThisData: 'Su inercia constante es $I_{\\text{disco}} = \\frac{1}{2}MR^2 = 3600\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: 'R = 6\\text{ m}',
      },
      {
        label: 'Hombre y velocidad tangencial inicial',
        symbol: 'm, v_{\\text{tan}}, r_f',
        value: '100 kg / 0,2 m/s / 3 m',
        unit: 'kg, m/s, m',
        colorKey: 'velocity',
        whyThisData: 'Fijan $\\omega_0 = v_{\\text{tan}}/R = 1/30\\text{ s}^{-1}$ y la reducción de inercia del hombre de $mR^2 = 3600$ a $mr_f^2 = 900\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: 'v_{\\text{tan}} = 0{,}2\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'man-walking-inward-disc',
      discRadiusM: 6,
      discMassKg: 200,
      manMassKg: 100,
      initialTangentialSpeedMs: 0.2,
      walkInwardDistM: 3,
    },
    glossary: [
      {
        symbol: '\\omega_f',
        name: 'Velocidad angular final',
        description: 'Rapidez angular al ubicarse el hombre a r_f = 3 m.',
        value: '0,053 s⁻¹ (0,0533)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\Delta E_c',
        name: 'Variación de Ec del sistema',
        description: 'Incremento total de energía cinética entre disco y hombre.',
        value: '2,4 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_{F_p,H}',
        name: 'Trabajo del hombre sobre el disco',
        description: 'Igual a la variación de energía cinética exclusivamente del disco.',
        value: '3,12 J',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular Final por Conservación de L',
        questionPrompt: 'Determinar $\\omega_f$ cuando el hombre alcanza $r_f = 3\\text{ m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inercias Inicial y Final y Conservación de L_z',
            explanation:
              'La velocidad angular inicial es $\\omega_0 = v_{\\text{tan}}/R = 0{,}2/6 = 1/30\\text{ s}^{-1}$. Como las fuerzas entre hombre y disco son internas y el eje carece de roce, se conserva $L_z$:',
            formulaKatex: 'I_0 = \\frac{1}{2}MR^2 + mR^2 \\quad ; \\quad I_f = \\frac{1}{2}MR^2 + mr_f^2 \\quad ; \\quad I_0\\omega_0 = I_f\\omega_f',
            substitutionKatex: 'I_0 = 3600 + 3600 = 7200\\text{ kg}\\cdot\\text{m}^2 \\quad ; \\quad I_f = 3600 + 900 = 4500\\text{ kg}\\cdot\\text{m}^2 \\implies \\omega_f = \\frac{7200}{4500}\\cdot\\frac{1}{30}',
            resultKatex: '\\omega_f = 0{,}0533\\text{ s}^{-1} \\approx 0{,}053\\text{ s}^{-1}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Variación de Ec del Sistema y Trabajo sobre el Disco',
        questionPrompt: 'Calcular $\\Delta E_c$ del sistema y el trabajo que realiza el hombre sobre el disco.',
        steps: [
          {
            stepNumber: 1,
            title: 'Variación de Energía Cinética del Sistema Completo',
            explanation:
              'Calculamos $E_{c0}$ y $E_{cf}$ del conjunto disco + hombre:',
            formulaKatex: '\\Delta E_c = \\frac{1}{2}I_f\\omega_f^2 - \\frac{1}{2}I_0\\omega_0^2',
            substitutionKatex: 'E_{c0} = \\frac{1}{2}(7200)\\left(\\frac{1}{30}\\right)^2 = 4\\text{ J} \\quad ; \\quad E_{cf} = \\frac{1}{2}(4500)(0{,}05333)^2 = 6{,}4\\text{ J}',
            resultKatex: '\\Delta E_c = 6{,}4\\text{ J} - 4\\text{ J} = 2{,}4\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Trabajo Realizado por el Hombre sobre el Disco',
            explanation:
              'Aislando únicamente el disco ($I_{\\text{disco}} = 3600\\text{ kg}\\cdot\\text{m}^2$), la única fuerza que realiza trabajo sobre él es la fuerza tangencial de rozamiento ejercida por los pies del hombre:',
            formulaKatex: 'L_{F_p,H} = \\Delta E_{c,\\text{disco}} = \\frac{1}{2}I_{\\text{disco}}(\\omega_f^2 - \\omega_0^2)',
            substitutionKatex: 'L_{F_p,H} = \\frac{1}{2}(3600)\\left[(0{,}05333)^2 - \\left(\\frac{1}{30}\\right)^2\\right] = 1800\\left(\\frac{2{,}56 - 1}{900}\\right)',
            resultKatex: 'L_{F_p,H} = 3{,}12\\text{ J}',
            didacticNotes: [
              'Nota de edición de guía: algunas impresiones tenían originalmente anotado $-0{,}7\\text{ J}$ (que corresponde a $\\Delta E_{c,\\text{hombre}} = 1{,}28 - 2{,}00 = -0{,}72\\text{ J}$) y fue corregido a mano a $L_{F_p,H} = 3{,}12\\text{ J}$ ($\\Delta E_{c,\\text{disco}} = +3{,}12\\text{ J}$). Nótese que $+3{,}12\\text{ J} - 0{,}72\\text{ J} = +2{,}40\\text{ J} = \\Delta E_{c,\\text{sistema}}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo Mutuo y Variación de Energía Cinética por Subsistema',
      formula: 'I_0\\omega_0 = I_f\\omega_f \\quad ; \\quad L_{\\text{hombre}\\to\\text{disco}} = \\Delta E_{c,\\text{disco}} = \\frac{1}{2}I_{\\text{disco}}(\\omega_f^2 - \\omega_0^2)',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Conservación del momento cinético (p. 33)',
    },
    examTraps: [
      {
        title: 'Confundir ΔEc del sistema (2,4 J) con el trabajo del hombre sobre el disco (3,12 J)',
        explanation:
          'Al caminar hacia adentro por efecto Coriolis, el hombre cede energía tangencial al disco acelerándolo ($+3{,}12\\text{ J}$) y pierde energía cinética propia ($-0{,}72\\text{ J}$), mientras sus músculos aportan los $+2{,}4\\text{ J}$ netos del sistema.',
        mistakeType: 'Confusión Sistema vs Subsistema',
      },
      {
        title: 'Tomar r_f = 3 m como desplazamiento desde el centro en lugar de desde el borde',
        explanation:
          'Como el radio es $R = 6\\text{ m}$ y camina $3\\text{ m}$ hacia el centro, la distancia final al eje coincide en $r_f = 6 - 3 = 3\\text{ m}$.',
        mistakeType: 'Lectura de Geometría',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para responder con precisión qué trabajo recibe un cuerpo aislado (aquí el disco), apliquen siempre $L_{\\text{ext sobre }A} = \\Delta E_{c,A}$ únicamente sobre ese cuerpo.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-61',
        author: 'Lucía P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la energía cinética del hombre disminuye si la velocidad angular $\\omega$ aumenta?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Roberto Suárez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque su distancia al eje se reduce a la mitad ($6\\text{ m} \\to 3\\text{ m}$), de modo que su rapidez tangencial baja de $v_0 = 0{,}20\\text{ m/s}$ a $v_f = 3 \\cdot 0{,}0533 = 0{,}16\\text{ m/s}$, y $\\Delta E_{c,\\text{hombre}} = \\frac{1}{2}(100)(0{,}16^2 - 0{,}20^2) = -0{,}72\\text{ J}$.',
            votes: 17,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sin momentos externos en el eje vertical, $L_z = I\\omega$ se conserva al cambiar $r$; para el trabajo recibido por el disco aislado se aplica $L_{\\text{sobre disco}} = \\Delta E_{c,\\text{disco}}$.',
      referenceSystem: 'Eje vertical $z$ sin fricción; hombre pasa de $r_0 = 6\\text{ m}$ a $r_f = 3\\text{ m}$ con $\\omega_0 = v_{\\text{tan}}/R$.',
      roadmap: 'a) Despejar $\\omega_f$ de $I_0\\omega_0 = I_f\\omega_f$ → b) hallar $\\Delta E_c$ total y luego $L_{F_p,H} = \\Delta E_{c,\\text{disco}}$.',
    },
    finalAnswer: {
      text: 'a) $\\omega_f = 0{,}053\\text{ s}^{-1}$ ; b) $\\Delta E_c = 2{,}4\\text{ J}$ ; $L_{F_p,H} = 3{,}12\\text{ J}$',
      katex: '\\text{a) } \\omega_f = 0{,}053\\text{ s}^{-1} \\quad ; \\quad \\text{b) } \\Delta E_c = 2{,}4\\text{ J} \\;;\\; L_{F_p,H} = 3{,}12\\text{ J}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 62: PRECESIÓN DE UN DISCO GIROSCÓPICO (g = 9,8 EXPLÍCITO)
  // =========================================================================
  {
    id: 'dinamica-rigido-62',
    unitId: 'dinamica-rigido-2',
    number: 62,
    title: 'Problema 62: Velocidad Angular de Precesión de un Giróscopo',
    shortTitle: 'Precesión de disco giroscópico (g=9,8)',
    shortSummary:
      'Un disco de 0,1 kg gira a 100 s⁻¹ alrededor de su eje horizontal sujeto a 0,1 m del eje vertical z; calcular su velocidad angular de precesión.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 62 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Precesión Giroscópica', 'Momento Cinético', 'Torque Gravitatorio', 'Dinámica Espacial'],
    statement: `Un disco homogéneo de masa $m = 0{,}1\\text{ kg}$ y radio $r = 0{,}05\\text{ m}$ gira rápidamente alrededor de su eje horizontal propio con velocidad angular $\\omega = 100\\text{ s}^{-1}$. Su eje se encuentra montado en un pivote sobre el eje vertical $z$ a una distancia $R = 0{,}1\\text{ m}$ del centro del disco. Adoptando explícitamente $g = 9{,}8\\text{ m/s}^2$, determinar la velocidad angular de precesión $\\Omega$ del conjunto alrededor del eje vertical $z$.`,
    initialData: [
      {
        label: 'Disco giratorio (spin)',
        symbol: 'm, r, \\omega',
        value: '0,1 kg / 0,05 m / 100 s⁻¹',
        unit: 'kg, m, s⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Fijan el momento cinético de espín $L_s = I\\omega = \\frac{1}{2}mr^2\\omega = 0{,}0125\\text{ kg}\\cdot\\text{m}^2/\\text{s}$ a lo largo del eje horizontal.',
        mentionInStatement: '\\omega = 100\\text{ s}^{-1}',
      },
      {
        label: 'Brazo al pivote y gravedad explícita',
        symbol: 'R, g',
        value: '0,1 m / 9,8 m/s²',
        unit: 'm, m/s²',
        colorKey: 'acceleration',
        whyThisData: 'Este ejercicio indica explícitamente $g = 9{,}8\\text{ m/s}^2$ (a diferencia de P1–P61 con $|g| = 10\\text{ m/s}^2$) para calcular el torque gravitatorio $M_F = mgR$.',
        mentionInStatement: 'g = 9{,}8\\text{ m/s}^2',
      },
    ],
    simulation: {
      type: 'gyroscope-precession-disc',
      discMassKg: 0.1,
      discRadiusM: 0.05,
      pivotDistM: 0.1,
      spinOmegaRadS: 100,
      gravityMs2: 9.8,
    },
    glossary: [
      {
        symbol: '\\Omega',
        name: 'Velocidad angular de precesión',
        description: 'Rapidez con la que rota el eje del disco en el plano horizontal alrededor del eje z.',
        value: '7,84 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_s',
        name: 'Momento cinético de espín',
        description: 'Componente dominante de L dirigida según el eje de simetría del disco.',
        value: '0,0125 kg·m²/s',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Ecuación Giroscópica Fundamental (dL/dt = M_F)',
        questionPrompt: 'Calcular la velocidad angular de precesión $\\Omega$ con $g = 9{,}8\\text{ m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Torque Gravitatorio Perpendicular al Momento Cinético',
            explanation:
              'En espín rápido ($\\omega \\gg \\Omega$), el momento cinético total coincide con el de espín $\\vec{L}_s = I\\vec{\\omega}$ horizontal; el peso $m\\vec{g}$ genera respecto de $O$ un momento horizontal perpendicular a $\\vec{L}_s$:',
            formulaKatex: '\\vec{M}_F^O = \\vec{R} \\times m\\vec{g} \\implies |M_F^O| = m g R',
          },
          {
            stepNumber: 2,
            title: 'Deducción de Ω desde el Teorema del Impulso Angular',
            explanation:
              'La precesión giroscópica no tiene recuadro cerrado en el Resumen oficial y se deduce de las págs. 21 y 31–32: por el teorema momento–impulso angular $\\sum \\vec{M}_{F,\\text{ext}}^O\\,\\Delta t = \\Delta\\vec{L}_O$ con $\\vec{L}_{\\text{CM}} = I_{\\text{CM}}\\vec{\\omega}$ ($L_s = I\\omega$), en un $\\Delta t$ pequeño $\\vec{L}_s$ gira horizontalmente un ángulo $\\Delta\\varphi$ cumpliéndose $|\\Delta\\vec{L}_O| = L_s\\,\\Delta\\varphi$:',
            formulaKatex: '\\sum \\vec{M}_{F,\\text{ext}}^O\\,\\Delta t = \\Delta\\vec{L}_O \\implies M_F^O\\,\\Delta t = L_s\\,\\Delta\\varphi \\implies \\Omega = \\frac{\\Delta\\varphi}{\\Delta t} = \\frac{m g R}{I_{\\text{CM}}\\,\\omega} = \\frac{2 g R}{r^2\\omega}',
            substitutionKatex: '\\Omega = \\frac{2 \\cdot 9{,}8\\text{ m/s}^2 \\cdot 0{,}1\\text{ m}}{(0{,}05\\text{ m})^2 \\cdot 100\\text{ s}^{-1}} = \\frac{1{,}96}{0{,}25}\\text{ s}^{-1}',
            resultKatex: '\\Omega = 7{,}84\\text{ s}^{-1}',
            didacticNotes: [
              'A diferencia de los Problemas 1–61 (que adoptan $|g| = 10\\text{ m/s}^2$), el Problema 62 especifica $g = 9{,}8\\text{ m/s}^2$, obteniéndose exactamente $7{,}84\\text{ s}^{-1}$ (con $g = 10$ habría dado $8{,}00\\text{ s}^{-1}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema Momento–Impulso Angular (Precesión Deducida)',
      formula: '\\sum \\vec{M}_{F,\\text{ext}}^O\\,\\Delta t = \\Delta\\vec{L}_O \\quad ; \\quad \\vec{L}_{\\text{CM}} = I_{\\text{CM}}\\vec{\\omega}',
      canonDoc: 'Resumen Oficial UTN FRBA — Momento Angular y Conservación',
      canonPage: 'Unidad X — Teorema momento–impulso angular (pp. 21, 31–32; precesión deducida, sin recuadro cerrado en el Resumen)',
    },
    examTraps: [
      {
        title: 'Confundir el radio del disco r con el brazo al pivote R',
        explanation:
          'El momento de inercia usa el radio del disco ($r = 0{,}05\\text{ m}$), mientras que el torque del peso usa el brazo hasta el eje $z$ ($R = 0{,}1\\text{ m}$). Intercambiarlos altera $\\Omega$ por un factor $4$.',
        mistakeType: 'Confusión de Radios r vs R',
      },
      {
        title: 'Usar g = 10 m/s² ignorando el dato explícito g = 9,8 m/s²',
        explanation:
          'Aunque la guía adopta $|g| = 10\\text{ m/s}^2$ en el resto de los problemas, en P62 fija explícitamente $g = 9{,}8\\text{ m/s}^2$ dando $\\Omega = 7{,}84\\text{ s}^{-1}$.',
        mistakeType: 'Desatención de Datos del Enunciado',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Noten que la masa $m$ del disco se cancela en $\\Omega = 2gR/(r^2\\omega)$ y que a mayor velocidad de espín $\\omega$, más lenta y estable resulta la precesión $\\Omega$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-62',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué el eje no cae hacia abajo por acción del peso $mg$?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el torque $\\vec{M}_F^O = \\vec{R} \\times m\\vec{g}$ es horizontal y perpendicular a $\\vec{L}_s$: en lugar de inclinar el eje hacia abajo, produce un cambio $\\Delta\\vec{L}_s = \\vec{M}_F^O\\Delta t$ lateral que hace precesionar al disco en el plano horizontal.',
            votes: 21,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Precesión giroscópica (deducida de págs. 21 y 31–32): el momento gravitatorio $\\vec{M}_F^O$ perpendicular a $\\vec{L}_s$ produce $\\Delta\\vec{L}_O = \\vec{M}_F^O\\Delta t$ horizontal que hace precesionar al eje.',
      referenceSystem: 'Pivote $O$ en el eje vertical $z$, eje propio horizontal a distancia $R = 0{,}1\\text{ m}$ y gravedad explícita $g = 9{,}8\\text{ m/s}^2$ indicada en el enunciado.',
      roadmap: 'Calcular $M_F^O = mgR$ y $L_s = \\frac{1}{2}mr^2\\omega$ → usar $M_F^O\\Delta t = L_s\\Delta\\varphi$ para despejar $\\Omega = 2gR/(r^2\\omega)$.',
    },
    finalAnswer: {
      text: '$\\Omega = 7{,}84\\text{ s}^{-1}$ (con $g = 9{,}8\\text{ m/s}^2$ explícito)',
      katex: '\\Omega = 7{,}84\\text{ s}^{-1}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
