import { Exercise } from '@/types/exercise';

export const FLUIDOS_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: FUERZA HIDROSTÁTICA EN FONDO Y PAREDES DE UNA PISCINA
  // =========================================================================
  {
    id: 'fluidos-01',
    unitId: 'fluidos',
    number: 1,
    title: 'Problema 1: Fuerza Hidrostática sobre el Fondo y las Paredes de una Piscina',
    shortTitle: 'Piscina: fuerza en fondo y paredes',
    shortSummary: 'Una piscina de 30 m por 10 m y 3 m de profundidad está llena de agua; hallar la fuerza total ejercida sobre el fondo y sobre las paredes.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Hidrostática', 'Presión Absoluta', 'Fuerza en Paredes', 'Piscina'],
    statement: `Una piscina de $30\\text{ m}$ de largo, $10\\text{ m}$ de ancho y $3\\text{ m}$ de profundidad está completamente llena de agua ($\\delta = 1000\\text{ kg/m}^3$). Considerando la presión atmosférica $p_0 = 1{,}013 \\times 10^5\\text{ Pa}$ y $|g| = 10\\text{ m/s}^2$, determinar la fuerza total ejercida sobre: a) el fondo de la piscina; b) las paredes laterales.`,
    initialData: [
      {
        label: 'Largo de la piscina',
        symbol: 'L',
        value: '30',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Define junto con el ancho el área horizontal del fondo A = L · b = 300 m² y el largo de dos paredes laterales.',
        mentionInStatement: '30\\text{ m}',
      },
      {
        label: 'Ancho de la piscina',
        symbol: 'b',
        value: '10',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Interviene en el área del fondo y define el ancho de las dos paredes cortas de 10 m × 3 m.',
        mentionInStatement: '10\\text{ m}',
      },
      {
        label: 'Profundidad del agua',
        symbol: 'H',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Fija la presión hidrostática en el fondo δgH y la presión media δg(H/2) sobre las paredes verticales.',
        mentionInStatement: '3\\text{ m}',
      },
      {
        label: 'Presión atmosférica',
        symbol: 'p_0',
        value: '1{,}013 \\times 10^5',
        unit: 'Pa',
        colorKey: 'force',
        whyThisData: 'Al calcular la fuerza total absoluta sobre las superficies mojadas se suma p₀ a la presión manométrica del agua.',
        mentionInStatement: '1{,}013 \\times 10^5\\text{ Pa}',
      },
    ],
    simulation: {
      type: 'pool-hydrostatic-force',
      lengthM: 30,
      widthM: 10,
      depthM: 3,
      patmPa: 101300,
      gravity: 10,
    },
    strategy: {
      phenomenon:
        'Hidrostática en fluido incompresible en reposo: la presión crece linealmente con la profundidad según $p = p_0 + \\delta g h$; en el fondo es uniforme y en las paredes verticales actúa la presión media a $H/2$.',
      referenceSystem:
        'Eje vertical $h$ medido hacia abajo desde la superficie libre ($h = 0$); trabajamos con presión absoluta ($p_0 = 1{,}013 \\times 10^5\\text{ Pa}$), $\\delta_{\\text{agua}} = 1000\\text{ kg/m}^3$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap:
        'Calcular $p_{\\text{fondo}}$ → multiplicar por $A_{\\text{fondo}}$ → evaluar $p_{\\text{med}}$ en $H/2$ → calcular fuerza en 1 pared corta y en las 4 paredes.',
    },
    glossary: [
      {
        symbol: 'p_{\\text{fondo}}',
        name: 'Presión absoluta en el fondo',
        description: 'Suma de la presión atmosférica en la superficie libre más la columna hidrostática δgH.',
        value: '1,313 × 10⁵ Pa',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'F_{\\text{fondo}}',
        name: 'Fuerza total sobre el fondo',
        description: 'Producto de la presión uniforme en el fondo por el área horizontal de 300 m².',
        value: '3,94 × 10⁷ N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'p_{\\text{med}}',
        name: 'Presión media en paredes',
        description: 'Valor promedio de la presión lineal p(z) evaluado a mitad de profundidad z = H/2.',
        value: '1,163 × 10⁵ Pa',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'F_{\\text{pared}}',
        name: 'Fuerza en una pared corta (10×3 m)',
        description: 'Valor impreso en la respuesta oficial de la guía al tomar una única cara de 30 m².',
        value: '3,49 × 10⁶ N',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Fuerza Total sobre el Fondo Horizontal',
        questionPrompt: 'Calcular la fuerza ejercida sobre el fondo de la piscina.',
        steps: [
          {
            stepNumber: 1,
            title: 'Presión Absoluta en el Fondo',
            explanation:
              'Aplicamos el teorema fundamental de la hidrostática a profundidad $H = 3\\text{ m}$ sumando la presión atmosférica $p_0 = 1{,}013 \\times 10^5\\text{ Pa}$:',
            formulaKatex: 'p_{\\text{fondo}} = p_0 + \\delta g H',
            substitutionKatex: 'p_{\\text{fondo}} = 1{,}013 \\times 10^5\\text{ Pa} + 1000\\frac{\\text{kg}}{\\text{m}^3} \\cdot 10\\frac{\\text{m}}{\\text{s}^2} \\cdot 3\\text{ m}',
            resultKatex: 'p_{\\text{fondo}} = 1{,}313 \\times 10^5\\text{ Pa}',
            didacticNotes: [
              'Si solo se considerase la presión manométrica del agua ($\\delta g H = 30\\,000\\text{ Pa}$), la fuerza sería $9{,}00 \\times 10^6\\text{ N}$. La guía oficial evalúa la fuerza absoluta.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Fuerza Resultante sobre la Base',
            explanation:
              'Como el fondo es horizontal, la presión es uniforme en sus $A_{\\text{fondo}} = 30\\text{ m} \\times 10\\text{ m} = 300\\text{ m}^2$:',
            formulaKatex: 'F_{\\text{fondo}} = p_{\\text{fondo}} \\cdot A_{\\text{fondo}}',
            substitutionKatex: 'F_{\\text{fondo}} = (1{,}313 \\times 10^5\\text{ Pa}) \\cdot 300\\text{ m}^2 = 3{,}939 \\times 10^7\\text{ N}',
            resultKatex: 'F_{\\text{fondo}} \\approx 3{,}94 \\times 10^7\\text{ N}',
            keyTakeaway: 'Sobre toda superficie horizontal sumergida la presión es constante y $F = p \\cdot A$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza Hidrostática sobre las Paredes Verticales',
        questionPrompt: 'Determinar la fuerza sobre las paredes laterales y contrastar el alcance de la respuesta oficial.',
        steps: [
          {
            stepNumber: 1,
            title: 'Presión Media en una Pared Vertical',
            explanation:
              'En una pared vertical la presión crece linealmente desde $p_0$ en la superficie hasta $p_0 + \\delta g H$ en el fondo, por lo que su valor medio ocurre a profundidad $H/2 = 1{,}5\\text{ m}$:',
            formulaKatex: 'p_{\\text{med}} = p_0 + \\delta g \\frac{H}{2}',
            substitutionKatex: 'p_{\\text{med}} = 1{,}013 \\times 10^5\\text{ Pa} + 1000 \\cdot 10 \\cdot 1{,}5\\text{ Pa}',
            resultKatex: 'p_{\\text{med}} = 1{,}163 \\times 10^5\\text{ Pa}',
          },
          {
            stepNumber: 2,
            title: 'Fuerza sobre Una Pared Corta vs Las Cuatro Paredes',
            explanation:
              'Evaluamos primero una pared corta ($A_{\\text{corta}} = 10\\text{ m} \\times 3\\text{ m} = 30\\text{ m}^2$), que coincide exactamente con el valor impreso en la guía, y luego sumamos las cuatro paredes ($A_{\\text{total}} = 2(30 + 90) = 240\\text{ m}^2$):',
            formulaKatex: 'F_{\\text{corta}} = p_{\\text{med}} \\cdot A_{\\text{corta}} \\quad ; \\quad F_{4\\text{ paredes}} = p_{\\text{med}} \\cdot A_{\\text{total}}',
            substitutionKatex: 'F_{\\text{corta}} = 1{,}163 \\times 10^5 \\cdot 30 = 3{,}489 \\times 10^6\\text{ N} \\quad ; \\quad F_{4\\text{ paredes}} = 1{,}163 \\times 10^5 \\cdot 240',
            resultKatex: 'F_{\\text{corta}} \\approx 3{,}49 \\times 10^6\\text{ N} \\quad ; \\quad F_{4\\text{ paredes}} \\approx 2{,}79 \\times 10^7\\text{ N}',
            didacticNotes: [
              'Nota de alcance: la respuesta oficial de la guía ($3{,}49 \\times 10^6\\text{ N}$) corresponde a una sola pared corta de $10\\text{ m} \\times 3\\text{ m}$ con presión absoluta. Para una pared larga ($30 \\times 3\\text{ m}$) resulta $1{,}05 \\times 10^7\\text{ N}$, y las cuatro paredes juntas suman $2{,}79 \\times 10^7\\text{ N}$ (o $3{,}60 \\times 10^6\\text{ N}$ si se considera solo presión manométrica).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Presión Hidrostática y Fuerza sobre Paredes Verticales',
      formula: 'p(h) = p_0 + \\delta g h \\quad ; \\quad F_{\\text{pared}} = \\left(p_0 + \\delta g \\frac{H}{2}\\right) A_{\\text{pared}}',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Hidrostática (pp. 12–13)',
    },
    examTraps: [
      {
        title: 'Usar la presión máxima del fondo en toda la pared vertical',
        explanation:
          'En una pared vertical la presión varía linealmente de $0$ a $\\delta g H$ (manométrica). Multiplicar $p_{\\text{fondo}}$ por el área lateral duplica la componente debida al líquido.',
        mistakeType: 'Error de Integración Hidrostática',
      },
      {
        title: 'Omitir p₀ al pedir la fuerza total absoluta',
        explanation:
          'Cuando el problema incluye $p_0 = 1{,}013 \\times 10^5\\text{ Pa}$ y pregunta por la fuerza total sobre el fondo o la pared, no sumar $p_0$ subestima la fuerza en más de un factor $4$.',
        mistakeType: 'Confusión Absoluta vs Manométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En paredes verticales rectangulares usen siempre la presión media evaluada en $H/2$. Aclaren explícitamente si trabajan con presión absoluta o manométrica y especifiquen si calculan una pared o el perímetro completo.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-01',
        author: 'Lucía P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la respuesta de la guía dice $3{,}49 \\times 10^6\\text{ N}$ si la piscina tiene 4 paredes?',
        votes: 22,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque la clave de la guía calculó únicamente una de las paredes menores ($10\\text{ m} \\times 3\\text{ m} = 30\\text{ m}^2$) con presión absoluta media ($1{,}163 \\times 10^5\\text{ Pa}$). Si en un parcial piden "las paredes", conviene detallar pared corta, pared larga y la suma total ($2{,}79 \\times 10^7\\text{ N}$).',
            votes: 28,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $F_{\\text{fondo}} = 3{,}94 \\times 10^7\\text{ N}$ ; b) $F_{\\text{pared corta}} = 3{,}49 \\times 10^6\\text{ N}$ ($F_{4\\text{ paredes}} = 2{,}79 \\times 10^7\\text{ N}$)',
      katex: 'F_{\\text{fondo}} = 3{,}94 \\times 10^7\\text{ N} \\quad ; \\quad F_{\\text{pared corta}} = 3{,}49 \\times 10^6\\text{ N} \\; (F_{\\text{4 paredes}} = 2{,}79 \\times 10^7\\text{ N})',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 2: TUBO EN U CON MERCURIO Y AGUA
  // =========================================================================
  {
    id: 'fluidos-02',
    unitId: 'fluidos',
    number: 2,
    title: 'Problema 2: Tubo en U con Mercurio y Columna de Agua',
    shortTitle: 'Tubo en U con mercurio y agua',
    shortSummary: 'Un tubo en U contiene mercurio y se vierten 13,6 cm de agua en su rama derecha; determinar cuánto sube el mercurio en la rama izquierda.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Hidrostática', 'Tubo en U', 'Principio Isobárico', 'Mercurio'],
    statement: `Un tubo en U de sección uniforme contiene mercurio ($\\delta_{\\text{Hg}} = 13{,}6\\text{ g/cm}^3$). Se vierte en la rama derecha una columna de agua ($\\delta_{\\text{agua}} = 1\\text{ g/cm}^3$) de $13{,}6\\text{ cm}$ de altura. ¿Cuánto asciende el nivel de mercurio en la rama izquierda por encima de su nivel original?`,
    initialData: [
      {
        label: 'Densidad del mercurio',
        symbol: '\\delta_{\\text{Hg}}',
        value: '13{,}6',
        unit: 'g/cm³',
        colorKey: 'optics',
        whyThisData: 'Permite equilibrar las presiones hidrostáticas en la superficie de separación agua-mercurio.',
        mentionInStatement: '13{,}6\\text{ g/cm}^3',
      },
      {
        label: 'Altura de la columna de agua',
        symbol: 'h_{\\text{agua}}',
        value: '13{,}6',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Determina el desnivel total Δh entre ambos meniscos de mercurio al igualar presiones.',
        mentionInStatement: '13{,}6\\text{ cm}',
      },
      {
        label: 'Densidad del agua',
        symbol: '\\delta_{\\text{agua}}',
        value: '1',
        unit: 'g/cm³',
        colorKey: 'optics',
        whyThisData: 'Relaciona directamente la altura de agua con la altura equivalente de mercurio.',
        mentionInStatement: '1\\text{ g/cm}^3',
      },
    ],
    simulation: {
      type: 'utube-mercury-water',
      waterHeightCm: 13.6,
      rhoWaterGCm3: 1.0,
      rhoHgGCm3: 13.6,
    },
    strategy: {
      phenomenon:
        'Equilibrio hidrostático en vasos comunicantes (tubo en U): sobre una misma horizontal dentro del mercurio continuo la presión es idéntica, cumpliéndose $\\delta_{\\text{Hg}}\\,\\Delta h_{\\text{Hg}} = \\delta_{\\text{agua}}\\,h_{\\text{agua}}$.',
      referenceSystem:
        'Línea isobárica en la interfaz agua–mercurio de la rama derecha; ambos extremos abiertos a $p_0$, nivel inicial como referencia de desplazamiento y ramas de igual sección.',
      roadmap:
        'Igualar presiones en la isobárica → despejar desnivel total $\\Delta h_{\\text{Hg}}$ → dividir por $2$ por simetría de secciones.',
    },
    glossary: [
      {
        symbol: '\\Delta h_{\\text{Hg}}',
        name: 'Desnivel total entre ramas de Hg',
        description: 'Diferencia de altura entre el menisco izquierdo y el menisco derecho de mercurio.',
        value: '1,00 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\delta',
        name: 'Ascenso respecto al nivel original',
        description: 'Mitad del desnivel total por ser ambas ramas de igual sección transversal.',
        value: '0,50 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Equilibrio Isobárico en Tubo en U de Sección Uniforme',
        questionPrompt: 'Determinar cuánto sube el mercurio en la rama izquierda respecto al nivel inicial.',
        steps: [
          {
            stepNumber: 1,
            title: 'Igualdad de Presiones en la Superficie Isobárica',
            explanation:
              'Trazamos la horizontal isobárica que pasa por la interfaz agua-mercurio en la rama derecha. Ambos extremos están abiertos a la atmósfera ($p_0$ se cancela):',
            formulaKatex: 'p_0 + \\delta_{\\text{Hg}}\\,g\\,\\Delta h_{\\text{Hg}} = p_0 + \\delta_{\\text{agua}}\\,g\\,h_{\\text{agua}}',
            substitutionKatex: '13{,}6\\frac{\\text{g}}{\\text{cm}^3} \\cdot \\Delta h_{\\text{Hg}} = 1\\frac{\\text{g}}{\\text{cm}^3} \\cdot 13{,}6\\text{ cm}',
            resultKatex: '\\Delta h_{\\text{Hg}} = 1{,}0\\text{ cm}',
          },
          {
            stepNumber: 2,
            title: 'Reparto Simétrico por Conservación del Volumen',
            explanation:
              'Como ambas ramas tienen igual sección transversal, lo que desciende el mercurio en la rama derecha ($\\delta$) coincide con lo que asciende en la rama izquierda ($\\delta$), cumpliéndose $\\Delta h_{\\text{Hg}} = 2\\delta$:',
            formulaKatex: '\\delta = \\frac{\\Delta h_{\\text{Hg}}}{2}',
            substitutionKatex: '\\delta = \\frac{1{,}0\\text{ cm}}{2}',
            resultKatex: '\\delta = 0{,}5\\text{ cm}',
            keyTakeaway: 'El desnivel total entre ramas es $1\\text{ cm}$, pero cada menisco se desplaza $0{,}5\\text{ cm}$ respecto al nivel original.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio Hidrostático en Vasos Comunicantes (Tubo en U)',
      formula: '\\delta_{\\text{Hg}}\\,\\Delta h_{\\text{Hg}} = \\delta_{\\text{agua}}\\,h_{\\text{agua}} \\quad ; \\quad \\delta_{\\text{izq}} = \\frac{\\Delta h_{\\text{Hg}}}{2}',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Hidrostática y tubos en U (p. 13)',
    },
    examTraps: [
      {
        title: 'Responder el desnivel total (1 cm) en lugar del ascenso (0,5 cm)',
        explanation:
          'Al bajar la rama derecha una distancia $\\delta$ y subir la izquierda la misma distancia $\\delta$, la diferencia total entre niveles es $2\\delta = 1\\text{ cm}$. La pregunta pide el ascenso respecto del nivel original.',
        mistakeType: 'Error Geométrico en Tubo en U',
      },
      {
        title: 'Trazar la línea isobárica por encima de la interfaz',
        explanation:
          'La igualdad $p_A = p_B$ al mismo nivel solo vale si ambos puntos están conectados por el mismo fluido continuo (mercurio).',
        mistakeType: 'Elección Incorrecta de Isobárica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Dibujen siempre el nivel inicial punteado y tracen la línea isobárica en la interfaz más baja donde empieza el fluido común continuo.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-02',
        author: 'Tomás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Qué cambiaría si la rama derecha tuviera el doble de área que la izquierda?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'El desnivel total seguiría siendo $\\Delta h_{\\text{Hg}} = 1\\text{ cm}$, pero por conservación de volumen $A_1 \\delta_1 = A_2 \\delta_2$ la rama fina subiría el doble de lo que baja la rama ancha.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El mercurio asciende $0{,}5\\text{ cm}$ por encima de su nivel original',
      katex: '\\delta = 0{,}5\\text{ cm}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 3: TRABAJO DE LA GRAVEDAD EN VASOS COMUNICANTES
  // =========================================================================
  {
    id: 'fluidos-03',
    unitId: 'fluidos',
    number: 3,
    title: 'Problema 3: Trabajo Gravitatorio al Igualar Dos Vasos Comunicantes',
    shortTitle: 'Vasos comunicantes y trabajo',
    shortSummary: 'Dos recipientes cilíndricos idénticos de área A contienen líquido a alturas h₁ y h₂; hallar el trabajo de la gravedad al abrir la válvula.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Hidrostática', 'Trabajo Gravitatorio', 'Energía Potencial', 'Vasos Comunicantes'],
    statement: `Dos recipientes cilíndricos idénticos de sección transversal $A$, apoyados sobre el mismo plano horizontal y conectados en su base mediante un tubo provisto de una válvula cerrada, contienen un líquido de densidad $\\delta$ hasta alturas $h_1$ y $h_2$ respectivamente. Si se abre la válvula hasta alcanzar el equilibrio, hallar el trabajo realizado por las fuerzas gravitatorias sobre el sistema líquido.`,
    initialData: [
      {
        label: 'Sección transversal',
        symbol: 'A',
        value: 'A',
        unit: '\\text{m}^2',
        colorKey: 'distance',
        whyThisData: 'Al ser idénticos ambos cilindros, el volumen de cada columna es proporcional a su altura.',
        mentionInStatement: 'A',
      },
      {
        label: 'Densidad del líquido',
        symbol: '\\delta',
        value: '\\delta',
        unit: '\\text{kg/m}^3',
        colorKey: 'optics',
        whyThisData: 'Determina la masa de cada columna líquida m = δ A h.',
        mentionInStatement: '\\delta',
      },
      {
        label: 'Alturas iniciales',
        symbol: 'h_1, h_2',
        value: 'h_1,\\;h_2',
        unit: '\\text{m}',
        colorKey: 'distance',
        whyThisData: 'Fijan la energía potencial gravitatoria inicial y la altura final común $h_f = (h_1 + h_2)/2$.',
        mentionInStatement: 'h_1',
      },
    ],
    simulation: {
      type: 'communicating-vessels-work',
      h1M: 0.6,
      h2M: 1.8,
      areaM2: 0.5,
      rhoKgM3: 1000,
    },
    strategy: {
      phenomenon:
        'Trabajo de fuerza conservativa (peso): al abrir la válvula, el trabajo gravitatorio equivale a la disminución de energía potencial $L_g = -\\Delta E_p = E_{p,0} - E_{p,f}$, con $E_p = m g h_{\\text{CM}}$.',
      referenceSystem:
        'Plano horizontal de apoyo en la base como $h = 0$; centro de masa de cada columna uniforme en $h_{\\text{CM}} = h/2$ y masa $m = \\delta A h$ por incompresibilidad.',
      roadmap:
        'Hallar altura común $h_f = (h_1+h_2)/2$ por volumen constante → plantear $E_{p,0}$ y $E_{p,f}$ → simplificar $L_g = E_{p,0} - E_{p,f}$.',
    },
    glossary: [
      {
        symbol: 'h_f',
        name: 'Altura de equilibrio común',
        description: 'Promedio aritmético de las alturas iniciales por conservación del volumen total.',
        value: '(h₁ + h₂)/2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L_g',
        name: 'Trabajo del peso',
        description: 'Disminución de la energía potencial gravitatoria entre el estado inicial y el equilibrio.',
        value: '¼ δ g A (h₂ - h₁)²',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Energía Potencial Gravitatoria y Trabajo del Peso',
        questionPrompt: 'Deducir simbólicamente el trabajo realizado por la gravedad al igualarse los niveles.',
        steps: [
          {
            stepNumber: 1,
            title: 'Altura Final de Equilibrio',
            explanation:
              'Al abrir la válvula el líquido es incompresible y las áreas son iguales, por lo que el volumen total $A h_1 + A h_2$ se reparte en $2 A h_f$:',
            formulaKatex: 'A h_1 + A h_2 = 2 A h_f \\implies h_f = \\frac{h_1 + h_2}{2}',
            resultKatex: 'h_f = \\frac{h_1 + h_2}{2}',
          },
          {
            stepNumber: 2,
            title: 'Energía Potencial Inicial y Final',
            explanation:
              'De acuerdo con las expresiones de energía potencial $E_p = m g h_{\\text{CM}}$ (págs. 11 y 31) y masa $m = \\delta A h$ (pág. 13), el centro de masa de una columna cilíndrica uniforme de altura $h$ se ubica a $h_{\\text{CM}} = h/2$. Calculamos $E_{p,0}$ y $E_{p,f}$:',
            formulaKatex: 'E_p = m g h_{\\text{CM}} = (\\delta A h)\\,g\\,\\frac{h}{2} = \\frac{1}{2}\\delta g A h^2',
            substitutionKatex: 'E_{p,0} = \\frac{1}{2}\\delta g A (h_1^2 + h_2^2) \\quad ; \\quad E_{p,f} = 2 \\cdot \\frac{1}{2}\\delta g A \\left(\\frac{h_1 + h_2}{2}\\right)^2 = \\frac{1}{4}\\delta g A (h_1 + h_2)^2',
            resultKatex: 'E_{p,0} - E_{p,f} = \\frac{1}{4}\\delta g A \\left[2(h_1^2 + h_2^2) - (h_1 + h_2)^2\\right]',
          },
          {
            stepNumber: 3,
            title: 'Trabajo Realizado por las Fuerzas Gravitatorias',
            explanation:
              'Como el peso es conservativo, $L_g = -\\Delta E_p = E_{p,0} - E_{p,f}$. Simplificando el binomio:',
            formulaKatex: 'L_g = \\frac{1}{4}\\delta g A (2h_1^2 + 2h_2^2 - h_1^2 - 2h_1 h_2 - h_2^2)',
            resultKatex: 'L_g = \\frac{1}{4}\\delta g A (h_2 - h_1)^2',
            keyTakeaway: 'El trabajo gravitatorio es siempre positivo e independiente de cuál cilindro tenía mayor nivel inicial.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo Conservativo del Peso en Columna Hidrostática',
      formula: 'L_g = -\\Delta E_p = E_{p,0} - E_{p,f} \\quad ; \\quad E_p = m g h_{\\text{CM}} \\quad ; \\quad m = \\delta A h',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Energía potencial y densidad (pp. 11–13)',
    },
    examTraps: [
      {
        title: 'Tomar el desplazamiento del centro de masa usando toda la altura h en vez de h/2',
        explanation:
          'Cada columna tiene su centro de masa en $h_{\\text{CM}} = h/2$; olvidar el factor $1/2$ en $E_p = \\frac{1}{2}\\delta g A h^2$ duplica el trabajo final.',
        mistakeType: 'Error en Centro de Masa',
      },
      {
        title: 'Equivocarse al restar los dos cuadrados',
        explanation:
          'El trabajo no es proporcional a $(h_2^2 - h_1^2)$ sino al cuadrado de la diferencia $(h_2 - h_1)^2$. También se llega igual trasladando la porción superior de altura $(h_2 - h_1)/2$ una distancia vertical $(h_2 - h_1)/2$.',
        mistakeType: 'Error Algebraico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pueden verificar el resultado por el método directo: la masa que pasa de un vaso al otro es $\\Delta m = \\delta A \\frac{h_2 - h_1}{2}$ y su centro de masa desciende $\\Delta y = \\frac{h_2 - h_1}{2}$, dando $L_g = \\Delta m\\,g\\,\\Delta y = \\frac{1}{4}\\delta g A (h_2 - h_1)^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-03',
        author: 'Sebastián K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿A dónde va esa energía $\\frac{1}{4}\\delta g A (h_2 - h_1)^2$ si al final el líquido queda en reposo?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Inicialmente se transforma en energía cinética de oscilación entre ambos vasos, y la viscosidad del fluido termina disipándola en energía interna térmica hasta alcanzar el reposo.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$L = \\frac{1}{4}\\delta g A (h_2 - h_1)^2$',
      katex: 'L = \\frac{1}{4}\\delta g A (h_2 - h_1)^2',
    },
    examFrequency: '65% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 4: PRENSA HIDRÁULICA (PRINCIPIO DE PASCAL)
  // =========================================================================
  {
    id: 'fluidos-04',
    unitId: 'fluidos',
    number: 4,
    title: 'Problema 4: Prensa Hidráulica de Pascal (Fuerza y Desplazamiento)',
    shortTitle: 'Prensa hidráulica: fuerza y carrera',
    shortSummary: 'Una prensa hidráulica con pistones de 5 cm y 60 cm eleva 2 toneladas; calcular la fuerza motriz en el émbolo menor y la altura que sube el mayor.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Principio de Pascal', 'Prensa Hidráulica', 'Conservación del Volumen'],
    statement: `Una prensa hidráulica posee un émbolo menor circular de área $a$ y diámetro $d = 5\\text{ cm}$, sobre el cual se aplica una fuerza $\\vec{f}$ hacia abajo, y un émbolo mayor de área $A$ y diámetro $D = 60\\text{ cm}$ que soporta una carga $F = 2\\text{ t}$. Determinar: a) la relación entre $F$, $f$, $A$ y $a$; b) el valor de $f$ necesario para equilibrar la carga de $2\\text{ t}$; c) cuánto sube el émbolo mayor si el émbolo menor desciende $30\\text{ cm}$.`,
    initialData: [
      {
        label: 'Diámetro del émbolo menor',
        symbol: 'd',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Permite calcular la relación geométrica de áreas A/a = (D/d)².',
        mentionInStatement: '5\\text{ cm}',
      },
      {
        label: 'Diámetro del émbolo mayor',
        symbol: 'D',
        value: '60',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Establece el factor multiplicador mecánico (60/5)² = 144.',
        mentionInStatement: '60\\text{ cm}',
      },
      {
        label: 'Carga en el émbolo mayor',
        symbol: 'F',
        value: '2',
        unit: 't (2000 kgf)',
        colorKey: 'force',
        whyThisData: 'Representa el peso de 2000 kgf equilibrado por la presión hidráulica.',
        mentionInStatement: '2\\text{ t}',
      },
      {
        label: 'Descenso del émbolo menor',
        symbol: '\\Delta h_a',
        value: '30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija el volumen de fluido desplazado hacia el cilindro mayor.',
        mentionInStatement: '30\\text{ cm}',
      },
    ],
    simulation: {
      type: 'hydraulic-press-pistons',
      smallDiamCm: 5,
      largeDiamCm: 60,
      loadKgf: 2000,
      smallStrokeCm: 30,
    },
    strategy: {
      phenomenon:
        'Principio de Pascal e incompresibilidad en prensa hidráulica: la presión aplicada se transmite íntegramente ($f/a = F/A$) y el volumen desplazado se conserva ($a\\,\\Delta h_a = A\\,h_A$).',
      referenceSystem:
        'Ambos émbolos circulares al mismo nivel de equilibrio; áreas $A/a = (D/d)^2$, fuerza motriz $f$ hacia abajo sobre el pistón menor y carga $F = 2000\\text{ kgf}$ sobre el mayor.',
      roadmap:
        'Establecer $F = f(A/a)$ → calcular $(D/d)^2$ → despejar $f$ → despejar ascenso $h_A$ conservando el volumen.',
    },
    glossary: [
      {
        symbol: 'A/a',
        name: 'Ventaja mecánica ideal',
        description: 'Cociente de áreas circulares igual al cuadrado del cociente de diámetros.',
        value: '144',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f',
        name: 'Fuerza en el émbolo menor',
        description: 'Fuerza aplicada reducida en proporción a/A.',
        value: '13,89 kgf',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'h_A',
        name: 'Ascenso del émbolo mayor',
        description: 'Desplazamiento vertical obtenido por incompresibilidad del líquido.',
        value: '0,21 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Ley de Pascal en la Prensa Hidráulica',
        questionPrompt: 'Establecer la relación entre $F$, $f$, $A$ y $a$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Transmisión Íntegra de la Presión',
            explanation:
              'Según el principio de Pascal, el incremento de presión $\\Delta p$ aplicado en el émbolo menor se transmite sin atenuación a toda la masa fluida y al émbolo mayor a la misma cota:',
            formulaKatex: '\\frac{f}{a} = \\frac{F}{A} \\implies F = f\\,\\frac{A}{a}',
            resultKatex: 'F = f\\,\\frac{A}{a}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de la Fuerza Motriz f',
        questionPrompt: 'Hallar $f$ para equilibrar $F = 2\\text{ t} = 2000\\text{ kgf}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación de Áreas y Despeje de f',
            explanation:
              'Como ambos pistones son circulares, $A/a = (D/d)^2 = (60/5)^2 = 12^2 = 144$. Despejamos $f$:',
            formulaKatex: 'f = F \\cdot \\frac{a}{A} = F \\left(\\frac{d}{D}\\right)^2',
            substitutionKatex: 'f = 2000\\text{ kgf} \\cdot \\left(\\frac{5\\text{ cm}}{60\\text{ cm}}\\right)^2 = \\frac{2000}{144}\\text{ kgf}',
            resultKatex: 'f \\approx 13{,}89\\text{ kgf} \\; (\\approx 138{,}9\\text{ N con } g = 10\\text{ m/s}^2)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Ascenso del Émbolo Mayor por Incompresibilidad',
        questionPrompt: 'Calcular $h_A$ cuando el pistón chico baja $\\Delta h_a = 30\\text{ cm}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación del Volumen Desplazado',
            explanation:
              'El volumen de líquido desalojado por el pistón menor es igual al volumen recibido debajo del pistón mayor ($a\\,\\Delta h_a = A\\,h_A$):',
            formulaKatex: 'h_A = \\Delta h_a \\cdot \\frac{a}{A} = \\Delta h_a \\left(\\frac{d}{D}\\right)^2',
            substitutionKatex: 'h_A = 30\\text{ cm} \\cdot \\frac{1}{144} = \\frac{5}{24}\\text{ cm}',
            resultKatex: 'h_A \\approx 0{,}21\\text{ cm}',
            keyTakeaway: 'La prensa multiplica la fuerza por $144$, pero divide el desplazamiento por el mismo factor $144$, conservando el trabajo $f\\,\\Delta h_a = F\\,h_A$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Prensa Hidráulica (Pascal e Incompresibilidad)',
      formula: '\\frac{f}{a} = \\frac{F}{A} \\quad ; \\quad a\\,\\Delta h_a = A\\,h_A \\quad ; \\quad \\frac{A}{a} = \\left(\\frac{D}{d}\\right)^2',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Principio de Pascal (p. 14)',
    },
    examTraps: [
      {
        title: 'Usar la razón lineal de diámetros (D/d = 12) en lugar del cuadrado (144)',
        explanation:
          'El área de un círculo es $\\pi D^2 / 4$, por lo que multiplicar el diámetro por $12$ multiplica el área por $144$.',
        mistakeType: 'Error Geométrico de Área',
      },
      {
        title: 'Olvidar convertir 2 toneladas a 2000 kgf',
        explanation:
          'Una tonelada fuerza equivale a $1000\\text{ kgf}$; dejar $F = 2$ produce un resultado mil veces menor.',
        mistakeType: 'Error de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pueden verificar sus cuentas con el principio de los trabajos virtuales: $f \\cdot \\Delta h_a = 13{,}89 \\cdot 30 \\approx 416{,}7\\text{ kgf}\\cdot\\text{cm}$ debe coincidir con $F \\cdot h_A = 2000 \\cdot 0{,}2083 \\approx 416{,}7\\text{ kgf}\\cdot\\text{cm}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-04',
        author: 'Matías D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta pasar $d$ y $D$ a metros si solo uso el cociente $d/D$?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No hace falta siempre que ambos diámetros estén en la misma unidad ($\\text{cm}$), porque las unidades se cancelan en la razón adimensional $(d/D)^2$.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $F = f(A/a)$ ; b) $f = 13{,}89\\text{ kgf}$ ; c) $h_A = 0{,}21\\text{ cm}$',
      katex: 'a)\\; F = f\\frac{A}{a} \\quad ; \\quad b)\\; f = 13{,}89\\text{ kgf} \\quad ; \\quad c)\\; h_A = 0{,}21\\text{ cm}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 5: TÉMPANO DE HIELO SOSTENIENDO UN AUTOMÓVIL
  // =========================================================================
  {
    id: 'fluidos-05',
    unitId: 'fluidos',
    number: 5,
    title: 'Problema 5: Área Mínima de un Bloque de Hielo para Sostener un Automóvil',
    shortTitle: 'Témpano de hielo soportando un auto',
    shortSummary: 'Un bloque de hielo de 2 m de espesor flota sosteniendo un automóvil de 1200 kgf; calcular el área mínima horizontal del témpano.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Arquímedes', 'Empuje', 'Flotación', 'Hielo'],
    statement: `Un bloque plano de hielo ($\\rho_{\\text{hielo}} = 0{,}9\\text{ gf/cm}^3$) de espesor uniforme $H = 2\\text{ m}$ flota en agua dulce ($\\rho_{\\text{agua}} = 1\\text{ gf/cm}^3$). Calcular el área horizontal mínima $A$ del bloque capaz de sostener un automóvil de $1200\\text{ kgf}$ sin que la cara superior del hielo quede por debajo de la superficie del agua.`,
    initialData: [
      {
        label: 'Peso específico del hielo',
        symbol: '\\rho_{\\text{hielo}}',
        value: '0{,}9',
        unit: 'gf/cm³',
        colorKey: 'optics',
        whyThisData: 'Equivale a 900 kgf/m³, fijando el peso propio del bloque de hielo en función de A.',
        mentionInStatement: '0{,}9\\text{ gf/cm}^3',
      },
      {
        label: 'Espesor del témpano',
        symbol: 'H',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'En condición límite al ras del agua, el volumen sumergido máximo es $V_{\\text{sum}} = A \\cdot H$.',
        mentionInStatement: '2\\text{ m}',
      },
      {
        label: 'Peso del automóvil',
        symbol: 'P_{\\text{auto}}',
        value: '1200',
        unit: 'kgf',
        colorKey: 'force',
        whyThisData: 'Carga externa adicional que debe equilibrar la reserva de empuje del hielo.',
        mentionInStatement: '1200\\text{ kgf}',
      },
    ],
    simulation: {
      type: 'ice-floe-car-buoyancy',
      iceThicknessM: 2.0,
      rhoIceGCm3: 0.9,
      rhoWaterGCm3: 1.0,
      carWeightKgf: 1200,
    },
    strategy: {
      phenomenon:
        'Principio de Arquímedes en flotación límite: al sumergirse hasta el ras superior ($V_{\\text{sum}} = A H$), el empuje máximo $E_{\\text{máx}} = \\rho_{\\text{agua}} A H$ equilibra el peso del hielo más el automóvil.',
      referenceSystem:
        'Eje vertical de equilibrio estático; unidades técnicas con peso específico $\\rho = \\delta g$ ($\\rho_{\\text{agua}} = 1000\\text{ kgf/m}^3$, $\\rho_{\\text{hielo}} = 900\\text{ kgf/m}^3$) y carga $P_{\\text{auto}} = 1200\\text{ kgf}$.',
      roadmap:
        'Convertir $\\text{gf/cm}^3$ a $\\text{kgf/m}^3$ → plantear $E_{\\text{máx}} = P_{\\text{hielo}} + P_{\\text{auto}}$ → despejar el área mínima $A$.',
    },
    glossary: [
      {
        symbol: 'E_{\\text{máx}}',
        name: 'Empuje máximo al ras',
        description: 'Empuje de Arquímedes cuando todo el volumen A·H del hielo queda sumergido.',
        value: '2000·A kgf',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'A',
        name: 'Área mínima del bloque',
        description: 'Superficie horizontal mínima para equilibrar el peso propio más el automóvil.',
        value: '6 m²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Equilibrio Vertical al Límite de Inmersión Total',
        questionPrompt: 'Hallar el área mínima $A$ del bloque de hielo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión a Unidades Técnicas (kgf/m³)',
            explanation:
              'Trabajando con peso específico $\\rho = \\delta\\,g$ (págs. 13–15), convertimos a $\\text{kgf/m}^3$ sabiendo que $1\\text{ gf/cm}^3 = 1000\\text{ kgf/m}^3$:',
            formulaKatex: '\\rho_{\\text{agua}} = 1000\\text{ kgf/m}^3 \\quad ; \\quad \\rho_{\\text{hielo}} = 900\\text{ kgf/m}^3',
            resultKatex: '\\Delta\\rho = \\rho_{\\text{agua}} - \\rho_{\\text{hielo}} = 100\\text{ kgf/m}^3',
          },
          {
            stepNumber: 2,
            title: 'Ecuación de Arquímedes en el Caso Límite',
            explanation:
              'Cuando el hielo está sumergido hasta su cara superior ($V_{\\text{sum}} = A \\cdot H$), el empuje equilibra exactamente la suma del peso del hielo y el peso del automóvil:',
            formulaKatex: 'E_{\\text{máx}} = P_{\\text{hielo}} + P_{\\text{auto}} \\implies \\rho_{\\text{agua}} A H = \\rho_{\\text{hielo}} A H + P_{\\text{auto}}',
            substitutionKatex: '(1000 - 900)\\frac{\\text{kgf}}{\\text{m}^3} \\cdot A \\cdot 2\\text{ m} = 1200\\text{ kgf}',
            resultKatex: 'A = \\frac{1200}{200} = 6\\text{ m}^2',
            keyTakeaway: 'Solo el $10\\%$ de la capacidad desplazada queda disponible como carga útil sobre el témpano ($100\\text{ kgf/m}^3 \\times 2\\text{ m} = 200\\text{ kgf/m}^2$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Principio de Arquímedes en Flotación con Sobrecarga',
      formula: 'E = \\delta_{\\text{líq}}\\,g\\,V_{\\text{sum}} = P_{\\text{cuerpo}} + P_{\\text{carga}}',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Empuje de Arquímedes (pp. 14–15)',
    },
    examTraps: [
      {
        title: 'Despreciar el peso propio del bloque de hielo',
        explanation:
          'Si solo se iguala $1000 \\cdot A \\cdot 2 = 1200$, se obtiene $A = 0{,}6\\text{ m}^2$, diez veces menor que el valor real porque el $90\\%$ del empuje se consume sosteniendo al propio hielo.',
        mistakeType: 'Omisión de Masa Propia',
      },
      {
        title: 'Mezclar gf/cm³ con m² y kgf sin multiplicar por 1000',
        explanation:
          '$1\\text{ m}^3 = 10^6\\text{ cm}^3$ y $1\\text{ kgf} = 10^3\\text{ gf}$, por lo que $1\\text{ gf/cm}^3 = 1000\\text{ kgf/m}^3$.',
        mistakeType: 'Error de Conversión Volumétrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En problemas de balsas o témpanos trabajen directamente con la "capacidad de carga útil por unidad de volumen", $\\rho_{\\text{líq}} - \\rho_{\\text{flotador}}$, para evitar errores de despeje.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-05',
        author: 'Camila R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Hace falta multiplicar ambos miembros por $g = 10\\text{ m/s}^2$ si los datos están en kgf?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No es necesario: en unidades técnicas ($\\text{kgf}$ y $\\text{gf/cm}^3$) el factor $g$ ya está incluido en la unidad de fuerza, o bien se simplifica en ambos lados si pasás todo a Newtons.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$A = 6\\text{ m}^2$',
      katex: 'A = 6\\text{ m}^2',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 6: BALSA DE TRONCOS PARA TRES NIÑOS
  // =========================================================================
  {
    id: 'fluidos-06',
    unitId: 'fluidos',
    number: 6,
    title: 'Problema 6: Número Mínimo de Troncos para una Balsa de Tres Niños',
    shortTitle: 'Balsa de troncos para tres niños',
    shortSummary: 'Tres niños de 40 kgf cada uno construyen una balsa con troncos de madera de 30 cm por 1,8 m; hallar el número mínimo de troncos necesarios.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Arquímedes', 'Balsa', 'Flotación', 'Volumen Cilíndrico'],
    statement: `Tres niños de $40\\text{ kgf}$ de peso cada uno desean construir una balsa con troncos cilíndricos de madera ($\\delta = 0{,}8\\text{ g/cm}^3$) de $30\\text{ cm}$ de diámetro y $1{,}8\\text{ m}$ de longitud. ¿Cuántos troncos deberán emplear como mínimo para poder flotar en agua sin que la balsa se hunda?`,
    initialData: [
      {
        label: 'Carga de los 3 niños',
        symbol: 'P_{\\text{niños}}',
        value: '3 \\times 40 = 120',
        unit: 'kgf',
        colorKey: 'force',
        whyThisData: 'Representa el peso externo total que debe soportar la balsa.',
        mentionInStatement: '40\\text{ kgf}',
      },
      {
        label: 'Diámetro de cada tronco',
        symbol: 'D',
        value: '30',
        unit: 'cm (R = 0,15 m)',
        colorKey: 'distance',
        whyThisData: 'Determina el área circular de cada tronco para calcular su volumen.',
        mentionInStatement: '30\\text{ cm}',
      },
      {
        label: 'Longitud de cada tronco',
        symbol: 'L',
        value: '1{,}8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Junto con el radio define el volumen de un tronco V = π R² L.',
        mentionInStatement: '1{,}8\\text{ m}',
      },
      {
        label: 'Densidad de la madera',
        symbol: '\\delta',
        value: '0{,}8',
        unit: 'g/cm³',
        colorKey: 'optics',
        whyThisData: 'Establece una reserva útil de flotación de (1000 - 800) = 200 kgf/m³.',
        mentionInStatement: '0{,}8\\text{ g/cm}^3',
      },
    ],
    simulation: {
      type: 'wooden-logs-raft',
      numChildren: 3,
      childWeightKgf: 40,
      logDiamCm: 30,
      logLengthM: 1.8,
      rhoWoodGCm3: 0.8,
    },
    strategy: {
      phenomenon:
        'Principio de Arquímedes para balsa discreta: cada tronco sumergido al ras aporta una capacidad portante útil $(\\rho_{\\text{agua}} - \\rho_{\\text{mad}}) V_1$ que debe igualar o superar el peso de los $3$ niños.',
      referenceSystem:
        'Equilibrio vertical en agua ($\\rho_{\\text{agua}} = 1000\\text{ kgf/m}^3$, $\\rho_{\\text{mad}} = 800\\text{ kgf/m}^3$ con $\\rho = \\delta g$); radio de tronco $R = D/2 = 0{,}15\\text{ m}$ en SI.',
      roadmap:
        'Calcular volumen $V_1 = \\pi R^2 L$ → hallar carga neta por tronco → dividir $120\\text{ kgf}$ y redondear al entero superior $n$.',
    },
    glossary: [
      {
        symbol: 'V_1',
        name: 'Volumen de un tronco',
        description: 'Capacidad geométrica del cilindro de radio R = 0,15 m y largo L = 1,8 m.',
        value: '0,1272 m³',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'C_{\\text{útil}}',
        name: 'Carga neta por tronco',
        description: 'Diferencia entre empuje máximo del agua y peso propio de un tronco.',
        value: '25,45 kgf',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'n',
        name: 'Cantidad entera de troncos',
        description: 'Menor entero que supera o iguala el cociente de carga total sobre carga útil unitaria.',
        value: '5 troncos',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Capacidad de Carga Útil por Tronco y Redondeo Entero',
        questionPrompt: 'Determinar el número mínimo entero de troncos necesarios.',
        steps: [
          {
            stepNumber: 1,
            title: 'Volumen de Un Tronco Cilíndrico',
            explanation:
              'Convertimos el diámetro $D = 30\\text{ cm} = 0{,}30\\text{ m}$, luego el radio es $R = 0{,}15\\text{ m}$:',
            formulaKatex: 'V_1 = \\pi R^2 L',
            substitutionKatex: 'V_1 = \\pi (0{,}15\\text{ m})^2 (1{,}8\\text{ m}) = 0{,}0405\\pi\\text{ m}^3',
            resultKatex: 'V_1 \\approx 0{,}1272\\text{ m}^3',
          },
          {
            stepNumber: 2,
            title: 'Carga Neta Soportada por Cada Tronco',
            explanation:
              'A partir del peso específico $\\rho = \\delta\\,g$ (págs. 13–15), con $\\rho_{\\text{agua}} = 1000\\text{ kgf/m}^3$ y $\\rho_{\\text{mad}} = 800\\text{ kgf/m}^3$, cada tronco sumergido al ras aporta una fuerza neta hacia arriba:',
            formulaKatex: 'C_{\\text{útil}} = (\\rho_{\\text{agua}} - \\rho_{\\text{mad}})\\,V_1',
            substitutionKatex: 'C_{\\text{útil}} = (1000 - 800)\\frac{\\text{kgf}}{\\text{m}^3} \\cdot 0{,}1272\\text{ m}^3',
            resultKatex: 'C_{\\text{útil}} \\approx 25{,}45\\text{ kgf/tronco}',
          },
          {
            stepNumber: 3,
            title: 'Número Mínimo de Troncos',
            explanation:
              'Dividimos el peso de los tres niños ($P_{\\text{niños}} = 3 \\times 40 = 120\\text{ kgf}$) por la capacidad útil unitaria y tomamos el entero superior:',
            formulaKatex: 'n \\ge \\frac{P_{\\text{niños}}}{C_{\\text{útil}}}',
            substitutionKatex: 'n \\ge \\frac{120\\text{ kgf}}{25{,}45\\text{ kgf}} \\approx 4{,}716',
            resultKatex: 'n = 5\\text{ troncos}',
            keyTakeaway: 'Con $4$ troncos el empuje neto es $101{,}8\\text{ kgf} < 120\\text{ kgf}$ (se hunden); con $5$ troncos alcanza $127{,}2\\text{ kgf}$ y flotan.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Flotación de Balsa Compuesta por n Troncos Cilíndricos',
      formula: 'n\\,(\\rho_{\\text{agua}} - \\rho_{\\text{mad}})\\,\\pi R^2 L \\ge P_{\\text{carga}}',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Aplicaciones de Arquímedes (pp. 14–15)',
    },
    examTraps: [
      {
        title: 'Redondear al entero inferior o dejar un número decimal (4,72 troncos)',
        explanation:
          'Los troncos son unidades enteras indivisibles; redondear hacia abajo a $4$ hace que la balsa se hunda bajo los niños.',
        mistakeType: 'Error de Criterio Discreto',
      },
      {
        title: 'Sustituir el diámetro 0,30 m en lugar del radio 0,15 m en π R² L',
        explanation:
          'Usar $R = 0{,}30\\text{ m}$ cuadruplica el volumen del tronco y reduce erróneamente el resultado a $2$ troncos.',
        mistakeType: 'Confusión Diámetro vs Radio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Siempre que el número de elementos resulte fraccionario en problemas de flotación ($4{,}72$), deben elegir el entero inmediatamente superior ($n = 5$) y verificar que el empuje supere al peso.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-06',
        author: 'Mateo L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Los niños quedan con los pies secos o parcialmente mojados con 5 troncos?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Con $5$ troncos se utiliza el $120 / 127{,}2 \\approx 94{,}3\\%$ de la capacidad neta, es decir, el $98{,}9\\%$ del volumen de los troncos está sumergido y apenas sobresale una mínima franja de la parte superior.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$n = 5$ troncos como mínimo',
      katex: 'n = 5',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 7: CUERPO DE MADERA FLOTANDO EN AGUA Y ACEITE
  // =========================================================================
  {
    id: 'fluidos-07',
    unitId: 'fluidos',
    number: 7,
    title: 'Problema 7: Densidad de la Madera y del Aceite por Fracción Sumergida',
    shortTitle: 'Madera flotando en agua y aceite',
    shortSummary: 'Un cuerpo de madera se sumerge 2/3 en agua y 9/10 en aceite; determinar la densidad de la madera y la densidad del aceite.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Arquímedes', 'Densidad Relativa', 'Fracción Sumergida'],
    statement: `Un cuerpo homogéneo de madera flota en agua sumergiendo los $2/3$ de su volumen total, mientras que al flotar en aceite se sumerge hasta los $9/10$ de su volumen. Sabiendo que $\\delta_{\\text{agua}} = 1\\text{ g/cm}^3$, calcular: a) la densidad de la madera; b) la densidad del aceite.`,
    initialData: [
      {
        label: 'Fracción sumergida en agua',
        symbol: 'f_{\\text{agua}}',
        value: '2/3',
        unit: 'adimensional',
        colorKey: 'distance',
        whyThisData: 'Por equilibrio de flotación, iguala directamente la razón $\\delta_{\\text{madera}} / \\delta_{\\text{agua}}$.',
        mentionInStatement: '2/3',
      },
      {
        label: 'Fracción sumergida en aceite',
        symbol: 'f_{\\text{aceite}}',
        value: '9/10',
        unit: 'adimensional',
        colorKey: 'distance',
        whyThisData: 'Permite despejar $\\delta_{\\text{aceite}} = \\delta_{\\text{madera}} / (9/10)$.',
        mentionInStatement: '9/10',
      },
      {
        label: 'Densidad del agua',
        symbol: '\\delta_{\\text{agua}}',
        value: '1',
        unit: 'g/cm³',
        colorKey: 'optics',
        whyThisData: 'Patrón de referencia para determinar ambas densidades.',
        mentionInStatement: '1\\text{ g/cm}^3',
      },
    ],
    simulation: {
      type: 'wood-block-water-oil',
      submergedWaterFrac: 2 / 3,
      submergedOilFrac: 0.9,
      rhoWaterGCm3: 1.0,
    },
    strategy: {
      phenomenon:
        'Principio de Arquímedes para cuerpo homogéneo flotante ($E = P$): la fracción de volumen sumergida iguala la razón de densidades $V_{\\text{sum}}/V = \\delta_{\\text{cuerpo}}/\\delta_{\\text{líq}}$.',
      referenceSystem:
        'Equilibrio vertical en reposo en ambos líquidos; patrón de densidad $\\delta_{\\text{agua}} = 1\\text{ g/cm}^3$ y razón adimensional de volúmenes.',
      roadmap:
        'Igualar $E = P$ en agua para hallar $\\delta_m$ → aplicar $E = P$ en aceite con $\\delta_m$ conocido para despejar $\\delta_a$.',
    },
    glossary: [
      {
        symbol: '\\delta_m',
        name: 'Densidad de la madera',
        description: 'Igual a dos tercios de la densidad del agua.',
        value: '0,667 g/cm³',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\delta_a',
        name: 'Densidad del aceite',
        description: 'Cociente entre la densidad de la madera y la fracción sumergida 0,9.',
        value: '0,74 g/cm³',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Densidad de la Madera',
        questionPrompt: 'Determinar $\\delta_m$ a partir de la flotación en agua.',
        steps: [
          {
            stepNumber: 1,
            title: 'Igualdad entre Empuje y Peso en Agua',
            explanation:
              'Un cuerpo homogéneo de volumen $V$ que flota en un líquido satisface $E = P$, cancelándose $g$ y $V$:',
            formulaKatex: '\\delta_{\\text{agua}}\\,g\\,\\left(\\frac{2}{3}V\\right) = \\delta_m\\,g\\,V \\implies \\delta_m = \\frac{2}{3}\\delta_{\\text{agua}}',
            substitutionKatex: '\\delta_m = \\frac{2}{3} \\cdot 1\\text{ g/cm}^3',
            resultKatex: '\\delta_m = \\frac{2}{3}\\text{ g/cm}^3 \\approx 0{,}667\\text{ g/cm}^3',
            didacticNotes: [
              'Nota de redondeo: la respuesta impresa de la guía trunca $2/3$ a $0{,}666\\text{ g/cm}^3$; redondeado a tres cifras significativas es $0{,}667\\text{ g/cm}^3$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Densidad del Aceite',
        questionPrompt: 'Calcular $\\delta_a$ sabiendo que en aceite se sumerge $9/10$ del volumen.',
        steps: [
          {
            stepNumber: 1,
            title: 'Igualdad entre Empuje y Peso en Aceite',
            explanation:
              'Aplicamos nuevamente la condición de flotación con el mismo cuerpo de madera en aceite:',
            formulaKatex: '\\delta_a\\,g\\,\\left(\\frac{9}{10}V\\right) = \\delta_m\\,g\\,V \\implies \\delta_a = \\frac{10}{9}\\delta_m',
            substitutionKatex: '\\delta_a = \\frac{10}{9} \\cdot \\frac{2}{3}\\text{ g/cm}^3 = \\frac{20}{27}\\text{ g/cm}^3',
            resultKatex: '\\delta_a \\approx 0{,}741\\text{ g/cm}^3 \\approx 0{,}74\\text{ g/cm}^3',
            keyTakeaway: 'A menor densidad del líquido, el cuerpo necesita sumergir mayor fracción de su volumen para desplazar un peso de líquido igual al suyo.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relación entre Fracción Sumergida y Densidades en Flotación',
      formula: '\\frac{V_{\\text{sum}}}{V_{\\text{total}}} = \\frac{\\delta_{\\text{cuerpo}}}{\\delta_{\\text{líquido}}}',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Flotación y Arquímedes (p. 15)',
    },
    examTraps: [
      {
        title: 'Multiplicar $\\delta_m$ por $9/10$ en lugar de dividir por $9/10$',
        explanation:
          'Si se multiplica $0{,}667 \\times 0{,}9$ resulta $0{,}60\\text{ g/cm}^3$, menor que la madera, lo cual haría imposible que la madera flote en ese aceite.',
        mistakeType: 'Error de Despeje Físico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Verifiquen siempre el sentido físico de los resultados en flotación: como la madera flota en ambos líquidos y se hunde más en aceite, debe cumplirse $\\delta_m < \\delta_a < \\delta_{\\text{agua}}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-07',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 días',
        question: '¿Importa si el bloque es un cubo, una esfera o un tronco irregular?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No importa la forma: la ley de Arquímedes solo depende del volumen total desplazado respecto al volumen total del cuerpo homogéneo.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\delta_m = 0{,}667\\text{ g/cm}^3$ ($0{,}666\\text{ g/cm}^3$ truncado en guía) ; b) $\\delta_a = 0{,}74\\text{ g/cm}^3$',
      katex: 'a)\\; \\delta_m = 0{,}667\\text{ g/cm}^3 \\quad ; \\quad b)\\; \\delta_a = 0{,}74\\text{ g/cm}^3',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 8: ESFERA HUECA DE HIERRO FLOTANDO EN AGUA
  // =========================================================================
  {
    id: 'fluidos-08',
    unitId: 'fluidos',
    number: 8,
    title: 'Problema 8: Radio Interior de una Esfera Hueca de Hierro que Flota en Agua',
    shortTitle: 'Esfera hueca de hierro en agua',
    shortSummary: 'Una esfera hueca de hierro de 0,6 m de diámetro exterior flota casi totalmente sumergida en agua; hallar su radio interior.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Arquímedes', 'Esfera Hueca', 'Densidad Aparente', 'Flotación'],
    statement: `Una esfera hueca de hierro ($\\delta_{\\text{Fe}} = 7{,}8\\text{ g/cm}^3$) cuyo diámetro exterior mide $0{,}6\\text{ m}$ flota en agua ($\\delta_{\\text{agua}} = 1\\text{ g/cm}^3$) quedando prácticamente sumergida en su totalidad. Determinar su radio interior $r_i$.`,
    initialData: [
      {
        label: 'Diámetro exterior',
        symbol: 'D_{\\text{ext}}',
        value: '0{,}6',
        unit: '\\text{m } (R_e = 0{,}3\\text{ m})',
        colorKey: 'distance',
        whyThisData: 'Fija el volumen exterior desplazado de agua cuando la esfera queda al ras.',
        mentionInStatement: '0{,}6\\text{ m}',
      },
      {
        label: 'Densidad del hierro',
        symbol: '\\delta_{\\text{Fe}}',
        value: '7{,}8',
        unit: 'g/cm³',
        colorKey: 'optics',
        whyThisData: 'Determina la masa de la cáscara esférica $m = \\delta_{\\text{Fe}} \\cdot \\frac{4}{3}\\pi(R_e^3 - r_i^3)$.',
        mentionInStatement: '7{,}8\\text{ g/cm}^3',
      },
      {
        label: 'Densidad del agua',
        symbol: '\\delta_{\\text{agua}}',
        value: '1',
        unit: 'g/cm³',
        colorKey: 'optics',
        whyThisData: 'Impone la condición límite $\\delta_{\\text{media}} = \\delta_{\\text{agua}}$ para flotar casi totalmente sumergida.',
        mentionInStatement: '1\\text{ g/cm}^3',
      },
    ],
    simulation: {
      type: 'hollow-iron-sphere-buoyancy',
      outerDiamM: 0.6,
      rhoIronGCm3: 7.8,
      rhoWaterGCm3: 1.0,
    },
    strategy: {
      phenomenon:
        'Flotación límite de cuerpo hueco por Arquímedes: la esfera sumergida al ras desplaza su volumen exterior $V_{\\text{ext}}$, equilibrando el peso de la cáscara de hierro $V_{\\text{Fe}} = V_{\\text{ext}} - V_{\\text{int}}$.',
      referenceSystem:
        'Equilibrio estático totalmente sumergida en agua ($\\delta_{\\text{agua}} = 1\\text{ g/cm}^3$, $\\delta_{\\text{Fe}} = 7{,}8\\text{ g/cm}^3$); radio exterior $R_e = D_{\\text{ext}}/2 = 0{,}3\\text{ m}$.',
      roadmap:
        'Igualar $\\delta_{\\text{agua}} R_e^3 = \\delta_{\\text{Fe}}(R_e^3 - r_i^3)$ → despejar $r_i$ por raíz cúbica.',
    },
    glossary: [
      {
        symbol: 'R_e',
        name: 'Radio exterior',
        description: 'Mitad del diámetro externo de la esfera hueca.',
        value: '0,30 m',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
      {
        symbol: 'r_i',
        name: 'Radio interior límite',
        description: 'Radio de la cavidad interna vacía para igualar el empuje total al peso del hierro.',
        value: '0,287 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Condición Límite de Flotación de Cáscara Esférica',
        questionPrompt: 'Calcular el radio interior $r_i$ de la esfera hueca.',
        steps: [
          {
            stepNumber: 1,
            title: 'Equilibrio entre Empuje Total y Peso de la Cáscara',
            explanation:
              'Al flotar casi totalmente sumergida, el volumen desplazado es $V_{\\text{ext}} = \\frac{4}{3}\\pi R_e^3$, mientras que el hierro ocupa únicamente el volumen de la corona esférica $V_{\\text{Fe}} = \\frac{4}{3}\\pi (R_e^3 - r_i^3)$:',
            formulaKatex: 'E = P_{\\text{Fe}} \\implies \\delta_{\\text{agua}}\\,g\\,\\frac{4}{3}\\pi R_e^3 = \\delta_{\\text{Fe}}\\,g\\,\\frac{4}{3}\\pi (R_e^3 - r_i^3)',
            resultKatex: '\\delta_{\\text{agua}}\\,R_e^3 = \\delta_{\\text{Fe}}\\,\\left(R_e^3 - r_i^3\\right)',
          },
          {
            stepNumber: 2,
            title: 'Despeje del Radio Interior rᵢ',
            explanation:
              'Dividimos por $\\delta_{\\text{Fe}}\\,R_e^3$ y despejamos $r_i$ con $R_e = 0{,}3\\text{ m}$:',
            formulaKatex: 'r_i = R_e \\left(1 - \\frac{\\delta_{\\text{agua}}}{\\delta_{\\text{Fe}}}\\right)^{1/3}',
            substitutionKatex: 'r_i = 0{,}3\\text{ m} \\cdot \\left(1 - \\frac{1}{7{,}8}\\right)^{1/3} = 0{,}3\\text{ m} \\cdot (0{,}8718)^{1/3}',
            resultKatex: 'r_i \\approx 0{,}2866\\text{ m} \\approx 0{,}287\\text{ m}',
            keyTakeaway: 'El espesor de la pared de hierro es apenas $e = R_e - r_i \\approx 13{,}4\\text{ mm}$ para compensar una densidad $7{,}8$ veces mayor que la del agua.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Flotación de Cuerpos Huecos (Densidad Media Igual a la del Líquido)',
      formula: '\\delta_{\\text{líq}}\\,V_{\\text{ext}} = \\delta_{\\text{mat}}\\,\\left(V_{\\text{ext}} - V_{\\text{cavidad}}\\right)',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Principio de Arquímedes (p. 15)',
    },
    examTraps: [
      {
        title: 'Olvidar que el volumen del hierro es $R_e^3 - r_i^3$ y no $(R_e - r_i)^3$',
        explanation:
          'La resta de volúmenes esféricos concéntricos es proporcional a $R_e^3 - r_i^3$; elevar la diferencia al cubo arroja un valor erróneo.',
        mistakeType: 'Error Geométrico 3D',
      },
      {
        title: 'Confundir diámetro exterior 0,6 m con radio exterior',
        explanation:
          'Si se sustituye $R_e = 0{,}6\\text{ m}$ se duplica el resultado final a $0{,}573\\text{ m}$.',
        mistakeType: 'Confusión Diámetro vs Radio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Dejen simbolizada la relación de volúmenes antes de sustituir números: el factor $\\frac{4}{3}\\pi$ se cancela automáticamente y reduce los errores de calculadora.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-08',
        author: 'Ignacio V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿La masa de aire dentro de la cavidad cambia el resultado?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No de forma apreciable: el aire tiene densidad $\\sim 0{,}0012\\text{ g/cm}^3$, tres órdenes de magnitud menor que el agua, por lo que su efecto sobre $r_i$ es menor a $0{,}05\\text{ mm}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$r_i = 0{,}287\\text{ m}$',
      katex: 'r_i = 0{,}287\\text{ m}',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 9: ECUACIÓN DE CONTINUIDAD EN MANGUERA Y ROCIADOR
  // =========================================================================
  {
    id: 'fluidos-09',
    unitId: 'fluidos',
    number: 9,
    title: 'Problema 9: Ecuación de Continuidad entre Manguera y Rociador de 24 Orificios',
    shortTitle: 'Manguera y rociador de 24 orificios',
    shortSummary: 'Por una manguera de 2 cm circula agua a 1 m/s hacia un rociador con 24 orificios de 1 cm; calcular la rapidez de salida por cada orificio.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Hidrodinámica', 'Ecuación de Continuidad', 'Caudal'],
    statement: `Por una manguera de $2\\text{ cm}$ de diámetro interior fluye agua con una velocidad de $1\\text{ m/s}$. En su extremo se conecta un cabezal rociador que posee $24$ orificios circulares de $1\\text{ cm}$ de diámetro cada uno. Determinar la velocidad con la que sale el agua por cada orificio.`,
    initialData: [
      {
        label: 'Diámetro de la manguera',
        symbol: 'D_1',
        value: '2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Determina el área de entrada A₁ = π D₁² / 4.',
        mentionInStatement: '2\\text{ cm}',
      },
      {
        label: 'Velocidad en la manguera',
        symbol: 'v_1',
        value: '1',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Fija el caudal total entrante Q = A₁ v₁.',
        mentionInStatement: '1\\text{ m/s}',
      },
      {
        label: 'Cantidad de orificios',
        symbol: 'N',
        value: '24',
        unit: 'orificios',
        colorKey: 'optics',
        whyThisData: 'El área total de salida es N veces el área de un único orificio.',
        mentionInStatement: '24',
      },
      {
        label: 'Diámetro de cada orificio',
        symbol: 'D_2',
        value: '1',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Permite calcular el área individual A₂ = π D₂² / 4.',
        mentionInStatement: '1\\text{ cm}',
      },
    ],
    simulation: {
      type: 'sprinkler-continuity-flow',
      hoseDiamCm: 2.0,
      hoseSpeedMs: 1.0,
      nozzleCount: 24,
      nozzleDiamCm: 1.0,
    },
    strategy: {
      phenomenon:
        'Ecuación de continuidad para fluido incompresible en régimen estacionario: el caudal total $Q = S_1 v_1$ que entra por la manguera se reparte entre los $N = 24$ orificios iguales ($Q = N S_2 v_2$).',
      referenceSystem:
        'Flujo unidimensional a lo largo del eje de la manguera y de cada boquilla; secciones circulares $S = \\frac{\\pi}{4} D^2$ con diámetros en $\\text{cm}$.',
      roadmap:
        'Plantear $S_1 v_1 = N S_2 v_2$ → reemplazar áreas en función de $D_1$ y $D_2$ → despejar $v_2$.',
    },
    glossary: [
      {
        symbol: 'A_{\\text{sal}}',
        name: 'Área total de salida',
        description: 'Suma de las áreas transversales de los 24 orificios del rociador.',
        value: '6π cm² (6·A₁)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_2',
        name: 'Velocidad de salida por orificio',
        description: 'Rapidez uniforme del agua al salir por cada boquilla.',
        value: '0,167 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Conservación del Caudal Volumétrico en Flujo Incompresible',
        questionPrompt: 'Calcular la velocidad de salida $v_2$ por cada uno de los $24$ orificios.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Continuidad con Múltiples Salidas',
            explanation:
              'Para fluido incompresible en régimen estacionario, el caudal total entrante $Q_1 = A_1 v_1$ se reparte entre los $N = 24$ orificios iguales ($Q_{\\text{sal}} = N A_2 v_2$):',
            formulaKatex: 'A_1 v_1 = N\\,A_2 v_2 \\implies \\frac{\\pi}{4}D_1^2 v_1 = N\\,\\frac{\\pi}{4}D_2^2 v_2',
            resultKatex: 'v_2 = v_1 \\frac{D_1^2}{N\\,D_2^2}',
          },
          {
            stepNumber: 2,
            title: 'Sustitución Numérica',
            explanation:
              'Como $D_1$ y $D_2$ están ambos en centímetros, la razón $(D_1/D_2)^2$ es adimensional:',
            formulaKatex: 'v_2 = 1\\text{ m/s} \\cdot \\frac{(2\\text{ cm})^2}{24 \\cdot (1\\text{ cm})^2} = \\frac{4}{24}\\text{ m/s}',
            resultKatex: 'v_2 = \\frac{1}{6}\\text{ m/s} \\approx 0{,}167\\text{ m/s}',
            keyTakeaway: 'Como el área total de salida ($24 \\cdot 1^2 = 24$) es $6$ veces mayor que la de la manguera ($2^2 = 4$), el agua sale $6$ veces más lenta.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuación de Continuidad para Caudal Ramificado',
      formula: 'Q = A_1 v_1 = \\sum_{i=1}^{N} A_i v_i = N\\,A_2 v_2',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Hidrodinámica y Continuidad (p. 16)',
    },
    examTraps: [
      {
        title: 'Olvidar multiplicar el área de un orificio por N = 24',
        explanation:
          'Comparar solo una boquilla de $1\\text{ cm}$ con la manguera de $2\\text{ cm}$ da $v_2 = 4\\text{ m/s}$ (error por un factor $24$).',
        mistakeType: 'Error de Sección Total',
      },
      {
        title: 'No elevar los diámetros al cuadrado en el cociente de áreas',
        explanation:
          'El área circular escala con $D^2$, no linealmente con $D$.',
        mistakeType: 'Error Geométrico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En problemas de rociadores o arterias ramificadas, comparen primero el área total de salida $N\\,D_2^2$ frente a $D_1^2$ para anticipar si el fluido acelera o frena.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-09',
        author: 'Valentina S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué los rociadores reales suelen tener agujeros diminutos si aquí el agua frenó?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En un rociador real de riego los orificios tienen $1\\text{ mm}$ en vez de $1\\text{ cm}$, de modo que $N D_2^2 < D_1^2$ y el chorro sale a mayor velocidad.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$v = 0{,}167\\text{ m/s}$ ($1/6\\text{ m/s}$)',
      katex: 'v_2 = 0{,}167\\text{ m/s}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 10: TUBERÍA DESCENDENTE CON ENSANCHAMIENTO (BERNOULLI)
  // =========================================================================
  {
    id: 'fluidos-10',
    unitId: 'fluidos',
    number: 10,
    title: 'Problema 10: Caudal, Velocidad y Presión en una Tubería Descendente',
    shortTitle: 'Tubería descendente y Bernoulli',
    shortSummary: 'Agua circula a 5 m/s por un tubo de 4 cm² que baja 10 m y se ensancha a 8 cm²; hallar caudal, rapidez y presión en la sección inferior.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Hidrodinámica', 'Bernoulli', 'Continuidad', 'Caudal'],
    statement: `Por una tubería de $4\\text{ cm}^2$ de sección circula agua a razón de $5\\text{ m/s}$ bajo una presión de $1{,}5 \\times 10^5\\text{ N/m}^2$. La cañería desciende $10\\text{ m}$ y su sección transversal se ensancha hasta alcanzar $8\\text{ cm}^2$. Determinar: a) el caudal y la velocidad del agua en la parte inferior; b) la presión del agua en esa sección inferior.`,
    initialData: [
      {
        label: 'Velocidad superior',
        symbol: 'v_1',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Permite hallar el caudal Q = A₁ v₁ y la velocidad v₂.',
        mentionInStatement: '5\\text{ m/s}',
      },
      {
        label: 'Sección superior',
        symbol: 'A_1',
        value: '4',
        unit: 'cm² (4×10⁻⁴ m²)',
        colorKey: 'distance',
        whyThisData: 'Área transversal inicial del conducto.',
        mentionInStatement: '4\\text{ cm}^2',
      },
      {
        label: 'Desnivel descendente',
        symbol: 'h_1 - h_2',
        value: '10',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Aporta un término hidrostático positivo δ g (h₁ - h₂) a la presión inferior.',
        mentionInStatement: '10\\text{ m}',
      },
      {
        label: 'Sección inferior',
        symbol: 'A_2',
        value: '8',
        unit: 'cm² (8×10⁻⁴ m²)',
        colorKey: 'distance',
        whyThisData: 'Duplica el área, reduciendo la velocidad a la mitad.',
        mentionInStatement: '8\\text{ cm}^2',
      },
      {
        label: 'Presión superior',
        symbol: 'p_1',
        value: '1{,}5 \\times 10^5',
        unit: 'N/m² (Pa)',
        colorKey: 'force',
        whyThisData: 'Presión de referencia en el punto 1 para aplicar el teorema de Bernoulli.',
        mentionInStatement: '1{,}5 \\times 10^5\\text{ N/m}^2',
      },
    ],
    simulation: {
      type: 'descending-pipe-bernoulli',
      v1Ms: 5,
      area1Cm2: 4,
      area2Cm2: 8,
      dropHeightM: 10,
      p1Pa: 150000,
    },
    strategy: {
      phenomenon:
        'Ecuación de continuidad ($v_1 S_1 = v_2 S_2$) combinada con el Teorema de Bernoulli para fluido ideal en régimen estacionario.',
      referenceSystem:
        'Cota $h_2 = 0$ en la sección inferior y $h_1 = 10\\text{ m}$ arriba; presiones absolutas en $\\text{Pa}$ (SI), $\\delta = 1000\\text{ kg/m}^3$ y $|g| = 10\\text{ m/s}^2$ (aclarando $g = 9{,}8\\text{ m/s}^2$ en guía).',
      roadmap:
        'Calcular $Q = A_1 v_1$ → despejar $v_2$ por continuidad → aplicar Bernoulli entre $1$ y $2$ para hallar $p_2$.',
    },
    glossary: [
      {
        symbol: 'Q',
        name: 'Caudal volumétrico',
        description: 'Volumen de agua que atraviesa cualquier sección por segundo.',
        value: '2 × 10⁻³ m³/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_2',
        name: 'Velocidad inferior',
        description: 'Rapidez reducida a la mitad por duplicarse la sección.',
        value: '2,5 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'p_2',
        name: 'Presión inferior',
        description: 'Presión incrementada tanto por descenso gravitatorio como por desaceleración del flujo.',
        value: '2,59 × 10⁵ Pa (g=10) · 2,57 × 10⁵ Pa (g=9,8)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Caudal y Velocidad en la Sección Inferior',
        questionPrompt: 'Calcular el caudal $Q$ y la rapidez $v_2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caudal en Unidades del SI',
            explanation:
              'Convertimos $A_1 = 4\\text{ cm}^2 = 4 \\times 10^{-4}\\text{ m}^2$ y aplicamos $Q = A_1 v_1$:',
            formulaKatex: 'Q = A_1 v_1',
            substitutionKatex: 'Q = (4 \\times 10^{-4}\\text{ m}^2) \\cdot 5\\text{ m/s}',
            resultKatex: 'Q = 2 \\times 10^{-3}\\text{ m}^3/\\text{s}',
          },
          {
            stepNumber: 2,
            title: 'Velocidad por Continuidad',
            explanation:
              'Como la sección se duplica de $4\\text{ cm}^2$ a $8\\text{ cm}^2$, la velocidad se reduce a la mitad:',
            formulaKatex: 'v_2 = v_1 \\frac{A_1}{A_2}',
            substitutionKatex: 'v_2 = 5\\text{ m/s} \\cdot \\frac{4\\text{ cm}^2}{8\\text{ cm}^2}',
            resultKatex: 'v_2 = 2{,}5\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Presión Inferior por Teorema de Bernoulli',
        questionPrompt: 'Determinar $p_2$ en la sección inferior.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Bernoulli entre Sección 1 y Sección 2',
            explanation:
              'Tomando $h_2 = 0$ y $h_1 = 10\\text{ m}$ con $\\delta = 1000\\text{ kg/m}^3$, evaluamos primero con el canon UTN $|g| = 10\\text{ m/s}^2$:',
            formulaKatex: 'p_1 + \\delta g h_1 + \\frac{1}{2}\\delta v_1^2 = p_2 + \\delta g h_2 + \\frac{1}{2}\\delta v_2^2',
            substitutionKatex: 'p_2 = 1{,}5 \\times 10^5 + 1000 \\cdot 10 \\cdot 10 + \\frac{1}{2}\\cdot 1000\\,(5^2 - 2{,}5^2)',
            resultKatex: 'p_2 = 150\\,000 + 100\\,000 + 9\\,375 = 2{,}59 \\times 10^5\\text{ Pa}',
            didacticNotes: [
              'Nota sobre $g$ en la guía oficial: la respuesta impresa en la guía ($2{,}57 \\times 10^5\\text{ N/m}^2$) proviene de sustituir $g = 9{,}8\\text{ m/s}^2$, lo cual da $150\\,000 + 98\\,000 + 9\\,375 = 2{,}57375 \\times 10^5\\text{ Pa} \\approx 2{,}57 \\times 10^5\\text{ N/m}^2$. Con el canon $|g| = 10\\text{ m/s}^2$ resulta $2{,}59 \\times 10^5\\text{ Pa}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Bernoulli y Ecuación de Continuidad',
      formula: 'p_1 + \\delta g h_1 + \\frac{1}{2}\\delta v_1^2 = p_2 + \\delta g h_2 + \\frac{1}{2}\\delta v_2^2 \\quad ; \\quad Q = A_1 v_1 = A_2 v_2',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Teorema de Bernoulli (pp. 16–17)',
    },
    examTraps: [
      {
        title: 'Convertir mal cm² a m² (usar 10⁻² en lugar de 10⁻⁴)',
        explanation:
          '$1\\text{ cm}^2 = (10^{-2}\\text{ m})^2 = 10^{-4}\\text{ m}^2$. Equivocarse en el exponente altera el caudal en dos órdenes de magnitud.',
        mistakeType: 'Error de Conversión de Área',
      },
      {
        title: 'Invertir los signos de la energía potencial al descender',
        explanation:
          'Al bajar $10\\text{ m}$ la columna hidrostática aumenta la presión ($+\\delta g \\Delta h$), y al ensancharse y frenar también sube la presión ($+\\frac{1}{2}\\delta(v_1^2 - v_2^2)$).',
        mistakeType: 'Error de Signos en Bernoulli',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'En un parcial indiquen el valor de $g$ adoptado ($10\\text{ m/s}^2$ o $9{,}8\\text{ m/s}^2$) antes de sustituir en $\\delta g \\Delta h$. Verifiquen siempre la consistencia dimensional de cada término de Bernoulli en Pascales ($\\text{N/m}^2$).',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-10',
        author: 'Nicolás H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué me da $2{,}59 \\times 10^5\\text{ Pa}$ si la guía dice $2{,}57 \\times 10^5\\text{ N/m}^2$?',
        votes: 24,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La diferencia de $2\\,000\\text{ Pa}$ corresponde exactamente a $\\delta \\Delta g \\Delta h = 1000 \\cdot (10 - 9{,}8) \\cdot 10 = 2\\,000\\text{ Pa}$: esa respuesta de la guía fue calculada con $g = 9{,}8\\text{ m/s}^2$.',
            votes: 29,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $Q = 2 \\times 10^{-3}\\text{ m}^3/\\text{s}$, $v_2 = 2{,}5\\text{ m/s}$ ; b) $p_2 = 2{,}59 \\times 10^5\\text{ Pa}$ ($2{,}57 \\times 10^5\\text{ N/m}^2$ con $g=9{,}8$)',
      katex: 'a)\\; Q = 2 \\times 10^{-3}\\text{ m}^3/\\text{s},\\; v_2 = 2{,}5\\text{ m/s} \\quad ; \\quad b)\\; p_2 = 2{,}59 \\times 10^5\\text{ Pa} \\; (2{,}57 \\times 10^5\\text{ Pa con } g=9{,}8)',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 11: TUBERÍA ASCENDENTE CON ESTRECHAMIENTO (BERNOULLI)
  // =========================================================================
  {
    id: 'fluidos-11',
    unitId: 'fluidos',
    number: 11,
    title: 'Problema 11: Velocidad y Presión en Tubería Ascendente con Boquilla',
    shortTitle: 'Tubería ascendente con estrechamiento',
    shortSummary: 'Agua ingresa a 1 m/s y 2 kgf/cm² por un caño de 2,5 cm y sube 8 m saliendo por una boquilla de 1 cm; calcular la rapidez y presión finales.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Hidrodinámica', 'Bernoulli', 'kgf/cm²', 'Boquilla'],
    statement: `Por un conducto de $2{,}5\\text{ cm}$ de diámetro ingresa agua a $1\\text{ m/s}$ bajo una presión de $2\\text{ kgf/cm}^2$. La cañería asciende $8\\text{ m}$ hasta el piso superior, donde termina en una boquilla de $1\\text{ cm}$ de diámetro. Adoptando $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ y $|g| = 10\\text{ m/s}^2$, calcular: a) la velocidad del agua en la boquilla; b) la presión del agua a la salida.`,
    initialData: [
      {
        label: 'Diámetro inferior',
        symbol: 'D_1',
        value: '2{,}5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Permite hallar la relación de áreas (D₁/D₂)² = 6,25.',
        mentionInStatement: '2{,}5\\text{ cm}',
      },
      {
        label: 'Velocidad de entrada',
        symbol: 'v_1',
        value: '1',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Fija la rapidez inicial para aplicar continuidad y Bernoulli.',
        mentionInStatement: '1\\text{ m/s}',
      },
      {
        label: 'Presión de entrada',
        symbol: 'p_1',
        value: '2',
        unit: 'kgf/cm² (2×10⁵ Pa)',
        colorKey: 'force',
        whyThisData: 'Se convierte a Pascales mediante la equivalencia canónica 1 kgf/cm² = 10⁵ Pa.',
        mentionInStatement: '2\\text{ kgf/cm}^2',
      },
      {
        label: 'Altura de ascenso',
        symbol: 'h',
        value: '8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Resta δ g h = 80 000 Pa a la presión de salida.',
        mentionInStatement: '8\\text{ m}',
      },
      {
        label: 'Diámetro en boquilla',
        symbol: 'D_2',
        value: '1',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Reduce la sección y acelera el fluido hasta 6,25 m/s.',
        mentionInStatement: '1\\text{ cm}',
      },
    ],
    simulation: {
      type: 'ascending-nozzle-bernoulli',
      d1Cm: 2.5,
      v1Ms: 1.0,
      p1KgfCm2: 2.0,
      riseHeightM: 8.0,
      d2Cm: 1.0,
    },
    strategy: {
      phenomenon:
        'Ecuación de continuidad ($v_1 S_1 = v_2 S_2$) y Teorema de Bernoulli en conducto ascendente con estrechamiento.',
      referenceSystem:
        'Cota $h_1 = 0$ en el ingreso y $h_2 = 8\\text{ m}$ en la boquilla; conversión canónica de la guía $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap:
        'Hallar $v_2 = v_1(D_1/D_2)^2$ → convertir $p_1$ a $\\text{Pa}$ → despejar $p_2$ desde Bernoulli.',
    },
    glossary: [
      {
        symbol: 'v_2',
        name: 'Velocidad en la boquilla',
        description: 'Rapidez en el tramo superior tras reducir el diámetro de 2,5 cm a 1 cm.',
        value: '6,25 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'p_2',
        name: 'Presión en la boquilla',
        description: 'Presión remanente tras subir 8 m y acelerar el flujo.',
        value: '1,01 × 10⁵ Pa ≈ 1 kgf/cm²',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad en la Boquilla Superior',
        questionPrompt: 'Calcular la velocidad del agua al atravesar la boquilla de $1\\text{ cm}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Continuidad en Tubería Circular',
            explanation:
              'Igualamos los caudales $A_1 v_1 = A_2 v_2$ expresando las áreas en función de los diámetros:',
            formulaKatex: 'v_2 = v_1 \\left(\\frac{D_1}{D_2}\\right)^2',
            substitutionKatex: 'v_2 = 1\\text{ m/s} \\cdot \\left(\\frac{2{,}5\\text{ cm}}{1\\text{ cm}}\\right)^2 = 1 \\cdot 6{,}25',
            resultKatex: 'v_2 = 6{,}25\\text{ m/s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Presión en la Salida por Bernoulli',
        questionPrompt: 'Hallar la presión $p_2$ usando $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ y $|g| = 10\\text{ m/s}^2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Presión y Aplicación de Bernoulli',
            explanation:
              'Con $p_1 = 2\\text{ kgf/cm}^2 = 2 \\times 10^5\\text{ Pa}$, $h_1 = 0$ y $h_2 = 8\\text{ m}$, despejamos $p_2$:',
            formulaKatex: 'p_2 = p_1 - \\delta g h_2 + \\frac{1}{2}\\delta\\,(v_1^2 - v_2^2)',
            substitutionKatex: 'p_2 = 2 \\times 10^5 - 1000 \\cdot 10 \\cdot 8 + \\frac{1}{2}\\cdot 1000\\,(1^2 - 6{,}25^2)',
            resultKatex: 'p_2 = 200\\,000 - 80\\,000 - 19\\,031{,}25 = 100\\,969\\text{ Pa} \\approx 1{,}01 \\times 10^5\\text{ Pa} \\approx 1\\text{ kgf/cm}^2',
            didacticNotes: [
              'Con la convención explícita de la guía $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ (consistente con $g = 10\\text{ m/s}^2$), el resultado exacto es $1{,}01 \\times 10^5\\text{ Pa}$, que la guía redondea a $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$. (Si se tomara $g = 9{,}8\\text{ m/s}^2$ y $1\\text{ kgf/cm}^2 = 9{,}8 \\times 10^4\\text{ Pa}$, resulta $98\\,569\\text{ Pa} \\approx 1{,}006\\text{ kgf/cm}^2$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Bernoulli con Conversión Técnica de Presiones',
      formula: 'p_2 = p_1 - \\delta g (h_2 - h_1) + \\frac{1}{2}\\delta (v_1^2 - v_2^2) \\quad ; \\quad 1\\text{ kgf/cm}^2 \\approx 10^5\\text{ Pa}',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Hidrodinámica y unidades de presión (p. 17)',
    },
    examTraps: [
      {
        title: 'Sumar la energía cinética en vez de restar ½ δ v₂²',
        explanation:
          'Al pasar de $1\\text{ m/s}$ a $6{,}25\\text{ m/s}$ el agua gana energía cinética a expensas de su presión, por lo que tanto el ascenso como el estrechamiento disminuyen $p_2$.',
        mistakeType: 'Error de Signo en Bernoulli',
      },
      {
        title: 'Mezclar kgf/cm² con Pa sin convertir a SI',
        explanation:
          'Los términos $\\delta g h$ y $\\frac{1}{2}\\delta v^2$ en $\\text{kg/m}^3$, $\\text{m}$ y $\\text{m/s}$ resultan en Pascales ($\\text{N/m}^2$); por ello $p_1$ debe pasarse primero a Pascales.',
        mistakeType: 'Incompatibilidad de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Pasen siempre todas las presiones a Pascales antes de sumar o restar $\\delta g h$ y $\\frac{1}{2}\\delta v^2$, recordando que en la guía se adopta $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ junto con $|g| = 10\\text{ m/s}^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-11',
        author: 'Julián E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Esa presión $p_2 \\approx 1\\text{ kgf/cm}^2$ es presión absoluta o manométrica?',
        votes: 17,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En la ecuación de Bernoulli se conserva la referencia de presiones: si $p_1 = 2\\text{ kgf/cm}^2$ es absoluta (mayor que $1\\text{ atm}$), entonces $p_2 \\approx 1\\text{ kgf/cm}^2 \\approx p_{\\text{atm}}$ corresponde a la descarga libre a la atmósfera.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $v_2 = 6{,}25\\text{ m/s}$ ; b) $p_2 \\approx 1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ ($1{,}01 \\times 10^5\\text{ Pa}$ exacto)',
      katex: 'a)\\; v_2 = 6{,}25\\text{ m/s} \\quad ; \\quad b)\\; p_2 \\approx 1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 12: TEOREMA DE TORRICELLI Y ORIFICIO CONJUGADO DE IGUAL ALCANCE
  // =========================================================================
  {
    id: 'fluidos-12',
    unitId: 'fluidos',
    number: 12,
    title: 'Problema 12: Alcance de un Chorro por Torricelli y Orificio Simétrico',
    shortTitle: 'Chorro en depósito: Torricelli',
    shortSummary: 'En un depósito de altura H se abre un orificio a profundidad h; demostrar el alcance x = 2√[h(H−h)] y hallar otro orificio de igual alcance.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Torricelli', 'Bernoulli', 'Tiro Horizontal', 'Alcance'],
    statement: `Un gran depósito abierto a la atmósfera contiene agua hasta una altura $H$ sobre el plano horizontal de apoyo. Se practica un pequeño orificio lateral a una profundidad $h$ por debajo de la superficie libre del líquido. a) Demostrar que el chorro alcanza el plano horizontal a una distancia $x = 2\\sqrt{h(H - h)}$ de la pared del tanque; b) ¿a qué otra profundidad $h'$ debería practicarse el orificio para lograr exactamente el mismo alcance $x$?`,
    initialData: [
      {
        label: 'Altura total del agua',
        symbol: 'H',
        value: 'H',
        unit: '\\text{m}',
        colorKey: 'distance',
        whyThisData: 'Fija la altura total desde la superficie libre hasta el plano del suelo.',
        mentionInStatement: 'H',
      },
      {
        label: 'Profundidad del orificio',
        symbol: 'h',
        value: 'h',
        unit: '\\text{m}',
        colorKey: 'distance',
        whyThisData: 'Determina la rapidez de salida $v_s = \\sqrt{2gh}$ y la altura de caída $H - h$.',
        mentionInStatement: 'h',
      },
    ],
    simulation: {
      type: 'torricelli-tank-jet',
      tankHeightM: 4.0,
      holeDepthM: 1.0,
      gravity: 10,
    },
    strategy: {
      phenomenon:
        'Teorema de Torricelli ($v_s = \\sqrt{2gh}$) para la descarga de un gran depósito, combinado con cinemática de tiro horizontal (MRU en $x$ y MRUV en $y$).',
      referenceSystem:
        'Origen $(x_0, y_0) = (0, H - h)$ en el orificio con eje $y$ positivo hacia arriba ($y = 0$ en el piso); presión atmosférica $p_0$ en superficie y chorro.',
      roadmap:
        'Obtener $v_s = \\sqrt{2gh}$ → despejar $t$ desde $y(t) = 0$ → hallar $x = v_s t$ → igualar $h\'(H-h\') = h(H-h)$ para el orificio simétrico.',
    },
    glossary: [
      {
        symbol: 'v_s',
        name: 'Velocidad de salida (Torricelli)',
        description: 'Rapidez horizontal del chorro a profundidad h bajo la superficie libre.',
        value: '√(2gh)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x',
        name: 'Alcance horizontal del chorro',
        description: 'Distancia desde la base del depósito hasta el impacto en el suelo.',
        value: '2√[h(H - h)]',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: "h'",
        name: 'Profundidad simétrica conjugada',
        description: 'Segunda profundidad que produce el mismo producto h(H - h).',
        value: 'H - h',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostración del Alcance Horizontal x',
        questionPrompt: 'Demostrar que $x = 2\\sqrt{h(H - h)}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad de Salida mediante Torricelli',
            explanation:
              'Aplicando Bernoulli entre la superficie libre ($p_1 = p_0$, $v_1 \\approx 0$ por ser un depósito amplio, altura $H$) y el orificio ($p_2 = p_0$, altura $H - h$):',
            formulaKatex: 'p_0 + \\delta g H = p_0 + \\delta g (H - h) + \\frac{1}{2}\\delta v_s^2',
            resultKatex: 'v_s = \\sqrt{2gh}',
          },
          {
            stepNumber: 2,
            title: 'Tiempo de Caída y Alcance desde Ecuaciones Horarias',
            explanation:
              'El chorro sale horizontalmente ($v_{0y} = 0$) desde $y_0 = H - h$ sobre el suelo. Planteando las ecuaciones horarias de MRU horizontal y MRUV vertical (pág. 6), $x(t) = v_s\\,t$ y $y(t) = (H - h) - \\frac{1}{2}g t^2$, el impacto ($y(t) = 0$) ocurre en $t = \\sqrt{\\frac{2(H - h)}{g}}$:',
            formulaKatex: 'x(t) = v_s\\,t \\quad ; \\quad y(t) = (H - h) - \\frac{1}{2}g t^2 = 0 \\implies t = \\sqrt{\\frac{2(H - h)}{g}}',
            substitutionKatex: 'x = \\sqrt{2gh} \\cdot \\sqrt{\\frac{2(H - h)}{g}}',
            resultKatex: 'x = 2\\sqrt{h(H - h)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Segunda Profundidad de Igual Alcance',
        questionPrompt: 'Determinar la otra profundidad $h\'$ con el mismo alcance $x$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simetría de la Función Alcance',
            explanation:
              'Igualando el producto $h\'(H - h\') = h(H - h)$ obtenemos la ecuación cuadrática $(h\')^2 - H h\' + h(H - h) = 0$, cuyas dos raíces son $h$ y $H - h$:',
            formulaKatex: "h'(H - h') = h(H - h) \\implies (h' - h)(h' - (H - h)) = 0",
            resultKatex: "h' = H - h",
            keyTakeaway: 'Un orificio a distancia $h$ de la superficie libre y otro a distancia $h$ del fondo impactan exactamente en el mismo punto $x$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Torricelli y Ecuaciones Horarias (MRU + MRUV)',
      formula: 'v_s = \\sqrt{2gh} \\quad ; \\quad x(t) = x_0 + v_s t \\quad ; \\quad y(t) = y_0 + v_{0y}t - \\frac{1}{2}g t^2',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Teorema de Torricelli (p. 17) y Ecuaciones horarias (p. 6)',
    },
    examTraps: [
      {
        title: 'Confundir la profundidad h (desde arriba) con la altura de caída H - h (desde abajo)',
        explanation:
          'La velocidad de Torricelli depende de la columna de líquido encima del orificio ($h$), mientras que el tiempo de caída libre depende de la altura restante hasta el piso ($H - h$).',
        mistakeType: 'Confusión de Referencias Verticales',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Indiquen explícitamente la hipótesis de depósito ancho ($A_{\\text{depósito}} \\gg A_{\\text{orificio}} \\Rightarrow v_1 \\approx 0$) antes de escribir $v_s = \\sqrt{2gh}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-12',
        author: 'Paula F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Los dos chorros de igual alcance tardan lo mismo en llegar al suelo?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No: el orificio superior sale más lento pero cae desde mayor altura (más tiempo de vuelo), mientras el inferior sale más rápido pero cae desde menor altura; el producto $v_s t$ coincide.',
            votes: 23,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $x = 2\\sqrt{h(H - h)}$ ; b) $h\' = H - h$',
      katex: "a)\\; x = 2\\sqrt{h(H - h)} \\quad ; \\quad b)\\; h' = H - h",
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 13: MEDIDOR DE VENTURI
  // =========================================================================
  {
    id: 'fluidos-13',
    unitId: 'fluidos',
    number: 13,
    title: 'Problema 13: Medidor de Venturi y Cálculo del Caudal de Agua',
    shortTitle: 'Medidor de Venturi: caudal de agua',
    shortSummary: 'Un medidor de Venturi de 25 cm con garganta de 7,5 cm registra 1 y 0,7 kgf/cm² en tubería y estrangulación; hallar el caudal de agua.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 13 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Hidrodinámica', 'Tubo de Venturi', 'Bernoulli', 'Caudal'],
    statement: `Un medidor de Venturi instalado en una tubería horizontal de $25\\text{ cm}$ de diámetro tiene una estrangulación de $7{,}5\\text{ cm}$ de diámetro. Si la presión en la tubería principal es $1\\text{ kgf/cm}^2$ y en la estrangulación es $0{,}7\\text{ kgf/cm}^2$, determinar el caudal de agua que circula por el conducto.`,
    initialData: [
      {
        label: 'Diámetro en tubería principal',
        symbol: 'D_1',
        value: '25',
        unit: 'cm (0,25 m)',
        colorKey: 'distance',
        whyThisData: 'Sección ancha del medidor donde la presión es p₁ = 1 kgf/cm².',
        mentionInStatement: '25\\text{ cm}',
      },
      {
        label: 'Diámetro en estrangulación',
        symbol: 'D_2',
        value: '7{,}5',
        unit: 'cm (0,075 m)',
        colorKey: 'distance',
        whyThisData: 'Garganta del Venturi que acelera el flujo y fija A₂ = π D₂² / 4.',
        mentionInStatement: '7{,}5\\text{ cm}',
      },
      {
        label: 'Presión en tubería',
        symbol: 'p_1',
        value: '1',
        unit: 'kgf/cm² (10⁵ Pa)',
        colorKey: 'force',
        whyThisData: 'Presión mayor en la zona de menor velocidad.',
        mentionInStatement: '1\\text{ kgf/cm}^2',
      },
      {
        label: 'Presión en estrangulación',
        symbol: 'p_2',
        value: '0{,}7',
        unit: 'kgf/cm² (7×10⁴ Pa)',
        colorKey: 'force',
        whyThisData: 'La caída de presión Δp = 0,3 kgf/cm² mide la energía cinética ganada en la garganta.',
        mentionInStatement: '0{,}7\\text{ kgf/cm}^2',
      },
    ],
    simulation: {
      type: 'venturi-meter-flow',
      pipeDiamCm: 25,
      throatDiamCm: 7.5,
      p1KgfCm2: 1.0,
      p2KgfCm2: 0.7,
    },
    strategy: {
      phenomenon:
        'Tubo horizontal de Venturi resuelto directamente desde la ecuación de continuidad ($v_1 S_1 = v_2 S_2$) y el Teorema de Bernoulli ($p_1 + \\frac{1}{2}\\delta v_1^2 = p_2 + \\frac{1}{2}\\delta v_2^2$).',
      referenceSystem:
        'Eje horizontal común ($h_1 = h_2$); sección $1$ en la tubería ($D_1 = 25\\text{ cm}$) y sección $2$ en la estrangulación ($D_2 = 7{,}5\\text{ cm}$), usando $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$.',
      roadmap:
        'Expresar $v_1$ en función de $v_2$ por continuidad → sustituir en Bernoulli horizontal para despejar $v_2$ → calcular $Q = S_2 v_2$.',
    },
    glossary: [
      {
        symbol: '\\Delta p',
        name: 'Caída de presión en Venturi',
        description: 'Diferencia entre la presión en la tubería (1 kgf/cm²) y en la garganta (0,7 kgf/cm²).',
        value: '0,3 kgf/cm² = 30 000 Pa',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'v_2',
        name: 'Velocidad en la estrangulación',
        description: 'Rapidez en la garganta de 7,5 cm de diámetro.',
        value: '7,78 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'Q',
        name: 'Caudal volumétrico',
        description: 'Producto del área de la garganta por la velocidad en la garganta.',
        value: '0,034 m³/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '',
        title: 'Velocidad en la Garganta y Caudal por Venturi',
        questionPrompt: 'Calcular el caudal $Q$ en $\\text{m}^3/\\text{s}$ a partir de la diferencia de presiones.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Continuidad y Sustitución en Bernoulli Horizontal',
            explanation:
              'Partimos de la ecuación de continuidad $v_1 S_1 = v_2 S_2$ (pág. 16), donde $S = \\frac{\\pi}{4}D^2$, para expresar $v_1 = v_2 (D_2 / D_1)^2 = 0{,}09\\,v_2$. Luego sustituimos en el Teorema de Bernoulli para tramo horizontal ($h_1 = h_2$), $p_1 + \\frac{1}{2}\\delta v_1^2 = p_2 + \\frac{1}{2}\\delta v_2^2$, y despejamos $v_2$:',
            formulaKatex: 'v_1 = v_2\\left(\\frac{D_2}{D_1}\\right)^2 \\quad ; \\quad p_1 - p_2 = \\frac{1}{2}\\delta\\left(v_2^2 - v_1^2\\right) = \\frac{1}{2}\\delta v_2^2\\left[1 - \\left(\\frac{D_2}{D_1}\\right)^4\\right]',
            substitutionKatex: '30\\,000\\text{ Pa} = \\frac{1}{2} \\cdot 1000\\frac{\\text{kg}}{\\text{m}^3} \\cdot v_2^2\\left[1 - (7{,}5/25)^4\\right] = 500\\,(1 - 0{,}0081)\\,v_2^2',
            resultKatex: 'v_2 = \\sqrt{\\frac{60}{0{,}9919}} \\approx 7{,}78\\text{ m/s}',
            didacticNotes: [
              'Adoptando $1\\text{ kgf/cm}^2 = 10^5\\text{ Pa}$ ($g = 10\\text{ m/s}^2$), $\\Delta p = 0{,}3\\text{ kgf/cm}^2 = 30\\,000\\text{ Pa}$. Con $g = 9{,}8\\text{ m/s}^2$ ($\\Delta p = 29\\,400\\text{ Pa}$) se obtiene $v_2 \\approx 7{,}70\\text{ m/s}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Caudal Q',
            explanation:
              'Multiplicamos $v_2$ por la sección transversal de la estrangulación $S_2 = \\frac{\\pi}{4} D_2^2 = \\pi (0{,}0375\\text{ m})^2 \\approx 4{,}418 \\times 10^{-3}\\text{ m}^2$:',
            formulaKatex: 'Q = S_2\\,v_2 = \\frac{\\pi}{4} D_2^2\\,v_2',
            substitutionKatex: 'Q = \\frac{\\pi}{4}(0{,}075\\text{ m})^2 \\cdot 7{,}78\\text{ m/s} \\approx 0{,}03436\\text{ m}^3/\\text{s}',
            resultKatex: 'Q \\approx 0{,}034\\text{ m}^3/\\text{s} \\; (34\\text{ L/s})',
            keyTakeaway: 'Tanto con $g = 10\\text{ m/s}^2$ ($0{,}03436\\text{ m}^3/\\text{s}$) como con $g = 9{,}8\\text{ m/s}^2$ ($0{,}03401\\text{ m}^3/\\text{s}$), el caudal redondea exactamente a $0{,}034\\text{ m}^3/\\text{s}$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuación de Continuidad y Teorema de Bernoulli',
      formula: 'v_1 S_1 = v_2 S_2 \\quad ; \\quad p_1 + \\frac{1}{2}\\delta v_1^2 = p_2 + \\frac{1}{2}\\delta v_2^2',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Ecuación de continuidad y Teorema de Bernoulli (p. 16)',
    },
    examTraps: [
      {
        title: 'Invertir la relación de presiones entre tubería y estrangulación',
        explanation:
          'En la estrangulación la velocidad es mayor, por lo tanto la presión $p_2 = 0{,}7\\text{ kgf/cm}^2$ es siempre menor que $p_1 = 1\\text{ kgf/cm}^2$ en la tubería ancha.',
        mistakeType: 'Error Conceptual de Bernoulli',
      },
      {
        title: 'Elevar al cuadrado (D₂/D₁) en vez de a la cuarta potencia',
        explanation:
          'Al sustituir $v_1 = v_2(A_2/A_1)$ en $v_1^2$, el cociente de áreas aparece al cuadrado $(A_2/A_1)^2 = (D_2/D_1)^4$.',
        mistakeType: 'Error Algebraico de Continuidad',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'Cuando la relación $D_2/D_1 \\le 0{,}3$, $(D_2/D_1)^4 < 0{,}01$; aun así inclúyanlo siempre en la raíz para mantener rigor analítico completo.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-13',
        author: 'Martina C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo distingo en el enunciado cuál presión corresponde a la tubería y cuál a la estrangulación?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Siempre la mayor presión ($1\\text{ kgf/cm}^2$) corresponde al tramo de mayor diámetro ($25\\text{ cm}$) y menor velocidad, mientras que la menor presión ($0{,}7\\text{ kgf/cm}^2$) corresponde a la garganta ($7{,}5\\text{ cm}$).',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$Q = 0{,}034\\text{ m}^3/\\text{s}$ ($34\\text{ L/s}$)',
      katex: 'Q = 0{,}034\\text{ m}^3/\\text{s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 14: ALCANCE MÁXIMO DEL CHORRO POR TORRICELLI
  // =========================================================================
  {
    id: 'fluidos-14',
    unitId: 'fluidos',
    number: 14,
    title: 'Problema 14: Profundidad de Alcance Máximo en un Depósito de Altura H',
    shortTitle: 'Alcance máximo de chorro (Torricelli)',
    shortSummary: 'Para un depósito de altura H con descarga horizontal, hallar la profundidad h del orificio de alcance máximo y el valor máximo de alcance.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 14 (Guía de Fluidos — U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Torricelli', 'Optimización', 'Alcance Máximo', 'Derivada'],
    statement: `En el depósito de altura total $H$ del problema anterior con descarga horizontal desde un pequeño orificio a profundidad $h$ por debajo de la superficie libre del agua, determinar: a) a qué profundidad $h$ deberá realizarse el orificio para obtener el máximo alcance horizontal posible; b) cuál es el valor de dicho alcance máximo $x_M$ en función de $H$.`,
    initialData: [
      {
        label: 'Altura del nivel de agua',
        symbol: 'H',
        value: 'H',
        unit: '\\text{m}',
        colorKey: 'distance',
        whyThisData: 'Parámetro geométrico del depósito en función del cual se expresan $h$ y $x_M$.',
        mentionInStatement: 'H',
      },
      {
        label: 'Fórmula de alcance',
        symbol: 'x(h)',
        value: '2\\sqrt{h(H - h)}',
        unit: '\\text{m}',
        colorKey: 'distance',
        whyThisData: 'Función continua en [0, H] cuyo máximo se obtiene derivando el radicando.',
        mentionInStatement: 'h',
      },
    ],
    simulation: {
      type: 'max-range-torricelli-jet',
      tankHeightM: 4.0,
      initialDepthRatio: 0.5,
      gravity: 10,
    },
    strategy: {
      phenomenon:
        'Optimización del alcance horizontal obtenido por Torricelli ($v_s = \\sqrt{2gh}$) y ecuaciones horarias de tiro horizontal ($x = 2\\sqrt{h(H-h)}$).',
      referenceSystem:
        'Profundidad $h \\in (0, H)$ medida hacia abajo desde la superficie libre del agua hasta el orificio; piso en $y = 0$.',
      roadmap:
        'Derivar $f(h) = h(H-h)$ e igualar a cero → hallar $h_{\\text{opt}} = H/2$ → sustituir en $x(h)$ para obtener $x_M = H$.',
    },
    glossary: [
      {
        symbol: 'h_{\\text{opt}}',
        name: 'Profundidad óptima del orificio',
        description: 'Ubicación exactamente en la mitad de la altura del líquido.',
        value: 'H / 2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x_M',
        name: 'Alcance horizontal máximo',
        description: 'Mayor distancia horizontal alcanzable por el chorro, igual a la altura del tanque.',
        value: 'H',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Profundidad h que Maximiza el Alcance',
        questionPrompt: 'Hallar la profundidad $h$ para lograr el alcance máximo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Maximización del Radicando f(h) = h(H - h)',
            explanation:
              'Combinando la velocidad de salida de Torricelli $v_s = \\sqrt{2gh}$ (pág. 17) con las ecuaciones horarias de MRU+MRUV (pág. 6) obtenemos $x(h) = 2\\sqrt{h(H - h)}$. Al ser creciente respecto de $f(h) = H h - h^2$, el máximo de $x$ ocurre donde se anula la derivada primera $f\'(h)$:',
            formulaKatex: '\\frac{d}{dh}\\left[h(H - h)\\right] = H - 2h = 0',
            resultKatex: 'h = \\frac{H}{2}',
            didacticNotes: [
              'Como $f\'\'(h) = -2 < 0$, el punto crítico $h = H/2$ corresponde estrictamente a un máximo global.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Valor del Alcance Máximo $x_M$',
        questionPrompt: 'Evaluar $x_M$ en $h = H/2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución en la Ecuación del Alcance',
            explanation:
              'Reemplazando $h = H/2$ en $x = 2\\sqrt{h(H - h)}$:',
            formulaKatex: 'x_M = 2\\sqrt{\\frac{H}{2}\\left(H - \\frac{H}{2}\\right)} = 2\\sqrt{\\frac{H^2}{4}}',
            resultKatex: 'x_M = H',
            keyTakeaway: 'El alcance horizontal máximo de un chorro por Torricelli ocurre a media altura $h = H/2$ y es exactamente igual a la altura $H$ de la columna de líquido.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Torricelli y Ecuaciones Horarias (MRU + MRUV)',
      formula: 'v_s = \\sqrt{2gh} \\quad ; \\quad x(t) = v_s t \\quad ; \\quad y(t) = (H - h) - \\frac{1}{2}g t^2',
      canonDoc: 'Canon Oficial UTN FRBA — Hidrostática e Hidrodinámica',
      canonPage: 'Unidad V — Teorema de Torricelli (p. 17) y Ecuaciones horarias (p. 6)',
    },
    examTraps: [
      {
        title: 'Suponer que el alcance máximo se logra en el fondo (h = H)',
        explanation:
          'En el fondo la velocidad de salida es máxima ($\\sqrt{2gH}$), pero la altura de caída es nula ($t_{\\text{vuelo}} = 0$), por lo que $x(H) = 0$.',
        mistakeType: 'Error Intuitivo de Extremos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra Física I UTN FRBA',
      role: 'U.D.B. Física — Ciencias Básicas',
      text: 'También pueden demostrar el máximo completando cuadrados sin derivar: $h(H - h) = \\frac{H^2}{4} - \\left(h - \\frac{H}{2}\\right)^2$, que alcanza su máximo $\\frac{H^2}{4}$ únicamente cuando $h = \\frac{H}{2}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-fl-14',
        author: 'Agustín R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Este resultado $x_M = H$ depende del valor de la gravedad $g$ o de la densidad del líquido?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'No depende ni de $g$ ni de $\\delta$: tanto la rapidez de salida como la caída libre están gobernadas por $g$, que se cancela en el producto $v_s t$.',
            votes: 26,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $h = H/2$ ; b) $x_M = H$',
      katex: 'a)\\; h = \\frac{H}{2} \\quad ; \\quad b)\\; x_M = H',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
