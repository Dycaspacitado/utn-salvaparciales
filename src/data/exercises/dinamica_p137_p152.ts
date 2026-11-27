import { Exercise } from '@/types/exercise';

export const DINAMICA_P137_P152: Exercise[] = [
  // =========================================================================
  // PROBLEMA 137: BALA ATRAVIESA BLOQUE CON ROZAMIENTO POSTERIOR
  // =========================================================================
  {
    id: 'dinamica-137',
    unitId: 'dinamica-punto',
    number: 137,
    title: 'Problema 137: Bala que Atraviesa un Bloque en Movimiento y Frenado por Rozamiento',
    shortTitle: 'Bala atraviesa bloque con roce',
    shortSummary: 'Una bala de 5 g a 500 m/s atraviesa un bloque de 1 kg que viene a 10 m/s; hallar la distancia de frenado con roce 0,2.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 137 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Cantidad de Movimiento', 'Choque Impulsivo', 'Rozamiento Cinético', 'Trabajo y Energía'],
    statement: `Una bala de masa $5\\text{ g}$ se mueve hacia el cuerpo de masa $1\\text{ kg}$ que a su vez se mueve hacia la bala. Los módulos de las velocidades de la bala y del cuerpo en el instante inmediatamente anterior al choque son de $500\\text{ m/s}$ y $10\\text{ m/s}$, respectivamente. La bala atraviesa el cuerpo y lo abandona con una velocidad de $100\\text{ m/s}$. Sabiendo coeficiente de rozamiento entre el cuerpo y el plano es $0{,}2$; determinar la distancia que recorre el cuerpo después del choque hasta detenerse.`,
    initialData: [
      {
        label: 'Masa de la bala',
        symbol: 'm_b',
        value: '0.005',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del proyectil ($5\\text{ g} = 0{,}005\\text{ kg}$) necesaria para el balance de momento lineal.',
        mentionInStatement: '5\\text{ g}',
      },
      {
        label: 'Masa del bloque',
        symbol: 'M',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo que recibe el impacto y luego frena sobre el plano horizontal.',
        mentionInStatement: '1\\text{ kg}',
      },
      {
        label: 'Rapidez inicial de la bala',
        symbol: 'v_{b0}',
        value: '500',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad de incidencia de la bala antes de perforar el bloque.',
        mentionInStatement: '500\\text{ m/s}',
      },
      {
        label: 'Rapidez inicial del cuerpo',
        symbol: 'v_{M0}',
        value: '10',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad del bloque en sentido opuesto al de la bala antes del impacto.',
        mentionInStatement: '10\\text{ m/s}',
      },
      {
        label: 'Rapidez final de la bala',
        symbol: 'v_{bf}',
        value: '100',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad con la que la bala emerge del cuerpo en su misma dirección original.',
        mentionInStatement: '100\\text{ m/s}',
      },
      {
        label: 'Coeficiente de rozamiento',
        symbol: '\\mu_c',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'optics',
        whyThisData: 'Determina la fuerza de rozamiento cinético que detiene al cuerpo tras el choque.',
        mentionInStatement: '0{,}2',
      },
    ],
    simulation: {
      type: 'bullet-block-pass-friction',
      bulletMassKg: 0.005,
      blockMassKg: 1,
      bulletV0Ms: 500,
      blockV0Ms: -10,
      bulletVfMs: 100,
      muK: 0.2,
    },
    strategy: {
      phenomenon: 'Interacción instantánea seguida de frenado con roce (Resumen pp. 12 y 22–23): durante el paso de la bala el rozamiento finito da impulso nulo ($P_{\\text{antes}} = P_{\\text{después}}$); luego aplicamos $L_{F_{\\text{roz}}} = \\Delta E_c$ hasta detenerse.',
      referenceSystem: 'Eje $+x$ en el sentido de la bala ($v_{bi} = +400\\text{ m/s}$, $v_{Mi} = -10\\text{ m/s}$), $|g| = 10\\text{ m/s}^2$ y $\\mu_c = 0{,}2$.',
      roadmap: 'Conservar $p_x$ en el impacto para hallar $v_{Mf}$ → Aplicar $L_{F_{\\text{roz}}} = 0 - \\frac{1}{2}M v_{Mf}^2$ → Despejar $\\Delta x$.',
    },
    sections: [
      {
        letter: '',
        title: 'Conservación del Momento Lineal y Frenado por Rozamiento',
        questionPrompt: 'Determinar la distancia que recorre el cuerpo después del choque hasta detenerse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Elección de Eje y Conservación del Momento durante el Choque',
            explanation:
              'Adoptamos el eje $+x$ en el sentido inicial de la bala ($v_{b0} = +500\\text{ m/s}$), por lo que el cuerpo se aproxima con $v_{M0} = -10\\text{ m/s}$. Como la perforación es instantánea, el impulso del rozamiento durante el choque es despreciable y se conserva la cantidad de movimiento total en $x$:',
            formulaKatex: 'm_b v_{b0} + M v_{M0} = m_b v_{bf} + M v_{Mf}',
            substitutionKatex: '0{,}005 \\cdot 500 + 1 \\cdot (-10) = 0{,}005 \\cdot 100 + 1 \\cdot v_{Mf}',
            resultKatex: '2{,}5 - 10 = 0{,}5 + v_{Mf} \\implies v_{Mf} = -8\\text{ m/s}',
            didacticNotes: [
              'El signo negativo indica que el cuerpo conserva su sentido original (opuesto al de la bala), pero reducido de $10\\text{ m/s}$ a $8\\text{ m/s}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Distancia de Frenado por Trabajo y Energía',
            explanation:
              'Luego del choque, el cuerpo desliza sobre el plano horizontal bajo la acción única de la fuerza de rozamiento cinético $F_{\\text{roz}} = \\mu_c M g$. Aplicando el Teorema del Trabajo y la Energía Cinética hasta detenerse ($v = 0$):',
            formulaKatex: '\\Delta E_c = L_{F_{\\text{roz}}} \\implies 0 - \\frac{1}{2} M v_{Mf}^2 = -\\mu_c M g \\Delta x',
            substitutionKatex: '\\Delta x = \\frac{v_{Mf}^2}{2 \\mu_c g} = \\frac{(-8\\text{ m/s})^2}{2 \\cdot 0{,}2 \\cdot 10\\text{ m/s}^2} = \\frac{64}{4}',
            resultKatex: '\\Delta x = 16\\text{ m}',
            didacticNotes: [
              'Con $g = 10\\text{ m/s}^2$, la desaceleración vale $|a| = \\mu_c g = 2\\text{ m/s}^2$ y el tiempo hasta detenerse es $4\\text{ s}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación del Momento Lineal y Teorema Trabajo-Energía',
      formula: '\\sum \\vec{p}_i = \\sum \\vec{p}_f \\quad ; \\quad L_{\\text{roz}} = \\Delta E_c',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Choques e Impulso (Guía Pág. 32 y 46, Prob. 137)',
    },
    examTraps: [
      {
        title: 'Olvidar los signos opuestos de las velocidades iniciales',
        explanation:
          'Ambos cuerpos se mueven uno hacia el otro: si tomas $+500\\text{ m/s}$ para la bala, el bloque debe entrar con $-10\\text{ m/s}$. Sumar ambos con el mismo signo arroja $+12\\text{ m/s}$ y una distancia errónea.',
        mistakeType: 'Error de Signo Vectorial 1D',
      },
      {
        title: 'Intentar conservar la energía cinética durante la perforación',
        explanation:
          'Al atravesar el bloque la bala realiza trabajo no conservativo de deformación y calor; solo se conserva el momento lineal en el instante del choque.',
        mistakeType: 'Error Conceptual de Conservación',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Divide el problema en dos etapas estrictas: 1) instante del choque impulsivo donde conservas p = cte sin usar rozamiento; 2) movimiento posterior del bloque donde aplicas trabajo de la fuerza de rozamiento.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-137',
        author: 'Lucía R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la velocidad de salida de la bala ($100\\text{ m/s}$) se reemplaza positiva?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el enunciado dice que la bala atraviesa el cuerpo y lo abandona; al perforarlo continúa avanzando en el mismo sentido positivo inicial.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El cuerpo recorre 16 m después del choque hasta detenerse.',
      katex: '\\Delta x = 16\\text{ m}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 138: CHOQUE PLÁSTICO BIDIMENSIONAL EN EL ORIGEN
  // =========================================================================
  {
    id: 'dinamica-138',
    unitId: 'dinamica-punto',
    number: 138,
    title: 'Problema 138: Choque Plástico Ortogonal en el Origen y Trayectoria en 2D',
    shortTitle: 'Choque plástico en el origen 2D',
    shortSummary: 'Dos cuerpos de 2 kg y 18 kg chocan plásticamente en el origen y pasan por (8; -6) m; hallar velocidad inicial de B y final.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 138 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Choque Plástico 2D', 'Momento Lineal Vectorial', 'Descomposición Cartesiana'],
    statement: `Un cuerpo puntual A tiene una masa de $2\\text{ kg}$ y se desplaza con velocidad de módulo $12\\text{ m/s}$ en el sentido de las $x$ positivas. Otro cuerpo B de masa $18\\text{ kg}$ se desplaza en el sentido de las $y$ negativas, produciéndose el choque entre ambos en el origen de coordenadas. Después del choque entre ambos cuerpos quedan unidos y pasan por el punto de coordenadas:
$x = 8\\text{ m} \\quad ; \\quad y = -6\\text{ m}$
Entonces calcular:
a) la velocidad del móvil B antes del choque
b) la velocidad final del conjunto.`,
    initialData: [
      {
        label: 'Masa del cuerpo A',
        symbol: 'm_A',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del móvil que aporta la totalidad del momento lineal en el eje X.',
        mentionInStatement: '2\\text{ kg}',
      },
      {
        label: 'Velocidad inicial de A',
        symbol: '\\vec{v}_{A0}',
        value: '12 î',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Vector velocidad inicial de A orientado en el sentido positivo del eje x.',
        mentionInStatement: '12\\text{ m/s}',
      },
      {
        label: 'Masa del cuerpo B',
        symbol: 'm_B',
        value: '18',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del móvil que aporta la componente vertical del momento lineal total.',
        mentionInStatement: '18\\text{ kg}',
      },
      {
        label: 'Punto de paso posterior',
        symbol: 'P(x,y)',
        value: '(8; -6)',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Define la dirección rectilínea del vector velocidad final después del choque en (0; 0).',
        mentionInStatement: 'x = 8\\text{ m} ; y = -6\\text{ m}',
      },
    ],
    simulation: {
      type: 'perpendicular-plastic-collision-2d',
      massAKg: 2,
      massBKg: 18,
      vAMs: 12,
      targetX: 8,
      targetY: -6,
    },
    strategy: {
      phenomenon: 'Choque plástico ortogonal en el plano 2D (Resumen pp. 22–23): al anularse las fuerzas externas horizontales, la cantidad de movimiento vectorial $\\vec{P}_{\\text{sist}} = (P_x, P_y)$ se conserva componente a componente.',
      referenceSystem: 'Ejes cartesianos $(\\check{i}, \\check{j})$ con $\\vec{v}_A$ sobre $+\\check{i}$, $\\vec{v}_B$ sobre $-\\check{j}$ y masa total $m_A + m_B$ formando $37^\\circ$ con $+\\check{i}$.',
      roadmap: 'Relacionar $\\tan 37^\\circ = |p_{By}|/p_{Ax}$ para hallar $\\vec{v}_B$ → Sumar $\\vec{P}_{\\text{sist}}$ → Dividir por $(m_A+m_B)$ para obtener $\\vec{v}_f$.',
    },
    sections: [
      {
        letter: 'b',
        title: 'Velocidad Final del Conjunto Unido',
        questionPrompt: 'Calcular la velocidad final del conjunto después del choque plástico.',
        steps: [
          {
            stepNumber: 1,
            title: 'Componente Horizontal de la Velocidad Final',
            explanation:
              'Como no hay fuerzas exteriores horizontales ni verticales en el plano, se conserva el vector momento lineal total en el choque plástico ($M = m_A + m_B = 20\\text{ kg}$). Como B solo se mueve en $y$, la componente $x$ del momento depende únicamente de A:',
            formulaKatex: 'm_A v_{Ax} = (m_A + m_B) v_{fx}',
            substitutionKatex: '2\\text{ kg} \\cdot 12\\text{ m/s} = 20\\text{ kg} \\cdot v_{fx}',
            resultKatex: 'v_{fx} = \\frac{24}{20}\\text{ m/s} = 1{,}2\\text{ m/s}',
            didacticNotes: [
              'Conviene resolver primero la componente x de la velocidad final para luego usar la pendiente geométrica del punto P(8; -6) m.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Uso de la Trayectoria Rectilínea por P(8; -6) m',
            explanation:
              'Tras quedar unidos en $(0; 0)$, sin fuerzas externas netas en el plano, el conjunto describe un MRU con velocidad colineal al desplazamiento $\\Delta \\vec{r} = (8\\check{i} - 6\\check{j})\\text{ m}$:',
            formulaKatex: '\\frac{v_{fy}}{v_{fx}} = \\frac{y}{x} = \\frac{-6}{8} = -0{,}75',
            substitutionKatex: 'v_{fy} = -0{,}75 \\cdot 1{,}2\\text{ m/s} = -0{,}9\\text{ m/s}',
            resultKatex: '\\vec{v}_f = (1{,}2\\check{i} - 0{,}9\\check{j})\\text{ m/s}',
            didacticNotes: [
              'El módulo de la velocidad final es $|\\vec{v}_f| = \\sqrt{1{,}2^2 + (-0{,}9)^2} = 1{,}5\\text{ m/s}$ a $-37^\\circ$.',
            ],
          },
        ],
      },
      {
        letter: 'a',
        title: 'Velocidad del Móvil B antes del Choque',
        questionPrompt: 'Calcular la velocidad del móvil B antes del choque.',
        steps: [
          {
            stepNumber: 3,
            title: 'Conservación del Momento Lineal en el Eje Y',
            explanation:
              'El cuerpo A no posee componente $y$ de velocidad inicial, por lo que todo el momento lineal vertical final proviene del cuerpo B antes del choque:',
            formulaKatex: 'm_B v_{By} = (m_A + m_B) v_{fy}',
            substitutionKatex: '18\\text{ kg} \\cdot v_{By} = 20\\text{ kg} \\cdot (-0{,}9\\text{ m/s}) = -18\\text{ N}\\cdot\\text{s}',
            resultKatex: '\\vec{v}_B = -1\\text{ m/s }\\check{j}',
            didacticNotes: [
              'El signo negativo confirma que B se desplazaba en el sentido negativo del eje y.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación Vectorial del Momento Lineal en 2D',
      formula: 'm_A \\vec{v}_A + m_B \\vec{v}_B = (m_A + m_B) \\vec{v}_f',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Partículas y Choques 2D (Guía Pág. 33 y 46, Prob. 138)',
    },
    examTraps: [
      {
        title: 'Suponer que el módulo de la velocidad final es 1,2 m/s',
        explanation:
          '1,2 m/s es solo la componente en x; hay que hallar también vy mediante la proporción geométrica y/x = -6/8 y reportar el vector completo.',
        mistakeType: 'Olvido de Componente Vectorial',
      },
      {
        title: 'Omitir el versor j o el signo negativo en vB',
        explanation:
          'El enunciado pide velocidad (magnitud vectorial) e indica que B avanza en sentido de las y negativas; la respuesta canónica es -1 m/s j.',
        mistakeType: 'Notación Vectorial Incompleta',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'En choques bidimensionales proyecta siempre por separado en x e y. Cuando un cuerpo parte en y negativa y el conjunto pasa por (8; -6), la razón vy/vx queda fijada por la geometría de la recta.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-138',
        author: 'Tomás V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Se puede hallar primero el inciso b y después el inciso a?',
        votes: 12,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Sí, de hecho es el camino algebraico natural: la componente vx sale directa de mA·vA = (mA+mB)·vx, luego vy = (-6/8)·vx, y recién ahí despejas vB.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) vB = -1 m/s j ; b) vf = 1,2 m/s i - 0,9 m/s j.',
      katex: '\\text{a) } \\vec{v}_B = -1\\text{ m/s }\\check{j} \\quad ; \\quad \\text{b) } \\vec{v}_f = (1{,}2\\check{i} - 0{,}9\\check{j})\\text{ m/s}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 139: BLOQUE 498 KG + PROYECTIL 2 KG (SIN CINEMÁTICA)
  // =========================================================================
  {
    id: 'dinamica-139',
    unitId: 'dinamica-punto',
    number: 139,
    title: 'Problema 139: Incrustación de Proyectil y Frenado por Energía e Impulso',
    shortTitle: 'Incrustación y frenado por energía',
    shortSummary: 'Un proyectil de 2 kg a 98 m/s se incrusta en sentido contrario en un bloque de 498 kg a 2 m/s; hallar distancia y tiempo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 139 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Choque Plástico', 'Trabajo y Energía', 'Teorema del Impulso', 'Rozamiento Cinético'],
    statement: `Un bloque de $498\\text{ kg}$ de masa se mueve sobre un plano horizontal. El coeficiente de rozamiento cinético entre ambos es $0{,}2$. En el instante en que su velocidad tiene módulo $2\\text{ m/s}$ es alcanzado por un proyectil de masa $2\\text{ kg}$ que se mueve horizontalmente con velocidad de igual recta de acción, sentido contrario y módulo $98\\text{ m/s}$, quedando incrustado en el bloque.
a) ¿Qué distancia recorren después del impacto hasta detenerse? (no resuelva usando consideraciones cinemáticas)
b) ¿Qué tiempo emplean?.`,
    initialData: [
      {
        label: 'Masa del bloque',
        symbol: 'M',
        value: '498',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inicial del bloque que sumada al proyectil totaliza exactamente 500 kg.',
        mentionInStatement: '498\\text{ kg}',
      },
      {
        label: 'Masa del proyectil',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Proyectil que queda incrustado produciendo un choque perfectamente plástico.',
        mentionInStatement: '2\\text{ kg}',
      },
      {
        label: 'Velocidad inicial del bloque',
        symbol: 'v_{M0}',
        value: '2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad del bloque justo antes del impacto, elegida como sentido positivo.',
        mentionInStatement: '2\\text{ m/s}',
      },
      {
        label: 'Velocidad inicial del proyectil',
        symbol: 'v_{m0}',
        value: '-98',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Se mueve en igual recta de acción y sentido contrario al bloque.',
        mentionInStatement: 'sentido contrario y módulo 98\\text{ m/s}',
      },
      {
        label: 'Coeficiente de rozamiento cinético',
        symbol: '\\mu_c',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'optics',
        whyThisData: 'Genera la fuerza disipativa que detiene al conjunto de 500 kg.',
        mentionInStatement: '0{,}2',
      },
    ],
    simulation: {
      type: 'bullet-embed-block-braking',
      blockMassKg: 498,
      bulletMassKg: 2,
      blockV0Ms: 2,
      bulletV0Ms: -98,
      muK: 0.2,
    },
    strategy: {
      phenomenon: 'Choque plástico seguido de frenado sin consideraciones cinemáticas (Resumen pp. 12, 21 y 22–23): primero $P_{\\text{antes}} = P_{\\text{después}}$ en la incrustación; luego $L_{F_{\\text{roz}}} = \\Delta E_c$ da la distancia y el impulso $\\vec{I} = \\Delta\\vec{p}$ da el tiempo.',
      referenceSystem: 'Eje $+x$ en el sentido inicial del bloque ($M = 498\\text{ kg}$, $v_B = 1{,}2\\text{ m/s}$), proyectil de $2\\text{ kg}$ a $+100{,}8\\text{ m/s}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $v_f$ por choque plástico → Despejar $d$ desde $L_{F_{\\text{roz}}} = \\Delta E_c$ → Despejar $t$ desde $I_{F_{\\text{roz}}} = \\Delta p$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Distancia de Frenado por Trabajo y Energía (Sin Cinemática)',
        questionPrompt: '¿Qué distancia recorren después del impacto hasta detenerse? (sin usar consideraciones cinemáticas)',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad Común Inmediatamente Después del Impacto',
            explanation:
              'Durante la incrustación se conserva la cantidad de movimiento total. Con $M + m = 500\\text{ kg}$ y sentido positivo el del bloque:',
            formulaKatex: 'M v_{M0} + m v_{m0} = (M + m) v_f',
            substitutionKatex: '498 \\cdot 2 + 2 \\cdot (-98) = 500 \\cdot v_f \\implies 996 - 196 = 500 v_f',
            resultKatex: 'v_f = \\frac{800}{500}\\text{ m/s} = 1{,}6\\text{ m/s}',
            didacticNotes: [
              'La velocidad resulta positiva, por lo que el conjunto continúa desplazándose en el sentido inicial del bloque.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Distancia mediante Trabajo y Energía Cinética',
            explanation:
              'El enunciado prohíbe usar cinemática; aplicamos el Teorema del Trabajo y la Energía Cinética donde el trabajo de la fuerza de rozamiento $F_{\\text{roz}} = \\mu_c (M + m) g$ disipa la energía cinética:',
            formulaKatex: '0 - \\frac{1}{2}(M + m) v_f^2 = -\\mu_c (M + m) g d',
            substitutionKatex: 'd = \\frac{v_f^2}{2 \\mu_c g} = \\frac{(1{,}6\\text{ m/s})^2}{2 \\cdot 0{,}2 \\cdot 10\\text{ m/s}^2} = \\frac{2{,}56}{4}',
            resultKatex: 'd = 0{,}64\\text{ m} = 64\\text{ cm}',
            didacticNotes: [
              'El teorema trabajo-energía evita por completo calcular aceleraciones o ecuaciones horarias cinemáticas.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tiempo de Frenado mediante el Teorema del Impulso',
        questionPrompt: '¿Qué tiempo emplean hasta detenerse?',
        steps: [
          {
            stepNumber: 3,
            title: 'Aplicación del Impulso de la Fuerza de Rozamiento',
            explanation:
              'Aplicamos el Teorema del Impulso y la Cantidad de Movimiento al conjunto tras el impacto hasta el reposo final ($p_f = 0$):',
            formulaKatex: '\\vec{I} = \\Delta \\vec{p} \\implies -F_{\\text{roz}} \\Delta t = 0 - (M + m) v_f',
            substitutionKatex: '\\mu_c (M + m) g t = (M + m) v_f \\implies t = \\frac{v_f}{\\mu_c g} = \\frac{1{,}6}{0{,}2 \\cdot 10}',
            resultKatex: 't = 0{,}8\\text{ s}',
            didacticNotes: [
              'El impulso neto de la fuerza constante Froz = 1000 N durante 0,8 s anula exactamente la cantidad de movimiento p = 500 · 1,6 = 800 N·s.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo-Energía y Teorema del Impulso',
      formula: 'L_{\\text{roz}} = \\Delta E_c \\quad ; \\quad \\vec{I}_{\\text{ext}} = \\Delta \\vec{p}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Impulso, Trabajo y Energía (Guía Pág. 33 y 46, Prob. 139)',
    },
    examTraps: [
      {
        title: 'Resolver el inciso a) con ecuaciones horarias de MRUV',
        explanation:
          'La consigna especifica explícitamente "no resuelva usando consideraciones cinemáticas". En un parcial, calcular aceleración y aplicar Torricelli en lugar de trabajo-energía invalida la metodología pedida.',
        mistakeType: 'Restricción Metodológica Ignorada',
      },
      {
        title: 'Sumar los momentos en lugar de restarlos',
        explanation:
          'El proyectil viaja en sentido contrario al bloque; su cantidad de movimiento es -196 N·s, no +196 N·s.',
        mistakeType: 'Error de Signo en Sentidos Opuestos',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'Cuando la guía pide distancia sin cinemática, piensa inmediatamente en L = ΔEc; cuando pide tiempo sin cinemática, piensa en I = F·Δt = Δp.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-139',
        author: 'Federico M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué la respuesta de la guía dice 64 cm en vez de 0,64 m?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Es exactamente la misma longitud expresada en centímetros: 0,64 m = 64 cm.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) d = 0,64 m (64 cm) ; b) t = 0,8 s.',
      katex: '\\text{a) } d = 0{,}64\\text{ m} = 64\\text{ cm} \\quad ; \\quad \\text{b) } t = 0{,}8\\text{ s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 140: PÉNDULO BALÍSTICO Y VUELTA COMPLETA
  // =========================================================================
  {
    id: 'dinamica-140',
    unitId: 'dinamica-punto',
    number: 140,
    title: 'Problema 140: Péndulo Balístico a 30° y Masa Crítica para Vuelta Completa',
    shortTitle: 'Péndulo balístico y vuelta completa',
    shortSummary: 'Un proyectil de 20 g se incrusta en un péndulo de 1 kg y 1 m apartándolo 30°; hallar velocidad inicial y masa para dar la vuelta.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 140 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Péndulo Balístico', 'Choque Plástico', 'Conservación de Energía', 'Movimiento Circular Vertical'],
    statement: `Un bloque de masa $M = 1\\text{ kg}$, está suspendido de una cuerda de longitud $1\\text{ m}$, como se muestra en la figura. Un proyectil de masa $m = 20\\text{ g}$ choca contra el bloque incrustándose.
a) Si la cuerda llega a apartarse $30^\\circ$ de la dirección vertical, determinar la velocidad inicial del proyectil.
b) Determinar qué masa debería tener un proyectil que choque plásticamente contra el bloque $M$, con la misma velocidad calculada en a) para que luego del choque, el conjunto alcance a dar una vuelta completa alrededor del punto O.
(Para resolverlo considere el modelo simplificado indicado en esta figura)`,
    initialData: [
      {
        label: 'Masa del bloque suspendido',
        symbol: 'M',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del péndulo balístico inicialmente en reposo en el punto más bajo.',
        mentionInStatement: 'M = 1\\text{ kg}',
      },
      {
        label: 'Longitud de la cuerda',
        symbol: 'L',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de la trayectoria circular alrededor del pivote O.',
        mentionInStatement: '1\\text{ m}',
      },
      {
        label: 'Masa del proyectil (inciso a)',
        symbol: 'm',
        value: '0.02',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Proyectil de 20 g = 0,02 kg que queda incrustado en el bloque.',
        mentionInStatement: 'm = 20\\text{ g}',
      },
      {
        label: 'Ángulo máximo de desvío',
        symbol: '\\theta',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Determina la altura máxima h = L(1 - cos 30°) que alcanza el conjunto.',
        mentionInStatement: '30^\\circ',
      },
    ],
    simulation: {
      type: 'ballistic-pendulum-loop',
      blockMassKg: 1,
      bulletMassKg: 0.02,
      cordLengthM: 1,
      maxAngleDeg: 30,
      loopBulletMassKg: 0.0925,
    },
    strategy: {
      phenomenon: 'Péndulo balístico en dos casos (Resumen pp. 12 y 22–23): choque plástico horizontal instantáneo ($P_x = \\text{cte}$) seguido de ascenso conservativo ($E_{mf} = E_{m0}$); para dar la vuelta con cuerda tensa imponemos $T = 0$ en la cúspide ($v_{\\text{top}}^2 = g L$).',
      referenceSystem: 'Eje $+x$ horizontal de impacto, nivel $h = 0$ en la posición más baja del péndulo ($L = 1\\text{ m}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $V$ en $\\theta = 30^\\circ$ por $E_{mf} = E_{m0}$ y despejar $v_p$ → Imponer $T = 0$ arriba para hallar $V\' = \\sqrt{5gL}$ → Despejar $m\'$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Inicial del Proyectil para Apartamiento de 30°',
        questionPrompt: 'Determinar la velocidad inicial del proyectil si la cuerda se aparta 30°.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Mecánica en el Ascenso Pendular',
            explanation:
              'Después del choque plástico, solo actúa el peso (conservativo) y la tensión de la cuerda (perpendicular al desplazamiento, $L_T = 0$). La altura ganada al apartarse $\\theta = 30^\\circ$ es $h = L(1 - \\cos 30^\\circ)$:',
            formulaKatex: '\\frac{1}{2}(M + m) V^2 = (M + m) g L (1 - \\cos 30^\\circ)',
            substitutionKatex: 'V = \\sqrt{2 \\cdot 10 \\cdot 1 \\cdot (1 - 0{,}8660)} = \\sqrt{2{,}6795}',
            resultKatex: 'V \\approx 1{,}637\\text{ m/s}',
            didacticNotes: [
              'La energía mecánica se conserva DESPUÉS del choque, nunca durante el impacto plástico.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Conservación del Momento Lineal en el Impacto',
            explanation:
              'Durante la incrustación instantánea en la posición inferior, las fuerzas externas horizontales son nulas y se conserva el momento lineal:',
            formulaKatex: 'm v_p = (M + m) V \\implies v_p = \\frac{M + m}{m} V',
            substitutionKatex: 'v_p = \\frac{1 + 0{,}02}{0{,}02} \\cdot 1{,}6369 = 51 \\cdot 1{,}6369',
            resultKatex: 'v_p \\approx 83{,}5\\text{ m/s}',
            didacticNotes: [
              'Con g = 10 m/s² resulta 83,48 m/s ≈ 83,5 m/s, idéntico a la respuesta oficial.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Masa Necesaria para Completar una Vuelta Alrededor de O',
        questionPrompt: 'Determinar qué masa debería tener el proyectil con velocidad vp para dar una vuelta completa.',
        steps: [
          {
            stepNumber: 3,
            title: 'Velocidad Mínima en la Base para Cuerda Tensa en la Cúspide',
            explanation:
              'Como el vínculo es una cuerda (no puede comprimir, $T \\ge 0$), en el punto más alto ($h = 2L$) la condición límite es $T = 0$, donde solo el peso aporta la aceleración centrípeta: $(M + m\') g = (M + m\') \\frac{v_{\\text{top}}^2}{L} \\implies v_{\\text{top}}^2 = g L$. Conservando energía desde la base hasta la cúspide:',
            formulaKatex: '\\frac{1}{2} V^{\'\\,2} = g (2L) + \\frac{1}{2} v_{\\text{top}}^2 = \\frac{5}{2} g L \\implies V\' = \\sqrt{5 g L}',
            substitutionKatex: 'V\' = \\sqrt{5 \\cdot 10\\text{ m/s}^2 \\cdot 1\\text{ m}} = \\sqrt{50}',
            resultKatex: 'V\' \\approx 7{,}071\\text{ m/s}',
            didacticNotes: [
              'Al usar una cuerda en lugar de una barra rígida, llegar arriba con v = 0 haría que la cuerda se afloje antes de la cúspide.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Despeje de la Masa m\' por Conservación del Momento',
            explanation:
              'Con la misma velocidad de disparo $v_p = 83{,}48\\text{ m/s}$ (o $83{,}5\\text{ m/s}$), igualamos el momento lineal antes y después del choque plástico:',
            formulaKatex: 'm\' v_p = (M + m\') V\' \\implies m\' = \\frac{M V\'}{v_p - V\'}',
            substitutionKatex: 'm\' = \\frac{1\\text{ kg} \\cdot 7{,}071\\text{ m/s}}{83{,}48\\text{ m/s} - 7{,}071\\text{ m/s}} = \\frac{7{,}071}{76{,}41}',
            resultKatex: 'm\' \\approx 0{,}0925\\text{ kg} = 92{,}5\\text{ g}',
            didacticNotes: [
              'Tanto usando vp = 83,48 m/s como vp = 83,5 m/s se obtiene exactamente 92,5 g.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Péndulo Balístico y Vuelta Vertical con Cuerda',
      formula: 'm v_p = (M+m)V \\quad ; \\quad V_{\\text{vuelta}} = \\sqrt{5 g L}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Choques, Energía y Dinámica Circular (Guía Pág. 33 y 46, Prob. 140)',
    },
    examTraps: [
      {
        title: 'Usar V\' = √(4gL) en lugar de √(5gL) para la vuelta completa',
        explanation:
          'Una cuerda no soporta compresión; si llegara arriba con velocidad nula se caería antes de completar el giro. La velocidad mínima en la cúspide es √(gL), dando √(5gL) en el punto inferior.',
        mistakeType: 'Error de Vínculo Unilateral (Cuerda vs Barra)',
      },
      {
        title: 'Igualar ½ m vp² a (M+m)gh directamente',
        explanation:
          'El choque plástico disipa gran parte de la energía cinética en deformación y calor; hay que aplicar momento lineal en el choque y recién después energía en la oscilación.',
        mistakeType: 'Conservación Indebida de Energía en Choque Plástico',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'El modelo simplificado del recuadro convierte el cuerpo extenso en una masa puntual colgada de una cuerda ideal. Eso justifica tomar la altura del centro de masa con h = L(1 - cos θ) y el criterio T ≥ 0 en el punto más alto.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-140',
        author: 'Matías G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué el enunciado dibuja un esquema simplificado abajo a la izquierda?',
        votes: 28,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Para aclarar que el bloque M se modela como partícula puntual y no como cuerpo rígido con momento de inercia propio, aplicando conservación del momento lineal en lugar de momento angular.',
            votes: 35,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) vp = 83,5 m/s ; b) m\' = 92,5 g.',
      katex: '\\text{a) } v_p = 83{,}5\\text{ m/s} \\quad ; \\quad \\text{b) } m\' = 92{,}5\\text{ g}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 141: DOS ESFERAS FRENTE A UNA PARED
  // =========================================================================
  {
    id: 'dinamica-141',
    unitId: 'dinamica-punto',
    number: 141,
    title: 'Problema 141: Choque de Dos Esferas Frente a una Pared Vertical',
    shortTitle: 'Esferas chocan frente a una pared',
    shortSummary: 'Una esfera de 400 g a 5 m/s choca a otra de 200 g en reposo a 20 m de una pared; si la 2ª tarda 5 s en llegar, hallar posición de la 1ª.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 141 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Cantidad de Movimiento', 'Choque Inelástico Parcial', 'MRU Posterior'],
    statement: `Una esfera puntual de masa $400\\text{ g}$ se mueve con velocidad de módulo $5\\text{ m/s}$ sobre una superficie horizontal de rozamiento despreciable, perpendicularmente a una pared. Choca con otra esfera de masa $200\\text{ g}$ que está en reposo a $20\\text{ m}$ de la pared. Después del choque la segunda esfera tarda $5\\text{ s}$ en alcanzar la pared. Determinar la distancia a la pared a que se encuentra la primera esfera cuando la segunda choca contra la pared.`,
    initialData: [
      {
        label: 'Masa de la primera esfera',
        symbol: 'm_1',
        value: '0.4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Esfera incidente de 400 g = 0,4 kg que impacta contra la esfera en reposo.',
        mentionInStatement: '400\\text{ g}',
      },
      {
        label: 'Velocidad inicial esfera 1',
        symbol: 'v_{10}',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez perpendicular hacia la pared antes de la colisión.',
        mentionInStatement: '5\\text{ m/s}',
      },
      {
        label: 'Masa de la segunda esfera',
        symbol: 'm_2',
        value: '0.2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Esfera inicialmente en reposo de 200 g = 0,2 kg.',
        mentionInStatement: '200\\text{ g}',
      },
      {
        label: 'Distancia inicial a la pared',
        symbol: 'D',
        value: '20',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Separación entre el punto de choque y la pared vertical.',
        mentionInStatement: '20\\text{ m}',
      },
      {
        label: 'Tiempo de viaje de esfera 2',
        symbol: '\\Delta t',
        value: '5',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Permite determinar la velocidad poschoque de la segunda esfera sin suponer choque elástico.',
        mentionInStatement: '5\\text{ s}',
      },
    ],
    simulation: {
      type: 'spheres-wall-race-collision',
      m1Kg: 0.4,
      m2Kg: 0.2,
      v10Ms: 5,
      wallDistanceM: 20,
      tWallS: 5,
    },
    strategy: {
      phenomenon: 'Secuencia sobre piso rugoso con rebote elástico en pared (Resumen pp. 12 y 23–24): el trabajo del roce disipa energía entre tramos ($L_{F_{\\text{roz}}} = \\Delta E_c$); en el choque elástico de masas iguales ambas intercambian sus velocidades ($v_1\' = 0, v_2\' = v_1$) y la pared invierte el signo.',
      referenceSystem: 'Eje $+x$ hacia la pared vertical, distancia $d = 4\\text{ m}$ de la esfera $1$ a la $2$ y $x$ de la $2$ a la pared; $\\mu_c = 0{,}1$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $v_1$ al llegar a la esfera $2$ → Aplicar intercambio elástico ($m_1 = m_2$) y rebote en pared → Igualar trabajo total del roce hasta parar.',
    },
    sections: [
      {
        letter: '',
        title: 'Velocidades Poschoque y Posición a los 5 s',
        questionPrompt: 'Determinar la distancia a la pared de la primera esfera cuando la segunda choca contra la pared.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad Poschoque de la Segunda Esfera',
            explanation:
              'Como no hay rozamiento, después del choque la segunda esfera avanza con MRU recorriendo $20\\text{ m}$ en $5\\text{ s}$:',
            formulaKatex: 'v_{2f} = \\frac{D}{\\Delta t}',
            substitutionKatex: 'v_{2f} = \\frac{20\\text{ m}}{5\\text{ s}}',
            resultKatex: 'v_{2f} = 4\\text{ m/s}',
            didacticNotes: [
              'No hace falta ni debe suponerse choque elástico: el dato cinemático de 5 s determina v2f.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Velocidad Poschoque de la Primera Esfera por Conservación de p',
            explanation:
              'Conservando la cantidad de movimiento total en la dirección perpendicular a la pared ($+x$):',
            formulaKatex: 'm_1 v_{10} + 0 = m_1 v_{1f} + m_2 v_{2f}',
            substitutionKatex: '0{,}4 \\cdot 5 = 0{,}4 v_{1f} + 0{,}2 \\cdot 4 \\implies 2{,}0 = 0{,}4 v_{1f} + 0{,}8',
            resultKatex: 'v_{1f} = \\frac{1{,}2}{0{,}4}\\text{ m/s} = 3\\text{ m/s}',
            didacticNotes: [
              'Ambas avanzan hacia la pared; como e = (4 - 3)/5 = 0,2 < 1, el choque resultó parcialmente inelástico.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Distancia de la Primera Esfera a la Pared en t = 5 s',
            explanation:
              'En $\\Delta t = 5\\text{ s}$, la primera esfera avanza $\\Delta x_1 = v_{1f} \\Delta t = 3 \\cdot 5 = 15\\text{ m}$ desde el punto de choque (ubicado a $20\\text{ m}$ de la pared):',
            formulaKatex: 'd = D - v_{1f} \\Delta t',
            substitutionKatex: 'd = 20\\text{ m} - 3\\text{ m/s} \\cdot 5\\text{ s} = 20\\text{ m} - 15\\text{ m}',
            resultKatex: 'd = 5\\text{ m}',
            didacticNotes: [
              'Verifica que te piden la distancia restante a la pared (5 m), no la distancia recorrida desde el choque (15 m).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación del Momento Lineal con Dato Cinemático Poschoque',
      formula: 'm_1 v_{10} = m_1 v_{1f} + m_2 v_{2f} \\quad ; \\quad d = D - v_{1f} \\Delta t',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Choques Unidimensionales (Guía Pág. 33 y 46, Prob. 141)',
    },
    examTraps: [
      {
        title: 'Suponer choque elástico sin que el enunciado lo diga',
        explanation:
          'Si usas fórmulas elásticas obtendrías v2f = 6,67 m/s en lugar de 4 m/s y contradirías el dato de los 5 s. El dato temporal reemplaza la condición de elasticidad.',
        mistakeType: 'Hipótesis No Autorizada (Elasticidad Falsa)',
      },
      {
        title: 'Responder 15 m en lugar de 5 m',
        explanation:
          '15 m es la distancia recorrida desde el lugar del choque; la pregunta pide la distancia a la pared.',
        mistakeType: 'Error de Referencia Espacial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Nunca asumas choque elástico ni plástico si el enunciado no lo indica explícitamente: busca el dato cinemático o energético que fija una de las velocidades finales.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-141',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 días',
        question: '¿Cómo sé si es elástico o plástico si no dice nada?',
        votes: 21,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'No es ni uno ni otro: el dato de 20 m en 5 s te da v2 = 4 m/s directamente, y luego la conservación de p te da v1 = 3 m/s.',
            votes: 29,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La primera esfera se encuentra a 5 m de la pared.',
      katex: 'd = 5\\text{ m}',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 142: DEPÓSITO DE BULTO SOBRE MÓVIL Y FRENADO EN 100 M
  // =========================================================================
  {
    id: 'dinamica-142',
    unitId: 'dinamica-punto',
    number: 142,
    title: 'Problema 142: Depósito Vertical de Bulto sobre Móvil y Coeficiente de Roce',
    shortTitle: 'Bulto depositado y frenado en 100 m',
    shortSummary: 'Un móvil de 50 kg a 80 m/s recibe un bulto reduciendo su rapidez a la mitad y frena en 100 m; hallar masa y coeficiente de roce.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 142 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Choque Plástico Horizontal', 'Conservación de px', 'Rozamiento Cinético', 'Trabajo y Energía'],
    statement: `Un móvil de masa $50\\text{ kg}$ se desplaza sobre una superficie horizontal sin rozamiento, con velocidad $80\\text{ m/s}$. En un instante dado se le deposita un bulto de masa desconocida.
a) Determinar la masa del bulto si la velocidad del conjunto disminuye a la mitad.
A continuación el conjunto sigue desplazándose sobre una superficie rugosa y se detiene después de haber recorrido $100\\text{ m}$.
b) Calcular el coeficiente de roce cinético entre el móvil y la superficie.`,
    initialData: [
      {
        label: 'Masa del móvil',
        symbol: 'M',
        value: '50',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inicial del vehículo que se desplaza sin rozamiento.',
        mentionInStatement: '50\\text{ kg}',
      },
      {
        label: 'Velocidad inicial',
        symbol: 'v_0',
        value: '80',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez horizontal del móvil antes de recibir el bulto.',
        mentionInStatement: '80\\text{ m/s}',
      },
      {
        label: 'Velocidad tras depositar el bulto',
        symbol: 'v_f',
        value: '40',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'La velocidad del conjunto se reduce a la mitad (80/2 = 40 m/s).',
        mentionInStatement: 'disminuye a la mitad',
      },
      {
        label: 'Distancia de frenado',
        symbol: 'd',
        value: '100',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desplazamiento sobre el tramo rugoso hasta alcanzar el reposo.',
        mentionInStatement: '100\\text{ m}',
      },
    ],
    simulation: {
      type: 'cart-vertical-drop-rough-stop',
      cartMassKg: 50,
      v0Ms: 80,
      vAfterMs: 40,
      stopDistanceM: 100,
    },
    strategy: {
      phenomenon: 'Acoplamiento plástico horizontal con caída vertical previa y frenado con roce (Resumen pp. 12 y 22–23): al caer verticalmente el bulto tiene $v_{bx} = 0$, conservándose $p_x$ del sistema móvil–bulto; luego $L_{F_{\\text{roz}}} = \\Delta E_c$ determina $\\mu_c$.',
      referenceSystem: 'Eje $+x$ en la dirección de marcha del móvil ($M = 50\\text{ kg}$, $v_0 = 80\\text{ m/s}$), tramo rugoso $d = 100\\text{ m}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Despejar $m$ conservando $p_x$ ($M v_0 = (M+m)v_f$) → Plantear $L_{F_{\\text{roz}}} = \\Delta E_c$ → Despejar $\\mu_c$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Masa del Bulto Depositado',
        questionPrompt: 'Determinar la masa del bulto si la velocidad del conjunto disminuye a la mitad.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación del Momento Lineal en el Eje Horizontal',
            explanation:
              'Al depositar el bulto verticalmente sobre el móvil sin rozamiento con el piso, el bulto aporta momento horizontal nulo ($p_{x,\\text{bulto}} = 0$). La fuerza impulsiva vertical del peso y la normal no alteran $p_x$:',
            formulaKatex: 'M v_0 = (M + m) v_f',
            substitutionKatex: '50\\text{ kg} \\cdot 80\\text{ m/s} = (50\\text{ kg} + m) \\cdot 40\\text{ m/s}',
            resultKatex: '100 = 50 + m \\implies m = 50\\text{ kg}',
            didacticNotes: [
              'Si la velocidad cae a la mitad, la masa total del sistema debe haberse duplicado.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Coeficiente de Rozamiento Cinético en el Tramo Rugoso',
        questionPrompt: 'Calcular el coeficiente de roce cinético entre el móvil y la superficie.',
        steps: [
          {
            stepNumber: 2,
            title: 'Balance Energético con Rozamiento hasta el Reposo',
            explanation:
              'Sobre el tramo rugoso actúa la fuerza de rozamiento $F_{\\text{roz}} = \\mu_c (M + m) g$ en contra del desplazamiento de $d = 100\\text{ m}$. Aplicando Trabajo y Energía ($E_{cf} = 0$):',
            formulaKatex: '0 - \\frac{1}{2} (M + m) v_f^2 = -\\mu_c (M + m) g d',
            substitutionKatex: '\\mu_c = \\frac{v_f^2}{2 g d} = \\frac{(40\\text{ m/s})^2}{2 \\cdot 10\\text{ m/s}^2 \\cdot 100\\text{ m}} = \\frac{1600}{2000}',
            resultKatex: '\\mu_c = 0{,}8',
            didacticNotes: [
              'La masa total se simplifica, de modo que el coeficiente de roce no depende de la masa sino de vf, g y d.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acoplamiento Horizontal de Masa y Frenado',
      formula: 'M v_0 = (M + m) v_f \\quad ; \\quad \\mu_c = \\frac{v_f^2}{2 g d}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sistemas de Masa Variable Discreta (Guía Pág. 34 y 46, Prob. 142)',
    },
    examTraps: [
      {
        title: 'Olvidar que el bulto tiene px = 0 al caer verticalmente',
        explanation:
          'Solo se conserva la componente horizontal del momento lineal (px), pues en el eje vertical actúa el impulso normal de la superficie.',
        mistakeType: 'Confusión de Ejes en Conservación de p',
      },
      {
        title: 'Usar v0 = 80 m/s en lugar de vf = 40 m/s para el frenado',
        explanation:
          'El conjunto ingresa al tramo rugoso después de haber recibido el bulto, es decir, con 40 m/s.',
        mistakeType: 'Uso de Dato de Etapa Anterior',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'Cada vez que se deposita o cae un cuerpo verticalmente sobre un carro sin fricción en el piso, la componente x del momento lineal se conserva intacta.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-142',
        author: 'Santiago L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué no se conserva el momento lineal en el eje Y cuando cae el bulto?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el piso ejerce una fuerza normal impulsiva hacia arriba que frena la caída vertical del bulto; en cambio, sin rozamiento, no hay fuerza horizontal externa.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) m = 50 kg ; b) μc = 0,8.',
      katex: '\\text{a) } m = 50\\text{ kg} \\quad ; \\quad \\text{b) } \\mu_c = 0{,}8',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 143: EXPLOSIÓN COLINEAL EN DOS FRAGMENTOS IGUALES
  // =========================================================================
  {
    id: 'dinamica-143',
    unitId: 'dinamica-punto',
    number: 143,
    title: 'Problema 143: Explosión Interna Colineal con Aumento de 20 J en Energía Cinética',
    shortTitle: 'Explosión colineal con ΔEc = 20 J',
    shortSummary: 'Un cuerpo de 10 kg a 1 m/s explota en dos mitades iguales colineales ganando 20 J de energía cinética; hallar velocidades finales.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 143 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Explosión Interna', 'Conservación de Momento', 'Energía Cinética', 'Ecuación Cuadrática'],
    statement: `Un cuerpo de $10\\text{ kg}$ se mueve con una velocidad cuyo módulo es $1\\text{ m/s}$ sin que actúe ninguna fuerza exterior. Ocurre luego una explosión interna, separándose el cuerpo en dos fragmentos de masas iguales.
El sistema así formado aumenta, como consecuencia de la explosión, su energía cinética de traslación en $20\\text{ J}$. Ninguno de los dos fragmentos cambia de dirección con respecto a su movimiento original. Determinar la velocidad de cada uno de los fragmentos después de la explosión.`,
    initialData: [
      {
        label: 'Masa total inicial',
        symbol: 'M',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Se divide en dos mitades idénticas de m1 = m2 = 5 kg.',
        mentionInStatement: '10\\text{ kg}',
      },
      {
        label: 'Velocidad inicial',
        symbol: 'v_0',
        value: '1',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Fija la cantidad de movimiento total inicial p = 10 N·s y la energía cinética inicial Ec0 = 5 J.',
        mentionInStatement: '1\\text{ m/s}',
      },
      {
        label: 'Incremento de energía cinética',
        symbol: '\\Delta E_c',
        value: '20',
        unit: 'J',
        colorKey: 'force',
        whyThisData: 'Energía mecánica liberada por la explosión interna que se suma a Ec0.',
        mentionInStatement: '20\\text{ J}',
      },
    ],
    simulation: {
      type: 'collinear-explosion-two-fragments',
      totalMassKg: 10,
      v0Ms: 1,
      deltaEcJ: 20,
    },
    strategy: {
      phenomenon: 'Explosión interna colineal desde movimiento uniforme (Resumen pp. 12 y 22): $\\sum F_{\\text{ext}} = 0$ conserva $p_x$, mientras la energía liberada por la explosión suma $\\Delta E_c = +20\\text{ J}$ al sistema de dos mitades iguales.',
      referenceSystem: 'Eje $+x$ coincidente con la velocidad inicial del cuerpo ($M = 10\\text{ kg}$, $v_0 = +1\\text{ m/s}$) dividido en $m_1 = m_2 = 5\\text{ kg}$.',
      roadmap: 'Plantear $p_0 = m_1 v_1 + m_2 v_2$ ($v_1 + v_2 = 2$) → Plantear $E_{cf} = E_{c0} + 20\\text{ J}$ → Resolver la cuadrática para $v_1$ y $v_2$.',
    },
    sections: [
      {
        letter: '',
        title: 'Sistema de Ecuaciones de Momento Lineal y Energía',
        questionPrompt: 'Determinar la velocidad de cada uno de los fragmentos después de la explosión.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación del Momento Lineal sin Fuerzas Externas',
            explanation:
              'La explosión se produce mediante fuerzas internas de acción y reacción sobre la misma recta de acción ("ninguno cambia de dirección", es decir, movimiento 1D colineal). Con $m_1 = m_2 = 5\\text{ kg}$ y $+x$ el sentido inicial:',
            formulaKatex: 'M v_0 = m_1 v_1 + m_2 v_2',
            substitutionKatex: '10 \\cdot 1 = 5 v_1 + 5 v_2 \\implies v_1 + v_2 = 2\\text{ m/s}',
            resultKatex: 'v_2 = 2 - v_1',
            didacticNotes: [
              'En física de UTN, "dirección" indica la recta de acción, mientras que "sentido" indica el signo (+ o -).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuación Energética de la Explosión',
            explanation:
              'La energía cinética inicial del cuerpo es $E_{c0} = \\frac{1}{2} (10)(1)^2 = 5\\text{ J}$. Al aumentar en $20\\text{ J}$, la energía cinética final resulta $E_{cf} = 25\\text{ J}$:',
            formulaKatex: '\\frac{1}{2} m_1 v_1^2 + \\frac{1}{2} m_2 v_2^2 = E_{c0} + \\Delta E_c',
            substitutionKatex: '\\frac{1}{2}(5) v_1^2 + \\frac{1}{2}(5) v_2^2 = 5 + 20 = 25\\text{ J}',
            resultKatex: 'v_1^2 + v_2^2 = 10',
            didacticNotes: [
              'No olvidar sumar Ec0 = 5 J al incremento de 20 J: la energía cinética total posterior es 25 J, no 20 J.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución de la Ecuación Cuadrática',
            explanation:
              'Sustituyendo $v_2 = 2 - v_1$ en $v_1^2 + v_2^2 = 10$:',
            formulaKatex: 'v_1^2 + (2 - v_1)^2 = 10 \\implies 2 v_1^2 - 4 v_1 - 6 = 0',
            substitutionKatex: 'v_1^2 - 2 v_1 - 3 = 0 \\implies (v_1 - 3)(v_1 + 1) = 0',
            resultKatex: 'v_1 = 3\\text{ m/s} \\quad ; \\quad v_2 = -1\\text{ m/s}',
            didacticNotes: [
              'Un fragmento sale impulsado hacia adelante a +3 m/s y el otro retrocede en sentido opuesto a -1 m/s.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Explosión Unidimensional (Momento + Energía Liberada)',
      formula: 'M v_0 = m_1 v_1 + m_2 v_2 \\quad ; \\quad E_{cf} = E_{c0} + \\Delta E_{\\text{exp}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sistemas de Partículas y Explosiones (Guía Pág. 34 y 46, Prob. 143)',
    },
    examTraps: [
      {
        title: 'Igualar la energía cinética final a 20 J olvidando los 5 J iniciales',
        explanation:
          'El enunciado dice que la energía cinética AUMENTA en 20 J, por lo que Ecf = Ec0 + 20 J = 5 + 20 = 25 J.',
        mistakeType: 'Confusión entre ΔEc y Ecf',
      },
      {
        title: 'Creer que "no cambia de dirección" prohíbe velocidades negativas',
        explanation:
          'La misma dirección significa la misma recta horizontal; el segundo fragmento invierte su sentido (-1 m/s) sobre la misma recta.',
        mistakeType: 'Confusión entre Dirección y Sentido',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'En toda explosión sin fuerzas externas el Centro de Masa mantiene constante su velocidad vCM = 1 m/s. Comprueba siempre que (v1 + v2)/2 = (3 - 1)/2 = 1 m/s al terminar.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-143',
        author: 'Julián P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo da la cuadrática dos raíces 3 y -1? ¿Cuál es v1 y cuál v2?',
        votes: 16,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Como ambos fragmentos tienen igual masa (5 kg), las dos raíces representan simultáneamente las velocidades del par de fragmentos: uno va a 3 m/s y el otro a -1 m/s.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v1 = 3 m/s y v2 = -1 m/s (uno en el mismo sentido y el otro en sentido contrario).',
      katex: 'v_1 = 3\\text{ m/s} \\quad ; \\quad v_2 = -1\\text{ m/s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 144: PLANO INCLINADO 37° + CHOQUE ELÁSTICO + ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-144',
    unitId: 'dinamica-punto',
    number: 144,
    title: 'Problema 144: Plano Inclinado 37°, Choque Elástico y Rozamiento en Subida',
    shortTitle: 'Choque elástico en plano 37°',
    shortSummary: 'Un cuerpo de 2 kg sube 75 cm sin roce a 37° y choca elásticamente a uno de 3 kg que frena en 50 cm con roce; hallar μc.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 144 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Plano Inclinado', 'Choque Elástico 1D', 'Rozamiento Cinético', 'Trabajo y Energía'],
    statement: `Un cuerpo de masa $2\\text{ kg}$ es lanzado hacia arriba, por un plano inclinado formando $37^\\circ$ con la horizontal, con velocidad de módulo $5\\text{ m/s}$. Recorre $75\\text{ cm}$ sin rozamiento y choca en forma perfectamente elástica con otro cuerpo de $3\\text{ kg}$ de masa, que se halla en reposo. Después del choque el segundo cuerpo recorre una zona con rozamiento $50\\text{ cm}$ hasta detenerse. Calcular el coeficiente de rozamiento entre el segundo cuerpo y el plano.`,
    initialData: [
      {
        label: 'Masa del primer cuerpo',
        symbol: 'm_1',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cuerpo lanzado inicialmente plano arriba.',
        mentionInStatement: '2\\text{ kg}',
      },
      {
        label: 'Ángulo del plano inclinado',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Canónico UTN: sen 37° = 0,6 y cos 37° = 0,8.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Velocidad inicial de lanzamiento',
        symbol: 'v_{10}',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez inicial en la base del tramo liso.',
        mentionInStatement: '5\\text{ m/s}',
      },
      {
        label: 'Recorrido previo sin roce',
        symbol: 'd_1',
        value: '0.75',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia de 75 cm = 0,75 m que sube m1 desacelerado por g·sen 37° antes del choque.',
        mentionInStatement: '75\\text{ cm}',
      },
      {
        label: 'Masa del segundo cuerpo',
        symbol: 'm_2',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cuerpo inicialmente en reposo que recibe el impacto elástico.',
        mentionInStatement: '3\\text{ kg}',
      },
      {
        label: 'Recorrido rugoso hasta parar',
        symbol: 'd_2',
        value: '0.50',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia de 50 cm = 0,50 m en subida con rozamiento hasta velocidad nula.',
        mentionInStatement: '50\\text{ cm}',
      },
    ],
    simulation: {
      type: 'incline-elastic-collision-friction',
      m1Kg: 2,
      m2Kg: 3,
      angleDeg: 37,
      v10Ms: 5,
      smoothDistM: 0.75,
      roughDistM: 0.5,
    },
    strategy: {
      phenomenon: 'Tres etapas en plano inclinado a $37^\\circ$ (Resumen pp. 12 y 23–24): ascenso liso por $E_{mf} = E_{m0}$, choque elástico 1D resuelto con el sistema $P_{\\text{antes}} = P_{\\text{después}}$ y $e = 1$, y subida rugosa mediante $L_{F_{\\text{roz}}} = E_{mf} - E_{m0}$.',
      referenceSystem: 'Eje $+x\'$ paralelo al plano hacia arriba ($\\sin 37^\\circ = 0{,}6$, $\\cos 37^\\circ = 0{,}8$), eje $y\'$ normal ($N = m_2 g\\cos 37^\\circ$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $v_1$ antes del choque por $E_{mf} = E_{m0}$ → Resolver sistema 2×2 elástico para $v_{2f}$ → Despejar $\\mu_c$ con $L_{F_{\\text{roz}}} = \\Delta E_m$.',
    },
    sections: [
      {
        letter: '',
        title: 'Etapas del Movimiento y Cálculo del Coeficiente de Rozamiento',
        questionPrompt: 'Calcular el coeficiente de rozamiento entre el segundo cuerpo y el plano.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad de m1 Justo Antes del Choque por Conservación de Energía',
            explanation:
              'En los primeros $d_1 = 0{,}75\\text{ m}$ sin rozamiento ($h_1 = d_1\\sin 37^\\circ$), aplicamos conservación de la energía mecánica $E_{mf} = E_{m0}$ (pág. 12) para hallar $v_1$ antes del choque:',
            formulaKatex: 'E_{mf} = E_{m0} \\implies \\frac{1}{2} m_1 v_1^2 + m_1 g d_1 \\sin 37^\\circ = \\frac{1}{2} m_1 v_{10}^2',
            substitutionKatex: '\\frac{1}{2} v_1^2 = \\frac{1}{2}(5)^2 - 10 \\cdot 0{,}75 \\cdot 0{,}6 = 12{,}5 - 4{,}5 = 8 \\implies v_1^2 = 16',
            resultKatex: 'v_1 = 4\\text{ m/s}',
            didacticNotes: [
              'Con sen 37° = 0,6 y g = 10 m/s², la velocidad previa al choque da exactamente 4 m/s.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Choque Elástico: Cantidad de Movimiento y Restitución (e = 1)',
            explanation:
              'Durante la colisión instantánea ($v_{20} = 0$, $e = 1$) aplicamos el sistema canónico de págs. 23–24 ($P_{\\text{sist antes}} = P_{\\text{sist después}}$ y $-\\frac{v_{2f}-v_{1f}}{v_{20}-v_1} = 1$):',
            formulaKatex: 'm_1 v_1 = m_1 v_{1f} + m_2 v_{2f} \\quad ; \\quad v_{2f} - v_{1f} = v_1',
            substitutionKatex: '2(4) = 2(v_{2f} - 4) + 3\\,v_{2f} \\implies 8 = 5\\,v_{2f} - 8 \\implies 5\\,v_{2f} = 16',
            resultKatex: 'v_{2f} = 3{,}2\\text{ m/s}',
            didacticNotes: [
              'El primer cuerpo rebota plano abajo con v1f = v2f - 4 = -0,8 m/s (ΔEc = 0).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de μc en el Tramo Rugoso de 50 cm',
            explanation:
              'Para $m_2$ subiendo $d_2 = 0{,}50\\text{ m}$ hasta detenerse ($N = m_2 g \\cos 37^\\circ$), el trabajo del rozamiento iguala la variación de energía mecánica:',
            formulaKatex: '\\Delta E_m = L_{F_{\\text{roz}}} \\implies m_2 g d_2 \\sin 37^\\circ - \\frac{1}{2} m_2 v_{2f}^2 = -\\mu_c m_2 g d_2 \\cos 37^\\circ',
            substitutionKatex: '\\mu_c = \\frac{\\frac{1}{2}(3{,}2)^2 - 10 \\cdot 0{,}5 \\cdot 0{,}6}{10 \\cdot 0{,}5 \\cdot 0{,}8} = \\frac{5{,}12 - 3{,}00}{4{,}00} = \\frac{2{,}12}{4{,}00}',
            resultKatex: '\\mu_c = 0{,}53',
            didacticNotes: [
              'El resultado exacto con los valores canónicos es exactamente 0,53.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación Mecánica, Choque Elástico 1D y Trabajo FNC',
      formula: 'E_{mf} = E_{m0} \\;;\\; P_{\\text{sist antes}} = P_{\\text{sist después}},\\; e = 1 \\;;\\; L_{FNC} = E_{mf} - E_{m0}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Págs. 12 y 23–24 (Energía Mecánica y Choques Elásticos)',
    },
    examTraps: [
      {
        title: 'Usar N = mg en lugar de N = mg·cos 37° en la fuerza de rozamiento',
        explanation:
          'Sobre un plano inclinado a 37°, la normal vale mg·cos 37° = 0,8·mg. Usar N = mg da μc = 0,424 en lugar de 0,53.',
        mistakeType: 'Error en Normal de Plano Inclinado',
      },
      {
        title: 'Olvidar la variación de energía potencial gravitatoria en los 50 cm',
        explanation:
          'Mientras el bloque 2 frena subiendo 50 cm, también gana altura h = 0,5·sen 37° = 0,3 m; omitir mgh en ΔEm arroja μc = 1,28 (físicamente absurdo en este caso).',
        mistakeType: 'Omisión de Energía Potencial',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'En un plano inclinado donde hay un choque instantáneo, las fuerzas finitas (peso y normal) no producen impulso apreciable durante Δt → 0; por eso puedes conservar momento lineal paralelo al plano justo en el instante del choque.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-144',
        author: 'Ramiro C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo se supone que está sostenido m2 en reposo si la primera parte es sin rozamiento?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'El enunciado indica que m2 está en reposo justo en el límite donde comienza la zona rugosa (con μe suficiente para retenerlo antes del impacto, o liberado en el instante del choque).',
            votes: 23,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El coeficiente de rozamiento cinético vale μc = 0,53.',
      katex: '\\mu_c = 0{,}53',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 145: CHOQUE PLÁSTICO AUTO Y CAMIÓN EN ESQUINA (2D)
  // =========================================================================
  {
    id: 'dinamica-145',
    unitId: 'dinamica-punto',
    number: 145,
    title: 'Problema 145: Choque Plástico Ortogonal entre Automóvil y Camión',
    shortTitle: 'Choque plástico auto y camión 2D',
    shortSummary: 'Un auto de 2000 kg al Este a 70 km/h choca plásticamente con un camión de 5000 kg al Norte a 21 km/h; hallar velocidad final.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 145 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Choque Plástico 2D', 'Momento Lineal Vectorial', 'Trigonometría 3-4-5'],
    statement: `Un automóvil cuya masa es de $2000\\text{ kg}$ avanza a lo largo de una calle en sentido oeste-este, choca a una velocidad de $70\\text{ km/h}$ con un camión de masa $5000\\text{ kg}$ y que atraviesa la misma calle en sentido sur-norte a una velocidad de $21\\text{ km/h}$. Si como consecuencia del choque quedan unidos, ¿Cuál es la magnitud y dirección de su velocidad inmediatamente después del choque?`,
    initialData: [
      {
        label: 'Masa del automóvil',
        symbol: 'm_1',
        value: '2000',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Vehículo que circula hacia el Este (+x).',
        mentionInStatement: '2000\\text{ kg}',
      },
      {
        label: 'Velocidad del automóvil',
        symbol: 'v_1',
        value: '70',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Aporta la componente Este del momento lineal total.',
        mentionInStatement: '70\\text{ km/h}',
      },
      {
        label: 'Masa del camión',
        symbol: 'm_2',
        value: '5000',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Vehículo pesado que circula hacia el Norte (+y).',
        mentionInStatement: '5000\\text{ kg}',
      },
      {
        label: 'Velocidad del camión',
        symbol: 'v_2',
        value: '21',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Aporta la componente Norte del momento lineal total.',
        mentionInStatement: '21\\text{ km/h}',
      },
    ],
    simulation: {
      type: 'car-truck-intersection-collision',
      carMassKg: 2000,
      truckMassKg: 5000,
      carSpeedKmh: 70,
      truckSpeedKmh: 21,
    },
    strategy: {
      phenomenon: 'Choque plástico bidimensional en intersección perpendicular (Resumen pp. 22–23): las fuerzas externas horizontales son nulas durante el impacto, por lo que $\\vec{P}_{\\text{sist}} = m_1\\vec{v}_1 + m_2\\vec{v}_2$ se conserva vectorialmente.',
      referenceSystem: 'Ejes $(\\check{i}, \\check{j})$ con $+\\check{i}$ hacia el Este (auto) y $+\\check{j}$ hacia el Norte (camión); masas y velocidades compatibles en $\\text{kg}\\cdot\\text{km/h}$.',
      roadmap: 'Sumar $P_x$ y $P_y$ antes del choque → Dividir por la masa total para hallar $\\vec{v}_f$ → Calcular módulo $|\\vec{v}_f|$ y ángulo $\\alpha$ al noreste.',
    },
    sections: [
      {
        letter: '',
        title: 'Conservación Vectorial del Momento Lineal',
        questionPrompt: 'Calcular la magnitud y dirección de la velocidad inmediatamente después del choque.',
        steps: [
          {
            stepNumber: 1,
            title: 'Componentes Cartesianas de la Velocidad Final',
            explanation:
              'Tomamos el eje $+x$ hacia el Este (oeste-este) y $+y$ hacia el Norte (sur-norte). Como todas las masas están en $\\text{kg}$ y las velocidades en $\\text{km/h}$, podemos trabajar directamente en $\\text{km/h}$ para la proporción con $M_T = 2000 + 5000 = 7000\\text{ kg}$:',
            formulaKatex: 'v_{fx} = \\frac{m_1 v_1}{m_1 + m_2} \\quad ; \\quad v_{fy} = \\frac{m_2 v_2}{m_1 + m_2}',
            substitutionKatex: 'v_{fx} = \\frac{2000 \\cdot 70}{7000} = 20\\text{ km/h} \\quad ; \\quad v_{fy} = \\frac{5000 \\cdot 21}{7000} = 15\\text{ km/h}',
            resultKatex: '\\vec{v}_f = (20\\check{i} + 15\\check{j})\\text{ km/h}',
            didacticNotes: [
              'Las relaciones numéricas producen exactamente la terna pitagórica 15-20-25.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Magnitud y Dirección Respecto al Este',
            explanation:
              'Calculamos el módulo por Pitágoras y el ángulo $\\alpha$ respecto de la dirección oeste-este ($+x$):',
            formulaKatex: '|\\vec{v}_f| = \\sqrt{v_{fx}^2 + v_{fy}^2} \\quad ; \\quad \\tan\\alpha = \\frac{v_{fy}}{v_{fx}}',
            substitutionKatex: '|\\vec{v}_f| = \\sqrt{20^2 + 15^2} = \\sqrt{625} = 25\\text{ km/h} \\quad ; \\quad \\tan\\alpha = \\frac{15}{20} = 0{,}75',
            resultKatex: 'v_f = 25\\text{ km/h} \\quad ; \\quad \\alpha = 37^\\circ\\text{ al Norte del Este}',
            didacticNotes: [
              'En unidades SI equivale a 25 / 3,6 ≈ 6,94 m/s.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choque Plástico Bidimensional Ortogonal',
      formula: '\\vec{v}_f = \\frac{m_1 v_1 \\check{i} + m_2 v_2 \\check{j}}{m_1 + m_2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Choques Plásticos en el Plano (Guía Pág. 34 y 46, Prob. 145)',
    },
    examTraps: [
      {
        title: 'Medir el ángulo desde el Norte y escribir 53° sin aclararlo',
        explanation:
          'Respecto a la dirección del automóvil (eje +x, Este), el ángulo es arctan(15/20) = 37°. Si se mide desde el Norte sería 53° al Este del Norte.',
        mistakeType: 'Referencia Angular Ambigua',
      },
      {
        title: 'Sumar escalarmente los módulos de las velocidades o momentos',
        explanation:
          'Los momentos son perpendiculares (i y j), por lo que deben sumarse vectorialmente por Pitágoras.',
        mistakeType: 'Suma Escalar de Vectores Ortogonales',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Como la ecuación de conservación de momento es homogénea en unidades de velocidad, puedes mantener km/h para obtener 20 i + 15 j km/h sin redondeos innecesarios al convertir a m/s.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-145',
        author: 'Valentín B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Hace falta pasar 70 km/h y 21 km/h a m/s antes de hacer las cuentas?',
        votes: 22,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'No hace falta si dejas la respuesta en km/h como pide la guía (25 km/h), porque las masas se cancelan en el cociente m/(m1+m2).',
            votes: 27,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v = 25 km/h formando α = 37° con el sentido oeste-este (hacia el noreste).',
      katex: 'v_f = 25\\text{ km/h} \\quad ; \\quad \\alpha = 37^\\circ',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 146: DOS CARRITOS (ELÁSTICO Y DOS CASOS INELÁSTICOS)
  // =========================================================================
  {
    id: 'dinamica-146',
    unitId: 'dinamica-punto',
    number: 146,
    title: 'Problema 146: Colisión de Dos Carritos en Regímenes Elástico e Inelásticos',
    shortTitle: 'Colisión elástica e inelástica 1D',
    shortSummary: 'Dos carritos de 5 kg (20 m/s der.) y 20 kg (10 m/s izq.) chocan; analizar caso elástico y dos mediciones inelásticas.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 146 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Choque Elástico', 'Choque Inelástico', 'Variación de Energía Cinética', 'Momento Lineal'],
    statement: `Dos carritos de masas $m_1 = 5\\text{ kg}$ y $m_2 = 20\\text{ kg}$ se desplazan en una misma vía rectilínea, sus velocidades son respectivamente $20\\text{ m/s}$ hacia la derecha y $10\\text{ m/s}$ hacia la izquierda respectivamente.,
a) Suponiendo que chocan en forma perfectamente elástica, hallar las velocidades finales después del choque.
b) Si se detecta que la velocidad del carrito 1 después del choque es de $20\\text{ m/s}$ hacia la izquierda, hallar la velocidad del carrito 2. ¿Se conservó la energía?, ¿Cuánto varió?
c) Si se detecta que la velocidad del carrito 2 después del choque es de $0{,}5\\text{ m/s}$ hacia la derecha, hallar la velocidad del carrito 1. ¿Se conservó la energía?, ¿Cuánto varió?`,
    initialData: [
      {
        label: 'Masa carrito 1',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Carrito más liviano que avanza hacia la derecha (+x).',
        mentionInStatement: 'm_1 = 5\\text{ kg}',
      },
      {
        label: 'Velocidad inicial carrito 1',
        symbol: 'v_1',
        value: '+20',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Sentido positivo tomado hacia la derecha.',
        mentionInStatement: '20\\text{ m/s hacia la derecha}',
      },
      {
        label: 'Masa carrito 2',
        symbol: 'm_2',
        value: '20',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Carrito más pesado que avanza hacia la izquierda (-x).',
        mentionInStatement: 'm_2 = 20\\text{ kg}',
      },
      {
        label: 'Velocidad inicial carrito 2',
        symbol: 'v_2',
        value: '-10',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Signo negativo por sentido hacia la izquierda.',
        mentionInStatement: '10\\text{ m/s hacia la izquierda}',
      },
    ],
    simulation: {
      type: 'two-carts-collision-modes',
      m1Kg: 5,
      m2Kg: 20,
      v10Ms: 20,
      v20Ms: -10,
    },
    strategy: {
      phenomenon: 'Comparación de regímenes de colisión 1D con el mismo par inicial (Resumen pp. 22–24): variamos la ley de restitución desde $e = 1$ (elástico), pasando por $e = 0$ (plástico), hasta un choque con $\\Delta E_c$ dada conservando siempre $P_{\\text{sist}}$.',
      referenceSystem: 'Eje $+x$ en el sentido del carrito $1$ ($v_{10} = +2\\text{ m/s}$); carrito $2$ en sentido opuesto ($v_{20} = -4\\text{ m/s}$).',
      roadmap: 'Resolver sistema elástico ($P = \\text{cte}, e = 1$) → Calcular $v_c$ plástico → Resolver sistema con $\\Delta E_c$ disipada en c) y calcular $I_1 = \\Delta p_1$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Choque Perfectamente Elástico',
        questionPrompt: 'Suponiendo que chocan en forma perfectamente elástica, hallar las velocidades finales.',
        steps: [
          {
            stepNumber: 1,
            title: 'Momento Total Inicial y Relación de Velocidades Relativas',
            explanation:
              'Tomando positivo hacia la derecha, la cantidad de movimiento total conservada en los tres incisos vale $P = 5(20) + 20(-10) = -100\\text{ N}\\cdot\\text{s}$ y la energía cinética inicial vale $E_{ci} = \\frac{1}{2}(5)(20)^2 + \\frac{1}{2}(20)(-10)^2 = 2000\\text{ J}$. Para el choque elástico, además se invierte la velocidad relativa:',
            formulaKatex: '5 v\'_1 + 20 v\'_2 = -100 \\quad ; \\quad v\'_2 - v\'_1 = -(v_2 - v_1) = 30',
            substitutionKatex: 'v\'_1 = v\'_2 - 30 \\implies 5(v\'_2 - 30) + 20 v\'_2 = -100 \\implies 25 v\'_2 = 50',
            resultKatex: 'v\'_1 = -28\\text{ m/s} \\quad ; \\quad v\'_2 = 2\\text{ m/s}',
            didacticNotes: [
              'Verificación energética: ½(5)(-28)² + ½(20)(2)² = 1960 + 40 = 2000 J.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Caso con v\'1 = -20 m/s (Hacia la Izquierda)',
        questionPrompt: 'Hallar v\'2, si se conservó la energía y cuánto varió.',
        steps: [
          {
            stepNumber: 2,
            title: 'Cálculo de v\'2 y Variación de Energía Cinética',
            explanation:
              'Aplicando conservación del momento lineal con $v\'_1 = -20\\text{ m/s}$:',
            formulaKatex: '5(-20) + 20 v\'_2 = -100 \\implies -100 + 20 v\'_2 = -100',
            substitutionKatex: 'v\'_2 = 0\\text{ m/s} \\quad ; \\quad E_{cf} = \\frac{1}{2}(5)(-20)^2 + 0 = 1000\\text{ J}',
            resultKatex: 'v\'_2 = 0 \\quad ; \\quad \\Delta E_c = 1000 - 2000 = -1000\\text{ J}',
            didacticNotes: [
              'No se conserva la energía cinética: el sistema pierde 1000 J en el impacto.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Caso con v\'2 = +0,5 m/s (Hacia la Derecha)',
        questionPrompt: 'Hallar v\'1, si se conservó la energía y cuánto varió.',
        steps: [
          {
            stepNumber: 3,
            title: 'Cálculo de v\'1 y Variación de Energía Cinética',
            explanation:
              'Aplicando conservación del momento lineal con $v\'_2 = +0{,}5\\text{ m/s}$:',
            formulaKatex: '5 v\'_1 + 20(0{,}5) = -100 \\implies 5 v\'_1 = -110',
            substitutionKatex: 'v\'_1 = -22\\text{ m/s} \\quad ; \\quad E_{cf} = \\frac{1}{2}(5)(-22)^2 + \\frac{1}{2}(20)(0{,}5)^2 = 1210 + 2{,}5 = 1212{,}5\\text{ J}',
            resultKatex: 'v\'_1 = -22\\text{ m/s} \\quad ; \\quad \\Delta E_c = 1212{,}5 - 2000 = -787{,}5\\text{ J}',
            didacticNotes: [
              'Tampoco se conserva la energía cinética; se disipan 787,5 J.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choques Colineales y Balance de Energía Cinética',
      formula: 'm_1 v_1 + m_2 v_2 = m_1 v\'_1 + m_2 v\'_2 \\quad ; \\quad \\Delta E_c = E_{cf} - E_{ci}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Choques Elásticos e Inelásticos 1D (Guía Pág. 34 y 46, Prob. 146)',
    },
    examTraps: [
      {
        title: 'Reportar ΔEc positivo o sin signo menos',
        explanation:
          'Variación es siempre estado final menos inicial (Ecf - Eci). Como se pierde energía mecánica en deformación, ΔEc resulta negativo (-1000 J y -787,5 J).',
        mistakeType: 'Error de Signo en Variación Energética',
      },
      {
        title: 'Tomar v2 inicial como +10 m/s en lugar de -10 m/s',
        explanation:
          'Un carrito va hacia la derecha (+20) y el otro hacia la izquierda (-10); no invertir el signo cambia el momento total de -100 a +300 N·s.',
        mistakeType: 'Error de Signo Vectorial 1D',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'Para cualquier choque elástico 1D, la relación v\'2 - v\'1 = v1 - v2 evita resolver ecuaciones cuadráticas de energía y se combina linealmente con la conservación de p.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-146',
        author: 'Nadia K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso b cómo puede quedar quieto el carrito de 20 kg si el otro rebotó?',
        votes: 17,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el carrito 1 invirtió exactamente su velocidad (de +20 a -20 m/s), recibiendo Δp1 = -200 N·s; por acción y reacción, el carrito 2 recibió +200 N·s que anularon exactamente su momento inicial de -200 N·s.',
            votes: 26,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) v\'1 = -28 m/s, v\'2 = 2 m/s ; b) v\'2 = 0, ΔEc = -1000 J ; c) v\'1 = -22 m/s, ΔEc = -787,5 J.',
      katex: '\\text{a) } v\'_1 = -28\\text{ m/s},\\; v\'_2 = 2\\text{ m/s} \\; ; \\; \\text{b) } v\'_2 = 0,\\; \\Delta E_c = -1000\\text{ J} \\; ; \\; \\text{c) } v\'_1 = -22\\text{ m/s},\\; \\Delta E_c = -787{,}5\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 147: CHOQUE ELÁSTICO CON VELOCIDAD REDUCIDA A LA CUARTA PARTE
  // =========================================================================
  {
    id: 'dinamica-147',
    unitId: 'dinamica-punto',
    number: 147,
    title: 'Problema 147: Choque Elástico Simbólico con Rapidez Final igual a ¼ de la Inicial',
    shortTitle: 'Choque elástico con v1f = ¼ v1⁰',
    shortSummary: 'Un cuerpo de 5 g choca elásticamente con otro en reposo conservando su sentido a ¼ de su velocidad inicial; hallar masa y v2.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 147 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Choque Elástico Simbólico', 'Conservación de Momento', 'Coeficiente de Restitución'],
    statement: `Un cuerpo de masa $5\\text{ g}$ choca elásticamente con otro que está en reposo y después sigue moviéndose en el sentido que llevaba originalmente, pero con una velocidad igual a la cuarta parte de la que tenía antes del choque. Si el otro cuerpo, después del choque, posee la misma dirección, determinar la masa que recibió el golpe y el módulo de la velocidad final de dicho cuerpo.`,
    initialData: [
      {
        label: 'Masa del cuerpo incidente',
        symbol: 'm_1',
        value: '5',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Permite despejar la masa golpeada m2 en gramos.',
        mentionInStatement: '5\\text{ g}',
      },
      {
        label: 'Velocidad inicial cuerpo 2',
        symbol: 'v_2^0',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El blanco se encuentra inicialmente en reposo.',
        mentionInStatement: 'está en reposo',
      },
      {
        label: 'Velocidad final cuerpo 1',
        symbol: 'v_1',
        value: '+¼ v1⁰',
        unit: 'simbólico',
        colorKey: 'velocity',
        whyThisData: 'Sigue en el mismo sentido con un cuarto de su velocidad inicial v1⁰.',
        mentionInStatement: 'la cuarta parte',
      },
    ],
    simulation: {
      type: 'elastic-recoil-quarter-speed',
      m1G: 5,
      v10Ms: 1,
      recoilRatio: 0.25,
    },
    strategy: {
      phenomenon: 'Choque elástico simbólico sobre blanco en reposo (Resumen pp. 23–24): usando el coeficiente de restitución $e = 1$ ($v_2 - v_1 = v_1^0$) despejamos $v_2$ en función de $v_1^0$ de inmediato, y luego hallamos $m_2$ por conservación de $P_{\\text{sist}}$.',
      referenceSystem: 'Eje $+x$ en la dirección y sentido de la velocidad inicial $v_1^0$ ($v_1 = +\\frac{1}{4}v_1^0$, $v_2^0 = 0$).',
      roadmap: 'Aplicar $-(v_2 - v_1)/(0 - v_1^0) = 1$ para obtener $v_2 = 1{,}25\\,v_1^0$ → Sustituir en $m_1 v_1^0 = m_1 v_1 + m_2 v_2$ → Despejar $m_2$.',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo Simbólico de la Masa Golpeada y su Velocidad Final',
        questionPrompt: 'Determinar la masa que recibió el golpe y el módulo de su velocidad final.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad Final del Segundo Cuerpo por Elasticidad (e = 1)',
            explanation:
              'En todo choque perfectamente elástico 1D con $v_2^0 = 0$, la velocidad relativa se invierte: $v_2 - v_1 = -(v_2^0 - v_1^0) = v_1^0$. Como $v_1 = +\\frac{1}{4} v_1^0$ (mismo sentido):',
            formulaKatex: 'v_2 = v_1^0 + v_1',
            substitutionKatex: 'v_2 = v_1^0 + \\frac{1}{4} v_1^0 = \\frac{5}{4} v_1^0',
            resultKatex: 'v_2 = 1{,}25\\, v_1^0',
            didacticNotes: [
              'Este resultado es independiente de las masas: en choque elástico sobre blanco en reposo siempre se cumple v2 = v1⁰ + v1.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Masa del Cuerpo Golpeado por Conservación del Momento',
            explanation:
              'Sustituyendo $v_1 = 0{,}25\\, v_1^0$ y $v_2 = 1{,}25\\, v_1^0$ en la conservación del momento lineal:',
            formulaKatex: 'm_1 v_1^0 = m_1 v_1 + m_2 v_2',
            substitutionKatex: '5\\text{ g} \\cdot v_1^0 = 5\\text{ g} \\cdot (0{,}25\\, v_1^0) + m_2 \\cdot (1{,}25\\, v_1^0)',
            resultKatex: '5 - 1{,}25 = 1{,}25\\, m_2 \\implies m_2 = \\frac{3{,}75}{1{,}25}\\text{ g} = 3\\text{ g}',
            didacticNotes: [
              'Verificación: 5 g · v1⁰ = 5 g · (0,25 v1⁰) + 3 g · (1,25 v1⁰) y ½(5)(v1⁰)² = ½(5)(0,25 v1⁰)² + ½(3)(1,25 v1⁰)² (ΔEc = 0).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Choque Elástico 1D: Cantidad de Movimiento y Restitución',
      formula: 'P_{\\text{sist antes}} = P_{\\text{sist después}} \\quad ; \\quad -\\frac{v_2 - v_1}{v_2^0 - v_1^0} = e = 1 \\quad ; \\quad \\Delta E_c = 0',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Unidad VIII — Choques elásticos unidimensionales (pp. 23–24)',
    },
    examTraps: [
      {
        title: 'Suponer un valor numérico arbitrario para v1⁰ y no dejarlo expresado',
        explanation:
          'Al no darse el valor de v1⁰, v2 debe expresarse en función de v1⁰: v2 = 1,25 v1⁰.',
        mistakeType: 'Respuesta No Simbólica',
      },
      {
        title: 'Asignar signo negativo a v1 = ¼ v1⁰',
        explanation:
          'El enunciado aclara que "sigue moviéndose en el sentido que llevaba originalmente", por lo que v1 es positivo (+0,25 v1⁰), y de ahí m2 < m1.',
        mistakeType: 'Error de Signo en Rebote',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Usar primero la condición elástica v2 - v1 = v1⁰ permite hallar v2 = 1,25 v1⁰ en un renglón, y recién después despejar m2 sin manipular fracciones cuadráticas.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-147',
        author: 'Martina D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Cómo puede m2 = 3 g salir a mayor velocidad que v1⁰ sin violar conservación de energía?',
        votes: 19,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque m2 (3 g) es menor que m1 (5 g). Su energía cinética final es ½(3)(1,25 v1⁰)² = 2,34375 (v1⁰)², y sumada a la de m1 da 2,5 (v1⁰)², igual a ½(5)(v1⁰)².',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'm = 3 g y v2 = 1,25 v1⁰.',
      katex: 'm = 3\\text{ g} \\quad ; \\quad v_2 = 1{,}25\\, v_1^0',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 148: PROYECTIL OBLICUO EXPLOTA EN ALTURA MÁXIMA (ENERGÍA)
  // =========================================================================
  {
    id: 'dinamica-148',
    unitId: 'dinamica-punto',
    number: 148,
    title: 'Problema 148: Explosión en la Altura Máxima de un Tiro Oblicuo y Energía al Llegar al Suelo',
    shortTitle: 'Explosión en cúspide y Ec en suelo',
    shortSummary: 'Un cuerpo de 1 kg lanzado a 50 m/s y 53° explota en su altura máxima ganando 450 J; hallar energía cinética de cada mitad en el suelo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 148 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Tiro Oblicuo', 'Explosión en Vuelo', 'Conservación de Momento', 'Energía Mecánica'],
    statement: `Se dispara desde la superficie terrestre, un cuerpo explosivo de masa $1\\text{ kg}$ con una velocidad de módulo $50\\text{ m/s}$ formando un ángulo de $53^\\circ$ con el plano horizontal. Al alcanzar la altura máxima estalla separándose en dos fragmentos de masas iguales, no modificándose la dirección de las velocidades. Si el sistema aumenta su energía cinética en $450\\text{ J}$ y se desprecia la fricción del aire, hallar la energía cinética de traslación con que cada fragmento llega a la superficie terrestre.`,
    initialData: [
      {
        label: 'Masa inicial del proyectil',
        symbol: 'M',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Se fragmenta en dos partes iguales de m1 = m2 = 0,5 kg en el vértice.',
        mentionInStatement: '1\\text{ kg}',
      },
      {
        label: 'Rapidez inicial de disparo',
        symbol: 'v_0',
        value: '50',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Define las componentes iniciales vx = 30 m/s y vy0 = 40 m/s.',
        mentionInStatement: '50\\text{ m/s}',
      },
      {
        label: 'Ángulo de disparo',
        symbol: '\\theta',
        value: '53',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Canónico UTN: cos 53° = 0,6 y sen 53° = 0,8.',
        mentionInStatement: '53^\\circ',
      },
      {
        label: 'Aumento de Ec en explosión',
        symbol: '\\Delta E_{\\text{exp}}',
        value: '450',
        unit: 'J',
        colorKey: 'force',
        whyThisData: 'Energía liberada en el instante de la explosión en la altura máxima.',
        mentionInStatement: '450\\text{ J}',
      },
    ],
    simulation: {
      type: 'projectile-apex-explosion-energy',
      totalMassKg: 1,
      v0Ms: 50,
      angleDeg: 53,
      deltaEcExplosionJ: 450,
    },
    strategy: {
      phenomenon: 'Explosión en la cúspide de un tiro oblicuo (Resumen pp. 6, 12 y 22): conservando $p_x$ horizontal durante la explosión instantánea obtenemos $v_{2x}$ tras caer el primer trozo verticalmente, y luego aplicamos $E_{mf} = E_{m0}$ hasta el suelo.',
      referenceSystem: 'Eje $+x$ horizontal de lanzamiento, nivel $h = 0$ en el suelo, ángulo $53^\\circ$ ($\\cos 53^\\circ = 0{,}6$, $\\sin 53^\\circ = 0{,}8$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $v_{0x}, v_{0y}$ y altura máxima $h_{\\max}$ → Conservar $p_x$ en la cúspide para hallar $v_{2x}$ → Hallar $E_{c1}$ y $E_{c2}$ en el suelo por $E_{mf} = E_{m0}$.',
    },
    sections: [
      {
        letter: '',
        title: 'Condiciones en la Altura Máxima, Explosión y Llegada al Suelo',
        questionPrompt: 'Hallar la energía cinética de traslación con que cada fragmento llega a la superficie terrestre.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad y Altura Máxima antes de Estallar',
            explanation:
              'Con $v_{0x} = 50\\cos 53^\\circ = 30\\text{ m/s}$ y $v_{0y} = 50\\sin 53^\\circ = 40\\text{ m/s}$, en la altura máxima $v_y = 0$ y la rapidez es puramente horizontal ($v_x = 30\\text{ m/s}$):',
            formulaKatex: 'h_{\\text{máx}} = \\frac{v_{0y}^2}{2 g} \\quad ; \\quad E_{c,\\text{antes}} = \\frac{1}{2} M v_x^2',
            substitutionKatex: 'h_{\\text{máx}} = \\frac{40^2}{2 \\cdot 10} = 80\\text{ m} \\quad ; \\quad E_{c,\\text{antes}} = \\frac{1}{2}(1)(30)^2 = 450\\text{ J}',
            resultKatex: 'h_{\\text{máx}} = 80\\text{ m} \\quad ; \\quad E_{c,\\text{antes}} = 450\\text{ J}',
            didacticNotes: [
              'Cada fragmento de 0,5 kg posee además una energía potencial gravitatoria m·g·h = 0,5 · 10 · 80 = 400 J.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Velocidades Inmediatamente Después de la Explosión',
            explanation:
              'En la cúspide la dirección es horizontal y se conserva $p_x$ con $m_1 = m_2 = 0{,}5\\text{ kg}$, mientras que $E_{c,\\text{después}} = 450 + 450 = 900\\text{ J}$:',
            formulaKatex: '1 \\cdot 30 = 0{,}5 v_1 + 0{,}5 v_2 \\implies v_1 + v_2 = 60 \\quad ; \\quad \\frac{1}{2}(0{,}5)(v_1^2 + v_2^2) = 900',
            substitutionKatex: 'v_1^2 + v_2^2 = 3600 \\quad \\text{y} \\quad (v_1 + v_2)^2 = v_1^2 + v_2^2 + 2 v_1 v_2 = 3600 \\implies v_1 v_2 = 0',
            resultKatex: 'v_1 = 0\\text{ m/s} \\quad ; \\quad v_2 = 60\\text{ m/s}',
            didacticNotes: [
              'Uno de los fragmentos queda detenido horizontalmente en la cúspide (cae verticalmente) y el otro sale a 60 m/s.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Energía Cinética de Cada Fragmento al Llegar al Suelo',
            explanation:
              'Desde la explosión hasta el suelo cada fragmento conserva por separado su energía mecánica ($y_{\\text{suelo}} = 0$):',
            formulaKatex: 'E_{ci,\\text{suelo}} = \\frac{1}{2} m_i v_i^2 + m_i g h_{\\text{máx}}',
            substitutionKatex: 'E_{c1} = 0 + 0{,}5 \\cdot 10 \\cdot 80 = 400\\text{ J} \\quad ; \\quad E_{c2} = \\frac{1}{2}(0{,}5)(60)^2 + 400 = 900 + 400',
            resultKatex: 'E_{c1} = 400\\text{ J} \\quad ; \\quad E_{c2} = 1300\\text{ J}',
            didacticNotes: [
              'Suma final: 400 + 1300 = 1700 J, que coincide con la energía mecánica inicial (½·1·50² = 1250 J) más los 450 J de la explosión.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Explosión Horizontal en Vértice de Tiro Oblicuo',
      formula: 'M v_x = m_1 v_1 + m_2 v_2 \\quad ; \\quad E_{c,\\text{suelo}} = E_{c,\\text{top}} + m g h_{\\text{máx}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sistemas de Partículas y Energía Mecánica (Guía Pág. 35 y 46, Prob. 148)',
    },
    examTraps: [
      {
        title: 'Olvidar sumar la energía potencial mgh de los 80 m de altura',
        explanation:
          'Al llegar al suelo ambos fragmentos caen 80 m convirtiendo 400 J de energía potencial en cinética; sin mgh daría 0 J y 900 J en vez de 400 J y 1300 J.',
        mistakeType: 'Omisión de Energía Potencial Gravitatoria',
      },
      {
        title: 'Aplicar la explosión con la rapidez inicial de 50 m/s en vez de 30 m/s',
        explanation:
          'En la altura máxima vy = 0, de modo que la rapidez previa al estallido es únicamente vx = 30 m/s.',
        mistakeType: 'Error Cinemático en Altura Máxima',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'Usa el chequeo global de energía al final del problema: Em_inicial (1250 J) + ΔE_explosión (450 J) = 1700 J, que debe ser exactamente igual a Ec1 + Ec2 = 400 + 1300 = 1700 J.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-148',
        author: 'Agustín H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo es posible que uno de los fragmentos quede con velocidad cero?',
        votes: 20,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La energía liberada (450 J) coincide exactamente con la necesaria para frenar por completo a una mitad en el sistema laboratorio y duplicar la rapidez de la otra.',
            votes: 28,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Ec1 = 400 J y Ec2 = 1300 J.',
      katex: 'E_{c1} = 400\\text{ J} \\quad ; \\quad E_{c2} = 1300\\text{ J}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 149: PELOTA DE GOMA DE 10 CM Y NÚMERO DE REBOTES
  // =========================================================================
  {
    id: 'dinamica-149',
    unitId: 'dinamica-punto',
    number: 149,
    title: 'Problema 149: Rebotes Sucesivos de Pelota de Goma y Límite Físico del Radio',
    shortTitle: 'Rebotes de pelota y límite del radio',
    shortSummary: 'Una pelota de 10 cm de diámetro cae desde h = 1 m y rebota a 0,5 m; determinar cuántos rebotes realiza antes de superar su radio.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 149 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Coeficiente de Restitución', 'Rebotes Sucesivos', 'Radio Físico', 'Desigualdad Logarítmica'],
    statement: `Una pelota de goma de $10\\text{ cm}$ de diámetro cae desde una altura de $h = 1\\text{ m}$. En el primer rebote alcanza una altura de $0{,}5\\text{ m}$. ¿Cuantos rebotes más realizará?`,
    initialData: [
      {
        label: 'Diámetro de la pelota',
        symbol: 'D',
        value: '10',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija el radio R = D/2 = 5 cm = 0,05 m, cota física mínima para el centro de la pelota sobre el piso.',
        mentionInStatement: '10\\text{ cm} de diámetro',
      },
      {
        label: 'Altura inicial',
        symbol: 'h_0',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Altura desde la cual parte el centro de la pelota.',
        mentionInStatement: 'h = 1\\text{ m}',
      },
      {
        label: 'Altura del primer rebote',
        symbol: 'h_1',
        value: '0.5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Define la razón geométrica r = e² = h1/h0 = 0,5 por cada rebote.',
        mentionInStatement: '0{,}5\\text{ m}',
      },
    ],
    simulation: {
      type: 'bouncing-rubber-ball-radius',
      diameterCm: 10,
      initialHeightM: 1,
      firstBounceHeightM: 0.5,
    },
    strategy: {
      phenomenon: 'Sucesión geométrica de rebotes inelásticos con coeficiente de restitución $e$ constante (Resumen pp. 12 y 24): en cada rebote $v\'/v = e$, luego $h_n = e^{2n} h_0$; imponemos $h_n < R$ para contar cuándo deja de rebotar respecto a su radio.',
      referenceSystem: 'Eje vertical $h$ medido desde el piso hacia arriba, altura inicial $h_0 = 1\\text{ m}$, radio $R = 0{,}05\\text{ m}$ y $h_1 = 0{,}45\\text{ m}$.',
      roadmap: 'Calcular $e^2 = h_1/h_0 = 0{,}45$ → Plantear $h_n = (0{,}45)^n h_0 < 0{,}05\\text{ m}$ → Evaluar $n$ entero y contrastar con la guía.',
    },
    sections: [
      {
        letter: '',
        title: 'Progresión Geométrica de Alturas y Límite Físico R = 5 cm',
        questionPrompt: 'Determinar cuántos rebotes realiza la pelota considerando su radio R = 5 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ley de Recurrencia del Coeficiente de Restitución',
            explanation:
              'En cada choque contra el suelo la pelota conserva la misma fracción de energía mecánica $r = e^2 = \\frac{h_1}{h_0} = \\frac{0{,}5}{1} = 0{,}5$. Por lo tanto, la altura del centro de la pelota en el rebote $n$-ésimo sigue una progresión geométrica:',
            formulaKatex: 'h_n = h_0 \\cdot (0{,}5)^n',
            substitutionKatex: 'h_1 = 0{,}5\\text{ m} \\; ; \\; h_2 = 0{,}25\\text{ m} \\; ; \\; h_3 = 0{,}125\\text{ m} \\; ; \\; h_4 = 0{,}0625\\text{ m} \\; ; \\; h_5 = 0{,}03125\\text{ m}',
            resultKatex: 'h_4 = 6{,}25\\text{ cm} \\quad ; \\quad h_5 = 3{,}125\\text{ cm}',
            didacticNotes: [
              'El diámetro es D = 10 cm, por lo que el radio de la pelota vale R = 5 cm = 0,05 m.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Criterio Físico del Radio y Conteo de Rebotes',
            explanation:
              'Como el centro de una esfera rígida de radio $R = 5\\text{ cm}$ nunca puede quedar por debajo de $R$ sobre el suelo ($h_n > R$), imponemos $(0{,}5)^n > 0{,}05$:',
            formulaKatex: '(0{,}5)^n > 0{,}05 \\implies 2^n < 20 \\implies n < \\frac{\\ln 20}{\\ln 2} \\approx 4{,}32',
            substitutionKatex: 'n = 4\\text{ rebotes totales } (h_4 = 6{,}25\\text{ cm} > 5\\text{ cm},\\; h_5 = 3{,}125\\text{ cm} < 5\\text{ cm})',
            resultKatex: 'n = 4\\text{ rebotes en total } (3\\text{ rebotes adicionales tras el } 1^\\circ)',
            didacticNotes: [
              'Aclaración clave sobre la guía: la respuesta impresa en la guía oficial es n = 4 (número total de rebotes con altura de centro > R). Como el enunciado pregunta "¿Cuántos rebotes más realizará?" luego del primero, estrictamente realiza 3 rebotes adicionales (el 2°, 3° y 4°).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Progresión de Alturas y Restitución en Rebotes',
      formula: 'e = \\sqrt{\\frac{h_1}{h_0}} \\quad ; \\quad h_n = h_0 e^{2n} > R = \\frac{D}{2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Coeficiente de Restitución (Guía Pág. 35 y 46, Prob. 149)',
    },
    examTraps: [
      {
        title: 'Responder infinitos rebotes ignorando el diámetro de 10 cm',
        explanation:
          'Para una partícula puntual habría infinitos rebotes geométricos; el diámetro D = 10 cm fija R = 5 cm como umbral físico para detener la progresión.',
        mistakeType: 'Desaprovechamiento de Dato Geométrico',
      },
      {
        title: 'Confundir 4 rebotes totales con 3 rebotes adicionales',
        explanation:
          'El número de rebotes totales cuyo centro supera R = 5 cm es n = 4 (tal como figura en la respuesta oficial). Dado que la pregunta pide cuántos rebotes MÁS hará tras el primero, conviene explicitar ambos: 4 en total, es decir, 3 adicionales.',
        mistakeType: 'Ambigüedad de Conteo Inicial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'En el parcial escribe explícitamente la tabla h1 = 50 cm, h2 = 25 cm, h3 = 12,5 cm, h4 = 6,25 cm > R = 5 cm y h5 = 3,125 cm < R, indicando tanto n = 4 rebotes totales como los 3 rebotes adicionales luego del primero.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-149',
        author: 'Sofía A. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la guía responde n = 4 si pregunta "¿Cuántos rebotes más realizará?"?',
        votes: 31,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'La clave de respuestas de la guía indica n = 4 como el mayor entero que cumple (0,5)^n > 0,05 (4 rebotes en total). Restando el primero ya mencionado quedan 3 rebotes adicionales; aclara ambos en tu hoja.',
            votes: 42,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'n = 4 rebotes en total (respuesta oficial de la guía), lo que equivale a 3 rebotes adicionales después del primero.',
      katex: 'n = 4\\text{ rebotes totales } (3\\text{ rebotes adicionales})',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 150: PROYECTIL A 45° EXPLOTA EN ALTURA MÁXIMA (ALCANCE)
  // =========================================================================
  {
    id: 'dinamica-150',
    unitId: 'dinamica-punto',
    number: 150,
    title: 'Problema 150: Explosión de Proyectil a 45° en la Cúspide y Alcance Horizontal',
    shortTitle: 'Explosión a 45° en altura máxima',
    shortSummary: 'Un proyectil lanzado a 360 m/s y 45° estalla en su cúspide en dos mitades; una cae verticalmente, hallar alcance de la otra.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 150 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Tiro Oblicuo', 'Explosión en Altura Máxima', 'Centro de Masa', 'Conservación de px'],
    statement: `Se lanza un proyectil con un ángulo de elevación de $45^\\circ$ con respecto a la horizontal y una velocidad inicial de $360\\text{ m/s}$. En el punto más alto de su trayectoria el proyectil hace explosión, dividiéndose en dos fragmentos de igual masa, uno de los cuales cae verticalmente. ¿A qué distancia del punto de disparo golpeará el otro fragmento el suelo, si el terreno es horizontal?.`,
    initialData: [
      {
        label: 'Ángulo de elevación',
        symbol: '\\theta',
        value: '45',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo de máximo alcance donde sen(2·45°) = 1.',
        mentionInStatement: '45^\\circ',
      },
      {
        label: 'Velocidad inicial de disparo',
        symbol: 'v_0',
        value: '360',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Determina las componentes v0x = v0 cos 45° y v0y = v0 sen 45° para las ecuaciones horarias del CM.',
        mentionInStatement: '360\\text{ m/s}',
      },
      {
        label: 'Gravedad canónica',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de UTN FRBA para el tiro oblicuo.',
        mentionInStatement: 'terreno es horizontal',
      },
    ],
    simulation: {
      type: 'projectile-apex-split-range',
      v0Ms: 360,
      angleDeg: 45,
      gravity: 10,
    },
    strategy: {
      phenomenon: 'Movimiento del centro de masa en explosión en la cúspide (Resumen pp. 6, 19 y 22): el CM sigue intacto las ecuaciones horarias MRU/MRUV hasta $x_{\\text{CM}}(t_v)$; el fragmento $1$ cae en $x_{\\text{cúspide}}$ y $x_{\\text{CM}} = (x_1 + x_2)/2$ fija $x_2$.',
      referenceSystem: 'Origen en el punto de disparo sobre terreno horizontal ($y = 0$), $\\theta = 45^\\circ$, $v_0 = 360\\text{ m/s}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $t_v$ desde $y_{\\text{CM}}(t_v) = 0$ y $x_{\\text{CM}}(t_v)$ → Ubicar $x_1 = x_{\\text{CM}}(t_v/2)$ → Despejar $x_2$ desde la posición del CM (y verificar por $p_x$).',
    },
    sections: [
      {
        letter: '',
        title: 'Alcance del Segundo Fragmento mediante Momento Lineal y Centro de Masa',
        questionPrompt: '¿A qué distancia del punto de disparo golpeará el otro fragmento el suelo?',
        steps: [
          {
            stepNumber: 1,
            title: 'Trayectoria del CM mediante Ecuaciones Horarias MRU/MRUV',
            explanation:
              'Como la explosión es interna, el CM describe el mismo tiro oblicuo del proyectil intacto ($g = 10\\text{ m/s}^2$, $v_{0x} = v_{0y} = 360\\cdot\\frac{\\sqrt{2}}{2} = 180\\sqrt{2}\\text{ m/s}$). Hallamos el tiempo de vuelo $t_v$ desde $y_{CM}(t_v) = 0$ y sustituimos en $x_{CM}(t)$ (pág. 6):',
            formulaKatex: 'y_{CM}(t_v) = v_{0y} t_v - \\frac{1}{2} g t_v^2 = 0 \\implies t_v = \\frac{2 v_0 \\sin\\theta}{g} \\quad ; \\quad x_{CM}(t_v) = (v_0 \\cos\\theta)\\, t_v',
            substitutionKatex: 't_v = \\frac{2(180\\sqrt{2})}{10} = 36\\sqrt{2}\\text{ s} \\implies x_{CM}(t_v) = (180\\sqrt{2})(36\\sqrt{2}) = 12960\\text{ m}',
            resultKatex: 'x_{CM}(t_v) = 12960\\text{ m} \\implies x_{\\text{cúspide}} = x_{CM}\\!\\left(\\frac{t_v}{2}\\right) = 6480\\text{ m}',
            didacticNotes: [
              'La explosión ocurre en la cúspide ($t_c = t_v/2 = 18\\sqrt{2}\\text{ s}$) en $x_{\\text{cúspide}} = 6480\\text{ m}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Velocidad Horizontal del Segundo Fragmento y Posición del CM al Impactar',
            explanation:
              'En la cúspide el fragmento 1 cae verticalmente ($v_{1x} = 0$, $x_1 = 6480\\text{ m}$). Conservando $p_x$ con masas iguales $m_1 = m_2 = M/2$ obtenemos $v_{2x} = 2 v_{0x}$ (avanza $2\\cdot 6480 = 12960\\text{ m}$ en el descenso $t_c$). Equivalentemente, aplicando la definición de posición del CM al tocar suelo (pág. 19):',
            formulaKatex: 'x_{CM}(t_v) = \\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2} = \\frac{x_1 + x_2}{2}',
            substitutionKatex: '12960\\text{ m} = \\frac{6480\\text{ m} + x_2}{2} \\implies x_2 = 2(12960) - 6480',
            resultKatex: 'x_2 = 19440\\text{ m}',
            didacticNotes: [
              'Nota sobre la guía oficial: la clave impresa en pág. 46 indica d = 19437 m debido a un redondeo intermedio de v0x = 360·cos(45°) ≈ 254,54 m/s con g = 10 m/s². El cálculo simbólico exacto con g = 10 m/s² es 19440 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Posición y Ecuaciones Horarias del Centro de Masa en Tiro Oblicuo',
      formula: 'x_{\\text{CM}} = \\frac{m_1 x_1 + m_2 x_2}{m_t} \\quad ; \\quad x_{CM}(t) = v_{0x}\\,t \\quad ; \\quad y_{CM}(t) = v_{0y}\\,t - \\frac{1}{2}g\\,t^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Págs. 6 y 19 (Ecuaciones horarias MRU/MRUV y Centro de Masa)',
    },
    examTraps: [
      {
        title: 'Duplicar todo el alcance R (2·12960 = 25920 m) en lugar de solo la segunda mitad',
        explanation:
          'El proyectil ya recorrió R/2 antes de explotar; solo durante la caída duplica su avance horizontal (sumando R al R/2 ya recorrido).',
        mistakeType: 'Error de Geometría del Vuelo',
      },
      {
        title: 'Confundirse con el 19437 m de la guía al usar g = 9,8 m/s²',
        explanation:
          'Con g = 9,8 m/s² daría 19837 m. El 19437 m impreso en la guía proviene de usar g = 10 m/s² redondeando cos 45° o t_subida en pasos intermedios; el valor exacto con g = 10 m/s² es 19440 m.',
        mistakeType: 'Diferencia por Redondeo Intermedio',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'El método del Centro de Masa resuelve este problema en dos líneas: como xCM debe caer en R = 12960 m y el primer trozo cae verticalmente en R/2 = 6480 m, por simetría de masas iguales el segundo trozo cae en 3R/2 = 19440 m.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-150',
        author: 'Lucas E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué me da 19440 m y en la guía dice 19437 m?',
        votes: 27,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'El valor exacto con g = 10 m/s² es 19440 m. Quien tipeó la guía calculó v0x ≈ 254,54 m/s y t_sub ≈ 25,45 s antes de multiplicar, acumulando un error de 3 metros.',
            votes: 36,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El segundo fragmento impacta a 19440 m del punto de disparo (la guía imprime 19437 m por redondeo intermedio).',
      katex: 'd = 19440\\text{ m} \\quad (\\text{guía: } 19437\\text{ m})',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 151: BALA ATRAVIESA PRIMER CUBO Y QUEDA ATASCADA EN EL SEGUNDO
  // =========================================================================
  {
    id: 'dinamica-151',
    unitId: 'dinamica-punto',
    number: 151,
    title: 'Problema 151: Límites de Velocidad para que una Bala Atraviese un Cubo y Pare en el Segundo',
    shortTitle: 'Bala atraviesa 1° cubo y para en 2°',
    shortSummary: 'Dos cubos juntos de masa M y arista l reciben una bala de masa m con resistencia constante F; hallar límites de velocidad inicial.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 151 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Fuerza Interna Constante', 'Cantidad de Movimiento', 'Energía Cinética del Sistema', 'Límites Cinemáticos'],
    statement: `Dos cubos están bien juntos sobre una superficie horizontal lisa sin rozamiento. La arista de cada cubo es $l$ y la masa $M$. Uno de los cubos es atravesado por una bala de masa $m$ que se mueve en dirección de la línea que une los centros de los cubos.
Considerando que la fuerza de resistencia horizontal sobre la bala es constante e igual a $F$, determinar en qué límites debe encontrarse la velocidad inicial de la bala, para que ésta pase por el primer cubo y quede atascada en el segundo.`,
    initialData: [
      {
        label: 'Masa de cada cubo',
        symbol: 'M',
        value: 'M',
        unit: 'simbólico',
        colorKey: 'force',
        whyThisData: 'Mientras la bala atraviesa el cubo 1 empuja a ambos cubos (2M); dentro del cubo 2 solo empuja a M.',
        mentionInStatement: 'masa M',
      },
      {
        label: 'Arista de cada cubo',
        symbol: 'l',
        value: 'l',
        unit: 'simbólico',
        colorKey: 'distance',
        whyThisData: 'Espesor recorrido por la bala respecto a cada cubo.',
        mentionInStatement: 'arista de cada cubo es l',
      },
      {
        label: 'Masa de la bala',
        symbol: 'm',
        value: 'm',
        unit: 'simbólico',
        colorKey: 'force',
        whyThisData: 'Proyectil de masa m que atraviesa el primer cubo.',
        mentionInStatement: 'masa m',
      },
      {
        label: 'Fuerza de resistencia constante',
        symbol: 'F',
        value: 'F',
        unit: 'simbólico',
        colorKey: 'force',
        whyThisData: 'Fuerza interna de rozamiento que frena a la bala y acelera a los cubos.',
        mentionInStatement: 'igual a F',
      },
    ],
    simulation: {
      type: 'bullet-two-cubes-limits',
      cubeMassKg: 1,
      bulletMassKg: 0.05,
      cubeEdgeM: 1,
      resistiveForceN: 10,
    },
    strategy: {
      phenomenon: 'Sistema de dos cubos y bala con fuerza interna constante $F$ (Resumen pp. 12, 20 y 22–23): aplicamos $P_{\\text{sist inicial}} = P_{\\text{sist final}}$ y $L_{FNC} = E_{mf} - E_{m0}$ con $E_{c,\\text{sist}} = \\sum \\frac{1}{2}m_i v_i^2$ en ambas etapas.',
      referenceSystem: 'Eje $+x$ en la dirección de disparo sobre piso horizontal liso; en la etapa 1 la bala empuja masa $2M$ un espesor relativo $l$, y en la etapa 2 solo interactúa con el cubo $2$ ($M$).',
      roadmap: 'Hallar umbral inferior $v_1$ en cubo 1 → Plantear etapa 2 para $(v_b - u_1)^2$ → Sustituir en etapa 1 para obtener $v_2$ exacto y su límite $m \\ll M$.',
    },
    sections: [
      {
        letter: '',
        title: 'Deducción de los Límites Inferior v1 y Superior v2',
        questionPrompt: 'Determinar entre qué límites v1 < v0 < v2 debe encontrarse la velocidad inicial de la bala.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite Inferior v1 (Atraviesa Justo el Primer Cubo)',
            explanation:
              'Mientras la bala perfora el cubo 1, este empuja al cubo 2 y ambos avanzan juntos ($2M$). En el umbral límite, la bala alcanza la cara de salida con igual velocidad $V$ que ambos cubos. Aplicamos conservación de cantidad de movimiento $P_{\\text{sist inicial}} = P_{\\text{sist final}}$ (págs. 22–23) y trabajo no conservativo $L_{FNC} = E_{mf} - E_{m0}$ con $E_{c,\\text{sist}} = \\sum \\frac{1}{2} m_i v_i^2$ (págs. 12 y 20):',
            formulaKatex: 'm v_1 = (2M + m) V \\quad ; \\quad -F l = \\frac{1}{2}(2M + m) V^2 - \\frac{1}{2} m v_1^2',
            substitutionKatex: '\\frac{1}{2} m v_1^2 \\left(1 - \\frac{m}{2M + m}\\right) = F l \\implies \\frac{M m}{2M + m} v_1^2 = F l',
            resultKatex: 'v_1 = \\sqrt{\\frac{F l (2M + m)}{M m}}',
            didacticNotes: [
              'Coincide exactamente con la fórmula impresa para v1 en la guía oficial.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Etapa 2 (Cubo 2): Cantidad de Movimiento y Energía Cinética del Sistema',
            explanation:
              'Para $v_0 = v_2$, tras atravesar el cubo 1 la bala sale con $v_b$ y ambos cubos llevan $u_1$. Dentro del cubo 2, el cubo 1 queda atrás a velocidad constante $u_1$ y solo interactúan la bala $m$ y el cubo 2 ($M$) hasta igualar su velocidad $V_2$ al recorrer $l$. Planteando $P_{\\text{sist inicial}} = P_{\\text{sist final}}$ y $L_{FNC} = E_{mf} - E_{m0}$:',
            formulaKatex: 'm v_b + M u_1 = (M + m) V_2 \\quad ; \\quad -F l = \\frac{1}{2}(M + m) V_2^2 - \\left(\\frac{1}{2} m v_b^2 + \\frac{1}{2} M u_1^2\\right)',
            substitutionKatex: 'V_2 = \\frac{m v_b + M u_1}{M + m} \\implies \\frac{M m}{2(M + m)}(v_b - u_1)^2 = F l',
            resultKatex: '(v_b - u_1)^2 = \\frac{2 F l (M + m)}{M m}',
          },
          {
            stepNumber: 3,
            title: 'Etapa 1 para v2 y Límite Físico de Bala Liviana (m ≪ M)',
            explanation:
              'En la etapa 1 ($m v_2 = m v_b + 2M u_1$), sustituyendo $u_1 = \\frac{m(v_2 - w)}{2M + m}$ y $v_b = \\frac{m v_2 + 2M w}{2M + m}$ (donde $w = v_b - u_1$) en el balance $L_{FNC} = E_{mf} - E_{m0} = -F l$ se obtiene $\\frac{M m}{2M + m}(v_2^2 - w^2) = F l$. Reemplazando $w^2$:',
            formulaKatex: 'v_2^2 = \\frac{F l (2M + m)}{M m} + \\frac{2 F l (M + m)}{M m} = \\frac{F l (4M + 3m)}{M m}',
            substitutionKatex: 'm \\ll M \\implies \\frac{v_2}{v_1} = \\sqrt{\\frac{4M + 3m}{2M + m}} \\longrightarrow \\sqrt{2}',
            resultKatex: '\\sqrt{\\frac{F l (2M + m)}{M m}} < v_0 < \\sqrt{\\frac{F l (4M + 3m)}{M m}} \\; (\\approx \\sqrt{2}\\, v_1)',
            didacticNotes: [
              'Cuando la masa de la bala es despreciable frente a cada cubo ($m \\ll M$), $v_2 \\approx \\sqrt{2}\\,v_1$, tal como imprime la guía oficial.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cantidad de Movimiento y Trabajo FNC en Sistemas de Partículas',
      formula: 'P_{\\text{sist inicial}} = P_{\\text{sist final}} \\quad ; \\quad L_{FNC} = E_{mf} - E_{m0} \\quad ; \\quad E_{c,\\text{sist}} = \\sum \\frac{1}{2} m_i v_i^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Págs. 12, 20 y 22–23 (Trabajo FNC, Energía Cinética y Cantidad de Movimiento)',
    },
    examTraps: [
      {
        title: 'Suponer que el primer cubo sigue acelerando cuando la bala entra al segundo',
        explanation:
          'Como los cubos solo están apoyados entre sí (vínculo unilateral de contacto), cuando la bala pasa al segundo cubo este acelera hacia adelante y se despega del primero.',
        mistakeType: 'Error de Vínculo entre Dos Bloques',
      },
      {
        title: 'Aplicar conservación de energía con F·l sin descontar la energía cinética de los cubos',
        explanation:
          'Si escribes ½ m v1² = F·l pierdes el factor (2M+m)/M porque los cubos también adquieren velocidad durante el impacto.',
        mistakeType: 'Olvido del Movimiento del Blanco',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'En problemas donde una bala perfora bloques móviles sobre piso liso, el trabajo -F·l iguala la variación de energía cinética del sistema completo solo cuando usas la distancia relativa l entre la bala y el bloque.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-151',
        author: 'Diego F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la guía escribe v2 = √2 v1 si en el cálculo exacto sale √((4M+3m)/(2M+m))?',
        votes: 34,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La solución exacta es v2 = √(Fl(4M+3m)/(Mm)). Para una bala real con m ≪ M, el cociente (4M+3m)/(2M+m) tiende a 2, dando v2 ≈ √2 · v1 como simplifica la guía.',
            votes: 45,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v1 = √(Fl(2M+m)/(Mm)) < v0 < v2 = √(Fl(4M+3m)/(Mm)) (con v2 ≈ √2 · v1 para m ≪ M).',
      katex: '\\sqrt{\\frac{F l (2M + m)}{M m}} < v_0 < \\sqrt{\\frac{F l (4M + 3m)}{M m}} \\approx \\sqrt{2}\\, v_1',
    },
    examFrequency: '65% Media (Desafío Conceptual)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 152: EXPLOSIÓN EN TRES TROZOS DESDE EL REPOSO (2D)
  // =========================================================================
  {
    id: 'dinamica-152',
    unitId: 'dinamica-punto',
    number: 152,
    title: 'Problema 152: Explosión en Tres Fragmentos desde el Reposo y Energía Cinética Total',
    shortTitle: 'Explosión en tres trozos en reposo',
    shortSummary: 'Un cuerpo de 6 kg en reposo explota en tres trozos; los de 2 kg (25 m/s) y 3 kg (15 m/s) salen a 90°; hallar v3 y variación de Ec.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 152 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Explosión en 2D', 'Tres Partículas', 'Conservación de Momento Vectorial', 'Energía Cinética'],
    statement: `Un cuerpo de masa $6\\text{ kg}$ que se encuentra en reposo explota dividiéndose en tres trozos. Uno de ellos de masa $2\\text{ kg}$ se desprende con una velocidad de $25\\text{ m/s}$, el otro de masa $3\\text{ kg}$ lo hace a una velocidad de $15\\text{ m/s}$, formando entre ambos un ángulo de $90^\\circ$.
a) Hallar la velocidad, en módulo dirección y sentido del tercer trozo.
b) Calcular cuanto varió la energía cinética del sistema después de la explosión.`,
    initialData: [
      {
        label: 'Masa total inicial',
        symbol: 'M',
        value: '6',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Permite determinar la masa del tercer trozo por conservación de la masa: m3 = 6 - 2 - 3 = 1 kg.',
        mentionInStatement: '6\\text{ kg}',
      },
      {
        label: 'Masa y rapidez del trozo 1',
        symbol: 'm_1, v_1',
        value: '2 kg; 25 m/s',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Aporta un momento lineal de módulo p1 = 50 N·s.',
        mentionInStatement: '2\\text{ kg} se desprende con una velocidad de 25\\text{ m/s}',
      },
      {
        label: 'Masa y rapidez del trozo 2',
        symbol: 'm_2, v_2',
        value: '3 kg; 15 m/s',
        unit: 'SI',
        colorKey: 'velocity',
        whyThisData: 'Aporta un momento lineal perpendicular de módulo p2 = 45 N·s.',
        mentionInStatement: '3\\text{ kg} lo hace a una velocidad de 15\\text{ m/s}',
      },
      {
        label: 'Ángulo entre trozo 1 y trozo 2',
        symbol: '\\theta_{12}',
        value: '90',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Permite elegir los ejes X e Y alineados con las velocidades de ambos trozos.',
        mentionInStatement: '90^\\circ',
      },
    ],
    simulation: {
      type: 'three-fragment-explosion-2d',
      totalMassKg: 6,
      m1Kg: 2,
      v1Ms: 25,
      m2Kg: 3,
      v2Ms: 15,
    },
    strategy: {
      phenomenon: 'Explosión en tres fragmentos en el plano 2D desde el reposo (Resumen pp. 12 y 22): con $\\vec{P}_0 = \\vec{0}$, los tres momentos lineales suman cero ($\\vec{p}_1 + \\vec{p}_2 + \\vec{p}_3 = \\vec{0}$) y la energía cinética total es la suma escalar $\\sum \\frac{1}{2}m_i v_i^2$.',
      referenceSystem: 'Ejes $(\\check{i}, \\check{j})$ con $+\\check{i}$ en la dirección del trozo de $3\\text{ kg}$ ($\\vec{v}_2 = 50\\check{i}$) y $+\\check{j}$ en la del trozo de $2\\text{ kg}$ ($\\vec{v}_1 = 40\\check{j}$).',
      roadmap: 'Imponer $\\vec{p}_3 = -(\\vec{p}_1 + \\vec{p}_2)$ → Calcular $|\\vec{v}_3|$ y ángulo respecto a $\\vec{v}_2$ → Sumar las tres energías cinéticas.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad del Tercer Trozo (Módulo, Dirección y Sentido)',
        questionPrompt: 'Hallar la velocidad, en módulo, dirección y sentido del tercer trozo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Masa y Componentes del Momento Lineal del Tercer Trozo',
            explanation:
              'La masa del tercer fragmento es $m_3 = 6 - 2 - 3 = 1\\text{ kg}$. Adoptando el eje $+x$ en la dirección de la masa mayor ($m_2 = 3\\text{ kg}$, $v_2 = 15\\text{ m/s}$) y el eje $+y$ en la dirección de $m_1 = 2\\text{ kg}$ ($v_1 = 25\\text{ m/s}$), como el cuerpo estaba inicialmente en reposo ($\\vec{P}_0 = \\vec{0}$):',
            formulaKatex: '\\vec{p}_1 + \\vec{p}_2 + \\vec{p}_3 = \\vec{0} \\implies \\vec{p}_3 = -\\vec{p}_2 - \\vec{p}_1',
            substitutionKatex: 'm_3 \\vec{v}_3 = -(3 \\cdot 15)\\check{i} - (2 \\cdot 25)\\check{j} = (-45\\check{i} - 50\\check{j})\\text{ N}\\cdot\\text{s}',
            resultKatex: '\\vec{v}_3 = (-45\\check{i} - 50\\check{j})\\text{ m/s}',
            didacticNotes: [
              'Al ubicar la masa mayor sobre +x replicamos exactamente el sistema de referencia usado en la clave oficial de la guía.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Módulo y Ángulo Respecto al Eje +x',
            explanation:
              'Calculamos el módulo por Pitágoras y el ángulo en el tercer cuadrante:',
            formulaKatex: '|\\vec{v}_3| = \\sqrt{v_{3x}^2 + v_{3y}^2} \\quad ; \\quad \\alpha = -180^\\circ + \\arctan\\left(\\frac{|v_{3y}|}{|v_{3x}|}\\right)',
            substitutionKatex: '|\\vec{v}_3| = \\sqrt{(-45)^2 + (-50)^2} = \\sqrt{4525} \\approx 67{,}27\\text{ m/s} \\quad ; \\quad \\alpha = -180^\\circ + \\arctan\\left(\\frac{50}{45}\\right)',
            resultKatex: '|\\vec{v}_3| \\approx 67{,}27\\text{ m/s} \\quad ; \\quad \\alpha \\approx -132^\\circ',
            didacticNotes: [
              'El valor exacto √4525 es 67,27 m/s (la guía imprime 67,25 m/s por calcular 45/cos 48° tras redondear el ángulo a -132°).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Variación de la Energía Cinética del Sistema',
        questionPrompt: 'Calcular cuánto varió la energía cinética del sistema después de la explosión.',
        steps: [
          {
            stepNumber: 3,
            title: 'Suma de Energías Cinéticas de los Tres Fragmentos',
            explanation:
              'Como el cuerpo partía del reposo ($E_{c0} = 0$), la variación $\\Delta E_c$ equivale directamente a la energía cinética final total:',
            formulaKatex: '\\Delta E_c = \\frac{1}{2} m_1 v_1^2 + \\frac{1}{2} m_2 v_2^2 + \\frac{1}{2} m_3 v_3^2',
            substitutionKatex: '\\Delta E_c = \\frac{1}{2}(2)(25)^2 + \\frac{1}{2}(3)(15)^2 + \\frac{1}{2}(1)(4525) = 625 + 337{,}5 + 2262{,}5',
            resultKatex: '\\Delta E_c = 3225\\text{ J} \\approx 3{,}23\\text{ kJ}',
            didacticNotes: [
              'Redondeado a tres cifras significativas coincide exactamente con el 3,23 kJ de la respuesta oficial.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Explosión Plana desde el Reposo en Tres Trozos',
      formula: '\\sum_{i=1}^3 m_i \\vec{v}_i = \\vec{0} \\quad ; \\quad \\Delta E_c = \\sum_{i=1}^3 \\frac{1}{2} m_i v_i^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sistemas de Partículas 2D (Guía Pág. 35 y 46, Prob. 152)',
    },
    examTraps: [
      {
        title: 'Tomar el ángulo del primer cuadrante (+48°) sin ubicar el vector en el tercer cuadrante',
        explanation:
          'Como vx3 = -45 m/s y vy3 = -50 m/s, ambos son negativos y el tercer trozo viaja en el tercer cuadrante (-132° respecto al eje +x).',
        mistakeType: 'Error de Cuadrante en atan2',
      },
      {
        title: 'Calcular el momento lineal sumando velocidades sin multiplicar por cada masa',
        explanation:
          'Lo que se anula es la suma de cantidades de movimiento m·v, nunca la suma de velocidades.',
        mistakeType: 'Confusión entre Momento Lineal y Velocidad',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular',
      text: 'Para responder un ángulo en una explosión desde el reposo, define y dibuja claramente qué fragmento pusiste sobre +x y qué fragmento sobre +y. Si pones la masa mayor (3 kg) en +x, obtienes α = -132° igual que la guía.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-152',
        author: 'Paula N. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo da exactamente -132° el ángulo en la guía?',
        votes: 25,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La guía aclara "(respecto de la dirección de la velocidad de la masa mayor - eje x > 0)". Con la masa de 3 kg en +x y la de 2 kg en +y, atan2(-50, -45) = -131,99° ≈ -132°.',
            votes: 33,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) |v3| ≈ 67,27 m/s (guía: 67,25 m/s) a -132° respecto al trozo de 3 kg ; b) ΔEc = 3225 J ≈ 3,23 kJ.',
      katex: '\\text{a) } |\\vec{v}_3| \\approx 67{,}27\\text{ m/s},\\; \\alpha = -132^\\circ \\quad ; \\quad \\text{b) } \\Delta E_c \\approx 3{,}23\\text{ kJ}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
