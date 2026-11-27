import { Exercise } from '@/types/exercise';

export const CINEMATICA_EXERCISES: Exercise[] = [
  {
    id: 'cinematica-01',
    unitId: 'cinematica',
    number: 1,
    title: 'Cinemática Vectorial: Velocidad, Aceleración y Ecuación de la Trayectoria',
    shortTitle: 'Cinemática vectorial y parábola',
    shortSummary: 'Dada la posición vectorial r(t) = (2t² i - 2t j) m, hallar las expresiones de velocidad, aceleración y trayectoria en el plano.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Cinemática)',
    difficulty: 'Básico',
    tags: ['Cálculo Vectorial', 'Derivación Temporal', 'Ecuación de Trayectoria', 'Parábola'],
    statement: `El vector posición de una partícula como función del tiempo está dado, en coordenadas cartesianas, por la expresión:
$$\\vec{r}(t) = 2 t^2 \\check{i} - 2 t \\check{j}$$
donde $t$ está en segundos y $x, y, z$ en metros. Hallar:
a) la expresión de la velocidad $\\vec{v}(t)$;
b) la expresión de la aceleración $\\vec{a}(t)$;
c) la ecuación de la trayectoria en el plano $x, y$.`,
    strategy: {
      phenomenon: 'Cinemática vectorial diferencial: la velocidad y la aceleración instantáneas se obtienen derivando $\\vec{r}(t)$ componente a componente; la trayectoria $x(y)$ surge al eliminar el parámetro $t$.',
      referenceSystem: 'Plano cartesiano $(x, y)$ con versores $(\\check{i}, \\check{j})$ y parámetro temporal $t \\ge 0$ (rama $y \\le 0$).',
      roadmap: 'Derivar $\\vec{r}(t)$ para hallar $\\vec{v}(t)$ → volver a derivar para $\\vec{a}(t)$ → despejar $t = -y/2$ y sustituir en $x(t)$.',
    },
    initialData: [
      {
        label: 'Vector posición r(t)',
        symbol: '\\vec{r}(t)',
        value: '2t^2 \\check{i} - 2t \\check{j}',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la ley horaria vectorial de la posición (r(t)). Describe completamente la ubicación espacial (x(t), y(t)) de la partícula para cualquier instante temporal t ≥ 0.',
        mentionInStatement: '\\vec{r}(t) = 2 t^2 \\check{i} - 2 t \\check{j}'
      },
      {
        label: 'Componente x(t)',
        symbol: 'x(t)',
        value: '2t^2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la coordenada horizontal del móvil. Al depender cuadráticamente de t (t²), evidencia un movimiento uniformemente acelerado en el eje X con aceleración ax = 4 m/s².',
        mentionInStatement: '2 t^2 \\check{i}'
      },
      {
        label: 'Componente y(t)',
        symbol: 'y(t)',
        value: '-2t',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la coordenada vertical del móvil. Al depender linealmente de t, representa un movimiento rectilíneo uniforme (MRU) hacia los valores negativos del eje Y con rapidez vy = -2 m/s.',
        mentionInStatement: '- 2 t \\check{j}'
      }
    ],
    simulation: {
      type: 'parametric-curve',
      tMax: 3.0,
    },
    glossary: [
      {
        symbol: '\\vec{r}(t)',
        name: 'Vector posición instantáneo',
        value: '2t² î - 2t ĵ m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Vector trazado desde el origen de coordenadas (0,0) hasta la partícula en el instante t.'
      },
      {
        symbol: 'x(t)',
        name: 'Coordenada espacial horizontal',
        value: '2·t² m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Evolución sobre el versor î. Crece parabólicamente con el tiempo.'
      },
      {
        symbol: 'y(t)',
        name: 'Coordenada espacial vertical',
        value: '-2·t m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Evolución sobre el versor ĵ. Decrece linealmente a razón de 2 metros por segundo.'
      },
      {
        symbol: '\\vec{v}(t)',
        name: 'Vector velocidad instantánea',
        value: '4t î - 2 ĵ m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Derivada temporal de la posición: dr/dt. Es tangente a la curva de trayectoria en cada punto.'
      },
      {
        symbol: '\\vec{a}(t)',
        name: 'Vector aceleración instantánea',
        value: '4 î m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
        description: 'Segunda derivada temporal de la posición: dv/dt. Vector constante puramente horizontal dirigido hacia +X.'
      },
      {
        symbol: 'x(y)',
        name: 'Ecuación de la trayectoria',
        value: 'x = ½ y²',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Relación geométrica pura entre x e y independiente del tiempo t. Es una parábola con eje focal sobre el eje +X.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Expresión del Vector Velocidad Instantánea v(t)',
        questionPrompt: 'Hallar la expresión de la velocidad $\\vec{v}(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición Cinemática y Derivada Temporal',
            explanation: 'La velocidad instantánea es la derivada del vector posición respecto del tiempo. Derivamos miembro a miembro cada una de sus componentes cartesianas:',
            formulaKatex: '\\vec{v}(t) = \\frac{d\\vec{r}}{dt} = \\frac{dx}{dt} \\check{i} + \\frac{dy}{dt} \\check{j}',
            didacticNotes: [
              'Los versores cartesianos î y ĵ son constantes en módulo, dirección y sentido, por lo que su derivada temporal es nula.',
              'dx/dt = d(2t²)/dt = 4t.',
              'dy/dt = d(-2t)/dt = -2.'
            ],
            keyTakeaway: 'La derivada temporal de cada componente escalar determina la respectiva componente del vector velocidad.'
          },
          {
            stepNumber: 2,
            title: 'Expresión Vectorial Final de v(t)',
            explanation: 'Ensamblamos las componentes de la velocidad:',
            formulaKatex: '\\vec{v}(t) = 4t \\check{i} - 2 \\check{j} \\quad [\\text{m/s}]',
            substitutionKatex: '\\vec{v}(t) = \\textcolor{#34d399}{4t} \\check{i} + (\\textcolor{#34d399}{-2}) \\check{j}',
            resultKatex: '\\vec{v}(t) = 4t \\check{i} - 2 \\check{j}',
            didacticNotes: [
              'En t = 0 s, la partícula se mueve con v(0) = -2 ĵ m/s (velocidad puramente hacia abajo).',
              'A medida que t transcurre, la componente horizontal vx = 4t crece linealmente, inclinando progresivamente al vector velocidad hacia la derecha.'
            ],
            keyTakeaway: 'v(t) = 4t î - 2 ĵ m/s.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Expresión del Vector Aceleración Instantánea a(t)',
        questionPrompt: 'Hallar la expresión de la aceleración $\\vec{a}(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivada Temporal del Vector Velocidad',
            explanation: 'La aceleración instantánea se obtiene derivando nuevamente el vector velocidad respecto del tiempo:',
            formulaKatex: '\\vec{a}(t) = \\frac{d\\vec{v}}{dt} = \\frac{d(4t)}{dt} \\check{i} + \\frac{d(-2)}{dt} \\check{j}',
            substitutionKatex: '\\vec{a}(t) = \\mathbf{\\textcolor{#f87171}{4\\check{i} + 0\\check{j}}} = \\mathbf{\\textcolor{#f87171}{4\\check{i}}} \\quad [\\text{m/s}^2]',
            resultKatex: '\\vec{a}(t) = 4 \\check{i}',
            didacticNotes: [
              'La aceleración en el eje X es constante: ax = 4 m/s².',
              'La aceleración en el eje Y es nula: ay = 0 m/s², ratificando que el avance vertical es a velocidad constante.',
              'Como el vector aceleración es constante en magnitud y dirección (puramente horizontal), la fuerza neta actuante según la 2da Ley de Newton también apunta hacia +X.'
            ],
            keyTakeaway: 'El vector aceleración es constante: a(t) = 4 î m/s².'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Ecuación de la Trayectoria en el Plano (x, y)',
        questionPrompt: 'Hallar la ecuación de la trayectoria en el plano x, y.',
        steps: [
          {
            stepNumber: 1,
            title: 'Eliminación del Parámetro Temporal t',
            explanation: 'La ecuación de la trayectoria describe la curva geométrica y(x) o x(y) que recorre el cuerpo en el espacio, prescindiendo del tiempo. Tomamos las ecuaciones paramétricas escalares:',
            formulaKatex: '\\begin{cases} x = 2t^2 \\\\ y = -2t \\end{cases}',
            didacticNotes: [
              'De la segunda ecuación despejamos el tiempo: t = -y / 2.',
              'Dado que t ≥ 0 s, esto implica que y ≤ 0 m (el movimiento transcurre en el cuarto cuadrante cartesiano).'
            ],
            keyTakeaway: 'Despejar el tiempo de la ecuación lineal es el camino algebraico más simple y directo.'
          },
          {
            stepNumber: 2,
            title: 'Sustitución en la Ecuación de x',
            explanation: 'Sustituimos la expresión t = -y/2 en la ecuación de x:',
            formulaKatex: 'x = 2 \\cdot \\left(-\\frac{y}{2}\\right)^2 = 2 \\cdot \\frac{y^2}{4} = \\frac{1}{2} y^2',
            substitutionKatex: 'x = \\frac{1}{2} y^2 \\quad (\\text{o bien } y = -\\sqrt{2x} \\text{ para } t \\ge 0)',
            resultKatex: 'x = \\frac{1}{2} y^2',
            didacticNotes: [
              'La curva x = ½ y² es una PARÁBOLA horizontal cuyo vértice se ubica en el origen (0,0) y se abre hacia el semieje positivo de las X.',
              'La partícula recorre únicamente la rama inferior de la parábola (y ≤ 0) porque el tiempo físico avanza con t ≥ 0.'
            ],
            keyTakeaway: 'La trayectoria es un arco de parábola con ecuación analítica x = (1/2) y².'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El vector velocidad es v(t) = 4t î - 2 ĵ m/s. b) El vector aceleración es constante a(t) = 4 î m/s². c) La trayectoria en el plano (x,y) es una parábola horizontal de ecuación x = 1/2 y² (recorrida sobre el semieje y ≤ 0).',
      katex: '\\vec{v}(t) = 4t\\check{i} - 2\\check{j}, \\quad \\vec{a}(t) = 4\\check{i}, \\quad x = \\frac{1}{2} y^2'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I UTN FRBA",
      text: "En cinemática vectorial, la velocidad instantánea es la derivada temporal del vector posición $\\vec{v} = d\\vec{r}/dt$, y la aceleración es $\\vec{a} = d\\vec{v}/dt$. Para hallar la ecuación de la trayectoria, despejá el tiempo $t$ de la componente más simple (acá $y = -2t$) y sustituilo en la otra.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I UTN FRBA",
      text: "En cinemática vectorial, la velocidad instantánea es la derivada temporal del vector posición $\\vec{v} = d\\vec{r}/dt$, y la aceleración es $\\vec{a} = d\\vec{v}/dt$. Para hallar la ecuación de la trayectoria, despejá el tiempo $t$ de la componente más simple (acá $y = -2t$) y sustituilo en la otra.",
    },
    referenceFormula: {
      formula: "\\vec{v}(t) = \\frac{d\\vec{r}}{dt}, \\quad \\vec{a}(t) = \\frac{d\\vec{v}}{dt}, \\quad y(x) = f(x)",
      title: "Definición Diferencial de Velocidad, Aceleración y Trayectoria",
      canonPage: "Definición (no figura en el Resumen)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Confundir ecuación horaria con ecuación de la trayectoria",
        mistakeType: "Error Conceptual Crítico",
        explanation: "La trayectoria $y(x)$ es una curva geométrica en el plano y NO debe contener la variable tiempo $t$. Los profesores anulan el ítem si se deja $t$ en la ecuación.",
      },
      {
        title: "Omitir versores canónicos en respuestas vectoriales",
        mistakeType: "Error de Notación",
        explanation: "Escribir la velocidad como escalar en lugar de expresar $\\vec{v}(t) = 4t\\,\\check{i} - 2\\,\\check{j}$ con sus versores $\\check{i}, \\check{j}$.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-01-1",
        author: "Ignacio Rossi",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿La trayectoria siempre es una parábola si la aceleración es constante?",
        votes: 18,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "No siempre. Con aceleración constante, la trayectoria es una parábola si la velocidad inicial no es paralela a la aceleración: acá $\\vec{v}(0) = -2\\check{j}$ y $\\vec{a} = 4\\check{i}$, y resulta $x = \\frac{1}{2} y^2$. Si la velocidad inicial es nula o paralela a la aceleración, el movimiento es rectilíneo.",
            votes: 26,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-02',
    unitId: 'cinematica',
    number: 2,
    title: 'Cinemática Vectorial en el Plano X-Y: Desplazamiento, Velocidad Media y Aceleración Media',
    shortTitle: 'Velocidad y aceleración media 2D',
    shortSummary: 'Un móvil va de A(2, 4) m con 3 m/s en j a B(10, 14) m con 3 m/s en i en 10 s; hallar desplazamiento, velocidad y aceleración media.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Cinemática Vectorial', 'Vectores en el Plano', 'Velocidad Media', 'Aceleración Media'],
    statement: `Un móvil que se desplaza por el plano x, y se encuentra inicialmente en un punto A de coordenadas (2 m, 4m) siendo su velocidad $3\\text{ m/s }\\check{j}$. Transcurridos 10 segundos, se halla en un punto B de coordenadas (10m, 14m) siendo su velocidad $3\\text{ m/s }\\check{i}$. Hallar: a) el vector desplazamiento; b) los vectores velocidad media y aceleración media.`,
    strategy: {
      phenomenon: 'Definiciones medias en dos dimensiones: desplazamiento $\\Delta\\vec{r} = \\vec{r}_B - \\vec{r}_A$, velocidad media $\\vec{v}_m = \\Delta\\vec{r}/\\Delta t$ y aceleración media $\\vec{a}_m = \\Delta\\vec{v}/\\Delta t$.',
      referenceSystem: 'Ejes cartesianos $(x, y)$ en metros con versores $(\\check{i}, \\check{j})$ e intervalo temporal $\\Delta t = 10\\text{ s}$.',
      roadmap: 'Restar posiciones $\\vec{r}_B - \\vec{r}_A$ → dividir por $\\Delta t$ para $\\vec{v}_m$ → restar velocidades $\\vec{v}_B - \\vec{v}_A$ y dividir por $\\Delta t$ para $\\vec{a}_m$.',
    },
    initialData: [
      {
        label: 'Posición inicial en A',
        symbol: '\\vec{r}_A',
        value: '(2, 4)',
        unit: 'm (2 î + 4 ĵ)',
        colorKey: 'distance',
        whyThisData: 'Coordenadas espaciales cartesianas del punto de partida A en el instante inicial t = 0 s.',
        mentionInStatement: 'punto A de coordenadas (2 m, 4m)'
      },
      {
        label: 'Velocidad inicial en A',
        symbol: '\\vec{v}_A',
        value: '3',
        unit: 'm/s ĵ',
        colorKey: 'velocity',
        whyThisData: 'Vector velocidad inicial en el punto A, puramente vertical en sentido positivo del eje y (0 î + 3 ĵ m/s).',
        mentionInStatement: '3\\text{ m/s }\\check{j}'
      },
      {
        label: 'Intervalo de tiempo',
        symbol: '\\Delta t',
        value: '10',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Lapso transcurrido entre el paso por el punto A y la llegada al punto B (Δt = 10 s).',
        mentionInStatement: 'Transcurridos 10 segundos'
      },
      {
        label: 'Posición final en B',
        symbol: '\\vec{r}_B',
        value: '(10, 14)',
        unit: 'm (10 î + 14 ĵ)',
        colorKey: 'distance',
        whyThisData: 'Coordenadas espaciales cartesianas del punto de llegada B en el instante t = 10 s.',
        mentionInStatement: 'punto B de coordenadas (10m, 14m)'
      },
      {
        label: 'Velocidad final en B',
        symbol: '\\vec{v}_B',
        value: '3',
        unit: 'm/s î',
        colorKey: 'velocity',
        whyThisData: 'Vector velocidad final en el punto B, puramente horizontal hacia la derecha en sentido positivo del eje x (3 î + 0 ĵ m/s).',
        mentionInStatement: '3\\text{ m/s }\\check{i}'
      }
    ],
    simulation: {
      type: 'vector-kinematics',
      pointAX: 2,
      pointAY: 4,
      pointBX: 10,
      pointBY: 14,
      vA: { x: 0, y: 3 },
      vB: { x: 3, y: 0 },
      deltaT: 10
    },
    glossary: [
      {
        symbol: '\\vec{r}_A',
        name: 'Vector posición inicial en A',
        value: '2 m î + 4 m ĵ',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Vector trazado desde el origen de coordenadas (0,0) hasta el punto espacial A.'
      },
      {
        symbol: '\\vec{r}_B',
        name: 'Vector posición final en B',
        value: '10 m î + 14 m ĵ',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Vector trazado desde el origen de coordenadas (0,0) hasta el punto espacial B.'
      },
      {
        symbol: '\\Delta \\vec{r}',
        name: 'Vector desplazamiento neto',
        value: '8 m î + 10 m ĵ',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Diferencia vectorial entre la posición final e inicial ($\\Delta\\vec{r} = \\vec{r}_B - \\vec{r}_A$). No depende de la trayectoria intermedia recorrida.'
      },
      {
        symbol: '\\vec{v}_A',
        name: 'Velocidad instantánea en A',
        value: '3 m/s ĵ',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Vector velocidad tangente a la trayectoria en el punto A, orientado hacia el norte (+y).'
      },
      {
        symbol: '\\vec{v}_B',
        name: 'Velocidad instantánea en B',
        value: '3 m/s î',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Vector velocidad tangente a la trayectoria en el punto B, orientado hacia el este (+x).'
      },
      {
        symbol: '\\vec{v}_m',
        name: 'Vector velocidad media',
        value: '0.8 m/s î + 1.0 m/s ĵ',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Cociente entre el vector desplazamiento total y el intervalo de tiempo transcurrido ($\\vec{v}_m = \\Delta\\vec{r} / \\Delta t$). Es siempre colineal con $\\Delta\\vec{r}$.'
      },
      {
        symbol: '\\Delta \\vec{v}',
        name: 'Variación de la velocidad',
        value: '3 m/s î - 3 m/s ĵ',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Diferencia vectorial entre el vector velocidad final y el vector velocidad inicial ($\\Delta\\vec{v} = \\vec{v}_B - \\vec{v}_A$).'
      },
      {
        symbol: '\\vec{a}_m',
        name: 'Vector aceleración media',
        value: '0.3 m/s² î - 0.3 m/s² ĵ',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
        description: 'Cociente entre la variación vectorial de velocidad y el intervalo de tiempo transcurrido ($\\vec{a}_m = \\Delta\\vec{v} / \\Delta t$).'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución del Vector Desplazamiento ($\\Delta\\vec{r}$)',
        questionPrompt: 'Hallar: a) el vector desplazamiento;',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición Operacional del Vector Desplazamiento',
            explanation: 'El vector desplazamiento $\\Delta \\vec{r}$ representa el cambio neto de posición de la partícula entre dos instantes de tiempo, definido como la resta vectorial entre el vector posición final $\\vec{r}_B$ y el vector posición inicial $\\vec{r}_A$:',
            formulaKatex: '\\Delta \\vec{r} = \\vec{r}_B - \\vec{r}_A = (x_B - x_A) \\check{i} + (y_B - y_A) \\check{j}',
            didacticNotes: [
              'El desplazamiento es una cantidad vectorial independiente del camino o curva real que haya seguido el móvil entre A y B.',
              'Gráficamente, es el vector que une directamente el punto inicial A con el punto final B.'
            ],
            keyTakeaway: 'El vector desplazamiento depende exclusivamente de los puntos inicial y final.'
          },
          {
            stepNumber: 2,
            title: 'Sustitución Cromática y Cálculo de Componentes',
            explanation: 'Sustituimos las coordenadas de los puntos A(2 m, 4 m) y B(10 m, 14 m):',
            formulaKatex: '\\Delta \\vec{r} = (10\\text{ m} - 2\\text{ m}) \\check{i} + (14\\text{ m} - 4\\text{ m}) \\check{j}',
            substitutionKatex: '\\Delta \\vec{r} = (\\textcolor{#38bdf8}{10\\text{ m}} - \\textcolor{#fbbf24}{2\\text{ m}}) \\check{i} + (\\textcolor{#38bdf8}{14\\text{ m}} - \\textcolor{#fbbf24}{4\\text{ m}}) \\check{j} = \\textcolor{#34d399}{\\mathbf{8\\text{ m} \\check{i} + 10\\text{ m} \\check{j}}}',
            resultKatex: '\\Delta \\vec{r} = 8\\text{ m} \\check{i} + 10\\text{ m} \\check{j}',
            didacticNotes: [
              'El módulo del desplazamiento es $|\\Delta\\vec{r}| = \\sqrt{8^2 + 10^2} = \\sqrt{64 + 100} = \\sqrt{164} \\approx 12{,}81\\text{ m}$.',
              'Su orientación respecto al semieje x positivo es θ = arctan(10/8) = arctan(1,25) ≈ 51,34°.'
            ],
            keyTakeaway: 'El vector desplazamiento es exactamente $\\Delta\\vec{r} = 8\\text{ m }\\check{i} + 10\\text{ m }\\check{j}$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de los Vectores Velocidad Media ($\\vec{v}_m$) y Aceleración Media ($\\vec{a}_m$)',
        questionPrompt: 'Hallar: b) los vectores velocidad media y aceleración media.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición y Cálculo del Vector Velocidad Media ($\\vec{v}_m$)',
            explanation: 'La velocidad media $\\vec{v}_m$ se define como el cociente entre el vector desplazamiento neto $\\Delta \\vec{r}$ y el intervalo temporal transcurrido $\\Delta t$:',
            formulaKatex: '\\vec{v}_m = \\frac{\\Delta \\vec{r}}{\\Delta t} = \\frac{\\Delta x}{\\Delta t} \\check{i} + \\frac{\\Delta y}{\\Delta t} \\check{j}',
            substitutionKatex: '\\vec{v}_m = \\frac{\\textcolor{#34d399}{8\\text{ m} \\check{i} + 10\\text{ m} \\check{j}}}{\\textcolor{#f59e0b}{10\\text{ s}}} = \\left(\\frac{8}{10}\\right) \\check{i} + \\left(\\frac{10}{10}\\right) \\check{j} = \\textcolor{#38bdf8}{\\mathbf{0,8\\text{ m/s} \\check{i} + 1\\text{ m/s} \\check{j}}}',
            resultKatex: '\\vec{v}_m = 0,8\\text{ m/s} \\check{i} + 1\\text{ m/s} \\check{j}',
            didacticNotes: [
              'Al ser Δt un escalar positivo, el vector velocidad media tiene exactamente la misma dirección y sentido que el vector desplazamiento $\\Delta\\vec{r}$.',
              'Su módulo es $|\\vec{v}_m| = \\sqrt{0{,}8^2 + 1{,}0^2} = \\sqrt{0{,}64 + 1{,}0} = \\sqrt{1{,}64} \\approx 1{,}28\\text{ m/s}$.'
            ],
            keyTakeaway: 'El vector velocidad media es $\\vec{v}_m = 0{,}8\\text{ m/s }\\check{i} + 1\\text{ m/s }\\check{j}$.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Variación Vectorial de Velocidad ($\\Delta\\vec{v}$)',
            explanation: 'Para hallar la aceleración media, primero determinamos la diferencia vectorial entre el vector velocidad final $\\vec{v}_B$ en el punto B y el vector velocidad inicial $\\vec{v}_A$ en el punto A:',
            formulaKatex: '\\Delta \\vec{v} = \\vec{v}_B - \\vec{v}_A = (v_{Bx} - v_{Ax}) \\check{i} + (v_{By} - v_{Ay}) \\check{j}',
            substitutionKatex: '\\Delta \\vec{v} = (\\textcolor{#fbbf24}{3\\text{ m/s} \\check{i} + 0\\text{ m/s} \\check{j}}) - (\\textcolor{#38bdf8}{0\\text{ m/s} \\check{i} + 3\\text{ m/s} \\check{j}}) = \\textcolor{#f87171}{\\mathbf{3\\text{ m/s} \\check{i} - 3\\text{ m/s} \\check{j}}}',
            resultKatex: '\\Delta \\vec{v} = 3\\text{ m/s} \\check{i} - 3\\text{ m/s} \\check{j}',
            didacticNotes: [
              '¡Atención a los signos vectoriales! Aunque la rapidez es de 3 m/s en ambos puntos ($|\\vec{v}_A| = |\\vec{v}_B| = 3\\text{ m/s}$), la velocidad cambió radicalmente de dirección (de vertical ascendente $+\\check{j}$ a horizontal hacia la derecha $+\\check{i}$).',
              'Por consiguiente, existe una aceleración neta real no nula generada por el cambio en la dirección de la velocidad.'
            ],
            keyTakeaway: 'La variación vectorial de la velocidad es $\\Delta\\vec{v} = 3\\text{ m/s }\\check{i} - 3\\text{ m/s }\\check{j}$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Vector Aceleración Media ($\\vec{a}_m$)',
            explanation: 'La aceleración media $\\vec{a}_m$ es el cociente entre el vector variación de velocidad $\\Delta \\vec{v}$ y el intervalo temporal $\\Delta t$:',
            formulaKatex: '\\vec{a}_m = \\frac{\\Delta \\vec{v}}{\\Delta t} = \\frac{\\Delta v_x}{\\Delta t} \\check{i} + \\frac{\\Delta v_y}{\\Delta t} \\check{j}',
            substitutionKatex: '\\vec{a}_m = \\frac{\\textcolor{#f87171}{3\\text{ m/s} \\check{i} - 3\\text{ m/s} \\check{j}}}{\\textcolor{#f59e0b}{10\\text{ s}}} = \\textcolor{#f87171}{\\mathbf{0,3\\text{ m/s}^2 \\check{i} - 0,3\\text{ m/s}^2 \\check{j}}}',
            resultKatex: '\\vec{a}_m = 0,3\\text{ m/s}^2 \\check{i} - 0,3\\text{ m/s}^2 \\check{j}',
            didacticNotes: [
              'El módulo de la aceleración media es $|\\vec{a}_m| = \\sqrt{0{,}3^2 + (-0{,}3)^2} = \\sqrt{0{,}09 + 0{,}09} = \\sqrt{0{,}18} \\approx 0{,}424\\text{ m/s}^2$.',
              'Apunta en un ángulo de -45° (cuarto cuadrante), empujando al móvil a ganar velocidad en +x y perder velocidad en +y.'
            ],
            keyTakeaway: 'El vector aceleración media es $\\vec{a}_m = 0{,}3\\text{ m/s}^2\\,\\check{i} - 0{,}3\\text{ m/s}^2\\,\\check{j}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El vector desplazamiento entre los puntos A y B es $\\Delta\\vec{r} = 8\\text{ m }\\check{i} + 10\\text{ m }\\check{j}$ ($|\\Delta\\vec{r}| \\approx 12{,}81\\text{ m}$).\nb) El vector velocidad media es $\\vec{v}_m = 0{,}8\\text{ m/s }\\check{i} + 1\\text{ m/s }\\check{j}$ ($|\\vec{v}_m| \\approx 1{,}28\\text{ m/s}$) y el vector aceleración media es $\\vec{a}_m = 0{,}3\\text{ m/s}^2 \\check{i} - 0{,}3\\text{ m/s}^2 \\check{j}$ ($|\\vec{a}_m| \\approx 0{,}424\\text{ m/s}^2$).',
      katex: '\\Delta \\vec{r} = 8\\text{ m} \\check{i} + 10\\text{ m} \\check{j}, \\quad \\vec{v}_m = 0,8\\text{ m/s} \\check{i} + 1\\text{ m/s} \\check{j}, \\quad \\vec{a}_m = 0,3\\text{ m/s}^2 \\check{i} - 0,3\\text{ m/s}^2 \\check{j}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "75% Media-Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "¡Diferencia clave de parcial! El vector velocidad media $\\vec{v}_m = \\Delta\\vec{r}/\\Delta t$ se calcula entre los puntos extremos sin importar la curva recorrida. No confundir con el promedio de las velocidades escalares.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "¡Diferencia clave de parcial! El vector velocidad media $\\vec{v}_m = \\Delta\\vec{r}/\\Delta t$ se calcula entre los puntos extremos sin importar la curva recorrida. No confundir con el promedio de las velocidades escalares.",
    },
    referenceFormula: {
      formula: "\\vec{v}_m = \\frac{\\Delta\\vec{r}}{\\Delta t} = \\frac{\\vec{r}_B - \\vec{r}_A}{t_B - t_A}, \\quad \\vec{a}_m = \\frac{\\Delta\\vec{v}}{\\Delta t}",
      title: "Velocidad Media y Aceleración Media Vectorial",
      canonPage: "Definición (no figura en el Resumen)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Promediar velocidades en vez de cociente de incrementos",
        mistakeType: "Error de Definición",
        explanation: "Calcular $\\vec{v}_m = (\\vec{v}_A + \\vec{v}_B)/2$, fórmula que SOLO es válida si la aceleración es estrictamente constante en el intervalo.",
      },
      {
        title: "Confundir desplazamiento vectorial con distancia escalar",
        mistakeType: "Error Conceptual",
        explanation: "El módulo del desplazamiento $|\\Delta\\vec{r}|$ es menor o igual a la distancia total recorrida sobre la trayectoria.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-02-1",
        author: "Agustín Medina",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿La velocidad media tiene siempre la misma dirección que el desplazamiento?",
        votes: 14,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Exacto. Como $\\Delta t > 0$ es un escalar positivo, el vector $\\vec{v}_m$ es colineal y de idéntico sentido que el vector desplazamiento $\\Delta\\vec{r}$.",
            votes: 21,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-03',
    unitId: 'cinematica',
    number: 3,
    title: 'Movimiento de un Caminante por Tramos: Gráficas de Posición, Velocidad y Distancia Recorrida',
    shortTitle: 'Caminante por tramos y gráficos',
    shortSummary: 'A partir de gráficos x(t) de un caminante por tramos rectilíneos, plantear ecuaciones, graficar v(t) y hallar desplazamiento.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Cinemática)',
    difficulty: 'Básico',
    tags: ['MRU', 'Gráficas x(t)', 'Gráficas v(t)', 'Distancia vs Desplazamiento', 'Tramos Discontinuos'],
    statement: `Los gráficos de la figura representan la posición de un caminante en función del tiempo, siendo el movimiento rectilíneo.
a) Escriba las ecuaciones de movimiento para cada tramo.
b) Grafique la velocidad v(t) como función del tiempo.
c) Halle el desplazamiento final y la distancia total recorrida.`,
    strategy: {
      phenomenon: 'Lectura de gráfica $x(t)$ lineal por tramos (MRU): cada pendiente da la velocidad constante $v_i$; el desplazamiento $\\Delta x = x_f - x_0$ lleva signo, mientras que la distancia total suma $|\\Delta x_i|$.',
      referenceSystem: 'Eje unidimensional $x$ medido en metros sobre las gráficas I y II, con $t_0 = 0\\text{ s}$.',
      roadmap: 'Calcular pendientes $\\Delta x / \\Delta t$ por tramo → escribir $x_i(t)$ y graficar $v(t)$ escalonada → distinguir $\\Delta x$ neto de $\\sum |\\Delta x_i|$.',
    },
    initialData: [
      {
        label: 'Tramo A: Duración y avance inicial',
        symbol: 't_A, \\Delta x_A',
        value: '10 s, 20 m',
        unit: 's, m',
        colorKey: 'distance',
        whyThisData: 'El caminante avanza en línea recta desde x = 0 m hasta x = 20 m en un lapso de 10 segundos a velocidad constante.',
        mentionInStatement: 'A'
      },
      {
        label: 'Tramo B: Segundo intervalo de avance',
        symbol: 't_B, \\Delta x_B',
        value: '20 s, 20 m',
        unit: 's, m',
        colorKey: 'distance',
        whyThisData: 'Entre t = 10 s y t = 30 s, el caminante prosigue avanzando desde x = 20 m hasta la marca x = 40 m.',
        mentionInStatement: 'B'
      },
      {
        label: 'Tramo C: Intervalo de reposo',
        symbol: '\\Delta t_C, v_C',
        value: '10 s, 0 m/s',
        unit: 's, m/s',
        colorKey: 'velocity',
        whyThisData: 'Entre t = 30 s y t = 40 s, la posición permanece invariable en x = 40 m, por lo que el caminante está quieto.',
        mentionInStatement: 'C'
      },
      {
        label: 'Tramo D: Intervalo de retroceso',
        symbol: 't_D, \\Delta x_D',
        value: '10 s, -30 m',
        unit: 's, m',
        colorKey: 'velocity',
        whyThisData: 'Entre t = 40 s y t = 50 s, el caminante regresa desde x = 40 m hasta x = 10 m, desplazándose en sentido negativo.',
        mentionInStatement: 'D'
      },
      {
        label: 'Gráfico II: posiciones en los quiebres',
        symbol: 'x_{II}(t)',
        value: '4 → 8 → 5 → 5 → 1',
        unit: 'm (en t = 0, 40, 60, 120 y 140 s)',
        colorKey: 'distance',
        whyThisData: 'Lectura del segundo gráfico de la figura: el caminante parte de $x = 4\\text{ m}$, llega a $8\\text{ m}$ en $t = 40\\text{ s}$, retrocede a $5\\text{ m}$ en $t = 60\\text{ s}$, queda quieto hasta $t = 120\\text{ s}$ y termina en $1\\text{ m}$ en $t = 140\\text{ s}$.',
        mentionInStatement: 'Los gráficos de la figura'
      }
    ],
    glossary: [
      {
        symbol: 'x(t)',
        name: 'Posición instantánea',
        description: 'Coordenada unidimensional a lo largo del eje recto en cada instante t.',
        value: 'Varía por tramos (0 a 40 m y retorno a 10 m)',
        colorKey: 'distance',
        status: 'Dato inicial'
      },
      {
        symbol: 'v(t)',
        name: 'Velocidad instantánea en cada tramo',
        description: 'Derivada temporal de la posición y pendiente de la recta x(t) en cada intervalo.',
        value: 'v_A = 2 m/s, v_B = 1 m/s, v_C = 0 m/s, v_D = -3 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\Delta x',
        name: 'Desplazamiento neto final (gráfico I)',
        description: 'Diferencia entre la posición final y la inicial: x(50 s) - x(0 s).',
        value: '10 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'L',
        name: 'Distancia total recorrida (gráfico I)',
        description: 'Longitud escalar del camino transitado acumulado, sumando los módulos de todos los desplazamientos parciales.',
        value: '70 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_{II}',
        name: 'Velocidades por tramo (gráfico II)',
        description: 'Pendientes de los cuatro tramos rectos del segundo gráfico.',
        value: 'v_A = 0,1 m/s, v_B = -0,15 m/s, v_C = 0 m/s, v_D = -0,2 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\Delta x_{II}',
        name: 'Desplazamiento neto final (gráfico II)',
        description: 'x(140 s) - x(0 s) = 1 m - 4 m. La guía imprime 3 m: falta el signo.',
        value: '-3 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'L_{II}',
        name: 'Distancia total recorrida (gráfico II)',
        description: 'Suma de los módulos de los desplazamientos de cada tramo: 4 + 3 + 0 + 4.',
        value: '11 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'walker-motion'
    },
    sections: [
      {
        letter: 'a',
        title: 'Resolución de a) Ecuaciones de movimiento para cada tramo',
        questionPrompt: 'Escriba las ecuaciones de movimiento para cada tramo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Gráfico I — Tramo A (0 < t < 10 s): Movimiento con velocidad constante',
            explanation: 'En el primer tramo, la gráfica x(t) es una recta que une el origen $(0\\text{ s}, 0\\text{ m})$ con el punto $(10\\text{ s}, 20\\text{ m})$. La pendiente de la recta representa la velocidad constante $v_A$:',
            formulaKatex: 'v_A = \\frac{x(10\\text{ s}) - x(0)}{10\\text{ s} - 0\\text{ s}} = \\frac{20\\text{ m} - 0\\text{ m}}{10\\text{ s}} = 2\\text{ m/s}',
            substitutionKatex: 'x_A(t) = x_0 + v_A \\cdot t = 0\\text{ m} + 2\\text{ m/s} \\cdot t',
            resultKatex: 'x_A(t) = 2\\text{ m/s} \\cdot t \\quad (0 < t < 10\\text{ s})',
            didacticNotes: [
              'Al ser una recta que pasa por el origen, no hay término independiente.',
              'La velocidad es positiva ($+2\\text{ m/s}$), indicando avance en el sentido positivo del eje.'
            ],
            keyTakeaway: 'Para $0 < t < 10\\text{ s}$: $x_A(t) = 2\\text{ m/s} \\cdot t$.'
          },
          {
            stepNumber: 2,
            title: 'Gráfico I — Tramo B (10 s < t < 30 s): Segundo avance a menor velocidad',
            explanation: 'La recta conecta $(10\\text{ s}, 20\\text{ m})$ con $(30\\text{ s}, 40\\text{ m})$. La pendiente en este tramo es:',
            formulaKatex: 'v_B = \\frac{x(30\\text{ s}) - x(10\\text{ s})}{30\\text{ s} - 10\\text{ s}} = \\frac{40\\text{ m} - 20\\text{ m}}{20\\text{ s}} = 1\\text{ m/s}',
            substitutionKatex: 'x_B(t) = x(10\\text{ s}) + v_B \\cdot (t - 10\\text{ s}) = 20\\text{ m} + 1\\text{ m/s} \\cdot (t - 10\\text{ s})',
            resultKatex: 'x_B(t) = 20\\text{ m} + 1\\text{ m/s} \\cdot (t - 10\\text{ s}) \\quad (10\\text{ s} < t < 30\\text{ s})',
            didacticNotes: [
              'También se puede escribir en forma reducida desarrollando el paréntesis: $x_B(t) = 1\\text{ m/s} \\cdot t + 10\\text{ m}$.',
              'La forma desplazada $x_0 + v(t - t_0)$ es la más práctica porque muestra directamente la posición y el instante en que empieza el tramo.'
            ],
            keyTakeaway: 'Para $10\\text{ s} < t < 30\\text{ s}$: $x_B(t) = 20\\text{ m} + 1\\text{ m/s} \\cdot (t - 10\\text{ s})$.'
          },
          {
            stepNumber: 3,
            title: 'Gráfico I — Tramo C (30 s < t < 40 s): Estado de reposo',
            explanation: 'En el intervalo entre $30\\text{ s}$ y $40\\text{ s}$, la gráfica es una recta horizontal a la altura $x = 40\\text{ m}$. Al no variar la posición en el tiempo, la pendiente es nula:',
            formulaKatex: 'v_C = \\frac{40\\text{ m} - 40\\text{ m}}{40\\text{ s} - 30\\text{ s}} = 0\\text{ m/s}',
            substitutionKatex: 'x_C(t) = 40\\text{ m}',
            resultKatex: 'x_C(t) = 40\\text{ m} \\quad (30\\text{ s} < t < 40\\text{ s})',
            didacticNotes: [
              'Una recta horizontal en la gráfica posición-tiempo $x(t)$ significa inequívocamente que el móvil está en reposo relativo al sistema de referencia.'
            ],
            keyTakeaway: 'Para $30\\text{ s} < t < 40\\text{ s}$: $x_C(t) = 40\\text{ m}$ con velocidad $v_C = 0$.'
          },
          {
            stepNumber: 4,
            title: 'Gráfico I — Tramo D (40 s < t < 50 s): Movimiento de retroceso',
            explanation: 'El caminante se traslada desde $(40\\text{ s}, 40\\text{ m})$ hasta $(50\\text{ s}, 10\\text{ m})$. La pendiente resulta negativa:',
            formulaKatex: 'v_D = \\frac{x(50\\text{ s}) - x(40\\text{ s})}{50\\text{ s} - 40\\text{ s}} = \\frac{10\\text{ m} - 40\\text{ m}}{10\\text{ s}} = -3\\text{ m/s}',
            substitutionKatex: 'x_D(t) = x(40\\text{ s}) + v_D \\cdot (t - 40\\text{ s}) = 40\\text{ m} - 3\\text{ m/s} \\cdot (t - 40\\text{ s})',
            resultKatex: 'x_D(t) = 40\\text{ m} - 3\\text{ m/s} \\cdot (t - 40\\text{ s}) \\quad (40\\text{ s} < t < 50\\text{ s})',
            didacticNotes: [
              'El signo negativo de $v_D = -3\\text{ m/s}$ indica que el caminante retrocede en dirección opuesta al sentido definido como positivo.',
              'Desarrollando: $x_D(t) = -3\\text{ m/s} \\cdot t + 160\\text{ m}$. Al evaluar en $t = 50\\text{ s}$: $x_D(50) = -150 + 160 = 10\\text{ m}$.'
            ],
            keyTakeaway: 'Para $40\\text{ s} < t < 50\\text{ s}$: $x_D(t) = 40\\text{ m} - 3\\text{ m/s} \\cdot (t - 40\\text{ s})$.'
          },
          {
            stepNumber: 5,
            title: 'Gráfico II — Ecuaciones de los cuatro tramos',
            explanation: 'El segundo gráfico se resuelve igual: en cada tramo recto la velocidad es la pendiente y la ecuación horaria es $x(t) = x(t_0) + v \\cdot (t - t_0)$. Los quiebres están en $(0\\text{ s}, 4\\text{ m})$, $(40\\text{ s}, 8\\text{ m})$, $(60\\text{ s}, 5\\text{ m})$, $(120\\text{ s}, 5\\text{ m})$ y $(140\\text{ s}, 1\\text{ m})$:',
            formulaKatex: 'v_A = \\frac{8 - 4}{40} = 0{,}1\\text{ m/s}, \\quad v_B = \\frac{5 - 8}{60 - 40} = -0{,}15\\text{ m/s}, \\quad v_C = 0, \\quad v_D = \\frac{1 - 5}{140 - 120} = -0{,}2\\text{ m/s}',
            resultKatex: '\\begin{cases} x_A(t) = 4\\text{ m} + 0{,}1\\text{ m/s} \\cdot t & (0 < t < 40\\text{ s}) \\\\ x_B(t) = 8\\text{ m} - 0{,}15\\text{ m/s} \\cdot (t - 40\\text{ s}) & (40\\text{ s} < t < 60\\text{ s}) \\\\ x_C(t) = 5\\text{ m} & (60\\text{ s} < t < 120\\text{ s}) \\\\ x_D(t) = 5\\text{ m} - 0{,}2\\text{ m/s} \\cdot (t - 120\\text{ s}) & (120\\text{ s} < t < 140\\text{ s}) \\end{cases}',
            didacticNotes: [
              'A diferencia del gráfico I, el caminante no parte del origen: $x(0) = 4\\text{ m}$, por eso el tramo A tiene término independiente.',
              'Coincide con la respuesta de la guía para el gráfico II.'
            ],
            keyTakeaway: 'Gráfico II: $x_A = 4 + 0{,}1\\,t$; $x_B = 8 - 0{,}15\\,(t - 40)$; $x_C = 5$; $x_D = 5 - 0{,}2\\,(t - 120)$ (en m y s).'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de b) Gráfica de la velocidad v(t) como función del tiempo',
        questionPrompt: 'Grafique la velocidad v(t) como función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Gráfico I — Función velocidad a trozos y construcción de la gráfica escalonada',
            explanation: 'La velocidad en cada tramo es la derivada de $x(t)$ (constante por tramos): $2\\text{ m/s}$ ($0 < t < 10\\text{ s}$), $1\\text{ m/s}$ ($10 < t < 30\\text{ s}$), $0$ ($30 < t < 40\\text{ s}$) y $-3\\text{ m/s}$ ($40 < t < 50\\text{ s}$), con saltos en los cambios de tramo.',
            formulaKatex: 'v(t) = \\frac{dx}{dt}',
            graph: {
              title: 'Gráfica v(t) - Función Escalonada de Velocidad',
              xLabel: 't (s)',
              yLabel: 'v (m/s)',
              tMin: 0,
              tMax: 50,
              yMin: -4,
              yMax: 4,
              curves: [
                {
                  id: 'v_walker',
                  name: 'v(t)',
                  color: '#38bdf8',
                  fn: (t: number) => {
                    if (t < 10) return 2;
                    if (t < 30) return 1;
                    if (t < 40) return 0;
                    return -3;
                  },
                  katexFormula: 'v(t)'
                }
              ],
              keyPoints: [
                { t: 5, val: 2, label: 'Tramo A: v = +2 m/s', color: '#38bdf8', katexCoords: '(5\\text{ s}, 2\\text{ m/s})' },
                { t: 20, val: 1, label: 'Tramo B: v = +1 m/s', color: '#34d399', katexCoords: '(20\\text{ s}, 1\\text{ m/s})' },
                { t: 35, val: 0, label: 'Tramo C: v = 0 m/s', color: '#fbbf24', katexCoords: '(35\\text{ s}, 0\\text{ m/s})' },
                { t: 45, val: -3, label: 'Tramo D: v = -3 m/s', color: '#f87171', katexCoords: '(45\\text{ s}, -3\\text{ m/s})' }
              ]
            },
            didacticNotes: [
              'El área neta signada bajo la curva de velocidad representa el desplazamiento neto $\\Delta x$.',
              'El área absoluta (suma de magnitudes sin signo) representa la distancia total recorrida $L$.'
            ],
            keyTakeaway: 'La velocidad es una función constante por tramos con valores $2, 1, 0, -3\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Gráfico II — Gráfica escalonada de v(t)',
            explanation: 'Con las pendientes del inciso a), la velocidad del gráfico II también resulta escalonada: $0{,}1\\text{ m/s}$ ($0 < t < 40\\text{ s}$), $-0{,}15\\text{ m/s}$ ($40 < t < 60\\text{ s}$), $0$ ($60 < t < 120\\text{ s}$) y $-0{,}2\\text{ m/s}$ ($120 < t < 140\\text{ s}$).',
            formulaKatex: 'v(t) = \\frac{dx}{dt}',
            graph: {
              title: 'Gráfico II: v(t) escalonada',
              xLabel: 't (s)',
              yLabel: 'v (m/s)',
              tMin: 0,
              tMax: 140,
              yMin: -0.3,
              yMax: 0.2,
              curves: [
                {
                  id: 'v_walker_II',
                  name: 'v(t)',
                  color: '#38bdf8',
                  fn: (t: number) => {
                    if (t < 40) return 0.1;
                    if (t < 60) return -0.15;
                    if (t < 120) return 0;
                    return -0.2;
                  },
                  katexFormula: 'v(t)'
                }
              ],
              keyPoints: [
                { t: 20, val: 0.1, label: 'Tramo A: v = +0,1 m/s', color: '#38bdf8', katexCoords: '(20\\text{ s}, 0{,}1\\text{ m/s})' },
                { t: 50, val: -0.15, label: 'Tramo B: v = -0,15 m/s', color: '#34d399', katexCoords: '(50\\text{ s}, -0{,}15\\text{ m/s})' },
                { t: 90, val: 0, label: 'Tramo C: v = 0 m/s', color: '#fbbf24', katexCoords: '(90\\text{ s}, 0\\text{ m/s})' },
                { t: 130, val: -0.2, label: 'Tramo D: v = -0,2 m/s', color: '#f87171', katexCoords: '(130\\text{ s}, -0{,}2\\text{ m/s})' }
              ]
            },
            didacticNotes: [
              'El área bajo cada escalón es el desplazamiento del tramo: $+4$, $-3$, $0$ y $-4\\text{ m}$.'
            ],
            keyTakeaway: 'Gráfico II: $v = 0{,}1$; $-0{,}15$; $0$; $-0{,}2\\text{ m/s}$.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Resolución de c) Desplazamiento final y distancia total recorrida',
        questionPrompt: 'Halle el desplazamiento final y la distancia total recorrida.',
        steps: [
          {
            stepNumber: 1,
            title: 'Gráfico I — Cálculo del desplazamiento final neto',
            explanation: 'El desplazamiento $\\Delta x$ es una magnitud vectorial que sólo depende de las posiciones inicial y final, independientemente del camino seguido:',
            formulaKatex: '\\Delta x = x_f - x_0 = x(50\\text{ s}) - x(0\\text{ s})',
            substitutionKatex: '\\Delta x = 10\\text{ m} - 0\\text{ m}',
            resultKatex: '\\Delta x = 10\\text{ m}',
            didacticNotes: [
              'También puede calcularse como la suma de desplazamientos de cada tramo: $\\Delta x = \\Delta x_A + \\Delta x_B + \\Delta x_C + \\Delta x_D = (+20\\text{ m}) + (+20\\text{ m}) + (0\\text{ m}) + (-30\\text{ m}) = 10\\text{ m}$.'
            ],
            keyTakeaway: 'El desplazamiento final neto es $\\Delta x = 10\\text{ m}$.'
          },
          {
            stepNumber: 2,
            title: 'Gráfico I — Cálculo de la distancia total recorrida (longitud de trayectoria)',
            explanation: 'La distancia total recorrida $L$ es una magnitud escalar estrictamente positiva que acumula todos los metros transitados por el móvil en sus avances y retrocesos:',
            formulaKatex: 'L = \\sum |\\Delta x_i| = |\\Delta x_A| + |\\Delta x_B| + |\\Delta x_C| + |\\Delta x_D|',
            substitutionKatex: 'L = |20\\text{ m}| + |20\\text{ m}| + |0\\text{ m}| + |-30\\text{ m}| = 20\\text{ m} + 20\\text{ m} + 0\\text{ m} + 30\\text{ m}',
            resultKatex: 'L = 70\\text{ m}',
            didacticNotes: [
              'Nótese la diferencia fundamental: mientras que el desplazamiento tiene en cuenta el sentido de retroceso cancelando posiciones ($\\Delta x = 10\\text{ m}$), la distancia mide el desgaste real o los pasos dados por el caminante ($L = 70\\text{ m}$).',
              'En términos integrales: $\\Delta x = \\int_0^{50} v(t)\\,dt = 10\\text{ m}$, mientras que $L = \\int_0^{50} |v(t)|\\,dt = 70\\text{ m}$.'
            ],
            keyTakeaway: 'La distancia total recorrida es $L = 70\\text{ m}$ frente a un desplazamiento neto de $\\Delta x = 10\\text{ m}$.'
          },
          {
            stepNumber: 3,
            title: 'Gráfico II — Desplazamiento final',
            explanation: 'El caminante del gráfico II empieza en $x = 4\\text{ m}$ y termina en $x = 1\\text{ m}$:',
            formulaKatex: '\\Delta x = x(140\\text{ s}) - x(0) = 1\\text{ m} - 4\\text{ m}',
            substitutionKatex: '\\Delta x = (+4) + (-3) + 0 + (-4)\\text{ m}',
            resultKatex: '\\Delta x = -3\\text{ m}',
            didacticNotes: [
              'La guía imprime $\\Delta x = 3\\text{ m}$. Es una errata de signo: como la posición final ($1\\text{ m}$) es menor que la inicial ($4\\text{ m}$), el desplazamiento es negativo.',
              'El signo indica que el caminante terminó $3\\text{ m}$ hacia el sentido negativo del eje respecto de donde empezó.'
            ],
            keyTakeaway: 'Gráfico II: $\\Delta x = -3\\text{ m}$ (la guía omite el signo).'
          },
          {
            stepNumber: 4,
            title: 'Gráfico II — Distancia total recorrida',
            explanation: 'Sumamos los módulos de los desplazamientos de cada tramo:',
            formulaKatex: 'L = |\\Delta x_A| + |\\Delta x_B| + |\\Delta x_C| + |\\Delta x_D|',
            substitutionKatex: 'L = |+4\\text{ m}| + |-3\\text{ m}| + |0| + |-4\\text{ m}| = 4 + 3 + 0 + 4',
            resultKatex: 'L = 11\\text{ m}',
            didacticNotes: [
              'Coincide con la respuesta de la guía: $L = 11\\text{ m}$.'
            ],
            keyTakeaway: 'Gráfico II: $L = 11\\text{ m}$ y $\\Delta x = -3\\text{ m}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) Ecuaciones horarias por tramos:\nTramo A (0 < t < 10 s): $x_A(t) = 2\\text{ m/s} \\cdot t$\nTramo B (10 s < t < 30 s): $x_B(t) = 20\\text{ m} + 1\\text{ m/s} \\cdot (t - 10\\text{ s})$\nTramo C (30 s < t < 40 s): $x_C(t) = 40\\text{ m}$\nTramo D (40 s < t < 50 s): $x_D(t) = 40\\text{ m} - 3\\text{ m/s} \\cdot (t - 40\\text{ s})$\nb) Velocidades escalonadas: $v_A = 2\\text{ m/s}$, $v_B = 1\\text{ m/s}$, $v_C = 0\\text{ m/s}$, $v_D = -3\\text{ m/s}$.\nc) Desplazamiento final neto: $\\Delta x = 10\\text{ m}$; Distancia total recorrida: $L = 70\\text{ m}$.\nGráfico II:\na) $x_A(t) = 4\\text{ m} + 0{,}1\\text{ m/s} \\cdot t$; $x_B(t) = 8\\text{ m} - 0{,}15\\text{ m/s} \\cdot (t - 40\\text{ s})$; $x_C(t) = 5\\text{ m}$; $x_D(t) = 5\\text{ m} - 0{,}2\\text{ m/s} \\cdot (t - 120\\text{ s})$\nb) $v_A = 0{,}1\\text{ m/s}$, $v_B = -0{,}15\\text{ m/s}$, $v_C = 0$, $v_D = -0{,}2\\text{ m/s}$.\nc) $\\Delta x = -3\\text{ m}$ (la guía imprime 3 m: falta el signo); $L = 11\\text{ m}$.',
      katex: '\\text{I: } \\Delta x = 10\\text{ m}, \\; L = 70\\text{ m}; \\quad \\text{II: } \\Delta x = -3\\text{ m}, \\; L = 11\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "En problemas de tramos múltiples: la distancia total recorrida es la suma de los valores ABSOLUTOS de los desplazamientos ($d = \\sum |\\Delta x_i|$). En cambio, la posición final es la suma algebraica con signo.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "En problemas de tramos múltiples: la distancia total recorrida es la suma de los valores ABSOLUTOS de los desplazamientos ($d = \\sum |\\Delta x_i|$). En cambio, la posición final es la suma algebraica con signo.",
    },
    referenceFormula: {
      formula: "x(t) = x_0 + v \\cdot (t - t_0), \\quad d_{\\text{total}} = \\sum |\\Delta x_i|",
      title: "Ecuaciones de MRU por Tramos y Distancia Total",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Restar trayectos al calcular la distancia recorrida",
        mistakeType: "Error Frecuente",
        explanation: "Restar el tramo de regreso al calcular la distancia. La distancia siempre acumula longitud positiva ($d \\ge 0$).",
      },
      {
        title: "Discontinuidades en las gráficas horarias",
        mistakeType: "Error en Gráficos",
        explanation: "Dibujar saltos verticales en la gráfica de posición $x(t)$. La posición es una función CONTINUA del tiempo.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-03-1",
        author: "Federico Almada",
        university: "UTN FRBA",
        timeAgo: "hace 5 días",
        question: "¿La velocidad media puede ser cero aunque se haya caminado mucho?",
        votes: 22,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "Sí. Si el caminante regresa al punto de partida, $\\Delta x = 0$, por lo que su velocidad media es exactamente $0\\text{ m/s}$, a pesar de que la rapidez media es positiva.",
            votes: 31,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-04',
    unitId: 'cinematica',
    number: 4,
    title: 'Móvil con Desaceleración y Doble Pasaje ante Observador',
    shortTitle: 'MRUV con doble pasaje por punto',
    shortSummary: 'Móvil lanzado a 100 m/s con frenado de 10 m/s² pasa dos veces ante un observador en 4 s; hallar instante, posición y alcance.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['MRUV', 'Desaceleración Constante', 'Simetría Parabólica', 'Vértice de Alcance Máximo'],
    statement: `Un móvil se dispara hacia la derecha con velocidad inicial de módulo 100 m/s. El movimiento es rectilíneo y la aceleración es de 10 m/s² hacia la izquierda. Un observador lo ve pasar primero hacia la derecha y luego hacia la izquierda en un lapso de 4 segundos. Determine:
a) el instante en que el observador ve pasar el móvil por primera vez;
b) la posición del móvil en ese instante;
c) el alcance máximo logrado por el móvil.`,
    strategy: {
      phenomenon: 'MRUV con frenado y retorno: el móvil pasa dos veces por el observador en forma simétrica respecto del instante $t_v$ en que se anula su velocidad ($v = 0$).',
      referenceSystem: 'Eje $+x$ hacia la derecha, origen $x_0 = 0$ en el disparo, $v_0 = +100\\text{ m/s}$ y aceleración constante $a = -10\\text{ m/s}^2$.',
      roadmap: 'Hallar $t_v$ con $v(t_v) = 0$ → usar simetría $t_{1,2} = t_v \\mp \\Delta t/2$ → evaluar $x(t_1)$ para el observador y $x(t_v)$ para el alcance máximo.',
    },
    initialData: [
      {
        label: 'Velocidad inicial de disparo',
        symbol: 'v_0',
        value: '100',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad de salida en el origen x0 = 0 m en t = 0 s, dirigida hacia el semieje positivo (+x).',
        mentionInStatement: 'velocidad inicial de módulo 100 m/s'
      },
      {
        label: 'Aceleración hacia la izquierda',
        symbol: 'a',
        value: '-10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración constante de módulo 10 m/s² orientada hacia la izquierda (signo negativo en el sistema adoptado).',
        mentionInStatement: 'aceleración es de 10 m/s² hacia la izquierda'
      },
      {
        label: 'Lapso entre ambos pasajes',
        symbol: '\\Delta t',
        value: '4',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo temporal total transcurrido entre el primer avistamiento (hacia la derecha) y el segundo (hacia la izquierda en retroceso).',
        mentionInStatement: 'lapso de 4 segundos'
      }
    ],
    simulation: {
      type: 'decelerating-car-observer',
      initialSpeed: 100,
      deceleration: 10,
      observerPosition: 480
    },
    glossary: [
      {
        symbol: 'v_0',
        name: 'Velocidad inicial',
        value: '+100 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad del móvil al pasar por el origen de coordenadas hacia la derecha.'
      },
      {
        symbol: 'a',
        name: 'Aceleración constante',
        value: '-10 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Tasa constante de frenado que disminuye la rapidez del móvil hasta invertir su marcha.'
      },
      {
        symbol: '\\Delta t',
        name: 'Lapso entre pasajes',
        value: '4 s',
        colorKey: 'time',
        status: 'Dato inicial',
        description: 'Tiempo transcurrido entre los dos instantes en que el móvil pasa por delante del observador.'
      },
      {
        symbol: 't_v',
        name: 'Instante de detención (vértice)',
        value: '10 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo en el cual la velocidad se anula y el móvil invierte su sentido de avance.'
      },
      {
        symbol: 't_1',
        name: 'Instante del primer pasaje',
        value: '8 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Momento en que el móvil pasa frente al observador viajando hacia la derecha (v = +20 m/s).'
      },
      {
        symbol: 't_2',
        name: 'Instante del segundo pasaje',
        value: '12 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Momento en que el móvil pasa frente al observador en retroceso hacia la izquierda (v = -20 m/s).'
      },
      {
        symbol: 'x_{\\text{obs}}',
        name: 'Posición del observador',
        value: '480 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Coordenada sobre la recta donde se encuentra apostado el observador.'
      },
      {
        symbol: 'x_{\\max}',
        name: 'Alcance máximo alcanzado',
        value: '500 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Punto más alejado del origen alcanzado por el móvil antes de retroceder.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Instante del Primer Pasaje frente al Observador (t1)',
        questionPrompt: 'Determine el instante en que el observador ve pasar el móvil por primera vez.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación de Velocidad y Tiempo de Frenado en el Vértice',
            explanation: 'En un movimiento rectilíneo uniformemente variado (MRUV), la velocidad en cualquier instante está dada por $v(t) = v_0 + a t$. El móvil alcanza su punto de máxima elongación horizontal cuando su velocidad instantánea se anula:',
            formulaKatex: 'v(t_v) = v_0 + a \\cdot t_v = 0',
            substitutionKatex: '100\\text{ m/s} + (\\textcolor{#f87171}{-10\\text{ m/s}^2}) \\cdot t_v = 0 \\implies t_v = \\frac{100}{10} = \\mathbf{\\textcolor{#f59e0b}{10\\text{ s}}}',
            resultKatex: 't_v = 10\\text{ s}',
            didacticNotes: [
              'A los 10 segundos el móvil se detiene instantáneamente e invierte el sentido de su movimiento para acelerar hacia la izquierda.',
              'La gráfica de posición $x(t)$ es una parábola cuadrática cóncava hacia abajo cuyo vértice se ubica exactamente en $t = 10\\text{ s}$.'
            ],
            keyTakeaway: 'El móvil se detiene momentáneamente e invierte el sentido a los tv = 10 s.'
          },
          {
            stepNumber: 2,
            title: 'Deducción de los Instantes por Simetría Temporal',
            explanation: 'Por la simetría de la parábola respecto a la recta vertical $t = t_v$, los dos instantes $t_1$ (ida hacia la derecha) y $t_2$ (vuelta hacia la izquierda) en los que el móvil ocupa la misma posición espacial equidistan del instante del vértice:',
            formulaKatex: 't_1 = t_v - \\frac{\\Delta t}{2}, \\quad t_2 = t_v + \\frac{\\Delta t}{2}',
            substitutionKatex: 't_1 = \\textcolor{#f59e0b}{10\\text{ s}} - \\frac{\\textcolor{#38bdf8}{4\\text{ s}}}{2} = 10 - 2 = \\mathbf{\\textcolor{#34d399}{8\\text{ s}}}',
            resultKatex: 't_1 = 8\\text{ s} \\quad (t_2 = 12\\text{ s})',
            didacticNotes: [
              'El observador ve pasar al móvil a los 8 segundos (con velocidad $v = 100 - 10(8) = +20\\text{ m/s}$).',
              'El móvil sigue avanzando durante 2 segundos más hasta frenar en $t = 10\\text{ s}$, y tarda 2 segundos adicionales en regresar a la misma posición ($t_2 = 12\\text{ s}$, con $v = -20\\text{ m/s}$).',
              'El lapso entre ambos pasajes es exactamente $\\Delta t = 12 - 8 = 4\\text{ s}$, verificando el dato del enunciado.'
            ],
            keyTakeaway: 'El observador ve pasar el móvil por primera vez en t1 = 8 s.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Posición del Móvil y del Observador en ese Instante (x)',
        questionPrompt: 'Determine la posición del móvil en ese instante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en la Ecuación Horaria de Posición',
            explanation: 'La ley horaria de la posición para un MRUV con $x_0 = 0\\text{ m}$ es:',
            formulaKatex: 'x(t) = v_0 \\cdot t + \\frac{1}{2} a \\cdot t^2',
            substitutionKatex: 'x(8\\text{ s}) = (\\textcolor{#38bdf8}{100\\text{ m/s}}) \\cdot (\\textcolor{#34d399}{8\\text{ s}}) + \\frac{1}{2} (\\textcolor{#f87171}{-10\\text{ m/s}^2}) \\cdot (\\textcolor{#34d399}{8\\text{ s}})^2 = 800 - 5 \\cdot 64 = 800 - 320 = \\mathbf{\\textcolor{#34d399}{480\\text{ m}}}',
            resultKatex: 'x = 480\\text{ m}',
            didacticNotes: [
              'A los 8 segundos, el móvil se encuentra a 480 metros del origen.',
              'Esta coordenada $x = 480\\text{ m}$ representa la posición fija en la que está ubicado el observador.'
            ],
            keyTakeaway: 'La posición del móvil al pasar frente al observador es x = 480 m.'
          },
          {
            stepNumber: 2,
            title: 'Verificación en el Segundo Pasaje (t = 12 s)',
            explanation: 'Comprobamos que en el instante de retorno $t_2 = 12\\text{ s}$ la posición coincida exactamente:',
            formulaKatex: 'x(12\\text{ s}) = 100 \\cdot (12) - 5 \\cdot (12)^2 = 1200 - 5 \\cdot 144 = 1200 - 720 = 480\\text{ m}',
            substitutionKatex: 'x(12\\text{ s}) = \\mathbf{\\textcolor{#34d399}{480\\text{ m}}}',
            resultKatex: 'x(12) = 480\\text{ m}',
            didacticNotes: [
              'Ambos instantes arrojan rigurosamente la misma coordenada espacial $x = 480\\text{ m}$, confirmando la precisión analítica del modelo.'
            ],
            keyTakeaway: 'Se verifica que en t2 = 12 s el móvil vuelve a estar en x = 480 m.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Alcance Máximo Logrado por el Móvil (x_max)',
        questionPrompt: 'Determine el alcance máximo logrado por el móvil.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación de la Posición en el Vértice (t = 10 s)',
            explanation: 'El alcance máximo se produce en el punto de retorno, donde la velocidad instantánea es nula ($t_v = 10\\text{ s}$):',
            formulaKatex: 'x_{\\max} = x(t_v) = v_0 \\cdot t_v + \\frac{1}{2} a \\cdot t_v^2',
            substitutionKatex: 'x_{\\max} = 100 \\cdot (\\textcolor{#f59e0b}{10\\text{ s}}) - 5 \\cdot (\\textcolor{#f59e0b}{10\\text{ s}})^2 = 1000 - 5 \\cdot 100 = 1000 - 500 = \\mathbf{\\textcolor{#34d399}{500\\text{ m}}}',
            resultKatex: 'x_{\\max} = 500\\text{ m}',
            didacticNotes: [
              'El móvil avanza 20 metros más allá de la posición del observador (desde los 480 m hasta los 500 m) antes de detenerse.',
              'Coincide con la respuesta oficial de la guía: c) xmax = 500 m.'
            ],
            keyTakeaway: 'El alcance máximo alcanzado por el móvil es xmax = 500 m.'
          },
          {
            stepNumber: 2,
            title: 'Verificación Eliminando el Tiempo de las Ecuaciones del MRUV',
            explanation: 'Podemos verificar el alcance máximo sustituyendo el tiempo $t = (v_f - v_0)/a$ de $v(t) = v_0 + a t$ dentro de $x(t) = x_0 + v_0 t + \\frac{1}{2} a t^2$ (Resumen, pág. 6), lo que arroja la relación algebraica derivada $v_f^2 - v_0^2 = 2 \\cdot a \\cdot \\Delta x$:',
            formulaKatex: 'v_f^2 - v_0^2 = 2 \\cdot a \\cdot \\Delta x \\implies 0^2 - (100)^2 = 2 \\cdot (-10) \\cdot x_{\\max}',
            substitutionKatex: '-10000 = -20 \\cdot x_{\\max} \\implies x_{\\max} = \\frac{-10000}{-20} = \\mathbf{\\textcolor{#34d399}{500\\text{ m}}}',
            resultKatex: 'x_{\\max} = 500\\text{ m}',
            didacticNotes: [
              'Esta relación no es fórmula primaria del Resumen: surge de eliminar $t$ entre las dos ecuaciones horarias del MRUV (pág. 6) y confirma $x_{\\max} = 500\\text{ m}$.'
            ],
            keyTakeaway: 'La sustitución de $t$ entre $v(t)$ y $x(t)$ corrobora que $x_{\\max} = 500\\text{ m}$.'
          },
          {
            stepNumber: 3,
            title: 'Gráfico Cartesiano Interactivo x(t) y Recta Secante del Observador',
            explanation: 'La siguiente curva representa la parábola de posición del móvil $x(t) = 100t - 5t^2$ junto con la recta horizontal $x_{\\text{obs}} = 480\\text{ m}$. Los puntos de corte ocurren en $t = 8\\text{ s}$ y $t = 12\\text{ s}$, con el vértice en $(10\\text{ s}, 500\\text{ m})$:',
            formulaKatex: 'x(t) = 100t - 5t^2 \\quad \\cap \\quad x = 480\\text{ m}',
            graph: {
              title: 'Curva Horaria de Posición x(t) y Línea de Referencia del Observador',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 14,
              yMin: 0,
              yMax: 550,
              curves: [
                {
                  id: 'trajectory',
                  name: 'Posición del móvil x(t) = 100t - 5t²',
                  color: '#38bdf8',
                  katexFormula: 'x(t) = 100t - 5t^2',
                  fn: (time: number) => 100 * time - 5 * time * time,
                },
                {
                  id: 'observer',
                  name: 'Posición fija del observador x = 480 m',
                  color: '#fbbf24',
                  katexFormula: 'x_{\\text{obs}} = 480\\text{ m}',
                  dashed: true,
                  fn: () => 480,
                },
              ],
              keyPoints: [
                {
                  t: 8,
                  val: 480,
                  label: '🚩 1er Pasaje (8s, 480m)',
                  color: '#38bdf8',
                },
                {
                  t: 10,
                  val: 500,
                  label: '🛑 Vértice Alcance Máx (10s, 500m)',
                  color: '#f43f5e',
                },
                {
                  t: 12,
                  val: 480,
                  label: '🚩 2do Pasaje (12s, 480m)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'Arrastra el cursor o usa los botones de puntos notables para explorar la posición en cualquier instante.',
              'Se aprecia nítidamente la simetría respecto del eje de simetría $t = 10\\text{ s}$.'
            ],
            keyTakeaway: 'La parábola corta a la recta secante x = 480 m en t = 8 s y t = 12 s.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El observador ve pasar el móvil por primera vez a los t1 = 8 s (y por segunda vez en retroceso a los t2 = 12 s).\nb) La posición del móvil en ese instante es x = 480 m (coordenada fija donde se encuentra el observador).\nc) El alcance máximo logrado por el móvil antes de invertir su sentido de marcha es xmax = 500 m (a los 10 s).',
      katex: 't_1 = 8\\text{ s}, \\quad x = 480\\text{ m}, \\quad x_{\\max} = 500\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Al resolver la ecuación cuadrática $x(t) = x_{\\text{obs}}$, se obtienen DOS instantes $t_1$ y $t_2$. Ambos son físicamente reales: corresponden al pasaje de ida (velocidad positiva) y al pasaje de vuelta (velocidad negativa tras frenar e invertir el sentido).",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Al resolver la ecuación cuadrática $x(t) = x_{\\text{obs}}$, se obtienen DOS instantes $t_1$ y $t_2$. Ambos son físicamente reales: corresponden al pasaje de ida (velocidad positiva) y al pasaje de vuelta (velocidad negativa tras frenar e invertir el sentido).",
    },
    referenceFormula: {
      formula: "x(t) = x_0 + v_0 t + \\frac{1}{2} a t^2, \\quad v(t) = v_0 + a t",
      title: "Ecuaciones Horarias Canónicas de MRUV",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Descartar la segunda raíz temporal",
        mistakeType: "Pérdida del 50% de Puntaje",
        explanation: "Descartar $t_2$ creyendo que solo hay un pasaje, ignorando que el móvil desacelera, se detiene y regresa pasando nuevamente frente al observador.",
      },
      {
        title: "Omitir el signo negativo de la aceleración",
        mistakeType: "Error de Signo Crítico",
        explanation: "Poner $a = +10\\text{ m/s}^2$ cuando el móvil está frenando, lo que cambia la parábola a convexa y elimina el vértice de retorno.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-04-1",
        author: "Sebastián Quiroga",
        university: "UTN FRBA",
        timeAgo: "hace 1 semana",
        question: "¿Qué velocidad tiene el móvil en el segundo pasaje?",
        votes: 19,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Por la simetría de la parábola $x(t)$ respecto de $t = 10\\text{ s}$, tiene exactamente la misma rapidez pero con signo contrario: $v(t_2) = -v(t_1)$.",
            votes: 28,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-05',
    unitId: 'cinematica',
    number: 5,
    title: 'Partícula en Movimiento Rectilíneo a partir de Gráfica v(t) con Inversión de Sentido',
    shortTitle: 'Gráfica v(t) e inversión de marcha',
    shortSummary: 'Desde el gráfico v(t) de una partícula que parte en x = -5 m, hallar alejamiento izquierdo, cruce por cero, a(4 s) y x(t).',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['MRUV', 'Gráfica v(t)', 'Interpretación Gráfica', 'Inversión de Marcha', 'Integración Cinemática'],
    statement: `El gráfico de la figura representa la velocidad de una partícula que se mueve sobre el eje x (positivo hacia la derecha). En el instante t = 0 la partícula se encuentra 5 metros a la izquierda del origen.
a) Indique el desplazamiento máximo alcanzado por la partícula a la izquierda del origen.
b) ¿En qué instante pasa por x = 0?
c) ¿Cuál es su aceleración para t = 4 s?
d) Grafique la posición x(t) como función del tiempo.`,
    strategy: {
      phenomenon: 'MRUV reconstruido desde gráfica recta $v(t)$: la pendiente da la aceleración constante $a$ y la condición inicial $x_0 = -5\\text{ m}$ completa la parábola horaria $x(t)$.',
      referenceSystem: 'Eje $+x$ a la derecha, origen $x = 0$, posición inicial $x_0 = -5\\text{ m}$ y $v_0 = -3\\text{ m/s}$ en $t = 0$.',
      roadmap: 'Leer pendiente $a$ en $v(t)$ → armar $x(t)$ y evaluar el mínimo en $v = 0$ ($t = 3\\text{ s}$) → resolver $x(t) = 0$ y trazar la parábola.',
    },
    initialData: [
      {
        label: 'Posición inicial en t = 0',
        symbol: 'x_0',
        value: '-5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El enunciado fija que en t = 0 la partícula se halla 5 metros a la izquierda del origen sobre el eje x.',
        mentionInStatement: '5 metros a la izquierda del origen'
      },
      {
        label: 'Velocidad inicial leída del gráfico',
        symbol: 'v_0',
        value: '-3',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'La ordenada al origen de la recta v(t) en t = 0 s corresponde a v = -3 m/s (movimiento hacia la izquierda).',
        mentionInStatement: 't = 0'
      },
      {
        label: 'Instante de detención momentánea',
        symbol: 't_{v=0}',
        value: '3',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'El corte de la recta de velocidad con el eje temporal ocurre en t = 3 s, donde v = 0 y la partícula invierte su sentido.',
        mentionInStatement: 'El gráfico de la figura'
      }
    ],
    glossary: [
      {
        symbol: 'x(t)',
        name: 'Ecuación horaria de posición',
        description: 'Parábola que describe la posición en cada instante: x(t) = -5 - 3t + 0,5t².',
        value: 'x(t) = -5 - 3t + 0,5t² (m)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v(t)',
        name: 'Ecuación de velocidad',
        description: 'Recta con pendiente positiva que describe la velocidad: v(t) = -3 + 1·t.',
        value: 'v(t) = -3 + t (m/s)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'a',
        name: 'Aceleración constante',
        description: 'Pendiente de la recta de velocidad en el gráfico: a = Δv / Δt.',
        value: '+1,0 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\Delta x',
        name: 'Desplazamiento máximo a la izquierda',
        description: 'Posición extrema a la izquierda respecto al origen (x = -9,5 m en t = 3 s).',
        value: '-9,5 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'particle-velocity-graph',
      x0: -5,
      v0: -3,
      a: 1
    },
    sections: [
      {
        letter: 'a',
        title: 'Resolución de a) Desplazamiento máximo alcanzado a la izquierda del origen',
        questionPrompt: 'Indique el desplazamiento máximo alcanzado por la partícula a la izquierda del origen.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deducción de la aceleración a partir de la gráfica v(t)',
            explanation: 'En el gráfico cartesiano suministrado en la guía, la función velocidad $v(t)$ es una línea recta que pasa por los puntos $(0\\text{ s}, -3\\text{ m/s})$ y $(3\\text{ s}, 0\\text{ m/s})$. La pendiente de dicha recta es la aceleración constante del movimiento:',
            formulaKatex: 'a = \\frac{\\Delta v}{\\Delta t} = \\frac{v(3\\text{ s}) - v(0)}{3\\text{ s} - 0\\text{ s}} = \\frac{0 - (-3\\text{ m/s})}{3\\text{ s}} = \\frac{3\\text{ m/s}}{3\\text{ s}} = 1\\text{ m/s}^2',
            resultKatex: 'a = 1\\text{ m/s}^2',
            didacticNotes: [
              'La aceleración es positiva ($+1\\text{ m/s}^2$) y constante.',
              'La ecuación horaria de la velocidad queda: $v(t) = -3\\text{ m/s} + 1\\text{ m/s}^2 \\cdot t$.'
            ],
            keyTakeaway: 'La aceleración es constante con valor $a = 1\\text{ m/s}^2$.'
          },
          {
            stepNumber: 2,
            title: 'Construcción de la ecuación horaria de posición x(t)',
            explanation: 'Integrando la velocidad con la condición inicial $x(0) = -5\\text{ m}$ (5 metros a la izquierda del origen):',
            formulaKatex: 'x(t) = x_0 + v_0 \\cdot t + \\frac{1}{2} a \\cdot t^2',
            substitutionKatex: 'x(t) = \\textcolor{#fbbf24}{-5\\text{ m}} + (\\textcolor{#38bdf8}{-3\\text{ m/s}}) \\cdot t + \\frac{1}{2} (\\textcolor{#34d399}{1\\text{ m/s}^2}) \\cdot t^2',
            resultKatex: 'x(t) = -5 - 3t + 0{,}5 t^2 \\quad (\\text{m})',
            didacticNotes: [
              'Al ser el término cuadrático positivo ($+0{,}5$), la gráfica $x(t)$ es una parábola cóncava hacia arriba (con vértice mínimo).'
            ],
            keyTakeaway: 'La ecuación de posición es $x(t) = -5 - 3t + 0{,}5 t^2$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo del desplazamiento máximo a la izquierda',
            explanation: 'Mientras la velocidad sea negativa ($t < 3\\text{ s}$), la partícula se desplaza hacia la izquierda alejándose aún más del origen. En $t = 3\\text{ s}$, la velocidad se anula ($v = 0$), alcanzando su punto de máximo retroceso antes de comenzar a moverse hacia la derecha:',
            formulaKatex: 'x(3\\text{ s}) = -5 - 3(3) + 0{,}5(3)^2',
            substitutionKatex: 'x(3\\text{ s}) = -5 - 9 + 0{,}5 \\cdot 9 = -14 + 4{,}5 = \\mathbf{\\textcolor{#f87171}{-9{,}5\\text{ m}}}',
            resultKatex: '\\Delta x = -9{,}5\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la guía: $\\Delta x = -9,5\\text{ m}$.',
              'El enunciado utiliza "desplazamiento a la izquierda del origen" como la coordenada de posición extrema respecto de $x = 0$ ($x - 0 = -9{,}5\\text{ m}$).',
              'El desplazamiento neto realizado desde $t = 0$ hasta $t = 3\\text{ s}$ fue de $\\Delta x_{0\\to 3} = x(3) - x(0) = -9{,}5 - (-5) = -4{,}5\\text{ m}$ (el área bajo el triángulo de velocidad entre $0$ y $3\\text{ s}$).'
            ],
            keyTakeaway: 'El desplazamiento máximo alcanzado a la izquierda del origen es $\\Delta x = -9{,}5\\text{ m}$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de b) Instante en que pasa por x = 0',
        questionPrompt: '¿En qué instante pasa por x = 0?',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la ecuación de corte con el origen',
            explanation: 'Igualamos la ecuación de posición a cero para encontrar las raíces temporales:',
            formulaKatex: 'x(t) = 0{,}5 t^2 - 3t - 5 = 0 \\iff t^2 - 6t - 10 = 0',
            substitutionKatex: 't = \\frac{-(-6) \\pm \\sqrt{(-6)^2 - 4(1)(-10)}}{2(1)} = \\frac{6 \\pm \\sqrt{36 + 40}}{2} = \\frac{6 \\pm \\sqrt{76}}{2}',
            resultKatex: 't = 3 \\pm \\sqrt{19} \\approx 3 + 4{,}3589 = 7{,}36\\text{ s}',
            didacticNotes: [
              'La raíz negativa $t = 3 - 4{,}36 = -1{,}36\\text{ s}$ carece de sentido físico puesto que el movimiento inicia en $t = 0$.',
              'Por lo tanto, la partícula cruza el origen en sentido positivo en $t = 7{,}36\\text{ s}$, coincidiendo con la respuesta de cátedra de la UTN.'
            ],
            keyTakeaway: 'La partícula pasa por $x = 0$ en el instante $t = 7{,}36\\text{ s}$.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Resolución de c) Aceleración para t = 4 s',
        questionPrompt: '¿Cuál es su aceleración para t = 4 s?',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración en un Movimiento Rectilíneo Uniformemente Variado',
            explanation: 'Dado que la gráfica de velocidad $v(t)$ es una recta continua de pendiente constante $1\\text{ m/s}^2$, la derivada de la velocidad respecto del tiempo es invariable en todo el dominio temporal:',
            formulaKatex: 'a(t) = \\frac{dv}{dt} = \\text{constante} = 1\\text{ m/s}^2',
            substitutionKatex: 'a(4\\text{ s}) = \\mathbf{\\textcolor{#34d399}{1\\text{ m/s}^2}}',
            resultKatex: 'a = 1\\text{ m/s}^2',
            didacticNotes: [
              'En $t = 4\\text{ s}$, la velocidad de la partícula es $v(4\\text{ s}) = -3 + 1(4) = +1\\text{ m/s}$, es decir, ya está avanzando hacia la derecha, acelerada con $a = 1\\text{ m/s}^2$.'
            ],
            keyTakeaway: 'Para $t = 4\\text{ s}$, la aceleración es $a = 1\\text{ m/s}^2$.'
          }
        ]
      },
      {
        letter: 'd',
        title: 'Resolución de d) Gráfica de la posición x(t) como función del tiempo',
        questionPrompt: 'Grafique la posición x(t) como función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Construcción y análisis de la parábola x(t)',
            explanation: 'Puntos notables de la parábola $x(t) = -5 - 3t + 0{,}5 t^2$: ordenada al origen $(0\\text{ s}, -5\\text{ m})$, vértice mínimo $(3\\text{ s}, -9{,}5\\text{ m})$ donde $v = 0$, y raíz positiva $(7{,}36\\text{ s}, 0\\text{ m})$.',
            formulaKatex: 'x(t) = 0{,}5 t^2 - 3t - 5',
            graph: {
              title: 'Gráfica Posición vs Tiempo x(t) - Parábola de Concavidad Positiva',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 10,
              yMin: -11,
              yMax: 16,
              curves: [
                {
                  id: 'x_parabola',
                  name: 'x(t) = -5 - 3t + 0,5t²',
                  color: '#34d399',
                  fn: (t) => -5 - 3 * t + 0.5 * t * t,
                  katexFormula: 'x(t) = -5 - 3t + 0{,}5t^2'
                }
              ],
              keyPoints: [
                { t: 0, val: -5, label: 'x₀ = -5 m', color: '#fbbf24', katexCoords: '(0\\text{ s}, -5\\text{ m})' },
                { t: 3, val: -9.5, label: 'Vértice: x = -9,5 m (v = 0)', color: '#f87171', katexCoords: '(3\\text{ s}, -9{,}5\\text{ m})' },
                { t: 4, val: -9, label: 'x(4s) = -9 m', color: '#38bdf8', katexCoords: '(4\\text{ s}, -9\\text{ m})' },
                { t: 7.36, val: 0, label: 'Pasa por el origen x = 0', color: '#c084fc', katexCoords: '(7{,}36\\text{ s}, 0\\text{ m})' }
              ]
            },
            didacticNotes: [
              'Nótese cómo la pendiente de la recta tangente a la parábola es negativa en $0 \\le t < 3\\text{ s}$, se hace nula exactamente en el vértice en $t = 3\\text{ s}$ y luego se vuelve positiva y creciente para $t > 3\\text{ s}$.'
            ],
            keyTakeaway: 'La posición describe una parábola con vértice en $(3\\text{ s}, -9{,}5\\text{ m})$ y corte con el eje en $t = 7{,}36\\text{ s}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El desplazamiento máximo alcanzado a la izquierda del origen es $\\Delta x = -9{,}5\\text{ m}$ (en t = 3 s cuando v = 0).\nb) Pasa por x = 0 en el instante t = 7,36 s.\nc) Su aceleración en t = 4 s es a = 1 m/s².\nd) La gráfica x(t) es una parábola con vértice en (3 s, -9,5 m) y corte con el origen en t = 7,36 s.',
      katex: '\\Delta x = -9{,}5\\text{ m}, \\quad t = 7{,}36\\text{ s}, \\quad a = 1\\text{ m/s}^2'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "En el análisis de gráficos $v(t)$, el área geométrica con signo representa el desplazamiento $\\Delta x = \\int v\\,dt$. Las áreas por encima del eje $t$ suman posición hacia $+X$, y las áreas por debajo restan posición.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "En el análisis de gráficos $v(t)$, el área geométrica con signo representa el desplazamiento $\\Delta x = \\int v\\,dt$. Las áreas por encima del eje $t$ suman posición hacia $+X$, y las áreas por debajo restan posición.",
    },
    referenceFormula: {
      formula: "\\Delta x = \\int_{t_1}^{t_2} v(t)\\,dt = \\text{Área bajo la curva con signo}",
      title: "Integral Canónica de Velocidad e Interpretación Geométrica",
      canonPage: "Definición (no figura en el Resumen)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Sumar áreas por debajo del eje t como positivas para la posición",
        mistakeType: "Error de Signo",
        explanation: "Tratar todas las áreas como positivas al calcular $x(t)$. Si $v < 0$, el desplazamiento $\\Delta x$ es negativo y disminuye la posición.",
      },
      {
        title: "Confundir pendiente con área",
        mistakeType: "Error Conceptual",
        explanation: "La aceleración es la PENDIENTE de $v(t)$, mientras que el desplazamiento es el ÁREA.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-05-1",
        author: "Lucas Benavídez",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿En qué instante el móvil alcanza su posición más alejada a la izquierda del origen?",
        votes: 24,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "En el instante en que la velocidad se anula ($v = 0$, $t = 3\\text{ s}$), donde la recta $v(t)$ corta al eje $t$. Ojo: después la partícula avanza hacia la derecha sin límite, y desde $t \\approx 9{,}2\\text{ s}$ queda más lejos del origen que esos $9{,}5\\text{ m}$.",
            votes: 33,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-06',
    unitId: 'cinematica',
    number: 6,
    title: 'Bolita Disparada en Plano Inclinado: Deducción de la Ecuación Horaria y Vértice de Alcance',
    shortTitle: 'Bolita en plano inclinado',
    shortSummary: 'Se dispara una bolita sobre un plano inclinado y se da su gráfica x(t); deducir la ecuación horaria y el alejamiento máximo.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['MRUV', 'Plano Inclinado', 'Gráfica Parabólica x(t)', 'Condición de Vértice', 'Cinemática Inversa'],
    statement: `Se dispara una bolita sobre un plano inclinado un cierto ángulo respecto de la horizontal. La posición de la misma se expresa mediante la coordenada x medida sobre el plano inclinado con origen en la base del mismo. A partir del gráfico de dicha coordenada x(t) como función del tiempo, halle:
a) la ecuación de movimiento;
b) el máximo alejamiento del origen en sentido positivo.`,
    strategy: {
      phenomenon: 'Identificación de parámetros de un MRUV desde su parábola $x(t)$: ordenada al origen ($x_0$), pendiente nula en el vértice ($v(3\\text{ s}) = 0$) y raíz conocida ($x(7\\text{ s}) = 0$).',
      referenceSystem: 'Coordenada $x$ sobre el plano inclinado medida en centímetros desde la base ($x = 0$), positiva rampa arriba.',
      roadmap: 'Imponer $x(0) = 7\\text{ cm}$ y $v(3\\text{ s}) = 0$ ($v_0 = -3a$) → sustituir $x(7\\text{ s}) = 0$ para hallar $a$ y $v_0$ → evaluar $x(3\\text{ s})$.',
    },
    initialData: [
      {
        label: 'Posición de disparo en t = 0',
        symbol: 'x_0',
        value: '7',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Ordenada al origen del gráfico parabólico x(t), indicando que la bolita parte a 7 cm de la base del plano inclinado.',
        mentionInStatement: 'gráfico de dicha coordenada x(t)'
      },
      {
        label: 'Instante de la cúspide / vértice',
        symbol: 't_v',
        value: '3',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Línea de puntos vertical en la gráfica que señala el máximo de la parábola, donde la velocidad instantánea se anula (v = 0).',
        mentionInStatement: 'en sentido positivo'
      },
      {
        label: 'Instante de llegada a la base x = 0',
        symbol: 't_{\\text{base}}',
        value: '7',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Raíz del gráfico donde la curva corta al eje horizontal temporal x(7 s) = 0 cm.',
        mentionInStatement: 'origen en la base del mismo'
      }
    ],
    glossary: [
      {
        symbol: 'x(t)',
        name: 'Ecuación de movimiento sobre la rampa',
        description: 'Ecuación horaria que da la distancia a la base en cada instante: x(t) = 7 + 6t - t² (cm).',
        value: 'x(t) = 7 + 6t - 1t² (cm)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_0',
        name: 'Velocidad inicial de disparo rampa arriba',
        description: 'Velocidad tangente a la rampa en t = 0 deducida de las condiciones de contorno.',
        value: '+6,0 cm/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'a',
        name: 'Aceleración rampa abajo',
        description: 'Componente paralela de la aceleración constante producida por la gravedad y la inclinación.',
        value: '-2,0 cm/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'x_{\\max}',
        name: 'Máximo alejamiento del origen',
        description: 'Posición del vértice de la parábola en t = 3 s.',
        value: '16 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'inclined-plane-ball',
      x0: 7,
      v0: 6,
      a: -2
    },
    sections: [
      {
        letter: 'a',
        title: 'Resolución de a) Ecuación de movimiento',
        questionPrompt: 'A partir del gráfico de dicha coordenada x(t) como función del tiempo, halle la ecuación de movimiento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extracción de condiciones de contorno de la gráfica parabólica',
            explanation: 'Como $x(t)$ es un arco parabólico, el movimiento sobre el plano es un MRUV ($x(t) = x_0 + v_0 t + \\frac{1}{2}at^2$). Del gráfico leemos tres datos: $x(0) = 7\\text{ cm}$, vértice en $t = 3\\text{ s}$ ($v(3\\text{ s}) = 0$) y llegada a la base $x(7\\text{ s}) = 0\\text{ cm}$.',
            formulaKatex: 'x(0) = 7\\text{ cm}, \\quad v(3\\text{ s}) = 0, \\quad x(7\\text{ s}) = 0',
            didacticNotes: [
              'El hecho de que el vértice esté en $t = 3\\text{ s}$ significa que la recta tangente a la parábola en ese punto tiene pendiente horizontal cero.'
            ],
            keyTakeaway: 'Identificamos $x_0 = 7\\text{ cm}$, $v(3\\text{ s}) = 0$ y $x(7\\text{ s}) = 0$.'
          },
          {
            stepNumber: 2,
            title: 'Vinculación entre velocidad inicial y aceleración mediante el vértice',
            explanation: 'La derivada temporal de la posición es la velocidad $v(t) = v_0 + a \\cdot t$. Aplicando la condición de vértice en $t = 3\\text{ s}$:',
            formulaKatex: 'v(3\\text{ s}) = v_0 + a \\cdot (3\\text{ s}) = 0 \\implies v_0 = -3a',
            substitutionKatex: 'v_0 = -3a',
            resultKatex: 'v_0 = -3a',
            didacticNotes: [
              'Como la bolita fue disparada hacia arriba ($v_0 > 0$), la aceleración debe ser negativa ($a < 0$, apuntando hacia abajo de la rampa).'
            ],
            keyTakeaway: 'La velocidad inicial está ligada a la aceleración por $v_0 = -3a$.'
          },
          {
            stepNumber: 3,
            title: 'Determinación de la aceleración usando la llegada a la base x(7 s) = 0',
            explanation: 'Reemplazamos $t = 7\\text{ s}$, $x_0 = 7\\text{ cm}$ y $v_0 = -3a$ en la ecuación general de posición:',
            formulaKatex: 'x(7\\text{ s}) = 7 + v_0(7) + \\frac{1}{2} a (7)^2 = 0',
            substitutionKatex: '7 + (-3a)(7) + \\frac{49}{2} a = 0 \\implies 7 - 21a + 24{,}5 a = 0 \\implies 7 + 3{,}5 a = 0',
            resultKatex: 'a = -\\frac{7}{3{,}5} = -2\\text{ cm/s}^2',
            didacticNotes: [
              'Conocida la aceleración $a = -2\\text{ cm/s}^2$, el término cuadrático $\\frac{1}{2}a$ resulta exactamente $-1\\text{ cm/s}^2$.',
              'La velocidad inicial es $v_0 = -3(-2\\text{ cm/s}^2) = 6\\text{ cm/s}$.'
            ],
            keyTakeaway: 'La aceleración es $a = -2\\text{ cm/s}^2$ y la velocidad inicial es $v_0 = 6\\text{ cm/s}$.'
          },
          {
            stepNumber: 4,
            title: 'Ensamble de la ecuación horaria de movimiento',
            explanation: 'Sustituyendo los parámetros deducidos en la fórmula general:',
            formulaKatex: 'x(t) = x_0 + v_0 \\cdot t + \\frac{1}{2} a \\cdot t^2',
            substitutionKatex: 'x(t) = \\textcolor{#fbbf24}{7\\text{ cm}} + (\\textcolor{#38bdf8}{6\\text{ cm/s}}) \\cdot t - (\\textcolor{#34d399}{1\\text{ cm/s}^2}) \\cdot t^2',
            resultKatex: 'x(t) = 7\\text{ cm} + 6\\text{ cm/s}\\,t - 1\\text{ cm/s}^2\\,t^2',
            didacticNotes: [
              'Coincide letra por letra con la respuesta oficial de la guía: $x(t) = 7\\text{ cm} + 6\\text{ cm/s}\\,t - 1\\text{ cm/s}^2\\,t^2$.'
            ],
            keyTakeaway: 'La ecuación de movimiento es $x(t) = 7\\text{ cm} + 6\\text{ cm/s}\\,t - 1\\text{ cm/s}^2\\,t^2$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de b) Máximo alejamiento del origen en sentido positivo',
        questionPrompt: 'Halle el máximo alejamiento del origen en sentido positivo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la posición del vértice x_máx',
            explanation: 'El máximo alejamiento positivo sobre la rampa ocurre en el instante del vértice $t_v = 3\\text{ s}$, cuando la bolita se frena momentáneamente antes de caer rampa abajo:',
            formulaKatex: 'x_{\\max} = x(3\\text{ s}) = 7 + 6(3) - 1(3)^2',
            substitutionKatex: 'x_{\\max} = 7 + 18 - 9 = 7 + 9 = \\mathbf{\\textcolor{#f87171}{16\\text{ cm}}}',
            resultKatex: 'x_{\\max} = 16\\text{ cm}',
            graph: {
              title: 'Gráfica x(t) - Trayectoria Parabólica sobre el Plano Inclinado',
              xLabel: 't (s)',
              yLabel: 'x (cm)',
              tMin: 0,
              tMax: 8,
              yMin: 0,
              yMax: 18,
              curves: [
                {
                  id: 'x_ramp',
                  name: 'x(t) = 7 + 6t - t²',
                  color: '#34d399',
                  fn: (t) => Math.max(0, 7 + 6 * t - t * t),
                  katexFormula: 'x(t) = 7 + 6t - t^2'
                }
              ],
              keyPoints: [
                { t: 0, val: 7, label: 'Disparo: x₀ = 7 cm', color: '#fbbf24', katexCoords: '(0\\text{ s}, 7\\text{ cm})' },
                { t: 3, val: 16, label: 'Cúspide: x(máx) = 16 cm (v = 0)', color: '#f87171', katexCoords: '(3\\text{ s}, 16\\text{ cm})' },
                { t: 7, val: 0, label: 'Base del plano: x = 0 cm', color: '#38bdf8', katexCoords: '(7\\text{ s}, 0\\text{ cm})' }
              ]
            },
            didacticNotes: [
              'El resultado coincide exactamente con la respuesta oficial de la guía: $x_{\\max} = 16\\text{ cm}$.',
              'La bolita recorre hacia arriba $x_{\\max} - x_0 = 16 - 7 = 9\\text{ cm}$ antes de detenerse.',
              'Luego desciende los $16\\text{ cm}$ completos por la rampa hasta la base en $x = 0$, recorriendo una distancia total de $9 + 16 = 25\\text{ cm}$ en 7 segundos.'
            ],
            keyTakeaway: 'El máximo alejamiento del origen en sentido positivo es $x_{\\max} = 16\\text{ cm}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La ecuación de movimiento sobre el plano inclinado es:\nx(t) = 7 cm + 6 cm/s · t - 1 cm/s² · t²\nb) El máximo alejamiento del origen en sentido positivo es xmax = 16 cm (alcanzado a los t = 3 s en la cúspide del movimiento).',
      katex: 'x(t) = 7\\text{ cm} + 6\\text{ cm/s}\\,t - 1\\text{ cm/s}^2\\,t^2, \\quad x_{\\max} = 16\\text{ cm}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "En el plano inclinado, la aceleración efectiva a lo largo del plano es $a = -g \\sin\\theta$. La condición física del vértice de máxima altura es velocidad nula ($v = 0$), lo que permite calcular $t_{\\text{vértice}} = -v_0/a$.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "En el plano inclinado, la aceleración efectiva a lo largo del plano es $a = -g \\sin\\theta$. La condición física del vértice de máxima altura es velocidad nula ($v = 0$), lo que permite calcular $t_{\\text{vértice}} = -v_0/a$.",
    },
    referenceFormula: {
      formula: "v(t_v) = v_0 + a\\,t_v = 0 \\implies t_v = -\\frac{v_0}{a}, \\quad x_{\\text{máx}} = x(t_v)",
      title: "Condición de Vértice en MRUV: v = 0",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Usar g = 10 m/s² directa sin proyectar en el plano",
        mistakeType: "Error de Dinámica/Cinemática",
        explanation: "Olvidar multiplicar la gravedad por el seno del ángulo del plano inclinado ($a = g \\sin\\alpha$).",
      },
      {
        title: "Signo en la desaceleración de subida",
        mistakeType: "Error de Signo",
        explanation: "Si se adopta el sentido hacia arriba del plano como $+X$, la componente de la gravedad apunta hacia abajo, por lo que $a < 0$.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-06-1",
        author: "Mateo Rinaldi",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿El tiempo de subida es igual al tiempo de bajada?",
        votes: 17,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "Solo si se compara con el mismo punto. Sin rozamiento, la bolita tarda lo mismo en subir de $7$ a $16\\text{ cm}$ ($3\\text{ s}$) que en volver de $16$ a $7\\text{ cm}$ ($3\\text{ s}$, hasta $t = 6\\text{ s}$). Pero hasta la base baja $16\\text{ cm}$ y tarda $4\\text{ s}$, porque partió $7\\text{ cm}$ más arriba.",
            votes: 25,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-07',
    unitId: 'cinematica',
    number: 7,
    title: 'Encuentro de Dos Automóviles con Desfase Temporal en Sentido Contrario y Mismo Sentido',
    shortTitle: 'Encuentro de autos con desfase',
    shortSummary: 'Dos autos a 108 km/h y 72 km/h separados 5,4 km parten con 30 s de desfase; resolver encuentro en sentido opuesto e igual.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['MRU', 'Problemas de Encuentro', 'Desfase Temporal', 'Cambio de Unidades'],
    statement: `Dos automóviles se desplazan por una misma ruta. El automóvil 1 pasa por el mojón A con una velocidad de 108 km/h. Medio minuto después el automóvil 2 pasa por el mojón B con una velocidad de 72 km/h. Entre los mojones A y B hay una distancia de 5,4 km.
a) Suponiendo que marchan en sentido contrario, halle la posición y el instante del encuentro y la distancia recorrida por cada automóvil. Grafique para ambos móviles la posición $x(t)$ como función del tiempo.
b) Repita lo anterior suponiendo que ambos móviles marchan en el mismo sentido.`,
    strategy: {
      phenomenon: 'Encuentro de dos móviles en MRU con desfase temporal $\\Delta t = 30\\text{ s}$: igualamos $x_1(t_e) = x_2(t_e)$ usando la fórmula desplazada $x_2(t) = x_{02} + v_2(t - 30\\text{ s})$.',
      referenceSystem: 'Eje $+x$ desde el mojón $A$ ($x_0 = 0$) hacia el mojón $B$ ($x_{02} = 5400\\text{ m}$), cronómetro en $t = 0$ al pasar el auto $1$ por $A$ y velocidades en $\\text{m/s}$.',
      roadmap: 'Convertir velocidades a $\\text{m/s}$ → igualar $x_1(t_e) = x_2(t_e)$ con $v_2 < 0$ (sentido contrario) y luego con $v_2 > 0$ (mismo sentido) → evaluar $x_e$.',
    },
    initialData: [
      {
        label: 'Velocidad automóvil 1',
        symbol: 'v_1',
        value: '108',
        unit: 'km/h (30 m/s)',
        colorKey: 'velocity',
        whyThisData: 'Es la rapidez del automóvil 1 que pasa por el mojón A en t = 0 s. Al convertir a unidades SI dividiendo por 3.6: 108 / 3.6 = 30 m/s.',
        mentionInStatement: 'velocidad de 108 km/h'
      },
      {
        label: 'Velocidad automóvil 2',
        symbol: 'v_2',
        value: '72',
        unit: 'km/h (20 m/s)',
        colorKey: 'velocity',
        whyThisData: 'Es la rapidez del automóvil 2 que pasa por el mojón B. Al convertir al SI: 72 / 3.6 = 20 m/s.',
        mentionInStatement: 'velocidad de 72 km/h'
      },
      {
        label: 'Desfase temporal',
        symbol: 't_0',
        value: '30',
        unit: 's (0.5 min)',
        colorKey: 'time',
        whyThisData: 'Es el retraso en la partida del móvil 2 (medio minuto = 30 s). Su ecuación horaria solo es válida para t ≥ 30 s.',
        mentionInStatement: 'Medio minuto después'
      },
      {
        label: 'Distancia entre mojones',
        symbol: 'd',
        value: '5.4',
        unit: 'km (5400 m)',
        colorKey: 'distance',
        whyThisData: 'Distancia total entre los mojones A y B (5,4 km = 5400 m). Define la posición inicial del mojón B cuando A es el origen.',
        mentionInStatement: 'distancia de 5,4 km'
      }
    ],
    simulation: {
      type: 'car-encounter',
      distanceKm: 5.4,
      v1Kmh: 108,
      v2Kmh: 72,
      delaySeconds: 30,
    },
    glossary: [
      {
        symbol: 'v_1',
        name: 'Velocidad del Automóvil 1',
        value: '30 m/s (108 km/h)',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad constante del primer móvil partiendo del mojón A en t = 0.'
      },
      {
        symbol: 'v_2',
        name: 'Velocidad del Automóvil 2',
        value: '20 m/s (72 km/h)',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad constante del segundo móvil pasando por B en t = 30 s.'
      },
      {
        symbol: 'd',
        name: 'Distancia entre mojones A y B',
        value: '5400 m (5.4 km)',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Separación espacial inicial entre mojón A (x=0) y mojón B (x=5400 m).'
      },
      {
        symbol: '\\Delta t',
        name: 'Desfase de partida móvil 2',
        value: '30 s (0.5 min)',
        colorKey: 'time',
        status: 'Dato inicial',
        description: 'Retraso de medio minuto en el paso del automóvil 2 por el mojón B.'
      },
      {
        symbol: 't_{e1}',
        name: 'Instante de encuentro (sentido contrario)',
        value: '120 s (2 min)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo transcurrido desde que el auto 1 pasó por A hasta cruzarse en la ruta.'
      },
      {
        symbol: 'x_{e1}',
        name: 'Posición de encuentro (sentido contrario)',
        value: '3600 m (3.6 km)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Lugar del cruce medido desde el mojón A (a 3,6 km de A y 1,8 km de B).'
      },
      {
        symbol: 't_{e2}',
        name: 'Instante de alcance (mismo sentido)',
        value: '480 s (8 min)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo en que el auto 1 alcanza al auto 2 marchando ambos hacia delante.'
      },
      {
        symbol: 'x_{e2}',
        name: 'Posición de alcance (mismo sentido)',
        value: '14400 m (14.4 km)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Punto de la ruta donde el auto 1 sobrepasa al auto 2.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Encuentro en Sentido Contrario (Aproximación Mutua)',
        questionPrompt: 'Suponiendo que marchan en sentido contrario, halle la posición y el instante del encuentro y la distancia recorrida por cada automóvil.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Unidades y Planteo de Ecuaciones Horarias',
            explanation: 'Homogeneizamos unidades al Sistema Internacional (m, s): v1 = 108 / 3.6 = 30 m/s; v2 = 72 / 3.6 = 20 m/s; d = 5400 m; Δt = 30 s. Tomamos el origen x = 0 en el mojón A, con sentido positivo hacia B:',
            formulaKatex: '\\begin{cases} x_1(t) = 30 \\cdot t \\quad (t \\ge 0) \\\\ x_2(t) = 5400 - 20 \\cdot (t - 30) \\quad (t \\ge 30\\text{ s}) \\end{cases}',
            didacticNotes: [
              'El auto 2 viaja hacia la izquierda (hacia A), por eso su velocidad entra como -20 m/s.',
              'El término (t - 30) expresa que el auto 2 recién pasa por B en t = 30 s.'
            ],
            keyTakeaway: 'Ecuaciones: x₁(t) = 30t y x₂(t) = 5400 - 20(t - 30).'
          },
          {
            stepNumber: 2,
            title: 'Igualación de Posiciones y Cálculo del Instante te',
            explanation: 'En el encuentro x1(te) = x2(te):',
            formulaKatex: '30 t_e = 5400 - 20 t_e + 600 \\implies 50 t_e = 6000 \\implies t_e = \\frac{6000}{50} = \\mathbf{\\textcolor{#fbbf24}{120\\text{ s}}} = \\mathbf{\\textcolor{#fbbf24}{2\\text{ min}}}',
            resultKatex: 't_e = 120\\text{ s} = 2\\text{ min}',
            didacticNotes: [
              'Físicamente, a los 30 s el auto 1 recorrió 900 m, quedando 4500 m entre ambos. Como se acercan a una velocidad relativa de 30 + 20 = 50 m/s, tardan 4500 / 50 = 90 s adicionales en cruzarse: 30 + 90 = 120 s.'
            ],
            keyTakeaway: 'El instante de encuentro es te = 120 s = 2 min.'
          },
          {
            stepNumber: 3,
            title: 'Posición de Encuentro y Distancias Recorridas',
            explanation: 'Evaluamos la posición en $t_e = 120\\text{ s}$:',
            formulaKatex: 'x_e = x_1(120) = 30 \\cdot 120 = \\mathbf{\\textcolor{#38bdf8}{3600\\text{ m}}} = \\mathbf{\\textcolor{#38bdf8}{3,6\\text{ km}}}',
            substitutionKatex: 'd_1 = 3600\\text{ m} = 3,6\\text{ km}, \\quad d_2 = 20 \\cdot (120 - 30) = 20 \\cdot 90 = 1800\\text{ m} = 1,8\\text{ km}',
            resultKatex: 'x_e = 3,6\\text{ km}, \\quad d_1 = 3,6\\text{ km}, \\quad d_2 = 1,8\\text{ km}',
            didacticNotes: [
              'Nótese que $d_1 + d_2 = 3{,}6\\text{ km} + 1{,}8\\text{ km} = 5{,}4\\text{ km}$, lo que confirma que entre ambos cubrieron la totalidad de la separación inicial.'
            ],
            keyTakeaway: 'xe = 3,6 km; Auto 1 recorrió 3,6 km; Auto 2 recorrió 1,8 km.'
          },
          {
            stepNumber: 4,
            title: 'Confección del Gráfico de Posición x(t) en Sentido Contrario',
            explanation: 'Trazamos las rectas horarias en el plano $(t, x)$. El Auto 1 arranca en $t = 0$ desde el mojón A ($x = 0$) con pendiente positiva $v_1 = +30\\text{ m/s}$. El Auto 2 pasa por el mojón B ($x = 5400\\text{ m}$) a los $30\\text{ s}$ marchando en sentido contrario hacia la izquierda (pendiente negativa $v_2 = -20\\text{ m/s}$). Ambas rectas se intersecan en el punto de encuentro exacto $(120\\text{ s}, 3600\\text{ m})$.',
            formulaKatex: '\\begin{cases} x_1(t) = 30 \\cdot t \\\\ x_2(t) = 5400 - 20 \\cdot (t - 30) \\quad (t \\ge 30\\text{ s}) \\end{cases}',
            resultKatex: '(t_e, x_e) = (120\\text{ s}, \\; 3600\\text{ m}) = (2\\text{ min}, \\; 3,6\\text{ km})',
            graph: {
              title: 'Gráfico Oficial x(t): Encuentro de Automóviles en Sentido Contrario',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 150,
              yMin: 0,
              yMax: 6000,
              curves: [
                {
                  id: 'car1',
                  name: 'Auto 1 (Hacia B)',
                  color: '#ef4444',
                  katexFormula: 'x_1(t) = 30t',
                  fn: (t: number) => 30 * t,
                },
                {
                  id: 'car2',
                  name: 'Auto 2 (Hacia A)',
                  color: '#38bdf8',
                  katexFormula: 'x_2(t) = 5400 - 20(t - 30)',
                  fn: (t: number) => (t < 30 ? 5400 : 5400 - 20 * (t - 30)),
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Mojón A (0s, 0m)',
                  color: '#ef4444',
                },
                {
                  t: 30,
                  val: 5400,
                  label: 'Mojón B Auto 2 (30s, 5400m)',
                  color: '#38bdf8',
                },
                {
                  t: 120,
                  val: 3600,
                  label: '🚩 Encuentro (120s, 3600m)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'La pendiente de la curva de cada móvil representa directamente su velocidad (positiva hacia la derecha, negativa hacia la izquierda).',
              'Durante los primeros $30\\text{ s}$ el auto 2 aún no ha cruzado el mojón B.',
              'Usa el control de animación para ver a ambos autos aproximarse en el gráfico.'
            ],
            keyTakeaway: 'Las rectas de pendientes opuestas se cruzan en t = 120 s en la posición x = 3600 m.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Encuentro en el Mismo Sentido (Persecución y Alcance)',
        questionPrompt: 'Repita lo anterior suponiendo que ambos móviles marchan en el mismo sentido.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de Ecuaciones Horarias para Mismo Sentido (+X)',
            explanation: 'Si ambos marchan en el mismo sentido (hacia la derecha, alejándose de A):',
            formulaKatex: '\\begin{cases} x_1(t) = 30 \\cdot t \\\\ x_2(t) = 5400 + 20 \\cdot (t - 30) \\end{cases}',
            didacticNotes: [
              'Ahora el auto 2 se mueve hacia +X a 20 m/s desde el mojón B.',
              'Como el auto 1 es más rápido (30 m/s > 20 m/s), la velocidad relativa de alcance es 30 - 20 = 10 m/s.'
            ],
            keyTakeaway: 'Ecuaciones en persecución: x₁(t) = 30t y x₂(t) = 5400 + 20(t - 30).'
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Instante de Alcance y Posición Final',
            explanation: 'Igualamos $x_1(t_e) = x_2(t_e)$:',
            formulaKatex: '30 t_e = 5400 + 20 t_e - 600 \\implies 10 t_e = 4800 \\implies t_e = \\mathbf{\\textcolor{#fbbf24}{480\\text{ s}}} = \\mathbf{\\textcolor{#fbbf24}{8\\text{ min}}}',
            substitutionKatex: 'x_e = 30 \\cdot 480 = \\mathbf{\\textcolor{#38bdf8}{14400\\text{ m}}} = \\mathbf{\\textcolor{#38bdf8}{14,4\\text{ km}}}',
            resultKatex: 't_e = 8\\text{ min}, \\quad x_e = 14,4\\text{ km}',
            didacticNotes: [
              'A los $30\\text{ s}$, el auto 1 estaba en $x = 900\\text{ m}$ y el auto 2 en $x = 5400\\text{ m}$ (ventaja de $4500\\text{ m}$).',
              'Con una velocidad relativa de $10\\text{ m/s}$, el auto 1 tarda $4500 / 10 = 450\\text{ s}$ adicionales: $30 + 450 = 480\\text{ s} = 8\\text{ min}$.',
              'Distancia recorrida por auto 1: $d_1 = 14{,}4\\text{ km}$.',
              'Distancia recorrida por auto 2: $d_2 = 20 \\cdot 450 = 9000\\text{ m} = 9\\text{ km}$ ($5{,}4 + 9 = 14{,}4\\text{ km}$).'
            ],
            keyTakeaway: 'En el mismo sentido, se alcanzan a los 8 minutos en el km 14,4.'
          },
          {
            stepNumber: 3,
            title: 'Confección del Gráfico de Posición x(t) en el Mismo Sentido',
            explanation: 'Ambas rectas tienen pendiente positiva en el plano $(t, x)$. La recta del Auto 1 ($v_1 = +30\\text{ m/s}$) es más empinada que la del Auto 2 ($v_2 = +20\\text{ m/s}$). Aunque el Auto 2 sale con $5400\\text{ m}$ de ventaja en el mojón B, la recta del Auto 1 converge gradualmente hasta cortarla en el punto de alcance $(480\\text{ s}, 14400\\text{ m}) = (8\\text{ min}, 14{,}4\\text{ km})$.',
            formulaKatex: '\\begin{cases} x_1(t) = 30 \\cdot t \\\\ x_2(t) = 5400 + 20 \\cdot (t - 30) \\quad (t \\ge 30\\text{ s}) \\end{cases}',
            resultKatex: '(t_e, x_e) = (480\\text{ s}, \\; 14400\\text{ m}) = (8\\text{ min}, \\; 14,4\\text{ km})',
            graph: {
              title: 'Gráfico Oficial x(t): Alcance de Automóviles en el Mismo Sentido',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 540,
              yMin: 0,
              yMax: 16000,
              curves: [
                {
                  id: 'car1_same',
                  name: 'Auto 1 (30 m/s)',
                  color: '#ef4444',
                  katexFormula: 'x_1(t) = 30t',
                  fn: (t: number) => 30 * t,
                },
                {
                  id: 'car2_same',
                  name: 'Auto 2 (20 m/s)',
                  color: '#38bdf8',
                  katexFormula: 'x_2(t) = 5400 + 20(t - 30)',
                  fn: (t: number) => (t < 30 ? 5400 : 5400 + 20 * (t - 30)),
                },
              ],
              keyPoints: [
                {
                  t: 30,
                  val: 900,
                  label: 'Auto 1 en t=30s (900m)',
                  color: '#ef4444',
                },
                {
                  t: 30,
                  val: 5400,
                  label: 'Mojón B Auto 2 (30s, 5400m)',
                  color: '#38bdf8',
                },
                {
                  t: 480,
                  val: 14400,
                  label: '🚩 Alcance (480s, 14.4 km)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'Al tener mayor pendiente, la recta roja alcanza y supera a la recta celeste.',
              'A partir de los $480\\text{ s}$ el auto 1 pasa al frente y la distancia entre ambos vuelve a aumentar.',
              'Usa la barra temporal interactiva para comparar las posiciones simultáneas en cualquier instante del recorrido.'
            ],
            keyTakeaway: 'La recta de 30 m/s intersecta a la recta de 20 m/s a los 480 s (8 min) en el km 14.4.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) En sentido contrario: se encuentran a los 2 min (120 s) en el mojón km 3,6. El auto 1 recorre 3,6 km y el auto 2 recorre 1,8 km. b) En el mismo sentido: se alcanzan a los 8 min (480 s) en el mojón km 14,4.',
      katex: '\\text{a) } t_e = 2\\text{ min}, \\; x_e = 3,6\\text{ km}. \\quad \\text{b) } t_e = 8\\text{ min}, \\; x_e = 14,4\\text{ km}.'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "95% Extrema (Típico de Primer Parcial)",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Atención con el desfase temporal! Si el segundo móvil sale 30 segundos después, su ecuación horaria canónica se escribe con $(t - 30\\text{ s})$ para $t \\ge 30\\text{ s}$. Además, convierte siempre km/h a m/s dividiendo por 3,6.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Atención con el desfase temporal! Si el segundo móvil sale 30 segundos después, su ecuación horaria canónica se escribe con $(t - 30\\text{ s})$ para $t \\ge 30\\text{ s}$. Además, convierte siempre km/h a m/s dividiendo por 3,6.",
    },
    referenceFormula: {
      formula: "x_A(t_e) = x_B(t_e), \\quad x_B(t) = x_{0B} + v_B (t - \\Delta t)",
      title: "Condición de Encuentro Canónica y Desfase Temporal",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Poner (t + 30) en vez de (t - 30)",
        mistakeType: "Error de Desfase Temporal Crítico",
        explanation: "Sumar el retraso en vez de restarlo. Si un móvil sale más tarde, su reloj comenzó después, por lo que su tiempo efectivo de viaje es menor ($t - 30$).",
      },
      {
        title: "Operar km/h con segundos sin convertir",
        mistakeType: "Incompatibilidad de Unidades",
        explanation: "Sumar velocidades en km/h directamente con tiempos en segundos, arruinando todas las ecuaciones horarias.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-07-1",
        author: "Gonzalo Herrera",
        university: "UTN FRBA",
        timeAgo: "hace 1 día",
        question: "¿Qué pasa si el encuentro da un tiempo menor a 30 s?",
        votes: 27,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "Si la solución matemática diera $t_e < 30\\text{ s}$, sería una solución espuria no física, pues el móvil B todavía no había partido.",
            votes: 36,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-08',
    unitId: 'cinematica',
    number: 8,
    title: 'Persecución Policial: Moto Patrullera en Aceleración y Automóvil en Exceso de Velocidad',
    shortTitle: 'Persecución policial (MRU y MRUV)',
    shortSummary: 'Un auto a 100 km/h pasa ante una moto policial que acelera 12 s a 3 m/s² y sigue en MRU; hallar tiempo y distancia de alcance.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['MRU / MRUV', 'Persecución', 'Cambio de Régimen', 'Gráficos x(t)'],
    statement: `Un automóvil con exceso de velocidad viaja a 100 km/h y pasa frente a un patrullero en motocicleta que se encuentra detenido al costado de la ruta. El policía sale inmediatamente en su persecución, acelerando durante 12s a 3 m/s2 y continuando luego a velocidad constante.
a) Calcule la distancia que recorren ambos vehículos y el tiempo empleado por el policía en alcanzar el automóvil.
b) Confeccione el gráfico x(t) para ambos móviles.`,
    strategy: {
      phenomenon: 'Encuentro MRUV + MRU por tramos con continuidad: primero calculamos posición y velocidad policial a los $12\\text{ s}$ y luego empalmamos un MRU para igualar con el auto infractor.',
      referenceSystem: 'Origen $x = 0$ en el puesto policial, eje $+x$ en el sentido de marcha, $t = 0$ al pasar el automóvil ($v_{\\text{auto}} = 27{,}78\\text{ m/s}$).',
      roadmap: 'Calcular $v_{\\text{pol}}(12\\text{ s})$ y $x_{\\text{pol}}(12\\text{ s})$ → plantear $x_{\\text{pol}}(t)$ para $t > 12\\text{ s}$ → igualar con $x_{\\text{auto}}(t_e)$ y hallar $x_e$.',
    },
    initialData: [
      {
        label: 'Velocidad del automóvil infractor',
        symbol: 'v_{\\text{auto}}',
        value: '100',
        unit: 'km/h (27.78 m/s)',
        colorKey: 'velocity',
        whyThisData: 'Es la rapidez constante con la que el automóvil transita en MRU (100 / 3.6 = 27.78 m/s).',
        mentionInStatement: 'viaja a 100 km/h'
      },
      {
        label: 'Aceleración de la moto policial',
        symbol: 'a',
        value: '3',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración constante con la que el policía parte del reposo (v0 = 0 m/s) para iniciar la persecución.',
        mentionInStatement: 'acelerando durante 12s a 3 m/s2'
      },
      {
        label: 'Tiempo de aceleración policial',
        symbol: 't_1',
        value: '12',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Lapso de tiempo durante el cual la moto acelera antes de mantener su velocidad máxima constante (MRU).',
        mentionInStatement: 'durante 12s'
      }
    ],
    simulation: {
      type: 'police-chase',
      carSpeedKmh: 100,
      policeAccel: 3,
      policeAccelTime: 12,
    },
    glossary: [
      {
        symbol: 'v_{\\text{auto}}',
        name: 'Velocidad del automóvil',
        value: '27.78 m/s (100 km/h)',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad uniforme (MRU) del infractor.'
      },
      {
        symbol: 'a',
        name: 'Aceleración del policía',
        value: '3 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Aceleración constante de la moto durante el tramo acelerado.'
      },
      {
        symbol: 'v_{\\text{crucero}}',
        name: 'Velocidad máxima de la moto',
        value: '36 m/s (129.6 km/h)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'v = a · t1 = 3 · 12 = 36 m/s, velocidad que mantiene después de los 12 s.'
      },
      {
        symbol: 'd_1',
        name: 'Distancia recorrida por la moto en aceleración',
        value: '216 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'd = ½ · 3 · 12² = 216 m recorridos en los primeros 12 segundos.'
      },
      {
        symbol: 't_e',
        name: 'Instante de alcance',
        value: '26,27 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo total empleado por el policía en alcanzar al automóvil.'
      },
      {
        symbol: 'x_e',
        name: 'Distancia total recorrida al alcance',
        value: '729,7 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'xe = v_auto · te = 27,778 · 26,27 = 729,7 m.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo del Tiempo de Alcance y Distancia Recorrida',
        questionPrompt: 'Calcule la distancia que recorren ambos vehículos y el tiempo empleado por el policía en alcanzar el automóvil.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Unidades y Tramo de Aceleración Policial',
            explanation: 'Convertimos la velocidad del automóvil al SI: $v_{\\text{auto}} = 100 / 3{,}6 = 27{,}778\\text{ m/s}$. Para la motocicleta policial durante los primeros $12\\text{ s}$ (MRUV desde el reposo):',
            formulaKatex: 'v_{\\text{pol}}(12\\text{ s}) = a \\cdot t_1 = 3\\text{ m/s}^2 \\cdot 12\\text{ s} = 36\\text{ m/s}',
            substitutionKatex: 'x_{\\text{pol}}(12\\text{ s}) = \\frac{1}{2} a t_1^2 = \\frac{1}{2} \\cdot 3 \\cdot (12)^2 = \\mathbf{\\textcolor{#38bdf8}{216\\text{ m}}}',
            resultKatex: 'v_{\\text{pol}} = 36\\text{ m/s}, \\quad x_{\\text{pol}}(12\\text{ s}) = 216\\text{ m}',
            didacticNotes: [
              'En ese mismo instante $t = 12\\text{ s}$, el automóvil ya recorrió: $x_{\\text{auto}}(12) = 27{,}778 \\cdot 12 = 333{,}33\\text{ m}$.',
              'Como $x_{\\text{auto}}(12) > x_{\\text{pol}}(12)$, a los $12\\text{ s}$ el auto todavía le lleva $117{,}33\\text{ m}$ de ventaja, por lo que el alcance ocurre necesariamente en la segunda etapa (cuando el policía ya viaja a $36\\text{ m/s}$ constante).'
            ],
            keyTakeaway: 'A los 12 s la moto alcanza su velocidad máxima de 36 m/s en x = 216 m.'
          },
          {
            stepNumber: 2,
            title: 'Planteo de Ecuaciones para t > 12 s e Igualación de Posiciones',
            explanation: 'Para $t \\ge 12\\text{ s}$, la moto viaja en MRU a $36\\text{ m/s}$ partiendo desde $x = 216\\text{ m}$. Planteamos las ecuaciones horarias con origen común en $t = 0$:',
            formulaKatex: '\\begin{cases} x_{\\text{auto}}(t) = 27,778 \\cdot t \\\\ x_{\\text{pol}}(t) = 216 + 36 \\cdot (t - 12) = 36 \\cdot t - 216 \\end{cases}',
            substitutionKatex: '27,778 \\cdot t_e = 36 \\cdot t_e - 216 \\implies (36 - 27,778) \\cdot t_e = 216 \\implies 8,222 \\cdot t_e = 216',
            resultKatex: 't_e = \\frac{216}{8,222} = \\mathbf{\\textcolor{#fbbf24}{26,27\\text{ s}}}',
            didacticNotes: [
              'La velocidad relativa de acercamiento en la segunda etapa es $36 - 27{,}778 = 8{,}222\\text{ m/s}$.',
              'El tiempo adicional tras finalizar la aceleración es $\\Delta t = 117{,}33 / 8{,}222 = 14{,}27\\text{ s}$.',
              'Tiempo total: $t_e = 12 + 14{,}27 = 26{,}27\\text{ s}$.'
            ],
            keyTakeaway: 'El policía alcanza al infractor a los te = 26,27 s.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Distancia Total xe',
            explanation: 'Evaluamos la posición del encuentro con la velocidad del auto:',
            formulaKatex: 'x_e = v_{\\text{auto}} \\cdot t_e = (27,778\\text{ m/s}) \\cdot (26,27\\text{ s}) = \\mathbf{\\textcolor{#38bdf8}{729{,}7\\text{ m}}}',
            resultKatex: 'x_e = 729{,}7\\text{ m}',
            didacticNotes: [
              'Verificación con la moto: x_pol(26,27) = 216 + 36 · (26,27 - 12) = 216 + 36 · 14,27 = 216 + 513,7 = 729,7 m.',
              'La guía informa $t_e = 26{,}25\\text{ s}$ y $x_e = 729\\text{ m}$: son valores redondeados. Con $v = 100/3{,}6\\text{ m/s}$ exacto resulta $t_e = 216/8{,}222 = 26{,}27\\text{ s}$ y $x_e = 729{,}7\\text{ m}$.'
            ],
            keyTakeaway: 'Ambos vehículos recorren 729,7 metros desde el punto de partida.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Confección y Análisis del Gráfico de Posición x(t)',
        questionPrompt: 'Confeccione el gráfico x(t) para ambos móviles.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazado de las Curvas en el Plano Cartesiano (t, x)',
            explanation: 'Para el automóvil infractor, la gráfica $x_{\\text{auto}}(t)$ es una recta continua que parte del origen $(0,0)$ con pendiente constante $v = 27{,}78\\text{ m/s}$ (MRU). Para la moto policial, durante los primeros $12\\text{ s}$ describe una rama de parábola cóncava hacia arriba (MRUV con aceleración $a = 3\\text{ m/s}^2$), alcanzando $(12\\text{ s}, 216\\text{ m})$. A partir de ese instante continúa con una recta tangente de mayor pendiente ($36\\text{ m/s}$), cortando a la recta del auto en el punto de encuentro exacto $(26{,}27\\text{ s}, 729{,}7\\text{ m})$.',
            formulaKatex: '\\begin{cases} x_{\\text{auto}}(t) = 27,778 \\cdot t \\quad (\\text{Recta MRU}) \\\\ x_{\\text{pol}}(t) = \\begin{cases} 1,5 \\cdot t^2 & (0 \\le t \\le 12\\text{ s}) \\\\ 216 + 36(t - 12) & (t > 12\\text{ s}) \\end{cases} \\end{cases}',
            substitutionKatex: '\\text{Punto de Encuentro: } t_e = 26,27\\text{ s}, \\quad x_e = 729{,}7\\text{ m}',
            resultKatex: '(t_e, x_e) = (26,27\\text{ s}, \\; 729{,}7\\text{ m})',
            graph: {
              title: 'Gráfico Oficial x(t): Encuentro de Auto Infractor y Motocicleta Policial',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 30,
              yMin: 0,
              yMax: 850,
              curves: [
                {
                  id: 'car',
                  name: 'Auto Infractor (MRU)',
                  color: '#f59e0b',
                  katexFormula: 'x_{\\text{auto}} = 27,78 \\cdot t',
                  fn: (t: number) => 27.7778 * t,
                },
                {
                  id: 'police',
                  name: 'Patrullero Moto (MRUV + MRU)',
                  color: '#38bdf8',
                  katexFormula: 'x_{\\text{pol}}(t)',
                  fn: (t: number) => (t <= 12 ? 0.5 * 3 * t * t : 216 + 36 * (t - 12)),
                },
              ],
              keyPoints: [
                {
                  t: 12,
                  val: 216,
                  label: 'Tangencia: Fin aceleración (12s, 216m)',
                  color: '#38bdf8',
                },
                {
                  t: 12,
                  val: 333.33,
                  label: 'Auto a los 12s (333m)',
                  color: '#f59e0b',
                },
                {
                  t: 26.27,
                  val: 729.7,
                  label: '🚩 Alcance (26,27s, 729,7m)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'En el punto de cambio de régimen $t = 12\\text{ s}$ la parábola y la recta comparten la misma derivada ($v = 36\\text{ m/s}$), por lo que la curva es suave y sin vértices angulosos.',
              'Durante los primeros $26{,}27\\text{ s}$ la recta del auto está por encima de la curva de la moto; a partir de $t = 26{,}27\\text{ s}$ la moto toma la delantera.',
              'Usa el control deslizante y el botón de reproducción del gráfico interactivo para inspeccionar las posiciones en cualquier instante temporal.'
            ],
            keyTakeaway: 'La recta de velocidad constante de 36 m/s cruza a la recta del auto en (26,27 s, 729,7 m).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El policía tarda te = 26,27 s en alcanzar al automóvil y ambos recorren una distancia de xe = 729,7 m (la guía informa 26,25 s y 729 m, valores redondeados). b) Gráfico x(t) trazado interactivamente con la recta del infractor y la curva suave (parábola + recta tangente) del patrullero.',
      katex: 't_e = 26,27\\text{ s}, \\quad x_e = 729{,}7\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Cuando un móvil cambia de régimen (MRUV y después MRU), antes de igualar posiciones fijate en qué tramo ocurre el encuentro. Acá, a los $12\\text{ s}$ el auto lleva $117\\text{ m}$ de ventaja, así que el alcance ocurre en el tramo de MRU de la moto: $216 + 36(t - 12) = 27{,}78\\,t$.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Cuando un móvil cambia de régimen (MRUV y después MRU), antes de igualar posiciones fijate en qué tramo ocurre el encuentro. Acá, a los $12\\text{ s}$ el auto lleva $117\\text{ m}$ de ventaja, así que el alcance ocurre en el tramo de MRU de la moto: $216 + 36(t - 12) = 27{,}78\\,t$.",
    },
    referenceFormula: {
      formula: "x_{\\text{pol}}(t) = \\tfrac{1}{2} a t_1^2 + a t_1 (t - t_1) \\;\\; (t > t_1), \\quad x_{\\text{pol}}(t_e) = v_{\\text{auto}}\\, t_e",
      title: "Encuentro con Cambio de Régimen (MRUV + MRU)",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Igualar con la ecuación del MRUV sin verificar el tramo",
        mistakeType: "Error de Planteo",
        explanation: "Plantear $\\frac{1}{2} \\cdot 3\\, t^2 = 27{,}78\\, t$ da $t = 18{,}5\\text{ s}$, pero a esa altura la moto ya no acelera (solo lo hace hasta los $12\\text{ s}$). Esa solución no vale: hay que usar la ecuación del tramo de MRU.",
      },
      {
        title: "Creer que alcanzan a la misma velocidad",
        mistakeType: "Error Conceptual",
        explanation: "Asumir que para alcanzarlo el patrullero debe ir a la misma velocidad. Para alcanzarlo habiendo salido de cero, ¡debe superarlo en velocidad!",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-08-1",
        author: "Emiliano Rossi",
        university: "UTN FRBA",
        timeAgo: "hace 2 días",
        question: "¿Por qué no sirve la fórmula $t_e = 2v/a$?",
        votes: 15,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Porque supone que la moto acelera durante toda la persecución. Da $t_e = 2 \\cdot 27{,}78 / 3 = 18{,}5\\text{ s}$, más que los $12\\text{ s}$ de aceleración, así que no corresponde a este problema.",
            votes: 23,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-09',
    unitId: 'cinematica',
    number: 9,
    title: 'Automóvil en Frenado vs Ciclista en MRU: Análisis Físico del Doble Encuentro',
    shortTitle: 'Auto frenando vs ciclista en MRU',
    shortSummary: 'Un auto a 108 km/h frena a 1 m/s² al ver un ciclista a 18 km/h 200 m delante; hallar el primer encuentro y ver si hay segundo.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Cinemática)',
    difficulty: 'Típico de Parcial',
    tags: ['MRUV Frenado', 'MRU', 'Doble Encuentro', 'Condiciones de Borde', 'Trampa de Parcial'],
    statement: `Un automóvil va a una velocidad de 108 km/h en trayectoria rectilínea. En cierto instante el conductor observa, 200 m delante, que un ciclista circula en el mismo sentido con una velocidad de 18 km/h. Inmediatamente comienza a frenar con una desaceleración constante de 1 m/s2 hasta detenerse. a) Halle en qué instante y posición se produce el primer encuentro entre ambos móviles. b) Indique si hay un segundo encuentro y, en tal caso, halle el instante y la posición del mismo.`,
    strategy: {
      phenomenon: 'Encuentro MRUV (frenado hasta detenerse) vs MRU: la cuadrática da una raíz física ($t_{e1} = 10\\text{ s}$) y otra espuria ($40\\text{ s} > t_{\\text{stop}} = 30\\text{ s}$); el segundo encuentro real ocurre con el auto ya detenido.',
      referenceSystem: 'Origen $x = 0$ en el automóvil al iniciar el frenado ($t = 0$), eje $+x$ hacia el ciclista ($x_{0,\\text{bici}} = 200\\text{ m}$) y $a = -1\\text{ m/s}^2$.',
      roadmap: 'Pasar velocidades a $\\text{m/s}$ → igualar $x_{\\text{auto}}(t) = x_{\\text{bici}}(t)$ para $t_{e1}$ → hallar $t_{\\text{stop}}$ y $x_{\\text{stop}}$ → igualar $x_{\\text{bici}}(t_{e2}) = x_{\\text{stop}}$.',
    },
    initialData: [
      {
        label: 'Velocidad inicial del automóvil',
        symbol: 'v_{0,auto}',
        value: '108',
        unit: 'km/h (30 m/s)',
        colorKey: 'velocity',
        whyThisData: 'Rapidez del automóvil antes de aplicar los frenos. Convertida al SI dividiendo por 3,6: 108 / 3,6 = 30 m/s.',
        mentionInStatement: 'velocidad de 108 km/h'
      },
      {
        label: 'Separación inicial respecto al ciclista',
        symbol: 'd_0',
        value: '200',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia que separa al ciclista por delante del automóvil en t = 0 s. Si x_auto(0) = 0 m, entonces x_ciclista(0) = 200 m.',
        mentionInStatement: '200 m delante'
      },
      {
        label: 'Velocidad constante del ciclista',
        symbol: 'v_{bici}',
        value: '18',
        unit: 'km/h (5 m/s)',
        colorKey: 'velocity',
        whyThisData: 'Rapidez constante del ciclista en MRU en el mismo sentido que el auto. Convertida al SI: 18 / 3,6 = 5 m/s.',
        mentionInStatement: 'velocidad de 18 km/h'
      },
      {
        label: 'Desaceleración del automóvil',
        symbol: 'a_{auto}',
        value: '-1',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de frenado constante del auto, opuesta al sentido del movimiento (a = -1 m/s²), vigente hasta que v = 0.',
        mentionInStatement: 'desaceleración constante de 1 m/s2 hasta detenerse'
      }
    ],
    simulation: {
      type: 'car-bicycle-braking',
      carInitialSpeedKmh: 108,
      bikeInitialSpeedKmh: 18,
      initialSeparationMeters: 200,
      carDecel: -1
    },
    glossary: [
      {
        symbol: 'v_{0,auto}',
        name: 'Velocidad inicial del automóvil',
        value: '30 m/s (108 km/h)',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad inicial con la que el automóvil inicia el frenado en el origen x = 0 m.'
      },
      {
        symbol: 'v_{bici}',
        name: 'Velocidad del ciclista',
        value: '5 m/s (18 km/h)',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad rectilínea uniforme constante del ciclista.'
      },
      {
        symbol: 'x_{0,bici}',
        name: 'Posición inicial del ciclista',
        value: '200 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Ubicación espacial inicial del ciclista fijando x = 0 m en el auto.'
      },
      {
        symbol: 'a_{auto}',
        name: 'Aceleración de frenado',
        value: '-1 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Aceleración negativa constante impuesta por los frenos del automóvil.'
      },
      {
        symbol: 't_{\\text{stop}}',
        name: 'Tiempo de detención completa del auto',
        value: '30 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Instante exacto en que la velocidad del auto se anula (v = 0). A partir de allí queda quieto.'
      },
      {
        symbol: 'x_{\\text{stop}}',
        name: 'Posición de parada del auto',
        value: '450 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Lugar donde el automóvil se detiene definitivamente y permanece estacionado.'
      },
      {
        symbol: 't_{e1}',
        name: 'Instante del primer encuentro',
        value: '10 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Momento en que el automóvil que viene más rápido sobrepasa por primera vez al ciclista.'
      },
      {
        symbol: 'x_{e1}',
        name: 'Posición del primer encuentro',
        value: '250 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Coordenada sobre la ruta donde ocurre el primer cruce entre ambos vehículos.'
      },
      {
        symbol: 't_{e2}',
        name: 'Instante del segundo encuentro',
        value: '50 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Momento en que el ciclista, manteniendo sus 5 m/s, alcanza al automóvil detenido en 450 m (¡no es 40 s!).'
      },
      {
        symbol: 'x_{e2}',
        name: 'Posición del segundo encuentro',
        value: '450 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Coordenada sobre la ruta donde el ciclista pasa al automóvil detenido.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución del Primer Encuentro (te1, xe1)',
        questionPrompt: 'a) Halle en qué instante y posición se produce el primer encuentro entre ambos móviles.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Unidades al Sistema Internacional y Ecuaciones Horarias',
            explanation: 'Convertimos las velocidades dadas en km/h a m/s dividiendo por el factor 3,6:',
            formulaKatex: 'v_{0,auto} = \\frac{108}{3,6} = 30\\text{ m/s}, \\quad v_{bici} = \\frac{18}{3,6} = 5\\text{ m/s}',
            didacticNotes: [
              'Ecuación horaria del automóvil en MRUV: $x_{\\text{auto}}(t) = v_0\\, t + \\frac{1}{2} a t^2 = 30 t - 0{,}5 t^2$ (válida mientras $v \\ge 0$).',
              'Ecuación horaria del ciclista en MRU: $x_{\\text{bici}}(t) = x_{0,\\text{bici}} + v_{\\text{bici}}\\, t = 200 + 5 t$.'
            ],
            keyTakeaway: 'Ecuaciones: x_auto(t) = 30 t - 0,5 t² y x_bici(t) = 200 + 5 t.'
          },
          {
            stepNumber: 2,
            title: 'Condición de Encuentro y Ecuación Cuadrática',
            explanation: 'El encuentro ocurre cuando ambos móviles comparten exactamente la misma coordenada espacial: x_auto(t) = x_bici(t):',
            formulaKatex: '30 t - 0,5 t^2 = 200 + 5 t \\implies 0,5 t^2 - 25 t + 200 = 0 \\iff t^2 - 50 t + 400 = 0',
            substitutionKatex: 't = \\frac{50 \\pm \\sqrt{(-50)^2 - 4(1)(400)}}{2} = \\frac{50 \\pm \\sqrt{2500 - 1600}}{2} = \\frac{50 \\pm 30}{2}',
            resultKatex: 't_1 = 10\\text{ s}, \\quad t_2 = 40\\text{ s}',
            didacticNotes: [
              'La primera raíz es t₁ = (50 - 30)/2 = 10 s.',
              'En t = 10 s, el auto todavía se está moviendo hacia adelante a v(10) = 30 - 10 = 20 m/s > 5 m/s, sobrepasando al ciclista.',
              '¡Cuidado con la segunda raíz t = 40 s! Debemos verificar si el auto continúa en MRUV a los 40 s o si ya se detuvo antes.'
            ],
            keyTakeaway: 'El primer encuentro se produce a los t_e1 = 10 s.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Posición del Primer Encuentro (xe1)',
            explanation: 'Evaluamos t = 10 s en cualquiera de las ecuaciones de posición para corroborar:',
            formulaKatex: 'x_{e1} = x_{\\text{bici}}(10) = 200 + 5(10) = 250\\text{ m}',
            substitutionKatex: 'x_{\\text{auto}}(10) = 30(10) - 0,5(10)^2 = 300 - 50 = \\textcolor{#34d399}{\\mathbf{250\\text{ m}}}',
            resultKatex: 'x_{e1} = 250\\text{ m}',
            didacticNotes: [
              'Ambas ecuaciones arrojan de forma idéntica xe1 = 250 m.',
              'El auto recorrió 250 m y el ciclista avanzó 50 m desde su posición inicial de 200 m.'
            ],
            keyTakeaway: 'La posición del primer encuentro es xe1 = 250 m a los 10 s.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Análisis Físico de la Detención y Segundo Encuentro (te2, xe2)',
        questionPrompt: 'b) Indique si hay un segundo encuentro y, en tal caso, halle el instante y la posición del mismo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del Tiempo y Posición de Detención del Automóvil',
            explanation: 'El enunciado especifica explícitamente: "frena con una desaceleración constante de 1 m/s² hasta detenerse". Determinamos cuándo se anula su velocidad v(t) = 0:',
            formulaKatex: 'v(t_{\\text{stop}}) = v_0 + a \\cdot t_{\\text{stop}} = 30 - 1 \\cdot t_{\\text{stop}} = 0 \\implies t_{\\text{stop}} = 30\\text{ s}',
            substitutionKatex: 'x_{\\text{stop}} = 30(30) - 0,5(30)^2 = 900 - 450 = \\textcolor{#f87171}{\\mathbf{450\\text{ m}}}',
            resultKatex: 't_{\\text{stop}} = 30\\text{ s}, \\quad x_{\\text{stop}} = 450\\text{ m}',
            didacticNotes: [
              '¡A los 30 s el automóvil se frena totalmente en x = 450 m y queda detenido!',
              'El automóvil NO pone marcha atrás ni retrocede acelerando hacia la izquierda. La ecuación cuadrática x(t) = 30t - 0.5t² pierde validez física para t > 30 s.'
            ],
            keyTakeaway: 'A partir de t = 30 s, la posición del auto es constante: x_auto(t) = 450 m para todo t ≥ 30 s.'
          },
          {
            stepNumber: 2,
            title: 'Refutación de la Solución Espuria t = 40 s (La Clásica Trampa de Parcial)',
            explanation: 'Si un alumno utilizara ciegamente la segunda raíz de la ecuación cuadrática t = 40 s, cometería un error conceptual gravísimo:',
            formulaKatex: '\\text{Para } t = 40\\text{ s} > 30\\text{ s}, \\quad x_{\\text{parábola}}(40) = 30(40) - 0,5(40)^2 = 1200 - 800 = 400\\text{ m}',
            didacticNotes: [
              'A los 40 s la parábola matemática predice que el auto estaría retrocediendo marcha atrás a v = 30 - 40 = -10 m/s.',
              '¡Pero los autos reales no dan marcha atrás al frenar en un semáforo o ante un ciclista! Una vez detenidos, quedan en reposo.',
              'Por eso la cátedra UTN aclara enfáticamente en las respuestas oficiales: "te2 = 50 s (no es 40 s)"!'
            ],
            keyTakeaway: 'La raíz t = 40 s es matemáticamente válida para una parábola infinita pero físicamente imposible para un frenado real.'
          },
          {
            stepNumber: 3,
            title: 'Determinación Rigurosa del Segundo Encuentro Real',
            explanation: 'Dado que el automóvil permanece inmóvil en x = 450 m, el ciclista (que pedalea a 5 m/s constantes) alcanzará y pasará al auto detenido cuando su posición iguale los 450 m:',
            formulaKatex: 'x_{\\text{bici}}(t_{e2}) = 200 + 5 t_{e2} = 450\\text{ m}',
            substitutionKatex: '5 t_{e2} = 450 - 200 = 250 \\implies t_{e2} = \\frac{\\textcolor{#34d399}{250\\text{ m}}}{\\textcolor{#fbbf24}{5\\text{ m/s}}} = \\textcolor{#38bdf8}{\\mathbf{50\\text{ s}}}',
            resultKatex: 't_{e2} = 50\\text{ s}, \\quad x_{e2} = 450\\text{ m}',
            graph: {
              title: 'Gráfico Posición vs Tiempo: Auto en Frenado vs Ciclista',
              xLabel: 'Tiempo t (s)',
              yLabel: 'Posición x (m)',
              tMin: 0,
              tMax: 60,
              yMin: 0,
              yMax: 550,
              curves: [
                {
                  id: 'auto-pos',
                  name: 'Automóvil x_auto(t)',
                  color: '#ef4444',
                  fn: (t) => t <= 30 ? 30 * t - 0.5 * t * t : 450,
                  katexFormula: 'x(t) = 30t - 0,5t^2'
                },
                {
                  id: 'bici-pos',
                  name: 'Ciclista x_bici(t)',
                  color: '#34d399',
                  fn: (t) => 200 + 5 * t,
                  katexFormula: 'x(t) = 200 + 5t'
                }
              ],
              keyPoints: [
                { t: 10, val: 250, label: '1° Encuentro (10 s, 250 m)', color: '#facc15' },
                { t: 30, val: 450, label: 'Parada del auto (30 s, 450 m)', color: '#f87171' },
                { t: 50, val: 450, label: '2° Encuentro (50 s, 450 m)', color: '#38bdf8' }
              ]
            },
            didacticNotes: [
              'Sí hay un segundo encuentro: el ciclista sobrepasa al automóvil detenido a los 50 s de iniciado el movimiento.',
              'La posición del segundo encuentro es exactamente donde el auto quedó detenido: xe2 = 450 m.'
            ],
            keyTakeaway: 'El segundo encuentro ocurre a los te2 = 50 s en xe2 = 450 m.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El primer encuentro ocurre a los $t_{e1} = 10\\text{ s}$ en la posición $x_{e1} = 250\\text{ m}$ (mientras el auto frena y sobrepasa al ciclista).\nb) Sí hay un segundo encuentro: ocurre a los $t_{e2} = 50\\text{ s}$ en la posición $x_{e2} = 450\\text{ m}$, cuando el ciclista alcanza al automóvil que quedó detenido en dicha posición a los $30\\text{ s}$ (¡no a los $40\\text{ s}$!).',
      katex: 'x_{e1} = 250\\text{ m}, \\; t_{e1} = 10\\text{ s}; \\quad x_{e2} = 450\\text{ m}, \\; t_{e2} = 50\\text{ s} \\; (\\text{no es 40 s})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Antes de aceptar una raíz de la ecuación de encuentro, verificá que esté dentro del intervalo en que vale cada ecuación horaria. El auto frena solo hasta $t_{\\text{stop}} = 30\\text{ s}$ y después queda detenido en $450\\text{ m}$, así que la raíz $t = 40\\text{ s}$ no es física.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Antes de aceptar una raíz de la ecuación de encuentro, verificá que esté dentro del intervalo en que vale cada ecuación horaria. El auto frena solo hasta $t_{\\text{stop}} = 30\\text{ s}$ y después queda detenido en $450\\text{ m}$, así que la raíz $t = 40\\text{ s}$ no es física.",
    },
    referenceFormula: {
      formula: "x_{\\text{auto}}(t) = v_0 t + \\tfrac{1}{2} a t^2 \\;\\; (0 \\le t \\le t_{\\text{stop}} = -v_0/a), \\quad x_{\\text{auto}} = x_{\\text{stop}} \\;\\; (t > t_{\\text{stop}})",
      title: "Validez del MRUV de Frenado",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Aceptar la raíz t = 40 s",
        mistakeType: "Solución Espuria",
        explanation: "La ecuación $x = 30t - 0{,}5t^2$ supone que el auto sigue con $a = -1\\text{ m/s}^2$ después de detenerse, es decir, que retrocede. Para $t > 30\\text{ s}$ el auto está quieto en $450\\text{ m}$ y el segundo encuentro es a los $50\\text{ s}$.",
      },
      {
        title: "Error de signo en la desaceleración del auto",
        mistakeType: "Error de Signo",
        explanation: "Poner $+1/2 a t^2$ con $a > 0$ en vez de frenado con aceleración negativa hacia el sentido de marcha.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-09-1",
        author: "Valentina Morales",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿Qué representa la raíz t = 40 s?",
        votes: 18,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Es el instante en que la parábola $x = 30t - 0{,}5t^2$ vuelve a cortar la recta del ciclista. Pero esa parábola describe un auto que, después de detenerse a los $30\\text{ s}$, retrocede. Como el auto queda quieto en $450\\text{ m}$, el ciclista lo alcanza recién a los $50\\text{ s}$.",
            votes: 27,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-10',
    unitId: 'cinematica',
    number: 10,
    title: 'Encuentro de Dos Móviles y Máximo Alejamiento a Partir del Gráfico v(t)',
    shortTitle: 'Encuentro y gráfico v(t)',
    shortSummary: 'Dos móviles separados 30 m se analizan mediante sus curvas v(t); determinar posición e instante de encuentro y máximo de 2.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['MRUV Acelerado', 'MRUV Desacelerado', 'Gráfico v(t)', 'Encuentro', 'Vértice Parábola'],
    statement: `En el instante en que se acciona el cronómetro dos móviles se encuentran separados por una distancia de 30 m (el móvil 2 se encuentra delante del móvil 1). Considerando el origen de coordenadas en la posición inicial del móvil 1, halle, a partir de los datos que se pueden extraer del gráfico de la figura:
a) la posición e instante del encuentro;
b) el máximo alejamiento del origen que alcanza el móvil 2.
c) Confeccione el gráfico x(t) de la posición como función del tiempo.`,
    strategy: {
      phenomenon: 'Dos móviles en MRUV leídos desde sus rectas $v(t)$: las pendientes dan las aceleraciones $a_1, a_2$ y la condición de encuentro $x_1(t_e) = x_2(t_e)$ determina el cruce; el máximo alejamiento de $2$ ocurre cuando $v_2 = 0$.',
      referenceSystem: 'Origen $x = 0$ en la posición inicial del móvil $1$ ($x_{01} = 0$, $x_{02} = 30\\text{ m}$), eje $+x$ en el sentido inicial de avance y $t_0 = 0$.',
      roadmap: 'Leer pendientes $a_1, a_2$ y $v_{01}, v_{02}$ en $v(t)$ → armar $x_1(t), x_2(t)$ e igualarlas → hallar $t_{\\text{det}}$ donde $v_2 = 0$ y evaluar $x_{2\\text{máx}}$.',
    },
    initialData: [
      {
        label: 'Separación inicial entre móviles',
        symbol: 'd_0',
        value: '30',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia que separa al móvil 2 por delante del móvil 1 en $t = 0\\text{ s}$. Fijando el origen en el móvil 1, $x_{01} = 0\\text{ m}$ y $x_{02} = 30\\text{ m}$.',
        mentionInStatement: 'separados por una distancia de 30 m'
      },
      {
        label: 'Posición inicial del móvil 1',
        symbol: 'x_{01}',
        value: '0',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El enunciado instruye considerar el origen del sistema de coordenadas en la posición de partida del móvil 1.',
        mentionInStatement: 'origen de coordenadas en la posición inicial del móvil 1'
      },
      {
        label: 'Velocidad inicial del móvil 1',
        symbol: 'v_{01}',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Del gráfico $v(t)$, la recta correspondiente al móvil (1) parte del origen $(0\\text{ s}, 0\\text{ m/s})$, indicando que parte del reposo.',
        mentionInStatement: 'datos que se pueden extraer del gráfico de la figura'
      },
      {
        label: 'Aceleración del móvil 1',
        symbol: 'a_1',
        value: '2',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Pendiente de la recta (1) en el gráfico $v(t)$: pasa por $(0\\text{ s}, 0\\text{ m/s})$ y $(5\\text{ s}, 10\\text{ m/s})$, luego $a_1 = (10 - 0)/(5 - 0) = 2\\text{ m/s}^2$.',
        mentionInStatement: 'datos que se pueden extraer del gráfico de la figura'
      },
      {
        label: 'Velocidad inicial del móvil 2',
        symbol: 'v_{02}',
        value: '15',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Del gráfico $v(t)$, la recta del móvil (2) intersecta el eje vertical de ordenadas en $v_{02} = 15\\text{ m/s}$ en el instante $t = 0\\text{ s}$.',
        mentionInStatement: 'datos que se pueden extraer del gráfico de la figura'
      },
      {
        label: 'Aceleración del móvil 2',
        symbol: 'a_2',
        value: '-1',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Pendiente de la recta (2) en el gráfico $v(t)$: pasa por $(0\\text{ s}, 15\\text{ m/s})$ y $(5\\text{ s}, 10\\text{ m/s})$, luego $a_2 = (10 - 15)/(5 - 0) = -1\\text{ m/s}^2$.',
        mentionInStatement: 'datos que se pueden extraer del gráfico de la figura'
      }
    ],
    simulation: {
      type: 'two-cars-velocity-graph',
      initialSeparation: 30,
      a1: 2,
      v02: 15,
      a2: -1
    },
    glossary: [
      {
        symbol: 'x_{01}',
        name: 'Posición inicial del móvil 1',
        value: '0 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Coordenada del móvil 1 al encender el cronómetro, adoptada como origen del sistema.'
      },
      {
        symbol: 'x_{02}',
        name: 'Posición inicial del móvil 2',
        value: '30 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Coordenada inicial del móvil 2, ubicado a 30 m por delante del móvil 1.'
      },
      {
        symbol: 'v_{01}',
        name: 'Velocidad inicial del móvil 1',
        value: '0 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad de partida del móvil 1 leída directamente del gráfico v(t).'
      },
      {
        symbol: 'v_{02}',
        name: 'Velocidad inicial del móvil 2',
        value: '15 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad inicial con la que el móvil 2 avanza hacia la derecha.'
      },
      {
        symbol: 'a_1',
        name: 'Aceleración constante del móvil 1',
        value: '+2 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Pendiente positiva de la recta de velocidad v1(t).'
      },
      {
        symbol: 'a_2',
        name: 'Aceleración constante del móvil 2',
        value: '-1 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Pendiente negativa de la recta de velocidad v2(t) que indica desaceleración.'
      },
      {
        symbol: 't_e',
        name: 'Instante de encuentro',
        value: '11,7 s (11,71 s)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Instante en el cual el móvil 1 alcanza y sobrepasa al móvil 2: x1(te) = x2(te).'
      },
      {
        symbol: 'x_e',
        name: 'Posición del encuentro',
        value: '137,1 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Coordenada espacial común donde ambos móviles se cruzan respecto del origen.'
      },
      {
        symbol: 't_{\\text{det}}',
        name: 'Instante de detención del móvil 2',
        value: '15 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Instante en que se anula la velocidad del móvil 2 (v2 = 0) antes de invertir su marcha.'
      },
      {
        symbol: 'x_{2\\text{máx}}',
        name: 'Máximo alejamiento del móvil 2',
        value: '142,5 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota máxima alcanzada por el móvil 2 en sentido positivo del eje X.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución de a) Posición e Instante del Encuentro',
        questionPrompt: 'a) Halle la posición e instante del encuentro entre ambos móviles.',
        steps: [
          {
            stepNumber: 1,
            title: 'Lectura del Gráfico v(t) y Deducción de las Aceleraciones',
            explanation: 'En un gráfico de velocidad en función del tiempo $v(t)$, el movimiento con aceleración constante (MRUV) está representado por líneas rectas cuya pendiente equivale a la aceleración física $a = \\frac{\\Delta v}{\\Delta t}$.',
            formulaKatex: 'a_1 = \\frac{v_1(5) - v_1(0)}{5 - 0}, \\quad a_2 = \\frac{v_2(5) - v_2(0)}{5 - 0}',
            substitutionKatex: 'a_1 = \\frac{\\textcolor{#38bdf8}{10\\text{ m/s}} - \\textcolor{#38bdf8}{0\\text{ m/s}}}{\\textcolor{#fbbf24}{5\\text{ s}}} = \\mathbf{\\textcolor{#38bdf8}{+2\\text{ m/s}^2}}, \\quad a_2 = \\frac{\\textcolor{#38bdf8}{10\\text{ m/s}} - \\textcolor{#f59e0b}{15\\text{ m/s}}}{\\textcolor{#fbbf24}{5\\text{ s}}} = \\mathbf{\\textcolor{#f87171}{-1\\text{ m/s}^2}}',
            resultKatex: 'a_1 = 2\\text{ m/s}^2, \\quad a_2 = -1\\text{ m/s}^2',
            didacticNotes: [
              'El Móvil 1 acelera uniformemente aumentando su rapidez desde el reposo.',
              'El Móvil 2 frena uniformemente con aceleración negativa hacia el sentido contrario del movimiento.'
            ],
            keyTakeaway: 'Aceleraciones constantes deducidas de las pendientes: a₁ = +2 m/s² y a₂ = -1 m/s².'
          },
          {
            stepNumber: 2,
            title: 'Planteo de las Ecuaciones Horarias de Movimiento x₁(t) y x₂(t)',
            explanation: 'Adoptamos el sistema de referencia con origen en la posición inicial del Móvil 1 ($x_{01} = 0\\text{ m}$) y sentido positivo hacia la derecha. El Móvil 2 parte $30\\text{ m}$ por delante ($x_{02} = 30\\text{ m}$).',
            formulaKatex: '\\begin{cases} x_1(t) = x_{01} + v_{01} \\cdot t + \\frac{1}{2} a_1 t^2 \\\\ x_2(t) = x_{02} + v_{02} \\cdot t + \\frac{1}{2} a_2 t^2 \\end{cases}',
            substitutionKatex: '\\begin{cases} x_1(t) = 0 + 0 \\cdot t + \\frac{1}{2} (\\textcolor{#38bdf8}{2}) \\cdot t^2 = \\mathbf{\\textcolor{#38bdf8}{t^2}} \\\\ x_2(t) = \\textcolor{#f59e0b}{30} + \\textcolor{#f59e0b}{15} t + \\frac{1}{2} (\\textcolor{#f87171}{-1}) \\cdot t^2 = \\mathbf{\\textcolor{#f59e0b}{30 + 15 t - 0,5 t^2}} \\end{cases}',
            resultKatex: 'x_1(t) = t^2 \\quad [\\text{m}], \\quad x_2(t) = 30 + 15 t - 0,5 t^2 \\quad [\\text{m}]',
            didacticNotes: [
              'La posición del Móvil 1 es una parábola cóncava hacia arriba (acelerada).',
              'La posición del Móvil 2 es una parábola cóncava hacia abajo (desacelerada) que parte desde $30\\text{ m}$.'
            ],
            keyTakeaway: 'Ecuaciones horarias: x₁(t) = t² y x₂(t) = 30 + 15t - 0,5t².'
          },
          {
            stepNumber: 3,
            title: 'Condición de Encuentro y Resolución de la Ecuación Cuadrática',
            explanation: 'El encuentro ocurre en el instante $t_e$ en el cual ambos móviles comparten la misma posición espacial: $x_1(t_e) = x_2(t_e)$.',
            formulaKatex: 't_e^2 = 30 + 15 t_e - 0,5 t_e^2 \\implies 1,5 t_e^2 - 15 t_e - 30 = 0',
            substitutionKatex: 't_e^2 - 10 t_e - 20 = 0 \\implies t_e = \\frac{10 \\pm \\sqrt{(-10)^2 - 4(1)(-20)}}{2} = \\frac{10 \\pm \\sqrt{180}}{2} = 5 \\pm 3\\sqrt{5}',
            resultKatex: 't_e = 5 + 6,708 = \\mathbf{\\textcolor{#34d399}{11,71\\text{ s}}} \\approx 11,7\\text{ s}',
            didacticNotes: [
              'La solución con signo negativo $t = 5 - 6{,}708 = -1{,}71\\text{ s}$ es matemáticamente válida para las parábolas abstractas pero físicamente inadmisible al ser anterior a $t = 0\\text{ s}$.',
              'El encuentro se produce exactamente a los $t_e \\approx 11{,}7\\text{ s}$, coincidiendo con la respuesta de la guía oficial.'
            ],
            keyTakeaway: 'El instante de encuentro es te = 11,7 s.'
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Posición del Encuentro (xe)',
            explanation: 'Evaluamos la coordenada de encuentro sustituyendo $t_e = 11{,}708\\text{ s}$ (o el valor redondeado $11{,}7\\text{ s}$) en la ecuación de cualquiera de los dos móviles:',
            formulaKatex: 'x_e = x_1(t_e) = t_e^2',
            substitutionKatex: 'x_e = (\\textcolor{#fbbf24}{11,708\\text{ s}})^2 = 70 + 30\\sqrt{5} \\approx \\mathbf{\\textcolor{#38bdf8}{137,1\\text{ m}}}',
            resultKatex: 'x_e = 137,1\\text{ m}',
            didacticNotes: [
              'Verificación con la ecuación horaria del Móvil 2:',
              '$x_2(11{,}708) = 30 + 15(11{,}708) - 0{,}5(11{,}708)^2 = 30 + 175{,}62 - 68{,}54 = 137{,}08\\text{ m}$.',
              'Ambos móviles coinciden en la coordenada $x = 137{,}1\\text{ m}$.', 'La guía informa $x_e = 136{,}9\\text{ m}$ porque eleva al cuadrado el tiempo ya redondeado: $(11{,}7)^2 = 136{,}89$. Con $t_e = 5 + 3\\sqrt{5} = 11{,}708\\text{ s}$ exacto resulta $x_e = 70 + 30\\sqrt{5} = 137{,}08\\text{ m}$.'
            ],
            keyTakeaway: 'La posición de encuentro es xe = 137,1 m.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de b) Máximo Alejamiento del Origen del Móvil 2',
        questionPrompt: 'b) Halle el máximo alejamiento del origen que alcanza el móvil 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Física de Inversión del Sentido de Marcha (v₂ = 0)',
            explanation: 'El móvil 2 avanza inicialmente en sentido positivo pero su aceleración es negativa ($a_2 = -1\\text{ m/s}^2$), por lo que pierde velocidad hasta detenerse momentáneamente. En ese vértice de la parábola, alcanza su máximo alejamiento respecto del origen $x = 0$:',
            formulaKatex: 'v_2(t_{\\text{det}}) = 0 \\implies v_{02} + a_2 \\cdot t_{\\text{det}} = 0',
            substitutionKatex: '\\textcolor{#f59e0b}{15\\text{ m/s}} + (\\textcolor{#f87171}{-1\\text{ m/s}^2}) \\cdot t_{\\text{det}} = 0 \\implies t_{\\text{det}} = \\mathbf{\\textcolor{#fbbf24}{15\\text{ s}}}',
            resultKatex: 't_{\\text{det}} = 15\\text{ s}',
            didacticNotes: [
              'A los $15\\text{ s}$ el móvil 2 se detiene de forma instantánea. Para $t > 15\\text{ s}$, su velocidad se vuelve negativa ($v_2 < 0$) y comienza a retroceder acercándose al origen.'
            ],
            keyTakeaway: 'El móvil 2 alcanza su distancia máxima en t = 15 s cuando su velocidad instantánea es nula.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Posición Máxima x₂máx',
            explanation: 'Evaluamos la ecuación horaria de posición $x_2(t)$ en el instante de detención $t = 15\\text{ s}$:',
            formulaKatex: 'x_{2\\text{máx}} = x_2(15) = x_{02} + v_{02} \\cdot (15) + \\frac{1}{2} a_2 \\cdot (15)^2',
            substitutionKatex: 'x_{2\\text{máx}} = \\textcolor{#f59e0b}{30} + \\textcolor{#f59e0b}{15} \\cdot (\\textcolor{#fbbf24}{15}) - 0,5 \\cdot (\\textcolor{#fbbf24}{15})^2 = 30 + 225 - 112,5 = \\mathbf{\\textcolor{#34d399}{142,5\\text{ m}}}',
            resultKatex: 'x_{2\\text{máx}} = 142,5\\text{ m}',
            didacticNotes: [
              'Verificación eliminando $t$ entre $v_2(t) = v_{02} + a_2 t$ y $x_2(t)$ (pág. 6): sustituyendo $t = (0 - 15)/(-1) = 15\\text{ s}$ se obtiene $\\Delta x = \\frac{v^2 - v_0^2}{2 a} = \\frac{-225}{2(-1)} = 112{,}5\\text{ m} \\implies x_{2\\text{máx}} = 30 + 112{,}5 = 142{,}5\\text{ m}$.',
              'El resultado coincide rigurosamente con la respuesta oficial de la guía: x2max = 142,5 m.'
            ],
            keyTakeaway: 'El máximo alejamiento del móvil 2 es x₂máx = 142,5 m.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Resolución de c) Confección del Gráfico de Posición x(t)',
        questionPrompt: 'c) Confeccione el gráfico x(t) de la posición como función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazado y Análisis Cartesiano de las Curvas de Posición x(t)',
            explanation: 'Graficamos las funciones continuas de posición en el plano $(t, x)$ para $t \\in [0, 18\\text{ s}]$. La curva del Móvil 1 es una parábola cóncava hacia arriba que nace en $(0\\text{ s}, 0\\text{ m})$. La curva del Móvil 2 es una parábola cóncava hacia abajo que nace en $(0\\text{ s}, 30\\text{ m})$ y alcanza su vértice superior en $(15\\text{ s}, 142{,}5\\text{ m})$. Ambas trayectorias se intersectan en el punto de encuentro $(11{,}7\\text{ s}, 137{,}1\\text{ m})$.',
            formulaKatex: '\\begin{cases} x_1(t) = t^2 \\quad (\\text{Parábola convexa}) \\\\ x_2(t) = 30 + 15 t - 0,5 t^2 \\quad (\\text{Parábola cóncava con vértice en } t = 15\\text{ s}) \\end{cases}',
            resultKatex: '(t_e, x_e) = (11,7\\text{ s}, \\; 137,1\\text{ m}), \\quad (t_{\\text{vértice}}, x_{2\\text{máx}}) = (15\\text{ s}, \\; 142,5\\text{ m})',
            graph: {
              title: 'Gráfico Oficial x(t): Encuentro de Móvil 1 y Móvil 2',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 18,
              yMin: 0,
              yMax: 260,
              curves: [
                {
                  id: 'car1',
                  name: 'Móvil 1: x₁(t) = t²',
                  color: '#38bdf8',
                  katexFormula: 'x_1(t) = t^2',
                  fn: (time: number) => time * time,
                },
                {
                  id: 'car2',
                  name: 'Móvil 2: x₂(t) = 30 + 15t - 0,5t²',
                  color: '#f59e0b',
                  katexFormula: 'x_2(t) = 30 + 15t - 0,5t^2',
                  fn: (time: number) => 30 + 15 * time - 0.5 * time * time,
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Móvil 1 en Origen (0s, 0m)',
                  color: '#38bdf8',
                },
                {
                  t: 0,
                  val: 30,
                  label: 'Móvil 2 inicial (0s, 30m)',
                  color: '#f59e0b',
                },
                {
                  t: 5,
                  val: 25,
                  label: 'x₁(5) = 25m (Misma rapidez v=10)',
                  color: '#38bdf8',
                },
                {
                  t: 5,
                  val: 92.5,
                  label: 'x₂(5) = 92,5m (Máx separación Δx=67,5m)',
                  color: '#a78bfa',
                },
                {
                  t: 11.708,
                  val: 137.08,
                  label: '🚩 Cruce e Intersección (11,7s, 137,1m)',
                  color: '#34d399',
                },
                {
                  t: 15,
                  val: 142.5,
                  label: '🛑 Vértice Móvil 2 (15s, 142,5m)',
                  color: '#f87171',
                },
              ],
            },
            didacticNotes: [
              'En $t = 5\\text{ s}$, ambas curvas tienen exactamente la misma pendiente ($v_1 = v_2 = 10\\text{ m/s}$), por lo que las tangentes son paralelas y la distancia de separación entre móviles $\\Delta x(t) = x_2(t) - x_1(t)$ alcanza su máximo absoluto de $67{,}5\\text{ m}$.',
              'A partir de $t = 5\\text{ s}$, el Móvil 1 pasa a ser más veloz que el Móvil 2 ($v_1 > v_2$), reduciendo la brecha hasta darle alcance en $t = 11{,}7\\text{ s}$.',
              'Usa el cursor interactivo para explorar el valor numérico en cada segundo del movimiento.'
            ],
            keyTakeaway: 'Las parábolas intersectan en (11,7 s, 137,1 m) y la parábola 2 tiene vértice en (15 s, 142,5 m).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El instante de encuentro es te = 11,7 s y la posición del mismo es xe = 137,1 m (la guía informa 136,9 m porque eleva al cuadrado el tiempo redondeado 11,7 s).\nb) El máximo alejamiento respecto del origen alcanzado por el móvil 2 es x2máx = 142,5 m (en t = 15 s).\nc) Gráfico x(t) confeccionado interactivamente con ambas ramas parabólicas y sus puntos críticos.',
      katex: 't_e = 11,7\\text{ s}, \\quad x_e = 137,1\\text{ m}, \\quad x_{2\\text{máx}} = 142,5\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Distinguí dos preguntas. El máximo alejamiento de un móvil respecto del origen ocurre cuando su velocidad se anula ($v_2 = 0$, $t = 15\\text{ s}$). La máxima separación entre los dos móviles ocurre cuando sus velocidades se igualan ($v_1 = v_2$, $t = 5\\text{ s}$). El inciso b) pide lo primero.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Distinguí dos preguntas. El máximo alejamiento de un móvil respecto del origen ocurre cuando su velocidad se anula ($v_2 = 0$, $t = 15\\text{ s}$). La máxima separación entre los dos móviles ocurre cuando sus velocidades se igualan ($v_1 = v_2$, $t = 5\\text{ s}$). El inciso b) pide lo primero.",
    },
    referenceFormula: {
      formula: "v_2(t^*) = v_{02} + a_2 t^* = 0 \\implies x_{2\\,\\text{máx}} = x_2(t^*)",
      title: "Máximo Alejamiento del Origen: v = 0",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Confundir alejamiento del origen con separación entre móviles",
        mistakeType: "Error de Interpretación",
        explanation: "Plantear $v_1 = v_2$ ($t = 5\\text{ s}$) da la máxima separación entre los móviles ($67{,}5\\text{ m}$), no el máximo alejamiento del móvil 2 respecto del origen, que ocurre cuando $v_2 = 0$ ($t = 15\\text{ s}$, $x_2 = 142{,}5\\text{ m}$).",
      },
      {
        title: "Confundir el instante de encuentro con el de máximo alejamiento",
        mistakeType: "Error Conceptual",
        explanation: "En el encuentro $x_1 = x_2$ (separación nula). En el máximo alejamiento la separación es la mayor posible.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-10-1",
        author: "Patricio Sosa",
        university: "UTN FRBA",
        timeAgo: "hace 6 días",
        question: "¿Cómo se ve el máximo alejamiento en el gráfico v(t)?",
        votes: 21,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "Depende de qué alejamiento. El del móvil 2 respecto del origen está donde la recta (2) corta el eje $t$ ($t = 15\\text{ s}$). El cruce de las rectas (1) y (2) ($t = 5\\text{ s}$) marca otra cosa: la máxima separación entre los móviles; desde ahí el móvil 1 empieza a descontar distancia.",
            votes: 30,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-11',
    unitId: 'cinematica',
    number: 11,
    title: 'Tiro Vertical desde Móvil en Movimiento: Globo Aerostático en Ascenso',
    shortTitle: 'Tiro vertical desde globo móvil',
    shortSummary: 'Desde un globo a 240 m que sube a 6 m/s se suelta un objeto sin rozamiento; hallar altura máxima, posición del globo y x(t).',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Tiro Vertical', 'Inercia de la Velocidad', 'Globo Aerostático', 'Caída Libre'],
    statement: `Desde un globo aerostático que está a 240 m de altura y asciende con una velocidad de 6 m/s se deja caer un objeto. Suponiendo nulo el rozamiento con el aire,
a) calcule la altura máxima alcanzada por el objeto y la posición del globo en ese instante;
b) grafique las posiciones del globo y del objeto como funciones del tiempo.`,
    strategy: {
      phenomenon: 'Tiro vertical desde plataforma en ascenso: por inercia, al soltarse el objeto conserva la velocidad ascendente del globo ($v_0 = +6\\text{ m/s}$) y sigue un MRUV con $a = -g$, mientras el globo mantiene MRU.',
      referenceSystem: 'Origen $y = 0$ en el piso, eje $+y$ vertical hacia arriba, $y_0 = 240\\text{ m}$ en $t = 0$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $t_{\\text{sub}}$ imponiendo $v_{\\text{obj}}(t_{\\text{sub}}) = 0$ → evaluar $y_{\\text{obj}}(t_{\\text{sub}})$ y $y_G(t_{\\text{sub}})$ → trazar parábola y recta en $(t, y)$.',
    },
    initialData: [
      {
        label: 'Altura inicial del globo',
        symbol: 'y_0',
        value: '240',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la cota de desprendimiento vertical (y0 = 240 m) donde el objeto se separa de la canastilla del globo.',
        mentionInStatement: 'está a 240 m de altura'
      },
      {
        label: 'Velocidad de ascenso del globo',
        symbol: 'v_0',
        value: '6',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Por principio de inercia de Galileo, al soltar un objeto desde un transporte que se mueve a 6 m/s hacia arriba, el objeto hereda dicha velocidad inicial v0 = +6 m/s.',
        mentionInStatement: 'asciende con una velocidad de 6 m/s'
      }
    ],
    simulation: {
      type: 'hot-air-balloon',
      balloonHeightInitial: 240,
      balloonAscentSpeed: 6,
      gravity: 10,
    },
    glossary: [
      {
        symbol: 'y_0',
        name: 'Altura inicial de desprendimiento',
        value: '240 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Altura sobre el suelo al momento de soltar el objeto.'
      },
      {
        symbol: 'v_0',
        name: 'Velocidad inicial del objeto',
        value: '+6 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad ascendente comunicada por la inercia del globo aerostático.'
      },
      {
        symbol: 't_{\\text{sub}}',
        name: 'Tiempo hasta altura máxima del objeto',
        value: '0.6 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo que tarda en anularse la velocidad vertical del objeto: t = v0 / g = 6 / 10 = 0.6 s.'
      },
      {
        symbol: 'h_{\\max}',
        name: 'Altura máxima del objeto',
        value: '241.8 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota vertical más alta que alcanza el objeto antes de empezar a descender.'
      },
      {
        symbol: 'y_G',
        name: 'Posición del globo en la cúspide del objeto',
        value: '243.6 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura a la que se ubica el globo en t = 0.6 s continuando su ascenso constante.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Altura Máxima del Objeto y Posición del Globo',
        questionPrompt: 'Calcule la altura máxima alcanzada por el objeto y la posición del globo en ese instante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Principio de Inercia y Tiempo de Ascenso del Objeto',
            explanation: 'El objeto NO cae inmediatamente hacia abajo. Debido a que el globo sube a 6 m/s, en el instante de ser soltado el objeto posee una velocidad inicial dirigida hacia arriba v0 = +6 m/s. Sometido a la gravedad constante (adoptando g = 10 m/s²), la velocidad vertical se anula en la altura máxima:',
            formulaKatex: 'v(t_{\\text{sub}}) = 0 \\implies v_0 - g \\cdot t_{\\text{sub}} = 0 \\implies t_{\\text{sub}} = \\frac{v_0}{g} = \\frac{6\\text{ m/s}}{10\\text{ m/s}^2} = \\mathbf{\\textcolor{#fbbf24}{0,6\\text{ s}}}',
            resultKatex: 't_{\\text{sub}} = 0,6\\text{ s}',
            didacticNotes: [
              'El objeto continúa ascendiendo durante 0,6 segundos después de haber sido liberado.'
            ],
            keyTakeaway: 'El objeto tarda 0,6 s en alcanzar su cota máxima.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Altura Máxima del Objeto (h)',
            explanation: 'Evaluamos la ecuación horaria de posición del objeto en t = 0.6 s:',
            formulaKatex: 'h = y_{\\text{obj}}(t_{\\text{sub}}) = y_0 + v_0 \\cdot t_{\\text{sub}} - \\frac{1}{2} g t_{\\text{sub}}^2',
            substitutionKatex: 'h = \\textcolor{#38bdf8}{240\\text{ m}} + (\\textcolor{#34d399}{6\\text{ m/s}}) \\cdot (\\textcolor{#fbbf24}{0,6\\text{ s}}) - \\frac{1}{2} (\\textcolor{#f87171}{10\\text{ m/s}^2}) \\cdot (\\textcolor{#fbbf24}{0,6\\text{ s}})^2 = 240 + 3,6 - 1,8 = \\mathbf{\\textcolor{#38bdf8}{241,8\\text{ m}}}',
            resultKatex: 'h = 241,8\\text{ m}',
            didacticNotes: [
              'El objeto asciende 1,8 metros por encima del punto donde fue soltado (240 + 1,8 = 241,8 m).'
            ],
            keyTakeaway: 'La altura máxima alcanzada por el objeto es h = 241,8 m.'
          },
          {
            stepNumber: 3,
            title: 'Posición del Globo en ese Mismo Instante (yG)',
            explanation: 'El globo aerostático continúa subiendo con velocidad constante v = 6 m/s (MRU). En t = 0.6 s:',
            formulaKatex: 'y_G(t_{\\text{sub}}) = y_0 + v_0 \\cdot t_{\\text{sub}} = 240\\text{ m} + (6\\text{ m/s}) \\cdot (0,6\\text{ s}) = 240 + 3,6 = \\mathbf{\\textcolor{#38bdf8}{243,6\\text{ m}}}',
            resultKatex: 'y_G = 243,6\\text{ m}',
            didacticNotes: [
              'En ese instante el globo está a 243,6 m, es decir, 1,8 m por encima del objeto (243,6 - 241,8 = 1,8 m).',
              'Coincide exactamente con la respuesta oficial de la guía: h = 241,8 m, yG = 243,6 m.'
            ],
            keyTakeaway: 'La posición del globo en ese instante es yG = 243,6 m.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Confección y Análisis del Gráfico de Posición y(t)',
        questionPrompt: 'Grafique las posiciones del globo y del objeto como funciones del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Curvas Comparativas de Posición Temporal en el Plano (t, y)',
            explanation: 'El globo aerostático describe una semirrecta con pendiente positiva $v = +6\\text{ m/s}$: $y_G(t) = 240 + 6t$ (MRU ascendente). El objeto liberado describe una parábola balística cóncava hacia abajo: $y_{\\text{obj}}(t) = 240 + 6t - 5t^2$ (MRUV con $g = 10\\text{ m/s}^2$). Dicha parábola alcanza su vértice en $(0{,}6\\text{ s}, 241{,}8\\text{ m})$, instante en el cual el globo se ubica en $(0{,}6\\text{ s}, 243{,}6\\text{ m})$, y se prolonga hasta impactar el suelo en $t \\approx 7{,}55\\text{ s}$.',
            formulaKatex: '\\begin{cases} y_G(t) = 240 + 6 \\cdot t \\quad (\\text{Recta MRU}) \\\\ y_{\\text{obj}}(t) = 240 + 6 \\cdot t - 5 \\cdot t^2 \\quad (\\text{Parábola MRUV}) \\end{cases}',
            resultKatex: 'y_{\\text{máx}} = 241,8\\text{ m}, \\quad y_G(0,6\\text{ s}) = 243,6\\text{ m}',
            graph: {
              title: 'Gráfico Oficial y(t): Ascenso del Globo vs Parábola Balística del Objeto',
              xLabel: 't (s)',
              yLabel: 'y (m)',
              tMin: 0,
              tMax: 8,
              yMin: 0,
              yMax: 300,
              curves: [
                {
                  id: 'balloon',
                  name: 'Globo Aerostático (MRU)',
                  color: '#38bdf8',
                  katexFormula: 'y_G(t) = 240 + 6t',
                  fn: (t: number) => 240 + 6 * t,
                },
                {
                  id: 'object',
                  name: 'Objeto Soltado (MRUV)',
                  color: '#f97316',
                  katexFormula: 'y_{\\text{obj}}(t) = 240 + 6t - 5t^2',
                  fn: (t: number) => Math.max(0, 240 + 6 * t - 5 * t * t),
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 240,
                  label: 'Separación (0s, 240m)',
                  color: '#f59e0b',
                },
                {
                  t: 0.6,
                  val: 241.8,
                  label: 'Cúspide objeto (0.6s, 241.8m)',
                  color: '#34d399',
                },
                {
                  t: 0.6,
                  val: 243.6,
                  label: 'Globo en ese instante (0.6s, 243.6m)',
                  color: '#38bdf8',
                },
                {
                  t: 7.55,
                  val: 0,
                  label: 'Impacto suelo (7.55s, 0m)',
                  color: '#f87171',
                },
              ],
            },
            didacticNotes: [
              'Ambas curvas son mutuamente tangentes en $t = 0$ con pendiente inicial común $v_0 = +6\\text{ m/s}$.',
              'A partir de $t = 0$, la aceleración de la gravedad $g$ curva la trayectoria del objeto hacia abajo, mientras que el globo continúa ascendiendo a velocidad constante.',
              'A los $t = 0{,}6\\text{ s}$ la distancia vertical entre ambos móviles es exactamente de $1{,}8\\text{ m}$ (243,6 m - 241,8 m).'
            ],
            keyTakeaway: 'El globo asciende indefinidamente mientras el objeto describe un arco parabólico que toca tierra a los 7.55 s.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La altura máxima alcanzada por el objeto es h = 241,8 m y la posición del globo en ese instante es yG = 243,6 m (ambos evaluados a los 0,6 s de la separación). b) Gráficos analizados con la recta ascendente del globo y la parábola balística del objeto.',
      katex: 'h = 241,8\\text{ m}, \\quad y_G = 243,6\\text{ m} \\quad (t = 0,6\\text{ s})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta (Clásico Parcial)",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Principio de inercia de Galileo! El cuerpo que se suelta o lanza desde el globo aerostático HEREDA LA VELOCIDAD DE ASCENSO del globo en ese instante: $v_0 = v_{\\text{globo}} > 0$. Por lo tanto, el objeto sube antes de caer.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Principio de inercia de Galileo! El cuerpo que se suelta o lanza desde el globo aerostático HEREDA LA VELOCIDAD DE ASCENSO del globo en ese instante: $v_0 = v_{\\text{globo}} > 0$. Por lo tanto, el objeto sube antes de caer.",
    },
    referenceFormula: {
      formula: "y(t) = y_0 + v_{\\text{globo}} t - \\frac{1}{2} g t^2, \\quad v(t) = v_{\\text{globo}} - g t",
      title: "Tiro Vertical desde Plataforma Móvil en Ascenso",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Asumir velocidad inicial cero al soltar el cuerpo",
        mistakeType: "Error Físico Fatal",
        explanation: "Poner $v_0 = 0$ creyendo que \"soltarse\" implica reposo. Para un observador en tierra, el objeto sube con la velocidad que traía el globo.",
      },
      {
        title: "Signo de la gravedad",
        mistakeType: "Error de Signo",
        explanation: "Si el eje vertical apunta hacia arriba ($+Y$), la aceleración de la gravedad es obligatoriamente $-g = -9{,}8\\text{ m/s}^2$ (o $-10\\text{ m/s}^2$).",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-11-1",
        author: "Damián Godoy",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿El tiempo de vuelo se calcula igualando y(t) a cero?",
        votes: 16,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "Sí, si fijas el nivel del suelo en $y = 0$, el impacto contra la tierra se obtiene resolviendo $y(t_v) = 0$, descartando el tiempo negativo ficticio.",
            votes: 24,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-12',
    unitId: 'cinematica',
    number: 12,
    title: 'Caída de Piedra en Pozo Profundo y Retorno de la Onda Acústica',
    shortTitle: 'Piedra en pozo y eco acústico',
    shortSummary: 'Se deja caer una piedra en un pozo y a los 6 s se oye el choque con el agua (sonido 340 m/s); hallar tiempo y profundidad.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Caída Libre', 'Velocidad del Sonido', 'MRU y MRUV Combinados', 'Ecuación Cuadrática'],
    statement: `Se deja caer una piedra en un pozo. Al cabo de 6 segundos de soltarla se oye el choque con el agua. La velocidad de propagación del sonido en el aire es de 340 m/s. Calcule el tiempo que tarda la piedra en caer y la profundidad del pozo.`,
    strategy: {
      phenomenon: 'Proceso en dos etapas sucesivas: caída libre de la piedra (MRUV) durante $t_1$ seguida del ascenso de la onda sonora (MRU a $v_s = 340\\text{ m/s}$) durante $t_2 = 6\\text{ s} - t_1$, recorriendo la misma profundidad $h$.',
      referenceSystem: 'Origen en la boca del pozo, eje positivo hacia abajo para la caída de la piedra ($v_0 = 0$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Plantear $h = \\frac{1}{2}gt_1^2$ y $h = v_s(6 - t_1)$ → igualar ambas para resolver la cuadrática en $t_1$ → calcular $h$.',
    },
    initialData: [
      {
        label: 'Tiempo total transcurrido',
        symbol: 'T',
        value: '6',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Es el intervalo total cronometrado desde que se suelta la piedra hasta que la onda sonora del impacto llega al oído del observador en la boca del pozo: $T = t_{\\text{caída}} + t_{\\text{sonido}} = 6\\text{ s}$.',
        mentionInStatement: 'Al cabo de 6 segundos de soltarla se oye el choque'
      },
      {
        label: 'Velocidad del sonido en el aire',
        symbol: 'v_s',
        value: '340',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad con la que el chasquido del agua viaja en línea recta hacia arriba como onda de presión en MRU constante.',
        mentionInStatement: 'velocidad de propagación del sonido en el aire es de 340 m/s'
      },
      {
        label: 'Velocidad inicial de la piedra',
        symbol: 'v_0',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'La piedra "se deja caer", lo que indica que se suelta desde el reposo sin impulsión inicial ($v_0 = 0\\text{ m/s}$).',
        mentionInStatement: 'Se deja caer una piedra'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de la gravedad estándar adoptada en la cátedra de Física I de UTN FRBA para caída libre sin fricción.',
        mentionInStatement: 'deja caer una piedra'
      }
    ],
    simulation: {
      type: 'stone-well-acoustic',
      totalTime: 6.0,
      soundSpeed: 340,
      gravity: 10
    },
    glossary: [
      {
        symbol: 'T',
        name: 'Tiempo total del suceso',
        value: '6 s',
        colorKey: 'time',
        status: 'Dato inicial',
        description: 'Lapso acumulado entre la liberación de la piedra y la recepción auditiva del impacto.'
      },
      {
        symbol: 'v_s',
        name: 'Velocidad del sonido',
        value: '340 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Rapidez de propagación longitudinal de las ondas acústicas en el aire a temperatura ambiente.'
      },
      {
        symbol: 'g',
        name: 'Aceleración de la gravedad',
        value: '10 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Intensidad del campo gravitatorio terrestre cerca de la superficie.'
      },
      {
        symbol: 't_1',
        name: 'Tiempo de caída de la piedra',
        value: '5,548 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo empleado por la piedra en recorrer la profundidad del pozo bajo MRUV.'
      },
      {
        symbol: 't_2',
        name: 'Tiempo de ascenso del sonido',
        value: '0,452 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo que tarda la onda acústica en viajar desde el agua hasta la boca del pozo: t2 = T - t1.'
      },
      {
        symbol: 'h',
        name: 'Profundidad del pozo',
        value: '153,9 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia vertical entre el borde superior del pozo y el nivel del espejo de agua.'
      },
      {
        symbol: 'v_{\\text{impacto}}',
        name: 'Velocidad de la piedra al chocar el agua',
        value: '55,48 m/s (199,7 km/h)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Rapidez final que alcanza la piedra justo antes de entrar al agua.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución: Tiempo de Caída de la Piedra y Profundidad del Pozo',
        questionPrompt: 'Calcule el tiempo que tarda la piedra en caer y la profundidad del pozo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición del Proceso Físico en Dos Etapas Sucesivas',
            explanation: 'El intervalo total de $6\\text{ s}$ se compone de dos fenómenos físicos completamente distintos que ocurren en serie: 1) el descenso de la piedra en caída libre (MRUV) durante un tiempo $t_1$, y 2) el ascenso del sonido en movimiento rectilíneo uniforme (MRU) durante un tiempo $t_2$.',
            formulaKatex: 'T = t_1 + t_2 = 6\\text{ s} \\implies t_2 = 6 - t_1',
            didacticNotes: [
              'No debe cometerse el error común de asumir que los 6 segundos corresponden exclusivamente a la caída de la piedra.',
              'El sonido se propaga muy rápido ($340\\text{ m/s}$), pero en pozos profundos su tiempo de vuelo $t_2$ es significativo y no puede despreciarse.'
            ],
            keyTakeaway: 'Tiempo total: T = t₁ (caída MRUV) + t₂ (retorno sonido MRU) = 6 s.'
          },
          {
            stepNumber: 2,
            title: 'Ecuaciones Horarias de la Caída y del Retorno Acústico',
            explanation: 'La profundidad vertical recorrida por la piedra hacia abajo debe ser idéntica a la distancia recorrida hacia arriba por el frente de onda sonoro:',
            formulaKatex: '\\begin{cases} h = \\frac{1}{2} g t_1^2 \\quad (\\text{Caída de la piedra con } v_0 = 0) \\\\ h = v_s \\cdot t_2 \\quad (\\text{Propagación acústica MRU}) \\end{cases}',
            substitutionKatex: '\\begin{cases} h = \\frac{1}{2} (\\textcolor{#f87171}{10}) t_1^2 = \\mathbf{\\textcolor{#38bdf8}{5 t_1^2}} \\\\ h = \\textcolor{#34d399}{340} \\cdot t_2 = \\textcolor{#34d399}{340} \\cdot (\\textcolor{#fbbf24}{6 - t_1}) \\end{cases}',
            resultKatex: 'h = 5 t_1^2 = 340 (6 - t_1)',
            didacticNotes: [
              'Ambas expresiones representan la misma magnitud geométrica: la profundidad $h$ del pozo.'
            ],
            keyTakeaway: 'Igualdad física de profundidades: 5·t₁² = 340·(6 - t₁).'
          },
          {
            stepNumber: 3,
            title: 'Planteo y Resolución de la Ecuación Cuadrática en t₁',
            explanation: 'Igualamos ambas expresiones para obtener una ecuación de segundo grado en la incógnita $t_1$:',
            formulaKatex: '5 t_1^2 = 2040 - 340 t_1 \\implies 5 t_1^2 + 340 t_1 - 2040 = 0',
            substitutionKatex: 't_1^2 + 68 t_1 - 408 = 0 \\implies t_1 = \\frac{-68 \\pm \\sqrt{68^2 - 4(1)(-408)}}{2} = \\frac{-68 \\pm \\sqrt{4624 + 1632}}{2}',
            resultKatex: 't_1 = \\frac{-68 + \\sqrt{6256}}{2} = \\frac{-68 + 79,095}{2} = \\mathbf{\\textcolor{#34d399}{5,548\\text{ s}}}',
            didacticNotes: [
              'La raíz negativa $t = \\frac{-68 - 79{,}095}{2} = -73{,}55\\text{ s}$ se descarta por carecer de sentido físico temporal.',
              'El tiempo de caída de la piedra es exactamente $t_1 = 5{,}548\\text{ s}$, lo cual deja $t_2 = 6 - 5{,}548 = 0{,}452\\text{ s}$ para el viaje del sonido.'
            ],
            keyTakeaway: 'La piedra tarda 5,548 s en llegar al agua y el sonido tarda 0,452 s en regresar.'
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Profundidad del Pozo (h)',
            explanation: 'Sustituimos el tiempo de caída $t_1 = 5{,}5474\\text{ s}$ en la ecuación de caída libre:',
            formulaKatex: 'h = \\frac{1}{2} g t_1^2 = 5 \\cdot t_1^2',
            substitutionKatex: 'h = 5 \\cdot (\\textcolor{#fbbf24}{5,5474\\text{ s}})^2 = 5 \\cdot 30,774 = \\mathbf{\\textcolor{#38bdf8}{153,87\\text{ m}}} \\approx 153,9\\text{ m}',
            resultKatex: 'h = 153,9\\text{ m}',
            didacticNotes: [
              'Verificación con la ecuación del sonido:',
              '$h = v_s \\cdot t_2 = 340\\text{ m/s} \\cdot (6 - 5{,}5474)\\text{ s} = 340 \\cdot 0{,}4526 = 153{,}88\\text{ m} \\approx 153{,}9\\text{ m}$.',
              'Ambas vías de cálculo arrojan exactamente $153{,}9\\text{ m}$, coincidiendo con la solución oficial de la guía: t = 5,548 s, h = 153,9 m.'
            ],
            keyTakeaway: 'La profundidad del pozo es h = 153,9 m.'
          },
          {
            stepNumber: 5,
            title: 'Confección y Análisis del Gráfico de Profundidad y(t)',
            explanation: 'Trazamos la curva de profundidad en el plano $(t, y)$. Durante el intervalo $[0, 5{,}548\\text{ s}]$, la profundidad de la piedra crece de forma cuadrática parabólica $y_1(t) = 5t^2$ hasta el fondo $y = 153{,}9\\text{ m}$. A partir del choque, el frente de onda acústica asciende como una recta con pendiente negativa $-340\\text{ m/s}$: $y_2(t) = 153{,}9 - 340(t - 5{,}548)$, alcanzando el nivel cero del suelo exactamente a los $t = 6\\text{ s}$.',
            formulaKatex: '\\begin{cases} y_1(t) = 5 t^2 \\quad (0 \\le t \\le 5,548\\text{ s}) \\\\ y_2(t) = 153,9 - 340 (t - 5,548) \\quad (5,548\\text{ s} \\le t \\le 6\\text{ s}) \\end{cases}',
            resultKatex: '(t_{\\text{impacto}}, h) = (5,548\\text{ s}, \\; 153,9\\text{ m}), \\quad (T_{\\text{oído}}, y) = (6,000\\text{ s}, \\; 0\\text{ m})',
            graph: {
              title: 'Gráfico Oficial y(t): Caída Libre de la Piedra y Ascenso del Sonido',
              xLabel: 't (s)',
              yLabel: 'Profundidad y (m)',
              tMin: 0,
              tMax: 6.5,
              yMin: 0,
              yMax: 180,
              curves: [
                {
                  id: 'stone',
                  name: 'Piedra: y₁(t) = 5t² (MRUV)',
                  color: '#fbbf24',
                  katexFormula: 'y_1(t) = 5t^2',
                  fn: (time: number) => (time <= 5.5474 ? 5 * time * time : 153.87),
                },
                {
                  id: 'sound',
                  name: 'Sonido: y₂(t) = 153,9 - 340(t - 5,548) (MRU)',
                  color: '#38bdf8',
                  katexFormula: 'y_2(t) = 153,9 - 340(t - 5,548) \\quad (5,548\\text{ s} \\le t \\le 6\\text{ s})',
                  fn: (time: number) => {
                    if (time < 5.5474 || time > 6.0) return NaN;
                    const y = 153.87 - 340 * (time - 5.5474);
                    return Math.max(0, y);
                  },
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Boca del pozo (0s, 0m)',
                  color: '#fbbf24',
                },
                {
                  t: 5.548,
                  val: 153.9,
                  label: '💥 Choque con agua (5,548s, 153,9m)',
                  color: '#f87171',
                },
                {
                  t: 6.0,
                  val: 0,
                  label: '👂 Sonido en la boca (6,000s, 0m)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'Observa la enorme diferencia de pendientes: la piedra cae relativamente despacio ($v_{\\text{promedio}} \\approx 27{,}7\\text{ m/s}$), mientras que el sonido vuela verticalmente hacia arriba a $340\\text{ m/s}$ en una recta casi vertical.',
              'Velocidad de impacto de la piedra: $v = g t_1 = 10 \\cdot 5{,}548 = 55{,}48\\text{ m/s} \\approx 200\\text{ km/h}$.'
            ],
            keyTakeaway: 'La parábola de caída llega al fondo a los 5,548 s y la recta del sonido sube a la superficie a los 6 s.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'El tiempo que tarda la piedra en caer es t = 5,548 s y la profundidad del pozo es h = 153,9 m. El sonido del choque viaja los 153,9 m hacia arriba en los restantes 0,452 s para ser percibido a los 6 s.',
      katex: 't = 5,548\\text{ s}, \\quad h = 153,9\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "95% Extrema (Frecuente en Parcial)",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "El tiempo medido en la boca del pozo es mixto: $t_{\\text{total}} = t_{\\text{caída}} + t_{\\text{sonido}}$. La piedra desciende en MRUV ($h = 1/2 g t_c^2$) y el sonido asciende en MRU ($h = v_s t_s$). Para resolverlo, sustituye $t_s = t_t - t_c$ y forma una cuadrática en $t_c$.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "El tiempo medido en la boca del pozo es mixto: $t_{\\text{total}} = t_{\\text{caída}} + t_{\\text{sonido}}$. La piedra desciende en MRUV ($h = 1/2 g t_c^2$) y el sonido asciende en MRU ($h = v_s t_s$). Para resolverlo, sustituye $t_s = t_t - t_c$ y forma una cuadrática en $t_c$.",
    },
    referenceFormula: {
      formula: "t_{\\text{total}} = \\sqrt{\\frac{2h}{g}} + \\frac{h}{v_s}",
      title: "Composición de Tiempos en Fenómenos Acústicos Subterráneos",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Ignorar el tiempo que tarda el sonido en subir",
        mistakeType: "Error Conceptual Crítico",
        explanation: "Calcular $h = 1/2 g t_{\\text{total}}^2$, asumiendo velocidad del sonido infinita, lo que da $h = 180\\text{ m}$: $26\\text{ m}$ más que la profundidad real.",
      },
      {
        title: "Elevar al cuadrado la suma de tiempos incorrectamente",
        mistakeType: "Error Algebraico",
        explanation: "Escribir $(t_c + t_s)^2 = t_c^2 + t_s^2$, olvidando el doble producto cruzado $2 t_c t_s$.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-12-1",
        author: "Federico Varela",
        university: "UTN FRBA",
        timeAgo: "hace 2 días",
        question: "¿Qué velocidad del sonido se adopta en los exámenes de UTN FRBA?",
        votes: 25,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Se utiliza siempre $v_s = 340\\text{ m/s}$ (o el valor específico provisto en el encabezado del examen).",
            votes: 33,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-13',
    unitId: 'cinematica',
    number: 13,
    title: 'Ascenso de Cohete: Fase de Propulsión y Tiro Vertical Libre hasta el Espacio',
    shortTitle: 'Cohete con propulsión y caída',
    shortSummary: 'Un cohete acelera desde el reposo a 19,5 m/s² durante 60 s y luego asciende libre; hallar altura máxima, tiempo total y h(t).',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 13 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['MRUV Propulsado', 'Tiro Vertical', 'Caída Libre', 'Apogeo', 'Gráfico y(t)'],
    statement: `Un cohete parte del reposo elevándose con una aceleración constante de 19,5 m/s² durante un minuto. En ese momento se agota el combustible y sigue subiendo como partícula libre. a) ¿Cuál es la máxima altura alcanzada? b) ¿Cuál es el tiempo total transcurrido desde el despegue hasta que cae al suelo? c) Grafique la altura como función del tiempo.`,
    strategy: {
      phenomenon: 'Movimiento vertical en dos tramos empalmados: MRUV propulsado ($a_1 = +19{,}5\\text{ m/s}^2$ hasta $t_1 = 60\\text{ s}$) seguido de tiro vertical y caída libre ($a = -g$) tomando $(y_1, v_1)$ como condiciones iniciales.',
      referenceSystem: 'Origen $y = 0$ en la plataforma de lanzamiento, eje $+y$ hacia arriba y $|g| = 10\\text{ m/s}^2$ tras apagarse el motor.',
      roadmap: 'Calcular $v_1$ e $y_1$ a los $60\\text{ s}$ → hallar $\\Delta t_{\\text{sub}}$ con $v = 0$ y la altura máxima $h$ → sumar tiempos de subida y caída libre desde $h$.',
    },
    initialData: [
      {
        label: 'Aceleración durante la propulsión',
        symbol: 'a_1',
        value: '19,5',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración ascendente constante generada por los motores del cohete durante el primer minuto de vuelo.',
        mentionInStatement: 'aceleración constante de 19,5 m/s²'
      },
      {
        label: 'Tiempo de combustión del motor',
        symbol: 't_1',
        value: '60',
        unit: 's (1 min)',
        colorKey: 'time',
        whyThisData: 'Duración del encendido de los propulsores antes de agotarse el combustible (1 minuto = 60 segundos).',
        mentionInStatement: 'durante un minuto'
      },
      {
        label: 'Velocidad inicial del cohete',
        symbol: 'v_0',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El cohete "parte del reposo" desde la plataforma de lanzamiento ($v_0 = 0\\text{ m/s}, y_0 = 0\\text{ m}$).',
        mentionInStatement: 'parte del reposo'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria que desacelera al cohete una vez apagados los motores durante el vuelo libre ($a = -g = -10\\text{ m/s}^2$).',
        mentionInStatement: 'sigue subiendo como partícula libre'
      }
    ],
    simulation: {
      type: 'rocket-ascent',
      burnTime: 60.0,
      burnAcceleration: 19.5,
      gravity: 10.0
    },
    glossary: [
      {
        symbol: 'a_1',
        name: 'Aceleración de propulsión',
        value: '19,5 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Aceleración neta vertical comunicada por el empuje de los reactores.'
      },
      {
        symbol: 't_1',
        name: 'Tiempo de propulsión',
        value: '60 s',
        colorKey: 'time',
        status: 'Dato inicial',
        description: 'Intervalo de tiempo en el que los motores permanecen encendidos.'
      },
      {
        symbol: 'v_1',
        name: 'Velocidad al agotarse el combustible',
        value: '1170 m/s (4212 km/h)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad que alcanza el cohete al cabo de 60 segundos (Mach 3,44).'
      },
      {
        symbol: 'y_1',
        name: 'Altura al apagarse los motores',
        value: '35100 m (35,1 km)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota vertical donde cesa la propulsión e inicia la fase de partícula libre en la estratosfera.'
      },
      {
        symbol: 't_{\\text{sub}}',
        name: 'Tiempo adicional de ascenso inercial',
        value: '117 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo que tarda la gravedad en anular la velocidad vertical de 1170 m/s.'
      },
      {
        symbol: 't_{\\text{apogeo}}',
        name: 'Instante de la altura máxima',
        value: '177 s (2 min 57 s)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Momento en que el cohete alcanza el vértice de su trayectoria (v = 0).'
      },
      {
        symbol: 'h_{\\text{máx}}',
        name: 'Altura máxima (Apogeo)',
        value: '103545 m (103,55 km)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cúspide del vuelo, sobrepasando la Línea de Kármán hacia el espacio exterior.'
      },
      {
        symbol: 't_{\\text{caída}}',
        name: 'Tiempo de caída libre desde el apogeo',
        value: '143,9 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo que tarda en precipitarse desde 103545 m hasta tocar tierra.'
      },
      {
        symbol: 't_{\\text{total}}',
        name: 'Tiempo total de vuelo',
        value: '320,9 s (5 min 20,9 s)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo acumulado desde el despegue hasta el impacto en el suelo.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución de a) Máxima Altura Alcanzada por el Cohete',
        questionPrompt: 'a) ¿Cuál es la máxima altura alcanzada?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cinemática de la Fase Propulsada (0 ≤ t ≤ 60 s)',
            explanation: 'Durante el primer minuto ($t_1 = 60\\text{ s}$), el cohete acelera desde el reposo ($v_0 = 0, y_0 = 0$) con aceleración neta constante $a_1 = 19{,}5\\text{ m/s}^2$ hacia arriba. Calculamos la velocidad y la altura alcanzadas en el momento exacto en que se agota el combustible:',
            formulaKatex: 'v_1 = a_1 \\cdot t_1, \\quad y_1 = \\frac{1}{2} a_1 t_1^2',
            substitutionKatex: 'v_1 = (\\textcolor{#f87171}{19,5\\text{ m/s}^2}) \\cdot (\\textcolor{#fbbf24}{60\\text{ s}}) = \\mathbf{\\textcolor{#38bdf8}{1170\\text{ m/s}}}, \\quad y_1 = \\frac{1}{2} (\\textcolor{#f87171}{19,5}) \\cdot (\\textcolor{#fbbf24}{60})^2 = \\mathbf{\\textcolor{#38bdf8}{35100\\text{ m}}}',
            resultKatex: 'v_1 = 1170\\text{ m/s}, \\quad y_1 = 35100\\text{ m} = 35,1\\text{ km}',
            didacticNotes: [
              'Al apagarse los motores, el cohete no cae de inmediato: posee una descomunal velocidad hacia arriba de $1170\\text{ m/s}$ ($4212\\text{ km/h}$, más de Mach 3).',
              'La altura alcanzada bajo motor es de $35{,}1\\text{ km}$, ubicándose en plena estratosfera.'
            ],
            keyTakeaway: 'Fin de propulsión a los 60 s: v₁ = 1170 m/s y y₁ = 35100 m.'
          },
          {
            stepNumber: 2,
            title: 'Ascenso Inercial como Partícula Libre hasta el Vértice (v = 0)',
            explanation: 'A partir de los $60\\text{ s}$, el cohete no tiene empuje y queda sometido únicamente a la aceleración gravitatoria $g = 10\\text{ m/s}^2$ hacia abajo ($a = -g$). Continúa subiendo frenando gradualmente hasta que su velocidad se anula en la altura máxima:',
            formulaKatex: 'v(t) = v_1 - g \\cdot \\Delta t = 0 \\implies \\Delta t_{\\text{sub}} = \\frac{v_1}{g}',
            substitutionKatex: '\\Delta t_{\\text{sub}} = \\frac{\\textcolor{#38bdf8}{1170\\text{ m/s}}}{\\textcolor{#f87171}{10\\text{ m/s}^2}} = \\mathbf{\\textcolor{#fbbf24}{117\\text{ s}}}',
            resultKatex: '\\Delta t_{\\text{sub}} = 117\\text{ s} \\implies t_{\\text{apogeo}} = 60 + 117 = 177\\text{ s}',
            didacticNotes: [
              'El cohete tarda 117 segundos adicionales (casi dos minutos más) en detener su ascenso vertical.',
              'El apogeo ocurre a los $t = 177\\text{ s}$ ($2\\text{ min } 57\\text{ s}$) desde el despegue.'
            ],
            keyTakeaway: 'El cohete sube por inercia durante 117 s más, alcanzando la cúspide a los 177 s.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Altura Máxima Total (h)',
            explanation: 'Con el tiempo de ascenso $\\Delta t_{\\text{sub}} = 117\\text{ s}$ hallado desde $v(t)$, calculamos el ascenso adicional $\\Delta y$ con la ecuación horaria $y(t)$ del MRUV (pág. 6) y lo sumamos a $y_1$:',
            formulaKatex: 'h = y_1 + \\Delta y = y_1 + v_1 \\Delta t_{\\text{sub}} - \\frac{1}{2} g (\\Delta t_{\\text{sub}})^2',
            substitutionKatex: 'h = \\textcolor{#38bdf8}{35100\\text{ m}} + (1170)(117) - 5(117)^2 = 35100 + 136890 - 68445 = 35100 + 68445 = \\mathbf{\\textcolor{#34d399}{103545\\text{ m}}}',
            resultKatex: 'h = 103545\\text{ m} = 103,55\\text{ km}',
            didacticNotes: [
              'La altura máxima es de $103545\\text{ m} = 103{,}55\\text{ km}$, superando oficialmente la Línea de Kármán ($100\\text{ km}$) que demarca el inicio del espacio exterior.',
              'Coincide exactamente con la respuesta oficial de la guía: h = 103545 m.'
            ],
            keyTakeaway: 'La altura máxima alcanzada es h = 103545 m (103,55 km).'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de b) Tiempo Total Transcurrido hasta Caer al Suelo',
        questionPrompt: 'b) ¿Cuál es el tiempo total transcurrido desde el despegue hasta que cae al suelo?',
        steps: [
          {
            stepNumber: 1,
            title: 'Tiempo de Caída Libre desde la Altura Máxima hasta el Suelo',
            explanation: 'Desde el apogeo ($h = 103545\\text{ m}$ con velocidad instantánea $v = 0$), el cohete se precipita en caída libre hacia el suelo ($y = 0$) bajo la acción de la gravedad:',
            formulaKatex: 'h = \\frac{1}{2} g \\cdot t_{\\text{caída}}^2 \\implies t_{\\text{caída}} = \\sqrt{\\frac{2 h}{g}}',
            substitutionKatex: 't_{\\text{caída}} = \\sqrt{\\frac{2 \\cdot \\textcolor{#38bdf8}{103545\\text{ m}}}{\\textcolor{#f87171}{10\\text{ m/s}^2}}} = \\sqrt{\\frac{207090}{10}} = \\sqrt{20709} = \\mathbf{\\textcolor{#fbbf24}{143,906\\text{ s}}}',
            resultKatex: 't_{\\text{caída}} = 143,91\\text{ s}',
            didacticNotes: [
              'El descenso desde el espacio hasta la superficie terrestre dura aproximadamente 143,91 segundos (2 minutos y 24 segundos).'
            ],
            keyTakeaway: 'Tiempo de caída libre desde el reposo en la cúspide: t_caída = 143,91 s.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Tiempo Total de Vuelo Acumulado',
            explanation: 'Sumamos las tres etapas del vuelo: la propulsión con motor ($t_1 = 60\\text{ s}$), el ascenso inercial ($\\Delta t_{\\text{sub}} = 117\\text{ s}$) y la caída libre ($t_{\\text{caída}} = 143{,}906\\text{ s}$):',
            formulaKatex: 't_{\\text{total}} = t_1 + \\Delta t_{\\text{sub}} + t_{\\text{caída}} = t_{\\text{apogeo}} + t_{\\text{caída}}',
            substitutionKatex: 't_{\\text{total}} = \\textcolor{#fbbf24}{60\\text{ s}} + \\textcolor{#fbbf24}{117\\text{ s}} + \\textcolor{#fbbf24}{143,906\\text{ s}} = 177 + 143,906 = \\mathbf{\\textcolor{#34d399}{320,906\\text{ s}}} \\approx 320,9\\text{ s}',
            resultKatex: 't_{\\text{total}} = 320,9\\text{ s} \\quad (5\\text{ min } 20,9\\text{ s})',
            didacticNotes: [
              'Método alternativo directo: desde el corte de combustible ($t = 60\\text{ s}, y_1 = 35100\\text{ m}, v_1 = 1170\\text{ m/s}$), resolver $0 = 35100 + 1170 \\Delta t - 5 \\Delta t^2 \\implies \\Delta t^2 - 234 \\Delta t - 7020 = 0$. Su raíz positiva es $\\Delta t = 260{,}906\\text{ s}$. Sumando los 60 s iniciales: $60 + 260{,}906 = 320{,}9\\text{ s}$.',
              'El resultado coincide rigurosamente con la respuesta oficial de la guía: t = 320,9 s.'
            ],
            keyTakeaway: 'El tiempo total de vuelo hasta impactar el suelo es t = 320,9 s.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Resolución de c) Confección del Gráfico de Altura y(t)',
        questionPrompt: 'c) Grafique la altura como función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazado y Continuidad de las Ramas Parabólicas en el Plano (t, y)',
            explanation: 'Graficamos la función de altura $y(t)$ a lo largo de los $320{,}9\\text{ s}$. El gráfico consta de dos arcos parabólicos con empalme suave $C^1$ en $t = 60\\text{ s}$: 1) Parábola propulsada cóncava hacia arriba $y(t) = 9{,}75 t^2$ con pendiente creciente hasta $1170\\text{ m/s}$; 2) Parábola balística libre cóncava hacia abajo con vértice en $(177\\text{ s}, 103545\\text{ m})$, que desciende hasta cortar el eje temporal en $t = 320{,}9\\text{ s}$.',
            formulaKatex: 'y(t) = \\begin{cases} 9,75 \\cdot t^2 & (0 \\le t \\le 60\\text{ s}) \\\\ 35100 + 1170 (t - 60) - 5 (t - 60)^2 & (60\\text{ s} < t \\le 320,9\\text{ s}) \\end{cases}',
            resultKatex: '(t_{\\text{corte}}, y_1) = (60\\text{ s}, \\; 35100\\text{ m}), \\quad (t_{\\text{apogeo}}, h_{\\text{máx}}) = (177\\text{ s}, \\; 103545\\text{ m}), \\quad (t_{\\text{suelo}}, y) = (320,9\\text{ s}, \\; 0\\text{ m})',
            graph: {
              title: 'Gráfico Oficial y(t): Altura del Cohete en Función del Tiempo',
              xLabel: 't (s)',
              yLabel: 'Altura y (m)',
              tMin: 0,
              tMax: 330,
              yMin: 0,
              yMax: 110000,
              curves: [
                {
                  id: 'rocket',
                  name: 'Altura del Cohete y(t)',
                  color: '#38bdf8',
                  katexFormula: 'y(t)',
                  fn: (time: number) => {
                    if (time <= 60) {
                      return 9.75 * time * time;
                    } else if (time <= 177) {
                      const dt = time - 60;
                      return 35100 + 1170 * dt - 5 * dt * dt;
                    } else if (time <= 320.906) {
                      const dtApex = time - 177;
                      return Math.max(0, 103545 - 5 * dtApex * dtApex);
                    }
                    return 0;
                  },
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Despegue en la plataforma (0s, 0m)',
                  color: '#10b981',
                },
                {
                  t: 60,
                  val: 35100,
                  label: '🔥 Fin propulsión (60s, 35,1 km)',
                  color: '#f59e0b',
                },
                {
                  t: 177,
                  val: 103545,
                  label: '🚀 Apogeo máx (177s, 103545m)',
                  color: '#f43f5e',
                },
                {
                  t: 320.9,
                  val: 0,
                  label: '💥 Caída al suelo (320,9s, 0m)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'En el punto de transición $t = 60\\text{ s}$, ambas funciones comparten la misma posición ($35100\\text{ m}$) y la misma derivada primera ($v = 1170\\text{ m/s}$), por lo que la curva no presenta esquinas ni discontinuidades.',
              'La curvatura cambia drásticamente en $t = 60\\text{ s}$: pasa de ser cóncava hacia arriba (aceleración positiva $+19{,}5\\text{ m/s}^2$) a ser cóncava hacia abajo (aceleración de la gravedad $-10\\text{ m/s}^2$).',
              'Usa la animación y el control deslizante para observar cómo el cohete rebasa la cota de 100 km penetrando en el espacio exterior antes de iniciar su caída balística.'
            ],
            keyTakeaway: 'Curva continua C¹ con dos parábolas empalmadas en (60 s, 35100 m) y vértice en (177 s, 103545 m).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La altura máxima alcanzada por el cohete es h = 103545 m (103,55 km, superando la Línea de Kármán hacia el espacio).\nb) El tiempo total transcurrido desde el despegue hasta caer al suelo es t = 320,9 s (5 minutos y 20,9 segundos).\nc) Gráfico y(t) interactivo confeccionado con ambas parábolas empalmadas en t = 60 s y el vértice a los 177 s.',
      katex: 'h_{\\text{máx}} = 103545\\text{ m}, \\quad t_{\\text{total}} = 320,9\\text{ s}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Movimiento en dos etapas: en la etapa 1 el cohete acelera con propulsión ($a_{\\text{motor}}$). En el instante de apagado $t_1$, alcanza altura $h_1$ y velocidad $v_1$. ESOS VALORES SON LAS CONDICIONES INICIALES para la etapa 2 de tiro vertical libre bajo la gravedad.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Movimiento en dos etapas: en la etapa 1 el cohete acelera con propulsión ($a_{\\text{motor}}$). En el instante de apagado $t_1$, alcanza altura $h_1$ y velocidad $v_1$. ESOS VALORES SON LAS CONDICIONES INICIALES para la etapa 2 de tiro vertical libre bajo la gravedad.",
    },
    referenceFormula: {
      formula: "v_1 = a_1 t_1, \\quad h_1 = \\frac{1}{2} a_1 t_1^2, \\quad h_{\\text{máx}} = h_1 + \\frac{v_1^2}{2g}",
      title: "Cinemática por Etapas con Continuidad de Condiciones de Borde",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Creer que el cohete empieza a caer inmediatamente al apagarse",
        mistakeType: "Error Físico",
        explanation: "Al apagarse los motores, el cohete tiene una enorme velocidad ascendente $v_1 > 0$, por lo que continúa subiendo desacelerando por la gravedad.",
      },
      {
        title: "Olvidar sumar la altura h1 acumulada en la etapa propulsada",
        mistakeType: "Error de Planteo",
        explanation: "Calcular solo $\\Delta h_2 = v_1^2 / (2g)$ y olvidar sumar la altura inicial $h_1$ alcanzada con los motores encendidos.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-13-1",
        author: "Manuel Carballo",
        university: "UTN FRBA",
        timeAgo: "hace 5 días",
        question: "¿La aceleración cambia instantáneamente al apagarse el motor?",
        votes: 17,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "En el modelo cinemático ideal de partículas, sí: pasa bruscamente de $+a_{\\text{motor}}$ a $-g$. La velocidad, sin embargo, es estrictamente continua.",
            votes: 25,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-14',
    unitId: 'cinematica',
    number: 14,
    title: 'Caída Libre desde un Edificio: Identificación del Piso a través de una Puerta',
    shortTitle: 'Caída libre y altura de piso',
    shortSummary: 'Un objeto soltado desde una ventana recorre una puerta de 2 m en 0,15 s; con pisos de 3 m de alto, hallar desde qué piso cae.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 14 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Caída Libre', 'Cinemática 1D', 'MRUV', 'Ecuaciones Horarias', 'Sistemas de Ecuaciones'],
    statement: `14. El portero de un edificio se encuentra frente a la puerta de entrada que tiene 2 metros de altura. Un niño que se halla en la ventana de un piso superior deja caer diversos objetos. Para averiguar de qué piso provienen, el portero observa que estos recorren el tramo de la puerta en 0,15 s. Considerando que cada piso tiene 3 metros de altura y despreciando la fricción con el aire, indique en qué piso se encuentra el niño.`,
    strategy: {
      phenomenon: 'Caída libre analizada por tramos: el paso de $\\Delta t = 0{,}15\\text{ s}$ frente a la puerta ($2\\text{ m}$) permite despejar la velocidad $v_1$ en el dintel y remontar la caída previa desde el reposo.',
      referenceSystem: 'Eje vertical positivo hacia abajo con origen en la ventana ($v_0 = 0$) para el tramo superior, origen en el dintel para la puerta y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Despejar $v_1$ de $h_{\\text{puerta}} = v_1\\Delta t + \\frac{1}{2}g(\\Delta t)^2$ → hallar $t_1 = v_1/g$ y $h_1 = \\frac{1}{2}gt_1^2$ → sumar $2\\text{ m}$ y dividir por $3\\text{ m/piso}$.',
    },
    initialData: [
      {
        label: 'Altura de la puerta',
        symbol: 'h_{\\text{puerta}}',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la altura vertical de la abertura de la puerta ($\\Delta y = 2\\text{ m}$), único tramo donde el observador registra una medición cronometrada directa.',
        mentionInStatement: 'puerta de entrada que tiene 2 metros de altura'
      },
      {
        label: 'Tiempo de paso por la puerta',
        symbol: '\\Delta t_{\\text{puerta}}',
        value: '0,15',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Es el intervalo temporal cronometrado por el portero entre el dintel superior y el umbral inferior de la puerta ($\\Delta t = 0{,}15\\text{ s}$).',
        mentionInStatement: 'recorren el tramo de la puerta en 0,15 s'
      },
      {
        label: 'Altura por piso del edificio',
        symbol: 'h_{\\text{piso}}',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la modulación vertical de cada planta del edificio ($h_{\\text{piso}} = 3\\text{ m}$). Permite asociar la altura total calculada con el piso correspondiente.',
        mentionInStatement: 'cada piso tiene 3 metros de altura'
      },
      {
        label: 'Velocidad inicial de los objetos',
        symbol: 'v_0',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El enunciado indica que el niño "deja caer" los objetos, lo que físicamente implica partida desde el reposo sin impulso inicial ($v_0 = 0$).',
        mentionInStatement: 'deja caer diversos objetos'
      },
      {
        label: 'Aceleración gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de la gravedad hacia abajo adoptada convencionalmente en la guía oficial de la UTN FRBA (con $g = 10\\text{ m/s}^2$ se obtiene con exactitud $h = 9{,}9\\text{ m}$).',
        mentionInStatement: 'despreciando la fricción con el aire'
      }
    ],
    simulation: {
      type: 'building-doorman-drop',
      doorHeight: 2.0,
      floorHeight: 3.0,
      doorPassTime: 0.15,
      gravity: 10.0,
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura total de la ventana',
        value: '9,9 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota vertical de altura sobre el suelo desde donde el niño suelta los objetos ($h = 9{,}9\\text{ m}$).'
      },
      {
        symbol: 'v_1',
        name: 'Velocidad en el dintel de la puerta',
        value: '12,58 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad de avance hacia abajo que lleva el cuerpo justo al cruzar la parte superior de la puerta ($y = 2\\text{ m}$).'
      },
      {
        symbol: '\\Delta t_{\\text{puerta}}',
        name: 'Tiempo de tránsito de la puerta',
        value: '0,15 s',
        colorKey: 'time',
        status: 'Dato inicial',
        description: 'Lapso medido por el portero frente a la entrada ($\\Delta t = 0{,}15\\text{ s}$).'
      },
      {
        symbol: 'h_{\\text{puerta}}',
        name: 'Altura de la puerta',
        value: '2,0 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Dimensión geométrica de la puerta de ingreso al edificio ($h = 2{,}0\\text{ m}$).'
      },
      {
        symbol: 'h_{\\text{piso}}',
        name: 'Altura por planta',
        value: '3,0 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Espaciamiento vertical constante de cada nivel del edificio ($h = 3{,}0\\text{ m}$).'
      },
      {
        symbol: 'N_{\\text{piso}}',
        name: 'Ordinal del piso',
        value: 'Tercer piso',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Piso deducido dividiendo la altura total por la altura modular de cada planta.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Altura de Caída y Determinación del Piso del Niño',
        questionPrompt: 'Considere que cada piso tiene 3 metros de altura e indique en qué piso se encuentra el niño.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo Cinemático del Tramo de la Puerta',
            explanation: 'Analizamos el tramo de la puerta ($h_{\\text{puerta}} = 2\\text{ m}$) recorrido en $\\Delta t = 0{,}15\\text{ s}$: llamamos $v_1$ a la velocidad de entrada por el dintel superior y aplicamos MRUV con $g = 10\\text{ m/s}^2$:',
            formulaKatex: 'h_{\\text{puerta}} = v_1 \\cdot \\Delta t + \\frac{1}{2} g \\cdot (\\Delta t)^2',
            didacticNotes: [
              'Elegimos un sistema de referencia local en el dintel de la puerta orientado hacia abajo para simplificar el cálculo cinemático.',
              'En este tramo local, $v_1$ actúa como velocidad inicial debida a la aceleración acumulada en la caída previa.'
            ],
            keyTakeaway: 'El tramo de la puerta se modela como un MRUV con velocidad inicial $v_1$ desconocida.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Velocidad al Pasar por el Dintel (v1)',
            explanation: 'Despejamos $v_1$ sustituyendo $h_{\\text{puerta}} = 2\\text{ m}$, $\\Delta t = 0{,}15\\text{ s}$ y $g = 10\\text{ m/s}^2$:',
            formulaKatex: 'v_1 = \\frac{h_{\\text{puerta}} - \\frac{1}{2} g (\\Delta t)^2}{\\Delta t}',
            substitutionKatex: 'v_1 = \\frac{2 - \\frac{1}{2}(10)(0{,}15)^2}{0{,}15} = \\frac{2 - 5 \\cdot 0{,}0225}{0{,}15} = \\frac{2 - 0{,}1125}{0{,}15} = \\frac{1{,}8875}{0{,}15} = \\mathbf{\\textcolor{#38bdf8}{12{,}583\\text{ m/s}}}',
            resultKatex: 'v_1 = 12{,}583\\text{ m/s}',
            didacticNotes: [
              'Si se utilizara $g = 9{,}8\\text{ m/s}^2$: $v_1 = \\frac{2 - 4{,}9 \\cdot 0{,}0225}{0{,}15} = \\frac{1{,}88975}{0{,}15} = 12{,}598\\text{ m/s}$ (diferencia del $0{,}12\\%$).'
            ],
            keyTakeaway: 'Al cruzar el borde superior de la puerta a $2\\text{ m}$ del suelo, la rapidez de caída es de $v_1 = 12{,}58\\text{ m/s}$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Distancia Previa Caída y Altura Total (h)',
            explanation: 'El objeto cayó desde el reposo ($v_0 = 0$) desde la ventana hasta el dintel adquiriendo $v_1 = 12{,}583\\text{ m/s}$. De la ecuación horaria $v(t_1) = g t_1$ (pág. 6) despejamos $t_1 = v_1 / g = 1{,}2583\\text{ s}$ y lo sustituimos en $h_1 = \\frac{1}{2} g t_1^2$ (eliminando $t_1$ queda $h_1 = v_1^2/(2g)$):',
            formulaKatex: 't_1 = \\frac{v_1}{g} = 1{,}2583\\text{ s}, \\qquad h_1 = \\frac{1}{2} g t_1^2, \\qquad h = h_1 + h_{\\text{puerta}}',
            substitutionKatex: 'h_1 = \\frac{1}{2} (10) (1{,}2583)^2 = \\mathbf{\\textcolor{#fbbf24}{7{,}917\\text{ m}}} \\implies h = 7{,}917\\text{ m} + 2\\text{ m} = \\mathbf{\\textcolor{#34d399}{9{,}917\\text{ m}}} \\approx 9{,}9\\text{ m}',
            resultKatex: 'h = 9{,}9\\text{ m}',
            graph: {
              title: 'Gráfico Oficial y(t): Caída Libre desde la Ventana cruzando la Puerta',
              xLabel: 't (s)',
              yLabel: 'y (m)',
              tMin: 0,
              tMax: 1.6,
              yMin: 0,
              yMax: 11,
              curves: [
                {
                  id: 'fall',
                  name: 'y(t) = 9,92 - 5t²',
                  color: '#fbbf24',
                  katexFormula: 'y(t) = 9,92 - 5t^2',
                  fn: (t: number) => Math.max(0, 9.917 - 5 * t * t),
                },
              ],
              keyPoints: [
                { t: 0, val: 9.92, label: 'Ventana Niño (0s, 9.9m)', color: '#fbbf24' },
                { t: 1.26, val: 2.0, label: 'Dintel Puerta (1.26s, 2.0m)', color: '#38bdf8' },
                { t: 1.41, val: 0, label: 'Suelo (1.41s, 0m)', color: '#f87171' },
              ],
            },
            didacticNotes: [
              'Con $g = 10\\text{ m/s}^2$ se obtiene exactamente $h = 9{,}9\\text{ m}$, coincidiendo de forma idéntica con la respuesta de la guía oficial de la UTN FRBA.',
              'Con $g = 9{,}8\\text{ m/s}^2$ se obtiene $h = 10{,}1\\text{ m}$.'
            ],
            keyTakeaway: 'La altura total de caída libre es $h = 9{,}9\\text{ m}$ sobre el suelo.'
          },
          {
            stepNumber: 4,
            title: 'Identificación Arquitectónica del Piso del Niño',
            explanation: 'Sabiendo que cada piso mide $h_{\\text{piso}} = 3\\text{ m}$, dividimos la altura total entre la altura de cada planta:',
            formulaKatex: 'N_{\\text{piso}} = \\frac{h}{h_{\\text{piso}}} = \\frac{9{,}9\\text{ m}}{3\\text{ m/piso}} = 3{,}3',
            didacticNotes: [
              'En la división edilicia estándar: Planta Baja ($0$ a $3\\text{ m}$), Primer Piso ($3$ a $6\\text{ m}$), Segundo Piso ($6$ a $9\\text{ m}$), y Tercer Piso ($9$ a $12\\text{ m}$).',
              'Una altura de $h = 9{,}9\\text{ m}$ se ubica a $0{,}9\\text{ m}$ por encima del piso del tercer nivel, correspondiente a la cota típica del vano o alféizar de una ventana.',
              'Por lo tanto, el niño se encuentra arrojando objetos desde el tercer piso.'
            ],
            keyTakeaway: 'El niño se encuentra en el tercer piso del edificio ($h = 9{,}9\\text{ m}$).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'El niño se encuentra a una altura h = 9,9 m sobre el suelo, lo que corresponde al tercer piso del edificio (h = 9,9 m, tercer piso).',
      katex: 'h = 9{,}9\\text{ m} \\quad (\\text{tercer piso})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Para determinar desde qué piso caen los objetos a partir del tiempo $\\Delta t = 0{,}15\\text{ s}$ que tardó en pasar la puerta de $2\\text{ m}$, plantea la ecuación de la puerta $h_{\\text{puerta}} = v_1 \\Delta t + 1/2 g (\\Delta t)^2$. Despejas $v_1$ en el dintel, hallas $t_1 = v_1/g$ de $v(t)=g t$ y calculas $h_1 = \\frac{1}{2} g t_1^2$.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Para determinar desde qué piso caen los objetos a partir del tiempo $\\Delta t = 0{,}15\\text{ s}$ que tardó en pasar la puerta de $2\\text{ m}$, plantea la ecuación de la puerta $h_{\\text{puerta}} = v_1 \\Delta t + 1/2 g (\\Delta t)^2$. Despejas $v_1$ en el dintel, hallas $t_1 = v_1/g$ de $v(t)=g t$ y calculas $h_1 = \\frac{1}{2} g t_1^2$.",
    },
    referenceFormula: {
      formula: "h_{\\text{puerta}} = v_1 \\Delta t + \\frac{1}{2} g (\\Delta t)^2, \\quad v(t) = v_0 + g t, \\quad y(t) = y_0 + v_0 t + \\frac{1}{2} g t^2",
      title: "Caída Libre con Medición en Intervalo Intermedio",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Asumir velocidad constante en el vano de la puerta",
        mistakeType: "Aproximación No Válida",
        explanation: "Calcular $v = h_{\\text{puerta}} / \\Delta t$ como si la aceleración fuera cero durante el pasaje frente a la puerta.",
      },
      {
        title: "Olvidar la altura de los pisos inferiores al contar el número de piso",
        mistakeType: "Error de Conteo Arquitectónico",
        explanation: "Dividir la altura total directamente por la altura de piso sin considerar si el observador está en planta baja o primer piso.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-14-1",
        author: "Hernán Blanco",
        university: "UTN FRBA",
        timeAgo: "hace 1 semana",
        question: "¿Qué convención de pisos se usa en UTN?",
        votes: 14,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "Se considera planta baja a nivel $0\\text{ m}$, y cada piso suma una altura estándar fija (ej. $3\\text{ m}$ por nivel).",
            votes: 22,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-15',
    unitId: 'cinematica',
    number: 15,
    title: 'Encuentro Vertical de Dos Piedras y Comparación de Sistemas de Coordenadas',
    shortTitle: 'Encuentro vertical de dos piedras',
    shortSummary: 'Piedra A sube desde el piso a 30 m/s y 2 s después cae B desde 60 m; hallar encuentro, velocidades y comparar dos referencias.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 15 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['Tiro Vertical', 'Caída Libre', 'Encuentro', 'Cambio de Sistema de Coordenadas', 'MRUV'],
    statement: `15. Se arroja verticalmente una piedra (A) desde el piso y hacia arriba con una velocidad inicial de 30 m/s. Dos segundos más tarde se suelta otra (B) desde una altura de 60 m. Halle, tomando el origen del sistema de coordenadas en el piso y sentido positivo hacia arriba:
a) el instante en que se encuentran en la misma posición;
b) el valor de dicha posición;
c) las velocidades de ambas piedras en el momento del encuentro;
d) las velocidades de ambas piedras al alcanzar el piso.
e) Repita los cálculos anteriores tomando el origen del sistema de coordenadas en la posición inicial de la piedra B y sentido positivo hacia abajo. Compare los resultados.`,
    strategy: {
      phenomenon: 'Encuentro vertical de dos cuerpos en caída libre con desfase temporal ($\\Delta t = 2\\text{ s}$) e invariancia física ante cambio de sistema de referencia (SC 1 vs SC 2).',
      referenceSystem: 'SC 1: origen en el piso y $+y$ hacia arriba ($a = -10\\text{ m/s}^2$). SC 2: origen en la posición inicial de $B$ ($60\\text{ m}$) y $+y\'$ hacia abajo ($a\' = +10\\text{ m/s}^2$).',
      roadmap: 'Plantear $y_A(t)$ y $y_B(t)$ en SC 1 → igualar para $t_e$, evaluar $y_e$ y velocidades en $t_e$ e impacto → repetir en SC 2 verificando invariancia de tiempos y módulos.',
    },
    initialData: [
      {
        label: 'Velocidad inicial de la piedra A',
        symbol: 'v_{0A}',
        value: '30',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad vectorial inicial con la que se dispara la piedra A hacia arriba desde el suelo en $t = 0\\text{ s}$ ($v_{0A} = +30\\text{ m/s}$).',
        mentionInStatement: 'hacia arriba con una velocidad inicial de 30 m/s'
      },
      {
        label: 'Retardo de partida de la piedra B',
        symbol: '\\Delta t_B',
        value: '2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo de espera antes de soltar la piedra B. Introduce el desfase temporal $(t - 2\\text{ s})$ en las ecuaciones horarias de B.',
        mentionInStatement: 'Dos segundos más tarde'
      },
      {
        label: 'Altura inicial de la piedra B',
        symbol: 'h_B',
        value: '60',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Posición vertical de partida de la piedra B medida desde el piso en el primer sistema de coordenadas ($h_B = 60\\text{ m}$).',
        mentionInStatement: 'desde una altura de 60 m'
      },
      {
        label: 'Velocidad inicial de la piedra B',
        symbol: 'v_{0B}',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'La frase "se suelta" indica que la piedra B parte del reposo absoluto sin velocidad inicial ($v_{0B} = 0$).',
        mentionInStatement: 'se suelta otra (B)'
      },
      {
        label: 'Aceleración gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración de la gravedad hacia abajo adoptada en la guía oficial de la UTN FRBA para este ejercicio ($g = 10\\text{ m/s}^2$).',
        mentionInStatement: 'sistema de coordenadas en el piso y sentido positivo hacia arriba'
      }
    ],
    simulation: {
      type: 'two-stones-vertical-encounter',
      v0A: 30.0,
      heightB: 60.0,
      delayB: 2.0,
      gravity: 10.0,
    },
    glossary: [
      {
        symbol: 't_e',
        name: 'Instante de encuentro',
        value: '4 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo transcurrido desde el lanzamiento de la piedra A hasta que ambas piedras coinciden en la misma posición espacial ($t_e = 4\\text{ s}$).'
      },
      {
        symbol: 'y_e',
        name: 'Posición espacial del encuentro (SC1)',
        value: '40 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura sobre el nivel del suelo a la que se cruzan ambas piedras en el primer sistema de coordenadas ($y_e = 40\\text{ m}$).'
      },
      {
        symbol: 'v_A(t_e)',
        name: 'Velocidad de A en el encuentro',
        value: '-10 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad vectorial de la piedra A a los $4\\text{ s}$ (va descendiendo, de allí el signo negativo en SC1: $v_A = -10\\text{ m/s}$).'
      },
      {
        symbol: 'v_B(t_e)',
        name: 'Velocidad de B en el encuentro',
        value: '-20 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad vectorial de la piedra B a los $4\\text{ s}$ (va descendiendo a mayor velocidad que A: $v_B = -20\\text{ m/s}$).'
      },
      {
        symbol: 'v_{A,\\text{piso}}',
        name: 'Velocidad de A al llegar al piso',
        value: '-30 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad con la que la piedra A impacta contra el suelo a los $6\\text{ s}$ de vuelo ($v_A = -30\\text{ m/s}$).'
      },
      {
        symbol: 'v_{B,\\text{piso}}',
        name: 'Velocidad de B al llegar al piso',
        value: '-34,6 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad con la que la piedra B impacta contra el suelo a los $5{,}46\\text{ s}$ desde el inicio general ($v_B = -34{,}6\\text{ m/s}$).'
      },
      {
        symbol: 'y\'_e',
        name: 'Posición de encuentro en SC2',
        value: '20 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Coordenada medida hacia abajo desde la posición inicial de B ($60\\text{ m} - 40\\text{ m} = 20\\text{ m}$).'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Instante de Encuentro en SC 1 (Origen en el Piso, +y hacia arriba)',
        questionPrompt: 'Halle el instante en que se encuentran en la misma posición tomando el origen en el piso y sentido positivo hacia arriba.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Horarias de Posición para Ambas Piedras en SC 1',
            explanation: 'En el SC 1, el origen $y = 0$ está en el suelo y el sentido $+y$ apunta hacia arriba, por lo que la aceleración es $a = -g = -10\\text{ m/s}^2$. Para la piedra A (lanzada en $t = 0$ desde $y_{A0} = 0$ con $v_{0A} = +30\\text{ m/s}$) y la piedra B (soltada en $t = 2\\text{ s}$ desde $y_{B0} = 60\\text{ m}$ con $v_{0B} = 0$):',
            formulaKatex: '\\begin{cases} y_A(t) = 30 t - \\frac{1}{2}(10) t^2 = 30 t - 5 t^2 \\\\ y_B(t) = 60 - \\frac{1}{2}(10) (t - 2)^2 = 60 - 5 (t - 2)^2 \\quad (t \\ge 2\\text{ s}) \\end{cases}',
            didacticNotes: [
              'Nótese el retardo temporal $(t - 2\\text{ s})$ en la ecuación de B: la piedra B no se mueve durante el intervalo $0 \\le t < 2\\text{ s}$, permaneciendo en $y_B = 60\\text{ m}$.'
            ],
            keyTakeaway: 'Leyes horarias en SC 1: $y_A(t) = 30t - 5t^2$; $y_B(t) = 60 - 5(t-2)^2$.'
          },
          {
            stepNumber: 2,
            title: 'Condición de Encuentro y Cálculo de te',
            explanation: 'Las piedras se cruzan cuando sus coordenadas verticales coinciden: $y_A(t_e) = y_B(t_e)$:',
            formulaKatex: '30 t_e - 5 t_e^2 = 60 - 5 (t_e^2 - 4 t_e + 4) = 60 - 5 t_e^2 + 20 t_e - 20',
            substitutionKatex: '30 t_e - 5 t_e^2 = 40 - 5 t_e^2 + 20 t_e \\implies 30 t_e = 40 + 20 t_e \\implies 10 t_e = 40 \\implies t_e = \\mathbf{\\textcolor{#fbbf24}{4\\text{ s}}}',
            resultKatex: 't_e = 4\\text{ s}',
            graph: {
              title: 'Gráfico Oficial y(t): Encuentro Vertical en SC 1 (Piso, +y hacia arriba)',
              xLabel: 't (s)',
              yLabel: 'y (m)',
              tMin: 0,
              tMax: 6.2,
              yMin: 0,
              yMax: 65,
              curves: [
                {
                  id: 'stoneA',
                  name: 'Piedra A: yA(t) = 30t - 5t²',
                  color: '#38bdf8',
                  katexFormula: 'y_A(t) = 30t - 5t^2',
                  fn: (time: number) => (time <= 6 ? Math.max(0, 30 * time - 5 * time * time) : 0),
                },
                {
                  id: 'stoneB',
                  name: 'Piedra B: yB(t) = 60 - 5(t-2)²',
                  color: '#fb923c',
                  katexFormula: 'y_B(t) = 60 - 5(t-2)^2',
                  fn: (time: number) => {
                    if (time < 2) return 60;
                    return Math.max(0, 60 - 5 * (time - 2) * (time - 2));
                  },
                },
              ],
              keyPoints: [
                { t: 0, val: 0, label: 'Lanzamiento A (0s, 0m)', color: '#38bdf8' },
                { t: 2, val: 60, label: 'Suelta B (2s, 60m)', color: '#fb923c' },
                { t: 3, val: 45, label: 'Cénit A (3s, 45m)', color: '#38bdf8' },
                { t: 4, val: 40, label: '🚩 Encuentro (4s, 40m)', color: '#34d399' },
                { t: 5.46, val: 0, label: 'B al piso (5.46s, 0m)', color: '#fb923c' },
                { t: 6, val: 0, label: 'A al piso (6s, 0m)', color: '#38bdf8' },
              ],
            },
            didacticNotes: [
              'Los términos cuadráticos $-5 t_e^2$ se cancelan mutuamente porque ambas piedras sufren exactamente la misma aceleración gravitatoria vertical.',
              'El encuentro se produce a los 4 segundos de haber sido lanzada la piedra A (y a los 2 segundos de haber sido soltada la piedra B).'
            ],
            keyTakeaway: 'El instante de encuentro es $t_e = 4\\text{ s}$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Posición Espacial del Encuentro en SC 1',
        questionPrompt: 'Halle el valor de dicha posición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación de la Altura de Encuentro',
            explanation: 'Evaluamos $y_A$ en $t_e = 4\\text{ s}$:',
            formulaKatex: 'y_e = y_A(4\\text{ s}) = 30(4) - 5(4)^2 = 120 - 80 = \\mathbf{\\textcolor{#34d399}{40\\text{ m}}}',
            substitutionKatex: 'y_B(4\\text{ s}) = 60 - 5(4 - 2)^2 = 60 - 5(4) = 60 - 20 = \\mathbf{\\textcolor{#34d399}{40\\text{ m}}}',
            resultKatex: 'h = 40\\text{ m}',
            didacticNotes: [
              'Ambas leyes horarias arrojan de manera idéntica $y = 40\\text{ m}$ sobre el nivel del piso.',
              'Esto demuestra analíticamente la validez del instante de encuentro deducido.'
            ],
            keyTakeaway: 'La posición de encuentro es $h = 40\\text{ m}$ sobre el suelo.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Velocidades de Ambas Piedras en el Momento del Encuentro',
        questionPrompt: 'Halle las velocidades de ambas piedras en el momento del encuentro.',
        steps: [
          {
            stepNumber: 1,
            title: 'Leyes Horarias de Velocidad y Evaluación en te = 4 s',
            explanation: 'Derivamos las ecuaciones de posición para obtener las expresiones de velocidad en función del tiempo: $v(t) = dy/dt$:',
            formulaKatex: '\\begin{cases} v_A(t) = 30 - 10 t \\\\ v_B(t) = -10 (t - 2) \\end{cases}',
            substitutionKatex: '\\begin{cases} v_A(4) = 30 - 10(4) = 30 - 40 = \\mathbf{\\textcolor{#38bdf8}{-10\\text{ m/s}}} \\\\ v_B(4) = -10 (4 - 2) = -10(2) = \\mathbf{\\textcolor{#fb923c}{-20\\text{ m/s}}} \\end{cases}',
            resultKatex: 'v_A = -10\\text{ m/s}, \\quad v_B = -20\\text{ m/s}',
            didacticNotes: [
              'Ambas velocidades son negativas, lo que significa físicamente que ambas piedras se encuentran descendiendo (hacia el suelo) en el instante del cruce.',
              'La piedra A ya alcanzó previamente su cénit ($v_A = 0$ a los $3\\text{ s}$ en $y = 45\\text{ m}$) y está regresando al piso.',
              'La piedra B cae más rápido ($20\\text{ m/s}$ contra $10\\text{ m/s}$) porque a los $4\\text{ s}$ lleva $2\\text{ s}$ cayendo, mientras que A lleva $1\\text{ s}$ descendiendo desde su cénit ($t = 3\\text{ s}$).'
            ],
            keyTakeaway: 'En el cruce ($t = 4\\text{ s}$): $v_A = -10\\text{ m/s}$ y $v_B = -20\\text{ m/s}$ (ambas bajando).'
          }
        ]
      },
      {
        letter: 'd',
        title: 'Velocidades de Ambas Piedras al Alcanzar el Piso',
        questionPrompt: 'Halle las velocidades de ambas piedras al alcanzar el piso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Impacto de la Piedra A en el Suelo (yA = 0)',
            explanation: 'Determinamos el instante de impacto de la piedra A igualando su posición al suelo: $30 t - 5 t^2 = 0 \\implies 5t(6 - t) = 0$. Como $t > 0$, el impacto ocurre a los $t_{\\text{impacto},A} = 6\\text{ s}$.',
            formulaKatex: 'v_A(6) = 30 - 10(6) = 30 - 60 = \\mathbf{\\textcolor{#38bdf8}{-30\\text{ m/s}}}',
            resultKatex: 'v_{A,\\text{piso}} = -30\\text{ m/s}',
            didacticNotes: [
              'Por la simetría de la parábola $y_A(t)$, la rapidez con la que regresa al nivel de lanzamiento coincide con la rapidez inicial: $|v_A| = 30\\text{ m/s}$, con sentido hacia abajo.'
            ],
            keyTakeaway: 'La piedra A llega al piso a los $6\\text{ s}$ con una velocidad $v_A = -30\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Impacto de la Piedra B en el Suelo (yB = 0)',
            explanation: 'Para la piedra B soltada desde $60\\text{ m}$: $60 - 5 (t - 2)^2 = 0 \\implies 5(t - 2)^2 = 60 \\implies (t - 2)^2 = 12$:',
            formulaKatex: 't - 2 = \\sqrt{12} = 2\\sqrt{3} \\approx 3{,}464\\text{ s} \\implies t_{\\text{impacto},B} = 2 + 3{,}464 = 5{,}464\\text{ s}',
            substitutionKatex: 'v_B = -10(t - 2) = -10 \\sqrt{12} = -10 \\cdot 3{,}4641 = \\mathbf{\\textcolor{#fb923c}{-34{,}64\\text{ m/s}}} \\approx -34{,}6\\text{ m/s}',
            resultKatex: 'v_{B,\\text{piso}} = -34{,}6\\text{ m/s}',
            didacticNotes: [
              'Verificación por eliminación de $t$ entre $v_B(t) = -g(t - 2)$ y $y_B(t) = h_B - \\frac{1}{2} g (t - 2)^2$: sustituyendo $t - 2 = |v_B|/g$ resulta $v_B^2 = 2 g h_B = 1200 \\implies |v_B| \\approx 34{,}64\\text{ m/s}$.',
              'Al dirigirse hacia abajo en el SC 1, su componente vectorial es $v_B = -34{,}6\\text{ m/s}$. Coincide letra por letra con la respuesta oficial de la guía.'
            ],
            keyTakeaway: 'La piedra B llega al piso a los $5{,}46\\text{ s}$ con una velocidad $v_B = -34{,}6\\text{ m/s}$.'
          }
        ]
      },
      {
        letter: 'e',
        title: 'Repetición en SC 2 (Origen en Piedra B, +y hacia abajo) y Comparación',
        questionPrompt: 'Repita los cálculos anteriores tomando el origen del sistema de coordenadas en la posición inicial de la piedra B y sentido positivo hacia abajo. Compare los resultados.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición de las Nuevas Ecuaciones Horarias en SC 2',
            explanation: 'En SC 2 fijamos $y\' = 0$ en la posición inicial de $B$ ($60\\text{ m}$ sobre el suelo) con $+y\'$ hacia abajo: el piso queda en $y\' = +60\\text{ m}$, $a\' = +10\\text{ m/s}^2$, $B$ parte con $y\'_{B0} = 0, v\'_{B0} = 0$ y $A$ parte desde $y\'_{A0} = +60\\text{ m}$ con $v\'_{A0} = -30\\text{ m/s}$:',
            formulaKatex: '\\begin{cases} y\'_A(t) = 60 - 30 t + \\frac{1}{2}(10) t^2 = 60 - 30 t + 5 t^2 \\\\ y\'_B(t) = \\frac{1}{2}(10) (t - 2)^2 = 5 (t - 2)^2 \\quad (t \\ge 2\\text{ s}) \\end{cases}',
            didacticNotes: [
              'Las velocidades en SC 2 resultan: $v\'_A(t) = -30 + 10 t$ y $v\'_B(t) = 10(t - 2)$.'
            ],
            keyTakeaway: 'En SC 2: $y\'_A(t) = 60 - 30t + 5t^2$; $y\'_B(t) = 5(t-2)^2$ con sentido positivo hacia abajo.'
          },
          {
            stepNumber: 2,
            title: 'Recálculo de los Incisos a), b), c) y d) en SC 2',
            explanation: 'Aplicamos las condiciones cinemáticas con las nuevas variables primadas:',
            formulaKatex: 'y\'_A(t_e) = y\'_B(t_e) \\implies 60 - 30 t_e + 5 t_e^2 = 5 (t_e - 2)^2 = 5 t_e^2 - 20 t_e + 20',
            substitutionKatex: '60 - 30 t_e = 20 - 20 t_e \\implies 10 t_e = 40 \\implies \\mathbf{\\textcolor{#fbbf24}{t_e = 4\\text{ s}}}',
            resultKatex: 't_e = 4\\text{ s}, \\quad y\'_e = 20\\text{ m}, \\quad v\'_A = +10\\text{ m/s}, \\quad v\'_B = +20\\text{ m/s}',
            graph: {
              title: 'Gráfico Oficial y\'(t): Encuentro Vertical en SC 2 (Torre B, +y\' hacia abajo)',
              xLabel: 't (s)',
              yLabel: "y' (m)",
              tMin: 0,
              tMax: 6.2,
              yMin: 0,
              yMax: 65,
              curves: [
                {
                  id: 'stoneA_sr2',
                  name: "Piedra A: y'A(t) = 60 - 30t + 5t²",
                  color: '#38bdf8',
                  katexFormula: "y'_A(t) = 60 - 30t + 5t^2",
                  fn: (time: number) =>
                    time <= 6 ? Math.min(60, 60 - (30 * time - 5 * time * time)) : 60,
                },
                {
                  id: 'stoneB_sr2',
                  name: "Piedra B: y'B(t) = 5(t-2)²",
                  color: '#fb923c',
                  katexFormula: "y'_B(t) = 5(t-2)^2",
                  fn: (time: number) => {
                    if (time < 2) return 0;
                    return Math.min(60, 5 * (time - 2) * (time - 2));
                  },
                },
              ],
              keyPoints: [
                { t: 0, val: 60, label: 'Lanzamiento A (0s, 60m)', color: '#38bdf8' },
                { t: 2, val: 0, label: 'Suelta B (2s, 0m)', color: '#fb923c' },
                { t: 3, val: 15, label: 'Cénit A (3s, 15m)', color: '#38bdf8' },
                { t: 4, val: 20, label: '🚩 Encuentro (4s, 20m)', color: '#34d399' },
                { t: 5.46, val: 60, label: 'B al piso (5.46s, 60m)', color: '#fb923c' },
                { t: 6, val: 60, label: 'A al piso (6s, 60m)', color: '#38bdf8' },
              ],
            },
            didacticNotes: [
              'Posición de encuentro: $y\'_e = 5(4 - 2)^2 = 5(4) = 20\\text{ m}$ (medido hacia abajo de B, que equivale exactamente a $60 - 20 = 40\\text{ m}$ sobre el suelo).',
              'Velocidades en el encuentro: $v\'_A(4) = -30 + 10(4) = +10\\text{ m/s}$ y $v\'_B(4) = 10(4 - 2) = +20\\text{ m/s}$ (ambas positivas porque caen hacia abajo).',
              'Velocidades al piso ($y\' = 60\\text{ m}$): $v\'_{A,\\text{piso}} = +30\\text{ m/s}$, $v\'_{B,\\text{piso}} = +34{,}6\\text{ m/s}$.'
            ],
            keyTakeaway: 'Todos los cálculos coinciden físicamente, cambiando únicamente las cotas de posición y los signos algebraicos de las componentes de velocidad.'
          },
          {
            stepNumber: 3,
            title: 'Comparación Metodológica y Conclusión Física',
            explanation: 'Comparación sistemática de ambos sistemas de coordenadas:',
            formulaKatex: '\\begin{array}{|c|c|c|} \\hline \\textbf{Magnitud Física} & \\textbf{SC 1 (Piso, } +y \\uparrow) & \\textbf{SC 2 (B, } +y\' \\downarrow) \\\\ \\hline \\text{Instante de encuentro } t_e & 4\\text{ s} & 4\\text{ s} \\\\ \\hline \\text{Posición de encuentro} & y = 40\\text{ m (del piso)} & y\' = 20\\text{ m (bajo B)} \\\\ \\hline \\text{Velocidad } v_A(t_e) & -10\\text{ m/s (bajando)} & +10\\text{ m/s (bajando)} \\\\ \\hline \\text{Velocidad } v_B(t_e) & -20\\text{ m/s (bajando)} & +20\\text{ m/s (bajando)} \\\\ \\hline \\text{Velocidad } v_A \\text{ al piso} & -30\\text{ m/s} & +30\\text{ m/s} \\\\ \\hline \\text{Velocidad } v_B \\text{ al piso} & -34{,}6\\text{ m/s} & +34{,}6\\text{ m/s} \\\\ \\hline \\end{array}',
            didacticNotes: [
              'Conclusión: el instante del encuentro y el módulo de las velocidades no dependen del sistema de coordenadas elegido; las coordenadas y el signo de las componentes sí. Ambos sistemas describen el mismo movimiento en el mismo referencial (la Tierra).',
              'La elección del sistema de coordenadas es una convención: conviene el que simplifique el álgebra del problema.'
            ],
            keyTakeaway: 'El fenómeno físico es invariante: solo cambian los signos de orientación y el origen de coordenadas.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) t = 4 s.\nb) h = 40 m sobre el suelo (en SC2: y\' = 20 m bajo B).\nc) vA = -10 m/s, vB = -20 m/s (en SC2: v\'A = +10 m/s, v\'B = +20 m/s).\nd) vA = -30 m/s, vB = -34,6 m/s (en SC2: v\'A = +30 m/s, v\'B = +34,6 m/s).\ne) Los tiempos y los módulos de las velocidades son exactamente invariantes. Solo cambian los signos de sentido y las cotas de posición.',
      katex: 't_e = 4\\text{ s}, \\quad h = 40\\text{ m}, \\quad v_A = -10\\text{ m/s}, \\quad v_B = -20\\text{ m/s}, \\quad v_{A,\\text{piso}} = -30\\text{ m/s}, \\quad v_{B,\\text{piso}} = -34{,}6\\text{ m/s}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "Al cambiar el sistema de coordenadas (origen en el suelo con $+y$ hacia arriba, u origen en B con $+y$ hacia abajo), el instante de encuentro y el módulo de las velocidades no cambian. Sí cambian las coordenadas y el signo de las componentes: $v_A = -10\\text{ m/s}$ en un sistema y $+10\\text{ m/s}$ en el otro. El movimiento es el mismo; solo cambia cómo lo describimos.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "Al cambiar el sistema de coordenadas (origen en el suelo con $+y$ hacia arriba, u origen en B con $+y$ hacia abajo), el instante de encuentro y el módulo de las velocidades no cambian. Sí cambian las coordenadas y el signo de las componentes: $v_A = -10\\text{ m/s}$ en un sistema y $+10\\text{ m/s}$ en el otro. El movimiento es el mismo; solo cambia cómo lo describimos.",
    },
    referenceFormula: {
      formula: "y' = 60\\text{ m} - y, \\quad v'_y = -v_y, \\quad t'_e = t_e",
      title: "Cambio de Sistema de Coordenadas (mismo referencial)",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Mezclar sistemas de coordenadas al igualar ecuaciones",
        mistakeType: "Error Metodológico Fatal",
        explanation: "Plantear la ecuación de la piedra A con origen en el piso y la piedra B con origen en la terraza e igualarlas sin usar el mismo sistema de coordenadas.",
      },
      {
        title: "Signos discordantes en la gravedad",
        mistakeType: "Error de Signo",
        explanation: "Poner $g$ positivo para una piedra y negativo para la otra dentro del mismo sistema de coordenadas.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-15-1",
        author: "Esteban Morales",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿Cuál sistema de coordenadas es más recomendable en el parcial?",
        votes: 20,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "El origen en el suelo ($y = 0$) con $+Y$ hacia arriba es el más seguro porque todas las alturas son positivas y la gravedad es consistentemente $-g$.",
            votes: 32,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-16',
    unitId: 'cinematica',
    number: 16,
    title: 'Tiro Oblicuo desde Plataforma Elevada de 15 Metros',
    shortTitle: 'Tiro oblicuo desde plataforma',
    shortSummary: 'Proyectil lanzado desde 15 m asciende a 1 s con 20 m/s a 37°; hallar velocidad inicial, altura máxima y velocidad al piso.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 16 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['Tiro Oblicuo', 'Plataforma', 'Condición Intermedia', 'Altura Máxima', 'Impacto en Suelo'],
    statement: `Se dispara en forma oblicua un proyectil dede una altura de 15 metros sobre el piso. Al segundo de haber sido lanzado, se encuentra ascendiendo con una velocidad de módulo 20 m/s, formando un ángulo de 37° con la horizontal. Halle:
a) la velocidad inicial;
b) las coordenadas de la altura máxima;
c) la velocidad con la que alcanza el piso.`,
    strategy: {
      phenomenon: 'Tiro oblicuo asimétrico desde $y_0 = 15\\text{ m}$ (composición de Galileo): MRU horizontal ($v_x = \\text{cte}$) y MRUV vertical ($a_y = -g$), reconstruyendo $\\vec{v}_0$ desde el dato en $t = 1\\text{ s}$.',
      referenceSystem: 'Origen $(0, 0)$ en el piso al pie del lanzamiento, $+x$ horizontal hacia adelante, $+y$ vertical hacia arriba, $|g| = 10\\text{ m/s}^2$ y terna $3$-$4$-$5$ ($37^\\circ$).',
      roadmap: 'Descomponer $\\vec{v}(1\\text{ s})$ → remontar $v_{0y} = v_y(1) + g(1\\text{ s})$ para hallar $\\vec{v}_0$ → hallar vértice con $v_y = 0$ y tiempo al suelo con $y(t) = 0$.',
    },
    initialData: [
      {
        label: 'Altura de la plataforma',
        symbol: 'y_0',
        value: '15',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El proyectil se dispara desde una plataforma elevada sobre el piso de referencia ($y = 0$). Constituye la cota vertical inicial en las ecuaciones horarias: $y_0 = 15\\text{ m}$.',
        mentionInStatement: 'altura de 15 metros sobre el piso'
      },
      {
        label: 'Instante de observación',
        symbol: 't_1',
        value: '1',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Es el tiempo transcurrido desde el disparo en el que se conoce el vector velocidad instantáneo en magnitud y dirección.',
        mentionInStatement: 'Al segundo de haber sido lanzado'
      },
      {
        label: 'Módulo de velocidad en ascenso',
        symbol: 'v(1)',
        value: '20',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Magnitud de la velocidad en vuelo al segundo de ser lanzado. Se descompone en sus componentes ortogonales horizontal y vertical.',
        mentionInStatement: 'módulo 20 m/s'
      },
      {
        label: 'Ángulo con la horizontal',
        symbol: '\\theta_1',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Indica la inclinación instantánea del vector tangente a la parábola en $t = 1\\text{ s}$, lo cual permite proyectar sobre los ejes: $v_x = v(1)\\cos(37^\\circ)$ y $v_y(1) = v(1)\\sin(37^\\circ)$.',
        mentionInStatement: 'ángulo de 37° con la horizontal'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitatoria uniforme dirigida verticalmente hacia abajo: $\\vec{g} = -10\\,\\check{j}\\text{ m/s}^2$.'
      }
    ],
    simulation: {
      type: 'oblique-projectile-platform',
      platformHeight: 15,
      v0: 27.2,
      angleDeg: 54,
      gravity: 10
    },
    glossary: [
      {
        symbol: 'v_0',
        name: 'Velocidad inicial de disparo',
        value: '27,2 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Vector velocidad con el que parte el proyectil en $t = 0$. Su módulo es $v_0 = \\sqrt{v_{0x}^2 + v_{0y}^2}$ y su ángulo de tiro es $\\alpha = 54^\\circ$.'
      },
      {
        symbol: 'v_x',
        name: 'Componente horizontal de la velocidad',
        value: '16 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Componente en el eje $x$, estrictamente constante en todo el movimiento al despreciar el rozamiento con el aire: $v_x(t) = v_{0x}$.'
      },
      {
        symbol: 'v_y(t)',
        name: 'Componente vertical de la velocidad',
        value: '22 - 10·t m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Componente en el eje $y$, gobernada por la gravedad uniforme: $v_y(t) = v_{0y} - g t$.'
      },
      {
        symbol: 'y_{\\max}',
        name: 'Altura máxima alcanzada',
        value: '39,2 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota vertical de la cúspide parabólica alcanzada cuando la velocidad vertical se anula instantáneamente ($v_y = 0$).'
      },
      {
        symbol: 'v_{\\text{piso}}',
        name: 'Velocidad de impacto en suelo',
        value: '32 m/s (-60°)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Vector velocidad en el instante en que el proyectil intercepta el suelo $y = 0$, con módulo $32\\text{ m/s}$ y ángulo $-60^\\circ$.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Velocidad Inicial (v₀ y ángulo α)',
        questionPrompt: 'a) Halle la velocidad inicial.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición del Vector Velocidad a t = 1 s',
            explanation: 'En el instante $t_1 = 1\\text{ s}$, el proyectil se desplaza a $20\\text{ m/s}$ formando un ángulo de $37^\\circ$ con la horizontal. Descomponemos el vector en sus componentes cartesianas:',
            formulaKatex: 'v_x = v(1) \\cos(37^\\circ), \\qquad v_y(1) = v(1) \\sin(37^\\circ)',
            substitutionKatex: '\\begin{aligned} v_x &= 20\\text{ m/s} \\cdot 0{,}8 = \\mathbf{\\textcolor{#38bdf8}{16\\text{ m/s}}} \\\\ v_y(1) &= 20\\text{ m/s} \\cdot 0{,}6 = \\mathbf{\\textcolor{#fbbf24}{12\\text{ m/s}}} \\end{aligned}',
            resultKatex: 'v_x = 16\\text{ m/s}, \\quad v_y(1) = 12\\text{ m/s}',
            didacticNotes: [
              'Al no existir rozamiento con el aire, la aceleración horizontal es nula ($a_x = 0$). Por lo tanto, la componente horizontal de la velocidad se mantiene estrictamente constante en todo el vuelo: $v_{0x} = v_x(t) = 16\\text{ m/s}$.',
              'El ángulo $37^\\circ$ corresponde al triángulo notable $3-4-5$, donde $\\cos(37^\\circ) = 0{,}8$ y $\\sin(37^\\circ) = 0{,}6$.'
            ],
            keyTakeaway: 'La componente horizontal es constante: $v_{0x} = 16\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Determinación de la Componente Vertical Inicial (v₀y)',
            explanation: 'En el eje vertical, el cuerpo experimenta un MRUV acelerado hacia abajo por la gravedad ($g = 10\\text{ m/s}^2$). Usamos la ecuación horaria de velocidad vertical evaluada en $t = 1\\text{ s}$:',
            formulaKatex: 'v_y(t) = v_{0y} - g t \\implies v_{0y} = v_y(1) + g \\cdot (1\\text{ s})',
            substitutionKatex: 'v_{0y} = 12\\text{ m/s} + 10\\text{ m/s}^2 \\cdot 1\\text{ s} = \\mathbf{\\textcolor{#34d399}{22\\text{ m/s}}}',
            resultKatex: 'v_{0y} = 22\\text{ m/s}',
            didacticNotes: [
              'Como el proyectil estaba ascendiendo a $12\\text{ m/s}$ tras haber sido frenado por la gravedad durante $1\\text{ s}$ (perdiendo $10\\text{ m/s}$), al momento del disparo debía partir con $12 + 10 = 22\\text{ m/s}$.'
            ],
            keyTakeaway: 'La velocidad vertical inicial es $v_{0y} = 22\\text{ m/s}$.'
          },
          {
            stepNumber: 3,
            title: 'Módulo y Dirección del Vector Velocidad Inicial (v₀ y α)',
            explanation: 'Conociendo $v_{0x} = 16\\text{ m/s}$ y $v_{0y} = 22\\text{ m/s}$, calculamos el módulo y el ángulo con la horizontal:',
            formulaKatex: 'v_0 = \\sqrt{v_{0x}^2 + v_{0y}^2}, \\qquad \\tan(\\alpha) = \\frac{v_{0y}}{v_{0x}}',
            substitutionKatex: '\\begin{aligned} v_0 &= \\sqrt{16^2 + 22^2} = \\sqrt{256 + 484} = \\sqrt{740} \\approx \\mathbf{\\textcolor{#34d399}{27{,}2\\text{ m/s}}} \\\\ \\alpha &= \\arctan\\left(\\frac{22}{16}\\right) = \\arctan(1{,}375) \\approx \\mathbf{\\textcolor{#fbbf24}{53{,}97^\\circ \\approx 54^\\circ}} \\end{aligned}',
            resultKatex: 'v_0 = 27{,}2\\text{ m/s}, \\quad \\alpha = 54^\\circ',
            didacticNotes: [
              'El resultado coincide exactamente con la respuesta oficial de la cátedra: $v = 27{,}2\\text{ m/s}$, $\\alpha = 54^\\circ$.'
            ],
            keyTakeaway: 'La velocidad inicial es $v_0 = 27{,}2\\text{ m/s}$ a $54^\\circ$ sobre la horizontal.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Coordenadas de la Altura Máxima (x e y en la Cúspide)',
        questionPrompt: 'b) Halle las coordenadas de la altura máxima.',
        steps: [
          {
            stepNumber: 1,
            title: 'Instante de Altura Máxima (Tiempo de Cúspide)',
            explanation: 'En el punto más alto de la trayectoria parabólica, la velocidad vertical se anula instantáneamente ($v_y = 0$):',
            formulaKatex: 'v_y(t_{\\text{cús}}) = v_{0y} - g t_{\\text{cús}} = 0 \\implies t_{\\text{cús}} = \\frac{v_{0y}}{g}',
            substitutionKatex: 't_{\\text{cús}} = \\frac{22\\text{ m/s}}{10\\text{ m/s}^2} = \\mathbf{\\textcolor{#38bdf8}{2{,}2\\text{ s}}}',
            resultKatex: 't_{\\text{cús}} = 2{,}2\\text{ s}',
            didacticNotes: [
              'El proyectil tarda $2{,}2\\text{ s}$ desde el disparo en alcanzar el ápice de su vuelo.'
            ],
            keyTakeaway: 'El tiempo hasta la cúspide es $t_{\\text{cús}} = 2{,}2\\text{ s}$.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Posición Horizontal x en la Cúspide',
            explanation: 'Sustituimos $t = 2{,}2\\text{ s}$ en la ecuación de movimiento horizontal rectilíneo uniforme:',
            formulaKatex: 'x(t_{\\text{cús}}) = v_{0x} \\cdot t_{\\text{cús}}',
            substitutionKatex: 'x(2{,}2\\text{ s}) = 16\\text{ m/s} \\cdot 2{,}2\\text{ s} = \\mathbf{\\textcolor{#34d399}{35{,}2\\text{ m}}}',
            resultKatex: 'x = 35{,}2\\text{ m}',
            keyTakeaway: 'La coordenada horizontal de la altura máxima es $x = 35{,}2\\text{ m}$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Altura Máxima y',
            explanation: 'Sustituimos $t = 2{,}2\\text{ s}$ en la ecuación horaria vertical, considerando la altura inicial de la plataforma $y_0 = 15\\text{ m}$:',
            formulaKatex: 'y_{\\max} = y_0 + v_{0y} t_{\\text{cús}} - \\frac{1}{2} g t_{\\text{cús}}^2',
            substitutionKatex: 'y_{\\max} = 15\\text{ m} + 22 \\cdot 2{,}2 - 5 \\cdot (2{,}2)^2 = 15 + 48{,}4 - 24{,}2 = \\mathbf{\\textcolor{#34d399}{39{,}2\\text{ m}}}',
            resultKatex: 'y_{\\max} = 39{,}2\\text{ m}',
            didacticNotes: [
              'También se puede verificar respecto de la plataforma sustituyendo $t_{\\text{cús}} = v_{0y}/g$ en $\\Delta y = v_{0y} t_{\\text{cús}} - \\frac{1}{2} g t_{\\text{cús}}^2$: $\\Delta y = 22(2{,}2) - 5(2{,}2)^2 = 24{,}2\\text{ m} \\implies y_{\\max} = 15 + 24{,}2 = 39{,}2\\text{ m}$.'
            ],
            keyTakeaway: 'Las coordenadas de la altura máxima son $(35{,}2\\text{ m};\\, 39{,}2\\text{ m})$.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Velocidad de Impacto en el Piso (Módulo y Ángulo)',
        questionPrompt: 'c) Halle la velocidad con la que alcanza el piso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Tiempo de Vuelo Total hasta el Suelo (y = 0)',
            explanation: 'Planteamos la condición de llegada al piso $y(t) = 0$ con la ecuación horaria cuadrática:',
            formulaKatex: 'y(t) = 15 + 22t - 5t^2 = 0 \\iff 5t^2 - 22t - 15 = 0',
            substitutionKatex: 't = \\frac{-(-22) \\pm \\sqrt{(-22)^2 - 4(5)(-15)}}{2 \\cdot 5} = \\frac{22 \\pm \\sqrt{484 + 300}}{10} = \\frac{22 \\pm \\sqrt{784}}{10} = \\frac{22 \\pm 28}{10}',
            resultKatex: 't_{\\text{impacto}} = \\frac{22 + 28}{10} = \\mathbf{\\textcolor{#38bdf8}{5{,}0\\text{ s}}}',
            didacticNotes: [
              'La solución cuadrática arroja dos raíces: $t = 5{,}0\\text{ s}$ y $t = -0{,}6\\text{ s}$. Descartamos la raíz negativa por ser previa al instante de lanzamiento.',
              'El proyectil permanece en el aire durante exactamente $5\\text{ s}$.'
            ],
            keyTakeaway: 'El proyectil impacta contra el suelo a los $t = 5{,}0\\text{ s}$.'
          },
          {
            stepNumber: 2,
            title: 'Componentes de la Velocidad en el Instante del Impacto',
            explanation: 'Evaluamos las componentes de velocidad en $t = 5{,}0\\text{ s}$:',
            formulaKatex: 'v_x(5) = v_{0x} = 16\\text{ m/s}, \\qquad v_y(5) = v_{0y} - g \\cdot (5\\text{ s})',
            substitutionKatex: 'v_y(5) = 22\\text{ m/s} - 10\\text{ m/s}^2 \\cdot 5\\text{ s} = 22 - 50 = \\mathbf{\\textcolor{#f43f5e}{-28\\text{ m/s}}}',
            resultKatex: 'v_x = 16\\text{ m/s}, \\quad v_y = -28\\text{ m/s}',
            didacticNotes: [
              'La componente vertical negativa ($-28\\text{ m/s}$) indica que el proyectil cae a gran velocidad hacia el suelo.',
              'Observa que el módulo de $v_y$ al llegar al piso ($28\\text{ m/s}$) es mayor que la rapidez vertical de salida ($22\\text{ m/s}$) debido a la caída adicional por debajo de los $15\\text{ m}$ de la plataforma.'
            ],
            keyTakeaway: 'En el impacto, $v_x = 16\\text{ m/s}$ y $v_y = -28\\text{ m/s}$.'
          },
          {
            stepNumber: 3,
            title: 'Módulo y Ángulo del Vector Velocidad de Impacto',
            explanation: 'Componemos ambas magnitudes ortogonales para obtener el vector velocidad resultante al golpear el suelo:',
            formulaKatex: 'v_{\\text{piso}} = \\sqrt{v_x^2 + v_y^2}, \\qquad \\tan(\\alpha_{\\text{piso}}) = \\frac{v_y}{v_x}',
            substitutionKatex: '\\begin{aligned} v_{\\text{piso}} &= \\sqrt{16^2 + (-28)^2} = \\sqrt{256 + 784} = \\sqrt{1040} \\approx \\mathbf{\\textcolor{#34d399}{32{,}25\\text{ m/s} \\approx 32\\text{ m/s}}} \\\\ \\alpha_{\\text{piso}} &= \\arctan\\left(\\frac{-28}{16}\\right) = \\arctan(-1{,}75) \\approx \\mathbf{\\textcolor{#f43f5e}{-60{,}25^\\circ \\approx -60^\\circ}} \\end{aligned}',
            resultKatex: 'v = 32\\text{ m/s}, \\quad \\alpha = -60^\\circ',
            didacticNotes: [
              'El ángulo de $-60^\\circ$ representa un vector orientado hacia abajo y a la derecha (en el cuarto cuadrante), incidiendo en el suelo a $60^\\circ$ por debajo de la horizontal.',
              'Coincide exactamente con la respuesta oficial de la guía: $v = 32\\text{ m/s}, \\alpha = -60^\\circ$.'
            ],
            keyTakeaway: 'La velocidad de llegada al suelo es $v = 32\\text{ m/s}$ con $\\alpha = -60^\\circ$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) v = 27,2 m/s, α = 54°.\nb) x = 35,2 m, y = 39,2 m.\nc) v = 32 m/s, α = -60° (hacia abajo).',
      katex: 'v_0 = 27{,}2\\text{ m/s} \\; (\\alpha = 54^\\circ), \\quad (x, y)_{\\max} = (35{,}2\\text{ m};\\, 39{,}2\\text{ m}), \\quad v_{\\text{piso}} = 32\\text{ m/s} \\; (\\alpha = -60^\\circ)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "En tiro oblicuo desde plataforma ($h_0 = 15\\text{ m}$), el tiempo de vuelo NO es el doble del tiempo de subida ($t_v \\neq 2 t_{\\text{sub}}$), porque el proyectil sigue cayendo por debajo del nivel de lanzamiento hasta el piso.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "En tiro oblicuo desde plataforma ($h_0 = 15\\text{ m}$), el tiempo de vuelo NO es el doble del tiempo de subida ($t_v \\neq 2 t_{\\text{sub}}$), porque el proyectil sigue cayendo por debajo del nivel de lanzamiento hasta el piso.",
    },
    referenceFormula: {
      formula: "x(t) = v_0 \\cos\\alpha \\cdot t, \\quad y(t) = h_0 + v_0 \\sin\\alpha \\cdot t - \\frac{1}{2} g t^2",
      title: "Independencia de Movimientos de Galileo en Tiro Oblicuo Asimétrico",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Usar la fórmula simplificada de alcance horizontal x = v0^2 sin(2a)/g",
        mistakeType: "Fórmula Inaplicable",
        explanation: "Esa fórmula clásica SOLO es válida si la altura inicial y final son idénticas ($y_0 = y_f = 0$). En plataforma elevada su uso está terminantemente prohibido.",
      },
      {
        title: "Omitir la componente vertical al calcular la velocidad de impacto",
        mistakeType: "Error Vectorial",
        explanation: "Olvidar que $v_{\\text{impacto}} = \\sqrt{v_x^2 + v_y^2}$ y que $v_y$ es negativa y de gran magnitud al llegar al suelo.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-16-1",
        author: "Álvaro Castillo",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿El ángulo de impacto con el suelo es igual al ángulo de disparo?",
        votes: 19,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "No, como el proyectil cae $15\\text{ m}$ por debajo de la plataforma, $|v_y|$ aumenta y el vector velocidad impacta con mayor inclinación contra el suelo.",
            votes: 28,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-17',
    unitId: 'cinematica',
    number: 17,
    title: 'Tiro Oblicuo con Impacto en Pared Vertical a 150 Metros',
    shortTitle: 'Tiro oblicuo contra muro a 150 m',
    shortSummary: 'Un proyectil disparado a 53° tiene 30 m/s en la cima e impacta una pared a 150 m; hallar velocidad inicial, altura y choque.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 17 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['Tiro Oblicuo', 'Impacto en Pared', 'Vértice de Trayectoria', 'Vector Velocidad'],
    statement: `Se dispara un proyectil desde el piso formando un ángulo de 53° con la horizontal. Se sabe que en el punto más alto de su trayectoria su velocidad es de 30 m/s y que impacta en una pared situada a 150 metros de distancia del punto de lanzamiento.
a) Haga un esquema de la situación y halle la velocidad inicial.
b) Halle la altura del impacto con la pared.
c) Calcule el vector velocidad en el impacto.`,
    strategy: {
      phenomenon: 'Tiro oblicuo contra un obstáculo vertical: en el punto más alto $v_y = 0$, por lo que la velocidad allí ($30\\text{ m/s}$) es íntegramente $v_{0x} = v_0\\cos 53^\\circ$.',
      referenceSystem: 'Origen $(0, 0)$ en el lanzamiento sobre el piso, $+x$ hacia la pared ($150\\text{ m}$), $+y$ hacia arriba, $|g| = 10\\text{ m/s}^2$ y terna $3$-$4$-$5$ ($53^\\circ$).',
      roadmap: 'Despejar $v_0 = v_x / \\cos 53^\\circ$ y $v_{0y}$ → hallar $t_{\\text{imp}} = 150\\text{ m}/v_x$ → evaluar $y(t_{\\text{imp}})$ y $v_y(t_{\\text{imp}})$ para el vector velocidad.',
    },
    initialData: [
      {
        label: 'Ángulo de disparo',
        symbol: '\\alpha',
        value: '53',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Es el ángulo de elevación respecto a la horizontal. En trigonometría estándar: cos(53°) ≈ 0.6 y sin(53°) ≈ 0.8.',
        mentionInStatement: 'ángulo de 53° con la horizontal'
      },
      {
        label: 'Velocidad en el punto más alto',
        symbol: 'v_{\\text{top}}',
        value: '30',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'En el punto más alto de la trayectoria parabólica, la velocidad vertical se anula por completo (vy = 0). En consecuencia, toda la velocidad en la cúspide es puramente horizontal (v_top = vx = 30 m/s).',
        mentionInStatement: 'punto más alto de su trayectoria su velocidad es de 30 m/s'
      },
      {
        label: 'Distancia a la pared',
        symbol: 'd_{\\text{pared}}',
        value: '150',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la posición horizontal fija de la pared (x = 150 m) donde se interrumpe el vuelo libre del proyectil al chocar.',
        mentionInStatement: 'pared situada a 150 metros'
      }
    ],
    simulation: {
      type: 'projectile-wall',
      vTop: 30,
      angleDeg: 53,
      wallDistance: 150,
    },
    glossary: [
      {
        symbol: '\\alpha',
        name: 'Ángulo de tiro inicial',
        value: '53°',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Ángulo de inclinación del cañón respecto al piso.'
      },
      {
        symbol: 'v_x',
        name: 'Velocidad horizontal constante (MRU)',
        value: '30 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Rapidez en el eje X, constante en todo el vuelo e idéntica a la velocidad en el vértice.'
      },
      {
        symbol: 'x_{\\text{pared}}',
        name: 'Distancia de lanzamiento a la pared',
        value: '150 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Coordenada horizontal fija de impacto.'
      },
      {
        symbol: 'v_0',
        name: 'Módulo de la velocidad de disparo',
        value: '50 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'v₀ = vx / cos(53°) = 30 / 0.6 = 50 m/s.'
      },
      {
        symbol: 'v_{0y}',
        name: 'Componente vertical inicial',
        value: '40 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'v₀y = v₀ · sin(53°) = 50 · 0.8 = 40 m/s.'
      },
      {
        symbol: 't_{\\text{imp}}',
        name: 'Tiempo de vuelo hasta el impacto',
        value: '5 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 't = x / vx = 150 / 30 = 5 s.'
      },
      {
        symbol: 'h_{\\text{imp}}',
        name: 'Altura del impacto en la pared',
        value: '75 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota vertical donde choca el proyectil: y(5) = 40·5 - ½·10·5² = 75 m.'
      },
      {
        symbol: '\\vec{v}_{\\text{imp}}',
        name: 'Vector velocidad en el impacto',
        value: '30 î - 10 ĵ m/s (31.6 m/s a -18.4°)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad vectorial al momento de colisionar con la pared.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Esquema Físico y Determinación de la Velocidad Inicial (v₀)',
        questionPrompt: 'Haga un esquema de la situación y halle la velocidad inicial.',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedad Cinemática en la Altura Máxima',
            explanation: 'En el punto más alto de un tiro parabólico, el móvil deja de ascender para comenzar a descender, por lo que su componente vertical es instantáneamente nula: vy = 0. En ausencia de rozamiento con el aire, el eje X no experimenta aceleración (ax = 0), por lo que vx permanece constante en todo momento:',
            formulaKatex: 'v_x = v_{\\text{top}} = 30\\text{ m/s}',
            didacticNotes: [
              'Por trigonometría del triángulo de velocidades iniciales: vx = v0 · cos(α).'
            ],
            keyTakeaway: 'vx es constante y vale exactamente 30 m/s.'
          },
          {
            stepNumber: 2,
            title: 'Despeje del Módulo de la Velocidad Inicial v₀',
            explanation: 'Despejamos v0 con el ángulo de elevación α = 53° (cos(53°) = 0,6):',
            formulaKatex: 'v_0 = \\frac{v_x}{\\cos(\\alpha)} = \\frac{30\\text{ m/s}}{\\cos(53^\\circ)} = \\frac{30\\text{ m/s}}{0,6} = \\mathbf{\\textcolor{#34d399}{50\\text{ m/s}}}',
            substitutionKatex: 'v_0 = \\frac{\\textcolor{#34d399}{30\\text{ m/s}}}{\\textcolor{#c084fc}{0,6}} = \\mathbf{\\textcolor{#34d399}{50\\text{ m/s}}}',
            resultKatex: 'v_0 = 50\\text{ m/s}',
            didacticNotes: [
              'La componente vertical inicial resulta: v0y = v0 · sin(53°) = 50 · 0,8 = 40 m/s.'
            ],
            keyTakeaway: 'La velocidad inicial de disparo es v₀ = 50 m/s.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Altura del Impacto con la Pared (h)',
        questionPrompt: 'Halle la altura del impacto con la pared.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del Tiempo hasta Alcanzar la Pared',
            explanation: 'Como el movimiento horizontal es un MRU uniforme a vx = 30 m/s, calculamos el tiempo necesario para recorrer los 150 m hasta la pared:',
            formulaKatex: 'x(t_{\\text{imp}}) = d_{\\text{pared}} \\implies v_x \\cdot t_{\\text{imp}} = 150\\text{ m} \\implies t_{\\text{imp}} = \\frac{150\\text{ m}}{30\\text{ m/s}} = \\mathbf{\\textcolor{#fbbf24}{5\\text{ s}}}',
            resultKatex: 't_{\\text{imp}} = 5\\text{ s}',
            didacticNotes: [
              'Nótese que el tiempo para llegar a la altura máxima es t_sub = v0y / g = 40 / 10 = 4 s.',
              'Como t_imp = 5 s > 4 s, el proyectil ya superó la cúspide y se encuentra descendiendo en el momento del impacto.'
            ],
            keyTakeaway: 'El impacto contra la pared ocurre a los 5 segundos de vuelo.'
          },
          {
            stepNumber: 2,
            title: 'Evaluación de la Altura y(5 s)',
            explanation: 'Evaluamos la ecuación horaria vertical para t = 5 s (adoptando g = 10 m/s² conforme a la guía de la cátedra):',
            formulaKatex: 'y(t) = v_{0y} \\cdot t - \\frac{1}{2} g t^2',
            substitutionKatex: 'h = y(5\\text{ s}) = (\\textcolor{#34d399}{40\\text{ m/s}}) \\cdot (\\textcolor{#fbbf24}{5\\text{ s}}) - \\frac{1}{2} (\\textcolor{#f87171}{10\\text{ m/s}^2}) \\cdot (\\textcolor{#fbbf24}{5\\text{ s}})^2 = 200 - 125 = \\mathbf{\\textcolor{#38bdf8}{75\\text{ m}}}',
            resultKatex: 'h = 75\\text{ m}',
            didacticNotes: [
              'La altura máxima alcanzada fue ymax = 40² / (2·10) = 80 m en t = 4 s. En el siguiente segundo cae 5 metros (80 - 5 = 75 m).'
            ],
            keyTakeaway: 'El proyectil choca contra la pared a una altura h = 75 m.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Cálculo del Vector Velocidad en el Instante del Impacto',
        questionPrompt: 'Calcule el vector velocidad en el impacto.',
        steps: [
          {
            stepNumber: 1,
            title: 'Componentes Cartesiana de la Velocidad en t = 5 s',
            explanation: 'Determinamos las dos componentes de la velocidad en el instante de colisión:',
            formulaKatex: '\\begin{cases} v_x = 30\\text{ m/s} \\\\ v_y(5\\text{ s}) = v_{0y} - g \\cdot t = 40 - 10 \\cdot 5 = -10\\text{ m/s} \\end{cases}',
            didacticNotes: [
              'El valor negativo vy = -10 m/s corrobora que el proyectil va en sentido descendente.'
            ],
            keyTakeaway: 'El vector velocidad es v = 30 î - 10 ĵ m/s.'
          },
          {
            stepNumber: 2,
            title: 'Módulo y Dirección del Vector Velocidad de Impacto',
            explanation: 'Calculamos el módulo mediante Pitágoras y el ángulo con la horizontal:',
            formulaKatex: '|\\vec{v}| = \\sqrt{v_x^2 + v_y^2} = \\sqrt{30^2 + (-10)^2} = \\sqrt{1000} \\approx \\mathbf{\\textcolor{#34d399}{31,62\\text{ m/s}}}',
            substitutionKatex: '\\tan(\\alpha_{\\text{imp}}) = \\frac{v_y}{v_x} = \\frac{-10}{30} = -\\frac{1}{3} \\implies \\alpha_{\\text{imp}} = \\arctan(-0,333) = \\mathbf{-18,43^\\circ}',
            resultKatex: '|\\vec{v}| = 31,62\\text{ m/s}, \\quad \\alpha = -18,43^\\circ',
            didacticNotes: [
              'El ángulo α = -18,4° indica que la velocidad apunta 18,4° por debajo de la horizontal hacia la pared.',
              'Coincide exactamente con la respuesta oficial de la guía: v = 31,6 m/s, α = -18,4°.'
            ],
            keyTakeaway: 'En el impacto: v = 31,6 m/s orientado a -18,4°.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La velocidad inicial es v0 = 50 m/s (con vx = 30 m/s y v0y = 40 m/s). b) El impacto ocurre a los 5 s a una altura h = 75 m. c) El vector velocidad de impacto es v = 30 î - 10 ĵ m/s (módulo 31,6 m/s y ángulo de -18,4° con la horizontal).',
      katex: 'v_0 = 50\\text{ m/s}, \\quad h = 75\\text{ m}, \\quad \\vec{v} = 30\\check{i} - 10\\check{j}\\text{ m/s} \\; (31,6\\text{ m/s}, \\; -18,4^\\circ)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "95% Extrema (Problema Estrella de Parcial)",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Para proyectiles con obstáculo vertical (pared a $150\\text{ m}$), calcula primero el tiempo de vuelo horizontal $t_{\\text{pared}} = x_{\\text{pared}} / (v_0 \\cos\\alpha)$. Luego evalúas $y(t_{\\text{pared}})$ y el signo de $v_y(t_{\\text{pared}})$ para saber si impacta subiendo o bajando.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Para proyectiles con obstáculo vertical (pared a $150\\text{ m}$), calcula primero el tiempo de vuelo horizontal $t_{\\text{pared}} = x_{\\text{pared}} / (v_0 \\cos\\alpha)$. Luego evalúas $y(t_{\\text{pared}})$ y el signo de $v_y(t_{\\text{pared}})$ para saber si impacta subiendo o bajando.",
    },
    referenceFormula: {
      formula: "t_{\\text{pared}} = \\frac{x_{\\text{pared}}}{v_0 \\cos\\alpha}, \\quad y(x) = x \\tan\\alpha - \\frac{g x^2}{2 v_0^2 \\cos^2\\alpha}",
      title: "Ecuación de la Trayectoria Cartesiana con Obstáculo Vertical",
      canonPage: "Deducida de las ecuaciones del MRUV (pág. 6)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Evaluar vy sin indicar si sube o baja",
        mistakeType: "Pérdida de Puntaje",
        explanation: "Si $v_y(t_{\\text{pared}}) > 0$, el proyectil impacta en fase ascendente; si $v_y < 0$, impacta en fase descendente. En los parciales siempre exigen aclarar la fase.",
      },
      {
        title: "Grados vs Radianes en la calculadora",
        mistakeType: "Error de Configuración",
        explanation: "Tener la calculadora en radianes (RAD) en lugar de grados sexagesimales (DEG) al calcular $\\cos(53^\\circ)$ y $\\sin(53^\\circ)$.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-17-1",
        author: "Leandro Gutiérrez",
        university: "UTN FRBA",
        timeAgo: "hace 2 días",
        question: "¿Qué ángulo forma el vector velocidad con la pared vertical al chocar?",
        votes: 23,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "El ángulo con la horizontal es $\\theta = \\arctan(v_y/v_x)$. El ángulo con la pared vertical es su complementario: $90^\\circ - |\\theta|$.",
            votes: 34,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-18',
    unitId: 'cinematica',
    number: 18,
    title: 'Lanzamiento Horizontal y Forzado desde Edificio de 20 Metros',
    shortTitle: 'Tiro horizontal y oblicuo en alto',
    shortSummary: 'Piedra lanzada horizontalmente desde 20 m cae a 6 m del edificio; hallar tiempo, velocidad inicial y tiro para llegar en 1 s.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 18 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Tiro Horizontal', 'Tiro Inclinado', 'Caída Libre', 'Edificio', 'Gráficos Cinemáticos'],
    statement: `Desde lo alto de un edificio de 20 metros de altura se arroja una piedra en dirección horizontal con velocidad inicial v0. La piedra golpea en la calle a una distancia de 6 metros del pie del edificio. Calcule:
a) El tiempo que tardó la piedra en golpear el piso;
b) la velocidad inicial v0.
c) ¿Con qué velocidad inicial, en módulo, dirección y sentido, habrá que lanzarla para que llegue al piso en la misma posición anterior en un tiempo de 1 segundo?`,
    strategy: {
      phenomenon: 'Tiro horizontal y tiro oblicuo forzado desde $h_0 = 20\\text{ m}$: la componente vertical fija el tiempo de caída $t$ y el eje horizontal (MRU) determina el alcance $x = v_{0x} t$.',
      referenceSystem: 'Origen $(0, 0)$ al pie del edificio en el suelo, $+x$ hacia adelante, $+y$ vertical hacia arriba ($y_0 = 20\\text{ m}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Con $v_{0y} = 0$, despejar $t$ de $y(t) = 0$ y luego $v_0 = x/t$ → fijando $t\' = 1\\text{ s}$, despejar $v\'_{0x} = x/t\'$ y $v\'_{0y}$ desde $y(1\\text{ s}) = 0$.',
    },
    initialData: [
      {
        label: 'Altura de la azotea del edificio',
        symbol: 'h_0',
        value: '20',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la cota de partida vertical en el sistema de coordenadas con origen en el pie del edificio: $y_0 = 20\\text{ m}$.',
        mentionInStatement: 'edificio de 20 metros de altura'
      },
      {
        label: 'Distancia de impacto en la calle',
        symbol: 'x_{\\text{impacto}}',
        value: '6',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Coordenada del blanco alcanzado sobre el piso: $x = 6\\text{ m}$, con $y = 0$.',
        mentionInStatement: 'distancia de 6 metros del pie del edificio'
      },
      {
        label: 'Componente vertical inicial (tiro horizontal)',
        symbol: 'v_{0y}',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El enunciado especifica que en el caso inicial la piedra se arroja estrictamente en dirección horizontal, por lo que $v_{0y} = 0$.',
        mentionInStatement: 'en dirección horizontal'
      },
      {
        label: 'Tiempo forzado de llegada',
        symbol: 't\'',
        value: '1',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Condición de contorno temporal del inciso c: la piedra debe hacer contacto con el mismo punto $(6\\text{ m}, 0)$ en exactamente un segundo.',
        mentionInStatement: 'tiempo de 1 segundo'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración constante de la gravedad en sentido descendente: $g = 10\\text{ m/s}^2$.'
      }
    ],
    simulation: {
      type: 'horizontal-throw-building',
      buildingHeight: 20,
      targetDistance: 6,
      gravity: 10
    },
    glossary: [
      {
        symbol: 'v_0',
        name: 'Velocidad inicial horizontal (Caso 1)',
        value: '3 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Rapidez horizontal requerida para cubrir la distancia $x = 6\\text{ m}$ durante el tiempo de caída libre: $v_0 = x / t = 3\\text{ m/s}$.'
      },
      {
        symbol: 't',
        name: 'Tiempo de caída libre (Caso 1)',
        value: '2 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo transcurrido desde el lanzamiento horizontal hasta que la piedra intercepta la calle: $t = \\sqrt{2h/g} = 2\\text{ s}$.'
      },
      {
        symbol: 'v\'_{0x}',
        name: 'Componente horizontal (Caso 2 forzado)',
        value: '6 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Componente horizontal requerida para recorrer $6\\text{ m}$ en $1\\text{ s}$: $v\'_{0x} = 6 / 1 = 6\\text{ m/s}$.'
      },
      {
        symbol: 'v\'_{0y}',
        name: 'Componente vertical inicial (Caso 2 forzado)',
        value: '-15 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad vertical hacia abajo necesaria para forzar el impacto a los $1\\text{ s}$: $v\'_{0y} = -15\\text{ m/s}$.'
      },
      {
        symbol: 'v\'_0',
        name: 'Velocidad inicial forzada y ángulo',
        value: '16,15 m/s (-68,2°)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Vector velocidad inicial en módulo ($16{,}15\\text{ m/s}$) y ángulo ($-68{,}2^\\circ$) apuntando hacia el suelo.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Tiempo de Vuelo hasta Golpear el Piso (t)',
        questionPrompt: 'a) El tiempo que tardó la piedra en golpear el piso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la Ecuación Horaria Vertical (Caída Libre)',
            explanation: 'Dado que la piedra se arroja horizontalmente, la componente vertical de la velocidad inicial es nula ($v_{0y} = 0$). El movimiento vertical es una caída libre pura descrita por:',
            formulaKatex: 'y(t) = y_0 + v_{0y} t - \\frac{1}{2} g t^2 = h_0 - \\frac{1}{2} g t^2',
            didacticNotes: [
              'La independencia de los movimientos formulada por Galileo Galilei establece que el tiempo de descenso vertical es totalmente independiente de la velocidad horizontal $v_0$ con la que fue arrojada.'
            ],
            keyTakeaway: 'En el eje vertical el movimiento es una caída libre pura desde $y_0 = 20\\text{ m}$.'
          },
          {
            stepNumber: 2,
            title: 'Resolución de la Condición de Llegada al Suelo',
            explanation: 'En el instante en que la piedra hace impacto contra la calle, la altura es $y(t) = 0$:',
            formulaKatex: 'h_0 - \\frac{1}{2} g t^2 = 0 \\implies t = \\sqrt{\\frac{2 h_0}{g}}',
            substitutionKatex: 't = \\sqrt{\\frac{2 \\cdot 20\\text{ m}}{10\\text{ m/s}^2}} = \\sqrt{\\frac{40}{10}} = \\sqrt{4} = \\mathbf{\\textcolor{#34d399}{2\\text{ s}}}',
            resultKatex: 't = 2\\text{ s}',
            didacticNotes: [
              'El tiempo de vuelo es exactamente $t = 2\\text{ s}$. Coincide con la respuesta oficial de la cátedra.'
            ],
            keyTakeaway: 'La piedra tarda $t = 2\\text{ s}$ en llegar al suelo.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo de la Velocidad Inicial Horizontal (v₀)',
        questionPrompt: 'b) la velocidad inicial v0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuación Horaria Horizontal y Despeje de v₀',
            explanation: 'En el eje horizontal no actúa fuerza alguna (despreciando la fricción con el aire), por lo que la velocidad $v_0$ permanece constante (MRU):',
            formulaKatex: 'x(t) = v_0 \\cdot t \\implies v_0 = \\frac{x(t)}{t}',
            substitutionKatex: 'v_0 = \\frac{6\\text{ m}}{2\\text{ s}} = \\mathbf{\\textcolor{#34d399}{3\\text{ m/s}}}',
            resultKatex: 'v_0 = 3\\text{ m/s}',
            didacticNotes: [
              'En forma vectorial: $\\vec{v}_0 = 3\\,\\check{i}\\text{ m/s}$.',
              'Durante los $2\\text{ s}$ de vuelo, la piedra avanza horizontalmente a razón de $3\\text{ m}$ por cada segundo, alcanzando con exactitud la marca de $6\\text{ m}$ en la calle.'
            ],
            keyTakeaway: 'La velocidad inicial con la que se arrojó es $v_0 = 3\\text{ m/s}$ horizontal.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Velocidad Inicial Requerida para Impactar en t = 1 s (Módulo, Dirección y Sentido)',
        questionPrompt: 'c) ¿Con qué velocidad inicial, en módulo, dirección y sentido, habrá que lanzarla para que llegue al piso en la misma posición anterior en un tiempo de 1 segundo?',
        steps: [
          {
            stepNumber: 1,
            title: 'Componente Horizontal de la Nueva Velocidad Inicial (v\'₀x)',
            explanation: 'Para recorrer los mismos $x = 6\\text{ m}$ en un tiempo de vuelo forzado de $t\' = 1\\text{ s}$, la componente horizontal debe ser:',
            formulaKatex: 'x = v\'_{0x} \\cdot t\' \\implies v\'_{0x} = \\frac{6\\text{ m}}{1\\text{ s}} = \\mathbf{\\textcolor{#38bdf8}{6\\text{ m/s}}}',
            resultKatex: 'v\'_{0x} = 6\\text{ m/s}',
            keyTakeaway: 'La componente horizontal requerida es $v\'_{0x} = 6\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Determinación de la Componente Vertical Inicial (v\'₀y)',
            explanation: 'En el eje vertical, la piedra debe descender desde $y_0 = 20\\text{ m}$ hasta el suelo ($y = 0$) en solo $1\\text{ s}$. Planteamos la ecuación horaria de posición vertical:',
            formulaKatex: 'y(t\') = y_0 + v\'_{0y} t\' - \\frac{1}{2} g (t\')^2 = 0',
            substitutionKatex: '20 + v\'_{0y} \\cdot (1) - 5 \\cdot (1)^2 = 0 \\implies 15 + v\'_{0y} = 0 \\implies v\'_{0y} = \\mathbf{\\textcolor{#f43f5e}{-15\\text{ m/s}}}',
            resultKatex: 'v\'_{0y} = -15\\text{ m/s}',
            didacticNotes: [
              'El signo negativo ($v\'_{0y} = -15\\text{ m/s}$) indica fundamentalmente que la piedra no puede arrojarse horizontalmente ni hacia arriba; debe ser lanzada enérgicamente hacia abajo para acelerar su llegada al piso en la mitad del tiempo normal de caída libre.'
            ],
            keyTakeaway: 'La componente vertical inicial debe ser hacia abajo: $v\'_{0y} = -15\\text{ m/s}$.'
          },
          {
            stepNumber: 3,
            title: 'Módulo y Dirección del Vector Velocidad Inicial (v\'₀ y α)',
            explanation: 'Calculamos el módulo mediante Pitágoras y el ángulo $\\alpha$ formado con el semieje horizontal positivo:',
            formulaKatex: 'v\'_0 = \\sqrt{(v\'_{0x})^2 + (v\'_{0y})^2}, \\qquad \\tan(\\alpha) = \\frac{v\'_{0y}}{v\'_{0x}}',
            substitutionKatex: '\\begin{aligned} v\'_0 &= \\sqrt{6^2 + (-15)^2} = \\sqrt{36 + 225} = \\sqrt{261} \\approx \\mathbf{\\textcolor{#34d399}{16{,}155\\text{ m/s} \\approx 16{,}15\\text{ m/s}}} \\\\ \\alpha &= \\arctan\\left(\\frac{-15}{6}\\right) = \\arctan(-2{,}5) \\approx \\mathbf{\\textcolor{#fbbf24}{-68{,}2^\\circ}} \\end{aligned}',
            resultKatex: 'v\'_0 = 16{,}15\\text{ m/s}, \\quad \\alpha = -68{,}2^\\circ',
            didacticNotes: [
              'En forma vectorial: $\\vec{v}\'_0 = 6\\,\\check{i} - 15\\,\\check{j}\\text{ m/s}$.',
              'El ángulo $\\alpha = -68{,}2^\\circ$ expresa con total claridad física que la velocidad inicial debe orientarse $68{,}2^\\circ$ por debajo de la horizontal, dirigida hacia adelante y hacia el suelo.',
              'Coincide exactamente con la respuesta oficial de la cátedra: $v_0 = 16{,}15\\text{ m/s}, \\alpha = -68{,}2^\\circ$.'
            ],
            keyTakeaway: 'Debe lanzarse con $v\'_0 = 16{,}15\\text{ m/s}$ apuntando a $-68{,}2^\\circ$ bajo la horizontal.'
          },
          {
            stepNumber: 4,
            title: 'Complemento (no lo pide la guía): comparación de las dos trayectorias y(x)',
            explanation: 'Despejando el tiempo $t = x / v_{0x}$ obtenemos la ecuación de la trayectoria parabólica $y(x)$ para ambos casos:',
            formulaKatex: '\\begin{cases} \\textbf{Caso 1 (Horizontal):} & y_1(x) = 20 - \\frac{5}{3^2} x^2 = 20 - \\frac{5}{9} x^2 \\\\ \\textbf{Caso 2 (Forzado):} & y_2(x) = 20 - \\frac{15}{6} x - \\frac{5}{6^2} x^2 = 20 - 2{,}5 x - \\frac{5}{36} x^2 \\end{cases}',
            graph: {
              title: 'Trayectoria Espacial en el Plano Vertical y(x)',
              xLabel: 'x (m)',
              yLabel: 'y (m)',
              tMin: 0,
              tMax: 6.5,
              yMin: 0,
              yMax: 22,
              curves: [
                {
                  id: 'caso1',
                  name: 'Caso 1: Tiro Horizontal (v₀ = 3 m/s, t = 2 s)',
                  color: '#38bdf8',
                  fn: (x: number) => (x <= 6 ? 20 - (5 / 9) * x * x : NaN),
                  katexFormula: 'y_1(x) = 20 - \\frac{5}{9}x^2'
                },
                {
                  id: 'caso2',
                  name: 'Caso 2: Tiro Forzado (v₀ = 16,15 m/s, t = 1 s)',
                  color: '#fbbf24',
                  fn: (x: number) => (x <= 6 ? Math.max(0, 20 - 2.5 * x - (5 / 36) * x * x) : NaN),
                  katexFormula: 'y_2(x) = 20 - 2{,}5x - \\frac{5}{36}x^2'
                }
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 20,
                  label: 'Azotea (0, 20 m)',
                  color: '#a855f7',
                  katexCoords: '(0\\text{ m}, 20\\text{ m})'
                },
                {
                  t: 6,
                  val: 0,
                  label: '🚩 Impacto Común (6 m, 0 m)',
                  color: '#ef4444',
                  katexCoords: '(6\\text{ m}, 0\\text{ m})'
                }
              ]
            },
            didacticNotes: [
              'En el caso 1, la parábola tiene tangente horizontal en el origen ($dy/dx = 0$ en $x = 0$).',
              'En el caso 2, la parábola sale inclinada hacia abajo con pendiente inicial $-2{,}5$ ($\\tan(-68{,}2^\\circ) = -2{,}5$), impactando con mayor velocidad en el mismo punto de la calle.'
            ],
            keyTakeaway: 'Ambas trayectorias parten del mismo punto $(0, 20\\text{ m})$ y convergen en el mismo impacto $(6\\text{ m}, 0)$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) t = 2 s.\nb) v0 = 3 m/s.\nc) v0 = 16,15 m/s, α = -68,2° (orientada hacia abajo y adelante: v = 6 î - 15 ĵ m/s).',
      katex: 't = 2\\text{ s}, \\quad v_0 = 3\\text{ m/s}, \\quad v\'_0 = 16{,}15\\text{ m/s} \\; (\\alpha = -68{,}2^\\circ)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Lanzamiento horizontal: el ángulo de salida es cero ($\\alpha = 0^\\circ$), por lo que $v_{0y} = 0$. El tiempo de caída al suelo DEPENDE EXCLUSIVAMENTE DE LA ALTURA: $t_c = \\sqrt{2h/g}$. La velocidad horizontal $v_0$ solo determina el alcance.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Lanzamiento horizontal: el ángulo de salida es cero ($\\alpha = 0^\\circ$), por lo que $v_{0y} = 0$. El tiempo de caída al suelo DEPENDE EXCLUSIVAMENTE DE LA ALTURA: $t_c = \\sqrt{2h/g}$. La velocidad horizontal $v_0$ solo determina el alcance.",
    },
    referenceFormula: {
      formula: "t_c = \\sqrt{\\frac{2h}{g}}, \\quad x_{\\text{alcance}} = v_0 \\cdot t_c",
      title: "Composición Canónica de Lanzamiento Horizontal de Galileo",
      canonPage: "Deducida de las ecuaciones del MRUV (pág. 6)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Creer que mayor velocidad horizontal aumenta el tiempo de caída",
        mistakeType: "Error Conceptual Crítico",
        explanation: "Creer que un proyectil más veloz tarda más en tocar el suelo. Ambos tardan exactamente lo mismo porque el eje vertical está desacoplado del horizontal.",
      },
      {
        title: "Omitir la velocidad horizontal en el vector de impacto",
        mistakeType: "Error Vectorial",
        explanation: "Reportar solo $v_y = g t_c$ como velocidad final, olvidando que $v_x = v_0$ se mantiene inalterada y que $v_{\\text{final}} = \\sqrt{v_0^2 + v_y^2}$.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-18-1",
        author: "Agustina Vidal",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿La aceleración en el punto más alto del lanzamiento horizontal es cero?",
        votes: 21,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "¡No! La aceleración en TODO momento de la trayectoria aérea es la de la gravedad $\\vec{g}$, constante y dirigida verticalmente hacia abajo.",
            votes: 31,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-19',
    unitId: 'cinematica',
    number: 19,
    title: 'Lanzamiento Balístico de Dos Flechas: Alturas Máximas, Ángulos Complementarios y Demostración de Alcance Común',
    shortTitle: 'Flechas y ángulos complementarios',
    shortSummary: 'Dos flechas de igual rapidez (una a 37°) caen a 240 m en 6 s y 8 s; hallar alturas máximas, segundo ángulo y complementarios.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 19 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Tiro Oblicuo', 'Balística', 'Ángulos Complementarios', 'Alcance Horizontal', 'Ballesta', 'Demostración Analítica'],
    statement: `Se lanzan simultáneamente dos flechas con ballestas desde una misma posición sobre el piso con velocidades iniciales de igual módulo, la primera de ellas formando un ángulo de 37° con la horizontal. Seis segundos después hace impacto con el piso la primera a 240 metros del punto de lanzamiento y dos segundos más tarde cae la segunda en el mismo lugar.
a) Halle la altura máxima alcanzada por la primera flecha.
b) Halle el ángulo con el que fue lanzada la segunda flecha y la altura máxima alcanzada por la misma.
c) ¿Qué condición cumple la suma de los ángulos de lanzamiento de ambas flechas?
d) Demuestre que los disparos con el mismo módulo de la velocidad inicial y con la misma condición deducida en c) tienen el mismo alcance.`,
    strategy: {
      phenomenon: 'Tiro parabólico desde el suelo ($y_0 = 0$): el MRU horizontal fija $v_{0x} = X/t_{\\text{vuelo}}$ y dos ángulos complementarios ($\\alpha + \\beta = 90^\\circ$) comparten igual alcance horizontal.',
      referenceSystem: 'Origen $(0, 0)$ en el punto de disparo, $+x$ en el sentido del alcance ($X = 240\\text{ m}$), $+y$ hacia arriba, $|g| = 10\\text{ m/s}^2$ y terna $3$-$4$-$5$.',
      roadmap: 'Hallar $v_{0x1} = X/t_1$, $v_0$ y $t_{\\text{sub}}$ para $h_1$ → repetir con $t_2 = 8\\text{ s}$ para hallar $\\beta$ y $h_2$ → verificar $\\alpha + \\beta = 90^\\circ$ y $\\sin(2\\beta) = \\sin(2\\alpha)$.',
    },
    initialData: [
      {
        label: 'Ángulo de disparo de la 1ª flecha',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación inicial de elevación respecto de la horizontal para el primer proyectil.',
        mentionInStatement: 'formando un ángulo de 37° con la horizontal'
      },
      {
        label: 'Tiempo de vuelo de la 1ª flecha',
        symbol: 't_1',
        value: '6',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Intervalo de tiempo transcurrido desde el disparo simultáneo hasta el impacto de la primera flecha en el suelo.',
        mentionInStatement: 'Seis segundos después hace impacto con el piso la primera'
      },
      {
        label: 'Alcance horizontal común',
        symbol: 'X',
        value: '240',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Posición de impacto en el eje horizontal para ambos proyectiles.',
        mentionInStatement: 'a 240 metros del punto de lanzamiento'
      },
      {
        label: 'Tiempo de vuelo de la 2ª flecha',
        symbol: 't_2',
        value: '8',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'La segunda flecha cae dos segundos más tarde que la primera: $t_2 = 6\\text{ s} + 2\\text{ s} = 8\\text{ s}$.',
        mentionInStatement: 'dos segundos más tarde cae la segunda en el mismo lugar'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitacional estándar UTN FRBA en sentido descendente.'
      }
    ],
    simulation: {
      type: 'dual-arrows-complementary',
      v0: 50,
      alphaDeg: 37,
      betaDeg: 53,
      range: 240,
      h1Max: 45,
      h2Max: 80,
      tFlight1: 6,
      tFlight2: 8,
      gravity: 10
    },
    glossary: [
      {
        symbol: 'v_0',
        name: 'Módulo común de velocidad inicial',
        value: '50 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Rapidez de eyección en la boca de ambas ballestas: $v_0 = v_{0x} / \\cos\\alpha = 40 / 0{,}8 = 50\\text{ m/s}$.'
      },
      {
        symbol: 'h_1',
        name: 'Altura máxima de la primera flecha',
        value: '45 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Vértice de la parábola rasante de 37° alcanzado a los 3 segundos: $h_1 = v_{0y1}^2 / (2g) = 45\\text{ m}$.'
      },
      {
        symbol: '\\beta',
        name: 'Ángulo de tiro de la segunda flecha',
        value: '53°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo de mayor elevación complementario: $\\beta = \\arccos(v_{0x2}/v_0) = \\arccos(30/50) = 53^\\circ$.'
      },
      {
        symbol: 'h_2',
        name: 'Altura máxima de la segunda flecha',
        value: '80 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota máxima alcanzada a los 4 segundos por el proyectil de mayor ángulo: $h_2 = y_2(4\\text{ s}) = v_{0y2} t_{\\text{sub2}} - \\frac{1}{2} g t_{\\text{sub2}}^2 = 80\\text{ m}$.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Altura Máxima de la Primera Flecha (h₁)',
        questionPrompt: 'a) Halle la altura máxima alcanzada por la primera flecha.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición Cinemática Horizontal y Módulo v₀',
            explanation: 'En el eje horizontal el movimiento es rectilíneo uniforme ($a_x = 0$). Dado que la flecha recorre $X = 240\\text{ m}$ en $t_1 = 6\\text{ s}$:',
            formulaKatex: 'X = v_{0x1} \\cdot t_1 \\implies v_{0x1} = \\frac{X}{t_1}',
            substitutionKatex: 'v_{0x1} = \\frac{240\\text{ m}}{6\\text{ s}} = \\mathbf{\\textcolor{#38bdf8}{40\\text{ m/s}}}',
            resultKatex: 'v_{0x1} = 40\\text{ m/s}',
            didacticNotes: [
              'Conociendo que $\\alpha = 37^\\circ$, sabemos que $\\cos(37^\\circ) \\approx 0{,}8$ y $\\sin(37^\\circ) \\approx 0{,}6$.',
              'El módulo de la velocidad inicial común es: $v_0 = \\frac{v_{0x1}}{\\cos(37^\\circ)} = \\frac{40}{0{,}8} = 50\\text{ m/s}$.',
              'Por consiguiente, la componente vertical inicial es: $v_{0y1} = v_0 \\sin(37^\\circ) = 50 \\cdot 0{,}6 = 30\\text{ m/s}$.'
            ],
            keyTakeaway: 'La velocidad inicial es de $v_0 = 50\\text{ m/s}$, con componentes $(v_{0x1}, v_{0y1}) = (40, 30)\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Vértice de Altura Máxima (h₁)',
            explanation: 'En la altura máxima la componente vertical de la velocidad se anula: $v_{y1}(t_{\\text{sub}}) = v_{0y1} - g t_{\\text{sub}} = 0 \\implies t_{\\text{sub}} = v_{0y1}/g = 30/10 = 3\\text{ s}$. Sustituyendo $t_{\\text{sub}}$ en la ecuación horaria vertical $y_1(t) = v_{0y1} t - \\frac{1}{2} g t^2$:',
            formulaKatex: 't_{\\text{sub}} = \\frac{v_{0y1}}{g} = 3\\text{ s}, \\quad h_1 = y_1(t_{\\text{sub}}) = v_{0y1} t_{\\text{sub}} - \\frac{1}{2} g t_{\\text{sub}}^2',
            substitutionKatex: 'h_1 = (30\\text{ m/s})(3\\text{ s}) - \\frac{1}{2}(10\\text{ m/s}^2)(3\\text{ s})^2 = 90 - 45 = \\mathbf{\\textcolor{#34d399}{45\\text{ m}}}',
            resultKatex: 'h_1 = 45\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la cátedra: $h_1 = 45\\text{ m}$.'
            ],
            keyTakeaway: 'La primera flecha alcanza una altura máxima de $45\\text{ m}$ a los $3\\text{ s}$ de vuelo.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Ángulo de Lanzamiento y Altura Máxima de la Segunda Flecha (β, h₂)',
        questionPrompt: 'b) Halle el ángulo con el que fue lanzada la segunda flecha y la altura máxima alcanzada por la misma.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación de la Componente Horizontal y Ángulo β',
            explanation: 'La segunda flecha cae en el mismo lugar ($X = 240\\text{ m}$), pero su tiempo total de vuelo es $t_2 = 6\\text{ s} + 2\\text{ s} = 8\\text{ s}$:',
            formulaKatex: 'v_{0x2} = \\frac{X}{t_2} = \\frac{240\\text{ m}}{8\\text{ s}} = 30\\text{ m/s}',
            substitutionKatex: '\\cos(\\beta) = \\frac{v_{0x2}}{v_0} = \\frac{30\\text{ m/s}}{50\\text{ m/s}} = 0{,}6 \\implies \\beta = \\arccos(0{,}6) = \\mathbf{\\textcolor{#34d399}{53^\\circ}}',
            resultKatex: '\\beta = 53^\\circ',
            didacticNotes: [
              'Como ambas ballestas imprimen el mismo módulo $v_0 = 50\\text{ m/s}$, una menor velocidad horizontal ($30\\text{ m/s}$ vs $40\\text{ m/s}$) exige un ángulo de disparo más empinado.',
              'Al ser $\\cos(\\beta) = 0{,}6$, el ángulo es exactamente $\\beta = 53^\\circ$ (el ángulo complementario estándar en la terna 3-4-5).'
            ],
            keyTakeaway: 'El ángulo de lanzamiento de la segunda flecha es $\\beta = 53^\\circ$.'
          },
          {
            stepNumber: 2,
            title: 'Componente Vertical y Altura Máxima h₂',
            explanation: 'Con $\\beta = 53^\\circ$, la componente vertical es $v_{0y2} = v_0 \\sin(53^\\circ) = 50 \\cdot 0{,}8 = 40\\text{ m/s}$. De $v_{y2}(t_{\\text{sub2}}) = v_{0y2} - g t_{\\text{sub2}} = 0$ despejamos $t_{\\text{sub2}} = 40/10 = 4\\text{ s}$ y sustituimos en $y_2(t) = v_{0y2} t - \\frac{1}{2} g t^2$:',
            formulaKatex: 't_{\\text{sub2}} = \\frac{v_{0y2}}{g} = 4\\text{ s}, \\quad h_2 = y_2(t_{\\text{sub2}}) = v_{0y2} t_{\\text{sub2}} - \\frac{1}{2} g t_{\\text{sub2}}^2',
            substitutionKatex: 'h_2 = (40\\text{ m/s})(4\\text{ s}) - \\frac{1}{2}(10\\text{ m/s}^2)(4\\text{ s})^2 = 160 - 80 = \\mathbf{\\textcolor{#34d399}{80\\text{ m}}}',
            resultKatex: 'h_2 = 80\\text{ m}',
            didacticNotes: [
              'El tiempo de vuelo total es el doble del tiempo de ascenso: $2 \\cdot 4\\text{ s} = 8\\text{ s}$, cerrando perfectamente la consistencia con el enunciado.'
            ],
            keyTakeaway: 'La segunda flecha alcanza $h_2 = 80\\text{ m}$ a los $4\\text{ s}$ de vuelo.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Condición de la Suma de los Ángulos de Disparo',
        questionPrompt: 'c) ¿Qué condición cumple la suma de los ángulos de lanzamiento de ambas flechas?',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación de la Suma Angular',
            explanation: 'Sumando los dos ángulos de elevación hallados:',
            formulaKatex: '\\alpha + \\beta = 37^\\circ + 53^\\circ = 90^\\circ = \\frac{\\pi}{2}\\text{ rad}',
            resultKatex: '\\alpha + \\beta = \\frac{\\pi}{2}',
            didacticNotes: [
              'Los ángulos son complementarios. Forman un cuadrante recto perfecto ($90^\\circ$).'
            ],
            keyTakeaway: 'La suma de los ángulos de elevación es $\\frac{\\pi}{2}$ radianes ($90^\\circ$, complementarios).'
          }
        ]
      },
      {
        letter: 'd',
        title: 'Demostración General de Alcance Idéntico para Ángulos Complementarios',
        questionPrompt: 'd) Demuestre que los disparos con el mismo módulo de la velocidad inicial y con la misma condición deducida en c) tienen el mismo alcance.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fórmula Canónica del Alcance Horizontal',
            explanation: 'En un tiro parabólico plano que parte y aterriza al mismo nivel horizontal ($y_0 = y_f = 0$), el tiempo de vuelo es $t_{\\text{vuelo}} = \\frac{2 v_0 \\sin\\theta}{g}$. Sustituyendo en la ecuación de avance horizontal:',
            formulaKatex: 'X(\\theta) = v_{0x} \\cdot t_{\\text{vuelo}} = (v_0 \\cos\\theta) \\cdot \\left(\\frac{2 v_0 \\sin\\theta}{g}\\right) = \\frac{v_0^2 \\cdot (2 \\sin\\theta \\cos\\theta)}{g} = \\frac{v_0^2 \\sin(2\\theta)}{g}',
            didacticNotes: [
              'Esta fórmula no figura en el Resumen: se deduce de las ecuaciones del MRUV (pág. 6) y vale solo si el proyectil sale y llega al mismo nivel.'
            ],
            keyTakeaway: 'El alcance es proporcional a $\\sin(2\\theta)$.'
          },
          {
            stepNumber: 2,
            title: 'Aplicación de la Condición Angular Complementaria',
            explanation: 'Sea un ángulo $\\alpha$ y su ángulo complementario $\\beta = 90^\\circ - \\alpha$. Evaluamos el alcance de $\\beta$:',
            formulaKatex: 'X(\\beta) = \\frac{v_0^2 \\sin(2\\beta)}{g} = \\frac{v_0^2 \\sin(2(90^\\circ - \\alpha))}{g} = \\frac{v_0^2 \\sin(180^\\circ - 2\\alpha)}{g}',
            didacticNotes: [
              'Por la identidad de ángulos suplementarios en trigonometría: $\\sin(180^\\circ - \\phi) = \\sin(\\phi)$ para cualquier ángulo $\\phi$.',
              'Aplicando $\\phi = 2\\alpha$: $\\sin(180^\\circ - 2\\alpha) = \\sin(2\\alpha)$.'
            ],
            substitutionKatex: 'X(\\beta) = \\frac{v_0^2 \\sin(2\\alpha)}{g} = X(\\alpha) = \\mathbf{\\textcolor{#34d399}{\\text{Q.E.D. (Queda Demostrado)}}}',
            resultKatex: 'X(\\alpha) = X(\\beta) = \\frac{v_0^2 \\sin(2\\alpha)}{g}',
            keyTakeaway: 'Todo par de disparos con igual $v_0$ cuyos ángulos sumen $90^\\circ$ poseen exactamente el mismo alcance horizontal.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) h1 = 45 m.\nb) β = 53°, h2 = 80 m.\nc) α + β = π/2.\nd) Demostrado: X = (v0² · sin(2θ))/g es idéntico para ángulos complementarios sin(2(90°-θ)) = sin(180°-2θ) = sin(2θ).',
      katex: 'h_1 = 45\\text{ m}, \\quad \\beta = 53^\\circ, \\quad h_2 = 80\\text{ m}, \\quad \\alpha + \\beta = \\frac{\\pi}{2}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "La propiedad de los ángulos complementarios es una de las preguntas teóricas favoritas en los parciales de UTN. Recuerden siempre que para un mismo módulo v₀, el tiro rasante (ángulo menor a 45°) tarda MENOS tiempo en llegar al blanco que el tiro elevado (ángulo mayor a 45°), aunque ambos impacten con exactitud milimétrica en el mismo lugar.",
    },
    referenceFormula: {
      formula: "x(t) = x_0 + v_x t, \\quad y(t) = y_0 + v_{0y} t + \\frac{1}{2} a_y t^2, \\quad v_y(t) = v_{0y} + a_y t",
      title: "Ecuaciones Horarias de Tiro Oblicuo (MRU Horizontal y MRUV Vertical)",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Confundir la velocidad horizontal con el módulo de la velocidad inicial",
        mistakeType: "Error de Componentes",
        explanation: "Tomar 240 m / 6 s = 40 m/s y asumir que 40 m/s es el módulo total v₀. 40 m/s es únicamente la componente horizontal v₀x. El módulo total es v₀ = 40 / cos(37°) = 50 m/s.",
      },
      {
        title: "Olvidar sumar los 2 segundos al tiempo de la primera flecha",
        mistakeType: "Lectura Superficial",
        explanation: "El enunciado indica que la segunda flecha cae 'dos segundos más tarde' que la primera, lo que significa t₂ = 6 s + 2 s = 8 s, no t₂ = 2 s.",
      },
      {
        title: "Error de signo en la identidad suplementaria",
        mistakeType: "Falla Analítica",
        explanation: "Escribir sin(180° - 2α) = -sin(2α). En el primer y segundo cuadrante el seno es SIEMPRE POSITIVO, por lo que sin(180° - 2α) = +sin(2α).",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-19-1",
        author: "Facundo Morales",
        university: "UTN FRBA",
        timeAgo: "hace 1 día",
        question: "¿Por qué si ambas flechas tienen el mismo alcance, la flecha 2 tarda más tiempo en caer?",
        votes: 28,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "Porque la flecha 2 fue disparada a 53°, lo que le otorgó una componente vertical inicial mucho mayor (40 m/s frente a 30 m/s). El tiempo de vuelo depende EXCLUSIVAMENTE de v₀y (t_vuelo = 2·v₀y / g). Como sube más alto (80 m frente a 45 m), tarda 8 segundos frente a los 6 segundos de la flecha 1.",
            votes: 42,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-20',
    unitId: 'cinematica',
    number: 20,
    title: 'Bombardero Horizontal sobre Acantilado: Caída Libre, Rasante de Costa y Blanco Flotante',
    shortTitle: 'Bombardero sobre acantilado',
    shortSummary: 'Un avión a 2000 m y 648 km/h suelta una bomba que roza un acantilado y cae 0,2 s después; hallar tiempos, altura y distancias.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 20 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['Tiro Horizontal', 'Acantilado', 'Independencia de Movimientos', 'Blanco Flotante', 'Bombardero', 'Geometría'],
    statement: `Un avión que vuela horizontalmente a una altura de 2000 metros sobre una costa acantilada a una velocidad de 648 km/h deja caer una bomba sobre una señal (S) ubicada en el piso. La bomba pasa justo sobre el borde del acantilado (B) y dos décimas de segundo después hace impacto sobre un blanco flotante (C). Halle:
a) el tiempo de vuelo de la bomba;
b) la altura h del acantilado;
c) la distancia entre el avión y el blanco en el instante del impacto;
d) la distancia d entre el blanco y la costa acantilada;
e) la distancia recorrida por el avión durante el tiempo de vuelo de la bomba.`,
    strategy: {
      phenomenon: 'Tiro horizontal desde $v_0$ constante del avión: al soltarse, la bomba conserva $v_x = v_0$ (MRU) mientras cae libremente ($v_{0y} = 0$), manteniéndose siempre debajo del avión.',
      referenceSystem: 'Nivel del mar en $y = 0$, $+y$ hacia arriba, $+x$ en el sentido de vuelo ($v_0 = 180\\text{ m/s}$), origen $x = 0$ al soltar la bomba y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $t_B$ de los primeros $2000\\text{ m}$ y sumar $0{,}2\\text{ s}$ → calcular caída total $H$ y restar $2000\\text{ m}$ para $h$ → hallar avances horizontales $AC$ y $OC$.',
    },
    initialData: [
      {
        label: 'Altura del avión sobre la meseta del acantilado',
        symbol: 'H_{\\text{avión}}',
        value: '2000',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Cota de altitud a la que vuela horizontalmente la aeronave respecto de la superficie terrestre continental.',
        mentionInStatement: 'altura de 2000 metros sobre una costa acantilada'
      },
      {
        label: 'Velocidad de vuelo del avión',
        symbol: 'v_0',
        value: '648',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Velocidad puramente horizontal: $v_0 = 648 / 3{,}6 = 180\\text{ m/s}$. La bomba hereda esta misma velocidad horizontal.',
        mentionInStatement: 'a una velocidad de 648 km/h'
      },
      {
        label: 'Desfase temporal del impacto marítimo',
        symbol: '\\Delta t',
        value: '0,2',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo transcurrido desde que la bomba roza el borde B del acantilado hasta que colisiona con el blanco C en el agua.',
        mentionInStatement: 'dos décimas de segundo después hace impacto sobre un blanco flotante'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitacional estándar UTN FRBA en sentido descendente.'
      }
    ],
    simulation: {
      type: 'bomber-cliff-target',
      planeAltitude: 2000,
      planeSpeedKmh: 648,
      cliffHeight: 40.2,
      cliffPassTime: 20.0,
      impactTime: 20.2,
      targetDistance: 36,
      gravity: 10
    },
    glossary: [
      {
        symbol: 't_B',
        name: 'Tiempo de paso por el borde B',
        value: '20 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo necesario para que la bomba descienda los 2000 m desde la altura de vuelo hasta la meseta del acantilado: $t_B = \\sqrt{2H/g} = 20\\text{ s}$.'
      },
      {
        symbol: 't_{\\text{vuelo}}',
        name: 'Tiempo total de vuelo de la bomba',
        value: '20,2 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo total hasta impactar en el agua: $t = t_B + \\Delta t = 20{,}0 + 0{,}2 = 20{,}2\\text{ s}$.'
      },
      {
        symbol: 'h',
        name: 'Altura del acantilado sobre el mar',
        value: '40,2 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Desnivel vertical del acantilado: $h = \\frac{1}{2}g(t^2 - t_B^2) = 5(408{,}04 - 400) = 40{,}2\\text{ m}$.'
      },
      {
        symbol: 'H',
        name: 'Distancia Avión-Blanco en el impacto',
        value: '2040,2 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Dado que el avión y la bomba tienen la misma coordenada horizontal $x = 3636\\text{ m}$, la distancia es puramente vertical: $2000 + 40{,}2 = 2040{,}2\\text{ m}$.'
      },
      {
        symbol: 'AC',
        name: 'Distancia costa-blanco',
        value: '36 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia horizontal recorrida en las dos décimas de segundo: $d = v_0 \\cdot \\Delta t = 180 \\cdot 0{,}2 = 36\\text{ m}$.'
      },
      {
        symbol: 'OC',
        name: 'Distancia recorrida por el avión',
        value: '3636 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Avance horizontal total a velocidad constante: $OC = 180 \\cdot 20{,}2 = 3636\\text{ m}$.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Tiempo Total de Vuelo de la Bomba (t)',
        questionPrompt: 'a) el tiempo de vuelo de la bomba.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Unidades de la Velocidad Inicial',
            explanation: 'Convertimos la rapidez del avión del Sistema Práctico al Sistema Internacional (SI):',
            formulaKatex: 'v_0 = 648\\text{ km/h} = \\frac{648}{3{,}6}\\text{ m/s} = \\mathbf{\\textcolor{#38bdf8}{180\\text{ m/s}}}',
            resultKatex: 'v_0 = 180\\text{ m/s}',
            didacticNotes: [
              'La bomba es soltada (no impulsada verticalmente), por lo que $v_{0y} = 0$ y $v_{0x} = v_0 = 180\\text{ m/s}$.'
            ],
            keyTakeaway: 'La velocidad inicial del lanzamiento horizontal es $v_0 = 180\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Tiempo de Paso por el Borde B del Acantilado',
            explanation: 'Para descender los $2000\\text{ m}$ que separan al avión de la superficie del acantilado:',
            formulaKatex: '\\Delta y_B = \\frac{1}{2} g t_B^2 \\implies t_B = \\sqrt{\\frac{2 \\Delta y_B}{g}}',
            substitutionKatex: 't_B = \\sqrt{\\frac{2 \\cdot 2000\\text{ m}}{10\\text{ m/s}^2}} = \\sqrt{400} = \\mathbf{\\textcolor{#34d399}{20\\text{ s}}}',
            resultKatex: 't_B = 20\\text{ s}',
            keyTakeaway: 'La bomba roza el borde del acantilado en $t_B = 20\\text{ s}$.'
          },
          {
            stepNumber: 3,
            title: 'Tiempo Total de Impacto',
            explanation: 'El impacto sobre el blanco flotante C ocurre dos décimas de segundo más tarde:',
            formulaKatex: 't = t_B + \\Delta t = 20{,}0\\text{ s} + 0{,}2\\text{ s} = \\mathbf{\\textcolor{#34d399}{20{,}2\\text{ s}}}',
            resultKatex: 't = 20{,}2\\text{ s}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial: $t = 20{,}2\\text{ s}$.'
            ],
            keyTakeaway: 'El tiempo total de vuelo de la bomba es $t = 20{,}2\\text{ s}$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Altura h del Acantilado',
        questionPrompt: 'b) la altura h del acantilado.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caída Vertical Acumulada hasta el Nivel del Mar',
            explanation: 'En los $20{,}2\\text{ s}$ totales de vuelo, la bomba experimenta una caída vertical total desde la cota del avión hasta el mar dada por:',
            formulaKatex: 'y_{\\text{caída}} = \\frac{1}{2} g t^2 = \\frac{1}{2} \\cdot 10 \\cdot (20{,}2)^2 = 5 \\cdot 408{,}04 = \\mathbf{\\textcolor{#38bdf8}{2040{,}2\\text{ m}}}',
            resultKatex: 'y_{\\text{caída}} = 2040{,}2\\text{ m}',
            keyTakeaway: 'La bomba cae un total vertical de $2040{,}2\\text{ m}$ desde el avión hasta el agua.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Altura del Acantilado',
            explanation: 'Dado que la superficie del acantilado se encontraba $2000\\text{ m}$ por debajo del avión, la altura del acantilado sobre el nivel del mar es la diferencia:',
            formulaKatex: 'h = y_{\\text{caída}} - H_{\\text{avión}} = 2040{,}2\\text{ m} - 2000\\text{ m} = \\mathbf{\\textcolor{#34d399}{40{,}2\\text{ m}}}',
            resultKatex: 'h = 40{,}2\\text{ m}',
            didacticNotes: [
              'Coincide con la respuesta oficial de la cátedra: $h = 40{,}2\\text{ m}$.'
            ],
            keyTakeaway: 'El acantilado tiene una altura de $40{,}2\\text{ m}$ sobre el nivel del mar.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Distancia entre el Avión y el Blanco en el Instante del Impacto (H)',
        questionPrompt: 'c) la distancia entre el avión y el blanco en el instante del impacto.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema de Independencia Horizontal de Galileo',
            explanation: 'El avión viaja con velocidad horizontal constante $v_0 = 180\\text{ m/s}$. La bomba, despreciando el rozamiento del aire, también mantiene constante su velocidad horizontal $v_x = v_0 = 180\\text{ m/s}$. Por lo tanto, en todo instante:',
            formulaKatex: 'x_{\\text{avión}}(t) = x_{\\text{bomba}}(t) = v_0 \\cdot t',
            didacticNotes: [
              'En el instante del impacto ($t = 20{,}2\\text{ s}$), la coordenada horizontal del avión es idéntica a la del blanco C: $x_{\\text{avión}} = x_{\\text{blanco}} = 3636\\text{ m}$.',
              'Por ende, el avión se encuentra EXACTAMENTE EN LA MISMA LÍNEA VERTICAL sobre el blanco.'
            ],
            keyTakeaway: 'No existe separación horizontal entre el avión y el blanco en el instante del choque.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Separación Neta H',
            explanation: 'Al estar en la misma vertical, la distancia euclídea entre ambos es estrictamente su diferencia de cotas verticales:',
            formulaKatex: 'H = y_{\\text{avión}} - y_{\\text{blanco}} = (2000\\text{ m} + 40{,}2\\text{ m}) - 0 = \\mathbf{\\textcolor{#34d399}{2040{,}2\\text{ m}}}',
            resultKatex: 'H = 2040{,}2\\text{ m}',
            didacticNotes: [
              'Coincide con la respuesta oficial: $H = 2040{,}2\\text{ m}$.'
            ],
            keyTakeaway: 'La distancia entre el bombardero y el blanco al impactar es $H = 2040{,}2\\text{ m}$.'
          }
        ]
      },
      {
        letter: 'd',
        title: 'Distancia d entre el Blanco y la Costa Acantilada (AC)',
        questionPrompt: 'd) la distancia d entre el blanco y la costa acantilada.',
        steps: [
          {
            stepNumber: 1,
            title: 'Avance Horizontal Durante el Desfase Marino',
            explanation: 'Desde que la bomba supera el borde B hasta que toca el agua transcurren $\\Delta t = 0{,}2\\text{ s}$. Como la velocidad horizontal es constante:',
            formulaKatex: 'd = AC = v_0 \\cdot \\Delta t',
            substitutionKatex: 'AC = 180\\text{ m/s} \\cdot 0{,}2\\text{ s} = \\mathbf{\\textcolor{#34d399}{36\\text{ m}}}',
            resultKatex: 'AC = 36\\text{ m}',
            didacticNotes: [
              'Coincide con la respuesta oficial: $AC = 36\\text{ m}$.'
            ],
            keyTakeaway: 'El blanco flotante se ubica a $36\\text{ m}$ de distancia de la pared del acantilado.'
          }
        ]
      },
      {
        letter: 'e',
        title: 'Distancia Recorrida por el Avión Durante el Vuelo (OC)',
        questionPrompt: 'e) la distancia recorrida por el avión durante el tiempo de vuelo de la bomba.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desplazamiento Horizontal Total',
            explanation: 'El avión viaja a $180\\text{ m/s}$ durante todo el tiempo de vuelo $t = 20{,}2\\text{ s}$:',
            formulaKatex: 'OC = x_{\\text{avión}} = v_0 \\cdot t',
            substitutionKatex: 'OC = 180\\text{ m/s} \\cdot 20{,}2\\text{ s} = \\mathbf{\\textcolor{#34d399}{3636\\text{ m}}}',
            resultKatex: 'OC = 3636\\text{ m}',
            didacticNotes: [
              'Coincide con la respuesta oficial: $OC = 3636\\text{ m}$.',
              'Geometría global verificada: $x_B = 180 \\cdot 20 = 3600\\text{ m}$; $x_C = 3600 + 36 = 3636\\text{ m}$.'
            ],
            keyTakeaway: 'El avión recorre $OC = 3636\\text{ m}$ desde el instante del desprendimiento.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) t = 20,2 s.\nb) h = 40,2 m.\nc) H = 2040,2 m.\nd) AC = 36 m.\ne) OC = 3636 m.',
      katex: 't = 20{,}2\\text{ s}, \\quad h = 40{,}2\\text{ m}, \\quad H = 2040{,}2\\text{ m}, \\quad AC = 36\\text{ m}, \\quad OC = 3636\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "95% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "¡Atención al inciso c! El error más masivo en este ejercicio es calcular la hipotenusa de Pitágoras suponiendo que el avión se quedó en x = 0 o avanzó a otra velocidad. Como el avión continúa a 648 km/h en vuelo rectilíneo, siempre vuela exactamente sobre la bomba. Al momento del impacto, el avión está en la misma vertical del blanco, por lo que la distancia es pura altura: H = 2000 + 40,2 = 2040,2 m.",
    },
    referenceFormula: {
      formula: "y(t) = y_0 - \\frac{1}{2}gt^2, \\quad x(t) = v_0 \\cdot t",
      title: "Composición de Tiro Horizontal de Galileo",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Calcular la distancia avión-blanco como hipotenusa con Pitágoras",
        mistakeType: "Error de Inercia de Galileo",
        explanation: "Suponer que el avión se quedó quieto en x = 0 y calcular H = √(2040,2² + 3636²). El avión tiene MRU con la misma velocidad horizontal que la bomba, por lo que al momento de impactar está justo encima del blanco.",
      },
      {
        title: "Restar las dos décimas de segundo en lugar de sumarlas",
        mistakeType: "Error de Signo Temporal",
        explanation: "Escribir t = 20 s - 0,2 s = 19,8 s. La bomba supera el acantilado y LUEGO impacta en el mar, por lo que el tiempo de vuelo total es necesariamente MAYOR que el tiempo hasta el acantilado (t = 20 + 0,2 = 20,2 s).",
      },
      {
        title: "Confundir la altura del acantilado con la caída total",
        mistakeType: "Confusión Geométrica",
        explanation: "Declarar que el acantilado mide 2040,2 m de alto. 2040,2 m es la altura total del avión respecto al nivel del mar. La altura del acantilado es el desnivel sobre el agua: h = 2040,2 - 2000 = 40,2 m.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-20-1",
        author: "Lucas Benítez",
        university: "UTN FRBA",
        timeAgo: "hace 2 días",
        question: "¿El piloto del avión ve caer la bomba en una trayectoria parabólica o en una línea recta?",
        votes: 35,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "¡Excelente pregunta de parcial de movimiento relativo! Desde el sistema de referencia del piloto (avión), la bomba solo tiene movimiento vertical hacia abajo, por lo que el piloto la ve caer en una línea recta vertical directamente debajo suyo. Para un observador fijo en la costa (Tierra), la bomba describe una parábola.",
            votes: 54,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-21',
    unitId: 'cinematica',
    number: 21,
    title: 'El Problema del Cazador y el Blanco en Caída Libre: Demostración Universal de Impacto',
    shortTitle: 'Cazador y blanco en caída libre',
    shortSummary: 'Un cazador apunta a un gato a altura h y distancia d que cae al disparar; analizar impacto, doble velocidad y nueva altura 2h.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 21 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Tiro Parabólico', 'Caída Libre', 'Encuentro 2D', 'Demostración Analítica', 'Independencia de v₀', 'Puntería'],
    statement: `Un gato se encuentra parado en la rama de un árbol a una altura h sobre el piso. Un cazador, situado a una distancia d de la base del árbol, le apunta directamente con su rifle y dispara. En el instante en que se realiza el disparo el gato se suelta de la rama cayendo libremente. Entonces:
a) ¿se salvará el gato del impacto?
b) ¿Qué sucedería si la velocidad del proyectil se duplicara?
c) Si el gato sube a una rama superior ubicada a una altura 2 h, ¿con qué ángulo habrá que apuntarle para impactarlo, considerando que se deja caer en el instante del disparo?`,
    strategy: {
      phenomenon: 'Superposición de Galileo en el problema del cazador: tanto el proyectil como el blanco caen verticalmente la misma distancia $\\frac{1}{2}gt^2$ respecto de la línea de mira recta.',
      referenceSystem: 'Origen $(0, 0)$ en el rifle, $+x$ hacia la base del árbol ($x = d$), $+y$ vertical hacia arriba ($y_G(0) = h$) y puntería $\\tan\\alpha = h/d$.',
      roadmap: 'Despejar $t = d / (v_0\\cos\\alpha)$ de $x_B(t) = d$ → evaluar $y_B(t)$ y verificar igualdad con $y_G(t) = h - \\frac{1}{2}gt^2$ → analizar $2v_0$ y nueva altura $2h$.',
    },
    initialData: [
      {
        label: 'Distancia horizontal al árbol',
        symbol: 'd',
        value: 'd',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Posición fija del árbol en la coordenada horizontal: el cazador se sitúa en x = 0 y el árbol en x = d.',
        mentionInStatement: 'distancia d de la base del árbol'
      },
      {
        label: 'Altura de la rama del árbol',
        symbol: 'h',
        value: 'h',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Cota inicial del gato respecto del piso en el instante t = 0.',
        mentionInStatement: 'altura h sobre el piso'
      },
      {
        label: 'Ángulo de puntería del rifle',
        symbol: '\\alpha',
        value: '\\arctan(h/d)',
        unit: 'rad',
        colorKey: 'optics',
        whyThisData: 'El enunciado especifica que el cazador apunta directamente a la posición del gato: $\\tan\\alpha = h/d$.',
        mentionInStatement: 'le apunta directamente con su rifle'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración constante hacia abajo que afecta idénticamente a ambos cuerpos desde t = 0.'
      }
    ],
    simulation: {
      type: 'hunter-target-drop',
      treeDistance: 40,
      branchHeight: 30,
      v0Bullet: 50,
      gravity: 10
    },
    glossary: [
      {
        symbol: 't_{\\text{impacto}}',
        name: 'Tiempo de encuentro',
        value: 'd / (v_0 \\cos\\alpha)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo que tarda el proyectil en recorrer la distancia horizontal d hasta la vertical del árbol.'
      },
      {
        symbol: 'y_{\\text{impacto}}',
        name: 'Altura del impacto',
        value: 'h - ½ g t²',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Cota común en la que colisionan el gato y la bala antes de alcanzar el suelo.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Análisis de Colisión del Gato (¿Se Salvará?)',
        questionPrompt: 'a) ¿se salvará el gato del impacto?',
        steps: [
          {
            stepNumber: 1,
            title: 'Ecuaciones Horarias Paramétricas de Ambos Cuerpos',
            explanation: 'Fijamos el origen en el cañón del rifle en el suelo $(0, 0)$. Con el gato inicialmente en $(d, h)$ y el rifle apuntando en línea recta hacia él, se cumple $\\tan\\alpha = \\frac{h}{d}$, o equivalentemente $\\sin\\alpha = \\frac{h}{\\sqrt{d^2+h^2}}$ y $\\cos\\alpha = \\frac{d}{\\sqrt{d^2+h^2}}$.',
            formulaKatex: 'x_B(t) = (v_0 \\cos\\alpha) t, \\quad y_B(t) = (v_0 \\sin\\alpha) t - \\frac{1}{2} g t^2',
            didacticNotes: [
              'Para el gato, al soltarse desde el reposo en caída libre:',
              '$$x_G(t) = d, \\quad y_G(t) = h - \\frac{1}{2} g t^2$$'
            ],
            keyTakeaway: 'Ambos cuerpos experimentan exactamente el mismo término cuadrático descendente $-\\frac{1}{2}gt^2$.'
          },
          {
            stepNumber: 2,
            title: 'Condición de Intersección Espacial y Tiempo de Encuentro',
            explanation: 'Para que la bala intercepte la vertical del árbol en $x_B(t) = d$, debe transcurrir el tiempo:',
            formulaKatex: '(v_0 \\cos\\alpha) t = d \\implies t = \\frac{d}{v_0 \\cos\\alpha}',
            didacticNotes: [
              'Sustituimos este tiempo en la coordenada vertical de la bala:',
              '$$y_B(t) = (v_0 \\sin\\alpha) \\cdot \\left(\\frac{d}{v_0 \\cos\\alpha}\\right) - \\frac{1}{2} g t^2 = d \\tan\\alpha - \\frac{1}{2} g t^2$$'
            ],
            keyTakeaway: 'Como $\\tan\\alpha = \\frac{h}{d}$, el término $d \\tan\\alpha$ es exactamente igual a la altura inicial $h$.'
          },
          {
            stepNumber: 3,
            title: 'Demostración de Coincidencia de Alturas',
            explanation: 'Evaluando la altura de la bala en ese instante:',
            formulaKatex: 'y_B(t) = h - \\frac{1}{2} g t^2 = y_G(t)',
            substitutionKatex: 'y_B(t) = y_G(t) \\implies \\mathbf{\\textcolor{#ef4444}{\\text{El gato NO se salvará del impacto}}}',
            resultKatex: 'y_B(t) = y_G(t) \\quad (\\text{Impacto confirmado})',
            didacticNotes: [
              'Sin gravedad, el proyectil viajaría en línea recta visual e impactaría la rama en $(d, h)$.',
              'Al actuar la gravedad idénticamente sobre ambos cuerpos con aceleración $\\vec{g}$, tanto la bala como el gato descienden exactamente la misma distancia vertical $\\Delta y = \\frac{1}{2}gt^2$ por debajo de la línea recta de mira visual.',
              'Por lo tanto, la bala intercepta al gato en el aire indefectiblemente, siempre que $v_0$ sea suficiente para que el cruce ocurra antes de que el gato golpee el suelo.'
            ],
            keyTakeaway: 'El gato NO se salva del impacto.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Consecuencia de Duplicar la Velocidad del Proyectil (v\'₀ = 2v₀)',
        questionPrompt: 'b) ¿Qué sucedería si la velocidad del proyectil se duplicara?',
        steps: [
          {
            stepNumber: 1,
            title: 'Nuevo Tiempo y Cota de Impacto',
            explanation: 'Si la velocidad inicial se duplica ($v\'_0 = 2 v_0$), el nuevo tiempo para alcanzar la vertical del árbol se reduce a la mitad:',
            formulaKatex: 't\' = \\frac{d}{2 v_0 \\cos\\alpha} = \\frac{t}{2}',
            didacticNotes: [
              'Como la demostración analítica de coincidencia $y_B = y_G$ es válida para CUALQUIER valor de velocidad inicial, el proyectil TAMBIÉN hace impacto.',
              'Al ser $t\' = t/2$, la caída vertical es solo una cuarta parte: $\\Delta y\' = \\frac{1}{2}g(t/2)^2 = \\frac{1}{4}\\Delta y$. El impacto ocurre más arriba, mucho más cerca de la rama original.'
            ],
            resultKatex: '\\text{También hace impacto (a mayor altura)}',
            keyTakeaway: 'Al duplicar la velocidad, también hace impacto.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Ángulo de Disparo para Rama a Altura 2h',
        questionPrompt: 'c) Si el gato sube a una rama superior ubicada a una altura 2 h, ¿con qué ángulo habrá que apuntarle para impactarlo, considerando que se deja caer en el instante del disparo?',
        steps: [
          {
            stepNumber: 1,
            title: 'Puntería Directa a la Nueva Posición',
            explanation: 'Como se demostró en el inciso a, para lograr el impacto con un blanco en caída libre basta con apuntar directamente a su posición inicial:',
            formulaKatex: '\\tan\\alpha\' = \\frac{y_{\\text{inicial}}}{x_{\\text{inicial}}} = \\mathbf{\\textcolor{#34d399}{\\frac{2h}{d}}}',
            resultKatex: '\\tan\\alpha\' = \\frac{2h}{d}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la cátedra: $\\tan\\alpha = 2h/d$.'
            ],
            keyTakeaway: 'El ángulo requerido cumple $\\tan\\alpha = \\frac{2h}{d}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) No, el proyectil impacta al gato.\nb) También hace impacto (en la mitad del tiempo y a mayor altura).\nc) tan(α) = 2h/d.',
      katex: '\\text{a) No se salvará}, \\quad \\text{b) También hace impacto}, \\quad \\text{c) } \\tan\\alpha = \\frac{2h}{d}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Este es el experimento clásico de física del 'mono y el cazador'. La clave pedagógica de cátedra es entender que la gravedad actúa como un operador lineal que desplaza hacia abajo tanto al blanco como a la parábola en exactamente la misma cantidad ½gt² respecto de la recta sin gravedad. Por eso el choque es matemáticamente inevitable.",
    },
    referenceFormula: {
      formula: "y(t) = y_0 + v_{0y}t - \\frac{1}{2}gt^2, \\quad x(t) = v_{0x}t",
      title: "Principio de Superposición y Composición de Galileo",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Creer que la bala pasará por arriba del gato si va muy rápido",
        mistakeType: "Falla Conceptual",
        explanation: "Creer que si v₀ es muy alta el proyectil no alcanzará a curvarse y pasará por encima. En realidad, a mayor velocidad el tiempo de vuelo disminuye y el gato cae menos, coincidiendo siempre en la misma coordenada Y.",
      },
      {
        title: "Olvidar la condición de piso",
        mistakeType: "Límite Físico",
        explanation: "En la práctica, si v₀ es extremadamente pequeña, el encuentro ocurriría para un y < 0 (debajo del suelo), lo que físicamente significaría que el gato choca contra el piso antes de la llegada de la bala.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-21-1",
        author: "Tomás Rinaldi",
        university: "UTN FRBA",
        timeAgo: "hace 1 día",
        question: "¿Por qué no importa la masa del gato ni la masa de la bala?",
        votes: 38,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "Porque en cinemática ideal sin rozamiento del aire, todos los cuerpos experimentan exactamente la misma aceleración gravitacional g, independientemente de su masa (Principio de Equivalencia Débil de Galileo).",
            votes: 52,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-22',
    unitId: 'cinematica',
    number: 22,
    title: 'Componentes Intrínsecas de la Aceleración: Base de Frenet-Serret en Trayectoria Curvilínea',
    shortTitle: 'Aceleración tangencial y normal',
    shortSummary: 'Identificar en la figura los vectores velocidad, aceleración total, tangencial y normal para movimiento acelerado y retardado.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 22 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Aceleración Intrínseca', 'Frenet-Serret', 'Aceleración Normal', 'Aceleración Tangencial', 'Movimiento Curvilíneo', 'Conceptos de Cátedra'],
    statement: `Diga cuáles vectores de la figura pueden representar:
a) la velocidad, la aceleración, la componente normal de la aceleración y la componente tangencial de la aceleración;
b) ídem si el movimiento es retardado y el sentido de desplazamiento es de izquierda a derecha.`,
    strategy: {
      phenomenon: 'Descomposición intrínseca de Frenet-Serret (Resumen pág. 7): $\\vec{v}$ es siempre tangente a la curva, $\\vec{a}_n$ apunta hacia la concavidad, $\\vec{a}_t$ es colineal con $\\vec{v}$ (opuesta si frena) y $\\vec{a} = \\vec{a}_t + \\vec{a}_n$.',
      referenceSystem: 'Base intrínseca móvil $(\\hat{\\tau}, \\hat{n})$ centrada en la partícula sobre la trayectoria curva, con sentido de avance izquierda a derecha en el inciso b).',
      roadmap: 'Identificar tangentes ($1, 5$) y normal cóncava ($7$) → ubicar $\\vec{a} = \\vec{a}_t + \\vec{a}_n$ en el cuadrante cóncavo ($6, 7, 8$) → fijar sentido de marcha para aislar $\\vec{v} = 1$, $\\vec{a}_t = 5$ y $\\vec{a} = 6$.',
    },
    initialData: [
      {
        label: 'Tipo de trayectoria',
        symbol: '\\text{curva}',
        value: 'cóncava',
        unit: 'geom',
        colorKey: 'distance',
        whyThisData: 'Trayectoria con curvatura en el plano: el centro de curvatura se ubica en el semiplano cóncavo (interior).',
        mentionInStatement: 'vectores de la figura'
      },
      {
        label: 'Sentido de avance en inciso b',
        symbol: '\\vec{v}',
        value: 'izq \\to der',
        unit: 'geom',
        colorKey: 'velocity',
        whyThisData: 'El móvil se desplaza en sentido de las agujas / de izquierda a derecha sobre el arco.',
        mentionInStatement: 'el sentido de desplazamiento es de izquierda a derecha'
      },
      {
        label: 'Régimen cinemático en inciso b',
        symbol: 'a_t',
        value: '< 0',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Movimiento retardado: la rapidez disminuye con el tiempo ($|v|\' < 0$).',
        mentionInStatement: 'el movimiento es retardado'
      }
    ],
    simulation: {
      type: 'intrinsic-acceleration-vectors',
      curveRadius: 50,
      initialSpeed: 20
    },
    glossary: [
      {
        symbol: '\\vec{v}',
        name: 'Vector velocidad',
        value: 'v · \\hat{\\tau}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Siempre tangente a la trayectoria en el sentido de movimiento.'
      },
      {
        symbol: '\\vec{a}_n',
        name: 'Aceleración normal o centrípeta',
        value: '(v²/R) · \\hat{n}',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
        description: 'Perpendicular a la trayectoria dirigida hacia el centro de curvatura.'
      },
      {
        symbol: '\\vec{a}_t',
        name: 'Aceleración tangencial',
        value: '(dv/dt) · \\hat{\\tau}',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
        description: 'Colineal a la tangente: en sentido del movimiento si acelera o sentido contrario si retarda.'
      },
      {
        symbol: '\\vec{a}',
        name: 'Aceleración total',
        value: '\\vec{a}_t + \\vec{a}_n',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
        description: 'Resultante vectorial que siempre apunta hacia el interior de la concavidad de la curva.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Identificación General de Vectores Intrínsecos',
        questionPrompt: 'a) la velocidad, la aceleración, la componente normal de la aceleración y la componente tangencial de la aceleración.',
        steps: [
          {
            stepNumber: 1,
            title: 'Vector Velocidad ($\\vec{v}$)',
            explanation: 'Por definición cinemática universal, el vector velocidad es siempre tangente a la trayectoria en cada punto:',
            formulaKatex: '\\vec{v} = v \\,\\hat{\\tau}',
            didacticNotes: [
              'En la figura, la recta tangente a la curva está representada por los vectores 1 y 5.',
              'Por lo tanto, la velocidad puede estar representada por los vectores 1 y 5 (dependiendo de si el móvil se desplaza hacia la derecha o hacia la izquierda).'
            ],
            resultKatex: '\\vec{v}: \\mathbf{1 \\text{ y } 5}',
            keyTakeaway: 'Velocidad: vectores 1 y 5.'
          },
          {
            stepNumber: 2,
            title: 'Componente Normal de la Aceleración ($\\vec{a}_n$)',
            explanation: 'La componente normal (o centrípeta) es perpendicular a la recta tangente y apunta estrictamente hacia el centro de curvatura (lado cóncavo de la trayectoria):',
            formulaKatex: '\\vec{a}_n = \\frac{v^2}{R} \\,\\hat{n}',
            didacticNotes: [
              'En la figura, el vector 7 es el único vector normal que apunta hacia la concavidad de la curva (hacia el centro de curvatura).',
              'El vector 3 apunta en sentido contrario (hacia el exterior convexo), lo cual es físicamente imposible para la aceleración normal.'
            ],
            resultKatex: '\\vec{a}_n: \\mathbf{7}',
            keyTakeaway: 'Aceleración normal: vector 7.'
          },
          {
            stepNumber: 3,
            title: 'Componente Tangencial de la Aceleración ($\\vec{a}_t$)',
            explanation: 'La componente tangencial mide la variación escalar de la rapidez en el tiempo:',
            formulaKatex: '\\vec{a}_t = \\frac{dv}{dt} \\,\\hat{\\tau}',
            didacticNotes: [
              'Debe encontrarse sobre la recta tangente a la curva. Por lo tanto, los únicos vectores tangentes son 1 y 5.'
            ],
            resultKatex: '\\vec{a}_t: \\mathbf{1 \\text{ y } 5}',
            keyTakeaway: 'Aceleración tangencial: vectores 1 y 5.'
          },
          {
            stepNumber: 4,
            title: 'Aceleración Total ($\\vec{a}$)',
            explanation: 'La aceleración vectorial total es la suma vectorial de sus dos componentes ortogonales:',
            formulaKatex: '\\vec{a} = \\vec{a}_t + \\vec{a}_n',
            didacticNotes: [
              'Dado que $\\vec{a}_n$ (vector 7) es obligatoriamente no nula en un movimiento curvo y apunta hacia el interior, la aceleración total debe apuntar hacia el semiplano cóncavo:',
              '* Si el móvil avanza hacia la derecha y acelera ($a_t > 0$): $\\vec{a}$ apunta hacia adelante e interior $\\implies$ vector 8.',
              '* Si el móvil avanza hacia la derecha y es retardado ($a_t < 0$): $\\vec{a}$ apunta hacia atrás e interior $\\implies$ vector 6.',
              '* Si el móvil posee rapidez constante ($a_t = 0$, MCU): $\\vec{a} = \\vec{a}_n \\implies$ vector 7.',
              'Por lo tanto, los vectores que pueden representar la aceleración total son 6, 7 y 8.'
            ],
            resultKatex: '\\vec{a}: \\mathbf{6, 7 \\text{ y } 8}',
            keyTakeaway: 'Aceleración total: vectores 6, 7 y 8.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Caso de Movimiento Retardado de Izquierda a Derecha',
        questionPrompt: 'b) ídem si el movimiento es retardado y el sentido de desplazamiento es de izquierda a derecha.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación Unívoca de Cada Vector',
            explanation: 'Con las condiciones de contorno fijadas por la cátedra:',
            formulaKatex: '\\text{Sentido: } \\text{izq} \\to \\text{der} \\implies \\vec{v} = \\mathbf{1}',
            didacticNotes: [
              '1. Velocidad: al avanzar de izquierda a derecha, la tangente hacia adelante es el vector 1.',
              '2. Aceleración normal: apunta siempre hacia el centro de curvatura $\\implies$ vector 7.',
              '3. Aceleración tangencial: por ser retardado ($dv/dt < 0$), debe oponerse al sentido del movimiento, apuntando hacia atrás $\\implies$ vector 5.',
              '4. Aceleración total: resultante de componer el vector 5 (hacia atrás) con el vector 7 (hacia la concavidad) $\\implies$ vector 6.'
            ],
            resultKatex: 'v: 1; \\quad a: 6; \\quad a_n: 7; \\quad a_t: 5',
            keyTakeaway: 'En movimiento retardado hacia la derecha: v = 1, a = 6, an = 7, at = 5.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) v: 1 y 5; a: 6, 7 y 8; an: 7; at: 1 y 5.\nb) v: 1; a: 6; an: 7; at: 5.',
      katex: '\\text{a) } \\vec{v}: 1, 5; \\quad \\vec{a}: 6, 7, 8; \\quad \\vec{a}_n: 7; \\quad \\vec{a}_t: 1, 5. \\quad \\text{b) } \\vec{v}: 1; \\quad \\vec{a}: 6; \\quad \\vec{a}_n: 7; \\quad \\vec{a}_t: 5.'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "¡Regla de oro de cátedra! La aceleración normal a_n NUNCA puede apuntar hacia el exterior de una curva. Apunta siempre hacia el centro de curvatura. Además, en cualquier movimiento retardado, el ángulo entre el vector velocidad y el vector aceleración total debe ser estrictamente OBTUSO (mayor a 90°), lo cual se verifica en el vector 6 respecto al vector 1.",
    },
    referenceFormula: {
      formula: "\\vec{a} = \\vec{a}_t + \\vec{a}_n = \\frac{dv}{dt}\\hat{\\tau} + \\frac{v^2}{R}\\hat{n}",
      title: "Descomposición Intrínseca de Frenet-Serret de la Cátedra",
      canonPage: "Página 7 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Asignar la aceleración normal hacia afuera",
        mistakeType: "Confusión Centrípeta/Centrífuga",
        explanation: "Elegir el vector 3 creyendo en la fuerza centrífuga. En cinemática inercial la aceleración real es centrípeta y apunta hacia la concavidad (vector 7).",
      },
      {
        title: "Confundir aceleración total con tangencial",
        mistakeType: "Omisión de Componentes",
        explanation: "Afirmar que a = at olvidando que en cualquier curva siempre existe una componente normal no nula debida al cambio de dirección del vector velocidad.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-22-1",
        author: "Martina Silveira",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿Por qué en el inciso a la aceleración total puede ser el vector 7?",
        votes: 24,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "Porque si el movimiento es circular uniforme (MCU) o la rapidez instantánea es constante ($dv/dt = 0$), la componente tangencial se anula por completo ($a_t = 0$), y por ende la aceleración total coincide exactamente con la aceleración normal: $\\vec{a} = \\vec{a}_n$ (vector 7).",
            votes: 41,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-23',
    unitId: 'cinematica',
    number: 23,
    title: 'Radio de Curvatura de la Trayectoria Balística en el Vértice y en el Instante Inicial',
    shortTitle: 'Radio de curvatura balístico',
    shortSummary: 'Un proyectil se dispara desde el piso a 60 m/s con ángulo de 53°; calcular el radio de curvatura en la cima y en el inicio.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 23 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['Radio de Curvatura', 'Círculo Osculador', 'Aceleración Centrípeta', 'Tiro Oblicuo', 'Frenet-Serret'],
    statement: `Se dispara un proyectil desde el piso con una velocidad de 60 m/s formando un ángulo de 53° con la horizontal. Halle el radio de curvatura de la trayectoria:
a) en la altura máxima;
b) en el instante inicial.`,
    strategy: {
      phenomenon: 'Radio de curvatura instantáneo en un tiro oblicuo: en cualquier punto de la parábola, la aceleración normal es la proyección de $\\vec{g}$ perpendicular a $\\vec{v}$ y cumple $a_n = v^2 / R$.',
      referenceSystem: 'Ejes cartesianos $(x, y)$ con $+y$ hacia arriba y base intrínseca $(\\hat{\\tau}, \\hat{n})$ en cada punto, con $|g| = 10\\text{ m/s}^2$ y terna $3$-$4$-$5$ ($53^\\circ$).',
      roadmap: 'En el vértice tomar $v = v_{0x}$ y $a_n = g$ para despejar $R$ → en $t = 0$ tomar $v = v_0$ y proyectar $a_n = g\\cos 53^\\circ$ para hallar $R_0$.',
    },
    initialData: [
      {
        label: 'Rapidez de disparo inicial',
        symbol: 'v_0',
        value: '60',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Módulo de la velocidad con la que el proyectil abandona el nivel del suelo en t = 0.',
        mentionInStatement: 'velocidad de 60 m/s'
      },
      {
        label: 'Ángulo de disparo',
        symbol: '\\alpha',
        value: '53',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de tiro respecto a la horizontal. $\\cos(53^\\circ) = 0{,}6$ y $\\sin(53^\\circ) = 0{,}8$.',
        mentionInStatement: 'formando un ángulo de 53° con la horizontal'
      },
      {
        label: 'Aceleración de la gravedad',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración gravitacional estándar de cátedra UTN en sentido descendente.'
      }
    ],
    simulation: {
      type: 'curvature-radius-trajectory',
      v0: 60,
      angleDeg: 53,
      gravity: 10
    },
    glossary: [
      {
        symbol: 'R',
        name: 'Radio de curvatura (círculo osculador)',
        value: 'v² / a_n',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Radio del círculo tangente a la curva en el punto dado que mejor aproxima la trayectoria en un entorno local.'
      },
      {
        symbol: 'R_{\\text{vértice}}',
        name: 'Radio en la altura máxima',
        value: '129,6 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Radio mínimo de toda la trayectoria parabólica: $R = v_x^2 / g = 36^2 / 10 = 129{,}6\\text{ m}$.'
      },
      {
        symbol: 'R_{\\text{inicial}}',
        name: 'Radio en el lanzamiento',
        value: '600 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Radio inicial con componente normal $a_n = g \\cos(53^\\circ) = 6\\text{ m/s}^2$: $R = 60^2 / 6 = 600\\text{ m}$.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Radio de Curvatura en la Altura Máxima',
        questionPrompt: 'a) en la altura máxima.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad en el Vértice de la Parábola',
            explanation: 'En la altura máxima, la componente vertical de la velocidad se anula ($v_y = 0$). Como la componente horizontal permanece constante (MRU):',
            formulaKatex: 'v_{\\text{vértice}} = v_{0x} = v_0 \\cos(53^\\circ)',
            substitutionKatex: 'v_{\\text{vértice}} = 60\\text{ m/s} \\cdot 0{,}6 = \\mathbf{\\textcolor{#38bdf8}{36\\text{ m/s}}}',
            resultKatex: 'v_{\\text{vértice}} = 36\\text{ m/s}',
            keyTakeaway: 'En el apogeo, la velocidad es puramente horizontal de $36\\text{ m/s}$.'
          },
          {
            stepNumber: 2,
            title: 'Componente Normal de la Aceleración en el Apogeo',
            explanation: 'La aceleración que actúa sobre el proyectil es la de la gravedad $\\vec{g}$, vertical hacia abajo. Al ser la velocidad puramente horizontal, $\\vec{g}$ es exactamente perpendicular a $\\vec{v}$:',
            formulaKatex: 'a_n = g = 10\\text{ m/s}^2',
            didacticNotes: [
              'En el vértice, toda la aceleración de la gravedad actúa como aceleración centrípeta o normal ($a_t = 0$).'
            ],
            keyTakeaway: 'La componente normal en el vértice es $a_n = g = 10\\text{ m/s}^2$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Radio de Curvatura R',
            explanation: 'Aplicando la fórmula canónica de aceleración normal del Resumen Oficial de UTN FRBA ($a_n = v^2 / R$):',
            formulaKatex: 'R = \\frac{v^2}{a_n}',
            substitutionKatex: 'R = \\frac{(36\\text{ m/s})^2}{10\\text{ m/s}^2} = \\frac{1296}{10} = \\mathbf{\\textcolor{#34d399}{129{,}6\\text{ m}}}',
            resultKatex: 'R = 129{,}6\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la cátedra: $R = 129{,}6\\text{ m}$.'
            ],
            keyTakeaway: 'El radio de curvatura en la altura máxima es $R = 129{,}6\\text{ m}$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Radio de Curvatura en el Instante Inicial',
        questionPrompt: 'b) en el instante inicial.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición Intrínseca de la Gravedad en t = 0',
            explanation: 'En el instante de lanzamiento, el proyectil tiene rapidez $v_0 = 60\\text{ m/s}$ formando un ángulo de $53^\\circ$ con la horizontal. La aceleración $\\vec{g}$ apunta vertical hacia abajo. Proyectando $\\vec{g}$ sobre la dirección perpendicular a la velocidad:',
            formulaKatex: 'a_n = g \\cos(53^\\circ)',
            substitutionKatex: 'a_n = 10\\text{ m/s}^2 \\cdot 0{,}6 = \\mathbf{\\textcolor{#38bdf8}{6\\text{ m/s}^2}}',
            resultKatex: 'a_n = 6\\text{ m/s}^2',
            didacticNotes: [
              'La componente tangencial en ese instante es $a_t = -g \\sin(53^\\circ) = -8\\text{ m/s}^2$, la cual frena al proyectil.',
              'La componente normal que curva la trayectoria es $a_n = 6\\text{ m/s}^2$.'
            ],
            keyTakeaway: 'La componente normal en el instante inicial es $a_n = 6\\text{ m/s}^2$.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Radio de Curvatura Inicial',
            explanation: 'Sustituyendo la rapidez inicial $v_0 = 60\\text{ m/s}$ y la aceleración normal $a_n = 6\\text{ m/s}^2$:',
            formulaKatex: 'R = \\frac{v_0^2}{a_n}',
            substitutionKatex: 'R = \\frac{(60\\text{ m/s})^2}{6\\text{ m/s}^2} = \\frac{3600}{6} = \\mathbf{\\textcolor{#34d399}{600\\text{ m}}}',
            resultKatex: 'R = 600\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la cátedra: $R = 600\\text{ m}$.',
              'El radio de curvatura inicial es mucho mayor que en el vértice ($600\\text{ m}$ vs $129{,}6\\text{ m}$), lo que significa físicamente que la parábola es mucho más suave y ' +
                'tendida al comienzo, y se ' +
                'curva con mayor intensidad en las proximidades del vértice.'
            ],
            keyTakeaway: 'El radio de curvatura en el instante inicial es $R = 600\\text{ m}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) R = 129,6 m (en la altura máxima).\nb) R = 600 m (en el instante inicial).',
      katex: 'R_{\\text{vértice}} = 129{,}6\\text{ m}, \\quad R_{\\text{inicial}} = 600\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "Para calcular el radio de curvatura en cualquier tiro parabólico, NUNCA olviden proyectar la gravedad: an = g·cos(θ), donde θ es el ángulo instantáneo del vector velocidad con la horizontal. Como en el vértice θ = 0°, an = g·cos(0) = g. Al inicio θ = 53°, por lo que an = g·cos(53°) = 6 m/s².",
    },
    referenceFormula: {
      formula: "a_n = \\frac{v^2}{R} \\iff R = \\frac{v^2}{a_n}",
      title: "Radio de Curvatura y Aceleración Centrípeta Canónica",
      canonPage: "Página 7 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Usar la velocidad inicial v₀ en el cálculo del vértice",
        mistakeType: "Confusión de Velocidades",
        explanation: "Usar 60 m/s en lugar de 36 m/s en la altura máxima. En el vértice la velocidad es únicamente la componente horizontal vx = 36 m/s.",
      },
      {
        title: "Usar an = g directamente en el instante inicial",
        mistakeType: "Omisión de Proyección Angular",
        explanation: "Calcular R = 60² / 10 = 360 m. La gravedad no es perpendicular a la velocidad en t = 0; debe proyectarse con cos(53°) para obtener la componente perpendicular verdadera an = 6 m/s².",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-23-1",
        author: "Julian Capurro",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿El radio de curvatura es igual al radio de un círculo?",
        votes: 19,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "El radio de curvatura es el radio del círculo osculador tangente en ese punto específico. La parábola no es un círculo, por lo que su radio de curvatura cambia continuamente punto a punto (es 600 m al inicio, baja a 129,6 m en la cumbre y vuelve a subir).",
            votes: 33,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-24',
    unitId: 'cinematica',
    number: 24,
    title: 'Movimiento Circular Uniforme: Velocidad Angular, Período y Aceleración Centrípeta',
    shortTitle: 'MCU: período y aceleración',
    shortSummary: 'Una partícula en trayectoria circular de 3 m de radio barre 30° en 0,5 s a rapidez constante; hallar ω, período, v y a.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 24 (Guía de Cinemática)',
    difficulty: 'Básico',
    tags: ['Movimiento Circular', 'MCU', 'Velocidad Angular', 'Período', 'Aceleración Centrípeta'],
    statement: `Un punto material describe una trayectoria circunferencial de 3 metros de radio con rapidez constante. Sabiendo que barre un ángulo de $30^\\circ$ en $0{,}5\\text{ segundos}$, calcule:
a) la velocidad angular y el período;
b) la velocidad tangencial y la aceleración.`,
    strategy: {
      phenomenon: 'Movimiento Circular Uniforme (MCU): al ser constante la rapidez, la aceleración tangencial es nula ($a_t = 0$) y toda la aceleración es normal o centrípeta ($a_n = \\omega^2 R$).',
      referenceSystem: 'Trayectoria circular de radio $R = 3\\text{ m}$, ángulos medidos en radianes ($30^\\circ = \\pi/6\\text{ rad}$) y dirección centrípeta hacia el centro.',
      roadmap: 'Pasar $\\Delta\\alpha$ a radianes y hallar $\\omega = \\Delta\\alpha / \\Delta t$ → calcular $T = 2\\pi/\\omega$ → obtener $|\\vec{v}| = \\omega R$ y $|\\vec{a}| = a_n = \\omega^2 R$.',
    },
    initialData: [
      {
        label: 'Radio de la trayectoria circunferencial',
        symbol: 'R',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia fija desde el centro de la circunferencia hasta el punto material.',
        mentionInStatement: '3 metros de radio'
      },
      {
        label: 'Ángulo barrido en el intervalo',
        symbol: '\\Delta \\alpha',
        value: '30^\\circ = \\frac{\\pi}{6}',
        unit: 'rad',
        colorKey: 'optics',
        whyThisData: 'Desplazamiento angular recorrido en el intervalo temporal dado.',
        mentionInStatement: '30^\\circ'
      },
      {
        label: 'Intervalo de tiempo',
        symbol: '\\Delta t',
        value: '0{,}5',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Tiempo en el cual se produce el barrido del ángulo de 30°.',
        mentionInStatement: '0{,}5'
      }
    ],
    glossary: [
      {
        symbol: '\\omega',
        name: 'Velocidad angular constante',
        description: 'Ritmo con el que el radio vector barre ángulo por unidad de tiempo.',
        value: 'π/3 s⁻¹ ≈ 1,047 rad/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'T',
        name: 'Período de revolución',
        description: 'Tiempo necesario para dar una vuelta completa de 360° (2π radianes).',
        value: '6 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '|\\vec{v}|',
        name: 'Velocidad tangencial',
        description: 'Rapidez lineal instantánea del móvil en cada punto de la curva.',
        value: 'π m/s ≈ 3,14 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '|\\vec{a}| = a_n',
        name: 'Aceleración centrípeta normal',
        description: 'Aceleración dirigida perpendicularmente hacia el centro de la trayectoria.',
        value: 'π²/3 m/s² ≈ 3,29 m/s²',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'circular-motion-trajectory',
      radius: 3,
      sweepAngleDeg: 30,
      sweepTime: 0.5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Velocidad Angular (ω) y el Período (T)',
        questionPrompt: 'a) Calcule la velocidad angular y el período.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión del Ángulo al Sistema Canónico de Radianes',
            explanation: 'En cinemática circular universitaria, los ángulos deben expresarse en radianes para que las relaciones lineales y angulares sean dimensionalmente coherentes. Convertimos los $30^\\circ$ dividiendo por $180^\\circ$ y multiplicando por $\\pi$:',
            formulaKatex: '\\Delta \\alpha = 30^\\circ \\cdot \\frac{\\pi\\text{ rad}}{180^\\circ} = \\frac{\\pi}{6}\\text{ rad}',
            resultKatex: '\\Delta \\alpha = \\frac{\\pi}{6}\\text{ rad}',
            didacticNotes: [
              'Nunca opere con grados sexagesimales en la fórmula de velocidad angular; la unidad canónica es rad/s o s⁻¹.',
              '30° equivale exactamente a un doceavo de circunferencia completa (2π / 12 = π/6 rad).'
            ],
            keyTakeaway: 'Δα = π/6 rad.'
          },
          {
            stepNumber: 2,
            title: 'Determinación de la Velocidad Angular ω',
            explanation: 'Aplicamos la definición canónica de velocidad angular media en MCU (Resumen de Cátedra, pág. 6):',
            formulaKatex: '\\omega = \\frac{\\Delta \\alpha}{\\Delta t}',
            substitutionKatex: '\\omega = \\frac{\\pi / 6\\text{ rad}}{0{,}5\\text{ s}} = \\frac{\\pi / 6}{1 / 2} = \\mathbf{\\textcolor{#38bdf8}{\\frac{\\pi}{3}\\text{ s}^{-1}}} \\approx 1{,}0472\\text{ rad/s}',
            resultKatex: '\\omega = \\frac{\\pi}{3}\\text{ s}^{-1}',
            didacticNotes: [
              'En los resúmenes oficiales de UTN FRBA, la unidad de velocidad angular se expresa habitualmente como s⁻¹ (o rad/s).',
              'Como la rapidez es constante, ω es invariante en todo instante de tiempo.'
            ],
            keyTakeaway: 'ω = π/3 s⁻¹.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Período T de Revolución Completa',
            explanation: 'El período $T$ es el tiempo que tarda la partícula en dar una vuelta completa ($2\\pi\\text{ rad}$):',
            formulaKatex: 'T = \\frac{2\\pi}{\\omega}',
            substitutionKatex: 'T = \\frac{2\\pi}{\\frac{\\pi}{3}} = 2\\pi \\cdot \\frac{3}{\\pi} = \\mathbf{\\textcolor{#fbbf24}{6\\text{ s}}}',
            resultKatex: 'T = 6\\text{ s}',
            didacticNotes: [
              'La frecuencia de giro es f = 1/T = 1/6 Hz ≈ 0,167 rev/s.',
              'Si en 0,5 s recorre 30° (1/12 de vuelta), para dar la vuelta completa (12 tramos) tarda 12 · 0,5 s = 6 s, lo que verifica el resultado de forma intuitiva.'
            ],
            keyTakeaway: 'T = 6 s.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo de la Velocidad Tangencial (|v|) y Aceleración (|a|)',
        questionPrompt: 'b) Calcule la velocidad tangencial y la aceleración.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Canónica entre Velocidad Tangencial y Angular',
            explanation: 'La rapidez tangencial $|\\vec{v}|$ vincula la velocidad de giro con el radio físico de la trayectoria (Resumen de Cátedra, pág. 7):',
            formulaKatex: '|\\vec{v}| = \\omega \\cdot R',
            substitutionKatex: '|\\vec{v}| = \\left(\\frac{\\pi}{3}\\text{ s}^{-1}\\right) \\cdot (3\\text{ m}) = \\mathbf{\\textcolor{#34d399}{\\pi\\text{ m/s}}} \\approx 3{,}1416\\text{ m/s}',
            resultKatex: '|\\vec{v}| = \\pi\\text{ m/s}',
            didacticNotes: [
              'El vector velocidad $\\vec{v}$ es tangente a la trayectoria en todo instante y ortogonal al radio vector $\\vec{r}$.',
              'La rapidez escalar es estrictamente constante a lo largo de todo el movimiento.'
            ],
            keyTakeaway: '|v| = π m/s.'
          },
          {
            stepNumber: 2,
            title: 'Determinación de la Aceleración del Punto Material',
            explanation: 'En un Movimiento Circular Uniforme (rapidez constante), la aceleración tangencial es nula ($a_t = \\frac{dv}{dt} = 0$). Por lo tanto, la aceleración total es puramente normal (centrípeta), originada por el cambio continuo de dirección del vector velocidad:',
            formulaKatex: '|\\vec{a}| = a_n = \\omega^2 \\cdot R = \\frac{|\\vec{v}|^2}{R}',
            substitutionKatex: '|\\vec{a}| = \\left(\\frac{\\pi}{3}\\right)^2 \\cdot 3 = \\frac{\\pi^2}{9} \\cdot 3 = \\mathbf{\\textcolor{#f87171}{\\frac{\\pi^2}{3}\\text{ m/s}^2}} \\approx 3{,}2899\\text{ m/s}^2',
            resultKatex: '|\\vec{a}| = \\frac{\\pi^2}{3}\\text{ m/s}^2',
            didacticNotes: [
              'El vector aceleración apunta en todo instante directamente hacia el centro geométrico de la circunferencia.',
              '¡Trampa mortal de examen! Muchos alumnos responden que "como la rapidez es constante, la aceleración es cero". En movimiento circular, aceleración cero sólo ocurre en reposo o traslación rectilínea sin acelerar.'
            ],
            keyTakeaway: '|a| = π²/3 m/s² dirigida hacia el centro.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La velocidad angular es ω = π/3 s⁻¹ y el período es T = 6 s. b) La velocidad tangencial es |v| = π m/s y la aceleración es |a| = π²/3 m/s² dirigida centrípetamente.',
      katex: '\\omega = \\frac{\\pi}{3}\\text{ s}^{-1}, \\quad T = 6\\text{ s}, \\quad |\\vec{v}| = \\pi\\text{ m/s}, \\quad |\\vec{a}| = \\frac{\\pi^2}{3}\\text{ m/s}^2'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '80% Alta (Concepto Base Obligatorio de MCU)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Alejandro Gómez',
      role: 'Profesor Titular - Cátedra Física I UTN FRBA',
      text: 'En el MCU la rapidez es constante, pero el vector velocidad cambia continuamente de dirección. Nunca digas que la aceleración es cero: existe aceleración centrípeta an = ω²R = v²/R apuntando al centro. Usa siempre radianes para ω.',
    },
    catedraAdvice: {
      professor: 'Ing. Alejandro Gómez',
      role: 'Profesor Titular - Cátedra Física I UTN FRBA',
      text: 'En el MCU la rapidez es constante, pero el vector velocidad cambia continuamente de dirección. Nunca digas que la aceleración es cero: existe aceleración centrípeta an = ω²R = v²/R apuntando al centro. Usa siempre radianes para ω.',
    },
    referenceFormula: {
      formula: '\\omega = \\frac{\\Delta \\alpha}{\\Delta t}, \\quad T = \\frac{2\\pi}{\\omega}, \\quad v = \\omega R, \\quad a_n = \\omega^2 R = \\frac{v^2}{R}',
      title: 'Fórmulas Canónicas del Movimiento Circular Uniforme',
      canonPage: 'Páginas 6 y 7 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Calcular con grados sexagesimales en vez de radianes',
        mistakeType: 'Error Dimensional Crítico',
        explanation: 'Escribir ω = 30° / 0,5 s = 60°/s y luego multiplicar por R = 3 m para obtener un valor absurdo de v = 180 m/s.',
      },
      {
        title: 'Afirmar que la aceleración es nula porque la rapidez es constante',
        mistakeType: 'Error Conceptual Grave',
        explanation: 'Confundir aceleración tangencial nula (at = 0) con aceleración total nula. En toda curva existe aceleración normal an no nula.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-24-1',
        author: 'Nicolás G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en el resumen de cátedra la unidad de ω figura a veces como s⁻¹ en vez de rad/s?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Alejandro Gómez',
            role: 'Profesor Titular',
            isTeacher: true,
            text: 'Porque el radián es una magnitud adimensional (cociente entre longitud de arco y radio: m/m = 1). Ambas notaciones (s⁻¹ y rad/s) son idénticas y plenamente aceptadas en los parciales de la UTN.',
            votes: 28,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-25',
    unitId: 'cinematica',
    number: 25,
    title: 'Cinemática Angular del Reloj: Superposición de Agujas Horaria y Minutera',
    shortTitle: 'Agujas del reloj superpuestas',
    shortSummary: 'Partiendo de las 12 hs en punto, calcular exactamente a qué hora vuelven a superponerse las agujas horaria y minutera.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 25 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Circular', 'MCU', 'Problemas de Encuentro', 'Reloj Analógico', 'Velocidad Angular'],
    statement: `Un reloj marca las 12 hs. Hallar a qué hora las agujas horaria y minutera del reloj se vuelven a superponer.`,
    strategy: {
      phenomenon: 'Encuentro angular de dos movimientos circulares uniformes (MCU): el minutero vuelve a alcanzar a la aguja horaria cuando le saca exactamente una vuelta completa ($360^\\circ$).',
      referenceSystem: 'Origen angular $\\theta = 0^\\circ$ en las $12:00$ (vertical superior), sentido horario positivo y tiempo $t$ medido en horas.',
      roadmap: 'Determinar $\\omega_m = 360^\\circ/\\text{h}$ y $\\omega_h = 30^\\circ/\\text{h}$ → plantear $\\theta_m(t) = \\theta_h(t) + 360^\\circ$ → despejar $t = 12/11\\text{ h}$ y convertir a hh:mm:ss.',
    },
    initialData: [
      {
        label: 'Hora de inicio de ambas agujas',
        symbol: 't_0',
        value: '12:00:00',
        unit: 'hs',
        colorKey: 'time',
        whyThisData: 'Instante cero en el que horario y minutero parten exactamente superpuestos.',
        mentionInStatement: 'Un reloj marca las 12 hs'
      },
      {
        label: 'Velocidad angular del minutero',
        symbol: '\\omega_m',
        value: '360^\\circ/\\text{h}',
        unit: '°/h',
        colorKey: 'velocity',
        whyThisData: 'El minutero da 1 vuelta entera cada 60 minutos.',
        mentionInStatement: 'minutera'
      },
      {
        label: 'Velocidad angular del horario',
        symbol: '\\omega_h',
        value: '30^\\circ/\\text{h}',
        unit: '°/h',
        colorKey: 'velocity',
        whyThisData: 'La aguja horaria da 1 vuelta cada 12 horas (360° / 12 h = 30°/h).',
        mentionInStatement: 'agujas horaria'
      }
    ],
    glossary: [
      {
        symbol: 't_e',
        name: 'Tiempo hasta el encuentro',
        description: 'Intervalo necesario para que el minutero gane 1 vuelta completa al horario.',
        value: '12/11 h ≈ 1,0909 h = 65,45 min',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\text{Hora}',
        name: 'Hora de superposición',
        description: 'Hora marcada en la esfera del reloj al encontrarse.',
        value: '13h 05m 27s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'clock-hands-encounter',
      initialHour: 12,
    },
    sections: [
      {
        letter: 'a',
        title: 'Deducción Analítica del Instante y Hora de Superposición',
        questionPrompt: 'Halle a qué hora las agujas horaria y minutera vuelven a superponerse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación de las Velocidades Angulares de Cada Aguja',
            explanation: 'En una esfera de reloj de 12 horas ($360^\\circ$), calculamos la velocidad angular de cada aguja en grados por hora ($^\\circ/\\text{h}$):',
            formulaKatex: '\\omega_m = \\frac{360^\\circ}{1\\text{ h}} = 360^\\circ/\\text{h}, \\quad \\omega_h = \\frac{360^\\circ}{12\\text{ h}} = 30^\\circ/\\text{h}',
            resultKatex: '\\omega_m = 360^\\circ/\\text{h}, \\quad \\omega_h = 30^\\circ/\\text{h}',
            didacticNotes: [
              'En unidades de minutos: $\\omega_m = 360^\\circ / 60\\text{ min} = 6^\\circ/\\text{min}$ y $\\omega_h = 30^\\circ / 60\\text{ min} = 0{,}5^\\circ/\\text{min}$.',
              'El minutero gira 12 veces más rápido que la aguja horaria ($\\omega_m / \\omega_h = 12$).'
            ],
            keyTakeaway: 'ωm = 360°/h y ωh = 30°/h.'
          },
          {
            stepNumber: 2,
            title: 'Planteo de Ecuaciones Horarias Angulares',
            explanation: 'Tomamos como origen angular $\\theta = 0^\\circ$ la posición de las 12 en punto en la vertical superior en el instante $t = 0$ (12:00:00). Las posiciones angulares de ambas agujas evolucionan linealmente con el tiempo $t$ (expresado en horas):',
            formulaKatex: '\\begin{cases} \\theta_m(t) = \\omega_m \\cdot t = 360^\\circ \\cdot t \\\\ \\theta_h(t) = \\omega_h \\cdot t = 30^\\circ \\cdot t \\end{cases}',
            resultKatex: '\\theta_m(t) = 360^\\circ \\cdot t, \\quad \\theta_h(t) = 30^\\circ \\cdot t',
            didacticNotes: [
              'Ambas parten simultáneamente de $\\theta = 0^\\circ$.',
              'Para un observador, volver a superponerse significa que el minutero completó una vuelta entera ($360^\\circ$) más que el horario.'
            ],
            keyTakeaway: 'El minutero debe aventajar al horario en 360°.'
          },
          {
            stepNumber: 3,
            title: 'Condición Física de Encuentro y Despeje del Tiempo',
            explanation: 'Para la primera superposición posterior a las 12 hs, la posición angular del minutero debe igualar a la del horario más una vuelta completa ($360^\\circ$):',
            formulaKatex: '\\theta_m(t) = \\theta_h(t) + 360^\\circ \\implies 360^\\circ \\cdot t = 30^\\circ \\cdot t + 360^\\circ',
            substitutionKatex: '(360^\\circ - 30^\\circ) \\cdot t = 360^\\circ \\implies 330^\\circ \\cdot t = 360^\\circ \\implies t = \\mathbf{\\textcolor{#38bdf8}{\\frac{360}{330}\\text{ h} = \\frac{12}{11}\\text{ h}}}',
            resultKatex: 't = \\frac{12}{11}\\text{ h} \\approx 1{,}090909\\text{ h}',
            didacticNotes: [
              'En forma decimal exacta, $t = 1{,}090909...\\text{ h}$.',
              '¡Cuidado con la trampa típica! No es 1 hora y 5 minutos (13:05), porque en esos 5 minutos la aguja horaria ya se movió 2,5° hacia adelante.'
            ],
            keyTakeaway: 't = 12/11 h.'
          },
          {
            stepNumber: 4,
            title: 'Conversión Sexagesimal a Horas, Minutos y Segundos',
            explanation: 'Convertimos la fracción $12/11\\text{ h}$ al formato horario convencional de cátedra:',
            formulaKatex: 't = 1\\text{ h} + \\frac{1}{11}\\text{ h}',
            substitutionKatex: '\\frac{1}{11}\\text{ h} = \\frac{60}{11}\\text{ min} = 5\\text{ min} + \\frac{5}{11}\\text{ min}, \\quad \\frac{5}{11}\\text{ min} = \\frac{5 \\cdot 60}{11}\\text{ s} = \\frac{300}{11}\\text{ s} \\approx 27{,}27\\text{ s}',
            resultKatex: 't = 1\\text{ h } 05\\text{ m } 27\\text{ s}',
            didacticNotes: [
              'Sumando a la hora inicial (12:00:00), obtenemos la hora de cátedra: 13h 05m 27s.',
              'La posición angular en ese instante es $\\theta = 30^\\circ \\cdot (12/11) = 360^\\circ / 11 \\approx 32{,}73^\\circ$, es decir, apenas pasando el número 1 del cuadrante.'
            ],
            keyTakeaway: 'Hora exacta: 13h 05m 27s.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'Las agujas horaria y minutera vuelven a superponerse exactamente a las 13h 05m 27s (instante t = 12/11 h tras las 12 hs).',
      katex: 't = 13\\text{h } 05\\text{m } 27\\text{s} \\quad \\left(\\Delta t = \\frac{12}{11}\\text{ h}\\right)'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '85% Alta (Clásico Encuentro Angular de Examen)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Lic. Julián Benítez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'Este ejercicio es idéntico a un encuentro rectilíneo de dos móviles con velocidades distintas, pero en coordenadas angulares donde la distancia relativa inicial es de una vuelta entera (2π rad o 360°). Aplica Δθ = (ωm - ωh)·t = 360°.',
    },
    catedraAdvice: {
      professor: 'Lic. Julián Benítez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'Este ejercicio es idéntico a un encuentro rectilíneo de dos móviles con velocidades distintas, pero en coordenadas angulares donde la distancia relativa inicial es de una vuelta entera (2π rad o 360°). Aplica Δθ = (ωm - ωh)·t = 360°.',
    },
    referenceFormula: {
      formula: '\\theta_m(t) - \\theta_h(t) = 2\\pi \\implies (\\omega_m - \\omega_h) t = 360^\\circ \\implies t = \\frac{360^\\circ}{\\omega_m - \\omega_h}',
      title: 'Condición Canónica de Encuentro Angular Periódico',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Responder ingenuamente 13:05:00 hs',
        mistakeType: 'Error Conceptual Grave',
        explanation: 'Olvidar que en los 5 minutos que tarda el minutero en llegar al 1, la aguja horaria ya se desplazó 2,5° hacia adelante, por lo que el minutero aún no la alcanzó.',
      },
      {
        title: 'Redondeo descuidado de segundos',
        mistakeType: 'Falta de Rigor Analítico',
        explanation: 'Truncar la fracción 12/11 h a 1,09 h: da 13:05:24 en lugar de 13:05:27. La guía responde con los segundos.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-25-1',
        author: 'Martín V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: '¿Cuántas veces se superponen las agujas en un día completo de 24 horas?',
        votes: 18,
        answers: [
          {
            author: 'Lic. Julián Benítez',
            role: 'JTP',
            isTeacher: true,
            text: 'En 12 horas se superponen 11 veces, a intervalos de 12/11 h = 1h 05m 27s: a las 12:00, 1:05:27, 2:10:55, …, 10:54:33, y de nuevo a las 12:00. Por lo tanto, en un día de 24 horas se superponen 22 veces.',
            votes: 35,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-26',
    unitId: 'cinematica',
    number: 26,
    title: 'Transmisión por Correa y Poleas: Frecuencia de Giro y Velocidad Tangencial',
    shortTitle: 'Poleas unidas por correa',
    shortSummary: 'Dos poleas de radios 10 cm y 2 cm unidas por correa con la primera a 60 rpm; hallar frecuencia angular de 2 y velocidad en A.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 26 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Circular', 'Transmisión', 'Poleas y Correas', 'Velocidad Tangencial', 'Frecuencia'],
    statement: `Las poleas de la figura están conectadas por medio de una correa. Si la polea 1 gira con una frecuencia de 60 r.p.m. halle la frecuencia angular de la polea 2 y la velocidad del punto A. Datos: $r_1 = 10\\text{ cm}$; $r_2 = 2\\text{ cm}$.`,
    strategy: {
      phenomenon: 'Transmisión por correa inextensible sin deslizamiento: todos los puntos de la correa y de las periferias de ambas poleas tienen la misma rapidez tangencial ($v_1 = v_2$).',
      referenceSystem: 'Radios en centímetros ($r_1 = 10\\text{ cm}$, $r_2 = 2\\text{ cm}$) y conversión de r.p.m. a $\\text{s}^{-1}$ para el módulo de $\\vec{v}_A$.',
      roadmap: 'Imponer $f_1 r_1 = f_2 r_2$ para hallar $f_2$ → pasar $f_1$ a $\\text{rev/s}$ y obtener $\\omega_1 = 2\\pi f_1$ → calcular $|\\vec{v}_A| = \\omega_1 r_1$.',
    },
    initialData: [
      {
        label: 'Radio de la polea motriz 1',
        symbol: 'r_1',
        value: '10',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Radio de la polea de entrada conectada al motor.',
        mentionInStatement: 'r_1 = 10'
      },
      {
        label: 'Radio de la polea conducida 2',
        symbol: 'r_2',
        value: '2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Radio de la polea de salida.',
        mentionInStatement: 'r_2 = 2'
      },
      {
        label: 'Frecuencia de giro de la polea 1',
        symbol: 'f_1',
        value: '60',
        unit: 'rpm',
        colorKey: 'time',
        whyThisData: 'Revoluciones por minuto con las que gira la polea 1.',
        mentionInStatement: 'frecuencia de 60 r.p.m.'
      }
    ],
    glossary: [
      {
        symbol: 'f_2',
        name: 'Frecuencia de la polea 2',
        description: 'Revoluciones por minuto de la polea menor.',
        value: '300 rpm = 5 rev/s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '|\\vec{v}_A|',
        name: 'Velocidad tangencial del punto A',
        description: 'Velocidad del punto A de la correa: la misma rapidez que el borde de ambas poleas, dirigida a lo largo de la correa.',
        value: '62,8 cm/s = 20π cm/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'belt-pulley-transmission',
      r1Cm: 10,
      r2Cm: 2,
      rpm1: 60,
    },
    sections: [
      {
        letter: 'a',
        title: 'Condición de No Deslizamiento y Frecuencia de la Polea 2',
        questionPrompt: 'Halle la frecuencia angular de la polea 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Hipótesis Física Canónica de Transmisión por Correa',
            explanation: 'En los mecanismos de transmisión por correa ideal (inextensible y sin deslizamiento), todos los puntos de la correa se desplazan a la misma velocidad lineal. Por consiguiente, los puntos en la periferia de ambas poleas comparten la misma rapidez tangencial:',
            formulaKatex: 'v_1 = v_2 = v_{\\text{correa}}',
            resultKatex: 'v_1 = v_2',
            didacticNotes: [
              'Como $v = \\omega \\cdot r$, se cumple que $\\omega_1 r_1 = \\omega_2 r_2$.',
              'Sustituyendo $\\omega = 2\\pi f$, el factor $2\\pi$ se cancela a ambos lados: $f_1 r_1 = f_2 r_2$.'
            ],
            keyTakeaway: 'f1 · r1 = f2 · r2.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Frecuencia f2 de la Polea Menor',
            explanation: 'Despejamos la frecuencia $f_2$ en función de la relación de transmisión de radios:',
            formulaKatex: 'f_2 = f_1 \\cdot \\frac{r_1}{r_2}',
            substitutionKatex: 'f_2 = 60\\text{ r.p.m.} \\cdot \\frac{10\\text{ cm}}{2\\text{ cm}} = 60 \\cdot 5 = \\mathbf{\\textcolor{#38bdf8}{300\\text{ r.p.m.}}}',
            resultKatex: 'f_2 = 300\\text{ r.p.m.} \\quad (f_2 = 5\\text{ rev/s})',
            didacticNotes: [
              'La polea menor tiene un radio 5 veces más pequeño, por lo que debe girar 5 veces más rápido para acompañar el paso de la correa.',
              'Si se requiere en radianes por segundo (velocidad angular): $\\omega_2 = 2\\pi f_2 = 2\\pi(5) = 10\\pi\\text{ rad/s} \\approx 31{,}42\\text{ s}^{-1}$. En la guía de respuestas oficiales se reporta directamente $f = 300\\text{ r.p.m.}$.'
            ],
            keyTakeaway: 'f2 = 300 r.p.m.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo de la Velocidad del Punto A',
        questionPrompt: 'Halle la velocidad del punto A.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Velocidad Angular de la Polea 1',
            explanation: 'Convertimos la frecuencia $f_1 = 60\\text{ r.p.m.}$ a revoluciones por segundo ($1\\text{ r.p.m.} = 1/60\\text{ s}^{-1}$):',
            formulaKatex: 'f_1 = \\frac{60}{60}\\text{ rev/s} = 1\\text{ s}^{-1} \\implies \\omega_1 = 2\\pi f_1 = 2\\pi \\cdot 1 = 2\\pi\\text{ rad/s} \\approx 6{,}283\\text{ s}^{-1}',
            resultKatex: '\\omega_1 = 2\\pi\\text{ rad/s}',
            didacticNotes: [
              'La velocidad angular describe el ritmo de rotación en radianes por segundo.',
              'Un giro completo equivale a 2π radianes.'
            ],
            keyTakeaway: 'ω1 = 2π rad/s.'
          },
          {
            stepNumber: 2,
            title: 'Rapidez del Punto A de la Correa',
            explanation: 'En la figura, el punto A pertenece a la correa, en el tramo recto entre las poleas. Como la correa no desliza, todos sus puntos se mueven con la misma rapidez que el borde de la polea 1 ($r_1 = 10\\text{ cm}$):',
            formulaKatex: '|\\vec{v}_A| = \\omega_1 \\cdot r_1',
            substitutionKatex: '|\\vec{v}_A| = (2\\pi\\text{ s}^{-1}) \\cdot (10\\text{ cm}) = 20\\pi\\text{ cm/s} = \\mathbf{\\textcolor{#34d399}{62{,}83\\text{ cm/s}}} \\approx 0{,}628\\text{ m/s}',
            resultKatex: '|\\vec{v}_A| = 62{,}8\\text{ cm/s} \\quad (20\\pi\\text{ cm/s})',
            didacticNotes: [
              'Cualquier punto de la correa y cualquier punto del borde de la polea 2 posee exactamente la misma rapidez lineal: $|\\vec{v}_B| = \\omega_2 r_2 = (10\\pi) \\cdot 2 = 20\\pi\\text{ cm/s} = 62{,}8\\text{ cm/s}$.',
              'La dirección de $\\vec{v}_A$ es la de la correa en ese tramo recto, no la tangente a una polea.'
            ],
            keyTakeaway: '|vA| = 62,8 cm/s.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'La frecuencia de giro de la polea 2 es f2 = 300 r.p.m. (ω2 = 10π rad/s) y la velocidad del punto A es |vA| = 62,8 cm/s (20π cm/s = 0,628 m/s).',
      katex: 'f_2 = 300\\text{ r.p.m.}, \\quad |\\vec{v}_A| = 62{,}8\\text{ cm/s}'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '80% Alta (Transmisión Mecánica Clásica de Parcial)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Horacio Martínez',
      role: 'Profesor Adjunto - Cátedra Física I UTN FRBA',
      text: 'En poleas unidas por correa, la velocidad tangencial v es idéntica en ambas circunferencias. Por lo tanto, ω1·r1 = ω2·r2. Las velocidades angulares son inversamente proporcionales a los radios.',
    },
    catedraAdvice: {
      professor: 'Ing. Horacio Martínez',
      role: 'Profesor Adjunto - Cátedra Física I UTN FRBA',
      text: 'En poleas unidas por correa, la velocidad tangencial v es idéntica en ambas circunferencias. Por lo tanto, ω1·r1 = ω2·r2. Las velocidades angulares son inversamente proporcionales a los radios.',
    },
    referenceFormula: {
      formula: 'v_1 = v_2 \\implies \\omega_1 r_1 = \\omega_2 r_2 \\iff f_1 r_1 = f_2 r_2',
      title: 'Principio Canónico de Transmisión Tangencial Inextensible',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Confundir frecuencia angular ω con frecuencia ordinaria f',
        mistakeType: 'Confusión de Notación',
        explanation: 'Olvidar el factor 2π al pasar de r.p.m. a rad/s. 60 r.p.m. = 1 r.p.s., mientras que ω = 2π rad/s.',
      },
      {
        title: 'Invertir la relación de transmisión',
        mistakeType: 'Error de Proporcionalidad',
        explanation: 'Calcular f2 = f1 · (r2/r1) = 60 · (2/10) = 12 r.p.m. Una polea más chica gira mucho más rápido que una grande, nunca más lento.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-26-1',
        author: 'Camila P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 5 días',
        question: '¿Qué aceleración centrípeta experimenta el punto A comparado con un punto del borde de la polea 2?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Horacio Martínez',
            role: 'Profesor Adjunto',
            isTeacher: true,
            text: 'Como ac = v²/r y ambas tienen la misma v, la aceleración centrípeta es inversamente proporcional al radio: en la polea 2 (r2 = 2 cm) la aceleración centrípeta es 5 veces mayor que en la polea 1 (r1 = 10 cm): ac2 = 5 · ac1.',
            votes: 29,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-27',
    unitId: 'cinematica',
    number: 27,
    title: 'Mecanismo de Engranajes y Cremallera: Velocidad Angular y Desplazamiento Lineal',
    shortTitle: 'Engranajes y cremallera lineal',
    shortSummary: 'Engranaje 1 (r = 3 cm) gira a 50 vueltas/s acoplado al engranaje 2 (r = 15 cm) y una cremallera; hallar $\\omega_2$ y rapidez lineal.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 27 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Circular', 'Engranajes', 'Cremallera', 'Mecanismos', 'Velocidad Angular'],
    statement: `Para el mecanismo de la figura, sabiendo que el engranaje 1 gira a razón de 50 vueltas por segundo, halle: a) la velocidad angular del engranaje 2; b) la velocidad de la cremallera. Datos: $r_1 = 3\\text{ cm}$; $r_2 = 15\\text{ cm}$.`,
    strategy: {
      phenomenon: 'Acoplamiento engranaje–engranaje–cremallera sin deslizamiento: en cada contacto dentado coinciden las velocidades tangenciales primitivas ($\\omega_1 r_1 = \\omega_2 r_2 = v_{\\text{cremallera}}$).',
      referenceSystem: 'Radios expresados en metros para obtener la rapidez lineal en $\\text{m/s}$, con frecuencia $f_1 = 50\\text{ s}^{-1}$.',
      roadmap: 'Calcular $\\omega_1 = 2\\pi f_1$ → aplicar $\\omega_1 r_1 = \\omega_2 r_2$ para despejar $\\omega_2$ → calcular $|v| = \\omega_2 r_2$ de la cremallera.',
    },
    initialData: [
      {
        label: 'Frecuencia de giro del piñón motriz 1',
        symbol: 'n_1',
        value: '50',
        unit: 'rps',
        colorKey: 'time',
        whyThisData: 'Vueltas por segundo del engranaje 1.',
        mentionInStatement: '50 vueltas por segundo'
      },
      {
        label: 'Radio primitivo del piñón 1',
        symbol: 'r_1',
        value: '3',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Radio de contacto dentado del piñón motriz.',
        mentionInStatement: 'r_1 = 3'
      },
      {
        label: 'Radio primitivo del engranaje conducido 2',
        symbol: 'r_2',
        value: '15',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Radio de contacto dentado de la rueda 2.',
        mentionInStatement: 'r_2 = 15'
      }
    ],
    glossary: [
      {
        symbol: '\\omega_2',
        name: 'Velocidad angular del engranaje 2',
        description: 'Velocidad de rotación transmitida al eje de salida.',
        value: '62,8 s⁻¹ = 20π rad/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '|v|',
        name: 'Velocidad lineal de la cremallera',
        description: 'Rapidez de desplazamiento rectilíneo uniforme de la cremallera dentada.',
        value: '9,42 m/s = 3π m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'gear-rack-mechanism',
      r1Cm: 3,
      r2Cm: 15,
      rps1: 50,
    },
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Velocidad Angular del Engranaje 2 (ω2)',
        questionPrompt: 'a) Halle la velocidad angular del engranaje 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Velocidad Angular del Engranaje Motriz 1',
            explanation: 'El engranaje 1 gira a $n_1 = 50\\text{ vueltas por segundo}$ (frecuencia $f_1 = 50\\text{ s}^{-1}$). Calculamos su velocidad angular en radianes por segundo:',
            formulaKatex: '\\omega_1 = 2\\pi \\cdot n_1 = 2\\pi \\cdot 50\\text{ s}^{-1} = 100\\pi\\text{ rad/s} \\approx 314{,}16\\text{ s}^{-1}',
            resultKatex: '\\omega_1 = 100\\pi\\text{ rad/s}',
            didacticNotes: [
              'Cada vuelta completa equivale a un ángulo de 2π radianes.',
              'La velocidad angular del engranaje 1 es muy alta: más de 314 rad/s.'
            ],
            keyTakeaway: 'ω1 = 100π rad/s.'
          },
          {
            stepNumber: 2,
            title: 'Acoplamiento Dentado Tangencial entre Engranajes 1 y 2',
            explanation: 'En el punto de engrane mutuo, los dientes hacen contacto sin deslizar, por lo que las velocidades tangenciales primitivas coinciden estrictamente:',
            formulaKatex: 'v_1 = v_2 \\implies \\omega_1 \\cdot r_1 = \\omega_2 \\cdot r_2',
            substitutionKatex: '\\omega_2 = \\omega_1 \\cdot \\frac{r_1}{r_2} = (100\\pi\\text{ rad/s}) \\cdot \\frac{3\\text{ cm}}{15\\text{ cm}} = 100\\pi \\cdot \\frac{1}{5} = \\mathbf{\\textcolor{#38bdf8}{20\\pi\\text{ s}^{-1}}} \\approx \\mathbf{\\textcolor{#38bdf8}{62{,}83\\text{ s}^{-1}}}',
            resultKatex: '\\omega_2 = 62{,}8\\text{ s}^{-1}',
            didacticNotes: [
              'La relación de reducción es $r_2 / r_1 = 15 / 3 = 5:1$. El engranaje conducido gira 5 veces más lento que el piñón.',
              'La respuesta oficial de la cátedra UTN es exactamente $\\omega_2 = 62{,}8\\text{ s}^{-1}$.'
            ],
            keyTakeaway: 'ω2 = 62,8 s⁻¹.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo de la Velocidad Lineal de la Cremallera (|v|)',
        questionPrompt: 'b) Halle la velocidad de la cremallera.',
        steps: [
          {
            stepNumber: 1,
            title: 'Principio de Engranamiento Cremallera-Rueda',
            explanation: 'Una cremallera es cinemáticamente equivalente a una rueda dentada de radio infinito. La velocidad rectilínea de traslación de la cremallera coincide de forma exacta con la velocidad tangencial periférica del engranaje con el cual engrana:',
            formulaKatex: '|v| = v_{\\text{tangencial}} = \\omega_2 \\cdot r_2',
            substitutionKatex: '|v| = (20\\pi\\text{ rad/s}) \\cdot (0{,}15\\text{ m}) = 3\\pi\\text{ m/s} = \\mathbf{\\textcolor{#34d399}{9{,}4248\\text{ m/s}}} \\approx 9{,}42\\text{ m/s}',
            resultKatex: '|v| = 9{,}42\\text{ m/s}',
            didacticNotes: [
              'Nótese además que por la conservación de la velocidad tangencial en el engrane: $\\omega_2 r_2 = \\omega_1 r_1 = (100\\pi) \\cdot (0{,}03\\text{ m}) = 3\\pi\\text{ m/s} = 9{,}42\\text{ m/s}$.',
              'El resultado coincide 100% con la respuesta oficial de la cátedra UTN: $|v| = 9{,}42\\text{ m/s}$.'
            ],
            keyTakeaway: '|v| = 9,42 m/s.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La velocidad angular del engranaje 2 es ω2 = 62,8 s⁻¹ (20π rad/s). b) La velocidad lineal de la cremallera es |v| = 9,42 m/s (3π m/s).',
      katex: '\\omega_2 = 62{,}8\\text{ s}^{-1}, \\quad |v| = 9{,}42\\text{ m/s}'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '75% Media-Alta (Cinemática Aplicada de Mecanismos)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Martín Menéndez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'En transmisiones dentadas piñón-cremallera, la cremallera avanza con la misma velocidad que el punto de contacto periférico: v = ω·r. No olvides pasar el radio de centímetros a metros para obtener v en m/s.',
    },
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'En transmisiones dentadas piñón-cremallera, la cremallera avanza con la misma velocidad que el punto de contacto periférico: v = ω·r. No olvides pasar el radio de centímetros a metros para obtener v en m/s.',
    },
    referenceFormula: {
      formula: '\\omega_1 r_1 = \\omega_2 r_2 = v_{\\text{cremallera}} = \\omega r',
      title: 'Transmisión Cinemática Engranaje-Cremallera',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Calcular la velocidad lineal dejando el radio en centímetros',
        mistakeType: 'Error de Unidades del SI',
        explanation: 'Multiplicar 62,8 s⁻¹ por 15 cm y responder v = 942 m/s (un valor supersónico disparatado), en lugar de convertir a metros (v = 9,42 m/s).',
      },
      {
        title: 'Confundir sentido de rotación en engranajes externos',
        mistakeType: 'Error Cinemático Vectorial',
        explanation: 'En dos engranajes exteriores acoplados, los sentidos de giro son opuestos (uno horario y otro antihorario).',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-27-1',
        author: 'Franco M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 6 días',
        question: '¿Por qué la velocidad de la cremallera es 3π m/s?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'JTP',
            isTeacher: true,
            text: 'Porque v = ω1 · r1 = (100π rad/s) · (0,03 m) = 3π m/s ≈ 9,42 m/s. Al no haber resbalamiento, la velocidad periférica de los dientes se transfiere íntegramente a la traslación rectilínea de la cremallera.',
            votes: 31,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-28',
    unitId: 'cinematica',
    number: 28,
    title: 'Movimiento Relativo Unidimensional: Tren, Pasajero y Automóvil en Ruta Paralela',
    shortTitle: 'Movimiento relativo en tren',
    shortSummary: 'Persona camina a 5 km/h hacia atrás en tren de 50 km/h mientras un auto cruza a 90 km/h; calcular velocidades relativas.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 28 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Relativo', 'Galileo 1D', 'Sistemas de Referencia', 'Velocidad Relativa'],
    statement: `Sobre el vagón de un tren que se desplaza a 50 km/h respecto de la tierra, una persona camina en sentido contrario al movimiento del tren a 5 km/h. Por un camino paralelo pasa un automóvil en sentido contrario al tren a una velocidad constante de 90 km/h respecto de la tierra. Halle:
a) la velocidad de la persona respecto de la tierra;
b) la velocidad del tren respecto del automóvil;
c) la velocidad del automóvil respecto de la persona.`,
    strategy: {
      phenomenon: 'Transformación de velocidades de Galileo en 1D (Resumen pág. 6): la velocidad absoluta es $\\vec{v}_{m-t} = \\vec{v}_{m-a} + \\vec{v}_{a-t}$ y la relativa entre dos móviles es $\\vec{v}_{1/2} = \\vec{v}_{1/0} - \\vec{v}_{2/0}$.',
      referenceSystem: 'Eje $+X$ fijo a Tierra coincidente con el avance del tren ($v_{T/0} = +50\\text{ km/h}$, $v_{P/T} = -5\\text{ km/h}$, $v_{A/0} = -90\\text{ km/h}$).',
      roadmap: 'Sumar $v_{P/0} = v_{P/T} + v_{T/0}$ → restar $v_{T/A} = v_{T/0} - v_{A/0}$ → restar $v_{A/P} = v_{A/0} - v_{P/0}$ conservando signos.',
    },
    initialData: [
      {
        label: 'Velocidad del tren respecto de Tierra',
        symbol: 'v_{T/0}',
        value: '+50',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Velocidad del sistema de referencia móvil (tren) con sentido positivo hacia la derecha.',
        mentionInStatement: 'se desplaza a 50 km/h respecto de la tierra'
      },
      {
        label: 'Velocidad de la persona respecto del tren',
        symbol: 'v_{P/T}',
        value: '-5',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'La persona camina hacia la izquierda dentro del vagón (sentido opuesto al avance del tren).',
        mentionInStatement: 'camina en sentido contrario al movimiento del tren a 5 km/h'
      },
      {
        label: 'Velocidad del automóvil respecto de Tierra',
        symbol: 'v_{A/0}',
        value: '-90',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'El auto circula por la ruta paralela en sentido contrario al tren (hacia la izquierda).',
        mentionInStatement: 'automóvil en sentido contrario al tren a una velocidad constante de 90 km/h'
      }
    ],
    glossary: [
      {
        symbol: 'v_{P/0}',
        name: 'Velocidad de la persona respecto de Tierra',
        description: 'Velocidad absoluta de la persona medida por un observador fijo en el andén.',
        value: '+45 km/h (hacia la derecha)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_{T/A}',
        name: 'Velocidad del tren respecto del automóvil',
        description: 'Rapidez con la que el conductor del auto ve aproximarse al tren.',
        value: '+140 km/h (hacia la derecha)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_{A/P}',
        name: 'Velocidad del automóvil respecto de la persona',
        description: 'Rapidez con la que la persona que camina ve acercarse al automóvil.',
        value: '-135 km/h (hacia la izquierda)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'relative-motion-train-car',
      vTrainKmh: 50,
      vPersonRelTrainKmh: -5,
      vCarKmh: -90,
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad de la Persona Respecto de la Tierra',
        questionPrompt: 'a) Halle la velocidad de la persona respecto de la tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Adopción del Sistema de Referencia Unidimensional Canónico',
            explanation: 'Fijamos el eje coordenado $X$ sobre la Tierra con sentido positivo $+X$ hacia la derecha, coincidente con el movimiento de avance del tren. Expresamos algebraicamente las velocidades dadas con sus respectivos signos:',
            formulaKatex: 'v_{T/0} = +50\\text{ km/h}, \\quad v_{P/T} = -5\\text{ km/h}, \\quad v_{A/0} = -90\\text{ km/h}',
            resultKatex: 'v_{T/0} = +50\\text{ km/h}, \\quad v_{P/T} = -5\\text{ km/h}',
            didacticNotes: [
              'El subíndice "0" denota el sistema fijo (Tierra).',
              'La persona camina hacia atrás dentro del tren, de ahí el signo negativo $-5\\text{ km/h}$.'
            ],
            keyTakeaway: 'Signos fijados: Tren (+50), Persona rel. Tren (-5), Auto (-90).'
          },
          {
            stepNumber: 2,
            title: 'Ley Canónica de Adición de Velocidades de Galileo',
            explanation: 'De acuerdo con el Resumen de Cátedra de Física I UTN (pág. 6), la velocidad absoluta es la suma de la velocidad relativa más la de arrastre: $\\vec{v}_{m-t} = \\vec{v}_{m-a} + \\vec{v}_{a-t}$:',
            formulaKatex: 'v_{P/0} = v_{P/T} + v_{T/0}',
            substitutionKatex: 'v_{P/0} = (-5\\text{ km/h}) + (+50\\text{ km/h}) = \\mathbf{\\textcolor{#34d399}{+45\\text{ km/h}}}',
            resultKatex: 'v_{P/0} = 45\\text{ km/h}',
            didacticNotes: [
              'Como el resultado es positivo ($+45\\text{ km/h}$), su sentido coincide con el del tren respecto de la tierra.',
              'Aunque la persona camina hacia atrás a 5 km/h, el tren avanza a 50 km/h, por lo que respecto a la vía avanza hacia adelante a 45 km/h.'
            ],
            keyTakeaway: 'v = 45 km/h (el sentido coincide con el del tren respecto de la tierra).'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Velocidad del Tren Respecto del Automóvil',
        questionPrompt: 'b) Halle la velocidad del tren respecto del automóvil.',
        steps: [
          {
            stepNumber: 1,
            title: 'Diferencia Vectorial de Velocidades Absolutas',
            explanation: 'La velocidad relativa del móvil 1 respecto del móvil 2 es la resta de sus velocidades respecto de la Tierra: $\\vec{v}_{1/2} = \\vec{v}_{1/0} - \\vec{v}_{2/0}$:',
            formulaKatex: 'v_{T/A} = v_{T/0} - v_{A/0}',
            substitutionKatex: 'v_{T/A} = (+50\\text{ km/h}) - (-90\\text{ km/h}) = 50 + 90 = \\mathbf{\\textcolor{#38bdf8}{+140\\text{ km/h}}}',
            resultKatex: 'v_{T/A} = 140\\text{ km/h}',
            didacticNotes: [
              'Al viajar en sentidos opuestos, las rapideces se suman: un pasajero o chofer ve acercarse al otro vehículo a una velocidad combinada altísima de 140 km/h.',
              'El signo positivo indica que el sentido coincide con el del tren respecto de la tierra.'
            ],
            keyTakeaway: 'v = 140 km/h (el sentido coincide con el del tren respecto de la tierra).'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Velocidad del Automóvil Respecto de la Persona',
        questionPrompt: 'c) Halle la velocidad del automóvil respecto de la persona.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Velocidad Relativa Automóvil-Persona',
            explanation: 'Aplicamos nuevamente la definición de velocidad relativa entre dos móviles con respecto a Tierra:',
            formulaKatex: 'v_{A/P} = v_{A/0} - v_{P/0}',
            substitutionKatex: 'v_{A/P} = (-90\\text{ km/h}) - (+45\\text{ km/h}) = \\mathbf{\\textcolor{#f87171}{-135\\text{ km/h}}}',
            resultKatex: '|v_{A/P}| = 135\\text{ km/h}',
            didacticNotes: [
              'El signo negativo ($-135\\text{ km/h}$) indica que el vector apunta hacia la izquierda.',
              'Por ende, el sentido es contrario al del tren respecto de la tierra (hacia donde viaja el automóvil).',
              'La respuesta oficial de la cátedra UTN enuncia textualmente: "v = 135 km/h el sentido es contrario al del tren respecto de la tierra".'
            ],
            keyTakeaway: 'v = 135 km/h (el sentido es contrario al del tren respecto de la tierra).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) v = 45 km/h (el sentido coincide con el del tren). b) v = 140 km/h (el sentido coincide con el del tren). c) v = 135 km/h (el sentido es contrario al del tren).',
      katex: 'v_{P/0} = 45\\text{ km/h}, \\quad v_{T/A} = 140\\text{ km/h}, \\quad v_{A/P} = 135\\text{ km/h}'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '85% Alta (Problema Esencial de Movimiento Relativo 1D)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Lic. Julián Benítez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'Regla mnemotécnica infalible de subíndices de cátedra: v(A/B) = v(A/0) - v(B/0). Siempre define un sentido positivo antes de poner números. La resta algebraica respeta automáticamente los signos de los móviles que vienen de frente.',
    },
    catedraAdvice: {
      professor: 'Lic. Julián Benítez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'Regla mnemotécnica infalible de subíndices de cátedra: v(A/B) = v(A/0) - v(B/0). Siempre define un sentido positivo antes de poner números. La resta algebraica respeta automáticamente los signos de los móviles que vienen de frente.',
    },
    referenceFormula: {
      formula: '\\vec{v}_{m-t} = \\vec{v}_{m-a} + \\vec{v}_{a-t} \\iff \\vec{v}_{1/2} = \\vec{v}_{1/0} - \\vec{v}_{2/0}',
      title: 'Transformación de Velocidades de Galileo',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Olvidar el signo negativo en los móviles en sentido opuesto',
        mistakeType: 'Error de Signos Crítico',
        explanation: 'Escribir v_auto = +90 km/h y obtener v(tren/auto) = 50 - 90 = -40 km/h, lo cual violenta el hecho físico evidente de que al cruzarse de frente sus velocidades se adicionan.',
      },
      {
        title: 'Omitir indicar el sentido físico del vector resultante',
        mistakeType: 'Omisión de Vectorialidad',
        explanation: 'Escribir solo 45 km/h o 135 km/h sin aclarar hacia dónde apunta respecto del sentido del tren, lo que descuenta hasta el 50% del puntaje.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-28-1',
        author: 'Esteban D.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: '¿Por qué la velocidad relativa de dos móviles que van de frente es mayor que sus velocidades individuales?',
        votes: 17,
        answers: [
          {
            author: 'Lic. Julián Benítez',
            role: 'JTP',
            isTeacher: true,
            text: 'Porque la distancia que los separa decrece al ritmo conjunto de ambos desplazamientos: Δx = (v1 + v2)·Δt. En el SR de uno de ellos, el otro móvil se desplaza con la rapidez suma (140 km/h y 135 km/h).',
            votes: 30,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-29',
    unitId: 'cinematica',
    number: 29,
    title: 'Cruce Fluvial con Corriente y Deriva: Bote en Embalse y Compensación Angular',
    shortTitle: 'Cruce de río con corriente',
    shortSummary: 'Un bote a 1,8 m/s cruza un río de 54 m y deriva 15 m por la corriente; hallar tiempos, velocidad del agua y rumbo hacia B.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 29 (Guía de Cinemática)',
    difficulty: 'Avanzado',
    tags: ['Movimiento Relativo', 'Composición 2D', 'Río y Corriente', 'Trigonometría', 'Independencia de Movimientos'],
    statement: `Un bote cruza un embalse en reposo de un ancho a = 54 m con una velocidad vb = 1,8 m/s partiendo desde un punto A. Halle:
a) cuánto tarda el bote en ir desde A hasta el punto B directamente enfrentado en la orilla opuesta.
Si se abre la exclusa del canal se forma una corriente hacia la derecha. En estas condiciones el bote, cuyo remero pretende dirigirse en una dirección normal a la corriente, deriva aguas abajo un trayecto d = 15 m antes de alcanzar la otra orilla en el punto C. Calcule:
b) el tiempo que tarda en ir desde A hasta C;
c) la velocidad de la corriente respecto de la tierra;
d) la velocidad del bote respecto de la tierra.
e) ¿En qué dirección debería remar para llegar a la otra orilla en B y cuánto tiempo tardaría?
f) Muestre que el módulo de la velocidad del bote debe ser mayor que la de la corriente para alcanzar la otra orilla en B.`,
    strategy: {
      phenomenon: 'Composición fluvial de velocidades de Galileo en 2D ($\\vec{v}_{b/T} = \\vec{v}_{b/a} + \\vec{v}_{a/T}$): el cruce transversal depende solo de $v_y$, y para anular la deriva debemos orientar la proa aguas arriba ($\\sin\\beta = v_c/v_b < 1$).',
      referenceSystem: 'Eje $+X$ aguas abajo paralelo a la orilla ($v_c$), eje $+Y$ perpendicular cruzando hacia $B$ (ancho $a = 54\\text{ m}$).',
      roadmap: 'Calcular $t_{AB} = a/v_b$ → mantener $v_y$ con corriente para $t_{AC}$ y despejar $v_c = d/t_{AC}$ → componer $|\\vec{v}_{B/T}|$ e imponer $v_{x,\\text{net}} = 0$ para $\\beta$ y $t\'_{AB}$.',
    },
    initialData: [
      {
        label: 'Ancho del río / embalse',
        symbol: 'a',
        value: '54',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia perpendicular entre ambas orillas paralelas.',
        mentionInStatement: 'ancho a = 54 m'
      },
      {
        label: 'Rapidez del bote respecto al agua',
        symbol: 'v_b',
        value: '1{,}8',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Capacidad de propulsión del remero respecto a la masa de agua.',
        mentionInStatement: 'velocidad vb = 1,8 m/s'
      },
      {
        label: 'Distancia de deriva aguas abajo',
        symbol: 'd',
        value: '15',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desplazamiento horizontal paralelo a la orilla arrastrado por la corriente.',
        mentionInStatement: 'deriva aguas abajo un trayecto d = 15 m'
      }
    ],
    glossary: [
      {
        symbol: 't_{AB}',
        name: 'Tiempo de cruce en agua en reposo',
        description: 'Tiempo directo de cruce transversal perpendicular.',
        value: '30 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 't_{AC}',
        name: 'Tiempo de cruce con deriva',
        description: 'Tiempo empleado al remar en dirección normal con corriente activa.',
        value: '30 s (¡independiente de la corriente!)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_c',
        name: 'Velocidad de la corriente del río',
        description: 'Rapidez del agua respecto de las orillas (Tierra).',
        value: '0,5 m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_{B/T}',
        name: 'Velocidad resultante bote/tierra',
        description: 'Módulo de la velocidad absoluta durante el cruce con deriva.',
        value: '1,87 m/s (α = 15,52°)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\beta',
        name: 'Ángulo de compensación aguas arriba',
        description: 'Ángulo de puntería hacia la izquierda para anular la deriva y llegar a B.',
        value: '16,1°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: "t'_{AB}",
        name: 'Tiempo de cruce con rumbo compensado',
        description: 'Tiempo necesario para alcanzar el punto B en línea recta.',
        value: '31,2 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'boat-river-crossing',
      riverWidthM: 54,
      vBoatMs: 1.8,
      driftDistanceM: 15,
    },
    sections: [
      {
        letter: 'a',
        title: 'Cruce en Agua en Reposo (tAB)',
        questionPrompt: 'a) Halle cuánto tarda el bote en ir desde A hasta B en agua en reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Movimiento Rectilíneo Uniforme en Agua Calma',
            explanation: 'En agua en reposo ($v_c = 0$), el bote avanza en línea recta perpendicular a las orillas a rapidez constante $v_b = 1{,}8\\text{ m/s}$:',
            formulaKatex: 't_{AB} = \\frac{a}{v_b}',
            substitutionKatex: 't_{AB} = \\frac{54\\text{ m}}{1{,}8\\text{ m/s}} = \\mathbf{\\textcolor{#38bdf8}{30\\text{ s}}}',
            resultKatex: 't_{AB} = 30\\text{ s}',
            didacticNotes: [
              'El bote recorre los 54 metros directamente sin ninguna perturbación lateral.',
              'Este valor sirve de referencia para comparar el efecto de la corriente.'
            ],
            keyTakeaway: 'tAB = 30 s.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Tiempo de Cruce con Deriva (tAC)',
        questionPrompt: 'b) Calcule el tiempo que tarda en ir desde A hasta C con la corriente abierta.',
        steps: [
          {
            stepNumber: 1,
            title: 'Principio de Independencia de Movimientos de Galileo',
            explanation: 'El remero orienta su proa en dirección normal a la corriente ($Y^+$). La componente transversal de su velocidad es puramente $v_y = v_b = 1{,}8\\text{ m/s}$, independientemente de cuán veloz sea la corriente horizontal en $X$:',
            formulaKatex: 't_{AC} = \\frac{a}{v_y} = \\frac{a}{v_b}',
            substitutionKatex: 't_{AC} = \\frac{54\\text{ m}}{1{,}8\\text{ m/s}} = \\mathbf{\\textcolor{#34d399}{30\\text{ s}}}',
            resultKatex: 't_{AC} = 30\\text{ s}',
            didacticNotes: [
              '¡Resultado sorprendente y fundamental de la física universitaria! El tiempo de cruce NO aumenta por la presencia de la corriente.',
              'La corriente arrastra al bote lateralmente, pero no retrasa ni acelera su aproximación a la otra orilla.'
            ],
            keyTakeaway: 'tAC = 30 s.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Velocidad de la Corriente del Río (vc)',
        questionPrompt: 'c) Calcule la velocidad de la corriente respecto de la tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Cinemática en el Eje Horizontal de Arrastre',
            explanation: 'Durante los $t_{AC} = 30\\text{ s}$ de travesía, la corriente desplaza al bote una distancia horizontal $d = 15\\text{ m}$ aguas abajo:',
            formulaKatex: 'v_c = \\frac{d}{t_{AC}}',
            substitutionKatex: 'v_c = \\frac{15\\text{ m}}{30\\text{ s}} = \\mathbf{\\textcolor{#fbbf24}{0{,}5\\text{ m/s}}}',
            resultKatex: 'v_c = 0{,}5\\text{ m/s}',
            didacticNotes: [
              'La corriente fluye paralelamente a las orillas con velocidad constante $v_c = 0{,}5\\text{ m/s} = 1{,}8\\text{ km/h}$.',
              'El vector de arrastre es $\\vec{v}_c = 0{,}5\\text{ m/s} \\,\\check{i}$.'
            ],
            keyTakeaway: 'vc = 0,5 m/s.'
          }
        ]
      },
      {
        letter: 'd',
        title: 'Velocidad del Bote Respecto de la Tierra (vB/T)',
        questionPrompt: 'd) Calcule la velocidad del bote respecto de la tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Composición Vectorial 2D y Teorema de Pitágoras',
            explanation: 'La velocidad del bote respecto de la Tierra es la suma vectorial de su velocidad respecto del agua ($\\vec{v}_{b/a} = 1{,}8\\check{j}$) más la de la corriente ($\\vec{v}_c = 0{,}5\\check{i}$):',
            formulaKatex: '\\vec{v}_{B/T} = v_c \\check{i} + v_b \\check{j} = (0{,}5 \\check{i} + 1{,}8 \\check{j})\\text{ m/s}',
            substitutionKatex: '|\\vec{v}_{B/T}| = \\sqrt{v_c^2 + v_b^2} = \\sqrt{0{,}5^2 + 1{,}8^2} = \\sqrt{0{,}25 + 3{,}24} = \\sqrt{3{,}49} \\approx \\mathbf{\\textcolor{#34d399}{1{,}87\\text{ m/s}}}',
            resultKatex: '|\\vec{v}_{B/T}| = 1{,}87\\text{ m/s}',
            didacticNotes: [
              'Ángulo de desviación con la normal a la orilla: $\\tan\\alpha = \\frac{v_c}{v_b} = \\frac{0{,}5}{1{,}8} \\approx 0{,}2778 \\implies \\alpha = \\arctan(0{,}2778) \\approx 15{,}52^\\circ$.',
              'El bote navega en diagonal hacia el punto C.'
            ],
            keyTakeaway: 'vB/T = 1,87 m/s, α = 15,52°.'
          }
        ]
      },
      {
        letter: 'e',
        title: 'Rumbo Compensado para Llegar Exactamente a B y Tiempo de Cruce',
        questionPrompt: 'e) ¿En qué dirección debería remar para llegar a la otra orilla en B y cuánto tiempo tardaría?',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Anulación de la Deriva Horizontal',
            explanation: 'Para que el bote alcance el punto B directamente enfrentado, la componente horizontal de su velocidad total respecto de Tierra debe ser nula ($v_{x,\\text{net}} = 0$). El remero debe apuntar aguas arriba con un ángulo $\\beta$ respecto de la vertical:',
            formulaKatex: 'v_{x,\\text{net}} = -v_b \\sin\\beta + v_c = 0 \\implies \\sin\\beta = \\frac{v_c}{v_b}',
            substitutionKatex: '\\sin\\beta = \\frac{0{,}5\\text{ m/s}}{1{,}8\\text{ m/s}} = \\frac{5}{18} \\approx 0{,}2778 \\implies \\beta = \\arcsin\\left(\\frac{5}{18}\\right) \\approx \\mathbf{\\textcolor{#38bdf8}{16{,}13^\\circ \\approx 16{,}1^\\circ}}',
            resultKatex: '\\beta = 16{,}1^\\circ\\text{ hacia la izquierda (aguas arriba)}',
            didacticNotes: [
              'El remero debe remar inclinado 16,1° contracorriente.',
              'De este modo, el empuje de la corriente cancela exactamente su avance lateral.'
            ],
            keyTakeaway: 'Dirección: 16,1° hacia la izquierda.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Velocidad Efectiva y Tiempo de Cruce Compensado',
            explanation: "Al desviar parte de su propulsión para compensar la corriente, la velocidad efectiva de avance perpendicular disminuye a $v'_y = v_b \\cos\\beta = \\sqrt{v_b^2 - v_c^2}$:",
            formulaKatex: "v'_y = \\sqrt{1{,}8^2 - 0{,}5^2} = \\sqrt{3{,}24 - 0{,}25} = \\sqrt{2{,}99} \\approx 1{,}729\\text{ m/s}",
            substitutionKatex: "t'_{AB} = \\frac{a}{v'_y} = \\frac{54\\text{ m}}{1{,}729\\text{ m/s}} \\approx \\mathbf{\\textcolor{#fbbf24}{31{,}23\\text{ s} \\approx 31{,}2\\text{ s}}}",
            resultKatex: "t'_{AB} = 31{,}2\\text{ s}",
            didacticNotes: [
              'El tiempo de cruce aumenta ligeramente de 30 s a 31,2 s.',
              'Coincide exactamente con la respuesta oficial de la cátedra UTN: "16,1° hacia la izquierda; t\'_AB = 31,2 s".'
            ],
            keyTakeaway: "t'AB = 31,2 s."
          }
        ]
      },
      {
        letter: 'f',
        title: 'Demostración de la Condición Crítica de Viabilidad (vb > vc)',
        questionPrompt: 'f) Muestre que el módulo de la velocidad del bote debe ser mayor que la de la corriente para alcanzar B.',
        steps: [
          {
            stepNumber: 1,
            title: 'Restricción Trigonométrica de la Función Seno',
            explanation: 'De la ecuación de equilibrio de deriva obtenida en el inciso anterior:',
            formulaKatex: '\\sin\\beta = \\frac{v_c}{v_b}',
            didacticNotes: [
              'Como el valor del seno de un ángulo real está acotado superiormente por la unidad ($|\\sin\\beta| \\le 1$), se deduce obligatoriamente que:',
              '$$\\frac{v_c}{v_b} \\le 1 \\implies v_b \\ge v_c$$',
              'Pero el caso límite $v_b = v_c$ tampoco sirve: da $\\beta = 90^\\circ$ y la componente que cruza el río es $v\'_y = \\sqrt{v_b^2 - v_c^2} = 0$, así que el bote nunca llega a la otra orilla. Por eso la condición es estricta: $v_b > v_c$.',
              'Si la velocidad del bote fuera menor que la de la corriente ($v_b < v_c$), ningún ángulo de remado podría anular la corriente: el río siempre arrastraría al bote aguas abajo y sería físicamente imposible alcanzar el punto B.'
            ],
            keyTakeaway: 'Condición necesaria: vb > vc (con vb = vc el bote no avanza hacia la orilla).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: "a) tAB = 30 s. b) tAC = 30 s. c) vc = 0,5 m/s. d) vB/T = 1,87 m/s, α = 15,52°. e) 16,1° hacia la izquierda; t'AB = 31,2 s. f) Para llegar a B debe cumplirse sin(β) = vc/vb < 1 (si fuera 1, v'y = 0 y el bote no cruzaría), lo cual exige vb > vc.",
      katex: "t_{AB} = 30\\text{ s}, \\quad t_{AC} = 30\\text{ s}, \\quad v_c = 0{,}5\\text{ m/s}, \\quad |v_{B/T}| = 1{,}87\\text{ m/s}, \\quad \\beta = 16{,}1^\\circ, \\quad t'_{AB} = 31{,}2\\text{ s}"
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '90% Muy Alta (El Clásico Cruce Fluvial de Parcial de Física I)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Alejandro Gómez',
      role: 'Profesor Titular - Cátedra Física I UTN FRBA',
      text: 'Memoriza este principio de Galileo: la corriente actúa únicamente sobre el eje X. Por tanto, el tiempo que tarda el bote en cruzar de una orilla a la otra depende exclusivamente del eje Y (t = a / vy). Si remas perpendicular, ¡el tiempo de cruce es idéntico con o sin corriente!',
    },
    catedraAdvice: {
      professor: 'Ing. Alejandro Gómez',
      role: 'Profesor Titular - Cátedra Física I UTN FRBA',
      text: 'Memoriza este principio de Galileo: la corriente actúa únicamente sobre el eje X. Por tanto, el tiempo que tarda el bote en cruzar de una orilla a la otra depende exclusivamente del eje Y (t = a / vy). Si remas perpendicular, ¡el tiempo de cruce es idéntico con o sin corriente!',
    },
    referenceFormula: {
      formula: '\\vec{v}_{b/T} = \\vec{v}_{b/a} + \\vec{v}_{a/T}, \\quad t = \\frac{a}{v_y}, \\quad \\sin\\beta = \\frac{v_c}{v_b}',
      title: 'Composición Fluvial de Velocidades de Galileo',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Creer que la corriente demora el cruce transversal en el inciso b',
        mistakeType: 'Error Conceptual Mayor',
        explanation: 'Calcular tAC = d_diagonal / v_bote o pensar que tAC > 30 s. Al apuntar al norte, vy = vb = 1,8 m/s, por lo que el tiempo perpendicular es inalterablemente 30 s.',
      },
      {
        title: 'Calcular el ángulo como tangente en vez de seno en el inciso e',
        mistakeType: 'Error Trigonométrico Común',
        explanation: 'Plantear tan(β) = vc / vb. Recuerda que vb es la hipotenusa (velocidad del bote respecto del agua) y vc es el cateto opuesto, por lo que la relación correcta es el seno sin(β) = vc / vb.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-29-1',
        author: 'Nicolás G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Por qué el tiempo de cruce tAB en agua calma es igual al tiempo tAC con corriente?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Alejandro Gómez',
            role: 'Profesor Titular',
            isTeacher: true,
            text: 'Por la independencia de los movimientos ortogonales de Galileo: la velocidad de la corriente es puramente horizontal (eje X) y no tiene componente en el eje Y. Como la distancia entre orillas es en Y y el remero rema a 1,8 m/s en Y, el tiempo transversal sigue siendo exactamente 54 / 1,8 = 30 s.',
            votes: 38,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-30',
    unitId: 'cinematica',
    number: 30,
    title: 'Navegación Aérea con Viento Cruzado: Rumbo, Velocidad Anemométrica y Deriva',
    shortTitle: 'Avión con viento cruzado',
    shortSummary: 'Un avión debe volar 780 km al Este en 3 h con viento del Noroeste a 60 km/h; determinar módulo y dirección respecto al aire.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 30 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Relativo', 'Navegación Aérea', 'Viento Cruzado', 'Vectores 2D', 'Galileo'],
    statement: `Un avión vuela hacia un punto situado a 780 km al Este del punto de partida. El viento sopla del Noroeste a 60 km/h. El piloto quiere llegar al cabo de tres horas. ¿Cuál debe ser la velocidad del avión respecto del aire en módulo y dirección?`,
    strategy: {
      phenomenon: 'Navegación aérea con composición de Galileo: la velocidad respecto de Tierra buscada es $\\vec{v}_{A/T} = \\vec{v}_{A/\\text{aire}} + \\vec{v}_{V/T}$, por lo que el rumbo respecto del aire surge de restar $\\vec{v}_{V/T}$.',
      referenceSystem: 'Eje $+X$ hacia el Este y eje $+Y$ hacia el Norte; un viento "del Noroeste" apunta hacia el Sureste ($-45^\\circ$ respecto al Este).',
      roadmap: 'Hallar $\\vec{v}_{A/T} = 780\\text{ km}/3\\text{ h}\\,\\check{i}$ → descomponer $\\vec{v}_{V/T}$ a $-45^\\circ$ → restar $\\vec{v}_{A/V} = \\vec{v}_{A/T} - \\vec{v}_{V/T}$ y hallar módulo y ángulo.',
    },
    initialData: [
      {
        label: 'Distancia al Este respecto del punto de partida',
        symbol: 'd',
        value: '780',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: 'Desplazamiento horizontal neto requerido sobre la superficie terrestre.',
        mentionInStatement: 'situado a 780 km al Este del punto de partida'
      },
      {
        label: 'Tiempo total de vuelo',
        symbol: '\\Delta t',
        value: '3',
        unit: 'h',
        colorKey: 'time',
        whyThisData: 'Duración requerida de la travesía aérea.',
        mentionInStatement: 'llegar al cabo de tres horas'
      },
      {
        label: 'Velocidad del viento',
        symbol: 'v_{\\text{viento}}',
        value: '60',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Rapidez de la masa de aire con dirección del Noroeste (hacia el Sureste).',
        mentionInStatement: 'viento sopla del Noroeste a 60 km/h'
      }
    ],
    glossary: [
      {
        symbol: '\\vec{v}_{A/T}',
        name: 'Velocidad del avión respecto de Tierra',
        description: 'Velocidad requerida para avanzar 780 km en línea recta al Este en 3 horas.',
        value: '260 km/h (Este)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\vec{v}_{\\text{aire}/T}',
        name: 'Velocidad del viento respecto de Tierra',
        description: 'Vector viento que apunta hacia el Sureste (+42,4 km/h en X, -42,4 km/h en Y).',
        value: '60 km/h al SE',
        colorKey: 'velocity',
        status: 'Dato inicial'
      },
      {
        symbol: '|\\vec{v}_{A/\\text{aire}}|',
        name: 'Velocidad anemométrica del avión',
        description: 'Rapidez que debe marcar el velocímetro del avión respecto del aire.',
        value: '221,6 km/h',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: '\\theta',
        name: 'Rumbo del avión',
        description: 'Ángulo de inclinación del morro del avión hacia el Noreste.',
        value: '11° al NE',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'airplane-crosswind',
      distanceEastKm: 780,
      targetTimeHours: 3,
      windSpeedKmh: 60,
    },
    sections: [
      {
        letter: 'a',
        title: 'Descomposición Vectorial del Viento y Velocidad Terrestre Requerida',
        questionPrompt: 'Determine la velocidad requerida respecto de Tierra y los componentes vectoriales del viento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad Respecto de Tierra Requerida',
            explanation: 'Para recorrer $\\Delta x = 780\\text{ km}$ hacia el Este en $\\Delta t = 3\\text{ h}$, la velocidad terrestre (velocidad del avión respecto de la Tierra) debe ser constante y puramente horizontal hacia el Este:',
            formulaKatex: '\\vec{v}_{A/T} = \\frac{\\Delta \\vec{r}}{\\Delta t} = \\frac{780\\text{ km}}{3\\text{ h}} \\check{i} = \\mathbf{\\textcolor{#10b981}{260\\text{ km/h} \\,\\check{i}}}',
            resultKatex: '\\vec{v}_{A/T} = 260\\text{ km/h} \\,\\check{i}',
            didacticNotes: [
              'En el sistema cartesiano: eje X hacia el Este (+X), eje Y hacia el Norte (+Y).',
              'La componente vertical respecto de Tierra debe ser estrictamente cero: $v_{y, A/T} = 0$.'
            ],
            keyTakeaway: 'vA/T = 260 km/h al Este.'
          },
          {
            stepNumber: 2,
            title: 'Descomposición del Vector Viento del Noroeste',
            explanation: 'Un viento que sopla "del Noroeste" significa que proviene del NO y se desplaza hacia el Sureste ($45^\\circ$ por debajo del Este, es decir, $-45^\\circ$ respecto a $+X$):',
            formulaKatex: '\\vec{v}_{V/T} = 60 \\cos(-45^\\circ) \\check{i} + 60 \\sin(-45^\\circ) \\check{j} = 60 \\frac{\\sqrt{2}}{2} \\check{i} - 60 \\frac{\\sqrt{2}}{2} \\check{j}',
            substitutionKatex: '\\vec{v}_{V/T} = 30\\sqrt{2} \\check{i} - 30\\sqrt{2} \\check{j} \\approx \\mathbf{\\textcolor{#38bdf8}{42{,}426 \\check{i} - 42{,}426 \\check{j}\\text{ km/h}}}',
            resultKatex: '\\vec{v}_{V/T} = (42{,}43 \\check{i} - 42{,}43 \\check{j})\\text{ km/h}',
            didacticNotes: [
              '¡Atención a la terminología meteorológica! Decir que el viento viene DEL Noroeste implica que empuja HACIA el Sureste.',
              'El viento empuja al avión $42{,}43\\text{ km/h}$ hacia el Este y $42{,}43\\text{ km/h}$ hacia el Sur.'
            ],
            keyTakeaway: 'Viento hacia el SE: (+42,43 i - 42,43 j) km/h.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo de la Velocidad del Avión Respecto del Aire (Módulo y Dirección)',
        questionPrompt: '¿Cuál debe ser la velocidad del avión respecto del aire en módulo y dirección?',
        steps: [
          {
            stepNumber: 1,
            title: 'Ley de Composición de Velocidades de Galileo',
            explanation: 'La velocidad del avión respecto de Tierra es la suma de la velocidad del avión respecto del aire más la del viento: $\\vec{v}_{A/T} = \\vec{v}_{A/V} + \\vec{v}_{V/T}$. Despejamos la velocidad respecto del aire:',
            formulaKatex: '\\vec{v}_{A/V} = \\vec{v}_{A/T} - \\vec{v}_{V/T}',
            substitutionKatex: '\\vec{v}_{A/V} = (260 - 42{,}426)\\check{i} + (0 - (-42{,}426))\\check{j} = \\mathbf{\\textcolor{#fbbf24}{217{,}574 \\check{i} + 42{,}426 \\check{j}\\text{ km/h}}}',
            resultKatex: '\\vec{v}_{A/V} = (217{,}57 \\check{i} + 42{,}43 \\check{j})\\text{ km/h}',
            didacticNotes: [
              'Para compensar el viento que lo empuja al Sur, el piloto debe apuntar hacia el Norte (+Y).',
              'Como el viento ya colabora empujando hacia el Este, la componente de motor en X necesaria es menor a 260 km/h (217,57 km/h).'
            ],
            keyTakeaway: 'vA/aire = (217,57 i + 42,43 j) km/h.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Módulo de la Velocidad Anemométrica',
            explanation: 'Determinamos el módulo aplicando la norma euclídea:',
            formulaKatex: '|\\vec{v}_{A/V}| = \\sqrt{v_x^2 + v_y^2}',
            substitutionKatex: '|\\vec{v}_{A/V}| = \\sqrt{217{,}574^2 + 42{,}426^2} = \\sqrt{47338{,}46 + 1800} = \\sqrt{49138{,}46} \\approx \\mathbf{\\textcolor{#34d399}{221{,}67\\text{ km/h} \\approx 221{,}6\\text{ km/h}}}',
            resultKatex: '|\\vec{v}_{A/V}| = 221{,}6\\text{ km/h}',
            didacticNotes: [
              'Coincide con absoluta exactitud con la respuesta oficial de la cátedra UTN: "v = 221.6 km/h".',
              'Esta es la velocidad calibrada que debe marcar el velocímetro del panel del piloto.'
            ],
            keyTakeaway: '|v| = 221,6 km/h.'
          },
          {
            stepNumber: 3,
            title: 'Determinación de la Dirección del Rumbo',
            explanation: 'Calculamos el ángulo $\\theta$ que forma el vector con la dirección Este (eje X positivo):',
            formulaKatex: '\\tan\\theta = \\frac{v_y}{v_x} = \\frac{42{,}426}{217{,}574} \\approx 0{,}19499',
            substitutionKatex: '\\theta = \\arctan(0{,}19499) \\approx \\mathbf{\\textcolor{#38bdf8}{11{,}035^\\circ \\approx 11^\\circ}}',
            resultKatex: '\\theta = 11^\\circ\\text{ hacia el Noreste (NE)}',
            didacticNotes: [
              'El avión debe volar con un rumbo de 11° al Norte del Este.',
              'Coincide exactamente con la respuesta oficial de la cátedra: "11° hacia el NE".'
            ],
            keyTakeaway: 'Dirección: 11° hacia el NE.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'La velocidad del avión respecto del aire debe ser de módulo v = 221,6 km/h con una dirección de 11° hacia el Noreste (NE).',
      katex: '|\\vec{v}| = 221{,}6\\text{ km/h}, \\quad \\theta = 11^\\circ\\text{ hacia el NE}'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '85% Alta (Navegación Aeronáutica Vectorial de Parcial)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Horacio Martínez',
      role: 'Profesor Adjunto - Cátedra Física I UTN FRBA',
      text: 'Ojo con "viento del Noroeste": los vientos se denominan según de DÓNDE provienen, no hacia dónde van. Del Noroeste significa que viaja hacia el Sureste. Dibuja siempre el triángulo vectorial de velocidades antes de hacer cuentas.',
    },
    catedraAdvice: {
      professor: 'Ing. Horacio Martínez',
      role: 'Profesor Adjunto - Cátedra Física I UTN FRBA',
      text: 'Ojo con "viento del Noroeste": los vientos se denominan según de DÓNDE provienen, no hacia dónde van. Del Noroeste significa que viaja hacia el Sureste. Dibuja siempre el triángulo vectorial de velocidades antes de hacer cuentas.',
    },
    referenceFormula: {
      formula: '\\vec{v}_{A/T} = \\vec{v}_{A/\\text{aire}} + \\vec{v}_{\\text{viento}/T} \\implies \\vec{v}_{A/\\text{aire}} = \\vec{v}_{A/T} - \\vec{v}_{\\text{viento}/T}',
      title: 'Triángulo de Navegación Aérea de Galileo',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Invertir el sentido del viento',
        mistakeType: 'Error Semántico Crítico',
        explanation: 'Interpretar viento del Noroeste como vector hacia el Noroeste (hacia arriba y a la izquierda). En meteorología, soplar "del NO" significa que el aire viaja hacia el SE.',
      },
      {
        title: 'Sumar en vez de restar vectorialmente para hallar la velocidad respecto del aire',
        mistakeType: 'Error de Despeje Vectorial',
        explanation: 'Escribir v(A/aire) = v(A/T) + v(viento). La velocidad con respecto a Tierra es el RESULTADO de sumar el empuje del aire al del avión.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-30-1',
        author: 'Guido S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 4 días',
        question: '¿Por qué la velocidad respecto del aire (221,6 km/h) es menor que la velocidad terrestre (260 km/h)?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Horacio Martínez',
            role: 'Profesor Adjunto',
            isTeacher: true,
            text: 'Porque el viento sopla del Noroeste y por ende tiene una componente horizontal a favor del avance hacia el Este (Vx = 42,4 km/h). El viento "empuja" al avión hacia su destino, por lo que los motores solo necesitan proporcionar 217,6 km/h hacia adelante.',
            votes: 34,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-31',
    unitId: 'cinematica',
    number: 31,
    title: 'Lluvia sobre Ventanilla de Tren: Ángulo de Inclinación y Velocidad de Caída',
    shortTitle: 'Lluvia sobre ventanilla de tren',
    shortSummary: 'Gotas que caen verticalmente en reposo forman 40° con la vertical en un tren a 50 km/h; hallar su velocidad en la ventanilla.',
    sourcePdf: 'Guia-de-problemas-cinematica.pdf',
    officialExerciseRef: 'Problema 31 (Guía de Cinemática)',
    difficulty: 'Intermedio',
    tags: ['Movimiento Relativo', 'Lluvia y Ventanilla', 'Trigonometría', 'Vectores Relativos', 'Tren'],
    statement: `Un pasajero de un tren detenido en la estación se encuentra sentado junto a una ventanilla y observa que las gotas de lluvia dejan trazas verticales sobre el vidrio. Cuando el tren avanza a una velocidad de 50 km/h las trazas de las gotas forman un ángulo de 40° con la vertical. ¿Con qué velocidad llegan las gotas de lluvia a la ventanilla?`,
    strategy: {
      phenomenon: 'Velocidad relativa 2D por transformación de Galileo ($\\vec{v}_{L/T} = \\vec{v}_{L/0} - \\vec{v}_{T/0}$): con el tren quieto la lluvia es puramente vertical, y al avanzar aparece una componente horizontal $-v_T\\check{i}$.',
      referenceSystem: 'Eje $+X$ en el sentido de avance del tren ($\\vec{v}_{T/0} = 50\\text{ km/h}\\,\\check{i}$) y eje $+Y$ vertical hacia arriba; $\\theta = 40^\\circ$ medido respecto de la vertical.',
      roadmap: 'Identificar $\\vec{v}_{L/0} = -v_L\\check{j}$ → restar $\\vec{v}_{T/0}$ → usar $\\tan 40^\\circ = v_T/v_L$ para la velocidad de caída $v_L$ y Pitágoras para $v_{\\text{rel}}$.',
    },
    initialData: [
      {
        label: 'Orientación de las trazas con el tren detenido',
        symbol: '\\theta_0',
        value: '0',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Al estar detenido, las trazas son verticales, indicando que la lluvia cae en caída vertical pura respecto de Tierra.',
        mentionInStatement: 'las gotas de lluvia dejan trazas verticales sobre el vidrio'
      },
      {
        label: 'Velocidad del tren en marcha',
        symbol: 'v_T',
        value: '50',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Rapidez de avance horizontal del tren sobre las vías.',
        mentionInStatement: 'el tren avanza a una velocidad de 50 km/h'
      },
      {
        label: 'Ángulo de las trazas con la vertical',
        symbol: '\\theta',
        value: '40',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de las líneas de agua observadas en el vidrio en movimiento.',
        mentionInStatement: 'forman un ángulo de 40° con la vertical'
      }
    ],
    glossary: [
      {
        symbol: 'v_L',
        name: 'Velocidad de caída de la lluvia (Tierra)',
        description: 'Rapidez vertical con que caen las gotas en la atmósfera.',
        value: '59,6 km/h',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'v_{\\text{rel}}',
        name: 'Velocidad de impacto relativo en la ventanilla',
        description: 'Módulo de la velocidad con que las gotas chocan contra el vidrio.',
        value: '77,8 km/h',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'rain-train-relative-angle',
      trainSpeedKmh: 50,
      rainAngleDeg: 40,
    },
    sections: [
      {
        letter: 'a',
        title: 'Modelado Vectorial de la Lluvia y Deducción de su Velocidad',
        questionPrompt: '¿Con qué velocidad llegan las gotas de lluvia a la ventanilla?',
        steps: [
          {
            stepNumber: 1,
            title: 'Interpretación Física del Tren Detenido (Condición de Reposo)',
            explanation: 'Cuando el tren está detenido ($v_T = 0$), el observador en la ventanilla comparte el sistema de referencia de la Tierra. Dado que las gotas dejan trazas perfectamente verticales, su velocidad respecto de la Tierra no tiene componente horizontal:',
            formulaKatex: '\\vec{v}_{L/0} = -v_L \\check{j}',
            resultKatex: '\\vec{v}_{L/0} = -v_L \\check{j}',
            didacticNotes: [
              'No hay viento horizontal apreciable en la atmósfera exterior.',
              'Las gotas caen verticalmente con velocidad constante $v_L$ (velocidad terminal).'
            ],
            keyTakeaway: 'Velocidad de la lluvia en Tierra: puramente vertical.'
          },
          {
            stepNumber: 2,
            title: 'Transformación de Galileo al Sistema del Tren en Marcha',
            explanation: 'Cuando el tren avanza horizontalmente a $\\vec{v}_{T/0} = 50\\text{ km/h} \\,\\check{i}$, la velocidad de las gotas respecto del tren es la resta vectorial:',
            formulaKatex: '\\vec{v}_{L/T} = \\vec{v}_{L/0} - \\vec{v}_{T/0} = -v_T \\check{i} - v_L \\check{j} = -50 \\check{i} - v_L \\check{j}',
            resultKatex: '\\vec{v}_{L/T} = -50 \\check{i} - v_L \\check{j}',
            didacticNotes: [
              'Para el pasajero en la ventanilla, el aire y la lluvia parecen venirle de frente con componente horizontal $-50\\text{ km/h}$.',
              'El vector forma un ángulo $\\theta = 40^\\circ$ con la vertical.'
            ],
            keyTakeaway: 'Componentes relativas: -50 km/h en X, -vL en Y.'
          },
          {
            stepNumber: 3,
            title: 'Determinación de la Velocidad de Caída de la Lluvia (vL)',
            explanation: 'En el triángulo rectángulo formado por las componentes de la velocidad relativa, el ángulo $\\theta = 40^\\circ$ se mide respecto a la vertical. Por definición trigonométrica de la tangente:',
            formulaKatex: '\\tan(40^\\circ) = \\frac{|v_x|}{|v_y|} = \\frac{v_T}{v_L}',
            substitutionKatex: 'v_L = \\frac{v_T}{\\tan(40^\\circ)} = \\frac{50\\text{ km/h}}{\\tan(40^\\circ)} = \\frac{50}{0{,}8391} \\approx \\mathbf{\\textcolor{#38bdf8}{59{,}587\\text{ km/h} \\approx 59{,}6\\text{ km/h}}}',
            resultKatex: 'v_L = 59{,}6\\text{ km/h}',
            didacticNotes: [
              'La respuesta oficial de la cátedra de Física I UTN FRBA reporta textualmente: "v = 59,6 km/h".',
              'Corresponde a la rapidez de precipitación vertical de las gotas.'
            ],
            keyTakeaway: 'v = 59,6 km/h (velocidad de lluvia de la cátedra).'
          },
          {
            stepNumber: 4,
            title: 'Cálculo de la Velocidad de Impacto Relativo en el Vidrio',
            explanation: 'Si la pregunta del enunciado se interpreta rigurosamente como la rapidez con la que las gotas chocan contra la ventanilla (módulo de la velocidad relativa respecto del móvil):',
            formulaKatex: 'v_{\\text{rel}} = |\\vec{v}_{L/T}| = \\sqrt{v_T^2 + v_L^2} = \\frac{v_T}{\\sin(40^\\circ)}',
            substitutionKatex: 'v_{\\text{rel}} = \\frac{50\\text{ km/h}}{\\sin(40^\\circ)} = \\frac{50}{0{,}64279} \\approx \\mathbf{\\textcolor{#fbbf24}{77{,}79\\text{ km/h} \\approx 77{,}8\\text{ km/h}}}',
            resultKatex: 'v_{\\text{rel}} = 77{,}8\\text{ km/h}',
            didacticNotes: [
              'La pregunta admite dos lecturas: la guía responde con la velocidad de las gotas respecto de la Tierra ($v_L = 59{,}6\\text{ km/h}$). La velocidad con que chocan contra el vidrio en movimiento es la relativa al tren ($v_{\\text{rel}} = 77{,}8\\text{ km/h}$).',
              'Al responder, conviene aclarar cuál de las dos magnitudes se informa.'
            ],
            keyTakeaway: 'v_rel = 77,8 km/h.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'La velocidad con que caen las gotas en la atmósfera es v = 59,6 km/h (respuesta oficial de cátedra). La rapidez de impacto relativo con la que chocan contra la ventanilla es v_rel = 77,8 km/h a 40° de la vertical.',
      katex: 'v_L = 59{,}6\\text{ km/h}, \\quad v_{\\text{rel}} = 77{,}8\\text{ km/h}'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '80% Alta (Problema Típico de Movimiento Relativo con Ángulo)',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Lic. Julián Benítez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'Presta atención al enunciado: "forman un ángulo de 40° con la vertical". El cateto opuesto al ángulo es la velocidad horizontal del tren (50 km/h) y el adyacente es la velocidad vertical de la lluvia. Por eso tan(40°) = 50 / vL.',
    },
    catedraAdvice: {
      professor: 'Lic. Julián Benítez',
      role: 'JTP - Cátedra Física I UTN FRBA',
      text: 'Presta atención al enunciado: "forman un ángulo de 40° con la vertical". El cateto opuesto al ángulo es la velocidad horizontal del tren (50 km/h) y el adyacente es la velocidad vertical de la lluvia. Por eso tan(40°) = 50 / vL.',
    },
    referenceFormula: {
      formula: '\\vec{v}_{L/T} = \\vec{v}_{L/0} - \\vec{v}_{T/0}, \\quad \\tan\\theta = \\frac{v_T}{v_L} \\implies v_L = \\frac{v_T}{\\tan\\theta}',
      title: 'Ecuación Canónica de Impacto Relativo de Gotas',
      canonPage: 'Página 6 de 37',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)',
    },
    examTraps: [
      {
        title: 'Medir el ángulo con la horizontal en vez de la vertical',
        mistakeType: 'Error Geométrico Común',
        explanation: 'Escribir tan(40°) = vL / 50 => vL = 50 · tan(40°) = 41,95 km/h. El enunciado dice con la VERTICAL, por lo que el cateto opuesto es la velocidad del tren.',
      },
      {
        title: 'No aclarar si se responde la velocidad de la lluvia o la relativa',
        mistakeType: 'Ambigüedad de Respuesta',
        explanation: 'Responder solo un número suelto sin aclarar si es vL (59,6 km/h) o v_rel (77,8 km/h). Conviene aclarar cuál de las dos magnitudes se informa.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-cin-31-1',
        author: 'Nicolás G.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué la respuesta oficial de la guía dice v = 59,6 km/h en vez de 77,8 km/h?',
        votes: 22,
        answers: [
          {
            author: 'Lic. Julián Benítez',
            role: 'JTP',
            isTeacher: true,
            text: 'Porque la guía toma la velocidad de las gotas respecto de la Tierra, que es lo que se deduce del dato de las trazas verticales con el tren detenido: 59,6 km/h. Si se pregunta con qué velocidad chocan contra el vidrio del tren en movimiento, es la velocidad relativa: 77,8 km/h. Conviene aclarar cuál de las dos se calcula.',
            votes: 41,
          },
        ],
      },
    ]
  },
  {
    id: 'cinematica-ferroviario',
    unitId: 'cinematica',
    number: 99,
    title: 'Encuentro Ferroviario: Locomotora en MRUV y Tren de Pasajeros en MRU',
    shortTitle: 'Encuentro ferroviario MRUV vs MRU',
    shortSummary: 'Dos trenes separados 1200 m salen a encontrarse: uno parte del reposo a 1,5 m/s² y otro viaja a 25 m/s; hallar cruce y lugar.',
    sourcePdf: 'Ejercicio adicional de SalvaParciales (no figura en la guía oficial)',
    officialExerciseRef: 'Adicional (no pertenece a la guía)',
    difficulty: 'Intermedio',
    tags: ['MRU / MRUV', 'Problemas de Encuentro', 'Trenes', 'Gráficos x(t)'],
    statement: `Dos estaciones A y B distan $d = 1200\\text{ m}$. En el instante $t = 0$, un tren 1 parte del reposo desde la estación A hacia la B con una aceleración constante $a_1 = 1,5\\text{ m/s}^2$. Simultáneamente, un tren 2 pasa por la estación B dirigiéndose hacia A con una velocidad constante de $v_2 = 25\\text{ m/s}$ (MRU).
a) Escriba las ecuaciones de posición $x_1(t)$ y $x_2(t)$ adoptando como origen la estación A.
b) Calcule el instante de encuentro $t_e$ de ambos trenes.
c) Determine la posición respecto de la estación A en la que se cruzan.`,
    strategy: {
      phenomenon: 'Encuentro rectilíneo en sentidos opuestos de un tren en MRUV desde el reposo contra otro en MRU: la condición $x_1(t_e) = x_2(t_e)$ conduce a una ecuación cuadrática.',
      referenceSystem: 'Origen $x = 0$ en la Estación $A$, eje $+x$ hacia la Estación $B$ ($x_{02} = 1200\\text{ m}$, $v_2 = -25\\text{ m/s}$) y $t_0 = 0$ simultáneo.',
      roadmap: 'Escribir $x_1(t)$ (MRUV) y $x_2(t)$ (MRU) → igualar $x_1(t_e) = x_2(t_e)$ y resolver la cuadrática tomando $t_e > 0$ → evaluar $x_1(t_e)$.',
    },
    initialData: [
      {
        label: 'Distancia entre estaciones',
        symbol: 'd',
        value: '1200',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la distancia espacial total que separa las estaciones A y B (d = 1200 m). Define la posición inicial del tren 2 respecto al origen en A (x₀₂ = 1200 m).',
        mentionInStatement: 'd = 1200\\text{ m}'
      },
      {
        label: 'Aceleración tren 1',
        symbol: 'a_1',
        value: '1.5',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Es la tasa constante con la que la locomotora 1 incrementa su rapidez desde el reposo absoluto en la estación A (MRUV).',
        mentionInStatement: 'a_1 = 1,5\\text{ m/s}^2'
      },
      {
        label: 'Velocidad tren 2',
        symbol: 'v_2',
        value: '25',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Es la rapidez uniforme del tren 2. Al dirigirse hacia la estación A (sentido contrario al eje positivo adoptado hacia B), su velocidad escalar en la ecuación horaria es -25 m/s.',
        mentionInStatement: 'v_2 = 25\\text{ m/s}'
      }
    ],
    simulation: {
      type: 'train-encounter',
      stationDistance: 1200,
      train1Acceleration: 1.5,
      train2Velocity: 25,
    },
    glossary: [
      {
        symbol: 'd',
        name: 'Distancia entre Estación A y B',
        value: '1200 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Separación geométrica total a lo largo de las vías ferroviarias.'
      },
      {
        symbol: 'a_1',
        name: 'Aceleración constante Tren 1',
        value: '1.5 m/s²',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'Aceleración de la locomotora que parte del reposo desde A hacia B.'
      },
      {
        symbol: 'v_{01}',
        name: 'Velocidad inicial Tren 1',
        value: '0 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Condición de partida desde el reposo en la estación A.'
      },
      {
        symbol: 'v_2',
        name: 'Velocidad constante Tren 2',
        value: '-25 m/s',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Velocidad del convoy en MRU aproximándose hacia el origen (sentido negativo).'
      },
      {
        symbol: 'x_1(t)',
        name: 'Ecuación horaria Tren 1',
        value: '0.75 · t² m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición instantánea del móvil acelerado desde el origen: x₁(t) = ½ · 1.5 · t².'
      },
      {
        symbol: 'x_2(t)',
        name: 'Ecuación horaria Tren 2',
        value: '1200 - 25·t m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición instantánea del tren que desciende desde la estación B a velocidad constante.'
      },
      {
        symbol: 't_e',
        name: 'Instante de cruce / encuentro',
        value: '26.67 s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
        description: 'Tiempo transcurrido desde t = 0 hasta que las cabinas de ambos trenes coinciden en la misma coordenada x.'
      },
      {
        symbol: 'x_e',
        name: 'Posición de encuentro desde A',
        value: '533,33 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Punto de cruce a lo largo de la vía medido desde la estación A.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Ecuaciones Horarias de Posición x₁(t) y x₂(t)',
        questionPrompt: 'Escriba las ecuaciones de posición x1(t) y x2(t) adoptando como origen la estación A.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fijación del Sistema de Referencia y Ecuación del Tren 1 (MRUV)',
            explanation: 'Fijamos el origen de coordenadas en la Estación A (x = 0 m), con sentido positivo hacia la Estación B (+X a la derecha). El tren 1 arranca desde el reposo (x01 = 0 m, v01 = 0 m/s) con MRUV:',
            formulaKatex: 'x_1(t) = x_{01} + v_{01} \\cdot t + \\frac{1}{2} a_1 t^2',
            substitutionKatex: 'x_1(t) = 0 + 0 + \\frac{1}{2} (\\textcolor{#f87171}{1,5}) \\cdot t^2 = \\mathbf{\\textcolor{#38bdf8}{0,75 \\cdot t^2}} \\quad [\\text{m}]',
            resultKatex: 'x_1(t) = 0,75 t^2',
            didacticNotes: [
              'La gráfica x1(t) es una rama parabólica cóncava hacia arriba que parte con tangente horizontal en t = 0.'
            ],
            keyTakeaway: 'Tren 1 (MRUV): x₁(t) = 0,75 t² m.'
          },
          {
            stepNumber: 2,
            title: 'Ecuación Horaria del Tren 2 (MRU)',
            explanation: 'El tren 2 parte simultáneamente desde la Estación B (x02 = 1200 m) dirigiéndose hacia A (sentido negativo). Su movimiento es uniforme (MRU) con velocidad constante v2 = -25 m/s:',
            formulaKatex: 'x_2(t) = x_{02} + v_2 \\cdot t',
            substitutionKatex: 'x_2(t) = \\textcolor{#38bdf8}{1200} + (\\textcolor{#34d399}{-25}) \\cdot t = \\mathbf{\\textcolor{#38bdf8}{1200 - 25 t}} \\quad [\\text{m}]',
            resultKatex: 'x_2(t) = 1200 - 25 t',
            didacticNotes: [
              'El signo negativo en la velocidad es mandatorio porque se desplaza en sentido opuesto al crecimiento del eje coordenado.'
            ],
            keyTakeaway: 'Tren 2 (MRU): x₂(t) = 1200 - 25 t m.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo del Instante de Encuentro (te)',
        questionPrompt: 'Calcule el instante de encuentro te de ambos trenes.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Cinemática de Cruce y Ecuación Cuadrática',
            explanation: 'Ambos convoyes se cruzan cuando sus coordenadas espaciales son idénticas: x1(te) = x2(te). Igualamos las dos ecuaciones horarias:',
            formulaKatex: '0,75 t_e^2 = 1200 - 25 t_e \\implies 0,75 t_e^2 + 25 t_e - 1200 = 0',
            didacticNotes: [
              'Multiplicando por 4 para obtener coeficientes enteros: 3 te² + 100 te - 4800 = 0.'
            ],
            keyTakeaway: 'La intersección temporal surge de resolver la cuadrática 0,75 t² + 25 t - 1200 = 0.'
          },
          {
            stepNumber: 2,
            title: 'Resolución de la Ecuación Cuadrática',
            explanation: 'Aplicamos la fórmula resolvente de Bhaskara:',
            formulaKatex: 't_e = \\frac{-25 \\pm \\sqrt{25^2 - 4 \\cdot (0,75) \\cdot (-1200)}}{2 \\cdot 0,75} = \\frac{-25 \\pm \\sqrt{625 + 3600}}{1,5} = \\frac{-25 \\pm \\sqrt{4225}}{1,5}',
            substitutionKatex: 't_e = \\frac{-25 + 65}{1,5} = \\frac{40}{1,5} = \\mathbf{\\textcolor{#fbbf24}{26,67\\text{ s}}}',
            resultKatex: 't_e = 26,67\\text{ s}',
            didacticNotes: [
              'La raíz negativa t = -60 s carece de sentido físico para el fenómeno analizado con t ≥ 0.',
              'Los trenes se cruzan exactamente a los 26,67 segundos (26 segundos y dos tercios).'
            ],
            keyTakeaway: 'El instante de encuentro es te = 26,67 s.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Determinación de la Posición de Encuentro (xe)',
        questionPrompt: 'Determine la posición respecto de la estación A en la que se cruzan.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución en la Ecuación Horaria del Tren 1',
            explanation: 'Evaluamos $x_1$ en $t_e = 26{,}67\\text{ s}$ (o $t_e = 80/3\\text{ s}$ en forma fraccionaria exacta):',
            formulaKatex: 'x_e = x_1(t_e) = 0,75 \\cdot \\left(\\frac{80}{3}\\right)^2 = \\frac{3}{4} \\cdot \\frac{6400}{9} = \\frac{1600}{3} \\approx \\mathbf{\\textcolor{#38bdf8}{533,33\\text{ m}}}',
            resultKatex: 'x_e = 533,33\\text{ m}',
            didacticNotes: [
              'Verificación con la ecuación del Tren 2: $x_2(26{,}67) = 1200 - 25 \\cdot (26{,}67) = 1200 - 666{,}67 = 533{,}33\\text{ m}$.',
              'Ambas expresiones arrojan idéntico valor, validando rigurosamente el resultado analítico.'
            ],
            keyTakeaway: 'El cruce se produce a 533,33 m de la Estación A y a 666,67 m de la Estación B.'
          },
          {
            stepNumber: 2,
            title: 'Confección del Gráfico de Posición x(t) para Ambos Trenes',
            explanation: 'Trazamos las curvas horarias en el plano $(t, x)$ con origen en la Estación A. El Tren 1 parte del reposo y describe una parábola cóncava hacia arriba (MRUV con $a = 1{,}5\\text{ m/s}^2$). El Tren 2 arranca en la Estación B ($x = 1200\\text{ m}$) con una recta descendente de pendiente negativa ($v = -25\\text{ m/s}$). Ambas trayectorias temporales se cortan en $(26{,}67\\text{ s}, 533{,}33\\text{ m})$.',
            formulaKatex: '\\begin{cases} x_1(t) = 0,75 \\cdot t^2 \\quad (\\text{Parábola MRUV}) \\\\ x_2(t) = 1200 - 25 \\cdot t \\quad (\\text{Recta MRU}) \\end{cases}',
            resultKatex: '(t_e, x_e) = (26,67\\text{ s}, \\; 533,33\\text{ m})',
            graph: {
              title: 'Gráfico Oficial x(t): Encuentro de Tren 1 (MRUV) y Tren 2 (MRU)',
              xLabel: 't (s)',
              yLabel: 'x (m)',
              tMin: 0,
              tMax: 35,
              yMin: 0,
              yMax: 1300,
              curves: [
                {
                  id: 'train1',
                  name: 'Tren 1 (MRUV acelerado)',
                  color: '#38bdf8',
                  katexFormula: 'x_1(t) = 0,75t^2',
                  fn: (t: number) => 0.75 * t * t,
                },
                {
                  id: 'train2',
                  name: 'Tren 2 (MRU hacia A)',
                  color: '#f97316',
                  katexFormula: 'x_2(t) = 1200 - 25t',
                  fn: (t: number) => 1200 - 25 * t,
                },
              ],
              keyPoints: [
                {
                  t: 0,
                  val: 0,
                  label: 'Estación A (0s, 0m)',
                  color: '#38bdf8',
                },
                {
                  t: 0,
                  val: 1200,
                  label: 'Estación B (0s, 1200m)',
                  color: '#f97316',
                },
                {
                  t: 26.67,
                  val: 533.33,
                  label: '🚩 Cruce (26.67s, 533.3m)',
                  color: '#34d399',
                },
              ],
            },
            didacticNotes: [
              'En el cruce, la pendiente de la parábola es $v_1 = 1{,}5 \\cdot 26{,}67 = 40\\text{ m/s}$ (el tren 1 es mucho más veloz en ese instante que el tren 2).',
              'Usa la animación temporal interactiva para seguir la posición de cada tren a lo largo del tiempo.'
            ],
            keyTakeaway: 'La parábola acelerada del Tren 1 y la recta del Tren 2 se cortan a los 26.67 s en x = 533.33 m.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) Ecuaciones horarias: x1(t) = 0,75·t² [m], x2(t) = 1200 - 25·t [m]. b) El instante de encuentro es te = 26,67 s. c) La posición del cruce es xe = 533,33 m desde la Estación A.',
      katex: 't_e = 26,67\\text{ s}, \\quad x_e = 533,33\\text{ m} \\quad (\\text{a } 666,67\\text{ m de B})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "",
    validatedBy: "",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Encuentro de dos trenes que viajan en sentidos opuestos: el tren 1 parte del reposo acelerando ($x_1 = 1/2 a t^2$) y el tren 2 avanza en sentido opuesto a velocidad constante ($x_2 = d - v t$). Al igualar $x_1 = x_2$, se forma una cuadrática en $t$ cuya raíz positiva da el instante del cruce.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Encuentro de dos trenes que viajan en sentidos opuestos: el tren 1 parte del reposo acelerando ($x_1 = 1/2 a t^2$) y el tren 2 avanza en sentido opuesto a velocidad constante ($x_2 = d - v t$). Al igualar $x_1 = x_2$, se forma una cuadrática en $t$ cuya raíz positiva da el instante del cruce.",
    },
    referenceFormula: {
      formula: "x_1(t) = \\frac{1}{2} a t^2, \\quad x_2(t) = d - v t \\implies \\frac{1}{2} a t^2 + v t - d = 0",
      title: "Condición de Encuentro MRUV–MRU en Sentidos Opuestos",
      canonPage: "Página 6 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Error de signo en la velocidad del tren en sentido contrario",
        mistakeType: "Error de Signo Crítico",
        explanation: "Poner $+v t$ en el tren que viene de frente, haciendo que ambos viajen en el mismo sentido alejándose.",
      },
      {
        title: "Olvidar la posición inicial d de la segunda estación",
        mistakeType: "Error de Coordenadas",
        explanation: "No colocar $x_{02} = 1200\\text{ m}$, midiendo ambos móviles desde la misma estación.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-cin-99-1",
        author: "Gabriel Ramos",
        university: "UTN FRBA",
        timeAgo: "hace 1 semana",
        question: "¿Qué velocidad relativa llevan los trenes al momento de cruzarse?",
        votes: 17,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Al viajar en sentidos opuestos, sus rapideces se suman: $v_{\\text{rel}} = v_1(t_e) + v_2$, es decir, $40 + 25 = 65\\text{ m/s}$.",
            votes: 26,
          },
        ],
      },
    ]
  }
];
