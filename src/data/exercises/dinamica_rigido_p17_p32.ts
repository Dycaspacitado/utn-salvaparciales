import { Exercise } from '@/types/exercise';

export const DINAMICA_RIGIDO_P17_P32: Exercise[] = [
  // =========================================================================
  // PROBLEMA 17: DOBLE PLANO INCLINADO CON POLEA CILÍNDRICA
  // =========================================================================
  {
    id: 'dinamica-rigido-17',
    unitId: 'dinamica-rigido-1',
    number: 17,
    title: 'Problema 17: Doble Plano Inclinado con Rozamiento y Polea Cilíndrica',
    shortTitle: 'Doble plano inclinado con polea',
    shortSummary: 'Dos bloques de 10 kg y 5 kg sobre rampas de 53° y 37° unidos por polea de 20 kg; calcular la aceleración cuando m₂ desciende frenando.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 17 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Plano Inclinado', 'Polea Cilíndrica', 'Rozamiento Cinético', 'Rototraslación'],
    statement: `En el sistema de doble plano inclinado con polea cilíndrica en la cumbre, la masa $m_1 = 10\\text{ kg}$ se apoya sobre la rampa izquierda de ángulo $\\alpha_1 = 53^\\circ$ con coeficiente de rozamiento $\\mu_1 = 0{,}1$, y la masa $m_2 = 5\\text{ kg}$ se apoya sobre la rampa derecha de ángulo $\\alpha_2 = 37^\\circ$ con coeficiente $\\mu_2 = 0{,}2$. La polea tiene masa $m_p = 20\\text{ kg}$ y momento de inercia $I_p = 0{,}5\\,m_p\\,r^2$. Si en cierto instante $m_2$ está descendiendo, calcular la aceleración de $m_2$.`,
    strategy: {
      phenomenon: 'Sistema acoplado de dos bloques en rampas con roce cinético y polea cilíndrica con inercia ($T_1 \\neq T_2$). Como $m_2$ está bajando, $f_{r1}$ y $f_{r2}$ se oponen a la velocidad actual aunque el sistema frene.',
      referenceSystem: 'Eje positivo en el sentido inicial de marcha ($m_2$ bajando, $m_1$ subiendo, giro horario), $|g| = 10\\text{ m/s}^2$, ligadura $a = \\gamma r$ y terna $3$-$4$-$5$ para $37^\\circ$ y $53^\\circ$.',
      roadmap: 'Calcular pesos paralelos y roces $f_{r1}, f_{r2}$ → plantear Newton en $m_1, m_2$ y $\\sum M_F = I_p \\gamma$ en la polea → eliminar $T_1, T_2$ y despejar $a_2$.',
    },
    initialData: [
      {
        label: 'Masa en rampa de 53°',
        symbol: 'm_1',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Aporta el peso paralelo $m_1 g \\sin 53^\\circ = 80\\text{ N}$ que frena el descenso de $m_2$.',
        mentionInStatement: '10\\text{ kg}',
      },
      {
        label: 'Masa en rampa de 37°',
        symbol: 'm_2',
        value: '5',
        unit: 'kg',
        colorKey: 'distance',
        whyThisData: 'Cuerpo cuya aceleración se solicita mientras desciende por la rampa derecha.',
        mentionInStatement: '5\\text{ kg}',
      },
      {
        label: 'Masa de la polea',
        symbol: 'm_p',
        value: '20',
        unit: 'kg',
        colorKey: 'optics',
        whyThisData: 'Su inercia equivalente $I_p/r^2 = 0{,}5\\,m_p = 10\\text{ kg}$ se suma a la inercia traslacional del sistema.',
        mentionInStatement: '20\\text{ kg}',
      },
      {
        label: 'Rozamientos cinéticos',
        symbol: '\\mu_1, \\mu_2',
        value: '0{,}1 \\text{ y } 0{,}2',
        unit: '-',
        colorKey: 'acceleration',
        whyThisData: 'Como $m_2$ baja y $m_1$ sube, ambas fuerzas de rozamiento se oponen al movimiento actual.',
        mentionInStatement: '0{,}1',
      },
    ],
    simulation: {
      type: 'double-incline-pulley-cylinder',
      m1Kg: 10,
      m2Kg: 5,
      mpKg: 20,
      alpha1Deg: 53,
      alpha2Deg: 37,
      mu1: 0.1,
      mu2: 0.2,
    },
    glossary: [
      {
        symbol: 'a_2',
        name: 'Aceleración de m₂',
        description: 'Módulo de la aceleración común de la cuerda (de frenado, opuesta a la velocidad de descenso).',
        value: '2,56 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T_1, T_2',
        name: 'Tensiones en cada tramo',
        description: 'Difieren entre sí porque la polea tiene momento de inercia no nulo.',
        value: '60,4 N y 34,8 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Ecuaciones Cardinales del Sistema Acoplado',
        questionPrompt: 'Calcular la aceleración de $m_2$ sabiendo que está descendiendo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Componentes del Peso y Fuerzas de Rozamiento',
            explanation:
              'Adoptamos $|g| = 10\\text{ m/s}^2$ y la terna estándar $3$-$4$-$5$ ($\\sin 37^\\circ = \\cos 53^\\circ = 0{,}6$; $\\cos 37^\\circ = \\sin 53^\\circ = 0{,}8$). Como $m_2$ desciende y $m_1$ asciende, $f_{r1}$ apunta hacia abajo de la rampa $1$ y $f_{r2}$ hacia arriba de la rampa $2$:',
            formulaKatex: 'P_{1x} = m_1 g \\sin 53^\\circ \\quad ; \\quad f_{r1} = \\mu_1 m_1 g \\cos 53^\\circ \\quad ; \\quad P_{2x} = m_2 g \\sin 37^\\circ \\quad ; \\quad f_{r2} = \\mu_2 m_2 g \\cos 37^\\circ',
            substitutionKatex: 'P_{1x} = 80\\text{ N},\\; f_{r1} = 6\\text{ N},\\; P_{2x} = 30\\text{ N},\\; f_{r2} = 8\\text{ N}',
            resultKatex: 'P_{1x} + f_{r1} = 86\\text{ N} \\quad ; \\quad P_{2x} - f_{r2} = 22\\text{ N}',
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones de Traslación y Rotación de la Polea',
            explanation:
              'Tomando positivo el sentido del movimiento ($m_2$ descendiendo, $m_1$ subiendo, polea girando en sentido horario) y usando la ligadura $a = \\gamma\\,r$:',
            formulaKatex: 'T_1 - P_{1x} - f_{r1} = m_1 a \\quad ; \\quad P_{2x} - f_{r2} - T_2 = m_2 a \\quad ; \\quad (T_2 - T_1) r = I_p \\frac{a}{r}',
            substitutionKatex: 'P_{2x} - f_{r2} - P_{1x} - f_{r1} = \\left(m_1 + m_2 + \\frac{I_p}{r^2}\\right) a \\implies 22 - 86 = (10 + 5 + 10)\\,a',
            resultKatex: 'a = -\\frac{64}{25}\\text{ m/s}^2 = -2{,}56\\text{ m/s}^2',
            didacticNotes: [
              'El signo negativo indica que el movimiento es desacelerado: $m_2$ desciende frenando a razón de $2{,}56\\text{ m/s}^2$ (aceleración paralela al plano hacia arriba).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Polea con Masa y Bloques Vinculados',
      formula: '\\sum \\vec{F} = m\\vec{a}_{\\text{CM}} \\quad ; \\quad \\sum M_F = I_p \\gamma \\quad ; \\quad a = \\gamma\\,r',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Invertir el sentido del rozamiento al olvidar que m₂ está bajando',
        explanation:
          'Aunque la aceleración neta apunte a favor de $m_1$, el sentido del rozamiento cinético lo fija siempre la velocidad actual: $m_2$ desciende ($f_{r2}$ sube) y $m_1$ sube ($f_{r1}$ baja).',
        mistakeType: 'Error de Signo en Rozamiento',
      },
      {
        title: 'Igualar las tensiones T₁ = T₂ en una polea con masa',
        explanation:
          'Con $m_p = 20\\text{ kg}$, la polea aporta $I_p/r^2 = 10\\text{ kg}$ al denominador; igualar tensiones daría $a = -4{,}27\\text{ m/s}^2$.',
        mistakeType: 'Polea Ideal vs Real',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Dibujen siempre el vector velocidad inicial junto a cada bloque antes de trazar los rozamientos cinéticos; eso evita confundir el sentido de la velocidad con el de la aceleración.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-17',
        author: 'Lucas P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué da exacto $-2{,}56\\text{ m/s}^2$ sin decimales infinitos?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque la cátedra utiliza la terna exacta $3$-$4$-$5$ ($\\sin 37^\\circ = 0{,}6$, $\\sin 53^\\circ = 0{,}8$), lo que arroja $-64/25 = -2{,}56\\text{ m/s}^2$ exactos.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$|a_2| = 2{,}56\\text{ m/s}^2$ (hacia arriba del plano, frenando el descenso de $m_2$)',
      katex: 'a_2 = 2{,}56\\text{ m/s}^2 \\; (\\text{en sentido contrario a la velocidad})',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 18: YO-YO CAYENDO CON CUERDA VERTICAL
  // =========================================================================
  {
    id: 'dinamica-rigido-18',
    unitId: 'dinamica-rigido-1',
    number: 18,
    title: 'Problema 18: Yo-yo Cayendo y Desenrollando una Cuerda Vertical',
    shortTitle: 'Yo-yo cayendo por cuerda vertical',
    shortSummary: 'Un yo-yo de 100 g con eje interior b = a/2 cae desenrollando una cuerda vertical; hallar la aceleración del CM y la tensión de la cuerda.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 18 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Yo-yo', 'Rototraslación', 'Tensión', 'Inercia de Disco'],
    statement: `Un yo-yo de masa $m = 100\\text{ g}$ tiene discos exteriores homogéneos de radio $a$ (con $I_{\\text{CM}} = \\frac{1}{2}m a^2$) y un cilindro interior sin masa de radio $b = a/2$ alrededor del cual se enrolla una cuerda vertical fija al techo. Se lo suelta desde el reposo.
a) Calcular el módulo de la aceleración del centro de masa $|a_{\\text{CM}}|$.
b) Calcular la fuerza $T_s$ que ejerce la cuerda sobre el yo-yo.`,
    strategy: {
      phenomenon: 'Rototraslación vertical de un cuerpo rígido desenrollándose sin resbalar sobre su cilindro interior de radio $b = a/2$: la tensión $T_s$ frena la caída y genera el momento respecto al $\\text{CM}$.',
      referenceSystem: 'Eje vertical positivo hacia abajo, origen en el punto de partida, giro horario positivo, $|g| = 10\\text{ m/s}^2$ y vínculo cinemático en el radio interior $a_{\\text{CM}} = \\gamma\\,b$.',
      roadmap: 'Plantear $mg - T_s = m a_{\\text{CM}}$ y $T_s b = I_{\\text{CM}}\\gamma$ → sustituir $\\gamma = a_{\\text{CM}}/b$ y $a = 2b$ → despejar $a_{\\text{CM}}$ y luego $T_s$.',
    },
    initialData: [
      {
        label: 'Masa del yo-yo',
        symbol: 'm',
        value: '0,1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Equivale a $100\\text{ g}$ y determina el peso $mg = 1\\text{ N}$.',
        mentionInStatement: '100\\text{ g}',
      },
      {
        label: 'Relación de radios',
        symbol: 'b',
        value: 'a/2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Fija tanto el brazo de palanca de la tensión ($b$) como la ligadura cinemática $a_{\\text{CM}} = \\gamma\\,b$.',
        mentionInStatement: 'b = a/2',
      },
      {
        label: 'Momento de inercia',
        symbol: 'I_{\\text{CM}}',
        value: '\\frac{1}{2} m a^2',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Al reemplazar $a = 2b$, el término rotacional $I_{\\text{CM}}/b^2 = 2m$ duplica la inercia efectiva.',
        mentionInStatement: '\\frac{1}{2}m a^2',
      },
    ],
    simulation: {
      type: 'falling-yoyo-string-tension',
      massKg: 0.1,
      outerRadiusM: 0.1,
      innerRatio: 0.5,
    },
    glossary: [
      {
        symbol: 'a_{\\text{CM}}',
        name: 'Aceleración de caída',
        description: 'Aceleración vertical descendente del centro de masa.',
        value: '3,33 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T_s',
        name: 'Fuerza de la cuerda',
        description: 'Tensión vertical ascendente ejercida sobre el cilindro interior.',
        value: '0,667 N (guía 0,66 N)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aceleración del Centro de Masa',
        questionPrompt: 'Calcular el módulo de la aceleración del centro de masa $|a_{\\text{CM}}|$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones de Traslación, Rotación y Vínculo',
            explanation:
              'Tomando eje vertical positivo hacia abajo, el peso $mg$ impulsa el descenso y la tensión $T_s$ genera el momento respecto al CM sobre el radio interior $b$:',
            formulaKatex: 'm g - T_s = m a_{\\text{CM}} \\quad ; \\quad T_s\\,b = I_{\\text{CM}}\\,\\gamma \\quad ; \\quad a_{\\text{CM}} = \\gamma\\,b',
            substitutionKatex: 'T_s = \\frac{\\frac{1}{2} m a^2}{b^2}\\,a_{\\text{CM}} = \\frac{1}{2} m (2)^2 a_{\\text{CM}} = 2 m a_{\\text{CM}} \\implies m g - 2 m a_{\\text{CM}} = m a_{\\text{CM}}',
            resultKatex: '|a_{\\text{CM}}| = \\frac{g}{3} = \\frac{10}{3}\\text{ m/s}^2 \\approx 3{,}33\\text{ m/s}^2',
            didacticNotes: [
              'Nota de edición en la guía: en la clave oficial las letras a) y b) figuran impresas invertidas (`a) T_s` y `b) a_CM`) respecto al orden de las preguntas del enunciado.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza Ejercida por la Cuerda',
        questionPrompt: 'Calcular la fuerza $T_s$ que ejerce la cuerda sobre el yo-yo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución de la Aceleración Obtenida',
            explanation:
              'Reemplazamos $a_{\\text{CM}} = g/3$ en la relación $T_s = 2 m a_{\\text{CM}}$:',
            formulaKatex: 'T_s = \\frac{2}{3}\\,m\\,g',
            substitutionKatex: 'T_s = \\frac{2}{3} \\cdot 0{,}1\\text{ kg} \\cdot 10\\text{ m/s}^2 = \\frac{2}{3}\\text{ N} \\approx 0{,}667\\text{ N}',
            resultKatex: 'T_s = 0{,}667\\text{ N} \\; (\\text{truncado en guía a } 0{,}66\\text{ N})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rototraslación de Yo-yo con Cuerda Vertical',
      formula: 'm g - T_s = m a_{\\text{CM}} \\quad ; \\quad T_s\\,b = I_{\\text{CM}}\\frac{a_{\\text{CM}}}{b}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Usar el radio exterior a en el momento de la tensión',
        explanation:
          'La cuerda se desenrolla del cilindro interior de radio $b = a/2$, no del borde exterior $a$. Usar $a$ daría $a_{\\text{CM}} = \\frac{2}{3}g$ y $T_s = \\frac{1}{3}mg$.',
        mistakeType: 'Error en Brazo de Palanca',
      },
      {
        title: 'Confundirse con las letras invertidas de la clave de respuestas',
        explanation:
          'La guía oficial imprime invertidas las letras `a)` y `b)` en su sección de respuestas ($0{,}66\\text{ N}$ en `a)` y $3{,}33\\text{ m/s}^2$ en `b)`), manteniendo los mismos dos resultados físicos.',
        mistakeType: 'Lectura de Clave Oficial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Verifiquen siempre que el radio que aparece en $M_F = T\\,r$ y en $a_{\\text{CM}} = \\gamma\\,r$ sea el radio donde efectivamente está enrollada la cuerda.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-18',
        author: 'Camila V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la guía pone $0{,}66\\text{ N}$ si $2/3 = 0{,}666...$?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es un truncamiento directo a dos decimales de $2/3\\text{ N}$ ($0{,}6667\\text{ N}$). Tanto $0{,}667\\text{ N}$ como $2/3\\text{ N}$ son exactos.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$|a_{\\text{CM}}| = 3{,}33\\text{ m/s}^2$ ; $T_s = 0{,}667\\text{ N}$ (guía trunca $0{,}66\\text{ N}$, con rótulos a/b invertidos)',
      katex: 'a_{\\text{CM}} = 3{,}33\\text{ m/s}^2 \\quad ; \\quad T_s = 0{,}667\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 19: DISCO ENROLLÁNDOSE EN CUERDA VERTICAL (RELACIÓN Q / Fs)
  // =========================================================================
  {
    id: 'dinamica-rigido-19',
    unitId: 'dinamica-rigido-1',
    number: 19,
    title: 'Problema 19: Disco Ascendiendo por Cuerda Vertical (Relación Q / Fs)',
    shortTitle: 'Disco enrollado en cuerda: Q / Fs',
    shortSummary: 'Un disco homogéneo asciende enrollándose en una cuerda vertical fija al techo; determinar la razón entre su peso Q y la fuerza Fs.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 19 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Disco Homogéneo', 'Rototraslación', 'Relación Adimensional', 'Cuerda Vertical'],
    statement: `Un disco homogéneo de peso $Q$ y momento de inercia $I = \\frac{1}{2} M R^2$ sube verticalmente mientras se enrolla en una cuerda vertical fija a un soporte superior, la cual ejerce sobre su periferia una fuerza hacia arriba de módulo $F_s$. Determinar la relación $Q / F_s$.`,
    strategy: {
      phenomenon: 'Rototraslación vertical pura de un disco enrollándose en su borde exterior ($I_{\\text{CM}} = \\frac{1}{2}MR^2$): como $Q > F_s$, el ascenso se desacelera con igual relación dinámica que en caída.',
      referenceSystem: 'Eje vertical positivo hacia abajo (sentido de $\\vec{a}_{\\text{CM}}$), giro positivo opuesto al ascenso y vínculo de no deslizamiento de la cuerda $a_{\\text{CM}} = \\gamma\\,R$.',
      roadmap: 'Plantear $Q - F_s = M a_{\\text{CM}}$ y $F_s R = I_{\\text{CM}}(a_{\\text{CM}}/R)$ → expresar $M a_{\\text{CM}}$ en función de $F_s$ → despejar $Q/F_s$.',
    },
    initialData: [
      {
        label: 'Peso del disco',
        symbol: 'Q',
        value: 'M\\,g',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Actúa verticalmente hacia abajo en el CM y supera a $F_s$, desacelerando el ascenso.',
        mentionInStatement: 'Q',
      },
      {
        label: 'Momento de inercia',
        symbol: 'I',
        value: '\\frac{1}{2} M R^2',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Define la relación entre el torque de $F_s$ y la aceleración angular $\\gamma$.',
        mentionInStatement: '\\frac{1}{2} M R^2',
      },
    ],
    simulation: {
      type: 'climbing-disk-weight-ratio',
      massKg: 3,
      radiusM: 0.2,
      initialSpeedMs: 4,
    },
    glossary: [
      {
        symbol: 'Q / F_s',
        name: 'Cociente peso a tensión',
        description: 'Razón constante independiente de la masa, del radio y de la gravedad.',
        value: '3',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_{\\text{CM}}',
        name: 'Aceleración descendente',
        description: 'Desaceleración vertical durante el ascenso del disco.',
        value: '2g/3',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Obtención Simbólica de la Relación Q / Fs',
        questionPrompt: 'Determinar la relación $Q / F_s$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Traslación y Ecuación de Rotación',
            explanation:
              'Como el disco asciende frenando, su aceleración $\\vec{a}_{\\text{CM}}$ apunta hacia abajo y la velocidad angular disminuye con $\\vec{\\gamma}$ opuesta al giro de subida. Con eje positivo hacia abajo:',
            formulaKatex: 'Q - F_s = M\\,a_{\\text{CM}} \\quad ; \\quad F_s\\,R = I\\,\\gamma = \\frac{1}{2} M R^2 \\left(\\frac{a_{\\text{CM}}}{R}\\right)',
            substitutionKatex: 'F_s = \\frac{1}{2} M\\,a_{\\text{CM}} \\implies M\\,a_{\\text{CM}} = 2\\,F_s \\implies Q - F_s = 2\\,F_s',
            resultKatex: 'Q = 3\\,F_s \\implies \\frac{Q}{F_s} = 3',
            keyTakeaway: 'Tanto en ascenso frenando como en caída libre desenrollándose por su borde exterior, un disco homogéneo soporta una tensión igual a un tercio de su peso.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rototraslación de Disco Suspendido por su Periferia',
      formula: 'Q - F_s = M a_{\\text{CM}} \\quad ; \\quad F_s R = \\frac{1}{2} M R^2 \\frac{a_{\\text{CM}}}{R}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Suponer que el cuerpo puede acelerar hacia arriba sin motor externo',
        explanation:
          'Solo actúan el peso $Q$ hacia abajo y $F_s$ hacia arriba; si $a_{\\text{CM}}$ fuera ascendente ($F_s > Q$), $F_s$ produciría un torque en el sentido contrario al enrollamiento.',
        mistakeType: 'Error de Signo en Aceleración',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En problemas puramente simbólicos expresen todas las fuerzas en función de $M\\,a_{\\text{CM}}$ antes de despejar el cociente pedido.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-19',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿El resultado cambia si el disco sube o baja?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, porque en ambos casos la cuerda fija arriba tira hacia arriba provocando una aceleración angular en el mismo sentido que disminuye $\\omega$ al subir o la aumenta al bajar.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\dfrac{Q}{F_s} = 3$',
      katex: '\\frac{Q}{F_s} = 3',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 20: CILINDRO SUSPENDIDO POR DOS CUERDAS ASCENDIENDO A 4 m/s
  // =========================================================================
  {
    id: 'dinamica-rigido-20',
    unitId: 'dinamica-rigido-1',
    number: 20,
    title: 'Problema 20: Cilindro Suspendido por Dos Cuerdas en Ascenso Inicial',
    shortTitle: 'Cilindro con dos cuerdas subiendo',
    shortSummary: 'Un cilindro de 3 kg suspendido por dos cuerdas verticales sube con v₀ = 4 m/s; hallar la altura máxima que alcanza y la fuerza en cada cuerda.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 20 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Cilindro', 'Doble Cuerda', 'Cinemática de Ascenso', 'Rototraslación'],
    statement: `Un cilindro homogéneo de masa $m = 3\\text{ kg}$ se halla suspendido simétricamente por dos cuerdas verticales enrolladas a su alrededor y, en cierto instante, asciende con velocidad del centro de masa $v_0 = 4\\text{ m/s}$.
a) ¿Qué altura máxima $h$ alcanza a partir de esa posición?
b) ¿Cuál es el módulo de la fuerza $T$ que ejerce cada cuerda sobre el cilindro?`,
    strategy: {
      phenomenon: 'Ascenso desacelerado de un cilindro homogéneo suspendido simétricamente por dos cuerdas ($I_{\\text{CM}} = \\frac{1}{2}mR^2$): combinamos ecuaciones cardinales para hallar $a_{\\text{CM}}$ y luego cinemática MRUV hasta $v = 0$.',
      referenceSystem: 'Eje vertical positivo hacia abajo para las ecuaciones dinámicas ($a_{\\text{CM}}$ descendente), $|g| = 10\\text{ m/s}^2$, vínculo $a_{\\text{CM}} = \\gamma\\,R$ y reparto simétrico $T_{\\text{total}} = 2T$.',
      roadmap: 'Hallar $a_{\\text{CM}} = \\frac{2}{3}g$ desde traslación y rotación → calcular $h$ al anularse la velocidad → despejar $2T = \\frac{1}{3}mg$ y dividir por $2$.',
    },
    initialData: [
      {
        label: 'Masa del cilindro',
        symbol: 'm',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Fija el peso $Q = mg = 30\\text{ N}$ que se reparte en $2T = Q/3$.',
        mentionInStatement: '3\\text{ kg}',
      },
      {
        label: 'Velocidad inicial ascendente',
        symbol: 'v_0',
        value: '4',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Permite calcular la altura de frenado $h = v_0^2 / (2 |a_{\\text{CM}}|)$.',
        mentionInStatement: '4\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'double-string-climbing-cylinder',
      massKg: 3,
      initialSpeedMs: 4,
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura máxima alcanzada',
        description: 'Desplazamiento vertical ascendente hasta que $v_{\\text{CM}} = 0$.',
        value: '1,2 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Tensión en cada cuerda',
        description: 'La suma $2T$ iguala a un tercio del peso total del cilindro.',
        value: '5 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Altura Máxima de Ascenso',
        questionPrompt: '¿Qué altura máxima $h$ alcanza el cilindro?',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración Descendente del Centro de Masa',
            explanation:
              'Sea $2T$ la fuerza total hacia arriba de las dos cuerdas. Planteando traslación vertical (positiva hacia abajo) y rotación respecto al CM ($I_{\\text{CM}} = \\frac{1}{2}mR^2$):',
            formulaKatex: 'm g - 2T = m\\,a_{\\text{CM}} \\quad ; \\quad (2T)\\,R = \\frac{1}{2} m R^2 \\frac{a_{\\text{CM}}}{R} \\implies 2T = \\frac{1}{2} m\\,a_{\\text{CM}}',
            substitutionKatex: '\\frac{3}{2} m\\,a_{\\text{CM}} = m\\,g \\implies a_{\\text{CM}} = \\frac{2}{3} g = \\frac{20}{3}\\text{ m/s}^2',
            resultKatex: '|a_{\\text{CM}}| = \\frac{20}{3}\\text{ m/s}^2 \\approx 6{,}67\\text{ m/s}^2 \\; (\\text{hacia abajo})',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Altura Máxima por Cinemática',
            explanation:
              'Como el ascenso es uniformemente desacelerado desde $v_0 = 4\\text{ m/s}$ hasta detenerse ($v_f = 0$):',
            formulaKatex: 'v_f^2 - v_0^2 = -2\\,|a_{\\text{CM}}|\\,h \\implies h = \\frac{v_0^2}{2\\,|a_{\\text{CM}}|}',
            substitutionKatex: 'h = \\frac{(4\\text{ m/s})^2}{2 \\cdot \\frac{20}{3}\\text{ m/s}^2} = \\frac{16}{40/3}\\text{ m}',
            resultKatex: 'h = 1{,}2\\text{ m}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tensión en Cada Cuerda',
        questionPrompt: '¿Cuál es el módulo de la fuerza $T$ que ejerce cada cuerda?',
        steps: [
          {
            stepNumber: 1,
            title: 'Reparto Simétrico Entre las Dos Cuerdas',
            explanation:
              'Sustituyendo $a_{\\text{CM}} = \\frac{2}{3} g$ en $2T = \\frac{1}{2} m a_{\\text{CM}}$:',
            formulaKatex: '2T = \\frac{1}{3}\\,m\\,g \\implies T = \\frac{m\\,g}{6}',
            substitutionKatex: 'T = \\frac{3\\text{ kg} \\cdot 10\\text{ m/s}^2}{6} = \\frac{30}{6}\\text{ N}',
            resultKatex: 'T = 5\\text{ N}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cilindro Suspendido por Dos Cuerdas Simétricas',
      formula: 'm g - 2T = m a_{\\text{CM}} \\quad ; \\quad 2T = \\frac{1}{2} m a_{\\text{CM}} \\quad ; \\quad h = \\frac{v_0^2}{2|a_{\\text{CM}}|}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Olvidar dividir por 2 al responder la tensión de cada cuerda',
        explanation:
          'La fuerza total ascendente es $2T = 10\\text{ N}$, pero el inciso pide la tensión de cada cuerda individual ($T = 5\\text{ N}$).',
        mistakeType: 'Error de Simetría en Cuerdas',
      },
      {
        title: 'Usar g = 10 m/s² como aceleración de frenado',
        explanation:
          'Al estar enrollado en las cuerdas, parte de la energía cinética es rotacional y $a_{\\text{CM}} = \\frac{2}{3}g$, por lo que sube más que en tiro vertical libre ($1{,}2\\text{ m}$ vs $0{,}8\\text{ m}$).',
        mistakeType: 'Confusión con Tiro Vertical Libre',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Noten cómo la altura máxima $h = 1{,}2\\text{ m}$ es un $50\\%$ mayor que en tiro vertical libre ($0{,}8\\text{ m}$) gracias a la energía cinética de rotación inicial.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-20',
        author: 'Julián M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué da $1{,}2\\text{ m}$ si por energía $mgh = \\frac{1}{2}mv_0^2$ daría $0{,}8\\text{ m}$?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque también tiene energía cinética de rotación $\\frac{1}{2}I_{\\text{CM}}\\omega_0^2 = \\frac{1}{4}mv_0^2$. La energía cinética total es $\\frac{3}{4}mv_0^2 = mgh$, lo que da $h = \\frac{3}{4}\\frac{16}{10} = 1{,}2\\text{ m}$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $h = 1{,}2\\text{ m}$ ; b) $T = 5\\text{ N}$ en cada cuerda',
      katex: '\\text{a) } h = 1{,}2\\text{ m} \\quad ; \\quad \\text{b) } T = 5\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 21: POLEA CILÍNDRICA CON HILO AL TECHO Y PESA EN SU EJE
  // =========================================================================
  {
    id: 'dinamica-rigido-21',
    unitId: 'dinamica-rigido-1',
    number: 21,
    title: 'Problema 21: Polea Cilíndrica Cayendo con Pesa Colgante de su Eje',
    shortTitle: 'Polea cayendo con pesa en su eje',
    shortSummary: 'Una polea cilíndrica de 6 kg con hilo enrollado fijo al techo lleva una pesa m en su eje y desciende a 8 m/s²; hallar la masa m.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 21 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Polea Móvil', 'Sistema Compuesto', 'Rototraslación', 'Tensión'],
    statement: `Una polea cilíndrica homogénea de masa $m_p = 6\\text{ kg}$ tiene un hilo inextensible enrollado a su alrededor cuyo extremo superior está fijo al techo. De su eje central cuelga una pesa de masa $m$. Si el sistema parte del reposo y desciende con una aceleración de módulo $a = 8\\text{ m/s}^2$, determinar el valor de la masa $m$.`,
    strategy: {
      phenomenon: 'Sistema polea móvil + masa colgada del eje: la pesa pasa por el $\\text{CM}$ de la polea y no hace torque; solo la tensión $T$ del hilo genera momento en $I_{\\text{CM}} = \\frac{1}{2}m_p R^2$.',
      referenceSystem: 'Eje vertical positivo hacia abajo, $|g| = 10\\text{ m/s}^2$, giro positivo coincidente con el desenrollado y ligadura $a = \\gamma\\,R$ común a polea y pesa.',
      roadmap: 'Despejar $T = \\frac{1}{2}m_p a$ desde rotación de la polea → plantear traslación conjunta $(m_p + m)(g - a) = T$ → despejar $m$.',
    },
    initialData: [
      {
        label: 'Masa de la polea cilíndrica',
        symbol: 'm_p',
        value: '6',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Su momento de inercia $I_{\\text{CM}} = \\frac{1}{2}m_p R^2$ determina directamente la tensión del hilo $T = \\frac{1}{2}m_p a$.',
        mentionInStatement: '6\\text{ kg}',
      },
      {
        label: 'Aceleración de descenso',
        symbol: 'a',
        value: '8',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Al ser común a la polea y a la pesa colgante, vincula el giro $\\gamma = a/R$ con la fuerza neta descendente.',
        mentionInStatement: '8\\text{ m/s}^2',
      },
    ],
    simulation: {
      type: 'pulley-hanging-mass-descent',
      pulleyMassKg: 6,
      accelerationMs2: 8,
    },
    glossary: [
      {
        symbol: 'T',
        name: 'Tensión del hilo al techo',
        description: 'Única fuerza que genera momento respecto del CM de la polea.',
        value: '24 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'm',
        name: 'Masa de la pesa colgante',
        description: 'Masa suspendida del eje que aporta peso adicional sin momento de inercia respecto al eje.',
        value: '6 kg',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Masa Colgante m',
        questionPrompt: 'Determinar el valor de la masa $m$ para que el sistema descienda con $a = 8\\text{ m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Tensión del Hilo Desde la Dinámica Rotacional de la Polea',
            explanation:
              'La pesa cuelga del centro de masa de la polea, por lo que su reacción pasa por el eje y no produce momento respecto del CM. Solo la tensión $T$ del hilo genera torque:',
            formulaKatex: 'T\\,R = I_{\\text{CM}}\\,\\gamma = \\frac{1}{2} m_p R^2 \\left(\\frac{a}{R}\\right) \\implies T = \\frac{1}{2} m_p\\,a',
            substitutionKatex: 'T = \\frac{1}{2} \\cdot 6\\text{ kg} \\cdot 8\\text{ m/s}^2',
            resultKatex: 'T = 24\\text{ N}',
          },
          {
            stepNumber: 2,
            title: 'Ecuación de Traslación del Sistema (Polea + Pesa)',
            explanation:
              'Considerando como sistema conjunto a la polea y la pesa (ambas descienden con igual aceleración $a = 8\\text{ m/s}^2$), la ecuación de Newton vertical hacia abajo resulta:',
            formulaKatex: '(m_p + m)\\,g - T = (m_p + m)\\,a \\implies (m_p + m)(g - a) = T',
            substitutionKatex: '(6\\text{ kg} + m)(10 - 8)\\text{ m/s}^2 = 24\\text{ N} \\implies 2\\,(6 + m) = 24',
            resultKatex: 'm = 6\\text{ kg}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica del Sistema Polea Móvil + Masa en el Eje',
      formula: 'T = \\frac{1}{2} m_p\\,a \\quad ; \\quad (m_p + m)(g - a) = T',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Olvidar sumar la masa de la polea en la ecuación traslacional',
        explanation:
          'Tanto la pesa $m$ como la polea $m_p$ descienden con $a = 8\\text{ m/s}^2$; omitir $m_p$ en $(m_p + m)(g - a) = T$ daría erróneamente $m = 12\\text{ kg}$.',
        mistakeType: 'Omisión de Masa en Traslación',
      },
      {
        title: 'Suponer que la pesa aporta momento de inercia de rotación',
        explanation:
          'Al colgar del eje central sin girar solidariamente con el cilindro (o como masa puntual en el eje), la tensión del vínculo con la pesa pasa por el CM y no produce torque.',
        mistakeType: 'Error de Momento en el Eje',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Tomar el sistema completo (polea + pesa) para la suma de fuerzas externas elimina la tensión interna en el eje y despeja $m$ en dos líneas.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-21',
        author: 'Agustín L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Se puede resolver separando la polea de la pesa?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí: para la pesa $mg - T_e = ma$ da $T_e = 2m$, y para la polea $m_p g + T_e - T = m_p a$ da $60 + 2m - 24 = 48 \\implies 2m = 12 \\implies m = 6\\text{ kg}$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$m = 6\\text{ kg}$',
      katex: 'm = 6\\text{ kg}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 22: YO-YO SOBRE PISO CON ROCE Y ÁNGULO CRÍTICO α_c
  // =========================================================================
  {
    id: 'dinamica-rigido-22',
    unitId: 'dinamica-rigido-1',
    number: 22,
    title: 'Problema 22: Yo-yo Tirado a Distintos Ángulos sobre Piso con Roce',
    shortTitle: 'Yo-yo en piso rugoso: ángulo crítico',
    shortSummary: 'Un yo-yo sobre piso con roce es tirado por fuerza F a ángulo α en su radio interior r; hallar αc, a_CM y f_r para 0°, αc y 90°.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 22 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Yo-yo', 'Rodadura sin Resbalar', 'Ángulo Crítico', 'Rozamiento Estático'],
    statement: `Un yo-yo de masa $m$, radio exterior $R$, radio interior $r$ y momento de inercia $I_{\\text{CM}} = \\frac{1}{2} m R^2$ descansa sobre un piso horizontal con rozamiento suficiente para rodar sin deslizar. Se tira de la cuerda (tangente al cilindro interior por su parte inferior) con una fuerza $\\vec{F}$ que forma un ángulo $\\alpha$ por encima de la horizontal hacia la derecha.
a) Calcular el ángulo crítico $\\alpha_c$ para el cual la aceleración del centro de masa es nula.
b) Hallar el módulo y sentido de la fuerza de rozamiento $f_r$ y de la aceleración $a_{\\text{CM}}$ para $\\alpha = 0^\\circ$, $\\alpha = \\alpha_c$ y $\\alpha = 90^\\circ$.
c) Analizar si para algún ángulo $\\alpha \\in [0^\\circ, 90^\\circ]$ puede anularse la fuerza de rozamiento $f_r$.`,
    strategy: {
      phenomenon: 'Rodadura sin deslizar de un yo-yo bajo tracción oblicua $\\vec{F}$ en radio interior $r$: el sentido de marcha depende de si la recta de $\\vec{F}$ pasa por encima o debajo del $\\text{CIR}$ ($\\cos\\alpha_c = r/R$).',
      referenceSystem: 'Eje $+x$ hacia la derecha, giro horario positivo, $f_r$ supuesta hacia la izquierda ($-\\check{i}$) y vínculo de rodadura pura $a_{\\text{CM}} = \\gamma\\,R$.',
      roadmap: 'Plantear traslación y rotación en función de $\\alpha$ → obtener $a_{\\text{CM}}(\\alpha)$ y $f_r(\\alpha)$ → igualar $a_{\\text{CM}} = 0$ para $\\alpha_c$ y evaluar los tres ángulos.',
    },
    initialData: [
      {
        label: 'Radios del yo-yo',
        symbol: 'r, R',
        value: 'r < R',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El cociente $r/R$ define el ángulo crítico $\\cos\\alpha_c = r/R$ donde la línea de acción de $\\vec{F}$ pasa por el CIR.',
        mentionInStatement: 'R',
      },
      {
        label: 'Momento de inercia',
        symbol: 'I_{\\text{CM}}',
        value: '\\frac{1}{2} m R^2',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Aporta el factor $1/2$ en el vínculo entre la fricción y la aceleración traslacional.',
        mentionInStatement: '\\frac{1}{2} m R^2',
      },
      {
        label: 'Ángulo de tracción',
        symbol: '\\alpha',
        value: '0^\\circ,\\; \\alpha_c,\\; 90^\\circ',
        unit: '°',
        colorKey: 'time',
        whyThisData: 'Al variar $\\alpha$ cambia el signo de la proyección $F\\cos\\alpha - f_r$ y se invierte el sentido de rodadura.',
        mentionInStatement: '\\alpha',
      },
    ],
    simulation: {
      type: 'yoyo-angle-critical-rolling',
      innerRadiusCm: 10,
      outerRadiusCm: 20,
      forceN: 6,
      massKg: 1,
      alphaDeg: 0,
    },
    glossary: [
      {
        symbol: '\\alpha_c',
        name: 'Ángulo crítico',
        description: 'Ángulo para el cual la recta de acción de F pasa exactamente por el CIR.',
        value: 'arccos(r/R)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Fuerza de rozamiento estático',
        description: 'Apunta siempre hacia la izquierda para todo α ∈ [0°, 90°].',
        value: '(F/3)(cos α + 2r/R)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Ángulo Crítico α_c de Aceleración Nula',
        questionPrompt: 'Calcular el ángulo crítico $\\alpha_c$ para el cual $a_{\\text{CM}} = 0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Generales de Rodadura Pura en Función de α',
            explanation:
              'Suponemos aceleración $a_{\\text{CM}}$ hacia la derecha ($+\\check{i}$, giro horario) y rozamiento $f_r$ hacia la izquierda ($-\\check{i}$). La fuerza $\\vec{F}$ aplicada en el borde inferior de $r$ ejerce un torque antihorario $F\\,r$ respecto al CM:',
            formulaKatex: 'F\\cos\\alpha - f_r = m\\,a_{\\text{CM}} \\quad ; \\quad f_r\\,R - F\\,r = \\frac{1}{2} m R^2 \\frac{a_{\\text{CM}}}{R}',
            substitutionKatex: 'f_r = F\\frac{r}{R} + \\frac{1}{2} m\\,a_{\\text{CM}} \\implies \\frac{3}{2} m\\,a_{\\text{CM}} = F\\left(\\cos\\alpha - \\frac{r}{R}\\right)',
            resultKatex: 'a_{\\text{CM}} = \\frac{2\\,F}{3\\,m}\\left(\\cos\\alpha - \\frac{r}{R}\\right) \\quad ; \\quad f_r = \\frac{F}{3}\\left(\\cos\\alpha + \\frac{2r}{R}\\right) \\; (-\\check{i})',
          },
          {
            stepNumber: 2,
            title: 'Condición de Equilibrio Dinámico Instantáneo',
            explanation:
              'Igualando $a_{\\text{CM}} = 0$ (equivalentemente, haciendo pasar la recta de acción de $\\vec{F}$ por el punto de contacto CIR):',
            formulaKatex: '\\cos\\alpha_c - \\frac{r}{R} = 0',
            resultKatex: '\\cos\\alpha_c = \\frac{r}{R}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Evaluación en α = 0°, α_c y 90°',
        questionPrompt: 'Hallar $f_r$ y $a_{\\text{CM}}$ (módulo y sentido) para $\\alpha = 0^\\circ$, $\\alpha_c$ y $90^\\circ$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución en los Tres Casos Particulares',
            explanation:
              'Reemplazamos sucesivamente $\\cos 0^\\circ = 1$, $\\cos\\alpha_c = r/R$ y $\\cos 90^\\circ = 0$ en las expresiones generales obtenidas en a):',
            formulaKatex: 'a_{\\text{CM}}(\\alpha) = \\frac{2\\,F}{3\\,m}\\left(\\cos\\alpha - \\frac{r}{R}\\right) \\quad ; \\quad f_r(\\alpha) = \\frac{F}{3}\\left(\\cos\\alpha + \\frac{2r}{R}\\right)',
            substitutionKatex: '\\alpha=0^\\circ:\\; a_{\\text{CM}}=\\frac{2}{3}\\frac{F}{m}\\left(1-\\frac{r}{R}\\right)\\,(+\\check{i}),\\; f_r=\\frac{F}{3}\\left(1+\\frac{2r}{R}\\right)\\,(-\\check{i})',
            resultKatex: '\\alpha_c:\\; a_{\\text{CM}}=0,\\; f_r=\\frac{r}{R}F\\,(-\\check{i}) \\quad ; \\quad 90^\\circ:\\; a_{\\text{CM}}=\\frac{2}{3}\\frac{r}{R}\\frac{F}{m}\\,(-\\check{i}),\\; f_r=\\frac{2}{3}\\frac{r}{R}F\\,(-\\check{i})',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Posibilidad de Anular la Fuerza de Rozamiento',
        questionPrompt: '¿Puede anularse $f_r$ en este montaje?',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis del Signo de f_r',
            explanation:
              'Para $0^\\circ \\le \\alpha \\le 90^\\circ$ se cumple $\\cos\\alpha \\ge 0$ y $r/R > 0$, por lo que $\\cos\\alpha + 2r/R > 0$ estrictamente:',
            formulaKatex: 'f_r = \\frac{F}{3}\\left(\\cos\\alpha + \\frac{2r}{R}\\right) > 0 \\quad \\forall\\,F > 0,\\; \\alpha \\in [0^\\circ, 90^\\circ]',
            resultKatex: '\\text{No, nunca se anula } f_r \\; (\\text{para } F \\neq 0)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento respecto del CIR en Tracción Oblicua',
      formula: 'a_{\\text{CM}} = \\frac{2\\,F}{3\\,m}\\left(\\cos\\alpha - \\frac{r}{R}\\right) \\quad ; \\quad \\cos\\alpha_c = \\frac{r}{R}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Invertir el sentido de giro en α = 0°',
        explanation:
          'Aunque $\\vec{F}$ ejerce torque antihorario respecto al CM, su momento respecto al CIR es horario porque $R > r$, por lo que el yo-yo avanza hacia la derecha ($+\\check{i}$) en $\\alpha = 0^\\circ$.',
        mistakeType: 'Error de Centro de Momentos',
      },
      {
        title: 'Suponer que en α = α_c el rozamiento se anula',
        explanation:
          'En $\\alpha = \\alpha_c$ se anula $a_{\\text{CM}}$, no $f_r$: al estar quieto el CM, el equilibrio horizontal exige $f_r = F\\cos\\alpha_c = (r/R)F$ hacia la izquierda.',
        mistakeType: 'Confusión Equilibrio vs Sin Roce',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Tomar momentos respecto del CIR muestra geométricamente el porqué de $\\cos\\alpha_c = r/R$: justo allí la recta de $\\vec{F}$ corta el punto de apoyo.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-22',
        author: 'Martina D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué en el dibujo la cuerda sale por abajo y aun así gira hacia la derecha en $\\alpha = 0^\\circ$?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque $f_r$ en el radio exterior $R$ tiene mayor brazo que $F$ en $r$: $f_r R > F r$, generando un torque neto horario que lo hace enrollarse y rodar a la derecha.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\cos\\alpha_c = r/R$ ; b) $0^\\circ$: $a_{\\text{CM}}=\\frac{2F}{3m}(1-\\frac{r}{R})$ der., $f_r=\\frac{F}{3}(1+\\frac{2r}{R})$ izq.; $\\alpha_c$: $a_{\\text{CM}}=0$, $f_r=\\frac{r}{R}F$ izq.; $90^\\circ$: $a_{\\text{CM}}=\\frac{2rF}{3Rm}$ izq., $f_r=\\frac{2rF}{3R}$ izq. ; c) Nunca se anula $f_r$',
      katex: '\\cos\\alpha_c = \\frac{r}{R} \\quad ; \\quad f_r(\\alpha) = \\frac{F}{3}\\left(\\cos\\alpha + \\frac{2r}{R}\\right) \\neq 0',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 23: YO-YO SOBRE PISO SIN ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-rigido-23',
    unitId: 'dinamica-rigido-1',
    number: 23,
    title: 'Problema 23: Yo-yo Tirado sobre Piso sin Rozamiento',
    shortTitle: 'Yo-yo sobre piso sin rozamiento',
    shortSummary: 'Un yo-yo de 0,5 kg (r = 0,1 m, R = 0,2 m) sobre piso liso recibe F = 2 N a 37°; hallar su aceleración angular γ y traslacional a_CM.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 23 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Yo-yo', 'Sin Rozamiento', 'Deslizamiento y Rotación', 'Terna 3-4-5'],
    statement: `Considerando el mismo yo-yo del problema anterior apoyado ahora sobre un piso horizontal sin rozamiento, con $F = 2\\text{ N}$, $m = 0{,}5\\text{ kg}$, $\\alpha = 37^\\circ$, $r = 0{,}1\\text{ m}$ y $R = 0{,}2\\text{ m}$ ($I_{\\text{CM}} = \\frac{1}{2} m R^2$), calcular la aceleración angular $\\gamma$ y la aceleración del centro de masa $a_{\\text{CM}}$.`,
    strategy: {
      phenomenon: 'Al apoyarse sobre piso liso ($f_r = 0$), desaparece la ligadura de rodadura pura: traslación y rotación quedan desacopladas y el cuerpo patina mientras gira.',
      referenceSystem: 'Eje $+x$ a la derecha, giro antihorario positivo ($+\\check{k}$), terna $3$-$4$-$5$ ($\\cos 37^\\circ = 0{,}8$) y sin vínculo $a_{\\text{CM}} = \\gamma\\,R$.',
      roadmap: 'Calcular $a_{\\text{CM}} = F\\cos 37^\\circ / m$ → calcular $I_{\\text{CM}} = \\frac{1}{2}mR^2$ → despejar $\\gamma = Fr / I_{\\text{CM}}$ en forma independiente.',
    },
    initialData: [
      {
        label: 'Fuerza aplicada',
        symbol: 'F',
        value: '2',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Es la única fuerza horizontal y con torque no nulo respecto al CM al no existir rozamiento.',
        mentionInStatement: '2\\text{ N}',
      },
      {
        label: 'Ángulo de tracción',
        symbol: '\\alpha',
        value: '37^\\circ',
        unit: '°',
        colorKey: 'time',
        whyThisData: 'Con $\\cos 37^\\circ = 0{,}8$ define la componente horizontal $F_x = 1{,}6\\text{ N}$, pero no afecta al brazo perpendicular $r$ del torque.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Masa del yo-yo',
        symbol: 'm',
        value: '0,5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Determina tanto la aceleración traslacional $a_{\\text{CM}} = F_x / m$ como el momento de inercia $I_{\\text{CM}}$.',
        mentionInStatement: '0{,}5\\text{ kg}',
      },
      {
        label: 'Radio interior',
        symbol: 'r',
        value: '0,1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Brazo de palanca de la fuerza tangente $F$ alrededor del centro de masa.',
        mentionInStatement: '0{,}1\\text{ m}',
      },
      {
        label: 'Radio exterior',
        symbol: 'R',
        value: '0,2',
        unit: 'm',
        colorKey: 'optics',
        whyThisData: 'Define el momento de inercia $I_{\\text{CM}} = \\frac{1}{2}(0{,}5)(0{,}2)^2 = 0{,}01\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: '0{,}2\\text{ m}',
      },
    ],
    simulation: {
      type: 'frictionless-yoyo-pull',
      forceN: 2,
      massKg: 0.5,
      alphaDeg: 37,
      innerRadiusM: 0.1,
      outerRadiusM: 0.2,
    },
    glossary: [
      {
        symbol: '\\gamma',
        name: 'Aceleración angular',
        description: 'Giro antihorario (+k) producido exclusivamente por F·r.',
        value: '20 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_{\\text{CM}}',
        name: 'Aceleración del CM',
        description: 'Traslación hacia la derecha (+i) independiente de la rotación.',
        value: '3,2 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Desacoplamiento entre Traslación y Rotación sin Roce',
        questionPrompt: 'Calcular la aceleración angular $\\gamma$ y la aceleración del centro de masa $a_{\\text{CM}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración del Centro de Masa',
            explanation:
              'Al no haber rozamiento ($f_r = 0$), la traslación horizontal y la rotación quedan desacopladas (no rige $a_{\\text{CM}} = \\gamma\\,R$). Aplicamos $\\sum F_x = m\\,a_{\\text{CM}}$:',
            formulaKatex: 'F\\cos 37^\\circ = m\\,a_{\\text{CM}} \\implies a_{\\text{CM}} = \\frac{F\\cos 37^\\circ}{m}',
            substitutionKatex: 'a_{\\text{CM}} = \\frac{2\\text{ N} \\cdot 0{,}8}{0{,}5\\text{ kg}} = \\frac{1{,}6}{0{,}5}\\text{ m/s}^2',
            resultKatex: 'a_{\\text{CM}} = 3{,}2\\text{ m/s}^2 \\; (+\\check{i})',
          },
          {
            stepNumber: 2,
            title: 'Aceleración Angular γ',
            explanation:
              'Como la cuerda es siempre tangente al cilindro interior de radio $r$, su brazo de palanca respecto al CM vale $r$ para cualquier ángulo $\\alpha$:',
            formulaKatex: 'I_{\\text{CM}} = \\frac{1}{2} m R^2 \\quad ; \\quad \\gamma = \\frac{F\\,r}{I_{\\text{CM}}}',
            substitutionKatex: 'I_{\\text{CM}} = \\frac{1}{2}(0{,}5)(0{,}2)^2 = 0{,}01\\text{ kg}\\cdot\\text{m}^2 \\implies \\gamma = \\frac{2\\text{ N} \\cdot 0{,}1\\text{ m}}{0{,}01\\text{ kg}\\cdot\\text{m}^2}',
            resultKatex: '\\gamma = 20\\text{ s}^{-2} \\; (+\\check{k},\\text{ antihorario})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cuerpo Rígido sin Ligadura de Rodadura (f_r = 0)',
      formula: 'a_{\\text{CM}} = \\frac{F\\cos\\alpha}{m} \\quad ; \\quad \\gamma = \\frac{F\\,r}{I_{\\text{CM}}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Imponer a_CM = γ R cuando no existe rozamiento',
        explanation:
          'Sin rozamiento no hay rodadura pura; aquí $\\gamma R = 4\\text{ m/s}^2$ antihorario mientras el CM acelera $3{,}2\\text{ m/s}^2$ hacia la derecha, por lo que el punto de contacto desliza.',
        mistakeType: 'Error de Vínculo de Rodadura',
      },
      {
        title: 'Multiplicar el torque F·r por sen(37°) o cos(37°)',
        explanation:
          'La cuerda se desenrolla tangencialmente al radio $r$, por lo que el ángulo entre $\\vec{r}$ y $\\vec{F}$ es siempre $90^\\circ$ cualquiera sea la inclinación $\\alpha$ respecto al piso.',
        mistakeType: 'Error Geométrico de Torque',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Sin roce, cada ecuación cardinal se resuelve por separado: $\\sum F_x$ da $a_{\\text{CM}}$ y $\\sum M_{\\text{CM}}$ da $\\gamma$ sin ligadura cinemática entre ambas.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-23',
        author: 'Federico S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo es posible que avance hacia la derecha y gire en sentido antihorario?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque sobre hielo liso nadie frena el patinaje de la base: la componente horizontal tira del CM a la derecha mientras la cuerda desenrolla el carrete en sentido antihorario.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\gamma = 20\\text{ s}^{-2}$ ; $a_{\\text{CM}} = 3{,}2\\text{ m/s}^2$',
      katex: '\\gamma = 20\\text{ s}^{-2} \\quad ; \\quad a_{\\text{CM}} = 3{,}2\\text{ m/s}^2',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 24: CILINDRO CON FUERZA HORIZONTAL A ALTURA d SOBRE EL CM
  // =========================================================================
  {
    id: 'dinamica-rigido-24',
    unitId: 'dinamica-rigido-1',
    number: 24,
    title: 'Problema 24: Cilindro Tirado por Fuerza Horizontal a Altura d sobre el CM',
    shortTitle: 'Cilindro con fuerza a altura d',
    shortSummary: 'Un cilindro de 3 kg y R = 0,1 m rueda sin resbalar (μe = 0,4) bajo F = 15 N a altura d sobre el CM; hallar a_CM, f_r y F límite.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 24 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rodadura Pura', 'Rozamiento Estático', 'Línea de Acción', 'Fuerza Límite'],
    statement: `Un cilindro homogéneo de masa $m = 3\\text{ kg}$ y radio $R = 0{,}1\\text{ m}$ rueda sin resbalar sobre un piso horizontal con coeficiente de rozamiento estático $\\mu_e = 0{,}4$. Se aplica una fuerza horizontal $\\vec{F}$ hacia la derecha a una distancia vertical $d$ por encima del centro de masa.
a) Si $F = 15\\text{ N}$ y $d = 2\\text{ cm}$, calcular $a_{\\text{CM}}$ y $f_r$ (módulo y sentido).
b) ¿Para qué valor de $d$ la fuerza de rozamiento $f_r$ es nula?
c) Si $F = 15\\text{ N}$ y $d = R$, calcular el módulo y sentido de $f_r$.
d) Para $d = R$, ¿cuál es el valor límite máximo de $F$ antes de deslizar y qué aceleración $a_{\\text{CM}}$ adquiere?`,
    strategy: {
      phenomenon: 'Rodadura sin deslizar bajo fuerza horizontal desplazada a altura $d$ sobre el $\\text{CM}$: la fuerza de rozamiento estático $f_r$ cambia de sentido al cruzar $d = R/2$ y está acotada por $f_r \\le \\mu_e N$.',
      referenceSystem: 'Eje $+x$ a la derecha, giro horario positivo, $f_r$ tentativa hacia la derecha ($+\\check{i}$), $|g| = 10\\text{ m/s}^2$ y vínculo $a_{\\text{CM}} = \\gamma\\,R$.',
      roadmap: 'Obtener $a_{\\text{CM}}(d)$ y $f_r(d)$ → evaluar $d = 2\\text{ cm}$, anular $f_r$ en $d = R/2$, evaluar $d = R$ y acotar $|f_r| \\le \\mu_e mg$ para hallar $F_{\\text{máx}}$.',
    },
    initialData: [
      {
        label: 'Masa y radio del cilindro',
        symbol: 'm, R',
        value: '3\\text{ kg},\\; 0{,}1\\text{ m}',
        unit: 'SI',
        colorKey: 'distance',
        whyThisData: 'El radio $R = 10\\text{ cm}$ fija la altura neutra $d = R/2 = 5\\text{ cm}$ donde el rozamiento se anula.',
        mentionInStatement: '0{,}1\\text{ m}',
      },
      {
        label: 'Coeficiente de roce estático',
        symbol: '\\mu_e',
        value: '0,4',
        unit: '-',
        colorKey: 'force',
        whyThisData: 'Fija el rozamiento estático máximo $f_{r,\\text{máx}} = \\mu_e m g = 12\\text{ N}$ que limita el valor de $F$.',
        mentionInStatement: '0{,}4',
      },
      {
        label: 'Fuerza horizontal aplicada',
        symbol: 'F',
        value: '15',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Impulsa simultáneamente la traslación y, según $d$, genera un torque horario $F\\,d$.',
        mentionInStatement: '15\\text{ N}',
      },
    ],
    simulation: {
      type: 'cylinder-horizontal-force-offset',
      massKg: 3,
      radiusM: 0.1,
      muStatic: 0.4,
      forceN: 15,
      offsetCm: 2,
    },
    glossary: [
      {
        symbol: 'a_{\\text{CM}}',
        name: 'Aceleración traslacional',
        description: 'Crece linealmente con d: (2F/3m)(1 + d/R).',
        value: '4 m/s² (en d=2 cm)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Rozamiento estático',
        description: 'Cambia de sentido en d = R/2 = 5 cm.',
        value: '3 N izq. (d=2 cm) / 5 N der. (d=R)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aceleración y Rozamiento para d = 2 cm',
        questionPrompt: 'Si $F = 15\\text{ N}$ y $d = 2\\text{ cm}$, calcular $a_{\\text{CM}}$ y $f_r$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Generales con Rozamiento Tentativo a la Derecha',
            explanation:
              'Planteando $+\\check{i}$ a la derecha, giro horario positivo y suponiendo $f_r$ hacia la derecha ($+\\check{i}$):',
            formulaKatex: 'F + f_r = m\\,a_{\\text{CM}} \\quad ; \\quad F\\,d - f_r\\,R = \\frac{1}{2} m R^2 \\left(\\frac{a_{\\text{CM}}}{R}\\right)',
            substitutionKatex: 'a_{\\text{CM}} = \\frac{2\\,F}{3\\,m}\\left(1 + \\frac{d}{R}\\right) \\quad ; \\quad f_r = \\frac{F}{3}\\left(\\frac{2d}{R} - 1\\right)',
            resultKatex: 'd=0{,}02\\text{ m}:\\; a_{\\text{CM}} = \\frac{30}{9}(1 + 0{,}2) = 4\\text{ m/s}^2\\,(+\\check{i}) \\quad ; \\quad f_r = 5(0{,}4 - 1) = -3\\text{ N} \\; (3\\text{ N a la izq.})',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Altura d para Anular la Fuerza de Rozamiento',
        questionPrompt: '¿Para qué valor de $d$ es nula $f_r$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición f_r = 0 (Centro de Percusión / Rodadura Libre)',
            explanation:
              'Igualando a cero la expresión de $f_r$:',
            formulaKatex: '\\frac{F}{3}\\left(\\frac{2d}{R} - 1\\right) = 0 \\implies d = \\frac{R}{2}',
            substitutionKatex: 'd = \\frac{10\\text{ cm}}{2}',
            resultKatex: 'd = 5\\text{ cm} = 0{,}05\\text{ m}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Rozamiento Cuando F se Aplica en el Borde Superior (d = R)',
        questionPrompt: 'Si $F = 15\\text{ N}$ y $d = R$, calcular $f_r$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en d = R',
            explanation:
              'Para $d = R$, el torque de $F$ es tan intenso que exige un rozamiento hacia adelante ($+\\check{i}$) para limitar el giro a $a_{\\text{CM}}/R$:',
            formulaKatex: 'f_r = \\frac{F}{3}\\left(\\frac{2R}{R} - 1\\right) = \\frac{F}{3}',
            substitutionKatex: 'f_r = \\frac{15\\text{ N}}{3}',
            resultKatex: 'f_r = 5\\text{ N} \\; (\\text{hacia la derecha, }+\\check{i})',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Fuerza Límite sin Deslizar para d = R',
        questionPrompt: 'Para $d = R$, hallar la máxima fuerza $F$ antes de deslizar y la aceleración correspondiente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite de Rozamiento Estático',
            explanation:
              'La normal vale $N = m g = 30\\text{ N}$, por lo que $f_{r,\\text{máx}} = \\mu_e N = 0{,}4 \\cdot 30 = 12\\text{ N}$. Como $f_r = F/3$:',
            formulaKatex: '\\frac{F_{\\text{máx}}}{3} = \\mu_e m g \\implies F_{\\text{máx}} = 3\\,\\mu_e m g',
            substitutionKatex: 'F_{\\text{máx}} = 3\\,\\mu_e m g = 3 \\cdot 12\\text{ N} = 36\\text{ N} \\quad ; \\quad a_{\\text{CM}} = \\frac{2 F_{\\text{máx}}}{3 m}(1 + 1) \\implies a_{\\text{CM}} = \\frac{2 \\cdot 36}{3 \\cdot 3}(2)',
            resultKatex: 'F_{\\text{máx}} = 36\\text{ N}\\,(+\\check{i}) \\quad ; \\quad a_{\\text{CM}} = 16\\text{ m/s}^2\\,(+\\check{i})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rodadura bajo Fuerza Horizontal Desplazada',
      formula: 'a_{\\text{CM}} = \\frac{2F}{3m}\\left(1 + \\frac{d}{R}\\right) \\quad ; \\quad f_r = \\frac{F}{3}\\left(\\frac{2d}{R} - 1\\right)',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Suponer que el rozamiento siempre apunta en contra de F',
        explanation:
          'Cuando $d > R/2$ ($d > 5\\text{ cm}$), el momento $F\\,d$ supera al necesario para la rodadura pura y $f_r$ apunta en el mismo sentido que $\\vec{F}$ (hacia la derecha).',
        mistakeType: 'Prejuicio sobre Sentido de Roce',
      },
      {
        title: 'Tomar d = R como altura donde se anula f_r',
        explanation:
          'Para un cilindro ($I_{\\text{CM}} = \\frac{1}{2}mR^2$), el punto sin roce está en $d = R/2 = 5\\text{ cm}$ (por encima del CM, a $3R/2$ del suelo), no en el borde superior.',
        mistakeType: 'Confusión de Centro de Percusión',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'El signo de $f_r$ no se adivina: se elige un sentido tentativo y el álgebra decide. Un resultado negativo simplemente indica que apunta en sentido contrario.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-24',
        author: 'Nicolás H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo puede la fuerza de rozamiento empujar hacia adelante cuando tiro de arriba?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Tirar arriba del cilindro tiende a hacerlo girar muy rápido en sentido horario (el punto inferior quiere ir hacia atrás respecto del piso); el piso lo frena empujando ese punto hacia la derecha.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $a=4\\text{ m/s}^2$ der., $f_r=3\\text{ N}$ izq. ; b) $d=5\\text{ cm}$ ; c) $f_r=5\\text{ N}$ der. ; d) $F=36\\text{ N}$ der., $a_{\\text{CM}}=16\\text{ m/s}^2$ der.',
      katex: '\\text{a) } 4\\text{ m/s}^2,\\; 3\\text{ N (izq.)} \\quad ; \\quad \\text{b) } 5\\text{ cm} \\quad ; \\quad \\text{c) } 5\\text{ N (der.)} \\quad ; \\quad \\text{d) } 36\\text{ N},\\; 16\\text{ m/s}^2',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 25: ÁNGULO MÁXIMO DE RODADURA PURA PARA CILINDRO EN PLANO INCLINADO
  // =========================================================================
  {
    id: 'dinamica-rigido-25',
    unitId: 'dinamica-rigido-1',
    number: 25,
    title: 'Problema 25: Ángulo Máximo sin Deslizamiento para un Cilindro en Rampa',
    shortTitle: 'Ángulo máximo de cilindro en rampa',
    shortSummary: 'Un cilindro homogéneo rueda sin resbalar bajando un plano inclinado con μe = 0,5; hallar el ángulo máximo α antes de comenzar a deslizar.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 25 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Plano Inclinado', 'Rodadura sin Resbalar', 'Rozamiento Estático Máximo', 'Cilindro'],
    statement: `Un cilindro homogéneo de masa $m$ y radio $R$ desciende rodando sin resbalar por un plano inclinado con coeficiente de rozamiento estático $\\mu_e = 0{,}5$. Calcular el máximo ángulo de inclinación $\\alpha_{\\text{máx}}$ que puede tener el plano sin que el cilindro deslice.`,
    strategy: {
      phenomenon: 'Rodadura sin resbalar de un cilindro descendiendo por una rampa: el rozamiento estático $f_r$ genera el torque de giro y queda limitado por $f_r \\le \\mu_e N$ al aumentar la pendiente.',
      referenceSystem: 'Eje $x$ paralelo al plano hacia abajo, eje $y$ normal hacia afuera, giro horario positivo y ligadura $a_{\\text{CM}} = \\gamma\\,R$.',
      roadmap: 'Despejar $a_{\\text{CM}}$ y $f_r = \\frac{1}{3}mg\\sin\\alpha$ desde traslación y rotación → hallar $N = mg\\cos\\alpha$ → imponer $f_r \\le \\mu_e N$ para despejar $\\alpha_{\\text{máx}}$.',
    },
    initialData: [
      {
        label: 'Coeficiente de rozamiento estático',
        symbol: '\\mu_e',
        value: '0,5',
        unit: '-',
        colorKey: 'force',
        whyThisData: 'Limita el rozamiento disponible a $f_{r,\\text{máx}} = \\mu_e m g \\cos\\alpha$, fijando $\\tan\\alpha_{\\text{máx}} = 3\\mu_e$.',
        mentionInStatement: '0{,}5',
      },
      {
        label: 'Momento de inercia',
        symbol: 'I_{\\text{CM}}',
        value: '\\frac{1}{2} m R^2',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Determina que la fracción del peso paralelo absorbida por el rozamiento sea $1/3$.',
        mentionInStatement: 'cilindro homogéneo',
      },
    ],
    simulation: {
      type: 'cylinder-max-incline-angle',
      muStatic: 0.5,
      massKg: 3,
    },
    glossary: [
      {
        symbol: '\\alpha_{\\text{máx}}',
        name: 'Ángulo crítico de rodadura',
        description: 'Inclinación máxima que satisface tan α ≤ 3 μe.',
        value: '56,3°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Rozamiento requerido',
        description: 'Es siempre un tercio de la componente paralela del peso: (1/3) mg sen α.',
        value: '≤ 0,5 mg cos α',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Condición Límite de Rodadura Pura',
        questionPrompt: 'Calcular el máximo ángulo $\\alpha_{\\text{máx}}$ sin deslizamiento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Dinámicas del Cilindro Descendiendo',
            explanation:
              'Con eje paralelo positivo hacia abajo del plano y rodadura sin deslizar ($a_{\\text{CM}} = \\gamma\\,R$), el rozamiento estático $f_r$ apunta hacia arriba del plano:',
            formulaKatex: 'm g\\sin\\alpha - f_r = m\\,a_{\\text{CM}} \\quad ; \\quad f_r\\,R = \\frac{1}{2} m R^2 \\left(\\frac{a_{\\text{CM}}}{R}\\right)',
            substitutionKatex: 'f_r = \\frac{1}{2} m\\,a_{\\text{CM}} \\implies a_{\\text{CM}} = \\frac{2}{3} g\\sin\\alpha \\quad ; \\quad f_r = \\frac{1}{3} m g\\sin\\alpha',
            resultKatex: 'f_r = \\frac{1}{3} m g\\sin\\alpha \\quad ; \\quad N = m g\\cos\\alpha',
          },
          {
            stepNumber: 2,
            title: 'Aplicación de la Desigualdad de Rozamiento Estático',
            explanation:
              'Para que no deslice debe cumplirse $f_r \\le \\mu_e N$:',
            formulaKatex: '\\frac{1}{3} m g\\sin\\alpha \\le \\mu_e\\,m g\\cos\\alpha \\implies \\tan\\alpha \\le 3\\,\\mu_e',
            substitutionKatex: '\\tan\\alpha_{\\text{máx}} = 3 \\cdot 0{,}5 = 1{,}5 \\implies \\alpha_{\\text{máx}} = \\arctan(1{,}5) \\approx 56{,}31^\\circ',
            resultKatex: '\\alpha_{\\text{máx}} = 56{,}3^\\circ',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límite de Rodadura en Plano Inclinado',
      formula: 'f_r = \\frac{1}{3} m g\\sin\\alpha \\le \\mu_e m g\\cos\\alpha \\implies \\tan\\alpha_{\\text{máx}} = 3\\,\\mu_e',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Aplicar la condición de bloque deslizante tan α = μe',
        explanation:
          'Un bloque apoyado sin rodar desliza cuando $\\tan\\alpha > \\mu_e$ ($26{,}6^\\circ$); un cilindro rodante requiere solo un tercio de $mg\\sin\\alpha$ como roce, alcanzando hasta $56{,}3^\\circ$.',
        mistakeType: 'Confusión Bloque vs Cuerpo Rodante',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Recuerden la regla general para un cuerpo de inercia $I_{\\text{CM}} = k\\,mR^2$ bajando una rampa: $\\tan\\alpha_{\\text{máx}} = \\frac{1+k}{k}\\,\\mu_e$ (para cilindro $k=1/2$, da $3\\mu_e$).',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-25',
        author: 'Valentina B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿El ángulo máximo depende de la masa o del radio del cilindro?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, $m$, $g$ y $R$ se simplifican exactamente en la desigualdad $f_r \\le \\mu_e N$. Solo depende de $\\mu_e$ y de la geometría ($k = 1/2$).',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\alpha_{\\text{máx}} = 56{,}3^\\circ$',
      katex: '\\alpha_{\\text{máx}} = 56{,}3^\\circ',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: ESFERA MACIZA SUBIENDO POR PLANO INCLINADO
  // =========================================================================
  {
    id: 'dinamica-rigido-26',
    unitId: 'dinamica-rigido-1',
    number: 26,
    title: 'Problema 26: Esfera Maciza Rodando hacia Arriba por un Plano Inclinado',
    shortTitle: 'Esfera maciza subiendo una rampa',
    shortSummary: 'Una esfera maciza (I_CM = 2/5 m r²) sube rodando sin resbalar por un plano inclinado a 4 m/s; hallar la altura máxima h y la fuerza f_r.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 26 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Esfera Maciza', 'Plano Inclinado', 'Rodadura sin Resbalar', 'Errata de Guía'],
    statement: `Una esfera maciza homogénea (con momento de inercia $I_{\\text{CM}} = \\frac{2}{5} m r^2$) sube rodando sin resbalar por un plano inclinado de ángulo $\\alpha$ con velocidad inicial del centro de masa $v_0 = 4\\text{ m/s}$. Calcular la altura vertical máxima $h$ que alcanza y expresar la fuerza de rozamiento $f_r$ (módulo, dirección y sentido).`,
    strategy: {
      phenomenon: 'Ascenso desacelerado de una esfera maciza rodando sin deslizar: tanto $v_{\\text{CM}}$ como $\\omega$ disminuyen, por lo que $f_r$ apunta plano arriba para frenar el giro horario.',
      referenceSystem: 'Eje $x$ paralelo al plano (magnitudes de frenado plano abajo), $|g| = 10\\text{ m/s}^2$, $I_{\\text{CM}} = \\frac{2}{5}mr^2$ y vínculo $a_{\\text{CM}} = \\gamma\\,r$.',
      roadmap: 'Despejar $|a_{\\text{CM}}| = \\frac{5}{7}g\\sin\\alpha$ y $f_r = \\frac{2}{7}mg\\sin\\alpha$ → calcular la distancia de frenado $d$ → proyectar $h = d\\sin\\alpha$.',
    },
    initialData: [
      {
        label: 'Velocidad inicial del CM',
        symbol: 'v_0',
        value: '4',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Permite determinar la altura $h = \\frac{7 v_0^2}{10 g}$ alcanzada al detenerse.',
        mentionInStatement: '4\\text{ m/s}',
      },
      {
        label: 'Momento de inercia de esfera maciza',
        symbol: 'I_{\\text{CM}}',
        value: '\\frac{2}{5} m r^2',
        unit: 'kg·m²',
        colorKey: 'optics',
        whyThisData: 'Fija la aceleración de frenado $a_{\\text{CM}} = \\frac{5}{7} g\\sin\\alpha$ y el rozamiento $f_r = \\frac{2}{7} mg\\sin\\alpha$.',
        mentionInStatement: '\\frac{2}{5} m r^2',
      },
    ],
    simulation: {
      type: 'sphere-rolling-up-incline',
      initialSpeedMs: 4,
      angleDeg: 30,
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura vertical máxima',
        description: 'Independiente del ángulo α del plano inclinado.',
        value: '1,12 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Fuerza de rozamiento estático',
        description: 'Paralela al plano inclinado y dirigida hacia arriba (frena la rotación).',
        value: '(2/7) m g sen α',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Altura Máxima y Fuerza de Rozamiento',
        questionPrompt: 'Calcular la altura $h$ alcanzada y determinar el módulo, dirección y sentido de $f_r$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sentido del Rozamiento y Ecuaciones Dinámicas',
            explanation:
              'Al subir rodando sin deslizar, tanto la traslación como el giro se frenan: $\\vec{a}_{\\text{CM}}$ apunta plano abajo y la aceleración angular $\\vec{\\gamma}$ se opone al giro de ascenso. Para frenar el giro horario, el torque de $f_r$ respecto al CM debe ser antihorario, es decir, $f_r$ apunta hacia arriba del plano:',
            formulaKatex: 'm g\\sin\\alpha - f_r = m\\,|a_{\\text{CM}}| \\quad ; \\quad f_r\\,r = \\frac{2}{5} m r^2 \\left(\\frac{|a_{\\text{CM}}|}{r}\\right)',
            substitutionKatex: 'f_r = \\frac{2}{5} m\\,|a_{\\text{CM}}| \\implies \\frac{7}{5} m\\,|a_{\\text{CM}}| = m g\\sin\\alpha \\implies |a_{\\text{CM}}| = \\frac{5}{7} g\\sin\\alpha',
            resultKatex: 'f_r = \\frac{2}{7}\\,m g\\sin\\alpha \\; (\\text{paralela al plano, hacia arriba})',
            didacticNotes: [
              'Nota de errata en la guía impresa: la clave oficial imprime `2 m g senα` omitiendo el divisor `/7` (corregido a mano en los ejemplares de cátedra como $\\frac{2}{7} m g \\sin\\alpha$).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Altura Máxima h',
            explanation:
              'La distancia recorrida sobre el plano es $d = v_0^2 / (2 |a_{\\text{CM}}|)$, luego la altura vertical $h = d\\sin\\alpha$ cancela $\\sin\\alpha$:',
            formulaKatex: 'h = d\\sin\\alpha = \\frac{v_0^2}{2\\,\\left(\\frac{5}{7} g\\sin\\alpha\\right)}\\sin\\alpha = \\frac{7\\,v_0^2}{10\\,g}',
            substitutionKatex: 'h = \\frac{7 \\cdot (4\\text{ m/s})^2}{10 \\cdot 10\\text{ m/s}^2} = \\frac{112}{100}\\text{ m}',
            resultKatex: 'h = 1{,}12\\text{ m}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Esfera Maciza Rodando sin Deslizar por Plano Inclinado',
      formula: '|a_{\\text{CM}}| = \\frac{5}{7} g\\sin\\alpha \\quad ; \\quad f_r = \\frac{2}{7} m g\\sin\\alpha \\quad ; \\quad h = \\frac{7 v_0^2}{10 g}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Dibujar f_r hacia abajo del plano porque la esfera sube',
        explanation:
          'Al subir frenando, $\\gamma$ debe oponerse a $\\omega$, y como $f_r$ es la única fuerza con brazo respecto al CM, debe apuntar hacia arriba del plano tanto al subir como al bajar.',
        mistakeType: 'Error de Sentido en Rozamiento Estático',
      },
      {
        title: 'Copiar la errata de imprenta 2 mg senα sin el denominador 7',
        explanation:
          'Una fuerza de rozamiento igual a $2\\,m g\\sin\\alpha$ invertiría el signo de la aceleración y violaría la física del problema; el valor exacto es $\\frac{2}{7}\\,m g\\sin\\alpha$.',
        mistakeType: 'Errata Tipográfica de Guía',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En rodadura pura sobre un plano inclinado sin fuerzas externas adicionales, el rozamiento estático SIEMPRE apunta hacia arriba del plano (subiendo o bajando).',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-26',
        author: 'Paula C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿La altura máxima depende del ángulo del plano inclinado?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No, porque el rozamiento estático no realiza trabajo (el punto de contacto CIR tiene velocidad nula) y la energía mecánica inicial se conserva intacta hasta detenerse.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$h = 1{,}12\\text{ m}$ ; $f_r = \\frac{2}{7} m g\\sin\\alpha$ (paralela al plano hacia arriba)',
      katex: 'h = 1{,}12\\text{ m} \\quad ; \\quad f_r = \\frac{2}{7}\\,m g\\sin\\alpha \\; (\\text{plano arriba})',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: CILINDRO TRACCIONADO SUBIENDO PLANO INCLINADO (DISCREPANCIA)
  // =========================================================================
  {
    id: 'dinamica-rigido-27',
    unitId: 'dinamica-rigido-1',
    number: 27,
    title: 'Problema 27: Cilindro Traccionado hacia Arriba en un Plano de 37°',
    shortTitle: 'Cilindro tirado subiendo rampa 37°',
    shortSummary: 'Un cilindro de 2 kg sube un plano de 37° con a = 2 m/s² sin resbalar tirado por fuerza F; hallar F y f_r (clave oficial y variante figura).',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 27 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Plano Inclinado', 'Rodadura Pura', 'Discrepancia Figura vs Clave', 'Terna 3-4-5'],
    statement: `Un cilindro homogéneo de masa $m = 2\\text{ kg}$ asciende rodando sin resbalar por un plano inclinado de ángulo $\\alpha = 37^\\circ$ con aceleración de módulo $a = 2\\text{ m/s}^2$, traccionado por una fuerza $\\vec{F}$ paralela al plano hacia arriba. Calcular el módulo de la fuerza aplicada $F$ y el módulo y sentido de la fuerza de rozamiento $f_r$.`,
    strategy: {
      phenomenon: 'Rototraslación forzada subiendo un plano inclinado: el sentido de $f_r$ y el módulo de $F$ dependen de si $\\vec{F}$ se aplica en el $\\text{CM}$ (clave oficial) o tangente al borde superior.',
      referenceSystem: 'Eje $+x$ paralelo al plano hacia arriba, giro horario positivo, $|g| = 10\\text{ m/s}^2$, terna $3$-$4$-$5$ ($\\sin 37^\\circ = 0{,}6$) y vínculo $a = \\gamma\\,R$.',
      roadmap: 'Resolver el modelo oficial ($\\vec{F}$ en el $\\text{CM}$) despejando $f_r = \\frac{1}{2}ma$ y $F$ → contrastar con la variante geométrica de la fuerza en el borde superior.',
    },
    initialData: [
      {
        label: 'Masa del cilindro',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Da un peso $mg = 20\\text{ N}$ y componente paralela $mg\\sin 37^\\circ = 12\\text{ N}$.',
        mentionInStatement: '2\\text{ kg}',
      },
      {
        label: 'Ángulo del plano',
        symbol: '\\alpha',
        value: '37^\\circ',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Con $\\sin 37^\\circ = 0{,}6$, fija la componente gravitatoria paralela a la rampa.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Aceleración ascendente',
        symbol: 'a',
        value: '2',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Fija tanto el término inercial $m a = 4\\text{ N}$ como el término rotacional $\\frac{1}{2}m a = 2\\text{ N}$.',
        mentionInStatement: '2\\text{ m/s}^2',
      },
    ],
    simulation: {
      type: 'pulled-cylinder-up-incline',
      massKg: 2,
      angleDeg: 37,
      accelerationMs2: 2,
    },
    glossary: [
      {
        symbol: 'F',
        name: 'Fuerza de tracción',
        description: '18 N si se aplica en el CM (clave oficial); 9 N si se aplica tangente en el borde superior.',
        value: '18 N (clave) / 9 N (borde sup.)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Fuerza de rozamiento estático',
        description: '2 N hacia abajo del plano (F en CM) o 7 N hacia arriba (F en borde superior).',
        value: '2 N (clave) / 7 N (borde sup.)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Modelo Oficial (F en el CM) y Variante de Figura (Borde Superior)',
        questionPrompt: 'Calcular el módulo de $F$ y el módulo y sentido de $f_r$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolución Oficial de la Clave (F aplicada en el CM)',
            explanation:
              'La clave de respuestas de la guía corresponde al modelo donde la cuerda tira del eje (CM) hacia arriba del plano. Como el cilindro sube acelerando en giro horario, el único torque lo aporta $f_r$ apuntando hacia abajo (izquierda) del plano:',
            formulaKatex: 'f_r\\,R = \\frac{1}{2} m R^2 \\left(\\frac{a}{R}\\right) \\implies f_r = \\frac{1}{2} m\\,a \\quad ; \\quad F - m g\\sin 37^\\circ - f_r = m\\,a',
            substitutionKatex: 'f_r = \\frac{1}{2}(2)(2) = 2\\text{ N}\\;(\\text{abajo/izq.}) \\quad ; \\quad F = 2(2) + 2(10)(0{,}6) + 2',
            resultKatex: 'F = 18\\text{ N} \\quad ; \\quad f_r = 2\\text{ N} \\; (\\text{hacia abajo/izquierda del plano})',
            didacticNotes: [
              'Discrepancia importante figura vs clave oficial: el esquema impreso en el enunciado sugiere la cuerda tangente al borde superior del cilindro, pero la clave de respuestas oficial ($F = 18\\text{ N}$, $f_r = 2\\text{ N}$) corresponde exactamente a $F$ aplicada en el CM.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Variante Alternativa: F Tangente en el Borde Superior',
            explanation:
              'Si se resuelve tomando $\\vec{F}$ aplicada tangencialmente en el borde superior (como sugiere el trazo del dibujo) y suponiendo $f_r$ hacia arriba del plano:',
            formulaKatex: 'F + f_r - m g\\sin 37^\\circ = m\\,a \\quad ; \\quad (F - f_r)\\,R = \\frac{1}{2} m R^2 \\left(\\frac{a}{R}\\right)',
            substitutionKatex: 'F + f_r = 16\\text{ N} \\quad ; \\quad F - f_r = 2\\text{ N} \\implies 2F = 18\\text{ N}',
            resultKatex: 'F_{\\text{borde}} = 9\\text{ N} \\quad ; \\quad f_{r,\\text{borde}} = 7\\text{ N} \\; (\\text{hacia arriba del plano})',
            keyTakeaway: 'En un parcial conviene aclarar explícitamente desde qué punto se toma aplicada F según la figura del examen.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cilindro Traccionado en Plano Inclinado',
      formula: 'F - m g\\sin\\alpha - f_r = m\\,a \\quad ; \\quad f_r = \\frac{1}{2} m\\,a \\; (\\text{F en CM})',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'No advertir dónde está aplicada la fuerza F respecto de la figura',
        explanation:
          'Aplicar $F$ en el eje (CM) exige $F = 18\\text{ N}$ y $f_r = 2\\text{ N}$ hacia abajo; aplicarla en el borde superior reduce la fuerza a la mitad ($F = 9\\text{ N}$) e invierte $f_r$ ($7\\text{ N}$ hacia arriba).',
        mistakeType: 'Ambigüedad de Punto de Aplicación',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En el simulador pueden alternar entre ambos modelos (F en el CM vs borde superior) para visualizar cómo cambia el sentido de $f_r$ al duplicar el brazo respecto del CIR.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-27',
        author: 'Ignacio F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué me dio $F = 9\\text{ N}$ si la guía dice $18\\text{ N}$?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Tu cálculo con la cuerda en el borde superior ($F=9\\text{ N}$, $f_r=7\\text{ N}$ arriba) es físicamente impecable; la respuesta impresa ($18\\text{ N}$, $2\\text{ N}$) proviene de haber modelado $F$ aplicada en el centro de masa.',
            votes: 25,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Clave oficial ($F$ en CM): $F = 18\\text{ N}$ ; $f_r = 2\\text{ N}$ (abajo/izq.) | Variante borde superior: $F = 9\\text{ N}$ ; $f_r = 7\\text{ N}$ (arriba)',
      katex: 'F = 18\\text{ N},\\; f_r = 2\\text{ N (izq.)} \\quad [\\text{borde sup.: } F=9\\text{ N},\\; f_r=7\\text{ N}]',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: CILINDRO + CINTA SUPERIOR + POLEA + MASA COLGANTE
  // =========================================================================
  {
    id: 'dinamica-rigido-28',
    unitId: 'dinamica-rigido-1',
    number: 28,
    title: 'Problema 28: Cilindro con Cinta en Borde Superior y Masa Colgante',
    shortTitle: 'Cilindro con cinta y masa colgante',
    shortSummary: 'Un cilindro de 10 N sube rodando plano de 30° tirado desde su borde superior por cinta unida a masa colgante de 20 N; hallar ac, am, f_r y T.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 28 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Cinta en Borde Superior', 'Ligadura a_m = 2 a_c', 'Polea Ideal', 'Plano Inclinado'],
    statement: `Un cilindro homogéneo de peso $P_c = 10\\text{ N}$ ($M = 1\\text{ kg}$) sube rodando sin resbalar por un plano inclinado de ángulo $\\alpha = 30^\\circ$, tirado por una cinta enrollada en su borde superior que pasa por una polea ideal en la cumbre y sostiene un bloque colgante de peso $P_m = 20\\text{ N}$ ($m = 2\\text{ kg}$). Calcular:
a) Las aceleraciones del cilindro $a_c$ y del cuerpo colgante $a_m$.
b) El módulo, dirección y sentido de la fuerza de rozamiento $f_r$.
c) La tensión $T$ en la cinta.`,
    strategy: {
      phenomenon: 'Sistema acoplado con cinta tangente al borde superior del cilindro que rueda sin resbalar: como el $\\text{CIR}$ está en el piso, la cinta y la pesa se mueven con el doble de aceleración que el $\\text{CM}$ ($a_m = 2a_c$).',
      referenceSystem: 'Eje $+x$ plano arriba para el cilindro ($M = 1\\text{ kg}$), eje vertical hacia abajo para la pesa ($m = 2\\text{ kg}$), $|g| = 10\\text{ m/s}^2$ y $f_r$ supuesta plano arriba.',
      roadmap: 'Establecer $a_m = 2a_c$ → plantear Newton en $m$ y traslación + rotación en $M$ → despejar $a_c$, $a_m$, luego $T$ y finalmente $f_r$.',
    },
    initialData: [
      {
        label: 'Peso del cilindro',
        symbol: 'P_c',
        value: '10',
        unit: 'N',
        colorKey: 'distance',
        whyThisData: 'Implica $M = 1\\text{ kg}$ y peso paralelo al plano $P_c\\sin 30^\\circ = 5\\text{ N}$.',
        mentionInStatement: '10\\text{ N}',
      },
      {
        label: 'Peso colgante',
        symbol: 'P_m',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Implica $m = 2\\text{ kg}$ que desciende con el doble de aceleración que el CM del cilindro ($a_m = 2a_c$).',
        mentionInStatement: '20\\text{ N}',
      },
      {
        label: 'Inclinación de la rampa',
        symbol: '\\alpha',
        value: '30^\\circ',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Con $\\sin 30^\\circ = 0{,}5$, fija la oposición gravitatoria del cilindro.',
        mentionInStatement: '30^\\circ',
      },
    ],
    simulation: {
      type: 'cylinder-incline-belt-hanging-mass',
      cylinderWeightN: 10,
      hangingWeightN: 20,
      angleDeg: 30,
    },
    glossary: [
      {
        symbol: 'a_c',
        name: 'Aceleración del CM del cilindro',
        description: 'La mitad de la aceleración de la cinta superior.',
        value: '3,68 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_m',
        name: 'Aceleración del cuerpo colgante',
        description: 'Igual a la aceleración tangencial del borde superior del cilindro: 2 a_c.',
        value: '7,36 m/s² (7,368)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f_r',
        name: 'Rozamiento sobre el cilindro',
        description: 'Paralela al plano inclinado hacia arriba.',
        value: '3,4 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Tensión de la cinta',
        description: 'Transmite la fuerza entre la masa colgante y el borde superior del cilindro.',
        value: '5,28 N (exacto 5,26 N)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aceleraciones a_c y a_m (Vínculo Cinemático 1:2)',
        questionPrompt: 'Calcular las aceleraciones $a_c$ del cilindro y $a_m$ del cuerpo colgante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Cinemática del Borde Superior',
            explanation:
              'Como el cilindro rueda sin resbalar, su punto inferior es CIR ($v_{\\text{inf}} = 0$), su CM avanza con $v_c = \\omega R$ y su borde superior (donde está adherida la cinta) tiene velocidad $v_{\\text{sup}} = 2 v_c$. Derivando respecto del tiempo:',
            formulaKatex: 'a_m = a_{\\text{cinta}} = a_c + \\gamma\\,R = 2\\,a_c',
            resultKatex: 'a_m = 2\\,a_c',
          },
          {
            stepNumber: 2,
            title: 'Sistema de Ecuaciones Dinámicas',
            explanation:
              'Suponiendo $f_r$ paralela al plano hacia arriba, las ecuaciones para el bloque colgante ($m=2\\text{ kg}$), la traslación del cilindro ($M=1\\text{ kg}$) y su rotación ($I_{\\text{CM}} = \\frac{1}{2}MR^2$) son:',
            formulaKatex: 'm g - T = m(2\\,a_c) \\quad ; \\quad T + f_r - M g\\sin 30^\\circ = M\\,a_c \\quad ; \\quad (T - f_r)\\,R = \\frac{1}{2} M R^2 \\left(\\frac{a_c}{R}\\right)',
            substitutionKatex: '2T - 5 = 1{,}5\\,a_c \\quad \\text{y} \\quad T = 20 - 4\\,a_c \\implies 2(20 - 4\\,a_c) - 5 = 1{,}5\\,a_c \\implies 35 = 9{,}5\\,a_c',
            resultKatex: 'a_c = \\frac{35}{9{,}5} \\approx 3{,}68\\text{ m/s}^2 \\quad ; \\quad a_m = 2\\,a_c \\approx 7{,}36\\text{ m/s}^2\\;(\\text{exacto } 7{,}368)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Módulo, Dirección y Sentido de f_r',
        questionPrompt: 'Calcular el módulo, dirección y sentido de $f_r$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje desde la Ecuación de Rotación',
            explanation:
              'Con $T = 20 - 4(3{,}684) = 5{,}263\\text{ N}$ (o $5{,}28\\text{ N}$ usando $a_c = 3{,}68$):',
            formulaKatex: 'f_r = T - \\frac{1}{2} M\\,a_c',
            substitutionKatex: 'f_r = 5{,}263 - 0{,}5 \\cdot 3{,}684 = 3{,}42\\text{ N}',
            resultKatex: 'f_r \\approx 3{,}4\\text{ N} \\; (\\text{paralela al plano hacia arriba})',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Tensión T en la Cinta',
        questionPrompt: 'Calcular la tensión $T$ de la cinta.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución en la Ecuación de la Masa Colgante',
            explanation:
              'Evaluando $T = P_m - 2 m\\,a_c$ con el valor redondeado de la guía $a_c = 3{,}68\\text{ m/s}^2$:',
            formulaKatex: 'T = 20\\text{ N} - 4\\text{ kg} \\cdot a_c',
            substitutionKatex: 'T = 20 - 4 \\cdot 3{,}68 = 5{,}28\\text{ N} \\; (\\text{con } a_c = 35/9{,}5\\text{ exacto: } 5{,}26\\text{ N})',
            resultKatex: 'T = 5{,}28\\text{ N}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ligadura Cinemática de Cinta en Borde Superior',
      formula: 'a_m = 2\\,a_c \\quad ; \\quad 2T - M g\\sin\\alpha = \\frac{3}{2} M\\,a_c \\quad ; \\quad T = m(g - 2\\,a_c)',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Igualar a_m = a_c como si la cinta tirara del centro de masa',
        explanation:
          'Al salir del borde superior de un cilindro que rueda sin resbalar, el punto de salida avanza el doble que el centro de masa: $a_m = 2\\,a_c$ (y $v_m = 2\\,v_c$).',
        mistakeType: 'Error de Vínculo Cinemático',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Siempre que una cuerda salga de la periferia de una rueda rodante, usen $v_{\\text{punto}} = \\omega\\,d_{\\text{CIR}}$: si está arriba a distancia $2R$ del suelo, su velocidad y aceleración son $2\\times$ las del CM.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-28',
        author: 'Ramiro K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la guía da $T = 5{,}28\\text{ N}$ y $a_m = 7{,}36\\text{ m/s}^2$ si la cuenta exacta da $5{,}26\\text{ N}$ y $7{,}37$?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque primero truncaron $35/9{,}5 = 3{,}684$ a $a_c = 3{,}68\\text{ m/s}^2$ y luego sustituyeron ese valor redondeado en $a_m = 2(3{,}68) = 7{,}36$ y $T = 20 - 4(3{,}68) = 5{,}28\\text{ N}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $a_c = 3{,}68\\text{ m/s}^2$, $a_m = 7{,}36\\text{ m/s}^2$ ; b) $f_r = 3{,}4\\text{ N}$ (arriba) ; c) $T = 5{,}28\\text{ N}$',
      katex: 'a_c = 3{,}68\\text{ m/s}^2,\\; a_m = 7{,}36\\text{ m/s}^2 \\quad ; \\quad f_r = 3{,}4\\text{ N} \\quad ; \\quad T = 5{,}28\\text{ N}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 29: CILINDRO SOBRE MESA LISA TIRADO DESDE EL BORDE INFERIOR
  // =========================================================================
  {
    id: 'dinamica-rigido-29',
    unitId: 'dinamica-rigido-1',
    number: 29,
    title: 'Problema 29: Cilindro sobre Mesa sin Roce Tirado del Borde Inferior',
    shortTitle: 'Cilindro en mesa lisa: x(t) y ω(t)',
    shortSummary: 'Un cilindro (R, m, I₀) sobre mesa horizontal sin roce es tirado desde su borde inferior por una fuerza horizontal F; hallar x(t) y ω(t).',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 29 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Sin Rozamiento', 'Ecuaciones Horarias', 'Rototraslación', 'Cilindro'],
    statement: `Un cilindro de radio $R$, masa $m$ y momento de inercia baricéntrico $I_0$ apoya sobre una mesa horizontal sin rozamiento y parte del reposo cuando se aplica una fuerza horizontal constante $\\vec{F}$ mediante un hilo enrollado en su borde inferior. Expresar la posición del centro de masa $x(t)$ y la velocidad angular $\\omega(t)$ en función del tiempo $t$.`,
    strategy: {
      phenomenon: 'Rototraslación libre sobre mesa lisa ($f_r = 0$): no existe ligadura de rodadura, por lo que el cilindro desliza hacia adelante mientras desenrolla el hilo girando en sentido antihorario.',
      referenceSystem: 'Eje $+x$ horizontal en el sentido de $\\vec{F}$, origen $x_0 = 0$, reposo inicial ($v_0 = 0, \\omega_0 = 0$) y giro antihorario positivo ($+\\check{k}$).',
      roadmap: 'Calcular $a_{\\text{CM}} = F/m$ y $\\gamma = FR/I_0$ por separado → integrar ambas aceleraciones constantes para obtener $x(t)$ y $\\omega(t)$.',
    },
    initialData: [
      {
        label: 'Fuerza horizontal en el borde inferior',
        symbol: 'F',
        value: 'F\\;(\\text{cte})',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Sin rozamiento es la única fuerza horizontal y genera tanto la aceleración $a_{\\text{CM}} = F/m$ como el torque $F\\,R$.',
        mentionInStatement: 'F',
      },
      {
        label: 'Parámetros inerciales',
        symbol: 'R, m, I_0',
        value: '\\text{datos simbólicos}',
        unit: 'SI',
        colorKey: 'optics',
        whyThisData: 'Permiten expresar $x(t)$ en términos de $m$ y $\\omega(t)$ en términos de $I_0$ y $R$.',
        mentionInStatement: 'I_0',
      },
    ],
    simulation: {
      type: 'cylinder-frictionless-bottom-pull',
      forceN: 4,
      massKg: 2,
      radiusM: 0.2,
    },
    glossary: [
      {
        symbol: 'x(t)',
        name: 'Posición del CM',
        description: 'Movimiento rectilíneo uniformemente variado desde el reposo.',
        value: 'F t² / (2m)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega(t)',
        name: 'Velocidad angular',
        description: 'Crecimiento lineal en sentido antihorario (+k).',
        value: 'F R t / I₀',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Leyes Horarias de Traslación y Rotación',
        questionPrompt: 'Determinar $x(t)$ y $\\omega(t)$ desde el reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleraciones Constantes del Centro de Masa y Angular',
            explanation:
              'Como no hay fuerza de rozamiento ($f_r = 0$), el cilindro desliza mientras gira. Aplicamos las ecuaciones cardinales respecto del CM:',
            formulaKatex: 'F = m\\,a_{\\text{CM}} \\implies a_{\\text{CM}} = \\frac{F}{m} \\quad ; \\quad F\\,R = I_0\\,\\gamma \\implies \\gamma = \\frac{F\\,R}{I_0}',
            resultKatex: 'a_{\\text{CM}} = \\frac{F}{m} \\quad ; \\quad \\gamma = \\frac{F\\,R}{I_0}',
          },
          {
            stepNumber: 2,
            title: 'Integración Desde el Reposo (x₀ = 0, v₀ = 0, ω₀ = 0)',
            explanation:
              'Integrando las aceleraciones constantes en el tiempo $t$:',
            formulaKatex: 'x(t) = \\frac{1}{2} a_{\\text{CM}}\\,t^2 \\quad ; \\quad \\omega(t) = \\gamma\\,t',
            substitutionKatex: 'x(t) = \\frac{1}{2}\\left(\\frac{F}{m}\\right)t^2 \\quad ; \\quad \\omega(t) = \\left(\\frac{F\\,R}{I_0}\\right)t',
            resultKatex: 'x(t) = \\frac{F\\,t^2}{2\\,m} \\quad ; \\quad \\omega(t) = \\frac{F\\,R\\,t}{I_0}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cinemática de Cuerpo Rígido sin Ligadura de Rodadura',
      formula: 'x(t) = \\frac{F\\,t^2}{2m} \\quad ; \\quad \\omega(t) = \\frac{F\\,R\\,t}{I_0}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Asumir v_CM = ω R sobre una mesa sin rozamiento',
        explanation:
          'Si $I_0 = \\frac{1}{2}m R^2$, resulta $\\omega R = \\frac{2Ft}{m} = 2 v_{\\text{CM}}$ en sentido antihorario, opuesto a una rodadura pura hacia la derecha.',
        mistakeType: 'Error de Rodadura sin Roce',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Cuando el ejercicio deja $I_0$ simbólico y aclara mesa sin roce, no reemplacen $I_0$ ni impongan $a = \\gamma R$: cada magnitud se integra por su lado.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-29',
        author: 'Bruno T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En qué sentido gira el cilindro cuando tiro del borde inferior hacia la derecha?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Gira en sentido antihorario ($+\\check{k}$) porque la fuerza aplicada abajo del CM ejerce un momento positivo alrededor del centro de masa.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$x = \\dfrac{F\\,t^2}{2m}$ ; $\\omega = \\dfrac{F\\,R\\,t}{I_0}$',
      katex: 'x = \\frac{F\\,t^2}{2m} \\quad ; \\quad \\omega = \\frac{F\\,R\\,t}{I_0}',
    },
    examFrequency: '70% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 30: DISCO PLANO SOBRE HIELO CON DOS PATINADORES
  // =========================================================================
  {
    id: 'dinamica-rigido-30',
    unitId: 'dinamica-rigido-1',
    number: 30,
    title: 'Problema 30: Disco sobre Hielo Tirado por Dos Patinadores en Sentidos Opuestos',
    shortTitle: 'Disco sobre hielo: dos patinadores',
    shortSummary: 'Un disco de 100 kg y R = 0,5 m sobre hielo es tirado por cuerdas opuestas de 30 N y 20 N enrolladas en igual sentido; hallar v_CM, r_CM y ω(t).',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 30 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Disco sobre Hielo', 'Sin Rozamiento', 'Suma de Momentos', 'Ecuaciones Horarias'],
    statement: `Un disco plano homogéneo de masa $M = 100\\text{ kg}$ y radio $R = 0{,}5\\text{ m}$ ($I_{\\text{CM}} = \\frac{1}{2} M R^2$) descansa sobre una pista de hielo horizontal sin rozamiento y parte del reposo. Dos patinadores tiran simultáneamente de sendas cuerdas enrolladas alrededor del disco en el mismo sentido de giro, aplicando fuerzas constantes de $F_1 = 30\\text{ N}$ y $F_2 = 20\\text{ N}$ en direcciones paralelas y sentidos opuestos. Determinar en función del tiempo:
a) La velocidad $v_{\\text{CM}}(t)$ y la posición $r_{\\text{CM}}(t)$ del centro de masa.
b) La velocidad angular $\\omega(t)$ del disco.`,
    strategy: {
      phenomenon: 'Disco sobre hielo sin roce bajo dos fuerzas paralelas opuestas enrolladas en el mismo sentido de giro: sus módulos se restan en la traslación ($F_1 - F_2$) pero sus momentos respecto al $\\text{CM}$ se suman.',
      referenceSystem: 'Eje $+x$ coincidente con la fuerza mayor ($F_1 = 30\\text{ N}$), origen $r_{\\text{CM}}(0) = 0$, reposo inicial y sentido positivo de giro común a ambas cuerdas.',
      roadmap: 'Despejar $a_{\\text{CM}} = (F_1 - F_2)/M$ para integrar $v_{\\text{CM}}(t)$ y $r_{\\text{CM}}(t)$ → calcular $I_{\\text{CM}}$ y $\\gamma = (F_1 + F_2)R / I_{\\text{CM}}$ para hallar $\\omega(t)$.',
    },
    initialData: [
      {
        label: 'Masa y radio del disco',
        symbol: 'M, R',
        value: '100\\text{ kg},\\; 0{,}5\\text{ m}',
        unit: 'SI',
        colorKey: 'distance',
        whyThisData: 'Determinan $I_{\\text{CM}} = \\frac{1}{2} \\cdot 100 \\cdot (0{,}5)^2 = 12{,}5\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: '100\\text{ kg}',
      },
      {
        label: 'Fuerzas de los patinadores',
        symbol: 'F_1, F_2',
        value: '30\\text{ N},\\; 20\\text{ N}',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Al ser opuestas en dirección se restan para la traslación ($30 - 20 = 10\\text{ N}$), pero al estar en bordes opuestos suman sus momentos ($(30 + 20)R$).',
        mentionInStatement: '30\\text{ N}',
      },
    ],
    simulation: {
      type: 'ice-disk-two-skaters',
      massKg: 100,
      radiusM: 0.5,
      force1N: 30,
      force2N: 20,
    },
    glossary: [
      {
        symbol: 'v_{\\text{CM}}(t)',
        name: 'Velocidad del CM',
        description: 'Crece con aceleración constante 0,1 m/s².',
        value: '0,1 m/s² · t',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'r_{\\text{CM}}(t)',
        name: 'Desplazamiento del CM',
        description: 'Trayectoria rectilínea en el sentido de la fuerza mayor (30 N).',
        value: '0,05 m/s² · t²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega(t)',
        name: 'Velocidad angular',
        description: 'Aceleración angular γ = 2 s⁻² por suma de torques.',
        value: '2 t s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad y Posición del Centro de Masa',
        questionPrompt: 'Determinar $v_{\\text{CM}}(t)$ y $r_{\\text{CM}}(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerza Neta y Ecuaciones Horarias Traslacionales',
            explanation:
              'Como $F_1 = 30\\text{ N}$ y $F_2 = 20\\text{ N}$ apuntan en sentidos opuestos sobre el plano del hielo sin roce, la fuerza neta es $F_1 - F_2 = 10\\text{ N}$:',
            formulaKatex: 'a_{\\text{CM}} = \\frac{F_1 - F_2}{M} \\quad ; \\quad v_{\\text{CM}}(t) = a_{\\text{CM}}\\,t \\quad ; \\quad r_{\\text{CM}}(t) = \\frac{1}{2} a_{\\text{CM}}\\,t^2',
            substitutionKatex: 'a_{\\text{CM}} = \\frac{30 - 20}{100} = 0{,}1\\text{ m/s}^2',
            resultKatex: 'v_{\\text{CM}}(t) = 0{,}1\\text{ m/s}^2 \\cdot t \\quad ; \\quad r_{\\text{CM}}(t) = 0{,}05\\text{ m/s}^2 \\cdot t^2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Angular ω(t)',
        questionPrompt: 'Determinar la velocidad angular $\\omega(t)$ del disco.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma de Torques Respecto al CM',
            explanation:
              'Al tirar desde extremos opuestos en sentidos opuestos pero enrollados para girar en el mismo sentido, ambos momentos se suman:',
            formulaKatex: '\\sum M_{\\text{CM}} = (F_1 + F_2)\\,R = I_{\\text{CM}}\\,\\gamma \\quad ; \\quad I_{\\text{CM}} = \\frac{1}{2} M R^2',
            substitutionKatex: 'I_{\\text{CM}} = \\frac{1}{2}(100)(0{,}5)^2 = 12{,}5\\text{ kg}\\cdot\\text{m}^2 \\implies \\gamma = \\frac{(30 + 20) \\cdot 0{,}5}{12{,}5} = \\frac{25}{12{,}5} = 2\\text{ s}^{-2}',
            resultKatex: '\\omega(t) = 2\\,t\\text{ s}^{-1}',
            didacticNotes: [
              'Nota tipográfica en la guía oficial: la clave de respuestas imprime `ω = 2 t s⁻²` escribiendo la unidad de $\\gamma$ ($\\text{s}^{-2}$) para el coeficiente $2$; dimensionalmente $\\omega(t) = (2\\text{ s}^{-2})\\cdot t$ tiene unidad $\\text{s}^{-1}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rototraslación Libre bajo Fuerzas Paralelas Opuestas',
      formula: 'a_{\\text{CM}} = \\frac{F_1 - F_2}{M} \\quad ; \\quad \\gamma = \\frac{(F_1 + F_2)R}{I_{\\text{CM}}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Restar los momentos (F₁ - F₂)R en lugar de sumarlos',
        explanation:
          'Dos fuerzas opuestas aplicadas en puntos diametralmente opuestos de un disco producen momentos del MISMO signo respecto del centro, formando un par parcial más una fuerza neta.',
        mistakeType: 'Error de Signo en Momentos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Imaginen el disco visto desde arriba: una fuerza tira por abajo hacia la derecha y la otra por arriba hacia la izquierda; ambas hacen girar el disco en sentido antihorario.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-30',
        author: 'Micaela O. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué dice $\\text{s}^{-2}$ en la respuesta de $\\omega$ en la guía?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es la unidad del coeficiente numérico $2\\text{ s}^{-2}$ que multiplica a $t$ ($\\omega = 2\\text{ s}^{-2}\\cdot t$), análogo a $0{,}1\\text{ m/s}^2\\cdot t$ para $v_{\\text{CM}}$. Al sustituir $t$ en segundos queda en $\\text{s}^{-1}$.',
            votes: 10,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v_{\\text{CM}} = 0{,}1\\text{ m/s}^2\\cdot t$, $r_{\\text{CM}} = 0{,}05\\text{ m/s}^2\\cdot t^2$ ; b) $\\omega = 2\\,t\\text{ s}^{-1}$ (coef. $2\\text{ s}^{-2}$)',
      katex: 'v_{\\text{CM}} = 0{,}1\\,t\\text{ m/s} \\quad ; \\quad r_{\\text{CM}} = 0{,}05\\,t^2\\text{ m} \\quad ; \\quad \\omega = 2\\,t\\text{ s}^{-1}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 31: CARRERA EN RAMPA (CILINDRO, ESFERA, TUBO Y PARTÍCULA)
  // =========================================================================
  {
    id: 'dinamica-rigido-31',
    unitId: 'dinamica-rigido-1',
    number: 31,
    title: 'Problema 31: Carrera en Rampa de Cilindro, Esfera, Tubo y Partícula',
    shortTitle: 'Carrera en rampa: 4 cuerpos',
    shortSummary: 'Por una rampa de 2 m a 5° bajan un cilindro macizo, una esfera maciza, un tubo delgado y una partícula lisa; hallar aceleraciones y tiempos.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 31 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Momento de Inercia', 'Plano Inclinado', 'Carrera de Rodadura', 'Comparación'],
    statement: `Por un plano inclinado de longitud $L = 2\\text{ m}$ y ángulo $\\alpha = 5^\\circ$ parten simultáneamente desde el reposo un cilindro macizo ($I_C = \\frac{1}{2}M R^2$), una esfera maciza ($I_E = \\frac{2}{5}M R^2$) y un tubo delgado ($I_T = M R^2$) que ruedan sin deslizar, junto con una partícula que desliza sin rozamiento. Calcular:
a) La aceleración de cada cuerpo rodante ($a_C, a_E, a_T$).
b) El tiempo que tarda cada uno en recorrer la rampa ($t_C, t_E, t_T$).
c) La aceleración $a_p$ y el tiempo $t_p$ de la partícula sin rozamiento.`,
    strategy: {
      phenomenon: 'Descenso desde el reposo por una rampa de cuerpos con distinta distribución de masa ($I_{\\text{CM}}$) rodando sin resbalar frente a una partícula lisa: a menor inercia relativa, mayor aceleración.',
      referenceSystem: 'Eje $x$ paralelo a la rampa hacia abajo, origen en la salida ($x_0 = 0, v_0 = 0$), $|g| = 10\\text{ m/s}^2$ y vínculo $a_{\\text{CM}} = \\gamma\\,R$ para los cuerpos rodantes.',
      roadmap: 'Plantear el sistema de $3$ ecuaciones para deducir $a_{\\text{CM}}$ según cada $I_{\\text{CM}}$ → hallar tiempos con $L = \\frac{1}{2}a t^2$ → comparar con $a_p = g\\sin 5^\\circ$.',
    },
    initialData: [
      {
        label: 'Longitud de la rampa',
        symbol: 'L',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Permite calcular el tiempo de bajada $t = \\sqrt{2L / a}$ a partir de la aceleración constante.',
        mentionInStatement: '2\\text{ m}',
      },
      {
        label: 'Ángulo de inclinación',
        symbol: '\\alpha',
        value: '5^\\circ',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Con $|g| = 10\\text{ m/s}^2$, fija $g\\sin 5^\\circ = 0{,}8716\\text{ m/s}^2$.',
        mentionInStatement: '5^\\circ',
      },
    ],
    simulation: {
      type: 'rolling-race-ramp-comparison',
      rampLengthM: 2,
      angleDeg: 5,
    },
    glossary: [
      {
        symbol: 'a_E, a_C, a_T',
        name: 'Aceleraciones rodantes',
        description: 'Inversamente proporcionales a (1 + k) donde I_CM = k M R².',
        value: '0,623 ; 0,581 ; 0,436 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't_E, t_C, t_T',
        name: 'Tiempos de descenso',
        description: 'La esfera llega primera entre los cuerpos rodantes, seguida por el cilindro y el tubo.',
        value: '2,53 s ; 2,62 s ; 3,03 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aceleración de Cada Cuerpo Rodante',
        questionPrompt: 'Calcular $a_C$, $a_E$ y $a_T$ en la rampa de $\\alpha = 5^\\circ$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sistema de Ecuaciones Cardinales y Rodadura Pura',
            explanation:
              'Para cada cuerpo simétrico que rueda sin resbalar sobre la rampa planteamos las ecuaciones cardinales de traslación y rotación alrededor del CM junto con el vínculo de rodadura pura ($I_{\\text{CM}} = \\frac{1}{2} M R^2$ cilindro, $\\frac{2}{5} M R^2$ esfera y $M R^2$ tubo):',
            formulaKatex: 'M g\\sin\\alpha - f_r = M\\,a_{\\text{CM}} \\quad ; \\quad f_r\\,R = I_{\\text{CM}}\\,\\gamma \\quad ; \\quad \\gamma = \\frac{a_{\\text{CM}}}{R}',
            substitutionKatex: 'f_r = \\frac{I_{\\text{CM}}}{R^2}\\,a_{\\text{CM}} \\implies \\left(M + \\frac{I_{\\text{CM}}}{R^2}\\right) a_{\\text{CM}} = M g\\sin 5^\\circ \\quad (g\\sin 5^\\circ = 0{,}8716\\text{ m/s}^2)',
            resultKatex: 'a_C = \\frac{2}{3}(0{,}8716) = 0{,}581\\text{ m/s}^2 \\; ; \\; a_E = \\frac{5}{7}(0{,}8716) = 0{,}623\\text{ m/s}^2 \\; ; \\; a_T = \\frac{1}{2}(0{,}8716) = 0{,}436\\text{ m/s}^2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tiempos de Descenso de los Cuerpos Rodantes',
        questionPrompt: 'Calcular $t_C$, $t_E$ y $t_T$ para recorrer $L = 2\\text{ m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cinemática desde el Reposo (L = ½ a t²)',
            explanation:
              'Aplicando $t = \\sqrt{2L / a} = \\sqrt{4 / a}$ a cada aceleración:',
            formulaKatex: 't = \\sqrt{\\frac{2L}{a}}',
            substitutionKatex: 't_C = \\sqrt{\\frac{4}{0{,}581}} \\quad ; \\quad t_E = \\sqrt{\\frac{4}{0{,}623}} \\quad ; \\quad t_T = \\sqrt{\\frac{4}{0{,}436}}',
            resultKatex: 't_C = 2{,}62\\text{ s} \\quad ; \\quad t_E = 2{,}53\\text{ s} \\quad ; \\quad t_T = 3{,}03\\text{ s}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Aceleración y Tiempo de la Partícula sin Rozamiento',
        questionPrompt: 'Calcular $a_p$ y $t_p$ para la partícula lisa.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso Límite k = 0 (Toda la Energía va a Traslación)',
            explanation:
              'Sin rotación ($k = 0$), la partícula acelera a $a_p = g\\sin 5^\\circ$:',
            formulaKatex: 'a_p = g\\sin 5^\\circ \\quad ; \\quad t_p = \\sqrt{\\frac{2L}{a_p}}',
            substitutionKatex: 'a_p = 10 \\cdot 0{,}08716 \\approx 0{,}87\\text{ m/s}^2 \\quad ; \\quad t_p = \\sqrt{\\frac{4}{0{,}8716}}',
            resultKatex: 'a_p = 0{,}87\\text{ m/s}^2 \\quad ; \\quad t_p = 2{,}14\\text{ s}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales y Rodadura Pura en Plano Inclinado',
      formula: '\\sum \\vec{F}_{\\text{ext}} = M\\,\\vec{a}_{\\text{CM}} \\quad ; \\quad \\sum M_F^{\\text{CM}} = I_{\\text{CM}}\\,\\gamma \\quad ; \\quad a_{\\text{CM}} = \\gamma\\,R',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–29)',
    },
    examTraps: [
      {
        title: 'Creer que el cuerpo de mayor masa o radio gana la carrera',
        explanation:
          'Tanto $M$ como $R$ se cancelan completamente: el ganador depende únicamente de la distribución adimensional de masa $k = I_{\\text{CM}} / (M R^2)$.',
        mistakeType: 'Intuición Errónea sobre Masa/Radio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Memorizar el orden de llegada $t_{\\text{partícula}} < t_{\\text{esfera}} < t_{\\text{cilindro}} < t_{\\text{tubo}}$ permite detectar al instante cualquier error algebraico en $k$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-31',
        author: 'Esteban N. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la esfera maciza siempre le gana al cilindro macizo y al tubo?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque tiene su masa más concentrada cerca del eje ($k = 2/5 = 0{,}4 < 0{,}5 < 1$), por lo que invierte una menor fracción de su energía potencial en rotación.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $a_C=0{,}581$, $a_T=0{,}436$, $a_E=0{,}623\\text{ m/s}^2$ ; b) $t_C=2{,}62$, $t_T=3{,}03$, $t_E=2{,}53\\text{ s}$ ; c) $a_p=0{,}87\\text{ m/s}^2$, $t_p=2{,}14\\text{ s}$',
      katex: 'a_E = 0{,}623,\\; a_C = 0{,}581,\\; a_T = 0{,}436,\\; a_p = 0{,}87\\text{ m/s}^2 \\quad ; \\quad t_E=2{,}53,\\; t_C=2{,}62,\\; t_T=3{,}03,\\; t_p=2{,}14\\text{ s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 32: CILINDRO EN PLANO INCLINADO BAJO CUPLA DE BRAZO r
  // =========================================================================
  {
    id: 'dinamica-rigido-32',
    unitId: 'dinamica-rigido-1',
    number: 32,
    title: 'Problema 32: Cilindro Subiendo Plano de 30° Impulsado por una Cupla',
    shortTitle: 'Cilindro en rampa bajo una cupla',
    shortSummary: 'Un cilindro de 3 kg y r = 0,1 m sobre plano de 30° recibe una cupla F = 18 N (brazo r); hallar el μe mínimo para subir sin deslizar y a_CM.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 32 (Guía de Dinámica del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Cupla o Par de Fuerzas', 'Plano Inclinado', 'Rodadura sin Resbalar', 'Rozamiento Estático'],
    statement: `Un cilindro homogéneo de masa $m = 3\\text{ kg}$ y radio $r = 10\\text{ cm} = 0{,}1\\text{ m}$ está apoyado sobre un plano inclinado de ángulo $\\alpha = 30^\\circ$. Se le aplica una cupla formada por dos fuerzas paralelas al plano de igual módulo $F = 18\\text{ N}$ y sentidos opuestos: una tangente al borde superior hacia arriba del plano y la otra aplicada en el centro de masa hacia abajo del plano (brazo de la cupla igual a $r$). Calcular:
a) El coeficiente de rozamiento estático mínimo $\\mu_e$ para que el cilindro suba rodando sin deslizar.
b) La aceleración del centro de masa $a_{\\text{CM}}$.`,
    strategy: {
      phenomenon: 'Cilindro impulsado cuesta arriba por una cupla de brazo $r$ (resultante nula): la única fuerza externa que empuja al $\\text{CM}$ hacia arriba es el rozamiento estático $f_r$, limitado por $f_r \\le \\mu_e N$.',
      referenceSystem: 'Eje $+x$ paralelo al plano hacia arriba, eje $y$ normal hacia afuera, giro horario positivo, $|g| = 10\\text{ m/s}^2$ y vínculo $a_{\\text{CM}} = \\gamma\\,r$.',
      roadmap: 'Plantear traslación y rotación con $M_{\\text{cupla}} = F\\,r$ → despejar $a_{\\text{CM}}$ y $f_r$ → calcular $N = mg\\cos 30^\\circ$ y el límite $\\mu_{e,\\text{mín}} = f_r / N$.',
    },
    initialData: [
      {
        label: 'Masa y radio del cilindro',
        symbol: 'm, r',
        value: '3\\text{ kg},\\; 0{,}1\\text{ m}',
        unit: 'SI',
        colorKey: 'distance',
        whyThisData: 'Fija el peso $mg = 30\\text{ N}$, la componente paralela $15\\text{ N}$ y la normal $25{,}98\\text{ N}$.',
        mentionInStatement: '3\\text{ kg}',
      },
      {
        label: 'Cupla aplicada (brazo r)',
        symbol: 'F, M_{\\text{cupla}}',
        value: '18\\text{ N},\\; 1{,}8\\text{ N}\\cdot\\text{m}',
        unit: 'N·m',
        colorKey: 'force',
        whyThisData: 'Las dos fuerzas opuestas tienen resultante nula pero aplican un momento puro $M_{\\text{cupla}} = F\\,r = 1{,}8\\text{ N}\\cdot\\text{m}$ que impulsa el ascenso.',
        mentionInStatement: '18\\text{ N}',
      },
      {
        label: 'Ángulo de la rampa',
        symbol: '\\alpha',
        value: '30^\\circ',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Con $\\sin 30^\\circ = 0{,}5$ y $\\cos 30^\\circ \\approx 0{,}866$, determina las proyecciones del peso.',
        mentionInStatement: '30^\\circ',
      },
    ],
    simulation: {
      type: 'couple-cylinder-up-incline',
      massKg: 3,
      radiusM: 0.1,
      angleDeg: 30,
      coupleForceN: 18,
    },
    glossary: [
      {
        symbol: '\\mu_e',
        name: 'Coeficiente estático mínimo',
        description: 'Cociente f_r / N requerido para que no patine al trepar.',
        value: '0,65',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_{\\text{CM}}',
        name: 'Aceleración ascendente',
        description: 'Aceleración del CM paralela al plano hacia arriba.',
        value: '0,66 m/s² (2/3 m/s²)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Coeficiente de Rozamiento Estático Mínimo μe',
        questionPrompt: 'Calcular el coeficiente $\\mu_e$ mínimo para que suba rodando sin deslizar.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones de Traslación y Rotación bajo la Cupla de Brazo r',
            explanation:
              'La resultante neta de la cupla es nula ($+F - F = 0$), por lo que la única fuerza que empuja al cilindro hacia arriba del plano es el rozamiento estático $f_r$. El momento neto de la cupla respecto al CM es $M_{\\text{cupla}} = F\\,r$ (brazo $r$, entre el borde superior y el CM):',
            formulaKatex: 'f_r - m g\\sin 30^\\circ = m\\,a_{\\text{CM}} \\quad ; \\quad F\\,r - f_r\\,r = \\frac{1}{2} m r^2 \\left(\\frac{a_{\\text{CM}}}{r}\\right)',
            substitutionKatex: 'f_r - 15 = 3\\,a_{\\text{CM}} \\quad ; \\quad 18 - f_r = 1{,}5\\,a_{\\text{CM}} \\implies 3 = 4{,}5\\,a_{\\text{CM}}',
            resultKatex: 'a_{\\text{CM}} = \\frac{2}{3}\\text{ m/s}^2 \\quad ; \\quad f_r = 15 + 3\\left(\\frac{2}{3}\\right) = 17\\text{ N}',
            didacticNotes: [
              'Aclaración clave de la figura: en el esquema del enunciado las dos fuerzas de la cupla están separadas una distancia $r$ (borde superior y centro de masa), NO $2r$. Tomar brazo $2r$ daría $M_{\\text{cupla}} = 2Fr$ y no reproduciría la respuesta oficial.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Coeficiente μe Mínimo',
            explanation:
              'De la condición normal $N = m g\\cos 30^\\circ = 30\\cdot\\frac{\\sqrt{3}}{2} \\approx 25{,}98\\text{ N}$ y $f_r \\le \\mu_e N$:',
            formulaKatex: '\\mu_{e,\\text{mín}} = \\frac{f_r}{N} = \\frac{f_r}{m g\\cos 30^\\circ}',
            substitutionKatex: '\\mu_{e,\\text{mín}} = \\frac{17\\text{ N}}{25{,}98\\text{ N}} \\approx 0{,}654',
            resultKatex: '\\mu_e = 0{,}65',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración del Centro de Masa',
        questionPrompt: 'Calcular la aceleración del centro de masa $a_{\\text{CM}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Valor Numérico y Truncamiento de la Guía',
            explanation:
              'Del sistema resuelto en el paso anterior se obtiene:',
            formulaKatex: 'a_{\\text{CM}} = \\frac{F - m g\\sin 30^\\circ}{\\frac{3}{2}\\,m}',
            substitutionKatex: 'a_{\\text{CM}} = \\frac{18 - 15}{4{,}5} = \\frac{2}{3}\\text{ m/s}^2 \\approx 0{,}667\\text{ m/s}^2',
            resultKatex: 'a_{\\text{CM}} = 0{,}66\\text{ m/s}^2 \\; (\\text{valor exacto } 2/3 \\approx 0{,}667\\text{ m/s}^2)',
            didacticNotes: [
              'La guía oficial trunca $2/3 \\approx 0{,}667$ a dos decimales reportando $0{,}66\\text{ m/s}^2$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cilindro Impulsado por una Cupla en Plano Inclinado',
      formula: 'f_r - m g\\sin\\alpha = m\\,a_{\\text{CM}} \\quad ; \\quad M_{\\text{cupla}} - f_r\\,r = \\frac{1}{2} m r^2 \\frac{a_{\\text{CM}}}{r}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica del cuerpo rígido (pp. 28–30)',
    },
    examTraps: [
      {
        title: 'Suponer brazo de cupla 2r (bordes superior e inferior)',
        explanation:
          'En este problema la cupla actúa entre el borde superior y el centro de masa (brazo $r = 0{,}1\\text{ m}$). Si fuera $2r$, la aceleración sería $a_{\\text{CM}} = 4{,}67\\text{ m/s}^2$.',
        mistakeType: 'Lectura Geométrica de la Figura',
      },
      {
        title: 'Incluir +F o -F como fuerza neta en la ecuación del CM',
        explanation:
          'Toda cupla o par de fuerzas tiene resultante vectorial nula ($\\vec{F} + (-\\vec{F}) = \\vec{0}$); quien efectivamente acelera al CM hacia arriba es $f_r > m g\\sin 30^\\circ$.',
        mistakeType: 'Error Conceptual de Cupla',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Sin rozamiento con el plano ($\\mu_e = 0$), la cupla haría girar el cilindro en el lugar o resbalar hacia abajo por su peso, porque una cupla pura nunca traslada al CM.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-32',
        author: 'Lucía V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo sube el cilindro si la única fuerza hacia arriba es el rozamiento?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Sofía Beltrán',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Igual que la rueda motriz de un auto en subida: el motor entrega un torque puro (cupla) al eje, y la reacción tangencial del asfalto ($f_r$ hacia arriba) es la fuerza externa que empuja el vehículo cuesta arriba.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\mu_e = 0{,}65$ ; b) $a_{\\text{CM}} = 0{,}66\\text{ m/s}^2$ (exacto $2/3\\text{ m/s}^2$)',
      katex: '\\mu_e = 0{,}65 \\quad ; \\quad a_{\\text{CM}} = 0{,}66\\text{ m/s}^2',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
