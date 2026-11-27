import { Exercise } from '@/types/exercise';

export const DINAMICA_RIGIDO_P1_P16: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: MASA PUNTUAL EN VARILLA SIN MASA BAJO FUERZA PERPENDICULAR
  // =========================================================================
  {
    id: 'dinamica-rigido-01',
    unitId: 'dinamica-rigido-1',
    number: 1,
    title: 'Problema 1: Masa Puntual en Varilla con Fuerza Constante',
    shortTitle: 'Varilla y masa con fuerza constante',
    shortSummary:
      'Una masa puntual en una varilla sin peso gira desde el reposo bajo una fuerza perpendicular de 1 N; hallar el tiempo hasta 5 r.p.s.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Dinámica Rotacional', 'Momento de Inercia', 'Momento Constante', 'Aceleración Angular'],
    statement: `Una partícula de masa $m = 100\\text{ g}$ se fija en el extremo de una varilla delgada de masa despreciable y longitud $L = 100\\text{ cm}$, articulada en su otro extremo $A$ en un plano horizontal $xy$. El sistema parte del reposo y se le aplica a la masa una fuerza horizontal constante de módulo $F = 1\\text{ N}$, mantenida siempre perpendicular a la varilla. ¿Cuánto tiempo transcurre hasta que el conjunto alcanza una frecuencia angular de $5\\text{ r.p.s.}$?`,
    initialData: [
      {
        label: 'Masa de la partícula',
        symbol: 'm',
        value: '100',
        unit: 'g (0,1 kg)',
        colorKey: 'force',
        whyThisData: 'Determina el momento de inercia respecto del pivote $A$: $I_A = m L^2 = 0{,}1\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: '100\\text{ g}',
      },
      {
        label: 'Longitud de la varilla',
        symbol: 'L',
        value: '100',
        unit: 'cm (1 m)',
        colorKey: 'distance',
        whyThisData: 'Actúa tanto como radio de giro de la partícula como brazo de palanca de la fuerza perpendicular $F$.',
        mentionInStatement: '100\\text{ cm}',
      },
      {
        label: 'Fuerza aplicada',
        symbol: 'F',
        value: '1',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Al mantenerse perpendicular a la varilla genera un momento motor constante $M_A = F \\cdot L = 1\\text{ N}\\cdot\\text{m}$.',
        mentionInStatement: '1\\text{ N}',
      },
      {
        label: 'Frecuencia final',
        symbol: 'f',
        value: '5',
        unit: 'r.p.s.',
        colorKey: 'time',
        whyThisData: 'Permite calcular la velocidad angular final $\\omega = 2\\pi f = 10\\pi\\text{ s}^{-1} \\approx 31{,}42\\text{ s}^{-1}$.',
        mentionInStatement: '5\\text{ r.p.s.}',
      },
    ],
    simulation: {
      type: 'point-mass-rod-torque',
      massKg: 0.1,
      lengthM: 1.0,
      forceN: 1.0,
      targetRps: 5.0,
    },
    strategy: {
      phenomenon: 'Rotación pura alrededor del eje fijo $A$ en plano horizontal; aplicamos la ecuación cardinal $\\sum M_F^A = I_A \\gamma$ (pág. 28) con $I_A = m L^2$.',
      referenceSystem: 'Plano horizontal $xy$ (el peso y la reacción en $A$ son paralelos al eje $z$ y no generan momento); giro positivo en el sentido de $\\vec{F}$.',
      roadmap: 'Calculamos $I_A = m L^2$ $\\rightarrow$ despejamos $\\gamma = F L / I_A$ $\\rightarrow$ convertimos $f$ a $\\omega_f = 2\\pi f$ y hallamos $t = \\omega_f / \\gamma$.',
    },
    glossary: [
      {
        symbol: 'I_A',
        name: 'Momento de inercia respecto de A',
        description: 'Inercia rotacional de la masa puntual a distancia $L$ del eje fijo en $A$.',
        value: '0,1 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'M_A',
        name: 'Momento de la fuerza respecto de A',
        description: 'Momento constante generado por la fuerza perpendicular $F$ aplicada en el extremo.',
        value: '1 N·m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma',
        name: 'Aceleración angular',
        description: 'Tasa de cambio de la velocidad angular obtenida de la ecuación cardinal $M_A = I_A \\cdot \\gamma$.',
        value: '10 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't',
        name: 'Tiempo hasta 5 r.p.s.',
        description: 'Intervalo necesario para alcanzar ω = 10π s⁻¹ desde el reposo.',
        value: '3,14 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Ecuación Dinámica de Rotación y Tiempo de Aceleración',
        questionPrompt: 'Determinar el tiempo $t$ que tarda la varilla en alcanzar $5\\text{ r.p.s.}$ desde el reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión al SI y Cálculo del Momento de Inercia',
            explanation:
              'Pasamos la masa y la longitud al Sistema Internacional ($m = 0{,}1\\text{ kg}$, $L = 1{,}0\\text{ m}$). Como la varilla tiene masa despreciable, solo contribuye la partícula:',
            formulaKatex: 'I_A = m L^2',
            substitutionKatex: 'I_A = 0{,}1\\text{ kg} \\cdot (1{,}0\\text{ m})^2',
            resultKatex: 'I_A = 0{,}1\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Momento Constante y Aceleración Angular',
            explanation:
              'La fuerza $\\vec{F}$ es siempre perpendicular al vector posición $\\vec{r}$ respecto de $A$, por lo que $\\sin 90^\\circ = 1$. Aplicamos $\\sum M_F^A = I_A \\gamma$:',
            formulaKatex: 'M_A = F \\cdot L = I_A \\cdot \\gamma \\implies \\gamma = \\frac{F \\cdot L}{I_A}',
            substitutionKatex: '\\gamma = \\frac{1\\text{ N} \\cdot 1{,}0\\text{ m}}{0{,}1\\text{ kg}\\cdot\\text{m}^2}',
            resultKatex: '\\gamma = 10\\text{ s}^{-2}',
            didacticNotes: [
              'Como la fuerza mantiene dirección tangencial constante, la aceleración angular $\\gamma$ es uniforme (MCUV).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Velocidad Angular Objetivo y Tiempo',
            explanation:
              'Convertimos $f = 5\\text{ r.p.s.}$ a velocidad angular ($\\omega_f = 2\\pi f$) y despejamos $t$ de $\\omega_f = \\omega_0 + \\gamma t$ con $\\omega_0 = 0$:',
            formulaKatex: '\\omega_f = 2\\pi f \\quad ; \\quad t = \\frac{\\omega_f}{\\gamma}',
            substitutionKatex: '\\omega_f = 2\\pi \\cdot 5\\text{ s}^{-1} = 10\\pi\\text{ s}^{-1} \\implies t = \\frac{10\\pi\\text{ s}^{-1}}{10\\text{ s}^{-2}} = \\pi\\text{ s}',
            resultKatex: 't \\approx 3{,}14\\text{ s}',
            keyTakeaway: 'El movimiento en plano horizontal evita que el peso ejerza momento alrededor del eje vertical en A.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuación Cardinal de Rotación alrededor de un Eje Fijo',
      formula: '\\sum M_F^{\\text{eje}} = I_{\\text{eje}} \\cdot \\gamma \\quad ; \\quad \\omega(t) = \\omega_0 + \\gamma t',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica de rotación alrededor de un eje fijo (p. 28)',
    },
    examTraps: [
      {
        title: 'Olvidar convertir gramos y centímetros al SI',
        explanation:
          'Si se usa $m = 100$ y $L = 100$ sin pasar a $\\text{kg}$ y $\\text{m}$, $I_A$ resulta incoherente con $F = 1\\text{ N}$ y arroja un tiempo erróneo por varios órdenes de magnitud.',
        mistakeType: 'Error de Unidades SI',
      },
      {
        title: 'Confundir frecuencia f (r.p.s.) con velocidad angular ω',
        explanation:
          'Sustituir $\\omega_f = 5\\text{ s}^{-1}$ omite el factor $2\\pi$ y da $t = 0{,}5\\text{ s}$ en lugar de $\\pi \\approx 3{,}14\\text{ s}$.',
        mistakeType: 'Conversión f vs ω',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Como el movimiento ocurre en el plano horizontal $xy$, el eje de rotación en $A$ es vertical; por eso ni el peso ni la reacción normal vertical producen momento respecto del eje.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-01',
        author: 'Lucía P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué no aparece el peso $mg$ en la sumatoria de momentos?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque la varilla gira en el plano horizontal $xy$. Tanto el peso como la reacción vertical del pivote son paralelos al eje de giro (eje $z$), por lo que su proyección de momento sobre ese eje es nula.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$t = 3{,}14\\text{ s}$',
      katex: 't = 3{,}14\\text{ s}',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 2: CRUZ RÍGIDA CON 4 MASAS RESPECTO DE EJES AB Y CD
  // =========================================================================
  {
    id: 'dinamica-rigido-02',
    unitId: 'dinamica-rigido-1',
    number: 2,
    title: 'Problema 2: Momento de Inercia de una Cruz Rígida',
    shortTitle: 'Inercia de una cruz rígida de masas',
    shortSummary:
      'Cuatro masas en una cruz de brazos iguales giran respecto de un eje vertical y otro inclinado 37°; hallar I y radio de giro.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Momento de Inercia', 'Radio de Giro', 'Sistema Discreto', 'Trigonometría UTN'],
    statement: `Cuatro masas puntuales $m_1 = m$ (arriba), $m_2 = 2m$ (derecha), $m_3 = 3m$ (abajo) y $m_4 = 4m$ (izquierda) están unidas rígidamente mediante varillas de masa despreciable formando una cruz simétrica de brazos de longitud $a$ desde el centro. Calcular el momento de inercia y el radio de giro del sistema respecto de:
a) El eje vertical $AB$ que pasa por $m_1$ y $m_3$.
b) El eje $CD$ contenido en el plano de la cruz que pasa por el centro formando un ángulo de $37^\\circ$ con $AB$.`,
    initialData: [
      {
        label: 'Masas en la cruz',
        symbol: 'm_1..m_4',
        value: 'm, 2m, 3m, 4m',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'La masa total del sistema es M = m + 2m + 3m + 4m = 10m para calcular el radio de giro ρ = √(I/M).',
        mentionInStatement: 'm_1 = m',
      },
      {
        label: 'Longitud de cada brazo',
        symbol: 'a',
        value: 'a',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Cada varilla mide 2a de extremo a extremo, por lo que cada partícula dista a del centro.',
        mentionInStatement: 'longitud $a$',
      },
      {
        label: 'Inclinación del eje CD',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'En UTN FRBA se adopta la terna 3-4-5: sen 37° = 0,6 y cos 37° = 0,8.',
        mentionInStatement: '37^\\circ',
      },
    ],
    simulation: {
      type: 'rigid-cross-inertia',
      armLengthM: 1.0,
      baseMassKg: 1.0,
      angleDeg: 37,
    },
    strategy: {
      phenomenon: 'Sistema rígido discreto de masas puntuales; aplicamos la definición aditiva $I = \\sum m_i d_i^2$ (pág. 28) y la definición de guía del radio de giro $\\rho = \\sqrt{I/M}$.',
      referenceSystem: 'Eje vertical $AB$ pasando por $m_1, m_3$; eje $CD$ coplanar inclinado $37^\\circ$ respecto de $AB$ usando la terna $3$-$4$-$5$ ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$).',
      roadmap: 'Calculamos $I_{AB}$ y $\\rho_{AB}$ con $M = 10m$ $\\rightarrow$ proyectamos las distancias normales al eje $CD$ $\\rightarrow$ hallamos $I_{CD}$ y $\\rho_{CD}$.',
    },
    glossary: [
      {
        symbol: 'I_{AB}',
        name: 'Momento de inercia respecto de AB',
        description: 'Solo contribuyen $m_2$ y $m_4$ porque $m_1$ y $m_3$ están sobre el propio eje $AB$.',
        value: '6 m a²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_{AB}',
        name: 'Radio de giro respecto de AB',
        description: 'Distancia equivalente $\\rho = \\sqrt{I_{AB} / 10m}$ a la que concentrar toda la masa.',
        value: '0,775 a',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_{CD}',
        name: 'Momento de inercia respecto de CD',
        description: 'Todas las masas contribuyen según su distancia perpendicular al eje inclinado 37°.',
        value: '5,28 m a²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_{CD}',
        name: 'Radio de giro respecto de CD',
        description: 'Radio de giro equivalente √(5,28 m a² / 10m) = √0,528 a.',
        value: '0,727 a',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento de Inercia y Radio de Giro respecto del Eje Vertical AB',
        questionPrompt: 'Calcular $I_{AB}$ y $\\rho_{AB}$ respecto del eje vertical que pasa por $m_1$ y $m_3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Distancias Perpendiculares al Eje AB',
            explanation:
              'Las masas $m_1$ y $m_3$ yacen sobre el eje $AB$ ($d_1 = d_3 = 0$), mientras que $m_2$ y $m_4$ están a distancia perpendicular $a$:',
            formulaKatex: 'I_{AB} = \\sum_{i=1}^{4} m_i d_i^2',
            substitutionKatex: 'I_{AB} = m(0)^2 + 2m(a)^2 + 3m(0)^2 + 4m(a)^2',
            resultKatex: 'I_{AB} = 6\\,m a^2',
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro Respecto de AB',
            explanation:
              'La masa total del conjunto es $M = m + 2m + 3m + 4m = 10m$. Aplicamos la definición canónica de radio de giro:',
            formulaKatex: '\\rho_{AB} = \\sqrt{\\frac{I_{AB}}{M}}',
            substitutionKatex: '\\rho_{AB} = \\sqrt{\\frac{6\\,m a^2}{10m}} = \\sqrt{0{,}6}\\,a',
            resultKatex: '\\rho_{AB} \\approx 0{,}775\\,a',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Momento de Inercia y Radio de Giro respecto del Eje Inclinado CD',
        questionPrompt: 'Calcular $I_{CD}$ y $\\rho_{CD}$ para el eje $CD$ inclinado $37^\\circ$ respecto de $AB$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Distancias Perpendiculares al Eje CD (Terna 3-4-5)',
            explanation:
              'El eje $CD$ forma $37^\\circ$ con la vertical ($AB$) y $53^\\circ$ con la horizontal. Así, $m_1$ y $m_3$ distan $a\\sin 37^\\circ = 0{,}6a$, mientras que $m_2$ y $m_4$ distan $a\\cos 37^\\circ = 0{,}8a$:',
            formulaKatex: 'I_{CD} = (m_1 + m_3)(a\\sin 37^\\circ)^2 + (m_2 + m_4)(a\\cos 37^\\circ)^2',
            substitutionKatex: 'I_{CD} = (m + 3m)(0{,}6\\,a)^2 + (2m + 4m)(0{,}8\\,a)^2 = 4m(0{,}36\\,a^2) + 6m(0{,}64\\,a^2)',
            resultKatex: 'I_{CD} = 1{,}44\\,m a^2 + 3{,}84\\,m a^2 = 5{,}28\\,m a^2',
            didacticNotes: [
              'Con la terna exacta UTN ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$) se reproduce exactamente $5{,}28\\,m a^2$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro Respecto de CD',
            explanation: 'Dividimos nuevamente por la masa total $M = 10m$ y extraemos la raíz cuadrada:',
            formulaKatex: '\\rho_{CD} = \\sqrt{\\frac{I_{CD}}{M}}',
            substitutionKatex: '\\rho_{CD} = \\sqrt{\\frac{5{,}28\\,m a^2}{10m}} = \\sqrt{0{,}528}\\,a',
            resultKatex: '\\rho_{CD} \\approx 0{,}727\\,a',
            didacticNotes: [
              'El radio de giro ρ = √(I/M) es una definición evaluada en la guía que no figura recuadrada en el Resumen oficial (donde sí constan I = ∑ mᵢ dᵢ² y Steiner en págs. 28–29).',
            ],
            keyTakeaway: 'El momento de inercia depende siempre del eje elegido, aunque el cuerpo rígido sea el mismo.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento de Inercia Discreto (Resumen) y Radio de Giro (Guía)',
      formula: 'I = \\sum_i m_i d_i^2 \\quad ; \\quad \\rho = \\sqrt{\\frac{I}{M}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Momento de inercia (p. 28; ρ = √(I/M) es definición de guía no recuadrada en el Resumen)',
    },
    examTraps: [
      {
        title: 'Invertir seno y coseno al proyectar las distancias sobre el eje CD',
        explanation:
          'El ángulo de $37^\\circ$ se mide respecto del eje vertical $AB$. Por ello las masas sobre el eje vertical ($m_1, m_3$) quedan a distancia $a\\sin 37^\\circ$ y las horizontales ($m_2, m_4$) a $a\\cos 37^\\circ$.',
        mistakeType: 'Error Geométrico de Proyección',
      },
      {
        title: 'Dividir por m en lugar de 10m al calcular el radio de giro',
        explanation:
          'El radio de giro se define con la masa total $M = \\sum m_i = 10m$, nunca con una masa unitaria.',
        mistakeType: 'Definición de Radio de Giro',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Para hallar la distancia perpendicular de cada partícula a un eje inclinado, tracen siempre el segmento normal al eje desde la partícula y verifiquen que la suma de cuadrados de ambos catetos dé $a^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-02',
        author: 'Tomás V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué da 5,28 exacto y no 5,277?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En la cátedra se adopta la terna 3-4-5 para ángulos notables: $\\sin 37^\\circ = 0{,}6$ y $\\cos 37^\\circ = 0{,}8$, lo que arroja $5{,}28\\,m a^2$ exacto.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $I_{AB} = 6\\,m a^2$, $\\rho_{AB} = 0{,}775\\,a$ ; b) $I_{CD} = 5{,}28\\,m a^2$, $\\rho_{CD} = 0{,}727\\,a$',
      katex: 'a)\\ I_{AB} = 6\\,m a^2,\\ \\rho_{AB} = 0{,}775\\,a \\quad ; \\quad b)\\ I_{CD} = 5{,}28\\,m a^2,\\ \\rho_{CD} = 0{,}727\\,a',
    },
    examFrequency: '65% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 3: CUATRO MASAS EN LOS VÉRTICES DE UN CUADRADO DE LADO b
  // =========================================================================
  {
    id: 'dinamica-rigido-03',
    unitId: 'dinamica-rigido-1',
    number: 3,
    title: 'Problema 3: Cuatro Masas en los Vértices de un Cuadrado',
    shortTitle: 'Cuatro masas en vértices de cuadrado',
    shortSummary:
      'Cuatro masas iguales en los vértices de un cuadrado de lado b; calcular el momento de inercia central y el radio de giro en un lado.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Momento de Inercia', 'Radio de Giro', 'Cuadrado de Masas', 'Cuerpo Rígido'],
    statement: `Cuatro masas iguales $m$ están dispuestas en los vértices de un cuadrado rígido sin masa de lado $b$: $m_1$ (superior izquierda), $m_2$ (superior derecha), $m_3$ (inferior izquierda) y $m_4$ (inferior derecha). Determinar:
a) El momento de inercia $I_C$ y el radio de giro $\\rho_C$ respecto de un eje perpendicular al plano del cuadrado que pasa por su centro geométrico $C$.
b) El momento de inercia y el radio de giro $\\rho_{AB}$ respecto del eje $AB$ contenido en el plano que pasa por los vértices $m_2$ y $m_4$.`,
    initialData: [
      {
        label: 'Masas en los vértices',
        symbol: 'm',
        value: '4 \\times m',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Las cuatro masas son idénticas, dando una masa total M = 4m.',
        mentionInStatement: 'masas iguales $m$',
      },
      {
        label: 'Lado del cuadrado',
        symbol: 'b',
        value: 'b',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Determina tanto la semidiagonal b/√2 hacia el centro C como la distancia perpendicular b al lado AB.',
        mentionInStatement: 'lado $b$',
      },
    ],
    simulation: {
      type: 'square-masses-inertia',
      sideLengthM: 1.0,
      massKg: 1.0,
    },
    strategy: {
      phenomenon: 'Sistema plano de cuatro masas iguales; aplicamos $I = \\sum m_i d_i^2$ (pág. 28) respecto de un eje perpendicular central y de un lado del cuadrado, junto con $\\rho = \\sqrt{I/M}$ de la guía.',
      referenceSystem: 'Centro $C$ en el cruce de diagonales ($r = b/\\sqrt{2}$); el eje $AB$ coincide con el lado vertical derecho que pasa por $m_2$ y $m_4$.',
      roadmap: 'Sumamos las cuatro contribuciones en $C$ para $I_C$ y $\\rho_C$ $\\rightarrow$ anulamos las distancias de $m_2, m_4$ sobre $AB$ $\\rightarrow$ hallamos $I_{AB}$ y $\\rho_{AB}$.',
    },
    glossary: [
      {
        symbol: 'I_C',
        name: 'Momento de inercia central',
        description: 'Inercia respecto al eje perpendicular al plano que pasa por el cruce de diagonales $C$.',
        value: '2 m b²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_C',
        name: 'Radio de giro central',
        description: 'Igual a la semidiagonal $b/\\sqrt{2}$ porque todas las masas equidistan de $C$.',
        value: '0,707 b',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_{AB}',
        name: 'Momento de inercia respecto del lado AB',
        description: 'Solo aportan $m_1$ y $m_3$ a distancia $b$ del lado derecho $m_2$-$m_4$.',
        value: '2 m b²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_{AB}',
        name: 'Radio de giro respecto de AB',
        description: 'Coincide numéricamente con $\\rho_C$ al resultar $I_{AB} = 2\\,m b^2$.',
        value: '0,707 b',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento de Inercia y Radio de Giro Central',
        questionPrompt: 'Calcular $I_C$ y $\\rho_C$ respecto del eje perpendicular al cuadrado por el centro $C$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Distancia de Cada Masa al Centro C',
            explanation:
              'La diagonal del cuadrado mide $b\\sqrt{2}$, de modo que la distancia de cada vértice al centro $C$ es $r = b/\\sqrt{2}$. Sumando las cuatro contribuciones iguales:',
            formulaKatex: 'I_C = 4 \\cdot m \\left(\\frac{b}{\\sqrt{2}}\\right)^2',
            substitutionKatex: 'I_C = 4 \\cdot m \\cdot \\frac{b^2}{2}',
            resultKatex: 'I_C = 2\\,m b^2',
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro Central',
            explanation: 'Con $M = 4m$, el radio de giro coincide directamente con la semidiagonal:',
            formulaKatex: '\\rho_C = \\sqrt{\\frac{I_C}{4m}}',
            substitutionKatex: '\\rho_C = \\sqrt{\\frac{2\\,m b^2}{4m}} = \\frac{\\sqrt{2}}{2}\\,b',
            resultKatex: '\\rho_C \\approx 0{,}707\\,b',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Momento de Inercia y Radio de Giro respecto del Lado AB',
        questionPrompt: 'Hallar $I_{AB}$ y $\\rho_{AB}$ respecto del eje $AB$ que pasa por $m_2$ y $m_4$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo Directo Respecto del Lado m₂-m₄',
            explanation:
              'El eje $AB$ coincide con el lado derecho del cuadrado ($m_2$ arriba a la derecha y $m_4$ abajo a la derecha), por lo que $d_2 = d_4 = 0$. Las masas $m_1$ y $m_3$ del lado izquierdo distan $b$ del eje $AB$:',
            formulaKatex: 'I_{AB} = m_1 b^2 + m_3 b^2 + m_2(0)^2 + m_4(0)^2',
            substitutionKatex: 'I_{AB} = m b^2 + m b^2',
            resultKatex: 'I_{AB} = 2\\,m b^2',
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro Respecto de AB',
            explanation: 'Dividiendo por la masa total $M = 4m$:',
            formulaKatex: '\\rho_{AB} = \\sqrt{\\frac{I_{AB}}{4m}} = \\sqrt{\\frac{2\\,m b^2}{4m}}',
            substitutionKatex: '\\rho_{AB} = \\frac{\\sqrt{2}}{2}\\,b',
            resultKatex: '\\rho_{AB} \\approx 0{,}707\\,b',
            didacticNotes: [
              'Nota de edición de la guía oficial: la clave impresa solo muestra el rótulo «a) $I_{CC} = 2\\,mb^2$ ; $\\rho = 0{,}707\\,b$» omitiendo imprimir la letra «b)», ya que ambos incisos producen el mismo momento de inercia ($2\\,mb^2$) y el mismo radio de giro ($0{,}707\\,b$).',
              'El radio de giro $\\rho = \\sqrt{I/M}$ es una definición evaluada en la guía que no aparece recuadrada en el Resumen oficial (págs. 28–29).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento de Inercia de Partículas (Resumen) y Radio de Giro (Guía)',
      formula: 'I = \\sum_i m_i r_i^2 \\quad ; \\quad \\rho = \\sqrt{\\frac{I}{M}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Momento de inercia (p. 28; ρ = √(I/M) es definición de guía no recuadrada en el Resumen)',
    },
    examTraps: [
      {
        title: 'Confundir el lado m₂-m₄ con una diagonal del cuadrado',
        explanation:
          'Si $m_2$ es el vértice superior derecho y $m_4$ el inferior derecho, el eje $AB$ es un lado vertical del cuadrado (distancia $b$ a $m_1$ y $m_3$), no la diagonal.',
        mistakeType: 'Lectura de Figura',
      },
      {
        title: 'Olvidar que la masa total es 4m al obtener el radio de giro',
        explanation:
          'Dividir $I = 2mb^2$ por $m$ en vez de $4m$ da $\\sqrt{2}\\,b$ en lugar de $0{,}707\\,b$.',
        mistakeType: 'Error de Masa Total',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Observen cómo la simetría y el teorema de los ejes perpendiculares permiten verificar rápidamente: un eje por $C$ paralelo a los lados tiene $I_x = I_y = 4m(b/2)^2 = mb^2$, y $I_C = I_x + I_y = 2mb^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-03',
        author: 'Nicolás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué en las respuestas de la guía no figura el inciso b) separado?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es una omisión tipográfica menor de la guía: como tanto $I_C$ como $I_{AB}$ valen $2mb^2$ y ambos radios de giro valen $0{,}707\\,b$, la clave imprimió un único renglón bajo «a)».',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $I_C = 2\\,m b^2$, $\\rho_C = 0{,}707\\,b$ ; b) $I_{AB} = 2\\,m b^2$, $\\rho_{AB} = 0{,}707\\,b$',
      katex: 'a)\\ I_C = 2\\,m b^2,\\ \\rho_C = 0{,}707\\,b \\quad ; \\quad b)\\ I_{AB} = 2\\,m b^2,\\ \\rho_{AB} = 0{,}707\\,b',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 4: VARILLA DELGADA HOMOGÉNEA Y TEOREMA DE STEINER
  // =========================================================================
  {
    id: 'dinamica-rigido-04',
    unitId: 'dinamica-rigido-1',
    number: 4,
    title: 'Problema 4: Varilla Delgada y Teorema de Steiner',
    shortTitle: 'Varilla delgada y teorema de Steiner',
    shortSummary:
      'Varilla delgada homogénea de longitud l; hallar momento de inercia y radio de giro baricéntricos, por el extremo y verificar con Steiner.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Cuerpo Continuo', 'Varilla Delgada', 'Teorema de Steiner', 'Radio de Giro'],
    statement: `Considérese una varilla delgada homogénea de masa $m$ y longitud $l$.
a) Calcular su momento de inercia $I_G$ y su radio de giro $\\rho_G$ respecto de un eje perpendicular a la varilla que pasa por su centro de masa $G$.
b) Calcular el momento de inercia $I$ y el radio de giro $\\rho$ respecto de un eje paralelo al anterior que pasa por uno de sus extremos.
c) Verificar el resultado del inciso b) aplicando el teorema de los ejes paralelos (Steiner).`,
    initialData: [
      {
        label: 'Masa de la varilla',
        symbol: 'm',
        value: 'm',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Distribuida uniformemente con densidad lineal λ = m / l.',
        mentionInStatement: 'masa $m$',
      },
      {
        label: 'Longitud total',
        symbol: 'l',
        value: 'l',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Determina los límites de integración (-l/2 a +l/2 en G; 0 a l en el extremo) y el desplazamiento d = l/2 para Steiner.',
        mentionInStatement: 'longitud $l$',
      },
    ],
    simulation: {
      type: 'thin-rod-steiner',
      lengthM: 1.0,
      massKg: 1.0,
    },
    strategy: {
      phenomenon: 'Cuerpo rígido continuo unidimensional; integramos $I_G = \\int x^2\\,dm$ (pág. 28) y trasladamos al eje por el extremo mediante Steiner $I = I_{\\text{CM}} + m d^2$ (pág. 29).',
      referenceSystem: 'Varilla sobre el eje $x$ con origen en $G$ (de $-l/2$ a $+l/2$) para $I_G$, y en un extremo (de $0$ a $l$) para el inciso b; distancia entre ejes paralelos $d = l/2$.',
      roadmap: 'Integramos $I_G = m l^2 / 12$ y $\\rho_G$ $\\rightarrow$ integramos por el extremo ($m l^2 / 3$) $\\rightarrow$ verificamos mediante Steiner con $d = l/2$.',
    },
    glossary: [
      {
        symbol: 'I_G',
        name: 'Momento de inercia baricéntrico',
        description: 'Mínimo momento de inercia posible entre todos los ejes perpendiculares paralelos.',
        value: 'ml² / 12',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_G',
        name: 'Radio de giro baricéntrico',
        description: 'Valor exacto l/√12 ≈ 0,2887 l (redondeado a 0,29 l en la guía).',
        value: '0,29 l',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_{\\text{ext}}',
        name: 'Momento de inercia por un extremo',
        description: 'Obtenido integrando de 0 a l o aplicando Steiner con d = l/2.',
        value: 'ml² / 3',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_{\\text{ext}}',
        name: 'Radio de giro por un extremo',
        description: 'Valor exacto l/√3 ≈ 0,5774 l (redondeado a 0,58 l en la guía).',
        value: '0,58 l',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento de Inercia y Radio de Giro Baricéntricos',
        questionPrompt: 'Hallar $I_G$ y $\\rho_G$ respecto del eje perpendicular a la varilla que pasa por $G$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integración de Elementos Diferenciales dm = (m/l) dx',
            explanation:
              'Ubicando el origen en el centro de masa $G$, la varilla se extiende de $x = -l/2$ a $x = +l/2$ con densidad lineal uniforme $\\lambda = m/l$:',
            formulaKatex: 'I_G = \\int_{-l/2}^{l/2} x^2\\,dm = \\frac{m}{l} \\int_{-l/2}^{l/2} x^2\\,dx',
            substitutionKatex: 'I_G = \\frac{m}{l} \\left[\\frac{x^3}{3}\\right]_{-l/2}^{l/2} = \\frac{m}{3l} \\left(\\frac{l^3}{8} + \\frac{l^3}{8}\\right)',
            resultKatex: 'I_G = \\frac{m l^2}{12}',
            didacticNotes: [
              'Nota de canon: el resumen impreso contiene una errata tipográfica «$ML^2/2$» en la tabla de varilla; tanto este Problema 4 como los problemas avanzados (P47, P59) utilizan el valor físico exacto $I_G = ml^2/12$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro Respecto de G',
            explanation: 'Aplicando $\\rho_G = \\sqrt{I_G / m}$:',
            formulaKatex: '\\rho_G = \\sqrt{\\frac{m l^2 / 12}{m}} = \\frac{l}{\\sqrt{12}}',
            substitutionKatex: '\\rho_G \\approx 0{,}2887\\,l',
            resultKatex: '\\rho_G \\approx 0{,}29\\,l',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Momento de Inercia y Radio de Giro por un Extremo',
        questionPrompt: 'Hallar $I$ y $\\rho$ respecto de un eje perpendicular que pasa por un extremo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integración desde el Extremo (0 a l)',
            explanation: 'Colocando el eje en $x = 0$, la varilla abarca el intervalo $[0, l]$:',
            formulaKatex: 'I = \\frac{m}{l} \\int_{0}^{l} x^2\\,dx = \\frac{m}{l}\\left[\\frac{x^3}{3}\\right]_0^l',
            substitutionKatex: 'I = \\frac{m}{l} \\cdot \\frac{l^3}{3}',
            resultKatex: 'I = \\frac{m l^2}{3}',
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro por el Extremo',
            explanation: 'Calculamos $\\rho = \\sqrt{I/m}$:',
            formulaKatex: '\\rho = \\sqrt{\\frac{m l^2 / 3}{m}} = \\frac{l}{\\sqrt{3}}',
            substitutionKatex: '\\rho \\approx 0{,}5774\\,l',
            resultKatex: '\\rho \\approx 0{,}58\\,l',
            didacticNotes: [
              'El radio de giro ρ = √(I/M) es una definición evaluada en la guía no recuadrada en el Resumen oficial (págs. 28–29).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Verificación mediante el Teorema de Steiner',
        questionPrompt: 'Verificar $I = m l^2/3$ aplicando el teorema de los ejes paralelos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de $I = I_G + m d^2$',
            explanation:
              'La distancia entre el centro de masa $G$ y el extremo de la varilla es $d = l/2$, y ambos ejes son paralelos entre sí:',
            formulaKatex: 'I = I_G + m d^2',
            substitutionKatex: 'I = \\frac{m l^2}{12} + m \\left(\\frac{l}{2}\\right)^2 = \\frac{m l^2}{12} + \\frac{m l^2}{4} = \\frac{1 + 3}{12} m l^2',
            resultKatex: 'I = \\frac{m l^2}{3}',
            keyTakeaway: 'Steiner solo puede trasladar momentos de inercia desde el eje baricéntrico hacia un eje paralelo (nunca entre dos ejes no baricéntricos directamente).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento de Inercia de Varilla y Teorema de Steiner',
      formula: 'I_G = \\frac{1}{12} m l^2 \\quad ; \\quad I_{\\text{eje}} = I_{\\text{CM}} + m d^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Teorema de Steiner y tablas de inercia (pp. 28–29; ρ = √(I/M) es definición de guía no recuadrada)',
    },
    examTraps: [
      {
        title: 'Aplicar Steiner entre dos ejes donde ninguno pasa por el CM',
        explanation:
          'La fórmula $I_2 = I_1 + md^2$ es falsa si ni el eje 1 ni el eje 2 pasan por el centro de masa $G$. Siempre se debe pasar primero por $I_G$.',
        mistakeType: 'Error Conceptual (Steiner)',
      },
      {
        title: 'Arrastrar la errata impresa ml²/2 en lugar de ml²/12',
        explanation:
          'En algunas copias del resumen figura $ML^2/2$ por error de imprenta para la varilla; el valor correcto obtenido por integración y usado en toda la guía es $ml^2/12$.',
        mistakeType: 'Errata de Tabla',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Memoricen $I_G = \\frac{1}{12}ml^2$ y $I_{\\text{ext}} = \\frac{1}{3}ml^2$, pero sepan deducir ambos en dos líneas tanto por integral como por Steiner.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-04',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿En el parcial se redondea el radio de giro a 0,29 l o se deja l/√12?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Dejar la expresión exacta $l/\\sqrt{12}$ y su aproximación decimal $0{,}29\\,l$ es la práctica recomendada.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $I_G = ml^2/12$, $\\rho_G = 0{,}29\\,l$ ; b-c) $I = ml^2/3$, $\\rho = 0{,}58\\,l$',
      katex: 'a)\\ I_G = \\frac{m l^2}{12},\\ \\rho_G = 0{,}29\\,l \\quad ; \\quad b,c)\\ I = \\frac{m l^2}{3},\\ \\rho = 0{,}58\\,l',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 5: CILINDRO RECTO MACIZO RESPECTO DE EJE DE SIMETRÍA Y GENERATRIZ
  // =========================================================================
  {
    id: 'dinamica-rigido-05',
    unitId: 'dinamica-rigido-1',
    number: 5,
    title: 'Problema 5: Cilindro Macizo en Eje Central y Generatriz',
    shortTitle: 'Cilindro macizo: ejes AB y generatriz',
    shortSummary:
      'Cilindro macizo de masa M y radio R; hallar momento de inercia y radio de giro respecto del eje de simetría y una generatriz lateral.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Cilindro Macizo', 'Momento de Inercia', 'Teorema de Steiner', 'Radio de Giro'],
    statement: `Dado un cilindro recto circular macizo homogéneo de masa $M$, radio $R$ y altura $h$, determinar el momento de inercia y el radio de giro respecto de:
a) Su eje longitudinal de simetría $AB$ (que pasa por el centro de masa $G$).
b) Un eje $CD$ paralelo al anterior situado sobre una generatriz de la superficie lateral.`,
    initialData: [
      {
        label: 'Masa del cilindro',
        symbol: 'M',
        value: 'M',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Distribuida uniformemente en el volumen V = π R² h.',
        mentionInStatement: 'masa $M$',
      },
      {
        label: 'Radio de la base',
        symbol: 'R',
        value: 'R',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Define tanto $I_G = \\frac{1}{2} M R^2$ como la distancia $d = R$ hasta la generatriz $CD$.',
        mentionInStatement: 'radio $R$',
      },
      {
        label: 'Altura del cilindro',
        symbol: 'h',
        value: 'h',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Al ser un eje paralelo a las generatrices, todos los puntos de cada cáscara cilíndrica equidistan del eje y $h$ se cancela.',
        mentionInStatement: 'altura $h$',
      },
    ],
    simulation: {
      type: 'solid-cylinder-axes',
      massKg: 10,
      radiusM: 0.2,
      heightM: 0.6,
    },
    strategy: {
      phenomenon: 'Cilindro macizo homogéneo; usamos la inercia axial de tabla $I_{\\text{CM}} = \\frac{1}{2} M R^2$ y el teorema de Steiner $I_{CD} = I_{\\text{CM}} + M d^2$ (pág. 29) hacia una generatriz.',
      referenceSystem: 'Eje $AB$ coincidente con el eje de simetría longitudinal; eje $CD$ paralelo sobre la superficie lateral a distancia $d = R$ (independiente de la altura $h$).',
      roadmap: 'Obtenemos $I_G = \\frac{1}{2} M R^2$ y $\\rho_{AB}$ $\\rightarrow$ aplicamos Steiner con $d = R$ para $I_{CD} = \\frac{3}{2} M R^2$ $\\rightarrow$ calculamos $\\rho_{CD}$.',
    },
    glossary: [
      {
        symbol: 'I_G',
        name: 'Inercia respecto del eje de simetría AB',
        description: 'Momento de inercia canónico de un cilindro macizo o disco respecto de su eje central.',
        value: '½ M R²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_{AB}',
        name: 'Radio de giro respecto de AB',
        description: 'Igual a R/√2 ≈ 0,707 R.',
        value: '0,707 R',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_{CD}',
        name: 'Inercia respecto de la generatriz CD',
        description: 'Traslación por Steiner con d = R: ½ M R² + M R² = 3/2 M R².',
        value: '3/2 M R²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\rho_{CD}',
        name: 'Radio de giro respecto de CD',
        description: 'Igual a √(1,5) R ≈ 1,2247 R.',
        value: '1,2247 R',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Eje de Simetría AB',
        questionPrompt: 'Determinar $I_G$ y $\\rho_{AB}$ respecto del eje de simetría $AB$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integración por Cáscaras Cilíndricas',
            explanation:
              'Dividiendo el cilindro en cáscaras concéntricas de radio $r$, espesor $dr$ y masa $dm = \\rho_m (2\\pi r h\\,dr)$ con $M = \\rho_m \\pi R^2 h$, se tiene $dm = \\frac{2M}{R^2} r\\,dr$:',
            formulaKatex: 'I_G = \\int_0^R r^2\\,dm = \\frac{2M}{R^2} \\int_0^R r^3\\,dr',
            substitutionKatex: 'I_G = \\frac{2M}{R^2} \\cdot \\frac{R^4}{4}',
            resultKatex: 'I_G = \\frac{1}{2} M R^2',
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro respecto de AB',
            explanation: 'Calculamos $\\rho_{AB} = \\sqrt{I_G / M}$:',
            formulaKatex: '\\rho_{AB} = \\sqrt{\\frac{\\frac{1}{2} M R^2}{M}} = \\frac{R}{\\sqrt{2}}',
            substitutionKatex: '\\rho_{AB} \\approx 0{,}7071\\,R',
            resultKatex: '\\rho_{AB} = 0{,}707\\,R',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Eje sobre una Generatriz Lateral CD',
        questionPrompt: 'Determinar $I_{CD}$ y $\\rho_{CD}$ respecto de una generatriz lateral $CD$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación del Teorema de Steiner',
            explanation:
              'La generatriz $CD$ es paralela al eje baricéntrico $AB$ y se encuentra a una distancia perpendicular $d = R$:',
            formulaKatex: 'I_{CD} = I_G + M d^2',
            substitutionKatex: 'I_{CD} = \\frac{1}{2} M R^2 + M R^2',
            resultKatex: 'I_{CD} = \\frac{3}{2} M R^2',
          },
          {
            stepNumber: 2,
            title: 'Radio de Giro respecto de CD',
            explanation: 'Extraemos la raíz cuadrada de $I_{CD}/M$:',
            formulaKatex: '\\rho_{CD} = \\sqrt{\\frac{3}{2}} R = \\sqrt{1{,}5}\\,R',
            substitutionKatex: '\\rho_{CD} \\approx 1{,}22474\\,R',
            resultKatex: '\\rho_{CD} = 1{,}2247\\,R',
            didacticNotes: [
              'El radio de giro ρ = √(I/M) es una definición evaluada en la guía no recuadrada en el Resumen oficial (donde constan la tabla de I y Steiner en págs. 28–29).',
            ],
            keyTakeaway: 'Este resultado $I_{CD} = \\frac{3}{2} M R^2$ es clave en rodadura pura, ya que el punto de contacto instantáneo (CIR) es precisamente una generatriz lateral.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento de Inercia del Cilindro Macizo y Steiner',
      formula: 'I_{CM} = \\frac{1}{2} M R^2 \\quad ; \\quad I_{\\text{generatriz}} = I_{CM} + M R^2 = \\frac{3}{2} M R^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Momentos de inercia de cuerpos homogéneos (pp. 28–29; ρ = √(I/M) es definición de guía no recuadrada)',
    },
    examTraps: [
      {
        title: 'Creer que la altura $h$ aparece en $I_G$ o $I_{CD}$',
        explanation:
          'Respecto de un eje paralelo a las generatrices, toda la masa de una línea vertical está a la misma distancia del eje; por eso $h$ solo interviene dentro de la masa total $M$.',
        mistakeType: 'Error Dimensional',
      },
      {
        title: 'Confundir el radio de giro de un cilindro macizo (0,707 R) con el de un aro (R)',
        explanation:
          'Un cilindro concentra parte de su masa cerca del eje, por lo que su radio de giro respecto de $AB$ es menor que $R$ ($0{,}707\\,R$).',
        mistakeType: 'Error de Tabla',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Recuerden el valor $I_{\\text{CIR}} = \\frac{3}{2}MR^2$ para el cilindro rodando sin resbalar: ahorra pasos algebraicos en ecuaciones de momentos respecto del punto de contacto.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-05',
        author: 'Federico L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Este resultado cambia si en vez de un cilindro largo es un disco plano?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No cambia en absoluto: para cualquier cilindro circular macizo (sin importar $h$), el momento de inercia axial es $\\frac{1}{2}MR^2$ y respecto de una generatriz es $\\frac{3}{2}MR^2$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $I_G = \\frac{1}{2} M R^2$, $\\rho = 0{,}707\\,R$ ; b) $I_{CD} = \\frac{3}{2} M R^2$, $\\rho = 1{,}2247\\,R$',
      katex: 'a)\\ I_G = \\frac{1}{2} M R^2,\\ \\rho = 0{,}707\\,R \\quad ; \\quad b)\\ I_{CD} = \\frac{3}{2} M R^2,\\ \\rho = 1{,}2247\\,R',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 6: PIEZA COMPUESTA (VARILLA + 2 ESFERAS + POLEA CENTRAL)
  // =========================================================================
  {
    id: 'dinamica-rigido-06',
    unitId: 'dinamica-rigido-1',
    number: 6,
    title: 'Problema 6: Pieza Compuesta con Varilla, Esferas y Polea',
    shortTitle: 'Varilla con esferas y polea central',
    shortSummary:
      'Una varilla con dos esferas extremas y una polea central recibe F = 20 N tangente; hallar su radio de giro y aceleración angular.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Cuerpo Compuesto', 'Teorema de Steiner', 'Radio de Giro', 'Aceleración Angular'],
    statement: `Una pieza rígida gira alrededor de un eje fijo perpendicular que pasa por su centro y está formada por: una varilla delgada homogénea de longitud $L = 1\\text{ m}$ y masa $M_v = 1{,}2\\text{ kg}$; dos esferas macizas iguales de radio $r = 0{,}2\\text{ m}$ y masa $m_e = 0{,}1\\text{ kg}$ cada una, soldadas exteriormente a los extremos de la varilla (de modo que sus centros quedan a distancia $d = L/2 + r = 0{,}7\\text{ m}$ del eje); y una polea cilíndrica maciza coaxial en el centro de radio $r_p = 0{,}1\\text{ m}$ y masa $m_p = 0{,}5\\text{ kg}$. Si se tira tangencialmente de la polea con una fuerza horizontal constante $F = 20\\text{ N}$, calcular:
a) El radio de giro $R_G$ de la pieza compuesta respecto del eje de rotación.
b) La aceleración angular $\\gamma$ adquirida por el conjunto.`,
    initialData: [
      {
        label: 'Varilla central',
        symbol: 'L, M_v',
        value: '1 m ; 1,2',
        unit: 'kg',
        colorKey: 'distance',
        whyThisData: 'Su momento de inercia baricéntrico es $I_v = \\frac{1}{12} M_v L^2 = 0{,}1\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: 'L = 1\\text{ m}',
      },
      {
        label: 'Dos esferas en extremos',
        symbol: 'r, m_e',
        value: '0,2 m ; 0,1',
        unit: 'kg c/u',
        colorKey: 'force',
        whyThisData: 'Al estar unidas a los extremos de la varilla, sus centros distan $d = 0{,}5 + 0{,}2 = 0{,}7\\text{ m}$ del eje.',
        mentionInStatement: 'd = L/2 + r = 0{,}7\\text{ m}',
      },
      {
        label: 'Polea cilíndrica central',
        symbol: 'r_p, m_p',
        value: '0,1 m ; 0,5',
        unit: 'kg',
        colorKey: 'distance',
        whyThisData: 'Aporta $I_p = \\frac{1}{2} m_p r_p^2$ y fija el brazo de palanca $r_p = 0{,}1\\text{ m}$ de la fuerza $F$.',
        mentionInStatement: 'r_p = 0{,}1\\text{ m}',
      },
      {
        label: 'Fuerza tangencial',
        symbol: 'F',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Produce un momento motor constante $M_O = F \\cdot r_p = 2\\text{ N}\\cdot\\text{m}$ sobre la pieza.',
        mentionInStatement: 'F = 20\\text{ N}',
      },
    ],
    simulation: {
      type: 'composite-rod-spheres-pulley',
      rodLengthM: 1.0,
      rodMassKg: 1.2,
      sphereRadiusM: 0.2,
      sphereMassKg: 0.1,
      pulleyRadiusM: 0.1,
      pulleyMassKg: 0.5,
      forceN: 20,
    },
    strategy: {
      phenomenon: 'Cuerpo rígido compuesto en rotación pura; sumamos las inercias de cada pieza respecto del mismo eje usando tabla y Steiner (pág. 29), y aplicamos $\\sum M_F^O = I\\gamma$ (pág. 28).',
      referenceSystem: 'Eje fijo perpendicular en el centro de la varilla; las esferas están soldadas por fuera de los extremos a distancia $d = L/2 + r = 0{,}7\\text{ m}$; la fuerza $F$ actúa tangente a la polea ($r_p = 0{,}1\\text{ m}$).',
      roadmap: 'Sumamos $I_v + I_p + 2 I_e$ $\\rightarrow$ calculamos $R_G = \\sqrt{I/M_{\\text{tot}}}$ $\\rightarrow$ despejamos $\\gamma = F r_p / I$.',
    },
    glossary: [
      {
        symbol: 'I_{\\text{tot}}',
        name: 'Momento de inercia total',
        description: 'Suma aditiva $I_v + I_p + 2 I_e$ respecto del mismo eje central.',
        value: '0,2037 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'M_{\\text{tot}}',
        name: 'Masa total del sistema',
        description: 'Suma de las masas de la varilla, la polea y las dos esferas: $1{,}2 + 0{,}5 + 0{,}2\\text{ kg}$.',
        value: '1,9 kg',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R_G',
        name: 'Radio de giro del conjunto',
        description: 'Relación $\\sqrt{I_{\\text{tot}} / M_{\\text{tot}}}$ denominada $R_G$ en este problema de la guía.',
        value: '0,327 m',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma',
        name: 'Aceleración angular',
        description: 'Cociente entre el momento motor $M_O = 2\\text{ N}\\cdot\\text{m}$ y la inercia total $0{,}2037\\text{ kg}\\cdot\\text{m}^2$.',
        value: '9,818 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento de Inercia Total y Radio de Giro $R_G$',
        questionPrompt: 'Calcular el momento de inercia compuesto $I$ y el radio de giro $R_G$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aporte de la Varilla y de la Polea Central',
            explanation:
              'Ambos cuerpos tienen su centro de masa sobre el eje de rotación. Aplicamos las expresiones baricéntricas:',
            formulaKatex: 'I_v = \\frac{1}{12} M_v L^2 \\quad ; \\quad I_p = \\frac{1}{2} m_p r_p^2',
            substitutionKatex: 'I_v = \\frac{1}{12}(1{,}2)(1)^2 = 0{,}1\\text{ kg}\\cdot\\text{m}^2 \\quad ; \\quad I_p = \\frac{1}{2}(0{,}5)(0{,}1)^2 = 0{,}0025\\text{ kg}\\cdot\\text{m}^2',
            resultKatex: 'I_v + I_p = 0{,}1025\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Aporte de las Dos Esferas mediante Steiner (d = 0,7 m)',
            explanation:
              'Las esferas están soldadas en los extremos de la varilla, por lo que sus centros se encuentran a $d = L/2 + r = 0{,}5 + 0{,}2 = 0{,}7\\text{ m}$ del eje:',
            formulaKatex: 'I_{\\text{esferas}} = 2 \\left(\\frac{2}{5} m_e r^2 + m_e d^2\\right)',
            substitutionKatex: 'I_{\\text{esferas}} = 2 \\left(\\frac{2}{5}(0{,}1)(0{,}2)^2 + (0{,}1)(0{,}7)^2\\right) = 2(0{,}0016 + 0{,}049)',
            resultKatex: 'I_{\\text{esferas}} = 0{,}1012\\text{ kg}\\cdot\\text{m}^2',
            didacticNotes: [
              'Es fundamental observar en el esquema que las esferas tocan los extremos de la varilla: por eso d = 0,7 m y no 0,5 m.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Inercia Total y Radio de Giro $R_G$',
            explanation:
              'Sumamos todas las contribuciones ($I = 0{,}1025 + 0{,}1012 = 0{,}2037\\text{ kg}\\cdot\\text{m}^2$) y dividimos por $M_{\\text{tot}} = 1{,}2 + 0{,}5 + 2(0{,}1) = 1{,}9\\text{ kg}$:',
            formulaKatex: 'R_G = \\sqrt{\\frac{I}{M_{\\text{tot}}}}',
            substitutionKatex: 'R_G = \\sqrt{\\frac{0{,}2037\\text{ kg}\\cdot\\text{m}^2}{1{,}9\\text{ kg}}} = \\sqrt{0{,}10721\\text{ m}^2} \\approx 0{,}3274\\text{ m}',
            resultKatex: 'R_G = 0{,}327\\text{ m}',
            didacticNotes: [
              'El radio de giro $R_G = \\sqrt{I/M}$ es una definición evaluada en la guía no recuadrada en el Resumen oficial (donde constan $I$, tabla de inercias y Steiner en págs. 28–29).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración Angular del Conjunto',
        questionPrompt: 'Calcular la aceleración angular $\\gamma$ bajo $F = 20\\text{ N}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Dinámica de Rotación',
            explanation:
              'La fuerza $F = 20\\text{ N}$ actúa tangencialmente sobre la polea de radio $r_p = 0{,}1\\text{ m}$, generando un momento $M_O = F \\cdot r_p = 2\\text{ N}\\cdot\\text{m}$:',
            formulaKatex: 'M_O = F \\cdot r_p = I \\cdot \\gamma \\implies \\gamma = \\frac{F \\cdot r_p}{I}',
            substitutionKatex: '\\gamma = \\frac{20\\text{ N} \\cdot 0{,}1\\text{ m}}{0{,}2037\\text{ kg}\\cdot\\text{m}^2}',
            resultKatex: '\\gamma = 9{,}818\\text{ s}^{-2}',
            keyTakeaway: 'El momento de inercia total siempre se obtiene sumando los momentos de inercia de cada parte respecto del mismo eje de giro.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Inercia de Cuerpos Compuestos y Dinámica Rotacional',
      formula: 'I_{\\text{tot}} = \\sum_k (I_{\\text{CM},k} + m_k d_k^2) \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{tot}} \\cdot \\gamma',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Teorema de Steiner y ecuación cardinal (pp. 28–29; $R_G = \\sqrt{I/M}$ es definición de guía no recuadrada)',
    },
    examTraps: [
      {
        title: 'Usar d = L/2 = 0,5 m en lugar de d = L/2 + r = 0,7 m para las esferas',
        explanation:
          'Si las esferas están unidas por su superficie al extremo de la varilla, su centro de masa dista $0{,}5 + 0{,}2 = 0{,}7\\text{ m}$ del eje. Usar $0{,}5\\text{ m}$ subestima el momento de inercia.',
        mistakeType: 'Lectura de Geometría',
      },
      {
        title: 'Olvidar el término propio $\\frac{2}{5} m_e r^2$ de cada esfera o la polea central en $M_{\\text{tot}}$',
        explanation:
          'Las esferas no son masas puntuales ($r = 0{,}2\\text{ m}$ es apreciable) y la polea suma $0{,}5\\text{ kg}$ a $M_{\\text{tot}}$ para calcular $R_G$.',
        mistakeType: 'Omisión de Términos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Armen una tabla ordenada con cada componente: su masa, su $I_{\\text{CM}}$, la distancia $d$ desde su CM al eje de giro y el término de Steiner $m d^2$. Así evitan omitir piezas al sumar.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-06',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la guía da $R_G = 0{,}327\\text{ m}$ si a mí con $d = 0{,}5\\text{ m}$ me daba otro valor?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En el dibujo de la guía las esferas están adheridas al borde exterior de la varilla de 1 m, de modo que sus centros están a $0{,}5 + 0{,}2 = 0{,}7\\text{ m}$ del centro, lo que da $I = 0{,}2037\\text{ kg}\\cdot\\text{m}^2$ y $R_G = 0{,}327\\text{ m}$.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $R_G = 0{,}327\\text{ m}$ ; b) $\\gamma = 9{,}818\\text{ s}^{-2}$',
      katex: 'a)\\ R_G = 0{,}327\\text{ m} \\quad ; \\quad b)\\ \\gamma = 9{,}818\\text{ s}^{-2}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 7: BARRA RÍGIDA SIN PESO EN EQUILIBRIO SOBRE APOYO AA
  // =========================================================================
  {
    id: 'dinamica-rigido-07',
    unitId: 'dinamica-rigido-1',
    number: 7,
    title: 'Problema 7: Barra en Equilibrio sobre Apoyo AA',
    shortTitle: 'Barra en equilibrio con dos masas',
    shortSummary:
      'Barra sin peso de longitud L con masas de 40 kg y 30 kg en equilibrio sobre un apoyo; calcular el momento de inercia en el pivote.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Equilibrio Estático', 'Momento de Fuerzas', 'Momento de Inercia', 'Palanca'],
    statement: `Una barra rígida de masa despreciable y longitud $L$ lleva fijadas en sus extremos dos masas puntuales $m_1 = 40\\text{ kg}$ (izquierda) y $m_2 = 30\\text{ kg}$ (derecha). La barra se apoya en equilibrio horizontal sobre un punto de rotación fijo $AA$ perpendicular al plano vertical, quedando dividida en dos brazos $a$ (izquierdo) y $b$ (derecho). Calcular el momento de inercia $I_{AA}$ del sistema respecto de dicho eje de rotación en función de $L$.`,
    initialData: [
      {
        label: 'Masa izquierda',
        symbol: 'm_1',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Al ser mayor que m₂, requiere un brazo menor a = (3/7) L para equilibrar momentos.',
        mentionInStatement: 'm_1 = 40\\text{ kg}',
      },
      {
        label: 'Masa derecha',
        symbol: 'm_2',
        value: '30',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Ejerce peso P₂ = 300 N con brazo b = (4/7) L.',
        mentionInStatement: 'm_2 = 30\\text{ kg}',
      },
      {
        label: 'Longitud de la barra',
        symbol: 'L',
        value: 'L',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Impone la ligadura geométrica a + b = L.',
        mentionInStatement: 'longitud $L$',
      },
    ],
    simulation: {
      type: 'balanced-lever-inertia',
      lengthM: 1.0,
      mass1Kg: 40,
      mass2Kg: 30,
    },
    strategy: {
      phenomenon: 'Equilibrio estático de una barra rígida ($\\sum M_F^{AA} = 0$, pág. 28) para ubicar el punto de apoyo, seguido del cálculo de inercia $I_{AA} = \\sum m_i d_i^2$.',
      referenceSystem: 'Barra horizontal con $|g| = 10\\text{ m/s}^2$; brazos $a$ (hacia $m_1$ a la izquierda) y $b$ (hacia $m_2$ a la derecha) ligados por $a + b = L$.',
      roadmap: 'Igualamos momentos $m_1 g a = m_2 g b$ con $a + b = L$ para hallar $a$ y $b$ $\\rightarrow$ sustituimos en $I_{AA} = m_1 a^2 + m_2 b^2$.',
    },
    glossary: [
      {
        symbol: 'a',
        name: 'Brazo izquierdo',
        description: 'Distancia desde m₁ al apoyo AA obtenida por equilibrio de momentos.',
        value: '(3/7) L',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'b',
        name: 'Brazo derecho',
        description: 'Distancia desde m₂ al apoyo AA.',
        value: '(4/7) L',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_{AA}',
        name: 'Momento de inercia en el apoyo',
        description: 'Suma m₁ a² + m₂ b² evaluada en el eje AA.',
        value: '17,14 kg·L²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Posición de Equilibrio e Inercia en el Eje AA',
        questionPrompt: 'Determinar $a$, $b$ e $I_{AA}$ respecto del apoyo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Equilibrio Rotacional (∑M = 0)',
            explanation:
              'Para que la barra permanezca en equilibrio horizontal respecto de $AA$, la suma de momentos de los pesos debe anularse ($m_1 g a = m_2 g b$):',
            formulaKatex: 'm_1 a = m_2 b \\quad ; \\quad a + b = L',
            substitutionKatex: '40\\,a = 30\\,b \\implies b = \\frac{4}{3}a \\implies a + \\frac{4}{3}a = L',
            resultKatex: 'a = \\frac{3}{7}L \\quad ; \\quad b = \\frac{4}{7}L',
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Momento de Inercia $I_{AA}$',
            explanation: 'Sustituimos ambos brazos en $I_{AA} = m_1 a^2 + m_2 b^2$:',
            formulaKatex: 'I_{AA} = m_1 a^2 + m_2 b^2',
            substitutionKatex: 'I_{AA} = 40\\text{ kg}\\left(\\frac{3}{7}L\\right)^2 + 30\\text{ kg}\\left(\\frac{4}{7}L\\right)^2 = \\frac{360 + 480}{49}\\text{ kg}\\cdot L^2 = \\frac{120}{7}\\text{ kg}\\cdot L^2',
            resultKatex: 'I_{AA} = 17{,}14\\text{ kg}\\cdot L^2',
            keyTakeaway: 'El apoyo de equilibrio coincide con el centro de masa del sistema ($x_{\\text{CM}} = \\frac{3}{7} L$ desde $m_1$), lo que minimiza el momento de inercia.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio de Momentos e Inercia de Dos Masas',
      formula: '\\sum M_{AA} = 0 \\implies m_1 a = m_2 b \\quad ; \\quad I_{AA} = m_1 a^2 + m_2 b^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Centro de masa y momento de inercia (p. 28)',
    },
    examTraps: [
      {
        title: 'Suponer brazos iguales a = b = L/2 cuando las masas son distintas',
        explanation:
          'Con $a = b = L/2$ el sistema no estaría en equilibrio ($40 > 30$) y daría $I = 17{,}5\\text{ kg}\\cdot L^2$ en lugar de $17{,}14\\text{ kg}\\cdot L^2$.',
        mistakeType: 'Error de Equilibrio',
      },
      {
        title: 'Invertir los brazos a y b asignando el brazo mayor a la masa mayor',
        explanation:
          'La masa más pesada ($40\\text{ kg}$) debe quedar más cerca del apoyo ($a = 3L/7$) para igualar el momento de la más liviana ($b = 4L/7$).',
        mistakeType: 'Inversión de Brazos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Noten que la expresión reducida $I_{\\text{CM}} = \\frac{m_1 m_2}{m_1 + m_2} L^2 = \\frac{40 \\cdot 30}{70} L^2 = \\frac{120}{7} L^2$ sirve como comprobación inmediata.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-07',
        author: 'Julián K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Cómo se interpreta la unidad kg·L² en la respuesta?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Como $L$ queda expresada simbólicamente, el coeficiente numérico lleva unidad de masa ($17{,}14\\text{ kg}$) multiplicada por $L^2$. Si $L$ se diera en metros, el resultado quedaría en $\\text{kg}\\cdot\\text{m}^2$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$I_{AA} = 17{,}14\\text{ kg}\\cdot L^2$',
      katex: 'I_{AA} = 17{,}14\\text{ kg}\\cdot L^2',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 8: SUBE Y BAJA DESEQUILIBRADO
  // =========================================================================
  {
    id: 'dinamica-rigido-08',
    unitId: 'dinamica-rigido-1',
    number: 8,
    title: 'Problema 8: Aceleración Angular de un Sube y Baja',
    shortTitle: 'Sube y baja desequilibrado: cálculo de γ',
    shortSummary:
      'En un sube y baja simétrico de brazos de 2 m quedan masas de 40 kg y 30 kg en los extremos; hallar la aceleración angular inicial.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Ecuación Cardinal', 'Momento Neto', 'Aceleración Angular', 'Sube y Baja'],
    statement: `Un sube y baja rígido de masa despreciable y brazos iguales $a = b = 2\\text{ m}$ sostiene en sus extremos a dos niños de masas $m_1 = 40\\text{ kg}$ y $m_2 = 30\\text{ kg}$ respectivamente (un tercer niño que equilibraba el lado liviano acaba de bajar). Partiendo desde la posición horizontal, calcular el módulo de la aceleración angular $\\gamma$ inicial de la tabla. Adoptar $|g| = 10\\text{ m/s}^2$.`,
    initialData: [
      {
        label: 'Semilongitud de cada brazo',
        symbol: 'a = b',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Fija tanto el brazo de palanca de ambos pesos como la distancia al eje para $I_O$.',
        mentionInStatement: 'a = b = 2\\text{ m}',
      },
      {
        label: 'Masa izquierda',
        symbol: 'm_1',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Ejerce peso $P_1 = 400\\text{ N}$ generando momento motor antihorario.',
        mentionInStatement: 'm_1 = 40\\text{ kg}',
      },
      {
        label: 'Masa derecha',
        symbol: 'm_2',
        value: '30',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Ejerce peso $P_2 = 300\\text{ N}$ generando momento resistente horario y aporta $m_2 b^2$ a la inercia.',
        mentionInStatement: 'm_2 = 30\\text{ kg}',
      },
    ],
    simulation: {
      type: 'unbalanced-seesaw-gamma',
      halfLengthM: 2.0,
      mass1Kg: 40,
      mass2Kg: 30,
    },
    strategy: {
      phenomenon: 'Rotación instantánea de un sistema rígido desequilibrado alrededor de un pivote fijo; aplicamos $\\sum M_F^O = I_O \\gamma$ (pág. 28) en el instante horizontal.',
      referenceSystem: 'Eje fijo en el apoyo central $O$ con $|g| = 10\\text{ m/s}^2$; los pesos son verticales y en $\\theta = 0$ forman $90^\\circ$ con los brazos $a = b = 2\\text{ m}$.',
      roadmap: 'Calculamos el momento neto $M_O = (m_1 - m_2) g a$ $\\rightarrow$ sumamos $I_O = (m_1 + m_2) a^2$ $\\rightarrow$ despejamos $|\\gamma| = M_O / I_O$.',
    },
    glossary: [
      {
        symbol: 'M_O',
        name: 'Momento neto respecto del pivote',
        description: 'Diferencia entre el momento de P₁ y el de P₂ en posición horizontal.',
        value: '200 N·m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_O',
        name: 'Momento de inercia del sube y baja',
        description: 'Suma m₁ a² + m₂ b² = 70 kg · 4 m².',
        value: '280 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '|\\gamma|',
        name: 'Aceleración angular inicial',
        description: 'Cociente entre 200 N·m y 280 kg·m² = 5/7 s⁻².',
        value: '0,71 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Momento Neto, Inercia y Aceleración Angular',
        questionPrompt: 'Calcular $|\\gamma|$ en el instante en que la tabla parte de la horizontal.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento Neto de Fuerzas Externas',
            explanation:
              'Respecto del apoyo central $O$, la reacción del pivote tiene brazo nulo. En posición horizontal, los pesos $P_1 = 400\\text{ N}$ y $P_2 = 300\\text{ N}$ son perpendiculares a la barra:',
            formulaKatex: '\\sum M_O = (m_1 - m_2)\\,g\\,a',
            substitutionKatex: '\\sum M_O = (40\\text{ kg} - 30\\text{ kg}) \\cdot 10\\text{ m/s}^2 \\cdot 2\\text{ m}',
            resultKatex: '\\sum M_O = 200\\text{ N}\\cdot\\text{m}',
          },
          {
            stepNumber: 2,
            title: 'Momento de Inercia y Despeje de γ',
            explanation:
              'Ambas masas se mueven junto con la tabla a distancia $a = 2\\text{ m}$ del pivote, por lo que $I_O = (m_1 + m_2) a^2$:',
            formulaKatex: 'I_O = (m_1 + m_2)a^2 \\quad ; \\quad |\\gamma| = \\frac{\\sum M_O}{I_O}',
            substitutionKatex: 'I_O = (40 + 30)\\cdot 2^2 = 280\\text{ kg}\\cdot\\text{m}^2 \\implies |\\gamma| = \\frac{200\\text{ N}\\cdot\\text{m}}{280\\text{ kg}\\cdot\\text{m}^2} = \\frac{5}{7}\\text{ s}^{-2}',
            resultKatex: '|\\gamma| \\approx 0{,}71\\text{ s}^{-2}',
            didacticNotes: [
              'El valor sin redondear es $5/7 \\approx 0{,}714\\text{ s}^{-2}$; la respuesta oficial lo redondea a dos decimales ($0{,}71\\text{ s}^{-2}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Rotación alrededor de un Apoyo Fijo',
      formula: '\\sum \\vec{M}_O = I_O \\vec{\\gamma}',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Ecuación cardinal de rotación (p. 28)',
    },
    examTraps: [
      {
        title: 'Incluir solo la masa que baja (40 kg) o la diferencia (10 kg) en el momento de inercia',
        explanation:
          'Aunque los momentos se restan porque tienden a girar en sentidos opuestos, ambas masas aceleran angularmente juntas y sus inercias siempre se suman: $I_O = (40 + 30)\\cdot 2^2$.',
        mistakeType: 'Error de Inercia',
      },
      {
        title: 'Multiplicar por sen θ sin notar que se pide el instante horizontal',
        explanation:
          'Al partir de la horizontal, los pesos forman $90^\\circ$ con la barra ($\\sin 90^\\circ = 1$). A medida que se inclina un ángulo $\\theta$, el momento decrece como $\\cos\\theta$.',
        mistakeType: 'Condición Inicial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Recuerden siempre: en un sistema acoplado rígidamente, los momentos de fuerza llevan signo según el sentido de giro, pero los momentos de inercia se suman siempre positivamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-08',
        author: 'Mariano T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿La aceleración angular γ se mantiene constante mientras baja la tabla?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No: cuando la tabla gira un ángulo $\\theta$ respecto de la horizontal, el brazo de palanca efectivo de ambos pesos pasa a ser $a\\cos\\theta$, por lo que $\\gamma(\\theta) = 0{,}714\\cos\\theta\\text{ s}^{-2}$. El enunciado pide el valor inicial en $\\theta = 0$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$|\\gamma| = 0{,}71\\text{ s}^{-2}$',
      katex: '|\\gamma| = 0{,}71\\text{ s}^{-2}',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 9: POLEA TIRADA POR FUERZA Q VS MASA COLGANTE DE PESO Q
  // =========================================================================
  {
    id: 'dinamica-rigido-09',
    unitId: 'dinamica-rigido-1',
    number: 9,
    title: 'Problema 9: Polea bajo Fuerza Directa Q vs Masa Colgante',
    shortTitle: 'Polea con fuerza Q vs masa colgante',
    shortSummary:
      'Comparar la aceleración tangencial de una polea de inercia I al tirar con fuerza constante Q = mg frente a colgar un cuerpo de peso Q.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Polea con Inercia', 'Tensión vs Peso', 'Ecuación Cardinal', 'Comparación Dinámica'],
    statement: `Una polea idealmente montada sin rozamiento tiene masa $M$, radio $r$ y momento de inercia $I$ respecto de su eje fijo. En su garganta se enrolla una cuerda inextensible y sin masa. Determinar la aceleración lineal $a$ de la cuerda (aceleración tangencial del borde de la polea) en los dos casos siguientes:
a) Se tira del extremo libre de la cuerda con una fuerza constante de módulo $|\\vec{Q}| = m g$.
b) Se cuelga del extremo de la cuerda un cuerpo de masa $m$ cuyo peso es $Q = m g$.`,
    initialData: [
      {
        label: 'Parámetros de la polea',
        symbol: 'M, r, I',
        value: 'r, I',
        unit: 'm, kg·m²',
        colorKey: 'distance',
        whyThisData: 'La polea opone inercia rotacional I, equivalente a una masa I/r² vista desde el borde.',
        mentionInStatement: 'masa $M$, radio $r$ y momento de inercia $I$',
      },
      {
        label: 'Fuerza o peso aplicado',
        symbol: 'Q',
        value: 'm \\cdot g',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'En (a) actúa íntegramente sobre la polea; en (b) debe acelerar también a la masa m.',
        mentionInStatement: '|\\vec{Q}| = m g',
      },
    ],
    simulation: {
      type: 'pulley-force-vs-hanging-mass',
      pulleyMassKg: 4.0,
      radiusM: 0.2,
      hangingMassKg: 2.0,
    },
    strategy: {
      phenomenon: 'Comparación entre fuerza directa sobre el hilo y cuerpo colgante con masa; combinamos $\\sum \\vec{F}_{\\text{ext}} = m\\vec{a}$ y $\\sum M_F^O = I\\gamma$ con vínculo $a = \\gamma r$ (pp. 28–29).',
      referenceSystem: 'Eje positivo descendente para la cuerda y sentido de giro concordante en la polea; en (a) $T = Q$, mientras que en (b) $T < Q$ porque el peso también acelera a $m$.',
      roadmap: 'En (a) despejamos $a$ directo de $Q r = I(a/r)$ $\\rightarrow$ en (b) planteamos $Q - T = ma$ y $Tr = I(a/r)$ y eliminamos $T$.',
    },
    glossary: [
      {
        symbol: 'a_a',
        name: 'Aceleración tangencial (caso a)',
        description: 'Toda la fuerza Q genera momento Q·r sobre la polea.',
        value: 'Q r² / I',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_b',
        name: 'Aceleración lineal (caso b)',
        description: 'La masa colgante m se suma a la masa equivalente I/r².',
        value: 'Q / (m + I/r²)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Tensión de la cuerda (caso b)',
        description: 'Estrictamente menor que el peso Q = mg porque el bloque acelera hacia abajo.',
        value: 'm(g - a)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cuerda Tirada por Fuerza Constante |Q| = mg',
        questionPrompt: 'Hallar la aceleración tangencial $a$ cuando se aplica directamente una fuerza $Q = mg$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Dinámica de la Polea y Vínculo de Rodadura del Hilo',
            explanation:
              'La tensión en la cuerda coincide con la fuerza aplicada ($T = Q$). Al no deslizar la cuerda sobre la polea, $a = \\gamma r$:',
            formulaKatex: '\\sum M_O = Q \\cdot r = I \\cdot \\gamma = I \\frac{a}{r}',
            substitutionKatex: 'a = \\frac{Q \\cdot r^2}{I}',
            resultKatex: 'a = Q\\frac{r^2}{I}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cuerda con Cuerpo Colgante de Masa m (Q = mg)',
        questionPrompt: 'Hallar la aceleración $a$ cuando la fuerza proviene de un cuerpo colgante de peso $Q = mg$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sistema Acoplado Bloque + Polea',
            explanation:
              'Planteamos Newton para el cuerpo colgante (eje positivo hacia abajo) y momentos para la polea:',
            formulaKatex: 'Q - T = m\\,a \\quad ; \\quad T \\cdot r = I \\frac{a}{r} \\implies T = \\frac{I}{r^2} a',
            substitutionKatex: 'Q - \\frac{I}{r^2} a = m\\,a \\implies Q = \\left(m + \\frac{I}{r^2}\\right) a',
            resultKatex: 'a = \\frac{Q}{m + I/r^2}',
            keyTakeaway: 'Colgar una masa m produce una aceleración menor que tirar con una fuerza Q = mg, porque T = Q - ma < Q: parte del peso se emplea en acelerar el propio bloque.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales de Traslación y Rotación',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad a = \\gamma\\,r',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Dinámica de rotación alrededor de un eje fijo (pp. 28–29)',
    },
    examTraps: [
      {
        title: 'Suponer T = mg cuando el cuerpo colgante está acelerando',
        explanation:
          'Solo cuando $a = 0$ la tensión iguala al peso. Mientras el bloque cae acelerado ($a > 0$), necesariamente $T = mg - ma < mg$.',
        mistakeType: 'Error Clásico de Tensión',
      },
      {
        title: 'Ignorar la inercia I de la polea en sistemas reales',
        explanation:
          'En cuerpo rígido la polea posee masa e inercia $I$, por lo que las tensiones a ambos lados de una polea con movimiento angular acelerado ya no son iguales (o en polea simple $T \\neq Q$).',
        mistakeType: 'Suposición de Polea Ideal',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Este ejercicio demuestra un principio fundamental de examen: jamás reemplacen un cuerpo colgante de masa $m$ por una fuerza constante $mg$ aplicada al hilo.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-09',
        author: 'Valentín B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Qué pasa en el caso a) si la polea fuera un cilindro macizo I = ½Mr²?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Entonces $I/r^2 = M/2$, de modo que en (a) $a = \\frac{2Q}{M}$ y en (b) $a = \\frac{Q}{m + M/2}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $a = Q\\dfrac{r^2}{I}$ ; b) $a = \\dfrac{Q}{m + I/r^2}$',
      katex: 'a)\\ a = Q\\frac{r^2}{I} \\quad ; \\quad b)\\ a = \\frac{Q}{m + I/r^2}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 10: POLEA CON MASA COLGANTE SIN ROCE Y CON MOMENTO DE FRICCIÓN
  // =========================================================================
  {
    id: 'dinamica-rigido-10',
    unitId: 'dinamica-rigido-1',
    number: 10,
    title: 'Problema 10: Polea con Masa Colgante y Momento de Fricción',
    shortTitle: 'Polea con masa colgante y roce axial',
    shortSummary:
      'Una masa de 0,5 kg cuelga de una polea de r = 40 cm e inercia 1,92 kg·m²; hallar su aceleración sin roce y con fricción de 2 N·m.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Polea Real', 'Momento de Fricción', 'Equilibrio Dinámico', 'Ecuación Cardinal'],
    statement: `Una polea de radio $r = 40\\text{ cm}$ y momento de inercia $I = 1{,}92\\text{ kg}\\cdot\\text{m}^2$ sostiene mediante una cuerda inextensible sin masa un cuerpo colgante de masa $m = 0{,}5\\text{ kg}$. Calcular la aceleración $a$ de la masa colgante:
a) Si el rozamiento en el eje de la polea es despreciable.
b) Si actúa sobre el eje un momento de fricción resistente constante $M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m}$.`,
    initialData: [
      {
        label: 'Radio de la polea',
        symbol: 'r',
        value: '40',
        unit: 'cm (0,4 m)',
        colorKey: 'distance',
        whyThisData: 'Convierte la inercia rotacional en masa efectiva I/r² = 12 kg.',
        mentionInStatement: 'r = 40\\text{ cm}',
      },
      {
        label: 'Momento de inercia',
        symbol: 'I',
        value: '1,92',
        unit: 'kg·m²',
        colorKey: 'distance',
        whyThisData: 'Resistencia rotacional de la polea respecto de su eje.',
        mentionInStatement: 'I = 1{,}92\\text{ kg}\\cdot\\text{m}^2',
      },
      {
        label: 'Masa colgante',
        symbol: 'm',
        value: '0,5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Su peso P = mg = 5 N genera un momento motor máximo mgr = 2 N·m.',
        mentionInStatement: 'm = 0{,}5\\text{ kg}',
      },
      {
        label: 'Momento de fricción (b)',
        symbol: 'M_{\\text{fr}}',
        value: '2',
        unit: 'N·m',
        colorKey: 'force',
        whyThisData: 'Se opone al giro en el eje de la polea; iguala exactamente a mgr = 2 N·m.',
        mentionInStatement: 'M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m}',
      },
    ],
    simulation: {
      type: 'pulley-hanging-friction-moment',
      radiusM: 0.4,
      inertiaKgM2: 1.92,
      massKg: 0.5,
      frictionMomentNm: 2.0,
    },
    strategy: {
      phenomenon: 'Sistema bloque–polea con rozamiento axial; acoplamos $\\sum F_y = ma$ con $\\sum M_F^O = I\\gamma$ (pág. 28) incluyendo el momento resistente $M_{\\text{fr}}$ opuesto al giro.',
      referenceSystem: 'Eje vertical positivo hacia abajo para la masa $m$ y giro horario positivo para la polea de radio $r = 0{,}4\\text{ m}$, con $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'En (a) resolvemos $mg - T = ma$ y $Tr = I(a/r)$ con $M_{\\text{fr}} = 0$ $\\rightarrow$ en (b) comparamos $mgr$ con $M_{\\text{fr}}$ y verificamos $\\sum M_F^O = 0$.',
    },
    glossary: [
      {
        symbol: 'a_a',
        name: 'Aceleración sin rozamiento',
        description: 'Resultado de $mg / (m + I/r^2) = 5 / 12{,}5$.',
        value: '0,4 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'M_{\\text{motor}}',
        name: 'Momento motor máximo',
        description: 'Producto del peso por el radio: $5\\text{ N} \\cdot 0{,}4\\text{ m} = 2\\text{ N}\\cdot\\text{m}$.',
        value: '2 N·m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_b',
        name: 'Aceleración con fricción',
        description: 'Nula porque el momento motor iguala a $M_{\\text{fr}}$; el movimiento es con velocidad constante (o reposo).',
        value: '0 (v = cte)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aceleración del Sistema sin Rozamiento',
        questionPrompt: 'Determinar la aceleración $a$ cuando $M_{\\text{fr}} = 0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones de Dinámica Acoplada',
            explanation:
              'Con $r = 0{,}4\\text{ m}$ y $mg = 0{,}5 \\cdot 10 = 5\\text{ N}$, combinamos $mg - T = ma$ y $Tr = I(a/r)$:',
            formulaKatex: 'a = \\frac{m g}{m + I / r^2}',
            substitutionKatex: 'a = \\frac{5\\text{ N}}{0{,}5\\text{ kg} + \\dfrac{1{,}92\\text{ kg}\\cdot\\text{m}^2}{(0{,}4\\text{ m})^2}} = \\frac{5}{0{,}5 + 12}',
            resultKatex: 'a = \\frac{5}{12{,}5} = 0{,}4\\text{ m/s}^2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración con Momento de Fricción $M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m}$',
        questionPrompt: 'Determinar $a$ si actúa un momento resistente $M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Balance de Momentos con Fricción Axial',
            explanation:
              'Incluimos el momento resistente $M_{\\text{fr}}$ en la ecuación de la polea: $T r - M_{\\text{fr}} = I (a/r)$. Sustituyendo $T = mg - ma$:',
            formulaKatex: '(m g - m a) r - M_{\\text{fr}} = I \\frac{a}{r} \\implies a = \\frac{m g r - M_{\\text{fr}}}{m r + I/r}',
            substitutionKatex: 'm g r = 0{,}5\\text{ kg} \\cdot 10\\text{ m/s}^2 \\cdot 0{,}4\\text{ m} = 2\\text{ N}\\cdot\\text{m} \\implies a = \\frac{2 - 2}{0{,}2 + 4{,}8}',
            resultKatex: 'a = 0 \\quad ; \\quad v = \\text{cte}',
            keyTakeaway: 'Cuando $mgr = M_{\\text{fr}}$, el momento neto es nulo: si ya estaba descendiendo continúa con MRU ($v = \\text{cte}$), y si parte del reposo no logra acelerar.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales con Momento Resistente',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad a = \\gamma\\,r',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Ecuación cardinal de rotación (p. 28)',
    },
    examTraps: [
      {
        title: 'Restar $M_{\\text{fr}}$ directamente a fuerzas en Newtons en vez de momentos en N·m',
        explanation:
          '$M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m}$ es un momento, no una fuerza. Debe compararse con $T r$ (o dividirse por $r$) antes de combinar con $mg$.',
        mistakeType: 'Error Dimensional',
      },
      {
        title: 'Olvidar convertir r = 40 cm a 0,4 m',
        explanation:
          'Si se deja $r = 40$, el término $I/r^2$ queda subestimado en un factor $10\\,000$.',
        mistakeType: 'Error de Unidades SI',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Siempre verifiquen primero si el momento motor máximo ($mgr$) supera al momento de rozamiento ($M_{\\text{fr}}$); si $mgr \\le M_{\\text{fr}}$, nunca obtengan una aceleración negativa absurda hacia arriba.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-10',
        author: 'Paula D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la guía aclara "a = 0 ; v = cte" en el punto b)?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque con $M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m}$ el momento motor $mgr = 2\\text{ N}\\cdot\\text{m}$ lo equilibra exactamente: la aceleración es nula y cualquier velocidad previa de descenso se mantiene constante (MRU).',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $a = 0{,}4\\text{ m/s}^2$ ; b) $a = 0$ ($v = \\text{cte}$)',
      katex: 'a)\\ a = 0{,}4\\text{ m/s}^2 \\quad ; \\quad b)\\ a = 0\\ (v = \\text{cte})',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 11: HALLAR INERCIA DE POLEA POR DESCENSO DE 40 CM EN 2 S
  // =========================================================================
  {
    id: 'dinamica-rigido-11',
    unitId: 'dinamica-rigido-1',
    number: 11,
    title: 'Problema 11: Momento de Inercia de Polea por Descenso Medido',
    shortTitle: 'Inercia de polea por descenso de masa',
    shortSummary:
      'Un cuerpo de 0,5 kg unido a una polea de r = 20 cm desciende 40 cm en 2 s desde el reposo; calcular el momento de inercia de la polea.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['MRUV', 'Polea Real', 'Cálculo Inverso de Inercia', 'Tensión'],
    statement: `Una polea de radio $r = 20\\text{ cm}$ gira sin rozamiento alrededor de un eje fijo horizontal que pasa por su centro de masa. De una cuerda enrollada en su periferia cuelga un cuerpo de masa $m = 0{,}5\\text{ kg}$ que parte del reposo y desciende $40\\text{ cm}$ en $2\\text{ s}$. Hallar el momento de inercia baricéntrico $I$ de la polea.`,
    initialData: [
      {
        label: 'Radio de la polea',
        symbol: 'r',
        value: '20',
        unit: 'cm (0,2 m)',
        colorKey: 'distance',
        whyThisData: 'Relaciona la aceleración lineal con la angular: γ = a / r = 1 s⁻².',
        mentionInStatement: 'r = 20\\text{ cm}',
      },
      {
        label: 'Masa colgante',
        symbol: 'm',
        value: '0,5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Permite determinar la tensión de la cuerda T = m(g - a) = 4,9 N.',
        mentionInStatement: 'm = 0{,}5\\text{ kg}',
      },
      {
        label: 'Descenso en 2 s',
        symbol: '\\Delta y, t',
        value: '40 cm ; 2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Con v₀ = 0 fija la aceleración lineal constante a = 2 Δy / t² = 0,2 m/s².',
        mentionInStatement: '40\\text{ cm}$ en $2\\text{ s}',
      },
    ],
    simulation: {
      type: 'pulley-descent-find-inertia',
      radiusM: 0.2,
      massKg: 0.5,
      descentM: 0.4,
      timeS: 2.0,
    },
    strategy: {
      phenomenon: 'Problema inverso dinámico–cinemático: hallamos $a$ desde las ecuaciones horarias de MRUV (pág. 6) y luego $T$ e $I$ desde Newton y la cardinal de rotación (pág. 28).',
      referenceSystem: 'Eje $y$ positivo hacia abajo con origen en el reposo inicial ($y_0 = 0$, $v_0 = 0$); vínculo sin deslizamiento $\\gamma = a/r$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Despejamos $a$ de $\\Delta y = \\frac{1}{2} a t^2$ $\\rightarrow$ hallamos $T = m(g - a)$ $\\rightarrow$ despejamos $I = T r^2 / a$ de $T r = I(a/r)$.',
    },
    glossary: [
      {
        symbol: 'a',
        name: 'Aceleración de descenso',
        description: 'Obtenida por cinemática MRUV desde Δy = ½ a t².',
        value: '0,2 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Tensión de la cuerda',
        description: 'Calculada mediante m(g - a) = 0,5(10 - 0,2) N.',
        value: '4,9 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I',
        name: 'Momento de inercia baricéntrico',
        description: 'Despejado de T·r = I·(a/r).',
        value: '0,98 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Cinemática del Descenso y Despeje de la Inercia',
        questionPrompt: 'Determinar $a$, $T$ y el momento de inercia baricéntrico $I$ de la polea.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración Lineal por MRUV',
            explanation:
              'Como el cuerpo parte del reposo ($v_0 = 0$) y recorre $\\Delta y = 0{,}4\\text{ m}$ en $t = 2\\text{ s}$:',
            formulaKatex: '\\Delta y = \\frac{1}{2} a t^2 \\implies a = \\frac{2\\,\\Delta y}{t^2}',
            substitutionKatex: 'a = \\frac{2 \\cdot 0{,}4\\text{ m}}{(2\\text{ s})^2}',
            resultKatex: 'a = 0{,}2\\text{ m/s}^2',
          },
          {
            stepNumber: 2,
            title: 'Tensión en la Cuerda',
            explanation: 'Aplicando la segunda ley de Newton al bloque que desciende ($|g| = 10\\text{ m/s}^2$):',
            formulaKatex: 'm g - T = m a \\implies T = m(g - a)',
            substitutionKatex: 'T = 0{,}5\\text{ kg} \\cdot (10 - 0{,}2)\\text{ m/s}^2',
            resultKatex: 'T = 4{,}9\\text{ N}',
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Momento de Inercia I',
            explanation:
              'De la ecuación de rotación $T r = I \\gamma$ con $\\gamma = a / r = 0{,}2 / 0{,}2 = 1\\text{ s}^{-2}$:',
            formulaKatex: 'I = \\frac{T r^2}{a}',
            substitutionKatex: 'I = \\frac{4{,}9\\text{ N} \\cdot (0{,}2\\text{ m})^2}{0{,}2\\text{ m/s}^2}',
            resultKatex: 'I = 0{,}98\\text{ kg}\\cdot\\text{m}^2',
            keyTakeaway: 'Medir el tiempo de caída de una masa conocida es el método experimental clásico de laboratorio para determinar momentos de inercia.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Horarias MRUV y Cardinales de la Polea',
      formula: 'y(t) = y_0 + v_0 t + \\frac{1}{2} a t^2 \\quad ; \\quad \\sum F_y = m\\,a \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad a = \\gamma\\,r',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidades II y IX — Cinemática MRUV (p. 6) y dinámica de rotación (p. 28)',
    },
    examTraps: [
      {
        title: 'Calcular T = mg = 5 N olvidando que la masa está acelerando',
        explanation:
          'Si se usa $T = 5\\text{ N}$ en lugar de $4{,}9\\text{ N}$, se obtiene $I = 1{,}00\\text{ kg}\\cdot\\text{m}^2$ y se comete un error conceptual grave en el DCL del bloque.',
        mistakeType: 'Error de Tensión',
      },
      {
        title: 'Suponer I = ½ M r² sin tener la masa de la polea',
        explanation:
          'La polea puede tener distribución de masa no uniforme (rayos, llanta pesada); por eso se pide hallar $I$ directamente desde $T r / \\gamma$.',
        mistakeType: 'Suposición Indebida',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En problemas inversos donde piden $I$, sigan la cadena: Cinemática ($a, \\gamma$) $\\rightarrow$ Dinámica de traslación ($T$) $\\rightarrow$ Dinámica de rotación ($I = Tr/\\gamma$).',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-11',
        author: 'Martina H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿También se puede resolver por conservación de la energía mecánica?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí: con $v_f = a t = 0{,}4\\text{ m/s}$ y $\\omega_f = v_f / r = 2\\text{ s}^{-1}$, $mg\\Delta y = \\frac{1}{2}m v_f^2 + \\frac{1}{2}I\\omega_f^2 \\Rightarrow 2 = 0{,}04 + 2I \\Rightarrow I = 0{,}98\\text{ kg}\\cdot\\text{m}^2$. Excelente verificación cruzada.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$I = 0{,}98\\text{ kg}\\cdot\\text{m}^2$',
      katex: 'I = 0{,}98\\text{ kg}\\cdot\\text{m}^2',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 12: MASA QUE PASA SUBIENDO A 2 M/S LIGADA A POLEA
  // =========================================================================
  {
    id: 'dinamica-rigido-12',
    unitId: 'dinamica-rigido-1',
    number: 12,
    title: 'Problema 12: Altura Máxima de Masa que Sube Ligada a Polea',
    shortTitle: 'Bloque ascendiendo ligado a una polea',
    shortSummary:
      'Un cuerpo de 5 kg pasa subiendo a 2 m/s ligado a una polea de 0,2 m e inercia 0,8 kg·m²; determinar la altura máxima alcanzada.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Ascenso Frenado', 'Polea Real', 'Cinemática MRUV', 'Altura Máxima'],
    statement: `Una polea de radio $r = 0{,}2\\text{ m}$ y momento de inercia $I = 0{,}8\\text{ kg}\\cdot\\text{m}^2$ gira sin rozamiento en su eje. En cierto instante, un cuerpo de masa $m = 5\\text{ kg}$ atado a la cuerda enrollada en la polea pasa ascendiendo con rapidez $v_0 = 2\\text{ m/s}$. ¿Qué altura máxima $h$ alcanza el cuerpo a partir de ese instante?`,
    initialData: [
      {
        label: 'Radio e inercia de la polea',
        symbol: 'r, I',
        value: '0,2 m ; 0,8',
        unit: 'kg·m²',
        colorKey: 'distance',
        whyThisData: 'Aporta una masa equivalente I/r² = 0,8 / 0,04 = 20 kg que frena junto al bloque.',
        mentionInStatement: 'r = 0{,}2\\text{ m}$ y momento de inercia $I = 0{,}8\\text{ kg}\\cdot\\text{m}^2$',
      },
      {
        label: 'Masa del cuerpo',
        symbol: 'm',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Su peso P = 50 N es la única fuerza motriz externa que desacelera el ascenso.',
        mentionInStatement: 'm = 5\\text{ kg}',
      },
      {
        label: 'Velocidad inicial ascendente',
        symbol: 'v_0',
        value: '2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Permite hallar el instante de detención $t_f = v_0 / a = 1\\text{ s}$ con $v(t_f) = 0$ y luego $h = y(t_f) = 1\\text{ m}$.',
        mentionInStatement: 'v_0 = 2\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'pulley-rising-mass-max-height',
      radiusM: 0.2,
      inertiaKgM2: 0.8,
      massKg: 5.0,
      v0Ms: 2.0,
    },
    strategy: {
      phenomenon: 'Ascenso frenado de un bloque acoplado a polea con inercia; aplicamos $\\sum F_y = m a$ y $\\sum M_F^O = I\\gamma$ (pág. 28) y luego MRUV horario (pág. 6) hasta $v = 0$.',
      referenceSystem: 'Para el cálculo dinámico adoptamos $a$ descendente (frenando el ascenso) y origen $y_0 = 0$ en el instante de velocidad $v_0 = 2\\text{ m/s}$ hacia arriba; $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallamos $a$ y $T$ del sistema bloque–polea $\\rightarrow$ despejamos $t_f$ en $v(t_f) = 0$ $\\rightarrow$ evaluamos $h = y(t_f)$.',
    },
    glossary: [
      {
        symbol: 'a',
        name: 'Desaceleración de ascenso',
        description: 'Módulo de la aceleración descendente: mg / (m + I/r²) = 50 / 25.',
        value: '2 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T',
        name: 'Tensión durante el frenado',
        description: 'Como la polea también se frena, la cuerda tira hacia arriba con T = m(g - a) = 40 N.',
        value: '40 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'h',
        name: 'Altura máxima alcanzada',
        description: 'Distancia de ascenso hasta que v = 0.',
        value: '1 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Desaceleración del Sistema y Altura Máxima',
        questionPrompt: 'Calcular la aceleración de frenado $a$ y la altura máxima $h$ alcanzada.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Dinámicas Durante el Ascenso',
            explanation:
              'Aunque la velocidad es hacia arriba, la polea gira desenrollándose y la tensión $T$ frena su giro ($T r = I \\gamma = I a/r$, con sentido de $\\gamma$ opuesto a $\\omega$). Para el bloque, tomando positivo hacia abajo (sentido de $\\vec{a}$):',
            formulaKatex: 'm g - T = m a \\quad ; \\quad T = \\frac{I}{r^2} a \\implies a = \\frac{m g}{m + I/r^2}',
            substitutionKatex: 'a = \\frac{5\\text{ kg} \\cdot 10\\text{ m/s}^2}{5\\text{ kg} + \\dfrac{0{,}8\\text{ kg}\\cdot\\text{m}^2}{(0{,}2\\text{ m})^2}} = \\frac{50}{5 + 20}',
            resultKatex: 'a = 2\\text{ m/s}^2\\text{ (hacia abajo)}',
            didacticNotes: [
              'La tensión vale T = 40 N: la inercia rotacional de la polea «ayuda» a sostener parcialmente al bloque durante la subida, por eso frena con 2 m/s² en lugar de 10 m/s².',
            ],
          },
          {
            stepNumber: 2,
            title: 'Altura Máxima mediante Ecuaciones Horarias ($v(t_f) = 0$)',
            explanation:
              'Aplicamos las ecuaciones horarias de MRUV ($v(t) = v_0 - a t$ e $y(t) = v_0 t - \\frac{1}{2} a t^2$, tomando $y_0 = 0$). Despejamos el instante $t_f$ de detención ($v(t_f) = 0$) y sustituimos en $y(t_f)$:',
            formulaKatex: 'v(t_f) = v_0 - a\\,t_f = 0 \\implies t_f = \\frac{v_0}{a} \\quad ; \\quad h = y(t_f) = v_0\\,t_f - \\frac{1}{2} a\\,t_f^2',
            substitutionKatex: 't_f = \\frac{2\\text{ m/s}}{2\\text{ m/s}^2} = 1\\text{ s} \\implies h = 2\\cdot 1 - \\frac{1}{2}\\cdot 2\\cdot 1^2',
            resultKatex: 'h = 1\\text{ m}',
            keyTakeaway: 'Por tener energía cinética rotacional almacenada en la polea (Iω₀²/2 = 40 J) además de la traslacional (mv₀²/2 = 10 J), el cuerpo sube 5 veces más que en caída libre.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales de Rotación y Horarias MRUV',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad v(t) = v_0 + a_y t \\quad ; \\quad y(t) = y_0 + v_0 t + \\frac{1}{2} a_y t^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidades II y IX — Ecuaciones horarias MRUV (p. 6), cardinales (p. 28) y energía (p. 31)',
    },
    examTraps: [
      {
        title: 'Invertir el signo de T en la polea creyendo que la cuerda empuja',
        explanation:
          'Una cuerda siempre ejerce tensión $T$ tirando hacia abajo sobre la polea y hacia arriba sobre el bloque; lo que invierte su sentido respecto de la velocidad es la aceleración $\\vec{a}$ y $\\vec{\\gamma}$, que apuntan en el sentido de frenado.',
        mistakeType: 'Error de Signos en DCL',
      },
      {
        title: 'Aplicar caída libre (a = g) ignorando la rotación de la polea',
        explanation:
          'Si se toma $a = g = 10\\text{ m/s}^2$, resulta $t_f = 0{,}2\\text{ s}$ y $h = 0{,}2\\text{ m}$; en realidad la polea transfiere su energía cinética rotacional al bloque y lo eleva hasta $h = 1\\text{ m}$.',
        mistakeType: 'Omisión de la Polea',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Comprueben siempre por conservación de la energía mecánica ($E_{mf} = E_{m0}$) cuando no haya rozamiento: $mgh = \\frac{1}{2}mv_0^2 + \\frac{1}{2}I(v_0/r)^2 \\Rightarrow 50h = 10 + 40 = 50 \\Rightarrow h = 1\\text{ m}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-12',
        author: 'Ignacio F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿La cuerda se mantiene tensa mientras el bloque sube?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí, en todo instante $T = 40\\text{ N} > 0$, porque la polea gira empujada por su propia inercia y tira del hilo hacia arriba frenando la caída libre del bloque.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$h = 1\\text{ m}$',
      katex: 'h = 1\\text{ m}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 13: MÁQUINA DE ATWOOD CON POLEA CILÍNDRICA MACIZA DE 40 KG
  // =========================================================================
  {
    id: 'dinamica-rigido-13',
    unitId: 'dinamica-rigido-1',
    number: 13,
    title: 'Problema 13: Máquina de Atwood con Polea Cilíndrica',
    shortTitle: 'Máquina de Atwood con polea pesada',
    shortSummary:
      'Una máquina de Atwood con polea cilíndrica de 40 kg sostiene masas de 5 kg y 3 kg sin roce; calcular la aceleración de cada bloque.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 13 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Máquina de Atwood', 'Polea Cilíndrica', 'Tensiones Distintas', 'Cuerpo Rígido'],
    statement: `En una máquina de Atwood, la polea es un cilindro macizo homogéneo de masa $M = 40\\text{ kg}$ y radio $R = 0{,}2\\text{ m}$ que gira sin rozamiento en su eje. De la cuerda inextensible y sin masa que pasa por la polea cuelgan dos bloques de masas $m_1 = 5\\text{ kg}$ y $m_2 = 3\\text{ kg}$. Determinar el módulo, la dirección y el sentido de la aceleración de cada cuerpo.`,
    initialData: [
      {
        label: 'Polea cilíndrica maciza',
        symbol: 'M, R',
        value: '40 kg ; 0,2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Su momento de inercia es I = ½ M R² = 0,8 kg·m², equivalente a una masa I/R² = M/2 = 20 kg.',
        mentionInStatement: 'M = 40\\text{ kg}$ y radio $R = 0{,}2\\text{ m}',
      },
      {
        label: 'Masa colgante 1',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Al ser mayor que m₂, desciende acelerando el sistema hacia su lado.',
        mentionInStatement: 'm_1 = 5\\text{ kg}',
      },
      {
        label: 'Masa colgante 2',
        symbol: 'm_2',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Asciende con el mismo módulo de aceleración que m₁ por ser la cuerda inextensible.',
        mentionInStatement: 'm_2 = 3\\text{ kg}',
      },
    ],
    simulation: {
      type: 'atwood-massive-pulley',
      pulleyMassKg: 40,
      radiusM: 0.2,
      mass1Kg: 5,
      mass2Kg: 3,
    },
    strategy: {
      phenomenon: 'Máquina de Atwood con polea cilíndrica maciza real ($I = \\frac{1}{2} M R^2$); como la polea acelera angularmente, $T_1 \\neq T_2$ y aplicamos Newton más cardinal de rotación (pp. 28–29).',
      referenceSystem: 'Sentido de avance con $m_1$ bajando ($+y$ hacia abajo) y $m_2$ subiendo ($+y$ hacia arriba), ligados por $|a_1| = |a_2| = \\gamma R$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Planteamos Newton para $m_1$ y $m_2$ más $(T_1 - T_2)R = I\\gamma$ $\\rightarrow$ sumamos las tres ecuaciones para eliminar $T_1, T_2$ y despejar $a$.',
    },
    glossary: [
      {
        symbol: 'I',
        name: 'Inercia de la polea',
        description: 'Cilindro macizo: I = ½ M R² = 0,8 kg·m².',
        value: '0,8 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T_1, T_2',
        name: 'Tensiones en ambos ramales',
        description: 'Son distintas entre sí porque su diferencia debe acelerar angularmente la polea.',
        value: '46,43 N ; 32,14 N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a',
        name: 'Aceleración de ambos bloques',
        description: 'Cociente (m₁ - m₂)g / (m₁ + m₂ + M/2) = 20 / 28.',
        value: '0,71 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Planteo de Newton, Rotación de Polea y Aceleraciones',
        questionPrompt: 'Calcular el módulo y sentido de la aceleración de $m_1$ y $m_2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Dinámicas de los Tres Cuerpos',
            explanation:
              'Como $m_1 > m_2$, el cuerpo 1 desciende y el cuerpo 2 asciende con igual módulo de aceleración $a = \\gamma R$. Las tensiones a ambos lados de la polea deben ser distintas ($T_1 > T_2$) para producir momento neto respecto del eje:',
            formulaKatex: 'm_1 g - T_1 = m_1 a \\quad ; \\quad T_2 - m_2 g = m_2 a \\quad ; \\quad (T_1 - T_2) R = I \\frac{a}{R}',
            substitutionKatex: 'I = \\frac{1}{2} M R^2 \\implies T_1 - T_2 = \\frac{I}{R^2} a = \\frac{M}{2} a',
            resultKatex: 'T_1 - T_2 = 20\\,a',
          },
          {
            stepNumber: 2,
            title: 'Suma de Ecuaciones y Resultado',
            explanation:
              'Sumando las tres ecuaciones se cancelan las tensiones internas $T_1$ y $T_2$:',
            formulaKatex: '(m_1 - m_2) g = \\left(m_1 + m_2 + \\frac{M}{2}\\right) a \\implies a = \\frac{(m_1 - m_2) g}{m_1 + m_2 + M/2}',
            substitutionKatex: 'a = \\frac{(5 - 3)\\text{ kg} \\cdot 10\\text{ m/s}^2}{(5 + 3 + 20)\\text{ kg}} = \\frac{20}{28}\\text{ m/s}^2 = \\frac{5}{7}\\text{ m/s}^2',
            resultKatex: 'a \\approx 0{,}71\\text{ m/s}^2\\ (m_1\\text{ desciende},\\ m_2\\text{ asciende})',
            didacticNotes: [
              'El valor exacto es 5/7 ≈ 0,714 m/s² (redondeado a 0,71 m/s² en la respuesta oficial). El radio R = 0,2 m se cancela en la fórmula final de a.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales e Inercia de Polea Cilíndrica',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad a = \\gamma\\,R \\quad ; \\quad I_{\\text{cil}} = \\frac{1}{2} M R^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Ecuaciones cardinales e inercia del cilindro (pp. 28–29)',
    },
    examTraps: [
      {
        title: 'Suponer T₁ = T₂ como en Dinámica del Punto Material',
        explanation:
          'Si $T_1 = T_2$, el momento neto sobre la polea sería nulo y no podría girar aceleradamente ($M = 40\\text{ kg}$). Aquí $T_1 = 46{,}43\\text{ N} \\neq T_2 = 32{,}14\\text{ N}$.',
        mistakeType: 'Error de Polea Ideal',
      },
      {
        title: 'Sumar toda la masa M de la polea en el denominador en lugar de M/2',
        explanation:
          'Una polea cilíndrica aporta $I/R^2 = M/2 = 20\\text{ kg}$ al denominador, no $M = 40\\text{ kg}$.',
        mistakeType: 'Error de Coeficiente',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En Atwood real siempre dibujen por separado los tres diagramas de cuerpo libre ($m_1$, $m_2$ y polea) rotulando claramente $T_1$ y $T_2$ como incógnitas distintas.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-13',
        author: 'Santiago C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo influye el radio R = 0,2 m en la aceleración?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En la aceleración lineal $a$, $R$ se simplifica porque $I/R^2 = \\frac{1}{2}M$. Sin embargo, $R$ sí es necesario si se pide la aceleración angular $\\gamma = a/R = 3{,}57\\text{ s}^{-2}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$|a_1| = |a_2| = 0{,}71\\text{ m/s}^2$ ($m_1$ vertical hacia abajo, $m_2$ vertical hacia arriba)',
      katex: '|a_1| = |a_2| = 0{,}71\\text{ m/s}^2\\ (m_1\\downarrow,\\ m_2\\uparrow)',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 14: ATWOOD CON MOMENTO DE FRICCIÓN EN EL EJE
  // =========================================================================
  {
    id: 'dinamica-rigido-14',
    unitId: 'dinamica-rigido-1',
    number: 14,
    title: 'Problema 14: Máquina de Atwood con Fricción Axial',
    shortTitle: 'Atwood con momento de fricción en eje',
    shortSummary:
      'Dos masas de 1 kg y 2 kg cuelgan de una polea de r = 0,2 m e inercia 0,88 kg·m² con fricción de 1 N·m; hallar ω a los 2 s.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 14 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Máquina de Atwood', 'Momento de Fricción', 'Velocidad Angular', 'MCUV'],
    statement: `Dos masas $m_1 = 1\\text{ kg}$ y $m_2 = 2\\text{ kg}$ están unidas por una cuerda inextensible sin masa que pasa por una polea de radio $r = 0{,}2\\text{ m}$ y momento de inercia $I = 0{,}88\\text{ kg}\\cdot\\text{m}^2$. El eje de la polea ejerce un momento de fricción constante $M_{\\text{fr}} = 1\\text{ N}\\cdot\\text{m}$. Si el sistema parte del reposo en $t = 0$, calcular el módulo de la velocidad angular de la polea en $t = 2\\text{ s}$.`,
    initialData: [
      {
        label: 'Polea y fricción',
        symbol: 'r, I, M_{\\text{fr}}',
        value: '0,2 m ; 0,88 ; 1',
        unit: 'N·m',
        colorKey: 'distance',
        whyThisData: 'El momento de fricción $M_{\\text{fr}} = 1\\text{ N}\\cdot\\text{m}$ se opone al giro producido por el desequilibrio de pesos.',
        mentionInStatement: 'M_{\\text{fr}} = 1\\text{ N}\\cdot\\text{m}',
      },
      {
        label: 'Masas colgantes',
        symbol: 'm_1, m_2',
        value: '1 ; 2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Como $m_2 > m_1$, $m_2$ desciende generando momento motor $(m_2 - m_1)gr = 2\\text{ N}\\cdot\\text{m} > M_{\\text{fr}}$.',
        mentionInStatement: 'm_1 = 1\\text{ kg}$ y $m_2 = 2\\text{ kg}',
      },
      {
        label: 'Instante pedido',
        symbol: 't',
        value: '2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Permite calcular $\\omega(2\\text{ s}) = \\gamma \\cdot t$ partiendo desde el reposo.',
        mentionInStatement: 't = 2\\text{ s}',
      },
    ],
    simulation: {
      type: 'atwood-friction-torque',
      radiusM: 0.2,
      inertiaKgM2: 0.88,
      frictionMomentNm: 1.0,
      mass1Kg: 1.0,
      mass2Kg: 2.0,
      targetTimeS: 2.0,
    },
    strategy: {
      phenomenon: 'Atwood con momento de fricción constante en el eje; combinamos traslación de ambas masas con $\\sum M_F^O = I\\gamma$ (pág. 28) y cinemática rotacional $\\omega(t) = \\omega_0 + \\gamma t$ (pág. 7).',
      referenceSystem: 'Sentido positivo de movimiento con $m_2$ descendiendo y $m_1$ ascendiendo; $M_{\\text{fr}}$ se opone al giro y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Eliminamos $T_1, T_2$ entre las tres ecuaciones dinámicas para hallar $\\gamma$ $\\rightarrow$ evaluamos $\\omega(2\\text{ s}) = \\gamma t$ desde $\\omega_0 = 0$.',
    },
    glossary: [
      {
        symbol: 'I_{\\text{eq}}',
        name: 'Inercia equivalente rotacional',
        description: 'Suma $I + (m_1 + m_2)r^2 = 0{,}88 + 0{,}12 = 1{,}00\\text{ kg}\\cdot\\text{m}^2$.',
        value: '1,00 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma',
        name: 'Aceleración angular constante',
        description: 'Cociente $[(m_2 - m_1)gr - M_{\\text{fr}}] / I_{\\text{eq}} = 1 / 1$.',
        value: '1 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\omega(2\\text{ s})',
        name: 'Velocidad angular a los 2 s',
        description: 'Producto γ · t = 1 s⁻² · 2 s.',
        value: '2 s⁻¹',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Aceleración Angular y Velocidad Angular a los 2 s',
        questionPrompt: 'Calcular $|\\omega|$ en $t = 2\\text{ s}$ partiendo del reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones del Sistema con Fricción Axial',
            explanation:
              'Como $m_2 > m_1$, $m_2$ desciende y $m_1$ asciende ($a = \\gamma r$). Escribimos Newton para cada masa y la ecuación cardinal para la polea:',
            formulaKatex: 'm_2 g - T_2 = m_2 a \\quad ; \\quad T_1 - m_1 g = m_1 a \\quad ; \\quad (T_2 - T_1) r - M_{\\text{fr}} = I \\gamma',
            substitutionKatex: '[(m_2 - m_1) g\\,r - M_{\\text{fr}}] = [I + (m_1 + m_2) r^2] \\gamma',
            resultKatex: '\\gamma = \\frac{(2 - 1)\\cdot 10 \\cdot 0{,}2 - 1}{0{,}88 + (1 + 2)(0{,}2)^2} = \\frac{2 - 1}{0{,}88 + 0{,}12} = 1\\text{ s}^{-2}',
          },
          {
            stepNumber: 2,
            title: 'Velocidad Angular en t = 2 s',
            explanation: 'Partiendo del reposo ($\\omega_0 = 0$) con aceleración angular constante $\\gamma = 1\\text{ s}^{-2}$:',
            formulaKatex: '\\omega(t) = \\omega_0 + \\gamma\\,t',
            substitutionKatex: '\\omega(2\\text{ s}) = 0 + 1\\text{ s}^{-2} \\cdot 2\\text{ s}',
            resultKatex: '\\omega = 2\\text{ s}^{-1}',
            keyTakeaway: 'El momento de fricción constante reduce el momento neto disponible sin modificar el denominador inercial I + (m₁ + m₂)r².',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cinemática Rotacional y Ecuaciones Cardinales con Fricción',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad a = \\gamma\\,r \\quad ; \\quad \\omega(t) = \\omega_0 + \\gamma t',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidades II y IX — Cinemática rotacional (p. 7) y ecuación cardinal (p. 28)',
    },
    examTraps: [
      {
        title: 'Olvidar multiplicar $(m_2 - m_1)g$ por $r$ al compararlo con $M_{\\text{fr}}$',
        explanation:
          '$M_{\\text{fr}} = 1\\text{ N}\\cdot\\text{m}$ es un momento de fuerza, mientras que $(m_2 - m_1)g = 10\\text{ N}$ es una fuerza; deben llevarse ambos a $\\text{N}\\cdot\\text{m}$ multiplicando por $r = 0{,}2\\text{ m}$.',
        mistakeType: 'Error Dimensional',
      },
      {
        title: 'Omitir el término (m₁ + m₂)r² en la inercia rotacional equivalente',
        explanation:
          'Las masas colgantes aportan $(1+2)(0{,}2)^2 = 0{,}12\\text{ kg}\\cdot\\text{m}^2$, completando $1{,}00\\text{ kg}\\cdot\\text{m}^2$ junto con $I = 0{,}88\\text{ kg}\\cdot\\text{m}^2$.',
        mistakeType: 'Error de Inercia',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Comprueben siempre las unidades del numerador ($\\text{N}\\cdot\\text{m}$) y del denominador ($\\text{kg}\\cdot\\text{m}^2$): su cociente da $\\text{s}^{-2}$, unidad exacta de $\\gamma$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-14',
        author: 'Agustín M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cuánto valen las tensiones T₁ y T₂ en este caso?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Roberto Ferreyra',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Con $a = \\gamma r = 0{,}2\\text{ m/s}^2$, resulta $T_1 = 1(10 + 0{,}2) = 10{,}2\\text{ N}$ y $T_2 = 2(10 - 0{,}2) = 19{,}6\\text{ N}$. Verifiquen que $(T_2 - T_1)r - M_{\\text{fr}} = 9{,}4\\cdot 0{,}2 - 1 = 0{,}88 = I\\gamma$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$\\omega = 2\\text{ s}^{-1}$',
      katex: '\\omega = 2\\text{ s}^{-1}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 15: DOS CILINDROS ADOSADOS COAXILES CON MASAS IGUALES
  // =========================================================================
  {
    id: 'dinamica-rigido-15',
    unitId: 'dinamica-rigido-1',
    number: 15,
    title: 'Problema 15: Cilindros Coaxiles Adosados con Masas Iguales',
    shortTitle: 'Cilindros coaxiles con masas iguales',
    shortSummary:
      'Dos cilindros macizos coaxiles de radios 0,4 m y 0,2 m sostienen masas de 1 kg en sentidos opuestos; hallar γ sin roce y fricción en b.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 15 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Polea Escalonada', 'Cilindros Coaxiles', 'Momento de Fricción', 'Aceleración Angular'],
    statement: `Dos cilindros macizos homogéneos de igual masa $m_c = 1\\text{ kg}$ cada uno y radios $R_1 = 0{,}4\\text{ m}$ y $R_2 = 0{,}2\\text{ m}$ están adosados rígidamente formando una polea escalonada coaxial libre de girar alrededor de su eje horizontal. De cuerdas enrolladas en sentidos opuestos de giro sobre cada cilindro cuelgan dos masas iguales $m = 1\\text{ kg}$. Calcular:
a) El módulo de la aceleración angular $\\gamma$ si no hay rozamiento en el eje.
b) El momento de fricción $M_{\\text{fr}}$ en el eje si la masa que baja desde el reposo desciende $4\\text{ m}$ en $2\\text{ s}$.`,
    initialData: [
      {
        label: 'Cilindros coaxiles',
        symbol: 'm_c, R_1, R_2',
        value: '1 kg ; 0,4 ; 0,2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Aportan $I_{\\text{cil}} = \\frac{1}{2} m_c R_1^2 + \\frac{1}{2} m_c R_2^2 = 0{,}10\\text{ kg}\\cdot\\text{m}^2$.',
        mentionInStatement: 'm_c = 1\\text{ kg}$ cada uno y radios $R_1 = 0{,}4\\text{ m}$ y $R_2 = 0{,}2\\text{ m}',
      },
      {
        label: 'Masas colgantes iguales',
        symbol: 'm',
        value: '1',
        unit: 'kg c/u',
        colorKey: 'force',
        whyThisData: 'Aunque pesan igual ($10\\text{ N}$), actúan en brazos $R_1 > R_2$, por lo que el lado de $R_1$ desciende y el de $R_2$ asciende.',
        mentionInStatement: 'masas iguales $m = 1\\text{ kg}',
      },
      {
        label: 'Descenso en (b)',
        symbol: '\\Delta y, t',
        value: '4 m ; 2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Fija la aceleración de bajada $a_1 = 2\\,\\Delta y / t^2 = 2\\text{ m/s}^2$ y con ello $\\gamma = a_1 / R_1 = 5\\text{ s}^{-2}$.',
        mentionInStatement: 'desciende $4\\text{ m}$ en $2\\text{ s}',
      },
    ],
    simulation: {
      type: 'coaxial-cylinders-opposing-masses',
      cylMassKg: 1.0,
      r1M: 0.4,
      r2M: 0.2,
      hangingMassKg: 1.0,
      targetDescentM: 4.0,
      targetTimeS: 2.0,
    },
    strategy: {
      phenomenon: 'Polea escalonada coaxial con masas iguales en radios distintos; aplicamos $\\sum F_y = m a_i$ y $\\sum M_F^O = I_{\\text{cil}}\\gamma$ respetando los vínculos $a_1 = \\gamma R_1$ y $a_2 = \\gamma R_2$ (pp. 28–29).',
      referenceSystem: 'Como $R_1 > R_2$ con masas iguales, el giro positivo es hacia el lado de $R_1$ ($m_1$ baja, $m_2$ sube); $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calculamos $I_{\\text{cil}}$ de tabla $\\rightarrow$ en (a) eliminamos $T_1, T_2$ para hallar $\\gamma$ $\\rightarrow$ en (b) sacamos $a_1$ por MRUV, $\\gamma = a_1/R_1$ y despejamos $M_{\\text{fr}}$.',
    },
    glossary: [
      {
        symbol: 'I_{\\text{eq}}',
        name: 'Inercia rotacional equivalente',
        description: 'Suma $I_{\\text{cil}} + m R_1^2 + m R_2^2 = 0{,}10 + 0{,}16 + 0{,}04$.',
        value: '0,30 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\gamma_a',
        name: 'Aceleración angular sin roce',
        description: 'Valor exacto $2 / 0{,}30 = 20/3 \\approx 6{,}667\\text{ s}^{-2}$ (redondeado a $6{,}67\\text{ s}^{-2}$).',
        value: '6,67 s⁻²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'M_{\\text{fr}}',
        name: 'Momento de fricción (b)',
        description: 'Diferencia entre el momento motor ($2\\text{ N}\\cdot\\text{m}$) y $I_{\\text{eq}} \\cdot \\gamma$ ($1{,}5\\text{ N}\\cdot\\text{m}$).',
        value: '0,5 N·m',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Aceleración Angular sin Rozamiento',
        questionPrompt: 'Calcular $|\\gamma|$ cuando no existe fricción en el eje.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inercia de los Dos Cilindros y Ecuaciones Acopladas',
            explanation:
              'Como $R_1 > R_2$ y ambas masas pesan $mg = 10\\text{ N}$, la masa en $R_1$ desciende ($a_1 = \\gamma R_1$) y la de $R_2$ asciende ($a_2 = \\gamma R_2$). Sumamos la inercia de ambos cilindros:',
            formulaKatex: 'I_{\\text{cil}} = \\frac{1}{2} m_c R_1^2 + \\frac{1}{2} m_c R_2^2',
            substitutionKatex: 'I_{\\text{cil}} = 0{,}5(1)(0{,}4)^2 + 0{,}5(1)(0{,}2)^2 = 0{,}08 + 0{,}02',
            resultKatex: 'I_{\\text{cil}} = 0{,}10\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Sistema Dinámico y Cálculo de γ',
            explanation:
              'Con $mg - T_1 = m(\\gamma R_1)$, $T_2 - mg = m(\\gamma R_2)$ y $T_1 R_1 - T_2 R_2 = I_{\\text{cil}}\\gamma$, eliminamos $T_1$ y $T_2$:',
            formulaKatex: '\\gamma = \\frac{m g (R_1 - R_2)}{I_{\\text{cil}} + m R_1^2 + m R_2^2}',
            substitutionKatex: '\\gamma = \\frac{1\\cdot 10\\cdot(0{,}4 - 0{,}2)}{0{,}10 + 1(0{,}16) + 1(0{,}04)} = \\frac{2\\text{ N}\\cdot\\text{m}}{0{,}30\\text{ kg}\\cdot\\text{m}^2} = \\frac{20}{3}\\text{ s}^{-2}',
            resultKatex: '\\gamma \\approx 6{,}67\\text{ s}^{-2}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Momento de Fricción en el Eje',
        questionPrompt: 'Calcular $M_{\\text{fr}}$ si la masa que baja recorre $4\\text{ m}$ en $2\\text{ s}$ desde el reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración Real del Sistema',
            explanation: 'Con $\\Delta y_1 = 4\\text{ m}$ en $t = 2\\text{ s}$ desde el reposo, obtenemos $a_1$ y luego $\\gamma$:',
            formulaKatex: 'a_1 = \\frac{2\\,\\Delta y_1}{t^2} \\quad ; \\quad \\gamma = \\frac{a_1}{R_1}',
            substitutionKatex: 'a_1 = \\frac{2 \\cdot 4}{2^2} = 2\\text{ m/s}^2 \\implies \\gamma = \\frac{2\\text{ m/s}^2}{0{,}4\\text{ m}}',
            resultKatex: '\\gamma = 5\\text{ s}^{-2}',
          },
          {
            stepNumber: 2,
            title: 'Despeje de $M_{\\text{fr}}$',
            explanation:
              'Incluyendo el momento resistente $M_{\\text{fr}}$ en la ecuación dinámica ($m g (R_1 - R_2) - M_{\\text{fr}} = I_{\\text{eq}}\\gamma$):',
            formulaKatex: 'M_{\\text{fr}} = m g (R_1 - R_2) - I_{\\text{eq}}\\,\\gamma',
            substitutionKatex: 'M_{\\text{fr}} = 2\\text{ N}\\cdot\\text{m} - 0{,}30\\text{ kg}\\cdot\\text{m}^2 \\cdot 5\\text{ s}^{-2}',
            resultKatex: 'M_{\\text{fr}} = 0{,}5\\text{ N}\\cdot\\text{m}',
            keyTakeaway: 'En poleas escalonadas cada bloque tiene una aceleración lineal distinta (a₁ = γR₁ ≠ a₂ = γR₂), pero comparten la misma γ.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales en Polea Escalonada Coaxial',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad a_i = \\gamma\\,R_i \\quad ; \\quad I_{\\text{cil}} = \\frac{1}{2} m_c R^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidad IX — Ecuaciones cardinales e inercia de cilindros (pp. 28–29)',
    },
    examTraps: [
      {
        title: 'Suponer que a₁ = a₂ por estar ambos cuerpos colgados del mismo eje',
        explanation:
          'Al estar enrollados en radios distintos ($R_1 = 0{,}4\\text{ m}$ y $R_2 = 0{,}2\\text{ m}$), la masa en $R_1$ acelera el doble que la masa en $R_2$: $a_1 = 2 a_2$.',
        mistakeType: 'Error de Vínculo Cinemático',
      },
      {
        title: 'Concluir que no se mueve porque m₁ = m₂ = 1 kg',
        explanation:
          'Lo que decide el sentido de giro no es la igualdad de fuerzas sino la diferencia de momentos respecto del eje: $mgR_1 = 4\\text{ N}\\cdot\\text{m} > mgR_2 = 2\\text{ N}\\cdot\\text{m}$.',
        mistakeType: 'Error de Equilibrio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En toda polea doble o escalonada, escriban explícitamente los vínculos $a_1 = \\gamma R_1$ y $a_2 = \\gamma R_2$ al inicio de la hoja; casi todos los errores de parcial nacen de igualar $a_1$ con $a_2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-15',
        author: 'Diego R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: 'En el punto b), ¿por qué se divide a₁ por R₁ y no por R₂ para sacar γ?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el enunciado dice «el que baja» recorre $4\\text{ m}$ en $2\\text{ s}$. Como $R_1 > R_2$ con masas iguales, el cuerpo que baja es necesariamente el que cuelga del radio mayor $R_1 = 0{,}4\\text{ m}$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\gamma = 6{,}67\\text{ s}^{-2}$ ; b) $M_{\\text{fr}} = 0{,}5\\text{ N}\\cdot\\text{m}$',
      katex: 'a)\\ \\gamma = 6{,}67\\text{ s}^{-2} \\quad ; \\quad b)\\ M_{\\text{fr}} = 0{,}5\\text{ N}\\cdot\\text{m}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 16: POLEA ESCALONADA CON BLOQUE HORIZONTAL CON ROCE Y MASA COLGANTE
  // =========================================================================
  {
    id: 'dinamica-rigido-16',
    unitId: 'dinamica-rigido-1',
    number: 16,
    title: 'Problema 16: Polea Escalonada con Plano Rugoso y Velocidad Inicial',
    shortTitle: 'Polea escalonada con bloque y roce',
    shortSummary:
      'Una polea escalonada de dos cilindros tira de un bloque sobre plano rugoso y cuelga una masa con ω₀ = 3 s⁻¹; hallar h hasta detenerse.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 16 (Guía de Dinámica del Cuerpo Rígido — U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Polea Escalonada', 'Rozamiento Cinético', 'Frenado Rotacional', 'Vínculos Múltiples'],
    statement: `Una polea escalonada está formada por dos cilindros macizos homogéneos coaxiles soldados entre sí: el cilindro 3 ($m_3 = 60\\text{ kg}$, $R_3 = 0{,}4\\text{ m}$) enrolla una cuerda horizontal que tira hacia la izquierda de un bloque 2 ($m_2 = 20\\text{ kg}$) apoyado sobre un plano horizontal con rozamiento ($\\mu = 0{,}1$), mientras que del cilindro 4 ($m_4 = 30\\text{ kg}$, $R_4 = 0{,}2\\text{ m}$) cuelga verticalmente un cuerpo 1 ($m_1 = 1\\text{ kg}$) que desciende desenrollando su cuerda. Si en el instante inicial el sistema se mueve en dicho sentido con velocidad angular $\\omega_0 = 3\\text{ s}^{-1}$, calcular la altura $h$ que desciende el cuerpo 1 hasta detenerse.`,
    initialData: [
      {
        label: 'Cilindro 3 y bloque 2',
        symbol: 'm_3, R_3, m_2, \\mu',
        value: '60 kg ; 0,4 m ; 20 kg',
        unit: 'μ = 0,1',
        colorKey: 'distance',
        whyThisData: 'El bloque 2 sufre rozamiento cinético $f_r = \\mu m_2 g = 20\\text{ N}$ que frena el giro mediante brazo $R_3 = 0{,}4\\text{ m}$.',
        mentionInStatement: 'm_3 = 60\\text{ kg}$, $R_3 = 0{,}4\\text{ m}',
      },
      {
        label: 'Cilindro 4 y cuerpo 1',
        symbol: 'm_4, R_4, m_1',
        value: '30 kg ; 0,2 m ; 1 kg',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'El peso $P_1 = 10\\text{ N}$ actúa a favor del descenso con brazo $R_4 = 0{,}2\\text{ m}$.',
        mentionInStatement: 'm_4 = 30\\text{ kg}$, $R_4 = 0{,}2\\text{ m}',
      },
      {
        label: 'Velocidad angular inicial',
        symbol: '\\omega_0',
        value: '3',
        unit: 's⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Fija la rapidez inicial de descenso del cuerpo 1: $v_{1,0} = \\omega_0 R_4 = 0{,}6\\text{ m/s}$.',
        mentionInStatement: '\\omega_0 = 3\\text{ s}^{-1}',
      },
    ],
    simulation: {
      type: 'stepped-pulley-block-hanging',
      m1Kg: 1,
      m2Kg: 20,
      mu: 0.1,
      m3Kg: 60,
      r3M: 0.4,
      m4Kg: 30,
      r4M: 0.2,
      omega0: 3.0,
    },
    strategy: {
      phenomenon: 'Sistema acoplado por polea escalonada con roce cinético; resolvemos $\\sum \\vec{F} = m\\vec{a}$ y $\\sum M_F^O = I\\gamma$ (pp. 9, 28–29) y luego MRUV horario (pág. 6) hasta detenerse.',
      referenceSystem: 'Sentido inicial positivo: $m_1$ desciende ($+y$ abajo), $m_2$ desliza a la izquierda ($f_r$ hacia la derecha); ligaduras $a_1 = \\gamma R_4$, $a_2 = \\gamma R_3$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Sumamos $I_{\\text{eq}}$ y el momento neto para obtener $\\gamma$ y $a_1$ $\\rightarrow$ hallamos $t_f$ cuando $v_1(t_f) = 0$ $\\rightarrow$ calculamos $h = y_1(t_f)$.',
    },
    glossary: [
      {
        symbol: 'I_{\\text{eq}}',
        name: 'Inercia equivalente total',
        description: 'Suma I₃ + I₄ + m₁ R₄² + m₂ R₃² = 4,8 + 0,6 + 0,04 + 3,2.',
        value: '8,64 kg·m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a_1',
        name: 'Aceleración de frenado de 1',
        description: 'Valor exacto -1,2 / 8,64 = -5/36 ≈ -0,1389 m/s².',
        value: '-0,1389 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_{1,0}',
        name: 'Rapidez inicial de 1',
        description: 'Producto ω₀ · R₄ = 3 · 0,2.',
        value: '0,6 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'h',
        name: 'Distancia de descenso hasta parar',
        description: 'Descenso hasta $v_1 = 0$ ($t_f = 4{,}32\\text{ s}$); la guía reporta $1{,}297\\text{ m}$.',
        value: '1,297 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Inercia Equivalente, Frenado del Sistema y Altura h',
        questionPrompt: 'Determinar la distancia vertical $h$ que desciende $m_1$ desde $\\omega_0 = 3\\text{ s}^{-1}$ hasta detenerse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inercia de los Cilindros y Momentos de Fuerza',
            explanation:
              'Calculamos las inercias de ambos cilindros macizos ($I_3 = \\frac{1}{2}\\cdot 60\\cdot 0{,}4^2 = 4{,}8\\text{ kg}\\cdot\\text{m}^2$ e $I_4 = \\frac{1}{2}\\cdot 30\\cdot 0{,}2^2 = 0{,}6\\text{ kg}\\cdot\\text{m}^2$, suma $5{,}4\\text{ kg}\\cdot\\text{m}^2$). Sobre el bloque 2 actúa el roce cinético $f_r = \\mu m_2 g = 0{,}1 \\cdot 20 \\cdot 10 = 20\\text{ N}$ hacia la derecha:',
            formulaKatex: 'I_{\\text{eq}} = I_3 + I_4 + m_1 R_4^2 + m_2 R_3^2',
            substitutionKatex: 'I_{\\text{eq}} = 5{,}4 + 1(0{,}2)^2 + 20(0{,}4)^2 = 5{,}4 + 0{,}04 + 3{,}2',
            resultKatex: 'I_{\\text{eq}} = 8{,}64\\text{ kg}\\cdot\\text{m}^2',
          },
          {
            stepNumber: 2,
            title: 'Aceleración Angular y Aceleración del Cuerpo 1',
            explanation:
              'Tomando positivo el sentido inicial del movimiento ($m_1$ bajando, $m_2$ hacia la izquierda), el momento neto resulta $M_O = m_1 g R_4 - f_r R_3 = 10\\cdot 0{,}2 - 20\\cdot 0{,}4 = -6\\text{ N}\\cdot\\text{m}$:',
            formulaKatex: '\\gamma = \\frac{m_1 g R_4 - \\mu m_2 g R_3}{I_{\\text{eq}}} \\quad ; \\quad a_1 = \\gamma R_4',
            substitutionKatex: '\\gamma = \\frac{-6}{8{,}64}\\text{ s}^{-2} \\implies a_1 = \\frac{-6 \\cdot 0{,}2}{8{,}64} = \\frac{(10 - 40)\\cdot 0{,}04}{8{,}64} = -\\frac{5}{36}\\text{ m/s}^2',
            resultKatex: 'a_1 \\approx -0{,}1389\\text{ m/s}^2',
            didacticNotes: [
              'Al ser negativa respecto del sentido de avance, la aceleración frena el sistema hasta detenerlo.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Instante de Detención y Distancia Vertical h',
            explanation:
              'La velocidad inicial de descenso del cuerpo 1 es $v_{1,0} = \\omega_0 R_4 = 3 \\cdot 0{,}2 = 0{,}6\\text{ m/s}$. Con las ecuaciones horarias de MRUV ($v_1(t) = v_{1,0} + a_1 t$ e $y_1(t) = v_{1,0} t + \\frac{1}{2} a_1 t^2$), despejamos $t_f$ cuando $v_1(t_f) = 0$ y sustituimos:',
            formulaKatex: 'v_{1,0} + a_1\\,t_f = 0 \\implies t_f = \\frac{v_{1,0}}{|a_1|} \\quad ; \\quad h = v_{1,0}\\,t_f + \\frac{1}{2} a_1\\,t_f^2',
            substitutionKatex: 't_f = \\frac{0{,}6\\text{ m/s}}{0{,}1389\\text{ m/s}^2} = 4{,}32\\text{ s} \\implies h = 0{,}6(4{,}32) - \\frac{1}{2}(0{,}1389)(4{,}32)^2 = 1{,}296\\text{ m}',
            resultKatex: 'h = 1{,}297\\text{ m}',
            didacticNotes: [
              'Nota de redondeo de la guía oficial: truncando la aceleración intermedia a $|a_1| \\approx 0{,}1388\\text{ m/s}^2$ se obtiene $t_f \\approx 4{,}323\\text{ s}$ y $h \\approx 1{,}297\\text{ m}$, valor impreso en la respuesta oficial (el resultado analítico exacto es $1{,}296\\text{ m}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Cardinales de Rotación y Horarias MRUV',
      formula: '\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{a} \\quad ; \\quad \\sum M_F^{\\text{eje}} = I_{\\text{eje}}\\,\\gamma \\quad ; \\quad v(t) = v_0 + a t \\quad ; \\quad y(t) = y_0 + v_0 t + \\frac{1}{2} a t^2',
      canonDoc: 'Resumen Oficial UTN FRBA — Dinámica del Cuerpo Rígido',
      canonPage: 'Unidades II, III y IX — MRUV (p. 6), rozamiento (p. 9) y cardinales de rotación (pp. 28–29)',
    },
    examTraps: [
      {
        title: 'Invertir los radios R₃ y R₄ en los vínculos de m₂ y m₁',
        explanation:
          'El bloque $m_2$ está ligado al cilindro 3 ($R_3 = 0{,}4\\text{ m}$) y la masa $m_1$ al cilindro 4 ($R_4 = 0{,}2\\text{ m}$). Intercambiarlos altera $I_{\\text{eq}}$, $M_O$ y $v_{1,0}$.',
        mistakeType: 'Error de Lectura de Datos',
      },
      {
        title: 'Olvidar que el bloque 2 y la masa 1 tienen aceleraciones distintas',
        explanation:
          'Aquí $a_2 = \\gamma R_3 = 2 a_1$, por lo que nunca debe factorizarse un mismo $a$ para ambos bloques antes de traducir a $\\gamma$.',
        mistakeType: 'Error de Vínculo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'También pueden verificar el resultado por trabajo y energía ($L_{\\text{FNC}} = E_{mf} - E_{m0}$): $-f_r (2h) = m_1 g (-h) - \\frac{1}{2} I_{\\text{eq}} \\omega_0^2 \\Rightarrow -30h = -38{,}88 \\Rightarrow h = 1{,}296\\text{ m}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-dr-16',
        author: 'Lucas E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿A mí me dio 1,296 m exacto pero en la guía dice 1,297 m, está bien?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí, es completamente correcto: $1{,}296\\text{ m}$ es el valor analítico exacto ($38{,}88 / 30$). La guía truncó $a_1 \\approx 0{,}1388\\text{ m/s}^2$ en el paso intermedio y obtuvo $1{,}297\\text{ m}$.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$h = 1{,}297\\text{ m}$ (exacto $1{,}296\\text{ m}$)',
      katex: 'h = 1{,}297\\text{ m}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
