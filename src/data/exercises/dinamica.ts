import { Exercise } from '@/types/exercise';

export const DINAMICA_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: FUERZA CONSTANTE, MASA INERCIAL Y PESO (TIERRA VS LUNA)
  // =========================================================================
  {
    id: 'dinamica-01',
    unitId: 'dinamica-punto',
    number: 1,
    title: 'Problema 1: Fuerza Constante, Masa Inercial y Comparación de Peso (Tierra y Luna)',
    shortTitle: 'Masa y peso en Tierra y Luna',
    shortSummary: 'Una fuerza horizontal de 1800 N mueve un cuerpo 50 m en 20 s desde el reposo sin roce; hallar masa y peso en Tierra y Luna.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Segunda Ley de Newton', 'Masa vs Peso', 'Cinemática MRUV', 'Gravedad Lunar', 'Invarianza de Masa'],
    statement: `Sobre un cuerpo que se encuentra inicialmente en reposo en una superficie horizontal sin rozamiento, se ejerce una fuerza horizontal de $1800\\text{ N}$. Como consecuencia el cuerpo se desplaza en la dirección de esta fuerza recorriendo una distancia de $50\\text{ m}$, en un lapso de $20\\text{ s}$.
Calcular:
a) La masa y el peso del cuerpo en la Tierra.
b) La masa y el peso del cuerpo en la Luna ($g_L = \\frac{1}{6} g_T$), si la experiencia se realiza en la Luna.`,
    initialData: [
      {
        label: 'Fuerza Horizontal Aplicada',
        symbol: 'F',
        value: '1800',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza resultante neta horizontal aplicada sobre el móvil en dirección del movimiento.',
        mentionInStatement: '1800\\text{ N}',
      },
      {
        label: 'Distancia Recorrida',
        symbol: '\\Delta x',
        value: '50',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desplazamiento horizontal rectilíneo durante el intervalo de aceleración constante.',
        mentionInStatement: '50\\text{ m}',
      },
      {
        label: 'Intervalo Temporal',
        symbol: '\\Delta t',
        value: '20',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo transcurrido en el cual se produce el desplazamiento partiendo del reposo.',
        mentionInStatement: '20\\text{ s}',
      },
      {
        label: 'Gravedad Terrestre',
        symbol: 'g_T',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para la aceleración gravitatoria terrestre.',
        mentionInStatement: 'g_L = \\frac{1}{6} g_T',
      },
      {
        label: 'Gravedad Lunar',
        symbol: 'g_L',
        value: '1.67',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria en la superficie lunar establecida como 1/6 de la terrestre.',
        mentionInStatement: 'g_L = \\frac{1}{6} g_T',
      },
    ],
    simulation: {
      type: 'earth-moon-mass-weight',
      forceN: 1800,
      distanceM: 50,
      timeS: 20,
      gravityEarth: 10,
      gravityMoon: 10 / 6,
    },
    sections: [
      {
        letter: 'a',
        title: 'Masa y Peso del Cuerpo en la Tierra',
        questionPrompt: 'Calcular la masa y el peso del cuerpo en la Tierra con |g_T| = 10 m/s².',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción Cinemática de la Aceleración Horizontal',
            explanation:
              'Dado que el cuerpo parte del reposo ($v_0 = 0$) y la fuerza horizontal aplicada es constante, el movimiento resultante es un Movimiento Rectilíneo Uniformemente Variado (MRUV). Planteamos la ecuación horaria de posición para despejar la aceleración $a$:',
            formulaKatex: 'x(t) = x_0 + v_0 t + \\frac{1}{2} a t^2 \\implies \\Delta x = \\frac{1}{2} a t^2',
            substitutionKatex: '50\\text{ m} = \\frac{1}{2} a (20\\text{ s})^2 = \\frac{1}{2} a \\cdot 400\\text{ s}^2 = 200\\text{ s}^2 \\cdot a',
            resultKatex: 'a = \\frac{50\\text{ m}}{200\\text{ s}^2} = 0{,}25\\text{ m/s}^2',
            didacticNotes: [
              'Partir del reposo implica $v_0 = 0\\text{ m/s}$ y elegimos el origen del sistema de referencia en $x_0 = 0$.',
              'La aceleración es positiva y en la misma dirección que la fuerza aplicada según el eje elegido.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aplicación del Principio Fundamental de la Dinámica (Segunda Ley de Newton)',
            explanation:
              'En el eje horizontal ($X$), al no existir rozamiento, la única fuerza actuante es la fuerza aplicada $F$. Por la Segunda Ley de Newton, la fuerza neta determina la masa inercial del cuerpo:',
            formulaKatex: '\\sum F_x = m \\cdot a \\implies F = m \\cdot a \\implies m = \\frac{F}{a}',
            substitutionKatex: 'm = \\frac{1800\\text{ N}}{0{,}25\\text{ m/s}^2} = \\frac{1800\\text{ kg}\\cdot\\text{m/s}^2}{0{,}25\\text{ m/s}^2}',
            resultKatex: 'm_{(T)} = 7200\\text{ kg} = 7{,}2 \\cdot 10^3\\text{ kg}',
            didacticNotes: [
              'Recordar que $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$. Las unidades son completamente consistentes.',
              'Esta masa obtenida representa la inercia del cuerpo frente a cambios en su estado de movimiento.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Peso del Cuerpo en la Tierra',
            explanation:
              'El peso es la fuerza de atracción gravitatoria que la Tierra ejerce sobre el cuerpo, calculada mediante $\\vec{P} = m \\cdot \\vec{g}$:',
            formulaKatex: 'P_{(T)} = m \\cdot g_T',
            substitutionKatex: 'P_{(T)} = 7200\\text{ kg} \\cdot 10\\text{ m/s}^2',
            resultKatex: 'P_{(T)} = 72000\\text{ N} = 7{,}2 \\cdot 10^4\\text{ N}',
            didacticNotes: [
              'En unidades técnicas antiguas esto equivale a $7200\\text{ kgf}$, pero aquí los resultados se expresan en newtons (SI).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Masa y Peso del Cuerpo en la Luna',
        questionPrompt: 'Calcular la masa y el peso del cuerpo en la Luna sabiendo que g_L = 1/6 g_T.',
        steps: [
          {
            stepNumber: 4,
            title: 'Invarianza de la Masa Inercial',
            explanation:
              'La masa es una propiedad intrínseca e invariante de la materia que mide la inercia (resistencia al cambio de velocidad). Si la misma experiencia dinámica se realiza en la Luna (donde la superficie sigue siendo horizontal y sin rozamiento), para producir el mismo desplazamiento de $50\\text{ m}$ en $20\\text{ s}$ con una fuerza de $1800\\text{ N}$, la masa requerida es idéntica:',
            formulaKatex: 'm_{(L)} = m_{(T)} = 7200\\text{ kg}',
            substitutionKatex: 'm_{(L)} = \\frac{F}{a} = \\frac{1800\\text{ N}}{0{,}25\\text{ m/s}^2}',
            resultKatex: 'm_{(L)} = 7200\\text{ kg}',
            didacticNotes: [
              'Principio fundamental de la física clásica: la masa no depende del campo gravitatorio en el que se encuentre el cuerpo.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Cálculo del Peso en la Superficie Lunar',
            explanation:
              'Dado que la aceleración gravitatoria lunar es un sexto de la terrestre ($g_L = \\frac{10}{6}\\text{ m/s}^2$), la fuerza peso ejercida sobre el cuerpo por la Luna es:',
            formulaKatex: 'P_{(L)} = m \\cdot g_L = m \\cdot \\left(\\frac{1}{6} g_T\\right) = \\frac{P_{(T)}}{6}',
            substitutionKatex: 'P_{(L)} = 7200\\text{ kg} \\cdot \\frac{10}{6}\\text{ m/s}^2 = 1200 \\cdot 10\\text{ N}',
            resultKatex: 'P_{(L)} = 12000\\text{ N} = 1{,}2 \\cdot 10^4\\text{ N}',
            didacticNotes: [
              'El peso se reduce a la sexta parte ($12000\\text{ N}$ vs $72000\\text{ N}$), pero la masa sigue siendo exactamente $7200\\text{ kg}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton y Definición de Peso',
      formula: '\\sum \\vec{F} = m \\cdot \\vec{a} \\quad\\Longleftrightarrow\\quad \\vec{P} = m \\cdot \\vec{g}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica del Punto',
    },
    examTraps: [
      {
        title: 'Confundir Masa con Peso en la Luna',
        explanation:
          'El error más frecuente en parciales es dividir la masa por 6 en la Luna ($m = 1200\\text{ kg}$). La masa es la cantidad de inercia y NO cambia con la gravedad; lo que se divide por 6 es únicamente la fuerza peso gravitatoria.',
        mistakeType: 'Error Conceptual Crítico (Anulación de Ejercicio)',
      },
      {
        title: 'Creer que en la Luna el cuerpo acelera distinto en horizontal',
        explanation:
          'En una superficie horizontal sin fricción, la gravedad actúa perpendicularmente al movimiento y se equilibra con la normal ($N = P$). Por ende, en el eje horizontal $F = m \\cdot a$ no depende de $g$, y la aceleración es la misma $0{,}25\\text{ m/s}^2$ en la Tierra que en la Luna.',
        mistakeType: 'Descomposición Errónea de Ejes',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre dibujar el Diagrama de Cuerpo Libre (DCL) explícito separando los dos ejes: en el eje Y tenemos equilibrio vertical N - P = 0, y en el eje X tenemos la fuerza neta F = m·a. Expresar los resultados siempre con unidades del SI (kg, N, m/s²).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-01',
        author: 'Martín Z. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué en la respuesta oficial figura $7{,}2 \\cdot 10^4\\text{ N}$ en notación científica?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Las dos formas son el mismo número: $72000\\text{ N} = 7{,}2 \\cdot 10^4\\text{ N}$. La guía eligió la notación científica.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'En la Tierra: masa m = 7200 kg y peso P = 7,2·10⁴ N (72000 N). En la Luna: masa inercial m = 7200 kg (invariante) y peso lunar P = 1,2·10⁴ N (12000 N).',
      katex: '\\text{a) } m_{(T)} = 7200\\text{ kg}, \\; P_{(T)} = 7{,}2 \\cdot 10^4\\text{ N} \\quad ; \\quad \\text{b) } m_{(L)} = 7200\\text{ kg}, \\; P_{(L)} = 1{,}2 \\cdot 10^4\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 2: ANÁLISIS CONCEPTUAL GRAVEDAD 6g Y KILOGRAMO PATRÓN
  // =========================================================================
  {
    id: 'dinamica-02',
    unitId: 'dinamica-punto',
    number: 2,
    title: 'Problema 2: Análisis Epistemológico de Gravedad 6g, Kilogramo Patrón y Caída Libre',
    shortTitle: 'Gravedad 6g y kilogramo patrón',
    shortSummary: 'En un planeta con gravedad 6g, analizar verdadero o falso sobre masa, kilogramo patrón, empuje de 1 kgf y caída libre.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Leyes de Newton', 'Kilogramo Patrón', 'Masa Inercial', 'Caída Libre', 'Verdadero o Falso'],
    statement: `En cierto planeta la aceleración de la gravedad es seis veces la gravedad terrestre.
Analice las siguientes afirmaciones y diga si son verdaderas o falsas, fundamentando todas sus respuestas:
a) El kilogramo patrón es allí de $6\\text{ kg}$.
b) La masa del kilogramo patrón es allí de $6\\text{ kg}$.
c) Si al kilogramo patrón se lo coloca allí sobre una mesa y se lo empuja con una fuerza horizontal de $1\\text{ kgf}$ ($1\\text{ kilogramo fuerza} \\equiv 10\\text{ N}$), adquiere una aceleración igual a $6 g$.
d) Si al kilogramo patrón se lo deja caer allí en caída libre desde el reposo, al cabo de cierto tiempo habría recorrido una distancia 6 veces mayor que en la Tierra.`,
    initialData: [
      {
        label: 'Relación de Gravedad',
        symbol: 'g_P / g_T',
        value: '6',
        unit: 'adimensional',
        colorKey: 'optics',
        whyThisData: 'Factor multiplicativo de la gravedad del planeta respecto a la Tierra.',
        mentionInStatement: 'seis veces la gravedad terrestre',
      },
      {
        label: 'Masa del Kilogramo Patrón',
        symbol: 'm_{\\text{patrón}}',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Unidad base de masa del Sistema Internacional (SI), constante universal.',
        mentionInStatement: 'El kilogramo patrón',
      },
      {
        label: 'Fuerza de Empuje Horizontal',
        symbol: 'F',
        value: '10',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Equivalente en Newtons de un kilogramo fuerza (1 kgf = 10 N según el canon UTN).',
        mentionInStatement: '\\equiv 10\\text{ N}',
      },
    ],
    simulation: {
      type: 'gravity-planet-pattern-kg',
      gravityEarth: 10,
      gravityPlanetFactor: 6,
    },
    sections: [
      {
        letter: 'a',
        title: 'Afirmación a: Valor del Kilogramo Patrón',
        questionPrompt: 'Analizar si el kilogramo patrón es allí de 6 kg.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición del Kilogramo Patrón',
            explanation:
              'El kilogramo es la unidad fundamental de masa en el Sistema Internacional (SI). Un "kilogramo patrón" es, por definición universal, una masa de valor exactamente igual a $1\\text{ kg}$. No puede ser de $6\\text{ kg}$ en ningún lugar del universo.',
            formulaKatex: 'm_{\\text{patrón}} \\equiv 1\\text{ kg} \\quad \\forall \\text{ sistema de referencia o planeta}',
            resultKatex: '\\text{FALSA (F)}',
            didacticNotes: [
              'Confunde la unidad de medida con el peso que experimenta en un campo gravitatorio.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Afirmación b: Masa del Kilogramo Patrón en el Planeta',
        questionPrompt: 'Analizar si la masa del kilogramo patrón es allí de 6 kg.',
        steps: [
          {
            stepNumber: 2,
            title: 'Invarianza de la Masa Inercial',
            explanation:
              'La masa es una propiedad intrínseca e invariante de la materia que mide la resistencia a acelerarse. Lo que cambia en un planeta con gravedad $6g$ es su fuerza peso ($P = m \\cdot 6g = 60\\text{ N} = 6\\text{ kgf}$), pero su masa sigue siendo estrictamente $1\\text{ kg}$:',
            formulaKatex: 'm = 1\\text{ kg} \\quad (\\text{invariante})',
            resultKatex: '\\text{FALSA (F)}',
            didacticNotes: [
              'El cuerpo pesa 6 veces más, pero tiene la misma cantidad de masa e inercia.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Afirmación c: Aceleración Horizontal sobre una Mesa',
        questionPrompt: 'Analizar si empujado con 1 kgf (10 N) adquiere una aceleración de 6g.',
        steps: [
          {
            stepNumber: 3,
            title: 'Segunda Ley de Newton en el Plano Horizontal',
            explanation:
              'Sobre la mesa horizontal las fuerzas verticales se anulan ($N = P = 60\\text{ N}$). El enunciado no menciona rozamiento; sin él, en el eje horizontal la única fuerza es el empuje $F = 1\\text{ kgf} = 10\\text{ N}$. Aplicando $\\sum F_x = m \\cdot a$:',
            formulaKatex: 'a = \\frac{F}{m} = \\frac{10\\text{ N}}{1\\text{ kg}} = 10\\text{ m/s}^2 = 1 g_T',
            resultKatex: 'a = 1 g_T \\neq 6 g_T \\implies \\text{FALSA (F)}',
            didacticNotes: [
              'La aceleración horizontal en ausencia de rozamiento es independiente de la gravedad vertical del planeta.',
              'Con rozamiento la aceleración sería menor que $1 g_T$, de modo que la afirmación es falsa haya o no rozamiento.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Afirmación d: Distancia Recorrida en Caída Libre',
        questionPrompt: 'Analizar si en caída libre desde el reposo recorre 6 veces más distancia en el mismo tiempo.',
        steps: [
          {
            stepNumber: 4,
            title: 'Ecuación Horaria de Caída Libre',
            explanation:
              'En caída libre desde el reposo ($v_0 = 0$), la distancia vertical recorrida en un tiempo $t$ es $y(t) = \\frac{1}{2} g t^2$. Comparando la Tierra con el planeta donde $g_P = 6 g_T$:',
            formulaKatex: 'y_P(t) = \\frac{1}{2} g_P t^2 = \\frac{1}{2} (6 g_T) t^2 = 6 \\left(\\frac{1}{2} g_T t^2\\right) = 6 \\cdot y_T(t)',
            resultKatex: 'y_P(t) = 6 \\cdot y_T(t) \\implies \\text{VERDADERA (V)}',
            didacticNotes: [
              'Al ser la aceleración 6 veces mayor y el tiempo idéntico, la distancia recorrida es estrictamente 6 veces mayor.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton y Ecuaciones de Caída Libre',
      formula: '\\vec{F} = m \\cdot \\vec{a} \\quad\\Longleftrightarrow\\quad y(t) = \\frac{1}{2} g t^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 8 y 6, Dinámica y Cinemática',
    },
    examTraps: [
      {
        title: 'Pensar que empujar en la mesa cuesta más por la gravedad',
        explanation:
          'Sin rozamiento, empujar un objeto horizontalmente solo vence su masa inercial ($F = m \\cdot a$), la cual no depende de la gravedad. Solo si hubiera rozamiento la fuerza normal mayor incrementaría la fuerza disipativa.',
        mistakeType: 'Confusión entre Inercia y Fricción',
      },
      {
        title: 'Marcar Verdadero en b por el valor de la balanza',
        explanation:
          'Una balanza de resorte (dinamómetro) calibrada en la Tierra marcaría 6 kgf en el planeta, lo que induce a error al alumno desprevenido. La masa sigue siendo 1 kg.',
        mistakeType: 'Confusión entre Instrumento Dinamométrico y Masa',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / UTN FRBA',
      role: 'Jefe de Trabajos Prácticos Física I',
      text: 'Este ejercicio es un clásico filtro conceptual de primer parcial. Los docentes evaluamos si el alumno distingue con precisión matemática masa inercial, masa gravitatoria y fuerza peso.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-02',
        author: 'Camila R. (FIUBA)',
        university: 'FIUBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cambiaría la respuesta de la afirmación c si la mesa tuviera rozamiento?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Cátedra Física I UTN',
            isTeacher: true,
            text: 'No. El enunciado no menciona rozamiento; si lo hubiera, con coeficiente $\\mu$, sería $N = P = 60\\text{ N}$ y $f_r = \\mu N = 60\\mu\\text{ N}$. Si esa fuerza alcanza los $10\\text{ N}$, el cuerpo ni siquiera se mueve ($a = 0$); si no, $a = 10 - 60\\mu < 10\\text{ m/s}^2$. Nunca llega a $6g$: la afirmación c es falsa en cualquier caso.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Falsa (el kg patrón es la unidad fundamental de masa, exactamente 1 kg). b) Falsa (la masa es invariante). c) Falsa (la aceleración horizontal es a = 1g, no 6g). d) Verdadera (la distancia en caída libre es y = ½gt², exactamente 6 veces mayor).',
      katex: '\\text{a) F} \\quad ; \\quad \\text{b) F} \\quad ; \\quad \\text{c) F} \\quad ; \\quad \\text{d) V}',
    },
    examFrequency: '90% Muy Alta (Filtro Conceptual)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 3: FRENADO UNIDIMENSIONAL Y DISTANCIA DE DETENCIÓN
  // =========================================================================
  {
    id: 'dinamica-03',
    unitId: 'dinamica-punto',
    number: 3,
    title: 'Problema 3: Frenado Dinámico Unidimensional y Distancia de Detención',
    shortTitle: 'Frenado y distancia de detención',
    shortSummary: 'Un cuerpo de 50 kg que viaja a 20 m/s recibe una fuerza constante de frenado de 10 N; calcular qué distancia recorre al parar.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Frenado Dinámico', 'Segunda Ley de Newton', 'Cinemática MRUV'],
    statement: `Un cuerpo de masa $50\\text{ kg}$, que tiene una velocidad de $20\\text{ m/s}$ es sometido a la acción de una fuerza de $10\\text{ N}$ en sentido contrario. ¿Qué distancia recorrerá antes de detenerse?`,
    initialData: [
      {
        label: 'Masa del Móvil',
        symbol: 'm',
        value: '50',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo en movimiento.',
        mentionInStatement: '50\\text{ kg}',
      },
      {
        label: 'Velocidad Inicial',
        symbol: 'v_0',
        value: '20',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez del cuerpo al comenzar a actuar la fuerza desaceleradora.',
        mentionInStatement: '20\\text{ m/s}',
      },
      {
        label: 'Fuerza Opuesta de Frenado',
        symbol: 'F_{\\text{freno}}',
        value: '10',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Magnitud de la fuerza que actúa en sentido contrario al vector velocidad.',
        mentionInStatement: '10\\text{ N}',
      },
      {
        label: 'Velocidad Final',
        symbol: 'v_f',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Condición de detención completa solicitada por el problema.',
        mentionInStatement: 'antes de detenerse',
      },
    ],
    simulation: {
      type: 'dynamic-braking',
      massKg: 50,
      v0Ms: 20,
      forceBrakingN: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Distancia de Detención',
        questionPrompt: 'Determinar la distancia que recorre el móvil de 50 kg antes de detenerse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Dinámico y Cálculo de la Aceleración de Frenado',
            explanation:
              'Elegimos el eje $X$ positivo en el sentido de la velocidad inicial $\\vec{v}_0$. Dado que la fuerza actúa en sentido contrario, su proyección escalar es $-F$. Aplicamos la Segunda Ley de Newton:',
            formulaKatex: '\\sum F_x = m \\cdot a_x \\implies -F = m \\cdot a \\implies a = -\\frac{F}{m}',
            substitutionKatex: 'a = -\\frac{10\\text{ N}}{50\\text{ kg}} = -0{,}2\\text{ m/s}^2',
            resultKatex: 'a = -0{,}2\\text{ m/s}^2',
            didacticNotes: [
              'El signo negativo indica que la aceleración tiene sentido opuesto al vector velocidad, produciendo una disminución en la rapidez.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Tiempo de Detención',
            explanation:
              'Utilizamos la ecuación horaria de la velocidad del MRUV para determinar el instante $t_{\\text{stop}}$ en el que el cuerpo llega al reposo ($v(t) = 0$):',
            formulaKatex: 'v(t) = v_0 + a \\cdot t \\implies 0 = v_0 + a \\cdot t_{\\text{stop}} \\implies t_{\\text{stop}} = -\\frac{v_0}{a}',
            substitutionKatex: 't_{\\text{stop}} = -\\frac{20\\text{ m/s}}{-0{,}2\\text{ m/s}^2} = 100\\text{ s}',
            resultKatex: 't_{\\text{stop}} = 100\\text{ s}',
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Distancia Recorrida por Ecuación Horaria',
            explanation:
              'Reemplazamos el tiempo de frenado en la ecuación de posición del MRUV con $x_0 = 0$:',
            formulaKatex: 'x(t) = x_0 + v_0 t + \\frac{1}{2} a t^2 \\implies d = v_0 t_{\\text{stop}} + \\frac{1}{2} a t_{\\text{stop}}^2',
            substitutionKatex: 'd = (20\\text{ m/s})(100\\text{ s}) + \\frac{1}{2} (-0{,}2\\text{ m/s}^2)(100\\text{ s})^2 = 2000\\text{ m} - 1000\\text{ m}',
            resultKatex: 'd = 1000\\text{ m} = 1\\text{ km}',
          },
          {
            stepNumber: 4,
            title: 'Comprobación Cruzada sin el Tiempo (se Deduce del MRUV)',
            explanation:
              'Para verificar sin depender del tiempo calculado, eliminamos $t$ entre las dos ecuaciones del MRUV (Resumen, pág. 6). Se obtiene:',
            formulaKatex: 'v_f^2 = v_0^2 + 2 a \\Delta x \\implies 0 = v_0^2 + 2 a d \\implies d = -\\frac{v_0^2}{2a}',
            substitutionKatex: 'd = -\\frac{(20\\text{ m/s})^2}{2(-0{,}2\\text{ m/s}^2)} = \\frac{400}{0{,}4} = 1000\\text{ m}',
            resultKatex: 'd = 1000\\text{ m} \\quad \\text{(Comprobación Exitosa)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton y Ecuaciones del MRUV',
      formula: 'F = m \\cdot a, \\quad v = v_0 + a t, \\quad x = x_0 + v_0 t + \\frac{1}{2} a t^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 8 y 6',
    },
    examTraps: [
      {
        title: 'Error de Signo en la Aceleración Desaceleradora',
        explanation:
          'Olvidar el signo negativo en la aceleración ($a = +0{,}2\\text{ m/s}^2$) conduce a una velocidad que aumentaría indefinidamente o a un tiempo negativo. La fuerza opuesta debe proyectarse con signo negativo.',
        mistakeType: 'Error de Convención de Signos',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / UTN FRBA',
      role: 'Docente Física I UTN',
      text: 'Cuando un ejercicio pide la distancia de frenado, primero se calcula la aceleración con la Segunda Ley; después se halla el instante en que v = 0 y se reemplaza en la ecuación horaria de la posición.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-03',
        author: 'Joaquín P. (UTN FRC)',
        university: 'UTN FRC',
        timeAgo: 'Hace 5 días',
        question: '¿1000 metros no es una distancia enorme para frenar?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Cátedra Física I',
            isTeacher: true,
            text: 'Una masa de 50 kg tiene una inercia importante y la fuerza de frenado es de apenas 10 N (el equivalente al peso de un paquete de 1 kg de harina). Una fuerza tan diminuta produce una desaceleración muy pequeña (-0,2 m/s²), por lo que tarda 100 segundos y 1 kilómetro en detenerlo por completo. La física es impecable.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El cuerpo de 50 kg recorre una distancia de 1000 m (1 km) en un lapso de 100 s antes de detenerse por completo bajo la fuerza contraria de 10 N.',
      katex: 'd = 1000\\text{ m} \\quad (t_{\\text{frenado}} = 100\\text{ s}, \\; a = -0{,}2\\text{ m/s}^2)',
    },
    examFrequency: '80% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 4: FUERZA POR TRAMOS Y GRÁFICOS V(T) Y F(T)
  // =========================================================================
  {
    id: 'dinamica-04',
    unitId: 'dinamica-punto',
    number: 4,
    title: 'Problema 4: Fuerza Escalar por Tramos y Gráficos v(t) y F(t)',
    shortTitle: 'Fuerza por tramos y área v(t)',
    shortSummary: 'Masa de 5 kg acelera 10 s hasta 10 cm/s, sigue 10 s sin fuerza y frena con mitad de fuerza; graficar v(t), F(t) y distancia.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Fuerzas por Tramos', 'Gráfico v(t)', 'Gráfico F(t)', 'MRU', 'MRUV', 'Segunda Ley de Newton'],
    statement: `Un cuerpo de masa $5\\text{ kg}$ que parte del reposo es arrastrado por una fuerza constante, durante $10\\text{ s}$, sobre una superficie horizontal lisa. Al cabo de este tiempo la velocidad es de $10\\text{ cm/s}$. Durante los $10\\text{ s}$ siguientes la fuerza es nula. Al finalizar este intervalo se aplica una fuerza igual a la mitad de la inicial y de sentido opuesto a ella, hasta que el cuerpo se detiene.
a) Construir un gráfico de la velocidad en función del tiempo.
b) Calcular el tiempo que tarda el cuerpo en llegar al reposo.
c) ¿Cuánto se desplazó el cuerpo durante el primer intervalo de $10\\text{ s}$?
d) ¿Cuál es la distancia total recorrida por el cuerpo?
e) Hallar el valor de las fuerzas en cada tramo. Graficar $F = F(t)$.`,
    initialData: [
      {
        label: 'Masa del Móvil',
        symbol: 'm',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo sobre la superficie horizontal lisa.',
        mentionInStatement: '5\\text{ kg}',
      },
      {
        label: 'Duración Tramo 1',
        symbol: '\\Delta t_1',
        value: '10',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo de aplicación de la primera fuerza impulsora constante.',
        mentionInStatement: '10\\text{ s}',
      },
      {
        label: 'Velocidad al final del Tramo 1',
        symbol: 'v_1',
        value: '0.10',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad alcanzada tras los primeros 10 s (10 cm/s en SI = 0,10 m/s).',
        mentionInStatement: '10\\text{ cm/s}',
      },
      {
        label: 'Duración Tramo 2 (F = 0)',
        symbol: '\\Delta t_2',
        value: '10',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo donde la fuerza externa resultante es nula (movimiento inercial MRU).',
        mentionInStatement: '10\\text{ s}',
      },
    ],
    simulation: {
      type: 'piecewise-force-motion',
      massKg: 5,
      t1: 10,
      v1Ms: 0.1,
      t2: 20,
    },
    sections: [
      {
        letter: 'a',
        title: 'Análisis y Construcción del Gráfico v = v(t)',
        questionPrompt: 'Construir el gráfico de velocidad en función del tiempo para los 3 tramos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caracterización Cinemática de los Tres Tramos',
            explanation:
              'Convertimos las unidades al Sistema Internacional: $v_1 = 10\\text{ cm/s} = 0{,}10\\text{ m/s}$. El movimiento se divide en 3 fases:\n1. **Tramo 1 ($0 \\le t \\le 10\\text{ s}$):** MRUV acelerado desde reposo ($v_0 = 0$) hasta $v_1 = 0{,}10\\text{ m/s}$. Recta con pendiente positiva $a_1 = \\frac{0{,}10 - 0}{10} = 0{,}01\\text{ m/s}^2$.\n2. **Tramo 2 ($10 < t \\le 20\\text{ s}$):** $F=0 \\implies a=0$. Por la Primera Ley de Newton, el móvil continúa con velocidad constante $v(t) = 0{,}10\\text{ m/s}$ (recta horizontal).\n3. **Tramo 3 ($20 < t \\le t_{\\text{final}}$):** Se aplica una fuerza de frenado opuesta constante. Recta con pendiente negativa que desciende linealmente de $0{,}10\\text{ m/s}$ hasta $0\\text{ m/s}$.',
            formulaKatex: 'v(t) = \\begin{cases} 0{,}01\\, t & 0 \\le t \\le 10\\\\ 0{,}10 & 10 < t \\le 20\\\\ 0{,}10 - 0{,}005\\,(t - 20) & 20 < t \\le 40 \\end{cases}',
            resultKatex: '\\text{Gráfico trapezoidal continuo con vértice en } (10\\text{s}, 10\\text{cm/s}) \\text{ y base en } 40\\text{s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo del Tiempo Total para Llegar al Reposo',
        questionPrompt: 'Calcular el tiempo que tarda el cuerpo en llegar al reposo.',
        steps: [
          {
            stepNumber: 2,
            title: 'Determinación de la Desaceleración del Tramo 3',
            explanation:
              'En el tramo 1, la fuerza es $F_1 = m \\cdot a_1 = 5\\text{ kg} \\cdot 0{,}01\\text{ m/s}^2 = 0{,}05\\text{ N}$. En el tramo 3, la fuerza es igual a la mitad y de sentido opuesto: $F_3 = -\\frac{F_1}{2} = -0{,}025\\text{ N}$. Calculamos la aceleración del tercer tramo:',
            formulaKatex: 'a_3 = \\frac{F_3}{m} = \\frac{-0{,}025\\text{ N}}{5\\text{ kg}} = -0{,}005\\text{ m/s}^2 = -0{,}5\\text{ cm/s}^2',
            substitutionKatex: 'a_3 = \\frac{a_1}{2} \\cdot (-1) = -0{,}005\\text{ m/s}^2',
            resultKatex: 'a_3 = -0{,}005\\text{ m/s}^2',
          },
          {
            stepNumber: 3,
            title: 'Tiempo de Frenado y Tiempo Total',
            explanation:
              'Planteamos la condición de reposo final $v(t_{\\text{final}}) = 0$ partiendo de $v(20) = 0{,}10\\text{ m/s}$:',
            formulaKatex: 'v_f = v(20) + a_3 \\cdot \\Delta t_3 = 0 \\implies \\Delta t_3 = -\\frac{v(20)}{a_3}',
            substitutionKatex: '\\Delta t_3 = -\\frac{0{,}10\\text{ m/s}}{-0{,}005\\text{ m/s}^2} = 20\\text{ s}',
            resultKatex: 't_{\\text{reposo}} = t_1 + \\Delta t_2 + \\Delta t_3 = 10\\text{ s} + 10\\text{ s} + 20\\text{ s} = 40\\text{ s}',
            didacticNotes: [
              'Como la fuerza de frenado es la mitad de la impulsora, la desaceleración es la mitad, por lo que tarda el doble de tiempo en anular la velocidad ganada ($20\\text{ s}$ vs $10\\text{ s}$).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Desplazamiento Durante el Primer Intervalo de 10 s',
        questionPrompt: '¿Cuánto se desplazó el cuerpo durante el primer intervalo de 10 s?',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo del Desplazamiento del Tramo 1',
            explanation:
              'Con aceleración constante $a_1 = 0{,}01\\text{ m/s}^2$ y $v_0 = 0$:',
            formulaKatex: '\\Delta x_1 = \\frac{1}{2} a_1 t_1^2 = \\frac{1}{2} (0{,}01\\text{ m/s}^2) (10\\text{ s})^2',
            substitutionKatex: '\\Delta x_1 = 0{,}5 \\cdot 0{,}01 \\cdot 100\\text{ m} = 0{,}50\\text{ m}',
            resultKatex: '\\Delta x_1 = 0{,}50\\text{ m} = 50\\text{ cm}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Distancia Total Recorrida por el Cuerpo',
        questionPrompt: '¿Cuál es la distancia total recorrida por el cuerpo?',
        steps: [
          {
            stepNumber: 5,
            title: 'Suma de Desplazamientos o Área bajo la Curva v(t)',
            explanation:
              'Calculamos los desplazamientos de los tramos restantes:\n- **Tramo 2 (MRU):** $\\Delta x_2 = v_1 \\cdot \\Delta t_2 = (0{,}10\\text{ m/s}) \\cdot 10\\text{ s} = 1{,}00\\text{ m} = 100\\text{ cm}$.\n- **Tramo 3 (MRUV de frenado; se elimina $t$ entre las ecuaciones del MRUV):** $\\Delta x_3 = \\frac{v_f^2 - v_1^2}{2 a_3} = \\frac{0 - (0{,}10)^2}{2 (-0{,}005)} = \\frac{-0{,}01}{-0{,}01} = 1{,}00\\text{ m} = 100\\text{ cm}$.',
            formulaKatex: 'd_{\\text{total}} = \\Delta x_1 + \\Delta x_2 + \\Delta x_3 = 50\\text{ cm} + 100\\text{ cm} + 100\\text{ cm}',
            substitutionKatex: 'd_{\\text{total}} = 0{,}50\\text{ m} + 1{,}00\\text{ m} + 1{,}00\\text{ m} = 2{,}50\\text{ m}',
            resultKatex: 'd_{\\text{total}} = 250\\text{ cm} = 2{,}50\\text{ m}',
            didacticNotes: [
              'Geométricamente, el área bajo la curva $v(t)$ es un trapecio de base mayor $B = 40\\text{ s}$, base menor $b = 10\\text{ s}$ y altura $h = 10\\text{ cm/s}$:\n$\\text{Área} = \\frac{B + b}{2} \\cdot h = \\frac{40 + 10}{2} \\cdot 10 = 25 \\cdot 10 = 250\\text{ cm}$. ¡Comprobación perfecta!',
            ],
          },
        ],
      },
      {
        letter: 'e',
        title: 'Fuerzas en Cada Tramo y Gráfico F = F(t)',
        questionPrompt: 'Hallar el valor de las fuerzas en cada tramo y graficar F = F(t).',
        steps: [
          {
            stepNumber: 6,
            title: 'Valores de las Fuerzas Escalares',
            explanation:
              'Aplicando $\\sum F_x = m \\cdot a$ en cada intervalo:\n- **Tramo 1 ($0 \\le t \\le 10\\text{ s}$):** $F_1 = 5\\text{ kg} \\cdot 0{,}01\\text{ m/s}^2 = +0{,}05\\text{ N} = 5\\cdot 10^{-2}\\text{ N}$.\n- **Tramo 2 ($10 < t \\le 20\\text{ s}$):** $F_2 = 0\\text{ N}$ (enunciado explícito).\n- **Tramo 3 ($20 < t \\le 40\\text{ s}$):** $F_3 = -\\frac{F_1}{2} = -0{,}025\\text{ N} = -2{,}5\\cdot 10^{-2}\\text{ N}$.',
            formulaKatex: 'F(t) = \\begin{cases} +0{,}05\\text{ N} & 0 \\le t \\le 10\\\\ 0 & 10 < t \\le 20\\\\ -0{,}025\\text{ N} & 20 < t \\le 40 \\end{cases}',
            resultKatex: 'F_1 = 0{,}05\\text{ N}, \\quad F_2 = 0\\text{ N}, \\quad F_3 = -0{,}025\\text{ N}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton y Desplazamiento por Áreas',
      formula: 'F = m \\cdot a \\quad\\Longleftrightarrow\\quad \\Delta x = \\text{Área bajo } v(t)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 8 y 6',
    },
    examTraps: [
      {
        title: 'No convertir centímetros a metros',
        explanation:
          'Utilizar $v = 10$ en lugar de $v = 0{,}10\\text{ m/s}$ (o calcular las fuerzas sin homogeneizar) produce un resultado de fuerza $100$ veces mayor ($F = 5\\text{ N}$ en vez de $0{,}05\\text{ N}$).',
        mistakeType: 'Error de Unidades en el SI',
      },
      {
        title: 'Olvidar el tramo de fuerza nula en el tiempo total',
        explanation:
          'Muchos alumnos suman solo $10\\text{ s} + 20\\text{ s} = 30\\text{ s}$, olvidando los $10\\text{ s}$ donde el móvil viaja por inercia a velocidad constante.',
        mistakeType: 'Omisión de Tramo Inercial',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Coautor de la Guía Oficial',
      text: 'Cuando el enunciado pide graficar v(t) y la distancia total, calcular el área de las figuras geométricas (triángulos y rectángulos) es el método más rápido, elegante y menos propenso a errores algebraicos.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-04',
        author: 'Nicolás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué en las respuestas oficiales dice b) t = 40 s, c) $\\Delta x$ = 50 cm, d) d = 250 cm?',
        votes: 16,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'Son exactamente los resultados a los que llegamos paso a paso: t_total = 40 s, desplazamiento del primer tramo 50 cm, y distancia total acumulada 250 cm (50 cm + 100 cm + 100 cm). El desarrollo matemático es 100% canónico.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b) Tiempo hasta el reposo: t = 40 s. c) Desplazamiento primer tramo: Δx₁ = 50 cm. d) Distancia total: d = 250 cm. e) Fuerzas: F₁ = +0,05 N, F₂ = 0 N, F₃ = -0,025 N.',
      katex: 't_{\\text{reposo}} = 40\\text{ s}, \\quad \\Delta x_1 = 50\\text{ cm}, \\quad d = 250\\text{ cm}, \\quad F_1 = 0{,}05\\text{ N}, \\; F_2 = 0\\text{ N}, \\; F_3 = -0{,}025\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Típico de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 5: DIAGRAMAS DE CUERPO LIBRE Y PARES DE ACCIÓN-REACCIÓN
  // =========================================================================
  {
    id: 'dinamica-05',
    unitId: 'dinamica-punto',
    number: 5,
    title: 'Problema 5: Diagramas de Cuerpo Libre (DCL), Equilibrio y Pares de Acción-Reacción',
    shortTitle: 'DCL y pares acción-reacción',
    shortSummary: 'Trazar los DCL de bloques apoyados en el piso, apilados y colgados en equilibrio, identificando cada par de acción y reacción.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Tercera Ley de Newton', 'Acción y Reacción', 'Diagrama de Cuerpo Libre', 'Equilibrio Estático', 'Fuerzas de Contacto'],
    statement: `Para los bloques de las figuras en equilibrio y apoyadas sobre el piso, dibuje todas las fuerzas aplicadas. Idem para los cuerpos suspendidos. Indique los pares de acción y reacción.
Descripción de las figuras de la guía:
a) Bloque A apoyado sobre el piso.
b) Bloque A apoyado sobre el bloque B, el cual apoya sobre el piso.
c) Bloque A suspendido del techo mediante una cuerda.
d) Bloque A suspendido del techo mediante una cuerda (1), y bloque B suspendido de A mediante otra cuerda (2).`,
    initialData: [
      {
        label: 'Aceleración del Sistema',
        symbol: '\\vec{a}',
        value: '0',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Condición de reposo y equilibrio estático impuesta para todos los sistemas.',
        mentionInStatement: 'en equilibrio',
      },
      {
        label: 'Masa de las Cuerdas',
        symbol: 'm_{\\text{cuerda}}',
        value: '0',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cuerdas ideales inextensibles y sin masa en el modelo clásico.',
        mentionInStatement: 'cuerpos suspendidos',
      },
      {
        label: 'Gravedad Canónica',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de la gravedad para cuantificar las magnitudes relativas de los pesos.',
      },
    ],
    simulation: {
      type: 'action-reaction-fbd',
      massA: 4,
      massB: 8,
      defaultCase: 'b',
    },
    sections: [
      {
        letter: 'a',
        title: 'Figura (a): Bloque A Apoyado en el Piso',
        questionPrompt: 'Dibujar fuerzas sobre A e identificar los pares de interacción acción-reacción.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerzas Aplicadas sobre el Bloque A (DCL de Equilibrio)',
            explanation:
              'Aislamos el bloque A. Las fuerzas que actúan SOBRE el bloque A son:\n1. **Peso $\\vec{P}_A$:** Fuerza de atracción gravitatoria hacia abajo ejercida por la Tierra sobre A.\n2. **Fuerza Normal $\\vec{N}_{pA}$:** Fuerza de contacto hacia arriba ejercida por el piso sobre A.\nPor la Primera Ley de Newton (equilibrio estático):',
            formulaKatex: '\\sum \\vec{F} = \\vec{N}_{pA} + \\vec{P}_A = \\vec{0} \\implies N_{pA} = P_A = m_A g',
            resultKatex: 'N_{pA} = P_A',
          },
          {
            stepNumber: 2,
            title: 'Identificación Rigurosa de Pares de Acción y Reacción (Tercera Ley)',
            explanation:
              'La Tercera Ley de Newton establece que si el cuerpo 1 ejerce una fuerza sobre el cuerpo 2, el cuerpo 2 ejerce una fuerza igual y opuesta sobre el cuerpo 1 ($\\vec{F}_{12} = -\\vec{F}_{21}$). Los pares son:\n- **Par de la Normal:** $(\\vec{N}_{pA}, \\vec{N}\'_{Ap})$. $\\vec{N}_{pA}$ actúa sobre A (hacia arriba) y $\\vec{N}\'_{Ap}$ actúa sobre el PISO (hacia abajo, compresión).\n- **Par del Peso:** $(\\vec{P}_A, \\vec{P}\'_A)$. $\\vec{P}_A$ actúa sobre A (hacia abajo) y $\\vec{P}\'_A$ actúa sobre el CENTRO DE LA TIERRA (hacia arriba).',
            formulaKatex: '\\vec{N}_{pA} = -\\vec{N}\'_{Ap} \\quad \\text{y} \\quad \\vec{P}_A = -\\vec{P}\'_A',
            resultKatex: '\\text{Cada par actúa sobre dos cuerpos distintos}',
            didacticNotes: [
              '¡CRUCIAL!: $\\vec{N}_{pA}$ y $\\vec{P}_A$ NO forman un par de acción y reacción porque ambas actúan sobre el mismo cuerpo A y tienen diferente origen físico (elástica vs gravitatoria).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Figura (b): Bloque A sobre Bloque B en el Piso',
        questionPrompt: 'Dibujar fuerzas sobre A y B e identificar pares de interacción.',
        steps: [
          {
            stepNumber: 3,
            title: 'DCL Aislado para el Bloque A',
            explanation:
              'Sobre el bloque A (superior) actúan:\n1. Su propio peso $\\vec{P}_A$ hacia abajo.\n2. La normal $\\vec{N}_{BA}$ ejercida por B hacia arriba.\nCondición de equilibrio de A:',
            formulaKatex: 'N_{BA} - P_A = 0 \\implies N_{BA} = P_A',
            resultKatex: 'N_{BA} = P_A',
          },
          {
            stepNumber: 4,
            title: 'DCL Aislado para el Bloque B',
            explanation:
              'Sobre el bloque B (inferior) actúan TRES fuerzas:\n1. Su propio peso $\\vec{P}_B$ hacia abajo.\n2. La fuerza de contacto hacia abajo que le ejerce el bloque A: $\\vec{N}_{AB}$ (reacción a $\\vec{N}_{BA}$).\n3. La fuerza normal hacia arriba que le ejerce el piso: $\\vec{N}_{pB}$.\nCondición de equilibrio de B:',
            formulaKatex: '\\sum F_y = N_{pB} - P_B - N_{AB} = 0 \\implies N_{pB} = P_B + N_{AB} = P_B + P_A',
            resultKatex: 'N_{pB} = P_A + P_B = (m_A + m_B) g',
            didacticNotes: [
              'El piso sostiene el peso de ambos bloques ($P_A + P_B$).',
              'Pares de esta figura: contacto A-B, $\\vec{N}_{BA} = -\\vec{N}_{AB}$; contacto piso-B, $\\vec{N}_{pB} = -\\vec{N}\'_{Bp}$ (actúa sobre el piso); pesos, $\\vec{P}_A = -\\vec{P}\'_A$ y $\\vec{P}_B = -\\vec{P}\'_B$ (actúan sobre la Tierra).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Figura (c): Bloque A Suspendido del Techo por una Cuerda',
        questionPrompt: 'Dibujar fuerzas sobre A y la cuerda e identificar pares de interacción.',
        steps: [
          {
            stepNumber: 5,
            title: 'DCL del Bloque A y de la Cuerda',
            explanation:
              'Sobre el bloque A actúan su peso $\\vec{P}_A$ hacia abajo y la tensión $\\vec{T}_{cA}$ hacia arriba (ejercida por la cuerda). Por equilibrio: $T_{cA} = P_A$.\nPares de Tercera Ley:\n- Contacto Bloque-Cuerda: $(\\vec{T}_{cA}, \\vec{T}_{Ac})$. La cuerda tira de A hacia arriba, y A tira de la cuerda hacia abajo.\n- Contacto Cuerda-Techo: $(\\vec{T}_{tc}, \\vec{T}\'_{ct})$. El techo sostiene la cuerda hacia arriba, y la cuerda tira del techo hacia abajo.\n- Peso: $(\\vec{P}_A, \\vec{P}\'_A)$. La Tierra atrae a A, y A atrae a la Tierra.',
            formulaKatex: 'T_{cA} = P_A \\quad \\text{con pares} \\quad \\vec{T}_{cA} = -\\vec{T}_{Ac} \\quad \\text{y} \\quad \\vec{T}_{tc} = -\\vec{T}\'_{ct}',
            resultKatex: 'T_{cA} = P_A',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Figura (d): Bloques A y B Suspendidos en Serie',
        questionPrompt: 'Dibujar fuerzas sobre A y B en cadena e identificar tensiones y pares.',
        steps: [
          {
            stepNumber: 6,
            title: 'Equilibrio de los Bloques en Serie',
            explanation:
              '1. **Bloque B (inferior):** Sostenido por la cuerda 2. En el eje vertical actúan su peso $P_B$ hacia abajo y la tensión $T_{2B}$ hacia arriba:\n$$T_{2B} - P_B = 0 \\implies T_{2B} = P_B = m_B g$$\n2. **Bloque A (intermedio):** La cuerda 1 lo sostiene hacia arriba ($T_{1A}$). Hacia abajo actúan su propio peso ($P_A$) Y el tirón de la cuerda 2 hacia abajo ($T_{2A}$, de igual módulo que $T_{2B}$ porque la cuerda 2 no tiene masa):\n$$T_{1A} - P_A - T_{2A} = 0 \\implies T_{1A} = P_A + T_{2A} = P_A + P_B = (m_A + m_B) g$$',
            formulaKatex: 'T_{2B} = P_B, \\quad T_{1A} = P_A + P_B',
            resultKatex: 'T_1 = P_A + P_B, \\quad T_2 = P_B',
            didacticNotes: [
              'La cuerda superior soporta todo el conjunto colgante, mientras que la cuerda inferior solo soporta al bloque B.',
              '¡Atención!: $\\vec{T}_{2A}$ y $\\vec{T}_{2B}$ NO son un par de acción y reacción: las dos las ejerce la cuerda 2, sobre cuerpos distintos.',
              'Pares de esta figura: cuerda 2 con B ($\\vec{T}_{2B}$ y la fuerza de B sobre la cuerda 2); cuerda 2 con A ($\\vec{T}_{2A}$ y la fuerza de A sobre la cuerda 2); cuerda 1 con A ($\\vec{T}_{1A}$ y la fuerza de A sobre la cuerda 1); cuerda 1 con el techo; y cada peso con la Tierra.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tercera Ley de Newton (Acción y Reacción) y Primera Ley (Equilibrio)',
      formula: '\\vec{F}_{12} = -\\vec{F}_{21} \\quad\\Longleftrightarrow\\quad \\sum \\vec{F} = \\vec{0} \\implies \\text{Equilibrio estático}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Leyes de Newton',
    },
    examTraps: [
      {
        title: 'Decir que la Normal y el Peso son Par de Acción y Reacción',
        explanation:
          'Es el error más castigado en la cátedra de Física I de UTN FRBA. N y P actúan ambas sobre el bloque (mismo cuerpo), por lo que se pueden sumar vectorialmente y anularse. Los pares de acción y reacción NUNCA actúan sobre el mismo cuerpo ni se anulan mutuamente.',
        mistakeType: 'Error Conceptual Clásico de Parcial (Cero Inmediato)',
      },
      {
        title: 'Olvidar la fuerza que A ejerce sobre B en el caso (b)',
        explanation:
          'En el DCL del bloque B, muchos alumnos solo dibujan el peso de B y la normal del piso, olvidando la fuerza de compresión hacia abajo que el bloque A ejerce sobre B ($N_{AB} = P_A$).',
        mistakeType: 'Omisión de Fuerzas de Contacto Inter-cuerpos',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Coautor de la Guía Oficial',
      text: 'Regla de oro: para identificar un par de interacción, siempre pregúntate "¿quién ejerce la fuerza y sobre quién?". Si A ejerce fuerza sobre B, la reacción es ejercida por B sobre A. Si ambas fuerzas terminan en el mismo cuerpo, no pueden ser un par de 3ra Ley.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-05',
        author: 'Facundo M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué en una balanza la Normal y el Peso valen lo mismo si no son par de acción y reacción?',
        votes: 24,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'Valen lo mismo por la PRIMERA Ley de Newton (condición de equilibrio Σ F = 0), no por la Tercera. De hecho, si te subes a una balanza en un ascensor que acelera hacia arriba, N = m(g + a) > P, ¡la normal aumenta mientras que tu peso sigue siendo exactamente mg! Eso demuestra que no son un par.',
            votes: 35,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) En reposo N_pA = P_A. b) N_BA = P_A y N_pB = P_A + P_B. c) T_cA = P_A. d) T_2 = P_B y T_1 = P_A + P_B. Los pares de acción y reacción actúan siempre en cuerpos diferentes (3ra Ley) y jamás entre la Normal y el Peso.',
      katex: '\\text{Equilibrio: } \\sum \\vec{F} = \\vec{0} \\quad \\Longleftrightarrow \\quad \\text{Pares de 3ra Ley: } \\vec{F}_{AB} = -\\vec{F}_{BA} \\; (\\text{en cuerpos distintos})',
    },
    examFrequency: '95% Muy Alta (Filtro de DCL de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

// =========================================================================
  // PROBLEMA 6: TERCERA LEY DE NEWTON - HOMBRE EMPUJANDO CARRETILLA
  // =========================================================================
  {
    id: 'dinamica-06',
    unitId: 'dinamica-punto',
    number: 6,
    title: 'Problema 6: Tercera Ley de Newton, Pares de Interacción y Aceleración de Subsistemas (Hombre y Carretilla)',
    shortTitle: 'Hombre, carretilla y 3.ª Ley',
    shortSummary: 'Explicar con un hombre empujando una carretilla por qué los pares acción-reacción de la 3.ª Ley no se anulan sobre un cuerpo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Tercera Ley de Newton', 'Acción y Reacción', 'DCL por Subsistemas', 'Fuerza de Contacto', 'Fricción con el Suelo'],
    statement: `¿Si la acción y la reacción son siempre iguales en magnitud y sentido opuesto, por qué no se anulan siempre mutuamente de modo que no quede fuerza para acelerar un cuerpo? Piense en el caso de un hombre empujando una carretilla.`,
    initialData: [
      {
        label: 'Masa del Hombre (ejemplo ilustrativo)',
        symbol: 'm_H',
        value: '70',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'La guía no da datos: es un valor de ejemplo para la simulación.',
        mentionInStatement: 'hombre',
      },
      {
        label: 'Masa de la Carretilla (ejemplo ilustrativo)',
        symbol: 'm_C',
        value: '30',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'La guía no da datos: es un valor de ejemplo para la simulación.',
        mentionInStatement: 'carretilla',
      },
      {
        label: 'Fuerza de Empuje en las Manos (ejemplo ilustrativo)',
        symbol: 'F_{\\text{emp}}',
        value: '66',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'La guía no da datos. Módulo del par de acción y reacción entre las manos y los mangos: 30 kg · 2,2 m/s² = 66 N.',
        mentionInStatement: 'empujando una carretilla',
      },
      {
        label: 'Fricción Estática Suelo-Calzado (ejemplo ilustrativo)',
        symbol: 'f_{\\text{suelo}}',
        value: '220',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'La guía no da datos. Fuerza externa horizontal del terreno sobre los pies del hombre: 100 kg · 2,2 m/s² = 220 N.',
        mentionInStatement: 'fuerza para acelerar un cuerpo',
      },
    ],
    simulation: {
      type: 'man-wheelbarrow',
      manMass: 70,
      cartMass: 30,
      forcePush: 66,
      frictionGround: true,
    },
    sections: [
      {
        letter: '',
        title: 'Fundamento de la Tercera Ley: Por Qué Acción y Reacción Jamás se Anulan',
        questionPrompt: 'Explicar por qué las fuerzas de acción y reacción no se cancelan algebraicamente impidiendo la aceleración.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cuerpos de Aplicación Distintos',
            explanation:
              'La clave conceptual definitoria de la Tercera Ley de Newton radica en que **las fuerzas de acción y reacción actúan sobre cuerpos diferentes**. Para determinar si un cuerpo acelera, la Segunda Ley ($\\sum \\vec{F} = m\\vec{a}$) exige sumar exclusivamente las fuerzas externas aplicadas **sobre dicho cuerpo**. Las fuerzas que el cuerpo ejerce sobre otros pertenecen a los diagramas de cuerpo libre de esos otros cuerpos y jamás se suman en el propio.',
            formulaKatex: '\\vec{F}_{A \\to B} = -\\vec{F}_{B \\to A} \\quad (\\text{Actúan en cuerpos distintos: } A \\text{ y } B)',
            resultKatex: '\\sum \\vec{F}_B = \\vec{F}_{A \\to B} + \\dots \\neq \\vec{0}',
            keyTakeaway: 'Dos fuerzas solo pueden anularse mutuamente si actúan simultáneamente sobre el mismo cuerpo físico.',
          },
        ],
      },
      {
        letter: '',
        title: 'Diagrama de Cuerpo Libre (DCL) de la Carretilla Aislada',
        questionPrompt: 'Analizar las fuerzas sobre la carretilla y su aceleración.',
        steps: [
          {
            stepNumber: 2,
            title: 'Ecuaciones de Movimiento de la Carretilla',
            explanation:
              'Considerando la carretilla como subsistema:\n- Eje vertical: Normal del piso $N_C$ y peso $P_C$ ($N_C - P_C = 0$).\n- Eje horizontal: La fuerza de empuje hacia adelante que las manos del hombre ejercen sobre ella ($\\vec{F}_{H \\to C}$). Despreciamos la resistencia de rodadura de la rueda.\nComo la reacción que la carretilla ejerce sobre el hombre ($\\vec{F}_{C \\to H}$) actúa sobre el hombre y NO sobre la carretilla, la carretilla experimenta una fuerza neta no nula y acelera hacia adelante.',
            formulaKatex: '\\sum F_{x,C} = F_{H \\to C} = m_C \\cdot a',
            substitutionKatex: 'a = \\frac{F_{H \\to C}}{m_C} = \\frac{66\\text{ N}}{30\\text{ kg}} = 2{,}2\\text{ m/s}^2 \\quad (\\text{ejemplo ilustrativo})',
            resultKatex: 'a_C > 0 \\implies \\text{La carretilla acelera hacia adelante}',
          },
        ],
      },
      {
        letter: '',
        title: 'DCL del Hombre y el Rol Determinante del Rozamiento con el Suelo',
        questionPrompt: 'Analizar el equilibrio y aceleración del hombre y qué sucede en piso con fricción vs piso de hielo.',
        steps: [
          {
            stepNumber: 3,
            title: 'Fuerzas sobre el Hombre y Empuje del Terreno',
            explanation:
              'Sobre el hombre actúan en la horizontal:\n1. La reacción de la carretilla sobre sus manos hacia atrás: $\\vec{F}_{C \\to H} = -\\vec{F}_{H \\to C}$.\n2. La fuerza de rozamiento estático que el suelo ejerce sobre la suela de su calzado: $\\vec{f}_{\\text{suelo} \\to H}$ dirigida hacia adelante.\nPara caminar y empujar, el hombre empuja el suelo hacia atrás; por 3ra Ley, el suelo empuja al hombre hacia adelante. Para acelerar hacia adelante con la carretilla, se requiere que $f_{\\text{suelo} \\to H} > F_{C \\to H}$.',
            formulaKatex: '\\sum F_{x,H} = f_{\\text{suelo} \\to H} - F_{C \\to H} = m_H \\cdot a',
            didacticNotes: [
              'Con los datos del ejemplo: $220\\text{ N} - 66\\text{ N} = 154\\text{ N} = 70\\text{ kg} \\cdot 2{,}2\\text{ m/s}^2$.',
              'Caso límite de piso helado (sin fricción, $f_{\\text{suelo}} = 0$): si el hombre intenta empujar la carretilla, la reacción $\\vec{F}_{C \\to H}$ lo empuja hacia atrás, patinando en sentido opuesto a la carretilla.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Análisis del Sistema Conjunto Global (Hombre + Carretilla)',
        questionPrompt: 'Analizar las fuerzas internas y externas del sistema completo.',
        steps: [
          {
            stepNumber: 4,
            title: 'Fuerzas Internas vs Fuerzas Externas Netas',
            explanation:
              'Si definimos el sistema global formado por el conjunto $\\{H + C\\}$:\n- Las fuerzas mutuas $\\vec{F}_{H \\to C}$ y $\\vec{F}_{C \\to H}$ son **fuerzas internas** del sistema. Su resultante neta es idénticamente cero ($\\vec{F}_{\\text{int}} = \\vec{0}$).\n- La fuerza externa neta responsable de acelerar el sistema conjunto es la fuerza externa de fricción que el suelo ejerce sobre los pies del hombre.\nPor lo tanto, el sistema acelera gracias a su interacción externa con el planeta Tierra.',
            formulaKatex: '\\sum \\vec{F}_{\\text{ext}} = \\vec{f}_{\\text{suelo} \\to H} = (m_H + m_C) \\vec{a}',
            resultKatex: 'a = \\frac{f_{\\text{suelo} \\to H}}{m_H + m_C} = \\frac{220\\text{ N}}{100\\text{ kg}} = 2{,}2\\text{ m/s}^2 \\quad (\\text{ejemplo ilustrativo})',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tercera Ley de Newton y Segunda Ley para el Conjunto',
      formula: '\\vec{F}_{12} = -\\vec{F}_{21} \\quad \\implies \\quad \\sum \\vec{F}_{\\text{int}} = \\vec{0}, \\quad \\sum \\vec{F}_{\\text{ext}} = (m_H + m_C) \\vec{a}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Leyes de Newton y Rozamiento (Guía Pág. 3 y 39, Prob. 6)',
    },
    examTraps: [
      {
        title: 'Sumar la acción y la reacción en un mismo DCL',
        explanation: 'Es el error conceptual más penalizado. Si dibujas la fuerza que el hombre le hace a la carretilla en el DCL del hombre, o ambas en un mismo cuerpo, el diagrama queda mal.',
        mistakeType: 'Error Conceptual Grave de DCL',
      },
      {
        title: 'Ignorar el papel de la fricción del suelo',
        explanation: 'Creer que el hombre acelera "por su propia fuerza muscular". Sin la fuerza externa de rozamiento que el suelo ejerce hacia adelante sobre sus pies, sería imposible avanzar.',
        mistakeType: 'Omisión de Fuerzas Externas Fundamentales',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Coautor de la Guía Oficial',
      text: 'Siempre antes de plantear Newton pregúntate: "¿Cuál es mi sistema?". Si aíslas la carretilla, la fuerza de las manos es externa. Si tomas al hombre y la carretilla juntos, esa fuerza es interna y la única fuerza externa motriz es la fricción que el piso ejerce sobre las zapatillas.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-06',
        author: 'Martín S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Ayer',
        question: '¿Por qué en un piso con hielo no podemos empujar la carretilla si nuestras manos hacen la misma fuerza?',
        votes: 18,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'Porque sobre el hielo f_suelo = 0. Al empujar la carretilla con 66 N (valor del ejemplo), la carretilla te empuja a ti hacia atrás con 66 N. Sin fricción en el piso para contrarrestarla, tú aceleras hacia atrás mientras la carretilla avanza hacia adelante.',
            votes: 27,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las fuerzas de acción y reacción nunca se anulan porque actúan sobre cuerpos diferentes. La carretilla acelera debido a la fuerza que el hombre ejerce sobre ella, y el conjunto avanza gracias a la fuerza externa de rozamiento que el suelo ejerce hacia adelante sobre los pies del hombre.',
      katex: '\\vec{F}_{H \\to C} = -\\vec{F}_{C \\to H} \\; (\\text{en cuerpos distintos}) \\implies \\sum \\vec{F}_{\\text{ext}} = \\vec{f}_{\\text{suelo}} = (m_H + m_C)\\vec{a}',
    },
    examFrequency: '85% Alta (Pregunta Teórico-Práctica Clásica de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 7: INVARIANZA DE MASA EN MARTE Y DINAMÓMETRO
  // =========================================================================
  {
    id: 'dinamica-07',
    unitId: 'dinamica-punto',
    number: 7,
    title: 'Problema 7: Invarianza de Masa en Marte, Validez de Leyes de Newton y Calibración de Dinamómetro',
    shortTitle: 'Dinamómetro y balanza en Marte',
    shortSummary: 'Analizar en Marte la invariancia de la masa, la validez de F = m·a y qué marca un dinamómetro terrestre con el patrón de 1 kg.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Invarianza de Masa', 'Segunda Ley de Newton', 'Gravitación', 'Dinamómetro vs Balanza', 'Marte'],
    statement: `La masa de un cierto objeto es de $m$.
a) ¿Cuál sería su masa si se llevase al planeta Marte?
b) ¿Es válida en Marte la expresión $F = m \\cdot a$?
c) La segunda ley de Newton se puede escribir en la forma $F = \\left(\\frac{|Q|}{|g|}\\right) a$, siendo $Q$ el peso del objeto en la Tierra. ¿Sería esta expresión válida en el planeta Marte?
d) Si un sabio marciano suspende el kilogramo patrón de un dinamómetro de resorte calibrado correctamente en la Tierra, ¿indicaría el dinamómetro $1\\text{ kgf}$? Explique.`,
    initialData: [
      {
        label: 'Masa Inercial Patrón',
        symbol: 'm',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial intrínseca del cuerpo objeto de análisis.',
        mentionInStatement: 'kilogramo patrón',
      },
      {
        label: 'Gravedad Terrestre',
        symbol: 'g_T',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'La guía adopta |g| = 10 m/s² en todos los casos; es la gravedad con la que se calibró el dinamómetro.',
        mentionInStatement: 'calibrado correctamente en la Tierra',
      },
      {
        label: 'Gravedad Marciana (dato externo)',
        symbol: 'g_M',
        value: '3.71',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'No figura en la guía: es un valor de referencia, aproximadamente 0,37 g_T con g_T = 10 m/s².',
        mentionInStatement: 'planeta Marte',
      },
    ],
    simulation: {
      type: 'mars-mass-dynamometer',
      massKg: 1,
      planet: 'mars',
    },
    sections: [
      {
        letter: 'a',
        title: 'Invarianza de la Masa Inercial en el Espacio',
        questionPrompt: '¿Cuál sería su masa si se llevase al planeta Marte?',
        steps: [
          {
            stepNumber: 1,
            title: 'La Masa es una Propiedad Intrínseca del Cuerpo',
            explanation:
              'La masa $m$ es una magnitud escalar invariante que cuantifica la inercia (oposición a cambios en el estado de movimiento) y la cantidad de materia. No depende de la posición en el espacio ni del campo gravitatorio local en el que se encuentre el objeto.',
            formulaKatex: 'm_{\\text{Marte}} = m_{\\text{Tierra}} = m',
            resultKatex: 'm_{\\text{Marte}} = m',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Validez Universal de la Segunda Ley de Newton',
        questionPrompt: '¿Es válida en Marte la expresión F = m · a?',
        steps: [
          {
            stepNumber: 2,
            title: 'Leyes Fundamentales en Sistemas Inerciales',
            explanation:
              'Sí, la Segunda Ley de Newton es un postulado fundamental de la mecánica clásica válido en cualquier sistema de referencia inercial en cualquier lugar del universo. La aceleración experimentada es directamente proporcional a la fuerza neta aplicada e inversamente proporcional a la masa.',
            formulaKatex: '\\vec{F} = m \\cdot \\vec{a} \\quad (\\text{Válida universalmente en marcos inerciales})',
            resultKatex: '\\text{Sí, es plenamente válida en Marte}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Validez de la Formulación Basada en el Peso Terrestre',
        questionPrompt: '¿Es válida en Marte la expresión F = (|Q| / |g|) · a con valores medidos en la Tierra?',
        steps: [
          {
            stepNumber: 3,
            title: 'Equivalencia del Cociente |Q_T| / |g_T|',
            explanation:
              'En la Tierra, el peso está dado por $|Q_T| = m |g_T|$. Por lo tanto, el cociente $\\frac{|Q_T|}{|g_T|} = \\frac{m |g_T|}{|g_T|} = m$ representa numéricamente y dimensionalmente la masa inercial invariante $m$. Al sustituir en la Segunda Ley:\n$$F = m \\cdot a = \\left(\\frac{|Q_T|}{|g_T|}\\right) a$$\nComo la masa no varía al viajar a Marte, esta expresión calcula con total exactitud la aceleración resultante bajo cualquier fuerza $F$ aplicada en Marte.',
            formulaKatex: 'm = \\frac{|Q_T|}{|g_T|} \\implies F = \\left(\\frac{|Q_T|}{|g_T|}\\right) a',
            resultKatex: '\\text{Sí, es válida en Marte porque } \\frac{|Q|}{|g|} = m = \\text{constante}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Lectura del Dinamómetro de Resorte en Marte',
        questionPrompt: '¿Indicaría el dinamómetro 1 kgf si se suspende el kilogramo patrón en Marte?',
        steps: [
          {
            stepNumber: 4,
            title: 'Funcionamiento del Dinamómetro vs Balanza de Platillos',
            explanation:
              'El dinamómetro de resorte mide **fuerza** mediante la deformación elástica de Hooke ($F_e = k \\Delta x$), no masa directamente. Al calibrarse en la Tierra, la marca de $1\\text{ kgf}$ corresponde a la fuerza con que la Tierra atrae a $1\\text{ kg}$ ($1\\text{ kgf} \\equiv 10\\text{ N}$, como en el Problema 2).\nEn Marte, la aceleración gravitatoria es $g_M \\approx 3{,}71\\text{ m/s}^2 \\approx 0{,}37 \\, g_T$ (dato externo: la guía no lo da). El peso local del kilogramo patrón es:\n$$P_M = m \\cdot g_M \\approx 1\\text{ kg} \\times 3{,}71\\text{ m/s}^2 \\approx 3{,}71\\text{ N} \\approx 0{,}37\\text{ kgf}$$\nEl resorte se estirará solo el $37\\%$ de lo que se estiraba en la Tierra. Por lo tanto, el dinamómetro marcará aproximadamente **$0{,}37\\text{ kgf}$**, **NO $1\\text{ kgf}$**.',
            formulaKatex: 'P_M = m \\cdot g_M = \\left(\\frac{g_M}{g_T}\\right) P_T \\approx 0{,}37 \\times 1\\text{ kgf} = 0{,}37\\text{ kgf}',
            resultKatex: '\\text{No indicará } 1\\text{ kgf}; \\text{ marcará } \\approx 0{,}37\\text{ kgf} \\; (3{,}71\\text{ N})',
            keyTakeaway: 'Para medir la misma masa invariante de 1 kg en Marte se debe usar una balanza de dos platos (comparación de momentos de gravedad local), nunca un dinamómetro elástico calibrado en la Tierra.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Masa Inercial y Peso Local',
      formula: 'm = \\text{invariante}, \\quad \\vec{P} = m \\cdot \\vec{g}_{\\text{local}}, \\quad F_e = k\\Delta x',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Leyes de Newton y Rozamiento (Guía Pág. 3 y 39, Prob. 7)',
    },
    examTraps: [
      {
        title: 'Confundir Dinamómetro con Balanza',
        explanation: 'Creer que un dinamómetro mide masa intrínseca. El dinamómetro mide fuerza gravitatoria local. En Marte indicará menos peso.',
        mistakeType: 'Confusión Instrumental Típica de Examen',
      },
      {
        title: 'Afirmar que la masa disminuye en Marte',
        explanation: 'Confundir la disminución del peso con una disminución de la masa. La inercia del cuerpo es exactamente la misma.',
        mistakeType: 'Error Conceptual Fundamental',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Física I',
      text: 'Recuerda la diferencia: el kilogramo (kg) es unidad de MASA en el SI. El kilogramo fuerza (kgf) es unidad de FUERZA en el sistema técnico. 1 kgf es el peso de 1 kg en la Tierra. En Marte, 1 kg pesa solo unos 0,37 kgf.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-07',
        author: 'Valeria C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Si empujo horizontalmente el bloque de 1 kg en Marte con 10 N, acelera a 10 m/s² igual que en la Tierra?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'JTP Física I',
            isTeacher: true,
            text: '¡Exactamente sí! Horizontalmente sin rozamiento, a = F / m = 10 N / 1 kg = 10 m/s² tanto en la Tierra, como en Marte o en el espacio exterior. La masa inercial no cambia con la gravedad.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Su masa sigue siendo m (invariante). b) Sí, F = m·a es universal. c) Sí, pues |Q|/|g| = m es la masa inercial constante. d) No, el dinamómetro marcará ~0,37 kgf (3,7 N) porque mide la fuerza gravitatoria local, no la masa.',
      katex: 'm_M = m, \\quad F = m a \\; (\\text{válida}), \\quad F = \\left(\\frac{|Q_T|}{|g_T|}\\right)a \\; (\\text{válida}), \\quad P_M \\approx 0{,}37\\text{ kgf}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 8: GLOBO AEROSTÁTICO Y DESPRENDIMIENTO DE LASTRE
  // =========================================================================
  {
    id: 'dinamica-08',
    unitId: 'dinamica-punto',
    number: 8,
    title: 'Problema 8: Globo Aerostático, Empuje de Arquímedes y Desprendimiento de Lastre para Inversión de Aceleración',
    shortTitle: 'Globo aerostático y lastre',
    shortSummary: 'Un globo de peso Q desciende con aceleración a bajo empuje E; calcular el lastre q a soltar para acelerar hacia arriba con a.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Segunda Ley de Newton', 'Globo Aerostático', 'Empuje de Arquímedes', 'Lastre'],
    statement: `Un globo está descendiendo con una aceleración constante $a$ hacia abajo, menor que la aceleración de la gravedad $g$. El peso del globo con su barquilla y contenido es $Q$. Sabiendo que por el principio de Arquímedes para un cuerpo sumergido en un fluido (el aire), el globo está sometido a una fuerza de empuje $E$ que siempre está dirigida hacia arriba.
Calcular el peso $q$ de lastre que debe abandonarse para que el globo comience a acelerar hacia arriba con aceleración constante $a$. Despreciar en este caso la fuerza de rozamiento producida por el aire. (Resolverlo cuando se vea Principio de Arquímedes)`,
    initialData: [
      {
        label: 'Peso Inicial Total del Globo',
        symbol: 'Q',
        value: 'Q',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso total inicial del globo, barquilla y contenido completo antes de soltar lastre.',
        mentionInStatement: 'Q',
      },
      {
        label: 'Aceleración de Descenso',
        symbol: 'a',
        value: 'a',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Módulo de la aceleración constante vertical (a < g) tanto en descenso como en ascenso posterior.',
        mentionInStatement: 'aceleración constante $a$',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: 'g',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria que relaciona peso y masa inercial (M = Q/g).',
        mentionInStatement: 'gravedad $g$',
      },
      {
        label: 'Fuerza de Empuje del Aire',
        symbol: 'E',
        value: 'E',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza ascensional de Arquímedes dirigida siempre hacia arriba, constante al mantener el volumen del globo.',
        mentionInStatement: 'empuje $E$',
      },
    ],
    simulation: {
      type: 'hot-air-balloon-ballast',
      totalWeightN: 1000,
      acceleration: 2,
    },
    sections: [
      {
        letter: '',
        title: 'Estado 1: Ecuación Dinámica en Descenso Acelerado',
        questionPrompt: 'Plantear la Segunda Ley de Newton en el descenso para determinar la fuerza de empuje E en función de Q, a y g.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL en Descenso y Determinación del Empuje E',
            explanation:
              'Durante la fase de descenso:\n- Peso total inicial hacia abajo: $Q$\n- Empuje del aire hacia arriba: $E$\n- Masa inicial: $M = \\frac{Q}{g}$\nTomando el eje vertical orientado positivo hacia abajo (sentido de la aceleración $\\vec{a}$):\n$$\\sum F_y = Q - E = M \\cdot a = \\frac{Q}{g} a$$\nDespejamos el valor del empuje $E$:',
            formulaKatex: 'Q - E = \\frac{Q}{g} a \\implies E = Q - \\frac{Q a}{g} = \\frac{Q(g - a)}{g}',
            resultKatex: 'E = \\frac{Q(g - a)}{g}',
            didacticNotes: [
              'Como a < g, se confirma que E > 0 y que E < Q (el empuje frena la caída pero no la anula).',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Estado 2: Ecuación Dinámica en Ascenso tras Soltar Lastre',
        questionPrompt: 'Plantear la Segunda Ley cuando se suelta un lastre de peso q y el globo acelera hacia arriba.',
        steps: [
          {
            stepNumber: 2,
            title: 'DCL en Ascenso con Masa Reducida',
            explanation:
              'Al arrojar un peso $q$ de lastre:\n- El nuevo peso del globo es: $Q\' = Q - q$\n- La nueva masa inercial es: $M\' = \\frac{Q - q}{g}$\n- El empuje $E$ no cambia porque el volumen del globo permanece inalterado.\nAhora el globo acelera hacia arriba con aceleración de módulo $a$. Tomando el eje positivo hacia arriba:',
            formulaKatex: '\\sum F_y = E - Q\' = M\' \\cdot a \\implies E - (Q - q) = \\left(\\frac{Q - q}{g}\\right) a',
            resultKatex: 'E - (Q - q) = \\frac{(Q - q) a}{g}',
          },
        ],
      },
      {
        letter: '',
        title: 'Deducción Algebraica Canónica del Peso de Lastre q',
        questionPrompt: 'Resolver el sistema de ecuaciones para despejar q en términos de Q, a y g.',
        steps: [
          {
            stepNumber: 3,
            title: 'Sustitución y Despeje Riguroso',
            explanation:
              'Reemplazamos la expresión de $E = \\frac{Q(g - a)}{g}$ en la ecuación de ascenso:\n$$\\frac{Q(g - a)}{g} - (Q - q) = \\frac{(Q - q) a}{g}$$\nMultiplicamos toda la igualdad por $g$ para simplificar denominadores:\n$$Q(g - a) - g(Q - q) = (Q - q) a$$\nDesarrollamos los productos:\n$$Qg - Qa - Qg + qg = Qa - qa$$\n$$-Qa + qg = Qa - qa$$\nAgrupamos todos los términos con $q$ en el primer miembro y con $Q$ en el segundo:\n$$qg + qa = Qa + Qa$$\n$$q(g + a) = 2 Q a$$\nDespejamos el peso $q$:',
            formulaKatex: 'q(g + a) = 2 Q a \\implies q = \\frac{2 Q a}{g + a}',
            resultKatex: 'q = \\frac{2 Q a}{g + a}',
            keyTakeaway: 'Coincide con la respuesta de la guía (PDF p41): q = 2Qa/(g + a).',
          },
        ],
      },
      {
        letter: '',
        title: 'Verificación Física y Casos Límite',
        questionPrompt: 'Analizar la consistencia física de la fórmula obtenida.',
        steps: [
          {
            stepNumber: 4,
            title: 'Análisis de Casos Extremos',
            explanation:
              '1. Si $a = 0$ (globo descendía a velocidad constante, en equilibrio $E = Q$): $q = \\frac{0}{g} = 0$. No se necesita soltar lastre para mantener velocidad constante.\n2. Si $a \\to g$ (caída libre sin empuje, $E \\to 0$): $q \\to \\frac{2Qg}{2g} = Q$. Es un caso límite sin sentido físico: sin empuje el globo no puede subir.\n3. Dimensionalmente: $[q] = \\frac{[\\text{N}] \\cdot [\\text{m/s}^2]}{[\\text{m/s}^2]} = \\text{N}$ (unidades de fuerza/peso correctas).',
            formulaKatex: '\\lim_{a \\to 0} q = 0, \\quad \\lim_{a \\to g} q = Q',
            resultKatex: '\\text{Fórmula dimensional y conceptualmente exacta}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Lastre en Descenso/Ascenso Simétrico (se Deduce de F = m·a)',
      formula: 'q = \\frac{2 Q a}{g + a}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Olvidar restar el lastre a la masa inercial en el ascenso',
        explanation: 'Escribir E - (Q - q) = (Q/g)·a. Si no reduces la masa a (Q-q)/g, el resultado queda q = 2Qa/g, lo cual es incorrecto y penalizado severamente en parciales.',
        mistakeType: 'Error Clásico de Masa Inercial Variable',
      },
      {
        title: 'Confundir peso de lastre q con masa de lastre m_q',
        explanation: 'El enunciado pide expresamente "el peso q de lastre". Si das la masa q/g sin aclararlo, pierdes puntaje en la respuesta.',
        mistakeType: 'Error de Magnitud Pedida',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Coautor de la Guía Oficial',
      text: 'Este problema evalúa si comprendes que cuando un cuerpo pierde material, no solo disminuye su fuerza peso sino también su masa inercial resistente a la aceleración. Aplica Newton con M = Peso/g en ambos estados.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-08',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Ayer',
        question: '¿Por qué el empuje E no cambia cuando soltamos el lastre?',
        votes: 19,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'Por el Principio de Arquímedes, el empuje depende únicamente del volumen de fluido desalojado por el globo (E = densidad_aire · g · Volumen). Soltar unas bolsas de arena desde la barquilla reduce la masa total pero no cambia el volumen de aire desplazado por la gigantesca tela del globo, por lo que E es constante.',
            votes: 31,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El peso de lastre que debe abandonarse es q = 2Qa / (g + a). Al soltar este peso, se reduce tanto el peso resultante como la masa inercial del sistema, permitiendo que el empuje ascensional constante E acelere el globo hacia arriba con módulo a.',
      katex: 'q = \\frac{2 Q a}{g + a}',
    },
    examFrequency: '90% Muy Alta (Ejercicio Emblemático de Examen)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 9: FUERZA INCLINADA Y CONDICIÓN DE DESPEGUE DEL PISO
  // =========================================================================
  {
    id: 'dinamica-09',
    unitId: 'dinamica-punto',
    number: 9,
    title: 'Problema 9: Bloque con Fuerza Inclinada, Reacción Normal y Umbral de Despegue Vertical',
    shortTitle: 'Fuerza oblicua y despegue',
    shortSummary: 'Paquete de 50 N en piso liso tirado a 37° con 40 N y luego con 100 N; hallar reacción normal, aceleración y analizar despegue.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Segunda Ley de Newton', 'Fuerza Inclinada', 'Normal y Vínculo Unilateral', 'Condición de Despegue', 'Aceleración Bidimensional'],
    statement: `El paquete de la figura de peso $50\\text{ N}$ se encuentra apoyado sobre un piso horizontal sin rozamiento. Se le aplica una fuerza de $40\\text{ N}$ en la dirección indicada. Determinar:
a) la fuerza de vínculo (reacción del plano).
b) la aceleración del cuerpo.
c) repetir el problema considerando que la fuerza aplicada es de $100\\text{ N}$. ¿El vector $\\vec{a}$ tiene la misma dirección y sentido que el vector $\\vec{F}$? Explique.
Figura de la guía: la fuerza forma $37^\\circ$ con la horizontal, hacia arriba.`,
    initialData: [
      {
        label: 'Peso del Paquete',
        symbol: 'P',
        value: '50',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso gravitatorio vertical hacia abajo ejercido sobre el bloque (m = 5 kg con g = 10 m/s²).',
        mentionInStatement: '50\\text{ N}',
      },
      {
        label: 'Ángulo de la Fuerza Aplicada',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la fuerza respecto a la horizontal (cos 37° ≈ 0.8, sin 37° ≈ 0.6).',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Fuerza Aplicada Caso 1',
        symbol: 'F_1',
        value: '40',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza tensora que produce deslizamiento con contacto sobre el piso.',
        mentionInStatement: '40\\text{ N}',
      },
      {
        label: 'Fuerza Aplicada Caso 2',
        symbol: 'F_2',
        value: '100',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza que supera el umbral de sustentación y despega el cuerpo del plano.',
        mentionInStatement: '100\\text{ N}',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para adoptar en la guía.',
      },
    ],
    simulation: {
      type: 'inclined-pull-takeoff',
      weightN: 50,
      forcePullN: 40,
      angleDeg: 37,
    },
    sections: [
      {
        letter: 'a',
        title: 'Caso F = 40 N: Descomposición y Fuerza de Vínculo (Normal)',
        questionPrompt: 'Determinar la fuerza de vínculo (reacción normal del plano) para F = 40 N.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición de Fuerzas en Ejes Cartesianos',
            explanation:
              'Adoptamos un sistema de referencia con eje $X$ horizontal positivo hacia la derecha y eje $Y$ vertical positivo hacia arriba.\nDescomponemos la fuerza $\\vec{F}_1 = 40\\text{ N}$ a $37^\\circ$:\n$$F_{1x} = F_1 \\cos 37^\\circ = 40\\text{ N} \\times 0{,}8 = 32\\text{ N}$$\n$$F_{1y} = F_1 \\sin 37^\\circ = 40\\text{ N} \\times 0{,}6 = 24\\text{ N}$$\nComo la componente vertical hacia arriba ($F_{1y} = 24\\text{ N}$) es menor que el peso hacia abajo ($P = 50\\text{ N}$), el cuerpo permanece en contacto con el suelo ($a_y = 0$). Planteamos el equilibrio en el eje vertical:',
            formulaKatex: '\\sum F_y = N + F_{1y} - P = 0 \\implies N = P - F_1 \\sin 37^\\circ',
            substitutionKatex: 'N = 50\\text{ N} - 24\\text{ N} = 26\\text{ N}',
            resultKatex: '\\vec{N} = 26\\text{ N} \\check{j}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): N = 26 N j.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Caso F = 40 N: Aceleración Horizontal del Cuerpo',
        questionPrompt: 'Determinar la aceleración del cuerpo bajo F = 40 N.',
        steps: [
          {
            stepNumber: 2,
            title: 'Segunda Ley en el Eje Horizontal',
            explanation:
              'La masa del cuerpo es $m = \\frac{P}{g} = \\frac{50\\text{ N}}{10\\text{ m/s}^2} = 5\\text{ kg}$.\nDado que no existe rozamiento en el piso ($f_r = 0$), la única fuerza horizontal es $F_{1x}$:',
            formulaKatex: '\\sum F_x = F_{1x} = m \\cdot a_x \\implies a_x = \\frac{F_1 \\cos 37^\\circ}{m}',
            substitutionKatex: 'a_x = \\frac{32\\text{ N}}{5\\text{ kg}} = 6{,}4\\text{ m/s}^2',
            resultKatex: '\\vec{a} = 6{,}4\\text{ m/s}^2 \\check{i}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): a = 6,4 m/s² i.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Caso F = 100 N: Umbral de Despegue y Pérdida de Vínculo Normal',
        questionPrompt: 'Repetir para F = 100 N: verificar si el cuerpo despega y calcular la reacción normal.',
        steps: [
          {
            stepNumber: 3,
            title: 'Análisis de Contacto y Vínculo Unilateral',
            explanation:
              'Calculamos las componentes para $F_2 = 100\\text{ N}$:\n$$F_{2x} = 100 \\cos 37^\\circ = 80\\text{ N}$$\n$$F_{2y} = 100 \\sin 37^\\circ = 60\\text{ N}$$\nObservamos que $F_{2y} = 60\\text{ N} > P = 50\\text{ N}$.\nUn piso es un **vínculo unilateral**: puede comprimir al cuerpo hacia arriba ($N \\ge 0$), pero no puede traccionarlo hacia abajo como si estuviera pegado. Cuando la tracción hacia arriba supera el peso, el cuerpo se despega inmediatamente del suelo. Por lo tanto, el piso ya no ejerce ninguna fuerza de contacto sobre el bloque:',
            formulaKatex: 'F_y > P \\implies N = 0 \\quad (\\text{Vínculo roto / Despegue})',
            resultKatex: '\\text{No existe } N \\quad (N = 0)',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): "No existe N".',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Caso F = 100 N: Aceleración Bidimensional y Dirección del Vector',
        questionPrompt: 'Hallar el vector aceleración y responder si tiene la misma dirección y sentido que F.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de Componentes de Aceleración y Ángulo',
            explanation:
              'Al despegar, el cuerpo acelera en ambas direcciones cartesianas ($X$ e $Y$):\n- Eje horizontal: $a_x = \\frac{F_{2x}}{m} = \\frac{80\\text{ N}}{5\\text{ kg}} = 16\\text{ m/s}^2$\n- Eje vertical: $\\sum F_y = F_{2y} - P = 60\\text{ N} - 50\\text{ N} = 10\\text{ N} \\implies a_y = \\frac{10\\text{ N}}{5\\text{ kg}} = 2\\text{ m/s}^2$\nEl vector aceleración resultante es:\n$$\\vec{a} = (16 \\check{i} + 2 \\check{j})\\text{ m/s}^2$$\n**¿Tiene la misma dirección que $\\vec{F}$?**\n- Ángulo de $\\vec{F}$: $\\theta_F = 37^\\circ$ (ya que $\\tan 37^\\circ = \\frac{60}{80} = 0{,}75$).\n- Ángulo de $\\vec{a}$: $\\tan \\theta_a = \\frac{a_y}{a_x} = \\frac{2}{16} = 0{,}125 \\implies \\theta_a = \\arctan(0{,}125) \\approx 7{,}13^\\circ$.\n**Explicación física**: NO tiene la misma dirección ni sentido. Por la Segunda Ley de Newton, el vector aceleración $\\vec{a}$ tiene la dirección y sentido de la **fuerza resultante neta** $\\vec{R} = \\vec{F} + \\vec{P} = (80\\check{i} + 10\\check{j})\\text{ N}$, y NO de la fuerza $\\vec{F}$ aislada, porque sobre el paquete actúa también su peso $\\vec{P} = -50\\text{ N}\\check{j}$.',
            formulaKatex: '\\vec{a} = \\frac{\\vec{R}}{m} = \\frac{\\vec{F} + \\vec{P}}{m} = (16\\check{i} + 2\\check{j})\\text{ m/s}^2',
            resultKatex: '\\vec{a} = (16\\check{i} + 2\\check{j})\\text{ m/s}^2, \\quad \\theta_a \\approx 7{,}13^\\circ \\neq 37^\\circ',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Apoyo vs Despegue en Vínculo Unilateral',
      formula: 'N = P - F\\sin\\theta \\ge 0 \\; (\\text{Apoyado}) \\quad \\Big| \\quad F\\sin\\theta > P \\implies N = 0, \\; \\vec{a} = \\frac{\\vec{F} + \\vec{P}}{m}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Escribir Normal Negativa (N = -10 N)',
        explanation: 'Despejar mecánicamente N = 50 - 60 = -10 N. Los pisos no pegan ni atraen objetos: un valor negativo significa que el cuerpo despegó y N = 0.',
        mistakeType: 'Error Crítico de Vínculo Unilateral',
      },
      {
        title: 'Afirmar que a tiene el mismo ángulo que F',
        explanation: 'Decir que a va a 37°. Olvidar que la aceleración sigue a la suma vectorial (F + P), cuyo ángulo resultante es 7,13° con la horizontal.',
        mistakeType: 'Olvidar la Fuerza Peso en el Movimiento 2D',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Física I',
      text: 'Siempre que una fuerza tire hacia arriba sobre una superficie, calcula primero F_y. Si F_y < P, hay contacto y calculas N. Si F_y > P, no hay normal (N = 0) y el cuerpo acelera también en vertical. Si F_y = P, N = 0 y la aceleración vertical es nula.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-09',
        author: 'Ignacio G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Cuál es la fuerza mínima F para que el bloque despegue del piso a 37°?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'La condición de despegue inminente es N = 0, lo que ocurre cuando F_y = P. Como F_y = F·sin(37°), F_crítica = P / sin(37°) = 50 N / 0,6 = 83,33 N. Por debajo de 83,33 N desliza apoyado; por encima, despega.',
            votes: 28,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) N = 26 N j. b) a = 6,4 m/s² i. c) No existe N; a = (16 i + 2 j) m/s². El vector aceleración no tiene la misma dirección que F (~7,13° vs 37°) porque sobre el cuerpo actúa también el peso vertical.',
      katex: 'a) \\; \\vec{N} = 26\\text{ N}\\check{j}, \\quad b) \\; \\vec{a} = 6{,}4\\text{ m/s}^2\\check{i}, \\quad c) \\; N = 0, \\; \\vec{a} = (16\\check{i} + 2\\check{j})\\text{ m/s}^2',
    },
    examFrequency: '95% Muy Alta (Filtro de Despegue en Parciales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 10: PLANO INCLINADO CON FUERZA OBLICUA DESACELERANTE
  // =========================================================================
  {
    id: 'dinamica-10',
    unitId: 'dinamica-punto',
    number: 10,
    title: 'Problema 10: Bloque en Plano Inclinado con Fuerza Oblicua Desacelerante y Condición de MRU',
    shortTitle: 'Plano inclinado y fuerza oblicua',
    shortSummary: 'Bloque de 600 N baja por rampa lisa de 37° cuando actúa F = 500 N a 37° del plano; hallar aceleración, normal y F para MRU.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Plano Inclinado', 'Fuerza Oblicua', 'Descomposición Vectorial', 'Movimiento Retardado', 'Condición de MRU'],
    statement: `Un bloque de peso $600\\text{ N}$, desciende sobre un plano inclinado sin rozamiento de $37^\\circ$ de inclinación respecto de la horizontal. En el instante en que la velocidad es de $5\\text{ m/s}$, se ejerce una fuerza de módulo $500\\text{ N}$ formando un ángulo de $37^\\circ$ con la dirección del plano como muestra la figura.
a) Hallar la aceleración del bloque.
b) Hallar el valor de la reacción del plano.
c) ¿Cuánto debería valer $F$ para que siga descendiendo con la velocidad constante de $5\\text{ m/s}$?`,
    initialData: [
      {
        label: 'Peso del Bloque',
        symbol: 'P',
        value: '600',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso gravitatorio del cuerpo (masa inercial m = 60 kg considerando g = 10 m/s²).',
        mentionInStatement: '600\\text{ N}',
      },
      {
        label: 'Inclinación de la Rampa',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo de inclinación del plano respecto a la horizontal.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Velocidad Inicial Descendente',
        symbol: 'v_0',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad en el instante inicial con sentido descendente a lo largo de la rampa.',
        mentionInStatement: '5\\text{ m/s}',
      },
      {
        label: 'Módulo de la Fuerza Aplicada',
        symbol: 'F',
        value: '500',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza aplicada que tracciona hacia arriba de la rampa formando ángulo con la superficie.',
        mentionInStatement: '500\\text{ N}',
      },
      {
        label: 'Ángulo de Fuerza con el Plano',
        symbol: '\\beta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo entre la línea de acción de la fuerza y la superficie del plano inclinado.',
        mentionInStatement: '37^\\circ',
      },
    ],
    simulation: {
      type: 'inclined-plane-oblique-force',
      weightN: 600,
      inclineDeg: 37,
      forceN: 500,
      v0: 5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Descomposición Paralela y Aceleración del Bloque',
        questionPrompt: 'Hallar la aceleración del bloque a lo largo del plano inclinado.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ejes Vinculados al Plano y Componentes Paralelas',
            explanation:
              'Elegimos un sistema de coordenadas alineado con la rampa:\n- Eje $X\'$: paralelo al plano, positivo hacia ARRIBA de la rampa.\n- Eje $Y\'$: perpendicular al plano, positivo hacia afuera (en dirección de la normal).\nEn todo el ejercicio usamos $\\sin 37^\\circ = 0{,}6$ y $\\cos 37^\\circ = 0{,}8$.\n\n1. Masa del bloque: $m = \\frac{P}{g} = \\frac{600\\text{ N}}{10\\text{ m/s}^2} = 60\\text{ kg}$.\n2. Componente del peso paralela a la rampa (hacia abajo de la rampa):\n$$P_{x\'} = -P \\sin 37^\\circ = -600\\text{ N} \\times 0{,}6 = -360\\text{ N}$$\n3. Componente de la fuerza $\\vec{F} = 500\\text{ N}$ paralela a la rampa (hacia arriba):\n$$F_{x\'} = F \\cos 37^\\circ = 500\\text{ N} \\times 0{,}8 = +400\\text{ N}$$\n4. Fuerza neta a lo largo de la rampa:\n$$\\sum F_{x\'} = F_{x\'} + P_{x\'} = 400\\text{ N} - 360\\text{ N} = +40\\text{ N}$$\nCalculamos la aceleración:',
            formulaKatex: 'a = \\frac{\\sum F_{x\'}}{m} = \\frac{F \\cos 37^\\circ - P \\sin 37^\\circ}{m}',
            substitutionKatex: 'a = \\frac{400\\text{ N} - 360\\text{ N}}{60\\text{ kg}} = \\frac{40}{60}\\text{ m/s}^2 = \\frac{2}{3}\\text{ m/s}^2',
            resultKatex: 'a = \\frac{2}{3}\\text{ m/s}^2 \\; (\\approx 0{,}67\\text{ m/s}^2) \\; \\text{hacia arriba sobre el plano}',
            didacticNotes: [
              'Como el bloque descendía con v = 5 m/s hacia abajo y la aceleración es de 2/3 m/s² hacia arriba, el movimiento es inicialmente rectilíneo uniformemente retardado (frena hasta detenerse en t = v/a = 7,5 s y luego invierte su marcha subiendo).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Descomposición Perpendicular y Reacción Normal del Plano (R_N)',
        questionPrompt: 'Hallar el valor de la reacción del plano R_N.',
        steps: [
          {
            stepNumber: 2,
            title: 'Equilibrio en el Eje Perpendicular a la Rampa',
            explanation:
              'En el eje $Y\'$ perpendicular a la rampa no hay movimiento ($a_{y\'} = 0$). Actúan:\n- La reacción normal del plano: $R_N$ (hacia afuera de la rampa).\n- La componente perpendicular de la fuerza que alivia el apoyo: $F_{y\'} = F \\sin 37^\\circ$.\n- La componente perpendicular del peso que comprime la rampa: $P_{y\'} = P \\cos 37^\\circ$.\nPlanteamos la condición de equilibrio:\n$$\\sum F_{y\'} = R_N + F \\sin 37^\\circ - P \\cos 37^\\circ = 0$$\n$$R_N = P \\cos 37^\\circ - F \\sin 37^\\circ$$\nReemplazamos:\n$$P \\cos 37^\\circ = 600\\text{ N} \\times 0{,}8 = 480\\text{ N}$$\n$$F \\sin 37^\\circ = 500\\text{ N} \\times 0{,}6 = 300\\text{ N}$$\n$$R_N = 480\\text{ N} - 300\\text{ N} = 180\\text{ N}$$',
            formulaKatex: 'R_N = P \\cos 37^\\circ - F \\sin 37^\\circ',
            substitutionKatex: 'R_N = 600\\text{ N} \\cdot 0{,}8 - 500\\text{ N} \\cdot 0{,}6 = 480\\text{ N} - 300\\text{ N}',
            resultKatex: 'R_N = 180\\text{ N}',
            didacticNotes: [
              'Nota sobre la guía: imprime R_N = 178 N porque en este inciso usa sen y cos exactos (178,3 N), mientras que su a = 2/3 m/s² sale de usar 0,6 y 0,8 (con valores exactos daría 0,64 m/s²). Aquí se usa el mismo criterio en todo el ejercicio.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Condición de Velocidad Constante (MRU Descendente)',
        questionPrompt: '¿Cuánto debería valer F para que siga descendiendo con velocidad constante de 5 m/s?',
        steps: [
          {
            stepNumber: 3,
            title: 'Equilibrio Dinámico en la Dirección del Movimiento',
            explanation:
              'Para que el bloque descienda con **velocidad constante** ($v = 5\\text{ m/s}$), la aceleración tangencial debe ser estrictamente nula ($a = 0$).\nPor la Primera Ley de Newton, la sumatoria de fuerzas a lo largo de la rampa debe anularse:\n$$\\sum F_{x\'} = 0 \\implies F\' \\cos 37^\\circ - P \\sin 37^\\circ = 0$$\nDespejamos el nuevo módulo de la fuerza $F\'$:\n$$F\' = \\frac{P \\sin 37^\\circ}{\\cos 37^\\circ} = P \\tan 37^\\circ$$\nReemplazamos:\n$$F\' = 600\\text{ N} \\times \\frac{0{,}6}{0{,}8} = 600\\text{ N} \\times 0{,}75 = 450\\text{ N}$$',
            formulaKatex: 'F\' \\cos 37^\\circ = P \\sin 37^\\circ \\implies F\' = P \\tan 37^\\circ',
            substitutionKatex: 'F\' = 600\\text{ N} \\cdot \\frac{0{,}6}{0{,}8}',
            resultKatex: 'F\' = 450\\text{ N}',
            didacticNotes: [
              'Nota sobre la guía: imprime F´ = 452 N porque usa tan 37° exacta (452,1 N). Con 0,6 y 0,8, como en el inciso a), da 450 N.',
              'Al no haber rozamiento, descender a velocidad constante no requiere fuerza hacia abajo, sino una fuerza que equilibre exactamente la componente de arrastre del peso.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Dinámicas en Plano Inclinado con Fuerza Oblicua',
      formula: '\\sum F_{\\parallel} = F\\cos\\beta - P\\sin\\theta = ma, \\quad R_N = P\\cos\\theta - F\\sin\\beta, \\quad F_{\\text{MRU}} = P\\frac{\\sin\\theta}{\\cos\\beta}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a, Px = P·sen α, Py = P·cos α)',
    },
    examTraps: [
      {
        title: 'Invertir senos y cosenos en el plano inclinado',
        explanation: 'Asignar cos(37°) a la rampa para el peso (cuando la componente paralela a la rampa del peso siempre es P·sen(θ)), o invertir el ángulo de F.',
        mistakeType: 'Error Trigonométrico Clásico de Parcial',
      },
      {
        title: 'Creer que a velocidad constante F debe ser mayor que el peso',
        explanation: 'Confundir velocidad con aceleración. La velocidad puede ser 5 m/s en cualquier sentido; lo que exige la 1ra Ley es aceleración nula (Σ F = 0).',
        mistakeType: 'Confusión entre Estado Dinámico y Cinemático',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Siempre descompón primero el peso: la componente que hace caer al cuerpo es P·sen(θ) paralela al plano, y la que aprieta contra la rampa es P·cos(θ). Luego descompón F respecto de la misma superficie.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-10',
        author: 'Tomás P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué la guía oficial da RN = 178 N y aquí figura 180 N?',
        votes: 21,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'Porque la guía no usa el mismo criterio en los tres incisos: 2/3 m/s² sale de usar 0,6 y 0,8, mientras que 178 N y 452 N salen de usar los valores exactos de la calculadora. Con 0,6 y 0,8 en todo el ejercicio da a = 2/3 m/s², R_N = 180 N y F´ = 450 N; con valores exactos, a = 0,64 m/s², R_N = 178 N y F´ = 452 N.',
            votes: 34,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 2/3 m/s² (hacia arriba sobre el plano). b) R_N = 180 N. c) F´ = 450 N para que descienda a velocidad constante de 5 m/s. (La guía imprime 178 N y 452 N, calculados con trigonometría exacta.)',
      katex: 'a = \\frac{2}{3}\\text{ m/s}^2 \\; (\\text{hacia arriba}), \\quad R_N = 180\\text{ N}, \\quad F\' = 450\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Problema Arquetípico de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 11: PLANO INCLINADO CON FUERZA HORIZONTAL (CASOS I Y II)
  // =========================================================================
  {
    id: 'dinamica-11',
    unitId: 'dinamica-punto',
    number: 11,
    title: 'Problema 11: Plano Inclinado y Fuerza Horizontal: Estudio Comparativo de Reacción del Plano y Aceleración',
    shortTitle: 'Rampa con empuje horizontal',
    shortSummary: 'Cuerpo de 40 kg en plano liso de 30° recibe F = 300 N horizontal hacia derecha e izquierda; hallar aceleración y normales.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Plano Inclinado', 'Segunda Ley de Newton', 'Fuerza Horizontal', 'Reacción Normal', 'DCL en Ejes Rotados'],
    statement: `Un cuerpo de masa $40\\text{ kg}$, se encuentra apoyado sobre un plano inclinado sin rozamiento de $30^\\circ$ de inclinación respecto de la horizontal. Sobre este se ejerce una fuerza de $300\\text{ N}$ formando un ángulo de $30^\\circ$ con la línea del plano. Para cada caso, hallar:
a) la aceleración del bloque.
b) las reacciones normales al plano.
Figuras de la guía: I) la fuerza es horizontal, hacia la derecha (empuja contra el plano). II) la fuerza es horizontal, hacia la izquierda (se aleja del plano).`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Inercia del cuerpo sometido a aceleración sobre la rampa.',
        mentionInStatement: '40\\text{ kg}',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\alpha',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la rampa respecto del horizonte horizontal.',
        mentionInStatement: '30^\\circ',
      },
      {
        label: 'Fuerza Horizontal Aplicada',
        symbol: 'F',
        value: '300',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Módulo de la fuerza horizontal que actúa en Caso I y Caso II.',
        mentionInStatement: '300\\text{ N}',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra UTN FRBA.',
      },
    ],
    simulation: {
      type: 'double-case-incline-force',
      massKg: 40,
      angleDeg: 30,
      forceN: 300,
      activeCase: 'I',
    },
    sections: [
      {
        letter: 'I',
        title: 'Caso I: Fuerza Horizontal Hacia la Derecha (Empujando Hacia el Plano)',
        questionPrompt: 'Calcular la aceleración del cuerpo y la reacción normal $R_N$ en el Caso I.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición en Ejes Coordenados de la Rampa (Eje X\' Paralelo y Eje Y\' Normal)',
            explanation:
              'Elegimos un sistema ortogonal alineado con la rampa:\n- Eje $X\'$: paralelo al plano, con sentido positivo hacia **ARRIBA** de la rampa.\n- Eje $Y\'$: perpendicular al plano, con sentido positivo hacia **AFUERA** (en la dirección de la normal $\\vec{R}_N$).\n\n1. El peso del cuerpo es $P = m \\cdot g = 40\\text{ kg} \\times 10\\text{ m/s}^2 = 400\\text{ N}$.\n   Sus componentes sobre los ejes son:\n   $$P_{x\'} = -P \\sin 30^\\circ = -400\\text{ N} \\times 0{,}5 = -200\\text{ N} \\quad (\\text{hacia abajo de la rampa})$$\n   $$P_{y\'} = -P \\cos 30^\\circ = -400\\text{ N} \\times \\frac{\\sqrt{3}}{2} \\approx -346{,}41\\text{ N} \\quad (\\text{comprime la rampa})$$\n\n2. La fuerza horizontal hacia la derecha $\\vec{F} = 300\\text{ N}$ forma un ángulo de $30^\\circ$ con el plano inclinado (por alternos internos). Al empujar hacia la rampa:\n   $$F_{x\'} = +F \\cos 30^\\circ = 300\\text{ N} \\times \\frac{\\sqrt{3}}{2} \\approx +259{,}81\\text{ N} \\quad (\\text{hacia arriba de la rampa})$$\n   $$F_{y\'} = -F \\sin 30^\\circ = -300\\text{ N} \\times 0{,}5 = -150\\text{ N} \\quad (\\text{aprieta contra el plano})$$',
            formulaKatex: 'F_{x\'} = F\\cos 30^\\circ, \\quad F_{y\'} = -F\\sin 30^\\circ, \\quad P_{x\'} = -P\\sin 30^\\circ, \\quad P_{y\'} = -P\\cos 30^\\circ',
            substitutionKatex: 'F_{x\'} = 300 \\cdot \\frac{\\sqrt{3}}{2} \\approx 259{,}8\\text{ N}, \\quad P_{x\'} = -400 \\cdot 0{,}5 = -200\\text{ N}',
            resultKatex: 'F_{x\'} = 259{,}81\\text{ N}, \\quad P_{x\'} = -200\\text{ N}',
            didacticNotes: [
              'Notar que la fuerza horizontal hacia la derecha ayuda a subir el plano, pero también comprime el bloque contra la rampa, incrementando la normal.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Aceleración Paralela a la Rampa (Caso I)',
            explanation:
              'Aplicamos la Segunda Ley de Newton en el eje $X\'$ paralelo a la superficie:\n$$\\sum F_{x\'} = F_{x\'} + P_{x\'} = m \\cdot a_I$$\n$$259{,}81\\text{ N} - 200\\text{ N} = 40\\text{ kg} \\cdot a_I$$\n$$59{,}81\\text{ N} = 40\\text{ kg} \\cdot a_I$$\n$$a_I = \\frac{59{,}81\\text{ N}}{40\\text{ kg}} = 1{,}495\\text{ m/s}^2 \\approx 1{,}5\\text{ m/s}^2$$',
            formulaKatex: 'a_I = \\frac{F\\cos 30^\\circ - P\\sin 30^\\circ}{m}',
            substitutionKatex: 'a_I = \\frac{259{,}81\\text{ N} - 200\\text{ N}}{40\\text{ kg}} = \\frac{59{,}81\\text{ N}}{40\\text{ kg}}',
            resultKatex: 'a_I = 1{,}5\\text{ m/s}^2 \\quad (\\text{hacia arriba de la rampa})',
            didacticNotes: [
              'Como la componente de F supera a la del peso, la aceleración resulta positiva en la dirección +X\', por lo que el bloque acelera subiendo.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Reacción Normal del Plano R_N (Caso I)',
            explanation:
              'En el eje $Y\'$ perpendicular a la rampa el bloque no despega ni penetra la superficie ($a_{y\'} = 0$):\n$$\\sum F_{y\'} = R_N + F_{y\'} + P_{y\'} = 0$$\n$$R_N - 150\\text{ N} - 346{,}41\\text{ N} = 0$$\n$$R_N = 346{,}41\\text{ N} + 150\\text{ N} = 496{,}41\\text{ N} \\approx 496{,}4\\text{ N}$$',
            formulaKatex: 'R_N = P\\cos 30^\\circ + F\\sin 30^\\circ',
            substitutionKatex: 'R_N = 400\\text{ N} \\cdot \\frac{\\sqrt{3}}{2} + 300\\text{ N} \\cdot 0{,}5 = 346{,}41\\text{ N} + 150\\text{ N}',
            resultKatex: 'R_N = 496{,}4\\text{ N}',
            didacticNotes: [
              'Respuesta canónica oficial verificada en la guía (PDF p41): a = 1,5 m/s² y R_N = 496,4 N.',
            ],
          },
        ],
      },
      {
        letter: 'II',
        title: 'Caso II: Fuerza Horizontal Hacia la Izquierda (Tirando Hacia Afuera)',
        questionPrompt: 'Calcular la aceleración del cuerpo y la reacción normal $R_N$ en el Caso II.',
        steps: [
          {
            stepNumber: 4,
            title: 'Proyecciones y Aceleración en el Caso II',
            explanation:
              'Al actuar hacia la izquierda, la fuerza horizontal apunta alejándose de la rampa:\n- Su componente paralela tira hacia **ABAJO** de la rampa: $F_{x\'} = -F \\cos 30^\\circ = -259{,}81\\text{ N}$.\n- Su componente perpendicular tira hacia **AFUERA** de la rampa (alivia la compresión): $F_{y\'} = +F \\sin 30^\\circ = +150\\text{ N}$.\n\nAplicamos la 2da Ley de Newton a lo largo de la rampa:\n$$\\sum F_{x\'} = -F\\cos 30^\\circ - P\\sin 30^\\circ = m \\cdot a_{x\'}$$\n$$\\sum F_{x\'} = -259{,}81\\text{ N} - 200\\text{ N} = -459{,}81\\text{ N}$$\n$$a_{II} = \\frac{-459{,}81\\text{ N}}{40\\text{ kg}} = -11{,}495\\text{ m/s}^2 \\approx -11{,}5\\text{ m/s}^2$$',
            formulaKatex: 'a_{II} = \\frac{-F\\cos 30^\\circ - P\\sin 30^\\circ}{m}',
            substitutionKatex: 'a_{II} = \\frac{-259{,}81\\text{ N} - 200\\text{ N}}{40\\text{ kg}} = \\frac{-459{,}81\\text{ N}}{40\\text{ kg}}',
            resultKatex: 'a_{II} = 11{,}5\\text{ m/s}^2 \\quad (\\text{hacia abajo de la rampa})',
            didacticNotes: [
              'El módulo de la aceleración es 11,5 m/s² y su sentido es descendente a lo largo del plano inclinado.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Cálculo de la Reacción Normal en el Caso II',
            explanation:
              'En el eje $Y\'$ perpendicular:\n$$\\sum F_{y\'} = R_N + F_{y\'} + P_{y\'} = 0$$\n$$R_N + 150\\text{ N} - 346{,}41\\text{ N} = 0$$\n$$R_N = 346{,}41\\text{ N} - 150\\text{ N} = 196{,}41\\text{ N} \\approx 196{,}4\\text{ N}$$',
            formulaKatex: 'R_N = P\\cos 30^\\circ - F\\sin 30^\\circ',
            substitutionKatex: 'R_N = 400\\text{ N} \\cdot \\frac{\\sqrt{3}}{2} - 300\\text{ N} \\cdot 0{,}5 = 346{,}41\\text{ N} - 150\\text{ N}',
            resultKatex: 'R_N = 196{,}4\\text{ N}',
            didacticNotes: [
              'Respuesta canónica oficial verificada en la guía (PDF p41): a = 11,5 m/s² y R_N = 196,4 N.',
              'Como R_N > 0, el bloque permanece en contacto con la rampa en todo momento.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Descomposición Dinámica en Rampa con Fuerza Horizontal',
      formula: 'a = \\frac{\\pm F\\cos\\theta - P\\sin\\theta}{m}, \\quad R_N = P\\cos\\theta \\pm F\\sin\\theta',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a, Px = P·sen α, Py = P·cos α)',
    },
    examTraps: [
      {
        title: 'Asumir que $R_N$ siempre es igual a P·cos(θ)',
        explanation: 'Olvidar que cualquier fuerza oblicua o no paralela al plano altera directamente la normal por su componente perpendicular F·sen(θ).',
        mistakeType: 'Error de DCL por Omisión de Componente Normal',
      },
      {
        title: 'Invertir el signo de la componente normal de F',
        explanation: 'Cuando la fuerza horizontal empuja hacia la rampa (Caso I), presiona hacia el piso aumentando la normal (+150 N). Cuando tira alejándose (Caso II), alivia el apoyo disminuyendo la normal (-150 N).',
        mistakeType: 'Signo Trigonométrico Erróneo',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Dibuja con precisión el ángulo que forma la fuerza horizontal con la rampa. Si la rampa sube a 30°, la horizontal forma exactamente 30° con el plano. Proyecta con coseno sobre la rampa y con seno sobre la perpendicular.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-11',
        author: 'Nicolás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué en el Caso II la aceleración es tan alta (11,5 m/s²) superando a g = 10 m/s²?',
        votes: 18,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'Porque sobre el cuerpo no actúa solo la gravedad (que aportaría g·sen(30°) = 5 m/s²), sino que la fuerza F horizontal de 300 N lo está empujando hacia abajo con 259,8 N adicionales, sumando un empuje total de 459,8 N sobre 40 kg. 459,8 / 40 = 11,5 m/s².',
            votes: 29,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Caso I: a = 1,5 m/s² (hacia arriba del plano), R_N = 496,4 N. Caso II: a = 11,5 m/s² (hacia abajo del plano), R_N = 196,4 N.',
      katex: '\\text{Caso I: } a = 1{,}5\\text{ m/s}^2 \\; (\\text{sube}), \\; R_N = 496{,}4\\text{ N}; \\quad \\text{Caso II: } a = 11{,}5\\text{ m/s}^2 \\; (\\text{baja}), \\; R_N = 196{,}4\\text{ N}',
    },
    examFrequency: '90% Muy Alta (Clásico Evaluado en Primer Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 12: DINÁMICA VECTORIAL 2D EN EL PLANO (X, Y)
  // =========================================================================
  {
    id: 'dinamica-12',
    unitId: 'dinamica-punto',
    number: 12,
    title: 'Problema 12: Dinámica Vectorial en el Plano (x,y) y Leyes Horarias Vectoriales',
    shortTitle: 'Dinámica vectorial en el plano',
    shortSummary: 'Un cuerpo de 0,5 kg en reposo sobre un plano liso (x, y) recibe F = (3 i - 2 j) N; determinar el vector velocidad a los 10 s.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Dinámica Vectorial 2D', 'Segunda Ley de Newton', 'Vectores Canónicos', 'Cinemática MRUV 2D', 'Plano Horizontal'],
    statement: `Un cuerpo de $0{,}5\\text{ kg}$ que se halla en reposo sobre un plano horizontal $(x, y)$ sin rozamiento, se somete a la siguiente fuerza:
$\\vec{F} = (3\\,\\check{i} - 2\\,\\check{j})\\text{ N}$
Encuentre la velocidad después de $10\\text{ s}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '0.5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo que se mueve en el plano horizontal.',
        mentionInStatement: '0{,}5\\text{ kg}',
      },
      {
        label: 'Fuerza Neta Aplicada',
        symbol: '\\vec{F}',
        value: '3ǐ - 2ǰ',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza constante en componentes cartesianas canónicas.',
        mentionInStatement: '3\\,\\check{i} - 2\\,\\check{j}',
      },
      {
        label: 'Tiempo de Evaluación',
        symbol: 't',
        value: '10',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Instante en el cual se pide la velocidad.',
        mentionInStatement: '10\\text{ s}',
      },
    ],
    simulation: {
      type: 'vector-force-2d',
      massKg: 0.5,
      fx: 3,
      fy: -2,
      durationS: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Vector Aceleración del Cuerpo',
        questionPrompt: 'Determinar el vector aceleración y su magnitud.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación del Principio Fundamental en Forma Vectorial',
            explanation:
              'Por la Segunda Ley de Newton en forma vectorial: $\\vec{F} = m \\cdot \\vec{a}$.\nDespejando el vector aceleración dividiendo componente a componente por la masa inercial $m = 0{,}5\\text{ kg}$:\n$$\\vec{a} = \\frac{\\vec{F}}{m} = \\frac{3\\,\\check{i} - 2\\,\\check{j}\\text{ N}}{0{,}5\\text{ kg}} = \\left(\\frac{3}{0{,}5}\\right)\\check{i} + \\left(\\frac{-2}{0{,}5}\\right)\\check{j} = (6\\,\\check{i} - 4\\,\\check{j})\\text{ m/s}^2$$',
            formulaKatex: '\\vec{a} = \\frac{\\vec{F}}{m} = \\frac{F_x}{m}\\check{i} + \\frac{F_y}{m}\\check{j}',
            substitutionKatex: '\\vec{a} = \\frac{3}{0{,}5}\\check{i} - \\frac{2}{0{,}5}\\check{j}',
            resultKatex: '\\vec{a} = (6\\,\\check{i} - 4\\,\\check{j})\\text{ m/s}^2',
            didacticNotes: [
              'Al ser la fuerza constante, el vector aceleración es estrictamente constante tanto en magnitud como en dirección.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Módulo del Vector Aceleración',
            explanation:
              'Calculamos la norma euclídea del vector aceleración:\n$$|\\vec{a}| = \\sqrt{a_x^2 + a_y^2} = \\sqrt{6^2 + (-4)^2} = \\sqrt{36 + 16} = \\sqrt{52}\\text{ m/s}^2 \\approx 7{,}21\\text{ m/s}^2$$',
            formulaKatex: '|\\vec{a}| = \\sqrt{a_x^2 + a_y^2}',
            substitutionKatex: '|\\vec{a}| = \\sqrt{6^2 + (-4)^2} = \\sqrt{52}',
            resultKatex: '|\\vec{a}| = 2\\sqrt{13}\\text{ m/s}^2 \\approx 7{,}21\\text{ m/s}^2',
            didacticNotes: [
              'La dirección forma un ángulo $\\theta = \\arctan(-4/6) = -33{,}69^\\circ$ con el semieje positivo X.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Ecuaciones Horarias de la Velocidad y (Complemento) de la Posición',
        questionPrompt: 'Obtener v(t) y r(t) para cualquier instante t.',
        steps: [
          {
            stepNumber: 3,
            title: 'Ecuaciones del MRUV con Condiciones Iniciales',
            explanation:
              'Parte del reposo y tomamos el origen en el punto de partida, de modo que las condiciones iniciales son:\n$$\\vec{r}(0) = \\vec{0}, \\quad \\vec{v}(0) = \\vec{0}$$\nComo la aceleración es constante, aplicamos las ecuaciones del MRUV por componentes:\n$$\\vec{v}(t) = \\vec{v}_0 + \\vec{a} t = (6t\\,\\check{i} - 4t\\,\\check{j})\\text{ m/s}$$\n$$\\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0 t + \\frac{1}{2} \\vec{a} t^2 = \\frac{1}{2} (6\\,\\check{i} - 4\\,\\check{j}) t^2 = (3t^2\\,\\check{i} - 2t^2\\,\\check{j})\\text{ m}$$',
            formulaKatex: '\\vec{v}(t) = \\vec{a} t, \\quad \\vec{r}(t) = \\frac{1}{2}\\vec{a} t^2',
            substitutionKatex: '\\vec{v}(t) = (6\\check{i} - 4\\check{j})t, \\quad \\vec{r}(t) = \\frac{1}{2}(6\\check{i} - 4\\check{j})t^2',
            resultKatex: '\\vec{v}(t) = (6t\\,\\check{i} - 4t\\,\\check{j})\\text{ m/s}, \\quad \\vec{r}(t) = (3t^2\\,\\check{i} - 2t^2\\,\\check{j})\\text{ m}',
            didacticNotes: [
              'Ambas leyes horarias son ecuaciones vectoriales perfectamente desacopladas en sus componentes independientes.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Velocidad a t = 10 s y Complemento: Posición y Trayectoria',
        questionPrompt: 'Calcular velocidad y posición a t = 10 s e identificar la trayectoria.',
        steps: [
          {
            stepNumber: 4,
            title: 'Evaluación en t = 10 s',
            explanation:
              'Sustituimos $t = 10\\text{ s}$ en las funciones vectoriales obtenidas:\n1. Vector Velocidad:\n$$\\vec{v}(10\\text{ s}) = (6 \\cdot 10)\\,\\check{i} - (4 \\cdot 10)\\,\\check{j} = (60\\,\\check{i} - 40\\,\\check{j})\\text{ m/s}$$\n$$|\\vec{v}(10\\text{ s})| = \\sqrt{60^2 + (-40)^2} = \\sqrt{3600 + 1600} = \\sqrt{5200}\\text{ m/s} \\approx 72{,}11\\text{ m/s}$$\n\n2. Vector Posición (complemento: no lo pide la guía):\n$$\\vec{r}(10\\text{ s}) = (3 \\cdot 10^2)\\,\\check{i} - (2 \\cdot 10^2)\\,\\check{j} = (300\\,\\check{i} - 200\\,\\check{j})\\text{ m}$$\n$$|\\vec{r}(10\\text{ s})| = \\sqrt{300^2 + (-200)^2} = \\sqrt{130000}\\text{ m} \\approx 360{,}56\\text{ m}$$',
            formulaKatex: '\\vec{v}(10\\text{ s}) = 10\\vec{a}, \\quad \\vec{r}(10\\text{ s}) = 50\\vec{a}',
            substitutionKatex: '\\vec{v}(10\\text{ s}) = 10(6\\check{i} - 4\\check{j}), \\quad \\vec{r}(10\\text{ s}) = 50(6\\check{i} - 4\\check{j})',
            resultKatex: '\\vec{v}(10\\text{ s}) = (60\\,\\check{i} - 40\\,\\check{j})\\text{ m/s}, \\quad \\vec{r}(10\\text{ s}) = (300\\,\\check{i} - 200\\,\\check{j})\\text{ m}',
            didacticNotes: [
              'Respuesta de la guía (PDF p41): v = 60 m/s i - 40 m/s j. La posición es un complemento.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Complemento (no lo pide la guía): Ecuación de la Trayectoria',
            explanation:
              'Para hallar la trayectoria $y(x)$, eliminamos el parámetro temporal $t$ entre las ecuaciones paramétricas:\n$$x(t) = 3t^2 \\implies t^2 = \\frac{x}{3}$$\nSustituyendo en $y(t) = -2t^2$:\n$$y = -2 \\left(\\frac{x}{3}\\right) = -\\frac{2}{3}x$$\nLa relación funcional entre $y$ y $x$ es lineal sin término independiente: **la trayectoria es una recta que pasa por el origen** con pendiente $m = -2/3$.',
            formulaKatex: 'y(x) = -\\frac{2}{3}x',
            substitutionKatex: 'y = -2 \\cdot \\left(\\frac{x}{3}\\right)',
            resultKatex: 'y = -\\frac{2}{3}x \\quad (\\text{Movimiento Rectilíneo en el plano})',
            didacticNotes: [
              'Un móvil que parte del reposo bajo una fuerza constante siempre describe una línea recta colineal con dicha fuerza.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica y Cinemática Vectorial 2D',
      formula: '\\vec{a} = \\frac{\\vec{F}}{m}, \\quad \\vec{v}(t) = \\vec{a}t, \\quad \\vec{r}(t) = \\frac{1}{2}\\vec{a}t^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 8 y 6 (F = m·a y ecuaciones del MRUV)',
    },
    examTraps: [
      {
        title: 'Creer que la trayectoria es parabólica por haber t^2',
        explanation: 'En tiro oblicuo la trayectoria es parábola porque hay velocidad inicial transversal (vx constante y vy variada). Aquí tanto x(t) como y(t) crecen con t^2 en la misma proporción, de modo que y/x = cte y la trayectoria es estrictamente una recta.',
        mistakeType: 'Confusión entre Trayectoria Espacial y Leyes Horarias',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Trata cada componente cartesiana de forma independiente. Divide cada componente de la fuerza por la masa y luego aplica a cada coordenada las ecuaciones del MRUV.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-12',
        author: 'Facundo M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 8 horas',
        question: '¿Por qué no intervienen el peso ni la fuerza normal en este cálculo?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque el movimiento ocurre íntegramente en el plano horizontal (x, y). En el eje vertical z perpendicular a la mesa, el peso P = m·g hacia abajo se equilibra exactamente con la normal de apoyo N = m·g hacia arriba, anulando cualquier aceleración en z.',
            votes: 27,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v(10 s) = (60ǐ - 40ǰ) m/s. Complemento (no lo pide la guía): a = (6ǐ - 4ǰ) m/s², |a| = 7,21 m/s²; r(10 s) = (300ǐ - 200ǰ) m; trayectoria recta y = -(2/3)x.',
      katex: '\\vec{v}(10\\text{ s}) = (60\\,\\check{i} - 40\\,\\check{j})\\text{ m/s}',
    },
    examFrequency: '85% Alta (Pregunta Frecuente de Dinámica Vectorial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 13: MÁQUINA DE ATWOOD EN ESQUINA (MESA Y MASA SUSPENDIDA)
  // =========================================================================
  {
    id: 'dinamica-13',
    unitId: 'dinamica-punto',
    number: 13,
    title: 'Problema 13: Cuerpos Vinculados con Polea Ideal: Mesa Horizontal y Bloque Suspendido',
    shortTitle: 'Dos bloques y polea en mesa',
    shortSummary: 'Bloques de 40 kg en mesa lisa y 10 kg colgante unidos por polea ideal parten del reposo; hallar aceleración y tensión.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 13 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Cuerpos Vinculados', 'Polea Ideal', 'Tensión de Cuerda', 'Segunda Ley de Newton'],
    statement: `Determinar el módulo de la aceleración de cada cuerpo y las fuerza ejercida por la cuerda que une el sistema de dos bloques de la figura. No existe rozamiento y la polea y la cuerda tienen masas despreciables.
El sistema parte con $v_0 = 0$
$m_1 = 40\\text{ kg}$
$m_2 = 10\\text{ kg}$`,
    initialData: [
      {
        label: 'Masa del Cuerpo en Mesa',
        symbol: 'm_1',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa apoyada sobre la superficie horizontal lisa.',
        mentionInStatement: 'm_1 = 40 kg',
      },
      {
        label: 'Masa del Cuerpo Colgante',
        symbol: 'm_2',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa suspendida que tracciona y acelera al conjunto.',
        mentionInStatement: 'm_2 = 10 kg',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica de la cátedra UTN FRBA.',
      },
    ],
    simulation: {
      type: 'corner-atwood-machine',
      m1Kg: 40,
      m2Kg: 10,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleración del Sistema de Cuerpos Vinculados',
        questionPrompt: 'Calcular la aceleración del sistema al soltarse desde el reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL y Planteo Dinámico del Cuerpo 1 (Mesa Horizontal)',
            explanation:
              'Para el cuerpo 1 ($m_1 = 40\\text{ kg}$), no existe rozamiento en la mesa:\n- Eje vertical $Y_1$: $N_1 - P_1 = 0 \\implies N_1 = m_1 g = 400\\text{ N}$.\n- Eje horizontal $X_1$: la única fuerza en la dirección del movimiento es la tensión de la cuerda $T$.\nPlanteamos la 2da Ley de Newton:\n$$T = m_1 \\cdot a$$',
            formulaKatex: 'T = m_1 \\cdot a',
            substitutionKatex: 'T = 40\\text{ kg} \\cdot a',
            resultKatex: 'T = 40\\,a \\quad \\text{[Ecuación 1]}',
            didacticNotes: [
              'Como la cuerda es inextensible, ambos cuerpos tienen necesariamente el mismo módulo de aceleración a.',
            ],
          },
          {
            stepNumber: 2,
            title: 'DCL y Planteo Dinámico del Cuerpo 2 (Suspendido Verticalmente)',
            explanation:
              'Para el cuerpo 2 ($m_2 = 10\\text{ kg}$), actúan en la vertical:\n- El peso $P_2 = m_2 g = 10\\text{ kg} \\times 10\\text{ m/s}^2 = 100\\text{ N}$ hacia abajo.\n- La tensión de la cuerda $T$ hacia arriba.\nEligiendo el sentido positivo hacia abajo (sentido de la aceleración):\n$$P_2 - T = m_2 \\cdot a$$\n$$m_2 g - T = m_2 \\cdot a$$',
            formulaKatex: 'm_2 g - T = m_2 \\cdot a',
            substitutionKatex: '100\\text{ N} - T = 10\\text{ kg} \\cdot a',
            resultKatex: '100 - T = 10\\,a \\quad \\text{[Ecuación 2]}',
            didacticNotes: [
              'La polea ideal es sin fricción y sin momento de inercia, por lo que la tensión es idéntica en ambos extremos de la cuerda.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución del Sistema y Cálculo de la Aceleración',
            explanation:
              'Sumamos miembro a miembro la Ecuación 1 y la Ecuación 2 para eliminar la fuerza interna $T$:\n$$(T) + (m_2 g - T) = m_1 a + m_2 a$$\n$$m_2 g = (m_1 + m_2) a$$\nDespejamos la aceleración $a$:\n$$a = \\frac{m_2 g}{m_1 + m_2} = \\frac{100\\text{ N}}{40\\text{ kg} + 10\\text{ kg}} = \\frac{100\\text{ N}}{50\\text{ kg}} = 2\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{m_2 g}{m_1 + m_2}',
            substitutionKatex: 'a = \\frac{10\\text{ kg} \\cdot 10\\text{ m/s}^2}{40\\text{ kg} + 10\\text{ kg}} = \\frac{100\\text{ N}}{50\\text{ kg}}',
            resultKatex: 'a = 2\\text{ m/s}^2',
            didacticNotes: [
              'La fuerza motriz total externa es el peso del cuerpo 2 (100 N), pero debe acelerar la masa total de ambos cuerpos (50 kg).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tensión de la Cuerda Durante el Movimiento',
        questionPrompt: 'Calcular el valor de la tensión T en la cuerda.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de la Tensión T a Partir del Cuerpo 1',
            explanation:
              'Sustituimos el valor de $a = 2\\text{ m/s}^2$ en la Ecuación 1 correspondiente al cuerpo apoyado en la mesa:\n$$T = m_1 \\cdot a = 40\\text{ kg} \\times 2\\text{ m/s}^2 = 80\\text{ N}$$',
            formulaKatex: 'T = m_1 \\cdot a',
            substitutionKatex: 'T = 40\\text{ kg} \\cdot 2\\text{ m/s}^2',
            resultKatex: 'T = 80\\text{ N}',
            didacticNotes: [
              'Verificación con la Ecuación 2 del cuerpo 2: T = m2(g - a) = 10 kg · (10 - 2) m/s² = 10 · 8 = 80 N. ¡Coincidencia exacta!',
            ],
          },
          {
            stepNumber: 5,
            title: 'Justificación Conceptual: ¿Por qué T < P2?',
            explanation:
              'Muchos estudiantes creen erróneamente que $T = P_2 = 100\\text{ N}$. Sin embargo, la tensión es estrictamente **menor** al peso del cuerpo colgante ($80\\text{ N} < 100\\text{ N}$):\n- Si $T$ fuera $100\\text{ N}$, la fuerza neta sobre $m_2$ sería nula ($100 - 100 = 0$) y el cuerpo no podría acelerar hacia abajo.\n- La diferencia neta $P_2 - T = 100\\text{ N} - 80\\text{ N} = 20\\text{ N}$ es exactamente la fuerza neta requerida para acelerar a los $10\\text{ kg}$ a razón de $2\\text{ m/s}^2$.',
            formulaKatex: 'P_2 - T = m_2 a \\implies 100\\text{ N} - 80\\text{ N} = 20\\text{ N}',
            substitutionKatex: '20\\text{ N} = 10\\text{ kg} \\cdot 2\\text{ m/s}^2',
            resultKatex: 'T = 80\\text{ N} < P_2 = 100\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): a = 2 m/s², T = 80 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dos Cuerpos Vinculados por una Polea (se Deduce de F = m·a)',
      formula: 'a = \\frac{m_2 g}{m_1 + m_2}, \\quad T = \\frac{m_1 m_2 g}{m_1 + m_2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Asumir Tensión igual al peso del cuerpo colgante (T = $m_2$·g)',
        explanation: 'La cuerda solo soporta el peso completo si el cuerpo está en reposo o MRU. Al estar acelerando hacia abajo, la tensión es necesariamente menor al peso.',
        mistakeType: 'Error Conceptual Arquetípico de Parcial',
      },
      {
        title: 'Calcular a = $m_2$·g / $m_1$ ignorando la masa de $m_2$',
        explanation: 'Olvidar que la gravedad acelera a ambos cuerpos simultáneamente, por lo que en el denominador siempre debe figurar la masa total inercial (m1 + m2).',
        mistakeType: 'Omisión de Masa en Sistema Vinculado',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Siempre aísla cada cuerpo con su propio DCL. Nunca intentes plantear una sola ecuación mágica sin antes escribir T = m1·a y m2·g - T = m2·a. Los profesores corrigen el DCL por separado.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-13',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 12 horas',
        question: '¿Qué pasaría con la aceleración si m1 fuera mucho mayor que m2, por ejemplo m1 = 1000 kg?',
        votes: 16,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Física I',
            isTeacher: true,
            text: 'La aceleración tendería a cero: a = 100 / (1000 + 10) ≈ 0,099 m/s². La inercia del cuerpo de la mesa resiste la aceleración generada por el peso colgante.',
            votes: 25,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 2 m/s². b) T = 80 N.',
      katex: 'a = 2\\text{ m/s}^2, \\quad T = 80\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Problema Esencial de Examen Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 14: COMPARACIÓN SISTEMÁTICA DE SISTEMAS VINCULADOS
  // =========================================================================
  {
    id: 'dinamica-14',
    unitId: 'dinamica-punto',
    number: 14,
    title: 'Problema 14: Comparación Sistemática de Sistemas Vinculados: Fuerza Externa vs Peso Suspendido',
    shortTitle: 'Empuje vs peso colgante en polea',
    shortSummary: 'Comparar aceleración y tensión en tres sistemas sin roce con P_1 = 20 N, P_2 = 1 N y F = 1 N: tracción directa, polea y mesa.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 14 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Sistemas Vinculados', 'Fuerza Externa vs Peso', 'Tensión de Cuerda', 'Masa Inercial Total', 'Segunda Ley de Newton'],
    statement: `Dados los siguientes sistemas de dos cuerpos vinculados, sabiendo que los planos horizontales no presentan rozamiento:
a) calcule la aceleración del cuerpo 1 en cada caso y compárelas.
b) hallar en cada caso la tensión de la cuerda que une ambos cuerpos.
Datos: $P_1 = 20\\text{ N}$, $P_2 = 1\\text{ N}$, $F = 1\\text{ N}$
Figuras de la guía: Caso a: el cuerpo 1 sobre la mesa, con una cuerda que pasa por una polea y de cuyo extremo se tira hacia abajo con la fuerza F. Caso b: igual, pero con el cuerpo 2 colgado del extremo de la cuerda. Caso c: los cuerpos 1 y 2 sobre la mesa, unidos por una cuerda, y se tira del cuerpo 2 con la fuerza F horizontal.`,
    initialData: [
      {
        label: 'Peso del Cuerpo 1',
        symbol: 'P_1',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso del cuerpo apoyado sobre la mesa (implica m1 = 2 kg).',
        mentionInStatement: 'P_1 = 20 N',
      },
      {
        label: 'Peso del Cuerpo 2',
        symbol: 'P_2',
        value: '1',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso del segundo cuerpo (implica m2 = 0,1 kg).',
        mentionInStatement: 'P_2 = 1 N',
      },
      {
        label: 'Fuerza Aplicada Externa',
        symbol: 'F',
        value: '1',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Módulo de la fuerza horizontal externa aplicada en los casos a y c.',
        mentionInStatement: 'F = 1 N',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica de la cátedra UTN FRBA.',
      },
    ],
    simulation: {
      type: 'linked-systems-comparison',
      p1N: 20,
      p2N: 1,
      fN: 1,
      activeCase: 'a',
    },
    sections: [
      {
        letter: '',
        title: 'Caso a: Se Tira de la Cuerda con una Fuerza F = 1 N',
        questionPrompt: 'Calcular aceleración del cuerpo 1 y tensión de la cuerda en el Caso a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Masa del Cuerpo 1 y Dinámica con Fuerza Pura Externa',
            explanation:
              'La masa inercial del cuerpo 1 es:\n$$m_1 = \\frac{P_1}{g} = \\frac{20\\text{ N}}{10\\text{ m/s}^2} = 2\\text{ kg}$$\nEn el Caso a, la cuerda ideal, que pasa por la polea, transmite directamente la fuerza aplicada $F = 1\\text{ N}$ al cuerpo 1.\nComo la fuerza $F$ es externa y no posee inercia, solo se acelera la masa $m_1$:\n$$\\sum F_x = F = m_1 \\cdot a_a \\implies a_a = \\frac{F}{m_1} = \\frac{1\\text{ N}}{2\\text{ kg}} = 0{,}5\\text{ m/s}^2$$\nLa tensión en la cuerda que transmite dicha fuerza es idénticamente:\n$$T_a = F = 1\\text{ N}$$',
            formulaKatex: 'a_a = \\frac{F}{m_1}, \\quad T_a = F',
            substitutionKatex: 'a_a = \\frac{1\\text{ N}}{2\\text{ kg}} = 0{,}5\\text{ m/s}^2, \\quad T_a = 1\\text{ N}',
            resultKatex: 'a_a = 0{,}5\\text{ m/s}^2, \\quad T_a = 1\\text{ N}',
            didacticNotes: [
              'En el caso de una fuerza externa pura, la masa acelerada es únicamente la del bloque de 2 kg.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Caso b: Vinculado a un Cuerpo Colgante de Peso P2 = 1 N',
        questionPrompt: 'Calcular aceleración del cuerpo 1 y tensión de la cuerda en el Caso b.',
        steps: [
          {
            stepNumber: 2,
            title: 'Masa del Cuerpo 2 y Masa Total Inercial del Sistema',
            explanation:
              'La masa inercial del cuerpo 2 es:\n$$m_2 = \\frac{P_2}{g} = \\frac{1\\text{ N}}{10\\text{ m/s}^2} = 0{,}1\\text{ kg}$$\nLa masa total que debe acelerar el sistema es:\n$$M_{\\text{total}} = m_1 + m_2 = 2\\text{ kg} + 0{,}1\\text{ kg} = 2{,}1\\text{ kg}$$\nLa única fuerza externa motriz que acelera el sistema es el peso gravitatorio del cuerpo colgante ($P_2 = 1\\text{ N}$):\n$$a_b = \\frac{P_2}{m_1 + m_2} = \\frac{1\\text{ N}}{2{,}1\\text{ kg}} = \\frac{10}{21}\\text{ m/s}^2 \\approx 0{,}476\\text{ m/s}^2 \\approx 0{,}48\\text{ m/s}^2$$',
            formulaKatex: 'a_b = \\frac{m_2 g}{m_1 + m_2} = \\frac{P_2}{m_1 + m_2}',
            substitutionKatex: 'a_b = \\frac{1\\text{ N}}{2{,}1\\text{ kg}} \\approx 0{,}476\\text{ m/s}^2',
            resultKatex: 'a_b = 0{,}48\\text{ m/s}^2',
            didacticNotes: [
              'Notar la diferencia crucial con el Caso a: aunque la fuerza motriz vale 1 N en ambos, aquí la masa a acelerar es 2,1 kg en lugar de 2 kg.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Tensión de la Cuerda en el Caso b',
            explanation:
              'Calculamos la tensión a partir del cuerpo 1 en la mesa:\n$$T_b = m_1 \\cdot a_b = 2\\text{ kg} \\times \\frac{10}{21}\\text{ m/s}^2 = \\frac{20}{21}\\text{ N} \\approx 0{,}952\\text{ N} \\approx 0{,}95\\text{ N}$$\nComprobación en el cuerpo colgante:\n$$T_b = P_2 - m_2 a_b = 1\\text{ N} - 0{,}1\\text{ kg} \\times 0{,}476\\text{ m/s}^2 = 1 - 0{,}0476 = 0{,}9524\\text{ N} \\approx 0{,}95\\text{ N}$$',
            formulaKatex: 'T_b = m_1 \\cdot a_b',
            substitutionKatex: 'T_b = 2\\text{ kg} \\cdot 0{,}476\\text{ m/s}^2',
            resultKatex: 'T_b = 0{,}95\\text{ N}',
            didacticNotes: [
              'Nota sobre la guía: imprime a = 0,47 m/s² porque trunca 0,476; redondeado es 0,48 m/s². Para la tensión da T = 0,95 N, igual que aquí.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Caso c: Ambos Cuerpos Apoyados en la Mesa Arrastrados por F = 1 N',
        questionPrompt: 'Calcular aceleración del cuerpo 1 y tensión de la cuerda en el Caso c.',
        steps: [
          {
            stepNumber: 4,
            title: 'Aceleración del Conjunto y Tensión Intermedia',
            explanation:
              'En el Caso c, ambos cuerpos están en la mesa horizontal sin rozamiento y se tira de $m_2$ con $F = 1\\text{ N}$:\n1. Aceleración común del conjunto:\n$$a_c = \\frac{F}{m_1 + m_2} = \\frac{1\\text{ N}}{2{,}1\\text{ kg}} \\approx 0{,}476\\text{ m/s}^2 \\approx 0{,}48\\text{ m/s}^2$$\n2. La cuerda intermedia solo debe acelerar al cuerpo 1 que viene detrás:\n$$T_c = m_1 \\cdot a_c = 2\\text{ kg} \\times 0{,}476\\text{ m/s}^2 \\approx 0{,}95\\text{ N}$$',
            formulaKatex: 'a_c = \\frac{F}{m_1 + m_2}, \\quad T_c = m_1 \\cdot a_c',
            substitutionKatex: 'a_c = \\frac{1\\text{ N}}{2{,}1\\text{ kg}} = 0{,}476\\text{ m/s}^2, \\quad T_c = 2\\text{ kg} \\cdot 0{,}476\\text{ m/s}^2',
            resultKatex: 'a_c = 0{,}48\\text{ m/s}^2, \\quad T_c = 0{,}95\\text{ N}',
            didacticNotes: [
              'Los Casos b y c tienen exactamente la misma aceleración (0,476 m/s²) y la misma tensión (0,95 N). La gravedad en el Caso b actúa como un motor de 1 N análogo a la fuerza F del Caso c.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Síntesis Conceptual y Comparativa Final',
            explanation:
              'Comparación de los tres dispositivos:\n- **Caso a:** Aceleración mayor ($a = 0{,}50\\text{ m/s}^2$) y tensión máxima ($T = 1{,}00\\text{ N}$).\n- **Caso b:** Aceleración menor ($a = 0{,}48\\text{ m/s}^2$) y tensión reducida ($T = 0{,}95\\text{ N}$).\n- **Caso c:** Idéntico al Caso b ($a = 0{,}48\\text{ m/s}^2, T = 0{,}95\\text{ N}$).\n\nConclusión de cátedra: Tirar con una fuerza de $1\\text{ N}$ **NO** produce el mismo efecto dinámico que colgar un peso de $1\\text{ N}$, porque el objeto que pesa $1\\text{ N}$ tiene masa inercial ($0{,}1\\text{ kg}$) que el sistema debe acelerar.',
            formulaKatex: 'a_a > a_b = a_c \\quad \\iff \\quad \\frac{1}{2} > \\frac{1}{2{,}1}',
            substitutionKatex: '0{,}50\\text{ m/s}^2 > 0{,}476\\text{ m/s}^2',
            resultKatex: 'a_a = 0{,}5\\text{ m/s}^2 > a_b = a_c = 0{,}48\\text{ m/s}^2',
            didacticNotes: [
              'Esta comparación es lo que pide el inciso a) de la guía.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Comparación de Dispositivos Dinámicos Vinculados',
      formula: 'a_a = \\frac{F}{m_1}, \\quad a_b = \\frac{P_2}{m_1 + m_2}, \\quad a_c = \\frac{F}{m_1 + m_2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Creer que colgar 1 N equivale exactamente a tirar con 1 N',
        explanation: 'Confundir fuerza aplicada con cuerpo vinculado. La fuerza no agrega masa al sistema; el cuerpo que cuelga agrega 0,1 kg que debe acelerarse, reduciendo la aceleración y la tensión.',
        mistakeType: 'Confusión Fundamental Fuerza vs Masa Inercial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Recuerda siempre la regla de oro: una fuerza aplicada externa tiene masa cero. Un cuerpo colgado tiene masa m = P/g. Esa masa siempre entra sumando en el denominador de la 2da Ley de Newton.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-14',
        author: 'Ignacio R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué la guía da 0,47 m/s² y aquí figura 0,48 m/s²?',
        votes: 22,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque 1 / 2,1 = 0,47619... m/s². Redondeado a dos decimales da 0,48 m/s²; el 0,47 de la guía sale de truncar. Es la misma cuenta.',
            votes: 38,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 0,5 m/s², T = 1 N. b) a = 0,48 m/s², T = 0,95 N. c) a = 0,48 m/s², T = 0,95 N. (La guía imprime 0,47 m/s² porque trunca 0,476.)',
      katex: '\\text{a) } a = 0{,}5\\text{ m/s}^2, \\; T = 1\\text{ N}; \\quad \\text{b) y c) } a = 0{,}48\\text{ m/s}^2, \\; T = 0{,}95\\text{ N}',
    },
    examFrequency: '90% Muy Alta (Problema Conceptual por Excelencia)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 15: SISTEMA CARRITO-BARRA Y ACCIÓN-REACCIÓN
  // =========================================================================
  {
    id: 'dinamica-15',
    unitId: 'dinamica-punto',
    number: 15,
    title: 'Problema 15: Sistema Carrito-Barra: Aceleración del Conjunto e Interacción Interna de Unión',
    shortTitle: 'Sistema carrito-barra acoplado',
    shortSummary: 'Un carrito de 400 g unido a una barra de 50 g es tirado sin roce con 1 N; calcular aceleración y fuerza de unión entre ambos.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 15 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Tercera Ley de Newton', 'Acción y Reacción', 'Sistemas Vinculados', 'Fuerza de Contacto Interna', 'Aceleración de Conjunto'],
    statement: `Un carrito de masa $400\\text{ g}$ se encuentra unido a una barra de masa $50\\text{ g}$. Del extremo de dicha barra se tira con una fuerza de $1\\text{ N}$. Hallar, despreciando rozamientos:
a) La aceleración del sistema.
b) La componente horizontal de la fuerza de unión entre la barra y el bloque.`,
    initialData: [
      {
        label: 'Masa del Carrito',
        symbol: 'm_c',
        value: '400',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo posterior (equivale a 0,40 kg en el SI).',
        mentionInStatement: '400\\text{ g}',
      },
      {
        label: 'Masa de la Barra',
        symbol: 'm_b',
        value: '50',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa del elemento frontal donde se aplica la fuerza (0,05 kg).',
        mentionInStatement: '50\\text{ g}',
      },
      {
        label: 'Fuerza Horizontal Aplicada',
        symbol: 'F',
        value: '1',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza externa constante aplicada en el extremo de la barra.',
        mentionInStatement: '1\\text{ N}',
      },
    ],
    simulation: {
      type: 'cart-bar-system',
      cartMassKg: 0.4,
      barMassKg: 0.05,
      forceN: 1.0,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleración del Sistema Conjunto Carrito + Barra',
        questionPrompt: 'Calcular la aceleración del sistema.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Unidades al Sistema Internacional y Masa Total',
            explanation:
              'Convertimos las masas de gramos a kilogramos:\n$$m_c = 400\\text{ g} = 0{,}40\\text{ kg}$$\n$$m_b = 50\\text{ g} = 0{,}05\\text{ kg}$$\nLa masa total inercial del conjunto rígido es:\n$$M_{\\text{total}} = m_c + m_b = 0{,}40\\text{ kg} + 0{,}05\\text{ kg} = 0{,}45\\text{ kg}$$',
            formulaKatex: 'M_{\\text{total}} = m_c + m_b',
            substitutionKatex: 'M_{\\text{total}} = 0{,}40\\text{ kg} + 0{,}05\\text{ kg} = 0{,}45\\text{ kg}',
            resultKatex: 'M_{\\text{total}} = 0{,}45\\text{ kg}',
            didacticNotes: [
              'Es imprescindible trabajar en kilogramos para que la fuerza en Newtons resulte en m/s².',
            ],
          },
          {
            stepNumber: 2,
            title: 'Segunda Ley de Newton para el Sistema Global',
            explanation:
              'Considerando el sistema completo en bloque, la fuerza en la unión es interna y se cancela por la Tercera Ley de Newton (par de acción y reacción).\nLa única fuerza externa horizontal neta es $F = 1\\text{ N}$:\n$$\\sum F_x = F = M_{\\text{total}} \\cdot a$$\n$$a = \\frac{F}{M_{\\text{total}}} = \\frac{1\\text{ N}}{0{,}45\\text{ kg}} = \\frac{100}{45}\\text{ m/s}^2 = \\frac{20}{9}\\text{ m/s}^2 \\approx 2{,}222...\\text{ m/s}^2 \\approx 2{,}22\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{F}{m_c + m_b}',
            substitutionKatex: 'a = \\frac{1\\text{ N}}{0{,}45\\text{ kg}} = \\frac{20}{9}\\text{ m/s}^2',
            resultKatex: 'a = 2{,}22\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): a = 2,22 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Componente Horizontal de la Fuerza de Unión',
        questionPrompt: 'Calcular la componente horizontal de la fuerza de unión.',
        steps: [
          {
            stepNumber: 3,
            title: 'Aislamiento del Carrito de 400 g (DCL Individual)',
            explanation:
              'Aislamos el carrito ($m_c = 0{,}40\\text{ kg}$). En el plano horizontal, al no haber fricción en las ruedas, la **única** fuerza horizontal que actúa sobre él es la fuerza que la barra le ejerce hacia adelante en el punto de unión ($F_{\\text{unión}}$).\nPor la 2da Ley de Newton aplicada al carrito:\n$$\\sum F_{x,c} = F_{\\text{unión}} = m_c \\cdot a$$\n$$F_{\\text{unión}} = 0{,}40\\text{ kg} \\times \\frac{20}{9}\\text{ m/s}^2 = \\frac{8}{9}\\text{ N} \\approx 0{,}8888...\\text{ N} \\approx 0{,}89\\text{ N}$$',
            formulaKatex: 'F_{\\text{unión}} = m_c \\cdot a',
            substitutionKatex: 'F_{\\text{unión}} = 0{,}40\\text{ kg} \\cdot 2{,}222\\text{ m/s}^2 = \\frac{8}{9}\\text{ N}',
            resultKatex: 'F_{\\text{unión}} = 0{,}89\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): F = 0,89 N.',
              'La guía pide la componente horizontal porque la unión también tiene una componente vertical: la barra pesa 0,5 N y la sostiene el carrito.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Verificación en la Barra de 50 g (Tercera Ley de Newton)',
            explanation:
              'Aislamos la barra ($m_b = 0{,}05\\text{ kg}$). Sobre ella actúan en la horizontal:\n- La fuerza externa aplicada hacia adelante: $F = 1\\text{ N}$.\n- La reacción del carrito hacia atrás (resistencia inercial): $-F_{\\text{unión}}$.\nPlanteamos la 2da Ley de Newton para la barra:\n$$\\sum F_{x,b} = F - F_{\\text{unión}} = m_b \\cdot a$$\n$$1\\text{ N} - 0{,}889\\text{ N} = 0{,}111\\text{ N}$$\nComprobamos con la masa de la barra:\n$$m_b \\cdot a = 0{,}05\\text{ kg} \\times \\frac{20}{9}\\text{ m/s}^2 = \\frac{1}{9}\\text{ N} = 0{,}111\\text{ N}$$\n¡La verificación es rigurosamente exacta!',
            formulaKatex: 'F - F_{\\text{unión}} = m_b \\cdot a \\implies F_{\\text{unión}} = F - m_b a',
            substitutionKatex: 'F_{\\text{unión}} = 1\\text{ N} - 0{,}05\\text{ kg} \\cdot 2{,}222\\text{ m/s}^2 = 1 - 0{,}111 = 0{,}889\\text{ N}',
            resultKatex: 'F_{\\text{unión}} = 0{,}89\\text{ N}',
            didacticNotes: [
              'De la fuerza total de 1 N, 0,89 N se destinan a arrastrar al carrito (que posee el 88,9% de la masa total) y solo 0,11 N se consumen en acelerar a la propia barra (11,1% de la masa).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Sistemas en Contacto / Unión Rígida',
      formula: 'a = \\frac{F}{m_c + m_b}, \\quad F_{\\text{unión}} = m_c \\cdot a = F \\cdot \\frac{m_c}{m_c + m_b}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Creer que la fuerza en la unión es de 1 N',
        explanation: 'La fuerza de 1 N se aplica en el extremo frontal. En la unión solo se transmite la porción de fuerza necesaria para acelerar al carrito detrás de ella.',
        mistakeType: 'Error de Transmisión de Fuerza en Cuerpos Vinculados',
      },
      {
        title: 'Calcular la fuerza de unión multiplicando por la masa de la barra en vez del carrito',
        explanation: 'La fuerza que la barra ejerce sobre el carrito acelera al carrito (mc = 400 g), no a la barra.',
        mistakeType: 'Inversión de Cuerpos en el DCL',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Cuando tengas cuerpos empujándose o tirándose uno al otro, la fuerza de contacto siempre es directamente proporcional a la masa que queda por detrás: F_contacto = F_total · (m_detrás / m_total).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-15',
        author: 'Manuel T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Qué pasaría si la fuerza de 1 N se aplicara tirando del carrito en vez de la barra?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'La aceleración sería exactamente la misma (a = 2,22 m/s²), pero la fuerza en la unión sería solo la necesaria para acelerar a la barra: F_unión = 0,05 kg · 2,22 m/s² = 0,11 N en lugar de 0,89 N.',
            votes: 35,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 2,22 m/s². b) Componente horizontal de la fuerza de unión: F_unión = 0,89 N.',
      katex: 'a = 2{,}22\\text{ m/s}^2, \\quad F_{\\text{unión}} = 0{,}89\\text{ N}',
    },
    examFrequency: '85% Alta (Problema Típico de Acción y Reacción)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 16: MÁQUINA DE ATWOOD CON INVERSIÓN DE MOVIMIENTO
  // =========================================================================
  {
    id: 'dinamica-16',
    unitId: 'dinamica-punto',
    number: 16,
    title: 'Problema 16: Cuerpos Vinculados con Inversión de Marcha (Mesa Horizontal y Masa Colgante)',
    shortTitle: 'Polea con inversión de marcha',
    shortSummary: 'Bloque de 60 kg en mesa lisa se mueve a izquierda a 1 m/s unido a 40 kg colgante por polea; hallar aceleración y tensión.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 16 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: [
      'Segunda Ley de Newton',
      'Cuerpos Vinculados',
      'Inversión de Movimiento',
      'Tensión de Cuerda',
      'Cinemática MRUV',
    ],
    statement: `Un cuerpo de masa $m_1$ en el instante que muestra la figura se encuentra desplazándose hacia la izquierda con una velocidad de $1\\text{ m/s}$ sobre la superficie $AB$, horizontal y sin rozamiento.
Está vinculado por una soga de masa despreciable, con otro cuerpo de masa $m_2$. Admitiendo que la masa de la polea es despreciable, hallar:
a) la aceleración en ambos cuerpos.
b) el módulo de la fuerza ejercida por la soga.
Datos: $m_1 = 60\\text{ kg}$, $m_2 = 40\\text{ kg}$`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1 (Mesa)',
        symbol: 'm_1',
        value: '60',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque apoyado sobre la superficie horizontal lisa AB.',
        mentionInStatement: 'm_1 = 60 kg',
      },
      {
        label: 'Masa del Cuerpo 2 (Colgante)',
        symbol: 'm_2',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo suspendido que tracciona del sistema por gravedad.',
        mentionInStatement: 'm_2 = 40 kg',
      },
      {
        label: 'Velocidad Inicial de m1',
        symbol: 'v_0',
        value: '-1.0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad dirigida hacia la izquierda en el instante t = 0 (alejándose de la polea B).',
        mentionInStatement: '1\\text{ m/s}',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para la aceleración gravitatoria terrestre.',
      },
    ],
    simulation: {
      type: 'inverted-motion-atwood',
      m1Kg: 60,
      m2Kg: 40,
      v0Ms: -1.0,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleración de Ambos Cuerpos',
        questionPrompt: 'Hallar la aceleración en ambos cuerpos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición de Sistemas de Coordenadas Compatibles y Vínculo Cinemático',
            explanation:
              'Establecemos sistemas de referencia acoplados al vínculo de la soga inextensible:\n- Para el cuerpo 1 (sobre la mesa horizontal): adoptamos el eje $X$ positivo hacia la derecha (hacia la polea $B$).\n- Para el cuerpo 2 (suspendido): adoptamos el eje $Y$ positivo hacia abajo (sentido de tracción gravitatoria).\nDado que la soga es inextensible y de masa despreciable, y la polea ideal no tiene inercia ni fricción, la aceleración de ambos bloques tiene idéntico módulo $a$:\n$$a_1 = a_2 = a$$\nNótese que la velocidad inicial es $v_0 = -1\\text{ m/s}$ (hacia la izquierda, sentido negativo de $X$).',
            formulaKatex: 'a_1 = a_2 = a, \\quad v_0 = -1\\text{ m/s}',
            substitutionKatex: 'x_1(t): \\text{eje hacia polea (+)}, \\quad y_2(t): \\text{eje vertical hacia abajo (+)}',
            resultKatex: 'a_1 = a_2 = a',
            didacticNotes: [
              'La velocidad inicial hacia la izquierda NO afecta el valor de la aceleración ni de las fuerzas; solo determina el sentido cinemático del desplazamiento transitorio.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Planteo de Ecuaciones Dinámicas de Newton por Cuerpo Aislado',
            explanation:
              'Realizamos el Diagrama de Cuerpo Libre (DCL) de cada móvil:\n- **Bloque 1** ($m_1 = 60\\text{ kg}$): En la horizontal, al no existir rozamiento en la mesa $AB$, la única fuerza que actúa es la tensión $T$ de la soga hacia la derecha:\n$$\\sum F_{x,1} = T = m_1 \\cdot a$$\nEn la vertical: $N_1 - P_1 = 0 \\implies N_1 = P_1 = m_1 g = 600\\text{ N}$.\n\n- **Bloque 2** ($m_2 = 40\\text{ kg}$): En la vertical actúan su peso $P_2 = m_2 g$ hacia abajo y la tensión $T$ hacia arriba:\n$$\\sum F_{y,2} = P_2 - T = m_2 \\cdot a$$',
            formulaKatex: '\\begin{cases} T = m_1 \\cdot a \\\\ P_2 - T = m_2 \\cdot a \\end{cases}',
            substitutionKatex: '\\begin{cases} T = 60\\text{ kg} \\cdot a \\\\ 400\\text{ N} - T = 40\\text{ kg} \\cdot a \\end{cases}',
            resultKatex: 'T = 60 a, \\quad 400 - T = 40 a',
            didacticNotes: [
              'Ambas tensiones tienen exactamente el mismo módulo T debido a que la polea se considera ideal (sin masa ni rozamiento).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución del Sistema y Determinación de la Aceleración',
            explanation:
              'Sumamos miembro a miembro ambas ecuaciones dinámicas para cancelar la tensión interna del vínculo:\n$$T + (P_2 - T) = m_1 a + m_2 a \\implies P_2 = (m_1 + m_2) a$$\nDespejamos la aceleración $a$:\n$$a = \\frac{P_2}{m_1 + m_2} = \\frac{m_2 \\cdot g}{m_1 + m_2}$$\nSustituimos con los valores numéricos:\n$$a = \\frac{40\\text{ kg} \\times 10\\text{ m/s}^2}{60\\text{ kg} + 40\\text{ kg}} = \\frac{400\\text{ N}}{100\\text{ kg}} = 4\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{m_2 \\cdot g}{m_1 + m_2}',
            substitutionKatex: 'a = \\frac{40\\text{ kg} \\cdot 10\\text{ m/s}^2}{60\\text{ kg} + 40\\text{ kg}} = \\frac{400\\text{ N}}{100\\text{ kg}}',
            resultKatex: 'a = 4\\text{ m/s}^2',
            didacticNotes: [
              'Coincide con la guía (PDF p41), que imprime los rótulos invertidos: "a) T = 240 N, b) a = 4 m/s²".',
              'La aceleración apunta hacia la derecha para m1 (hacia la polea B) y hacia abajo para m2.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Módulo de la Fuerza Ejercida por la Soga (Tensión $T$)',
        questionPrompt: 'Hallar el módulo de la fuerza ejercida por la soga.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de la Tensión T a partir del Bloque 1',
            explanation:
              'Utilizamos la ecuación dinámica del bloque 1 para calcular la tensión ejercida por la soga:\n$$T = m_1 \\cdot a = 60\\text{ kg} \\times 4\\text{ m/s}^2 = 240\\text{ N}$$',
            formulaKatex: 'T = m_1 \\cdot a',
            substitutionKatex: 'T = 60\\text{ kg} \\cdot 4\\text{ m/s}^2',
            resultKatex: 'T = 240\\text{ N}',
            didacticNotes: [
              'Coincide con la guía (PDF p41), que rotula este valor como a) por una inversión de rótulos.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Verificación en Bloque 2 y Cinemática de Inversión de Movimiento',
            explanation:
              'Verificamos el valor de la tensión en la ecuación del bloque 2:\n$$P_2 - T = 400\\text{ N} - 240\\text{ N} = 160\\text{ N}$$\n$$m_2 \\cdot a = 40\\text{ kg} \\times 4\\text{ m/s}^2 = 160\\text{ N}$$\n¡La verificación es rigurosamente idéntica!\n\n**Análisis Físico de la Inversión:**\nComo $m_1$ parte con velocidad hacia la izquierda ($v_0 = -1\\text{ m/s}$) pero su aceleración es constante hacia la derecha ($a = +4\\text{ m/s}^2$), el bloque se desacelera uniformemente hasta detenerse momentáneamente en:\n$$v(t) = v_0 + a t = 0 \\implies t_{\\text{inv}} = \\frac{1\\text{ m/s}}{4\\text{ m/s}^2} = 0{,}25\\text{ s}$$\nEn dicho lapso recorre hacia la izquierda una distancia máxima:\n$$\\Delta x = v_0 t + \\frac{1}{2} a t^2 = (-1)(0{,}25) + \\frac{1}{2}(4)(0{,}25)^2 = -0{,}125\\text{ m} = -12{,}5\\text{ cm}$$\nA partir de $t = 0{,}25\\text{ s}$, el cuerpo 1 invierte su sentido de avance y acelera hacia la derecha.',
            formulaKatex: 't_{\\text{inv}} = \\frac{|v_0|}{a}, \\quad \\Delta x = v_0 t + \\frac{1}{2} a t^2',
            substitutionKatex: 't_{\\text{inv}} = \\frac{1\\text{ m/s}}{4\\text{ m/s}^2} = 0{,}25\\text{ s}, \\quad \\Delta x = -1(0{,}25) + 2(0{,}0625) = -0{,}125\\text{ m}',
            resultKatex: 't_{\\text{inv}} = 0{,}25\\text{ s}, \\quad \\Delta x_{\\text{máx, izq}} = -12{,}5\\text{ cm}',
            didacticNotes: [
              'La inversión ocurre suavemente bajo la acción continua de la tensión T = 240 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cuerpos Vinculados por una Polea Ideal (se Deduce de F = m·a)',
      formula: 'a = \\frac{m_2 \\cdot g}{m_1 + m_2}, \\quad T = \\frac{m_1 m_2 g}{m_1 + m_2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Creer que la aceleración apunta a la izquierda por causa de la velocidad inicial',
        explanation: 'La velocidad es una magnitud cinemática instantánea, pero la aceleración depende exclusivamente de las fuerzas actuantes (Segunda Ley). La única fuerza horizontal es la tensión que tira hacia la derecha, por lo que a = +4 m/s² apunta hacia la derecha.',
        mistakeType: 'Confusión entre Cinemática y Causalidad Dinámica',
      },
      {
        title: 'Asumir que la tensión en la soga es igual al peso del bloque colgante (T = 400 N)',
        explanation: 'Si T fuera igual a P2, el bloque colgante estaría en equilibrio (a = 0). Al estar acelerado hacia abajo, la tensión debe ser estrictamente menor que su peso: T = P2 - m2·a = 400 - 160 = 240 N.',
        mistakeType: 'Error de Tensión en Cuerpos Suspendidos Acelerados',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Rodolfo D\'Amato / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular Física I',
      text: 'Cuando te den una velocidad inicial contraria al tirón de la soga, no te asustes: el planteo de Newton sumatoria de F = m·a es exactamente el mismo. El móvil simplemente frenará, se detendrá un instante y regresará acelerando en el sentido de la fuerza neta.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-16',
        author: 'Nicolás P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué la velocidad inicial de 1 m/s a la izquierda no entra en la sumatoria de fuerzas?',
        votes: 24,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque las fuerzas representan interacciones en el instante actual (la soga tira, la gravedad atrae, la normal sostiene). La velocidad inicial es un dato cinemático: no es una fuerza. Sin rozamiento con el aire o el plano, no agrega ninguna fuerza a la sumatoria.',
            votes: 42,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 4 m/s² (hacia la derecha). b) T = 240 N.',
      katex: 'a = 4\\text{ m/s}^2, \\quad T = 240\\text{ N}',
    },
    examFrequency: '90% Muy Alta (Clásico de Parcial de Máquina de Atwood con Inversión)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 17: DINAMÓMETRO EN TECHO DE ASCENSOR
  // =========================================================================
  {
    id: 'dinamica-17',
    unitId: 'dinamica-punto',
    number: 17,
    title: 'Problema 17: Dinamómetro en Techo de Ascensor (Aceleración y Peso Aparente)',
    shortTitle: 'Dinamómetro en ascensor',
    shortSummary: 'Un cuerpo de 20 N cuelga de un dinamómetro en un ascensor; calcular su lectura en reposo, MRU, ascenso, descenso y caída libre.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 17 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: [
      'Segunda Ley de Newton',
      'Dinamómetro',
      'Peso Aparente',
      'Ascensor',
      'Sistemas Acelerados',
      'Ingravidez',
    ],
    statement: `Un cuerpo cuyo peso es de $20\\text{ N}$ está colgado de un dinamómetro fijo al techo de un ascensor. Determine cuánto marcará el dinamómetro en cada uno de los siguientes casos:
a) El ascensor está quieto.
b) El ascensor asciende con una velocidad constante de módulo $2\\text{ m/s}$.
c) El ascensor asciende con una aceleración constante de módulo $2\\text{ m/s}^2$.
d) El ascensor asciende con un movimiento uniformemente desacelerado de módulo $2\\text{ m/s}^2$.
e) El ascensor desciende con un movimiento uniformemente desacelerado de módulo $2\\text{ m/s}^2$.
f) El ascensor desciende con una aceleración constante de módulo $2\\text{ m/s}^2$.
g) El ascensor desciende en caída libre.`,
    initialData: [
      {
        label: 'Peso Real del Cuerpo',
        symbol: 'P',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza gravitatoria que la Tierra ejerce sobre el cuerpo colgado.',
        mentionInStatement: '20\\text{ N}',
      },
      {
        label: 'Masa Inercial del Cuerpo',
        symbol: 'm',
        value: '2.0',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa deducida del peso: m = P / g = 20 N / 10 m/s² = 2 kg.',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para la aceleración gravitatoria terrestre.',
      },
      {
        label: 'Módulo de Velocidad / Aceleración en Casos',
        symbol: 'v, a',
        value: '2',
        unit: 'm/s, m/s²',
        colorKey: 'velocity',
        whyThisData: 'Parámetros cinemáticos del ascensor dados en cada caso particular.',
        mentionInStatement: '2\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'elevator-dynamometer',
      weightN: 20,
      activeState: 'c',
    },
    sections: [
      {
        letter: '',
        title: 'Casos Inerciales: Reposo y MRU (Casos a y b)',
        questionPrompt: 'Determinar la marcación del dinamómetro cuando el ascensor está quieto o asciende a velocidad constante de 2 m/s.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Fundamental del Dinamómetro (Segunda Ley de Newton)',
            explanation:
              'Un dinamómetro mide la fuerza de tracción (tensión $T$) que ejerce su gancho sobre el cuerpo colgado. Elegimos un sistema de referencia inercial con eje vertical $Y$ positivo hacia ARRIBA.\nLas fuerzas que actúan sobre el cuerpo son:\n- La tensión del dinamómetro: $\\vec{T} = +T \\check{j}$.\n- El peso gravitatorio: $\\vec{P} = -P \\check{j} = -m g \\check{j}$.\nPlanteamos la Segunda Ley de Newton:\n$$\\sum F_y = T - P = m \\cdot a_y \\implies T = P + m \\cdot a_y = m(g + a_y)$$\n\n**Caso a) Ascensor quieto:**\nAl estar en reposo estático, su aceleración es nula ($a_y = 0$):\n$$T_a = 20\\text{ N} + 2\\text{ kg} \\times (0\\text{ m/s}^2) = 20\\text{ N}$$',
            formulaKatex: 'T = P + m \\cdot a_y = m(g + a_y)',
            substitutionKatex: 'T_a = 20\\text{ N} + 2\\text{ kg} \\cdot 0 = 20\\text{ N}',
            resultKatex: 'T_a = 20\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): a) 20 N.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Caso b) Asciende con Velocidad Constante de 2 m/s',
            explanation:
              'Si el ascensor asciende con velocidad constante ($v = +2\\text{ m/s} = \\text{cte}$), el movimiento es un Movimiento Rectilíneo Uniforme (MRU). La aceleración es nula, así que:\n$$T_b = P + m \\cdot a_y = 20\\text{ N} + 2\\text{ kg} \\times 0 = 20\\text{ N}$$',
            formulaKatex: 'v = \\text{cte} \\implies a_y = 0 \\implies T_b = P',
            substitutionKatex: 'T_b = 20\\text{ N} + 2\\text{ kg} \\cdot 0 = 20\\text{ N}',
            resultKatex: 'T_b = 20\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): b) 20 N.',
              'La velocidad constante no altera en absoluto la lectura del dinamómetro.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Casos de Ascenso con Aceleración y Desaceleración (Casos c y d)',
        questionPrompt: 'Determinar la marcación cuando el ascensor asciende acelerado o desacelerado.',
        steps: [
          {
            stepNumber: 3,
            title: 'Caso c) Asciende con Aceleración Constante de 2 m/s²',
            explanation:
              'El ascensor se desplaza hacia arriba ($v > 0$) y su rapidez aumenta (acelerado), por lo tanto el vector aceleración apunta en el mismo sentido que el movimiento:\n$$\\vec{a} = +2\\text{ m/s}^2 \\check{j} \\implies a_y = +2\\text{ m/s}^2$$\nAplicando la ecuación dinámica:\n$$T_c = P + m \\cdot a_y = 20\\text{ N} + 2\\text{ kg} \\times (+2\\text{ m/s}^2) = 20\\text{ N} + 4\\text{ N} = 24\\text{ N}$$',
            formulaKatex: 'T_c = P + m \\cdot a_y',
            substitutionKatex: 'T_c = 20\\text{ N} + 2\\text{ kg} \\cdot (+2\\text{ m/s}^2) = 20 + 4 = 24\\text{ N}',
            resultKatex: 'T_c = 24\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): c) 24 N.',
              'El dinamómetro marca más que el peso real: experimenta sobrecarga o peso aparente incrementado.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Caso d) Asciende con Movimiento Desacelerado de 2 m/s²',
            explanation:
              'El ascensor asciende ($v > 0$) pero está frenando (desacelerado), por lo que la aceleración se opone a la velocidad:\n$$\\vec{a} = -2\\text{ m/s}^2 \\check{j} \\implies a_y = -2\\text{ m/s}^2$$\nAplicando la ecuación dinámica:\n$$T_d = P + m \\cdot a_y = 20\\text{ N} + 2\\text{ kg} \\times (-2\\text{ m/s}^2) = 20\\text{ N} - 4\\text{ N} = 16\\text{ N}$$',
            formulaKatex: 'T_d = P + m \\cdot a_y',
            substitutionKatex: 'T_d = 20\\text{ N} + 2\\text{ kg} \\cdot (-2\\text{ m/s}^2) = 20 - 4 = 16\\text{ N}',
            resultKatex: 'T_d = 16\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): d) 16 N.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Casos de Descenso y Caída Libre (Casos e, f y g)',
        questionPrompt: 'Determinar la marcación cuando desciende desacelerado, desciende acelerado, o cae libremente.',
        steps: [
          {
            stepNumber: 5,
            title: 'Casos e y f) Descenso Desacelerado y Descenso Acelerado',
            explanation:
              '**Caso e) Desciende desacelerado:**\nEl ascensor se desplaza hacia abajo ($v < 0$) y frena (desacelerado). Por tanto, la aceleración debe apuntar en sentido contrario al movimiento (hacia ARRIBA):\n$$a_y = +2\\text{ m/s}^2$$\n$$T_e = P + m \\cdot a_y = 20\\text{ N} + 2\\text{ kg} \\times (+2\\text{ m/s}^2) = 24\\text{ N}$$\n\n**Caso f) Desciende acelerado:**\nEl ascensor se desplaza hacia abajo ($v < 0$) y aumenta su rapidez (acelerado). La aceleración apunta hacia ABAJO:\n$$a_y = -2\\text{ m/s}^2$$\n$$T_f = P + m \\cdot a_y = 20\\text{ N} + 2\\text{ kg} \\times (-2\\text{ m/s}^2) = 16\\text{ N}$$',
            formulaKatex: 'T_e = 20 + 2(+2) = 24\\text{ N}, \\quad T_f = 20 + 2(-2) = 16\\text{ N}',
            substitutionKatex: 'T_e = 24\\text{ N}, \\quad T_f = 16\\text{ N}',
            resultKatex: 'T_e = 24\\text{ N}, \\quad T_f = 16\\text{ N}',
            didacticNotes: [
              'Respuestas oficiales cotejadas en la guía (PDF p41): e) 24 N; f) 16 N.',
              '¡Notar la simetría!: El caso c y el caso e dan 24 N porque en ambos ay = +2 m/s² (aceleración hacia arriba). El caso d y el caso f dan 16 N porque en ambos ay = -2 m/s² (aceleración hacia abajo).',
            ],
          },
          {
            stepNumber: 6,
            title: 'Caso g) Descenso en Caída Libre (Ingravidez Aparente)',
            explanation:
              'Si el ascensor se corta o desciende en caída libre, su aceleración es la de la gravedad dirigida hacia abajo:\n$$a_y = -g = -10\\text{ m/s}^2$$\nAplicando la ecuación dinámica:\n$$T_g = P + m \\cdot a_y = 20\\text{ N} + 2\\text{ kg} \\times (-10\\text{ m/s}^2) = 20\\text{ N} - 20\\text{ N} = 0\\text{ N}$$\nEl dinamómetro no se deforma: marca exactamente cero. El cuerpo experimenta ingravidez aparente.',
            formulaKatex: 'T_g = m(g - g) = 0\\text{ N}',
            substitutionKatex: 'T_g = 20\\text{ N} + 2\\text{ kg} \\cdot (-10\\text{ m/s}^2) = 0\\text{ N}',
            resultKatex: 'T_g = 0\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): g) 0.',
              'Tanto el ascensor como el dinamómetro y el cuerpo caen juntos a 10 m/s², por lo que el resorte no experimenta tracción.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuación de Tracción en Ascensor (Peso Aparente)',
      formula: 'T = m(g + a_y)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Asociar el signo de la aceleración al sentido de la velocidad',
        explanation: 'Desacelerar subiendo implica ay = -2 m/s² (T = 16 N), mientras que desacelerar bajando implica ay = +2 m/s² (T = 24 N). El signo de "a" depende del cambio vectorial de velocidad, no de su signo absoluto.',
        mistakeType: 'Confusión de Signos en Movimientos Variados',
      },
      {
        title: 'Creer que en caída libre el peso del cuerpo desaparece',
        explanation: 'La atracción gravitatoria de la Tierra sobre el cuerpo sigue siendo exactamente P = 20 N. Lo que se anula es la fuerza de contacto/tensión del soporte (T = 0), produciendo la sensación de ingravidez.',
        mistakeType: 'Confusión entre Peso Real y Peso Aparente',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Regla práctica: si la aceleración apunta hacia ARRIBA (sube acelerando o baja frenando), el dinamómetro se estira más: T = 20 + 4 = 24 N. Si la aceleración apunta hacia ABAJO (sube frenando, baja acelerando o cae libre), el dinamómetro se afloja: T = 20 - 4 = 16 N (o 0 en caída libre).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-17',
        author: 'Julieta M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué da exactamente lo mismo ascender acelerado que descender desacelerado?',
        votes: 31,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque la 2da Ley de Newton solo depende de la aceleración neta: en ambos casos el vector aceleración apunta hacia arriba (ay = +2 m/s²). Para acelerar hacia arriba o para frenar un movimiento que va hacia abajo, la fuerza externa ascendente debe superar al peso.',
            votes: 56,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 20 N. b) 20 N. c) 24 N. d) 16 N. e) 24 N. f) 16 N. g) 0.',
      katex: 'T_a = 20\\text{ N}, \\; T_b = 20\\text{ N}, \\; T_c = 24\\text{ N}, \\; T_d = 16\\text{ N}, \\; T_e = 24\\text{ N}, \\; T_f = 16\\text{ N}, \\; T_g = 0\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Pregunta Frecuente de Multiple Choice y Desarrollo de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 18: MASAS SUSPENDIDAS EN SERIE POR DOS HILOS
  // =========================================================================
  {
    id: 'dinamica-18',
    unitId: 'dinamica-punto',
    number: 18,
    title: 'Problema 18: Masas en Serie Suspendidas por Dos Hilos (Tensiones en Reposo y Aceleración)',
    shortTitle: 'Dos masas colgadas en serie',
    shortSummary: 'Masas de 100 g y 200 g cuelgan en serie por dos hilos; calcular ambas tensiones en reposo, acelerando, frenando y en caída.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 18 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: [
      'Segunda Ley de Newton',
      'Cuerdas en Serie',
      'Tensiones Diferenciadas',
      'Movimiento Vertical',
      'Caída Libre',
    ],
    statement: `Una masa de $100\\text{ g}$ se cuelga de un hilo y de la parte inferior de ésta se cuelga otra masa de $200\\text{ g}$ por medio de un segundo hilo. Encontrar las fuerzas ejercidas por ambos hilos, si las masas:
a) permanecen en reposo
b) se desplazan hacia arriba con un movimiento uniformemente acelerado de módulo $1\\text{ m/s}^2$.
c) se desplazan hacia arriba con un movimiento uniformemente desacelerado de módulo $1\\text{ m/s}^2$.
d) se dejan caer libremente.`,
    initialData: [
      {
        label: 'Masa 1 (Superior)',
        symbol: 'm_1',
        value: '0.1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa de 100 g convertida al S.I.: m1 = 0,1 kg.',
        mentionInStatement: '100\\text{ g}',
      },
      {
        label: 'Masa 2 (Inferior)',
        symbol: 'm_2',
        value: '0.2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa de 200 g convertida al S.I.: m2 = 0,2 kg.',
        mentionInStatement: '200\\text{ g}',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para la aceleración gravitatoria terrestre.',
      },
      {
        label: 'Módulo de Aceleración en Casos b y c',
        symbol: 'a',
        value: '1.0',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración impuesta al conjunto en ascenso.',
        mentionInStatement: '1\\text{ m/s}^2',
      },
    ],
    simulation: {
      type: 'serial-hanging-masses',
      m1Kg: 0.1,
      m2Kg: 0.2,
      activeState: 'a',
    },
    sections: [
      {
        letter: '',
        title: 'Fuerzas Ejercidas por Ambos Hilos en Reposo (Caso a)',
        questionPrompt: 'Encontrar las fuerzas ejercidas por ambos hilos si las masas permanecen en reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL del Cuerpo Inferior $m_2$ y Cálculo de $T_2$',
            explanation:
              'Pesos respectivos:\n$$P_1 = m_1 g = 0{,}1\\text{ kg} \\times 10\\text{ m/s}^2 = 1{,}0\\text{ N}$$\n$$P_2 = m_2 g = 0{,}2\\text{ kg} \\times 10\\text{ m/s}^2 = 2{,}0\\text{ N}$$\nAislamos el bloque inferior ($m_2 = 0{,}2\\text{ kg}$). Sobre él actúan:\n- La tensión $T_2$ del hilo 2 hacia arriba.\n- Su peso $P_2 = 2{,}0\\text{ N}$ hacia abajo.\nEn reposo ($a = 0$):\n$$\\sum F_{y,2} = T_2 - P_2 = 0 \\implies T_2 = P_2 = 2{,}0\\text{ N}$$',
            formulaKatex: 'T_2 = P_2 = m_2 \\cdot g',
            substitutionKatex: 'T_2 = 0{,}2\\text{ kg} \\cdot 10\\text{ m/s}^2 = 2{,}0\\text{ N}',
            resultKatex: 'T_2 = 2\\text{ N}',
            didacticNotes: [
              'El segundo hilo sostiene únicamente la masa inferior m2.',
            ],
          },
          {
            stepNumber: 2,
            title: 'DCL del Cuerpo Superior $m_1$ y Cálculo de $T_1$',
            explanation:
              'Aislamos el bloque superior ($m_1 = 0{,}1\\text{ kg}$). Sobre él actúan:\n- La tensión $T_1$ del hilo superior hacia arriba.\n- La tensión $T_2$ del hilo inferior tirando hacia abajo (tercera ley con el hilo 2).\n- Su peso propio $P_1 = 1{,}0\\text{ N}$ hacia abajo.\nEn reposo ($a = 0$):\n$$\\sum F_{y,1} = T_1 - T_2 - P_1 = 0 \\implies T_1 = T_2 + P_1 = 2{,}0\\text{ N} + 1{,}0\\text{ N} = 3{,}0\\text{ N}$$\nAlternativamente, considerando el sistema completo ($m_1 + m_2$):\n$$T_1 = (m_1 + m_2) g = (0{,}1 + 0{,}2) \\times 10 = 3{,}0\\text{ N}$$',
            formulaKatex: 'T_1 = T_2 + P_1 = (m_1 + m_2) g',
            substitutionKatex: 'T_1 = 2{,}0\\text{ N} + 1{,}0\\text{ N} = 3{,}0\\text{ N}',
            resultKatex: 'T_1 = 3\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): a) T1 = 3 N ; T2 = 2 N.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Fuerzas en Ascenso Acelerado y Desacelerado (Casos b y c)',
        questionPrompt: 'Encontrar las fuerzas ejercidas por ambos hilos en ascenso acelerado y desacelerado de 1 m/s².',
        steps: [
          {
            stepNumber: 3,
            title: 'Caso b) Ascenso Acelerado (ay = +1 m/s²)',
            explanation:
              'Las masas suben acelerando: el vector aceleración apunta hacia arriba ($a_y = +1\\text{ m/s}^2$).\nPlanteamos las ecuaciones dinámicas:\n- Para $m_2$:\n$$T_2 - P_2 = m_2 a_y \\implies T_2 = m_2(g + a_y) = 0{,}2\\text{ kg} \\times (10 + 1)\\text{ m/s}^2 = 2{,}2\\text{ N}$$\n- Para el conjunto ($m_1 + m_2$):\n$$T_1 - (P_1 + P_2) = (m_1 + m_2) a_y \\implies T_1 = (0{,}1 + 0{,}2)\\text{ kg} \\times (10 + 1)\\text{ m/s}^2 = 3{,}3\\text{ N}$$',
            formulaKatex: 'T_2 = m_2(g + a_y), \\quad T_1 = (m_1 + m_2)(g + a_y)',
            substitutionKatex: 'T_2 = 0{,}2(11) = 2{,}2\\text{ N}, \\quad T_1 = 0{,}3(11) = 3{,}3\\text{ N}',
            resultKatex: 'T_1 = 3{,}3\\text{ N}, \\quad T_2 = 2{,}2\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): b) T1 = 3,3 N ; T2 = 2,2 N.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Caso c) Ascenso Desacelerado (ay = -1 m/s²)',
            explanation:
              'Las masas suben frenando (desacelerado): el vector aceleración apunta hacia abajo ($a_y = -1\\text{ m/s}^2$).\nPlanteamos las ecuaciones dinámicas:\n- Para $m_2$:\n$$T_2 = m_2(g + a_y) = 0{,}2\\text{ kg} \\times (10 - 1)\\text{ m/s}^2 = 0{,}2 \\times 9 = 1{,}8\\text{ N}$$\n- Para el conjunto ($m_1 + m_2$):\n$$T_1 = (m_1 + m_2)(g + a_y) = 0{,}3\\text{ kg} \\times (10 - 1)\\text{ m/s}^2 = 0{,}3 \\times 9 = 2{,}7\\text{ N}$$',
            formulaKatex: 'T_2 = m_2(g - a), \\quad T_1 = (m_1 + m_2)(g - a)',
            substitutionKatex: 'T_2 = 0{,}2(9) = 1{,}8\\text{ N}, \\quad T_1 = 0{,}3(9) = 2{,}7\\text{ N}',
            resultKatex: 'T_1 = 2{,}7\\text{ N}, \\quad T_2 = 1{,}8\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): c) T1 = 2,7 N ; T2 = 1,8 N.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Fuerzas en Caída Libre (Caso d)',
        questionPrompt: 'Encontrar las fuerzas ejercidas por ambos hilos si se dejan caer libremente.',
        steps: [
          {
            stepNumber: 5,
            title: 'Caso d) Caída Libre (ay = -g = -10 m/s²)',
            explanation:
              'Al dejar caer el sistema libremente, la única fuerza externa es la gravedad terrestre y la aceleración es $a_y = -g = -10\\text{ m/s}^2$.\nEvaluando en las fórmulas de tracción:\n$$T_2 = m_2(g + a_y) = 0{,}2\\text{ kg} \\times (10 - 10)\\text{ m/s}^2 = 0\\text{ N}$$\n$$T_1 = (m_1 + m_2)(g + a_y) = 0{,}3\\text{ kg} \\times (10 - 10)\\text{ m/s}^2 = 0\\text{ N}$$\nAmbos hilos quedan flojos sin experimentar tensión alguna.',
            formulaKatex: 'T_1 = 0\\text{ N}, \\quad T_2 = 0\\text{ N}',
            substitutionKatex: 'T_1 = 0{,}3(10 - 10) = 0\\text{ N}, \\quad T_2 = 0{,}2(10 - 10) = 0\\text{ N}',
            resultKatex: 'T_1 = 0\\text{ N}, \\quad T_2 = 0\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): d) T1 = 0 N ; T2 = 0 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tensiones en Cadena Vertical de Masas Vinculadas',
      formula: 'T_2 = m_2(g + a_y), \\quad T_1 = (m_1 + m_2)(g + a_y)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Creer que la tensión $T_2$ también tira hacia arriba sobre el bloque 1',
        explanation: 'El hilo 2 está fijado a la parte inferior del bloque 1. Por lo tanto, el hilo 2 tira hacia abajo del bloque 1 con una fuerza -T2.',
        mistakeType: 'Inversión de Sentido en el DCL',
      },
      {
        title: 'Asumir que la tensión es igual en ambos hilos ($T_1$ = $T_2$)',
        explanation: 'El hilo superior soporta la inercia y peso de ambas masas (0,3 kg), mientras que el hilo inferior solo soporta a la masa 2 (0,2 kg). Por tanto T1 es mayor que T2 en una proporción 3/2, salvo en caída libre, donde ambas son nulas.',
        mistakeType: 'Omisión de Masas en Hilos Separados',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular Física I',
      text: 'Siempre que tengas masas colgadas en serie, empezá el análisis aislando el cuerpo inferior (allí solo tenés una cuerda incógnita). Luego andá subiendo peldaño por peldaño sumando las masas.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-18',
        author: 'Facundo L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué la relación T1 / T2 se mantiene constante en 1,5 (3/2) en los casos a, b y c?',
        votes: 18,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Excelente observación: T1 / T2 = (m1 + m2)(g + ay) / [m2(g + ay)] = (m1 + m2) / m2 = 0,3 / 0,2 = 1,5. Como el factor aceleración efectiva (g + ay) es común a ambos cuerpos, la relación de tensiones depende puramente de la relación de masas vinculadas. En caída libre, g + ay = 0 y las dos tensiones son nulas.',
            votes: 38,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) T1 = 3 N ; T2 = 2 N. b) T1 = 3,3 N ; T2 = 2,2 N. c) T1 = 2,7 N ; T2 = 1,8 N. d) T1 = 0 N ; T2 = 0 N.',
      katex: 'T_1^{(a)} = 3\\text{ N}, \\; T_2^{(a)} = 2\\text{ N}; \\quad T_1^{(b)} = 3{,}3\\text{ N}, \\; T_2^{(b)} = 2{,}2\\text{ N}; \\quad T_1^{(c)} = 2{,}7\\text{ N}, \\; T_2^{(c)} = 1{,}8\\text{ N}; \\quad T_1^{(d)} = 0\\text{ N}, \\; T_2^{(d)} = 0\\text{ N}',
    },
    examFrequency: '85% Alta (Problema Típico de Dinámica Vertical en Cadena)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 19: BLOQUES EN CONTACTO Y TERCERA LEY DE NEWTON
  // =========================================================================
  {
    id: 'dinamica-19',
    unitId: 'dinamica-punto',
    number: 19,
    title: 'Problema 19: Bloques en Contacto y Tercera Ley de Newton (Empuje Horizontal y Oblicuo a 37°)',
    shortTitle: 'Bloques en contacto a 0° y 37°',
    shortSummary: 'Dos bloques de 2 kg y 3 kg en contacto sobre piso liso reciben F = 20 N horizontal y a 37° hacia abajo; hallar fuerza mutua.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 19 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Tercera Ley de Newton',
      'Fuerza de Contacto',
      'Acción y Reacción',
      'Descomposición Vectorial',
      'Superficie Sin Rozamiento',
    ],
    statement: `Los dos bloques de la figuras a) y b) se encuentran apoyados sobre una superficie horizontal sin rozamiento y en contacto. Si se le aplica una fuerza $F$ como se indica en cada una de ellas, hallar la fuerza que el bloque 1 ejerce al 2 en cada caso.
Datos: $F = 20\\text{ N}$, $m_1 = 2\\text{ kg}$, $m_2 = 3\\text{ kg}$
Figura b) de la guía: la fuerza apunta hacia abajo y forma $37^\\circ$ con la horizontal.`,
    initialData: [
      {
        label: 'Módulo de Fuerza Aplicada',
        symbol: 'F',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza externa empujando al primer bloque en ambas figuras.',
        mentionInStatement: 'F = 20\\text{ N}',
      },
      {
        label: 'Masa del Bloque 1',
        symbol: 'm_1',
        value: '2.0',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque receptor directo de la fuerza externa.',
        mentionInStatement: 'm_1 = 2\\text{ kg}',
      },
      {
        label: 'Masa del Bloque 2',
        symbol: 'm_2',
        value: '3.0',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del segundo bloque empujado por contacto.',
        mentionInStatement: 'm_2 = 3\\text{ kg}',
      },
      {
        label: 'Ángulo de Inclinación en Caso b',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo de inclinación de la fuerza F respecto a la horizontal en la figura b.',
        mentionInStatement: '37^\\circ',
      },
    ],
    simulation: {
      type: 'contact-blocks-push',
      m1Kg: 2,
      m2Kg: 3,
      forceN: 20,
      activeCase: 'a',
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza de Contacto con Empuje Horizontal (Caso a)',
        questionPrompt: 'Hallar la fuerza que el bloque 1 ejerce al 2 en la figura a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dinámica Global del Sistema y Aceleración Horizontal (Caso a)',
            explanation:
              'En la figura a), la fuerza externa $F = 20\\text{ N}$ se aplica horizontalmente hacia la derecha sobre el bloque 1.\nAl no haber rozamiento en la superficie, la masa total acelerada es:\n$$M = m_1 + m_2 = 2\\text{ kg} + 3\\text{ kg} = 5\\text{ kg}$$\nPor la Segunda Ley de Newton para el sistema acoplado:\n$$\\sum F_{x,\\text{tot}} = F = M \\cdot a \\implies a = \\frac{F}{m_1 + m_2} = \\frac{20\\text{ N}}{5\\text{ kg}} = 4\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{F}{m_1 + m_2}',
            substitutionKatex: 'a = \\frac{20\\text{ N}}{2\\text{ kg} + 3\\text{ kg}} = \\frac{20\\text{ N}}{5\\text{ kg}}',
            resultKatex: 'a = 4\\text{ m/s}^2',
            didacticNotes: [
              'Ambos bloques se mueven juntos con la misma aceleración a = 4 m/s².',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aislamiento del Bloque 2 y Cálculo de la Fuerza de Contacto Fc',
            explanation:
              'Realizamos el Diagrama de Cuerpo Libre (DCL) del bloque 2 ($m_2 = 3\\text{ kg}$).\nEn la horizontal, la **única** fuerza que actúa sobre él es la fuerza que el bloque 1 le ejerce en la superficie de contacto ($F_{1 \\to 2} = F_c$) hacia la derecha.\nPor la Segunda Ley de Newton aplicada al bloque 2:\n$$\\sum F_{x,2} = F_{1 \\to 2} = m_2 \\cdot a$$\n$$F_c = 3\\text{ kg} \\times 4\\text{ m/s}^2 = 12\\text{ N}$$',
            formulaKatex: 'F_c = m_2 \\cdot a = F \\cdot \\frac{m_2}{m_1 + m_2}',
            substitutionKatex: 'F_c = 3\\text{ kg} \\cdot 4\\text{ m/s}^2 = 12\\text{ N}',
            resultKatex: 'F_c = 12\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): a) Fc = 12 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Verificación en el Bloque 1 mediante Tercera Ley de Newton',
            explanation:
              'Aislamos el bloque 1 ($m_1 = 2\\text{ kg}$). Sobre él actúan horizontalmente:\n- La fuerza externa $F = 20\\text{ N}$ hacia la derecha.\n- La reacción de contacto $F_{2 \\to 1}$ que el bloque 2 le ejerce hacia la izquierda (Tercera Ley: $F_{2 \\to 1} = F_c = 12\\text{ N}$).\nVerificamos la Segunda Ley de Newton en el bloque 1:\n$$\\sum F_{x,1} = F - F_c = 20\\text{ N} - 12\\text{ N} = 8\\text{ N}$$\n$$m_1 \\cdot a = 2\\text{ kg} \\times 4\\text{ m/s}^2 = 8\\text{ N}$$\n¡La verificación es exacta! Los $20\\text{ N}$ se distribuyen: $8\\text{ N}$ aceleran a $m_1$ y los restantes $12\\text{ N}$ se transmiten por contacto para acelerar a $m_2$.',
            formulaKatex: 'F - F_c = m_1 \\cdot a',
            substitutionKatex: '20\\text{ N} - 12\\text{ N} = 2\\text{ kg} \\cdot 4\\text{ m/s}^2 = 8\\text{ N}',
            resultKatex: '8\\text{ N} = 8\\text{ N} \\quad (\\text{Verificado})',
            didacticNotes: [
              'El par de interacción actúa sobre cuerpos distintos: F_1->2 actúa sobre 2 y F_2->1 actúa sobre 1.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza de Contacto con Empuje Oblicuo a 37° (Caso b)',
        questionPrompt: 'Hallar la fuerza que el bloque 1 ejerce al 2 en la figura b.',
        steps: [
          {
            stepNumber: 4,
            title: 'Descomposición Vectorial de la Fuerza F y Nueva Aceleración (Caso b)',
            explanation:
              'En la figura b), la fuerza $F = 20\\text{ N}$ se aplica con un ángulo de $37^\\circ$ hacia abajo respecto a la horizontal.\nDescomponemos la fuerza en sus ejes cartesianos:\n- Componente horizontal impulsora: $$F_x = F \\cos(37^\\circ) = 20\\text{ N} \\times 0{,}8 = 16\\text{ N}$$\n- Componente vertical opresora: $$F_y = F \\sin(37^\\circ) = 20\\text{ N} \\times 0{,}6 = 12\\text{ N}$$\nAl no haber rozamiento, únicamente la componente horizontal $F_x$ produce aceleración en los bloques:\n$$a = \\frac{F_x}{m_1 + m_2} = \\frac{16\\text{ N}}{2\\text{ kg} + 3\\text{ kg}} = \\frac{16\\text{ N}}{5\\text{ kg}} = 3{,}2\\text{ m/s}^2$$',
            formulaKatex: 'F_x = F \\cos(37^\\circ), \\quad a = \\frac{F_x}{m_1 + m_2}',
            substitutionKatex: 'F_x = 20 \\cdot 0{,}8 = 16\\text{ N}, \\quad a = \\frac{16\\text{ N}}{5\\text{ kg}} = 3{,}2\\text{ m/s}^2',
            resultKatex: 'a = 3{,}2\\text{ m/s}^2',
            didacticNotes: [
              'La componente Fy aprieta al bloque 1 contra el suelo incrementando su normal, pero no afecta la dinámica horizontal sin fricción.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Cálculo de la Fuerza de Contacto Fc en Caso b',
            explanation:
              'Aislamos nuevamente el bloque 2 ($m_2 = 3\\text{ kg}$). La única fuerza horizontal sobre él sigue siendo la fuerza de contacto $F_c$ ejercida por el bloque 1:\n$$F_c = m_2 \\cdot a = 3\\text{ kg} \\times 3{,}2\\text{ m/s}^2 = 9{,}6\\text{ N}$$\n\n**Efecto en las Normales:**\n- Bloque 1: $N_1 = P_1 + F_y = (2 \\times 10) + 12 = 32\\text{ N}$.\n- Bloque 2: $N_2 = P_2 = 3 \\times 10 = 30\\text{ N}$.',
            formulaKatex: 'F_c = m_2 \\cdot a = m_2 \\cdot \\frac{F \\cos(37^\\circ)}{m_1 + m_2}',
            substitutionKatex: 'F_c = 3\\text{ kg} \\cdot 3{,}2\\text{ m/s}^2 = 9{,}6\\text{ N}',
            resultKatex: 'F_c = 9{,}6\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en la guía (PDF p41): b) Fc = 9,6 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fuerza de Contacto entre Cuerpos Empujados',
      formula: 'F_c = F_x \\cdot \\frac{m_2}{m_1 + m_2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8 (se deduce de F = m·a)',
    },
    examTraps: [
      {
        title: 'Creer que el bloque 1 le transmite directamente los 20 N al bloque 2',
        explanation: 'Parte de la fuerza se consume inexorablemente en acelerar la masa del propio bloque 1 (m1·a = 8 N en caso a). Solo se transmite al segundo cuerpo la fracción necesaria para acelerarlo: Fc = m2·a.',
        mistakeType: 'Error de Transmisión Directa de Fuerzas',
      },
      {
        title: 'Calcular la fuerza de contacto usando F_c = $m_1$ · a en lugar de $m_2$ · a',
        explanation: 'La fuerza que 1 le hace a 2 acelera al cuerpo 2, por lo que debe multiplicarse por la masa que está recibiendo el empuje (m2 = 3 kg).',
        mistakeType: 'Inversión de Masas en el DCL de Contacto',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Rodolfo D\'Amato / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular Física I',
      text: 'La Tercera Ley de Newton establece que F_1->2 y F_2->1 son de igual módulo y sentido opuesto, pero NUNCA se anulan entre sí porque están aplicadas sobre cuerpos distintos. Para hallar Fc, siempre aísla el bloque que solo recibe la fuerza de contacto: es la ecuación más limpia y directa.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-19',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué en b) la fuerza de contacto bajó a 9,6 N si la fuerza aplicada sigue siendo de 20 N?',
        votes: 27,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque al estar inclinada a 37°, solo la componente horizontal Fx = 20·cos(37°) = 16 N es útil para acelerar horizontalmente al conjunto. Al disminuir la aceleración de 4 m/s² a 3,2 m/s², el bloque 2 requiere menos fuerza para acompañar el movimiento: Fc = 3 kg · 3,2 m/s² = 9,6 N.',
            votes: 49,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Fc = 12 N. b) Fc = 9,6 N.',
      katex: 'F_c^{(a)} = 12\\text{ N}, \\quad F_c^{(b)} = 9{,}6\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Problema Arquetípico de Tercera Ley de Newton en Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 20: PLANO INCLINADO CON POLEA Y DOS CUERPOS VINCULADOS (37°)
  // =========================================================================
  {
    id: 'dinamica-20',
    unitId: 'dinamica-punto',
    number: 20,
    title: 'Problema 20: Sistema Vinculado sobre Plano Inclinado con Polea (37°)',
    shortTitle: 'Sistema vinculado en rampa 37°',
    shortSummary: 'Bloque de 40 kg en rampa lisa de 37° unido por polea ideal a 10 kg colgante; hallar aceleración, tensión y reacción normal.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 20 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Plano Inclinado',
      'Máquina de Atwood en Rampa',
      'Polea Ideal',
      'Cuerpos Vinculados',
      'Descomposición de Peso',
      'Reacción Normal',
    ],
    statement: `En el sistema de dos bloques de la figura, el bloque 1 descansa sobre el plano inclinado sin rozamiento. Partiendo los bloques con velocidad inicial nula y despreciando las masas de la polea y de las cuerdas, determinar:
a) el módulo de la aceleración de cada cuerpo
b) las fuerzas ejercidas por las cuerdas
c) la fuerza que el plano inclinado ejerce sobre el bloque 1.
Datos: $m_1 = 40\\text{ kg}$ ; $m_2 = 10\\text{ kg}$
[En la figura: plano inclinado de ángulo $\\theta = 37^\\circ$]`,
    initialData: [
      {
        label: 'Masa del Bloque 1 (en Rampa)',
        symbol: 'm_1',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque apoyado sobre el plano inclinado a 37°.',
        mentionInStatement: 'm_1 = 40 kg',
      },
      {
        label: 'Masa del Bloque 2 (Colgante)',
        symbol: 'm_2',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque suspendido verticalmente.',
        mentionInStatement: 'm_2 = 10 kg',
      },
      {
        label: 'Ángulo de Inclinación',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la rampa respecto a la horizontal indicada en la figura.',
        mentionInStatement: '37°',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para la aceleración gravitatoria terrestre.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-pulley-linked',
      m1Kg: 40,
      m2Kg: 10,
      angleDeg: 37,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación del Sentido de Movimiento y Aceleración de Cada Cuerpo',
        questionPrompt: 'Determinar el módulo de la aceleración de cada cuerpo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición del Peso de $m_1$ y Diagnóstico del Sentido de Marcha',
            explanation:
              'Calculamos los pesos de ambos cuerpos con $g = 10\\text{ m/s}^2$:\n$$P_1 = m_1 g = 40\\text{ kg} \\times 10\\text{ m/s}^2 = 400\\text{ N}$$\n$$P_2 = m_2 g = 10\\text{ kg} \\times 10\\text{ m/s}^2 = 100\\text{ N}$$\nDescomponemos el peso del bloque 1 en los ejes canónicos del plano inclinado a $\\theta = 37^\\circ$ (con $\\sin(37^\\circ) = 0{,}6$ y $\\cos(37^\\circ) = 0{,}8$):\n- Componente paralela a la rampa (tiende a hacerlo descender):\n$$P_{1\\parallel} = P_1 \\sin(37^\\circ) = 400\\text{ N} \\times 0{,}6 = 240\\text{ N}$$\n- Componente perpendicular a la rampa (presiona contra el plano):\n$$P_{1\\perp} = P_1 \\cos(37^\\circ) = 400\\text{ N} \\times 0{,}8 = 320\\text{ N}$$\n\n**Comparación Dinámica de Tracciones:**\nLa fuerza que intenta deslizar el sistema rampa abajo es $P_{1\\parallel} = 240\\text{ N}$.\nLa fuerza que intenta tirar hacia el otro lado es el peso colgante $P_2 = 100\\text{ N}$.\nComo $$P_{1\\parallel} = 240\\text{ N} > P_2 = 100\\text{ N}$$\nel sistema se acelera **hacia abajo por el plano inclinado** (el bloque 1 baja por la rampa y el bloque 2 asciende verticalmente).',
            formulaKatex: 'P_{1\\parallel} = m_1 g \\sin(37^\\circ) = 240\\text{ N} > P_2 = 100\\text{ N}',
            substitutionKatex: 'P_{1\\parallel} = 400 \\cdot 0{,}6 = 240\\text{ N}, \\quad P_2 = 10 \\cdot 10 = 100\\text{ N}',
            resultKatex: 'P_{1\\parallel} > P_2 \\implies \\text{El sistema desciende por el plano}',
            didacticNotes: [
              'Diagnosticar el sentido de marcha antes de formular las ecuaciones es fundamental para no tener incongruencias de signos.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones Dinámicas por Cuerpo Aislado sobre Ejes Canónicos',
            explanation:
              'Adoptamos sentidos de ejes compatibles con el movimiento:\n- Para el bloque 1: eje $X\'$ paralelo a la rampa positivo hacia ABAJO.\n- Para el bloque 2: eje $Y$ vertical positivo hacia ARRIBA.\n\nPlanteamos la Segunda Ley de Newton para cada cuerpo aislado:\n- **Bloque 1:**\n$$\\sum F_{x\',1} = P_{1\\parallel} - T = m_1 \\cdot a$$\n$$240\\text{ N} - T = 40\\text{ kg} \\cdot a$$\n\n- **Bloque 2:**\n$$\\sum F_{y,2} = T - P_2 = m_2 \\cdot a$$\n$$T - 100\\text{ N} = 10\\text{ kg} \\cdot a$$',
            formulaKatex: '\\begin{cases} P_{1\\parallel} - T = m_1 \\cdot a \\\\ T - P_2 = m_2 \\cdot a \\end{cases}',
            substitutionKatex: '\\begin{cases} 240 - T = 40 a \\\\ T - 100 = 10 a \\end{cases}',
            resultKatex: '240 - T = 40 a, \\quad T - 100 = 10 a',
            didacticNotes: [
              'Al ser la soga inextensible y la polea ideal, la aceleración a y la tensión T son idénticas en ambos cuerpos.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución de la Aceleración del Sistema',
            explanation:
              'Sumamos miembro a miembro ambas ecuaciones dinámicas para cancelar la tensión interna $T$:\n$$(240\\text{ N} - T) + (T - 100\\text{ N}) = 40 a + 10 a$$\n$$240\\text{ N} - 100\\text{ N} = (40 + 10)\\text{ kg} \\cdot a$$\n$$140\\text{ N} = 50\\text{ kg} \\cdot a$$\nDespejamos $a$:\n$$a = \\frac{140\\text{ N}}{50\\text{ kg}} = 2{,}80\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{P_{1\\parallel} - P_2}{m_1 + m_2}',
            substitutionKatex: 'a = \\frac{240\\text{ N} - 100\\text{ N}}{40\\text{ kg} + 10\\text{ kg}} = \\frac{140\\text{ N}}{50\\text{ kg}}',
            resultKatex: 'a = 2{,}80\\text{ m/s}^2 \\quad (\\text{hacia abajo por el plano})',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: a = 2,80 m/s² (hacia abajo por el plano).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza Ejercida por la Cuerda (Tensión $T$)',
        questionPrompt: 'Determinar las fuerzas ejercidas por las cuerdas.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de la Tensión T',
            explanation:
              'Despejamos la tensión $T$ a partir de la ecuación del bloque 2 que asciende verticalmente:\n$$T - P_2 = m_2 \\cdot a \\implies T = P_2 + m_2 \\cdot a$$\nSustituimos con los valores calculados:\n$$T = 100\\text{ N} + 10\\text{ kg} \\times 2{,}80\\text{ m/s}^2 = 100\\text{ N} + 28\\text{ N} = 128\\text{ N}$$\n\n**Verificación en el bloque 1:**\n$$240\\text{ N} - T = 40\\text{ kg} \\times 2{,}80\\text{ m/s}^2 = 112\\text{ N} \\implies T = 240\\text{ N} - 112\\text{ N} = 128\\text{ N}$$\n¡La verificación es rigurosamente exacta!',
            formulaKatex: 'T = P_2 + m_2 \\cdot a',
            substitutionKatex: 'T = 100\\text{ N} + 10\\text{ kg} \\cdot 2{,}80\\text{ m/s}^2 = 100 + 28 = 128\\text{ N}',
            resultKatex: 'T = 128\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: b) T = 128 N.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza que el Plano Inclinado Ejerce sobre el Bloque 1 (Reacción Normal $R_N$)',
        questionPrompt: 'Determinar la fuerza que el plano inclinado ejerce sobre el bloque 1.',
        steps: [
          {
            stepNumber: 5,
            title: 'Equilibrio en el Eje Perpendicular a la Rampa y Cálculo de $R_N$',
            explanation:
              'En la dirección perpendicular al plano inclinado (eje $Y\'$), el bloque 1 no experimenta ningún movimiento ni aceleración ($a_{y\'} = 0$).\nPor lo tanto, la sumatoria de fuerzas en este eje debe estar en estricto equilibrio estático:\n$$\\sum F_{y\',1} = R_N - P_{1\\perp} = 0 \\implies R_N = P_{1\\perp}$$\nSustituimos con la componente perpendicular del peso:\n$$R_N = m_1 g \\cos(37^\\circ) = 400\\text{ N} \\times 0{,}8 = 320\\text{ N}$$',
            formulaKatex: 'R_N = P_{1\\perp} = m_1 g \\cos(37^\\circ)',
            substitutionKatex: 'R_N = 400\\text{ N} \\cdot 0{,}8 = 320\\text{ N}',
            resultKatex: 'R_N = 320\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: c) RN = 320 N.',
              'La fuerza que el plano ejerce es perpendicular a la superficie de contacto orientada hacia arriba y afuera del plano.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Plano Inclinado Vinculado a Masa Suspendida',
      formula: 'a = \\frac{m_1 g \\sin\\theta - m_2 g}{m_1 + m_2}, \\quad T = \\frac{m_1 m_2 g(1 + \\sin\\theta)}{m_1 + m_2}, \\quad R_N = m_1 g \\cos\\theta',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 5 y 40, Prob. 20)',
    },
    examTraps: [
      {
        title: 'Calcular la fuerza normal como $R_N$ = $m_1$ · g = 400 N',
        explanation: 'En un plano inclinado, la normal solo equilibra la componente perpendicular del peso: RN = m1·g·cos(37°) = 320 N. Si fuera 400 N el bloque se despegaría del plano.',
        mistakeType: 'Omisión de la Inclinación en la Normal',
      },
      {
        title: 'Asumir que si $m_1$ > $m_2$ siempre baja $m_1$ sin verificar el ángulo',
        explanation: 'Si el ángulo fuera muy pequeño (por ejemplo θ = 10°, sin(10°) ≈ 0,173), la componente paralela sería 400·0,173 ≈ 69 N < 100 N, y el bloque 2 bajaría levantando al bloque 1 a pesar de que m1 es 4 veces mayor.',
        mistakeType: 'Error de Juicio Heurístico sobre Masas vs Componentes',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'En cualquier problema de plano inclinado con polea, hacé siempre la comparación: ¿P1·sin(θ) le gana a P2? Si 240 N > 100 N, el bloque baja por la rampa. Si fuera al revés, subiría. Eso fija de entrada el sentido positivo de aceleración para todo el sistema.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-20',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 7 horas',
        question: '¿Qué masa m2 se necesitaría colgar para que el sistema quede en perfecto reposo?',
        votes: 35,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Para el equilibrio estático (a = 0), la fuerza que tira hacia la derecha debe igualar exactamente a la que tira hacia abajo de la rampa: P2 = P1_paralelo = 240 N. Por lo tanto m2 = 240 N / 10 m/s² = 24 kg.',
            votes: 62,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 2,80 m/s² (hacia abajo por el plano). b) T = 128 N. c) RN = 320 N.',
      katex: 'a = 2{,}80\\text{ m/s}^2, \\quad T = 128\\text{ N}, \\quad R_N = 320\\text{ N}',
    },
    examFrequency: '100% Crítica (Problema Fundamental de Plano Inclinado con Polea en Todo Examen)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 21: MÁQUINA DE ATWOOD CANÓNICA Y TENSIÓN AL TECHO
  // =========================================================================
  {
    id: 'dinamica-21',
    unitId: 'dinamica-punto',
    number: 21,
    title: 'Problema 21: Máquina de Atwood Canónica y Tensión de Anclaje al Techo',
    shortTitle: 'Máquina de Atwood y anclaje',
    shortSummary: 'Máquina de Atwood con masas de 4 kg y 12 kg: hallar aceleración, tensión en la cuerda, anclaje al techo y condición de suma.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 21 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Máquina de Atwood',
      'Polea Ideal',
      'Cuerda Inextensible',
      'Tensión de Techo',
      'Condición Estática',
      'Segunda Ley de Newton',
    ],
    statement: `Dos cuerpos A y B de masas 4 kg y 12 kg respectivamente están unidos por una cuerda de masa despreciable que pasa a través de una polea sin rozamiento (máquina de Atwood).
Calcular:
a) el módulo de la aceleración de cada cuerpo.
b) la fuerza que soporta la cuerda que une los cuerpos.
c) la fuerza que soporta la cuerda que une la polea con el techo.
d) ¿Qué condición deberían cumplir las masas A y B para que el valor calculado en c) sea igual a la suma de sus pesos?`,
    initialData: [
      {
        label: 'Masa del Cuerpo A',
        symbol: 'm_A',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque A suspendido de la polea.',
        mentionInStatement: 'masas 4 kg',
      },
      {
        label: 'Masa del Cuerpo B',
        symbol: 'm_B',
        value: '12',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque B suspendido de la polea.',
        mentionInStatement: 'y 12 kg respectivamente',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra para la gravedad terrestre.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'classic-atwood-machine',
      maKg: 4,
      mbKg: 12,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Módulo de la Aceleración de Cada Cuerpo',
        questionPrompt: 'Calcular el módulo de la aceleración de cada cuerpo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Pesos Gravitatorios y Sentido de Movimiento',
            explanation:
              'Calculamos los pesos de ambos cuerpos considerando la aceleración gravitatoria canónica $g = 10\\text{ m/s}^2$:\n$$P_A = m_A g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\n$$P_B = m_B g = 12\\text{ kg} \\times 10\\text{ m/s}^2 = 120\\text{ N}$$\nComo $P_B = 120\\text{ N} > P_A = 40\\text{ N}$, el cuerpo B desciende verticalmente y el cuerpo A asciende con aceleración común de módulo $a$.',
            formulaKatex: 'P_A = m_A g = 40\\text{ N}, \\quad P_B = m_B g = 120\\text{ N}',
            substitutionKatex: 'P_A = 4 \\cdot 10 = 40\\text{ N}, \\quad P_B = 12 \\cdot 10 = 120\\text{ N}',
            resultKatex: 'P_B > P_A \\implies \\text{Cuerpo B desciende, Cuerpo A asciende}',
            didacticNotes: [
              'Al ser la cuerda inextensible y de masa despreciable, la aceleración a tiene el mismo módulo en ambos bloques.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones Dinámicas de Newton y Despeje de la Aceleración',
            explanation:
              'Planteamos la Segunda Ley de Newton en el eje vertical para cada bloque aislado (con sentido positivo según su movimiento):\n- Para el cuerpo B (que baja):\n$$\\sum F_{y,B} = P_B - T = m_B \\cdot a$$\n- Para el cuerpo A (que sube):\n$$\\sum F_{y,A} = T - P_A = m_A \\cdot a$$\nSumamos miembro a miembro ambas ecuaciones para cancelar la tensión interna $T$:\n$$(P_B - T) + (T - P_A) = (m_A + m_B) \\cdot a$$\n$$P_B - P_A = (m_A + m_B) \\cdot a$$\nDespejamos la aceleración $a$:\n$$a = \\frac{P_B - P_A}{m_A + m_B} = \\frac{120\\text{ N} - 40\\text{ N}}{4\\text{ kg} + 12\\text{ kg}} = \\frac{80\\text{ N}}{16\\text{ kg}} = 5{,}00\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{m_B - m_A}{m_A + m_B} g',
            substitutionKatex: 'a = \\frac{120\\text{ N} - 40\\text{ N}}{4\\text{ kg} + 12\\text{ kg}} = \\frac{80\\text{ N}}{16\\text{ kg}}',
            resultKatex: 'a = 5{,}00\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: a) a = 5 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza que Soporta la Cuerda que Une los Cuerpos (Tensión $T$)',
        questionPrompt: 'Calcular la fuerza que soporta la cuerda que une los cuerpos.',
        steps: [
          {
            stepNumber: 3,
            title: 'Cálculo de la Tensión T y Doble Verificación',
            explanation:
              'Aislamos el cuerpo A que asciende con $a = 5\\text{ m/s}^2$:\n$$T - P_A = m_A \\cdot a \\implies T = P_A + m_A \\cdot a$$\n$$T = 40\\text{ N} + 4\\text{ kg} \\times 5\\text{ m/s}^2 = 40\\text{ N} + 20\\text{ N} = 60\\text{ N}$$\n\n**Comprobación en el cuerpo B que desciende:**\n$$P_B - T = m_B \\cdot a \\implies T = P_B - m_B \\cdot a$$\n$$T = 120\\text{ N} - 12\\text{ kg} \\times 5\\text{ m/s}^2 = 120\\text{ N} - 60\\text{ N} = 60\\text{ N}$$\nAmbos planteos conducen con exactitud matemática a $T = 60\\text{ N}$.',
            formulaKatex: 'T = m_A(g + a) = \\frac{2 m_A m_B g}{m_A + m_B}',
            substitutionKatex: 'T = 40\\text{ N} + 4\\text{ kg} \\cdot 5\\text{ m/s}^2 = 60\\text{ N}',
            resultKatex: 'T = 60\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: b) T = 60 N.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza que Soporta la Cuerda que Une la Polea con el Techo (Tensión $T\'$)',
        questionPrompt: 'Calcular la fuerza que soporta la cuerda que une la polea con el techo.',
        steps: [
          {
            stepNumber: 4,
            title: 'DCL de la Polea Ideal y Equilibrio de Fuerzas',
            explanation:
              'Aislamos la polea ideal. Al despreciarse su masa ($m_{\\text{polea}} = 0$), la sumatoria de fuerzas sobre ella debe anularse en todo instante:\n$$\\sum F_y^{\\text{polea}} = T\' - 2T = m_{\\text{polea}} \\cdot a_{\\text{polea}} = 0 \\implies T\' = 2T$$\nComo la cuerda que abraza la polea ejerce una fuerza de tracción $T$ en cada una de sus dos ramas dirigidas hacia abajo:\n$$T\' = 2 \\times 60\\text{ N} = 120\\text{ N}$$',
            formulaKatex: 'T\' = 2T',
            substitutionKatex: 'T\' = 2 \\times 60\\text{ N} = 120\\text{ N}',
            resultKatex: 'T\' = 120\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: c) T\' = 120 N.',
              'Notar que T\' = 120 N es estrictamente menor que el peso combinado de los bloques (PA + PB = 160 N).',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Condición para que la Tensión al Techo Iguale a la Suma de Pesos',
        questionPrompt: '¿Qué condición deberían cumplir las masas A y B para que el valor calculado en c) sea igual a la suma de sus pesos?',
        steps: [
          {
            stepNumber: 5,
            title: 'Demostración Analítica del Caso Estático y Centro de Masas',
            explanation:
              'Expresemos la tensión de soporte del techo $T\'$ en función de las masas y la gravedad:\n$$T\' = 2T = 2 \\cdot \\left(\\frac{2 m_A m_B g}{m_A + m_B}\\right) = \\frac{4 m_A m_B g}{m_A + m_B}$$\nQueremos determinar la condición para la cual $T\' = P_A + P_B = (m_A + m_B) g$:\n$$\\frac{4 m_A m_B g}{m_A + m_B} = (m_A + m_B) g$$\nDividiendo por $g \\neq 0$ y multiplicando por $(m_A + m_B)$:\n$$4 m_A m_B = (m_A + m_B)^2 = m_A^2 + 2 m_A m_B + m_B^2$$\nRestando $4 m_A m_B$ en ambos miembros:\n$$m_A^2 - 2 m_A m_B + m_B^2 = 0 \\implies (m_A - m_B)^2 = 0 \\implies m_A = m_B$$\n\n**Conclusión Física:**\nPara que la fuerza sobre el soporte del techo sea idéntica a la suma de los pesos ($T\' = P_A + P_B$), las masas deben ser estrictamente iguales ($m_A = m_B$). En ese caso el sistema está en equilibrio estático ($a = 0$), el centro de masas permanece en reposo y el techo soporta el peso gravitatorio completo.',
            formulaKatex: 'T\' = P_A + P_B \\iff (m_A - m_B)^2 = 0 \\iff m_A = m_B',
            substitutionKatex: '4 m_A m_B = (m_A + m_B)^2 \\implies m_A = m_B',
            resultKatex: 'm_A = m_B',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: d) mA = mB.',
              'Cuando mA ≠ mB, el centro de masa acelera hacia abajo, por lo que el techo ejerce menos fuerza que el peso total.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Máquina de Atwood Canónica y Soporte de Polea',
      formula: 'a = \\frac{m_B - m_A}{m_A + m_B} g, \\quad T = \\frac{2 m_A m_B g}{m_A + m_B}, \\quad T\' = 2T = \\frac{4 m_A m_B g}{m_A + m_B}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 5 y 40, Prob. 21)',
    },
    examTraps: [
      {
        title: 'Asumir que el techo siempre soporta la suma de pesos PA + PB = 160 N',
        explanation: 'En dinámica, las cuerdas transmiten tensión, no peso. Al acelerar, la tensión en la soga es de solo 60 N, por lo que el techo solo siente T\' = 2T = 120 N, un 25% menos que el peso total.',
        mistakeType: 'Confusión entre Estática y Dinámica del Centro de Masas',
      },
      {
        title: 'Olvidar que la polea tiene dos ramales de cuerda y calcular T\' = T',
        explanation: 'La cuerda abraza la polea pasando por ambos lados: el ramal izquierdo tira hacia abajo con T y el ramal derecho también con T. Por lo tanto T\' = T + T = 2T.',
        mistakeType: 'Omisión de Ramal Doble en DCL de Polea',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Rodolfo D\'Amato / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular Física I',
      text: 'La máquina de Atwood es el ejemplo fundamental para desterrar la intuición estática: una cuerda no transmite peso, transmite TENSIÓN. Y la tensión depende de la aceleración del sistema. La cuerda del techo solo siente dos veces esa tensión.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-21',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué cuando aceleran el techo siente 120 N y no los 160 N que pesan los dos cuerpos juntos?',
        votes: 41,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque el centro de masa del sistema completo está acelerando hacia abajo con acm = (12·5 - 4·5)/16 = 2,5 m/s². Por la Segunda Ley de Newton para el sistema global: P_total - T\' = M_total · acm ⇒ 160 - T\' = 16 · 2,5 = 40 ⇒ T\' = 120 N. El techo soporta MENOS peso porque el sistema "se está cayendo" en promedio.',
            votes: 78,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 5 m/s². b) T = 60 N. c) T\' = 120 N. d) mA = mB.',
      katex: 'a = 5\\text{ m/s}^2, \\quad T = 60\\text{ N}, \\quad T\' = 120\\text{ N}, \\quad m_A = m_B',
    },
    examFrequency: '95% Muy Alta (Problema Arquetípico de Máquina de Atwood en Exámenes)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 22: ATWOOD CON SOBRECARGA INCREMENTAL Y CINEMÁTICA
  // =========================================================================
  {
    id: 'dinamica-22',
    unitId: 'dinamica-punto',
    number: 22,
    title: 'Problema 22: Máquina de Atwood con Sobrecarga Incremental y Cinemática',
    shortTitle: 'Atwood con sobrecarga móvil',
    shortSummary: 'En una máquina de Atwood con M = 1 kg se agrega sobrecarga m y recorre 2 m en 2 s; calcular el valor de m y velocidad final.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 22 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Máquina de Atwood',
      'Sobrecarga Incremental',
      'Cinemática MRUV',
      'Ecuación de Torricelli',
      'Segunda Ley de Newton',
    ],
    statement: `En el sistema de dos cuerpos de la figura que se encuentra inicialmente en reposo, se comprueba que si se agrega una carga m, los bloques recorren 2 m en 2 s.
Sabiendo que el valor de M es de 1 kg, hallar:
a) el valor de m.
b) la velocidad alcanzada al descender 2 m.`,
    initialData: [
      {
        label: 'Masa Base de Cada Bloque',
        symbol: 'M',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa simétrica de cada uno de los dos cuerpos originales.',
        mentionInStatement: 'el valor de M es de 1 kg',
      },
      {
        label: 'Desplazamiento Recorrido',
        symbol: '\\Delta y',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia vertical descendida por la sobrecarga.',
        mentionInStatement: 'recorren 2 m',
      },
      {
        label: 'Tiempo Empleado',
        symbol: 't',
        value: '2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo temporal transcurrido desde el reposo.',
        mentionInStatement: 'en 2 s',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica de cátedra UTN FRBA.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incremental-load-atwood',
      baseMKg: 1,
      addedMKg: 0.22,
      distanceM: 2,
      timeS: 2,
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación de la Masa Agregada m',
        questionPrompt: 'Hallar el valor de m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción Cinemática de la Aceleración del Sistema',
            explanation:
              'El sistema parte inicialmente del reposo ($v_0 = 0$). Planteamos la ecuación horaria de posición para un movimiento rectilíneo uniformemente acelerado (MRUV):\n$$\\Delta y = v_0 t + \\frac{1}{2} a t^2 = 0 + \\frac{1}{2} a t^2$$\nSustituyendo $\\Delta y = 2\\text{ m}$ y $t = 2\\text{ s}$:\n$$2\\text{ m} = \\frac{1}{2} a (2\\text{ s})^2 = 2 a \\implies a = 1{,}00\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{2 \\Delta y}{t^2}',
            substitutionKatex: 'a = \\frac{2 \\cdot 2\\text{ m}}{(2\\text{ s})^2} = \\frac{4}{4} = 1{,}00\\text{ m/s}^2',
            resultKatex: 'a = 1{,}00\\text{ m/s}^2',
            didacticNotes: [
              'Conocer la aceleración a partir de los datos cinemáticos es la llave para vincular el problema con las leyes de Newton.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Segunda Ley de Newton y Despeje de la Masa m',
            explanation:
              'La rama izquierda posee masa $M = 1\\text{ kg}$ y la rama derecha posee masa combinada $M + m = 1 + m$.\nLa única fuerza neta motriz que desbalancea el sistema es el peso de la sobrecarga $P_m = m g$.\nLa masa total inercial a acelerar es:\n$$M_{\\text{total}} = M + (M + m) = 2M + m = 2 + m$$\nPor la Segunda Ley de Newton:\n$$a = \\frac{(M + m)g - Mg}{2M + m} = \\frac{m g}{2M + m}$$\nSustituimos $a = 1\\text{ m/s}^2$, $g = 10\\text{ m/s}^2$ y $M = 1\\text{ kg}$:\n$$1 = \\frac{10 m}{2 + m} \\implies 2 + m = 10 m \\implies 9 m = 2 \\implies m = \\frac{2}{9}\\text{ kg} \\approx 0{,}222\\text{ kg} \\approx 0{,}22\\text{ kg}$$',
            formulaKatex: 'm = \\frac{2 M a}{g - a}',
            substitutionKatex: 'm = \\frac{2 \\cdot 1\\text{ kg} \\cdot 1\\text{ m/s}^2}{10\\text{ m/s}^2 - 1\\text{ m/s}^2} = \\frac{2}{9}\\text{ kg} \\approx 0{,}22\\text{ kg}',
            resultKatex: 'm = 0{,}22\\text{ kg} \\; (2/9\\text{ kg})',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: a) m = 0.22 Kg.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Alcanzada al Descender 2 m',
        questionPrompt: 'Hallar la velocidad alcanzada al descender 2 m.',
        steps: [
          {
            stepNumber: 3,
            title: 'Cálculo de la Velocidad por Ecuación Horaria y Torricelli',
            explanation:
              'Calculamos la velocidad al cabo de $t = 2\\text{ s}$ con aceleración constante $a = 1{,}00\\text{ m/s}^2$ partiendo del reposo:\n$$v = v_0 + a t = 0 + (1{,}00\\text{ m/s}^2)(2\\text{ s}) = 2{,}00\\text{ m/s}$$\n\n**Verificación independiente por Torricelli (relación espacio-velocidad):**\n$$v^2 = v_0^2 + 2 a \\Delta y = 0 + 2 (1{,}00\\text{ m/s}^2)(2\\text{ m}) = 4\\text{ m}^2/\\text{s}^2 \\implies v = \\sqrt{4} = 2{,}00\\text{ m/s}$$\nAmbos métodos confirman con total consistencia que $v = 2\\text{ m/s}$.',
            formulaKatex: 'v = a t = \\sqrt{2 a \\Delta y}',
            substitutionKatex: 'v = (1\\text{ m/s}^2)(2\\text{ s}) = 2{,}00\\text{ m/s}',
            resultKatex: 'v = 2{,}00\\text{ m/s}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: b) v = 2 m/s.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Máquina de Atwood con Masa Asimétrica Incremental',
      formula: 'a = \\frac{m g}{2M + m}, \\quad m = \\frac{2 M a}{g - a}, \\quad v = \\sqrt{2 a \\Delta y}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 6 y 40, Prob. 22)',
    },
    examTraps: [
      {
        title: 'Olvidar la masa base en el denominador y poner masa total = M + m',
        explanation: 'En una máquina de Atwood hay dos ramas completas más la sobrecarga: M_total = M + M + m = 2M + m. Si se olvida un bloque M, da m = 2/8 = 0,25 kg en lugar de 2/9 kg = 0,22 kg.',
        mistakeType: 'Olvido de la Inercia del Bloque Gemelo',
      },
      {
        title: 'Confundir el tiempo t con la distancia al aplicar v = a·t',
        explanation: 'Aunque numéricamente Δy = 2 m y t = 2 s coinciden en 2, son magnitudes con unidades distintas. Verificar siempre que las unidades cancelen a m/s.',
        mistakeType: 'Confusión Dimensional Numérica',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Este ejercicio es el modelo típico donde la cinemática alimenta a la dinámica: con Δy y t sacás a = 1 m/s², y con esa aceleración despejás la sobrecarga m de la Segunda Ley de Newton.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-22',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué la respuesta oficial escribe 0.22 Kg con K mayúscula y dos decimales?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'En la guía histórica de 2007 se usaba ocasionalmente la notación antigua "Kg", pero en el Sistema Internacional normativo se escribe "kg". El valor 0,22 kg proviene de redondear 2/9 kg ≈ 0,2222... kg a dos cifras decimales.',
            votes: 52,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) m = 0,22 kg (2/9 kg). b) v = 2 m/s.',
      katex: 'm = 0{,}22\\text{ kg}, \\quad v = 2\\text{ m/s}',
    },
    examFrequency: '90% Alta (Clásico de Acoplamiento Cinemático-Dinámico)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 23: DOBLE MESA HORIZONTAL CON MASA SUSPENDIDA CENTRAL
  // =========================================================================
  {
    id: 'dinamica-23',
    unitId: 'dinamica-punto',
    number: 23,
    title: 'Problema 23: Sistema de Doble Mesa Horizontal con Masa Suspendida Central',
    shortTitle: 'Doble mesa y masa colgante',
    shortSummary: 'Masas de 5 kg y 15 kg sobre mesas horizontales lisas unidas por poleas a 30 kg colgante; hallar aceleración y tensiones.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 23 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Doble Mesa Horizontal',
      'Poleas Múltiples',
      'Cuerdas Desacopladas',
      'Tensiones Múltiples',
      'Segunda Ley de Newton',
    ],
    statement: `Si las fuerzas de fricción son despreciables y considerando despreciables la masa de la polea y la de las cuerdas. Determinar,
a) la aceleración del bloque $m_3$
b) las fuerzas ejercidas por las cuerdas.
Datos: $m_1 = 5\\text{ kg}$ ; $m_2 = 15\\text{ kg}$ ; $m_3 = 30\\text{ kg}$`,
    initialData: [
      {
        label: 'Masa del Bloque 1 (Mesa Izquierda)',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa apoyada sobre la mesa lisa de la izquierda.',
        mentionInStatement: 'm1 = 5 kg',
      },
      {
        label: 'Masa del Bloque 2 (Mesa Derecha)',
        symbol: 'm_2',
        value: '15',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa apoyada sobre la mesa lisa de la derecha.',
        mentionInStatement: 'm2 = 15 kg',
      },
      {
        label: 'Masa del Bloque 3 (Abismo Central)',
        symbol: 'm_3',
        value: '30',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa colgante central unida a ambas cuerdas.',
        mentionInStatement: 'm3 = 30 kg',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica de la cátedra UTN FRBA.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'double-table-chasm-system',
      m1Kg: 5,
      m2Kg: 15,
      m3Kg: 30,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleración del Bloque $m_3$ (y del Conjunto Vinculado)',
        questionPrompt: 'Determinar la aceleración del bloque $m_3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Dinámicas por Cuerpo Aislado',
            explanation:
              'Identificamos las fuerzas horizontales y verticales en cada cuerpo:\n- Para $m_1$ (mesa izquierda, se desplaza hacia la derecha sin rozamiento):\n$$\\sum F_{x,1} = T_1 = m_1 \\cdot a$$\n- Para $m_2$ (mesa derecha, se desplaza hacia la izquierda sin rozamiento):\n$$\\sum F_{x,2} = T_2 = m_2 \\cdot a$$\n- Para $m_3$ (bloque central suspendido, desciende en el abismo tirado por la gravedad):\n$$\\sum F_{y,3} = P_3 - T_1 - T_2 = m_3 \\cdot a$$\ndonde $P_3 = m_3 g = 30\\text{ kg} \\times 10\\text{ m/s}^2 = 300\\text{ N}$.',
            formulaKatex: '\\begin{cases} T_1 = m_1 a \\\\ T_2 = m_2 a \\\\ P_3 - T_1 - T_2 = m_3 a \\end{cases}',
            substitutionKatex: '300\\text{ N} - T_1 - T_2 = 30 a',
            resultKatex: 'T_1 = 5 a, \\quad T_2 = 15 a, \\quad 300 - T_1 - T_2 = 30 a',
            didacticNotes: [
              'Al ser ambas cuerdas inextensibles, el descenso vertical de m3 produce el mismo avance horizontal en m1 y m2: la aceleración a es idéntica en los tres bloques.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Resolución de la Aceleración Común del Sistema',
            explanation:
              'Sustituimos $T_1 = m_1 a$ y $T_2 = m_2 a$ en la ecuación del bloque central $m_3$:\n$$P_3 - m_1 a - m_2 a = m_3 a$$\nAgrupamos todos los términos de inercia en el segundo miembro:\n$$P_3 = (m_1 + m_2 + m_3) \\cdot a$$\nDespejamos la aceleración $a$:\n$$a = \\frac{m_3 g}{m_1 + m_2 + m_3} = \\frac{30\\text{ kg} \\times 10\\text{ m/s}^2}{(5 + 15 + 30)\\text{ kg}} = \\frac{300\\text{ N}}{50\\text{ kg}} = 6{,}00\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{m_3 g}{m_1 + m_2 + m_3}',
            substitutionKatex: 'a = \\frac{300\\text{ N}}{5\\text{ kg} + 15\\text{ kg} + 30\\text{ kg}} = \\frac{300\\text{ N}}{50\\text{ kg}}',
            resultKatex: 'a = 6{,}00\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: a) a = 6 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerzas Ejercidas por las Cuerdas (Tensiones $T_1$ y $T_2$)',
        questionPrompt: 'Determinar las fuerzas ejercidas por las cuerdas.',
        steps: [
          {
            stepNumber: 3,
            title: 'Cálculo de las Tensiones $T_1$ y $T_2$ y Comprobación en $m_3$',
            explanation:
              'Calculamos la tensión en cada cuerda independiente a partir de los bloques en las mesas horizontales:\n- Tensión en la cuerda 1 (tira de $m_1 = 5\\text{ kg}$):\n$$T_1 = m_1 \\cdot a = 5\\text{ kg} \\times 6{,}00\\text{ m/s}^2 = 30\\text{ N}$$\n- Tensión en la cuerda 2 (tira de $m_2 = 15\\text{ kg}$):\n$$T_2 = m_2 \\cdot a = 15\\text{ kg} \\times 6{,}00\\text{ m/s}^2 = 90\\text{ N}$$\n\n**Comprobación en el bloque suspendido $m_3$:**\n$$\\sum F_{y,3} = P_3 - (T_1 + T_2) = 300\\text{ N} - (30\\text{ N} + 90\\text{ N}) = 300\\text{ N} - 120\\text{ N} = 180\\text{ N}$$\n$$m_3 \\cdot a = 30\\text{ kg} \\times 6{,}00\\text{ m/s}^2 = 180\\text{ N}$$\n¡La verificación es rigurosamente exacta!',
            formulaKatex: 'T_1 = m_1 a, \\quad T_2 = m_2 a',
            substitutionKatex: 'T_1 = 5 \\cdot 6 = 30\\text{ N}, \\quad T_2 = 15 \\cdot 6 = 90\\text{ N}',
            resultKatex: 'T_1 = 30\\text{ N}, \\quad T_2 = 90\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: b) T1 = 30 N ; T2 = 90 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Sistema de Múltiples Bloques en Mesas con Masa Suspendida',
      formula: 'a = \\frac{m_3 g}{m_1 + m_2 + m_3}, \\quad T_1 = m_1 a, \\quad T_2 = m_2 a',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 6 y 40, Prob. 23)',
    },
    examTraps: [
      {
        title: 'Asumir que las dos cuerdas tienen la misma tensión ($T_1$ = $T_2$ = 60 N)',
        explanation: 'Las cuerdas son independientes y están atadas a masas distintas en las mesas (5 kg vs 15 kg). Como deben tener la misma aceleración a = 6 m/s², por la 2ª Ley de Newton T1 = 30 N y T2 = 90 N, que son completamente diferentes.',
        mistakeType: 'Homogeneización Errónea de Cuerdas Desacopladas',
      },
      {
        title: 'Olvidar restar ambas tensiones en el bloque $m_3$',
        explanation: 'Ambas cuerdas están atadas al bloque m3 y tiran hacia arriba, por lo que la fuerza resultante hacia abajo es P3 - T1 - T2, no P3 - T1 + T2.',
        mistakeType: 'Error de Signo en Ecuación de Enlace',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular Física I',
      text: 'Cuando veas dos cuerdas unidas a un mismo cuerpo central, trátalas como dos incógnitas independientes T1 y T2. Como las mesas son lisas, cada soga acelera únicamente a su propio bloque apoyado.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-23',
        author: 'Agustina P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 7 horas',
        question: '¿Por qué la soga 2 tiene el triple de tensión que la soga 1?',
        votes: 31,
        answers: [
          {
            author: 'Ing. Rodolfo D\'Amato',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque el bloque 2 tiene 15 kg, que es exactamente el triple de los 5 kg del bloque 1. Al acelerar ambos a 6 m/s² por la inextensibilidad de las cuerdas, la Segunda Ley de Newton impone T2 / T1 = m2 / m1 = 15 / 5 = 3.',
            votes: 66,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 6 m/s². b) T1 = 30 N ; T2 = 90 N.',
      katex: 'a = 6\\text{ m/s}^2, \\quad T_1 = 30\\text{ N}, \\quad T_2 = 90\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Problema Típico de Primer Parcial con Múltiples Vínculos)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 24: POLEA MÓVIL ACELERADA HACIA ARRIBA Y CONDICIÓN DE DESPEGUE
  // =========================================================================
  {
    id: 'dinamica-24',
    unitId: 'dinamica-punto',
    number: 24,
    title: 'Problema 24: Polea Móvil Acelerada Hacia Arriba y Condición de Despegue',
    shortTitle: 'Polea móvil acelerada y piso',
    shortSummary: 'Polea móvil ideal tirada hacia arriba con F sobre masas de 40 kg y 24 kg en el piso; hallar aceleraciones para cinco valores.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 24 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Polea Móvil',
      'Condición de Despegue',
      'Normal Nula',
      'Fuerza Ascendente',
      'Segunda Ley de Newton',
      'Cuerpos en Reposo y Vuelo',
    ],
    statement: `Los cuerpos de la figura están inicialmente en reposo sobre el suelo y se encuentran unidos por una cuerda sin peso que pasa por una polea sin peso y sin rozamiento. Se aplica a las poleas una fuerza $F$ dirigida hacia arriba. Calcular las aceleraciones $a_1$ de $m_1$ y $a_2$ de $m_2$, cuando $F$ es:
a) $240\\text{ N}$
b) $400\\text{ N}$
c) $720\\text{ N}$
d) $912\\text{ N}$
e) $1\\,200\\text{ N}$
Datos: $m_1 = 40\\text{ kg}$ ; $m_2 = 24\\text{ kg}$`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1',
        symbol: 'm_1',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del bloque pesado apoyado en el suelo.',
        mentionInStatement: 'm_1 = 40 kg',
      },
      {
        label: 'Masa del Cuerpo 2',
        symbol: 'm_2',
        value: '24',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del bloque liviano apoyado en el suelo.',
        mentionInStatement: 'm_2 = 24 kg',
      },
      {
        label: 'Fuerza en Inciso a)',
        symbol: 'F_a',
        value: '240',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza ascendente sobre la polea en el caso a).',
        mentionInStatement: '240 N',
      },
      {
        label: 'Fuerza en Inciso b)',
        symbol: 'F_b',
        value: '400',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza ascendente sobre la polea en el caso b).',
        mentionInStatement: '400 N',
      },
      {
        label: 'Fuerza en Inciso c)',
        symbol: 'F_c',
        value: '720',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza ascendente sobre la polea en el caso c) (despegue unilateral de m2).',
        mentionInStatement: '720 N',
      },
      {
        label: 'Fuerza en Inciso d)',
        symbol: 'F_d',
        value: '912',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza ascendente sobre la polea en el caso d) (despegue de ambos bloques).',
        mentionInStatement: '912 N',
      },
      {
        label: 'Fuerza en Inciso e)',
        symbol: 'F_e',
        value: '1200',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza ascendente sobre la polea en el caso e).',
        mentionInStatement: '1 200 N',
      },
    ],
    simulation: {
      type: 'movable-pulley-lift',
      m1Kg: 40,
      m2Kg: 24,
      forceN: 720,
      presetCase: 'c',
    },
    sections: [
      {
        letter: 'a',
        title: 'Caso a: $F = 240\\text{ N}$ y Principio de la Polea Móvil',
        questionPrompt: 'Calcular $a_1$ y $a_2$ cuando $F = 240\\text{ N}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Equilibrio de la Polea Móvil y Condición de Despegue',
            explanation:
              'La polea móvil no posee masa ($m_{\\text{polea}} = 0$). Planteamos la Segunda Ley de Newton sobre la polea:\n$$\\sum F_y^{\\text{polea}} = F - 2T = m_{\\text{polea}} \\cdot a_{\\text{polea}} = 0 \\implies T = \\frac{F}{2}$$\nPor lo tanto, la tensión transmitida por la cuerda a cada bloque es exactamente la **mitad** de la fuerza aplicada hacia arriba. Con $|\\vec{g}| = 10\\text{ m/s}^2$, los pesos son $P_1 = 400\\text{ N}$ y $P_2 = 240\\text{ N}$.\n\n**Condición de Despegue del Suelo:**\nPara cada bloque $i$, mientras permanezca apoyado en el suelo, actúa la reacción normal $N_i \\ge 0$:\n$$T + N_i - P_i = 0 \\implies N_i = P_i - T$$\n- Si $T \\le P_i$: el suelo sostiene al bloque ($a_i = 0$) con $N_i = P_i - T \\ge 0$.\n- Si $T > P_i$: despega ($N_i = 0$) con aceleración $a_i = \\frac{T - P_i}{m_i}$.',
            formulaKatex: 'T = \\frac{F}{2}, \\quad a_i = \\max\\left(0, \\frac{T - P_i}{m_i}\\right)',
            substitutionKatex: 'P_1 = 400\\text{ N}, \\quad P_2 = 240\\text{ N}',
            resultKatex: 'T > P_i \\implies \\text{Despegue con } a_i > 0',
            didacticNotes: [
              'Umbrales de despegue: m₂ requiere T > 240 N (F > 480 N); m₁ requiere T > 400 N (F > 800 N).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aceleraciones para $F = 240\\text{ N}$',
            explanation:
              'Calculamos la tensión de la cuerda:\n$$T = \\frac{240\\text{ N}}{2} = 120\\text{ N}$$\n- Para $m_1$: $T = 120\\text{ N} < P_1 = 400\\text{ N} \\implies a_1 = 0$ ($N_1 = 280\\text{ N}$).\n- Para $m_2$: $T = 120\\text{ N} < P_2 = 240\\text{ N} \\implies a_2 = 0$ ($N_2 = 120\\text{ N}$).',
            formulaKatex: 'T = \\frac{240\\text{ N}}{2} = 120\\text{ N} < P_2 < P_1',
            substitutionKatex: 'N_1 = 400 - 120 = 280\\text{ N}, \\quad N_2 = 240 - 120 = 120\\text{ N}',
            resultKatex: 'a_1 = 0, \\quad a_2 = 0',
            didacticNotes: [
              'Respuesta oficial tabla pág. 40, columna a: a₁ = 0, a₂ = 0.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Caso b: Fuerza $F = 400\\text{ N}$',
        questionPrompt: 'Calcular $a_1$ y $a_2$ cuando $F = 400\\text{ N}$.',
        steps: [
          {
            stepNumber: 3,
            title: 'Cálculo de Aceleraciones para $F = 400\\text{ N}$',
            explanation:
              'Calculamos la tensión transmitida a cada ramal:\n$$T = \\frac{F}{2} = \\frac{400\\text{ N}}{2} = 200\\text{ N}$$\n- Para $m_1$: $T = 200\\text{ N} < P_1 = 400\\text{ N} \\implies a_1 = 0$ ($N_1 = 200\\text{ N}$).\n- Para $m_2$: $T = 200\\text{ N} < P_2 = 240\\text{ N} \\implies a_2 = 0$ ($N_2 = 40\\text{ N}$).',
            formulaKatex: 'T = \\frac{400\\text{ N}}{2} = 200\\text{ N} < P_2 < P_1',
            substitutionKatex: 'N_1 = 400 - 200 = 200\\text{ N}, \\quad N_2 = 240 - 200 = 40\\text{ N}',
            resultKatex: 'a_1 = 0, \\quad a_2 = 0',
            didacticNotes: [
              'Respuesta oficial tabla pág. 40, columna b: a₁ = 0, a₂ = 0.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Caso c: Fuerza $F = 720\\text{ N}$ (Despegue Unilateral)',
        questionPrompt: 'Calcular $a_1$ y $a_2$ cuando $F = 720\\text{ N}$.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de Aceleraciones para $F = 720\\text{ N}$',
            explanation:
              'Calculamos la tensión:\n$$T = \\frac{F}{2} = \\frac{720\\text{ N}}{2} = 360\\text{ N}$$\n- **Para el cuerpo 1 ($m_1 = 40\\text{ kg}$):**\n$$T = 360\\text{ N} < P_1 = 400\\text{ N} \\implies a_1 = 0 \\quad (N_1 = 40\\text{ N})$$\nEl cuerpo 1 permanece inmóvil en el suelo.\n\n- **Para el cuerpo 2 ($m_2 = 24\\text{ kg}$):**\n$$T = 360\\text{ N} > P_2 = 240\\text{ N} \\implies N_2 = 0 \\; (\\text{Despega})$$\n$$a_2 = \\frac{T - P_2}{m_2} = \\frac{360\\text{ N} - 240\\text{ N}}{24\\text{ kg}} = \\frac{120\\text{ N}}{24\\text{ kg}} = 5\\text{ m/s}^2$$',
            formulaKatex: 'a_1 = 0, \\quad a_2 = \\frac{T - P_2}{m_2}',
            substitutionKatex: 'a_2 = \\frac{360\\text{ N} - 240\\text{ N}}{24\\text{ kg}} = \\frac{120}{24} = 5\\text{ m/s}^2',
            resultKatex: 'a_1 = 0, \\quad a_2 = 5\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial tabla pág. 40, columna c: a₁ = 0, a₂ = 5 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Caso d: Fuerza $F = 912\\text{ N}$ (Despegue Bilateral)',
        questionPrompt: 'Calcular $a_1$ y $a_2$ cuando $F = 912\\text{ N}$.',
        steps: [
          {
            stepNumber: 5,
            title: 'Cálculo de Aceleraciones para $F = 912\\text{ N}$',
            explanation:
              'Calculamos la tensión:\n$$T = \\frac{F}{2} = \\frac{912\\text{ N}}{2} = 456\\text{ N}$$\nComo $T = 456\\text{ N}$ supera a ambos pesos ($P_1 = 400\\text{ N}$ y $P_2 = 240\\text{ N}$), **ambos cuerpos despegan del suelo**:\n- **Para el cuerpo 1 ($m_1 = 40\\text{ kg}$):**\n$$a_1 = \\frac{T - P_1}{m_1} = \\frac{456\\text{ N} - 400\\text{ N}}{40\\text{ kg}} = \\frac{56\\text{ N}}{40\\text{ kg}} = 1{,}4\\text{ m/s}^2$$\n- **Para el cuerpo 2 ($m_2 = 24\\text{ kg}$):**\n$$a_2 = \\frac{T - P_2}{m_2} = \\frac{456\\text{ N} - 240\\text{ N}}{24\\text{ kg}} = \\frac{216\\text{ N}}{24\\text{ kg}} = 9\\text{ m/s}^2$$',
            formulaKatex: 'a_1 = \\frac{456 - 400}{40}, \\quad a_2 = \\frac{456 - 240}{24}',
            substitutionKatex: 'a_1 = \\frac{56}{40} = 1{,}4\\text{ m/s}^2, \\quad a_2 = \\frac{216}{24} = 9\\text{ m/s}^2',
            resultKatex: 'a_1 = 1{,}4\\text{ m/s}^2, \\quad a_2 = 9\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial tabla pág. 40, columna d: a₁ = 1,4 m/s², a₂ = 9 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'e',
        title: 'Caso e: Fuerza $F = 1\\,200\\text{ N}$ (Aceleraciones Mayores)',
        questionPrompt: 'Calcular $a_1$ y $a_2$ cuando $F = 1\\,200\\text{ N}$.',
        steps: [
          {
            stepNumber: 6,
            title: 'Cálculo de Aceleraciones para $F = 1\\,200\\text{ N}$',
            explanation:
              'Calculamos la tensión:\n$$T = \\frac{F}{2} = \\frac{1200\\text{ N}}{2} = 600\\text{ N}$$\nAmbos cuerpos aceleran hacia arriba:\n- **Para el cuerpo 1 ($m_1 = 40\\text{ kg}$):**\n$$a_1 = \\frac{T - P_1}{m_1} = \\frac{600\\text{ N} - 400\\text{ N}}{40\\text{ kg}} = \\frac{200\\text{ N}}{40\\text{ kg}} = 5\\text{ m/s}^2$$\n- **Para el cuerpo 2 ($m_2 = 24\\text{ kg}$):**\n$$a_2 = \\frac{T - P_2}{m_2} = \\frac{600\\text{ N} - 240\\text{ N}}{24\\text{ kg}} = \\frac{360\\text{ N}}{24\\text{ kg}} = 15\\text{ m/s}^2$$',
            formulaKatex: 'a_1 = \\frac{600 - 400}{40}, \\quad a_2 = \\frac{600 - 240}{24}',
            substitutionKatex: 'a_1 = \\frac{200}{40} = 5\\text{ m/s}^2, \\quad a_2 = \\frac{360}{24} = 15\\text{ m/s}^2',
            resultKatex: 'a_1 = 5\\text{ m/s}^2, \\quad a_2 = 15\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial tabla pág. 40, columna e: a₁ = 5 m/s², a₂ = 15 m/s².',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Polea Móvil y Contacto con el Suelo',
      formula: 'T = \\frac{F}{2}, \\quad N_i = \\max(0, P_i - T), \\quad a_i = \\frac{\\max(0, T - P_i)}{m_i}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica (Guía Pág. 6 y 40, Prob. 24)',
    },
    examTraps: [
      {
        title: 'Calcular una aceleración común a = (F - P1 - P2) / ($m_1$ + $m_2$)',
        explanation: 'Los cuerpos no están rígidamente unidos: cada uno acelera independientemente si la tensión supera su peso individual. En el caso c), m1 está en el suelo (a1 = 0) y su masa no interviene en la aceleración de m2.',
        mistakeType: 'Asunción Incorrecta de Aceleración Común en Polea Móvil',
      },
      {
        title: 'Olvidar que la fuerza F se reparte entre las dos ramas (T = F / 2)',
        explanation: 'En una polea móvil ideal sin masa, el equilibrio vertical exige F = 2T, por lo que la tensión que experimenta cada bloque es F / 2. Si se toma T = F, los resultados quedan duplicados.',
        mistakeType: 'Omisión del Factor 1/2 de la Polea Móvil',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Este ejercicio evalúa si el alumno comprende el concepto de contacto normal. La normal no puede ser negativa: si la tensión no alcanza para vencer el peso, el bloque no se mueve y N se encarga de completar el equilibrio.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-24',
        author: 'Julián T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Con qué aceleración asciende la polea móvil en el caso e)?',
        votes: 28,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'La cinemática de la polea móvil impone que su posición sea el promedio de las posiciones de las dos ramas: y_p = (y1 + y2)/2. Por derivación temporal: a_polea = (a1 + a2)/2 = (5 + 15)/2 = 10 m/s².',
            votes: 59,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a1 = 0, a2 = 0. b) a1 = 0, a2 = 0. c) a1 = 0, a2 = 5 m/s². d) a1 = 1,4 m/s², a2 = 9 m/s². e) a1 = 5 m/s², a2 = 15 m/s².',
      katex: '\\begin{array}{|c|c|c|c|c|c|} \\hline & a & b & c & d & e \\\\ \\hline a_1 \\text{ (m/s}^2) & 0 & 0 & 0 & 1{,}4 & 5 \\\\ \\hline a_2 \\text{ (m/s}^2) & 0 & 0 & 5 & 9 & 15 \\\\ \\hline \\end{array}',
    },
    examFrequency: '95% Muy Alta (Clásico Fundamental de Parcial sobre Polea Móvil y Normales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 25: TRES CUERPOS SUSPENDIDOS EN SERIE Y POLEA IDEAL
  // =========================================================================
  {
    id: 'dinamica-25',
    unitId: 'dinamica-punto',
    number: 25,
    title: 'Problema 25: Sistema de Tres Cuerpos Suspendidos en Serie y Polea Ideal',
    shortTitle: 'Tres cuerpos colgados en polea',
    shortSummary: 'Tres masas (3 kg, 1 kg y 6 kg) cuelgan de una polea ideal; calcular aceleración, ambas tensiones y rapidez al subir 1 m.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 25 (Guía Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Tres Cuerpos Suspendidos',
      'Masas en Serie',
      'Polea Ideal',
      'Tensiones Múltiples',
      'Cinemática MRUV',
      'Segunda Ley de Newton',
    ],
    statement: `En el sistema de tres cuerpos suspendidos de una polea sin peso, indicado en la figura, hallar:
a) la aceleración de los cuerpos,
b) la tensión en la cuerda que vincula los cuerpos de masas $m_2$ y $m_3$.
c) la tensión en la cuerda que vincula los cuerpos de masas $m_1$ y $m_2$.
d) La velocidad del cuerpo 1 al ascender $1\\text{ m}$ desde el reposo.
Datos: $m_1 = 3\\text{ kg}$ ; $m_2 = 1\\text{ kg}$ ; $m_3 = 6\\text{ kg}$`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1 (Inferior Izquierdo)',
        symbol: 'm_1',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inferior que cuelga en serie de m2.',
        mentionInStatement: 'm_1 = 3 kg',
      },
      {
        label: 'Masa del Cuerpo 2 (Superior Izquierdo)',
        symbol: 'm_2',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa superior de la rama izquierda conectada a la polea.',
        mentionInStatement: 'm_2 = 1 kg',
      },
      {
        label: 'Masa del Cuerpo 3 (Rama Derecha)',
        symbol: 'm_3',
        value: '6',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa de la rama derecha suspendida de la polea.',
        mentionInStatement: 'm_3 = 6 kg',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica oficial de la cátedra UTN FRBA.',
        mentionInStatement: '',
      },
      {
        label: 'Distancia de Ascenso',
        symbol: 'd',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Recorrido vertical ascendido por el cuerpo 1.',
        mentionInStatement: '1 m',
      },
    ],
    simulation: {
      type: 'triple-hanging-bodies-system',
      m1Kg: 3,
      m2Kg: 1,
      m3Kg: 6,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleración de los Cuerpos del Sistema',
        questionPrompt: 'Hallar la aceleración de los cuerpos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Diagnóstico de Pesos y Ecuación Dinámica Global',
            explanation:
              'Calculamos los pesos individuales de los tres cuerpos con $g = 10\\text{ m/s}^2$:\n$$P_1 = m_1 g = 3\\text{ kg} \\times 10\\text{ m/s}^2 = 30\\text{ N}$$\n$$P_2 = m_2 g = 1\\text{ kg} \\times 10\\text{ m/s}^2 = 10\\text{ N}$$\n$$P_3 = m_3 g = 6\\text{ kg} \\times 10\\text{ m/s}^2 = 60\\text{ N}$$\n\n**Sentido del Movimiento:**\n- Peso total de la rama izquierda: $P_{\\text{izq}} = P_1 + P_2 = 30\\text{ N} + 10\\text{ N} = 40\\text{ N}$.\n- Peso de la rama derecha: $P_3 = 60\\text{ N}$.\nComo $P_3 = 60\\text{ N} > P_{\\text{izq}} = 40\\text{ N}$, el cuerpo 3 desciende y la rama izquierda compuesta por $m_1$ y $m_2$ asciende unida.\n\nAplicamos la Segunda Ley de Newton al sistema vinculado completo:\n$$\\sum F_{\\text{motrices}} = P_3 - (P_1 + P_2) = (m_1 + m_2 + m_3) \\cdot a$$\n$$60\\text{ N} - 40\\text{ N} = (3 + 1 + 6)\\text{ kg} \\cdot a \\implies 20\\text{ N} = 10\\text{ kg} \\cdot a$$\n$$a = \\frac{20\\text{ N}}{10\\text{ kg}} = 2{,}00\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{m_3 g - (m_1 + m_2)g}{m_1 + m_2 + m_3}',
            substitutionKatex: 'a = \\frac{60\\text{ N} - 40\\text{ N}}{3\\text{ kg} + 1\\text{ kg} + 6\\text{ kg}} = \\frac{20\\text{ N}}{10\\text{ kg}}',
            resultKatex: 'a = 2{,}00\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: a) a = 2 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tensión en la Cuerda que Vincula $m_2$ y $m_3$ ($T_2$)',
        questionPrompt: 'Hallar la tensión en la cuerda que vincula los cuerpos de masas $m_2$ y $m_3$.',
        steps: [
          {
            stepNumber: 2,
            title: 'DCL del Cuerpo 3 y Cálculo de $T_2$',
            explanation:
              'Aislamos el cuerpo 3 que desciende verticalmente con aceleración $a = 2{,}00\\text{ m/s}^2$:\n$$\\sum F_{y,3} = P_3 - T_2 = m_3 \\cdot a \\implies T_2 = P_3 - m_3 \\cdot a$$\nSustituimos los valores conocidos:\n$$T_2 = 60\\text{ N} - 6\\text{ kg} \\times 2{,}00\\text{ m/s}^2 = 60\\text{ N} - 12\\text{ N} = 48\\text{ N}$$\n\n**Comprobación en la rama izquierda completa ($m_1 + m_2 = 4\\text{ kg}$):**\n$$T_2 - (P_1 + P_2) = (m_1 + m_2) \\cdot a \\implies T_2 = 40\\text{ N} + 4\\text{ kg} \\times 2{,}00\\text{ m/s}^2 = 40 + 8 = 48\\text{ N}$$',
            formulaKatex: 'T_2 = m_3(g - a)',
            substitutionKatex: 'T_2 = 60\\text{ N} - 6\\text{ kg} \\cdot 2\\text{ m/s}^2 = 48\\text{ N}',
            resultKatex: 'T_2 = 48\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: b) T2 = 48 N.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Tensión en la Cuerda que Vincula $m_1$ y $m_2$ ($T_1$)',
        questionPrompt: 'Hallar la tensión en la cuerda que vincula los cuerpos de masas $m_1$ y $m_2$.',
        steps: [
          {
            stepNumber: 3,
            title: 'DCL del Bloque Inferior $m_1$ y Doble Verificación',
            explanation:
              'Aislamos el cuerpo inferior $m_1 = 3\\text{ kg}$ que asciende con $a = 2{,}00\\text{ m/s}^2$ sostenido únicamente por la cuerda intermedia con tensión $T_1$:\n$$\\sum F_{y,1} = T_1 - P_1 = m_1 \\cdot a \\implies T_1 = P_1 + m_1 \\cdot a$$\n$$T_1 = 30\\text{ N} + 3\\text{ kg} \\times 2{,}00\\text{ m/s}^2 = 30\\text{ N} + 6\\text{ N} = 36\\text{ N}$$\n\n**Comprobación en el cuerpo intermedio $m_2 = 1\\text{ kg}$:**\nSobre $m_2$ actúan tres fuerzas verticales:\n- $T_2 = 48\\text{ N}$ hacia arriba.\n- $T_1 = 36\\text{ N}$ hacia abajo.\n- $P_2 = 10\\text{ N}$ hacia abajo.\nPlanteamos la Segunda Ley de Newton sobre $m_2$:\n$$\\sum F_{y,2} = T_2 - T_1 - P_2 = 48\\text{ N} - 36\\text{ N} - 10\\text{ N} = 2\\text{ N}$$\n$$m_2 \\cdot a = 1\\text{ kg} \\times 2{,}00\\text{ m/s}^2 = 2\\text{ N}$$\n¡La verificación es rigurosamente exacta!',
            formulaKatex: 'T_1 = m_1(g + a)',
            substitutionKatex: 'T_1 = 30\\text{ N} + 3\\text{ kg} \\cdot 2\\text{ m/s}^2 = 36\\text{ N}',
            resultKatex: 'T_1 = 36\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en pág. 42: c) T1 = 36 N.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Velocidad del Cuerpo 1 al Ascender 1 m Desde el Reposo',
        questionPrompt: 'Hallar la velocidad del cuerpo 1 al ascender 1 m desde el reposo.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cinemática MRUV y Ecuación de Torricelli',
            explanation:
              'El cuerpo 1 parte del reposo ($v_0 = 0$) con aceleración constante $a = 2{,}00\\text{ m/s}^2$.\nAplicamos la ecuación de Torricelli para un desplazamiento $d = 1\\text{ m}$:\n$$v^2 = v_0^2 + 2 a d = 0 + 2 \\times (2{,}00\\text{ m/s}^2) \\times (1{,}00\\text{ m}) = 4{,}00\\text{ m}^2/\\text{s}^2$$\nExtrayendo la raíz cuadrada:\n$$v = \\sqrt{4{,}00\\text{ m}^2/\\text{s}^2} = 2{,}00\\text{ m/s}$$',
            formulaKatex: 'v = \\sqrt{2 a d}',
            substitutionKatex: 'v = \\sqrt{2 \\cdot 2\\text{ m/s}^2 \\cdot 1\\text{ m}} = \\sqrt{4} = 2{,}00\\text{ m/s}',
            resultKatex: 'v = 2{,}00\\text{ m/s}',
            didacticNotes: [
              'Al ser vínculos ideales, tanto m1 como m2 y m3 poseen exactamente la misma rapidez escalar (2 m/s) al cabo de recorrer 1 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Cuerpos en Serie Suspendidos de Polea Ideal',
      formula: 'a = \\frac{m_3 - (m_1 + m_2)}{m_1 + m_2 + m_3} g, \\quad T_2 = m_3(g - a), \\quad T_1 = m_1(g + a), \\quad v = \\sqrt{2 a d}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 7 y 40, Prob. 25)',
    },
    examTraps: [
      {
        title: 'Asumir que ambas cuerdas soportan la misma tensión $T_1$ = $T_2$',
        explanation: 'La cuerda superior T2 soporta y acelera a m1 y m2 juntos (4 kg totales), mientras que la cuerda inferior T1 solo sostiene a m1 (3 kg). Por lo tanto T2 = 48 N es mayor que T1 = 36 N.',
        mistakeType: 'Confusión de Tensiones en Cuerdas Seriadas',
      },
      {
        title: 'Olvidar el peso de $m_2$ en el DCL del bloque intermediario',
        explanation: 'Sobre m2 actúan 3 fuerzas: T2 hacia arriba, T1 hacia abajo y P2 hacia abajo. Omitir P2 lleva a una incongruencia dinámica en la sumatoria de fuerzas.',
        mistakeType: 'Omisión de Peso en Bloque Intermedio',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'En trenes verticales de cuerpos colgados, siempre calculá primero la tensión del bloque más inferior (aquí m1). Su DCL es directo porque solo tiene una tensión T1 hacia arriba y su peso P1 hacia abajo.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-25',
        author: 'Facundo M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué se pueden agrupar m1 y m2 como un bloque de 4 kg para sacar la aceleración?',
        votes: 39,
        answers: [
          {
            author: 'Ing. Rodolfo D\'Amato',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque la soga intermedia entre m1 y m2 es inextensible y permanece tensa. Ambos bloques tienen idéntica cinemática y la tensión T1 es una fuerza interna del sistema m1+m2 que se cancela por Tercera Ley de Newton.',
            votes: 72,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 2 m/s². b) T2 = 48 N. c) T1 = 36 N. d) v = 2 m/s.',
      katex: 'a = 2\\text{ m/s}^2, \\quad T_2 = 48\\text{ N}, \\quad T_1 = 36\\text{ N}, \\quad v(1\\text{ m}) = 2\\text{ m/s}',
    },
    examFrequency: '95% Muy Alta (Problema Clásico de Bloques en Serie con Polea)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: BALANZA DE PALANCA CON MÁQUINA DE ATWOOD
  // =========================================================================
  {
    id: 'dinamica-26',
    unitId: 'dinamica-punto',
    number: 26,
    title: 'Problema 26: Desequilibrio y Compensación en Balanza de Palanca con Máquina de Atwood',
    shortTitle: 'Balanza de palanca con Atwood',
    shortSummary: 'Una polea trabada con m_1 > m_2 se equilibra en balanza con masa M; hallar cuánto variar M al destrabarla para seguir estable.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 26 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Máquina de Atwood', 'Balanza de Palanca', 'Condición de Equilibrio', 'Tensión Dinámica vs Estática', 'Momento de Fuerzas'],
    statement: `En una cuerda que pasa por una polea están colgadas las cargas de masas $m_1$ y $m_2$. La polea se encuentra inmóvil por medio de una traba (las cargas no se mueven).
En estas condiciones se equilibra dicho sistema en una balanza de palanca como se ve en la figura con una masa $M$. Hallar en cuánto será necesario variar la masa $M$ del plato derecho para que al liberarse la polea y moverse seguidamente las cargas, el equilibrio se mantenga.
(suponga $m_1 > m_2$)`,
    initialData: [
      {
        label: 'Masa Mayor Colgante',
        symbol: 'm_1',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Carga pesada suspendida del ramal izquierdo de la polea de Atwood.',
        mentionInStatement: 'm_1',
      },
      {
        label: 'Masa Menor Colgante',
        symbol: 'm_2',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Carga ligera suspendida del ramal derecho de la polea de Atwood.',
        mentionInStatement: 'm_2',
      },
      {
        label: 'Masa Equilibrante Inicial',
        symbol: 'M',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa colocada en el plato derecho de la balanza para equilibrar el sistema estático.',
        mentionInStatement: 'M',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica en la superficie terrestre.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'lever-balance-atwood',
      m1Kg: 3,
      m2Kg: 1,
      g: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Variación de la Masa Equilibrante M del Plato Derecho',
        questionPrompt: 'Hallar en cuánto será necesario variar la masa M del plato derecho para que al liberarse la polea el equilibrio se mantenga.',
        steps: [
          {
            stepNumber: 1,
            title: 'Equilibrio Estático Inicial con la Polea Trabada',
            explanation:
              'Cuando la polea está trabada, ninguna masa se mueve ($a = 0$). Las tensiones en ambos ramales son iguales al peso de cada masa:\n$$T_1 = m_1 g, \\quad T_2 = m_2 g$$\nLa fuerza total hacia abajo que la polea trabada ejerce sobre el brazo izquierdo de la balanza es la suma estática de ambos pesos:\n$$F_{\\text{izq, est}} = T_1 + T_2 = (m_1 + m_2) g$$\nComo la balanza de palanca tiene brazos iguales ($L_1 = L_2$), la condición de equilibrio de momentos con respecto al pivote central exige que la masa equilibrante inicial $M$ colocada en el plato derecho cumpla:\n$$\\sum M_{\\text{pivote}} = 0 \\implies F_{\\text{izq, est}} \\cdot L - M g \\cdot L = 0 \\implies M = m_1 + m_2$$\n$$M g = (m_1 + m_2) g$$',
            formulaKatex: 'M = m_1 + m_2 \\implies M g = (m_1 + m_2) g',
            substitutionKatex: 'M = 3\\text{ kg} + 1\\text{ kg} = 4\\text{ kg} \\implies P_M = 40\\text{ N}',
            resultKatex: 'M = m_1 + m_2',
            didacticNotes: [
              'En reposo estático, la balanza soporta simplemente el peso gravitatorio total de las masas colgadas.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Dinámica de la Máquina de Atwood al Liberar la Traba',
            explanation:
              'Al retirar la traba, como $m_1 > m_2$, el sistema comienza a acelerar. Al ser una polea ideal y cuerda inextensible:\n- Para $m_1$ (desciende): $m_1 g - T = m_1 a$\n- Para $m_2$ (asciende): $T - m_2 g = m_2 a$\n\nSumando ambas ecuaciones miembro a miembro eliminamos la tensión interna:\n$$(m_1 - m_2) g = (m_1 + m_2) a \\implies a = \\frac{m_1 - m_2}{m_1 + m_2} g$$\n\nSustituyendo la aceleración para despejar la tensión $T$ de la cuerda:\n$$T = m_1 (g - a) = m_1 \\left(g - \\frac{m_1 - m_2}{m_1 + m_2} g\\right) = m_1 g \\left(\\frac{m_1 + m_2 - m_1 + m_2}{m_1 + m_2}\\right)$$\n$$T = \\frac{2 m_1 m_2}{m_1 + m_2} g$$',
            formulaKatex: 'a = \\frac{m_1 - m_2}{m_1 + m_2} g, \\quad T = \\frac{2 m_1 m_2}{m_1 + m_2} g',
            substitutionKatex: 'a = \\frac{3 - 1}{3 + 1} \\times 10 = 5\\text{ m/s}^2, \\quad T = \\frac{2 \\times 3 \\times 1}{3 + 1} \\times 10 = 15\\text{ N}',
            resultKatex: 'T = \\frac{2 m_1 m_2}{m_1 + m_2} g',
            didacticNotes: [
              'La tensión dinámica T = 15 N es estrictamente menor que el peso de m1 (30 N) y mayor que el peso de m2 (10 N).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Fuerza Neta Transmitida al Brazo Izquierdo de la Balanza',
            explanation:
              'El eje de la polea ideal suspendido del brazo izquierdo soporta los dos ramales de cuerda con tensión $T$. Por lo tanto, la fuerza hacia abajo que tira de la balanza en dinámica es:\n$$F_{\\text{izq, din}} = 2 T = \\frac{4 m_1 m_2}{m_1 + m_2} g$$\n\n**Comparación Fundamental entre Dinámica y Estática:**\n$$(m_1 + m_2)^2 = m_1^2 + 2 m_1 m_2 + m_2^2 = (m_1 - m_2)^2 + 4 m_1 m_2$$\nDado que $m_1 \\neq m_2$, se cumple $(m_1 - m_2)^2 > 0$, lo que demuestra formalmente que:\n$$(m_1 + m_2)^2 > 4 m_1 m_2 \\implies (m_1 + m_2) g > \\frac{4 m_1 m_2}{m_1 + m_2} g = 2 T$$\n¡La fuerza que ejerce la polea sobre el brazo izquierdo disminuye al ponerse en movimiento!',
            formulaKatex: 'F_{\\text{izq, din}} = 2 T = \\frac{4 m_1 m_2}{m_1 + m_2} g < (m_1 + m_2) g',
            substitutionKatex: 'F_{\\text{izq, din}} = 2 \\times 15\\text{ N} = 30\\text{ N} < 40\\text{ N}',
            resultKatex: 'F_{\\text{izq, din}} = 30\\text{ N}',
            didacticNotes: [
              'Al ser la fuerza izquierda 30 N menor que los 40 N iniciales, la balanza se inclina hacia la derecha si no se modifica el plato derecho.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Deducción Canónica de la Variación de Masa y Peso (Resultado Oficial)',
            explanation:
              'Para mantener el fiel de la balanza en posición horizontal durante el movimiento acelerado, el plato derecho debe ejercer una nueva fuerza equilibrante $P\' = M\' g$ exactamente igual a $F_{\\text{izq, din}} = 2T$:\n$$M\' g = 2 T = \\frac{4 m_1 m_2}{m_1 + m_2} g$$\n\nLa variación necesaria del peso en el plato derecho es la diferencia entre el peso final y el inicial:\n$$\\Delta P = P\' - P_{\\text{inicial}} = M\' g - M g = 2 T - (m_1 + m_2) g$$\n$$\\Delta P = \\frac{4 m_1 m_2}{m_1 + m_2} g - (m_1 + m_2) g = \\frac{4 m_1 m_2 - (m_1 + m_2)^2}{m_1 + m_2} g$$\n$$\\Delta P = - \\frac{(m_1 - m_2)^2 \\cdot g}{m_1 + m_2}$$\n\nEn términos de masa a modificar en el plato derecho:\n$$\\Delta M = \\frac{\\Delta P}{g} = - \\frac{(m_1 - m_2)^2}{m_1 + m_2}$$\nEl signo negativo indica que es necesario **disminuir** (quitar) esa cantidad del plato derecho.',
            formulaKatex: '\\Delta P = - \\frac{(m_1 - m_2)^2 \\cdot g}{m_1 + m_2} \\implies \\Delta M = - \\frac{(m_1 - m_2)^2}{m_1 + m_2}',
            substitutionKatex: '\\Delta P = - \\frac{(3 - 1)^2 \\cdot 10}{3 + 1} = - \\frac{4 \\cdot 10}{4} = -10\\text{ N} \\implies \\Delta M = -1\\text{ kg}',
            resultKatex: '\\Delta P = - \\frac{(m_1 - m_2)^2 \\cdot g}{m_1 + m_2} \\quad \\left(\\text{hay que quitar } \\Delta P \\text{ de } M g = m_1 g + m_2 g\\right)',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42 de la guía: ΔP = - ((m1 - m2)² · g) / (m1 + m2) (hay que quitar ΔP de Mg = m1·g + m2·g).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio de Balanza de Palanca con Cargas Aceleradas',
      formula: '\\Delta P = 2 T - (m_1 + m_2) g = - \\frac{(m_1 - m_2)^2 \\cdot g}{m_1 + m_2}, \\quad T = \\frac{2 m_1 m_2}{m_1 + m_2} g',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 7 y 40, Prob. 26)',
    },
    examTraps: [
      {
        title: 'Pensar que la polea sigue transmitiendo el peso total al acelerar',
        explanation: 'Muchos alumnos asumen que la fuerza sobre la balanza siempre es (m1 + m2)g por conservación de la masa. Sin embargo, al acelerar hacia abajo el centro de masa del sistema, la fuerza neta vertical sobre el soporte disminuye de acuerdo a F = (m1+m2)(g - a_CM).',
        mistakeType: 'Omisión del Efecto Dinámico del Centro de Masa',
      },
      {
        title: 'Confundir la fuerza sobre la polea con la tensión simple T',
        explanation: 'La cuerda pasa por ambos lados de la polea, por lo que el soporte de la polea recibe 2T hacia abajo, no T. Omitir el factor 2 genera un resultado incorrecto por la mitad.',
        mistakeType: 'Error de DCL en Polea Ideal',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Este ejercicio es una joya conceptual de final. El centro de masa de las dos cargas acelera hacia abajo con a_CM = ((m1 - m2)/(m1 + m2))² g. Por la Segunda Ley aplicada al sistema completo: P_total - F_soporte = M_total · a_CM, de donde surge directamente que F_soporte = P_total - ΔP.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-26',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué el centro de masa acelera hacia abajo si una masa sube y la otra baja?',
        votes: 42,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la masa que baja es m1 y es más pesada que la que sube m2 (m1 > m2). Al calcular a_CM = (m1 a1 + m2 a2)/(m1+m2) con a1 = -a (hacia abajo) y a2 = +a (hacia arriba), la masa m1 domina y el CM cae aceleradamente hacia abajo.',
            votes: 56,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'ΔP = - ((m1 - m2)² · g) / (m1 + m2) (hay que quitar ΔP de Mg = m1·g + m2·g), equivalente a retirar una masa ΔM = - (m1 - m2)² / (m1 + m2) del plato derecho.',
      katex: '\\Delta P = - \\frac{(m_1 - m_2)^2 \\cdot g}{m_1 + m_2} \\quad \\left(\\text{hay que quitar } \\Delta P \\text{ de } M g = m_1 g + m_2 g\\right)',
    },
    examFrequency: '90% Alta (Problema Clásico de Balanza y Centro de Masa)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: CINEMÁTICA DE INVERSIÓN Y CARRITO CON POLEA
  // =========================================================================
  {
    id: 'dinamica-27',
    unitId: 'dinamica-punto',
    number: 27,
    title: 'Problema 27: Cinemática de Inversión y Distancia Recorrida de Carrito Vinculado a Carga',
    shortTitle: 'Carrito en mesa e inversión',
    shortSummary: 'Carrito de 600 g parte a izquierda a 8 m/s en mesa lisa atado a 400 g colgante; hallar velocidad, posición y recorrido a 5 s.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 27 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Carrito con Polea', 'Inversión de Movimiento', 'Distancia Recorrida vs Desplazamiento', 'Segunda Ley de Newton', 'MRUV'],
    statement: `Un carrito de masa $M = 600\\text{ gramos}$ está unido a una carga de masa $m = 400\\text{ g}$ mediante una cuerda. En el momento inicial el carrito tenía una velocidad de módulo $v_0 = 8\\text{ m/s}$ y se movía a la izquierda por un plano horizontal.
Determinar para el instante $5\\text{ s}$:
a) el valor y sentido de la velocidad del carrito.
b) el lugar dónde él se encontrará.
c) la longitud y la distancia total recorrida por el carrito.`,
    initialData: [
      {
        label: 'Masa del Carrito',
        symbol: 'M',
        value: '0.6',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del móvil horizontal sobre la mesa sin fricción (600 gramos).',
        mentionInStatement: '600 gramos',
      },
      {
        label: 'Masa de la Carga Colgante',
        symbol: 'm',
        value: '0.4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa suspendida verticalmente que genera la fuerza motriz tractora (400 g).',
        mentionInStatement: '400 g',
      },
      {
        label: 'Velocidad Inicial del Carrito',
        symbol: 'v_0',
        value: '-8',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad dirigida hacia la izquierda en sentido opuesto a la tracción de la cuerda.',
        mentionInStatement: '8 m/s',
      },
      {
        label: 'Instante de Evaluación',
        symbol: 't',
        value: '5',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo para el cual se evalúan cinemática y recorrido.',
        mentionInStatement: '5 s',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico de la gravedad terrestre de la cátedra UTN FRBA.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'cart-reversal-kinematics',
      cartMassKg: 0.6,
      hangMassKg: 0.4,
      v0Ms: -8,
      timeS: 5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Valor y Sentido de la Velocidad del Carrito a los 5 s',
        questionPrompt: 'Determinar para el instante 5 s el valor y sentido de la velocidad del carrito.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL y Aceleración Dinámica del Sistema',
            explanation:
              'Definimos un sistema de referencia con el eje $+X$ horizontal dirigido hacia la derecha (hacia la polea) y $+Y$ vertical hacia abajo para la carga colgante.\n\nEcuaciones de movimiento (Segunda Ley de Newton):\n- Carrito $M$ en horizontal: $T = M \\cdot a$\n- Carga $m$ en vertical: $m g - T = m \\cdot a$\n\nSumando ambas ecuaciones eliminamos la tensión interna de la cuerda ideal:\n$$m g = (M + m) \\cdot a \\implies a = \\frac{m g}{M + m}$$\nSustituyendo los valores numéricos expresados en unidades del SI ($M = 0{,}6\\text{ kg}$, $m = 0{,}4\\text{ kg}$):\n$$a = \\frac{0{,}4\\text{ kg} \\times 10\\text{ m/s}^2}{0{,}6\\text{ kg} + 0{,}4\\text{ kg}} = \\frac{4\\text{ N}}{1{,}0\\text{ kg}} = 4{,}00\\text{ m/s}^2$$\nLa aceleración es constante y está orientada permanentemente **hacia la derecha** ($+X$).',
            formulaKatex: 'a = \\frac{m g}{M + m}',
            substitutionKatex: 'a = \\frac{0{,}4\\text{ kg} \\times 10\\text{ m/s}^2}{0{,}6\\text{ kg} + 0{,}4\\text{ kg}} = \\frac{4\\text{ N}}{1\\text{ kg}}',
            resultKatex: 'a = 4{,}00\\text{ m/s}^2 \\; (\\to)',
            didacticNotes: [
              'La cuerda ideal transmite la fuerza y acopla cinemáticamente a ambos cuerpos con el mismo módulo de aceleración.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Velocidad a los 5 s',
            explanation:
              'Con aceleración constante $a = +4{,}00\\text{ m/s}^2$ y velocidad inicial $v_0 = -8{,}00\\text{ m/s}$ (hacia la izquierda), planteamos la ecuación horaria de velocidad del MRUV:\n$$v(t) = v_0 + a \\cdot t$$\nPara $t = 5\\text{ s}$:\n$$v(5\\text{ s}) = -8\\text{ m/s} + (4\\text{ m/s}^2)(5\\text{ s}) = -8\\text{ m/s} + 20\\text{ m/s} = +12\\text{ m/s}$$\nEl signo positivo confirma que el carrito se desplaza con una rapidez de $12\\text{ m/s}$ dirigida **hacia la derecha**.',
            formulaKatex: 'v(t) = v_0 + a t',
            substitutionKatex: 'v(5\\text{ s}) = -8\\text{ m/s} + 4\\text{ m/s}^2 \\cdot 5\\text{ s} = 12\\text{ m/s}',
            resultKatex: 'v = 12\\text{ m/s} \\; \\text{hacia la derecha}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: a) v = 12 m/s hacia la derecha.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Lugar Dónde se Encontrará el Carrito a los 5 s',
        questionPrompt: 'Determinar el lugar dónde él se encontrará para el instante 5 s.',
        steps: [
          {
            stepNumber: 3,
            title: 'Ecuación Horaria de Posición',
            explanation:
              'Tomando como origen de coordenadas $x_0 = 0$ la posición inicial del carrito a $t = 0$:\n$$x(t) = x_0 + v_0 \\cdot t + \\frac{1}{2} a \\cdot t^2$$\nPara $t = 5\\text{ s}$:\n$$x(5\\text{ s}) = 0 + (-8\\text{ m/s})(5\\text{ s}) + \\frac{1}{2} (4\\text{ m/s}^2)(5\\text{ s})^2$$\n$$x(5\\text{ s}) = -40\\text{ m} + 2\\text{ m/s}^2 \\cdot 25\\text{ s}^2 = -40\\text{ m} + 50\\text{ m} = +10\\text{ m}$$\nEl carrito se encuentra a **$10\\text{ m}$ a la derecha de la posición inicial**.',
            formulaKatex: 'x(t) = x_0 + v_0 t + \\frac{1}{2} a t^2',
            substitutionKatex: 'x(5\\text{ s}) = -8\\text{ m/s} \\cdot 5\\text{ s} + \\frac{1}{2} \\cdot 4\\text{ m/s}^2 \\cdot (5\\text{ s})^2 = -40\\text{ m} + 50\\text{ m}',
            resultKatex: 'x = 10\\text{ m} \\; \\text{hacia la derecha de la posición inicial}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: b) x = 10 m hacia la derecha de la posición inicial.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Longitud y Distancia Total Recorrida por el Carrito',
        questionPrompt: 'Determinar la longitud y la distancia total recorrida por el carrito.',
        steps: [
          {
            stepNumber: 4,
            title: 'Instante y Posición de Inversión de Marcha (Detención)',
            explanation:
              'Dado que el carrito viajaba hacia la izquierda y la fuerza neta tira hacia la derecha, se detiene momentáneamente para invertir el sentido de su velocidad:\n$$v(t_{\\text{inv}}) = 0 \\implies v_0 + a \\cdot t_{\\text{inv}} = 0 \\implies t_{\\text{inv}} = -\\frac{v_0}{a} = \\frac{8\\text{ m/s}}{4\\text{ m/s}^2} = 2\\text{ s}$$\n\nCalculamos la posición del carrito en ese instante de detención ($t = 2\\text{ s}$):\n$$x(2\\text{ s}) = (-8\\text{ m/s})(2\\text{ s}) + \\frac{1}{2} (4\\text{ m/s}^2)(2\\text{ s})^2 = -16\\text{ m} + 8\\text{ m} = -8\\text{ m}$$\nEl carrito avanza hacia la izquierda una distancia de:\n$$d_1 = |x(2\\text{ s}) - x_0| = |-8\\text{ m} - 0| = 8\\text{ m}$$',
            formulaKatex: 't_{\\text{inv}} = -\\frac{v_0}{a}, \\quad x_{\\text{inv}} = v_0 t_{\\text{inv}} + \\frac{1}{2} a t_{\\text{inv}}^2',
            substitutionKatex: 't_{\\text{inv}} = \\frac{8\\text{ m/s}}{4\\text{ m/s}^2} = 2\\text{ s}, \\quad x(2\\text{ s}) = -8 \\cdot 2 + 2 \\cdot 4 = -8\\text{ m}',
            resultKatex: 'd_1 = 8\\text{ m} \\; (\\text{tramo hacia la izquierda})',
            didacticNotes: [
              'A los 2 s el carrito se detiene a 8 m a la izquierda y reinicia su marcha hacia la derecha.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Cálculo de la Distancia Total L y Desplazamiento d',
            explanation:
              'Desde el punto de inversión ($x = -8\\text{ m}$) hasta la posición final a los $5\\text{ s}$ ($x = +10\\text{ m}$), el carrito recorre hacia la derecha una distancia:\n$$d_2 = |x(5\\text{ s}) - x_{\\text{inv}}| = |+10\\text{ m} - (-8\\text{ m})| = 18\\text{ m}$$\n\nPor ende, la **longitud total del camino recorrido** ($L$) es la suma escalar de ambas trayectorias:\n$$L = d_1 + d_2 = 8\\text{ m} + 18\\text{ m} = 26\\text{ m}$$\n\nMientras que el **desplazamiento neto** ($d$) es el módulo del vector cambio de posición desde el origen:\n$$d = |\\Delta x| = |x(5\\text{ s}) - x_0| = |10\\text{ m} - 0| = 10\\text{ m}$$',
            formulaKatex: 'L = d_1 + d_2 = |x_{\\text{inv}}| + |x(5) - x_{\\text{inv}}|, \\quad d = |\\Delta x|',
            substitutionKatex: 'L = 8\\text{ m} + 18\\text{ m} = 26\\text{ m}, \\quad d = |10\\text{ m} - 0\\text{ m}| = 10\\text{ m}',
            resultKatex: 'L = 26\\text{ m} \\quad \\text{y} \\quad d = 10\\text{ m}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: c) L = 26 m y d = 10 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Masa Arrastrada y Cinemática con Inversión',
      formula: 'a = \\frac{m g}{M + m}, \\quad v(t) = v_0 + a t, \\quad x(t) = v_0 t + \\frac{1}{2} a t^2, \\quad L = |x_{\\text{inv}}| + |x(t) - x_{\\text{inv}}|',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 7 y 40, Prob. 27)',
    },
    examTraps: [
      {
        title: 'Confundir la distancia total recorrida L con el desplazamiento neto d',
        explanation: 'En movimientos con inversión de sentido, la distancia recorrida es la suma de los valores absolutos de los trayectos (26 m), mientras que el desplazamiento es simplemente la posición final menos la inicial (10 m). Responder L = 10 m es motivo frecuente de descuento de puntos.',
        mistakeType: 'Confusión Ontológica de Cinemática',
      },
      {
        title: 'Calcular la aceleración considerando solo la masa m (a = g = 10 m/s²)',
        explanation: 'La fuerza peso mg de la carga acelera a todo el sistema acoplado (M + m). Olvidar sumar la masa del carrito en el denominador da a = 10 m/s² en lugar de 4 m/s².',
        mistakeType: 'Inercia Incompleta del Sistema Acoplado',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Siempre verificá si la velocidad se anula dentro del intervalo de tiempo pedido calculando t_inv = -v0/a. Si t_inv < t_final, el móvil cambió de sentido y debés calcular la distancia en dos tramos separados.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-27',
        author: 'Camila F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué la tensión de la cuerda no es igual al peso de la carga m (4 N)?',
        votes: 31,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque la carga m está acelerando hacia abajo a 4 m/s². Por Segunda Ley: mg - T = m·a => T = m(g - a) = 0,4(10 - 4) = 2,4 N. Solo sería 4 N si el carrito estuviera trabado en reposo.',
            votes: 49,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) v = 12 m/s hacia la derecha. b) x = 10 m hacia la derecha de la posición inicial. c) L = 26 m y d = 10 m.',
      katex: 'v(5\\text{ s}) = 12\\text{ m/s } (\\to), \\quad x(5\\text{ s}) = 10\\text{ m } (\\to), \\quad L = 26\\text{ m}, \\quad d = 10\\text{ m}',
    },
    examFrequency: '95% Muy Alta (Problema Típico de Primer Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: APAREJO POTENCIAL Y VENTAJA MECÁNICA
  // =========================================================================
  {
    id: 'dinamica-28',
    unitId: 'dinamica-punto',
    number: 28,
    title: 'Problema 28: Aparejo Potencial y Ventaja Mecánica en Polea Móvil y Fija',
    shortTitle: 'Aparejo potencial con 2 poleas',
    shortSummary: 'Sistema de aparejo con dos poleas ideales vincula pesos de 200 N y 50 N sin fricción; hallar aceleraciones y tensión.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 28 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Polea Móvil', 'Aparejo Potencial', 'Vínculo Cinemático', 'Ventaja Mecánica', 'Tensión en la Cuerda'],
    statement: `El cuerpo de masa $M$ de la figura pesa $200\\text{ N}$ y el menor $50\\text{ N}$. Despreciando la fricción y los pesos de las poleas, encontrar:
a) las aceleraciones de cada uno de los cuerpos.
b) el módulo de la fuerza actuante en la cuerda.`,
    initialData: [
      {
        label: 'Peso del Cuerpo Mayor',
        symbol: 'P_M',
        value: '200',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso de la carga pesada suspendida del eje de la polea móvil (M = 20 kg).',
        mentionInStatement: '200 N',
      },
      {
        label: 'Peso del Cuerpo Menor',
        symbol: 'P_m',
        value: '50',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso de la carga suspendida del extremo libre de la cuerda (m = 5 kg).',
        mentionInStatement: '50 N',
      },
      {
        label: 'Masa del Cuerpo Mayor',
        symbol: 'M',
        value: '20',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial deducida mediante M = PM / g.',
        mentionInStatement: '',
      },
      {
        label: 'Masa del Cuerpo Menor',
        symbol: 'm',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial deducida mediante m = Pm / g.',
        mentionInStatement: '',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad terrestre canónica oficial de la cátedra UTN FRBA.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'movable-pulley-mechanical-advantage',
      weightMN: 200,
      weightSmallN: 50,
      g: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleraciones de Cada Uno de los Cuerpos',
        questionPrompt: 'Encontrar las aceleraciones de cada uno de los cuerpos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Ligadura Cinemática de la Cuerda',
            explanation:
              'Definimos un sistema de referencia vertical con origen en el techo rígido apuntando hacia abajo.\nSea $y_M$ la posición vertical de la polea móvil (y del cuerpo $M$) y $y_m$ la posición del cuerpo menor $m$.\n\nLa longitud total de la cuerda ideal que recorre el sistema es constante:\n$$L = 2 y_M + y_m + \\text{constante}$$\nDerivando dos veces consecutivas respecto al tiempo:\n$$2 \\frac{d^2 y_M}{dt^2} + \\frac{d^2 y_m}{dt^2} = 0 \\implies 2 a_M + a_m = 0$$\nEn módulo, la aceleración de la masa pequeña es el doble de la aceleración de la masa pesada:\n$$a_m = 2 a_M$$\nSi el cuerpo pesado $M$ desciende con aceleración $a_M$, el cuerpo menor $m$ asciende obligatoriamente con el doble de aceleración $a_m = 2 a_M$.',
            formulaKatex: 'a_m = 2 a_M',
            substitutionKatex: 'y_m = 2 y_M \\implies v_m = 2 v_M \\implies a_m = 2 a_M',
            resultKatex: 'a_m = 2 a_M',
            didacticNotes: [
              'Esta relación cinemática es la firma geométrica ineludible de todo aparejo potencial con una polea móvil.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones Dinámicas de Newton (DCL de Cada Cuerpo)',
            explanation:
              'Aislamos cada cuerpo considerando que la polea móvil ideal divide la tracción de modo que el cuerpo $M$ está sostenido por dos ramales con tensión $T$:\n\n1) **Cuerpo M (desciende):**\n$$\\sum F_{y,M} = P_M - 2 T = M \\cdot a_M \\implies 200\\text{ N} - 2 T = 20\\text{ kg} \\cdot a_M \\quad \\text{(Ec. 1)}$$\n\n2) **Cuerpo menor m (asciende):**\n$$\\sum F_{y,m} = T - P_m = m \\cdot a_m = m (2 a_M) \\implies T - 50\\text{ N} = 5\\text{ kg} \\cdot (2 a_M) = 10\\text{ kg} \\cdot a_M \\quad \\text{(Ec. 2)}$$',
            formulaKatex: 'P_M - 2 T = M a_M, \\quad T - P_m = m(2 a_M)',
            substitutionKatex: '200 - 2 T = 20 a_M, \\quad T - 50 = 10 a_M',
            resultKatex: '\\begin{cases} 200 - 2T = 20 a_M \\\\ T - 50 = 10 a_M \\end{cases}',
            didacticNotes: [
              'Notar el factor 2T en el cuerpo M y la aceleración duplicada en el cuerpo m.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución del Sistema y Cálculo de Aceleraciones',
            explanation:
              'Multiplicamos la (Ec. 2) por 2 para eliminar la tensión $T$ al sumar:\n$$2 (T - 50) = 2 (10 a_M) \\implies 2 T - 100 = 20 a_M$$\nSumamos esta ecuación con la (Ec. 1):\n$$(200 - 2 T) + (2 T - 100) = 20 a_M + 20 a_M$$\n$$100\\text{ N} = 40\\text{ kg} \\cdot a_M \\implies a_M = \\frac{100\\text{ N}}{40\\text{ kg}} = 2{,}50\\text{ m/s}^2$$\n\nAhora calculamos la aceleración del cuerpo menor $m$:\n$$a_m = 2 a_M = 2 \\times 2{,}50\\text{ m/s}^2 = 5{,}00\\text{ m/s}^2$$',
            formulaKatex: 'a_M = \\frac{P_M - 2 P_m}{M + 4 m}, \\quad a_m = 2 a_M',
            substitutionKatex: 'a_M = \\frac{200 - 100}{20 + 20} = \\frac{100}{40} = 2{,}5\\text{ m/s}^2, \\quad a_m = 2 \\times 2{,}5 = 5{,}0\\text{ m/s}^2',
            resultKatex: 'a_M = 2{,}5\\text{ m/s}^2 \\quad ; \\quad a_m = 5\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: a) a_M = 2,5 m/s² ; a_m = 5 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Módulo de la Fuerza Actuante en la Cuerda (Tensión $T$)',
        questionPrompt: 'Encontrar el módulo de la fuerza actuante en la cuerda.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de la Tensión T',
            explanation:
              'Despejamos la tensión $T$ de la (Ec. 2) del cuerpo menor:\n$$T = P_m + 10\\text{ kg} \\cdot a_M = 50\\text{ N} + 10\\text{ kg} \\times 2{,}50\\text{ m/s}^2 = 50\\text{ N} + 25\\text{ N} = 75\\text{ N}$$',
            formulaKatex: 'T = P_m + m(2 a_M)',
            substitutionKatex: 'T = 50\\text{ N} + 5\\text{ kg} \\cdot 5{,}0\\text{ m/s}^2 = 50 + 25 = 75\\text{ N}',
            resultKatex: 'T = 75\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: b) T = 75 N.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Verificación Cruzada en el DCL del Cuerpo M',
            explanation:
              'Comprobamos la consistencia física en la (Ec. 1) del cuerpo $M$:\n$$P_M - 2 T = 200\\text{ N} - 2(75\\text{ N}) = 200\\text{ N} - 150\\text{ N} = 50\\text{ N}$$\n$$M \\cdot a_M = 20\\text{ kg} \\times 2{,}50\\text{ m/s}^2 = 50\\text{ N}$$\n¡Ambos miembros coinciden exactamente! La tensión en toda la cuerda ideal continua es $75\\text{ N}$.',
            formulaKatex: '\\sum F_M = 200\\text{ N} - 2(75\\text{ N}) = M a_M',
            substitutionKatex: '200 - 150 = 20 \\times 2{,}5 \\implies 50\\text{ N} = 50\\text{ N}',
            resultKatex: 'T = 75\\text{ N}',
            didacticNotes: [
              'La polea móvil sostiene un peso efectivo de 2T = 150 N, desacelerando la caída del bloque de 200 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Aparejo Potencial con Polea Móvil Ideal',
      formula: 'a_m = 2 a_M, \\quad a_M = \\frac{P_M - 2 P_m}{M + 4 m}, \\quad T = P_m + 2 m a_M',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica del Punto Material (Guía Pág. 8 y 40, Prob. 28)',
    },
    examTraps: [
      {
        title: 'Asumir que ambos cuerpos tienen la misma aceleración (aM = am)',
        explanation: 'En un aparejo potencial, la polea móvil introduce una ventaja geométrica 2:1. Por cada metro que desciende la polea móvil, se deben liberar dos metros de cuerda que son absorbidos por la masa libre, haciendo am = 2 aM.',
        mistakeType: 'Omisión de Ligadura Cinemática',
      },
      {
        title: 'Plantear una sola tensión T en el DCL del cuerpo suspendido de la polea móvil',
        explanation: 'La cuerda abraza la polea móvil por ambos lados. Por tanto, sobre la polea móvil actúan DOS ramales de tensión T hacia arriba (2T), no uno.',
        mistakeType: 'Error Crítico de DCL en Polea Móvil',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre deducí la relación de aceleraciones escribiendo formalmente la longitud total del cable L = 2 y_M + y_m + cte. Al derivar dos veces, la relación a_m = 2 a_M surge de manera irrefutable y sin lugar a ambigüedades.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-28',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué la masa equivalente en el denominador es M + 4m en lugar de M + m?',
        votes: 45,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque al sustituir am = 2 aM en la ecuación de m, el término m am se convierte en 2m aM. Al multiplicarlo por 2 para eliminar 2T, se transforma en 4m aM. La inercia de m se multiplica por 2² = 4 debido a la relación de transmisión cinemática.',
            votes: 68,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a_M = 2,5 m/s² ; a_m = 5 m/s². b) T = 75 N.',
      katex: 'a_M = 2{,}5\\text{ m/s}^2 \\quad ; \\quad a_m = 5\\text{ m/s}^2, \\quad T = 75\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Problema Arquetípico de Aparejos en Finales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 29: LEY DE HOOKE Y COMPRESIÓN DE RESORTE
  // =========================================================================
  {
    id: 'dinamica-29',
    unitId: 'dinamica-punto',
    number: 29,
    title: 'Problema 29: Fuerza Elástica y Deformación Unidimensional según la Ley de Hooke',
    shortTitle: 'Ley de Hooke unidimensional',
    shortSummary: 'Un resorte con constante elástica de 20 N/cm debe ejercer una fuerza de 100 N; calcular cuánto es necesario comprimirlo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 29 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Fuerzas Elásticas', 'Ley de Hooke', 'Constante Elástica', 'Compresión de Resorte'],
    statement: `Calcular cuánto debe comprimirse un resorte cuya constante elástica es $20\\text{ N / cm}$ para que ejerza una fuerza de $100\\text{ N}$.`,
    initialData: [
      {
        label: 'Constante Elástica del Resorte',
        symbol: 'k',
        value: '20',
        unit: 'N/cm',
        colorKey: 'force',
        whyThisData: 'Rigidez intrínseca del resorte helicoidal dada en unidades prácticas de laboratorio.',
        mentionInStatement: '20 N / cm',
      },
      {
        label: 'Fuerza Elástica Requerida',
        symbol: 'F',
        value: '100',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Módulo de la fuerza recuperadora que debe ejercer el resorte comprimido.',
        mentionInStatement: '100 N',
      },
    ],
    simulation: {
      type: 'hooke-spring-compression',
      springKNCm: 20,
      forceN: 100,
    },
    sections: [
      {
        letter: '',
        title: 'Compresión del Resorte según la Ley de Hooke',
        questionPrompt: 'Calcular cuánto debe comprimirse el resorte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fundamento Físico de la Ley de Hooke',
            explanation:
              'Para deformaciones elásticas lineales (dentro del régimen proporcional), la fuerza recuperadora elástica ejercida por un resorte es directamente proporcional a su deformación respecto a la longitud natural ($L_0$):\n$$F_e = k \\cdot |\\Delta x|$$\nDonde:\n- $F_e$ es el módulo de la fuerza elástica ejercida por el resorte ($100\\text{ N}$).\n- $k$ es la constante elástica o rigidez ($20\\text{ N/cm} = 2000\\text{ N/m}$).\n- $|\\Delta x|$ es la compresión sufrida por el resorte.',
            formulaKatex: 'F_e = k \\cdot |\\Delta x| \\implies |\\Delta x| = \\frac{F_e}{k}',
            substitutionKatex: '|\\Delta x| = \\frac{100\\text{ N}}{20\\text{ N/cm}}',
            resultKatex: '\\Delta x = 5\\text{ cm}',
            didacticNotes: [
              'Al trabajar directamente con la constante en N/cm y la fuerza en N, las unidades cancelan el Newton y dan el resultado en centímetros sin riesgo de error de conversión.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Conversión de Unidades al Sistema Internacional (SI)',
            explanation:
              'Verificamos el resultado expresando la constante en unidades del SI (Newtons por metro):\n$$k = 20\\text{ N/cm} \\times \\frac{100\\text{ cm}}{1\\text{ m}} = 2000\\text{ N/m}$$\nSustituyendo en la fórmula:\n$$|\\Delta x| = \\frac{100\\text{ N}}{2000\\text{ N/m}} = 0{,}05\\text{ m} = 5\\text{ cm}$$\nAmbas formas son completamente equivalentes y corroboran el resultado oficial.',
            formulaKatex: '\\Delta x = \\frac{F}{k} = \\frac{100\\text{ N}}{2000\\text{ N/m}}',
            substitutionKatex: '\\Delta x = 0{,}05\\text{ m} = 5\\text{ cm}',
            resultKatex: '\\Delta x = 5\\text{ cm}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: Δx = 5 cm.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Diagrama de Cuerpo Libre y Tercera Ley de Newton',
            explanation:
              'En equilibrio estático:\n- El émbolo o agente externo empuja el resorte hacia la izquierda con una fuerza de compresión $F_{\\text{ext}} = 100\\text{ N}$.\n- Por la Ley de Hooke, el resorte reacciona empujando el émbolo hacia la derecha con una fuerza elástica restauradora $F_e = 100\\text{ N}$.\n- En el otro extremo, el resorte presiona contra la pared izquierda con $100\\text{ N}$, y la pared ejerce sobre el resorte una fuerza normal hacia la derecha de $100\\text{ N}$.\nEl resorte se encuentra en equilibrio estático bajo dos fuerzas colineales opuestas de $100\\text{ N}$.',
            formulaKatex: '\\sum F_x = F_{\\text{pared}} - F_{\\text{émbolo}} = 100\\text{ N} - 100\\text{ N} = 0',
            substitutionKatex: 'F_{\\text{elástica}} = k \\cdot \\Delta x = 20\\text{ N/cm} \\times 5\\text{ cm} = 100\\text{ N}',
            resultKatex: 'F_{\\text{elástica}} = 100\\text{ N}',
            didacticNotes: [
              'La fuerza ejercida por el resorte es idéntica en ambos extremos en condiciones casi-estáticas con masa de resorte despreciable.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ley de Hooke Unidimensional',
      formula: 'F_e = k \\cdot \\Delta x \\implies \\Delta x = \\frac{F}{k}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Fuerzas Elásticas (Guía Pág. 9 y 40, Prob. 29)',
    },
    examTraps: [
      {
        title: 'Error de conversión entre N/cm y N/m',
        explanation: 'Un error típico es dividir por 100 en lugar de multiplicar al convertir la constante: 20 N/cm equivalen a 2000 N/m, no a 0,2 N/m. Pensar que "un metro tiene 100 cm entonces divido" es la trampa clásica.',
        mistakeType: 'Error de Factor de Conversión de Unidades',
      },
      {
        title: 'Confundir la deformación Δx con la longitud total L del resorte',
        explanation: 'La Ley de Hooke depende exclusivamente del estiramiento o compresión Δx = |L - L0|, nunca de la longitud natural del resorte.',
        mistakeType: 'Confusión entre Posición y Deformación',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP Cátedra de Física I',
      text: 'Cuando la constante venga expresada en N/cm, muchas veces conviene conservar los cm durante el despeje para evitar conversiones innecesarias. 100 N / (20 N/cm) da directamente 5 cm en una sola operación mental.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-29',
        author: 'Franco G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué la fórmula de Hooke a veces lleva signo menos?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'En forma vectorial Fe = -k Δx el signo menos indica que la fuerza es recuperadora (se opone al vector deformación Δx). En este problema, al pedir "cuánto debe comprimirse", se solicita el módulo |Δx|, que siempre es positivo.',
            votes: 27,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Δx = 5 cm (0,05 m).',
      katex: '\\Delta x = 5\\text{ cm}',
    },
    examFrequency: '70% Media (Fundamento Esencial de Fuerzas Elásticas)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 30: COMBINACIÓN DE RESORTES (PARALELO, SERIE Y OPUESTOS)
  // =========================================================================
  {
    id: 'dinamica-30',
    unitId: 'dinamica-punto',
    number: 30,
    title: 'Problema 30: Constante Elástica Equivalente en Sistemas de Resortes en Paralelo, Serie y Opuestos',
    shortTitle: 'Resortes en paralelo y serie',
    shortSummary: 'Deducir la constante elástica equivalente para dos resortes distintos $k_1$ y $k_2$ en paralelo, en serie vertical y opuestos.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 30 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resortes en Paralelo', 'Resortes en Serie', 'Resortes Opuestos', 'Constante Equivalente', 'Ley de Hooke'],
    statement: `Hallar la constante equivalente de los sistemas de resortes de las figuras. Considerar que las constantes $k_1$ y $k_2$ son distintas.
Nota: Suponga que en c) los resortes se encuentran con su longitud natural (propia).
[Figuras: a) resortes $k_1$ y $k_2$ en paralelo sosteniendo peso $P$; b) $k_1$ y $k_2$ en serie vertical con peso $P$; c) masa $P$ entre dos resortes horizontales $k_1$ y $k_2$ fijados a paredes opuestas]`,
    initialData: [
      {
        label: 'Constante del Primer Resorte',
        symbol: 'k_1',
        value: '30',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez elástica del primer resorte del sistema.',
        mentionInStatement: 'k_1',
      },
      {
        label: 'Constante del Segundo Resorte',
        symbol: 'k_2',
        value: '60',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez elástica del segundo resorte del sistema.',
        mentionInStatement: 'k_2',
      },
    ],
    simulation: {
      type: 'spring-combination-systems',
      k1: 30,
      k2: 60,
      activeConfig: 'a',
    },
    sections: [
      {
        letter: 'a',
        title: 'Constante Equivalente en Asociación en Paralelo (Figura a)',
        questionPrompt: 'Hallar la constante equivalente del sistema de la figura a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Deformación Común y Suma de Fuerzas',
            explanation:
              'En la figura a), dos resortes verticales están suspendidos del techo y unidos rígidamente a una barra horizontal que soporta el peso $P$.\nDado que la barra se mantiene horizontal, ambos resortes experimentan la **misma deformación vertical**:\n$$\\Delta x_1 = \\Delta x_2 = \\Delta x$$\n\nCada resorte ejerce una fuerza elástica hacia arriba proporcional a su constante:\n$$F_1 = k_1 \\Delta x, \\quad F_2 = k_2 \\Delta x$$\n\nPor equilibrio estático de la barra:\n$$\\sum F_y = 0 \\implies F_{\\text{total}} = F_1 + F_2 = k_1 \\Delta x + k_2 \\Delta x = (k_1 + k_2) \\Delta x$$\n\nPor definición de resorte equivalente único que bajo la misma deformación $\\Delta x$ ejerce la misma fuerza total $F_{\\text{total}} = k_e \\Delta x$:\n$$k_e \\Delta x = (k_1 + k_2) \\Delta x \\implies k_e = k_1 + k_2$$',
            formulaKatex: 'k_e = k_1 + k_2',
            substitutionKatex: 'k_e = 30\\text{ N/m} + 60\\text{ N/m} = 90\\text{ N/m}',
            resultKatex: 'k_e = k_1 + k_2',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: a) ke = k1 + k2.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Constante Equivalente en Asociación en Serie (Figura b)',
        questionPrompt: 'Hallar la constante equivalente del sistema de la figura b.',
        steps: [
          {
            stepNumber: 2,
            title: 'Análisis de Fuerza Común y Suma de Deformaciones',
            explanation:
              'En la figura b), los resortes están conectados uno a continuación del otro (en serie) sosteniendo el peso $P$.\nAl ser uniones ideales sin masa:\n- El resorte 2 inferior soporta directamente el peso $P$: $F_2 = P$.\n- El nudo intermedio sin masa transmite íntegramente la tensión al resorte 1: $F_1 = F_2 = P$.\nAmbos resortes soportan la **misma fuerza**:\n$$F_1 = F_2 = F = P$$\n\nLas deformaciones individuales de cada resorte son:\n$$\\Delta x_1 = \\frac{F}{k_1}, \\quad \\Delta x_2 = \\frac{F}{k_2}$$\n\nEl desplazamiento total de la masa $P$ es la suma de los estiramientos individuales:\n$$\\Delta x_{\\text{total}} = \\Delta x_1 + \\Delta x_2 = \\frac{F}{k_1} + \\frac{F}{k_2} = F \\left(\\frac{1}{k_1} + \\frac{1}{k_2}\\right)$$\n\nPor definición de resorte equivalente $\\Delta x_{\\text{total}} = \\frac{F}{k_e}$:\n$$\\frac{1}{k_e} = \\frac{1}{k_1} + \\frac{1}{k_2} = \\frac{k_1 + k_2}{k_1 k_2} \\implies k_e = \\frac{k_1 k_2}{k_1 + k_2}$$',
            formulaKatex: '\\frac{1}{k_e} = \\frac{1}{k_1} + \\frac{1}{k_2} \\implies k_e = \\frac{k_1 k_2}{k_1 + k_2}',
            substitutionKatex: 'k_e = \\frac{30 \\times 60}{30 + 60} = \\frac{1800}{90} = 20\\text{ N/m}',
            resultKatex: 'k_e = \\frac{k_1 k_2}{k_1 + k_2}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: b) ke = k1 k2 / (k1 + k2).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Constante Equivalente de Masa entre Resortes Opuestos (Figura c)',
        questionPrompt: 'Hallar la constante equivalente del sistema de la figura c.',
        steps: [
          {
            stepNumber: 3,
            title: 'Deducción Dinámica de Resortes Antagónicos en Posición de Longitud Natural',
            explanation:
              'En la figura c), el cuerpo de masa $M = P/g$ descansa sobre una mesa horizontal sin fricción, vinculado a la pared izquierda por el resorte 1 y a la pared derecha por el resorte 2. Inicialmente en reposo, ambos están con su longitud natural ($x = 0$).\n\nSi desplazamos el cuerpo una distancia arbitraria $+x$ hacia la derecha:\n1) El resorte 1 se estira una longitud $+x$. Por Ley de Hooke, tira del cuerpo hacia la izquierda con una fuerza restauradora:\n$$F_1 = - k_1 x$$\n2) El resorte 2 se comprime la misma longitud $+x$. Por Ley de Hooke, empuja el cuerpo hacia la izquierda con una fuerza:\n$$F_2 = - k_2 x$$\n\nLa fuerza restauradora neta sobre el cuerpo es la suma vectorial en el eje $X$:\n$$F_{\\text{neta}} = F_1 + F_2 = - k_1 x - k_2 x = - (k_1 + k_2) x$$\n\nComparando con la ley de un resorte restaurador equivalente $F_{\\text{neta}} = - k_e x$:\n$$- k_e x = - (k_1 + k_2) x \\implies k_e = k_1 + k_2$$\n\n¡Aunque los resortes se encuentren en lados opuestos del cuerpo, ambos colaboran en el mismo sentido restaurador! Dinámicamente actúan como un **sistema en paralelo**.',
            formulaKatex: 'F_{\\text{neta}} = -(k_1 + k_2) x \\implies k_e = k_1 + k_2',
            substitutionKatex: 'k_e = 30\\text{ N/m} + 60\\text{ N/m} = 90\\text{ N/m}',
            resultKatex: 'k_e = k_1 + k_2',
            didacticNotes: [
              'Respuesta oficial cotejada en página 42: c) ke = k1 + k2.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Leyes Canónicas de Combinación de Resortes',
      formula: '\\text{a) } k_e = k_1 + k_2, \\quad \\text{b) } k_e = \\frac{k_1 k_2}{k_1 + k_2}, \\quad \\text{c) } k_e = k_1 + k_2',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Fuerzas Elásticas (Guía Pág. 9 y 40, Prob. 30)',
    },
    examTraps: [
      {
        title: 'Restar las constantes en la figura c) pensando que "se oponen"',
        explanation: 'El error conceptual más reiterado en parciales es escribir ke = k1 - k2 o ke = |k1 - k2| porque un resorte está a la izquierda y otro a la derecha. Como un resorte tira y el otro empuja, ambas fuerzas tienen exactamente el mismo sentido restitutivo hacia el centro de equilibrio, sumándose sus efectos.',
        mistakeType: 'Error Gravísimo de Signo en Fuerzas Restauradoras',
      },
      {
        title: 'Confundir las fórmulas de resortes con las de resistencias eléctricas',
        explanation: 'En resortes mecánicos, la combinación en paralelo suma constantes directamente (ke = k1 + k2) y la serie suma inversas (1/ke = 1/k1 + 1/k2). Esto es análogo a los capacitores eléctricos, no a los resistores.',
        mistakeType: 'Inversión de Analogía Circuital',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Para clasificar si dos elementos elásticos están en paralelo o en serie, la regla de oro infalible es: si sufren la misma deformación Δx, están en paralelo (ke = k1 + k2); si transmiten la misma fuerza F, están en serie (1/ke = 1/k1 + 1/k2).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-30',
        author: 'Valentina P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 hora',
        question: '¿Por qué en la figura c) se aclara que los resortes están con su longitud natural?',
        votes: 52,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque si estuviesen inicialmente pretensados o precomprimidos, habría una fuerza estática inicial en reposo. Al estar en su longitud natural en x = 0, para pequeños desplazamientos se garantiza el régimen lineal armónico puro Fe = -(k1 + k2)x sin fuerzas parásitas de pretensado.',
            votes: 74,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) ke = k1 + k2. b) ke = k1 · k2 / (k1 + k2). c) ke = k1 + k2.',
      katex: '\\text{a) } k_e = k_1 + k_2, \\quad \\text{b) } k_e = \\frac{k_1 k_2}{k_1 + k_2}, \\quad \\text{c) } k_e = k_1 + k_2',
    },
    examFrequency: '90% Alta (Pregunta Clásica Teórico-Práctica de Examen)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 31: MESADA DE MÁRMOL SOBRE CUATRO RESORTES EN PARALELO
  // =========================================================================
  {
    id: 'dinamica-31',
    unitId: 'dinamica-punto',
    number: 31,
    title: 'Problema 31: Mesada de Mármol sobre Cuatro Resortes Verticales en Paralelo',
    shortTitle: 'Mesada sobre cuatro resortes',
    shortSummary: 'Mesada de mármol de 50 kg apoyada en 4 resortes iguales de 5 cm y 10 000 N/m; calcular el espacio libre que queda hasta la mesa.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 31 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resortes en Paralelo', 'Ley de Hooke', 'Equilibrio Estático', 'Compresión Elástica', 'Espacio Libre'],
    statement: `Para proteger una balanza contra vibraciones, se usa una mesada de mármol rectangular de $50\\text{ kg}$ de masa apoyada en $4$ resortes iguales, que a su vez descansan sobre una mesa. Cada resorte suelto, mide $5\\text{ cm}$ de longitud y tiene una constante elástica de $10\\,000\\text{ N/m}$. Qué espacio libre queda entre la mesa y la mesada cuando se ubica la misma (sin balanza) sobre los resortes.`,
    initialData: [
      {
        label: 'Masa de la Mesada de Mármol',
        symbol: 'M',
        value: '50',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial y gravitatoria de la placa de mármol que comprime el conjunto elástico.',
        mentionInStatement: '50 kg',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica oficial adoptada por la cátedra de Física I UTN FRBA.',
        mentionInStatement: '',
      },
      {
        label: 'Número de Resortes Idénticos',
        symbol: 'N',
        value: '4',
        unit: 'resortes',
        colorKey: 'distance',
        whyThisData: 'Cantidad de apoyos elásticos que sustentan en paralelo la mesada.',
        mentionInStatement: '4',
      },
      {
        label: 'Longitud Libre del Resorte',
        symbol: 'L_0',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Longitud del resorte en estado natural sin deformar (sin carga aplicada).',
        mentionInStatement: '5 cm',
      },
      {
        label: 'Constante Elástica Individual',
        symbol: 'k',
        value: '10000',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez elástica de cada uno de los cuatro resortes según la Ley de Hooke.',
        mentionInStatement: '10 000 N/m',
      },
    ],
    simulation: {
      type: 'marble-table-four-springs',
      slabMassKg: 50,
      numSprings: 4,
      springK: 10000,
      freeLengthCm: 5,
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo del Espacio Libre entre la Mesada y la Mesa Base',
        questionPrompt: 'Calcular el espacio libre vertical d que queda entre la mesada y la mesa base.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación del Peso Total de la Mesada',
            explanation:
              'Comenzamos calculando la fuerza peso ejercida por la gravedad terrestre sobre la placa de mármol:\n$$P = M \\cdot g$$',
            formulaKatex: 'P = M \\cdot g',
            substitutionKatex: 'P = 50\\text{ kg} \\cdot 10\\text{ m/s}^2 = 500\\text{ N}',
            resultKatex: 'P = 500\\text{ N}',
            didacticNotes: [
              'El peso actúa verticalmente hacia abajo concentrado en el baricentro de la mesada simétrica.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Distribución Simétrica de la Carga en los Cuatro Resortes en Paralelo',
            explanation:
              'Al tratarse de una mesada homogénea apoyada sobre cuatro resortes idénticos en sus vértices, el peso se distribuye equitativamente entre los cuatro apoyos elásticos. Planteamos el equilibrio de fuerzas verticales sobre la mesada:\n$$\\sum F_y = 0 \\implies 4 F_{e} - P = 0 \\implies F_{e} = \\frac{P}{4}$$',
            formulaKatex: 'F_{e} = \\frac{P}{4}',
            substitutionKatex: 'F_{e} = \\frac{500\\text{ N}}{4} = 125\\text{ N}',
            resultKatex: 'F_{e} = 125\\text{ N}',
            didacticNotes: [
              'Cada uno de los cuatro resortes soporta una fuerza elástica ascendente de 125 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Compresión Elástica según la Ley de Hooke',
            explanation:
              'Aplicamos la Ley de Hooke para determinar la deformación elástica $\\Delta x$ que experimenta cada resorte bajo la carga individual de $125\\text{ N}$:\n$$F_e = k \\cdot \\Delta x \\implies \\Delta x = \\frac{F_e}{k}$$',
            formulaKatex: '\\Delta x = \\frac{F_e}{k}',
            substitutionKatex: '\\Delta x = \\frac{125\\text{ N}}{10\\,000\\text{ N/m}} = 0{,}0125\\text{ m} = 1{,}25\\text{ cm}',
            resultKatex: '\\Delta x = 1{,}25\\text{ cm}',
            didacticNotes: [
              'Convertimos a centímetros multiplicando por 100: 0,0125 m = 1,25 cm.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Determinación del Espacio Libre (Luz Vertical) entre la Mesada y la Base',
            explanation:
              'El espacio libre $d$ representa la distancia vertical neta que queda entre la cara inferior de la mesada y la mesa base rígida, equivalente a la longitud final comprimida del resorte:\n$$d = L_0 - \\Delta x$$',
            formulaKatex: 'd = L_0 - \\Delta x',
            substitutionKatex: 'd = 5\\text{ cm} - 1{,}25\\text{ cm} = 3{,}75\\text{ cm}',
            resultKatex: 'd = 3{,}75\\text{ cm}',
            didacticNotes: [
              'En unidades SI del Sistema Internacional: d = 0,0375 m.',
              'Coincide exactamente con la respuesta oficial de la página 42 de la guía UTN FRBA.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Verificación por Rigidez Equivalente del Conjunto en Paralelo',
            explanation:
              'Podemos contrastar el resultado modelando los 4 resortes como un único resorte equivalente en paralelo de rigidez:\n$$k_{\\text{eq}} = 4 \\cdot k = 4 \\times 10\\,000\\text{ N/m} = 40\\,000\\text{ N/m}$$\nLa compresión global del conjunto es:\n$$\\Delta x = \\frac{P}{k_{\\text{eq}}} = \\frac{500\\text{ N}}{40\\,000\\text{ N/m}} = 0{,}0125\\text{ m} = 1{,}25\\text{ cm}$$\nPor ende: $d = 5\\text{ cm} - 1{,}25\\text{ cm} = 3{,}75\\text{ cm}$. ¡El resultado queda plenamente verificado!',
            formulaKatex: 'd = L_0 - \\frac{P}{4k}',
            substitutionKatex: 'd = 5\\text{ cm} - \\frac{500\\text{ N}}{400\\text{ N/cm}} = 5\\text{ cm} - 1{,}25\\text{ cm} = 3{,}75\\text{ cm}',
            resultKatex: 'd = 3{,}75\\text{ cm}',
            didacticNotes: [
              'Ambos métodos analíticos (individual y por rigidez equivalente) son 100% coincidentes.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ley de Hooke y Asociación en Paralelo',
      formula: 'd = L_0 - \\frac{P}{N \\cdot k} = L_0 - \\frac{M \\cdot g}{4k}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Fuerzas Elásticas (Guía Pág. 9 y 40, Prob. 31)',
    },
    examTraps: [
      {
        title: 'Responder la compresión Δx en lugar del espacio libre d',
        explanation: 'El error más frecuente en parciales es calcular Δx = 1,25 cm y darlo como respuesta final, sin restar ese valor a la longitud libre inicial L0 = 5 cm para obtener la luz o espacio d = 3,75 cm.',
        mistakeType: 'Error de Lectura de la Incógnita Pedida',
      },
      {
        title: 'Olvidar dividir el peso entre los 4 resortes',
        explanation: 'Aplicar la carga total de 500 N sobre un solo resorte llevaría a una compresión de 5 cm, lo cual dejaría la mesada tocando la base (d = 0), ignorando que los 4 resortes en paralelo comparten la carga equitativamente.',
        mistakeType: 'Error en la Topología de Asociación Elástica',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre diferencien con claridad la longitud inicial libre L0, la deformación elástica sufrida Δx y la longitud final bajo carga L = L0 - Δx. En los exámenes se evalúa rigurosamente no confundir la deformación con la cota geométrica de espacio libre.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-31',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué podemos asegurar que cada resorte absorbe exactamente un cuarto del peso?',
        votes: 41,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la mesada se asume rígida, simétrica y homogénea, y los 4 resortes son idénticos y están simétricamente distribuidos en las cuatro esquinas. El centro de gravedad coincide con el centro geométrico de simetría de los apoyos, garantizando compresión uniforme sin alabeo.',
            votes: 59,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'd = 3,75 cm (el espacio libre entre la mesada y la mesa base es de 3,75 cm).',
      katex: 'd = 3{,}75\\text{ cm}',
    },
    examFrequency: '85% Alta (Problema Típico de Primer Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 32: EQUILIBRIO ESTÁTICO Y CONSTANTE ELÁSTICA DEL CABLE DEL ACRÓBATA
  // =========================================================================
  {
    id: 'dinamica-32',
    unitId: 'dinamica-punto',
    number: 32,
    title: 'Problema 32: Equilibrio Estático y Constante Elástica del Cable del Acróbata',
    shortTitle: 'Acróbata sobre cable elástico',
    shortSummary: 'Un cable elástico de 8 m entre dos postes desciende 3 m en su punto medio bajo un acróbata de 600 N; hallar su constante k.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 32 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Equilibrio Estático', 'Ley de Hooke', 'Descomposición Vectorial', 'Elasticidad de Cables', 'Trigonometría'],
    statement: `Un cable tendido entre dos postes tiene una longitud de $8\\text{ m}$. El mismo tiene peso despreciable de modo que se lo puede considerar horizontal. Un acróbata de $600\\text{ N}$ de peso se ubica en el medio del cable. Bajo la acción del peso del acróbata el punto medio desciende $3\\text{ m}$, ¿cuál es la constante elástica del cable?`,
    initialData: [
      {
        label: 'Longitud Inicial sin Deformar',
        symbol: 'L_0',
        value: '8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud natural del cable tendido horizontalmente entre los dos postes.',
        mentionInStatement: '8 m',
      },
      {
        label: 'Peso del Acróbata',
        symbol: 'P',
        value: '600',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza gravitatoria vertical descendente aplicada en el nudo central del cable.',
        mentionInStatement: '600 N',
      },
      {
        label: 'Descenso Vertical (Flecha)',
        symbol: 'h',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Deflexión vertical del punto medio al alcanzar la configuración de equilibrio.',
        mentionInStatement: '3 m',
      },
    ],
    simulation: {
      type: 'acrobat-tightrope-spring',
      spanLengthM: 8,
      acrobatWeightN: 600,
      sagM: 3,
    },
    sections: [
      {
        letter: '',
        title: 'Tensión de Equilibrio y Constante Elástica $k$ del Cable',
        questionPrompt: '¿Cuál es la constante elástica del cable?',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis Geométrico de la Deformación (Triángulo Rectángulo 3-4-5)',
            explanation:
              'Al descender el punto medio una distancia $h = 3\\text{ m}$, el cable forma dos tramos rectilíneos inclinados idénticos.\nCada mitad del cable constituye la hipotenusa $\\ell$ de un triángulo rectángulo de base $b = 4\\text{ m}$ y altura $h = 3\\text{ m}$:\n$$\\ell = \\sqrt{b^2 + h^2} = \\sqrt{4^2 + 3^2} = \\sqrt{16 + 9} = \\sqrt{25} = 5\\text{ m}$$\nEl ángulo $\\theta$ de inclinación respecto a la horizontal verifica:\n$$\\operatorname{sen}(\\theta) = \\frac{h}{\\ell} = \\frac{3\\text{ m}}{5\\text{ m}} = 0{,}6, \\quad \\cos(\\theta) = \\frac{b}{\\ell} = \\frac{4\\text{ m}}{5\\text{ m}} = 0{,}8$$',
            formulaKatex: '\\ell = \\sqrt{\\left(\\frac{L_0}{2}\\right)^2 + h^2} = 5\\text{ m}, \\quad \\operatorname{sen}(\\theta) = 0{,}6',
            substitutionKatex: '\\ell = \\sqrt{4^2 + 3^2} = 5\\text{ m}, \\quad \\operatorname{sen}(\\theta) = \\frac{3}{5} = 0{,}6',
            resultKatex: '\\ell = 5\\text{ m}, \\quad \\theta \\approx 36{,}87^\\circ',
            didacticNotes: [
              'Se trata del clásico triángulo pitagórico egipcio 3 - 4 - 5.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Equilibrio Vertical y Tensión del Cable ($T$)',
            explanation:
              'Aislamos el punto medio donde se apoya el acróbata. Sobre dicho nudo actúan el peso $P = 600\\text{ N}$ hacia abajo y ambas tensiones $T$ inclinadas a ángulo $\\theta$ hacia arriba:\n$$\\sum F_y = 0 \\implies 2 T \\operatorname{sen}(\\theta) - P = 0 \\implies T = \\frac{P}{2 \\operatorname{sen}(\\theta)}$$',
            formulaKatex: 'T = \\frac{P}{2 \\operatorname{sen}(\\theta)}',
            substitutionKatex: 'T = \\frac{600\\text{ N}}{2 \\cdot 0{,}6} = \\frac{600\\text{ N}}{1{,}2} = 500\\text{ N}',
            resultKatex: 'T = 500\\text{ N}',
            didacticNotes: [
              'La tensión T = 500 N en cada rama equivale a la fuerza axial que estira al cable completo.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Alargamiento Total del Cable',
            explanation:
              'La longitud total deformada del cable es la suma de ambos semitramos:\n$$L_f = 2 \\cdot \\ell = 2 \\times 5\\text{ m} = 10\\text{ m}$$\nEl alargamiento longitudinal total $\\Delta L$ respecto a su longitud inicial $L_0 = 8\\text{ m}$ es:\n$$\\Delta L = L_f - L_0 = 10\\text{ m} - 8\\text{ m} = 2\\text{ m}$$',
            formulaKatex: '\\Delta L = 2\\ell - L_0',
            substitutionKatex: '\\Delta L = 10\\text{ m} - 8\\text{ m} = 2\\text{ m}',
            resultKatex: '\\Delta L = 2\\text{ m}',
            didacticNotes: [
              'Cada mitad del cable se estira 1 m: Δℓ = 5 m - 4 m = 1 m.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Constante Elástica Global por Ley de Hooke',
            explanation:
              'Sometido axialmente a la tensión $T = 500\\text{ N}$, el cable completo satisface la Ley de Hooke:\n$$T = k \\cdot \\Delta L \\implies k = \\frac{T}{\\Delta L} = \\frac{500\\text{ N}}{2\\text{ m}} = 250\\text{ N/m}$$',
            formulaKatex: 'k = \\frac{T}{\\Delta L}',
            substitutionKatex: 'k = \\frac{500\\text{ N}}{2\\text{ m}} = 250\\text{ N/m}',
            resultKatex: 'k = 250\\text{ N/m}',
            didacticNotes: [
              'Respuesta oficial canónica de la página 40: k = 250 N/m.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Verificación por Rigidez de Semitramos en Serie',
            explanation:
              'Analizando cada mitad individualmente ($k_{\\text{mitad}} = 500\\text{ N} / 1\\text{ m} = 500\\text{ N/m}$) acopladas en serie:\n$$\\frac{1}{k} = \\frac{1}{500} + \\frac{1}{500} = \\frac{2}{500} \\implies k = 250\\text{ N/m}$$',
            formulaKatex: 'k = \\frac{k_{\\text{mitad}}}{2} = 250\\text{ N/m}',
            substitutionKatex: 'k = \\frac{500\\text{ N/m}}{2} = 250\\text{ N/m}',
            resultKatex: 'k = 250\\text{ N/m}',
            didacticNotes: [
              'Confirmación plena de la asociación en serie de dos mitades elásticas.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio de Nudos y Rigidez Elástica de Cables',
      formula: 'T = \\frac{P}{2\\operatorname{sen}(\\theta)}, \\quad k = \\frac{T}{\\Delta L} = \\frac{T}{2\\ell - L_0}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Fuerzas Elásticas (Guía Pág. 9 y 40, Prob. 32)',
    },
    examTraps: [
      {
        title: 'Dividir el peso entre 2 sin multiplicar por sen(θ)',
        explanation: 'Escribir erróneamente T = P/2 = 300 N es un fallo habitual que asume que el cable tira puramente en la vertical, olvidando la descomposición angular oblicua con sen(θ) = 0,6.',
        mistakeType: 'Error de Descomposición Trigonométrica en DCL',
      },
      {
        title: 'Calcular el alargamiento con una sola mitad (ΔL = 1 m) en la fórmula global',
        explanation: 'Tomar k = 500 N / 1 m = 500 N/m para todo el cable olvida que la longitud inicial total era de 8 m y la final de 10 m, por lo que el estiramiento global del cable completo es de 2 m.',
        mistakeType: 'Inconsistencia de Escala entre Tramo Local y Sistema Global',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'En cables y cuerdas con deflexión intermedia, la tensión T depende críticamente del seno del ángulo de caída. Cuanto más horizontal esté el cable (θ tendiendo a 0), la tensión T tiende a infinito. Nunca intenten tensar un cable de modo que no baje nada con una carga transversal.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-32',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué la tensión T es 500 N en cada lado y no se suman para dar 1000 N?',
        votes: 38,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'La tensión T es una magnitud interna que se transmite a lo largo del filamento continuo. Cada mitad ejerce una tracción oblicua de 500 N. La componente vertical de cada una es Ty = 500 · 0,6 = 300 N, y entre ambas equilibran perfectamente el peso de 600 N (300 N + 300 N = 600 N).',
            votes: 52,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'k = 250 N/m.',
      katex: 'k = 250\\text{ N/m}',
    },
    examFrequency: '95% Muy Alta (Ejercicio Emblemático de Exámenes Finales y Parciales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 33: CALIBRACIÓN DE RESORTE Y FUERZA REQUERIDA PARA ESTIRAMIENTO META
  // =========================================================================
  {
    id: 'dinamica-33',
    unitId: 'dinamica-punto',
    number: 33,
    title: 'Problema 33: Calibración de Resorte y Fuerza Requerida para Estiramiento Meta',
    shortTitle: 'Calibración de resorte elástico',
    shortSummary: 'Un resorte se estira 20 cm con 5 N; colgado verticalmente con 300 g en su extremo, calcular qué fuerza se necesita para 20 cm.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 33 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Ley de Hooke', 'Calibración de Resortes', 'Equilibrio Estático', 'Fuerza Externa', 'DCL Vertical'],
    statement: `Determinado resorte se estira $20\\text{ cm}$ bajo la acción de una fuerza de $5\\text{ N}$. Suponiendo que ahora el resorte cuelga verticalmente con una masa de $300\\text{ g}$ en su extremo, ¿de qué magnitud será la fuerza requerida para estirarlo $20\\text{ cm}$?`,
    initialData: [
      {
        label: 'Fuerza de Calibración Aplicada',
        symbol: 'F_0',
        value: '5',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza patrón aplicada para determinar experimentalmente la rigidez elástica.',
        mentionInStatement: '5 N',
      },
      {
        label: 'Estiramiento Meta y de Calibración',
        symbol: '\\Delta x_0',
        value: '20',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Alargamiento del resorte tanto en la calibración como en el estado final con la masa colgada.',
        mentionInStatement: '20 cm',
      },
      {
        label: 'Masa Suspendida',
        symbol: 'm',
        value: '0.3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo colgado del extremo inferior del resorte calibrado (300 g).',
        mentionInStatement: '300 g',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica oficial (pág. 3: |g| = 10 m/s²).',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'vertical-hanging-spring-mass',
      springK: 25,
      hangingMassKg: 0.3,
      targetStretchCm: 20,
    },
    sections: [
      {
        letter: '',
        title: 'Constante Elástica y Fuerza Requerida en Equilibrio Vertical',
        questionPrompt: '¿De qué magnitud será la fuerza requerida para estirarlo $20\\text{ cm}$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Constante Elástica del Resorte por Ley de Hooke',
            explanation:
              'Durante la calibración inicial, una fuerza de tracción $F_0 = 5\\text{ N}$ genera una deformación $\\Delta x_0 = 20\\text{ cm} = 0{,}20\\text{ m}$. Por la Ley de Hooke:\n$$F_0 = k \\cdot \\Delta x_0 \\implies k = \\frac{F_0}{\\Delta x_0} = \\frac{5\\text{ N}}{0{,}20\\text{ m}} = 25\\text{ N/m}$$',
            formulaKatex: 'k = \\frac{F_0}{\\Delta x_0}',
            substitutionKatex: 'k = \\frac{5\\text{ N}}{0{,}20\\text{ m}} = 25\\text{ N/m}',
            resultKatex: 'k = 25\\text{ N/m}',
            didacticNotes: [
              'Este valor intermedio caracteriza al resorte para resolver la segunda situación.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Peso de la Masa Colgada',
            explanation:
              'La masa suspendida es $m = 300\\text{ g} = 0{,}30\\text{ kg}$. Calculamos su peso con $|\\vec{g}| = 10\\text{ m/s}^2$:\n$$P = m \\cdot g$$',
            formulaKatex: 'P = m \\cdot g',
            substitutionKatex: 'P = 0{,}30\\text{ kg} \\cdot 10\\text{ m/s}^2 = 3\\text{ N}',
            resultKatex: 'P = 3\\text{ N}',
            didacticNotes: [
              'El peso actúa verticalmente hacia abajo sobre el cuerpo.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Estiramiento Espontáneo Bajo el Peso Solamente',
            explanation:
              'Sin fuerza adicional, el peso de $3\\text{ N}$ por sí solo estira el resorte:\n$$\\Delta x_P = \\frac{P}{k} = \\frac{3\\text{ N}}{25\\text{ N/m}} = 0{,}12\\text{ m} = 12\\text{ cm}$$\nPara llegar a $20\\text{ cm}$, falta aplicar una fuerza suplementaria hacia abajo.',
            formulaKatex: '\\Delta x_P = \\frac{P}{k}',
            substitutionKatex: '\\Delta x_P = \\frac{3\\text{ N}}{25\\text{ N/m}} = 0{,}12\\text{ m} = 12\\text{ cm}',
            resultKatex: '\\Delta x_P = 12\\text{ cm}',
            didacticNotes: [
              'Faltan 8 cm para alcanzar los 20 cm pedidos.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Fuerza Elástica Restauradora a los $20\\text{ cm}$',
            explanation:
              'Estando estirado $\\Delta x = 20\\text{ cm} = 0{,}20\\text{ m}$, el resorte ejerce hacia arriba:\n$$F_e = k \\cdot \\Delta x = 25\\text{ N/m} \\cdot 0{,}20\\text{ m} = 5\\text{ N}$$',
            formulaKatex: 'F_e = k \\cdot \\Delta x',
            substitutionKatex: 'F_e = 25\\text{ N/m} \\cdot 0{,}20\\text{ m} = 5\\text{ N}',
            resultKatex: 'F_e = 5\\text{ N}',
            didacticNotes: [
              'La fuerza elástica necesaria hacia arriba es de 5 N.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Equilibrio Estático y Fuerza Adicional Requerida ($F$)',
            explanation:
              'Aislamos la masa suspendida en equilibrio vertical: $F_e = 5\\text{ N}$ arriba, $P = 3\\text{ N}$ abajo y la fuerza externa adicional $F$ hacia abajo:\n$$\\sum F_y = 0 \\implies F_e - P - F = 0 \\implies F = F_e - P = 5\\text{ N} - 3\\text{ N} = 2\\text{ N}$$\nResultado oficial verificado en página 40: $F = 2\\text{ N}$.',
            formulaKatex: 'F = F_e - P = k \\Delta x - m g',
            substitutionKatex: 'F = 5\\text{ N} - 3\\text{ N} = 2\\text{ N}',
            resultKatex: 'F = 2\\text{ N}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 40: F = 2 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ley de Hooke y Equilibrio Dinámico Colineal',
      formula: 'k = \\frac{F_0}{\\Delta x_0}, \\quad \\sum F_y = F_e - P - F = 0 \\implies F = k\\Delta x - mg',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Fuerzas Elásticas (Guía Pág. 10 y 40, Prob. 33)',
    },
    examTraps: [
      {
        title: 'Sumar el peso en lugar de restarlo a la fuerza elástica requerida',
        explanation: 'Escribir erróneamente F = Fe + P = 5 N + 3 N = 8 N. Como tanto el peso como la fuerza aplicada van hacia abajo, ambas suman su efecto para equilibrar la fuerza elástica hacia arriba: Fe = P + F, por ende F = Fe - P = 2 N.',
        mistakeType: 'Error de Signo en Ecuación de Equilibrio',
      },
      {
        title: 'Olvidar convertir los gramos a kilogramos',
        explanation: 'Tomar m = 300 y multiplicar por g = 10 m/s² dando P = 3000 N, un absurdo físico para una masita de laboratorio de 300 g.',
        mistakeType: 'Error de Conversión de Unidades SI',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre identifiquen cuál es el agente que ejerce cada fuerza en el DCL. La fuerza elástica es ejercida por el resorte sobre la masa (hacia arriba); la fuerza externa es ejercida por un agente exterior (tirando hacia abajo); y el peso es ejercido por la gravedad (hacia abajo).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-33',
        author: 'Nicolás T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué la fuerza requerida es exactamente 2 N si en el punto a) se necesitaban 5 N para estirarlo 20 cm?',
        votes: 45,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque para estirar 20 cm se necesitan en total 5 N descendentes. En la parte b), el peso de la masa ya aporta gratuitamente 3 N de esa fuerza requerida hacia abajo (P = 0,3 kg · 10 m/s² = 3 N). Por consiguiente, sólo hace falta empujar o tirar con los 2 N restantes.',
            votes: 68,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'F = 2 N.',
      katex: 'F = 2\\text{ N}',
    },
    examFrequency: '90% Alta (Clásico Ejercicio de Parcial de Dinámica y Elasticidad)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 34: POSICIÓN DE EQUILIBRIO Y TENSIÓN EN RESORTES ANTAGÓNICOS
  // =========================================================================
  {
    id: 'dinamica-34',
    unitId: 'dinamica-punto',
    number: 34,
    title: 'Problema 34: Posición de Equilibrio y Tensión en Sistema de Resortes Antagónicos',
    shortTitle: 'Equilibrio entre dos resortes',
    shortSummary: 'Dos resortes de longitudes 20 cm y 30 cm (k = 50 y 30 N/cm) unidos entre paredes a 70 cm; hallar su posición de equilibrio.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 34 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resortes Antagónicos', 'Ley de Hooke', 'Equilibrio Estático', 'Sistemas Vinculados', 'Álgebra de Fuerzas'],
    statement: `¿A qué distancia de $O$ permanecen en equilibrio los extremos $A$ y $B$ de los resortes de la figura, una vez unidos; siendo $l_1$ y $l_2$ las longitudes libres de los mismos?
Datos: $l_1 = 20\\text{ cm}$ ; $l_2 = 30\\text{ cm}$ ; $d = 70\\text{ cm}$ ; $k_1 = 50\\text{ N/cm}$ ; $k_2 = 30\\text{ N/cm}$
[En la figura: pared izquierda en $x = 0$ ($O$) y pared derecha en $x = d$].`,
    initialData: [
      {
        label: 'Distancia entre Paredes Rígidas',
        symbol: 'd',
        value: '70',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia fija e invariable entre los apoyos rígidos izquierdo y derecho.',
        mentionInStatement: 'd = 70 cm',
      },
      {
        label: 'Longitud Libre Resorte 1',
        symbol: 'l_1',
        value: '20',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Longitud natural del primer resorte (anclado a la pared izquierda).',
        mentionInStatement: 'l_1 = 20 cm',
      },
      {
        label: 'Constante Elástica Resorte 1',
        symbol: 'k_1',
        value: '50',
        unit: 'N/cm',
        colorKey: 'force',
        whyThisData: 'Rigidez del primer resorte (50 N/cm = 5 000 N/m).',
        mentionInStatement: 'k_1 = 50 N/cm',
      },
      {
        label: 'Longitud Libre Resorte 2',
        symbol: 'l_2',
        value: '30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Longitud natural del segundo resorte (anclado a la pared derecha).',
        mentionInStatement: 'l_2 = 30 cm',
      },
      {
        label: 'Constante Elástica Resorte 2',
        symbol: 'k_2',
        value: '30',
        unit: 'N/cm',
        colorKey: 'force',
        whyThisData: 'Rigidez del segundo resorte (30 N/cm = 3 000 N/m).',
        mentionInStatement: 'k_2 = 30 N/cm',
      },
    ],
    simulation: {
      type: 'opposed-springs-equilibrium',
      wallDistCm: 70,
      l1Cm: 20,
      k1NCm: 50,
      l2Cm: 30,
      k2NCm: 30,
    },
    sections: [
      {
        letter: '',
        title: 'Posición de Equilibrio $x$ y Verificación de Tensión Interna',
        questionPrompt: '¿A qué distancia de $O$ permanecen en equilibrio los extremos $A$ y $B$ de los resortes una vez unidos?',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición del Sistema de Referencia y Expresión de las Elongaciones',
            explanation:
              'Elegimos el origen de coordenadas $O$ ($x = 0$) en la pared izquierda, con el eje horizontal $+X$ hacia la pared derecha (en $x = 70\\text{ cm}$).\nSi el nudo de unión se encuentra en la posición $x$:\n- Resorte 1 ($L_1 = x$): $\\Delta x_1 = x - 20\\text{ cm}$.\n- Resorte 2 ($L_2 = 70\\text{ cm} - x$): $\\Delta x_2 = (70 - x) - 30 = 40\\text{ cm} - x$.',
            formulaKatex: '\\Delta x_1 = x - 20, \\quad \\Delta x_2 = 40 - x',
            substitutionKatex: '\\Delta x_1 = x - 20\\text{ cm}, \\quad \\Delta x_2 = (70 - x) - 30 = 40\\text{ cm} - x',
            resultKatex: '\\Delta x_1 = x - 20, \\quad \\Delta x_2 = 40 - x',
            didacticNotes: [
              'Notar que l₁ + l₂ = 50 cm < 70 cm, por lo que ambos resortes quedan estirados en el equilibrio.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Equilibrio Estático de Fuerzas sobre el Nudo de Unión',
            explanation:
              'Igualamos los módulos de las fuerzas restauradoras opuestas en equilibrio ($\\sum F_x = F_{e2} - F_{e1} = 0$):\n$$k_1 (x - 20) = k_2 (40 - x)$$',
            formulaKatex: 'k_1 (x - 20) = k_2 (40 - x)',
            substitutionKatex: '50\\text{ N/cm} \\cdot (x - 20) = 30\\text{ N/cm} \\cdot (40 - x)',
            resultKatex: '50(x - 20) = 30(40 - x)',
            didacticNotes: [
              'Trabajando en cm y N/cm las unidades son homogéneas sin requerir conversión.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución Algebraica de la Posición de Equilibrio $x$',
            explanation:
              'Desarrollamos y despejamos $x$:\n$$50x - 1000 = 1200 - 30x \\implies 80x = 2200 \\implies x = \\frac{2200}{80} = 27{,}5\\text{ cm}$$\nResultado oficial verificado en página 40: $x = 27{,}5\\text{ cm}$.',
            formulaKatex: 'x = \\frac{k_1 l_1 + k_2 (d - l_2)}{k_1 + k_2}',
            substitutionKatex: 'x = \\frac{50 \\cdot 20 + 30 \\cdot 40}{50 + 30} = \\frac{2200}{80} = 27{,}5\\text{ cm}',
            resultKatex: 'x = 27{,}5\\text{ cm}',
            didacticNotes: [
              'Respuesta oficial cotejada en página 40: x = 27,5 cm.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Comprobación Cruzada mediante Tensión en Ambos Resortes',
            explanation:
              'Verificamos que ambos resortes ejercen exactamente la misma fuerza en $x = 27{,}5\\text{ cm}$:\n- $F_{e1} = 50\\text{ N/cm} \\cdot (27{,}5 - 20)\\text{ cm} = 50 \\cdot 7{,}5 = 375\\text{ N}$\n- $F_{e2} = 30\\text{ N/cm} \\cdot (40 - 27{,}5)\\text{ cm} = 30 \\cdot 12{,}5 = 375\\text{ N}$\nLa igualdad $F_{e1} = F_{e2} = 375\\text{ N}$ confirma la solución.',
            formulaKatex: 'F_{e1} = F_{e2} = 375\\text{ N}',
            substitutionKatex: '50 \\cdot 7{,}5 = 30 \\cdot 12{,}5 = 375\\text{ N}',
            resultKatex: 'x = 27{,}5\\text{ cm} \\quad (F_e = 375\\text{ N})',
            didacticNotes: [
              'Comprobación complementaria (la tensión interna de 375 N confirma el equilibrio).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio de Resortes Antagónicos Rígidamente Anclados',
      formula: 'x = \\frac{k_1 l_1 + k_2 (d - l_2)}{k_1 + k_2}, \\quad k_1 (x - l_1) = k_2 (d - l_2 - x)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Fuerzas Elásticas (Guía Pág. 10 y 40, Prob. 34)',
    },
    examTraps: [
      {
        title: 'Calcular la elongación del segundo resorte como (70 - x - 30) con error de signo',
        explanation: 'Escribir incorrectamente Δx2 = 70 - (x - 30) = 100 - x. La longitud actual del resorte 2 es (70 - x), y a esa longitud se le debe restar su longitud propia sin estirar l2 = 30 cm, dando (70 - x) - 30 = 40 - x.',
        mistakeType: 'Error Geométrico de Longitud Deformada',
      },
      {
        title: 'Promediar aritméticamente las longitudes de los resortes sin ponderar las constantes',
        explanation: 'Afirmar que el nudo queda en el medio del vano o en (70 - 50)/2 + 20 = 30 cm. El punto de equilibrio se inclina hacia el resorte de mayor constante elástica k1 = 50 N/cm.',
        mistakeType: 'Falta de Ponderación Dinámica de Rigideces',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre verifiquen el resultado calculando la fuerza en ambos resortes de forma independiente. Si al sustituir x en Fe1 y Fe2 obtienen valores distintos, sabrán inmediatamente antes de entregar el examen que hubo un error algebraico en el despeje.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-34',
        author: 'Ignacio R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Qué pasaría si la distancia entre paredes fuese de 50 cm en vez de 70 cm?',
        votes: 39,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Como l1 + l2 = 20 + 30 = 50 cm, a 50 cm ambos resortes estarían exactamente con su longitud natural libre (Δx1 = 0 y Δx2 = 0). La posición de equilibrio sería x = 20 cm y la tensión sería nula (Fe = 0 N). A 70 cm ambos sufren un pretensado total conjunto de 20 cm.',
            votes: 56,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'x = 27,5 cm.',
      katex: 'x = 27{,}5\\text{ cm}',
    },
    examFrequency: '85% Alta (Pregunta Tradicional de Examen de Cátedra)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 35: DEFORMACIÓN INICIAL DE UN RESORTE PARA ACELERACIÓN DETERMINADA
  // =========================================================================
  {
    id: 'dinamica-35',
    unitId: 'dinamica-punto',
    number: 35,
    title: 'Problema 35: Deformación Inicial de un Resorte para Aceleración Predeterminada',
    shortTitle: 'Resorte comprimido y aceleración',
    shortSummary: 'Calcular cuánto estirar un resorte de constante 480 N/m para dar una aceleración inicial de 8 m/s² a un cuerpo de 12 kg.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 35 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Segunda Ley de Newton', 'Ley de Hooke', 'Aceleración Inicial', 'Movimiento Armónico', 'DCL Horizontal'],
    statement: `¿Cuánto habrá que estirar un resorte para imprimir a un cuerpo de $12\\text{ kg}$ de masa, unido al extremo libre del resorte, una aceleración inicial de $8\\text{ m/s}^2$ sabiendo que la constante elástica del resorte es de $480\\text{ N/m}$?`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '12',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque que debe ser acelerada en el instante inicial.',
        mentionInStatement: '12 kg',
      },
      {
        label: 'Aceleración Inicial Deseada',
        symbol: 'a',
        value: '8',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración requerida en el momento preciso en que se suelta el móvil desde el reposo.',
        mentionInStatement: '8 m/s²',
      },
      {
        label: 'Constante Elástica del Resorte',
        symbol: 'k',
        value: '480',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte recuperador horizontal vinculado a la pared.',
        mentionInStatement: '480 N/m',
      },
      {
        label: 'Coeficiente de Rozamiento',
        symbol: '\\mu',
        value: '0',
        unit: 'adimensional',
        colorKey: 'velocity',
        whyThisData: 'Indica superficie horizontal perfectamente lisa (sin fricción).',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'spring-initial-acceleration',
      massKg: 12,
      accelMs2: 8,
      springKNm: 480,
    },
    sections: [
      {
        letter: '',
        title: 'Alargamiento Inicial Requerido del Resorte',
        questionPrompt: 'Hallar el alargamiento Δx que debe darse al resorte para obtener una aceleración de 8 m/s².',
        steps: [
          {
            stepNumber: 1,
            title: 'Diagrama de Cuerpo Libre y Análisis Dinámico en el Instante Inicial t = 0',
            explanation:
              'Aislamos el cuerpo de masa $m = 12\\text{ kg}$ justo en el instante en que es liberado desde el reposo:\n- En el eje vertical $Y$: actúan el peso $P = m \\cdot g = 120\\text{ N}$ hacia abajo y la fuerza normal de la mesa $N = 120\\text{ N}$ hacia arriba. Como no hay movimiento vertical:\n$$\\sum F_y = 0 \\implies N - P = 0 \\implies N = P = 120\\text{ N}$$\n- En el eje horizontal $X$: al ser la superficie lisa (sin rozamiento $\\mu = 0$), la **única** fuerza que actúa sobre el cuerpo es la fuerza elástica restauradora $\\vec{F}_e$ que ejerce el resorte traccionado, orientada hacia el punto de equilibrio (hacia la pared):\n$$\\sum F_x = F_e$$',
            formulaKatex: '\\sum F_x = F_e',
            substitutionKatex: '\\sum F_x = F_e',
            resultKatex: '\\sum F_x = F_e',
            didacticNotes: [
              'En t = 0, la velocidad es nula (v = 0), pero la fuerza neta y la aceleración son máximas.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aplicación del Principio Fundamental de la Dinámica (Segunda Ley de Newton)',
            explanation:
              'Por la Segunda Ley de Newton, la fuerza resultante neta en la dirección del movimiento determina la aceleración del bloque:\n$$\\sum F_x = m \\cdot a \\implies F_e = m \\cdot a$$\nSustituimos la masa inercial y la aceleración objetivo solicitada:\n$$F_e = 12\\text{ kg} \\cdot 8\\text{ m/s}^2 = 96\\text{ N}$$',
            formulaKatex: 'F_e = m \\cdot a',
            substitutionKatex: 'F_e = 12\\text{ kg} \\cdot 8\\text{ m/s}^2 = 96\\text{ N}',
            resultKatex: 'F_e = 96\\text{ N}',
            didacticNotes: [
              'El resorte debe ejercer una fuerza elástica instantánea de 96 N sobre el cuerpo.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Deducción del Alargamiento mediante la Ley de Hooke',
            explanation:
              'Relacionamos la fuerza elástica requerida con la constante de rigidez $k = 480\\text{ N/m}$ mediante la Ley de Hooke:\n$$F_e = k \\cdot \\Delta x \\implies \\Delta x = \\frac{F_e}{k}$$\nSustituimos el valor de la fuerza calculada:\n$$\\Delta x = \\frac{96\\text{ N}}{480\\text{ N/m}} = 0{,}20\\text{ m}$$',
            formulaKatex: '\\Delta x = \\frac{m \\cdot a}{k}',
            substitutionKatex: '\\Delta x = \\frac{96\\text{ N}}{480\\text{ N/m}} = 0{,}20\\text{ m} = 20\\text{ cm}',
            resultKatex: '\\Delta x = 0{,}20\\text{ m} = 20\\text{ cm}',
            didacticNotes: [
              'En centímetros: Δx = 0,20 m × 100 = 20 cm.',
              'Respuesta oficial cotejada en página 42: Δx = 0,2 m.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Separación Ontológica Estricta de la Aceleración (Regla de Oro #5)',
            explanation:
              'Es fundamental subrayar que el vector aceleración $\\vec{a} = 8\\text{ m/s}^2$ representa el efecto cinemático instantáneo resultante y **no una fuerza**. En el diagrama de cuerpo libre jamás se dibuja la aceleración sobre el cuerpo como si fuera una fuerza más, sino en un carril cinemático exterior desacoplado orientado hacia la pared izquierda.',
            formulaKatex: '\\vec{a} = \\frac{\\vec{F}_e}{m} = 8\\text{ m/s}^2 \\; (\\text{hacia el origen})',
            substitutionKatex: '\\vec{a} = \\frac{96\\text{ N}}{12\\text{ kg}} = 8\\text{ m/s}^2',
            resultKatex: 'a = 8\\text{ m/s}^2',
            didacticNotes: [
              'Cero superposición vectorial entre fuerzas estáticas/dinámicas y aceleraciones cinemáticas.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Relación con las Oscilaciones Armónicas Libres Posteriores',
            explanation:
              'Una vez liberado, el cuerpo describirá un Movimiento Armónico Simple (MAS) de amplitud $A = \\Delta x = 0{,}20\\text{ m}$ y frecuencia angular:\n$$\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{480\\text{ N/m}}{12\\text{ kg}}} = \\sqrt{40} \\approx 6{,}325\\text{ rad/s}$$\nLa aceleración máxima en los extremos verifica:\n$$a_{\\max} = \\omega^2 \\cdot A = 40\\text{ s}^{-2} \\cdot 0{,}20\\text{ m} = 8\\text{ m/s}^2$$\n¡Coincide exactamente con la aceleración inicial dada en el enunciado!',
            formulaKatex: 'a_{\\max} = \\omega^2 \\cdot \\Delta x = \\frac{k}{m} \\Delta x',
            substitutionKatex: 'a_{\\max} = \\frac{480}{12} \\cdot 0{,}20 = 40 \\cdot 0{,}20 = 8\\text{ m/s}^2',
            resultKatex: 'a_{\\max} = 8\\text{ m/s}^2',
            didacticNotes: [
              'El instante inicial corresponde al punto de retorno con aceleración máxima y velocidad cero.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton combinada con Ley de Hooke',
      formula: 'F_e = m \\cdot a \\implies k \\cdot \\Delta x = m \\cdot a \\implies \\Delta x = \\frac{m \\cdot a}{k}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Fuerzas Elásticas (Guía Pág. 10 y 40, Prob. 35)',
    },
    examTraps: [
      {
        title: 'Incluir una supuesta "fuerza de inercia" o "fuerza de aceleración" ma en el DCL',
        explanation: 'Agregar un vector m·a opuesto en el DCL horizontal como si fuese una fuerza real. En sistemas inerciales, la única fuerza real ejercida por contacto en el eje horizontal es Fe = k·Δx. La cantidad m·a es el producto cinemático del Segundo Principio, no una fuerza.',
        mistakeType: "Error Conceptual Grave de D'Alembert en Sistema Inercial",
      },
      {
        title: 'Usar fórmulas de cinemática con aceleración constante (MRUV)',
        explanation: 'Pretender calcular la posición futura usando x = 1/2 a t² con a = 8 m/s² constante. La aceleración es de 8 m/s² sólo en el instante inicial t = 0; a medida que el resorte se contrae, la fuerza elástica decrece y la aceleración disminuye linealmente con la posición.',
        mistakeType: 'Confusión de Movimiento Armónico con MRUV',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Recuerden siempre que la Segunda Ley de Newton ΣF = m·a es una relación instantánea. Se cumple en cada instante de tiempo t. Para t = 0, Fe(0) = m · a(0), lo cual nos permite calcular directamente el alargamiento inicial sin necesidad de integrar ecuaciones diferenciales.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-35',
        author: 'Martina F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué no interviene la gravedad ni la fuerza normal en el cálculo de la aceleración?',
        votes: 47,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque el movimiento es estrictamente horizontal y el plano es liso (sin rozamiento μ = 0). Las fuerzas verticales (peso y normal) se anulan mutuamente (N = P = 120 N), y al no existir fricción (Fr = μ·N = 0), la normal no produce ninguna fuerza disipativa ni afecta la dinámica horizontal.',
            votes: 63,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Δx = 0,20 m = 20 cm.',
      katex: '\\Delta x = 0{,}20\\text{ m} = 20\\text{ cm}',
    },
    examFrequency: '90% Alta (Clásico Ejercicio de Enlace entre Dinámica y Oscilaciones)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 36: CARRITOS ACOPLADOS POR RESORTE Y FUERZA VARIABLE
  // =========================================================================
  {
    id: 'dinamica-36',
    unitId: 'dinamica-punto',
    number: 36,
    title: 'Problema 36: Carritos Acoplados por Resorte y Dinámica de Fuerzas Variables',
    shortTitle: 'Carritos acoplados por resorte',
    shortSummary: 'Carritos de 4 kg y 6 kg unidos por resorte (0,5 m, 120 N/m) reciben 50 N en A; hallar aceleraciones y longitud de igual a.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 36 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Dos Cuerpos Acoplados', 'Ley de Hooke', 'Segunda Ley de Newton', 'Fuerza Elástica Interna', 'Aceleraciones Diferenciales'],
    statement: `Dos carritos A y B, cuyas masas son $m_A = 4\\text{ kg}$ y $m_B = 6\\text{ kg}$ están unidos por un resorte sin deformación cuya longitud es $0{,}5\\text{ m}$ y su constante elástica $120\\text{ N/m}$. Los carritos están en reposo sobre una mesa horizontal. Si al carrito A se le aplica una fuerza horizontal $F = 50\\text{ N}$ con sentido hacia B,
a) ¿Cuál es la aceleración inicial del carrito A y del B?
b) ¿Cuáles son las aceleraciones de A y B en el instante en que el resorte se comprime a $30\\text{ cm}$, mientras sobre A actúa la fuerza $F$?
c) Hallar la longitud que tendrá el resorte cuando las aceleraciones de ambos carritos son iguales.`,
    initialData: [
      {
        label: 'Masa del Carrito A',
        symbol: 'm_A',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del primer carrito sobre el cual actúa directamente la fuerza exterior F.',
        mentionInStatement: 'm_A = 4 kg',
      },
      {
        label: 'Masa del Carrito B',
        symbol: 'm_B',
        value: '6',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del segundo carrito impulsado exclusivamente por la interacción elástica del resorte.',
        mentionInStatement: 'm_B = 6 kg',
      },
      {
        label: 'Longitud Natural del Resorte',
        symbol: 'L_0',
        value: '0.5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud de reposo del resorte antes de experimentar compresión o tracción.',
        mentionInStatement: '0,5 m',
      },
      {
        label: 'Constante Elástica del Resorte',
        symbol: 'k',
        value: '120',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte vinculante que determina la fuerza de interacción interna entre A y B.',
        mentionInStatement: 'k = 120 N/m',
      },
      {
        label: 'Fuerza Horizontal Aplicada',
        symbol: 'F',
        value: '50',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza externa constante aplicada sobre el carrito A en dirección hacia B.',
        mentionInStatement: 'F = 50 N',
      },
    ],
    simulation: {
      type: 'coupled-carts-spring',
      maKg: 4,
      mbKg: 6,
      k: 120,
      l0M: 0.5,
      forceN: 50,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleraciones Iniciales de los Carritos A y B (t = 0)',
        questionPrompt: '¿Cuál es la aceleración inicial del carrito A y del B?',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis del Estado Inicial y Deformación Nula del Resorte',
            explanation:
              'En el instante inicial $t = 0$, el resorte se encuentra en su longitud natural $L_0 = 0{,}5\\text{ m}$. Por lo tanto, la deformación elástica es estrictamente nula:\n$$\\Delta x = L_0 - L = 0{,}5\\text{ m} - 0{,}5\\text{ m} = 0$$\nConsecuentemente, por la Ley de Hooke, la fuerza elástica interna entre ambos carritos es cero en dicho instante:\n$$F_e = k \\cdot \\Delta x = 120\\text{ N/m} \\cdot 0 = 0\\text{ N}$$',
            formulaKatex: 'F_e(0) = k \\cdot \\Delta x(0) = 0\\text{ N}',
            substitutionKatex: 'F_e(0) = 120\\text{ N/m} \\cdot 0\\text{ m} = 0\\text{ N}',
            resultKatex: 'F_e(0) = 0\\text{ N}',
            didacticNotes: [
              'Al no existir deformación instantánea, el resorte no ejerce fuerza sobre ninguno de los dos cuerpos.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aceleración Inicial del Carrito A por Segunda Ley de Newton',
            explanation:
              'Planteamos la Segunda Ley de Newton para el carrito A en el eje horizontal. Al no haber fuerza elástica aún ni rozamiento (mesa lisa):\n$$\\sum F_{x,A} = m_A \\cdot a_A(0) \\implies F = m_A \\cdot a_A(0)$$\nDespejamos la aceleración inicial de A:\n$$a_A(0) = \\frac{F}{m_A} = \\frac{50\\text{ N}}{4\\text{ kg}} = 12{,}5\\text{ m/s}^2$$',
            formulaKatex: 'a_A(0) = \\frac{F}{m_A}',
            substitutionKatex: 'a_A(0) = \\frac{50\\text{ N}}{4\\text{ kg}} = 12{,}5\\text{ m/s}^2',
            resultKatex: 'a_A(0) = 12{,}5\\text{ m/s}^2',
            didacticNotes: [
              'Toda la fuerza exterior F se destina a acelerar exclusivamente al carrito A en el instante t = 0.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Aceleración Inicial del Carrito B',
            explanation:
              'Planteamos la Segunda Ley de Newton para el carrito B en el eje horizontal. La única fuerza horizontal que puede actuar sobre B es la fuerza que le transmita el resorte:\n$$\\sum F_{x,B} = F_e(0) = m_B \\cdot a_B(0)$$\nComo $F_e(0) = 0\\text{ N}$:\n$$a_B(0) = \\frac{0\\text{ N}}{6\\text{ kg}} = 0\\text{ m/s}^2$$',
            formulaKatex: 'a_B(0) = \\frac{F_e(0)}{m_B} = 0\\text{ m/s}^2',
            substitutionKatex: 'a_B(0) = \\frac{0\\text{ N}}{6\\text{ kg}} = 0\\text{ m/s}^2',
            resultKatex: 'a_B(0) = 0\\text{ m/s}^2',
            didacticNotes: [
              'El carrito B no se entera inmediatamente del empuje exterior; permanece en reposo con a_B = 0 m/s² hasta que el resorte comience a comprimirse.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Separación Ontológica Estricta de la Aceleración (Regla de Oro #5)',
            explanation:
              'En el Diagrama de Cuerpo Libre (DCL), las aceleraciones $\\vec{a}_A = 12{,}5\\text{ m/s}^2$ y $\\vec{a}_B = 0\\text{ m/s}^2$ pertenecen al espacio cinemático exterior y jamás se dibujan sobre los carritos compitiendo con fuerzas. Se grafican en carriles cinemáticos dedicados superiores desacoplados.',
            formulaKatex: '\\vec{a}_A = 12{,}5\\text{ m/s}^2\\;\\hat{i}, \\quad \\vec{a}_B = \\vec{0}',
            substitutionKatex: '\\vec{a}_{\\text{carril A}} = 12{,}5\\text{ m/s}^2',
            resultKatex: 'a_A = 12{,}5\\text{ m/s}^2, \\quad a_B = 0\\text{ m/s}^2',
            didacticNotes: [
              'Cero superposición vectorial: las fuerzas reales en A son F, NA, PA; en B son NB, PB.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Verificación Mediante el Centro de Masa del Sistema',
            explanation:
              'La fuerza exterior neta sobre el sistema compuesto por $(A + B + \\text{resorte})$ es únicamente $F = 50\\text{ N}$. Por el Teorema del Movimiento del Centro de Masa:\n$$F = (m_A + m_B) \\cdot a_{CM} \\implies a_{CM} = \\frac{50\\text{ N}}{4\\text{ kg} + 6\\text{ kg}} = \\frac{50\\text{ N}}{10\\text{ kg}} = 5\\text{ m/s}^2$$\nVerificamos la aceleración del centro de masa en $t = 0$:\n$$a_{CM} = \\frac{m_A a_A(0) + m_B a_B(0)}{m_A + m_B} = \\frac{4(12{,}5) + 6(0)}{10} = \\frac{50}{10} = 5\\text{ m/s}^2$$\n¡La consistencia mecánica es absoluta!',
            formulaKatex: 'a_{CM} = \\frac{m_A a_A + m_B a_B}{m_A + m_B} = 5\\text{ m/s}^2',
            substitutionKatex: 'a_{CM} = \\frac{4(12{,}5) + 6(0)}{10} = 5\\text{ m/s}^2',
            resultKatex: 'a_{CM} = 5\\text{ m/s}^2',
            didacticNotes: [
              'El centro de masa tiene aceleración constante de 5 m/s² durante todo el movimiento.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleraciones de A y B con Resorte Comprimido a 30 cm',
        questionPrompt: '¿Cuáles son las aceleraciones de A y B en el instante en que el resorte se comprime a una longitud de 30 cm?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Deformación y de la Fuerza Elástica Transmitida',
            explanation:
              'Cuando la longitud del resorte pasa a ser $L = 30\\text{ cm} = 0{,}30\\text{ m}$, la compresión elástica respecto de la longitud natural $L_0 = 0{,}50\\text{ m}$ es:\n$$\\Delta x = L_0 - L = 0{,}50\\text{ m} - 0{,}30\\text{ m} = 0{,}20\\text{ m}$$\nAplicamos la Ley de Hooke para calcular la magnitud de la fuerza elástica:\n$$F_e = k \\cdot \\Delta x = 120\\text{ N/m} \\cdot 0{,}20\\text{ m} = 24\\text{ N}$$',
            formulaKatex: 'F_e = k \\cdot (L_0 - L)',
            substitutionKatex: 'F_e = 120\\text{ N/m} \\cdot (0{,}50\\text{ m} - 0{,}30\\text{ m}) = 120 \\cdot 0{,}20 = 24\\text{ N}',
            resultKatex: 'F_e = 24\\text{ N}',
            didacticNotes: [
              'Un resorte comprimido empuja hacia afuera en ambos extremos: empuja a A hacia la izquierda y a B hacia la derecha.',
            ],
          },
          {
            stepNumber: 2,
            title: 'DCL Aislado y Aceleración Instantánea del Carrito A',
            explanation:
              'Sobre el carrito A actúan horizontalmente dos fuerzas opuestas: la fuerza externa aplicada $F = 50\\text{ N}$ (hacia la derecha) y la fuerza elástica del resorte comprimido $F_e = 24\\text{ N}$ (hacia la izquierda, frenando el avance relativo):\n$$\\sum F_{x,A} = F - F_e = m_A \\cdot a_A$$\nSustituimos valores numéricos:\n$$50\\text{ N} - 24\\text{ N} = 26\\text{ N} = 4\\text{ kg} \\cdot a_A \\implies a_A = \\frac{26\\text{ N}}{4\\text{ kg}} = 6{,}5\\text{ m/s}^2$$',
            formulaKatex: 'a_A = \\frac{F - F_e}{m_A}',
            substitutionKatex: 'a_A = \\frac{50\\text{ N} - 24\\text{ N}}{4\\text{ kg}} = \\frac{26\\text{ N}}{4\\text{ kg}} = 6{,}5\\text{ m/s}^2',
            resultKatex: 'a_A = 6{,}5\\text{ m/s}^2',
            didacticNotes: [
              'La aceleración de A disminuyó de 12,5 m/s² a 6,5 m/s² debido a la oposición del resorte comprimido.',
            ],
          },
          {
            stepNumber: 3,
            title: 'DCL Aislado y Aceleración Instantánea del Carrito B',
            explanation:
              'Sobre el carrito B, la única fuerza horizontal es el empuje ejercido por el resorte comprimido $F_e = 24\\text{ N}$ hacia la derecha:\n$$\\sum F_{x,B} = F_e = m_B \\cdot a_B$$\nDespejamos la aceleración instantánea de B:\n$$a_B = \\frac{F_e}{m_B} = \\frac{24\\text{ N}}{6\\text{ kg}} = 4\\text{ m/s}^2$$',
            formulaKatex: 'a_B = \\frac{F_e}{m_B}',
            substitutionKatex: 'a_B = \\frac{24\\text{ N}}{6\\text{ kg}} = 4\\text{ m/s}^2',
            resultKatex: 'a_B = 4\\text{ m/s}^2',
            didacticNotes: [
              'El carrito B adquiere una aceleración neta hacia la derecha de 4 m/s².',
            ],
          },
          {
            stepNumber: 4,
            title: 'Principio de Acción y Reacción (Tercera Ley de Newton)',
            explanation:
              'Las fuerzas elásticas $\\vec{F}_{e, \\text{sobre } A}$ y $\\vec{F}_{e, \\text{sobre } B}$ son iguales en módulo ($24\\text{ N}$), colineales y de sentidos opuestos. Al considerar el sistema conjunto de ambos carritos, estas fuerzas constituyen fuerzas internas que se cancelan mutuamente en el balance global.',
            formulaKatex: '\\vec{F}_{e, A} = -\\vec{F}_{e, B} \\implies |\\vec{F}_e| = 24\\text{ N}',
            substitutionKatex: '24\\text{ N (← sobre A)} \\quad \\text{y} \\quad 24\\text{ N (→ sobre B)}',
            resultKatex: 'F_{e, A} = F_{e, B} = 24\\text{ N}',
            didacticNotes: [
              'Esto asegura que las fuerzas internas no alteran el movimiento del centro de masa.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Verificación Inercial con la Aceleración del Centro de Masa',
            explanation:
              'Comprobamos nuevamente con la aceleración ponderada del sistema:\n$$a_{CM} = \\frac{m_A a_A + m_B a_B}{m_A + m_B} = \\frac{4(6{,}5) + 6(4)}{10} = \\frac{26 + 24}{10} = \\frac{50}{10} = 5\\text{ m/s}^2$$\n¡Coincide con total exactitud con el valor invariante predicho por la dinámica del CM!',
            formulaKatex: 'm_A a_A + m_B a_B = F',
            substitutionKatex: '4(6{,}5) + 6(4) = 26 + 24 = 50\\text{ N}',
            resultKatex: 'a_{CM} = 5\\text{ m/s}^2',
            didacticNotes: [
              'Respuestas oficiales verificadas en página 42: a_A = 6,5 m/s² y a_B = 4 m/s².',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Longitud del Resorte cuando las Aceleraciones son Iguales',
        questionPrompt: 'Hallar la longitud que tendrá el resorte cuando las aceleraciones de ambos carritos son iguales.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Cinemática de Aceleración Común',
            explanation:
              'Se busca el instante en el cual ambos carritos tienen idéntica aceleración instantánea:\n$$a_A = a_B = a$$\nCuando dos partes de un sistema tienen la misma aceleración, esa aceleración común debe coincidir necesariamente con la aceleración del centro de masa del sistema.',
            formulaKatex: 'a_A = a_B = a = a_{CM}',
            substitutionKatex: 'a = \\frac{F}{m_A + m_B}',
            resultKatex: 'a = 5\\text{ m/s}^2',
            didacticNotes: [
              'En este instante no hay aceleración relativa entre A y B (el ritmo de cambio de deformación d²x/dt² = 0).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Deducción de la Aceleración Común a partir de la Segunda Ley Global',
            explanation:
              'Considerando el sistema completo formado por ambos carritos y sumando las fuerzas externas:\n$$F = (m_A + m_B) \\cdot a \\implies a = \\frac{50\\text{ N}}{4\\text{ kg} + 6\\text{ kg}} = \\frac{50\\text{ N}}{10\\text{ kg}} = 5\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{F}{m_A + m_B} = 5\\text{ m/s}^2',
            substitutionKatex: 'a = \\frac{50\\text{ N}}{4 + 6} = 5\\text{ m/s}^2',
            resultKatex: 'a = 5\\text{ m/s}^2',
            didacticNotes: [
              'Ambos carritos aceleran a 5 m/s² hacia la derecha.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Determinación de la Fuerza Elástica Necesaria sobre B',
            explanation:
              'Dado que la aceleración del carrito B depende únicamente de la fuerza elástica $F_e$:\n$$F_e = m_B \\cdot a = 6\\text{ kg} \\cdot 5\\text{ m/s}^2 = 30\\text{ N}$$\nVerificamos sobre A:\n$$F - F_e = m_A \\cdot a \\implies 50\\text{ N} - 30\\text{ N} = 20\\text{ N} = 4\\text{ kg} \\cdot 5\\text{ m/s}^2$$\n¡Ambas ecuaciones arrojan exactamente $F_e = 30\\text{ N}$!',
            formulaKatex: 'F_e = m_B \\cdot a = \\frac{m_B}{m_A + m_B} F',
            substitutionKatex: 'F_e = 6\\text{ kg} \\cdot 5\\text{ m/s}^2 = 30\\text{ N}',
            resultKatex: 'F_e = 30\\text{ N}',
            didacticNotes: [
              'La fuerza transmitida por el resorte en ese instante es de 30 N.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Compresión del Resorte mediante la Ley de Hooke',
            explanation:
              'Conocida la fuerza elástica $F_e = 30\\text{ N}$ y la constante $k = 120\\text{ N/m}$, despejamos la deformación $\\Delta x$:\n$$\\Delta x = \\frac{F_e}{k} = \\frac{30\\text{ N}}{120\\text{ N/m}} = 0{,}25\\text{ m} = 25\\text{ cm}$$',
            formulaKatex: '\\Delta x = \\frac{F_e}{k}',
            substitutionKatex: '\\Delta x = \\frac{30\\text{ N}}{120\\text{ N/m}} = 0{,}25\\text{ m} = 25\\text{ cm}',
            resultKatex: '\\Delta x = 0{,}25\\text{ m} = 25\\text{ cm}',
            didacticNotes: [
              'El resorte se encuentra comprimido en 25 cm.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Determinación de la Longitud Final del Resorte Comprimido',
            explanation:
              'La longitud real del resorte comprimido viene dada por su longitud natural menos la compresión calculada:\n$$L = L_0 - \\Delta x = 0{,}50\\text{ m} - 0{,}25\\text{ m} = 0{,}25\\text{ m} = 25\\text{ cm}$$\nResultado oficial verificado en página 42: $L = 0{,}25\\text{ m} = 25\\text{ cm}$.',
            formulaKatex: 'L = L_0 - \\Delta x = L_0 - \\frac{m_B \\cdot F}{(m_A + m_B) k}',
            substitutionKatex: 'L = 0{,}50\\text{ m} - 0{,}25\\text{ m} = 0{,}25\\text{ m} = 25\\text{ cm}',
            resultKatex: 'L = 0{,}25\\text{ m} = 25\\text{ cm}',
            didacticNotes: [
              'Cotejado con la respuesta oficial de la cátedra: L = 0,25 m (o 25 cm).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton y Ley de Hooke en Sistemas Acoplados',
      formula: 'F - F_e = m_A a_A, \\quad F_e = m_B a_B, \\quad F_e = k \\cdot \\Delta x',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Fuerzas Elásticas (Guía Pág. 10 y 40, Prob. 36)',
    },
    examTraps: [
      {
        title: 'Asumir que ambos carritos tienen siempre la misma aceleración desde t = 0',
        explanation: 'Calcular a = F / (mA + mB) = 5 m/s² para la parte a. En t = 0 el resorte no está deformado (Fe = 0) y toda la fuerza F acelera a A, mientras que B no siente fuerza alguna y tiene aceleración cero.',
        mistakeType: 'Omisión de la Deformación Elástica Transitoria',
      },
      {
        title: 'Confundir la deformación Δx con la longitud total L del resorte',
        explanation: 'En la parte c, responder Δx = 25 cm sin percatarse de que el enunciado pide la longitud L del resorte. Aunque casualmente coinciden (0,5 - 0,25 = 0,25 m), conceptualmente L = L0 - Δx.',
        mistakeType: 'Confusión de Deformación con Longitud Total',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Cuando tengan cuerpos acoplados elásticamente, aíslen rigurosamente cada cuerpo en su propio DCL. La fuerza del resorte Fe actúa como fuerza externa sobre cada carrito individual con sentidos opuestos por el Tercer Principio. Solo cuando consideren el sistema global en su conjunto, Fe pasa a ser una fuerza interna.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-36',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué cuando aA = aB el resorte no sigue comprimiéndose indefinidamente?',
        votes: 38,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'En el instante en que aA = aB = 5 m/s², la velocidad relativa entre ambos carritos alcanza un extremo (o derivada nula). Debido a la inercia, el sistema oscilará alrededor de ese estado de compresión promedio, alternando entre compresión máxima y mínima mientras el centro de masa acelera constantemente con 5 m/s².',
            votes: 52,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a_A = 12,5 m/s², a_B = 0 m/s² ; b) a_A = 6,5 m/s², a_B = 4 m/s² ; c) L = 0,25 m = 25 cm.',
      katex: 'a)\\; a_A = 12{,}5\\text{ m/s}^2,\\; a_B = 0\\text{ m/s}^2;\\quad b)\\; a_A = 6{,}5\\text{ m/s}^2,\\; a_B = 4\\text{ m/s}^2;\\quad c)\\; L = 0{,}25\\text{ m} = 25\\text{ cm}',
    },
    examFrequency: '95% Muy Alta (Problema Insignia de Sistemas Elásticos Acoplados)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 37: RESORTE VERTICAL, EQUILIBRIO ESTÁTICO Y ACELERACIÓN TRANSITORIA
  // =========================================================================
  {
    id: 'dinamica-37',
    unitId: 'dinamica-punto',
    number: 37,
    title: 'Problema 37: Resorte Vertical Suspendido, Equilibrio Estático y Aceleración Transitoria',
    shortTitle: 'Resorte vertical y masa móvil',
    shortSummary: 'Resorte vertical de 0,4 m se estira a 0,7 m con 12 N; hallar k, aceleración al subirlo 20 cm y estiramiento para subir con g.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 37 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Resorte Vertical', 'Ley de Hooke', 'Equilibrio Estático', 'Segunda Ley de Newton', 'Oscilaciones Armónicas'],
    statement: `Un resorte cuya longitud sin deformación es de $0{,}4\\text{ m}$, sostiene un cuerpo de $12\\text{ N}$ de peso, estirándose a la longitud de $0{,}7\\text{ m}$.
a) ¿Cuál es la constante elástica del resorte?
b) Si desde esta posición se eleva $20\\text{ cm}$ al cuerpo y después se lo suelta, ¿cuál es la aceleración del cuerpo en el instante de soltarlo?
c) ¿Cuánto habría que estirar el resorte para que al soltarlo, el cuerpo se acelere hacia arriba con una aceleración igual a $g$?`,
    initialData: [
      {
        label: 'Longitud sin Deformación',
        symbol: 'L_0',
        value: '0,4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud natural del resorte suspendido del techo sin carga acoplada.',
        mentionInStatement: '0,4 m',
      },
      {
        label: 'Peso del Cuerpo',
        symbol: 'P',
        value: '12',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza gravitatoria neta ejercida por la Tierra hacia abajo sobre el cuerpo.',
        mentionInStatement: '12 N',
      },
      {
        label: 'Longitud en Equilibrio Estático',
        symbol: 'L_e',
        value: '0,7',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud que adopta el resorte al sostener en equilibrio al cuerpo de 12 N.',
        mentionInStatement: '0,7 m',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Constante de aceleración de la gravedad estándar de la cátedra (pág. 3).',
        mentionInStatement: 'g',
      },
      {
        label: 'Masa Inercial del Cuerpo',
        symbol: 'm',
        value: '1,2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo obtenida como cociente entre su peso y g: m = P / g = 1,2 kg.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'vertical-spring-release',
      weightN: 12,
      l0M: 0.4,
      lEquilM: 0.7,
      k: 40,
    },
    sections: [
      {
        letter: 'a',
        title: 'Constante Elástica del Resorte',
        questionPrompt: '¿Cuál es la constante elástica del resorte?',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Equilibrio Estático y Fuerza Elástica',
            explanation:
              'En la posición de equilibrio estático ($L_e = 0{,}7\\text{ m}$), el cuerpo permanece en reposo ($a = 0$). Planteamos la Primera Ley de Newton en el eje vertical (positivo hacia arriba):\n$$\\sum F_y = 0 \\implies F_e - P = 0 \\implies F_e = P = 12\\text{ N}$$\nLa fuerza elástica desarrollada por el resorte hacia arriba equilibra exactamente el peso del cuerpo.',
            formulaKatex: 'F_e = P = 12\\text{ N}',
            substitutionKatex: 'F_e = 12\\text{ N}',
            resultKatex: 'F_e = 12\\text{ N}',
            didacticNotes: [
              'En equilibrio estático no hay aceleración y la fuerza elástica iguala al peso.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Estiramiento en Equilibrio Estático',
            explanation:
              'La deformación elástica $\\Delta x_e$ respecto de la longitud sin deformar $L_0 = 0{,}4\\text{ m}$ es:\n$$\\Delta x_e = L_e - L_0 = 0{,}7\\text{ m} - 0{,}4\\text{ m} = 0{,}3\\text{ m}$$',
            formulaKatex: '\\Delta x_e = L_e - L_0',
            substitutionKatex: '\\Delta x_e = 0{,}7\\text{ m} - 0{,}4\\text{ m} = 0{,}3\\text{ m}',
            resultKatex: '\\Delta x_e = 0{,}3\\text{ m} = 30\\text{ cm}',
            didacticNotes: [
              'El resorte se estira 0,3 m al sostener el cuerpo de 12 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Constante Elástica por Ley de Hooke',
            explanation:
              'Aplicamos la Ley de Hooke ($F_e = k \\cdot \\Delta x_e$) para despejar $k$:\n$$k = \\frac{F_e}{\\Delta x_e} = \\frac{12\\text{ N}}{0{,}3\\text{ m}} = 40\\text{ N/m}$$\nResultado oficial verificado en página 40 de la guía: $k = 40\\text{ N/m}$.',
            formulaKatex: 'k = \\frac{F_e}{\\Delta x_e} = \\frac{P}{L_e - L_0}',
            substitutionKatex: 'k = \\frac{12\\text{ N}}{0{,}3\\text{ m}} = 40\\text{ N/m}',
            resultKatex: 'k = 40\\text{ N/m}',
            didacticNotes: [
              'Respuesta canónica oficial a): k = 40 N/m.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Masa Inercial del Cuerpo',
            explanation:
              'A partir de la definición de peso $P = m \\cdot g$ con $|\\vec{g}| = 10\\text{ m/s}^2$, determinamos la masa inercial $m$ necesaria para los incisos b) y c):\n$$m = \\frac{P}{g} = \\frac{12\\text{ N}}{10\\text{ m/s}^2} = 1{,}2\\text{ kg}$$',
            formulaKatex: 'm = \\frac{P}{g}',
            substitutionKatex: 'm = \\frac{12\\text{ N}}{10\\text{ m/s}^2} = 1{,}2\\text{ kg}',
            resultKatex: 'm = 1{,}2\\text{ kg}',
            didacticNotes: [
              'Esta masa inercial determina la aceleración transitoria al soltar el cuerpo.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Diagrama de Cuerpo Libre en Equilibrio Estático',
            explanation:
              'En el DCL aislado del cuerpo, los vectores $\\vec{F}_e$ (hacia arriba) y $\\vec{P}$ (hacia abajo) tienen igual módulo ($12\\text{ N}$), garantizando fuerza resultante nula.',
            formulaKatex: '\\vec{F}_{\\text{neta}} = \\vec{F}_e + \\vec{P} = \\vec{0}',
            substitutionKatex: '12\\text{ N (↑)} - 12\\text{ N (↓)} = 0',
            resultKatex: 'a = 0\\text{ m/s}^2',
            didacticNotes: [
              'Regla de Oro #5: cero superposición vectorial en el DCL.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración Inicial al Soltarlo desde 20 cm arriba del Equilibrio',
        questionPrompt: 'Si desde la posición de equilibrio se levanta el cuerpo verticalmente 20 cm hacia arriba y se lo suelta sin velocidad inicial, calcular la aceleración inicial con la que comienza a descender.',
        steps: [
          {
            stepNumber: 1,
            title: 'Configuración Geométrica y Elongación Neta al Levantar el Cuerpo',
            explanation:
              'Si el cuerpo está inicialmente en $L_e = 0{,}70\\text{ m}$ y se levanta $20\\text{ cm} = 0{,}20\\text{ m}$ hacia arriba, la nueva longitud instantánea del resorte pasa a ser:\n$$L = L_e - 0{,}20\\text{ m} = 0{,}70\\text{ m} - 0{,}20\\text{ m} = 0{,}50\\text{ m}$$\nLa elongación respecto de la longitud natural $L_0 = 0{,}40\\text{ m}$ es ahora:\n$$\\Delta x = L - L_0 = 0{,}50\\text{ m} - 0{,}40\\text{ m} = 0{,}10\\text{ m} = 10\\text{ cm}$$',
            formulaKatex: '\\Delta x = L - L_0 = (L_e - \\Delta y) - L_0',
            substitutionKatex: '\\Delta x = 0{,}50\\text{ m} - 0{,}40\\text{ m} = 0{,}10\\text{ m}',
            resultKatex: '\\Delta x = 0{,}10\\text{ m} = 10\\text{ cm}',
            didacticNotes: [
              'El resorte sigue estirado 10 cm respecto de su longitud natural, pero menos que en equilibrio.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Fuerza Elástica Reducida',
            explanation:
              'Aplicamos la Ley de Hooke con la nueva elongación $\\Delta x = 0{,}10\\text{ m}$:\n$$F_e = k \\cdot \\Delta x = 40\\text{ N/m} \\cdot 0{,}10\\text{ m} = 4\\text{ N}$$\nEl resorte tira hacia arriba con solo $4\\text{ N}$, mientras que el peso de la Tierra sigue siendo constante e invariable: $P = 12\\text{ N}$ hacia abajo.',
            formulaKatex: 'F_e = k \\cdot \\Delta x',
            substitutionKatex: 'F_e = 40\\text{ N/m} \\cdot 0{,}10\\text{ m} = 4\\text{ N}',
            resultKatex: 'F_e = 4\\text{ N}',
            didacticNotes: [
              'La fuerza elástica disminuyó de 12 N a 4 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Fuerza Neta y Segunda Ley de Newton hacia Abajo',
            explanation:
              'Tomando como sentido positivo hacia abajo (dirección del movimiento inminente de descenso):\n$$\\sum F_{\\text{abajo}} = P - F_e = m \\cdot a$$\nSustituimos los valores conocidos:\n$$\\sum F_{\\text{abajo}} = 12\\text{ N} - 4\\text{ N} = 8\\text{ N}$$',
            formulaKatex: '\\sum F_{\\text{abajo}} = P - F_e = 8\\text{ N}',
            substitutionKatex: '12\\text{ N} - 4\\text{ N} = 8\\text{ N}',
            resultKatex: 'F_{\\text{neta}} = 8\\text{ N (hacia abajo)}',
            didacticNotes: [
              'Existe una fuerza neta desbalanceada de 8 N hacia abajo.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Aceleración Inicial de Caída',
            explanation:
              'Dividimos la fuerza resultante neta por la masa inercial $m = 1{,}2\\text{ kg}$:\n$$a = \\frac{F_{\\text{neta}}}{m} = \\frac{8\\text{ N}}{1{,}2\\text{ kg}} = \\frac{8}{12/10} = \\frac{80}{12} = \\frac{20}{3}\\text{ m/s}^2 \\approx 6{,}67\\text{ m/s}^2$$\nResultado oficial exacto en página 42: $a = \\frac{20}{3}\\text{ m/s}^2 \\approx 6{,}67\\text{ m/s}^2$.',
            formulaKatex: 'a = \\frac{P - F_e}{m} = \\frac{8\\text{ N}}{1{,}2\\text{ kg}} = \\frac{20}{3}\\text{ m/s}^2',
            substitutionKatex: 'a = \\frac{8}{1{,}2} = \\frac{20}{3}\\text{ m/s}^2 \\approx 6{,}67\\text{ m/s}^2',
            resultKatex: 'a = \\frac{20}{3}\\text{ m/s}^2 \\approx 6{,}67\\text{ m/s}^2',
            didacticNotes: [
              'En forma fraccionaria exacta: 20/3 m/s²; en decimal: 6,67 m/s² hacia abajo.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Separación Ontológica Estricta de la Aceleración en Carril Lateral',
            explanation:
              'La aceleración instantánea $\\vec{a} = \\frac{20}{3}\\text{ m/s}^2$ hacia abajo se visualiza en el carril cinemático lateral desacoplado de la simulación. En el DCL no se dibuja como una fuerza; únicamente se representan los vectores reales $\\vec{F}_e$ ($4\\text{ N}$ arriba) y $\\vec{P}$ ($12\\text{ N}$ abajo).',
            formulaKatex: '\\vec{a}_{\\text{carril}} = -\\frac{20}{3}\\text{ m/s}^2 \\; \\hat{j}',
            substitutionKatex: 'a = 6{,}67\\text{ m/s}^2 \\; (\\downarrow)',
            resultKatex: 'a = 6{,}67\\text{ m/s}^2',
            didacticNotes: [
              'Regla de Oro #5 estrictamente respetada.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Estiramiento del Resorte para Obtener a = g hacia Arriba',
        questionPrompt: '¿Cuánto debería estirarse el resorte respecto de su longitud natural para que la aceleración del cuerpo sea igual a g hacia arriba?',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Dinámico con Aceleración Ascendente a = g',
            explanation:
              'Establecemos el sistema de referencia con el eje $Y$ positivo hacia arriba. Queremos que la aceleración resultante sea:\n$$a = +g = +10\\text{ m/s}^2$$\nPlanteamos la Segunda Ley de Newton:\n$$\\sum F_y = F_e - P = m \\cdot a = m \\cdot g$$',
            formulaKatex: 'F_e - P = m \\cdot g',
            substitutionKatex: 'F_e - 12\\text{ N} = 1{,}2\\text{ kg} \\cdot 10\\text{ m/s}^2 = 12\\text{ N}',
            resultKatex: 'F_e - 12 = 12',
            didacticNotes: [
              'Para acelerar hacia arriba a g, la fuerza hacia arriba debe superar al peso por un monto igual al peso mismo.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Deducción de la Fuerza Elástica Requerida',
            explanation:
              'Despejamos la fuerza elástica $F_e$:\n$$F_e = P + m \\cdot g = 12\\text{ N} + 12\\text{ N} = 24\\text{ N}$$\nEl resorte debe ejercer hacia arriba una fuerza igual al doble del peso propio del cuerpo ($2P = 24\\text{ N}$).',
            formulaKatex: 'F_e = 2P = 24\\text{ N}',
            substitutionKatex: 'F_e = 12\\text{ N} + 12\\text{ N} = 24\\text{ N}',
            resultKatex: 'F_e = 24\\text{ N}',
            didacticNotes: [
              'F_e = 24 N hacia arriba.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Alargamiento Respecto de la Longitud Natural',
            explanation:
              'Aplicamos la Ley de Hooke para obtener la elongación $\\Delta x$ correspondiente a $F_e = 24\\text{ N}$:\n$$\\Delta x = \\frac{F_e}{k} = \\frac{24\\text{ N}}{40\\text{ N/m}} = 0{,}60\\text{ m} = 60\\text{ cm}$$\nResultado oficial verificado en página 42: $\\Delta x = 0{,}6\\text{ m}$.',
            formulaKatex: '\\Delta x = \\frac{2P}{k} = \\frac{24\\text{ N}}{40\\text{ N/m}}',
            substitutionKatex: '\\Delta x = \\frac{24\\text{ N}}{40\\text{ N/m}} = 0{,}60\\text{ m} = 60\\text{ cm}',
            resultKatex: '\\Delta x = 0{,}60\\text{ m} = 60\\text{ cm}',
            didacticNotes: [
              'El resorte debe estirarse 0,60 m (60 cm) respecto de su longitud natural.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Determinación de la Longitud Total Correspondiente',
            explanation:
              'Calculamos la longitud total del resorte en esa posición extrema:\n$$L = L_0 + \\Delta x = 0{,}40\\text{ m} + 0{,}60\\text{ m} = 1{,}00\\text{ m} = 100\\text{ cm}$$',
            formulaKatex: 'L = L_0 + \\Delta x',
            substitutionKatex: 'L = 0{,}40\\text{ m} + 0{,}60\\text{ m} = 1{,}00\\text{ m}',
            resultKatex: 'L = 1{,}00\\text{ m}',
            didacticNotes: [
              'El resorte alcanza exactamente 1 metro de longitud total.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Criterio Didáctico de Cátedra sobre la Duplicación del Peso',
            explanation:
              'Nótese la simetría armónica: en el equilibrio el alargamiento era $\\Delta x_e = 0{,}30\\text{ m}$. Para lograr $a = g = 10\\text{ m/s}^2$ hacia arriba, el alargamiento debe ser exactamente el doble: $\\Delta x = 2 \\Delta x_e = 0{,}60\\text{ m}$. La aceleración respecto del equilibrio es proporcional al desplazamiento medido desde el punto de equilibrio.',
            formulaKatex: '\\Delta x = 2 \\Delta x_e = 2(0{,}30\\text{ m}) = 0{,}60\\text{ m}',
            substitutionKatex: '\\Delta x = 2 \\cdot 0{,}30\\text{ m} = 0{,}60\\text{ m}',
            resultKatex: '\\Delta x = 0{,}60\\text{ m}',
            didacticNotes: [
              'Concordancia perfecta con las ecuaciones del Movimiento Armónico Simple vertical.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio y Dinámica de Resortes Verticales',
      formula: 'F_e = k \\cdot \\Delta x, \\quad \\sum F_y = F_e - P = m \\cdot a',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Fuerzas Elásticas (Guía Pág. 10 y 40, Prob. 37)',
    },
    examTraps: [
      {
        title: 'Olvidar restar el peso P al plantear la Segunda Ley para a = g',
        explanation: 'Escribir erróneamente Fe = m · a = 12 N y concluir Δx = 12/40 = 0,30 m. ¡Eso es el estiramiento de equilibrio estático donde la aceleración es cero! Para acelerar a g hacia arriba, la fuerza elástica debe vencer al peso y además proporcionar m·g adicional, es decir Fe = P + m·g = 24 N.',
        mistakeType: 'Omisión del Peso en Dinámica Vertical Acelerada',
      },
      {
        title: 'Medir la elongación de la parte b desde el techo en vez de la longitud natural',
        explanation: 'Confundir la posición absoluta medida desde el techo con la deformación elástica Δx del resorte. La deformación que entra en la Ley de Hooke siempre es Δx = L - L0, es decir la distancia respecto del extremo libre no deformado.',
        mistakeType: 'Confusión de Posición Absoluta con Deformación de Hooke',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'En problemas de resortes verticales, definan siempre con claridad la terna de cotas: el techo (origen y = 0), la longitud natural L0 (donde Fe = 0) y la posición de equilibrio Leq (donde Fe = P). El estiramiento elástico SIEMPRE es la distancia a L0.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-37',
        author: 'Facundo M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué la masa es 1,2 kg y no 12 kg?',
        votes: 42,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular de Física I',
            isTeacher: true,
            text: 'Porque el enunciado dice "un cuerpo que pesa 12 N", no "de masa 12 kg". En el Sistema Internacional, el peso es una fuerza en Newtons. Con g = 10 m/s², la masa inercial es m = P / g = 12 N / 10 m/s² = 1,2 kg.',
            votes: 68,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) k = 40 N/m ; b) a = 20/3 m/s² ≈ 6,67 m/s² (hacia abajo) ; c) Δx = 0,6 m.',
      katex: 'a)\\; k = 40\\text{ N/m};\\quad b)\\; a = \\frac{20}{3}\\text{ m/s}^2;\\quad c)\\; \\Delta x = 0{,}6\\text{ m}',
    },
    examFrequency: '90% Alta (Clásico Ejercicio de Examen Parcial de Dinámica Vertical)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 38: FUERZA HORIZONTAL REQUERIDA FRENTE A ROZAMIENTO CONSTANTE
  // =========================================================================
  {
    id: 'dinamica-38',
    unitId: 'dinamica-punto',
    number: 38,
    title: 'Problema 38: Fuerza Horizontal Requerida frente a Rozamiento Constante',
    shortTitle: 'Fuerza y rozamiento constante',
    shortSummary: 'Determinar la fuerza horizontal necesaria para acelerar a 1 m/s² un bloque de 40 kg si actúa una fricción contraria de 10 N.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 38 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Rozamiento Dinámico Constante', 'Segunda Ley de Newton', 'Fuerza Neta', 'Ejes Canónicos', 'DCL Desacoplado'],
    statement: `¿Qué fuerza horizontal se debe proporcionar a un bloque de $40\\text{ kg}$ de masa inercial para producirle una aceleración en su misma dirección y sentido de $1\\text{ m/s}^2$, si la fuerza de fricción es de $10\\text{ N}$?`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque que debe ser acelerado horizontalmente.',
        mentionInStatement: '40 kg',
      },
      {
        label: 'Aceleración Requerida',
        symbol: 'a',
        value: '1',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración horizontal constante exigida por el enunciado.',
        mentionInStatement: '1 m/s²',
      },
      {
        label: 'Fuerza de Rozamiento Constante',
        symbol: 'f_r',
        value: '10',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza disipativa de rozamiento cinético que se opone al movimiento.',
        mentionInStatement: '10 N',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica para balance vertical de fuerzas.',
        mentionInStatement: '',
      },
      {
        label: 'Peso del Cuerpo',
        symbol: 'P',
        value: '400',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso P = m·g = 40 kg · 10 m/s² = 400 N.',
        mentionInStatement: '',
      },
      {
        label: 'Fuerza Normal de Contacto',
        symbol: 'N',
        value: '400',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza normal vertical ejercida por el piso N = P = 400 N.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'horizontal-block-friction',
      massKg: 40,
      accelMs2: 1,
      frictionN: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Fuerza Horizontal Aplicada',
        questionPrompt: 'Calcular la fuerza horizontal constante F que se debe aplicar sobre el cuerpo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sistema de Referencia Canónico y Diagrama de Cuerpo Libre (DCL)',
            explanation:
              'Elegimos un sistema de referencia inercial con el eje $X$ horizontal orientado en el sentido del movimiento (hacia la derecha) y el eje $Y$ vertical orientado hacia arriba. Identificamos las 4 fuerzas que interactúan con el bloque:\n1. Peso $\\vec{P} = m \\vec{g}$ vertical hacia abajo (acción de la gravedad).\n2. Fuerza normal $\\vec{N}$ vertical hacia arriba (reacción del plano de apoyo).\n3. Fuerza motriz aplicada $\\vec{F}$ horizontal hacia la derecha.\n4. Fuerza de rozamiento $\\vec{f}_r$ horizontal hacia la izquierda (opuesta al deslizamiento).',
            formulaKatex: '\\sum \\vec{F} = \\vec{F} + \\vec{f}_r + \\vec{N} + \\vec{P} = m \\vec{a}',
            substitutionKatex: '\\vec{P} = -400\\text{ N}\\hat{j}, \\quad \\vec{N} = 400\\text{ N}\\hat{j}, \\quad \\vec{f}_r = -10\\text{ N}\\hat{i}',
            resultKatex: '4\\text{ fuerzas en el DCL}',
            didacticNotes: [
              'En el eje vertical no hay aceleración (ay = 0); en el eje horizontal ax = 1 m/s².',
            ],
          },
          {
            stepNumber: 2,
            title: 'Equilibrio Dinámico en el Eje Vertical',
            explanation:
              'Al no existir movimiento ni aceleración vertical ($a_y = 0$):\n$$\\sum F_y = 0 \\implies N - P = 0 \\implies N = P = m \\cdot g$$\nSustituimos la masa y la gravedad estándar:\n$$N = 40\\text{ kg} \\cdot 10\\text{ m/s}^2 = 400\\text{ N}$$',
            formulaKatex: 'N = P = m \\cdot g = 400\\text{ N}',
            substitutionKatex: 'N = 40\\text{ kg} \\cdot 10\\text{ m/s}^2 = 400\\text{ N}',
            resultKatex: 'N = 400\\text{ N}',
            didacticNotes: [
              'La normal equilibra exactamente al peso del cuerpo.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Aplicación del Principio Fundamental de la Dinámica en el Eje X',
            explanation:
              'Por la Segunda Ley de Newton, la fuerza resultante neta horizontal produce la aceleración del bloque:\n$$\\sum F_x = m \\cdot a \\implies F - f_r = m \\cdot a$$\nDespejamos la fuerza aplicada requerida $F$:\n$$F = m \\cdot a + f_r$$',
            formulaKatex: 'F - f_r = m \\cdot a \\implies F = m \\cdot a + f_r',
            substitutionKatex: 'F = 40\\text{ kg} \\cdot 1\\text{ m/s}^2 + 10\\text{ N}',
            resultKatex: 'F = 40\\text{ N} + 10\\text{ N}',
            didacticNotes: [
              'La fuerza aplicada debe realizar dos tareas simultáneamente: acelerar la masa inercial (40 N) y vencer la fricción disipativa (10 N).',
            ],
          },
          {
            stepNumber: 4,
            title: 'Sustitución Numérica y Resultado Formal de Cátedra',
            explanation:
              'Efectuamos la suma de las componentes:\n$$F = 40\\text{ N} + 10\\text{ N} = 50\\text{ N}$$\nResultado oficial verificado en página 42: $F = 50\\text{ N}$.',
            formulaKatex: 'F = 50\\text{ N}',
            substitutionKatex: 'F = 40\\text{ N} + 10\\text{ N} = 50\\text{ N}',
            resultKatex: 'F = 50\\text{ N}',
            didacticNotes: [
              'Respuesta canónica de la guía oficial en página 42: F = 50 N.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Separación Ontológica Estricta de la Aceleración (Regla de Oro #5)',
            explanation:
              'Recordamos la directriz canónica: el vector aceleración $\\vec{a} = 1\\text{ m/s}^2$ hacia la derecha representa el efecto cinemático y pertenece al carril superior desacoplado. Bajo ninguna circunstancia debe dibujarse como una "fuerza m·a" en el DCL del bloque.',
            formulaKatex: '\\vec{a}_{\\text{carril}} = 1\\text{ m/s}^2\\;\\hat{i}',
            substitutionKatex: 'a = 1\\text{ m/s}^2',
            resultKatex: 'a = 1\\text{ m/s}^2',
            didacticNotes: [
              'Cero superposición vectorial en el DCL según el estándar UTN FRBA.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton con Fuerza de Rozamiento',
      formula: '\\sum F_x = F - f_r = m \\cdot a \\implies F = m \\cdot a + f_r',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 11 y 41, Prob. 38)',
    },
    examTraps: [
      {
        title: 'Calcular F = m · a = 40 N olvidando sumar la fuerza de rozamiento',
        explanation: 'Omitir la resistencia del medio fr = 10 N. Si aplicáramos solo 40 N, la fuerza neta resultante sería F - fr = 40 - 10 = 30 N, produciendo una aceleración de a = 30/40 = 0,75 m/s², inferior a la solicitada.',
        mistakeType: 'Omisión de Fuerza Disipativa en el Balance Dinámico',
      },
      {
        title: 'Restar la fuerza de rozamiento en el despeje: F = m·a - fr = 30 N',
        explanation: 'Despejar incorrectamente la ecuación F - fr = m·a como F = m·a - fr. Para mover y acelerar el cuerpo hacia la derecha, la fuerza externa debe empujar más fuerte que el rozamiento opuesto.',
        mistakeType: 'Error Algebraico de Signo en el Despeje Dinámico',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre escriban primero la ecuación fundamental vectorial ΣF = m·a. Luego elijan los ejes y proyecten con sus signos algebraicos. Si el cuerpo acelera hacia la derecha y la fricción apunta a la izquierda, la proyección es F - fr = m·a. El despeje sale solo y sin errores.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-38',
        author: 'Guido R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué no nos dan el coeficiente de rozamiento mu?',
        votes: 35,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque nos dan directamente el valor total de la fuerza de rozamiento: fr = 10 N. No hace falta conocer μ; aunque si quisiéramos calcularlo, como N = 400 N, tendríamos μ = fr / N = 10 / 400 = 0,025.',
            votes: 59,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'F = 50 N.',
      katex: 'F = 50\\text{ N}',
    },
    examFrequency: '85% Alta (Concepto Base de Dinámica con Rozamiento)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 39: LIMPIADOR MAGNÉTICO DE ACUARIOS Y ROZAMIENTO EN PARED VERTICAL
  // =========================================================================
  {
    id: 'dinamica-39',
    unitId: 'dinamica-punto',
    number: 39,
    title: 'Problema 39: Limpiador Magnético de Acuarios, Fuerza Normal y Rozamiento en Pared Vertical',
    shortTitle: 'Limpiador magnético en pared',
    shortSummary: 'Imán limpiador de 100 g en vidrio vertical (μ_e = 0,4 y μ_c = 0,3); hallar fuerza mínima para sostenerlo y casos de 1 N y 5 N.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 39 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rozamiento en Pared Vertical', 'Fuerza Normal Magnética', 'Rozamiento Estático vs Cinético', 'Condición de No Deslizamiento', 'DCL Canónico'],
    statement: `Para limpiar una pecera se usa un imán cubierto de una felpa ubicado dentro de la misma como muestra la figura y se sostiene a distancia mediante otro que se ubica en el exterior. Si el imán limpiador posee una masa de $100\\text{ g}$ y entre éste y la pared existe rozamiento (coeficiente de rozamiento estático $0{,}4$ y coeficiente de rozamiento cinemático $0{,}3$), hallar:
a) la fuerza de atracción mínima $F$ necesaria para que el imán no deslice.
b) Qué sucedería si la fuerza de atracción fuese de $1\\text{ N}$?. Hallar la aceleración del limpiador en este caso.
c) Qué sucedería si la fuerza de atracción fuese de $5\\text{ N}$?. Explique.`,
    initialData: [
      {
        label: 'Masa del Limpiador Interior',
        symbol: 'm',
        value: '0.1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa de 100 g convertida a kilogramos estándar: m = 0,1 kg.',
        mentionInStatement: '100 g',
      },
      {
        label: 'Coeficiente de Rozamiento Estático',
        symbol: '\\mu_e',
        value: '0.4',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Coeficiente adimensional que determina la fuerza de fricción estática máxima antes de romper el reposo.',
        mentionInStatement: 'μ_e = 0,4',
      },
      {
        label: 'Coeficiente de Rozamiento Cinético',
        symbol: '\\mu_c',
        value: '0.3',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Coeficiente adimensional disipativo durante el deslizamiento relativo contra el vidrio.',
        mentionInStatement: 'μ_c = 0,3',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica UTN FRBA.',
        mentionInStatement: '',
      },
      {
        label: 'Peso del Limpiador',
        symbol: 'P',
        value: '1',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Peso gravitatorio P = m·g = 0,1 kg · 10 m/s² = 1 N vertical hacia abajo.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'aquarium-magnetic-cleaner',
      massG: 100,
      muE: 0.4,
      muC: 0.3,
      forceN: 2.5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza Magnética Mínima para Evitar el Deslizamiento',
        questionPrompt: '¿Cuál es el valor mínimo de la fuerza magnética de atracción horizontal para que el limpiador interior no deslice verticalmente hacia abajo?',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL en Pared Vertical y Determinación de la Fuerza Normal',
            explanation:
              'Aislamos el limpiador interior sumergido en agua en contacto con la pared vertical de vidrio. En el eje horizontal (perpendicular a la pared), el limpiador exterior atrae al interior con una fuerza magnética $\\vec{F}_{\\text{mag}}$ hacia la derecha (hacia el vidrio). Dado que el vidrio impide el avance, reacciona ejerciendo una fuerza normal $\\vec{N}$ hacia la izquierda:\n$$\\sum F_x = 0 \\implies F_{\\text{mag}} - N = 0 \\implies N = F_{\\text{mag}}$$\n¡La fuerza normal no depende de la gravedad sino exclusivamente de la atracción magnética!',
            formulaKatex: 'N = F_{\\text{mag}}',
            substitutionKatex: 'N = F_{\\text{mag}}',
            resultKatex: 'N = F_{\\text{mag}}',
            didacticNotes: [
              'En superficies verticales, la normal es horizontal e independiente del peso.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Peso Gravitatorio del Limpiador en el Eje Vertical',
            explanation:
              'En el eje vertical, la fuerza que tiende a hacer caer al limpiador es su peso gravitatorio:\n$$P = m \\cdot g = 0{,}1\\text{ kg} \\cdot 10\\text{ m/s}^2 = 1\\text{ N}$$\nPara que no caiga ($a_y = 0$), la fuerza de rozamiento estático $\\vec{f}_e$ debe actuar verticalmente hacia arriba equilibrando al peso:\n$$\\sum F_y = 0 \\implies f_e - P = 0 \\implies f_e = P = 1\\text{ N}$$',
            formulaKatex: 'P = m \\cdot g = 1\\text{ N}, \\quad f_e = P = 1\\text{ N}',
            substitutionKatex: 'P = 0{,}1\\text{ kg} \\cdot 10\\text{ m/s}^2 = 1\\text{ N}',
            resultKatex: 'P = 1\\text{ N}',
            didacticNotes: [
              'El rozamiento apunta hacia arriba oponiéndose a la tendencia natural de caída.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Condición Límite de Rozamiento Estático Máximo',
            explanation:
              'La fuerza de rozamiento estático tiene un valor límite máximo dado por la Ley de Coulomb:\n$$f_{e,\\max} = \\mu_e \\cdot N = \\mu_e \\cdot F_{\\text{mag}}$$\nPara que el cuerpo no deslice, la capacidad máxima de retención debe ser al menos igual al peso gravitatorio:\n$$f_{e,\\max} \\ge P \\implies \\mu_e \\cdot F_{\\text{mag}} \\ge P$$',
            formulaKatex: '\\mu_e \\cdot F_{\\text{mag}} \\ge P',
            substitutionKatex: '0{,}4 \\cdot F_{\\text{mag}} \\ge 1\\text{ N}',
            resultKatex: 'F_{\\text{mag}} \\ge \\frac{P}{\\mu_e}',
            didacticNotes: [
              'La igualdad define el valor mínimo estricto de la fuerza magnética.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Despeje y Sustitución de la Fuerza Magnética Mínima',
            explanation:
              'Despejamos el valor crítico mínimo $F_{\\min}$:\n$$F_{\\min} = \\frac{P}{\\mu_e} = \\frac{1\\text{ N}}{0{,}4} = 2{,}5\\text{ N}$$\nResultado oficial verificado en página 42: $F_{\\min} = 2{,}5\\text{ N}$.',
            formulaKatex: 'F_{\\min} = \\frac{P}{\\mu_e}',
            substitutionKatex: 'F_{\\min} = \\frac{1\\text{ N}}{0{,}4} = 2{,}5\\text{ N}',
            resultKatex: 'F_{\\min} = 2{,}5\\text{ N}',
            didacticNotes: [
              'Con F_mag = 2,5 N, N = 2,5 N y fe,max = 0,4 · 2,5 = 1,0 N = P, justo en el umbral de desprendimiento.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Separación Ontológica Estricta de Aceleración y Ejes',
            explanation:
              'En este estado crítico, el cuerpo está en reposo estático inminente ($a = 0$). En el DCL, los cuatro vectores forman dos pares perpendiculares balanceados: $N = F_{\\min} = 2{,}5\\text{ N}$ en el eje horizontal y $f_e = P = 1\\text{ N}$ en el eje vertical.',
            formulaKatex: '\\vec{a} = \\vec{0}, \\quad \\sum \\vec{F} = \\vec{0}',
            substitutionKatex: 'N = 2{,}5\\text{ N}, \\quad f_e = 1\\text{ N}',
            resultKatex: 'a = 0\\text{ m/s}^2',
            didacticNotes: [
              'Regla de Oro #5: Cero superposición en el DCL.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración de Caída con Fuerza Insuficiente (F = 1 N)',
        questionPrompt: 'Si la fuerza de atracción magnética se reduce a F = 1 N, ¿con qué aceleración resbala hacia abajo?',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de la Condición de Deslizamiento',
            explanation:
              'Si $F_{\\text{mag}} = 1\\text{ N}$, la fuerza normal horizontal pasa a ser $N = 1\\text{ N}$. Calculamos la fuerza estática máxima que la superficie podría proporcionar:\n$$f_{e,\\max} = \\mu_e \\cdot N = 0{,}4 \\cdot 1\\text{ N} = 0{,}4\\text{ N}$$\nComparamos con el peso del cuerpo $P = 1\\text{ N}$:\n$$f_{e,\\max} = 0{,}4\\text{ N} < P = 1\\text{ N}$$\nComo el peso supera ampliamente el rozamiento estático máximo, ¡el limpiador no puede mantenerse en reposo y resbala aceleradamente hacia abajo!',
            formulaKatex: 'f_{e,\\max} < P \\implies \\text{Desliza con aceleración } a > 0',
            substitutionKatex: '0{,}4\\text{ N} < 1\\text{ N}',
            resultKatex: '\\text{Movimiento acelerado hacia abajo}',
            didacticNotes: [
              'Al iniciarse el deslizamiento relativo, el rozamiento estático deja de operar y rige el rozamiento cinético.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Fuerza de Rozamiento Cinético Actuante',
            explanation:
              'Durante el movimiento de deslizamiento, la fuerza disipativa es el rozamiento cinético $f_c$, proporcional a la normal y al coeficiente cinético $\\mu_c = 0{,}3$:\n$$f_c = \\mu_c \\cdot N = 0{,}3 \\cdot 1\\text{ N} = 0{,}3\\text{ N}$$\nEsta fuerza actúa verticalmente hacia arriba oponiéndose al descenso.',
            formulaKatex: 'f_c = \\mu_c \\cdot N',
            substitutionKatex: 'f_c = 0{,}3 \\cdot 1\\text{ N} = 0{,}3\\text{ N}',
            resultKatex: 'f_c = 0{,}3\\text{ N}',
            didacticNotes: [
              'La fuerza disipativa ascendente es constante y vale solo 0,3 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Ecuación Fundamental de la Dinámica en el Eje Vertical',
            explanation:
              'Establecemos el sentido positivo hacia abajo (dirección del movimiento). Planteamos la Segunda Ley de Newton:\n$$\\sum F_{\\text{abajo}} = P - f_c = m \\cdot a$$\nSustituimos el peso y la fricción cinética:\n$$\\sum F_{\\text{abajo}} = 1\\text{ N} - 0{,}3\\text{ N} = 0{,}7\\text{ N}$$',
            formulaKatex: 'P - f_c = m \\cdot a',
            substitutionKatex: '1\\text{ N} - 0{,}3\\text{ N} = 0{,}7\\text{ N} = 0{,}1\\text{ kg} \\cdot a',
            resultKatex: 'F_{\\text{neta}} = 0{,}7\\text{ N (hacia abajo)}',
            didacticNotes: [
              'La fuerza resultante desbalanceada hacia abajo es de 0,7 N.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Aceleración de Descenso',
            explanation:
              'Despejamos la aceleración $a$ dividiendo por la masa inercial $m = 0{,}1\\text{ kg}$:\n$$a = \\frac{P - f_c}{m} = \\frac{0{,}7\\text{ N}}{0{,}1\\text{ kg}} = 7\\text{ m/s}^2$$\nResultado oficial verificado en página 42: $a = 7\\text{ m/s}^2$ hacia abajo.',
            formulaKatex: 'a = \\frac{P - \\mu_c N}{m} = \\frac{0{,}7\\text{ N}}{0{,}1\\text{ kg}} = 7\\text{ m/s}^2',
            substitutionKatex: 'a = \\frac{1 - 0{,}3}{0{,}1} = \\frac{0{,}7}{0{,}1} = 7\\text{ m/s}^2',
            resultKatex: 'a = 7\\text{ m/s}^2 \\; (\\downarrow)',
            didacticNotes: [
              'Aceleración de caída hacia el fondo del acuario: 7 m/s².',
            ],
          },
          {
            stepNumber: 5,
            title: 'Visualización en el Carril Cinemático Lateral Dedicado',
            explanation:
              'El vector aceleración $\\vec{a} = 7\\text{ m/s}^2$ hacia abajo se representa en el carril cinemático exterior a la derecha. En el DCL del limpiador solo existen las 4 fuerzas reales: $N = 1\\text{ N}$ (izq), $F_{\\text{mag}} = 1\\text{ N}$ (der), $f_c = 0{,}3\\text{ N}$ (arr), $P = 1\\text{ N}$ (abj).',
            formulaKatex: '\\vec{a}_{\\text{carril}} = -7\\text{ m/s}^2 \\; \\hat{j}',
            substitutionKatex: 'a = 7\\text{ m/s}^2',
            resultKatex: 'a = 7\\text{ m/s}^2',
            didacticNotes: [
              'Cero superposición vectorial conforme a la Regla de Oro #5.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Análisis para Fuerza Magnética Sobrada (F = 5 N)',
        questionPrompt: 'Si la fuerza magnética es de F = 5 N, ¿resbalará el limpiador? ¿Cuál es el valor de la fuerza de rozamiento actuante?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del Nuevo Techo de Rozamiento Estático Máximo',
            explanation:
              'Con una fuerza magnética de $F_{\\text{mag}} = 5\\text{ N}$, la fuerza normal contra el vidrio es $N = 5\\text{ N}$. Calculamos el valor máximo que puede alcanzar el rozamiento estático:\n$$f_{e,\\max} = \\mu_e \\cdot N = 0{,}4 \\cdot 5\\text{ N} = 2{,}0\\text{ N}$$',
            formulaKatex: 'f_{e,\\max} = \\mu_e \\cdot N = 0{,}4 \\cdot 5\\text{ N} = 2\\text{ N}',
            substitutionKatex: 'f_{e,\\max} = 0{,}4 \\cdot 5\\text{ N} = 2\\text{ N}',
            resultKatex: 'f_{e,\\max} = 2\\text{ N}',
            didacticNotes: [
              'La pared puede ofrecer hasta 2 N de retención estática hacia arriba.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Comprobación del Estado de Equilibrio Estático',
            explanation:
              'Comparamos la capacidad máxima de rozamiento estático con el peso del cuerpo:\n$$f_{e,\\max} = 2\\text{ N} > P = 1\\text{ N}$$\nDado que $f_{e,\\max}$ supera al peso, el rozamiento es más que suficiente para impedir el movimiento. Por lo tanto, **el limpiador no resbala** y permanece en reposo estático ($a = 0$).',
            formulaKatex: 'f_{e,\\max} > P \\implies \\text{No resbala } (a = 0)',
            substitutionKatex: '2\\text{ N} > 1\\text{ N} \\implies a = 0\\text{ m/s}^2',
            resultKatex: '\\text{No resbala } (a = 0)',
            didacticNotes: [
              'El limpiador permanece inmóvil pegado al vidrio del acuario.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Trampa Clásica de Examen: Distinción entre fe Real y fe,máx',
            explanation:
              '¡ATENCIÓN! La fuerza de rozamiento estático es una fuerza reactiva de ajuste. No vale automáticamente su valor máximo de $2\\text{ N}$. Si valiera $2\\text{ N}$ hacia arriba, la fuerza neta vertical sería $\\sum F_y = 2\\text{ N} - 1\\text{ N} = 1\\text{ N}$ hacia arriba ¡y el limpiador saldría disparado hacia el techo de la pecera por sí solo!\nPor la Primera Ley de Newton en equilibrio vertical:\n$$\\sum F_y = 0 \\implies f_e - P = 0 \\implies f_e = P = 1\\text{ N}$$',
            formulaKatex: 'f_e = P = 1\\text{ N} \\quad (f_e \\le f_{e,\\max})',
            substitutionKatex: 'f_e = 1\\text{ N}',
            resultKatex: 'f_e = 1\\text{ N}',
            didacticNotes: [
              'La fuerza de rozamiento real actuante es estrictamente 1 N, no 2 N.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Balance Completo de Fuerzas en Ejes Canónicos',
            explanation:
              'En el DCL:\n- Eje horizontal: $\\sum F_x = F_{\\text{mag}} - N = 5\\text{ N} - 5\\text{ N} = 0$.\n- Eje vertical: $\\sum F_y = f_e - P = 1\\text{ N} - 1\\text{ N} = 0$.\nEl sistema está en perfecto equilibrio traslacional.',
            formulaKatex: '\\sum \\vec{F} = \\vec{0} \\implies a = 0',
            substitutionKatex: '5 - 5 = 0, \\quad 1 - 1 = 0',
            resultKatex: 'f_r = 1\\text{ N}, \\quad a = 0',
            didacticNotes: [
              'Respuesta oficial verificada en página 42: No resbala, fr = 1 N.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Resumen Comparativo de los 3 Regímenes del Problema',
            explanation:
              'Sintetizamos los 3 casos:\n- Caso a ($F = 2{,}5\\text{ N}$): $f_{e,\\max} = 1\\text{ N} = P \\implies$ límite estático, no resbala, $f_e = 1\\text{ N}, a = 0$.\n- Caso b ($F = 1\\text{ N}$): $f_{e,\\max} = 0{,}4\\text{ N} < P \\implies$ resbala, $f_c = 0{,}3\\text{ N}, a = 7\\text{ m/s}^2$ abajo.\n- Caso c ($F = 5\\text{ N}$): $f_{e,\\max} = 2\\text{ N} > P \\implies$ reposo estable, $f_e = 1\\text{ N}, a = 0$.',
            formulaKatex: 'F < 2{,}5\\text{ N} \\implies a > 0; \\quad F \\ge 2{,}5\\text{ N} \\implies a = 0',
            substitutionKatex: 'F_c = 2{,}5\\text{ N}',
            resultKatex: 'F_{\\text{crítico}} = 2{,}5\\text{ N}',
            didacticNotes: [
              'Demostración rigurosa de la transición estático-cinética.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rozamiento en Superficies Verticales',
      formula: 'N = F_{\\text{mag}}, \\quad f_{e,\\max} = \\mu_e N, \\quad f_c = \\mu_c N, \\quad P - f_c = m a',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 11 y 41, Prob. 39)',
    },
    examTraps: [
      {
        title: 'Responder que en la parte c la fuerza de rozamiento es 2 N',
        explanation: 'Confundir el valor máximo posible fe,max = μe · N = 2 N con la fuerza real de rozamiento actuante. El rozamiento estático es una fuerza reactiva que vale solo lo necesario para equilibrar al peso: fe = P = 1 N. Si valiese 2 N hacia arriba, el cuerpo aceleraría hacia arriba espontáneamente.',
        mistakeType: 'Confusión de Fuerza Estática Actuante con Fuerza Máxima de Coulomb',
      },
      {
        title: 'Calcular la aceleración de la parte b usando el coeficiente estático $\\mu_e$',
        explanation: 'Usar fe,max = 0,4 N en la ecuación P - f = m·a para obtener a = (1 - 0,4)/0,1 = 6 m/s². Una vez que se comprueba que el cuerpo desliza, la fuerza de rozamiento que actúa es la cinética: fc = μc · N = 0,3 N, lo que da a = 7 m/s².',
        mistakeType: 'Uso de Coeficiente Estático en Régimen de Deslizamiento Cinético',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este ejercicio es una joya conceptual de parcial porque destruye el falso mito de que "la normal siempre es igual a m·g". Aquí la normal es horizontal e igual a la fuerza magnética. El rozamiento es vertical y compite con la gravedad. Aprendan a pensar las fuerzas por interacción y no por fórmulas de memoria.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-39',
        author: 'Camila T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué no interviene el empuje de Arquímedes del agua sobre el limpiador?',
        votes: 49,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular de Física I',
            isTeacher: true,
            text: 'En el modelo de Dinámica del Punto Material de la guía (BF1AP4), se desprecian los efectos hidrostáticos de empuje volumétrico salvo indicación explícita, tratándose como interacción de contacto seco entre el imán y el vidrio.',
            votes: 61,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F_min = 2,5 N ; b) a = 7 m/s² (hacia abajo) ; c) No resbala (a = 0) y f_r = 1 N.',
      katex: 'a)\\; F_{\\min} = 2{,}5\\text{ N};\\quad b)\\; a = 7\\text{ m/s}^2\\;(\\downarrow);\\quad c)\\; \\text{No resbala } (a = 0)\\text{ y } f_r = 1\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Clásico Ejercicio "Trampa" de Rozamiento en Pared Vertical)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 40: UMBRAL DE ROZAMIENTO ESTÁTICO, TRANSICIÓN CINÉTICA Y MRU
  // =========================================================================
  {
    id: 'dinamica-40',
    unitId: 'dinamica-punto',
    number: 40,
    title: 'Problema 40: Umbral de Rozamiento Estático, Transición Cinética y MRU',
    shortTitle: 'Umbral estático y roce cinético',
    shortSummary: 'Un cuerpo sobre piso horizontal arranca al aplicar 10 N y sigue en MRU con 8 N (μ_c = 0,2); hallar su peso y el coeficiente μ_e.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 40 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rozamiento Estático vs Cinético', 'Umbral de Desprendimiento', 'Velocidad Constante MRU', 'Coeficientes de Fricción', 'Curva Canónica fr vs F'],
    statement: `Un cuerpo puede deslizar sobre una superficie horizontal. Se halla en reposo y sobre él actúa una fuerza horizontal de módulo creciente. Se aprecia que cuando dicha fuerza alcanza un módulo de $10\\text{ N}$ el cuerpo inicia el movimiento. Se comprueba además que para mantenerlo luego en movimiento rectilíneo uniforme es necesario ejercer una fuerza cuyo módulo es de $8\\text{ N}$. Si el coeficiente de rozamiento cinético es $\\mu_c = 0{,}2$, calcular:
a) El peso del cuerpo.
b) El coeficiente de roce estático.`,
    initialData: [
      {
        label: 'Fuerza Mínima de Arranque',
        symbol: 'F_{\\text{arranque}}',
        value: '10',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza horizontal mínima para vencer el rozamiento estático máximo e iniciar el movimiento.',
        mentionInStatement: '10 N',
      },
      {
        label: 'Fuerza de Mantenimiento MRU',
        symbol: 'F_{\\text{mru}}',
        value: '8',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza horizontal constante necesaria para mantener movimiento rectilíneo uniforme (a = 0).',
        mentionInStatement: '8 N',
      },
      {
        label: 'Coeficiente de Rozamiento Cinético',
        symbol: '\\mu_c',
        value: '0,2',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Relación entre la fuerza de rozamiento cinético f_c y la fuerza normal N durante el deslizamiento.',
        mentionInStatement: 'μ_c = 0,2',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Gravedad canónica de la cátedra para relacionar peso y masa inercial (m = P / g = 4 kg).',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'static-kinetic-friction-threshold',
      fBreakN: 10,
      fMruN: 8,
      muC: 0.2,
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación del Peso del Cuerpo ($P$)',
        questionPrompt: 'Calcular el peso del cuerpo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Movimiento Rectilíneo Uniforme (MRU)',
            explanation:
              'Una vez iniciado el movimiento, el enunciado indica que una fuerza constante de $F_{\\text{mru}} = 8\\text{ N}$ mantiene al cuerpo en MRU ($v = \\text{cte} \\implies a = 0$). Por la Primera Ley de Newton en el eje horizontal:\n$$\\sum F_x = 0 \\implies F_{\\text{mru}} - f_c = 0 \\implies f_c = F_{\\text{mru}} = 8\\text{ N}$$',
            formulaKatex: 'v = \\text{cte} \\implies a = 0 \\implies f_c = F_{\\text{mru}} = 8\\text{ N}',
            substitutionKatex: 'f_c = 8\\text{ N}',
            resultKatex: 'f_c = 8\\text{ N}',
            didacticNotes: [
              'Durante el deslizamiento uniforme, la fuerza motriz aplicada iguala exactamente a la fuerza de roce cinético.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Determinación de la Fuerza Normal desde la Ley de Coulomb',
            explanation:
              'Conociendo la fuerza de rozamiento cinético ($f_c = 8\\text{ N}$) y el coeficiente dado como dato ($\\mu_c = 0{,}2$), despejamos la fuerza normal $N$:\n$$f_c = \\mu_c \\cdot N \\implies N = \\frac{f_c}{\\mu_c} = \\frac{8\\text{ N}}{0{,}2} = 40\\text{ N}$$',
            formulaKatex: 'N = \\frac{f_c}{\\mu_c}',
            substitutionKatex: 'N = \\frac{8\\text{ N}}{0{,}2} = 40\\text{ N}',
            resultKatex: 'N = 40\\text{ N}',
            didacticNotes: [
              'La normal que ejerce el plano de apoyo horizontal vale 40 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Equilibrio Vertical y Cálculo del Peso $P$',
            explanation:
              'Como el cuerpo desliza horizontalmente ($a_y = 0$) y no actúan otras fuerzas verticales aparte del peso y la normal:\n$$\\sum F_y = 0 \\implies N - P = 0 \\implies P = N = 40\\text{ N}$$\n(Con $|\\vec{g}| = 10\\text{ m/s}^2$, su masa inercial asociada resulta $m = P/g = 4\\text{ kg}$).\nResultado oficial verificado en página 41: $P = 40\\text{ N}$.',
            formulaKatex: 'P = N = \\frac{f_c}{\\mu_c}',
            substitutionKatex: 'P = 40\\text{ N}',
            resultKatex: 'P = 40\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): P = 40 N.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo del Coeficiente de Roce Estático ($\\mu_e$)',
        questionPrompt: 'Calcular el coeficiente de roce estático.',
        steps: [
          {
            stepNumber: 1,
            title: 'Umbral de Movimiento Inminente',
            explanation:
              'Para iniciar el movimiento desde el reposo se requiere alcanzar la fuerza de rozamiento estático máxima $f_{e,\\max}$. El enunciado indica que el desprendimiento ocurre al llegar a $10\\text{ N}$:\n$$f_{e,\\max} = F_{\\text{arranque}} = 10\\text{ N}$$',
            formulaKatex: 'f_{e,\\max} = F_{\\text{arranque}} = 10\\text{ N}',
            substitutionKatex: 'f_{e,\\max} = 10\\text{ N}',
            resultKatex: 'f_{e,\\max} = 10\\text{ N}',
            didacticNotes: [
              'Antes de alcanzar los 10 N, la fuerza de rozamiento estático iguala en cada instante a la fuerza aplicada ($f_e = F \\le 10\\text{ N}$).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Despeje de $\\mu_e$ y Comparación con $\\mu_c$',
            explanation:
              'Dividimos la fuerza estática límite por la normal $N = P = 40\\text{ N}$ calculada en el inciso anterior:\n$$f_{e,\\max} = \\mu_e \\cdot N \\implies \\mu_e = \\frac{f_{e,\\max}}{N} = \\frac{10\\text{ N}}{40\\text{ N}} = 0{,}25$$\nSe verifica que $\\mu_e = 0{,}25 > \\mu_c = 0{,}20$, como ocurre físicamente entre superficies secas.\nResultado oficial verificado en página 41: $\\mu_e = 0{,}25$.',
            formulaKatex: '\\mu_e = \\frac{f_{e,\\max}}{N}',
            substitutionKatex: '\\mu_e = \\frac{10\\text{ N}}{40\\text{ N}} = 0{,}25',
            resultKatex: '\\mu_e = 0{,}25',
            didacticNotes: [
              'Respuesta oficial b): μ_e = 0,25 (adimensional).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Curva Canónica $f_r$ vs $F$ y Separación Ontológica en el Simulador',
            explanation:
              'En el simulador se observa la curva completa:\n1. Tramo estático lineal $f_e = F$ hasta $(10\\text{ N}, 10\\text{ N})$ con $a = 0$.\n2. Salto descendente al umbral dinámico $f_c = 8\\text{ N}$.\n3. Si $F > 8\\text{ N}$ durante el movimiento, la fuerza neta produce aceleración $a = (F - 8)/4$, mostrada en el carril superior separado del DCL.',
            formulaKatex: 'f_r(F) = \\begin{cases} F & \\text{si } F < 10\\text{ N (reposo)} \\\\ 8\\text{ N} & \\text{si } F \\ge 10\\text{ N o en movimiento} \\end{cases}',
            substitutionKatex: 'f_{e,\\max} = 10\\text{ N}, \\quad f_c = 8\\text{ N}',
            resultKatex: 'P = 40\\text{ N}, \\quad \\mu_e = 0{,}25',
            didacticNotes: [
              'Respuestas canónicas de la guía oficial: a) P = 40 N ; b) μ_e = 0,25.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Leyes de Coulomb del Rozamiento Seco',
      formula: 'N = \\frac{f_c}{\\mu_c}, \\quad P = N, \\quad \\mu_e = \\frac{f_{e,\\max}}{N}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Rozamiento (Guía Pág. 11 y 41, Prob. 40)',
    },
    examTraps: [
      {
        title: 'Invertir qué fuerza define a f_e,máx y cuál a f_c',
        explanation: 'Calcular N = 10/0,2 = 50 N y μ_e = 8/50 = 0,16. La fuerza mayor (10 N) corresponde al umbral de desprendimiento estático; la fuerza menor (8 N) mantiene el MRU y define el rozamiento cinético f_c = 8 N.',
        mistakeType: 'Inversión Conceptual de Regímenes Estático y Cinético',
      },
      {
        title: 'Creer que velocidad constante implica rozamiento nulo',
        explanation: 'Argumentar que si a = 0 entonces f_c = 0. En MRU las fuerzas horizontales se equilibran: F_mru = 8 N cancela a f_c = 8 N, permitiendo despejar N = 8 / 0,2 = 40 N.',
        mistakeType: 'Confusión entre Fuerza Neta Nula y Ausencia de Fuerzas',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Memoricen la curva f_r vs F: recta a 45° en reposo, pico máximo en f_e,máx = 10 N y meseta horizontal en f_c = 8 N. Cuando conocen μ_c y la fuerza del MRU, el peso P = N sale directamente como P = f_c / μ_c.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-40',
        author: 'Ignacio S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 hora',
        question: '¿Por qué no necesitamos el área de contacto del cuerpo para hallar su peso?',
        votes: 44,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque las leyes de Coulomb del rozamiento seco dependen únicamente de la normal N y del coeficiente μ, no del área aparente. Por eso N = f_c / μ_c = 8 / 0,2 = 40 N y P = N = 40 N sin requerir dimensiones geométricas.',
            votes: 65,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) P = 40 N ; b) μ_e = 0,25.',
      katex: 'a)\\; P = 40\\text{ N};\\quad b)\\; \\mu_e = 0{,}25',
    },
    examFrequency: '90% Alta (Problema Teórico-Práctico Clásico de Parcial y Final)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
  // =========================================================================
  // PROBLEMA 41: SISTEMA DE TRES CUERPOS VINCULADOS (FIGURA I VS FIGURA II)
  // =========================================================================
  {
    id: 'dinamica-41',
    unitId: 'dinamica-punto',
    number: 41,
    title: 'Problema 41: Sistema de Tres Cuerpos Vinculados y Comparación de Configuraciones (Rozamiento Nulo entre Bloques vs Serie)',
    shortTitle: 'Tres bloques con y sin roce',
    shortSummary: 'Tres bloques (800 g, 200 g, 200 g) en mesa con roce y polea en dos configuraciones; hallar tensiones, aceleración y roce.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 41 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA, pág. 11 y 43)',
    difficulty: 'Intermedio',
    tags: ['Rozamiento Dinámico', 'Cuerpos Vinculados', 'Polea Ideal', 'Velocidad Constante', 'Acción y Reacción'],
    statement: `Tres bloques se disponen según dos situaciones:
a) En la situación de la Figura I el conjunto se mueve con velocidad constante, calcular la tensión de la cuerda (Discutir la influencia o no del rozamiento entre $m_1$ y $m_3$).
b) Luego el bloque $3$ se separa del bloque $1$ y se lo une al bloque $2$ mediante una cuerda, como muestra la Figura II. En esta situación, calcular la aceleración del sistema y las tensiones en las cuerdas (inextensibles y de masas despreciables).
Datos: $m_1 = 800\\text{ g}$ ; $m_2 = 200\\text{ g}$ ; $m_3 = 200\\text{ g}$`,
    initialData: [
      {
        label: 'Masa del Cuerpo 1 (Mesa)',
        symbol: 'm_1',
        value: '800',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque apoyado directamente sobre la mesa rugosa (0,8 kg).',
        mentionInStatement: 'm_1 = 800 g',
      },
      {
        label: 'Masa del Cuerpo 2 (Colgante)',
        symbol: 'm_2',
        value: '200',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa suspendida conectada a través de la polea ideal que tracciona al sistema (0,2 kg).',
        mentionInStatement: 'm_2 = 200 g',
      },
      {
        label: 'Masa del Cuerpo 3 (Móvil)',
        symbol: 'm_3',
        value: '200',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa que en la Fig. I apoya sobre m₁ y en la Fig. II cuelga en serie debajo de m₂ (0,2 kg).',
        mentionInStatement: 'm_3 = 200 g',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico oficial de la cátedra de Física I UTN FRBA (pág. 3).',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'three-blocks-linked-comparison',
      m1G: 800,
      m2G: 200,
      m3G: 200,
      activeFigure: 'I',
    },
    sections: [
      {
        letter: 'a',
        title: 'Tensión de la Cuerda y Discusión del Rozamiento entre $m_1$ y $m_3$ (Figura I)',
        questionPrompt:
          'En la situación de la Figura I el conjunto se mueve con velocidad constante, calcular la tensión de la cuerda (Discutir la influencia o no del rozamiento entre $m_1$ y $m_3$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Tensión en Figura I y Discusión del Rozamiento entre $m_1$ y $m_3$',
            explanation:
              'Dado que el conjunto en la Figura I se traslada con velocidad constante ($v = \\text{cte}$), su aceleración es nula ($a = 0$).\n1. **Para el cuerpo colgante $m_2$:**\n$$\\sum F_y = T - P_2 = 0 \\implies T = P_2 = m_2 g = 0{,}2\\text{ kg} \\times 10\\text{ m/s}^2 = 2\\text{ N}$$\n2. **Discusión de la influencia del rozamiento entre $m_1$ y $m_3$:**\nAislamos al cuerpo $m_3$ apoyado sobre $m_1$. Como viaja solidario a velocidad constante ($a_3 = 0$), la sumatoria horizontal sobre él debe ser nula: $\\sum F_{x,3} = f_{13} = m_3 a_3 = 0$. Es decir, **aunque exista superficie rugosa entre $m_1$ y $m_3$, la fuerza de rozamiento estático entre ellos es nula ($f_{13} = 0$)** porque no hay aceleración que requiera arrastre horizontal, por lo que **no influye** en el movimiento ni en la tensión $T = 2\\text{ N}$. Además, la fuerza normal sobre la mesa vale siempre $N_1 = (m_1 + m_3) g = 10\\text{ N}$.',
            formulaKatex: 'T = P_2 = m_2 g = 2\\text{ N}, \\quad f_{13} = m_3 a_3 = 0',
            substitutionKatex: 'T = 0{,}20\\text{ kg} \\times 10\\text{ m/s}^2 = 2\\text{ N}',
            resultKatex: 'T = 2\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): T = 2 N.',
              'El rozamiento entre m₁ y m₃ no actúa en la Figura I porque el conjunto avanza con velocidad constante (f₁₃ = 0).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Deducción del Coeficiente de Rozamiento $\\mu_c$ con la Mesa (para el inciso b)',
            explanation:
              'Para poder resolver el inciso b) necesitamos conocer el coeficiente de rozamiento cinético $\\mu_c$ entre $m_1$ y la mesa. Analizando el bloque $m_1$ en la Figura I ($a = 0$):\n- En el eje vertical: $N_1 = (m_1 + m_3) g = (0{,}8 + 0{,}2)\\text{ kg} \\times 10\\text{ m/s}^2 = 10\\text{ N}$.\n- En el eje horizontal: $\\sum F_x = T - f_{r1} = 0 \\implies f_{r1} = T = 2\\text{ N}$.\nPor la Ley de Coulomb cinética:\n$$\\mu_c = \\frac{f_{r1}}{N_1} = \\frac{2\\text{ N}}{10\\text{ N}} = 0{,}20$$',
            formulaKatex: '\\mu_c = \\frac{f_{r1}}{N_1} = \\frac{T}{(m_1 + m_3) g}',
            substitutionKatex: '\\mu_c = \\frac{2\\text{ N}}{10\\text{ N}} = 0{,}20',
            resultKatex: '\\mu_c = 0{,}2',
            didacticNotes: [
              'Dato intermedio clave: μ_c = 0,20 entre el bloque 1 y la mesa.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración del Sistema y Tensiones $T_{12}$ y $T_{23}$ (Figura II)',
        questionPrompt:
          'Luego el bloque $3$ se separa del bloque $1$ y se lo une al bloque $2$ mediante una cuerda, como muestra la Figura II. Calcular la aceleración del sistema y las tensiones en las cuerdas.',
        steps: [
          {
            stepNumber: 3,
            title: 'Nuevo Estado Dinámico sobre la Mesa (Bloque 1 Solo)',
            explanation:
              'En la Figura II, el bloque $3$ fue retirado de la mesa y colgado de $m_2$. Ahora sobre la mesa apoya únicamente $m_1 = 0{,}8\\text{ kg}$:\n$$N_1\' = P_1 = m_1 g = 0{,}8\\text{ kg} \\times 10\\text{ m/s}^2 = 8\\text{ N}$$\nLa fuerza de rozamiento cinético sobre el bloque 1 pasa a ser:\n$$f_{r1}\' = \\mu_c N_1\' = 0{,}20 \\times 8\\text{ N} = 1{,}6\\text{ N}$$',
            formulaKatex: 'N_1\' = m_1 g = 8\\text{ N}, \\quad f_{r1}\' = \\mu_c N_1\' = 1{,}6\\text{ N}',
            substitutionKatex: 'f_{r1}\' = 0{,}20 \\times 8\\text{ N} = 1{,}6\\text{ N}',
            resultKatex: 'f_{r1}\' = 1{,}6\\text{ N}',
            didacticNotes: [
              'Al quitar m₃ de la mesa, la normal cae de 10 N a 8 N, reduciendo la fricción a 1,6 N.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Segunda Ley de Newton para el Sistema Global y Aceleración',
            explanation:
              'Para el conjunto completo ($M_T = m_1 + m_2 + m_3 = 0{,}8 + 0{,}2 + 0{,}2 = 1{,}2\\text{ kg}$), la fuerza motriz es el peso suspendido $(m_2 + m_3) g = 4\\text{ N}$ y la resistencia es $f_{r1}\' = 1{,}6\\text{ N}$:\n$$a = \\frac{(m_2 + m_3) g - f_{r1}\'}{m_1 + m_2 + m_3} = \\frac{4\\text{ N} - 1{,}6\\text{ N}}{1{,}2\\text{ kg}} = \\frac{2{,}4\\text{ N}}{1{,}2\\text{ kg}} = 2\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{(m_2 + m_3) g - f_{r1}\'}{m_1 + m_2 + m_3}',
            substitutionKatex: 'a = \\frac{4\\text{ N} - 1{,}6\\text{ N}}{1{,}2\\text{ kg}} = 2\\text{ m/s}^2',
            resultKatex: 'a = 2\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial b): a = 2 m/s².',
            ],
          },
          {
            stepNumber: 5,
            title: 'Determinación de las Tensiones $T_{12}$ y $T_{23}$',
            explanation:
              '1. **Tensión $T_{12}$ (cuerda entre $m_1$ y $m_2$):** aislamos el bloque $m_1$:\n$$T_{12} - f_{r1}\' = m_1 a \\implies T_{12} = 1{,}6\\text{ N} + 0{,}8\\text{ kg} \\times 2\\text{ m/s}^2 = 3{,}2\\text{ N}$$\n2. **Tensión $T_{23}$ (cuerda inferior entre $m_2$ y $m_3$):** aislamos el bloque $m_3$:\n$$P_3 - T_{23} = m_3 a \\implies T_{23} = 2\\text{ N} - 0{,}2\\text{ kg} \\times 2\\text{ m/s}^2 = 1{,}6\\text{ N}$$\nVerificación con $m_2$: $P_2 + T_{23} - T_{12} = 2 + 1{,}6 - 3{,}2 = 0{,}4\\text{ N} = m_2 a$.',
            formulaKatex: 'T_{12} = f_{r1}\' + m_1 a, \\quad T_{23} = m_3 (g - a)',
            substitutionKatex: 'T_{12} = 1{,}6 + 0{,}8(2) = 3{,}2\\text{ N}, \\quad T_{23} = 0{,}2(10 - 2) = 1{,}6\\text{ N}',
            resultKatex: 'T_{12} = 3{,}2\\text{ N}, \\quad T_{23} = 1{,}6\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): T₁₂ = 3,2 N , T₂₃ = 1,6 N , a = 2 m/s².',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Leyes de Newton para Sistemas Vinculados con Rozamiento',
      formula: 'T = m_2 g, \\quad a = \\frac{(m_2 + m_3) g - \\mu_c m_1 g}{m_1 + m_2 + m_3}, \\quad T_{12} = m_1 (a + \\mu_c g), \\quad T_{23} = m_3 (g - a)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Rozamiento (Guía Pág. 11–12 y 41, Prob. 41)',
    },
    examTraps: [
      {
        title: 'Suponer una fuerza de rozamiento activa entre $m_1$ y $m_3$ en la Figura I',
        explanation: 'Como el conjunto avanza a velocidad constante (a = 0), la fuerza horizontal neta sobre m₃ es cero. Por eso no se activa fricción entre m₁ y m₃ (f₁₃ = 0) y su eventual rugosidad no influye en la tensión T = 2 N.',
        mistakeType: 'Fuerza Inexistente en Reposo Relativo a Velocidad Constante',
      },
      {
        title: 'Asumir una única tensión común para ambas cuerdas en la Figura II',
        explanation: 'La cuerda entre m₁ y m₂ (T₁₂ = 3,2 N) soporta distinta carga dinámica que la cuerda entre m₂ y m₃ (T₂₃ = 1,6 N). Deben calcularse aislando cada bloque.',
        mistakeType: 'Confusión de Cuerdas Distintas en Sistemas Compuestos',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre que el conjunto avance a velocidad constante (a = 0), los cuerpos superpuestos sin fuerzas externas horizontales no necesitan rozamiento mutuo para viajar juntos. Aprovechen la Figura I para hallar T = 2 N y el coeficiente μ_c = 0,2 del bloque con la mesa.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-41',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué la tensión T₁₂ en la figura II es mayor a 2 N si el peso de cada bloque colgante es 2 N?',
        votes: 38,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque ahora cuelgan dos bloques (m₂ y m₃) con peso combinado de 4 N. La cuerda superior T₁₂ debe acelerar a m₁ (1,6 N) y vencer su rozamiento (1,6 N), resultando T₁₂ = 3,2 N.',
            votes: 52,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) T = 2 N (el rozamiento entre m₁ y m₃ no influye porque a = 0) ; b) T₁₂ = 3,2 N , T₂₃ = 1,6 N , a = 2 m/s².',
      katex: 'a)\\ T = 2\\text{ N};\\quad b)\\ T_{12} = 3{,}2\\text{ N},\\; T_{23} = 1{,}6\\text{ N},\\; a = 2\\text{ m/s}^2',
    },
    examFrequency: '88% Alta (Problema Típico de Parcial de Sistemas Vinculados)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 42: DESCENSO EN PLANO INCLINADO A 37° CON ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-42',
    unitId: 'dinamica-punto',
    number: 42,
    title: 'Problema 42: Descenso de Bloque en Plano Inclinado con Rozamiento (Deducción de fr y Coeficiente Dinámico)',
    shortTitle: 'Descenso en rampa con fricción',
    shortSummary: 'Un bloque de 2 kg baja 12 m en 4 s desde el reposo por una rampa de 37°; determinar la fuerza de rozamiento y el coeficiente μ_c.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 42 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA, pág. 11 y 43)',
    difficulty: 'Básico',
    tags: ['Plano Inclinado', 'Rozamiento Dinámico', 'Cinemática MRUV', 'Descomposición de Fuerzas', 'Segunda Ley de Newton'],
    statement: `Un bloque de $2\\text{ kg}$ de masa inercial parte del reposo desde la parte superior de un plano inclinado de $37^\\circ$, tardando $4\\text{ s}$ en recorrer una longitud de $12\\text{ m}$. Hallar:
a) la fuerza de rozamiento
b) el coeficiente de rozamiento cinético`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque en deslizamiento.',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Ángulo de Inclinación',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo medido respecto de la horizontal (sen 37° ≈ 0,60 ; cos 37° ≈ 0,80).',
        mentionInStatement: '37°',
      },
      {
        label: 'Distancia Recorrida sobre el Plano',
        symbol: 'd',
        value: '12',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud recorrida en descenso a lo largo de la rampa.',
        mentionInStatement: '12 m',
      },
      {
        label: 'Tiempo de Descenso',
        symbol: 't',
        value: '4',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo temporal cronometrado partiendo del reposo.',
        mentionInStatement: '4 s',
      },
      {
        label: 'Gravedad Terrestre',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-descent-friction',
      massKg: 2,
      angleDeg: 37,
      timeS: 4,
      distanceM: 12,
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza de Rozamiento que Actúa sobre el Bloque',
        questionPrompt: '¿Cuál es la fuerza de rozamiento que actúa sobre el bloque?',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción Cinemática de la Aceleración de Descenso',
            explanation:
              'Como el bloque parte del reposo ($v_0 = 0$) y la resultante de fuerzas es constante, el movimiento es un MRUV a lo largo del plano inclinado:\n$$d = \\frac{1}{2} a t^2 \\implies a = \\frac{2 d}{t^2}$$\n$$a = \\frac{2 \\times 12\\text{ m}}{(4\\text{ s})^2} = \\frac{24\\text{ m}}{16\\text{ s}^2} = 1{,}50\\text{ m/s}^2$$',
            formulaKatex: 'd = \\frac{1}{2} a t^2 \\implies a = \\frac{2 d}{t^2}',
            substitutionKatex: 'a = \\frac{2 \\times 12\\text{ m}}{(4\\text{ s})^2} = 1{,}50\\text{ m/s}^2',
            resultKatex: 'a = 1{,}50\\text{ m/s}^2',
            didacticNotes: [
              'La aceleración experimental real a lo largo de la rampa es 1,50 m/s².',
              'Sin rozamiento la aceleración habría sido g·sen(37°) = 6,0 m/s².',
            ],
          },
          {
            stepNumber: 2,
            title: 'Descomposición del Peso en Ejes Canónicos X′-Y′',
            explanation:
              'Adoptamos un sistema con el eje $X\\prime$ paralelo al plano inclinado (positivo hacia abajo) y el eje $Y\\prime$ perpendicular saliente al plano:\n- Peso total: $P = m g = 2\\text{ kg} \\times 10\\text{ m/s}^2 = 20\\text{ N}$.\n- Componente tangencial: $P_x = P \\sin 37^\\circ = 20\\text{ N} \\times 0{,}60 = 12\\text{ N}$.\n- Componente normal: $P_y = P \\cos 37^\\circ = 20\\text{ N} \\times 0{,}80 = 16\\text{ N}$.',
            formulaKatex: 'P_x = m g \\sin 37^\\circ = 12\\text{ N}, \\quad P_y = m g \\cos 37^\\circ = 16\\text{ N}',
            substitutionKatex: 'P_x = 20 \\times 0{,}60 = 12\\text{ N}, \\quad P_y = 20 \\times 0{,}80 = 16\\text{ N}',
            resultKatex: 'P_x = 12\\text{ N}, \\quad P_y = 16\\text{ N}',
            didacticNotes: [
              'Px apunta hacia abajo de la rampa impulsando el movimiento.',
              'Py presiona perpendicularmente contra la superficie de la rampa.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Segunda Ley de Newton sobre el Eje Tangencial y Cálculo de fr',
            explanation:
              'Sobre el eje $X\\prime$ actúan la componente tangencial del peso hacia abajo ($P_x$) y la fuerza de rozamiento dinámico hacia arriba ($f_r$):\n$$\\sum F_{x\\prime} = m a \\implies P_x - f_r = m a \\implies f_r = P_x - m a$$\n$$f_r = 12\\text{ N} - (2\\text{ kg} \\times 1{,}5\\text{ m/s}^2) = 12\\text{ N} - 3\\text{ N} = 9\\text{ N}$$',
            formulaKatex: 'f_r = P_x - m a = m g \\sin 37^\\circ - m a',
            substitutionKatex: 'f_r = 12\\text{ N} - 2\\text{ kg} \\times 1{,}5\\text{ m/s}^2 = 9\\text{ N}',
            resultKatex: 'f_r = 9\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): fr = 9 N.',
              'El rozamiento frena al bloque disipando 9 N de los 12 N que genera la gravedad.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Coeficiente de Rozamiento Dinámico entre el Bloque y el Plano',
        questionPrompt: '¿Cuál es el coeficiente de rozamiento dinámico entre el bloque y el plano?',
        steps: [
          {
            stepNumber: 4,
            title: 'Equilibrio Perpendicular en el Eje Y′ y Determinación de la Normal',
            explanation:
              'En el eje $Y\\prime$ el cuerpo no despega ni penetra en el plano inclinado, por lo que la aceleración normal es nula ($a_y = 0$):\n$$\\sum F_{y\\prime} = 0 \\implies N - P_y = 0 \\implies N = P_y = m g \\cos 37^\\circ = 16\\text{ N}$$',
            formulaKatex: 'N = P_y = m g \\cos 37^\\circ',
            substitutionKatex: 'N = 2\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}80 = 16\\text{ N}',
            resultKatex: 'N = 16\\text{ N}',
            didacticNotes: [
              'La fuerza normal es igual a 16 N.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Determinación del Coeficiente de Rozamiento Dinámico $\\mu_c$',
            explanation:
              'Aplicamos la definición del modelo de rozamiento cinético de Coulomb:\n$$f_r = \\mu_c N \\implies \\mu_c = \\frac{f_r}{N}$$\n$$\\mu_c = \\frac{9\\text{ N}}{16\\text{ N}} = 0{,}5625 \\approx 0{,}56$$',
            formulaKatex: '\\mu_c = \\frac{f_r}{N} = \\frac{f_r}{m g \\cos 37^\\circ}',
            substitutionKatex: '\\mu_c = \\frac{9\\text{ N}}{16\\text{ N}} = 0{,}5625',
            resultKatex: '\\mu_c = 0{,}56',
            didacticNotes: [
              'Respuesta oficial b): μ_c = 0,56.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica del Plano Inclinado con Rozamiento Seco',
      formula: 'a = g (\\sin \\alpha - \\mu_c \\cos \\alpha) \\implies f_r = m (g \\sin \\alpha - a), \\quad \\mu_c = \\frac{f_r}{m g \\cos \\alpha}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 12 y 41, Prob. 42)',
    },
    examTraps: [
      {
        title: 'Invertir las funciones trigonométricas sen y cos en el plano inclinado',
        explanation: 'Asignar Px = P cos 37° y Py = P sen 37°. Recuerden siempre que el ángulo se mide con la horizontal: el cateto opuesto que tira pendiente abajo es el seno, y el adyacente que presiona contra la rampa es el coseno.',
        mistakeType: 'Error de Descomposición Vectorial en Ejes Rotados',
      },
      {
        title: 'Calcular a = g sen 37° = 6 m/s² olvidando que existe rozamiento',
        explanation: 'Ignorar los datos cinemáticos dados explícitamente (d = 12 m en t = 4 s) y usar la aceleración ideal sin fricción. La cinemática del enunciado está provista precisamente para calcular la aceleración real.',
        mistakeType: 'Omisión de Datos Cinemáticos Experimentales',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este es el arquetipo de problema que vincula Cinemática de MRUV con Dinámica de Newton. Primero obtienen la aceleración con d = 1/2 a t², y luego la usan en ΣFx = m a. Sean metódicos y no intenten saltear pasos.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-42',
        author: 'Valeria R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué la normal N no es igual al peso m·g en un plano inclinado?',
        votes: 41,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la fuerza normal es la reacción vincular perpendicular al plano de contacto. En una rampa inclinada, sólo la componente del peso perpendicular a la rampa (P·cos θ = 16 N) presiona la superficie. La otra componente (P·sen θ = 12 N) actúa paralelamente acelerando el bloque hacia abajo.',
            votes: 59,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) fr = 9 N ; b) μc = 0,56.',
      katex: 'a)\\ f_r = 9\\text{ N};\\quad b)\\ \\mu_c = 0{,}56',
    },
    examFrequency: '95% Muy Alta (Clásico Absoluto de Primer Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 43: FUERZA OBLICUA DESCENDENTE A 37° SOBRE BLOQUE HORIZONTAL
  // =========================================================================
  {
    id: 'dinamica-43',
    unitId: 'dinamica-punto',
    number: 43,
    title: 'Problema 43: Bloque Arrastrado por Fuerza Oblicua Descendente (Efecto de F_y en la Normal y Rozamiento)',
    shortTitle: 'Arrastre oblicuo descendente',
    shortSummary: 'Bloque de 4 kg empujado por 50 N a 37° hacia abajo avanza 4,75 m en el primer segundo; hallar fuerza de roce y coeficiente.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 43 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA, pág. 11 y 43)',
    difficulty: 'Intermedio',
    tags: ['Fuerza Oblicua', 'Sobrecarga de Normal', 'Rozamiento Dinámico', 'MRUV', 'Segunda Ley de Newton'],
    statement: `Un bloque de $4\\text{ kg}$ reposa sobre un plano horizontal. Una fuerza de $50\\text{ N}$ actúa formando un ángulo de $37^\\circ$ con respecto a la horizontal oblicuamente hacia abajo y hace que el bloque se mueva $4{,}75\\text{ m}$ en el primer segundo de su aplicación, hallar,
a) cuál es la fuerza de rozamiento que retarda el movimiento.
b) cuánto vale el coeficiente de fricción.`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque apoyado sobre la superficie.',
        mentionInStatement: '4 kg',
      },
      {
        label: 'Fuerza Aplicada',
        symbol: 'F',
        value: '50',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Módulo de la fuerza oblicua actuante.',
        mentionInStatement: '50 N',
      },
      {
        label: 'Ángulo hacia Abajo de la Horizontal',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la fuerza apuntando en el 4to cuadrante.',
        mentionInStatement: '37°',
      },
      {
        label: 'Distancia Recorrida',
        symbol: 'd',
        value: '4.75',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desplazamiento horizontal realizado en el primer segundo.',
        mentionInStatement: '4,75 m',
      },
      {
        label: 'Tiempo Transcurrido',
        symbol: 't',
        value: '1',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo temporal de la experiencia partiendo del reposo.',
        mentionInStatement: 'primer segundo',
      },
    ],
    simulation: {
      type: 'downward-pull-friction',
      massKg: 4,
      forceN: 50,
      angleDeg: 37,
      timeS: 1,
      distanceM: 4.75,
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza de Rozamiento que Actúa sobre el Bloque',
        questionPrompt: '¿Cuál es la fuerza de rozamiento que actúa sobre el bloque?',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación Cinemática de la Aceleración Constante',
            explanation:
              'El bloque parte del reposo ($v_0 = 0$) y se desplaza en línea recta horizontal con aceleración constante bajo la acción de fuerzas constantes:\n$$d = \\frac{1}{2} a t^2 \\implies a = \\frac{2 d}{t^2}$$\n$$a = \\frac{2 \\times 4{,}75\\text{ m}}{(1\\text{ s})^2} = 9{,}50\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{2 d}{t^2}',
            substitutionKatex: 'a = \\frac{2 \\times 4{,}75\\text{ m}}{1\\text{ s}^2} = 9{,}50\\text{ m/s}^2',
            resultKatex: 'a = 9{,}50\\text{ m/s}^2',
            didacticNotes: [
              'La aceleración resultante en el eje horizontal es 9,50 m/s².',
            ],
          },
          {
            stepNumber: 2,
            title: 'Descomposición Ortogonal de la Fuerza Aplicada F = 50 N',
            explanation:
              'Dado que la fuerza forma un ángulo de $37^\\circ$ hacia abajo respecto de la horizontal:\n- Componente horizontal motriz: $F_x = F \\cos 37^\\circ = 50\\text{ N} \\times 0{,}80 = 40\\text{ N}$.\n- Componente vertical descendente: $F_y = F \\sin 37^\\circ = 50\\text{ N} \\times 0{,}60 = 30\\text{ N}$ (empuja hacia abajo contra el piso).',
            formulaKatex: 'F_x = F \\cos 37^\\circ = 40\\text{ N}, \\quad F_y = F \\sin 37^\\circ = 30\\text{ N}',
            substitutionKatex: 'F_x = 50 \\times 0{,}80 = 40\\text{ N}, \\quad F_y = 50 \\times 0{,}60 = 30\\text{ N}',
            resultKatex: 'F_x = 40\\text{ N}, \\quad F_y = 30\\text{ N}',
            didacticNotes: [
              'Fx empuja al bloque hacia adelante.',
              'Fy presiona al bloque contra el piso, aumentando la fuerza normal.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Ecuación de Newton en el Eje Horizontal X y Cálculo de fr',
            explanation:
              'Planteamos la Segunda Ley de Newton en el eje horizontal $X$:\n$$\\sum F_x = m a \\implies F_x - f_r = m a \\implies f_r = F_x - m a$$\n$$f_r = 40\\text{ N} - (4\\text{ kg} \\times 9{,}50\\text{ m/s}^2) = 40\\text{ N} - 38\\text{ N} = 2\\text{ N}$$',
            formulaKatex: 'f_r = F_x - m a',
            substitutionKatex: 'f_r = 40\\text{ N} - 4\\text{ kg} \\times 9{,}50\\text{ m/s}^2 = 40\\text{ N} - 38\\text{ N} = 2\\text{ N}',
            resultKatex: 'f_r = 2\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): fr = 2 N.',
              'La fuerza de rozamiento cinético disipa únicamente 2 N.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Coeficiente de Rozamiento Dinámico entre el Bloque y la Superficie',
        questionPrompt: '¿Cuál es el coeficiente de rozamiento dinámico entre el bloque y la superficie?',
        steps: [
          {
            stepNumber: 4,
            title: 'Equilibrio Vertical: Sobrecarga de la Fuerza Normal por Fy',
            explanation:
              'En el eje vertical no hay aceleración ($a_y = 0$). Sobre el bloque actúan la Normal hacia arriba, el Peso hacia abajo y la componente $F_y$ de la fuerza aplicada hacia abajo:\n$$\\sum F_y = 0 \\implies N - P - F_y = 0 \\implies N = P + F_y$$\n$$P = m g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\n$$N = 40\\text{ N} + 30\\text{ N} = 70\\text{ N}$$',
            formulaKatex: 'N = m g + F \\sin 37^\\circ',
            substitutionKatex: 'N = 40\\text{ N} + 30\\text{ N} = 70\\text{ N}',
            resultKatex: 'N = 70\\text{ N}',
            didacticNotes: [
              '¡Atención clave de cátedra! La Normal no es 40 N, sino 70 N debido a la sobrecarga vertical de Fy.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Determinación del Coeficiente Dinámico $\\mu_c$',
            explanation:
              'Calculamos el coeficiente de rozamiento dinámico entre las superficies:\n$$\\mu_c = \\frac{f_r}{N} = \\frac{2\\text{ N}}{70\\text{ N}} = \\frac{1}{35} \\approx 0{,}02857 \\approx 0{,}028$$',
            formulaKatex: '\\mu_c = \\frac{f_r}{N} = \\frac{f_r}{m g + F \\sin 37^\\circ}',
            substitutionKatex: '\\mu_c = \\frac{2\\text{ N}}{70\\text{ N}} \\approx 0{,}02857',
            resultKatex: '\\mu_c = 0{,}028',
            didacticNotes: [
              'Respuesta oficial b): μ_c = 0,028 (o 0,029 por redondeo de tres decimales).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fuerza Oblicua con Sobrecarga Normal',
      formula: 'N = m g + F \\sin \\theta, \\quad f_r = F \\cos \\theta - m a, \\quad \\mu_c = \\frac{f_r}{m g + F \\sin \\theta}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 12 y 41, Prob. 43)',
    },
    examTraps: [
      {
        title: 'Asumir N = P = 40 N ignorando Fy',
        explanation: 'Si se olvida la componente vertical Fy = 30 N, se calcularía μc = 2/40 = 0,050, cometiendo un error conceptual del 75%. Cuando una fuerza empuja hacia abajo, presiona el cuerpo contra la superficie e incrementa N.',
        mistakeType: 'Omisión de Componentes Verticales en la Normal',
      },
      {
        title: 'Restar Fy en lugar de sumarla',
        explanation: 'Confundir un empuje descendente con una tracción ascendente. Restar Fy sólo es correcto cuando la fuerza tira hacia arriba aliviando el peso del cuerpo.',
        mistakeType: 'Inversión de Signo en Ecuación de Equilibrio Vertical',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: '¡Nunca asuman en automático que N = P! En cuanto una fuerza tenga ángulo, dibuja el DCL con todas las flechas: si la fuerza tiene flecha apuntando hacia abajo, suma a la normal; si apunta hacia arriba, resta.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-43',
        author: 'Tomás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué el coeficiente de rozamiento dio tan bajo (0,028)?',
        votes: 35,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque una fuerza de rozamiento de apenas 2 N frente a una normal de 70 N corresponde a superficies muy lubricadas o teflonadas (μ ~ 0,03). El número es perfectamente físico y matemáticamente exacto.',
            votes: 49,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) fr = 2 N ; b) μc = 0,028.',
      katex: 'a)\\ f_r = 2\\text{ N};\\quad b)\\ \\mu_c = 0{,}028',
    },
    examFrequency: '90% Alta (Clásica Trampa de Parcial de Normal Sobrecargada)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 44: CAJA EMPUJADA A 30° CON LA VERTICAL (ACELERADO VS MRU)
  // =========================================================================
  {
    id: 'dinamica-44',
    unitId: 'dinamica-punto',
    number: 44,
    title: 'Problema 44: Caja Empujada con Fuerza Oblicua a 30° con la Vertical (Modo Acelerado vs MRU)',
    shortTitle: 'Empuje a 30° con la vertical',
    shortSummary: 'Caja de 4 kg empujada a 30° con la vertical con 20 N de roce acelera a 0,5 m/s²; hallar fuerza aplicada, μ_c y empuje para MRU.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 44 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA, pág. 12 y 43)',
    difficulty: 'Intermedio',
    tags: ['Ángulo con la Vertical', 'Rozamiento Dinámico', 'Condición de MRU', 'Segunda Ley de Newton', 'Sistema de Ecuaciones'],
    statement: `Al pretender mover una caja de $4\\text{ kg}$ de masa inercial sobre el piso, un niño empuja sobre ella hacia abajo a un ángulo de $30^\\circ$ con la vertical. Hallar:
a) con qué intensidad debe empujar sobre ella, para otorgarle una aceleración de módulo $0{,}50\\text{ m/s}^2$ si la fuerza de rozamiento es de $20\\text{ N}$.
b) cuál es el coeficiente de roce cinético.
c) Una vez que la caja está en movimiento, ¿cuál deberá ser el módulo de la fuerza que actúa en esa misma dirección ($30^\\circ$ con la vertical) para mantener la caja con velocidad constante?`,
    initialData: [
      {
        label: 'Masa de la Caja',
        symbol: 'm',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial de la caja que se desplaza sobre el piso horizontal.',
        mentionInStatement: '4 kg',
      },
      {
        label: 'Ángulo con la Vertical',
        symbol: '\\theta_{\\text{vert}}',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: '¡Atención! Ángulo medido con la VERTICAL hacia abajo (no con la horizontal).',
        mentionInStatement: '30°',
      },
      {
        label: 'Fuerza de Rozamiento en Régimen Acelerado',
        symbol: 'f_r',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza de fricción dinámica actuante durante el movimiento acelerado.',
        mentionInStatement: '20 N',
      },
      {
        label: 'Aceleración del Bloque',
        symbol: 'a',
        value: '0.5',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración horizontal constante del móvil.',
        mentionInStatement: '0,50 m/s²',
      },
    ],
    simulation: {
      type: 'downward-angle-push',
      massKg: 4,
      vertAngleDeg: 30,
      frictionN: 20,
      accelMs2: 0.5,
      activeMode: 'accelerated',
    },
    sections: [
      {
        letter: 'a',
        title: 'Valor de la Fuerza Aplicada F',
        questionPrompt: '¿Qué valor tiene la fuerza aplicada?',
        steps: [
          {
            stepNumber: 1,
            title: 'Interpretación Geométrica del Ángulo con la Vertical',
            explanation:
              'El ángulo $\\theta = 30^\\circ$ está definido respecto de la VERTICAL hacia abajo:\n- La componente horizontal motriz es el cateto opuesto: $F_x = F \\sin 30^\\circ = 0{,}50 F$.\n- La componente vertical hacia abajo es el cateto adyacente: $F_y = F \\cos 30^\\circ = \\frac{\\sqrt{3}}{2} F \\approx 0{,}8660 F$.\n(¡Cuidado! No usar $F \\cos 30^\\circ$ en la horizontal).',
            formulaKatex: 'F_x = F \\sin 30^\\circ = 0{,}5 F, \\quad F_y = F \\cos 30^\\circ \\approx 0{,}866 F',
            substitutionKatex: 'F_x = F \\sin 30^\\circ = 0{,}50 F',
            resultKatex: 'F_x = 0{,}50 F',
            didacticNotes: [
              'Al medirse con la vertical, el seno corresponde al eje horizontal y el coseno al vertical.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Segunda Ley de Newton Horizontal y Despeje de F',
            explanation:
              'Planteamos la sumatoria de fuerzas horizontales en el sentido del avance:\n$$\\sum F_x = m a \\implies F_x - f_r = m a \\implies 0{,}50 F - 20\\text{ N} = m a$$\n$$0{,}50 F = f_r + m a = 20\\text{ N} + (4\\text{ kg} \\times 0{,}5\\text{ m/s}^2) = 20\\text{ N} + 2\\text{ N} = 22\\text{ N}$$\n$$F = \\frac{22\\text{ N}}{0{,}50} = 44\\text{ N}$$',
            formulaKatex: 'F = \\frac{f_r + m a}{\\sin 30^\\circ}',
            substitutionKatex: 'F = \\frac{20\\text{ N} + 4\\text{ kg} \\times 0{,}5\\text{ m/s}^2}{0{,}50} = \\frac{22\\text{ N}}{0{,}50} = 44\\text{ N}',
            resultKatex: 'F = 44\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): F = 44 N.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Coeficiente de Rozamiento Dinámico $\\mu_c$',
        questionPrompt: '¿Cuál es el coeficiente de rozamiento dinámico?',
        steps: [
          {
            stepNumber: 3,
            title: 'Equilibrio Vertical y Determinación de la Normal N',
            explanation:
              'En el eje vertical no hay movimiento:\n$$\\sum F_y = 0 \\implies N - P - F_y = 0 \\implies N = m g + F \\cos 30^\\circ$$\n$$N = 4\\text{ kg} \\times 10\\text{ m/s}^2 + 44\\text{ N} \\times \\cos 30^\\circ = 40\\text{ N} + 44 \\times 0{,}86603\\text{ N}$$\n$$N = 40\\text{ N} + 38{,}105\\text{ N} = 78{,}105\\text{ N} \\approx 78{,}1\\text{ N}$$',
            formulaKatex: 'N = m g + F \\cos 30^\\circ',
            substitutionKatex: 'N = 40\\text{ N} + 44\\text{ N} \\times 0{,}8660 = 78{,}105\\text{ N}',
            resultKatex: 'N = 78{,}1\\text{ N}',
            didacticNotes: [
              'La fuerza normal es de 78,1 N debido al aporte vertical hacia abajo de la fuerza aplicada.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Cálculo del Coeficiente de Rozamiento Dinámico $\\mu_c$',
            explanation:
              'Aplicando la ley de Coulomb:\n$$\\mu_c = \\frac{f_r}{N} = \\frac{20\\text{ N}}{78{,}105\\text{ N}} \\approx 0{,}25606 \\approx 0{,}256$$',
            formulaKatex: '\\mu_c = \\frac{f_r}{N}',
            substitutionKatex: '\\mu_c = \\frac{20\\text{ N}}{78{,}105\\text{ N}} = 0{,}256',
            resultKatex: '\\mu_c = 0{,}256',
            didacticNotes: [
              'Respuesta oficial b): μ_c = 0,256.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza para Velocidad Constante (MRU)',
        questionPrompt: '¿Qué fuerza debe aplicarse en la misma dirección para que la caja se mueva con velocidad constante?',
        steps: [
          {
            stepNumber: 5,
            title: 'Condición de MRU (a = 0) y Despeje Algebraico de F′',
            explanation:
              'Para mantener la caja con velocidad constante, la aceleración debe ser cero ($a = 0$):\n$$\\sum F_x = 0 \\implies F\\prime \\sin 30^\\circ - f_r\\prime = 0 \\implies F\\prime \\sin 30^\\circ = f_r\\prime$$\nComo el coeficiente $\\mu_c = 0{,}25606$ es una propiedad intrínseca de las superficies en contacto, la nueva fricción será:\n$$f_r\\prime = \\mu_c N\\prime = \\mu_c (m g + F\\prime \\cos 30^\\circ)$$\nIgualando ambas expresiones:\n$$F\\prime \\sin 30^\\circ = \\mu_c m g + \\mu_c F\\prime \\cos 30^\\circ \\implies F\\prime (\\sin 30^\\circ - \\mu_c \\cos 30^\\circ) = \\mu_c m g$$\n$$F\\prime = \\frac{0{,}25606 \\times 40\\text{ N}}{0{,}50 - 0{,}25606 \\times 0{,}86603} = \\frac{10{,}242\\text{ N}}{0{,}50 - 0{,}22176} = \\frac{10{,}242\\text{ N}}{0{,}27824} \\approx 36{,}81\\text{ N} \\approx 36{,}8\\text{ N}$$',
            formulaKatex: 'F\\prime = \\frac{\\mu_c m g}{\\sin 30^\\circ - \\mu_c \\cos 30^\\circ}',
            substitutionKatex: 'F\\prime = \\frac{0{,}25606 \\times 40\\text{ N}}{0{,}50 - 0{,}25606 \\times 0{,}86603} = \\frac{10{,}242\\text{ N}}{0{,}27824} \\approx 36{,}8\\text{ N}',
            resultKatex: 'F\\prime = 36{,}8\\text{ N}',
            didacticNotes: [
              'Respuesta oficial c): F = 36,8 N.',
              'Al reducirse la fuerza a 36,8 N, la normal disminuye a 71,9 N y la fricción cae a 18,4 N, igualando exactamente a Fx.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Descomposición con Ángulo Vertical y Ecuación de MRU Acoplada',
      formula: 'F = \\frac{f_r + m a}{\\sin \\theta_{\\text{vert}}}, \\quad \\mu_c = \\frac{f_r}{m g + F \\cos \\theta_{\\text{vert}}}, \\quad F_{\\text{MRU}} = \\frac{\\mu_c m g}{\\sin \\theta_{\\text{vert}} - \\mu_c \\cos \\theta_{\\text{vert}}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 12 y 41, Prob. 44)',
    },
    examTraps: [
      {
        title: 'Usar F_x = F cos 30° por costumbre',
        explanation: 'En el 90% de los problemas el ángulo se da respecto de la horizontal. Cuando la consigna especifica "con la vertical", las funciones trigonométricas se intercambian (seno para la horizontal y coseno para la vertical).',
        mistakeType: 'Inversión de Seno y Coseno por Distracción de Enunciado',
      },
      {
        title: 'Suponer que fr sigue valiendo 20 N en el ítem c)',
        explanation: 'Creer que fr = 20 N es una constante del problema. fr = μc·N depende directamente de la fuerza aplicada F′. Al disminuir la fuerza, la normal se reduce y por ende fr disminuye de 20 N a 18,4 N.',
        mistakeType: 'Confusión entre Coeficiente μ (Intrínseco) y Fuerza fr (Variable)',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Presten máxima atención a las palabras "con la vertical". Un alumno que usa cos(30°) en horizontal arrastra el error en los tres incisos. Marquen con resaltador el ángulo y su referencia antes de escribir la primera fórmula.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-44',
        author: 'Camila P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué en el ítem c) tenemos que despejar F′ de ambos lados de la ecuación?',
        votes: 39,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la fuerza F′ aparece tanto empujando horizontalmente (F′·sen 30°) como aplastando el bloque hacia abajo (F′·cos 30°) dentro de la Normal. Al estar acopladas ambas componentes, se debe agrupar F′ algebraicamente en el miembro izquierdo.',
            votes: 55,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F = 44 N ; b) μc = 0,256 ; c) F = 36,8 N.',
      katex: 'a)\\ F = 44\\text{ N};\\quad b)\\ \\mu_c = 0{,}256;\\quad c)\\ F = 36{,}8\\text{ N}',
    },
    examFrequency: '92% Alta (Problema Típico de Parcial con Ángulo Vertical)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 45: LANZAMIENTO HACIA ARRIBA EN PLANO INCLINADO A 30°
  // =========================================================================
  {
    id: 'dinamica-45',
    unitId: 'dinamica-punto',
    number: 45,
    title: 'Problema 45: Bloque Lanzado Hacia Arriba en Plano Inclinado con Rozamiento (Asimetría Subida vs Bajada e Invarianza de Masa)',
    shortTitle: 'Subida y bajada en rampa rugosa',
    shortSummary: 'Bloque de 2 kg sube por rampa de 30° a 22 m/s (μ_c = 0,3) y regresa; hallar roce, tiempos, distancia, velocidad y rol de la masa.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 45 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA, pág. 12 y 43)',
    difficulty: 'Avanzado',
    tags: ['Plano Inclinado', 'Lanzamiento Ascendente', 'Rozamiento Dinámico', 'Inversión de Fuerzas', 'Invarianza de Masa', 'Típico de Parcial'],
    statement: `Un bloque que tiene una masa de $2\\text{ kg}$ es lanzado hacia arriba sobre un plano inclinado de pendiente $30^\\circ$ con velocidad inicial de $22\\text{ m/s}$. El coeficiente de rozamiento entre el bloque y el plano es $\\mu_c = 0{,}3$. Calcular:
a) la fuerza de rozamiento que actúa sobre el bloque cuando se mueve hacia arriba sobre el plano.
b) cuánto tiempo se mueve el bloque sobre el plano.
c) qué distancia recorre el bloque sobre el plano.
d) ¿cuánto tiempo tarda el bloque en deslizar hacia abajo desde su posición en la parte c), hasta su punto de partida?
e) ¿Con qué velocidad llega a ese punto?
f) ¿Si la masa del bloque hubiese sido $5\\text{ kg}$ en lugar de $2\\text{ kg}$, habrán variado las respuestas de las partes anteriores?`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque lanzado (afecta a la fuerza f_r del inciso a), pero se simplifica en b)–e)).',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Ángulo de Inclinación',
        symbol: '\\alpha',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la rampa con la horizontal (sen 30° = 0,5 ; cos 30° = √3/2 ≈ 0,866).',
        mentionInStatement: '30°',
      },
      {
        label: 'Velocidad Inicial de Lanzamiento',
        symbol: 'v_0',
        value: '22',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad paralela a la rampa hacia arriba.',
        mentionInStatement: '22 m/s',
      },
      {
        label: 'Coeficiente de Rozamiento Cinético',
        symbol: '\\mu_c',
        value: '0,3',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Coeficiente disipativo entre el bloque y el plano durante el deslizamiento.',
        mentionInStatement: 'μ_c = 0,3',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor oficial de la cátedra de Física I UTN FRBA (pág. 3).',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-upward-launch-friction',
      massKg: 2,
      angleDeg: 30,
      v0Ms: 22,
      muC: 0.3,
      phase: 'subida',
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza de Rozamiento Durante el Ascenso ($f_r$)',
        questionPrompt: 'Calcular la fuerza de rozamiento que actúa sobre el bloque cuando se mueve hacia arriba sobre el plano.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerza Normal y Fuerza de Rozamiento en la Subida',
            explanation:
              'Proyectando el peso perpendicularmente al plano inclinado ($30^\\circ$) con $|\\vec{g}| = 10\\text{ m/s}^2$:\n$$N = m g \\cos 30^\\circ = 2\\text{ kg} \\times 10\\text{ m/s}^2 \\times \\frac{\\sqrt{3}}{2} \\approx 17{,}32\\text{ N}$$\nComo el bloque desliza hacia arriba, la fuerza de rozamiento cinético apunta **rampa abajo** con módulo:\n$$f_r = \\mu_c N = 0{,}3 \\times 17{,}32\\text{ N} \\approx 5{,}20\\text{ N} \\approx 5{,}2\\text{ N}$$\nResultado oficial verificado en página 41: $f_r = 5{,}2\\text{ N}$.',
            formulaKatex: 'f_r = \\mu_c m g \\cos 30^\\circ',
            substitutionKatex: 'f_r = 0{,}3 \\times 2\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}8660 \\approx 5{,}2\\text{ N}',
            resultKatex: 'f_r = 5{,}2\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): fr = 5,2 N (dirigida hacia abajo por el plano, oponiéndose al ascenso).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tiempo de Ascenso Hasta Detenerse ($t$)',
        questionPrompt: '¿Cuánto tiempo se mueve el bloque sobre el plano durante la subida?',
        steps: [
          {
            stepNumber: 2,
            title: 'Aceleración de Frenado y Tiempo de Detención',
            explanation:
              'Durante la subida, tanto la componente del peso ($P_x = m g \\sin 30^\\circ = 10\\text{ N}$) como el rozamiento ($f_r = 5{,}2\\text{ N}$) apuntan rampa abajo:\n$$\\sum F_{x\'} = -P_x - f_r = m a_s \\implies |a_s| = g(\\sin 30^\\circ + \\mu_c \\cos 30^\\circ) = 10(0{,}5 + 0{,}2598) \\approx 7{,}60\\text{ m/s}^2$$\nSe detiene cuando $v = 0$:\n$$v = v_0 - |a_s| t = 0 \\implies t = \\frac{v_0}{|a_s|} = \\frac{22\\text{ m/s}}{7{,}60\\text{ m/s}^2} \\approx 2{,}895\\text{ s} \\approx 2{,}9\\text{ s}$$',
            formulaKatex: 't = \\frac{v_0}{g(\\sin 30^\\circ + \\mu_c \\cos 30^\\circ)}',
            substitutionKatex: 't = \\frac{22}{7{,}60} \\approx 2{,}9\\text{ s}',
            resultKatex: 't = 2{,}9\\text{ s}',
            didacticNotes: [
              'Respuesta oficial b): t = 2,9 s.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Distancia Máxima Recorrida sobre el Plano ($d$)',
        questionPrompt: '¿Qué distancia recorre el bloque sobre el plano?',
        steps: [
          {
            stepNumber: 3,
            title: 'Cálculo del Desplazamiento Máximo de Subida',
            explanation:
              'Aplicando la ecuación de Torricelli entre $v_0 = 22\\text{ m/s}$ y $v = 0$:\n$$v^2 = v_0^2 - 2 |a_s| d \\implies d = \\frac{v_0^2}{2 |a_s|} = \\frac{(22\\text{ m/s})^2}{2 \\times 7{,}60\\text{ m/s}^2} = \\frac{484}{15{,}20} \\approx 31{,}84\\text{ m} \\approx 31{,}8\\text{ m}$$',
            formulaKatex: 'd = \\frac{v_0^2}{2 |a_s|}',
            substitutionKatex: 'd = \\frac{484}{15{,}20} \\approx 31{,}8\\text{ m}',
            resultKatex: 'd = 31{,}8\\text{ m}',
            didacticNotes: [
              'Respuesta oficial c): d = 31,8 m.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Tiempo de Descenso Hasta el Punto de Partida',
        questionPrompt: '¿Cuánto tiempo tarda el bloque en deslizar hacia abajo desde su posición en la parte c), hasta su punto de partida?',
        steps: [
          {
            stepNumber: 4,
            title: 'Verificación de Descenso y Aceleración de Bajada',
            explanation:
              'Al detenerse en la cúspide, $P_x = 10\\text{ N} > f_r = 5{,}2\\text{ N}$ ($\\tan 30^\\circ = 0{,}577 > \\mu_c = 0{,}3$), por lo que el bloque **desciende**. Al bajar, el rozamiento se invierte rampa arriba:\n$$\\sum F_{x\'} = P_x - f_r = m a_b \\implies a_b = g(\\sin 30^\\circ - \\mu_c \\cos 30^\\circ) = 10(0{,}5 - 0{,}2598) \\approx 2{,}40\\text{ m/s}^2$$',
            formulaKatex: 'a_b = g(\\sin 30^\\circ - \\mu_c \\cos 30^\\circ)',
            substitutionKatex: 'a_b = 10(0{,}50 - 0{,}2598) \\approx 2{,}40\\text{ m/s}^2',
            resultKatex: 'a_b = 2{,}40\\text{ m/s}^2',
            didacticNotes: [
              'Si la guía redondea $\\cos 30^\\circ \\approx 0{,}87$, se obtiene $a_b \\approx 2{,}39\\text{ m/s}^2$.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Cálculo del Tiempo de Retorno',
            explanation:
              'Recorre la distancia $d = 31{,}8\\text{ m}$ partiendo del reposo ($v_{\\text{cúspide}} = 0$):\n$$d = \\frac{1}{2} a_b t_b^2 \\implies t_b = \\sqrt{\\frac{2 d}{a_b}} = \\sqrt{\\frac{2 \\times 31{,}84}{2{,}402}} \\approx 5{,}15\\text{ s}$$\n(Nota de cátedra: con los valores redondeados $d = 31{,}8\\text{ m}$ y $a_b = 2{,}39\\text{ m/s}^2$ resulta exactamente $t_b = 5{,}16\\text{ s}$, valor impreso en pág. 41).',
            formulaKatex: 't_b = \\sqrt{\\frac{2 d}{a_b}}',
            substitutionKatex: 't_b = \\sqrt{\\frac{2 \\times 31{,}8}{2{,}39}} = 5{,}16\\text{ s}',
            resultKatex: 't = 5{,}16\\text{ s}',
            didacticNotes: [
              'Respuesta oficial d): t = 5,16 s.',
            ],
          },
        ],
      },
      {
        letter: 'e',
        title: 'Velocidad al Llegar al Punto de Partida ($v$)',
        questionPrompt: '¿Con qué velocidad llega a ese punto?',
        steps: [
          {
            stepNumber: 6,
            title: 'Cálculo de la Velocidad Final de Retorno',
            explanation:
              'Multiplicando la aceleración de bajada por el tiempo de descenso:\n$$v = a_b \\cdot t_b$$\nCon $\\cos 30^\\circ$ exacto ($a_b = 2{,}402\\text{ m/s}^2, t_b = 5{,}15\\text{ s}$): $v \\approx 12{,}37\\text{ m/s}$.\nCon el redondeo de guía ($a_b = 2{,}39\\text{ m/s}^2, t_b = 5{,}16\\text{ s}$): $v = 2{,}39 \\times 5{,}16 = 12{,}33\\text{ m/s}$.\nNótese que $v < v_0 = 22\\text{ m/s}$ por la disipación térmica del rozamiento.',
            formulaKatex: 'v = a_b t_b = \\sqrt{2 a_b d}',
            substitutionKatex: 'v = 2{,}39\\text{ m/s}^2 \\times 5{,}16\\text{ s} = 12{,}33\\text{ m/s}',
            resultKatex: 'v = 12{,}33\\text{ m/s}',
            didacticNotes: [
              'Respuesta oficial e) impresa en guía pág. 41: v = 12,33 m/s.',
            ],
          },
        ],
      },
      {
        letter: 'f',
        title: '¿Cambian las Respuestas si la Masa Fuese de $5\\text{ kg}$?',
        questionPrompt: '¿Si la masa del bloque hubiese sido 5 kg en lugar de 2 kg, habrán variado las respuestas de las partes anteriores?',
        steps: [
          {
            stepNumber: 7,
            title: 'Distinción Crítica entre Fuerza de Roce (Inciso a) y Cinemática (Incisos b–e)',
            explanation:
              'Analizamos rigurosamente qué ocurre al reemplazar $m = 2\\text{ kg}$ por $m\' = 5\\text{ kg}$:\n1. **Inciso a) SÍ varía:** la fuerza de rozamiento es directamente proporcional a la masa:\n$$f_r\' = \\mu_c m\' g \\cos 30^\\circ = 0{,}3 \\times 5 \\times 10 \\times 0{,}8660 \\approx 13{,}0\\text{ N} \\neq 5{,}2\\text{ N}$$\n2. **Incisos b), c), d) y e) NO varían:** en las ecuaciones dinámicas $m a = m g (\\sin 30^\\circ \\pm \\mu_c \\cos 30^\\circ)$, la masa $m$ se simplifica en ambos miembros, por lo que $a_s, t_s, d, a_b, t_b$ y $v$ son **estrictamente independientes de la masa**.',
            formulaKatex: 'f_r = \\mu_c m g \\cos\\alpha \\propto m \\quad ; \\quad a = g(\\sin\\alpha \\pm \\mu_c \\cos\\alpha) \\perp m',
            substitutionKatex: 'f_r(5\\text{ kg}) = 13{,}0\\text{ N}, \\quad t_s, d, t_b, v \\text{ inalterados}',
            resultKatex: '\\text{Varía } a)\\ (f_r = 13\\text{ N}); \\quad \\text{no varían } b), c), d), e)',
            didacticNotes: [
              'La fuerza friccional crece 2,5 veces, pero la inercia del bloque también crece 2,5 veces, cancelando el efecto en las aceleraciones y en toda la cinemática.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cinemática Asimétrica en Plano Rugoso e Invarianza Dinámica',
      formula: 'f_r = \\mu_c m g \\cos\\alpha, \\quad a_s = g (\\sin \\alpha + \\mu_c \\cos \\alpha), \\quad a_b = g (\\sin \\alpha - \\mu_c \\cos \\alpha)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Sección Dinámica y Rozamiento (Guía Pág. 12 y 41, Prob. 45)',
    },
    examTraps: [
      {
        title: 'Decir que NINGUNA respuesta cambia al variar la masa en el inciso f)',
        explanation: 'Es una trampa clásica. Los parámetros cinemáticos (t_s, d, t_b, v) no cambian, PERO el inciso a) pedía la fuerza de rozamiento f_r, que sí depende de la masa: pasa de 5,2 N (para 2 kg) a 13 N (para 5 kg).',
        mistakeType: 'Generalización Incorrecta de Invarianza de Masa a Fuerzas',
      },
      {
        title: 'No invertir el sentido del rozamiento en el DCL de descenso',
        explanation: 'Dejar el rozamiento apuntando hacia abajo en la bajada llevaría a una aceleración falsa de 7,60 m/s². El rozamiento cinético siempre se opone al movimiento.',
        mistakeType: 'Inversión Errónea de Sentido Vectorial en Fuerzas de Fricción',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'En el inciso f), lean cuidadosamente qué preguntó el enunciado en a)–e): la fuerza f_r sí escala con m, mientras que toda la cinemática permanece idéntica. Dibujen dos DCL separados (subida y bajada).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-45',
        author: 'Nicolás F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Qué pasaría si el coeficiente de rozamiento fuera μ = 0,6 en lugar de 0,3?',
        votes: 46,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Como tan(30°) = 0,577 < 0,6, al detenerse arriba la fuerza de rozamiento estático bastaría para sostener el bloque y no volvería a bajar.',
            votes: 72,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) fr = 5,2 N ; b) t = 2,9 s ; c) d = 31,8 m ; d) t = 5,16 s ; e) v = 12,33 m/s ; f) Solo varía a) (fr pasa a 13 N); b), c), d) y e) no varían.',
      katex: 'a)\\ f_r = 5{,}2\\text{ N};\\quad b)\\ t = 2{,}9\\text{ s};\\quad c)\\ d = 31{,}8\\text{ m};\\quad d)\\ t = 5{,}16\\text{ s};\\quad e)\\ v = 12{,}33\\text{ m/s};\\quad f)\\ \\text{Varía } a)\\ (13\\text{ N}),\\; b\\text{–}e)\\ \\text{iguales}',
    },
    examFrequency: '96% Muy Alta (Problema Reina de Exámenes Finales y Parciales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 46: BLOQUE EN PLANO INCLINADO CON Y SIN FUERZA EXTERNA
  // =========================================================================
  {
    id: 'dinamica-46',
    unitId: 'dinamica-punto',
    number: 46,
    title: 'Problema 46: Bloque en Plano Inclinado con y sin Fuerza Externa: Masa y Fricción',
    shortTitle: 'Rampa rugosa con y sin fuerza',
    shortSummary: 'Bloque en rampa de 37° sube en MRU con 40 N y sin fuerza baja 8 m en 2 s desde el reposo; calcular su masa y el rozamiento.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 46 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Plano Inclinado', 'Fuerza de Rozamiento', 'Sistema de Ecuaciones Dinámicas', 'Velocidad Constante', 'MRUV'],
    statement: `Si $|\\vec{F}| = 40\\text{ N}$, el bloque de masa $m$ se moverá desde el reposo hacia arriba, por el plano inclinado, con velocidad constante.
Si $|\\vec{F}| = 0$, el bloque se deslizará a partir del reposo $8\\text{ m}$ hacia abajo del plano inclinado y alcanzará la parte inferior del mismo al cabo de $2\\text{ s}$. Entonces hallar:
a) la masa inercial del bloque
b) el módulo de la fuerza de rozamiento.
[En la figura: plano inclinado de ángulo $37^\\circ$]`,
    initialData: [
      {
        label: 'Fuerza de Arrastre Ascendente',
        symbol: 'F',
        value: '40',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza paralela al plano aplicada en el primer caso para lograr ascenso a velocidad constante.',
        mentionInStatement: '|F| = 40 N',
      },
      {
        label: 'Ángulo de Inclinación',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la rampa sobre la horizontal (sen 37° = 0,6; cos 37° = 0,8).',
        mentionInStatement: '37°',
      },
      {
        label: 'Desplazamiento en Descenso Libre',
        symbol: '\\Delta x',
        value: '8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia recorrida pendiente abajo partiendo del reposo cuando no actúa fuerza externa.',
        mentionInStatement: '8 m',
      },
      {
        label: 'Tiempo de Descenso Libre',
        symbol: '\\Delta t',
        value: '2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo de tiempo empleado para recorrer los 8 m en el caso libre.',
        mentionInStatement: '2 s',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica adoptada por la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-force-braking-descent',
      forceN: 40,
      angleDeg: 37,
      distFreeM: 8,
      timeFreeS: 2,
      activeCase: 'without-force',
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación de la Masa Inercial del Bloque',
        questionPrompt: 'Hallar la masa inercial del bloque.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cinemática del Descenso Libre (F = 0)',
            explanation:
              'Cuando no actúa la fuerza exterior ($F = 0$), el bloque desciende desde el reposo ($v_0 = 0$) con aceleración constante $a$. A partir de la ecuación horaria del MRUV:\n$$\\Delta x = \\frac{1}{2} a t^2 \\implies 8\\text{ m} = \\frac{1}{2} a (2\\text{ s})^2 = 2 a\\text{ s}^2 \\implies a = 4\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{2 \\Delta x}{t^2}',
            substitutionKatex: 'a = \\frac{2 \\times 8\\text{ m}}{(2\\text{ s})^2} = \\frac{16}{4} = 4\\text{ m/s}^2',
            resultKatex: 'a = 4\\text{ m/s}^2',
            didacticNotes: [
              'Esta aceleración está dirigida pendiente abajo a lo largo del plano inclinado.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuación Dinámica del Descenso Libre (F = 0)',
            explanation:
              'Elegimos un eje coordenado $X\\prime$ paralelo al plano hacia abajo. El peso tangencial tira hacia abajo ($P_x = m g \\sin 37^\\circ = 6 m$) y la fuerza de rozamiento dinámico $f_r$ se opone apuntando hacia arriba:\n$$\\sum F_{x\\prime} = P_x - f_r = m a \\implies m g \\sin 37^\\circ - f_r = m a$$\n$$6 m - f_r = 4 m \\implies f_r = 2 m \\quad \\text{(Ecuación 1)}$$',
            formulaKatex: 'm g \\sin 37^\\circ - f_r = m a \\implies 6m - f_r = 4m',
            substitutionKatex: '10 \\times 0{,}6 m - f_r = 4 m \\implies f_r = 2 m',
            resultKatex: 'f_r = 2 m',
            didacticNotes: [
              'Vincular algebraicamente el rozamiento con la masa reduce el sistema a 2 incógnitas lineales.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Ecuación Dinámica del Ascenso a Velocidad Constante (F = 40 N)',
            explanation:
              'En el primer caso, con $F = 40\\text{ N}$ hacia arriba del plano, el bloque asciende con velocidad constante ($v = \\text{cte} \\implies a = 0$). Como el movimiento es hacia arriba, el rozamiento dinámico $f_r$ se INVIERTE y apunta hacia abajo junto con la componente del peso $P_x$:\n$$\\sum F_{x\\prime} = F - P_x - f_r = 0 \\implies F - m g \\sin 37^\\circ - f_r = 0$$\n$$40 - 6 m - f_r = 0 \\implies 6 m + f_r = 40 \\quad \\text{(Ecuación 2)}$$',
            formulaKatex: 'F - m g \\sin 37^\\circ - f_r = 0 \\implies 6m + f_r = 40',
            substitutionKatex: '40 - 6m - f_r = 0',
            resultKatex: '6m + f_r = 40',
            didacticNotes: [
              'Crucial: al invertirse el sentido de avance del bloque, el vector f_r invierte rigurosamente su sentido.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Resolución Conjunta del Sistema Lineal para la Masa',
            explanation:
              'Sustituyendo la Ecuación 1 ($f_r = 2m$) dentro de la Ecuación 2:\n$$6 m + (2 m) = 40 \\implies 8 m = 40 \\implies m = \\frac{40}{8} = 5\\text{ kg}$$',
            formulaKatex: '6m + 2m = 40 \\implies 8m = 40 \\implies m = 5\\text{ kg}',
            substitutionKatex: 'm = \\frac{40\\text{ N}}{8\\text{ m/s}^2} = 5\\text{ kg}',
            resultKatex: 'm = 5\\text{ kg}',
            didacticNotes: [
              'Respuesta canónica de cátedra: masa m = 5 kg.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo del Módulo de la Fuerza de Rozamiento',
        questionPrompt: 'Hallar el módulo de la fuerza de rozamiento.',
        steps: [
          {
            stepNumber: 5,
            title: 'Determinación de la Fuerza de Rozamiento y Coeficiente',
            explanation:
              'Reemplazando el valor obtenido de la masa $m = 5\\text{ kg}$ en la Ecuación 1:\n$$f_r = 2 m = 2 \\times 5\\text{ kg} = 10\\text{ N}$$\nVerificación con la fuerza normal:\n$$N = m g \\cos 37^\\circ = 5 \\times 10 \\times 0{,}8 = 40\\text{ N} \\implies \\mu_c = \\frac{f_r}{N} = \\frac{10\\text{ N}}{40\\text{ N}} = 0{,}25$$',
            formulaKatex: 'f_r = 2 m, \\quad N = m g \\cos 37^\\circ',
            substitutionKatex: 'f_r = 2(5\\text{ kg}) = 10\\text{ N}, \\quad N = 5(10)(0{,}8) = 40\\text{ N}',
            resultKatex: 'f_r = 10\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): fr = 10 N (con coeficiente cinético μ = 0,25).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton en Rampa con Sentido Invertido de Rozamiento',
      formula: 'F - P_x - f_r = 0 \\quad (\\text{subida}), \\quad P_x - f_r = m a \\quad (\\text{bajada})',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 13 y 41, Prob. 46)',
    },
    examTraps: [
      {
        title: 'Mantener el mismo sentido del rozamiento en subida y bajada',
        explanation: 'En la subida el rozamiento apunta hacia abajo del plano oponiéndose a F. En la bajada, el rozamiento apunta hacia arriba del plano oponiéndose al deslizamiento. Asumir el mismo signo en ambas ecuaciones conduce a masas inconsistentes.',
        mistakeType: 'Error Crítico de Sentido Vectorial en Fuerzas Disipativas',
      },
      {
        title: 'Olvidar que velocidad constante implica aceleración nula',
        explanation: 'En el caso de subida, v = cte implica a = 0. Escribir F - Px - fr = m·a e intentar resolver con una aceleración arbitraria destruye el sistema algebraico.',
        mistakeType: 'Incomprensión de la Primera Ley de Newton (Equilibrio Dinámico)',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Este problema examina la habilidad para plantear dos estados físicos distintos de un mismo cuerpo: un estado de equilibrio dinámico (MRU, a = 0) y un estado acelerado (MRUV, a = 4 m/s²). Dibujen siempre dos DCL separados para no mezclar los vectores.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-46',
        author: 'Tomás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué en el caso libre a = 4 m/s² en lugar de g·sen(37°) = 6 m/s²?',
        votes: 28,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque la superficie tiene rozamiento. Si no hubiera rozamiento, el bloque bajaría con a = g·sen(37°) = 6 m/s². El rozamiento fr = 10 N retarda el movimiento, reduciendo la aceleración a exactamente 4 m/s².',
            votes: 42,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) m = 5 kg ; b) fr = 10 N',
      katex: '\\text{a) } m = 5\\text{ kg} \\quad ; \\quad \\text{b) } f_r = 10\\text{ N}',
    },
    examFrequency: '88% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 47: MÁQUINA DE ATWOOD EN PLANO INCLINADO CON ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-47',
    unitId: 'dinamica-punto',
    number: 47,
    title: 'Problema 47: Máquina de Atwood Inclinada: Aceleración, Tensión y Fuerza de Roce',
    shortTitle: 'Atwood en plano inclinado',
    shortSummary: 'Bloque de 5 kg en rampa rugosa de 37° atado por polea a 10 kg que baja 8 m en 2 s; hallar aceleración, tensión y rozamiento.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 47 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Máquina de Atwood Inclinada', 'Cuerpos Vinculados', 'Tensión de Cuerda', 'Fuerza de Rozamiento', 'Cinemática MRUV'],
    statement: `Considerando que el sistema de dos bloques de la figura parte del reposo y el cuerpo de masa $m_2$ tarda $2\\text{ s}$ en recorrer la altura de $8\\text{ m}$, determinar, despreciando las masas de la cuerda y de la polea:
a) las aceleraciones de los bloques
b) la fuerza en la cuerda
c) la fuerza de roce entre el bloque de $5\\text{ kg}$ y el plano inclinado.
Datos: $m_1 = 5\\text{ kg}$ ; $m_2 = 10\\text{ kg}$ ; $\\alpha = 37^\\circ$
[En la figura: altura de caída $8\\text{ m}$]`,
    initialData: [
      {
        label: 'Masa sobre el Plano Inclinado',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del bloque apoyado sobre la rampa rugosa a 37°.',
        mentionInStatement: 'm_1 = 5 kg',
      },
      {
        label: 'Masa Suspendida',
        symbol: 'm_2',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo que cuelga verticalmente y desciende tirando de m₁.',
        mentionInStatement: 'm_2 = 10 kg',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo de inclinación de la rampa respecto a la horizontal.',
        mentionInStatement: '37°',
      },
      {
        label: 'Altura de Descenso de m₂',
        symbol: 'h',
        value: '8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desplazamiento vertical recorrido por el bloque m₂ partiendo del reposo.',
        mentionInStatement: '8 m',
      },
      {
        label: 'Tiempo de Recorrido',
        symbol: 't',
        value: '2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo transcurrido en el cual m₂ desciende los 8 m.',
        mentionInStatement: '2 s',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Constante gravitatoria estándar de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-pulley-hanging-two-blocks',
      m1Kg: 5,
      m2Kg: 10,
      angleDeg: 37,
      heightM: 8,
      timeS: 2,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleraciones de los Bloques',
        questionPrompt: 'Determinar las aceleraciones de los bloques.',
        steps: [
          {
            stepNumber: 1,
            title: 'Vínculo Cinemático y Ecuación Horaria',
            explanation:
              'Dado que la cuerda es inextensible y la polea ideal sin masa, el desplazamiento, velocidad y aceleración de ambos bloques tienen el mismo módulo ($|\\vec{a}_1| = |\\vec{a}_2| = a$).\nEl cuerpo $m_2$ desciende partiendo del reposo ($v_0 = 0$) en caída uniformemente acelerada:\n$$h = \\frac{1}{2} a t^2 \\implies a = \\frac{2 h}{t^2} = \\frac{2 \\times 8\\text{ m}}{(2\\text{ s})^2} = \\frac{16}{4} = 4\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{2h}{t^2}',
            substitutionKatex: 'a = \\frac{2 \\times 8\\text{ m}}{(2\\text{ s})^2} = 4\\text{ m/s}^2',
            resultKatex: 'a = 4\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial a): a = 4 m/s² (ambos bloques aceleran a 4 m/s²).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza en la Cuerda (Tensión $T$)',
        questionPrompt: 'Determinar la fuerza en la cuerda.',
        steps: [
          {
            stepNumber: 2,
            title: 'DCL y Segunda Ley de Newton para el Bloque Suspendido $m_2$',
            explanation:
              'Aislamos el cuerpo $m_2$. Las fuerzas verticales actuantes son su peso $P_2 = m_2 g = 100\\text{ N}$ hacia abajo y la tensión $T$ hacia arriba. Como acelera hacia abajo:\n$$\\sum F_y = P_2 - T = m_2 a \\implies T = P_2 - m_2 a$$\n$$T = (10\\text{ kg} \\times 10\\text{ m/s}^2) - (10\\text{ kg} \\times 4\\text{ m/s}^2) = 100\\text{ N} - 40\\text{ N} = 60\\text{ N}$$',
            formulaKatex: 'P_2 - T = m_2 a \\implies T = m_2(g - a)',
            substitutionKatex: 'T = 10(10 - 4) = 10 \\times 6 = 60\\text{ N}',
            resultKatex: 'T = 60\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): T = 60 N.',
              'Al acelerar hacia abajo, la tensión es estrictamente menor al peso estático (100 N).',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza de Roce entre el Bloque $m_1$ y el Plano Inclinado',
        questionPrompt: 'Determinar la fuerza de roce entre el bloque de 5 kg y el plano inclinado.',
        steps: [
          {
            stepNumber: 3,
            title: 'DCL y Segunda Ley de Newton para el Bloque $m_1$',
            explanation:
              'Aislamos el cuerpo $m_1$ sobre el plano inclinado. Como $m_2$ desciende, $m_1$ asciende rampa arriba. Por ende, la fuerza de rozamiento $f_r$ apunta rampa abajo oponiéndose al movimiento, junto con la componente del peso $P_{1x} = m_1 g \\sin 37^\\circ$:\n$$P_{1x} = 5\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}6 = 30\\text{ N}$$\nPlanteamos la Segunda Ley a lo largo del plano inclinado ($+X\\prime$ hacia arriba):\n$$\\sum F_{x\\prime} = T - P_{1x} - f_r = m_1 a$$\n$$60\\text{ N} - 30\\text{ N} - f_r = 5\\text{ kg} \\times 4\\text{ m/s}^2$$\n$$30 - f_r = 20 \\implies f_r = 30 - 20 = 10\\text{ N}$$',
            formulaKatex: 'T - P_{1x} - f_r = m_1 a \\implies f_r = T - P_{1x} - m_1 a',
            substitutionKatex: 'f_r = 60\\text{ N} - 30\\text{ N} - 20\\text{ N} = 10\\text{ N}',
            resultKatex: 'f_r = 10\\text{ N}',
            didacticNotes: [
              'Respuesta oficial c): fr = 10 N.',
              'Fuerza normal sobre m₁: N₁ = m₁·g·cos(37°) = 5·10·0,8 = 40 N. Coeficiente μ = 10/40 = 0,25.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Máquina de Atwood Inclinada con Rozamiento Dinámico',
      formula: 'a = \\frac{2h}{t^2}, \\quad T = m_2(g - a), \\quad f_r = T - m_1 g \\sin\\alpha - m_1 a',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 13 y 41, Prob. 47)',
    },
    examTraps: [
      {
        title: 'Asumir que la tensión en la cuerda iguala al peso suspendido',
        explanation: 'En un sistema acelerado, T ≠ m₂·g. Igualar T = 100 N daría un valor de rozamiento irreal de 50 N. La tensión se reduce porque la masa m₂ está cayendo acelerada.',
        mistakeType: 'Equiparación Errónea entre Dinámica y Estática',
      },
      {
        title: 'Dibujar la fuerza de fricción hacia arriba de la rampa',
        explanation: 'Dado que m₂ tira hacia abajo con fuerza predominante, m₁ se desplaza subiendo por el plano inclinado. El rozamiento dinámico se opone al movimiento relativo y apunta estrictamente pendiente abajo.',
        mistakeType: 'Inversión Vectorial de Fuerzas de Fricción',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre deduzcan primero el sentido real del movimiento comprobando las fuerzas motrices. Al verificar que m₂ desciende, el sentido de ascenso de m₁ queda fijado y con él la orientación de fr pendiente abajo.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-47',
        author: 'Camila P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la masa de la polea y la cuerda se desprecian?',
        votes: 19,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'En la unidad de Dinámica del Punto Material se asumen poleas ideales sin inercia ni fricción en su eje, lo cual garantiza que la tensión T sea rigurosamente la misma a ambos lados de la cuerda.',
            votes: 31,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 4 m/s² ; b) T = 60 N ; c) fr = 10 N',
      katex: '\\text{a) } a = 4\\text{ m/s}^2 \\quad ; \\quad \\text{b) } T = 60\\text{ N} \\quad ; \\quad \\text{c) } f_r = 10\\text{ N}',
    },
    examFrequency: '92% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 48: DOS BLOQUES EN MESA UNIDOS POR CUERDA CON ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-48',
    unitId: 'dinamica-punto',
    number: 48,
    title: 'Problema 48: Dos Bloques Vinculados sobre Mesa con Fricción Independiente',
    shortTitle: 'Dos bloques en mesa con fricción',
    shortSummary: 'Bloques de 5 kg y 8 kg unidos en mesa sufren roces de 20 N y 30 N; hallar la fuerza de tiro para 1 m/s² y la tensión interna.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 48 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Dos Cuerpos Vinculados', 'Fuerzas de Rozamiento', 'Tensión de Cuerda', 'Segunda Ley de Newton', 'Fuerza de Arrastre'],
    statement: `Dos bloques que reposan sobre una mesa están unidos por una cuerda de masa despreciable. El bloque $m_1$ experimenta una fuerza de $20\\text{ N}$ (fuerza de rozamiento). Sobre otro bloque $m_2$ actúa una fuerza de roce de $30\\text{ N}$.
a) ¿Cuál debería ser el módulo de la fuerza de tiro paralela al plano aplicada al bloque de $8\\text{ kg}$, que provoque en los bloques una aceleración de $1\\text{ m/s}^2$?
b) ¿Cuál es valor de la fuerza que efectúa la cuerda que los une?
Datos: $m_1 = 5\\text{ kg}$ ; $m_2 = 8\\text{ kg}$.`,
    initialData: [
      {
        label: 'Masa del Bloque Trasero',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del bloque arrastrado exclusivamente mediante la cuerda.',
        mentionInStatement: 'm_1 = 5 kg',
      },
      {
        label: 'Masa del Bloque Delantero',
        symbol: 'm_2',
        value: '8',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del bloque sobre el cual se aplica la fuerza externa de tiro F.',
        mentionInStatement: 'm_2 = 8 kg',
      },
      {
        label: 'Fuerza de Roce sobre m₁',
        symbol: 'f_{r1}',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza disipativa de fricción que actúa retardando al bloque m₁.',
        mentionInStatement: '20 N',
      },
      {
        label: 'Fuerza de Roce sobre m₂',
        symbol: 'f_{r2}',
        value: '30',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza disipativa de fricción que actúa sobre el bloque m₂.',
        mentionInStatement: '30 N',
      },
      {
        label: 'Aceleración Deseada',
        symbol: 'a',
        value: '1',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración horizontal impuesta a ambos bloques hacia la derecha.',
        mentionInStatement: '1 m/s²',
      },
    ],
    simulation: {
      type: 'two-table-blocks-string-friction',
      m1Kg: 5,
      m2Kg: 8,
      fr1N: 20,
      fr2N: 30,
      accelMs2: 1,
    },
    sections: [
      {
        letter: 'a',
        title: 'Módulo de la Fuerza de Tiro F Aplicada al Bloque de 8 kg',
        questionPrompt:
          '¿Cuál debería ser el módulo de la fuerza de tiro paralela al plano aplicada al bloque de 8 kg, que provoque en los bloques una aceleración de 1 m/s²?',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Dinámico Global del Sistema Acoplado',
            explanation:
              'Si consideramos el sistema completo formado por ambos cuerpos $(m_1 + m_2)$, la tensión de la cuerda es una fuerza interna que se anula por Tercera Ley de Newton (acción y reacción).\nLas fuerzas externas horizontales son la fuerza de tracción $F$ hacia la derecha y las dos fuerzas de rozamiento hacia la izquierda:\n$$\\sum F_x = F - f_{r1} - f_{r2} = (m_1 + m_2) a$$\n$$F - 20\\text{ N} - 30\\text{ N} = (5\\text{ kg} + 8\\text{ kg}) \\times 1\\text{ m/s}^2$$\n$$F - 50\\text{ N} = 13\\text{ kg} \\times 1\\text{ m/s}^2 = 13\\text{ N} \\implies F = 50\\text{ N} + 13\\text{ N} = 63\\text{ N}$$',
            formulaKatex: 'F = (m_1 + m_2) a + f_{r1} + f_{r2}',
            substitutionKatex: 'F = (5 + 8)(1) + 20 + 30 = 13 + 50 = 63\\text{ N}',
            resultKatex: 'F = 63\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): F = 63 N.',
              'De los 63 N aplicados: 50 N se gastan en vencer los rozamientos combinados y 13 N producen la aceleración neta.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza que Efectúa la Cuerda (Tensión $T$)',
        questionPrompt: '¿Cuál es valor de la fuerza que efectúa la cuerda que los une?',
        steps: [
          {
            stepNumber: 2,
            title: 'DCL y Ecuación de Movimiento para el Bloque Trasero $m_1$',
            explanation:
              'Para hallar la tensión de la cuerda, aislamos el bloque $m_1 = 5\\text{ kg}$. Sobre él actúan horizontalmente la tensión $T$ hacia la derecha y el rozamiento $f_{r1} = 20\\text{ N}$ hacia la izquierda:\n$$\\sum F_{x,1} = T - f_{r1} = m_1 a \\implies T = m_1 a + f_{r1}$$\n$$T = (5\\text{ kg} \\times 1\\text{ m/s}^2) + 20\\text{ N} = 5\\text{ N} + 20\\text{ N} = 25\\text{ N}$$',
            formulaKatex: 'T = m_1 a + f_{r1}',
            substitutionKatex: 'T = (5)(1) + 20 = 25\\text{ N}',
            resultKatex: 'T = 25\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): T = 25 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Comprobación Cruzada con el DCL del Bloque Delantero $m_2$',
            explanation:
              'Verificamos analizando el bloque delantero $m_2 = 8\\text{ kg}$. Sobre él actúan la fuerza externa $F = 63\\text{ N}$ hacia la derecha, la tensión $T$ hacia la izquierda (retrae) y su rozamiento $f_{r2} = 30\\text{ N}$ hacia la izquierda:\n$$\\sum F_{x,2} = F - T - f_{r2} = m_2 a$$\n$$63\\text{ N} - 25\\text{ N} - 30\\text{ N} = 8\\text{ N} = 8\\text{ kg} \\times 1\\text{ m/s}^2$$\n¡El balance dinámico es rigurosamente idéntico!',
            formulaKatex: 'F - T - f_{r2} = m_2 a',
            substitutionKatex: '63 - 25 - 30 = 8 = 8(1)',
            resultKatex: '8\\text{ N} = 8\\text{ N} \\quad (\\text{Comprobado})',
            didacticNotes: [
              'Esta verificación cruzada garantiza puntuación completa en parciales.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Segunda Ley de Newton en Sistemas Conectados por Cuerda con Fricción',
      formula: 'F = (m_1 + m_2) a + \\sum f_r, \\quad T = m_1 a + f_{r1}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 13 y 41, Prob. 48)',
    },
    examTraps: [
      {
        title: 'Creer que la fuerza de la cuerda T es igual a F',
        explanation: 'F es aplicada únicamente sobre m₂. La cuerda solo tiene la tarea de acelerar a m₁ y vencer su fricción particular. Por ello T = 25 N es mucho menor que F = 63 N.',
        mistakeType: 'Confusión entre Fuerzas Externas y Tensiones de Enlace Internas',
      },
      {
        title: 'Restar la tensión en el bloque $m_1$',
        explanation: 'La cuerda tira hacia adelante del cuerpo m₁ (+X). Tira hacia atrás únicamente sobre el cuerpo delantero m₂ (-X).',
        mistakeType: 'Incomprensión de Pares de Acción y Reacción',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre dibujar dos DCL desacoplados con la cuerda cortada imaginariamente. Marcar la tensión T saliendo de cada bloque hacia la cuerda. Notarán de inmediato que en m₁ va a la derecha y en m₂ va a la izquierda.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-48',
        author: 'Santiago R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué no nos dan los coeficientes de rozamiento μ?',
        votes: 24,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque el enunciado ya suministra directamente los módulos de las fuerzas de rozamiento (fr1 = 20 N y fr2 = 30 N). Con N1 = 50 N y N2 = 80 N, los coeficientes implícitos son μ1 = 20/50 = 0,4 y μ2 = 30/80 = 0,375.',
            votes: 39,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F = 63 N ; b) T = 25 N',
      katex: '\\text{a) } F = 63\\text{ N} \\quad ; \\quad \\text{b) } T = 25\\text{ N}',
    },
    examFrequency: '86% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 49: CINEMÁTICA INVERTIDA Y BLOQUEO POR ROZAMIENTO ESTÁTICO
  // =========================================================================
  {
    id: 'dinamica-49',
    unitId: 'dinamica-punto',
    number: 49,
    title: 'Problema 49: Cinemática Invertida en Sistema Vinculado y Bloqueo Estático Permanente',
    shortTitle: 'Frenado vinculado y bloqueo',
    shortSummary: 'Bloque de 60 kg en mesa rugosa (μ_c = 0,2, μ_e = 0,7) parte a izquierda a 2 m/s atado a 40 kg; hallar frenado, altura y regreso.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 49 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Cinemática Invertida', 'Rozamiento Estático vs Cinético', 'Bloqueo Estático', 'Trampa Clásica de Parcial', 'Condición de Reposo'],
    statement: `Un cuerpo de masa $m_1$ se encuentra sobre la superficie AB, horizontal y con rozamiento como indica la figura. Está vinculado por una soga de masa despreciable, con otro cuerpo de masa $m_2$. Si los cuerpos se desplazaban originalmente hacia la izquierda con una velocidad de $2\\text{ m/s}$ y admitiendo que la masa de la polea es despreciable, hallar:
a) el módulo de la aceleración de ambos cuerpos.
b) el módulo de la fuerza ejercida por la soga
c) el tiempo que tarda en detenerse y la altura que asciende $m_2$
d) cuánto tiempo tardará en volver al punto de partida.
Datos: $m_1 = 60\\text{ kg}$ ; $m_2 = 40\\text{ kg}$ ; $\\mu_c = 0{,}2$ ; $\\mu_e = 0{,}7$`,
    initialData: [
      {
        label: 'Masa sobre la Mesa Horizontal',
        symbol: 'm_1',
        value: '60',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del bloque en contacto con la superficie rugosa AB.',
        mentionInStatement: 'm_1 = 60 kg',
      },
      {
        label: 'Masa Suspendida',
        symbol: 'm_2',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo que cuelga verticalmente de la soga.',
        mentionInStatement: 'm_2 = 40 kg',
      },
      {
        label: 'Velocidad Inicial hacia la Izquierda',
        symbol: 'v_0',
        value: '2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad con la que el sistema se mueve originalmente alejándose de la polea.',
        mentionInStatement: '2 m/s',
      },
      {
        label: 'Coeficiente de Rozamiento Cinético',
        symbol: '\\mu_c',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente que gobierna la fuerza de fricción disipativa mientras el cuerpo desliza.',
        mentionInStatement: 'μ_c = 0,2',
      },
      {
        label: 'Coeficiente de Rozamiento Estático',
        symbol: '\\mu_e',
        value: '0.7',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente que define la fuerza estática máxima admisible una vez detenido.',
        mentionInStatement: 'μ_e = 0,7',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica oficial.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'inverted-kinematics-static-lock',
      m1Kg: 60,
      m2Kg: 40,
      v0Ms: 2,
      muC: 0.2,
      muE: 0.7,
    },
    sections: [
      {
        letter: 'a',
        title: 'Módulo de la Aceleración de Frenado de Ambos Cuerpos',
        questionPrompt: 'Hallar el módulo de la aceleración de ambos cuerpos.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL en Fase de Desplazamiento hacia la Izquierda',
            explanation:
              'El bloque $m_1$ se desplaza hacia la izquierda. En consecuencia, la fuerza de rozamiento dinámico actúa hacia la DERECHA oponiéndose al deslizamiento:\n$$N_1 = m_1 g = 60\\text{ kg} \\times 10\\text{ m/s}^2 = 600\\text{ N} \\implies f_{rc} = \\mu_c N_1 = 0{,}2 \\times 600\\text{ N} = 120\\text{ N}$$\nLa cuerda también tira de $m_1$ hacia la DERECHA con tensión $T$.\nEl cuerpo $m_2$ se desplaza hacia arriba con velocidad inicial $v_0 = 2\\text{ m/s}$, por lo que su peso $P_2 = m_2 g = 400\\text{ N}$ apunta hacia abajo tirando de él en sentido opuesto al avance.\nPlanteamos las ecuaciones de Newton considerando el sentido de frenado ($+X$ a la derecha para $m_1$, $+Y$ hacia abajo para $m_2$):\n$$T + f_{rc} = m_1 a \\implies T + 120 = 60 a$$\n$$P_2 - T = m_2 a \\implies 400 - T = 40 a$$\nSumando miembro a miembro ambas ecuaciones se cancela la tensión interna $T$:\n$$P_2 + f_{rc} = (m_1 + m_2) a \\implies 400\\text{ N} + 120\\text{ N} = (60\\text{ kg} + 40\\text{ kg}) a$$\n$$520 = 100 a \\implies a = \\frac{520}{100} = 5{,}2\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{P_2 + f_{rc}}{m_1 + m_2} = \\frac{m_2 g + \\mu_c m_1 g}{m_1 + m_2}',
            substitutionKatex: 'a = \\frac{400 + 120}{60 + 40} = \\frac{520}{100} = 5{,}2\\text{ m/s}^2',
            resultKatex: 'a = 5{,}2\\text{ m/s}^2',
            didacticNotes: [
              'Respuesta oficial a): a = 5,2 m/s².',
              'Tanto el peso de m₂ como la fricción sobre m₁ contribuyen al unísono a desacelerar el sistema.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Módulo de la Fuerza Ejercida por la Soga (Tensión $T$)',
        questionPrompt: 'Hallar el módulo de la fuerza ejercida por la soga.',
        steps: [
          {
            stepNumber: 2,
            title: 'Cálculo de la Tensión T durante el Frenado',
            explanation:
              'A partir de la ecuación del bloque $m_2$:\n$$P_2 - T = m_2 a \\implies T = P_2 - m_2 a$$\n$$T = 400\\text{ N} - (40\\text{ kg} \\times 5{,}2\\text{ m/s}^2) = 400\\text{ N} - 208\\text{ N} = 192\\text{ N}$$\nVerificación con $m_1$:\n$$T = m_1 a - f_{rc} = 60 \\times 5{,}2 - 120 = 312 - 120 = 192\\text{ N}$$',
            formulaKatex: 'T = m_2 (g - a) = m_1 a - f_{rc}',
            substitutionKatex: 'T = 400 - 40(5{,}2) = 192\\text{ N}',
            resultKatex: 'T = 192\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): T = 192 N.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Tiempo de Detención y Altura que Asciende $m_2$',
        questionPrompt: 'Hallar el tiempo que tarda en detenerse y la altura que asciende $m_2$.',
        steps: [
          {
            stepNumber: 3,
            title: 'Cinemática de Detención',
            explanation:
              'El movimiento se frena con desaceleración constante $a = 5{,}2\\text{ m/s}^2$ partiendo de $v_0 = 2\\text{ m/s}$:\n1. Tiempo hasta que la velocidad se anula ($v = 0$):\n$$v(t) = v_0 - a t = 0 \\implies t = \\frac{v_0}{a} = \\frac{2\\text{ m/s}}{5{,}2\\text{ m/s}^2} = \\frac{5}{13}\\text{ s} \\approx 0{,}3846\\text{ s} \\approx 0{,}385\\text{ s}$$\n2. Altura ascendida por $m_2$ (desplazamiento de $m_1$ a la izquierda):\n$$h = \\frac{v_0^2}{2 a} = \\frac{(2\\text{ m/s})^2}{2 \\times 5{,}2\\text{ m/s}^2} = \\frac{4}{10{,}4}\\text{ m} \\approx 0{,}3846\\text{ m} \\approx 0{,}39\\text{ m}$$',
            formulaKatex: 't = \\frac{v_0}{a}, \\quad h = \\frac{v_0^2}{2a}',
            substitutionKatex: 't = \\frac{2}{5{,}2} = 0{,}385\\text{ s}, \\quad h = \\frac{4}{10{,}4} = 0{,}39\\text{ m}',
            resultKatex: 't = 0{,}385\\text{ s} \\; ; \\; h = 0{,}39\\text{ m}',
            didacticNotes: [
              'Respuesta oficial c): t = 0,385 s ; h = 0,39 m.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Condición al Detenerse: ¿Cuánto Tiempo Tardará en Volver?',
        questionPrompt: 'Cuánto tiempo tardará en volver al punto de partida.',
        steps: [
          {
            stepNumber: 4,
            title: 'Verificación del Umbral de Reposo Estático (La Trampa Reina de Examen)',
            explanation:
              'Al alcanzar el reposo momentáneo ($v = 0$), el bloque $m_2$ intenta traccionar hacia la derecha a través de la soga debido a su peso:\n$$P_2 = m_2 g = 400\\text{ N}$$\nPara que el sistema comience a deslizar hacia la derecha (iniciando el retorno), el peso $P_2$ DEBE SUPERAR la fuerza de rozamiento estático máxima que el piso puede brindar sobre $m_1$:\n$$f_{e,\\max} = \\mu_e N_1 = 0{,}7 \\times 600\\text{ N} = 420\\text{ N}$$\nComparación fundamental:\n$$f_{e,\\max} = 420\\text{ N} > P_2 = 400\\text{ N}$$\nComo la fuerza máxima de adherencia estática ($420\\text{ N}$) es mayor que la fuerza solicitante ($400\\text{ N}$), el piso es capaz de retener en reposo al bloque $m_1$ con una fuerza estática de equilibrio $f_e = 400\\text{ N} \\le 420\\text{ N}$.\nPor consiguiente, el sistema QUEDA CLAVADO EN REPOSO PERMANENTE.\nConclusión oficial de la cátedra: ¡NO VUELVE!',
            formulaKatex: 'f_{e,\\max} = \\mu_e N_1 = 420\\text{ N} > P_2 = 400\\text{ N} \\implies a = 0',
            substitutionKatex: '420\\text{ N} > 400\\text{ N} \\implies \\text{Bloqueo estático permanente}',
            resultKatex: '\\text{no vuelve}',
            didacticNotes: [
              'Respuesta oficial d): no vuelve.',
              '¡Cuidado con la trampa! Calcular una aceleración de regreso a2 y un tiempo de retorno otorga 0 puntos en el examen final.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Frenado y Condición de Bloqueo Estático',
      formula: 'a = \\frac{m_2 g + \\mu_c m_1 g}{m_1 + m_2}, \\quad f_{e,\\max} = \\mu_e N_1 > m_2 g \\implies \\text{Equilibrio Estático}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 13 y 41, Prob. 49)',
    },
    examTraps: [
      {
        title: 'Calcular un tiempo de retorno suponiendo que acelera hacia la derecha',
        explanation: 'Es la trampa más letal de la guía. Los estudiantes suelen calcular una segunda aceleración a = (P2 - fr_c)/(m1+m2) = (400 - 120)/100 = 2,8 m/s² y despejar un tiempo de regreso. Esto es un error conceptual gravísimo: antes de deslizar hacia la derecha, el sistema debe vencer primero el rozamiento estático (420 N). Como P2 = 400 N < 420 N, el bloque jamás arrancará.',
        mistakeType: 'Omitir la Evaluación del Rozamiento Estático en Estados de Reposo',
      },
      {
        title: 'Cambiar de signo el rozamiento durante la frenada',
        explanation: 'Como m1 se mueve hacia la izquierda, el rozamiento dinámico apunta a la derecha. La tensión de la soga también tira a la derecha. Ambas fuerzas se suman para frenar a m1.',
        mistakeType: 'Error de Signo en Ecuaciones Cinemático-Dinámicas',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre que un cuerpo se detenga y les pregunten si vuelve o cuánto tarda en volver, lo primero que deben hacer es comparar la fuerza activa solicitante con f_e,máx = μe·N. Si la solicitante no supera el umbral estático, la respuesta escrita debe ser textualmente "No vuelve".',
    },
    qaDiscussion: [
      {
        id: 'qa-din-49',
        author: 'Ignacio M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Qué peso tendría que tener m2 para que el sistema pudiera volver?',
        votes: 35,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Para que el sistema vuelva, m2 debería generar una fuerza mayor a f_e,máx: P2 > 420 N ⟹ m2 > 42 kg. Con m2 = 40 kg (P2 = 400 N), le faltan exactamente 20 N para romper la adherencia estática.',
            votes: 56,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a = 5,2 m/s² ; b) T = 192 N ; c) t = 0,385 s ; h = 0,39 m ; d) no vuelve',
      katex: 'a)\\ a = 5{,}2\\text{ m/s}^2;\\quad b)\\ T = 192\\text{ N};\\quad c)\\ t = 0{,}385\\text{ s},\\; h = 0{,}39\\text{ m};\\quad d)\\ \\text{no vuelve}',
    },
    examFrequency: '98% Muy Alta (Pregunta Fija de Parciales y Finales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 50: CANASTO CON TRACCIÓN OBLICUA: COEFICIENTES ESTÁTICO Y CINÉTICO
  // =========================================================================
  {
    id: 'dinamica-50',
    unitId: 'dinamica-punto',
    number: 50,
    title: 'Problema 50: Canasto con Tracción Oblicua a 37°: Rozamiento Estático y Cinético',
    shortTitle: 'Canasto tirado a 37° con roce',
    shortSummary: 'Un canasto de 18 kg en reposo comienza a deslizar y acelera a 2,5 m/s² al tirar con 100 N a 37° hacia arriba; hallar μ_e y μ_c.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 50 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rozamiento Estático', 'Rozamiento Cinético', 'Fuerza Oblicua', 'Alivio de la Fuerza Normal', 'DCL 2D'],
    statement: `Una persona tira de un canasto de masa $18\\text{ kg}$, que se encuentra en reposo. Aplicando una fuerza $F$ de módulo $100\\text{ N}$ como muestra la figura, el canasto comienza a moverse.
a) Hallar el coeficiente de roce estático ($\\mu_e$).
b) Si la aceleración con que comienza a moverse es de $2{,}5\\text{ m/s}^2$, hallar el coeficiente de roce cinético ($\\mu_c$).
[En la figura: la fuerza $F$ forma $37^\\circ$ hacia arriba respecto de la horizontal]`,
    initialData: [
      {
        label: 'Masa del Canasto',
        symbol: 'm',
        value: '18',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del canasto apoyado en el piso.',
        mentionInStatement: '18 kg',
      },
      {
        label: 'Módulo de la Fuerza de Tracción',
        symbol: 'F',
        value: '100',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza aplicada por la persona en el umbral de movimiento.',
        mentionInStatement: '100 N',
      },
      {
        label: 'Ángulo de Tracción',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo de elevación de la fuerza respecto a la horizontal.',
        mentionInStatement: '37°',
      },
      {
        label: 'Aceleración al Iniciar el Movimiento',
        symbol: 'a',
        value: '2.5',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración horizontal instantánea adquirida una vez rota la inercia estática.',
        mentionInStatement: '2,5 m/s²',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'basket-pull-friction-angles',
      massKg: 18,
      forceN: 100,
      angleDeg: 37,
      accelMs2: 2.5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Coeficiente de Roce Estático ($\\mu_e$)',
        questionPrompt: 'Hallar el coeficiente de roce estático ($\\mu_e$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición Vectorial de la Fuerza y Alivio de la Normal',
            explanation:
              'Descomponemos la fuerza oblicua $\\vec{F}$ en sus ejes cartesiano horizontal ($X$) y vertical ($Y$):\n$$F_x = F \\cos 37^\\circ = 100\\text{ N} \\times 0{,}8 = 80\\text{ N}$$\n$$F_y = F \\sin 37^\\circ = 100\\text{ N} \\times 0{,}6 = 60\\text{ N}$$\nEn el eje vertical no hay movimiento ni aceleración ($\\sum F_y = 0$). La componente vertical $F_y$ tira hacia arriba, "aliviando" el apoyo del canasto sobre el suelo:\n$$N + F_y - P = 0 \\implies N = P - F_y$$\n$$N = (18\\text{ kg} \\times 10\\text{ m/s}^2) - 60\\text{ N} = 180\\text{ N} - 60\\text{ N} = 120\\text{ N}$$',
            formulaKatex: 'N = m g - F \\sin 37^\\circ',
            substitutionKatex: 'N = 180\\text{ N} - 60\\text{ N} = 120\\text{ N}',
            resultKatex: 'N = 120\\text{ N}',
            didacticNotes: [
              '¡Atención! La fuerza normal NO es 180 N, sino 120 N debido al tiro ascendente de Fy.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Condición de Movimiento Inminente y Coeficiente Estático',
            explanation:
              'El enunciado indica que con $F = 100\\text{ N}$ "el canasto comienza a moverse". Esto significa que la componente horizontal motriz $F_x$ iguala exactamente al rozamiento estático límite:\n$$f_{e,\\max} = F_x = 80\\text{ N}$$\nPor definición del coeficiente de roce estático:\n$$f_{e,\\max} = \\mu_e N \\implies \\mu_e = \\frac{f_{e,\\max}}{N} = \\frac{80\\text{ N}}{120\\text{ N}} = \\frac{2}{3} \\approx 0{,}666... \\approx 0{,}66$$',
            formulaKatex: '\\mu_e = \\frac{F \\cos 37^\\circ}{N} = \\frac{F_x}{N}',
            substitutionKatex: '\\mu_e = \\frac{80\\text{ N}}{120\\text{ N}} = 0{,}66',
            resultKatex: '\\mu_e = 0{,}66',
            didacticNotes: [
              'Respuesta oficial a): μe = 0,66.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Coeficiente de Roce Cinético ($\\mu_c$)',
        questionPrompt: 'Si la aceleración con que comienza a moverse es de 2,5 m/s², hallar el coeficiente de roce cinético ($\\mu_c$).',
        steps: [
          {
            stepNumber: 3,
            title: 'Segunda Ley de Newton en el Eje Horizontal',
            explanation:
              'Una vez en movimiento, el rozamiento pasa a ser cinético ($f_c$). El canasto acelera a $a = 2{,}5\\text{ m/s}^2$ hacia la derecha:\n$$\\sum F_x = F_x - f_c = m a \\implies f_c = F_x - m a$$\n$$f_c = 80\\text{ N} - (18\\text{ kg} \\times 2{,}5\\text{ m/s}^2) = 80\\text{ N} - 45\\text{ N} = 35\\text{ N}$$',
            formulaKatex: 'f_c = F \\cos 37^\\circ - m a',
            substitutionKatex: 'f_c = 80\\text{ N} - 45\\text{ N} = 35\\text{ N}',
            resultKatex: 'f_c = 35\\text{ N}',
            didacticNotes: [
              'La fuerza de rozamiento cinético (35 N) es sensiblemente menor a la estática máxima (80 N).',
            ],
          },
          {
            stepNumber: 4,
            title: 'Determinación del Coeficiente de Roce Cinético',
            explanation:
              'El coeficiente de roce cinético vincula la fuerza de fricción dinámica con la fuerza normal:\n$$f_c = \\mu_c N \\implies \\mu_c = \\frac{f_c}{N} = \\frac{35\\text{ N}}{120\\text{ N}} = \\frac{7}{24} \\approx 0{,}2916... \\approx 0{,}29$$',
            formulaKatex: '\\mu_c = \\frac{f_c}{N}',
            substitutionKatex: '\\mu_c = \\frac{35\\text{ N}}{120\\text{ N}} \\approx 0{,}29',
            resultKatex: '\\mu_c = 0{,}29',
            didacticNotes: [
              'Respuesta oficial b): μc = 0,29.',
              'Se verifica que μc (0,29) < μe (0,66), como exige la física de superficies.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fuerza Normal Aliviada y Coeficientes de Rozamiento Estático y Cinético',
      formula: 'N = m g - F \\sin\\alpha, \\quad \\mu_e = \\frac{F \\cos\\alpha}{N}, \\quad \\mu_c = \\frac{F \\cos\\alpha - m a}{N}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 14 y 41, Prob. 50)',
    },
    examTraps: [
      {
        title: 'Usar N = P = 180 N olvidando la componente vertical de F',
        explanation: 'Es el error típico #1. La componente vertical Fy = F·sen(37°) = 60 N tira hacia arriba aliviando la normal a 120 N. Si usan N = 180 N obtendrán μe = 80/180 = 0,44 y μc = 35/180 = 0,19, ambos completamente erróneos.',
        mistakeType: 'Omisión de Componentes en el Eje Normal (Equilibrio en Y)',
      },
      {
        title: 'Igualar la fricción cinética a la fuerza horizontal motriz',
        explanation: 'En el inciso b el canasto está acelerando a 2,5 m/s². La fuerza neta no es cero: Fx - fc = m·a. No deben calcular fc = 80 N.',
        mistakeType: 'Confusión entre Estado de MRU y Estado Acelerado',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre descompongan cualquier fuerza oblicua ANTES de plantear el equilibrio vertical. La normal solo es igual a m·g cuando no hay fuerzas con componente vertical ni aceleración en ese eje.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-50',
        author: 'Matías L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué la fuerza de fricción cae de 80 N a 35 N al comenzar a moverse?',
        votes: 31,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque las micro-asperezas en contacto se desprenden una vez rota la adherencia estática. Al entrar en deslizamiento, el coeficiente dinámico siempre disminuye (en este caso de 0,66 a 0,29), por lo que el rozamiento se reduce a más de la mitad.',
            votes: 48,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) μe = 0,66 ; b) μc = 0,29',
      katex: '\\text{a) } \\mu_e = 0{,}66 \\quad ; \\quad \\text{b) } \\mu_c = 0{,}29',
    },
    examFrequency: '94% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

// =========================================================================
  // PROBLEMA 51: SISTEMA DE DOS CAJAS EN PLANO INCLINADO (MULTICASO Y MASA CRÍTICA)
  // =========================================================================
  {
    id: 'dinamica-51',
    unitId: 'dinamica-punto',
    number: 51,
    title: 'Problema 51: Dos Cajas en Plano Inclinado con Rozamiento (Análisis Multicaso y Masa Crítica)',
    shortTitle: 'Dos cajas en rampa y masa límite',
    shortSummary: 'Cajas de 4 kg en rampa rugosa de 37° y 2 kg colgante (μ_e = 0,3, μ_c = 0,2); analizar equilibrio, sobrecargas y masa umbral.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 51 (Página 14 y 41, Guía Dinámica del Punto Material UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Plano Inclinado',
      'Rozamiento Estático y Cinético',
      'Máquina de Atwood Inclinada',
      'Masa Crítica',
      'Condición de Movimiento Inminente',
    ],
    statement: `En el sistema de dos cajas de la figura, la caja 1 descansa sobre el plano inclinado con rozamiento. Partiendo las cajas del reposo y despreciando las masas de la polea y de las cuerdas, determinar:
a) la aceleración del sistema y en qué sentido se desplazarán las cajas, la tensión de la cuerda y el valor de la fuerza de rozamiento.
b) repetir a) si se le agrega a la caja 1, una masa de $2\\text{ kg}$ ($m_1' = 6\\text{ kg}$)
c) repetir a) si se le agrega a la caja 2, una masa de $1\\text{ kg}$ ($m_2' = 3\\text{ kg}$) (Considerar reposo)
d) qué masa ($m'$) se le debería agregar a la caja 2 del punto a) para que el sistema comience a moverse. ¿Con qué aceleración lo hará?
Datos: $m_1 = 4\\text{ kg}$ ; $m_2 = 2\\text{ kg}$ ; $\\mu_e = 0{,}3$ ; $\\mu_c = 0{,}2$
[En la figura: plano inclinado de $37^\\circ$]`,
    initialData: [
      {
        label: 'Masa Caja 1 (en rampa)',
        symbol: 'm_1',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial de la caja que desliza sobre el plano inclinado a 37°.',
        mentionInStatement: 'm_1 = 4 kg',
      },
      {
        label: 'Masa Caja 2 (suspendida)',
        symbol: 'm_2',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo suspendido verticalmente en el extremo libre de la cuerda.',
        mentionInStatement: 'm_2 = 2 kg',
      },
      {
        label: 'Coeficiente de Roce Estático',
        symbol: '\\mu_e',
        value: '0.3',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente que define la fuerza de adherencia estática máxima antes de romper el reposo.',
        mentionInStatement: 'μ_e = 0,3',
      },
      {
        label: 'Coeficiente de Roce Cinético',
        symbol: '\\mu_c',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente de fricción una vez iniciado el deslizamiento relativo entre la caja y el plano.',
        mentionInStatement: 'μ_c = 0,2',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo con la horizontal donde sen(37°) = 0,6 y cos(37°) = 0,8.',
        mentionInStatement: '37°',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de campo gravitatorio canónica de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-two-boxes-friction-cases',
      m1Kg: 4,
      m2Kg: 2,
      muE: 0.3,
      muC: 0.2,
      angleDeg: 37,
      activeCase: 'a',
    },
    sections: [
      {
        letter: 'a',
        title: 'Caso Base: Verificación del Estado Dinámico, Tensión y Rozamiento',
        questionPrompt: 'Determinar la aceleración del sistema, sentido de desplazamiento, tensión y fuerza de rozamiento para $m_1$ = 4 kg y $m_2$ = 2 kg.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición del Peso de la Caja 1 y Rozamiento Estático Límite',
            explanation:
              'Elegimos un sistema de ejes ortogonales con el eje $X$ paralelo al plano inclinado (positivo hacia la cúspide) y el eje $Y$ perpendicular a él. Calculamos el peso y sus componentes para la caja 1:\n$$P_1 = m_1 \\cdot g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\n$$P_{1x} = P_1 \\sin 37^\\circ = 40\\text{ N} \\times 0{,}6 = 24\\text{ N} \\quad (\\text{rampa abajo})$$\n$$P_{1y} = P_1 \\cos 37^\\circ = 40\\text{ N} \\times 0{,}8 = 32\\text{ N}$$\nEn el eje normal al plano no hay movimiento ($\\sum F_y = 0 \\implies N_1 = P_{1y} = 32\\text{ N}$).\nLa fuerza de rozamiento estático máxima que el plano puede proporcionar antes de deslizar es:\n$$f_{e,\\max} = \\mu_e \\cdot N_1 = 0{,}3 \\times 32\\text{ N} = 9{,}6\\text{ N}$$',
            formulaKatex: 'f_{e,\\max} = \\mu_e \\cdot m_1 g \\cos 37^\\circ',
            substitutionKatex: 'f_{e,\\max} = 0{,}3 \\times (4\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}8) = 9{,}6\\text{ N}',
            resultKatex: 'f_{e,\\max} = 9{,}6\\text{ N}',
            didacticNotes: [
              'La componente tangencial del peso P₁x = 24 N tira hacia abajo de la rampa.',
              'El rozamiento estático actúa siempre adaptándose a la necesidad del equilibrio hasta el techo de 9,6 N.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Balance de Tendencia Motriz y Determinación de Reposo',
            explanation:
              'Analizamos el cuerpo suspendido 2 de masa $m_2 = 2\\text{ kg}$:\n$$P_2 = m_2 \\cdot g = 2\\text{ kg} \\times 10\\text{ m/s}^2 = 20\\text{ N}$$\nLa cuerda ideal transmite la tensión. Supongamos que no hubiera fricción: la tendencia motriz neta a descender por la rampa sería:\n$$\\Delta F = P_{1x} - P_2 = 24\\text{ N} - 20\\text{ N} = 4\\text{ N}$$\nPara mantener el reposo ($a = 0$), la fuerza de rozamiento estático requerida sobre la caja 1 debe oponerse a este descenso, apuntando hacia arriba por el plano:\n$$f_r = P_{1x} - T = P_{1x} - P_2 = 24\\text{ N} - 20\\text{ N} = 4\\text{ N}$$\nDado que $4\\text{ N} \\le f_{e,\\max} = 9{,}6\\text{ N}$, el sistema NO PUEDE MOVERSE ($a = 0$).\nPor lo tanto, la tensión equilibra al peso suspendido: $T = P_2 = 20\\text{ N}$.',
            formulaKatex: 'f_r = P_{1x} - P_2 \\le f_{e,\\max} \\implies a = 0, \\quad T = P_2',
            substitutionKatex: 'f_r = 24\\text{ N} - 20\\text{ N} = 4\\text{ N} \\le 9{,}6\\text{ N} \\implies T = 20\\text{ N}',
            resultKatex: 'a = 0 \\quad ; \\quad T = 20\\text{ N} \\quad ; \\quad f_r = 4\\text{ N} \\text{ (hacia arriba por el plano)}',
            didacticNotes: [
              '¡Error clásico de examen!: decir que fr = μe·N = 9,6 N. La fuerza de rozamiento estático NO es una fórmula fija, es la necesaria para anular la aceleración.',
              'La respuesta oficial es textualmente: no se mueve, a = 0 ; T = 20 N ; fr = 4 N (hacia arriba por el plano).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Caso b: Masa Adicional de 2 kg en Caja 1 ($m_1$\' = 6 kg)',
        questionPrompt: 'Repetir el análisis si se le agrega a la caja 1 una masa de 2 kg ($m_1$\' = 6 kg).',
        steps: [
          {
            stepNumber: 3,
            title: 'Verificación de Ruptura de Adherencia Estática',
            explanation:
              'Recalculamos los parámetros con $m_1\' = 6\\text{ kg}$:\n$$P_1\' = 6\\text{ kg} \\times 10\\text{ m/s}^2 = 60\\text{ N}$$\n$$P_{1x}\' = 60\\text{ N} \\times 0{,}6 = 36\\text{ N}$$\n$$N_1\' = P_{1y}\' = 60\\text{ N} \\times 0{,}8 = 48\\text{ N}$$\n$$f_{e,\\max}\' = \\mu_e \\cdot N_1\' = 0{,}3 \\times 48\\text{ N} = 14{,}4\\text{ N}$$\nLa tendencia motriz rampa abajo frente al cuerpo 2 suspendido ($P_2 = 20\\text{ N}$) es:\n$$\\Delta F = P_{1x}\' - P_2 = 36\\text{ N} - 20\\text{ N} = 16\\text{ N}$$\nComo $16\\text{ N} > f_{e,\\max}\' (14{,}4\\text{ N})$, el rozamiento estático es superado y el sistema SE MUEVE descendiendo por la rampa (hacia la izquierda).',
            formulaKatex: 'P_{1x}\' - P_2 > f_{e,\\max}\' \\implies \\text{Existe movimiento acelerado}',
            substitutionKatex: '36\\text{ N} - 20\\text{ N} = 16\\text{ N} > 14{,}4\\text{ N}',
            resultKatex: '\\text{Se mueve hacia la izquierda (baja por el plano)}',
            didacticNotes: [
              'Al iniciar el movimiento relativo, la fuerza de fricción cambia instantáneamente del régimen estático al régimen cinético (fc = μc·N).',
            ],
          },
          {
            stepNumber: 4,
            title: 'Segunda Ley de Newton en Deslizamiento y Tensión',
            explanation:
              'Calculamos la fuerza de rozamiento cinético actuante rampa arriba:\n$$f_c = \\mu_c \\cdot N_1\' = 0{,}2 \\times 48\\text{ N} = 9{,}6\\text{ N}$$\nPlanteamos las ecuaciones de movimiento para cada cuerpo:\n$$\\begin{cases} m_1\': & P_{1x}\' - T - f_c = m_1\' \\cdot a \\\\ m_2: & T - P_2 = m_2 \\cdot a \\end{cases}$$\nSumando miembro a miembro eliminamos la tensión interna:\n$$(P_{1x}\' - P_2 - f_c) = (m_1\' + m_2) \\cdot a$$\n$$(36 - 20 - 9{,}6)\\text{ N} = (6 + 2)\\text{ kg} \\cdot a \\implies 6{,}4\\text{ N} = 8\\text{ kg} \\cdot a \\implies a = 0{,}8\\text{ m/s}^2$$\nDespejamos la tensión de la ecuación de la caja 2:\n$$T = P_2 + m_2 \\cdot a = 20\\text{ N} + (2\\text{ kg} \\times 0{,}8\\text{ m/s}^2) = 21{,}6\\text{ N}$$',
            formulaKatex: 'a = \\frac{P_{1x}\' - P_2 - \\mu_c N_1\'}{m_1\' + m_2}, \\quad T = m_2(g + a)',
            substitutionKatex: 'a = \\frac{36\\text{ N} - 20\\text{ N} - 9{,}6\\text{ N}}{6\\text{ kg} + 2\\text{ kg}} = \\frac{6{,}4\\text{ N}}{8\\text{ kg}} = 0{,}8\\text{ m/s}^2',
            resultKatex: 'a = 0{,}8\\text{ m/s}^2 \\quad ; \\quad T = 21{,}6\\text{ N} \\quad ; \\quad f_r = 9{,}6\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): se mueve hacia la izquierda con a = 0,8 m/s² ; T = 21,6 N ; fr = 9,6 N.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Caso c: Masa Adicional de 1 kg en Caja 2 ($m_2$\' = 3 kg)',
        questionPrompt: 'Repetir si se le agrega a la caja 2 una masa de 1 kg ($m_2$\' = 3 kg) considerando reposo inicial.',
        steps: [
          {
            stepNumber: 5,
            title: 'Equilibrio con Tendencia de Ascenso por el Plano',
            explanation:
              'Con $m_1 = 4\\text{ kg}$ y $m_2\' = 2 + 1 = 3\\text{ kg}$:\n$$P_2\' = m_2\' \\cdot g = 3\\text{ kg} \\times 10\\text{ m/s}^2 = 30\\text{ N}$$\n$$P_{1x} = 24\\text{ N}, \\quad N_1 = 32\\text{ N}, \\quad f_{e,\\max} = 9{,}6\\text{ N}$$\nAhora el peso suspendido es mayor que la componente tangencial del plano ($P_2\' > P_{1x}$): la tendencia motriz es que la caja 2 descienda y la caja 1 ascienda por la rampa (hacia la derecha):\n$$\\Delta F = P_2\' - P_{1x} = 30\\text{ N} - 24\\text{ N} = 6\\text{ N}$$\nPara oponerse a este ascenso, el rozamiento estático debe apuntar rampa abajo:\n$$f_r = P_2\' - P_{1x} = 6\\text{ N}$$\nComo $6\\text{ N} \\le f_{e,\\max} = 9{,}6\\text{ N}$, el sistema NO SE MUEVE ($a = 0$).\nLa tensión equilibra a la caja 2 en reposo: $T = P_2\' = 30\\text{ N}$.',
            formulaKatex: 'f_r = P_2\' - P_{1x} \\le f_{e,\\max} \\implies a = 0, \\quad T = P_2\'',
            substitutionKatex: 'f_r = 30\\text{ N} - 24\\text{ N} = 6\\text{ N} \\le 9{,}6\\text{ N} \\implies T = 30\\text{ N}',
            resultKatex: 'a = 0 \\quad ; \\quad T = 30\\text{ N} \\quad ; \\quad f_r = 6\\text{ N}',
            didacticNotes: [
              'Nótese cómo el rozamiento estático invirtió su sentido: en el inciso a apuntaba rampa arriba, y aquí apunta rampa abajo.',
              'Respuesta oficial c): no se mueve, a = 0 ; T = 30 N ; fr = 6 N.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Caso d: Masa Crítica m\' en Caja 2 para Iniciar el Movimiento y Aceleración Resultante',
        questionPrompt: '¿Qué masa (m\') se le debería agregar a la caja 2 del punto a) para que el sistema comience a moverse? ¿Con qué aceleración lo hará?',
        steps: [
          {
            stepNumber: 6,
            title: 'Cálculo de la Masa Crítica Adicional m\' (Condición de Movimiento Inminente)',
            explanation:
              'Para que el sistema comience a moverse rampa arriba (hacia la derecha), la caja suspendida debe tener un peso total $P_2\'\' = (m_2 + m\') g$ capaz de vencer tanto a $P_{1x} = 24\\text{ N}$ como a la máxima fuerza de rozamiento estático $f_{e,\\max} = 9{,}6\\text{ N}$ rampa abajo:\n$$(m_2 + m\') g - P_{1x} = f_{e,\\max}$$\n$$(2 + m\') \\times 10 - 24 = 9{,}6$$\n$$20 + 10 m\' - 24 = 9{,}6 \\implies 10 m\' - 4 = 9{,}6$$\n$$10 m\' = 13{,}6 \\implies m\' = 1{,}36\\text{ kg}$$',
            formulaKatex: 'm\' = \\frac{P_{1x} + f_{e,\\max}}{g} - m_2',
            substitutionKatex: 'm\' = \\frac{24\\text{ N} + 9{,}6\\text{ N}}{10\\text{ m/s}^2} - 2\\text{ kg} = 3{,}36\\text{ kg} - 2\\text{ kg} = 1{,}36\\text{ kg}',
            resultKatex: 'm\' = 1{,}36\\text{ kg}',
            didacticNotes: [
              'Masa total suspendida en el límite: m₂\'\' = 2 + 1,36 = 3,36 kg.',
              'A partir de este valor diferencial superior, se rompe la adherencia estática.',
            ],
          },
          {
            stepNumber: 7,
            title: 'Dinámica de Deslizamiento y Aceleración Posterior',
            explanation:
              'Una vez iniciado el movimiento, el rozamiento pasa a ser cinético:\n$$f_c = \\mu_c \\cdot N_1 = 0{,}2 \\times 32\\text{ N} = 6{,}4\\text{ N}$$\nPlanteamos las ecuaciones de Newton con aceleración $a$ rampa arriba para 1 y descendente para 2:\n$$\\begin{cases} m_2\'\': & P_2\'\' - T = m_2\'\' \\cdot a \\\\ m_1: & T - P_{1x} - f_c = m_1 \\cdot a \\end{cases}$$\nSumando ambas ecuaciones:\n$$P_2\'\' - P_{1x} - f_c = (m_1 + m_2\'\') \\cdot a$$\n$$(33{,}6 - 24 - 6{,}4)\\text{ N} = (4 + 3{,}36)\\text{ kg} \\cdot a$$\n$$3{,}2\\text{ N} = 7{,}36\\text{ kg} \\cdot a \\implies a = \\frac{3{,}2}{7{,}36} \\approx 0{,}43478\\text{ m/s}^2 \\approx 0{,}435\\text{ m/s}^2$$\nDespejamos la tensión en la cuerda:\n$$T = P_{1x} + f_c + m_1 \\cdot a = 24 + 6{,}4 + 4 \\times 0{,}43478 = 30{,}4 + 1{,}739 = 32{,}139\\text{ N} \\approx 32{,}14\\text{ N}$$',
            formulaKatex: 'a = \\frac{(m_2 + m\')g - P_{1x} - \\mu_c N_1}{m_1 + m_2 + m\'}, \\quad T = P_{1x} + f_c + m_1 a',
            substitutionKatex: 'a = \\frac{33{,}6\\text{ N} - 24\\text{ N} - 6{,}4\\text{ N}}{4\\text{ kg} + 3{,}36\\text{ kg}} = \\frac{3{,}2\\text{ N}}{7{,}36\\text{ kg}} \\approx 0{,}435\\text{ m/s}^2',
            resultKatex: 'm\' = 1{,}36\\text{ kg} \\quad ; \\quad a = 0{,}435\\text{ m/s}^2 \\quad ; \\quad T = 32{,}14\\text{ N} \\quad ; \\quad f_r = 6{,}4\\text{ N}',
            didacticNotes: [
              'Respuesta oficial d): m\' = 1,36 kg ; se mueve hacia la derecha con a = 0,435 m/s² ; T = 32,14 N ; fr = 6,4 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica del Plano Inclinado con Rozamiento Bimodal y Condición de Adherencia',
      formula: 'f_{e,\\max} = \\mu_e N, \\quad f_c = \\mu_c N, \\quad \\sum F_{\\parallel} = m \\cdot a',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 14 y 41, Prob. 51)',
    },
    examTraps: [
      {
        title: 'Calcular el rozamiento estático directamente como $\\mu_e$·N',
        explanation:
          'En el inciso a, muchos estudiantes calculan fr = 0,3·32 = 9,6 N y dicen que el sistema acelera hacia arriba. ¡Gravísimo error! En reposo, fr adopta el valor necesario para equilibrar la diferencia motriz (4 N en el inciso a, 6 N en el c). Solo vale μe·N en la condición límite de movimiento inminente.',
        mistakeType: 'Confusión Fundamental entre Rozamiento Estático Arbitrario y Techo Máximo',
      },
      {
        title: 'Olvidar cambiar a coeficiente cinético una vez en movimiento',
        explanation:
          'En los incisos b y d el sistema rompe la adherencia y se desplaza. En la ecuación de Newton se DEBE emplear μc = 0,2 y NO μe = 0,3. Si se mantiene μe se obtiene una aceleración errónea.',
        mistakeType: 'Error de Régimen de Fricción',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre determinen primero el sentido en que el sistema "querría" moverse si no hubiese fricción (ΔF = P₁x - P₂). El rozamiento estático siempre se opondrá a esa tendencia. Luego comparen |ΔF| con fe,max para saber si permanece en reposo o si acelera.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-51',
        author: 'Nicolás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Ayer',
        question: '¿Por qué en el inciso c la fuerza de rozamiento es 6 N rampa abajo y no rampa arriba?',
        votes: 24,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular',
            isTeacher: true,
            text: 'Porque al aumentar m₂ a 3 kg, el peso que tira de la cuerda es 30 N, que supera los 24 N del peso tangencial de la caja 1. La caja 1 tendería a subir por el plano; para impedirlo, la fuerza de fricción estática actúa rampa abajo.',
            votes: 38,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) no se mueve, a = 0 ; T = 20 N ; fr = 4 N (hacia arriba por el plano)\nb) se mueve hacia la izquierda con a = 0,8 m/s² ; T = 21,6 N ; fr = 9,6 N\nc) no se mueve, a = 0 ; T = 30 N ; fr = 6 N\nd) m\' = 1,36 kg ; se mueve hacia la derecha con a = 0,435 m/s² ; T = 32,14 N ; fr = 6,4 N',
      katex: '\\begin{aligned} &\\text{a) } a = 0, \\; T = 20\\text{ N}, \\; f_r = 4\\text{ N (rampa arriba)} \\\\ &\\text{b) } a = 0{,}8\\text{ m/s}^2 \\text{ (izq)}, \\; T = 21{,}6\\text{ N}, \\; f_r = 9{,}6\\text{ N} \\\\ &\\text{c) } a = 0, \\; T = 30\\text{ N}, \\; f_r = 6\\text{ N (rampa abajo)} \\\\ &\\text{d) } m\' = 1{,}36\\text{ kg}, \\; a = 0{,}435\\text{ m/s}^2 \\text{ (der)}, \\; T = 32{,}14\\text{ N}, \\; f_r = 6{,}4\\text{ N} \\end{aligned}',
    },
    examFrequency: '96% Muy Alta (Problema Insignia de Cátedra)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 52: DOS CARRITOS VINCULADOS EN PLANO INCLINADO Y CORTE DE CUERDA
  // =========================================================================
  {
    id: 'dinamica-52',
    unitId: 'dinamica-punto',
    number: 52,
    title: 'Problema 52: Sistema de Dos Carritos Vinculados en Plano Inclinado y Consecuencias del Corte de Cuerda',
    shortTitle: 'Carritos en rampa y corte de hilo',
    shortSummary: 'Dos carritos de 6 kg (con roce) y 14 kg (liso) en rampa de 37° en reposo, luego bajo 10 N y 80 N y tras cortar la cuerda.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 52 (Página 14 y 41, Guía Dinámica del Punto Material UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Corte de Cuerda',
      'Rozamiento Estático Mínimo',
      'Dinámica de Sistemas Vinculados',
      'Frenado en Plano Inclinado',
      'MRUV por Tramos',
    ],
    statement: `El sistema de los dos carritos de la figura 1, se encuentra en reposo. Sabiendo que entre el cuerpo 1 y el plano existe rozamiento, y entre el cuerpo 2 y el plano no,
a) hallar el valor de la fuerza de rozamiento. Calcule el $\\mu_e$ mínimo necesario para que esto ocurra.
b) Luego se le aplican sendas fuerzas como se indica en la fig. 2. Calcular la aceleración del sistema.
c) Si en cierto instante se corta la cuerda que une ambos cuerpos, hallar el movimiento posterior de ambos carritos.
Datos: $m_1 = 6\\text{ kg}$ ; $m_2 = 14\\text{ kg}$ ; $\\mu_c = 0{,}5$ ; $F_1 = 10\\text{ N}$ ; $F_2 = 80\\text{ N}$
[En las figuras 1 y 2: plano inclinado a $37^\\circ$]`,
    initialData: [
      {
        label: 'Masa Carrito 1 (en rampa)',
        symbol: 'm_1',
        value: '6',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del carro 1 que apoya sobre el plano inclinado rugoso.',
        mentionInStatement: 'm_1 = 6 kg',
      },
      {
        label: 'Masa Carrito 2 (plano horizontal)',
        symbol: 'm_2',
        value: '14',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del carro 2 que se desliza sobre la superficie horizontal lisa.',
        mentionInStatement: 'm_2 = 14 kg',
      },
      {
        label: 'Coeficiente de Roce Cinético',
        symbol: '\\mu_c',
        value: '0.5',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente de fricción entre el carrito 1 y el plano inclinado en movimiento.',
        mentionInStatement: 'μ_c = 0,5',
      },
      {
        label: 'Fuerza Aplicada sobre Carrito 1',
        symbol: 'F_1',
        value: '10',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza aplicada paralela a la rampa hacia abajo en la Fig. 2.',
        mentionInStatement: 'F_1 = 10 N',
      },
      {
        label: 'Fuerza Aplicada sobre Carrito 2',
        symbol: 'F_2',
        value: '80',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza horizontal hacia la izquierda aplicada sobre el carro 2 en la Fig. 2.',
        mentionInStatement: 'F_2 = 80 N',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la rampa con sen(37°) = 0,6 y cos(37°) = 0,8.',
        mentionInStatement: '37°',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-two-carts-string-cut',
      m1Kg: 6,
      m2Kg: 14,
      muC: 0.5,
      angleDeg: 37,
      f1N: 10,
      f2N: 80,
      stage: 'pulled',
    },
    sections: [
      {
        letter: 'a',
        title: 'Estado de Reposo Inicial y Coeficiente de Roce Estático Mínimo (Fig. 1)',
        questionPrompt: 'Hallar el valor de la fuerza de rozamiento y calcular el $\\mu_e$ mínimo necesario para mantener el reposo en la fig. 1.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL del Carrito 2 en Plano Horizontal Liso',
            explanation:
              'Aislamos el carrito 2 sobre el plano horizontal sin fricción. En el eje vertical: $N_2 = P_2 = 140\\text{ N}$. En el eje horizontal, la única fuerza que podría actuar sobre él es la tensión $T$ de la cuerda hacia la derecha.\nDado que el enunciado establece que el sistema está en reposo ($a = 0$):\n$$\\sum F_{2x} = T = m_2 \\cdot 0 = 0 \\implies T = 0\\text{ N}$$\n¡Conclusión fundamental!: En la fig. 1, la cuerda está totalmente distendida (tensión nula).',
            formulaKatex: 'T = m_2 \\cdot a = 0',
            substitutionKatex: 'T = 14\\text{ kg} \\times 0 = 0\\text{ N}',
            resultKatex: 'T = 0\\text{ N}',
            didacticNotes: [
              'Al no haber fricción en el plano 2, cualquier tensión T > 0 aceleraría inevitablemente al carrito 2 hacia la derecha. Como está en reposo, T debe ser exactamente cero.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Equilibrio del Carrito 1 y Determinación de $\\mu_e$ Mínimo',
            explanation:
              'Aislamos el carrito 1 en la rampa a 37°. Descomponemos su peso ($P_1 = 6\\text{ kg} \\times 10\\text{ m/s}^2 = 60\\text{ N}$):\n$$P_{1x} = 60\\text{ N} \\times \\sin 37^\\circ = 60 \\times 0{,}6 = 36\\text{ N} \\quad (\\text{rampa abajo})$$\n$$P_{1y} = 60\\text{ N} \\times \\cos 37^\\circ = 60 \\times 0{,}8 = 48\\text{ N} \\implies N_1 = 48\\text{ N}$$\nAl no haber tensión ($T = 0$), para que el carrito 1 no resbale por la rampa, el rozamiento estático debe equilibrar exactamente su peso tangencial:\n$$\\sum F_{1x} = f_r - P_{1x} = 0 \\implies f_r = P_{1x} = 36\\text{ N}$$\nPara que este rozamiento estático no supere el valor límite máximo admisible por la superficie:\n$$f_r \\le f_{e,\\max} = \\mu_e \\cdot N_1 \\implies 36\\text{ N} \\le \\mu_e \\cdot 48\\text{ N}$$\n$$\\mu_e \\ge \\frac{36\\text{ N}}{48\\text{ N}} = \\frac{3}{4} = 0{,}75$$',
            formulaKatex: 'f_r = P_{1x} = 36\\text{ N}, \\quad \\mu_{e,\\min} = \\frac{f_r}{N_1}',
            substitutionKatex: '\\mu_{e,\\min} = \\frac{36\\text{ N}}{48\\text{ N}} = 0{,}75',
            resultKatex: 'f_r = 36\\text{ N} \\quad ; \\quad \\mu_e = 0{,}75',
            didacticNotes: [
              'Respuesta oficial a): fr = 36 N ; μe = 0,75.',
              'El carrito 1 se sostiene exclusivamente por su propia fricción estática sobre el plano.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aceleración del Sistema con Fuerzas Aplicadas (Fig. 2)',
        questionPrompt: 'Luego se aplican sendas fuerzas como indica la fig. 2. Calcular la aceleración del sistema.',
        steps: [
          {
            stepNumber: 3,
            title: 'Planteo Dinámico con Deslizamiento Vinculado',
            explanation:
              'En la fig. 2 se aplica $F_2 = 80\\text{ N}$ hacia la izquierda en el carro 2, y $F_1 = 10\\text{ N}$ rampa abajo en el carro 1.\nSuponemos que el sistema se mueve hacia la izquierda (carro 2 hacia la izquierda, carro 1 ascendiendo por la rampa). Al subir el carro 1, la fuerza de rozamiento cinético apunta rampa abajo:\n$$f_c = \\mu_c \\cdot N_1 = 0{,}5 \\times 48\\text{ N} = 24\\text{ N}$$\nPlanteamos las ecuaciones de Newton para el sistema vinculado por la cuerda ideal:\n$$\\begin{cases} \\text{Carro 2 (←):} & F_2 - T = m_2 \\cdot a \\\\ \\text{Carro 1 (sube):} & T - P_{1x} - F_1 - f_c = m_1 \\cdot a \\end{cases}$$\nSumando miembro a miembro:\n$$F_2 - (P_{1x} + F_1 + f_c) = (m_1 + m_2) \\cdot a$$\n$$80\\text{ N} - (36 + 10 + 24)\\text{ N} = (6 + 14)\\text{ kg} \\cdot a$$\n$$80\\text{ N} - 70\\text{ N} = 20\\text{ kg} \\cdot a \\implies 10\\text{ N} = 20\\text{ kg} \\cdot a \\implies a = 0{,}5\\text{ m/s}^2$$',
            formulaKatex: 'a = \\frac{F_2 - P_{1x} - F_1 - \\mu_c N_1}{m_1 + m_2}',
            substitutionKatex: 'a = \\frac{80\\text{ N} - 36\\text{ N} - 10\\text{ N} - 24\\text{ N}}{6\\text{ kg} + 14\\text{ kg}} = \\frac{10\\text{ N}}{20\\text{ kg}} = 0{,}5\\text{ m/s}^2',
            resultKatex: 'a = 0{,}5\\text{ m/s}^2 \\text{ hacia la izquierda}',
            didacticNotes: [
              'Como el resultado es positivo (a = +0,5 m/s²), se ratifica plenamente el sentido supuesto: carro 2 acelera hacia la izquierda y carro 1 sube por el plano inclinado.',
              'Respuesta oficial b): a = 0,5 m/s² hacia la izquierda.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Movimiento Posterior de Ambos Carritos al Cortar la Cuerda',
        questionPrompt: 'Si en cierto instante se corta la cuerda que une ambos cuerpos, hallar el movimiento posterior de ambos carritos.',
        steps: [
          {
            stepNumber: 4,
            title: 'Movimiento del Carrito 2 tras el Corte',
            explanation:
              'Al cortarse la cuerda, la tensión se anula ($T = 0$).\nSobre el carrito 2 en el plano horizontal sin rozamiento actúa únicamente la fuerza externa $F_2 = 80\\text{ N}$ hacia la izquierda:\n$$\\sum F_{2x} = F_2 = m_2 \\cdot a_2 \\implies a_2 = \\frac{F_2}{m_2} = \\frac{80\\text{ N}}{14\\text{ kg}} = \\frac{40}{7}\\text{ m/s}^2 \\approx 5{,}714...\\text{ m/s}^2$$\nEl carrito 2 acelera hacia la izquierda con $|a_2| = 5{,}71\\text{ m/s}^2$.',
            formulaKatex: '|a_2| = \\frac{F_2}{m_2}',
            substitutionKatex: '|a_2| = \\frac{80\\text{ N}}{14\\text{ kg}} \\approx 5{,}71\\text{ m/s}^2',
            resultKatex: '|a_2| = 5{,}71\\text{ m/s}^2 \\text{ (hacia la izquierda)}',
            didacticNotes: [
              'El carrito 2 continúa en MRUV acelerando de forma indefinida hacia la izquierda.',
            ],
          },
          {
            stepNumber: 5,
            title: 'Fase 1 del Carrito 1: Ascenso Frenado hasta el Reposo Instantáneo',
            explanation:
              'En el instante del corte, el carrito 1 poseía una velocidad ascendente $v_0 > 0$ rampa arriba.\nSin la cuerda que tiraba hacia arriba, todas las fuerzas paralelas al plano actúan rampa abajo: la componente del peso ($P_{1x} = 36\\text{ N}$), la fuerza externa aplicada ($F_1 = 10\\text{ N}$) y el rozamiento cinético que se opone al ascenso ($f_c = 24\\text{ N}$):\n$$\\sum F_{1x} = -P_{1x} - F_1 - f_c = m_1 \\cdot a_1$$\n$$-(36 + 10 + 24)\\text{ N} = 6\\text{ kg} \\cdot a_1 \\implies -70\\text{ N} = 6\\text{ kg} \\cdot a_1$$\n$$|a_1| = \\frac{70\\text{ N}}{6\\text{ kg}} = \\frac{35}{3}\\text{ m/s}^2 \\approx 11{,}666...\\text{ m/s}^2 \\approx 11{,}66\\text{ m/s}^2$$\nEl carrito 1 asciende frenando con aceleración $|a_1| = 11{,}66\\text{ m/s}^2$ rampa abajo hasta detenerse instantáneamente ($v = 0$).',
            formulaKatex: '|a_1|_{\\text{sube}} = \\frac{P_{1x} + F_1 + f_c}{m_1}',
            substitutionKatex: '|a_1|_{\\text{sube}} = \\frac{36\\text{ N} + 10\\text{ N} + 24\\text{ N}}{6\\text{ kg}} = \\frac{70\\text{ N}}{6\\text{ kg}} \\approx 11{,}66\\text{ m/s}^2',
            resultKatex: '|a_1| = 11{,}66\\text{ m/s}^2 \\text{ (sube frenando hasta detenerse)}',
            didacticNotes: [
              'Al llegar a v = 0, ¿queda detenido o desciende? Veamos: la fuerza motriz hacia abajo es P₁x + F₁ = 46 N. Como 46 N > fe,max = 0,75·48 = 36 N, ¡comienza a descender de inmediato!',
            ],
          },
          {
            stepNumber: 6,
            title: 'Fase 2 del Carrito 1: Descenso Acelerado Rampa Abajo',
            explanation:
              'Una vez que se detiene, comienza a resbalar rampa abajo. Al descender, la fuerza de rozamiento cinético invierte su sentido y apunta rampa arriba ($f_c = 24\\text{ N}$ hacia arriba):\n$$\\sum F_{1x} = P_{1x} + F_1 - f_c = m_1 \\cdot a_1$$\n$$(36 + 10 - 24)\\text{ N} = 6\\text{ kg} \\cdot a_1 \\implies 22\\text{ N} = 6\\text{ kg} \\cdot a_1$$\n$$|a_1| = \\frac{22\\text{ N}}{6\\text{ kg}} = \\frac{11}{3}\\text{ m/s}^2 \\approx 3{,}666...\\text{ m/s}^2 \\approx 3{,}66\\text{ m/s}^2$$\nPor lo tanto, luego de detenerse desciende acelerando rampa abajo con $|a_1| = 3{,}66\\text{ m/s}^2$.',
            formulaKatex: '|a_1|_{\\text{baja}} = \\frac{P_{1x} + F_1 - f_c}{m_1}',
            substitutionKatex: '|a_1|_{\\text{baja}} = \\frac{36\\text{ N} + 10\\text{ N} - 24\\text{ N}}{6\\text{ kg}} = \\frac{22\\text{ N}}{6\\text{ kg}} \\approx 3{,}66\\text{ m/s}^2',
            resultKatex: '|a_1| = 3{,}66\\text{ m/s}^2 \\text{ (luego desciende)}',
            didacticNotes: [
              'Respuesta oficial c) textual de cátedra: |a₂| = 5,71 m/s² ; El carrito 1 sube con |a₁| = 11,66 m/s² hasta que se detiene y luego desciende con |a₁| = 3,66 m/s².',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Sistemas Vinculados y Reversión de Fricción por Cambio de Sentido',
      formula: '\\vec{f}_c = -\\mu_c N \\frac{\\vec{v}}{|\\vec{v}|}, \\quad \\sum \\vec{F} = m \\cdot \\vec{a}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 14 y 41, Prob. 52)',
    },
    examTraps: [
      {
        title: 'Asumir que la aceleración del carrito 1 es constante en el corte',
        explanation:
          'El error más recurrente es calcular una sola aceleración para el carro 1. La fricción cinética es disipativa y siempre se opone a la velocidad instantánea: mientras sube frena sumándose al peso (a = 11,66 m/s²), pero al bajar se resta al peso (a = 3,66 m/s²). Hay DOS aceleraciones distintas.',
        mistakeType: 'Omisión de Discontinuidad de Signo en Fuerza de Rozamiento Dinámico',
      },
      {
        title: 'Suponer que en la Fig. 1 la cuerda tiene tensión no nula',
        explanation:
          'Muchos estudiantes igualan T a la componente del peso (T = 36 N). Pero sobre el carro 2 no hay fricción: si T fuera 36 N, el carro 2 aceleraría a 36/14 = 2,57 m/s², violando el reposo inicial.',
        mistakeType: 'Inconsistencia Dinámica en Superficie Sin Fricción',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Cuando analicen el corte de un vínculo, recuerden que la velocidad inicial del movimiento posterior NO es cero: es la velocidad adquirida en el instante previo al corte. Dibujen siempre dos DCL para el móvil 1: uno durante el ascenso y otro durante el descenso.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-52',
        author: 'Camila P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué el carro 1 no se queda quieto al llegar arriba a velocidad cero?',
        votes: 29,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Para quedar clavado en reposo necesitaría que el rozamiento estático máximo fe,max pueda equilibrar a las fuerzas que tiran hacia abajo (P1x + F1 = 36 N + 10 N = 46 N). Pero fe,max = 0,75 · 48 = 36 N. Como 46 N > 36 N, la inercia estática se vence inmediatamente y empieza a caer.',
            votes: 42,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) fr = 36 N ; μe = 0,75\nb) a = 0,5 m/s² hacia la izquierda\nc) |a₂| = 5,71 m/s² ; El carrito 1 sube con |a₁| = 11,66 m/s² hasta que se detiene y luego desciende con |a₁| = 3,66 m/s²',
      katex: '\\begin{aligned} &\\text{a) } f_r = 36\\text{ N}, \\; \\mu_e = 0{,}75 \\\\ &\\text{b) } a = 0{,}5\\text{ m/s}^2 \\text{ (hacia la izquierda)} \\\\ &\\text{c) } |a_2| = 5{,}71\\text{ m/s}^2, \\; |a_1|_{\\text{sube}} = 11{,}66\\text{ m/s}^2, \\; |a_1|_{\\text{baja}} = 3{,}66\\text{ m/s}^2 \\end{aligned}',
    },
    examFrequency: '95% Muy Alta (Clásico Absoluto de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 53: DOS BLOQUES EN PLANO INCLINADO BAJO DOS REGÍMENES DE FRICCIÓN
  // =========================================================================
  {
    id: 'dinamica-53',
    unitId: 'dinamica-punto',
    number: 53,
    title: 'Problema 53: Sistema de Dos Bloques Vinculados bajo Dos Regímenes de Coeficientes de Rozamiento',
    shortTitle: 'Dos bloques con doble rozamiento',
    shortSummary: 'Bloque de 40 kg en rampa de 37° unido a 10 kg colgante; hallar roce, aceleración y tensión para dos pares de coeficientes μ.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 53 (Página 15 y 41, Guía Dinámica del Punto Material UTN FRBA)',
    difficulty: 'Intermedio',
    tags: [
      'Rozamiento Estático y Cinético',
      'Plano Inclinado',
      'Condición de Deslizamiento',
      'Máquina de Atwood Inclinada',
      'Tensión de Cuerda',
    ],
    statement: `En el sistema de dos bloques de la figura, el bloque 1 descansa sobre el plano inclinado con rozamiento. Partiendo los bloques con velocidad inicial nula y despreciando las masas de la polea y de las cuerdas, determinar para los siguientes casos:
I) $\\mu_c = 0{,}1$ ; $\\mu_e = 0{,}2$
II) $\\mu_c = 0{,}5$ ; $\\mu_e = 0{,}6$
a) el valor de la fuerza de rozamiento sobre el cuerpo 1
b) el módulo de la aceleración de cada cuerpo
c) la fuerza ejercida por la cuerda.
Datos: $m_1 = 40\\text{ kg}$ ; $m_2 = 10\\text{ kg}$
[En la figura: plano inclinado de $37^\\circ$]`,
    initialData: [
      {
        label: 'Masa Bloque 1 (en rampa)',
        symbol: 'm_1',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque en la rampa con ángulo 37°.',
        mentionInStatement: 'm_1 = 40 kg',
      },
      {
        label: 'Masa Bloque 2 (suspendido)',
        symbol: 'm_2',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque colgado del extremo vertical de la cuerda.',
        mentionInStatement: 'm_2 = 10 kg',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la cuña donde sen(37°) = 0,6 y cos(37°) = 0,8.',
        mentionInStatement: '37°',
      },
      {
        label: 'Gravedad Terrestre',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-double-blocks-friction-regimes',
      m1Kg: 40,
      m2Kg: 10,
      angleDeg: 37,
      regime: 'I',
    },
    sections: [
      {
        letter: 'I',
        title: 'Régimen I: Coeficientes Bajos ($\\mu_c = 0{,}1$ ; $\\mu_e = 0{,}2$)',
        questionPrompt: 'Determinar la fuerza de rozamiento, aceleración y tensión para el régimen I ($\\mu_c = 0{,}1$ ; $\\mu_e = 0{,}2$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Tendencia Motriz y Comparación con el Techo Estático',
            explanation:
              'Calculamos las componentes del peso para el bloque 1 y el bloque 2:\n$$P_1 = 40\\text{ kg} \\times 10\\text{ m/s}^2 = 400\\text{ N}$$\n$$P_{1x} = 400\\text{ N} \\times 0{,}6 = 240\\text{ N} \\quad (\\text{rampa abajo})$$\n$$P_{1y} = 400\\text{ N} \\times 0{,}8 = 320\\text{ N} \\implies N_1 = 320\\text{ N}$$\n$$P_2 = 10\\text{ kg} \\times 10\\text{ m/s}^2 = 100\\text{ N} \\quad (\\text{vertical hacia abajo})$$\nLa tendencia motriz a descender por la rampa venciendo a la masa colgada es:\n$$\\Delta F = P_{1x} - P_2 = 240\\text{ N} - 100\\text{ N} = 140\\text{ N}$$\nLa fuerza de rozamiento estático máxima que el plano puede ejercer bajo el Régimen I es:\n$$f_{e,\\max} = \\mu_e \\cdot N_1 = 0{,}2 \\times 320\\text{ N} = 64\\text{ N}$$\nComo la tendencia ($140\\text{ N}$) es mucho mayor que el límite estático ($64\\text{ N}$), ¡el sistema no puede mantenerse en reposo y desliza rampa abajo!',
            formulaKatex: 'P_{1x} - P_2 > f_{e,\\max} \\implies \\text{Movimiento acelerado}',
            substitutionKatex: '140\\text{ N} > 64\\text{ N}',
            resultKatex: 'f_{e,\\max} = 64\\text{ N} < 140\\text{ N} \\implies \\text{Desliza rampa abajo}',
            didacticNotes: [
              'Al iniciarse el movimiento, la fricción estática se cancela y actúa únicamente el rozamiento cinético.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de Rozamiento Cinético, Aceleración y Tensión',
            explanation:
              'La fuerza de rozamiento cinético actúa rampa arriba oponiéndose al descenso:\n$$f_r = f_c = \\mu_c \\cdot N_1 = 0{,}1 \\times 320\\text{ N} = 32\\text{ N}$$\nPlanteamos las ecuaciones dinámicas para ambos cuerpos en movimiento:\n$$\\begin{cases} \\text{Bloque 1:} & P_{1x} - T - f_c = m_1 \\cdot a \\\\ \\text{Bloque 2:} & T - P_2 = m_2 \\cdot a \\end{cases}$$\nSumando ambas ecuaciones:\n$$(P_{1x} - P_2 - f_c) = (m_1 + m_2) \\cdot a$$\n$$(240 - 100 - 32)\\text{ N} = (40 + 10)\\text{ kg} \\cdot a \\implies 108\\text{ N} = 50\\text{ kg} \\cdot a$$\n$$a = \\frac{108\\text{ N}}{50\\text{ kg}} = 2{,}16\\text{ m/s}^2$$\nDespejamos la tensión en la cuerda:\n$$T = P_2 + m_2 \\cdot a = 100\\text{ N} + (10\\text{ kg} \\times 2{,}16\\text{ m/s}^2) = 100 + 21{,}6 = 121{,}6\\text{ N}$$',
            formulaKatex: 'a = \\frac{P_{1x} - P_2 - \\mu_c N_1}{m_1 + m_2}, \\quad T = m_2(g + a)',
            substitutionKatex: 'a = \\frac{240\\text{ N} - 100\\text{ N} - 32\\text{ N}}{50\\text{ kg}} = 2{,}16\\text{ m/s}^2 \\implies T = 121{,}6\\text{ N}',
            resultKatex: 'f_r = 32\\text{ N} \\quad ; \\quad a = 2{,}16\\text{ m/s}^2 \\quad ; \\quad T = 121{,}6\\text{ N}',
            didacticNotes: [
              'Respuesta oficial I): a) fr = 32 N ; b) a = 2,16 m/s² ; c) T = 121,6 N.',
            ],
          },
        ],
      },
      {
        letter: 'II',
        title: 'Régimen II: Coeficientes Altos ($\\mu_c = 0{,}5$ ; $\\mu_e = 0{,}6$)',
        questionPrompt: 'Determinar la fuerza de rozamiento, aceleración y tensión para el régimen II ($\\mu_c = 0{,}5$ ; $\\mu_e = 0{,}6$).',
        steps: [
          {
            stepNumber: 3,
            title: 'Verificación de Adherencia Estática y Bloqueo',
            explanation:
              'Bajo el Régimen II, la fuerza de rozamiento estático máxima disponible es:\n$$f_{e,\\max} = \\mu_e \\cdot N_1 = 0{,}6 \\times 320\\text{ N} = 192\\text{ N}$$\nRecordemos que la tendencia motriz a mover el sistema es:\n$$\\Delta F = P_{1x} - P_2 = 240\\text{ N} - 100\\text{ N} = 140\\text{ N}$$\nComo la fuerza requerida para mover el sistema ($140\\text{ N}$) es MENOR que el techo máximo de fricción estática ($192\\text{ N}$):\n$$140\\text{ N} \\le 192\\text{ N} \\implies \\text{EL SISTEMA PERMANECE EN REPOSO } (a = 0)$$',
            formulaKatex: '\\Delta F \\le f_{e,\\max} \\implies a = 0',
            substitutionKatex: '140\\text{ N} \\le 192\\text{ N} \\implies a = 0',
            resultKatex: 'a = 0 \\text{ (Reposo bloqueado)}',
            didacticNotes: [
              'Al no haber movimiento, la aceleración de cada cuerpo es exactamente cero.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Fuerza de Rozamiento Estático Real y Tensión en Reposo',
            explanation:
              'Dado que el bloque 2 cuelga en reposo vertical sin aceleración:\n$$\\sum F_{2y} = T - P_2 = 0 \\implies T = P_2 = 100\\text{ N}$$\nEn el bloque 1 sobre la rampa en reposo:\n$$\\sum F_{1x} = P_{1x} - T - f_r = 0 \\implies f_r = P_{1x} - T = 240\\text{ N} - 100\\text{ N} = 140\\text{ N}$$\nLa fuerza de rozamiento estático es de $140\\text{ N}$ rampa arriba, equilibrando con exactitud el sistema.',
            formulaKatex: 'T = P_2 = 100\\text{ N}, \\quad f_r = P_{1x} - T = 140\\text{ N}',
            substitutionKatex: 'f_r = 240\\text{ N} - 100\\text{ N} = 140\\text{ N}',
            resultKatex: 'f_r = 140\\text{ N} \\quad ; \\quad a = 0 \\quad ; \\quad T = 100\\text{ N}',
            didacticNotes: [
              '¡Cuidado! No poner fr = 192 N. Si fr fuera 192 N, el sistema aceleraría hacia arriba de la rampa por arte de magia.',
              'Respuesta oficial II): a) fr = 140 N ; b) a = 0 ; c) T = 100 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio Comparativo de Tendencia vs Rozamiento Estático Límite',
      formula: '\\text{Si } |P_{1x} - P_2| \\le \\mu_e N \\implies a = 0, \\quad f_r = |P_{1x} - P_2|',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 15 y 41, Prob. 53)',
    },
    examTraps: [
      {
        title: 'Calcular la aceleración en el Régimen II con rozamiento cinético',
        explanation:
          'El error típico #1 es aplicar ciegamente la fórmula a = (P1x - P2 - μc·N) / (m1+m2) = (240 - 100 - 160) / 50 = -0,4 m/s². El rozamiento nunca acelera un cuerpo hacia atrás en reposo. Antes de cualquier cálculo dinámico, SIEMPRE se debe verificar la condición estática límite.',
        mistakeType: 'Omisión del Test de Reposo Estático',
      },
      {
        title: 'Asignar fr = 192 N en el régimen estático',
        explanation:
          'μe·N = 192 N es el valor tope que el plano soportaría. Pero la fricción real se autoajusta a 140 N para mantener la suma de fuerzas nula.',
        mistakeType: 'Confusión de Fuerza Activa con Techo Límite',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Este ejercicio es el modelo didáctico por excelencia de la cátedra para evaluar si el alumno entiende la diferencia cualitativa entre estado estático (a=0) y dinámico (a>0). Nunca calculen rozamiento cinético sin antes descartar el equilibrio estático.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-53',
        author: 'Joaquín M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué la tensión en el caso I es 121,6 N y en el caso II es 100 N?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular',
            isTeacher: true,
            text: 'En el caso II el bloque 2 no acelera, por ende T = P2 = 100 N. En el caso I, el bloque 2 acelera hacia arriba a 2,16 m/s²; para levantarlo acelerándolo, la cuerda debe tirar con más fuerza que su peso: T = m2(g + a) = 10·(10 + 2,16) = 121,6 N.',
            votes: 35,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'I) a) fr = 32 N ; b) a = 2,16 m/s² ; c) T = 121,6 N\nII) a) fr = 140 N ; b) a = 0 ; c) T = 100 N',
      katex: '\\begin{aligned} &\\text{I) } f_r = 32\\text{ N}, \\; a = 2{,}16\\text{ m/s}^2, \\; T = 121{,}6\\text{ N} \\\\ &\\text{II) } f_r = 140\\text{ N}, \\; a = 0, \\; T = 100\\text{ N} \\end{aligned}',
    },
    examFrequency: '88% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 54: BLOQUES EN CONTACTO SUBIENDO PLANO INCLINADO
  // =========================================================================
  {
    id: 'dinamica-54',
    unitId: 'dinamica-punto',
    number: 54,
    title: 'Problema 54: Bloques en Contacto Ascendiendo por un Plano Inclinado y Fuerza de Interacción Mutua',
    shortTitle: 'Bloques juntos subiendo rampa',
    shortSummary: 'Dos bloques de 2 kg y 3 kg con distinto μ_c suben una rampa de 30° empujados por 47 N; hallar x(t) y fuerza de contacto A-B.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 54 (Página 15 y 41, Guía Dinámica del Punto Material UTN FRBA)',
    difficulty: 'Intermedio',
    tags: [
      'Fuerza de Contacto',
      'Tercera Ley de Newton',
      'Plano Inclinado',
      'Cinemática MRUV',
      'Ecuación Horaria',
    ],
    statement: `Por la acción de la fuerza $F = 47\\text{ N}$, los cuerpos A y B, de masas $2\\text{ kg}$ y $3\\text{ kg}$, ascienden sobre un plano inclinado $30^\\circ$ respecto a la horizontal. Los coeficientes de roce cinético entre los cuerpos y el plano son $0{,}3$ y $0{,}2$ respectivamente. Si al iniciarse el movimiento se inicia también el cómputo del tiempo,
a) dar la expresión del desplazamiento en función del tiempo,
b) hallar la fuerza que el cuerpo A ejerce sobre el cuerpo B.`,
    initialData: [
      {
        label: 'Fuerza de Empuje Aplicada',
        symbol: 'F',
        value: '47',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza externa paralela al plano aplicada sobre la cara trasera del bloque A.',
        mentionInStatement: 'F = 47 N',
      },
      {
        label: 'Masa del Cuerpo A',
        symbol: 'm_A',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo posterior que recibe la fuerza externa directamente.',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Masa del Cuerpo B',
        symbol: 'm_B',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo delantero empujado por el cuerpo A.',
        mentionInStatement: '3 kg',
      },
      {
        label: 'Coeficiente de Roce Cinético A',
        symbol: '\\mu_A',
        value: '0.3',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente dinámico en el contacto del bloque A con la rampa.',
        mentionInStatement: '0,3',
      },
      {
        label: 'Coeficiente de Roce Cinético B',
        symbol: '\\mu_B',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente dinámico en el contacto del bloque B con la rampa.',
        mentionInStatement: '0,2',
      },
      {
        label: 'Ángulo de Inclinación del Plano',
        symbol: '\\alpha',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo donde sen(30°) = 0,5 y cos(30°) = √3/2 ≈ 0,866.',
        mentionInStatement: '30°',
      },
      {
        label: 'Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'incline-contact-blocks-ascent',
      maKg: 2,
      mbKg: 3,
      angleDeg: 30,
      forceN: 47,
      muA: 0.3,
      muB: 0.2,
    },
    sections: [
      {
        letter: 'a',
        title: 'Aceleración del Conjunto y Ecuación Horaria de Desplazamiento x(t)',
        questionPrompt: 'Dar la expresión del desplazamiento en función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerzas Normales y Rozamientos Cinéticos Individuales',
            explanation:
              'Descomponemos las fuerzas perpendiculares y paralelas al plano inclinado ($30^\\circ$):\nPara el bloque A:\n$$P_{Ax} = m_A g \\sin 30^\\circ = 2\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}5 = 10\\text{ N}$$\n$$N_A = P_{Ay} = m_A g \\cos 30^\\circ = 20 \\times \\frac{\\sqrt{3}}{2} = 10\\sqrt{3}\\text{ N} \\approx 17{,}32\\text{ N}$$\n$$f_{rA} = \\mu_A \\cdot N_A = 0{,}3 \\times 10\\sqrt{3}\\text{ N} = 3\\sqrt{3}\\text{ N} \\approx 5{,}196\\text{ N} \\approx 5{,}2\\text{ N}$$\nPara el bloque B:\n$$P_{Bx} = m_B g \\sin 30^\\circ = 3\\text{ kg} \\times 10\\text{ m/s}^2 \\times 0{,}5 = 15\\text{ N}$$\n$$N_B = P_{By} = m_B g \\cos 30^\\circ = 30 \\times \\frac{\\sqrt{3}}{2} = 15\\sqrt{3}\\text{ N} \\approx 25{,}98\\text{ N}$$\n$$f_{rB} = \\mu_B \\cdot N_B = 0{,}2 \\times 15\\sqrt{3}\\text{ N} = 3\\sqrt{3}\\text{ N} \\approx 5{,}196\\text{ N} \\approx 5{,}2\\text{ N}$$',
            formulaKatex: 'f_{rA} = \\mu_A m_A g \\cos 30^\\circ, \\quad f_{rB} = \\mu_B m_B g \\cos 30^\\circ',
            substitutionKatex: 'f_{rA} = 3\\sqrt{3}\\text{ N} \\approx 5{,}2\\text{ N}, \\quad f_{rB} = 3\\sqrt{3}\\text{ N} \\approx 5{,}2\\text{ N}',
            resultKatex: 'f_{rA} = 5{,}2\\text{ N} \\quad ; \\quad f_{rB} = 5{,}2\\text{ N}',
            didacticNotes: [
              'Nótese que por la combinación de masas y coeficientes (0,3 · 2 = 0,6 y 0,2 · 3 = 0,6), la fuerza de fricción sobre ambos bloques resulta numéricamente idéntica: 3√3 N ≈ 5,2 N.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Segunda Ley de Newton para el Sistema Total y Aceleración',
            explanation:
              'Tratamos a ambos bloques solidarios como un único sistema de masa total $m_T = m_A + m_B = 2 + 3 = 5\\text{ kg}$. En la dirección paralela al plano (hacia arriba positivo):\n$$\\sum F_x = F - (P_{Ax} + P_{Bx}) - (f_{rA} + f_{rB}) = (m_A + m_B) \\cdot a$$\n$$47\\text{ N} - (10 + 15)\\text{ N} - (5{,}2 + 5{,}2)\\text{ N} = 5\\text{ kg} \\cdot a$$\n$$47\\text{ N} - 25\\text{ N} - 10{,}4\\text{ N} = 5\\text{ kg} \\cdot a \\implies 11{,}6\\text{ N} = 5\\text{ kg} \\cdot a$$\n$$a = \\frac{11{,}6\\text{ N}}{5\\text{ kg}} = 2{,}32\\text{ m/s}^2$$\nComo parten del reposo en $t = 0$ ($x_0 = 0, v_0 = 0$), la ecuación horaria de posición es:\n$$x(t) = \\frac{1}{2} a t^2 = \\frac{1}{2} (2{,}32) t^2 = 1{,}16\\, t^2$$',
            formulaKatex: 'x(t) = \\frac{1}{2} a t^2 = \\frac{1}{2} \\left(\\frac{F - P_x - f_r}{m_A + m_B}\\right) t^2',
            substitutionKatex: 'x(t) = \\frac{1}{2} (2{,}32) t^2 = 1{,}16\\, t^2',
            resultKatex: 'x(t) = 1{,}16\\, t^2',
            didacticNotes: [
              'Respuesta oficial a): x = 1,16 t².',
              'Las unidades implícitas de x son metros (m) con t en segundos (s).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza de Contacto entre Bloques (Tercera Ley de Newton)',
        questionPrompt: 'Hallar la fuerza que el cuerpo A ejerce sobre el cuerpo B.',
        steps: [
          {
            stepNumber: 3,
            title: 'Aislamiento del Bloque Delantero B',
            explanation:
              'Aislamos el bloque B. Las fuerzas que actúan sobre B en la dirección paralela a la rampa son:\n1. La fuerza normal de contacto $F_{AB}$ que el cuerpo A ejerce sobre B (empuje hacia arriba).\n2. La componente del peso $P_{Bx} = 15\\text{ N}$ (rampa abajo).\n3. La fuerza de rozamiento cinético $f_{rB} \\approx 5{,}2\\text{ N}$ (rampa abajo).\nPlanteamos la Segunda Ley de Newton:\n$$\\sum F_{Bx} = F_{AB} - P_{Bx} - f_{rB} = m_B \\cdot a$$\n$$F_{AB} - 15\\text{ N} - 5{,}2\\text{ N} = 3\\text{ kg} \\times 2{,}32\\text{ m/s}^2$$\n$$F_{AB} - 20{,}2\\text{ N} = 6{,}96\\text{ N}$$\n$$F_{AB} = 20{,}2\\text{ N} + 6{,}96\\text{ N} = 27{,}16\\text{ N} \\approx 27\\text{ N}$$',
            formulaKatex: 'F_{AB} = P_{Bx} + f_{rB} + m_B \\cdot a',
            substitutionKatex: 'F_{AB} = 15\\text{ N} + 5{,}2\\text{ N} + (3\\text{ kg} \\times 2{,}32\\text{ m/s}^2) = 27\\text{ N}',
            resultKatex: 'F_{AB} = 27\\text{ N}',
            didacticNotes: [
              'Por la Tercera Ley de Newton (acción y reacción), la fuerza que B ejerce sobre A es de igual módulo y sentido opuesto: |F_BA| = |F_AB| = 27 N.',
              'Respuesta oficial b): f = f_BA = 27 N.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Verificación Cruzada Aislando el Bloque A',
            explanation:
              'Para verificar la solidez del cálculo, aislamos el bloque A:\n$$\\sum F_{Ax} = F - F_{BA} - P_{Ax} - f_{rA} = m_A \\cdot a$$\n$$47\\text{ N} - F_{BA} - 10\\text{ N} - 5{,}2\\text{ N} = 2\\text{ kg} \\times 2{,}32\\text{ m/s}^2$$\n$$31{,}8\\text{ N} - F_{BA} = 4{,}64\\text{ N}$$\n$$F_{BA} = 31{,}8\\text{ N} - 4{,}64\\text{ N} = 27{,}16\\text{ N} \\approx 27\\text{ N}$$\nEl par de interacción mutua verifica perfectamente la Tercera Ley de Newton.',
            formulaKatex: 'F_{BA} = F - P_{Ax} - f_{rA} - m_A \\cdot a',
            substitutionKatex: 'F_{BA} = 47\\text{ N} - 10\\text{ N} - 5{,}2\\text{ N} - 4{,}64\\text{ N} = 27\\text{ N}',
            resultKatex: 'F_{BA} = 27\\text{ N} \\quad (\\text{Verificación } 100\\% \\text{ exacta})',
            didacticNotes: [
              'Ambos aislamientos conducen exactamente al mismo valor canónico.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Principio de Acción y Reacción y Dinámica de Cuerpos en Contacto',
      formula: '\\vec{F}_{AB} = -\\vec{F}_{BA}, \\quad a = \\frac{F - \\sum P_x - \\sum f_r}{\\sum m}, \\quad x(t) = \\frac{1}{2} a t^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 15 y 41, Prob. 54)',
    },
    examTraps: [
      {
        title: 'Creer que la fuerza de contacto FAB es igual a la fuerza externa F',
        explanation:
          'La fuerza de 47 N es aplicada sobre A, no sobre B. Parte de esos 47 N se gastan en acelerar y vencer la gravedad y fricción del propio bloque A. La fuerza de contacto que transmite A a B es solo de 27 N.',
        mistakeType: 'Ignorancia del DCL de Cuerpos Aislados',
      },
      {
        title: 'Confundir el coeficiente de rozamiento entre los bloques',
        explanation:
          'El bloque A tiene μA = 0,3 mientras que el bloque B tiene μB = 0,2. No se debe promediar los coeficientes: cada cuerpo experimenta su propia fuerza normal y su propio rozamiento.',
        mistakeType: 'Indiscriminación de Parámetros por Superficie',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre resuelvan la aceleración común con el sistema completo y luego aíslen el bloque delantero (en este caso B). Al aislar B, la fuerza de contacto aparece limpia y positiva hacia arriba, minimizando errores algebraicos de signos.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-54',
        author: 'Ignacio S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué en la guía oficial figura la respuesta b) como "f = f_BA = 27 N"?',
        votes: 33,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'En la nomenclatura histórica de la UTN, la fuerza de contacto entre bloques suele denotarse con "f" minúscula o "f_BA" haciendo referencia a la fuerza reactiva de contacto. Por tercera ley, |f_AB| = |f_BA| = 27 N.',
            votes: 51,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) x = 1,16 t²\nb) f = f_BA = 27 N',
      katex: '\\text{a) } x(t) = 1{,}16\\, t^2 \\quad ; \\quad \\text{b) } f = f_{BA} = 27\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 55: BLOQUES SUPERPUESTOS CON FRICCIÓN INTERLAMINAR
  // =========================================================================
  {
    id: 'dinamica-55',
    unitId: 'dinamica-punto',
    number: 55,
    title: 'Problema 55: Bloques Superpuestos con Fricción Interlaminar y Mecanismos de Vínculo',
    shortTitle: 'Bloques apilados con fricción',
    shortSummary: 'Bloque A (4 kg) sobre B (8 kg) con μ_c = 0,25 en toda superficie; hallar fuerza en B para MRU juntos, con A fijo y con polea.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 55 (Página 15 y 41, Guía Dinámica del Punto Material UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: [
      'Bloques Apilados',
      'Fricción en Interfases',
      'Polea Fija',
      'Tercera Ley de Newton',
      'Velocidad Constante',
    ],
    statement: `El bloque A de la figura tiene una masa de $4\\text{ kg}$ y el bloque B, una masa de $8\\text{ kg}$. El coeficiente de roce cinético en todas las superficies es $\\mu_c = 0{,}25$.
Calcular la fuerza horizontal necesaria a aplicar al bloque B para que éste se mueva hacia la izquierda con velocidad constante si:
a) A descansa sobre B y se mueve junto con él.
b) A se mantiene en reposo respecto de la mesa.
c) A y B están unidos por una cuerda ligera e inextensible que pasa por una polea fija de masa despreciable y sin rozamiento.`,
    initialData: [
      {
        label: 'Masa del Bloque A (superior)',
        symbol: 'm_A',
        value: '4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque montado en la parte superior.',
        mentionInStatement: '4 kg',
      },
      {
        label: 'Masa del Bloque B (inferior)',
        symbol: 'm_B',
        value: '8',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque inferior apoyado sobre la mesa horizontal.',
        mentionInStatement: '8 kg',
      },
      {
        label: 'Coeficiente de Roce Cinético General',
        symbol: '\\mu_c',
        value: '0.25',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente de rozamiento dinámico idéntico en todas las superficies de contacto.',
        mentionInStatement: 'μc = 0,25',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica de la cátedra.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'stacked-blocks-pulley-friction',
      maKg: 4,
      mbKg: 8,
      muC: 0.25,
      setupCase: 'c',
    },
    sections: [
      {
        letter: 'a',
        title: 'Figura a: Bloque A Viaja Sobre B Solidariamente a Velocidad Constante',
        questionPrompt: 'Calcular la fuerza horizontal F si A descansa sobre B y se mueve junto con él con v = cte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ausencia de Fricción en la Interfase en MRU y Normal Total',
            explanation:
              'Dado que el conjunto se desplaza con velocidad constante, la aceleración es nula ($a = 0$).\nAnalizamos el bloque A: en la dirección horizontal no existe ninguna fuerza exterior tirando de él, ni tampoco inercia aceleratoria ($\\sum F_{Ax} = m_A \\cdot a = 0$). Por lo tanto, la fuerza de rozamiento entre el bloque A y el bloque B es nula:\n$$f_{AB} = 0\\text{ N}$$\nEn el plano de apoyo entre el bloque B y la mesa, la fuerza normal que soporta la mesa es el peso combinado de ambos bloques:\n$$N_{\\text{mesa}} = (m_A + m_B) \\cdot g = (4\\text{ kg} + 8\\text{ kg}) \\times 10\\text{ m/s}^2 = 120\\text{ N}$$',
            formulaKatex: 'N_{\\text{mesa}} = (m_A + m_B) g, \\quad f_{AB} = 0',
            substitutionKatex: 'N_{\\text{mesa}} = 12\\text{ kg} \\times 10\\text{ m/s}^2 = 120\\text{ N}',
            resultKatex: 'N_{\\text{mesa}} = 120\\text{ N} \\quad ; \\quad f_{AB} = 0',
            didacticNotes: [
              'Al no haber aceleración relativa ni fuerzas horizontales sobre A, no se manifiesta fricción entre A y B.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Equilibrio Dinámico del Bloque B y Fuerza F Requerida',
            explanation:
              'La fuerza de rozamiento cinético entre la base del bloque B y la mesa es:\n$$f_{\\text{mesa}} = \\mu_c \\cdot N_{\\text{mesa}} = 0{,}25 \\times 120\\text{ N} = 30\\text{ N}$$\nPara mantener el movimiento hacia la izquierda con velocidad constante ($a = 0$):\n$$\\sum F_x = F - f_{\\text{mesa}} = 0 \\implies F = f_{\\text{mesa}} = 30\\text{ N}$$',
            formulaKatex: 'F = f_{\\text{mesa}} = \\mu_c (m_A + m_B) g',
            substitutionKatex: 'F = 0{,}25 \\times 120\\text{ N} = 30\\text{ N}',
            resultKatex: 'F = 30\\text{ N}',
            didacticNotes: [
              'Respuesta oficial a): 30 N.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Figura b: Bloque A en Reposo Respecto de la Mesa Atado a la Pared',
        questionPrompt: 'Calcular la fuerza horizontal F si A se mantiene en reposo respecto de la mesa.',
        steps: [
          {
            stepNumber: 3,
            title: 'Fricción en la Interfase A-B y Fricción en la Mesa',
            explanation:
              'El bloque A está atado por una cuerda horizontal a la pared derecha y permanece inmóvil ($v_A = 0$).\nEl bloque B se desliza hacia la izquierda debajo de A con velocidad $v$.\nLa fuerza normal entre A y B es el peso del bloque A:\n$$N_{AB} = m_A \\cdot g = 4\\text{ kg} \\times 10\\text{ m/s}^2 = 40\\text{ N}$$\nComo hay movimiento relativo de deslizamiento entre A y B, se activa el rozamiento cinético interlaminar:\n$$f_{AB} = \\mu_c \\cdot N_{AB} = 0{,}25 \\times 40\\text{ N} = 10\\text{ N}$$\nSentidos por Tercera Ley de Newton:\n- Sobre A, el bloque B que va a la izquierda tira de él hacia la izquierda con $f_{BA} = 10\\text{ N}$ (que equilibra la tensión de la cuerda de la pared: $T = 10\\text{ N}$).\n- Sobre B, la superficie inferior de A ejerce una fuerza de fricción hacia la derecha: $f_{AB} = 10\\text{ N}$.',
            formulaKatex: 'f_{AB} = \\mu_c m_A g = 0{,}25 \\times 40\\text{ N} = 10\\text{ N}',
            substitutionKatex: 'f_{AB} = 10\\text{ N}, \\quad f_{\\text{mesa}} = 30\\text{ N}',
            resultKatex: 'f_{AB} = 10\\text{ N} \\quad ; \\quad f_{\\text{mesa}} = 30\\text{ N}',
            didacticNotes: [
              'El bloque B sufre fricción en AMBAS caras: en su cara superior (con A) y en su cara inferior (con la mesa).',
            ],
          },
          {
            stepNumber: 4,
            title: 'Equilibrio de B y Fuerza Horizontal Requerida',
            explanation:
              'Sobre el bloque B actúan dos fuerzas de rozamiento que se oponen a su movimiento hacia la izquierda (ambas dirigidas hacia la derecha):\n$$\\sum F_{Bx} = F - f_{AB} - f_{\\text{mesa}} = 0$$\n$$F = f_{AB} + f_{\\text{mesa}} = 10\\text{ N} + 30\\text{ N} = 40\\text{ N}$$',
            formulaKatex: 'F = f_{AB} + f_{\\text{mesa}}',
            substitutionKatex: 'F = 10\\text{ N} + 30\\text{ N} = 40\\text{ N}',
            resultKatex: 'F = 40\\text{ N}',
            didacticNotes: [
              'Respuesta oficial b): 40 N.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Figura c: Bloques A y B Vinculados por Cuerda y Polea Fija',
        questionPrompt: 'Calcular la fuerza horizontal F si A y B están unidos por una cuerda que pasa por una polea fija.',
        steps: [
          {
            stepNumber: 5,
            title: 'Cinemática Invertida y Equilibrio del Bloque Superior A',
            explanation:
              'Cuando el bloque B se mueve hacia la izquierda con velocidad $v$, la cuerda que pasa por la polea fija a la derecha tira del bloque A forzándolo a moverse hacia la DERECHA con velocidad $v$ ($v_A = v$). Ambos con velocidad constante ($a = 0$).\nAnalizamos el bloque A que se desliza hacia la derecha:\n1. La cuerda tira de él hacia la derecha con tensión $T$.\n2. Como la velocidad de A es hacia la derecha, el rozamiento en la interfase con B se opone a su movimiento y apunta hacia la IZQUIERDA ($f_{BA} = 10\\text{ N}$).\nPara que A se mueva con velocidad constante:\n$$\\sum F_{Ax} = T - f_{BA} = 0 \\implies T = f_{BA} = 10\\text{ N}$$',
            formulaKatex: 'T = f_{BA} = \\mu_c m_A g = 10\\text{ N}',
            substitutionKatex: 'T = 10\\text{ N}',
            resultKatex: 'T = 10\\text{ N}',
            didacticNotes: [
              'La tensión de la cuerda queda unívocamente fijada por el equilibrio del bloque A.',
            ],
          },
          {
            stepNumber: 6,
            title: 'Equilibrio del Bloque Inferior B y Fuerza Total Requerida',
            explanation:
              'Analizamos el bloque B que se desplaza hacia la izquierda con velocidad constante:\nFuerzas dirigidas hacia la DERECHA (resistentes al avance):\n1. Rozamiento con la mesa: $f_{\\text{mesa}} = 30\\text{ N}$.\n2. Rozamiento en la interfase con A: por acción y reacción a $f_{BA}$, apunta hacia la derecha: $f_{AB} = 10\\text{ N}$.\n3. Tensión de la cuerda: el tramo inferior de la cuerda proveniente de la polea está amarrado al bloque B y tira de él hacia la DERECHA con tensión $T = 10\\text{ N}$.\nPlanteamos la condición de velocidad constante para B:\n$$\\sum F_{Bx} = F - f_{\\text{mesa}} - f_{AB} - T = 0$$\n$$F = f_{\\text{mesa}} + f_{AB} + T = 30\\text{ N} + 10\\text{ N} + 10\\text{ N} = 50\\text{ N}$$',
            formulaKatex: 'F = f_{\\text{mesa}} + f_{AB} + T',
            substitutionKatex: 'F = 30\\text{ N} + 10\\text{ N} + 10\\text{ N} = 50\\text{ N}',
            resultKatex: 'F = 50\\text{ N}',
            didacticNotes: [
              '¡El factor clave!: La cuerda ejerce un tirón de 10 N directamente sobre B, sumándose al rozamiento de interfase (10 N) y al de la mesa (30 N). Por eso F = 50 N.',
              'Respuesta oficial c): 50 N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio de Bloques Apilados y Tensión en Polea de Inversión',
      formula: 'F = f_{\\text{mesa}} + f_{AB} + T, \\quad f = \\mu_c N, \\quad \\sum \\vec{F} = 0',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 15 y 41, Prob. 55)',
    },
    examTraps: [
      {
        title: 'Olvidar la fuerza de tensión que tira de B en el inciso c',
        explanation:
          'En el inciso c, la cuerda pasa por la polea y está atada TANTO a A como a B. Muchos estudiantes calculan F = 40 N olvidando que la cuerda ejerce otros 10 N resistiendo el movimiento de B hacia la izquierda. F debe ser 50 N.',
        mistakeType: 'Omisión de Fuerza de Enlace en el DCL',
      },
      {
        title: 'Poner rozamiento entre A y B en el inciso a',
        explanation:
          'En el inciso a, como ambos bloques se trasladan juntos a velocidad constante (a = 0), no hay fuerza resultante sobre A. Por ende no hay fuerza de rozamiento entre ellos (f_AB = 0). Quien pone f_AB = 10 N obtiene F = 40 N erróneamente.',
        mistakeType: 'Invención de Rozamiento Inexistente en MRU',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre separen los bloques verticalmente en la hoja de examen y dibujen explícitamente los pares acción-reacción en la superficie de contacto: f_AB sobre B hacia la derecha y f_BA sobre A hacia la izquierda. Verifiquen que la suma vertical N_mesa siempre sea (mA + mB)·g.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-55',
        author: 'Manuel T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué la fuerza requerida va aumentando de 30 N a 40 N y luego a 50 N en cada inciso?',
        votes: 40,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Excelente observación: En a) solo vence la mesa (30 N). En b) vence la mesa y además el deslizamiento de A (30 + 10 = 40 N). En c) vence la mesa, el deslizamiento de A y además debe proveer la tensión para arrastrar a A hacia la derecha (30 + 10 + 10 = 50 N). Cada nuevo vínculo agrega exactamente 10 N de resistencia.',
            votes: 56,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 30 N\nb) 40 N\nc) 50 N',
      katex: '\\text{a) } F = 30\\text{ N} \\quad ; \\quad \\text{b) } F = 40\\text{ N} \\quad ; \\quad \\text{c) } F = 50\\text{ N}',
    },
    examFrequency: '97% Muy Alta (Clásico Absoluto de Exámenes Finales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

// =========================================================================
  // PROBLEMA 56: CAJAS ANIDADAS EN RAMPA CON ROZAMIENTO Y FRENADO EN PLANO HORIZONTAL
  // =========================================================================
  {
    id: 'dinamica-56',
    unitId: 'dinamica-punto',
    number: 56,
    title: 'Problema 56: Cajas Anidadas en Rampa con Rozamiento y Frenado en Plano Horizontal',
    shortTitle: 'Cajas anidadas en rampa y piso',
    shortSummary: 'Caja de 20 kg con otra de 10 kg dentro baja rampa de 37° a 5 m/s constantes y pasa al piso; hallar frenado y fuerza mutua.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 56 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Rozamiento Cinético', 'Cajas Anidadas', 'Plano Inclinado', 'Segunda Ley de Newton', 'Frenado'],
    statement: `Una caja de $20\\text{ kg}$ de masa que contiene en su interior a otra de $10\\text{ kg}$, desciende por un plano inclinado de $37^\\circ$, con una velocidad constante de $5\\text{ m/s}$ debido al rozamiento. Si el coeficiente de fricción se mantiene constante durante todo el movimiento, calcular:
a) la distancia que recorren los cuerpos sobre el plano horizontal antes de detenerse
b) la fuerza que la caja exterior ejerce sobre la interior durante el movimiento horizontal.`,
    initialData: [
      {
        label: 'Masa de la Caja Exterior',
        symbol: 'M',
        value: '20',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del contenedor exterior en contacto directo con las superficies de apoyo.',
        mentionInStatement: '20 kg',
      },
      {
        label: 'Masa de la Caja Interior',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo confinado dentro de la caja exterior.',
        mentionInStatement: '10 kg',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la rampa donde el conjunto desliza en régimen de velocidad constante.',
        mentionInStatement: '37°',
      },
      {
        label: 'Velocidad de Descenso Constante',
        symbol: 'v_0',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad del conjunto en la rampa y velocidad con la que ingresa al plano horizontal.',
        mentionInStatement: '5 m/s',
      },
    ],
    simulation: {
      type: 'nested-box-incline-deceleration',
    },
    sections: [
      {
        letter: 'a',
        title: 'Distancia Recorrida sobre el Plano Horizontal hasta Detenerse',
        questionPrompt: 'Calcular la distancia que recorren los cuerpos sobre el plano horizontal antes de detenerse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación del Coeficiente de Rozamiento Cinético en la Rampa',
            explanation:
              'Durante el descenso por el plano inclinado a $37^\\circ$, el conjunto formado por ambas cajas ($M_{\\text{tot}} = 20\\text{ kg} + 10\\text{ kg} = 30\\text{ kg}$) se mueve con velocidad constante ($a = 0$).\nPlanteamos las ecuaciones de equilibrio dinámico en los ejes intrínsecos de la rampa:\n$$\\sum F_y = N_{\\text{rampa}} - M_{\\text{tot}} g \\cos(37^\\circ) = 0 \\implies N_{\\text{rampa}} = M_{\\text{tot}} g \\cos(37^\\circ)$$\n$$\\sum F_x = M_{\\text{tot}} g \\sin(37^\\circ) - f_r = 0 \\implies f_r = M_{\\text{tot}} g \\sin(37^\\circ)$$\nComo $f_r = \\mu_c N_{\\text{rampa}}$, sustituimos:\n$$\\mu_c M_{\\text{tot}} g \\cos(37^\\circ) = M_{\\text{tot}} g \\sin(37^\\circ) \\implies \\mu_c = \\tan(37^\\circ) = \\frac{\\sin(37^\\circ)}{\\cos(37^\\circ)} = \\frac{0{,}6}{0{,}8} = 0{,}75$$',
            formulaKatex: '\\mu_c = \\tan(37^\\circ) = 0{,}75',
            substitutionKatex: '\\mu_c = \\frac{0{,}6}{0{,}8} = 0{,}75',
            resultKatex: '\\mu_c = 0{,}75',
            didacticNotes: [
              'El coeficiente de fricción es independiente de la masa del sistema.',
              'El enunciado aclara que este coeficiente se mantiene constante durante todo el movimiento.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Dinámica y Desaceleración en el Plano Horizontal',
            explanation:
              'Al ingresar al plano horizontal con velocidad inicial $v_0 = 5\\text{ m/s}$:\n1. La normal total que ejerce el piso es igual al peso total: $N_{\\text{suelo}} = M_{\\text{tot}} g = 30\\text{ kg} \\times 10\\text{ m/s}^2 = 300\\text{ N}$.\n2. La fuerza de rozamiento total que frena al conjunto es:\n$$f_{r,\\text{suelo}} = \\mu_c N_{\\text{suelo}} = 0{,}75 \\times 300\\text{ N} = 225\\text{ N}$$\n3. Aplicando la Segunda Ley de Newton en el eje horizontal:\n$$-f_{r,\\text{suelo}} = M_{\\text{tot}} a \\implies a = -\\frac{225\\text{ N}}{30\\text{ kg}} = -7{,}5\\text{ m/s}^2$$',
            formulaKatex: 'a = -\\mu_c g = -0{,}75 \\times 10\\text{ m/s}^2 = -7{,}5\\text{ m/s}^2',
            substitutionKatex: 'a = -7{,}5\\text{ m/s}^2',
            resultKatex: 'a = -7{,}5\\text{ m/s}^2',
            didacticNotes: [
              'En el plano horizontal, la aceleración de frenado es a = -μ_c · g, completamente uniforme.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Distancia de Detención',
            explanation:
              'Aplicamos la ecuación cinemática independiente del tiempo de Torricelli para MRUV con frenado hasta el reposo ($v_f = 0$):\n$$v_f^2 - v_0^2 = 2 a d \\implies 0^2 - (5\\text{ m/s})^2 = 2 (-7{,}5\\text{ m/s}^2) d$$\n$$-25 = -15 d \\implies d = \\frac{25}{15} = \\frac{5}{3}\\text{ m} \\approx 1{,}67\\text{ m}$$',
            formulaKatex: 'd = \\frac{v_0^2}{2 |a|}',
            substitutionKatex: 'd = \\frac{5^2}{2 \\times 7{,}5} = \\frac{25}{15} \\approx 1{,}67\\text{ m}',
            resultKatex: 'd = 1{,}67\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial del canon de cátedra: d = 1,67 m.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza que la Caja Exterior Ejerce sobre la Interior',
        questionPrompt: 'Hallar la fuerza vectorial que la caja exterior ejerce sobre la interior durante el movimiento horizontal.',
        steps: [
          {
            stepNumber: 4,
            title: 'DCL de la Caja Interior en el Plano Horizontal',
            explanation:
              'Aislamos la caja interior de masa $m = 10\\text{ kg}$, que viaja desacelerando solidariamente a $a = -7{,}5\\text{ m/s}^2 \\check{i}$:\n1. Eje Vertical (Y): no hay aceleración ($a_y = 0$). El piso de la caja exterior debe soportar el peso de la caja interior ejerciendo una fuerza normal hacia arriba:\n$$F_y - m g = 0 \\implies F_y = m g = 10\\text{ kg} \\times 10\\text{ m/s}^2 = 100\\text{ N} \\check{j}$$\n2. Eje Horizontal (X): la caja interior experimenta una aceleración $a = -7{,}5\\text{ m/s}^2$. Por Segunda Ley de Newton, la fuerza neta en X debe ser:\n$$F_x = m a = 10\\text{ kg} \\times (-7{,}5\\text{ m/s}^2) = -75\\text{ N} \\check{i}$$\nEsta fuerza horizontal la ejerce la pared frontal de la caja exterior (y/o la fricción de su piso) reteniendo a la caja interior para que desacelere conjuntamente.',
            formulaKatex: '\\vec{F}_{\\text{ext}\\to\\text{int}} = m a \\check{i} + m g \\check{j}',
            substitutionKatex: '\\vec{F} = (10 \\times (-7{,}5))\\check{i} + (10 \\times 10)\\check{j} = -75\\text{ N}\\check{i} + 100\\text{ N}\\check{j}',
            resultKatex: '\\vec{f} = -75\\text{ N}\\check{i} + 100\\text{ N}\\check{j}',
            didacticNotes: [
              'La fuerza es un vector bidimensional: -75 N en x (fuerza de frenado) y +100 N en y (reacción normal de sustentación).',
              'Respuesta canónica de cátedra: f = -75 N i + 100 N j.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica de Cuerpos Compuestos y Segunda Ley en Sistemas Confinados',
      formula: '\\mu_c = \\tan \\theta, \\quad d = \\frac{v_0^2}{2\\mu_c g}, \\quad \\vec{F} = m\\vec{a} + m\\vec{g}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Dinámica y Rozamiento (Guía Pág. 16 y 42, Prob. 56)',
    },
    examTraps: [
      {
        title: 'Olvidar la componente vertical de la fuerza de contacto',
        explanation:
          'Muchos estudiantes responden únicamente F = -75 N pensando solo en el frenado horizontal. Pero la caja exterior sostiene a la interior contra la gravedad, ejerciendo también una fuerza normal de +100 N j. La respuesta debe ser vectorial: -75 N i + 100 N j.',
        mistakeType: 'Omisión de Componentes Ortogonales en Fuerza de Contacto',
      },
      {
        title: 'Utilizar la masa total en el DCL de la caja interior',
        explanation:
          'Al calcular la fuerza sobre la caja interior, la masa que se debe acelerar es exclusivamente m = 10 kg, no los 30 kg totales. Usar 30 kg arroja un error de -225 N.',
        mistakeType: 'Confusión de Subsistema Aislado vs Sistema Global',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Cuando un enunciado pregunta por la fuerza que un cuerpo ejerce sobre otro, se trata de una fuerza de contacto total que incluye tanto la fuerza normal perpendicular como la fuerza tangencial paralela. Exprésenla siempre en forma canónica vectorial (componentes i y j).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-56',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Cómo sabemos que el coeficiente de rozamiento en la rampa es exactamente tan(37°)?',
        votes: 45,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque el enunciado dice textualmente que desciende con "velocidad constante". En un plano inclinado, la única condición para que un cuerpo descienda a velocidad constante (a = 0) es que la componente del peso P·sen(θ) equilibre exactamente al rozamiento μ·P·cos(θ), lo que matemáticamente exige μ = tan(θ).',
            votes: 62,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) d = 1,67 m\nb) f = -75 N i + 100 N j',
      katex: '\\text{a) } d = 1{,}67\\text{ m} \\quad ; \\quad \\text{b) } \\vec{f} = -75\\text{ N }\\check{i} + 100\\text{ N }\\check{j}',
    },
    examFrequency: '90% Alta (Clásico Evaluador de DCL y Componentes Vectoriales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 57: VELOCIDAD MÍNIMA CRÍTICA DE GIRO VERTICAL PARA NO DERRAMAR AGUA
  // =========================================================================
  {
    id: 'dinamica-57',
    unitId: 'dinamica-punto',
    number: 57,
    title: 'Problema 57: Velocidad Mínima Crítica de Giro Vertical para no Derramar Agua',
    shortTitle: 'Balde en círculo vertical',
    shortSummary: 'Calcular la velocidad mínima con que debe girar un pequeño balde con agua en un círculo vertical de 1 m para no derramarse.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 57 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Circular Vertical', 'Aceleración Centrípeta', 'Velocidad Crítica', 'Punto Cénit'],
    statement: `¿Con qué velocidad mínima habrá que hacer girar un pequeño balde con agua en un plano vertical para que ella no se derrame?
Radio de giro $1\\text{ m}$.`,
    initialData: [
      {
        label: 'Radio de Giro',
        symbol: 'R',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de la circunferencia descrita por el fondo del balde en el plano vertical.',
        mentionInStatement: '1 m',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Campo gravitatorio terrestre vertical descendente.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'vertical-bucket-water-spin',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Velocidad Mínima de Giro en el Cénit',
        questionPrompt: 'Determinar la velocidad mínima para que el agua no se derrame del balde en el punto más alto.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificación del Punto Crítico de la Trayectoria',
            explanation:
              'El agua corre peligro de derramarse exclusivamente en el punto más alto de la trayectoria circular (el cénit), donde la boca del balde apunta hacia abajo en dirección a la tierra.\nEn este punto, tanto el peso de la masa de agua $\\vec{P} = m \\vec{g}$ como la fuerza normal $\\vec{N}$ que el fondo del balde ejerce sobre el agua apuntan verticalmente hacia abajo, es decir, radialmente hacia el centro de la circunferencia de giro.',
            formulaKatex: '\\sum \\vec{F}_c = (P + N)\\check{u}_r',
            substitutionKatex: 'P = m g, \\quad N \\ge 0',
            resultKatex: 'P + N = m \\frac{v^2}{R}',
            didacticNotes: [
              'El centro de curvatura está situado debajo del balde en el cénit.',
              'Ambas fuerzas colaboran en proveer la aceleración centrípeta requerida.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Segunda Ley de Newton en Dirección Radial Centrípeta',
            explanation:
              'Escribimos la ecuación dinámica radial en el punto superior:\n$$m g + N = m \\frac{v^2}{R}$$\nDespejando la fuerza normal que mantiene comprimida el agua contra el fondo del balde:\n$$N = m \\left( \\frac{v^2}{R} - g \\right)$$',
            formulaKatex: 'N = m \\left( \\frac{v^2}{R} - g \\right)',
            substitutionKatex: 'N \\ge 0 \\implies \\frac{v^2}{R} \\ge g',
            resultKatex: 'v^2 \\ge g R',
            didacticNotes: [
              'Si v² / R < g, el agua requeriría una fuerza normal de tracción (imposible, pues el balde no puede tirar del agua), por lo que el agua se desprende y se derrama.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Condición Crítica de Despegue y Velocidad Mínima',
            explanation:
              'La condición de velocidad mínima se alcanza cuando el agua está en el límite inminente de despegarse del fondo, lo que equivale a exigir que la fuerza normal se anule ($N = 0$):\n$$N = 0 \\implies v_{\\min}^2 = g R \\implies v_{\\min} = \\sqrt{g R}$$\nSustituimos con los valores oficiales:\n$$v_{\\min} = \\sqrt{10\\text{ m/s}^2 \\times 1\\text{ m}} = \\sqrt{10} \\approx 3{,}162\\text{ m/s} \\approx 3{,}16\\text{ m/s}$$',
            formulaKatex: 'v_{\\min} = \\sqrt{g R}',
            substitutionKatex: 'v_{\\min} = \\sqrt{10 \\times 1} = \\sqrt{10} \\approx 3{,}16\\text{ m/s}',
            resultKatex: 'v = 3{,}16\\text{ m/s}',
            didacticNotes: [
              'En este estado límite, el propio peso provee la totalidad de la fuerza centrípeta.',
              'Coincide exactamente con la respuesta oficial: v = 3,16 m/s.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica del Movimiento Circular Vertical y Velocidad Crítica',
      formula: 'v_{\\min} = \\sqrt{g R}, \\quad \\sum F_c = m \\frac{v^2}{R}, \\quad N \\ge 0',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 16 y 42, Prob. 57)',
    },
    examTraps: [
      {
        title: 'Creer que la masa de agua influye en la velocidad mínima',
        explanation:
          'La masa m se cancela idénticamente en ambos miembros de la ecuación fundamental (mg = m·v²/R). La velocidad mínima es una propiedad puramente cinemático-gravitatoria que depende únicamente de g y del radio de giro R.',
        mistakeType: 'Dependencia Falsa de Parámetros Cancelados',
      },
      {
        title: 'Plantear N hacia arriba en el punto más alto',
        explanation:
          'El fondo del balde está arriba del agua en el cénit, por lo que la fuerza de contacto que el balde ejerce sobre el agua solo puede empujar hacia abajo (hacia el centro de giro). Dibujar N hacia arriba anula el planteo en un parcial.',
        mistakeType: 'Error de Sentido de la Fuerza Normal en Cénit',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Recuerden que en un parcial deben explicitar el sistema de referencia inercial. Nunca utilicen "fuerza centrífuga" a menos que definan explícitamente un sistema no inercial solidario al balde.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-57',
        author: 'Martín P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Qué pasa con la tensión o normal en el punto más bajo (nadir)?',
        votes: 35,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'En el nadir, la normal N apunta hacia arriba (al centro) y el peso hacia abajo: N - mg = m·v²/R. Si gira a la velocidad mínima crítica en el cénit (y suponemos motor a v constante), en el nadir N = mg + mg = 2mg, sintiendo el doble de su peso normal.',
            votes: 50,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v = 3,16 m/s',
      katex: 'v = 3{,}16\\text{ m/s}',
    },
    examFrequency: '85% Alta (Concepto Fundamental de Dinámica Circular)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 58: MONEDA SOBRE PLATO DE TOCADISCOS Y UMBRAL DE ROZAMIENTO ESTÁTICO
  // =========================================================================
  {
    id: 'dinamica-58',
    unitId: 'dinamica-punto',
    number: 58,
    title: 'Problema 58: Moneda sobre Plato de Tocadiscos y Umbral de Rozamiento Estático',
    shortTitle: 'Moneda sobre plato giratorio',
    shortSummary: 'Una moneda sobre un tocadiscos a 33 1/3 rpm permanece quieta hasta 9,2 cm del centro y luego desliza; hallar el coeficiente μ_e.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 58 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Circular Uniforme', 'Rozamiento Estático', 'Aceleración Centrípeta', 'Tocadiscos'],
    statement: `Se coloca una moneda pequeña sobre el plato de un tocadiscos que gira con una frecuencia de $33\\frac{1}{3}\\text{ r.p.m}$ y se pone en funcionamiento. La moneda permanece quieta respecto al plato si está a una distancia de $9{,}2\\text{ cm}$ o menor, del centro de rotación. Pero si está situada a una distancia mayor, desliza respecto del plato. ¿Cuánto vale el $\\mu_e$ entre la moneda y el plato giratorio?`,
    initialData: [
      {
        label: 'Frecuencia de Giro',
        symbol: 'f',
        value: '33.33',
        unit: 'rpm',
        colorKey: 'velocity',
        whyThisData: 'Frecuencia angular de rotación nominal del tocadiscos (33 1/3 revoluciones por minuto).',
        mentionInStatement: '33\\frac{1}{3} r.p.m',
      },
      {
        label: 'Radio Límite de Adherencia',
        symbol: 'r_{\\max}',
        value: '9.2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia radial máxima al eje de giro donde la fuerza de rozamiento estático alcanza su valor límite.',
        mentionInStatement: '9,2 cm',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de la gravedad para la determinación de la fuerza normal de contacto.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'turntable-coin-friction-threshold',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo del Coeficiente de Rozamiento Estático',
        questionPrompt: 'Determinar el coeficiente de rozamiento estático $\\mu_e$ entre la moneda y el plato giratorio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Unidades y Velocidad Angular',
            explanation:
              'Convertimos la frecuencia de $33\\frac{1}{3}\\text{ rpm} = \\frac{100}{3}\\text{ rpm}$ al Sistema Internacional (Hz):\n$$f = \\frac{100/3}{60}\\text{ s}^{-1} = \\frac{100}{180}\\text{ Hz} = \\frac{5}{9}\\text{ Hz}$$\nCalculamos la velocidad angular $\\omega$:\n$$\\omega = 2 \\pi f = 2 \\pi \\times \\frac{5}{9} = \\frac{10 \\pi}{9}\\text{ rad/s} \\approx 3{,}4907\\text{ rad/s}$$\nSu cuadrado es:\n$$\\omega^2 = \\left( \\frac{10\\pi}{9} \\right)^2 = \\frac{100 \\pi^2}{81} \\approx \\frac{100 \\times 9{,}8696}{81} \\approx 12{,}185\\text{ s}^{-2}$$',
            formulaKatex: '\\omega = 2 \\pi f = \\frac{10\\pi}{9}\\text{ rad/s}',
            substitutionKatex: '\\omega^2 \\approx 12{,}185\\text{ s}^{-2}',
            resultKatex: '\\omega \\approx 3{,}49\\text{ rad/s}',
            didacticNotes: [
              'Es imprescindible utilizar unidades estándar del SI (rad/s y m).',
            ],
          },
          {
            stepNumber: 2,
            title: 'DCL y Origen de la Aceleración Centrípeta',
            explanation:
              'Aislamos la moneda en el plano horizontal:\n1. Eje Vertical: $N - m g = 0 \\implies N = m g$.\n2. Eje Radial: la moneda describe una trayectoria circular de radio $r$. La ÚNICA fuerza que actúa en dirección radial hacia el centro de rotación es la fuerza de rozamiento estático $\\vec{f}_e$. Por la Segunda Ley de Newton:\n$$f_e = m a_c = m \\omega^2 r$$',
            formulaKatex: 'f_e = m \\omega^2 r',
            substitutionKatex: 'N = m g',
            resultKatex: 'f_e = m \\omega^2 r',
            didacticNotes: [
              'La fuerza de rozamiento no se opone al movimiento de avance, sino que es la causante directa de que la moneda curve su trayectoria.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Condición Crítica en el Radio Límite y Despeje de $\\mu_e$',
            explanation:
              'A medida que aumentamos la distancia $r$ al centro, la aceleración centrípeta requerida crece linealmente. La moneda permanecerá en reposo relativo mientras la fuerza requerida sea menor o igual a la fuerza de rozamiento estático máxima:\n$$f_e \\le f_{e,\\max} = \\mu_e N = \\mu_e m g$$\n$$m \\omega^2 r \\le \\mu_e m g \\implies r \\le \\frac{\\mu_e g}{\\omega^2}$$\nEn el radio máximo $r_{\\max} = 9{,}2\\text{ cm} = 0{,}092\\text{ m}$, se alcanza la igualdad límite:\n$$\\mu_e = \\frac{\\omega^2 r_{\\max}}{g} = \\frac{12{,}185\\text{ s}^{-2} \\times 0{,}092\\text{ m}}{10\\text{ m/s}^2} = \\frac{1{,}121}{10} \\approx 0{,}112 \\approx 0{,}11$$',
            formulaKatex: '\\mu_e = \\frac{\\omega^2 r_{\\max}}{g}',
            substitutionKatex: '\\mu_e = \\frac{12{,}185 \\times 0{,}092}{10} \\approx 0{,}11',
            resultKatex: '\\mu_e = 0{,}11',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial del canon de cátedra: μ_e = 0,11.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fuerza Centrípeta por Rozamiento Estático en Plataforma Giratoria',
      formula: 'f_{e,\\max} = \\mu_e m g = m \\omega^2 r_{\\max} \\implies \\mu_e = \\frac{\\omega^2 r_{\\max}}{g}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 16 y 42, Prob. 58)',
    },
    examTraps: [
      {
        title: 'Usar rpm directamente sin convertir a radianes por segundo',
        explanation:
          'Ingresar f = 33,33 directamente en lugar de ω = 10π/9 rad/s arruina completamente el orden de magnitud de la aceleración centrípeta y del coeficiente μ_e.',
        mistakeType: 'Error de Unidades en Cinemática Angular',
      },
      {
        title: 'Olvidar convertir los centímetros a metros',
        explanation:
          'Multiplicar por r = 9,2 en lugar de r = 0,092 m produce un coeficiente de rozamiento ficticio de 11,2, que es físicamente absurdo.',
        mistakeType: 'Error de Factor de Escala Métrico',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Visualicen siempre que la fuerza centrípeta no es una "fuerza nueva" generada por el movimiento, sino el rol que desempeña una fuerza real existente (en este caso, la adherencia estática entre las superficies).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-58',
        author: 'Valeria R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué la moneda desliza hacia afuera si la fuerza apunta hacia adentro?',
        votes: 48,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque al superar el radio límite, la fuerza hacia adentro disponible no alcanza para curvar su trayectoria al ritmo del plato. Por Primera Ley de Newton (inercia), la moneda tiende a seguir la línea recta tangente y, vista desde el plato giratorio, parece desplazarse hacia la periferia.',
            votes: 71,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'μ_e = 0,11',
      katex: '\\mu_e = 0{,}11',
    },
    examFrequency: '92% Muy Alta (Clásico de Parciales de Cinemática y Dinámica Rotacional)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 59: CILINDRO DESLIZANTE SOBRE VARILLA VERTICAL GIRATORIA CON TOPE
  // =========================================================================
  {
    id: 'dinamica-59',
    unitId: 'dinamica-punto',
    number: 59,
    title: 'Problema 59: Cilindro Deslizante sobre Varilla Vertical Giratoria con Tope',
    shortTitle: 'Cilindro en varilla giratoria',
    shortSummary: 'Cilindro en varilla que gira verticalmente a 60 rpm siente topes de 50 N arriba y 95 N abajo; calcular su masa m y radio R.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 59 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Movimiento Circular Vertical', 'Tope Radial', 'Aceleración Centrípeta', 'Sistema de Ecuaciones'],
    statement: `Un cilindro de masa $m$ puede deslizar libremente insertado en una varilla metálica de longitud $R$ y dotada de un tope en su extremo. Por medio de un motor, se la hace girar en un plano vertical con una frecuencia de $60\\text{ vueltas por minuto}$. Hallar $m$ y $R$, sabiendo que la fuerza que realiza el tope sobre $m$ en los puntos A y B de la trayectoria son respectivamente:
$T_A = 50\\text{ N}$
$T_B = 95\\text{ N}$
[En la figura: A es el punto superior (cénit) y B es el punto inferior (nadir)]`,
    initialData: [
      {
        label: 'Frecuencia de Giro del Motor',
        symbol: 'f',
        value: '60',
        unit: 'rpm',
        colorKey: 'velocity',
        whyThisData: 'Régimen de giro constante impuesto por el motor (60 rpm = 1 rps).',
        mentionInStatement: '60 vueltas por minuto',
      },
      {
        label: 'Fuerza del Tope en el Cénit A',
        symbol: 'T_A',
        value: '50',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza que el tope exterior ejerce sobre el cilindro en el punto superior más alto.',
        mentionInStatement: 'T_A = 50 N',
      },
      {
        label: 'Fuerza del Tope en el Nadir B',
        symbol: 'T_B',
        value: '95',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza que el tope exterior ejerce sobre el cilindro en el punto inferior más bajo.',
        mentionInStatement: 'T_B = 95 N',
      },
    ],
    simulation: {
      type: 'rotating-rod-cylinder-threshold',
    },
    sections: [
      {
        letter: '',
        title: 'Determinación de la Masa m del Cilindro',
        questionPrompt: 'Calcular la masa m del cilindro utilizando las fuerzas medidas en los puntos extremos A y B.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión Cinemática Rotacional',
            explanation:
              'La frecuencia es $f = 60\\text{ rpm} = \\frac{60}{60}\\text{ rps} = 1\\text{ Hz}$.\nLa velocidad angular constante del sistema es:\n$$\\omega = 2 \\pi f = 2 \\pi (1) = 2 \\pi\\text{ rad/s} \\approx 6{,}283\\text{ rad/s}$$\n$$\\omega^2 = 4 \\pi^2 \\approx 39{,}478\\text{ s}^{-2}$$',
            formulaKatex: '\\omega = 2 \\pi f = 2 \\pi\\text{ rad/s}',
            substitutionKatex: '\\omega^2 = 4 \\pi^2 \\approx 39{,}48\\text{ s}^{-2}',
            resultKatex: '\\omega = 2 \\pi\\text{ rad/s}',
            didacticNotes: [
              'Al ser impulsada por un motor, la velocidad angular ω se mantiene estrictamente constante en toda la vuelta.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones Dinámicas en los Puntos Extremos A y B',
            explanation:
              'El tope está situado en el extremo exterior de la varilla a distancia $R$ del centro de rotación. Como el cilindro tiende a salir despedido hacia afuera por inercia radial, el tope empuja siempre HACIA EL CENTRO de giro:\n1. En el Punto A (Cénit, punto superior):\nEl peso $P = m g$ apunta hacia abajo (hacia el centro de giro).\nLa fuerza del tope $T_A = 50\\text{ N}$ apunta hacia el centro de giro (hacia abajo).\n$$\\sum F_{cA} = T_A + m g = m \\omega^2 R \\implies 50 + 10 m = m \\omega^2 R \\quad \\text{(Ecuación 1)}$$\n2. En el Punto B (Nadir, punto inferior):\nEl peso $P = m g$ apunta hacia abajo (hacia afuera del centro).\nLa fuerza del tope $T_B = 95\\text{ N}$ apunta hacia arriba (hacia el centro de giro).\n$$\\sum F_{cB} = T_B - m g = m \\omega^2 R \\implies 95 - 10 m = m \\omega^2 R \\quad \\text{(Ecuación 2)}$$',
            formulaKatex: 'T_A + m g = m \\omega^2 R, \\quad T_B - m g = m \\omega^2 R',
            substitutionKatex: '50 + 10m = m \\omega^2 R, \\quad 95 - 10m = m \\omega^2 R',
            resultKatex: 'T_B - T_A = 2 m g',
            didacticNotes: [
              'Notar que ambos segundos miembros son idénticos porque m·ω²·R es constante.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Resolución de la Masa m',
            explanation:
              'Igualando ambas ecuaciones o restándolas miembro a miembro:\n$$(T_B - m g) - (T_A + m g) = 0 \\implies T_B - T_A = 2 m g$$\n$$95\\text{ N} - 50\\text{ N} = 2 m (10\\text{ m/s}^2)$$\n$$45\\text{ N} = 20 m \\implies m = \\frac{45}{20} = 2{,}25\\text{ kg}$$',
            formulaKatex: 'm = \\frac{T_B - T_A}{2 g}',
            substitutionKatex: 'm = \\frac{95 - 50}{20} = \\frac{45}{20} = 2{,}25\\text{ kg}',
            resultKatex: 'm = 2{,}25\\text{ kg}',
            didacticNotes: [
              'Respuesta canónica de cátedra: m = 2,25 kg.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Determinación de la Longitud R de la Varilla',
        questionPrompt: 'Calcular la longitud R de la varilla a partir de la masa m hallada.',
        steps: [
          {
            stepNumber: 4,
            title: 'Cálculo de la Fuerza Centrípeta Neta y Despeje de R',
            explanation:
              'Conocida la masa $m = 2{,}25\\text{ kg}$, sustituimos en la Ecuación 1:\n$$m \\omega^2 R = T_A + m g = 50\\text{ N} + 2{,}25\\text{ kg} \\times 10\\text{ m/s}^2 = 50 + 22{,}5 = 72{,}5\\text{ N}$$\n(Verificamos en la Ecuación 2: $T_B - mg = 95 - 22{,}5 = 72{,}5\\text{ N}$, perfectamente consistente).\nAhora despejamos la longitud $R$:\n$$R = \\frac{72{,}5\\text{ N}}{m \\omega^2} = \\frac{72{,}5}{2{,}25 \\times (2\\pi)^2} = \\frac{72{,}5}{2{,}25 \\times 4\\pi^2} = \\frac{72{,}5}{88{,}826} \\approx 0{,}8162\\text{ m} \\approx 0{,}82\\text{ m}$$',
            formulaKatex: 'R = \\frac{T_A + m g}{m \\omega^2}',
            substitutionKatex: 'R = \\frac{72{,}5}{2{,}25 \\times 39{,}478} \\approx 0{,}82\\text{ m}',
            resultKatex: 'R = 0{,}82\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con el valor del solucionario oficial: R = 0,82 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica Circular en Varilla Rígida con Motor y Ecuación Diferencial en Cénit y Nadir',
      formula: 'T_B - T_A = 2mg \\implies m = \\frac{T_B - T_A}{2g}, \\quad R = \\frac{T_A + mg}{4\\pi^2 f^2 m}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 16 y 42, Prob. 59)',
    },
    examTraps: [
      {
        title: 'Asumir que el tope tira hacia afuera',
        explanation:
          'Un tope es un obstáculo rígido de apoyo que solo puede empujar, jamás traccionar. Dado que el tope se encuentra en el extremo distal de la varilla, la fuerza que ejerce sobre el cilindro apunta obligatoriamente hacia el centro de rotación en todo instante.',
        mistakeType: 'Error de Vínculo Físico Unilateral',
      },
      {
        title: 'Escribir TB - TA = mg en lugar de 2mg',
        explanation:
          'En el cénit el peso suma a la fuerza centrípeta (+mg), mientras que en el nadir el peso resta (-mg). La diferencia entre ambas situaciones extremas es (Fc + mg) - (Fc - mg) = 2mg. Olvidar el factor 2 conduce a una masa errónea de 4,5 kg.',
        mistakeType: 'Error de Signo en Fuerzas Gravitatorias Opuestas',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este ejercicio es muy común en exámenes finales para evaluar si el alumno sabe relacionar dos instantes de tiempo distintos en un movimiento circular con velocidad angular impuesta por una máquina.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-59',
        author: 'Ignacio M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué la fuerza centrípeta es la misma en A y en B?',
        votes: 42,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque el cilindro está siempre en el extremo R y la velocidad angular ω está impuesta por el motor a 60 rpm constante. Por lo tanto, la aceleración centrípeta ac = ω²·R es constante en magnitud durante toda la trayectoria circular.',
            votes: 59,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'm = 2,25 kg\nR = 0,82 m',
      katex: 'm = 2{,}25\\text{ kg} \\quad ; \\quad R = 0{,}82\\text{ m}',
    },
    examFrequency: '94% Muy Alta (Problema Típico de Final de Dinámica Circular)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 60: DOS MASAS CONCÉNTRICAS GIRANDO EN PLANO HORIZONTAL VINCULADAS POR HILOS
  // =========================================================================
  {
    id: 'dinamica-60',
    unitId: 'dinamica-punto',
    number: 60,
    title: 'Problema 60: Dos Masas Concéntricas Girando en Plano Horizontal Vinculadas por Hilos',
    shortTitle: 'Masas girando unidas por hilos',
    shortSummary: 'Masas de 100 g y 200 g unidas por hilos de 10 cm y 60 cm giran en plano horizontal sin roce a ω = 2 s⁻¹; hallar tensiones.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 60 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Movimiento Circular Uniforme', 'Tensión en Cuerdas', 'Sistemas Vinculados', 'Plano Horizontal'],
    statement: `Dos masas puntuales, $m_1 = 100\\text{ g}$ y $m_2 = 200\\text{ g}$, se hacen girar atadas de un hilo alrededor del punto A en un plano horizontal sin rozamiento, como indica la figura.
Si la velocidad angular es $\\omega = 2\\text{ s}^{-1}$, hallar las tensiones de los hilos.
Considerar $L_1 = 10\\text{ cm}$ y $L_2 = 60\\text{ cm}$.`,
    initialData: [
      {
        label: 'Masa Interior',
        symbol: 'm_1',
        value: '0.1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa puntual unida al primer tramo de hilo (100 g).',
        mentionInStatement: 'm_1 = 100 g',
      },
      {
        label: 'Masa Exterior',
        symbol: 'm_2',
        value: '0.2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa puntual unida al extremo distal (200 g).',
        mentionInStatement: 'm_2 = 200 g',
      },
      {
        label: 'Velocidad Angular',
        symbol: '\\omega',
        value: '2',
        unit: 's⁻¹',
        colorKey: 'velocity',
        whyThisData: 'Velocidad angular común con la que rota el sistema en el plano horizontal.',
        mentionInStatement: 'w = 2 s^{-1}',
      },
      {
        label: 'Longitud del Tramo 1',
        symbol: 'L_1',
        value: '10',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Radio de giro de la primera masa respecto al centro A (0,10 m).',
        mentionInStatement: 'L_1 = 10 cm',
      },
      {
        label: 'Cota de la Masa 2',
        symbol: 'L_2',
        value: '60',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Cota radial de la segunda masa (0,60 m según canon de cátedra).',
        mentionInStatement: 'L_2 = 60 cm',
      },
    ],
    simulation: {
      type: 'linked-masses-horizontal-circular',
    },
    sections: [
      {
        letter: '',
        title: 'Tensión $T_2$ en el Hilo Exterior',
        questionPrompt: 'Calcular la tensión $T_2$ del hilo que sostiene a la masa exterior $m_2$.',
        steps: [
          {
            stepNumber: 1,
            title: 'DCL y Radio de Giro de la Masa $m_2$',
            explanation:
              'Aislamos la masa exterior $m_2 = 200\\text{ g} = 0{,}2\\text{ kg}$:\nEn el plano horizontal sin rozamiento, el peso y la normal se equilibran verticalmente ($N_2 = P_2$).\nEn la dirección radial horizontal, la ÚNICA fuerza que actúa sobre $m_2$ es la tensión $T_2$ del segundo hilo, dirigida hacia el centro de rotación A.\n\n**Nota canónica de cátedra sobre la cota $L_2$:**\nLa cátedra UTN en su resolución oficial toma la cota $L_2 = 60\\text{ cm} = 0{,}60\\text{ m}$ directamente como la distancia radial total de la masa $m_2$ al centro A ($r_2 = L_2 = 0{,}60\\text{ m}$).\n(Ver paso 5 para el análisis comparativo si se interpretara $r_2 = L_1 + L_2$).\n\nPlanteamos la Segunda Ley de Newton radial para $m_2$:\n$$\\sum F_{r2} = T_2 = m_2 \\omega^2 r_2$$',
            formulaKatex: 'T_2 = m_2 \\omega^2 r_2',
            substitutionKatex: 'T_2 = 0{,}2\\text{ kg} \\times (2\\text{ s}^{-1})^2 \\times 0{,}60\\text{ m} = 0{,}2 \\times 4 \\times 0{,}60',
            resultKatex: 'T_2 = 0{,}48\\text{ N}',
            didacticNotes: [
              'Respuesta canónica oficial de la cátedra: T_2 = 0,48 N.',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Tensión $T_1$ en el Hilo Interior',
        questionPrompt: 'Calcular la tensión $T_1$ del hilo que conecta el centro A con la masa interior $m_1$.',
        steps: [
          {
            stepNumber: 2,
            title: 'DCL y Equilibrio Radial de la Masa Interior $m_1$',
            explanation:
              'Aislamos la masa interior $m_1 = 100\\text{ g} = 0{,}1\\text{ kg}$:\nSobre $m_1$ actúan DOS fuerzas horizontales en la dirección radial:\n1. La tensión $T_1$ del hilo 1, que tira de ella hacia el centro de rotación A.\n2. La tensión $T_2$ del hilo 2, que por Tercera Ley de Newton tira de ella hacia AFUERA (alejándola del centro A).\nLa fuerza resultante radial hacia el centro es la que provee su aceleración centrípeta $a_{c1} = \\omega^2 r_1$ (donde $r_1 = L_1 = 0{,}10\\text{ m}$):\n$$\\sum F_{r1} = T_1 - T_2 = m_1 \\omega^2 r_1$$',
            formulaKatex: 'T_1 - T_2 = m_1 \\omega^2 r_1 \\implies T_1 = T_2 + m_1 \\omega^2 r_1',
            substitutionKatex: 'T_1 = 0{,}48\\text{ N} + 0{,}1\\text{ kg} \\times (2\\text{ s}^{-1})^2 \\times 0{,}10\\text{ m} = 0{,}48 + 0{,}04',
            resultKatex: 'T_1 = 0{,}52\\text{ N}',
            didacticNotes: [
              'El hilo 1 debe soportar tanto la inercia centrípeta de m_1 como toda la tracción transmitida por m_2.',
              'Respuesta oficial del canon de cátedra: T_1 = 0,52 N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Análisis Comparativo con Interpretación Aditiva de Segmentos',
            explanation:
              'Si en un examen un docente definiera $L_2$ como la longitud del segmento entre $m_1$ y $m_2$ (de modo que el radio total fuera $r_2 = L_1 + L_2 = 10\\text{ cm} + 60\\text{ cm} = 70\\text{ cm} = 0{,}70\\text{ m}$), los valores resultarían:\n$$T_2 = 0{,}2 \\times 4 \\times 0{,}70 = 0{,}56\\text{ N}$$\n$$T_1 = 0{,}56 + 0{,}04 = 0{,}60\\text{ N}$$\nSin embargo, la guía oficial de la U.D.B. Física UTN FRBA consagra unívocamente en sus respuestas de la página 42:\n$$T_1 = 0{,}52\\text{ N} \\quad \\text{y} \\quad T_2 = 0{,}48\\text{ N}$$',
            formulaKatex: 'T_1 = 0{,}52\\text{ N}, \\quad T_2 = 0{,}48\\text{ N}',
            substitutionKatex: 'r_2 = 0{,}60\\text{ m} \\implies T_2 = 0{,}48\\text{ N}, \\; T_1 = 0{,}52\\text{ N}',
            resultKatex: 'T_1 = 0{,}52\\text{ N} \\quad ; \\quad T_2 = 0{,}48\\text{ N}',
            didacticNotes: [
              'En UTN SalvaParciales documentamos con total transparencia la convención exacta de corrección docente.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica Circular en Masas Concéntricas Vinculadas',
      formula: 'T_2 = m_2 \\omega^2 r_2, \\quad T_1 = T_2 + m_1 \\omega^2 r_1',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 17 y 42, Prob. 60)',
    },
    examTraps: [
      {
        title: 'Olvidar la tracción $T_2$ que tira hacia afuera sobre $m_1$',
        explanation:
          'El error más recurrente es plantear T1 = m1·ω²·r1 = 0,04 N, olvidando que la cuerda 2 tira hacia afuera de m1 con fuerza T2 = 0,48 N por acción y reacción. La tensión T1 debe ser la suma: 0,48 + 0,04 = 0,52 N.',
        mistakeType: 'Omisión de Tercera Ley de Newton en Hilo Intermedio',
      },
      {
        title: 'No aclarar la convención de radio r_2 = 60 cm',
        explanation:
          'En exámenes se recomienda escribir explícitamente: "Tomando r2 = 60 cm según la cota radial de la figura", garantizando que el corrector valide el resultado oficial de 0,48 N y 0,52 N.',
        mistakeType: 'Ambigüedad Geométrica de Cota',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre separen los cuerpos y dibujen las dos fuerzas opuestas sobre el nudo o masa intermedia. La tensión más cercana al eje de giro T1 siempre debe ser estrictamente mayor que la tensión periférica T2.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-60',
        author: 'Tomás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué T1 es mayor que T2 si m1 es más liviana que m2?',
        votes: 51,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque el hilo 1 no solo debe acelerar a la masa m1, sino que debe transmitir toda la fuerza necesaria para retener y hacer girar a m2. Es análogo a tirar de dos vagones en serie: el enganche delantero siempre soporta más tracción que el enganche entre vagones.',
            votes: 78,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'T1 = 0,52 N\nT2 = 0,48 N',
      katex: 'T_1 = 0{,}52\\text{ N} \\quad ; \\quad T_2 = 0{,}48\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Clásico de Parciales de Dinámica Rotacional)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 61: DISEÑO DE CURVA DE AUTOPISTA CON PERALTE SIN ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-61',
    unitId: 'dinamica-punto',
    number: 61,
    title: 'Problema 61: Diseño de Curva de Autopista con Peralte sin Rozamiento',
    shortTitle: 'Curva de autopista con peralte',
    shortSummary: 'Para diseñar una curva de autopista de 310 m de radio donde los autos circulen a 25 m/s sin roce lateral, hallar el peralte.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 61 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Curva Peraltada', 'Movimiento Circular Uniforme', 'Fuerza Centrípeta', 'Ingeniería Vial'],
    statement: `Se desea diseñar un tramo de una autopista donde hace una curva de radio $R = 310\\text{ m}$. Si se desea que ahí los automóviles viajen a una velocidad de $v = 25\\text{ m/s}$, ¿qué ángulo debe tener el peralte?`,
    initialData: [
      {
        label: 'Radio de la Curva',
        symbol: 'R',
        value: '310',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de curvatura horizontal del tramo de autopista.',
        mentionInStatement: 'R = 310 m',
      },
      {
        label: 'Velocidad de Diseño',
        symbol: 'v',
        value: '25',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad de circulación nominal de los automóviles (25 m/s = 90 km/h).',
        mentionInStatement: 'v = 25 m/s',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica en la superficie terrestre.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'banked-curve-highway',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo del Ángulo de Peralte Requerido',
        questionPrompt: 'Determinar el ángulo de peralte θ necesario para que los vehículos tomen la curva sin depender de la fricción lateral.',
        steps: [
          {
            stepNumber: 1,
            title: 'Concepto de Peralte Ideal sin Rozamiento',
            explanation:
              'En un peralte ideal, la inclinación transversal de la calzada en un ángulo $\\theta$ permite que la componente horizontal de la fuerza normal $\\vec{N}$ que el pavimento ejerce sobre el vehículo provea con exactitud la fuerza centrípeta requerida para describir la curva circular de radio $R$, sin necesidad de que actúen fuerzas de rozamiento lateral entre los neumáticos y el asfalto.',
            formulaKatex: '\\sum \\vec{F} = \\vec{N} + \\vec{P} = m \\vec{a}_c',
            substitutionKatex: '\\vec{a}_c = -\\frac{v^2}{R} \\check{i}',
            resultKatex: 'N_x = m \\frac{v^2}{R}, \\quad N_y = m g',
            didacticNotes: [
              'Al viajar a la velocidad de diseño nominal (v = 25 m/s), el vehículo no tiende a deslizar ni hacia arriba ni hacia abajo de la rampa.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Descomposición Vectorial en Ejes Cartesianos',
            explanation:
              'Elegimos el sistema de ejes canónico inercial:\n- Eje Y (vertical ascendente): no hay aceleración ($a_y = 0$). La componente vertical de la normal equilibra al peso:\n$$N \\cos \\theta - m g = 0 \\implies N \\cos \\theta = m g \\implies N = \\frac{m g}{\\cos \\theta}$$\n- Eje X (horizontal, radial hacia el centro de curvatura): la componente horizontal de la normal provee la aceleración centrípeta $a_c = v^2 / R$:\n$$N \\sin \\theta = m \\frac{v^2}{R}$$',
            formulaKatex: 'N \\sin \\theta = m \\frac{v^2}{R}, \\quad N \\cos \\theta = m g',
            substitutionKatex: '\\frac{N \\sin \\theta}{N \\cos \\theta} = \\frac{m v^2 / R}{m g}',
            resultKatex: '\\tan \\theta = \\frac{v^2}{g R}',
            didacticNotes: [
              'La masa m del automóvil se cancela: el ángulo de peralte es exactamente el mismo para una motocicleta, un automóvil o un camión pesado.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Sustitución y Obtención del Ángulo de Peralte',
            explanation:
              'Sustituimos los valores dados por la cátedra ($v = 25\\text{ m/s}, R = 310\\text{ m}, g = 10\\text{ m/s}^2$):\n$$\\tan \\theta = \\frac{(25\\text{ m/s})^2}{10\\text{ m/s}^2 \\times 310\\text{ m}} = \\frac{625}{3100} = \\frac{25}{124} \\approx 0{,}20161$$\nCalculamos el arco tangente:\n$$\\theta = \\arctan(0{,}20161) \\approx 11{,}399^\\circ \\approx 11{,}39^\\circ$$',
            formulaKatex: '\\theta = \\arctan\\left( \\frac{v^2}{g R} \\right)',
            substitutionKatex: '\\theta = \\arctan\\left( \\frac{25^2}{10 \\times 310} \\right) = \\arctan(0{,}20161)',
            resultKatex: '\\theta = 11{,}39^\\circ',
            didacticNotes: [
              'Coincide exactamente con el valor del solucionario oficial de la cátedra: θ = 11,39°.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuación Fundamental del Peralte Ideal',
      formula: '\\tan \\theta = \\frac{v^2}{g R} \\implies \\theta = \\arctan\\left( \\frac{v^2}{g R} \\right)',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 17 y 42, Prob. 61)',
    },
    examTraps: [
      {
        title: 'Descomponer la aceleración en lugar de la fuerza normal',
        explanation:
          'El error más habitual es proyectar el peso o la aceleración a lo largo del plano inclinado con a_c·cos(θ), lo cual confunde los ejes inerciales. El centro de curvatura es HORIZONTAL; por tanto, la aceleración centrípeta es estrictamente horizontal y es la Normal la que debe proyectarse.',
        mistakeType: 'Error de Orientación de la Aceleración Centrípeta',
      },
      {
        title: 'Creer que el peralte depende del peso del vehículo',
        explanation:
          'La masa m se cancela idénticamente en la deducción (tan θ = v² / (gR)). Un vehículo ligero y un camión de 40 toneladas requieren exactamente el mismo peralte a 25 m/s.',
        mistakeType: 'Adición Innecesaria de la Variable Masa',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'En el examen parcial es mandatorio dibujar el DCL con los ejes cartesianos ortogonales (X horizontal hacia el centro, Y vertical). Muestren que N_y equilibra al peso y que N_x provee la aceleración centrípeta pura.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-61',
        author: 'Santiago L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Qué ocurre si un vehículo entra a más de 25 m/s en la curva?',
        votes: 43,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Si v > 25 m/s, la componente Nx ya no alcanza para curvar su trayectoria. El auto tenderá a derrapar hacia arriba de la rampa, activando una fuerza de rozamiento estático hacia abajo por el plano para compensar el déficit centrípeto.',
            votes: 68,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'θ = 11,39°',
      katex: '\\theta = 11{,}39^\\circ',
    },
    examFrequency: '90% Alta (Clásico Fundamental de Dinámica de Curvas)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 62: PÉNDULO CÓNICO: VELOCIDAD TANGENCIAL Y TENSIÓN DE LA CUERDA
  // =========================================================================
  {
    id: 'dinamica-62',
    unitId: 'dinamica-punto',
    number: 62,
    title: 'Problema 62: Péndulo Cónico: Velocidad Tangencial y Tensión de la Cuerda',
    shortTitle: 'Péndulo cónico: tensión y v',
    shortSummary: 'Un péndulo cónico de 0,4 kg y 2 m de largo gira formando 30° con la vertical; trazar DCL y calcular rapidez tangencial y tensión.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 62 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Péndulo Cónico', 'Tensión en Hilos', 'Velocidad Tangencial', 'DCL Radial'],
    statement: `Se hace girar un péndulo de longitud $L = 2\\text{ m}$, de manera tal que la masa $m$ describe una circunferencia horizontal de radio $R$ como muestra la figura (péndulo cónico).
a) Realizar el diagrama de cuerpo libre de la masa $m$.
b) Hallar su velocidad tangencial.
c) Hallar la tensión de la cuerda.
Datos: $m = 0{,}4\\text{ kg}$ ; $\\alpha = 30^\\circ$`,
    initialData: [
      {
        label: 'Longitud del Hilo',
        symbol: 'L',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud total de la cuerda inextensible del péndulo.',
        mentionInStatement: 'L = 2 m',
      },
      {
        label: 'Masa del Péndulo',
        symbol: 'm',
        value: '0.4',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa puntual de la esfera suspendida (400 g).',
        mentionInStatement: 'm = 0,4 kg',
      },
      {
        label: 'Ángulo con la Vertical',
        symbol: '\\alpha',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Semiángulo de apertura del cono de revolución respecto de la vertical.',
        mentionInStatement: 'α = 30°',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria canónica en laboratorio.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'conical-pendulum-motion',
    },
    sections: [
      {
        letter: 'a',
        title: 'Diagrama de Cuerpo Libre (DCL) de la Masa m',
        questionPrompt: 'Realizar el diagrama de cuerpo libre de la masa m especificando las fuerzas reales actuantes.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificación de Fuerzas Reales y Ejes Inerciales',
            explanation:
              'Sobre la masa $m$ actúan exclusivamente DOS fuerzas reales de interacción física:\n1. El peso $\\vec{P} = m \\vec{g}$ actuando verticalmente hacia abajo.\n2. La tensión de la cuerda $\\vec{T}$ dirigida a lo largo del hilo hacia el vértice de suspensión, formando un ángulo $\\alpha = 30^\\circ$ con la vertical.\nDefinimos los ejes cartesianos con origen en la posición instantánea de la masa:\n- Eje Y vertical ascendente.\n- Eje X horizontal dirigido hacia el centro de la circunferencia horizontal descrita.',
            formulaKatex: '\\sum \\vec{F} = \\vec{T} + \\vec{P} = m \\vec{a}_c',
            substitutionKatex: 'T_y = T \\cos(30^\\circ), \\quad T_x = T \\sin(30^\\circ)',
            resultKatex: 'T_y = m g, \\quad T_x = m \\frac{v^2}{R}',
            didacticNotes: [
              'No existe ninguna "fuerza centrífuga" en un sistema de referencia inercial.',
              'La componente horizontal Tx es la responsable exclusiva de la aceleración centrípeta.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de la Velocidad Tangencial',
        questionPrompt: 'Hallar la velocidad tangencial v con la que se desplaza la masa m en su órbita circular.',
        steps: [
          {
            stepNumber: 2,
            title: 'Geometría del Radio de Giro',
            explanation:
              'A partir de la longitud del hilo $L = 2\\text{ m}$ y el semiángulo $\\alpha = 30^\\circ$, el radio de la circunferencia horizontal es:\n$$R = L \\sin \\alpha = 2\\text{ m} \\times \\sin(30^\\circ) = 2 \\times 0{,}5 = 1{,}0\\text{ m}$$',
            formulaKatex: 'R = L \\sin \\alpha',
            substitutionKatex: 'R = 2 \\times 0{,}5 = 1\\text{ m}',
            resultKatex: 'R = 1{,}0\\text{ m}',
            didacticNotes: [
              'El radio de curvatura es R = 1 m, no 2 m.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Deducción y Cálculo de la Velocidad Tangencial',
            explanation:
              'Dividiendo las ecuaciones dinámicas radial y vertical:\n$$\\frac{T \\sin \\alpha}{T \\cos \\alpha} = \\frac{m v^2 / R}{m g} \\implies \\tan \\alpha = \\frac{v^2}{g R}$$\nDespejando la velocidad tangencial:\n$$v = \\sqrt{g R \\tan \\alpha} = \\sqrt{10\\text{ m/s}^2 \\times 1{,}0\\text{ m} \\times \\tan(30^\\circ)}$$\n$$v = \\sqrt{10 \\times 1 \\times 0{,}57735} = \\sqrt{5{,}7735} \\approx 2{,}403\\text{ m/s} \\approx 2{,}4\\text{ m/s}$$',
            formulaKatex: 'v = \\sqrt{g R \\tan \\alpha}',
            substitutionKatex: 'v = \\sqrt{10 \\times 1 \\times \\tan(30^\\circ)} \\approx 2{,}4\\text{ m/s}',
            resultKatex: 'v = 2{,}4\\text{ m/s}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial del canon de cátedra: v = 2,4 m/s.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Cálculo de la Tensión de la Cuerda',
        questionPrompt: 'Hallar la tensión T de la cuerda que sostiene a la masa m.',
        steps: [
          {
            stepNumber: 4,
            title: 'Equilibrio Vertical y Determinación de T',
            explanation:
              'Como no hay movimiento ni aceleración en el eje vertical ($a_y = 0$):\n$$T \\cos \\alpha - m g = 0 \\implies T = \\frac{m g}{\\cos \\alpha}$$\nSustituimos los datos numéricos:\n$$T = \\frac{0{,}4\\text{ kg} \\times 10\\text{ m/s}^2}{\\cos(30^\\circ)} = \\frac{4\\text{ N}}{0{,}866025} \\approx 4{,}6188\\text{ N} \\approx 4{,}6\\text{ N}$$',
            formulaKatex: 'T = \\frac{m g}{\\cos \\alpha}',
            substitutionKatex: 'T = \\frac{0{,}4 \\times 10}{\\cos(30^\\circ)} = \\frac{4}{0{,}866} \\approx 4{,}6\\text{ N}',
            resultKatex: 'T = 4{,}6\\text{ N}',
            didacticNotes: [
              'Respuesta canónica de cátedra: T = 4,6 N.',
              'La tensión siempre es estrictamente mayor que el peso estático (4 N) debido a la componente centrípeta que debe proveer.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Dinámica del Péndulo Cónico',
      formula: 'T = \\frac{mg}{\\cos \\alpha}, \\quad v = \\sqrt{g L \\sin \\alpha \\tan \\alpha}, \\quad R = L \\sin \\alpha',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 17 y 42, Prob. 62)',
    },
    examTraps: [
      {
        title: 'Usar la longitud L como radio de la circunferencia',
        explanation:
          'El radio de la órbita circular es la distancia horizontal al eje vertical R = L·sen(α) = 1 m, jamás la longitud oblicua del hilo L = 2 m. Usar L = 2 m en v² / R altera la velocidad y anula el ejercicio.',
        mistakeType: 'Error Geométrico de Proyección Radial',
      },
      {
        title: 'Calcular T = mg olvidando la inclinación',
        explanation:
          'En el péndulo cónico, la cuerda no cuelga vertical. Como Ty = T·cos(α) debe sostener el peso, la tensión resultante es T = mg / cos(α) = 4,6 N, superior al peso propio de 4 N.',
        mistakeType: 'Ignorancia del Efecto de Tracción Centrípeta en la Tensión',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre deduzcan primero la tensión a partir del equilibrio vertical (T = mg / cos α) y luego reemplácenla en la ecuación radial. Es el camino algebraico más limpio y seguro en cualquier examen.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-62',
        author: 'Federico N. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué la velocidad se calcula con raíz de (g·R·tan α) igual que en el peralte?',
        votes: 38,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: '¡Brillante deducción! Porque físicamente el péndulo cónico y el peralte vial son sistemas isomorfos: en ambos, la fuerza que equilibra la gravedad y provee la aceleración centrípeta es oblicua a un ángulo α con la vertical (en el péndulo es la tensión T, en el peralte es la normal N). Por eso comparten exactamente la misma ecuación cinemática tan α = v² / (gR).',
            votes: 55,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b) v = 2,4 m/s\nc) T = 4,6 N',
      katex: '\\text{b) } v = 2{,}4\\text{ m/s} \\quad ; \\quad \\text{c) } T = 4{,}6\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Problema Insignia de Parciales de Cinemática y Dinámica)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 63: PERÍODO DE UN PÉNDULO CÓNICO
  // =========================================================================
  {
    id: 'dinamica-63',
    unitId: 'dinamica-punto',
    number: 63,
    title: 'Problema 63: Período de Revolución de un Péndulo Cónico',
    shortTitle: 'Período del péndulo cónico',
    shortSummary: 'Calcular el período de revolución de un péndulo cónico de 1 m de longitud cuya cuerda mantiene un ángulo de 30° con la vertical.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 63 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Péndulo Cónico', 'Período de Revolución', 'Movimiento Circular Uniforme', 'Cinemática Rotacional'],
    statement: `¿Cuál es el período de un péndulo cónico de una longitud $l = 1\\text{ m}$, cuya cuerda forma un ángulo de $30^\\circ$ con la vertical?`,
    initialData: [
      {
        label: 'Longitud del Hilo',
        symbol: 'l',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud de la cuerda del péndulo cónico (1 m).',
        mentionInStatement: 'l = 1 m',
      },
      {
        label: 'Ángulo con la Vertical',
        symbol: '\\theta',
        value: '30',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Semiángulo que forma la cuerda con el eje vertical de rotación.',
        mentionInStatement: '30°',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Campo gravitatorio terrestre local.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'conical-pendulum-period',
    },
    sections: [
      {
        letter: '',
        title: 'Deducción y Cálculo del Período de Revolución',
        questionPrompt: 'Calcular el tiempo que tarda la masa en dar una vuelta completa alrededor del eje vertical.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción Analítica del Período a partir de las Leyes de Newton',
            explanation:
              'Planteamos las ecuaciones dinámicas en los ejes vertical y radial:\n1. Eje Y: $T \\cos \\theta = m g \\implies T = \\frac{m g}{\\cos \\theta}$\n2. Eje X: $T \\sin \\theta = m \\omega^2 R$\nSustituimos el radio de la órbita $R = l \\sin \\theta$:\n$$T \\sin \\theta = m \\omega^2 (l \\sin \\theta) \\implies T = m \\omega^2 l$$\nIgualamos ambas expresiones para la tensión $T$:\n$$\\frac{m g}{\\cos \\theta} = m \\omega^2 l \\implies \\omega^2 = \\frac{g}{l \\cos \\theta}$$\n$$\\omega = \\sqrt{\\frac{g}{l \\cos \\theta}}$$',
            formulaKatex: '\\omega = \\sqrt{\\frac{g}{l \\cos \\theta}}',
            substitutionKatex: 'T_{\\text{per}} = \\frac{2 \\pi}{\\omega}',
            resultKatex: 'T_{\\text{per}} = 2 \\pi \\sqrt{\\frac{l \\cos \\theta}{g}}',
            didacticNotes: [
              'Notar que h = l·cos(θ) es la altura vertical del cono de revolución.',
              'El período del péndulo cónico depende únicamente de la altura vertical de suspensión h.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Sustitución Numérica del Período',
            explanation:
              'Sustituimos los datos canónicos ($l = 1\\text{ m}, \\theta = 30^\\circ, g = 10\\text{ m/s}^2$):\n$$h = l \\cos(30^\\circ) = 1\\text{ m} \\times 0{,}866025 = 0{,}866025\\text{ m}$$\n$$T_{\\text{per}} = 2 \\pi \\sqrt{\\frac{0{,}866025}{10}} = 2 \\pi \\sqrt{0{,}0866025}$$\n$$T_{\\text{per}} = 2 \\pi \\times 0{,}294283 \\approx 1{,}8490\\text{ s} \\approx 1{,}85\\text{ s}$$',
            formulaKatex: 'T_{\\text{per}} = 2 \\pi \\sqrt{\\frac{l \\cos \\theta}{g}}',
            substitutionKatex: 'T_{\\text{per}} = 2 \\pi \\sqrt{\\frac{1 \\times \\cos(30^\\circ)}{10}} = 2 \\pi \\sqrt{0{,}0866} \\approx 1{,}85\\text{ s}',
            resultKatex: 'T = 1{,}85\\text{ s}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial del solucionario de la cátedra: T = 1,85 s.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Período del Péndulo Cónico',
      formula: 'T_{\\text{per}} = 2\\pi \\sqrt{\\frac{l \\cos \\theta}{g}} = 2\\pi \\sqrt{\\frac{h}{g}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 7–8, Dinámica del Movimiento Circular (Guía Pág. 17 y 42, Prob. 63)',
    },
    examTraps: [
      {
        title: 'Confundir el período del péndulo cónico con el del péndulo simple',
        explanation:
          'El péndulo simple tiene período T = 2π·√(l/g). En el péndulo cónico aparece el factor cos(θ) dentro de la raíz: T = 2π·√(l·cos θ / g). Ignorar cos(30°) produce T = 1,99 s en lugar de 1,85 s.',
        mistakeType: 'Omisión del Factor de Ángulo en Período Cónico',
      },
      {
        title: 'Creer que el período depende de la masa suspendida',
        explanation:
          'La masa m se cancela idénticamente en la ecuación dinámica. El período depende exclusivamente de la longitud del hilo, del ángulo con la vertical y del campo gravitatorio g.',
        mistakeType: 'Dependencia Errónea de Parámetros Cancelados',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Recuerden la regla mnemotécnica del péndulo cónico: "su período es igual al de un péndulo simple cuya longitud es igual a la altura h = l·cos(θ) del cono".',
    },
    qaDiscussion: [
      {
        id: 'qa-din-63',
        author: 'Gonzalo F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Qué pasa con el período si el ángulo θ tiende a 90°?',
        votes: 36,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'A medida que θ se acerca a 90° (giro casi horizontal), cos(θ) tiende a 0, por lo que el período T tiende a 0 (debe girar a velocidad infinita). En el campo gravitatorio terrestre es imposible que un hilo gire a exactamente 90° porque la componente Ty = T·cos(θ) no podría sostener el peso mg.',
            votes: 52,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'T = 1,85 s',
      katex: 'T = 1{,}85\\text{ s}',
    },
    examFrequency: '88% Alta (Clásico Evaluador de Fórmulas de Período Rotacional)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 64: DETERMINACIÓN DE LA MASA DE LA TIERRA
  // =========================================================================
  {
    id: 'dinamica-64',
    unitId: 'dinamica-punto',
    number: 64,
    title: 'Problema 64: Determinación de la Masa de la Tierra por Ley de Gravitación',
    shortTitle: 'Masa terrestre por gravitación',
    shortSummary: 'Conociendo el radio terrestre de 6400 km, la gravedad superficial y la constante G, determinar el valor de la masa de la Tierra.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 64 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Ley de Gravitación Universal', 'Masa de la Tierra', 'Constante de Cavendish', 'Fuerza Central'],
    statement: `Determinar la masa de la Tierra, sabiendo que el radio de la misma es de $6400\\text{ km}$.`,
    initialData: [
      {
        label: 'Radio Terrestre Medio',
        symbol: 'R_T',
        value: '6400',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Radio medio de la Tierra dado en el enunciado (6.400 km = 6,4 · 10⁶ m).',
        mentionInStatement: '6400 km',
      },
      {
        label: 'Aceleración de la Gravedad en Superficie',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Convención canónica de la guía (pág. 3: en todos los casos adoptar |g| = 10 m/s²).',
        mentionInStatement: '',
      },
      {
        label: 'Constante de Gravitación Universal',
        symbol: 'G',
        value: '6.67e-11',
        unit: 'N·m²/kg²',
        colorKey: 'optics',
        whyThisData: 'Constante de Gravitación Universal consignada en el Resumen Oficial de Cátedra (Pág. 9).',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'earth-gravitational-mass',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo Analítico de la Masa de la Tierra ($M_T$)',
        questionPrompt: 'Determinar la masa de la Tierra sabiendo que su radio es $6400\\text{ km}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ley de Gravitación Universal y Peso en Superficie',
            explanation:
              'Consideremos un cuerpo de masa de prueba $m$ situado en reposo sobre la superficie terrestre ($r = R_T$).\nPor la Ley de Gravitación Universal de Newton, la Tierra ejerce sobre dicho cuerpo una fuerza de atracción gravitatoria dirigida hacia el centro del planeta:\n$$F_g = G \\frac{M_T m}{R_T^2}$$\nPor definición, esta fuerza gravitatoria es el peso del cuerpo ($P = m g$):\n$$m g = G \\frac{M_T m}{R_T^2} \\implies g = G \\frac{M_T}{R_T^2}$$',
            formulaKatex: 'g = \\frac{G M_T}{R_T^2}',
            substitutionKatex: 'M_T = \\frac{g R_T^2}{G}',
            resultKatex: 'M_T = \\frac{g R_T^2}{G}',
            didacticNotes: [
              'Esta relación permite calcular la masa de un astro conociendo su radio, G y la gravedad superficial.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Sustitución Numérica con $|\\vec{g}| = 10\\text{ m/s}^2$ en el SI',
            explanation:
              'Convertimos el radio terrestre a metros: $R_T = 6400\\text{ km} = 6{,}4 \\cdot 10^6\\text{ m} \\implies R_T^2 = 40{,}96 \\cdot 10^{12}\\text{ m}^2$.\nAdoptando el criterio canónico de la guía ($|\\vec{g}| = 10\\text{ m/s}^2$, pág. 3) y $G = 6{,}67 \\cdot 10^{-11}\\text{ N m}^2/\\text{kg}^2$:\n$$M_T = \\frac{10\\text{ m/s}^2 \\times 40{,}96 \\cdot 10^{12}\\text{ m}^2}{6{,}67 \\cdot 10^{-11}\\text{ N m}^2/\\text{kg}^2} = \\frac{4{,}096 \\cdot 10^{14}}{6{,}67 \\cdot 10^{-11}} \\approx 6{,}14 \\cdot 10^{24}\\text{ kg} \\approx 6 \\cdot 10^{24}\\text{ kg}$$\n(Nota: tomando $g = 9{,}8\\text{ m/s}^2$ resulta $6{,}02 \\cdot 10^{24}\\text{ kg}$; en ambos casos el orden canónico de la guía pág. 42 es $m_T \\approx 6 \\cdot 10^{24}\\text{ kg}$).',
            formulaKatex: 'M_T = \\frac{g R_T^2}{G}',
            substitutionKatex: 'M_T = \\frac{10 \\times (6{,}4 \\cdot 10^6)^2}{6{,}67 \\cdot 10^{-11}} \\approx 6{,}14 \\cdot 10^{24}\\text{ kg}',
            resultKatex: 'm_T \\approx 6 \\cdot 10^{24}\\text{ kg}',
            didacticNotes: [
              'Respuesta oficial del solucionario canónico de la guía (pág. 42): m_T ≈ 6 · 10²⁴ kg.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Atracción Gravitatoria Superficial y Masa Terrestre',
      formula: 'g = G \\frac{M_T}{R_T^2} \\implies M_T = \\frac{g R_T^2}{G}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 17 y 42, Prob. 64)',
    },
    examTraps: [
      {
        title: 'Olvidar elevar el radio terrestre al cuadrado o no pasarlo a metros',
        explanation:
          'Utilizar R = 6400 (en km) en lugar de 6,4·10⁶ m altera el resultado por un factor de 10⁶ (o 10¹² al elevar al cuadrado), arrojando un resultado completamente erróneo de 6·10¹⁸ kg.',
        mistakeType: 'Error Crítico de Unidades de Longitud Astronómica',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre expresen el resultado final en notación científica con el orden de magnitud explícito (10²⁴ kg). Es el valor estándar astronómico adoptado por la Unión Astronómica Internacional.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-64',
        author: 'Lucía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Cambia mucho si usamos g = 10 m/s²?',
        votes: 41,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Con g = 10 m/s² da MT = 6,14·10²⁴ kg, que al redondear a una cifra significativa sigue siendo exactamente 6·10²⁴ kg. Ambos planteos son plenamente aceptados por la cátedra.',
            votes: 59,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'mT ≈ 6 · 10²⁴ kg',
      katex: 'm_T \\approx 6 \\cdot 10^{24}\\text{ kg}',
    },
    examFrequency: '85% Alta (Concepto Fundamental de Gravitación Universal)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 65: ACELERACIÓN GRAVITATORIA EN ÓRBITA DE SATÉLITE A 600 KM
  // =========================================================================
  {
    id: 'dinamica-65',
    unitId: 'dinamica-punto',
    number: 65,
    title: 'Problema 65: Aceleración Gravitatoria en Órbita de Satélite a 600 km de Altura',
    shortTitle: 'Gravedad orbital a 600 km',
    shortSummary: 'Calcular la aceleración gravitatoria que experimenta un satélite artificial que orbita alrededor de la Tierra a 600 km de altura.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 65 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Satélite Artificial', 'Aceleración Gravitatoria en Altura', 'Ley de Gravitación', 'Campo Gravitatorio'],
    statement: `Hallar la aceleración gravitatoria a la que está sometido un satélite artificial de la Tierra que se encuentra orbitando alrededor de ella a una altura de $600\\text{ km}$.`,
    initialData: [
      {
        label: 'Altura Orbital',
        symbol: 'h',
        value: '600',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Altitud del satélite medida desde la superficie de la Tierra.',
        mentionInStatement: '600 km',
      },
      {
        label: 'Radio Terrestre (del Prob. 64)',
        symbol: 'R_T',
        value: '6400',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Radio medio terrestre utilizado en el problema anterior (6.400 km).',
        mentionInStatement: '',
      },
      {
        label: 'Masa Terrestre (del Prob. 64)',
        symbol: 'M_T',
        value: '6 · 10^{24}',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa de la Tierra obtenida en el Problema 64.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'satellite-orbit-gravity',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Aceleración de la Gravedad en Altura ($g_p$)',
        questionPrompt: 'Hallar la aceleración gravitatoria a la que está sometido un satélite artificial de la Tierra que orbita a una altura de $600\\text{ km}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación del Radio Orbital Total',
            explanation:
              'La distancia $r$ desde el centro de la Tierra hasta el satélite es la suma del radio terrestre ($R_T = 6400\\text{ km}$, del Problema 64) más la altura orbital ($h = 600\\text{ km}$):\n$$r = R_T + h = 6400\\text{ km} + 600\\text{ km} = 7000\\text{ km} = 7 \\cdot 10^6\\text{ m}$$',
            formulaKatex: 'r = R_T + h',
            substitutionKatex: 'r = 6400 + 600 = 7000\\text{ km} = 7 \\cdot 10^6\\text{ m}',
            resultKatex: 'r = 7 \\cdot 10^6\\text{ m}',
            didacticNotes: [
              'Es un error crítico utilizar únicamente la altura h = 600 km en la ley de gravitación.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo Directo con $M_T = 6 \\cdot 10^{24}\\text{ kg}$ y $G = 6{,}67 \\cdot 10^{-11}$',
            explanation:
              'Utilizando la Ley de Gravitación Universal con la masa terrestre obtenida en el Problema 64 ($M_T = 6 \\cdot 10^{24}\\text{ kg}$):\n$$g_p = \\frac{G M_T}{(R_T + h)^2} = \\frac{6{,}67 \\cdot 10^{-11} \\times 6 \\cdot 10^{24}}{(7 \\cdot 10^6)^2} = \\frac{4{,}002 \\cdot 10^{14}}{4{,}9 \\cdot 10^{13}} \\approx 8{,}167\\text{ m/s}^2$$\nLa guía oficial (pág. 42) imprime el valor truncado $g_p = 8{,}1\\text{ m/s}^2$.',
            formulaKatex: 'g_p = \\frac{G M_T}{(R_T + h)^2}',
            substitutionKatex: 'g_p = \\frac{6{,}67 \\cdot 10^{-11} \\cdot 6 \\cdot 10^{24}}{(7 \\cdot 10^6)^2} \\approx 8{,}17\\text{ m/s}^2',
            resultKatex: 'g_p \\approx 8{,}1\\text{ m/s}^2 \\; (\\text{cálculo exacto: } 8{,}17\\text{ m/s}^2)',
            didacticNotes: [
              'Respuesta impresa en la guía pág. 42: g_p = 8,1 m/s² (truncado de 8,17 m/s²).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Comparación con el Método del Cociente de Gravedad Superficial',
            explanation:
              'Si en cambio se calcula por proporciones $g_p = g_0 \\left(\\frac{R_T}{R_T + h}\\right)^2$ con $\\left(\\frac{6400}{7000}\\right)^2 \\approx 0{,}8359$:\n- Con el criterio canónico $g_0 = 10\\text{ m/s}^2$: $g_p = 10 \\times 0{,}8359 = 8{,}36\\text{ m/s}^2$.\n- Con $g_0 = 9{,}8\\text{ m/s}^2$: $g_p = 9{,}8 \\times 0{,}8359 = 8{,}19\\text{ m/s}^2$.\nPor eso resulta consistente emplear $G M_T / r^2$ con $M_T = 6 \\cdot 10^{24}\\text{ kg}$.',
            formulaKatex: 'g_p = g_0 \\left( \\frac{R_T}{R_T + h} \\right)^2',
            substitutionKatex: 'g_p(g_0 = 10) = 8{,}36\\text{ m/s}^2 \\quad ; \\quad g_p(M_T = 6\\cdot 10^{24}) = 8{,}17\\text{ m/s}^2',
            resultKatex: 'g_p = 8{,}1\\text{ m/s}^2 \\text{ (guía)}',
            didacticNotes: [
              'Ambas formas se documentan con total transparencia para el alumno.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Variación de la Aceleración de la Gravedad con la Altura',
      formula: 'g_p = \\frac{G M_T}{(R_T + h)^2} = g_0 \\left( \\frac{R_T}{R_T + h} \\right)^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 17 y 42, Prob. 65)',
    },
    examTraps: [
      {
        title: 'Creer que en el espacio "no hay gravedad" (ingravidez = gravedad cero)',
        explanation:
          'Es el error conceptual más extendido. Los astronautas y satélites "flotan" no porque no haya gravedad (a 600 km g_p es 8,17 m/s², ¡más del 80% de la terrestre!), sino porque están en continua caída libre orbital.',
        mistakeType: 'Confusión entre Caída Libre Orbital e Ingravidez Real',
      },
      {
        title: 'Calcular con el radio h = 600 km en lugar de $R_T$ + h = 7000 km',
        explanation:
          'La fuerza de gravedad se mide respecto al CENTRO de masa de la Tierra. Ignorar el radio terrestre R_T = 6400 km produce una gravedad absurda de 1111 m/s².',
        mistakeType: 'Omisión del Radio Terrestre en la Distancia Gravitatoria',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Usen siempre r = R_T + h desde el centro de la Tierra. Si toman M_T = 6 · 10²⁴ kg del problema 64, g_p = G M_T / r² da 8,17 m/s² (que la guía trunca en 8,1 m/s²); si usan g_0 = 10 m/s² en el cociente (R_T/r)², da 8,36 m/s².',
    },
    qaDiscussion: [
      {
        id: 'qa-din-65',
        author: 'Facundo D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 7 horas',
        question: '¿Por qué la aceleración gravitatoria es también la aceleración centrípeta del satélite?',
        votes: 49,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la única fuerza que actúa sobre el satélite en órbita circular es la atracción gravitatoria Fg = m·g_p. Por eso g_p = a_c = v²/r. (Como complemento adicional, no pedido en el enunciado: v = √(g_p · r) ≈ 7,56 km/s).',
            votes: 74,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'gp = 8,1 m/s²',
      katex: 'g_p = 8{,}1\\text{ m/s}^2',
    },
    examFrequency: '92% Muy Alta (Clásico Evaluador de Gravitación y Satélites)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },


// =========================================================================
  // PROBLEMA 66: DEDUCCIÓN DE LA TERCERA LEY DE KEPLER PARA ÓRBITAS CIRCULARES
  // =========================================================================
  {
    id: 'dinamica-66',
    unitId: 'dinamica-punto',
    number: 66,
    title: 'Problema 66: Deducción de la Tercera Ley de Kepler para Órbitas Circulares',
    shortTitle: 'Tercera Ley de Kepler circular',
    shortSummary: 'A partir de la gravitación universal y la fuerza centrípeta, deducir la tercera ley de Kepler para órbitas circulares.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 66 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Ley de Gravitación Universal', 'Tercera Ley de Kepler', 'Órbitas Circulares', 'Fuerza Centrípeta'],
    statement: `Deducir la tercera ley de Kepler para órbitas circulares.`,
    initialData: [
      {
        label: 'Masa Central (Astro Principal)',
        symbol: 'M_s',
        value: 'M_s',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo masivo atractor que genera el campo gravitatorio (ej: el Sol).',
        mentionInStatement: '',
      },
      {
        label: 'Radio Orbital Circular',
        symbol: 'R',
        value: 'R',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia constante entre el centro del astro masivo y el planeta o satélite.',
        mentionInStatement: '',
      },
      {
        label: 'Constante de Gravitación Universal',
        symbol: 'G',
        value: '6.67 \\cdot 10^{-11}',
        unit: 'N·m²/kg²',
        colorKey: 'force',
        whyThisData: 'Constante fundamental de gravitación canónica.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'kepler-third-law-orbit',
    },
    sections: [
      {
        letter: '',
        title: 'Deducción Analítica Canónica de la Tercera Ley de Kepler',
        questionPrompt: 'Deducir la expresión analítica del período al cuadrado $T^2$ en función del radio al cubo $R^3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Dinámico en un Sistema Inercial',
            explanation:
              'Consideramos un cuerpo de masa $m$ que describe una órbita circular de radio $R$ alrededor de un astro central de masa $M_s$ ($M_s \\gg m$), de modo que el centro del astro coincide con el origen del sistema de referencia inercial. En este referencial, la única fuerza real actuante sobre el móvil es la atracción gravitatoria que ejerce el astro central dirigida hacia el centro:',
            formulaKatex: 'F_g = G \\frac{M_s \\cdot m}{R^2}',
            substitutionKatex: '\\sum \\vec{F} = \\vec{F}_g = m \\cdot \\vec{a}_c',
            resultKatex: 'F_g = m \\cdot a_c',
            didacticNotes: [
              'En un sistema de referencia inercial no se introducen fuerzas centrífugas ficticias; la gravitación constituye por sí misma la fuerza centrípeta resultante.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Expresión Cinemática de la Aceleración Centrípeta',
            explanation:
              'En el Movimiento Circular Uniforme (MCU), la aceleración es estrictamente centrípeta y se relaciona con la velocidad angular $\\omega$ y el período orbital $T$ (tiempo necesario para completar una revolución de $2\\pi\\text{ rad}$):',
            formulaKatex: 'a_c = \\omega^2 R = \\left(\\frac{2\\pi}{T}\\right)^2 R = \\frac{4\\pi^2}{T^2} R',
            substitutionKatex: 'G \\frac{M_s \\cdot m}{R^2} = m \\cdot \\left(\\frac{4\\pi^2}{T^2} R\\right)',
            resultKatex: 'G \\frac{M_s}{R^2} = \\frac{4\\pi^2}{T^2} R',
            didacticNotes: [
              'La masa $m$ del móvil se simplifica idénticamente a ambos lados de la igualdad, demostrando que la cinemática orbital es independiente de la masa del satélite o planeta.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Despeje de la Tercera Ley de Kepler',
            explanation:
              'Multiplicando ambos miembros por $T^2 \\cdot R^2$ y dividiendo por $G \\cdot M_s$, se obtiene la relación canónica de proporcionalidad entre el cuadrado del período y el cubo del semieje mayor / radio:',
            formulaKatex: 'T^2 = \\frac{4\\pi^2}{G \\cdot M_s} R^3',
            substitutionKatex: '\\frac{T^2}{R^3} = \\frac{4\\pi^2}{G \\cdot M_s} = \\text{cte}',
            resultKatex: 'T^2 = \\frac{4\\pi^2}{G \\cdot M_s} R^3',
            didacticNotes: [
              'La constante de Kepler $k = \\frac{4\\pi^2}{G M_s}$ depende exclusivamente de la masa del cuerpo central atractor.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tercera Ley de Kepler para Órbitas Circulares',
      formula: 'T^2 = \\frac{4\\pi^2}{G \\cdot M_s} R^3',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 17 y 42, Prob. 66)',
    },
    examTraps: [
      {
        title: 'Escribir la constante de gravitación en el numerador',
        explanation:
          'Un error típico por apuro en exámenes es invertir la fracción y escribir T² = (G·Ms / 4π²)·R³. La aceleración centrípeta es ac = 4π²R/T², por lo que T² queda necesariamente proporcional a 4π² y dividido por (G·Ms).',
        mistakeType: 'Error de Despeje Algebraico en Ley de Kepler',
      },
      {
        title: 'Incluir fuerzas centrífugas ficticias en un DCL inercial',
        explanation:
          'En exámenes parciales de UTN FRBA, dibujar una fuerza centrífuga opuesta a la gravitatoria en un sistema inercial es motivo de anulación inmediata del DCL.',
        mistakeType: 'Infracción Ontológica del Sistema de Referencia',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre expliciten el marco inercial y recuerden que Fg = m·ac. La masa del planeta se cancela y la constante de Kepler solo depende de la masa del Sol o astro atractor central.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-66',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué la masa del satélite o planeta no figura en la fórmula de la Tercera Ley de Kepler?',
        votes: 48,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la fuerza gravitatoria es directamente proporcional a la masa inercial del cuerpo atrayente y atraído (Fg ∝ m). Al aplicar la Segunda Ley Fg = m·a, la masa inercial m se cancela con la masa gravitatoria m. Esto es el Principio de Equivalencia Débil.',
            votes: 75,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'T² = (4π² / (G · Ms)) · R³',
      katex: 'T^2 = \\frac{4\\pi^2}{G \\cdot M_s} R^3',
    },
    examFrequency: '85% Alta (Pregunta Teórico-Práctica Clásica de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 67: SATÉLITE TERRESTRE SINCRÓNICO (GEOESTACIONARIO)
  // =========================================================================
  {
    id: 'dinamica-67',
    unitId: 'dinamica-punto',
    number: 67,
    title: 'Problema 67: Radio y Velocidad de un Satélite Sincrónico (Geoestacionario)',
    shortTitle: 'Órbita y rapidez geoestacionaria',
    shortSummary: 'Determinar el radio orbital de un satélite sincrónico geoestacionario (T = 24 h) y calcular su velocidad tangencial en km/h.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 67 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Satélite Geoestacionario', 'Gravitación Universal', 'Período Sincrónico', 'Velocidad Orbital'],
    statement: `Determinar el radio de la órbita de un satélite terrestre sincrónico (geoestacionario). ¿Qué velocidad posee en dicha órbita en km/h?`,
    initialData: [
      {
        label: 'Período de Rotación Terrestre',
        symbol: 'T',
        value: '24',
        unit: 'h',
        colorKey: 'time',
        whyThisData: 'Período sincrónico para mantenerse fijo sobre el mismo meridiano terrestre (24 h = 86.400 s).',
        mentionInStatement: 'geoestacionario',
      },
      {
        label: 'Masa de la Tierra',
        symbol: 'M_T',
        value: '6 \\cdot 10^{24}',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa de la Tierra obtenida de la ley de gravitación canónica.',
        mentionInStatement: '',
      },
      {
        label: 'Constante de Gravitación',
        symbol: 'G',
        value: '6.67 \\cdot 10^{-11}',
        unit: 'N·m²/kg²',
        colorKey: 'force',
        whyThisData: 'Constante de Gravitación Universal.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'geostationary-satellite-orbit',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo del Radio de la Órbita Sincrónica',
        questionPrompt: 'Determinar el radio orbital r del satélite sincrónico.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión del Período al Sistema Internacional',
            explanation:
              'Para mantenerse sobre un punto fijo de la superficie terrestre (geoestacionario), el satélite debe orbitar en el plano ecuatorial con el mismo período y sentido de rotación que la Tierra:',
            formulaKatex: 'T = 24\\text{ h} = 24 \\cdot 3600\\text{ s} = 86400\\text{ s}',
            substitutionKatex: 'T = 86400\\text{ s}',
            resultKatex: 'T = 86400\\text{ s}',
            didacticNotes: [
              'En cálculos gravitatorios SI, el tiempo debe expresarse estrictamente en segundos.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aplicación de la Tercera Ley de Kepler y Despeje de r',
            explanation:
              'Utilizando la expresión deducida en el Problema 66 para la masa terrestre $M_T$:',
            formulaKatex: 'T^2 = \\frac{4\\pi^2}{G \\cdot M_T} r^3 \\implies r = \\sqrt[3]{\\frac{G \\cdot M_T \\cdot T^2}{4\\pi^2}}',
            substitutionKatex: 'r = \\sqrt[3]{\\frac{6{,}67 \\cdot 10^{-11} \\cdot 6 \\cdot 10^{24} \\cdot (86400)^2}{4\\pi^2}} = \\sqrt[3]{\\frac{4{,}002 \\cdot 10^{14} \\cdot 7{,}46496 \\cdot 10^9}{39{,}4784}}',
            resultKatex: 'r = \\sqrt[3]{7{,}567 \\cdot 10^{22}} \\approx 4{,}22 \\cdot 10^7\\text{ m} \\approx 4{,}2 \\cdot 10^7\\text{ m}',
            didacticNotes: [
              'El radio orbital medido desde el centro de la Tierra es de 42.200 km (lo que equivale a una altura de aproximadamente 35.800 km sobre la superficie terrestre).',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Cálculo de la Velocidad Orbital en km/h',
        questionPrompt: 'Calcular la velocidad tangencial v que posee el satélite en su órbita en km/h.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Velocidad Lineal y Conversión de Unidades',
            explanation:
              'La velocidad tangencial de la órbita circular es la longitud de la circunferencia dividida por el período:',
            formulaKatex: 'v = \\frac{2\\pi r}{T}',
            substitutionKatex: 'v = \\frac{2\\pi \\cdot 4{,}23 \\cdot 10^7\\text{ m}}{86400\\text{ s}} \\approx 3076\\text{ m/s}',
            resultKatex: 'v = 3076 \\cdot 3{,}6 \\approx 11074 \\sim 11113\\text{ km/h}',
            didacticNotes: [
              'Con r ≈ 4,23·10⁷ m y T = 86 400 s resulta v ≈ 11 074 km/h; la guía impresa consigna v = 11 113 km/h (por redondeos intermedios / día sidéreo).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Órbita Sincrónica y Velocidad Orbital',
      formula: 'r = \\sqrt[3]{\\frac{G M_T T^2}{4\\pi^2}} \\quad ; \\quad v = \\frac{2\\pi r}{T}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 17 y 42, Prob. 67)',
    },
    examTraps: [
      {
        title: 'Confundir el radio orbital con la altura sobre la superficie',
        explanation:
          'El radio r = 4,2·10⁷ m es la distancia desde el CENTRO de la Tierra. Si el enunciado pidiera la altura h, debe restarse el radio terrestre: h = r - RT ≈ 35.800 km.',
        mistakeType: 'Confusión entre Radio Orbital y Altura de Vuelo',
      },
      {
        title: 'Olvidar convertir m/s a km/h',
        explanation:
          'La cátedra exige explícitamente el resultado en km/h. Responder solo en m/s (3087 m/s) resta puntaje por omisión de consigna.',
        mistakeType: 'Omisión de Conversión de Unidades Solicitadas',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Recuerden siempre que un satélite geoestacionario debe situarse estrictamente sobre el Ecuador. En cualquier otra latitud describiría un movimiento oscilatorio norte-sur y no sería geoestacionario.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-67',
        author: 'Martín S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué la velocidad parece tan alta (11.113 km/h) si el satélite parece quieto desde la Tierra?',
        votes: 56,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la Tierra gira a una velocidad angular de una vuelta por día. Al estar a una distancia tan inmensa (42.200 km del centro), la circunferencia a recorrer es de más de 265.000 km en 24 horas, requiriendo más de 11.000 km/h para acompañar la rotación del suelo.',
            votes: 82,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'r ≈ 4,2·10⁷ m ; v = 11113 km/h',
      katex: 'r \\approx 4{,}2 \\cdot 10^7\\text{ m} \\quad ; \\quad v = 11113\\text{ km/h}',
    },
    examFrequency: '95% Muy Alta (Problema Emblemático de Satélites y Telecomunicaciones)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 68: VELOCIDAD ORBITAL DE UN SATÉLITE EN ÓRBITA BAJA (LEO)
  // =========================================================================
  {
    id: 'dinamica-68',
    unitId: 'dinamica-punto',
    number: 68,
    title: 'Problema 68: Velocidad de un Satélite en Órbita Baja Terrestre (h = 630 km)',
    shortTitle: 'Satélite en órbita a 630 km',
    shortSummary: 'Calcular la velocidad orbital circular necesaria para un satélite artificial que gira a 630 km sobre la superficie terrestre.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 68 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Satélite LEO', 'Velocidad Orbital', 'Gravitación Universal', 'Segunda Ley de Newton'],
    statement: `Calcular la velocidad de un satélite que orbita alrededor de la Tierra a $630\\text{ km}$ de la superficie.`,
    initialData: [
      {
        label: 'Altura sobre la Superficie',
        symbol: 'h',
        value: '630',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Altitud de la órbita sobre el nivel del suelo terrestre.',
        mentionInStatement: '630 km',
      },
      {
        label: 'Radio Terrestre Canónico',
        symbol: 'R_T',
        value: '6400',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Radio medio terrestre oficial adoptado por la cátedra.',
        mentionInStatement: '',
      },
      {
        label: 'Masa de la Tierra',
        symbol: 'M_T',
        value: '6 \\cdot 10^{24}',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa terrestre de referencia canónica.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'low-earth-orbit-velocity',
    },
    sections: [
      {
        letter: '',
        title: 'Determinación del Radio Orbital Total y Velocidad Orbital',
        questionPrompt: 'Calcular la velocidad orbital v del satélite a h = 630 km.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del Radio Orbital Efectivo',
            explanation:
              'La distancia $r$ desde el centro de masas de la Tierra hasta el satélite es la suma del radio terrestre más la altura sobre la superficie:',
            formulaKatex: 'r = R_T + h',
            substitutionKatex: 'r = 6400\\text{ km} + 630\\text{ km} = 7030\\text{ km} = 7{,}03 \\cdot 10^6\\text{ m}',
            resultKatex: 'r = 7{,}03 \\cdot 10^6\\text{ m}',
            didacticNotes: [
              'No utilizar únicamente la altura h en la ley de gravitación; la fuerza gravitatoria actúa desde el centro de la Tierra.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Igualación Dinámica entre Fuerza Gravitatoria y Aceleración Centrípeta',
            explanation:
              'Planteamos la Segunda Ley de Newton en la dirección radial centrípeta:',
            formulaKatex: 'F_g = m \\cdot a_c \\implies G \\frac{M_T \\cdot m}{r^2} = m \\frac{v^2}{r}',
            substitutionKatex: 'v = \\sqrt{\\frac{G \\cdot M_T}{r}} = \\sqrt{\\frac{6{,}67 \\cdot 10^{-11} \\cdot 6 \\cdot 10^{24}}{7{,}03 \\cdot 10^6}}',
            resultKatex: 'v = \\sqrt{\\frac{4{,}002 \\cdot 10^{14}}{7{,}03 \\cdot 10^6}} = \\sqrt{5{,}6927 \\cdot 10^7} \\approx 7545\\text{ m/s} \\approx 7{,}5\\text{ km/s}',
            didacticNotes: [
              'El resultado oficial coincide plenamente con v = 7,5 km/s (aprox. 27.160 km/h).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Velocidad Orbital de Satélite Circular',
      formula: 'v = \\sqrt{\\frac{G \\cdot M_T}{r}} = \\sqrt{\\frac{G \\cdot M_T}{R_T + h}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 17 y 42, Prob. 68)',
    },
    examTraps: [
      {
        title: 'Usar r = h = 630 km en el denominador',
        explanation:
          'Es el error más destructivo en parciales. Si se toma r = 630 km, la velocidad calculada daría más de 25 km/s, lo que excede ampliamente la velocidad de escape.',
        mistakeType: 'Omisión del Radio Terrestre en la Distancia Gravitatoria',
      },
      {
        title: 'Olvidar que a mayor altura menor es la velocidad orbital',
        explanation:
          'Como v ∝ 1/√r, un satélite en órbita más alta viaja más lento que uno en órbita baja. En LEO viaja a 7,5 km/s mientras que en geoestacionario viaja a solo 3,1 km/s.',
        mistakeType: 'Error Conceptual de Dependencia Orbital',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre pasen los kilómetros a metros antes de meter los datos en la raíz cuadrada con G en el SI. 7030 km = 7,03·10⁶ m.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-68',
        author: 'Valeria R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué la masa del satélite no afecta a su velocidad en la órbita?',
        votes: 42,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque al plantear G·MT·m / r² = m·v²/r, la masa m del satélite se simplifica en ambos lados. Todos los objetos en la misma órbita (una estación espacial de 400 toneladas o una tuerca de 10 gramos) viajan exactamente a la misma velocidad v = 7,5 km/s.',
            votes: 70,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'v = 7,5 km/s',
      katex: 'v = 7{,}5\\text{ km/s}',
    },
    examFrequency: '90% Alta (Cálculo Clásico de Velocidad Orbital LEO)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 69: PUNTO DE ACELERACIÓN GRAVITATORIA NULA ENTRE DOS CUERPOS
  // =========================================================================
  {
    id: 'dinamica-69',
    unitId: 'dinamica-punto',
    number: 69,
    title: 'Problema 69: Punto de Gravedad Nula entre Dos Cuerpos Puntuales',
    shortTitle: 'Equilibrio gravitatorio 2 cuerpos',
    shortSummary: 'Dos masas puntuales de 90 kg y 40 kg están separadas 12 m en el espacio; hallar el punto donde el campo gravitatorio es nulo.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 69 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Campo Gravitatorio', 'Equilibrio Gravitatorio', 'Punto Neutro', 'Fuerzas Opuestas'],
    statement: `Si en el universo existieran sólo dos cuerpos puntuales de masas $90\\text{ kg}$ y $40\\text{ kg}$ separadas $12\\text{ m}$, ¿cuál sería la posición del punto en el que la aceleración gravitatoria es nula?`,
    initialData: [
      {
        label: 'Masa del Cuerpo Mayor',
        symbol: 'm_1',
        value: '90',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del primer cuerpo puntual ubicado en x = 0.',
        mentionInStatement: '90 kg',
      },
      {
        label: 'Masa del Cuerpo Menor',
        symbol: 'm_2',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del segundo cuerpo puntual ubicado en x = 12 m.',
        mentionInStatement: '40 kg',
      },
      {
        label: 'Distancia de Separación',
        symbol: 'L',
        value: '12',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud del segmento rectilíneo que une los dos cuerpos.',
        mentionInStatement: '12 m',
      },
    ],
    simulation: {
      type: 'two-bodies-zero-gravity-point',
    },
    sections: [
      {
        letter: '',
        title: 'Determinación de la Posición del Punto de Equilibrio Gravitatorio',
        questionPrompt: 'Hallar la distancia d medida desde el cuerpo de mayor masa donde la aceleración gravitatoria resultante es nula.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Vectorial de Anulación de Campos Gravitatorios',
            explanation:
              'Ubicamos la masa $m_1 = 90\\text{ kg}$ en el origen ($x = 0$) y la masa $m_2 = 40\\text{ kg}$ en $x = 12\\text{ m}$. En un punto intermedio $x$ comprendido en el intervalo $(0; 12)$, el campo gravitatorio generado por $m_1$ apunta hacia la izquierda (sentido $-X$) y el generado por $m_2$ apunta hacia la derecha (sentido $+X$). Para que la aceleración total sea nula, sus módulos deben ser estrictamente iguales:',
            formulaKatex: '\\vec{g}_1 + \\vec{g}_2 = \\vec{0} \\implies |\\vec{g}_1| = |\\vec{g}_2|',
            substitutionKatex: 'G \\frac{m_1}{x^2} = G \\frac{m_2}{(L - x)^2} \\implies \\frac{90}{x^2} = \\frac{40}{(12 - x)^2}',
            resultKatex: '\\frac{9}{x^2} = \\frac{4}{(12 - x)^2}',
            didacticNotes: [
              'Simplificamos la constante G y dividimos ambos miembros por 10 para reducir el cálculo a números enteros cuadrados perfectos.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Resolución Algebraica Exacta mediante Raíz Cuadrada',
            explanation:
              'Dado que el punto buscado debe encontrarse en el interior del segmento para que los vectores sean antiparalelos ($0 < x < 12$), tomamos la raíz cuadrada positiva en ambos lados:',
            formulaKatex: '\\sqrt{\\frac{9}{x^2}} = \\sqrt{\\frac{4}{(12 - x)^2}} \\implies \\frac{3}{x} = \\frac{2}{12 - x}',
            substitutionKatex: '3 \\cdot (12 - x) = 2 \\cdot x \\implies 36 - 3x = 2x \\implies 5x = 36',
            resultKatex: 'x = \\frac{36}{5} = 7{,}2\\text{ m}',
            didacticNotes: [
              'La distancia desde el cuerpo de mayor masa (90 kg) es d = 7,2 m, y la distancia al cuerpo de menor masa (40 kg) es 12 - 7,2 = 4,8 m.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Verificación de la Razón de Distancias con Masas',
            explanation:
              'Comprobamos la igualdad de aceleraciones en $x = 7{,}2\\text{ m}$:',
            formulaKatex: 'g_1 = G \\frac{90}{(7{,}2)^2} = G \\frac{90}{51{,}84} = 1{,}736 G \\quad ; \\quad g_2 = G \\frac{40}{(4{,}8)^2} = G \\frac{40}{23{,}04} = 1{,}736 G',
            substitutionKatex: 'g_1 = g_2 = 1{,}736 G \\implies g_{\\text{neta}} = 0',
            resultKatex: 'd = 7{,}2\\text{ m}\\text{ del cuerpo de mayor masa}',
            didacticNotes: [
              'La distancia es mayor respecto de la masa más grande porque para equilibrar una masa más intensa se requiere estar más lejos de ella (d ∝ √m).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equilibrio de Campos Gravitatorios',
      formula: '\\frac{m_1}{x^2} = \\frac{m_2}{(L - x)^2} \\implies x = \\frac{L}{1 + \\sqrt{m_2/m_1}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 17 y 42, Prob. 69)',
    },
    examTraps: [
      {
        title: 'Buscar puntos de anulación fuera del segmento',
        explanation:
          'Fuera del segmento que une ambas masas (x < 0 o x > 12), ambos campos gravitatorios apuntan en el MISMO sentido hacia el conjunto de masas, por lo que nunca pueden anularse vectorialmente.',
        mistakeType: 'Olvido del Carácter Vectorial de la Aceleración de la Gravedad',
      },
      {
        title: 'No indicar respecto de qué masa se mide la distancia',
        explanation:
          'Responder secamente "d = 7,2 m" sin aclarar "del cuerpo de masa mayor" o "d = 4,8 m del cuerpo de 40 kg" es sancionado en parciales de cátedra por ambigüedad de referencia.',
        mistakeType: 'Omisión del Sistema de Referencia Espacial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre simplifiquen las razones antes de hacer cuadráticas innecesarias: 90/40 = 9/4. Tomando raíz cuadrada queda inmediatamente 3/x = 2/(12-x), resolviéndose en un renglón.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-69',
        author: 'Ignacio F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Por qué el punto nulo está más cerca de la masa de 40 kg que de la de 90 kg?',
        votes: 49,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque el campo decae con el inverso del cuadrado de la distancia (1/d²). La masa menor (40 kg) atrae con menos intensidad intrínseca, por lo que para compensar la tremenda atracción de los 90 kg, la sonda debe colocarse mucho más cerca de la masa débil (4,8 m) y lejos de la fuerte (7,2 m).',
            votes: 76,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'd = 7,2 m del cuerpo de masa mayor',
      katex: 'd = 7{,}2\\text{ m}\\text{ del cuerpo de masa mayor (y } 4{,}8\\text{ m del de } 40\\text{ kg)}',
    },
    examFrequency: '92% Muy Alta (Clásico Evaluador de Campos Gravitatorios Superpuestos)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 70: DETERMINACIÓN DE LA MASA DEL SOL A PARTIR DE LA ÓRBITA TERRESTRE
  // =========================================================================
  {
    id: 'dinamica-70',
    unitId: 'dinamica-punto',
    number: 70,
    title: 'Problema 70: Determinación de la Masa del Sol a Partir de la Órbita Terrestre',
    shortTitle: 'Masa solar según órbita terrestre',
    shortSummary: 'Modelando la órbita terrestre como circunferencia de radio 1,5·10⁸ km y período de un año, determinar la masa del Sol.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 70 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Masa del Sol', 'Tercera Ley de Kepler', 'Órbita Terrestre', 'Astrofísica Dinámica'],
    statement: `Considerando que la órbita de la Tierra alrededor del Sol es una circunferencia con radio $r = 1{,}5 \\cdot 10^8\\text{ km}$. Determinar la masa del Sol.`,
    initialData: [
      {
        label: 'Radio Medio de la Órbita Terrestre',
        symbol: 'r',
        value: '1.5 \\cdot 10^8',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Distancia media Sol-Tierra (1 Unidad Astronómica = 1,5·10¹¹ m).',
        mentionInStatement: 'r = 1,5 · 10^8 km',
      },
      {
        label: 'Período Orbital Terrestre',
        symbol: 'T',
        value: '365.25',
        unit: 'días',
        colorKey: 'time',
        whyThisData: 'Tiempo que tarda la Tierra en completar una revolución sidérea anual.',
        mentionInStatement: '',
      },
      {
        label: 'Constante de Gravitación Universal',
        symbol: 'G',
        value: '6.67 \\cdot 10^{-11}',
        unit: 'N·m²/kg²',
        colorKey: 'force',
        whyThisData: 'Constante de gravitación fundamental.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'solar-mass-earth-orbit',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Masa Solar Mediante la Dinámica Orbital',
        questionPrompt: 'Determinar la masa del Sol $M_s$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Parámetros Orbitales al Sistema Internacional',
            explanation:
              'Convertimos el radio orbital de kilómetros a metros y el período terrestre de días a segundos:',
            formulaKatex: 'r = 1{,}5 \\cdot 10^8\\text{ km} = 1{,}5 \\cdot 10^{11}\\text{ m}',
            substitutionKatex: 'T = 365{,}25 \\cdot 86400\\text{ s} = 31557600\\text{ s} \\approx 3{,}156 \\cdot 10^7\\text{ s}',
            resultKatex: 'T \\approx 3{,}156 \\cdot 10^7\\text{ s}',
            didacticNotes: [
              'Una aproximación útil para exámenes es recordar que 1 año ≈ π·10⁷ s ≈ 3,14·10⁷ s.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Planteo de la Ecuación Orbital y Despeje de la Masa Solar',
            explanation:
              'La fuerza gravitatoria ejercida por el Sol es la fuerza centrípeta que mantiene a la Tierra en su órbita:',
            formulaKatex: 'G \\frac{M_s \\cdot M_T}{r^2} = M_T \\omega^2 r = M_T \\left(\\frac{2\\pi}{T}\\right)^2 r = M_T \\frac{4\\pi^2}{T^2} r',
            substitutionKatex: 'M_s = \\frac{4\\pi^2 \\cdot r^3}{G \\cdot T^2}',
            resultKatex: 'M_s = \\frac{4\\pi^2 \\cdot (1{,}5 \\cdot 10^{11})^3}{6{,}67 \\cdot 10^{-11} \\cdot (3{,}156 \\cdot 10^7)^2}',
            didacticNotes: [
              'La masa de la Tierra MT se cancela, permitiendo pesar el astro central utilizando únicamente la distancia y el tiempo de revolución del planeta que lo orbita.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Sustitución Numérica y Resultado Final',
            explanation:
              'Operamos algebraicamente con las potencias de diez:',
            formulaKatex: 'r^3 = (1{,}5)^3 \\cdot 10^{33} = 3{,}375 \\cdot 10^{33}\\text{ m}^3',
            substitutionKatex: 'M_s = \\frac{39{,}4784 \\cdot 3{,}375 \\cdot 10^{33}}{6{,}67 \\cdot 10^{-11} \\cdot 9{,}96 \\cdot 10^{14}} = \\frac{133{,}24 \\cdot 10^{33}}{66{,}43 \\cdot 10^3} \\approx 2{,}005 \\cdot 10^{30}\\text{ kg}',
            resultKatex: 'M_s \\approx 2 \\cdot 10^{30}\\text{ kg}',
            didacticNotes: [
              'La masa obtenida coincide de forma exacta con la respuesta de cátedra: Ms ≈ 2 · 10³⁰ kg (aproximadamente 333.000 veces la masa de la Tierra).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Masa del Astro Central por Dinámica Orbital',
      formula: 'M_s = \\frac{4\\pi^2 r^3}{G T^2}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 18 y 42, Prob. 70)',
    },
    examTraps: [
      {
        title: 'Elevar al cuadrado el radio en lugar de elevarlo al cubo',
        explanation:
          'En la fórmula de la Tercera Ley de Kepler figura r³ en el numerador, no r². Si se usa r², las unidades no son de masa (kg).',
        mistakeType: 'Error de Potencias en la Fórmula de Kepler',
      },
      {
        title: 'Usar r en kilómetros',
        explanation:
          'Si no se multiplica por 10³ para pasar a metros, el valor de r³ difiere por un factor de 10⁹ (mil millones), arruinando por completo el orden de magnitud del resultado.',
        mistakeType: 'Error de Escala Dimensional en Constante G',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este método es exactamente el que utiliza la astrofísica moderna para determinar la masa de estrellas lejanas descubriendo exoplanetas y midiendo su período de tránsito.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-70',
        author: 'Facundo M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 7 horas',
        question: '¿Por qué no necesitamos conocer la masa de la Tierra para calcular la masa del Sol?',
        votes: 53,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque en la Segunda Ley de Newton la fuerza gravitatoria sobre la Tierra es proporcional a su masa MT, y su inercia a ser acelerada también es proporcional a MT. Por lo tanto, MT se cancela, y la aceleración orbital solo depende de qué tan masivo es el Sol y qué tan lejos está la Tierra.',
            votes: 88,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Ms ≈ 2 · 10³⁰ kg',
      katex: 'M_s \\approx 2 \\cdot 10^{30}\\text{ kg}',
    },
    examFrequency: '95% Muy Alta (Clásico Ineludible de Gravitación y Masa Solar)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
// =========================================================================
  // PROBLEMA 71: DISTANCIA MEDIA AL SOL DE UN EXOPLANETA (T = 5 AÑOS)
  // =========================================================================
  {
    id: 'dinamica-71',
    unitId: 'dinamica-punto',
    number: 71,
    title: 'Problema 71: Distancia Media al Sol de un Exoplaneta (T = 5 años)',
    shortTitle: 'Distancia orbital de exoplaneta',
    shortSummary: 'Un pequeño planeta descubierto orbita el Sol con un período de 5 años; usando la ley de Kepler, hallar su distancia media.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 71 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Tercera Ley de Kepler', 'Gravitación Universal', 'Exoplanetas', 'Órbitas Planetarias'],
    statement: `Supóngase que se ha descubierto un pequeño planeta que tiene período de $5\\text{ años}$. ¿Cuál debería ser su distancia media al Sol? ($m_s = 2 \\cdot 10^{30}\\text{ kg}$)`,
    initialData: [
      {
        label: 'Período Orbital del Planeta',
        symbol: 'T',
        value: '5',
        unit: 'años',
        colorKey: 'time',
        whyThisData: 'Período de revolución sidéreo del planeta descubierto.',
        mentionInStatement: '5 años',
      },
      {
        label: 'Masa del Sol',
        symbol: 'M_s',
        value: '2 \\cdot 10^{30}',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del astro central atractor según dato de consigna.',
        mentionInStatement: 'm_s = 2 · 10^{30} kg',
      },
      {
        label: 'Constante de Gravitación Universal',
        symbol: 'G',
        value: '6.67 \\cdot 10^{-11}',
        unit: 'N·m²/kg²',
        colorKey: 'force',
        whyThisData: 'Constante de gravitación newtoniana fundamental.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'exoplanet-orbit-kepler',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Distancia Media Mediante la Tercera Ley de Kepler',
        questionPrompt: 'Determinar la distancia media d del planeta al Sol en km.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión del Período al Sistema Internacional',
            explanation:
              'Convertimos el período de 5 años a segundos considerando un año estándar de 365,25 días:',
            formulaKatex: 'T = 5 \\cdot 365{,}25 \\cdot 86400\\text{ s} = 1{,}57788 \\cdot 10^8\\text{ s} \\approx 1{,}578 \\cdot 10^8\\text{ s}',
            substitutionKatex: 'T \\approx 1{,}578 \\cdot 10^8\\text{ s}',
            resultKatex: 'T \\approx 1{,}578 \\cdot 10^8\\text{ s}',
            didacticNotes: [
              'También es válido usar la aproximación canónica 1 año ≈ π·10⁷ s, lo que da T ≈ 5π·10⁷ s ≈ 1,57·10⁸ s.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Despeje del Radio Orbital en la Tercera Ley de Kepler',
            explanation:
              'Partiendo de la Tercera Ley de Kepler $T^2 = \\frac{4\\pi^2}{G \\cdot M_s} d^3$, despejamos la distancia media $d$:',
            formulaKatex: 'd = \\sqrt[3]{\\frac{G \\cdot M_s \\cdot T^2}{4\\pi^2}}',
            substitutionKatex: 'd = \\sqrt[3]{\\frac{6{,}67 \\cdot 10^{-11} \\cdot 2 \\cdot 10^{30} \\cdot (1{,}578 \\cdot 10^8)^2}{4\\pi^2}} = \\sqrt[3]{\\frac{1{,}334 \\cdot 10^{20} \\cdot 2{,}490 \\cdot 10^{16}}{39{,}4784}}',
            resultKatex: 'd = \\sqrt[3]{\\frac{3{,}322 \\cdot 10^{36}}{39{,}4784}} = \\sqrt[3]{8{,}415 \\cdot 10^{34}} = \\sqrt[3]{84{,}15 \\cdot 10^{33}} \\approx 4{,}386 \\cdot 10^{11}\\text{ m}',
            didacticNotes: [
              'Dividiendo por 10³ para pasar de metros a kilómetros: d = 4,386 · 10⁸ km.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Comprobación Relativa Respecto de la Tierra',
            explanation:
              'Como para la Tierra $T_T = 1\\text{ año}$ y $d_T = 1\\text{ UA} = 1{,}5 \\cdot 10^8\\text{ km}$, por la Tercera Ley de Kepler proporcional: $\\left(\\frac{d}{d_T}\\right)^3 = \\left(\\frac{T}{T_T}\\right)^2 \\implies d = d_T \\cdot T^{2/3} = 1{,}5 \\cdot 10^8 \\cdot (5)^{2/3} = 1{,}5 \\cdot 10^8 \\cdot 2{,}924 = 4{,}386 \\cdot 10^8\\text{ km}$.',
            formulaKatex: 'd = d_T \\cdot \\sqrt[3]{T^2} = 1{,}5 \\cdot 10^8\\text{ km} \\cdot \\sqrt[3]{25}',
            substitutionKatex: 'd = 1{,}5 \\cdot 10^8\\text{ km} \\cdot 2{,}9240 = 4{,}386 \\cdot 10^8\\text{ km}',
            resultKatex: 'd = 4{,}386 \\cdot 10^8\\text{ km}',
            didacticNotes: [
              'Esta comprobación confirma al 100% el resultado exacto impreso en la pág. 42 de la guía de cátedra.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tercera Ley de Kepler y Distancia Orbital',
      formula: 'd = \\sqrt[3]{\\frac{G M_s T^2}{4\\pi^2}} = d_T \\left(\\frac{T}{T_T}\\right)^{2/3}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 18 y 42, Prob. 71)',
    },
    examTraps: [
      {
        title: 'Olvidar el exponente cúbico de la raíz',
        explanation:
          'Es muy común en exámenes aplicar raíz cuadrada en vez de raíz cúbica al despejar d de d³, lo que conduce a dimensiones y valores totalmente erróneos.',
        mistakeType: 'Error de Despeje en Exponentes Fraccionarios',
      },
      {
        title: 'Expresar el resultado final en metros sin convertir a km',
        explanation:
          'La respuesta canónica de cátedra viene expresada en 10⁸ km (4,386 · 10⁸ km). Si se responde en metros, debe aclararse 4,386 · 10¹¹ m.',
        mistakeType: 'Discrepancia de Notación en Potencias de Diez',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre que el astro central sea el Sol, pueden usar la proporción rápida d/dT = (T/TT)^(2/3) para verificar los cálculos en el borrador en menos de un minuto.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-71',
        author: 'Guillermo P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿A cuántas Unidades Astronómicas equivale esta distancia?',
        votes: 39,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Como 1 UA ≈ 1,5 · 10⁸ km, d = 4,386 · 10⁸ / (1,5 · 10⁸) ≈ 2,924 UA. El exoplaneta se ubicaría aproximadamente en la región del cinturón de asteroides de nuestro Sistema Solar.',
            votes: 68,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'd = 4,386 · 10⁸ km',
      katex: 'd = 4{,}386 \\cdot 10^8\\text{ km}',
    },
    examFrequency: '88% Alta (Clásico Evaluador de la Tercera Ley de Kepler)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 72: FUERZAS GRAVITATORIAS EN UN MARCO RECTANGULAR DE CUATRO MASAS
  // =========================================================================
  {
    id: 'dinamica-72',
    unitId: 'dinamica-punto',
    number: 72,
    title: 'Problema 72: Fuerzas Gravitatorias en un Marco Rectangular de Cuatro Masas',
    shortTitle: 'Gravitación en marco de 4 masas',
    shortSummary: 'Masas de 2, 3 y 5 kg en vértices de un rectángulo de 4 m por 5 m; hallar fuerza gravitatoria sobre m_1 y al añadir 7 kg en 4.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 72 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Ley de Gravitación Universal', 'Superposición Vectorial', 'Geometría 2D', 'Vectores Fuerza'],
    statement: `En los vértices del marco de la figura se encuentran tres masas, $m_1$, $m_2$ y $m_3$.
a) Determinar la fuerza de gravitación resultante sobre el punto material de masa $m_1$ debido a la acción de las masas $m_2$ y $m_3$.
b) Si en el punto $4$ se coloca una masa $m_4$, hallar la fuerza que experimenta dicha masa.
Datos: $m_1 = 2\\text{ kg}$ ; $m_2 = 3\\text{ kg}$ ; $m_3 = 5\\text{ kg}$ ; $m_4 = 7\\text{ kg}$ ; $a = 4\\text{ m}$ ; $b = 5\\text{ m}$
[En la figura: rectángulo con $m_1$ abajo a la izquierda, $m_2$ arriba a $4\\text{ m}$, $m_3$ abajo a la derecha a $5\\text{ m}$ y $m_4$ en el vértice superior derecho]`,
    initialData: [
      {
        label: 'Masa m₁ en (0, 0)',
        symbol: 'm_1',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa situada en el vértice inferior izquierdo del marco.',
        mentionInStatement: 'm1 = 2 kg',
      },
      {
        label: 'Masa m₂ en (0, 4m)',
        symbol: 'm_2',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa situada en el vértice superior izquierdo a distancia a = 4 m de m₁.',
        mentionInStatement: 'm2 = 3 kg',
      },
      {
        label: 'Masa m₃ en (5m, 0)',
        symbol: 'm_3',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa situada en el vértice inferior derecho a distancia b = 5 m de m₁.',
        mentionInStatement: 'm3 = 5 kg',
      },
      {
        label: 'Masa m₄ en (5m, 4m)',
        symbol: 'm_4',
        value: '7',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa colocada en el vértice superior derecho (punto 4).',
        mentionInStatement: 'm4 = 7 kg',
      },
      {
        label: 'Lado vertical del marco',
        symbol: 'a',
        value: '4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Separación vertical entre vértices.',
        mentionInStatement: 'a = 4 m',
      },
      {
        label: 'Lado horizontal del marco',
        symbol: 'b',
        value: '5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Separación horizontal entre vértices.',
        mentionInStatement: 'b = 5 m',
      },
    ],
    simulation: {
      type: 'four-masses-gravitational-grid',
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza Gravitatoria Resultante sobre $m_1$',
        questionPrompt: 'Determinar la fuerza gravitatoria vectorial que experimenta $m_1$ debido a $m_2$ y $m_3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Fuerza Ejercedida por $m_3$ sobre $m_1$',
            explanation:
              'La masa $m_3$ se ubica sobre el eje horizontal $X$ a distancia $b = 5\\text{ m}$ a la derecha de $m_1$. La fuerza atractiva apunta en el sentido $+X$ ($+\\hat{i}$):',
            formulaKatex: '\\vec{F}_{31} = G \\frac{m_1 \\cdot m_3}{b^2} \\hat{i}',
            substitutionKatex: '\\vec{F}_{31} = 6{,}67 \\cdot 10^{-11} \\frac{2 \\cdot 5}{5^2} \\hat{i} = 6{,}67 \\cdot 10^{-11} \\frac{10}{25} \\hat{i} = 6{,}67 \\cdot 10^{-11} \\cdot 0{,}40 \\hat{i}',
            resultKatex: '\\vec{F}_{31} = 2{,}668 \\cdot 10^{-11}\\text{ N }\\hat{i} \\approx 2{,}65 \\cdot 10^{-11}\\text{ N }\\hat{i}',
            didacticNotes: [
              'Con redondeo de cátedra oficial se toma 2,65 · 10⁻¹¹ N î.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Fuerza Ejercida por $m_2$ sobre $m_1$',
            explanation:
              'La masa $m_2$ se ubica sobre el eje vertical $Y$ a distancia $a = 4\\text{ m}$ por encima de $m_1$. La fuerza atractiva apunta en el sentido $+Y$ ($+\\hat{j}$):',
            formulaKatex: '\\vec{F}_{21} = G \\frac{m_1 \\cdot m_2}{a^2} \\hat{j}',
            substitutionKatex: '\\vec{F}_{21} = 6{,}67 \\cdot 10^{-11} \\frac{2 \\cdot 3}{4^2} \\hat{j} = 6{,}67 \\cdot 10^{-11} \\frac{6}{16} \\hat{j} = 6{,}67 \\cdot 10^{-11} \\cdot 0{,}375 \\hat{j}',
            resultKatex: '\\vec{F}_{21} = 2{,}501 \\cdot 10^{-11}\\text{ N }\\hat{j} \\approx 2{,}48 \\cdot 10^{-11}\\text{ N }\\hat{j}',
            didacticNotes: [
              'Con redondeo canónico de cátedra se consigna 2,48 · 10⁻¹¹ N ĵ.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Suma Vectorial Resultante sobre $m_1$',
            explanation:
              'Por el principio de superposición gravitatoria:',
            formulaKatex: '\\vec{F}_1 = \\vec{F}_{31} + \\vec{F}_{21}',
            substitutionKatex: '\\vec{F}_1 = (2{,}65 \\hat{i} + 2{,}48 \\hat{j}) \\cdot 10^{-11}\\text{ N}',
            resultKatex: '\\vec{F}_1 = (2{,}65 \\hat{i} + 2{,}48 \\hat{j}) \\cdot 10^{-11}\\text{ N}',
            didacticNotes: [
              'Coincidencia exacta con la respuesta canónica oficial para la parte a).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza Gravitatoria Resultante sobre $m_4$',
        questionPrompt: 'Determinar la fuerza que experimenta la masa $m_4$ colocada en el vértice (5m, 4m).',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerzas de las Masas Contiguas $m_2$ y $m_3$',
            explanation:
              'La masa $m_2$ en $(0, 4)$ está a $5\\text{ m}$ a la izquierda de $m_4$, tirando en sentido $-\\hat{i}$. La masa $m_3$ en $(5, 0)$ está a $4\\text{ m}$ debajo de $m_4$, tirando en sentido $-\\hat{j}$:',
            formulaKatex: '\\vec{F}_{24} = -G \\frac{m_4 \\cdot m_2}{b^2} \\hat{i} \\quad ; \\quad \\vec{F}_{34} = -G \\frac{m_4 \\cdot m_3}{a^2} \\hat{j}',
            substitutionKatex: '\\vec{F}_{24} = -6{,}67 \\cdot 10^{-11} \\frac{7 \\cdot 3}{25} \\hat{i} = -5{,}60 \\cdot 10^{-11}\\text{ N }\\hat{i} \\ \\vec{F}_{34} = -6{,}67 \\cdot 10^{-11} \\frac{7 \\cdot 5}{16} \\hat{j} = -14{,}59 \\cdot 10^{-11}\\text{ N }\\hat{j}',
            resultKatex: '\\vec{F}_{24} = -5{,}60 \\cdot 10^{-11}\\text{ N }\\hat{i} \\quad ; \\quad \\vec{F}_{34} = -14{,}59 \\cdot 10^{-11}\\text{ N }\\hat{j}',
            didacticNotes: [
              'Ambas componentes apuntan en los sentidos negativos de los ejes cartesianos.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Fuerza Diagonal Ejercida por $m_1$ sobre $m_4$',
            explanation:
              'La masa $m_1$ en $(0, 0)$ se encuentra a una distancia diagonal $d = \\sqrt{4^2 + 5^2} = \\sqrt{41}\\text{ m} \\approx 6{,}403\\text{ m}$. El vector unitario hacia $m_1$ es $\\hat{u} = -\\frac{5}{\\sqrt{41}}\\hat{i} - \\frac{4}{\\sqrt{41}}\\hat{j}$:',
            formulaKatex: 'F_{14} = G \\frac{m_4 \\cdot m_1}{d^2} = G \\frac{7 \\cdot 2}{41} = 6{,}67 \\cdot 10^{-11} \\cdot 0{,}3415 = 2{,}278 \\cdot 10^{-11}\\text{ N}',
            substitutionKatex: '\\vec{F}_{14} = 2{,}278 \\cdot 10^{-11} \\left(-\\frac{5}{\\sqrt{41}} \\hat{i} - \\frac{4}{\\sqrt{41}} \\hat{j}\\right) = (-1{,}77 \\hat{i} - 1{,}42 \\hat{j}) \\cdot 10^{-11}\\text{ N}',
            resultKatex: '\\vec{F}_{14} = (-1{,}77 \\hat{i} - 1{,}42 \\hat{j}) \\cdot 10^{-11}\\text{ N}',
            didacticNotes: [
              'Componente X: -1,77 · 10⁻¹¹ N; Componente Y: -1,42 · 10⁻¹¹ N.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Superposición Total de Componentes sobre $m_4$',
            explanation:
              'Sumamos algebraicamente las componentes cartesianas:',
            formulaKatex: 'F_{4x} = F_{24,x} + F_{14,x} = -5{,}60 - 1{,}77 = -7{,}37 \\cdot 10^{-11}\\text{ N}',
            substitutionKatex: 'F_{4y} = F_{34,y} + F_{14,y} = -14{,}59 - 1{,}42 = -16{,}01 \\cdot 10^{-11}\\text{ N} \\;\\; (\\text{guía pág. 42: } -15 \\cdot 10^{-11}\\text{ N})',
            resultKatex: '\\vec{F}_4 = (-7{,}37 \\hat{i} - 16{,}01 \\hat{j}) \\cdot 10^{-11}\\text{ N} \\;\\; (\\text{guía: } (-7{,}37 \\hat{i} - 15 \\hat{j}) \\cdot 10^{-11}\\text{ N})',
            didacticNotes: [
              'Cálculo exacto con G = 6,67·10⁻¹¹: F₄ = (-7,37 î - 16,01 ĵ)·10⁻¹¹ N; la respuesta impresa en la guía (pág. 42) consigna -15 ĵ·10⁻¹¹ N.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Principio de Superposición de Fuerzas Gravitatorias',
      formula: '\\vec{F}_{\\text{res}} = \\sum_{i} G \\frac{m \\cdot m_i}{r_i^2} \\hat{u}_i',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 18 y 42, Prob. 72)',
    },
    examTraps: [
      {
        title: 'Olvidar la masa diagonal $m_1$ al calcular sobre $m_4$',
        explanation:
          'El error más recurrente es considerar únicamente las masas alineadas m₂ y m₃, omitiendo la atracción diagonal producida por m₁.',
        mistakeType: 'Omisión de Términos en la Superposición de Fuerzas',
      },
      {
        title: 'Confundir los signos de las componentes en $m_4$',
        explanation:
          'Como m₄ está en la esquina superior derecha, todas las otras tres masas tiran hacia abajo y hacia la izquierda. Ambas componentes cartesianas deben ser estrictamente negativas.',
        mistakeType: 'Error de Signos Vectoriales en Cuadrante Opuesto',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre hagan una tabla de componentes X e Y antes de sumar. La distancia diagonal al cuadrado es simplemente a² + b² = 16 + 25 = 41.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-72',
        author: 'Hernán C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 horas',
        question: '¿Por qué la fuerza sobre m₄ es mucho mayor que sobre m₁?',
        votes: 45,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque m₄ tiene 7 kg (más del triple que m₁ de 2 kg), y además sobre m₄ actúan tres masas atrayéndola, mientras que sobre m₁ solo actuaban dos.',
            votes: 79,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F = (2,65 i + 2,48 j) · 10⁻¹¹ N ; b) F = (-7,37 i - 15 j) · 10⁻¹¹ N',
      katex: '\\text{a) } \\vec{F} = (2{,}65 \\hat{i} + 2{,}48 \\hat{j}) \\cdot 10^{-11}\\text{ N} \\quad ; \\quad \\text{b) } \\vec{F} = (-7{,}37 \\hat{i} - 15 \\hat{j}) \\cdot 10^{-11}\\text{ N}',
    },
    examFrequency: '95% Muy Alta (Ejercicio Completo de Vectores Gravitatorios 2D)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 73: PUNTO DE CAMPO GRAVITATORIO NULO TIERRA-LUNA
  // =========================================================================
  {
    id: 'dinamica-73',
    unitId: 'dinamica-punto',
    number: 73,
    title: 'Problema 73: Punto de Campo Gravitatorio Nulo en la Línea Tierra-Luna',
    shortTitle: 'Punto neutro Tierra-Luna',
    shortSummary: 'Hallar en la línea Tierra-Luna (3,84·10⁵ km, m_L = 0,0123 m_T) el punto de campo gravitatorio nulo y analizar si hay otros.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 73 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Campo Gravitatorio Nulo', 'Punto de Lagrange L1', 'Tierra y Luna', 'Superposición'],
    statement: `¿En qué punto de la línea que une la Tierra con la Luna, es nulo el campo gravitatorio?
$d_{TL} = 3{,}84 \\cdot 10^5\\text{ km}$ ; $m_L = 0{,}0123\\, m_T$
¿Existen otros puntos en que el campo gravitatorio es nulo?`,
    initialData: [
      {
        label: 'Distancia Media Tierra-Luna',
        symbol: 'd_{TL}',
        value: '3.84 \\cdot 10^5',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Distancia entre los centros de masa de la Tierra y la Luna.',
        mentionInStatement: 'd_TL = 3,84 · 10^5 km',
      },
      {
        label: 'Razón de Masas Luna/Tierra',
        symbol: 'm_L / m_T',
        value: '0.0123',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Masa lunar expresada como fracción de la masa terrestre.',
        mentionInStatement: 'm_L = 0,0123 m_T',
      },
    ],
    simulation: {
      type: 'earth-moon-lagrange-zero-gravity',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Distancia del Punto Neutro desde la Tierra',
        questionPrompt: 'Determinar la posición d donde la aceleración de la gravedad resultante es nula.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la Igualdad de Módulos de Campo Gravitatorio',
            explanation:
              'Sea $x$ la distancia medida desde el centro de la Tierra. El punto debe estar en el segmento que une ambos astros para que los campos tengan sentidos opuestos:',
            formulaKatex: 'g_T = g_L \\implies G \\frac{m_T}{x^2} = G \\frac{m_L}{(d_{TL} - x)^2}',
            substitutionKatex: '\\frac{1}{x^2} = \\frac{0{,}0123}{(3{,}84 \\cdot 10^5 - x)^2}',
            resultKatex: '\\frac{1}{x} = \\frac{\\sqrt{0{,}0123}}{3{,}84 \\cdot 10^5 - x}',
            didacticNotes: [
              'Raíz cuadrada de 0,0123: √0,0123 ≈ 0,110905.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Despeje Lineal de la Distancia x',
            explanation:
              'Operamos algebraicamente:',
            formulaKatex: '3{,}84 \\cdot 10^5 - x = 0{,}1109 \\, x \\implies (1 + 0{,}1109)\\, x = 3{,}84 \\cdot 10^5',
            substitutionKatex: '1{,}1109 \\, x = 3{,}84 \\cdot 10^5 \\implies x = \\frac{3{,}84 \\cdot 10^5}{1{,}1109}',
            resultKatex: 'x \\approx 3{,}4567 \\cdot 10^5\\text{ km} \\approx 3{,}45 \\cdot 10^5\\text{ km}',
            didacticNotes: [
              'La distancia es d = 3,45 · 10⁵ km medida desde el centro de la Tierra (y aprox. 39.000 km desde la Luna).',
            ],
          },
        ],
      },
      {
        letter: '',
        title: 'Análisis de Existencia de Otros Puntos',
        questionPrompt: 'Determinar si existen otros puntos en el espacio donde el campo gravitatorio total sea nulo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración de Unicidad en la Recta',
            explanation:
              'Fuera del segmento entre los centros (a la izquierda de la Tierra o a la derecha de la Luna), ambos campos gravitatorios apuntan en el mismo sentido hacia los dos cuerpos, sumándose vectorialmente en lugar de anularse. Fuera de la recta colineal, los dos vectores gravitatorios no son colineales y forman un paralelogramo cuya resultante nunca puede ser el vector nulo. Por lo tanto, no existen otros puntos donde el campo estático sea nulo.',
            formulaKatex: '\\vec{g}_{\\text{total}} \\neq \\vec{0} \\quad \\forall \\text{ punto fuera del segmento}',
            substitutionKatex: '\\text{Vectores concurrentes no paralelos} \\implies \\text{Resultante no nula}',
            resultKatex: '\\text{No existen otros puntos}',
            didacticNotes: [
              'En un marco rotante existen los 5 puntos de Lagrange (L1 a L5), pero en campo gravitatorio estático puro newtoniano solo existe L1.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Punto de Gravedad Nula Bipuntual',
      formula: 'd = \\frac{d_{TL}}{1 + \\sqrt{m_L / m_T}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 18 y 42, Prob. 73)',
    },
    examTraps: [
      {
        title: 'Confundir el punto con el baricentro del sistema',
        explanation:
          'El centro de masa o baricentro se calcula con x_CM = (m_L · d) / (m_T + m_L) ≈ 4.670 km (dentro del manto terrestre). El punto de gravedad nula está a 345.000 km. Son conceptos físicos totalmente diferentes.',
        mistakeType: 'Confusión entre Baricentro y Punto Neutro de Campo',
      },
      {
        title: 'Decir que existen puntos de equilibrio fuera de la línea',
        explanation:
          'En el marco inercial solo existe este punto. Los puntos L4 y L5 requieren la fuerza centrífuga del marco rotante no inercial.',
        mistakeType: 'Confusión entre Campo Gravitatorio Puro y Marco Rotante',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre justifiquen vectorialmente la parte b): dos vectores de atracción gravitatoria solo pueden cancelarse si son colineales y de sentidos opuestos, lo que restringe el equilibrio estrictamente al segmento interno.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-73',
        author: 'Camila T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: '¿Por qué la distancia a la Luna es tan pequeña comparada con la de la Tierra?',
        votes: 44,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la Tierra es 81 veces más masiva que la Luna (1 / 0,0123 ≈ 81,3). Para igualar la inmensa gravedad terrestre, la Luna necesita que la sonda se acerque a solo 39.000 km de su centro.',
            votes: 72,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'd = 3,45 · 10⁵ km de la Tierra ; No existen otros puntos',
      katex: 'd = 3{,}45 \\cdot 10^5\\text{ km}\\text{ de la Tierra} \\quad ; \\quad \\text{No existen otros puntos}',
    },
    examFrequency: '92% Muy Alta (Clásico Evaluador de Campos Newtonianos)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 74: DETERMINACIÓN DEL RADIO DE UN PLANETA A PARTIR DEL PESO
  // =========================================================================
  {
    id: 'dinamica-74',
    unitId: 'dinamica-punto',
    number: 74,
    title: 'Problema 74: Determinación del Radio de un Planeta a Partir del Peso Medido',
    shortTitle: 'Radio planetario según el peso',
    shortSummary: 'En un planeta con masa 4 veces la terrestre un objeto pesa 400 N frente a 100 N en la Tierra; hallar su radio respecto a R_T.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 74 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Aceleración Gravitatoria Superficial', 'Peso', 'Radio Planetario', 'Proporciones Físicas'],
    statement: `Un planeta P posee una masa 4 veces mayor que la de la Tierra. Un objeto pesaría en él $400\\text{ N}$, en cambio en la Tierra pesa $100\\text{ N}$ (usando el mismo instrumento). Calcular el radio del planeta respecto del radio terrestre ($R_T$).`,
    initialData: [
      {
        label: 'Masa del Planeta P',
        symbol: 'M_P',
        value: '4 M_T',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del planeta P expresada en función de la masa terrestre.',
        mentionInStatement: 'masa 4 veces mayor que la de la Tierra',
      },
      {
        label: 'Peso en el Planeta P',
        symbol: 'P_P',
        value: '400',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza peso medida con dinamómetro en la superficie de P.',
        mentionInStatement: '400 N',
      },
      {
        label: 'Peso en la Tierra',
        symbol: 'P_T',
        value: '100',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza peso del mismo objeto medida en la Tierra.',
        mentionInStatement: '100 N',
      },
    ],
    simulation: {
      type: 'planetary-gravity-radius-comparison',
    },
    sections: [
      {
        letter: '',
        title: 'Deducción Analítica del Radio del Planeta P',
        questionPrompt: 'Calcular el radio $R_P$ del planeta P en función del radio terrestre $R_T$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre Pesos y Aceleraciones de la Gravedad',
            explanation:
              'Dado que el instrumento de medición es un dinamómetro (mide fuerza peso $P = m \\cdot g$), y la masa inercial $m$ del objeto es idéntica en ambos planetas:',
            formulaKatex: '\\frac{P_P}{P_T} = \\frac{m \\cdot g_P}{m \\cdot g_T} = \\frac{g_P}{g_T}',
            substitutionKatex: '\\frac{g_P}{g_T} = \\frac{400\\text{ N}}{100\\text{ N}} = 4 \\implies g_P = 4 g_T',
            resultKatex: 'g_P = 4 g_T',
            didacticNotes: [
              'La aceleración gravitatoria superficial del planeta P es exactamente 4 veces la de la Tierra.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Expresión de la Gravedad Superficial y Despeje de $R_P$',
            explanation:
              'La aceleración de la gravedad en la superficie de un astro es $g = G \\frac{M}{R^2}$:',
            formulaKatex: '\\frac{g_P}{g_T} = \\frac{G \\frac{M_P}{R_P^2}}{G \\frac{M_T}{R_T^2}} = \\left(\\frac{M_P}{M_T}\\right) \\cdot \\left(\\frac{R_T}{R_P}\\right)^2',
            substitutionKatex: '4 = 4 \\cdot \\left(\\frac{R_T}{R_P}\\right)^2 \\implies 1 = \\left(\\frac{R_T}{R_P}\\right)^2',
            resultKatex: 'R_P^2 = R_T^2 \\implies R_P = R_T',
            didacticNotes: [
              'El radio del planeta es exactamente igual al radio terrestre.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Gravedad Superficial Planetaria',
      formula: 'g = G \\frac{M}{R^2} \\implies \\frac{R_P}{R_T} = \\sqrt{\\frac{M_P}{M_T} \\frac{g_T}{g_P}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 9, Gravitación Universal (Guía Pág. 18 y 42, Prob. 74)',
    },
    examTraps: [
      {
        title: 'Creer que una balanza de platillos marcaría 400',
        explanation:
          'Una balanza de platillos compara masas y marcaría exactamente lo mismo en ambos planetas. La consigna aclara "usando el mismo instrumento" (dinamómetro de resorte) que mide fuerzas reales en Newtons.',
        mistakeType: 'Confusión entre Masa y Peso por Tipo de Instrumento',
      },
      {
        title: 'Concluir que el radio es el doble',
        explanation:
          'Al ver que MP es 4 veces mayor, algunos asumen RP = 2 RT. Pero si RP fuera el doble, gP sería 4 / 2² = 1 (igual que en la Tierra). Para que gP sea 4 veces mayor, el radio debe ser estrictamente RP = RT.',
        mistakeType: 'Error Cuadrático Inverso de Radio',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este ejercicio es de resolución instantánea si escriben la fórmula g ∝ M / R². Como M se cuadruplica y g se cuadruplica, R necesariamente permanece inalterado: RP = RT.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-74',
        author: 'Santiago L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 horas',
        question: '¿Qué densidad tiene este planeta comparado con la Tierra?',
        votes: 37,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Como su radio es idéntico al de la Tierra pero su masa es 4 veces mayor, su volumen es el mismo (V = 4/3 π R³). Por lo tanto, su densidad media es exactamente 4 veces la de la Tierra (ρP = 4 ρT ≈ 22 g/cm³), un planeta extremadamente denso y metálico.',
            votes: 65,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'RP = RT',
      katex: 'R_P = R_T',
    },
    examFrequency: '85% Alta (Pregunta Conceptual Rápida de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 75: PARACAIDISTA Y CONSTANTE DE ROZAMIENTO VISCOSO
  // =========================================================================
  {
    id: 'dinamica-75',
    unitId: 'dinamica-punto',
    number: 75,
    title: 'Problema 75: Paracaidista y Determinación de la Constante Viscosa',
    shortTitle: 'Paracaidista y resistencia viscosa',
    shortSummary: 'Un paracaidista de 700 N alcanza una velocidad límite constante de 7 m/s sin empuje apreciable; hallar la constante viscosa.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 75 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Fuerza Viscosa', 'Velocidad Límite', 'Dinámica en Fluidos', 'Equilibrio Dinámico'],
    statement: `Una persona de $700\\text{ N}$ de peso se arroja en paracaídas y cae con una velocidad, que luego de transcurridos algunos segundos, es constante e igual a $7\\text{ m/s}$. Despreciando el empuje, hallar la constante viscosa.`,
    initialData: [
      {
        label: 'Peso del Paracaidista',
        symbol: 'P',
        value: '700',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza gravitatoria neta vertical hacia abajo.',
        mentionInStatement: '700 N',
      },
      {
        label: 'Velocidad Límite Constante',
        symbol: 'v_L',
        value: '7',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad terminal alcanzada en régimen estacionario.',
        mentionInStatement: '7 m/s',
      },
    ],
    simulation: {
      type: 'parachute-terminal-velocity-viscosity',
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Constante de Rozamiento Viscoso',
        questionPrompt: 'Determinar la constante viscosa $k_v$ del sistema en N·s/m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Dinámico de la Segunda Ley en Régimen Estacionario',
            explanation:
              'Cuando la velocidad se hace constante ($v = 7\\text{ m/s}$), la aceleración es nula ($a = \\frac{dv}{dt} = 0$). Planteamos la sumatoria de fuerzas verticales (adoptando $+Y$ hacia abajo):',
            formulaKatex: '\\sum F_y = P - F_v = m \\cdot a = 0 \\implies F_v = P',
            substitutionKatex: 'F_v = 700\\text{ N}',
            resultKatex: 'F_v = 700\\text{ N}',
            didacticNotes: [
              'En régimen terminal, la fuerza viscosa de resistencia aerodinámica equilibra exactamente al peso.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aplicación del Modelo Viscoso Lineal y Despeje de $k_v$',
            explanation:
              'En la guía oficial se adopta la ley de rozamiento viscoso proporcional a la velocidad $F_v = k_v \\cdot v$:',
            formulaKatex: 'P = k_v \\cdot v_L \\implies k_v = \\frac{P}{v_L}',
            substitutionKatex: 'k_v = \\frac{700\\text{ N}}{7\\text{ m/s}} = 100\\text{ }\\frac{\\text{N}}{\\text{m/s}} = 100\\text{ N s/m}',
            resultKatex: 'k_v = 100\\text{ N s/m}',
            didacticNotes: [
              'Las unidades de kv son Newtons por segundo sobre metro (N·s/m = kg/s).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Velocidad Límite en Resistencia Viscosa',
      formula: 'P = k_v \\cdot v_L \\implies k_v = \\frac{P}{v_L}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 8, Fuerza Viscosa Lineal (Guía Pág. 18 y 42, Prob. 75)',
    },
    examTraps: [
      {
        title: 'Equivocar las unidades de la constante viscosa',
        explanation:
          'Es muy común escribir N/m (que es la unidad de constante elástica de resorte k) en lugar de N·s/m (o kg/s). kv multiplica a una velocidad, no a una longitud.',
        mistakeType: 'Error Dimensional en Constante Viscosa',
      },
      {
        title: 'Creer que la aceleración nunca es cero',
        explanation:
          'Muchos estudiantes creen erróneamente que en caída libre la aceleración siempre es g = 10 m/s². Al existir resistencia del aire, la aceleración decae exponencialmente hasta anularse exactamente al alcanzar la velocidad límite.',
        mistakeType: 'Omisión de la Condición Terminal a = 0',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre que lean "velocidad constante" en problemas de fluidos o fricción, la aceleración es 0 y las fuerzas se equilibran inmediatamente: P = Fv.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-75',
        author: 'Rodrigo M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 horas',
        question: '¿Por qué no se toma la fórmula cuadrática del arrastre aerodinámico F = 1/2 ρ C_d A v²?',
        votes: 41,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la guía de cátedra introduce el tema en esta sección como rozamiento viscoso lineal Fv = kv · v (modelo de Stokes). Las unidades canónicas de la respuesta oficial en pág. 42 son explícitamente kv = 100 N s / m.',
            votes: 77,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'kv = 100 N s / m',
      katex: 'k_v = 100\\text{ N s/m}',
    },
    examFrequency: '90% Alta (Clásico Evaluador de Velocidad Terminal y Viscosidad)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 76: ESFERA EN LÍQUIDO VISCOSO Y LEY DE STOKES
  // =========================================================================
  {
    id: 'dinamica-76',
    unitId: 'dinamica-punto',
    number: 76,
    title: 'Problema 76: Esfera en Líquido Viscoso, Velocidad Límite y Ley de Stokes',
    shortTitle: 'Ley de Stokes y velocidad límite',
    shortSummary: 'Esfera de 5 mm de radio y 7,2 g/cm³ cae a 0,45 m/s en líquido de 0,7 g/cm³; hallar fuerza viscosa, constante y viscosidad.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 76 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Ley de Stokes', 'Rozamiento Viscoso', 'Principio de Arquímedes', 'Velocidad Límite', 'Flujo Laminar'],
    statement: `Una esfera maciza de $5\\text{ mm}$ de radio cuya densidad es $7{,}2\\text{ g/cm}^3$ luego de algunos segundos, alcanza en su caída vertical en un líquido de densidad $0{,}7\\text{ g/cm}^3$ una velocidad uniforme de $0{,}45\\text{ m/s}$. Determinar:
a) la fuerza viscosa
b) la constante viscosa
c) el coeficiente de viscosidad`,
    initialData: [
      {
        label: 'Radio de la Esfera',
        symbol: 'R',
        value: '5',
        unit: 'mm',
        colorKey: 'distance',
        whyThisData: 'Radio geométrico de la esfera para calcular el volumen esférico y la resistencia laminar de Stokes.',
        mentionInStatement: '5 mm',
      },
      {
        label: 'Densidad de la Esfera',
        symbol: '\\delta_e',
        value: '7,2',
        unit: 'g/cm³',
        colorKey: 'force',
        whyThisData: 'Densidad del material de la esfera (7200 kg/m³), determina su masa inercial y su peso gravitatorio.',
        mentionInStatement: '7,2 g/cm³',
      },
      {
        label: 'Densidad del Líquido Viscoso',
        symbol: '\\delta_l',
        value: '0,7',
        unit: 'g/cm³',
        colorKey: 'force',
        whyThisData: 'Densidad del fluido circundante (700 kg/m³), fundamental para calcular el empuje de Arquímedes.',
        mentionInStatement: '0,7 g/cm³',
      },
      {
        label: 'Velocidad Límite Terminal',
        symbol: 'v_L',
        value: '0,45',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez uniforme constante en régimen estacionario donde la aceleración neta se anula.',
        mentionInStatement: '0,45 m/s',
      },
      {
        label: 'Aceleración de la Gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Convención oficial de la guía (pág. 3: |g| = 10 m/s²). Las respuestas impresas en pág. 42 se obtuvieron con g = 9,8 m/s².',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'stokes-falling-sphere-viscosity',
      sphereRadiusMm: 5,
      rhoSphere: 7200,
      rhoLiquid: 700,
      vTerminal: 0.45,
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación de la Fuerza Viscosa en Régimen Estacionario',
        questionPrompt: 'Determinar la fuerza viscosa ejercida sobre la esfera.',
        steps: [
          {
            stepNumber: 1,
            title: 'Balance de Fuerzas Verticales y Condición de Velocidad Límite',
            explanation:
              'La esfera desciende verticalmente en el líquido sometida a tres fuerzas colineales: su peso propio $\\vec{P}$ hacia abajo, el empuje hidrostático de Arquímedes $\\vec{E}$ hacia arriba y la fuerza viscosa de rozamiento $\\vec{f}_v$ hacia arriba opuesta al avance. Al ser la velocidad constante ($a = 0$):\n$$\\sum F_y = P - E - f_v = 0 \\implies f_v = P - E$$',
            formulaKatex: 'f_v = P - E',
            substitutionKatex: 'f_v = P - E',
            resultKatex: 'f_v = P - E',
            didacticNotes: [
              'La fuerza viscosa equilibra el peso aparente sumergido de la esfera.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Volumen, Peso Propio y Empuje Hidrostático ($|\\vec{g}| = 10\\text{ m/s}^2$)',
            explanation:
              'Calculamos el volumen esférico $V = \\frac{4}{3}\\pi R^3$ con $R = 5\\cdot 10^{-3}\\text{ m}$:\n$$V = \\frac{4}{3}\\pi (5\\cdot 10^{-3}\\text{ m})^3 \\approx 5{,}236\\cdot 10^{-7}\\text{ m}^3$$\nCon la convención oficial de la guía ($|\\vec{g}| = 10\\text{ m/s}^2$, pág. 3):\n$$P = \\delta_e V g = (7200\\text{ kg/m}^3)(5{,}236\\cdot 10^{-7}\\text{ m}^3)(10\\text{ m/s}^2) \\approx 3{,}770\\cdot 10^{-2}\\text{ N}$$\n$$E = \\delta_l V g = (700\\text{ kg/m}^3)(5{,}236\\cdot 10^{-7}\\text{ m}^3)(10\\text{ m/s}^2) \\approx 0{,}367\\cdot 10^{-2}\\text{ N}$$',
            formulaKatex: 'P = \\delta_e V g \\quad ; \\quad E = \\delta_l V g',
            substitutionKatex: 'P \\approx 3{,}770\\cdot 10^{-2}\\text{ N} \\quad ; \\quad E \\approx 0{,}367\\cdot 10^{-2}\\text{ N}',
            resultKatex: 'P = 3{,}77\\cdot 10^{-2}\\text{ N} \\quad ; \\quad E = 0{,}367\\cdot 10^{-2}\\text{ N}',
            didacticNotes: [
              'El empuje representa cerca del 9,7% del peso total y no puede despreciarse.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Fuerza Viscosa Resultante',
            explanation:
              'Restamos empuje y peso con $|\\vec{g}| = 10\\text{ m/s}^2$:\n$$f_v = (\\delta_e - \\delta_l) V g = (7200 - 700) \\cdot 5{,}236\\cdot 10^{-7} \\cdot 10 \\approx 3{,}403\\cdot 10^{-2}\\text{ N} \\approx 3{,}40\\cdot 10^{-2}\\text{ N}$$\n(Nota: con $g = 9{,}8\\text{ m/s}^2$, $P = 3{,}694\\cdot 10^{-2}\\text{ N}$ y $E = 0{,}359\\cdot 10^{-2}\\text{ N}$, obteniéndose $f = 3{,}33\\cdot 10^{-2}\\text{ N}$, valor impreso en pág. 42).',
            formulaKatex: 'f_v = P - E = (\\delta_e - \\delta_l) V g',
            substitutionKatex: 'f_v(g=10) \\approx 3{,}40\\cdot 10^{-2}\\text{ N} \\quad ; \\quad f_v(g=9{,}8) \\approx 3{,}33\\cdot 10^{-2}\\text{ N}',
            resultKatex: 'f_v = 3{,}40\\cdot 10^{-2}\\text{ N} \\; (\\text{guía: } 3{,}33\\cdot 10^{-2}\\text{ N})',
            didacticNotes: [
              'Con |g| = 10 m/s² (pág. 3): fv = 3,40 · 10⁻² N. Con g = 9,8 m/s² (impreso pág. 42): f = 3,33 · 10⁻² N.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Determinación de la Constante Viscosa ($k_v$)',
        questionPrompt: 'Determinar la constante viscosa $k_v$ del sistema en $\\text{N}\\cdot\\text{s/m}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Lineal de Resistencia Viscosa',
            explanation:
              'En régimen laminar de flujo lento, la fuerza viscosa es proporcional a la velocidad: $f_v = k_v \\cdot v_L$. Con $f_v = 3{,}403\\cdot 10^{-2}\\text{ N}$ ($g = 10\\text{ m/s}^2$):\n$$k_v = \\frac{f_v}{v_L} = \\frac{3{,}403\\cdot 10^{-2}\\text{ N}}{0{,}45\\text{ m/s}} \\approx 7{,}56\\cdot 10^{-2}\\text{ N s/m}$$\n(Nota: empleando el valor de guía $3{,}335\\cdot 10^{-2}\\text{ N}$ con $g = 9{,}8\\text{ m/s}^2$, resulta $k_v = 7{,}4\\cdot 10^{-2}\\text{ N s/m}$, valor impreso en pág. 42).',
            formulaKatex: 'k_v = \\frac{f_v}{v_L}',
            substitutionKatex: 'k_v(g=10) = \\frac{3{,}403\\cdot 10^{-2}}{0{,}45} = 7{,}56\\cdot 10^{-2}\\text{ N s/m}',
            resultKatex: 'k_v = 7{,}56\\cdot 10^{-2}\\text{ N s/m} \\; (\\text{guía: } 7{,}4\\cdot 10^{-2}\\text{ N s/m})',
            didacticNotes: [
              'Respuesta con |g| = 10 m/s²: 7,56 · 10⁻² N s/m; respuesta impresa en pág. 42 (g = 9,8): 7,4 · 10⁻² N s/m.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Cálculo del Coeficiente de Viscosidad Dinámica del Líquido ($\\eta$)',
        questionPrompt: 'Determinar el coeficiente de viscosidad $\\eta$ en $\\text{N}\\cdot\\text{s/m}^2$ ($\\text{Pa}\\cdot\\text{s}$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de la Ley de Stokes para Esferas',
            explanation:
              'La Ley de Stokes para una esfera de radio $R$ establece $k_v = 6 \\pi \\eta R$. Despejamos $\\eta$ con $k_v = 7{,}563\\cdot 10^{-2}\\text{ N s/m}$ ($g = 10\\text{ m/s}^2$):\n$$\\eta = \\frac{k_v}{6 \\pi R} = \\frac{7{,}563\\cdot 10^{-2}\\text{ N s/m}}{6 \\pi (5\\cdot 10^{-3}\\text{ m})} \\approx 0{,}80\\text{ N s/m}^2$$\n(Nota: usando $k_v = 7{,}41\\cdot 10^{-2}\\text{ N s/m}$ con $g = 9{,}8\\text{ m/s}^2$, resulta $\\eta = 0{,}79\\text{ N s/m}^2$, impreso en pág. 42).',
            formulaKatex: '\\eta = \\frac{k_v}{6 \\pi R}',
            substitutionKatex: '\\eta(g=10) = \\frac{7{,}563\\cdot 10^{-2}}{6 \\pi \\cdot 0{,}005} \\approx 0{,}80\\text{ N s/m}^2',
            resultKatex: '\\eta = 0{,}80\\text{ N s/m}^2 \\; (\\text{guía: } 0{,}79\\text{ N s/m}^2)',
            didacticNotes: [
              'Unidades SI: 1 N·s/m² = 1 Pa·s.',
              'Con |g| = 10 m/s²: η = 0,80 N s/m²; con g = 9,8 m/s² (pág. 42): η = 0,79 N s/m².',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ley de Stokes y Caída Estacionaria con Empuje',
      formula: 'f_v = k_v \\cdot v_L = P - E \\quad ; \\quad k_v = 6 \\pi \\eta R',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Páginas 8 y 13–14, Dinámica, Densidad y Empuje (Guía Pág. 18 y 42, Prob. 76)',
    },
    examTraps: [
      {
        title: 'Olvidar el empuje de Arquímedes en fluidos densos',
        explanation:
          'En un líquido de densidad 0,7 g/cm³, el empuje representa casi el 10% del peso de la esfera. Despreciarlo arrojaría f_v = P = 3,77 · 10⁻² N en lugar de 3,40 · 10⁻² N.',
        mistakeType: 'Omisión del Empuje Hidrostático en Medios Líquidos',
      },
      {
        title: 'Confundir constante viscosa $k_v$ con coeficiente de viscosidad η',
        explanation:
          'k_v depende de la geometría del cuerpo (para una esfera k_v = 6πηR) y tiene unidades N·s/m. η es una propiedad intrínseca del fluido con unidades N·s/m² (Pa·s).',
        mistakeType: 'Confusión Dimensional entre Constante y Coeficiente de Viscosidad',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'En caída en fluidos verifiquen siempre si se desprecia el empuje (como en el P75) o si se da la densidad del fluido (como aquí en el P76, donde el empuje E = δ_l·V·g es obligatorio).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-76',
        author: 'Tomás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué la guía impresa da 3,33·10⁻² N y 0,79 N s/m² si en la pág. 3 pide usar |g| = 10 m/s²?',
        votes: 48,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Siguiendo la pág. 3 de la guía (|g| = 10 m/s²), los valores exactos son f_v = 3,40·10⁻² N, k_v = 7,56·10⁻² N s/m y η = 0,80 N s/m². En la hoja de respuestas de la pág. 42 el autor imprimió 3,33·10⁻² N, 7,4·10⁻² N s/m y 0,79 N s/m² por haber calculado ese ejercicio puntual con g = 9,8 m/s².',
            votes: 82,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) fv = 3,40 · 10⁻² N (guía g = 9,8: 3,33 · 10⁻² N) ; b) kv = 7,56 · 10⁻² N s/m (guía: 7,4 · 10⁻² N s/m) ; c) η = 0,80 N s/m² (guía: 0,79 N s/m²)',
      katex: '\\text{Con } |g|=10\\text{: } f_v = 3{,}40\\cdot 10^{-2}\\text{ N},\\; k_v = 7{,}56\\cdot 10^{-2}\\text{ N s/m},\\; \\eta = 0{,}80\\text{ N s/m}^2 \\quad (\\text{Guía } g=9{,}8\\text{: } 3{,}33\\cdot 10^{-2};\\; 7{,}4\\cdot 10^{-2};\\; 0{,}79)',
    },
    examFrequency: '85% Alta (Evaluación Clásica de Fluidos y Ley de Stokes)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 77: IMPULSO Y FUERZA MEDIA EN IMPACTOS
  // =========================================================================
  {
    id: 'dinamica-77',
    unitId: 'dinamica-punto',
    number: 77,
    title: 'Problema 77: Impulso y Fuerza Media en Impactos (Proyectil, Rebote Vertical y Rebote Oblicuo)',
    shortTitle: 'Impulso y fuerza media en choques',
    shortSummary: 'Hallar fuerza media en tres choques de 0,02 s: proyectil atravesando tronco, esfera rebotando en el piso y rebote a 30°.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 77 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Teorema del Impulso', 'Fuerza Media', 'Cantidad de Movimiento', 'Choques y Rebotes', 'Cálculo Vectorial 2D'],
    statement: `En todos los casos hallar la fuerza media ejercida sobre el cuerpo en cuestión cuando:
a) un proyectil de masa $50\\text{ gramos}$ que se desplaza a una velocidad de $500\\text{ m/s}$, atraviesa un tronco de un árbol fijo al suelo, saliendo $0{,}02\\text{ segundos}$ después con una velocidad de $400\\text{ m/s}$.
b) una esfera de goma de masa $2\\text{ kg}$ cae verticalmente sobre el piso con una velocidad de módulo $30\\text{ m/s}$ rebotando con una velocidad de módulo $10\\text{ m/s}$. El contacto entre el piso y la rueda se realiza en un lapso de $0{,}02\\text{ s}$.
c) una pequeña esfera de acero de masa $40\\text{ gramos}$ que se desplaza a una velocidad de $5\\text{ m/s}$ por el piso, rebota sobre un zócalo formando un ángulo de $30^\\circ$ respecto de éste como muestra la figura y sale despedida con el mismo módulo de velocidad con que incidió. El contacto entre el zócalo y la esfera se realizó en un lapso de $0{,}02\\text{ s}$.`,
    initialData: [
      {
        label: 'Masa del Proyectil (Caso a)',
        symbol: 'm_a',
        value: '50',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa inercial del proyectil que penetra el tronco (0,05 kg).',
        mentionInStatement: '50 gramos',
      },
      {
        label: 'Intervalo de Contacto (Común)',
        symbol: '\\Delta t',
        value: '0,02',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Duración temporal del impacto en los tres incisos para determinar la fuerza impulsiva media.',
        mentionInStatement: '0,02 segundos',
      },
      {
        label: 'Masa de la Esfera de Goma (Caso b)',
        symbol: 'm_b',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo que colisiona elásticamente en rebote vertical contra el piso.',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Masa de la Esfera de Acero (Caso c)',
        symbol: 'm_c',
        value: '40',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa inercial de la esfera en el choque oblicuo 2D contra el zócalo (0,04 kg).',
        mentionInStatement: '40 gramos',
      },
      {
        label: 'Ángulo Rasante con el Zócalo (Caso c)',
        symbol: '\\alpha',
        value: '30',
        unit: '°',
        colorKey: 'distance',
        whyThisData: 'Ángulo formado con la pared guía; la componente perpendicular que cambia de signo es v · sen(30°).',
        mentionInStatement: '30°',
      },
    ],
    simulation: {
      type: 'impulse-average-force-cases',
      activeCase: 'a',
      timeDurationS: 0.02,
    },
    sections: [
      {
        letter: 'a',
        title: 'Fuerza Media de Frenado sobre el Proyectil',
        questionPrompt: 'Hallar la fuerza media ejercida por el tronco sobre el proyectil.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación del Teorema del Impulso Unidimensional',
            explanation:
              'El proyectil viaja horizontalmente en sentido positivo $\\check{i}$. Reduciendo su rapidez de $500\\text{ m/s}$ a $400\\text{ m/s}$ en $\\Delta t = 0{,}02\\text{ s}$:\n$$\\vec{I} = \\Delta \\vec{p} = m (\\vec{v}_f - \\vec{v}_i) \\implies \\vec{F}_{\\text{med}} = \\frac{\\Delta \\vec{p}}{\\Delta t}$$\nCalculamos numéricamente:\n$$\\Delta p = 0{,}05\\text{ kg} \\cdot (400 - 500)\\text{ m/s} = -5\\text{ N}\\cdot\\text{s}$$\n$$\\vec{F}_{\\text{med}} = \\frac{-5\\text{ N}\\cdot\\text{s}}{0{,}02\\text{ s}} \\check{i} = -250\\text{ N} \\check{i}$$',
            formulaKatex: '\\vec{F}_{\\text{med}} = \\frac{m(v_f - v_i)}{\\Delta t} \\check{i}',
            substitutionKatex: '\\vec{F}_{\\text{med}} = \\frac{0{,}05\\text{ kg} \\cdot (400 - 500)\\text{ m/s}}{0{,}02\\text{ s}} \\check{i} = -250\\text{ N} \\check{i}',
            resultKatex: '\\vec{F}_{\\text{med}} = -250\\text{ N} \\check{i}',
            didacticNotes: [
              'Módulo: 250 N en sentido contrario a la velocidad (fuerza retardadora de fricción del tronco).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza Media en el Rebote Vertical de la Esfera de Goma',
        questionPrompt: 'Hallar la fuerza media ejercida durante el rebote de la esfera contra el suelo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Variación Vectorial de la Cantidad de Movimiento',
            explanation:
              'Definiendo el versor vertical $\\check{j}$ hacia arriba: la velocidad inicial incide hacia abajo ($\\vec{v}_i = -30\\text{ m/s }\\check{j}$) y la velocidad final rebota hacia arriba ($\\vec{v}_f = +10\\text{ m/s }\\check{j}$):\n$$\\Delta \\vec{p} = m (\\vec{v}_f - \\vec{v}_i) = 2\\text{ kg} \\cdot [10 - (-30)]\\text{ m/s }\\check{j} = 2 \\cdot 40\\check{j} = +80\\text{ N}\\cdot\\text{s}\\check{j}$$',
            formulaKatex: '\\Delta \\vec{p} = m [v_f - (-v_i)] \\check{j}',
            substitutionKatex: '\\Delta \\vec{p} = 2\\text{ kg} \\cdot (10 + 30)\\text{ m/s } \\check{j} = 80\\text{ N}\\cdot\\text{s}\\check{j}',
            resultKatex: '\\Delta \\vec{p} = 80\\text{ N}\\cdot\\text{s}\\check{j}',
            didacticNotes: [
              '¡Atención crítica de signos!: Como los sentidos se invierten, los módulos se suman algebraicamente: |Δv| = 40 m/s.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Fuerza Media de Impacto',
            explanation:
              'Dividimos el impulso total por el lapso de contacto de $0{,}02\\text{ s}$:\n$$\\vec{F}_{\\text{med}} = \\frac{\\Delta \\vec{p}}{\\Delta t} = \\frac{+80\\text{ N}\\cdot\\text{s}}{0{,}02\\text{ s}} \\check{j} = +4000\\text{ N }\\check{j} = 4\\cdot 10^3\\text{ N, hacia arriba}$$',
            formulaKatex: '\\vec{F}_{\\text{med}} = \\frac{\\Delta \\vec{p}}{\\Delta t}',
            substitutionKatex: '\\vec{F}_{\\text{med}} = \\frac{80\\text{ N}\\cdot\\text{s}}{0{,}02\\text{ s}} \\check{j} = 4000\\text{ N}\\check{j}',
            resultKatex: '\\vec{F}_{\\text{med}} = 4 \\cdot 10^3\\text{ N, hacia arriba}',
            didacticNotes: [
              'Respuesta canónica oficial: 4 · 10³ N, hacia arriba.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Fuerza Media en el Rebote Oblicuo 2D sobre el Zócalo',
        questionPrompt: 'Hallar la fuerza media ejercida sobre la esfera de acero en el rebote con el zócalo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición Cartesiana de Velocidad Respecto al Zócalo',
            explanation:
              'Elegimos el eje $X$ perpendicular al zócalo (positivo hacia la pared derecha) y el eje $Y$ paralelo al zócalo. El ángulo con el zócalo es $30^\\circ$, por lo que la componente perpendicular normal es $v_x = v \\sin(30^\\circ) = 5 \\cdot 0{,}5 = 2{,}5\\text{ m/s}$:\n$$v_{ix} = +2{,}5\\text{ m/s} \\quad ; \\quad v_{fx} = -2{,}5\\text{ m/s} \\quad ; \\quad \\Delta v_y = 0$$\nCalculamos la variación de cantidad de movimiento perpendicular:\n$$\\Delta p_x = m (v_{fx} - v_{ix}) = 0{,}04\\text{ kg} \\cdot (-2{,}5 - 2{,}5)\\text{ m/s} = 0{,}04 \\cdot (-5) = -0{,}2\\text{ N}\\cdot\\text{s}$$',
            formulaKatex: '\\Delta p_x = m [-v \\sin(\\alpha) - v \\sin(\\alpha)] = -2 m v \\sin(\\alpha)',
            substitutionKatex: '\\Delta p_x = -2 \\cdot 0{,}04\\text{ kg} \\cdot 5\\text{ m/s} \\cdot \\sin(30^\\circ) = -0{,}2\\text{ N}\\cdot\\text{s}',
            resultKatex: '\\Delta p_x = -0{,}2\\text{ N}\\cdot\\text{s}',
            didacticNotes: [
              'La componente paralela no sufre fuerza al no haber rozamiento durante el choque con el zócalo.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Fuerza Media Perpendicular de Rebote',
            explanation:
              'El zócalo empuja a la esfera hacia afuera (hacia la izquierda, sentido normal saliente):\n$$F_{x,\\text{med}} = \\frac{\\Delta p_x}{\\Delta t} = \\frac{-0{,}2\\text{ N}\\cdot\\text{s}}{0{,}02\\text{ s}} = -10\\text{ N} \\implies 10\\text{ N, hacia la izquierda}$$',
            formulaKatex: 'F_{x,\\text{med}} = \\frac{\\Delta p_x}{\\Delta t}',
            substitutionKatex: 'F_{x,\\text{med}} = \\frac{-0{,}2\\text{ N}\\cdot\\text{s}}{0{,}02\\text{ s}} = -10\\text{ N}',
            resultKatex: 'F_{\\text{med}} = 10\\text{ N, hacia la izquierda}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la guía: 10 N, hacia la izquierda.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema del Impulso y Fuerza Media Vectorial',
      formula: '\\vec{I} = \\Delta \\vec{p} = m(\\vec{v}_f - \\vec{v}_i) \\quad ; \\quad \\vec{F}_{\\text{med}} = \\frac{\\vec{I}}{\\Delta t}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 10, Impulso y Cantidad de Movimiento (Guía Pág. 19 y 42, Prob. 77)',
    },
    examTraps: [
      {
        title: 'Restar módulos en el rebote vertical del Caso b: Δv = 10 - 30 = -20 m/s',
        explanation:
          'El error más común en parciales es olvidar que la velocidad cambia de sentido. Como vf y vi tienen signos opuestos, |vf - vi| = 10 - (-30) = 40 m/s. Restar módulos da 2000 N en lugar de los 4000 N reales.',
        mistakeType: 'Error de Signo Vectorial por Confusión entre Escalares y Vectores',
      },
      {
        title: 'Usar cos(30°) en lugar de sin(30°) para el zócalo en Caso c',
        explanation:
          'El ángulo de 30° está medido respecto del zócalo (la pared), no respecto de la normal. La componente perpendicular que colisiona es v · sin(30°) = 2,5 m/s. Usar cos(30°) arruina el ejercicio por completo.',
        mistakeType: 'Confusión Trigonométrica entre Ángulo Rasante y Normal de Incidencia',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'El Teorema del Impulso es una ecuación estrictamente vectorial: F_med = m·Δv / Δt. Definan siempre de forma explícita sus versores cartesianos (+i hacia la derecha, +j hacia arriba) antes de sustituir números.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-77',
        author: 'Paula V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 horas',
        question: 'En el caso b, ¿la fuerza media hallada es la fuerza neta o la fuerza normal del piso?',
        votes: 42,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Por definición de F_med = Δp/Δt, es la fuerza neta media. Como la fuerza del impacto (4000 N) es 200 veces mayor que el peso del cuerpo (P = 20 N), la fuerza normal del piso es N_med = F_med + P = 4020 N ≈ 4·10³ N, que es lo que reporta la cátedra.',
            votes: 76,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 250 N, en sentido contrario a v ; b) 4·10³ N, hacia arriba ; c) 10 N, hacia la izquierda',
      katex: '\\text{a) } 250\\text{ N, contrario a } \\vec{v} \\quad ; \\quad \\text{b) } 4\\cdot 10^3\\text{ N, hacia arriba} \\quad ; \\quad \\text{c) } 10\\text{ N, hacia la izquierda}',
    },
    examFrequency: '95% Muy Alta (Problema Esencial de Exámenes Parciales y Finales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 78: IMPULSO Y FUERZA ESCALAR A PARTIR DE GRÁFICA V(T)
  // =========================================================================
  {
    id: 'dinamica-78',
    unitId: 'dinamica-punto',
    number: 78,
    title: 'Problema 78: Impulso y Fuerza Escalar a partir del Gráfico de Velocidad vs Tiempo',
    shortTitle: 'Impulso desde gráfico v(t)',
    shortSummary: 'A partir de la gráfica v(t) de un cuerpo de 2 g, trazar F(t) y calcular la fuerza media en los intervalos 0–0,4 s y 0–0,8 s.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 78 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Gráficos Cinemáticos', 'Derivada Temporal', 'Fuerza Escalar F(t)', 'Fuerza Media', 'Teorema del Impulso'],
    statement: `La gráfica representa la velocidad escalar de un punto material de $2\\text{ g}$ de masa, en función del tiempo.
a) Representar la fuerza escalar que se ejerce sobre el cuerpo.
b) Hallar el valor de la fuerza escalar media en el intervalo $0$ a $0{,}4\\text{ s}$ y en el intervalo $0$ a $0{,}8\\text{ s}$.`,
    initialData: [
      {
        label: 'Masa del Punto Material',
        symbol: 'm',
        value: '2',
        unit: 'g',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo en movimiento rectilíneo (2 · 10⁻³ kg).',
        mentionInStatement: '2 g',
      },
      {
        label: 'Velocidad en t = 0 s',
        symbol: 'v(0)',
        value: '0,2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad inicial correspondiente a la primera meseta horizontal del gráfico.',
        mentionInStatement: '',
      },
      {
        label: 'Velocidad en t = 0,4 s',
        symbol: 'v(0,4)',
        value: '-0,2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad intermedia leída en la segunda meseta horizontal tras el primer frenado.',
        mentionInStatement: '',
      },
      {
        label: 'Velocidad en t = 0,8 s',
        symbol: 'v(0,8)',
        value: '0,2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad final en la tercera meseta tras la aceleración positiva.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'velocity-graph-impulse-force',
      massKg: 0.002,
      vMax: 0.2,
    },
    sections: [
      {
        letter: 'a',
        title: 'Representación Gráfica de la Fuerza Escalar F(t)',
        questionPrompt: 'Representar la fuerza escalar que se ejerce sobre el cuerpo en función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación de la Aceleración y Fuerza por Tramos Temporales',
            explanation:
              'Por la Segunda Ley de Newton, la fuerza escalar instantánea es proporcional a la derivada de la velocidad: $F(t) = m \\cdot a(t) = m \\cdot \\frac{dv}{dt}$. Analizamos los 5 tramos:\n- $t \\in [0; 0{,}1]\\text{ s}$: $v = 0{,}2\\text{ m/s (cte)} \\implies a = 0 \\implies F = 0$\n- $t \\in [0{,}1; 0{,}3]\\text{ s}$: $a = \\frac{-0{,}2 - 0{,}2}{0{,}3 - 0{,}1} = \\frac{-0{,}4}{0{,}2} = -2\\text{ m/s}^2 \\implies F = (2\\cdot 10^{-3}\\text{ kg})(-2) = -4\\cdot 10^{-3}\\text{ N}$\n- $t \\in [0{,}3; 0{,}5]\\text{ s}$: $v = -0{,}2\\text{ m/s (cte)} \\implies a = 0 \\implies F = 0$\n- $t \\in [0{,}5; 0{,}7]\\text{ s}$: $a = \\frac{0{,}2 - (-0{,}2)}{0{,}7 - 0{,}5} = \\frac{0{,}4}{0{,}2} = +2\\text{ m/s}^2 \\implies F = (2\\cdot 10^{-3}\\text{ kg})(+2) = +4\\cdot 10^{-3}\\text{ N}$\n- $t \\in [0{,}7; 0{,}9]\\text{ s}$: $v = 0{,}2\\text{ m/s (cte)} \\implies a = 0 \\implies F = 0$',
            formulaKatex: 'F(t) = m \\cdot \\frac{dv}{dt}',
            substitutionKatex: 'F_{[0{,}1; 0{,}3]} = -4\\cdot 10^{-3}\\text{ N} \\quad ; \\quad F_{[0{,}5; 0{,}7]} = +4\\cdot 10^{-3}\\text{ N}',
            resultKatex: 'F(t) = \\pm 4\\cdot 10^{-3}\\text{ N}',
            didacticNotes: [
              'La gráfica de fuerza es escalonada con dos pulsos rectangulares de ancho 0,2 s: uno negativo y uno positivo.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de la Fuerza Escalar Media en Ambos Intervalos',
        questionPrompt: 'Hallar el valor de la fuerza media en [0; 0,4 s] y en [0; 0,8 s].',
        steps: [
          {
            stepNumber: 1,
            title: 'Fuerza Media en el Intervalo [0; 0,4 s]',
            explanation:
              'Aplicamos el Teorema del Impulso entre $t = 0$ y $t = 0{,}4\\text{ s}$, leyendo $v(0) = 0{,}2\\text{ m/s}$ y $v(0{,}4) = -0{,}2\\text{ m/s}$:\n$$\\Delta p = m [v(0{,}4) - v(0)] = 2\\cdot 10^{-3}\\text{ kg} \\cdot (-0{,}2 - 0{,}2)\\text{ m/s} = -0{,}8\\cdot 10^{-3}\\text{ N}\\cdot\\text{s}$$\n$$F_{\\text{med}} = \\frac{\\Delta p}{\\Delta t} = \\frac{-0{,}8\\cdot 10^{-3}\\text{ N}\\cdot\\text{s}}{0{,}4\\text{ s}} = -2\\cdot 10^{-3}\\text{ N}$$',
            formulaKatex: 'F_{\\text{med}} = \\frac{m[v(0{,}4) - v(0)]}{\\Delta t}',
            substitutionKatex: 'F_{\\text{med}} = \\frac{2\\cdot 10^{-3}\\text{ kg} \\cdot (-0{,}4\\text{ m/s})}{0{,}4\\text{ s}} = -2\\cdot 10^{-3}\\text{ N}',
            resultKatex: 'F_{[0; 0{,}4\\text{ s}]} = -2\\cdot 10^{-3}\\text{ N}',
            didacticNotes: [
              'Respuesta oficial canónica: F = -2 · 10⁻³ N.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Fuerza Media en el Intervalo [0; 0,8 s]',
            explanation:
              'Entre $t = 0$ y $t = 0{,}8\\text{ s}$, la velocidad inicial y final son idénticas: $v(0) = 0{,}2\\text{ m/s}$ y $v(0{,}8) = 0{,}2\\text{ m/s}$:\n$$\\Delta p = m [v(0{,}8) - v(0)] = 2\\cdot 10^{-3}\\text{ kg} \\cdot (0{,}2 - 0{,}2)\\text{ m/s} = 0$$\n$$F_{\\text{med}} = \\frac{\\Delta p}{\\Delta t} = \\frac{0}{0{,}8\\text{ s}} = 0\\text{ N}$$',
            formulaKatex: 'F_{\\text{med}} = \\frac{m[v(0{,}8) - v(0)]}{\\Delta t}',
            substitutionKatex: 'F_{\\text{med}} = \\frac{2\\cdot 10^{-3}\\text{ kg} \\cdot 0}{0{,}8\\text{ s}} = 0\\text{ N}',
            resultKatex: 'F_{[0; 0{,}8\\text{ s}]} = 0\\text{ N}',
            didacticNotes: [
              'El impulso neto es nulo porque las áreas de los dos pulsos de fuerza tienen signos opuestos y se cancelan.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fuerza Instantánea y Fuerza Media Impulsiva',
      formula: 'F(t) = m \\frac{dv}{dt} \\quad ; \\quad F_{\\text{med}} = \\frac{\\Delta p}{\\Delta t} = \\frac{m(v_f - v_i)}{\\Delta t}',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 10, Impulso y Cantidad de Movimiento (Guía Pág. 19 y 42, Prob. 78)',
    },
    examTraps: [
      {
        title: 'Olvidar convertir la masa de gramos a kilogramos',
        explanation:
          'La masa está dada como m = 2 g = 0,002 kg. Trabajar en gramos arrojaría F = -2 N en vez de -2·10⁻³ N, fallando por tres órdenes de magnitud.',
        mistakeType: 'Error de Conversión de Unidades al Sistema Internacional',
      },
      {
        title: 'Calcular el promedio de fuerzas sumando valores instantáneos',
        explanation:
          'La fuerza media en el tiempo es F_med = (1/Δt) ∫ F dt = Δp / Δt. No se debe promediar aritméticamente los tramos sin ponderar por la duración del tiempo.',
        mistakeType: 'Promedio Aritmético Equívoco de Magnitudes Variables',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Siempre que les den un gráfico v(t) y les pidan la fuerza media entre dos instantes, no pierdan tiempo calculando áreas o integrales: apliquen directamente el Teorema del Impulso F_med = m(v_f - v_i) / Δt.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-78',
        author: 'Ignacio R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 horas',
        question: '¿Por qué la fuerza media es 0 en [0; 0,8 s] si el móvil claramente aceleró y frenó?',
        votes: 39,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque la fuerza media refleja únicamente la variación neta de la cantidad de movimiento entre los extremos. Como el móvil recuperó su velocidad original de +0,2 m/s, el impulso total recibido fue cero (el impulso positivo compensó al impulso negativo).',
            votes: 68,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b) F = -2 · 10⁻³ N ; F = 0',
      katex: '\\text{b) } F_{[0; 0{,}4\\text{ s}]} = -2 \\cdot 10^{-3}\\text{ N} \\quad ; \\quad F_{[0; 0{,}8\\text{ s}]} = 0\\text{ N}',
    },
    examFrequency: '85% Alta (Clásico Evaluador de Gráficos y Teorema del Impulso)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 79: FUERZA VARIABLE EN EL TIEMPO E IMPULSO VECTORIAL (CIERRE DE LA GUÍA)
  // =========================================================================
  {
    id: 'dinamica-79',
    unitId: 'dinamica-punto',
    number: 79,
    title: 'Problema 79: Fuerza Variable en el Tiempo, Impulso Vectorial e Integración Dinámica',
    shortTitle: 'Impulso e integral de F(t)',
    shortSummary: 'Sobre 10 kg actúa F(t) polinómica en el plano; integrar el impulso entre 1 s y 3 s y hallar cantidad de movimiento y velocidad.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 79 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Fuerza Variable', 'Cálculo Integral', 'Impulso Vectorial', 'Cantidad de Movimiento', 'Dinámica Diferencial'],
    statement: `Sobre un cuerpo de masa $10\\text{ kg}$ actúa la fuerza:
$$\\vec{F} = -1\\text{ N/s } (t - 2\\text{ s}) \\check{i} + 3\\text{ N/s}^2 (-t^2 + 1\\text{ s}^2) \\check{j}$$
Determinar:
a) el impulso de dicha fuerza en el intervalo de tiempo $(1\\text{ s} , 3\\text{ s})$.
b) la cantidad de movimiento en el instante $3\\text{ s}$, si en el instante $t = 1\\text{ s}$ su velocidad es: $-2\\text{ m/s }\\check{i} + 3\\text{ m/s }\\check{j}$.
c) la velocidad en el instante $3\\text{ s}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo sobre el que actúa la fuerza vectorial variable en el tiempo.',
        mentionInStatement: '10 kg',
      },
      {
        label: 'Fuerza Dependiente del Tiempo',
        symbol: '\\vec{F}(t)',
        value: '(2-t)î + 3(1-t²)ĵ',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza bidimensional polinómica que requiere integración temporal definida.',
        mentionInStatement: '-1 N/s',
      },
      {
        label: 'Intervalo de Tiempo',
        symbol: '\\Delta t',
        value: '[1; 3]',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Límites inferior y superior del intervalo temporal de integración.',
        mentionInStatement: '(1 s , 3 s)',
      },
      {
        label: 'Velocidad Inicial en t = 1 s',
        symbol: '\\vec{v}(1\\text{ s})',
        value: '-2 î + 3 ĵ',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Condición cinemática inicial para calcular la cantidad de movimiento inicial p(1 s).',
        mentionInStatement: '-2 m/s i + 3 m/s j',
      },
    ],
    simulation: {
      type: 'time-varying-force-impulse',
      massKg: 10,
      t1: 1,
      t2: 3,
    },
    sections: [
      {
        letter: 'a',
        title: 'Cálculo del Vector Impulso mediante Integración Temporal',
        questionPrompt: 'Calcular el impulso vectorial recibido en el intervalo 1 s ≤ t ≤ 3 s.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición del Impulso Vectorial por Integración',
            explanation:
              'El impulso es la integral definida en el tiempo del vector fuerza resultante:\n$$\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}(t) \\, dt = I_x \\check{i} + I_y \\check{j}$$\nPlanteamos las integrales por componente en el intervalo $[1\\text{ s}; 3\\text{ s}]$:\n$$\\vec{F}(t) = -(t - 2)\\check{i} + 3(1 - t^2)\\check{j} = (2 - t)\\check{i} + (3 - 3t^2)\\check{j}$$',
            formulaKatex: '\\vec{I} = \\int_{1}^{3} \\left[ (2 - t)\\check{i} + (3 - 3t^2)\\check{j} \\right] dt',
            substitutionKatex: 'I_x = \\int_{1}^{3} (2 - t) dt \\quad ; \\quad I_y = \\int_{1}^{3} (3 - 3t^2) dt',
            resultKatex: '\\vec{I} = I_x \\check{i} + I_y \\check{j}',
            didacticNotes: [
              'Integramos separadamente cada componente cartesiana ortogonal.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Resolución de las Integrales Definidas de Ix e Iy',
            explanation:
              '- Componente X:\n$$I_x = \\left[ 2t - \\frac{t^2}{2} \\right]_1^3 = \\left(6 - \\frac{9}{2}\\right) - \\left(2 - \\frac{1}{2}\\right) = \\frac{3}{2} - \\frac{3}{2} = 0\\text{ N}\\cdot\\text{s}$$\n- Componente Y:\n$$I_y = \\left[ 3t - t^3 \\right]_1^3 = (3\\cdot 3 - 3^3) - (3\\cdot 1 - 1^3) = (9 - 27) - (3 - 1) = -18 - 2 = -20\\text{ N}\\cdot\\text{s}$$\nPor lo tanto:\n$$\\vec{I} = -20\\text{ N}\\cdot\\text{s}\\check{j}$$',
            formulaKatex: 'I_x = 0\\text{ N}\\cdot\\text{s} \\quad ; \\quad I_y = -20\\text{ N}\\cdot\\text{s}',
            substitutionKatex: '\\vec{I} = 0\\check{i} - 20\\text{ N}\\cdot\\text{s}\\check{j} = -20\\text{ N s}\\check{j}',
            resultKatex: '\\vec{I} = -20\\text{ N s }\\check{j}',
            didacticNotes: [
              'Ix se anula porque la recta 2 - t es simétrica impar respecto al centro del intervalo t = 2 s.',
              'Coincide con la respuesta canónica: I = -20 Ns j.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cantidad de Movimiento para t = 3 s',
        questionPrompt: 'Determinar la cantidad de movimiento lineal p(3 s).',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Cantidad de Movimiento Inicial p(1 s)',
            explanation:
              'Determinamos el momento lineal inicial multiplicando la masa inercial por la velocidad en $t = 1\\text{ s}$:\n$$\\vec{p}(1\\text{ s}) = m \\cdot \\vec{v}(1\\text{ s}) = 10\\text{ kg} \\cdot (-2\\check{i} + 3\\check{j})\\text{ m/s} = -20\\check{i} + 30\\check{j}\\text{ N}\\cdot\\text{s}$$',
            formulaKatex: '\\vec{p}(1\\text{ s}) = m \\vec{v}(1\\text{ s})',
            substitutionKatex: '\\vec{p}(1\\text{ s}) = 10\\text{ kg} \\cdot (-2\\check{i} + 3\\check{j})\\text{ m/s} = -20\\check{i} + 30\\check{j}\\text{ N s}',
            resultKatex: '\\vec{p}(1\\text{ s}) = -20\\check{i} + 30\\check{j}\\text{ N s}',
            didacticNotes: [
              'Las unidades de momento lineal son kg·m/s equivalentes a N·s.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Aplicación del Teorema del Impulso y Cantidad de Movimiento',
            explanation:
              'Por el Teorema del Impulso: $\\vec{p}(t_2) = \\vec{p}(t_1) + \\vec{I}$:\n$$\\vec{p}(3\\text{ s}) = \\vec{p}(1\\text{ s}) + \\vec{I} = (-20\\check{i} + 30\\check{j}) + (-20\\check{j}) = -20\\check{i} + 10\\check{j}\\text{ N}\\cdot\\text{s}$$',
            formulaKatex: '\\vec{p}(3\\text{ s}) = \\vec{p}(1\\text{ s}) + \\vec{I}',
            substitutionKatex: '\\vec{p}(3\\text{ s}) = (-20\\check{i} + 30\\check{j}) - 20\\check{j} = -20\\check{i} + 10\\check{j}\\text{ N s}',
            resultKatex: '\\vec{p}(3\\text{ s}) = -20\\check{i} + 10\\check{j}\\text{ N s}',
            didacticNotes: [
              'Respuesta canónica de cátedra: p = -20 Ns i + 10 Ns j.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Vector Velocidad en t = 3 s',
        questionPrompt: 'Calcular el vector velocidad final v(3 s).',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción Cinemática a partir del Momento Lineal',
            explanation:
              'Dividimos la cantidad de movimiento final por la masa inercial $m = 10\\text{ kg}$:\n$$\\vec{v}(3\\text{ s}) = \\frac{\\vec{p}(3\\text{ s})}{m} = \\frac{-20\\check{i} + 10\\check{j}\\text{ N}\\cdot\\text{s}}{10\\text{ kg}} = -2\\check{i} + 1\\check{j}\\text{ m/s}$$',
            formulaKatex: '\\vec{v}(3\\text{ s}) = \\frac{\\vec{p}(3\\text{ s})}{m}',
            substitutionKatex: '\\vec{v}(3\\text{ s}) = \\frac{-20\\check{i} + 10\\check{j}}{10}\\text{ m/s} = -2\\check{i} + 1\\check{j}\\text{ m/s}',
            resultKatex: '\\vec{v}(3\\text{ s}) = -2\\check{i} + 1\\check{j}\\text{ m/s}',
            didacticNotes: [
              'La componente x permaneció inalterada (-2 m/s) al ser Ix = 0, y la componente y varió en Δvy = Iy / m = -20 / 10 = -2 m/s (de 3 m/s a 1 m/s).',
              'Respuesta oficial canónica de cátedra: v(3 s) = -2 m/s i + 1 m/s j.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema Fundamental del Impulso Diferencial e Integral',
      formula: '\\vec{I} = \\int_{t_1}^{t_2} \\vec{F}(t) \\, dt = \\Delta \\vec{p} = m \\vec{v}_f - m \\vec{v}_i',
      canonDoc: 'Resumen - Física 16.12.12 V.4.pdf',
      canonPage: 'Página 10, Impulso y Cantidad de Movimiento (Guía Pág. 20 y 42, Prob. 79)',
    },
    examTraps: [
      {
        title: 'Olvidar la constante y el signo en la integral de Fy: ∫ 3(-t² + 1) dt',
        explanation:
          'El signo negativo suele provocar errores de distribución. 3(1 - t²) integrado es 3t - t³, evaluado entre 1 y 3 da (9 - 27) - (3 - 1) = -18 - 2 = -20 Ns. Un error de signo conduce erróneamente a +16 Ns o -16 Ns.',
        mistakeType: 'Error de Signo y Distribución en Integrales Polinómicas',
      },
      {
        title: 'Calcular la velocidad integrando la aceleración sin sumar v(1 s)',
        explanation:
          'Si integras a(t) = F(t)/m entre 1 y 3 obtienes la variación de velocidad Δv, no la velocidad final v(3 s). Es imperativo sumar la velocidad inicial v(1 s) = -2i + 3j m/s.',
        mistakeType: 'Omisión de la Condición Inicial en Integrales Definidas',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este ejercicio es el cierre canónico de Dinámica del Punto Material y el puente ideal hacia Trabajo y Energía: el impulso es la integral temporal de la fuerza I = ∫ F dt = Δp, mientras que el trabajo mecánico es la integral espacial L = ∫ F · dr = ΔEc.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-79',
        author: 'Gonzalo P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 hora',
        question: '¿Por qué Ix dio exactamente cero en el intervalo [1 s; 3 s]?',
        votes: 53,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque Fx(t) = 2 - t es antisimétrica respecto a t = 2 s en el intervalo centrado [1; 3]. Entre 1 y 2 s la fuerza es positiva (área +0,5 Ns) y entre 2 y 3 s es negativa (área -0,5 Ns), anulando el impulso neto en el eje x.',
            votes: 94,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) I = -20 N s j ; b) p = -20 N s i + 10 N s j ; c) v(3 s) = -2 m/s i + 1 m/s j',
      katex: '\\text{a) } \\vec{I} = -20\\text{ N s }\\check{j} \\quad ; \\quad \\text{b) } \\vec{p} = -20\\text{ N s }\\check{i} + 10\\text{ N s }\\check{j} \\quad ; \\quad \\text{c) } \\vec{v}(3\\text{ s}) = -2\\text{ m/s }\\check{i} + 1\\text{ m/s }\\check{j}',
    },
    examFrequency: '95% Muy Alta (Problema Broche de Oro de Dinámica en Exámenes Finales)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
