import { Exercise } from '@/types/exercise';

export const OPTICA_EXERCISES: Exercise[] = [
  {
    id: 'optica-01',
    unitId: 'optica',
    number: 1,
    title: 'Cámara Oscura: Proyección Invertida de un Árbol Iluminado',
    shortTitle: 'Cámara oscura y proyección',
    shortSummary: 'Un árbol iluminado de 1,8 m está a 12 m del orificio de un cuarto oscuro de 3 m; calcular el tamaño de la imagen proyectada.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 1 (Guía de Óptica)',
    difficulty: 'Básico',
    tags: ['Cámara Oscura', 'Propagación Rectilínea', 'Semejanza de Triángulos'],
    statement: `Un arbolito de Navidad, completamente iluminado de 1,8m de altura se encuentra a una distancia de 12 m de la pared de un cuarto oscuro de 3m de lado. En esa pared hay un pequeño orificio. ¿Cuál es el tamaño del arbolito sobre la pared opuesta del interior del cuarto oscuro?`,
    initialData: [
      {
        label: 'Altura del arbolito',
        symbol: 'h',
        value: '1.8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la altura vertical real del objeto luminoso (el arbolito navideño). No es h\' porque h\' será el tamaño de la imagen que se proyecta en la pared opuesta del cuarto oscuro.',
        mentionInStatement: '1,8m de altura'
      },
      {
        label: 'Distancia al orificio',
        symbol: 'd',
        value: '12',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la distancia horizontal desde el objeto luminoso exterior hasta la pared del cuarto oscuro donde está el orificio estenopeico (d = 12 m).',
        mentionInStatement: '12 m de la pared'
      },
      {
        label: 'Profundidad de la cámara',
        symbol: "d'",
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la longitud del lado interior del cuarto oscuro (d\' = 3 m), que representa la distancia de proyección entre el orificio y la pared opuesta donde impactan los rayos de luz.',
        mentionInStatement: '3m de lado'
      }
    ],
    simulation: {
      type: 'dark-chamber',
      treeHeight: 1.8,
      objectDistance: 12,
      chamberDepth: 3,
    },
    strategy: {
      phenomenon: 'Propagación rectilínea de la luz a través de un orificio pequeño (cámara oscura); los rayos extremos forman dos triángulos semejantes con vértice en el orificio.',
      referenceSystem: 'Eje óptico horizontal desde el árbol hacia el fondo de la cámara; objeto exterior a distancia $d = 12\\text{ m}$ y proyección interior a profundidad $d\' = 3\\text{ m}$.',
      roadmap: 'Igualamos razones de semejanza $h\'/h = d\'/d$ $\\rightarrow$ despejamos $h\' = h\\,(d\'/d)$ $\\rightarrow$ verificamos inversión mediante $A = -d\'/d$.',
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura del objeto exterior (árbol)',
        value: '1.8 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Dimensión física vertical del arbolito navideño iluminado fuera del cuarto oscuro.'
      },
      {
        symbol: 'd',
        name: 'Distancia objeto - orificio',
        value: '12 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Separación horizontal entre el árbol de Navidad y la pared que contiene el orificio estenopeico.'
      },
      {
        symbol: "d'",
        name: 'Profundidad de la cámara oscura',
        value: '3 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Distancia interna desde el orificio estenopeico hasta la pared de fondo receptora de la proyección.'
      },
      {
        symbol: "h'",
        name: 'Tamaño de la imagen proyectada',
        value: '0.45 m (45 cm)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura de la proyección del arbolito en la pared interior opuesta obtenida por semejanza geométrica.'
      },
      {
        symbol: 'A',
        name: 'Aumento estenopeico (m)',
        value: '-0.25',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Relación entre el tamaño de la imagen y el objeto (h\'/h = -d\'/d = -0.25). El signo negativo indica que la imagen se proyecta invertida.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución del Tamaño del Arbolito sobre la Pared Opuesta',
        questionPrompt: '¿Cuál es el tamaño del arbolito sobre la pared opuesta del interior del cuarto oscuro?',
        steps: [
          {
            stepNumber: 1,
            title: 'Propagación Rectilínea de la Luz y Semejanza de Triángulos',
            explanation: 'Como la luz se propaga en línea recta, los rayos de la punta y la base del árbol se cruzan en el orificio y forman dos triángulos rectángulos semejantes (uno exterior de base $h$ y altura $d$, y otro interior de base $h\'$ y altura $d\'$):',
            formulaKatex: '\\frac{h\'}{h} = \\frac{d\'}{d}',
            didacticNotes: [
              'El rayo que parte de la punta superior del árbol cruza el orificio e impacta abajo en la pared opuesta; el de la base impacta arriba, invirtiendo la imagen.',
            ],
            keyTakeaway: 'En una cámara oscura, la razón de alturas iguala la razón de distancias al orificio.',
          },
          {
            stepNumber: 2,
            title: 'Despeje y Sustitución Numérica del Tamaño de la Imagen ($h\'$)',
            explanation: 'Despejamos $h\'$ multiplicando la altura del árbol por el factor geométrico $d\'/d$:',
            formulaKatex: 'h\' = h \\cdot \\frac{d\'}{d}',
            substitutionKatex: 'h\' = h \\cdot \\frac{d\'}{d} \\implies h\' = \\textcolor{#38bdf8}{1{,}8\\text{ m}} \\cdot \\frac{\\textcolor{#fbbf24}{3\\text{ m}}}{\\textcolor{#34d399}{12\\text{ m}}} = \\mathbf{\\textcolor{#38bdf8}{0{,}45\\text{ m}}} = \\mathbf{\\textcolor{#38bdf8}{45\\text{ cm}}}',
            resultKatex: 'h\' = 0,45\\text{ m} = 45\\text{ cm}',
            didacticNotes: [
              'El factor $d\'/d = 3/12 = 0{,}25$ indica que la imagen mide la cuarta parte del árbol real.',
            ],
            keyTakeaway: 'El tamaño de la imagen formada sobre la pared opuesta es de 0,45 m (45 cm).',
          },
          {
            stepNumber: 3,
            title: 'Caracterización Física de la Imagen Proyectada',
            explanation: 'Clasificamos la imagen según la trayectoria física de los rayos que llegan a la pared:',
            formulaKatex: 'A = -\\frac{d\'}{d} = -\\frac{3\\text{ m}}{12\\text{ m}} = -0{,}25 \\implies \\text{Real, Invertida y Reducida}',
            didacticNotes: [
              'Es REAL porque los rayos físicos impactan e iluminan la pared opuesta, e INVERTIDA por el cruce rectilíneo en el orificio.',
            ],
            keyTakeaway: 'La imagen proyectada es real, invertida y mide 45 cm.',
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'El tamaño del arbolito sobre la pared opuesta del interior del cuarto oscuro es de 0,45 m (45 cm). La imagen proyectada es real, invertida de arriba hacia abajo y reducida a la cuarta parte respecto al objeto original.',
      katex: 'h\' = 0,45\\text{ m} = 45\\text{ cm} \\quad \\left(\\text{Imagen real, invertida y reducida}\\right)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "65% Media",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "En los parciales de UTN FRBA, dibuja siempre los dos rayos extremos que pasan por el orificio estenopeico. Los docentes exigen demostrar la inversión de la imagen mediante semejanza de triángulos antes de usar la proporción numérica h'/h = d'/d.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "En los parciales de UTN FRBA, dibuja siempre los dos rayos extremos que pasan por el orificio estenopeico. Los docentes exigen demostrar la inversión de la imagen mediante semejanza de triángulos antes de usar la proporción numérica h'/h = d'/d.",
    },
    referenceFormula: {
      formula: "\\frac{h'}{h} = \\frac{d'}{d}",
      title: "Propagación Rectilínea de la Luz y Semejanza Geométrica",
      canonPage: "Página 2 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Inversión de la Imagen",
        mistakeType: "Error Conceptual",
        explanation: "Olvidar que en una cámara oscura la imagen proyectada está obligatoriamente invertida tanto vertical como horizontalmente debido al cruce físico de rayos.",
      },
      {
        title: "Confusión de Distancias al Orificio",
        mistakeType: "Error de Planteo",
        explanation: "Confundir la distancia objeto-orificio d con la profundidad de la cámara d', invirtiendo el cociente de proporcionalidad.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-01-1",
        author: "Luciano Rossi",
        university: "UTN FRBA",
        timeAgo: "hace 2 días",
        question: "¿Por qué no consideramos los efectos de difracción en el orificio estenopeico?",
        votes: 14,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto - Cátedra Física I",
            isTeacher: true,
            text: "En la Unidad 0 de Óptica Geométrica se asume la hipótesis fundamental de la óptica de rayos (longitud de onda tendiendo a cero). Los fenómenos de difracción por orificio circular se estudian en Física II.",
            votes: 22,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-02',
    unitId: 'optica',
    number: 2,
    title: 'Retro-Reflector a 90°: Demostración Analítica del Paralelismo del Rayo Emergente',
    shortTitle: 'Retro-reflector plano a 90°',
    shortSummary: 'Un rayo incide sobre dos espejos planos perpendiculares entre sí; demostrar que el rayo emergente sale paralelo al incidente.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 2 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Espejos Planos', 'Leyes de Reflexión', 'Retro-Reflexión', 'Demostración Geométrica'],
    statement: `Un rayo de luz incide sobre un espejo plano E y el rayo reflejado incide sobre otro espejo E´ que forma un ángulo recto con el primero. Demostrar que el rayo emergente del sistema es paralelo al incidente.`,
    initialData: [
      {
        label: 'Ángulo entre espejos',
        symbol: '\\theta',
        value: '90',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Los dos espejos planos son mutuamente perpendiculares entre sí (forman un diedro recto de 90°).',
        mentionInStatement: 'forma un ángulo recto con el primero'
      },
      {
        label: 'Ángulo de incidencia inicial',
        symbol: '\\alpha',
        value: 'Variable',
        unit: '° (0° < α < 90°)',
        colorKey: 'optics',
        whyThisData: 'Es el ángulo de incidencia arbitrario del rayo de luz sobre el primer espejo plano E medido respecto a la normal.',
        mentionInStatement: 'Un rayo de luz incide sobre un espejo plano E'
      }
    ],
    simulation: {
      type: 'retro-reflector',
      initialAngleDeg: 35
    },
    strategy: {
      phenomenon: 'Doble reflexión especular en espejos planos ortogonales; aplicamos la ley de reflexión ($i = r$, pág. 2) en cada cara y sumamos las desviaciones angulares.',
      referenceSystem: 'Ángulos de incidencia y reflexión medidos respecto de las normales $\\vec{N}_1$ y $\\vec{N}_2$ a los espejos $E$ y $E\'$, perpendiculares entre sí ($90^\\circ$).',
      roadmap: 'Planteamos $\\alpha\' = \\alpha$ en $E$ $\\rightarrow$ por triángulo rectángulo hallamos $\\beta = 90^\\circ - \\alpha$ en $E\'$ $\\rightarrow$ sumamos $\\delta = \\delta_1 + \\delta_2 = 180^\\circ$.',
    },
    glossary: [
      {
        symbol: '\\alpha',
        name: 'Ángulo de incidencia en espejo E',
        value: 'Variable [0°, 90°]',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Ángulo formado por el rayo incidente y la normal perpendicular al primer espejo E.'
      },
      {
        symbol: '\\theta',
        name: 'Ángulo diedro entre espejos',
        value: '90° (π/2 rad)',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: "Apertura angular geométrica fija entre las superficies reflectantes E y E'."
      },
      {
        symbol: '\\beta',
        name: "Ángulo de incidencia en espejo E'",
        value: '90° - α',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: "Ángulo de incidencia en el segundo espejo determinado por la perpendicularidad de las normales (β = 90° - α)."
      },
      {
        symbol: '\\delta',
        name: 'Desviación angular total',
        value: '180° (π rad)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: "Giro angular neto experimentado por el vector de propagación de la luz tras sufrir ambas reflexiones especulares."
      },
      {
        symbol: '\\vec{u}_{\\text{salida}}',
        name: 'Vector unitario del rayo emergente',
        value: '-\\vec{u}_{\\text{entrada}}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Vector director de la onda electromagnética emergente, de sentido exactamente opuesto al incidente.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostración Analítica del Paralelismo del Rayo Emergente',
        questionPrompt: 'Demostrar que el rayo emergente del sistema es paralelo al incidente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Leyes de la Reflexión en el Primer Espejo ($E$)',
            explanation: 'El rayo incide sobre el espejo $E$ con ángulo genérico $\\alpha$ respecto de la normal $\\vec{N}_1$. Por la ley de reflexión (pág. 2), rebota en el mismo plano con igual ángulo:',
            formulaKatex: "\\alpha' = \\alpha \\quad \\text{y el rayo reflejado yace en el mismo plano de incidencia}",
            didacticNotes: [
              'El desvío angular en esta primera reflexión vale $\\delta_1 = 180^\\circ - 2\\alpha$.',
            ],
            keyTakeaway: 'El rayo rebota en el primer espejo con ángulo exactamente igual a $\\alpha$.',
          },
          {
            stepNumber: 2,
            title: "Ángulo de Incidencia en el Segundo Espejo ($E'$)",
            explanation: "Como los espejos $E$ y $E'$ forman $90^\\circ$, sus normales $\\vec{N}_1$ y $\\vec{N}_2$ también son perpendiculares. En el triángulo rectángulo formado por el rayo intermedio y ambas normales:",
            formulaKatex: '\\alpha + \\beta = 90^\\circ \\implies \\beta = 90^\\circ - \\alpha',
            didacticNotes: [
              'Para cualquier ángulo de entrada $\\alpha$, el ángulo de incidencia $\\beta$ en $E\'$ es su complemento exacto.',
            ],
            keyTakeaway: 'El ángulo de incidencia en el segundo espejo es siempre $\\beta = 90^\\circ - \\alpha$.',
          },
          {
            stepNumber: 3,
            title: "Segunda Reflexión en $E'$ y Desviación Total",
            explanation: "En $E'$ se repite la ley de reflexión ($\\beta' = \\beta$). Sumando las desviaciones angulares de ambos rebotes ($\\delta_1$ y $\\delta_2$) probamos el paralelismo:",
            formulaKatex: '\\delta = \\delta_1 + \\delta_2 = (180^\\circ - 2\\alpha) + (180^\\circ - 2\\beta)',
            substitutionKatex: '\\delta = 360^\\circ - 2(\\textcolor{#38bdf8}{\\alpha} + \\textcolor{#fbbf24}{\\beta}) \\implies \\delta = 360^\\circ - 2(\\textcolor{#34d399}{90^\\circ}) = \\mathbf{\\textcolor{#c084fc}{180^\\circ}}',
            resultKatex: '\\delta = 180^\\circ \\implies \\text{Rayo emergente antiparalelo}',
            didacticNotes: [
              'Una desviación neta de $180^\\circ$ invierte el sentido del rayo ($\\vec{u}_{\\text{emergente}} = -\\vec{u}_{\\text{incidente}}$), es decir, sale paralelo en sentido opuesto.',
            ],
            keyTakeaway: 'La desviación total es $180^\\circ$ para cualquier ángulo $\\alpha$.',
          },
          {
            stepNumber: 4,
            title: 'Comprobación Vectorial en Ejes Cartesianos',
            explanation: "Ubicando $E$ en $y = 0$ y $E'$ en $x = 0$, cada espejo invierte la componente normal de $\\vec{u} = (u_x, u_y)$:",
            formulaKatex: "\\vec{u}^{(1)} = (u_x, -u_y) \\quad \\xrightarrow{\\text{Reflexión en } E'} \\quad \\vec{u}^{(2)} = (-u_x, -u_y) = -\\vec{u}",
            didacticNotes: [
              'La primera reflexión invierte $u_y$ y la segunda invierte $u_x$, obteniendo $-\\vec{u}$, colineal y paralelo al incidente.',
            ],
            keyTakeaway: 'Queda demostrado por geometría y por vectores que el rayo emergente es paralelo al incidente.',
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'Queda demostrado que para cualquier ángulo de incidencia arbitrario α entre 0° y 90°, el rayo emergente experimenta una desviación angular neta de δ = 180°, siendo estrictamente antiparalelo (paralelo en sentido inverso) al rayo incidente. Este principio fundamenta los retro-reflectores catadióptricos de esquinas de cubo utilizados en señalización vial y en reflectores láser lunares de las misiones Apollo.',
      katex: '\\delta = 180^\\circ \\iff \\vec{u}_{\\text{emergente}} = -\\vec{u}_{\\text{incidente}} \\quad (\\forall \\alpha \\in (0^\\circ, 90^\\circ))'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "Jefa de Trabajos Prácticos - Física I",
      text: "Al demostrar el paralelismo en el retro-reflector a 90°, no asumas un ángulo particular como 45°. La cátedra exige la deducción analítica para un ángulo genérico i, demostrando que la desviación total es siempre 180°.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "Jefa de Trabajos Prácticos - Física I",
      text: "Al demostrar el paralelismo en el retro-reflector a 90°, no asumas un ángulo particular como 45°. La cátedra exige la deducción analítica para un ángulo genérico i, demostrando que la desviación total es siempre 180°.",
    },
    referenceFormula: {
      formula: "i = r \\implies \\hat{u}_{\\text{emergente}} = -\\hat{u}_{\\text{incidente}}",
      title: "Leyes de la Reflexión Especular Plana",
      canonPage: "Página 2 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Demostración con casos numéricos particulares",
        mistakeType: "Pérdida de Puntaje",
        explanation: "Tomar un ángulo arbitrario (ej. 45°) en lugar de demostrar vectorialmente o por trigonometría que para cualquier ángulo i, el rayo saliente es antiparalelo.",
      },
      {
        title: "Ángulos complementarios erróneos",
        mistakeType: "Error Geométrico",
        explanation: "Olvidar que al estar los espejos a 90°, las normales a ambos espejos también forman un ángulo recto, lo que hace que i₂ = 90° - r₁.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-02-1",
        author: "Facundo Silva",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿Este principio es el mismo que se usó en los reflectores lunares de las misiones Apollo?",
        votes: 29,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "¡Exactamente! En la Luna se instalaron retro-reflectores basados en esquinas cúbicas de 3 espejos perpendiculares para medir la distancia Tierra-Luna con láser.",
            votes: 35,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-03',
    unitId: 'optica',
    number: 3,
    title: 'Espejo Plano y Campo Visual: Longitud Mínima para Ver la Imagen Completa de un Árbol',
    shortTitle: 'Espejo plano y campo visual',
    shortSummary: 'Una persona a 2 m de un espejo plano tiene un árbol de 3 m a 1 m detrás; hallar la longitud mínima de espejo para verlo entero.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 3 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Espejos Planos', 'Semejanza de Triángulos', 'Campo Visual', 'Imagen Virtual'],
    statement: `Una persona se encuentra a 2m delante de un espejo plano, detrás de la persona a 1m, hay un árbol de 3m de altura. ¿Qué longitud mínima de espejo necesita la persona para ver la imagen completa del árbol?`,
    initialData: [
      {
        label: 'Distancia persona al espejo',
        symbol: 'd_p',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la distancia horizontal entre los ojos del observador y el plano vertical del espejo (dp = 2 m).',
        mentionInStatement: 'persona se encuentra a 2m delante de un espejo plano'
      },
      {
        label: 'Distancia del árbol detrás de la persona',
        symbol: 'd_{a/p}',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El árbol se ubica a 1 m detrás de la persona, por lo que su distancia total al espejo es da = 2 m + 1 m = 3 m.',
        mentionInStatement: 'detrás de la persona a 1m'
      },
      {
        label: 'Altura del árbol',
        symbol: 'H',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la dimensión física vertical real del objeto árbol (H = 3 m).',
        mentionInStatement: 'un árbol de 3m de altura'
      }
    ],
    simulation: {
      type: 'mirror-tree-person',
      personDistMeters: 2,
      treeDistBehindPerson: 1,
      treeHeightMeters: 3
    },
    strategy: {
      phenomenon: 'Reflexión en espejo plano; construimos la imagen virtual simétrica del árbol detrás del espejo ($x\' = -x$) y aplicamos semejanza de triángulos desde el ojo hasta la imagen.',
      referenceSystem: 'Plano del espejo en $x = 0$; observador a $d_p = 2\\text{ m}$ delante y árbol de altura $H = 3\\text{ m}$ a $d_a = 3\\text{ m}$ delante (imagen virtual a $s\' = 3\\text{ m}$ detrás).',
      roadmap: 'Ubicamos la imagen simétrica a $s\' = d_a$ $\\rightarrow$ sumamos la distancia ojo–imagen ($d_p + s\' = 5\\text{ m}$) $\\rightarrow$ despejamos $L_{\\text{mín}}$ por semejanza.',
    },
    glossary: [
      {
        symbol: 'd_p',
        name: 'Distancia persona - espejo',
        value: '2 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Separación frontal entre el plano del espejo y los ojos del observador.'
      },
      {
        symbol: 'd_a',
        name: 'Distancia árbol - espejo',
        value: '3 m (2 m + 1 m)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia total desde el árbol hasta el espejo plano.'
      },
      {
        symbol: 'H',
        name: 'Altura física del árbol',
        value: '3 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Longitud vertical desde la base del árbol hasta la cúspide de su follaje.'
      },
      {
        symbol: "s'",
        name: 'Distancia imagen virtual del árbol',
        value: '3 m detrás del espejo',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: "En un espejo plano la imagen virtual es simétrica respecto al plano del espejo (s' = da = 3 m)."
      },
      {
        symbol: 'D_{\\text{ojo-imagen}}',
        name: 'Distancia total ojo a imagen virtual',
        value: '5 m (2 m + 3 m)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Longitud de la línea de mira desde la retina del observador hasta la imagen virtual detrás del espejo.'
      },
      {
        symbol: 'L_{\\text{mín}}',
        name: 'Longitud mínima del espejo',
        value: '1.2 m (120 cm)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Apertura vertical mínima que debe tener el espejo para abarcar todo el cono visual de la imagen reflejada.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Deducción Geométrica por Semejanza de Triángulos',
        questionPrompt: '¿Qué longitud mínima de espejo necesita la persona para ver la imagen completa del árbol?',
        steps: [
          {
            stepNumber: 1,
            title: 'Posición de la Imagen Virtual en el Espejo Plano',
            explanation: 'En un espejo plano, la imagen es virtual, derecha, de igual altura $H$ y simétrica respecto del espejo. Como el árbol está a $d_a = 2\\text{ m} + 1\\text{ m} = 3\\text{ m}$ delante, su imagen queda detrás a:',
            formulaKatex: "s' = d_a = d_p + d_{a/p} = 2\\text{ m} + 1\\text{ m} = 3\\text{ m} \\quad (\\text{detrás del espejo})",
            didacticNotes: [
              'La distancia total desde el ojo (a $2\\text{ m}$ delante) hasta la imagen virtual (a $3\\text{ m}$ detrás) es $D = 2\\text{ m} + 3\\text{ m} = 5\\text{ m}$.',
            ],
            keyTakeaway: 'La imagen virtual mide 3 m y queda a 5 m de los ojos del observador.',
          },
          {
            stepNumber: 2,
            title: 'Semejanza de Triángulos entre el Ojo, el Espejo y la Imagen',
            explanation: 'Trazando las visuales desde el ojo hacia la copa y la base de la imagen virtual, el espejo intercepta el cono visual a distancia $d_p = 2\\text{ m}$:',
            formulaKatex: "\\frac{L_{\\text{mín}}}{H} = \\frac{d_p}{d_p + s'} = \\frac{d_p}{d_p + d_a}",
            didacticNotes: [
              "Los dos triángulos semejantes tienen bases $L_{\\text{mín}}$ y $H$, y alturas $d_p$ y $d_p + s'$.",
              'La razón de proporcionalidad vale $d_p / (d_p + d_a) = 2/5 = 0{,}4$.',
            ],
            keyTakeaway: 'La razón entre espejo y árbol iguala la razón de distancias ojo–espejo y ojo–imagen.',
          },
          {
            stepNumber: 3,
            title: 'Despeje y Cálculo de la Longitud Mínima ($L_{\\text{mín}}$)',
            explanation: 'Despejamos $L_{\\text{mín}}$ multiplicando la altura $H$ por la razón geométrica:',
            formulaKatex: 'L_{\\text{mín}} = H \\cdot \\left(\\frac{d_p}{d_p + d_a}\\right)',
            substitutionKatex: 'L_{\\text{mín}} = H \\cdot \\frac{d_p}{d_p + d_a} \\implies L_{\\text{mín}} = (\\textcolor{#38bdf8}{3\\text{ m}}) \\cdot \\frac{\\textcolor{#fbbf24}{2\\text{ m}}}{\\textcolor{#fbbf24}{2\\text{ m}} + \\textcolor{#34d399}{3\\text{ m}}} = \\mathbf{\\textcolor{#38bdf8}{1{,}2\\text{ m}}}',
            resultKatex: 'L_{\\text{mín}} = 1,2\\text{ m} = 120\\text{ cm}',
            didacticNotes: [
              'Esta longitud mínima no depende de a qué altura estén los ojos respecto del suelo (eso solo fija a qué altura colgar el espejo).',
            ],
            keyTakeaway: 'El espejo debe medir como mínimo 1,2 m (120 cm).',
          },
          {
            stepNumber: 4,
            title: 'Cotas Verticales de Montaje del Espejo (Comprobación)',
            explanation: 'Si el ojo estuviera a $h_{\\text{ojo}} = 1{,}6\\text{ m}$ del piso, interpolamos las alturas de los bordes superior e inferior:',
            formulaKatex: 'y_{\\text{sup}} = h_{\\text{ojo}} + \\frac{d_p}{d_p + d_a} (H - h_{\\text{ojo}}) = 1{,}6 + 0{,}4(3 - 1{,}6) = 2{,}16\\text{ m}',
            didacticNotes: [
              'Para el borde inferior: $y_{\\text{inf}} = 1{,}6 + 0{,}4(0 - 1{,}6) = 0{,}96\\text{ m}$, verificando $y_{\\text{sup}} - y_{\\text{inf}} = 1{,}20\\text{ m}$.',
            ],
            keyTakeaway: 'El tamaño mínimo $1{,}2\\text{ m}$ se mantiene invariante cualquiera sea $h_{\\text{ojo}}$.',
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'La longitud mínima de espejo plano necesaria para ver el árbol completo es $L_{\\text{mín}} = 1{,}2\\text{ m}$ (120 cm), obtenida por semejanza entre el ojo (a 2 m) y la imagen virtual del árbol (a 3 m detrás, total 5 m).',
      katex: 'L_{\\text{mín}} = 1,2\\text{ m} = 120\\text{ cm} \\quad \\left(h = 1,2\\text{ m}\\right)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "75% Media-Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "En problemas de campo visual con espejo plano, el secreto de examen es ubicar la imagen simétrica detrás del espejo a la misma distancia (x' = -x). Luego trazas los triángulos de semejanza desde los ojos del observador.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "En problemas de campo visual con espejo plano, el secreto de examen es ubicar la imagen simétrica detrás del espejo a la misma distancia (x' = -x). Luego trazas los triángulos de semejanza desde los ojos del observador.",
    },
    referenceFormula: {
      formula: "x' = -x \\implies d_{\\text{imagen}} = d_{\\text{objeto}}",
      title: "Propiedades de Simetría en Espejos Planos",
      canonPage: "Página 2 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Medir distancias al árbol real y no a su imagen virtual",
        mistakeType: "Error Crítico",
        explanation: "Construir los triángulos semejantes hacia el objeto físico en lugar de hacia su imagen virtual simétrica detrás del plano del espejo.",
      },
      {
        title: "Olvidar la posición intermedia del observador",
        mistakeType: "Error de Planteo",
        explanation: "La distancia total del observador a la imagen del árbol es $d_{\\text{obs-espejo}} + d_{\\text{árbol-espejo}} = 2\\text{ m} + 3\\text{ m} = 5\\text{ m}$.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-03-1",
        author: "Joaquín Castro",
        university: "UTN FRBA",
        timeAgo: "hace 1 semana",
        question: "¿La altura mínima del espejo depende de la altura a la que estén los ojos de la persona?",
        votes: 19,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "La longitud mínima del espejo no depende de la altura de los ojos, pero la posición vertical en la que debe colgarse en la pared sí depende de la altura visual.",
            votes: 27,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-04',
    unitId: 'optica',
    number: 4,
    title: 'Espejo Cóncavo: Determinación del Radio de Curvatura con Pantalla y Flor',
    shortTitle: 'Espejo cóncavo y radio R',
    shortSummary: 'Un espejo esférico cóncavo proyecta en una pantalla a 1 m la imagen de una flor ubicada a 25 cm; determinar su radio de curvatura.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 4 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Espejo Cóncavo', 'Ecuación de Gauss', 'Radio de Curvatura', 'Imagen Real'],
    statement: `Un espejo esférico cóncavo de pequeña abertura, forma la imagen de una flor en una pantalla a 1m de distancia del espejo. Sabiendo que la flor está a 25 cm del espejo, determine el radio de curvatura del mismo.`,
    initialData: [
      {
        label: 'Distancia de la flor al espejo',
        symbol: 'x',
        value: '25',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Es la distancia objeto (x = 25 cm). Representa la separación real entre la flor luminosa y el vértice del espejo cóncavo sobre el eje óptico principal.',
        mentionInStatement: 'flor está a 25 cm del espejo'
      },
      {
        label: 'Distancia pantalla al espejo',
        symbol: "x'",
        value: '1',
        unit: 'm (100 cm)',
        colorKey: 'distance',
        whyThisData: 'Es la distancia imagen (x\' = 100 cm). Al proyectarse nítidamente sobre una pantalla física, la imagen es necesariamente real, por lo que x\' es positiva (x\' = +100 cm).',
        mentionInStatement: 'pantalla a 1m de distancia del espejo'
      }
    ],
    simulation: {
      type: 'optics-bench',
      opticalElementType: 'concave-mirror',
      focalLength: 20,
      objectDistance: 25,
      objectHeight: 5,
    },
    strategy: {
      phenomenon: 'Espejo esférico cóncavo paraxial que proyecta en pantalla; aplicamos la fórmula de Descartes $1/x + 1/x\' = 1/F$ y $F = R/2$ (págs. 2–3).',
      referenceSystem: 'Eje $X^+$ hacia la luz incidente (zona real delante del espejo); objeto real $x = +25\\text{ cm}$ e imagen proyectada real $x\' = +100\\text{ cm}$.',
      roadmap: 'Homogeneizamos unidades a $\\text{cm}$ $\\rightarrow$ despejamos $F$ de $1/x + 1/x\' = 1/F$ $\\rightarrow$ duplicamos $R = 2F$.',
    },
    glossary: [
      {
        symbol: 'x',
        name: 'Distancia objeto (flor al vértice)',
        value: '25 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Ubicación física de la flor respecto a la superficie reflectora cóncava.'
      },
      {
        symbol: "x'",
        name: 'Distancia imagen (pantalla al vértice)',
        value: '100 cm (+1 m)',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Posición donde se interpone la pantalla para capturar la imagen enfocada de la flor. Por ser real y proyectable, x\' > 0.'
      },
      {
        symbol: 'F',
        name: 'Distancia focal del espejo',
        value: '20 cm',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Distancia desde el vértice hasta el foco principal F donde convergen los rayos paralelos incidentes.'
      },
      {
        symbol: 'R',
        name: 'Radio de curvatura del espejo',
        value: '40 cm',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Radio de la esfera de la cual el casquete esférico forma parte: R = 2 · F = 40 cm.'
      },
      {
        symbol: 'A',
        name: 'Aumento lateral de la flor',
        value: '-4',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Factor de amplificación transversal: A = -x\'/x = -100/25 = -4. La imagen de la flor en la pantalla es cuatro veces más grande e invertida.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Distancia Focal mediante la Ecuación de Gauss',
        questionPrompt: 'Determine la distancia focal F del espejo cóncavo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la Ecuación de Descartes para Espejos',
            explanation: 'En aproximación paraxial, relacionamos $x$, $x\'$ y $F$ mediante Descartes. Como la imagen se recoge en una pantalla física, es real ($x\' = +100\\text{ cm}$):',
            formulaKatex: '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F}',
            didacticNotes: [
              'Solo las imágenes reales ($x\' > 0$ en espejos) pueden enfocarse sobre una pantalla.',
            ],
            keyTakeaway: 'Imagen en pantalla implica imagen real: $x\' = +100\\text{ cm}$.',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Distancia Focal ($F$)',
            explanation: 'Pasamos $1\\text{ m} = 100\\text{ cm}$ para unificar unidades y despejamos $F$:',
            formulaKatex: '\\frac{1}{F} = \\frac{1}{x} + \\frac{1}{x\'}',
            substitutionKatex: '\\frac{1}{F} = \\frac{1}{\\textcolor{#38bdf8}{25\\text{ cm}}} + \\frac{1}{\\textcolor{#38bdf8}{100\\text{ cm}}} = \\frac{5}{100\\text{ cm}} \\implies F = \\mathbf{\\textcolor{#c084fc}{20\\text{ cm}}}',
            resultKatex: 'F = 20\\text{ cm}',
            didacticNotes: [
              '$F = +20\\text{ cm} > 0$ confirma que el espejo es cóncavo.',
            ],
            keyTakeaway: 'La distancia focal del espejo es de 20 cm.',
          }
        ]
      },
      {
        letter: 'b',
        title: 'Determinación del Radio de Curvatura del Espejo ($R$)',
        questionPrompt: 'Determine el radio de curvatura del mismo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre Radio de Curvatura y Foco',
            explanation: 'Para casquetes esféricos paraxiales, el foco está a mitad de camino entre el vértice y el centro de curvatura:',
            formulaKatex: 'F = \\frac{R}{2} \\implies R = 2 \\cdot F',
            substitutionKatex: 'R = 2 \\cdot F \\implies R = 2 \\cdot (\\textcolor{#c084fc}{20\\text{ cm}}) = \\mathbf{\\textcolor{#c084fc}{40\\text{ cm}}}',
            resultKatex: 'R = 40\\text{ cm}',
            didacticNotes: [
              'La flor ($25\\text{ cm}$) está entre $F = 20\\text{ cm}$ y $R = 40\\text{ cm}$, por eso da imagen real, invertida y aumentada en $x\' = 100\\text{ cm}$.',
            ],
            keyTakeaway: 'El radio de curvatura del espejo cóncavo es $R = 40\\text{ cm}$.',
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'El radio de curvatura del espejo es R = 40 cm (con una distancia focal F = 20 cm). Al situarse la flor a 25 cm (entre el foco y el centro de curvatura), proyecta sobre la pantalla a 1 m una imagen real, invertida y cuatro veces mayor.',
      katex: 'R = 40\\text{ cm} \\quad (F = 20\\text{ cm})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Regla de oro: si la imagen se proyecta sobre una pantalla, es obligatoriamente una imagen REAL (x' > 0). En la fórmula de Descartes para espejos cóncavos, 1/x + 1/x' = 1/F, y luego R = 2F.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Regla de oro: si la imagen se proyecta sobre una pantalla, es obligatoriamente una imagen REAL (x' > 0). En la fórmula de Descartes para espejos cóncavos, 1/x + 1/x' = 1/F, y luego R = 2F.",
    },
    referenceFormula: {
      formula: "\\frac{1}{x} + \\frac{1}{x'} = \\frac{1}{F}, \\quad F = \\frac{R}{2}",
      title: "Fórmula de Descartes para Espejos Esféricos",
      canonPage: "Página 2 y 3 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Confundir radio de curvatura con distancia focal",
        mistakeType: "Error de Fórmula",
        explanation: "Calcular F = 20 cm y responderlo como el radio, olvidando multiplicar por 2 (R = 2F = 40 cm).",
      },
      {
        title: "Signos en imágenes proyectables",
        mistakeType: "Error de Signo",
        explanation: "Poner x' = -100 cm creyendo que la imagen es virtual; una pantalla física sólo puede registrar imágenes reales.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-04-1",
        author: "Tomás Pereyra",
        university: "UTN FRC",
        timeAgo: "hace 5 días",
        question: "¿Qué significa pequeña abertura en el enunciado?",
        votes: 16,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Indica que se cumple la aproximación paraxial de Gauss: los ángulos de incidencia son pequeños, evitando aberración esférica.",
            votes: 23,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-05',
    unitId: 'optica',
    number: 5,
    title: 'Espejo de Maquillaje/Afeitado: Aumento y Caracterización de Imagen Virtual',
    shortTitle: 'Espejo cóncavo e imagen virtual',
    shortSummary: 'Un objeto de 3 cm se ubica a 20 cm de un espejo cóncavo de maquillaje de 60 cm de radio; hallar el aumento y describir la imagen.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 5 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Espejos Esféricos', 'Aumento Lateral', 'Imagen Virtual', 'Espejo de Aumento'],
    statement: `Calcule el aumento, y en base a él, describa la imagen que resulta si un objeto de 3 cm de altura se coloca a 20 cm de un espejo esférico utilizado para maquillarse o afeitarse, sabiendo que dicho espejo tiene un radio de curvatura de 60 cm.`,
    initialData: [
      {
        label: 'Altura del objeto',
        symbol: 'h',
        value: '3',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Es la altura o tamaño perpendicular del objeto real colocado frente al espejo (h = 3 cm).',
        mentionInStatement: 'objeto de 3 cm de altura'
      },
      {
        label: 'Distancia objeto al espejo',
        symbol: 'x',
        value: '20',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Es la distancia objeto (x = 20 cm). Representa cuán cerca se ubica el rostro u objeto del vértice del espejo. Resulta ser menor que la distancia focal (x < F = 30 cm), generando efecto de lupa.',
        mentionInStatement: 'coloca a 20 cm de un espejo'
      },
      {
        label: 'Radio de curvatura',
        symbol: 'R',
        value: '60',
        unit: 'cm',
        colorKey: 'optics',
        whyThisData: 'Es el radio de curvatura de la superficie esférica cóncava (R = 60 cm). Los espejos para maquillaje/afeitado son cóncavos con foco F = R/2 = 30 cm.',
        mentionInStatement: 'radio de curvatura de 60 cm'
      }
    ],
    simulation: {
      type: 'optics-bench',
      opticalElementType: 'concave-mirror',
      focalLength: 30,
      objectDistance: 20,
      objectHeight: 3,
    },
    strategy: {
      phenomenon: 'Reflexión en espejo esférico cóncavo con el objeto entre el foco y el vértice ($x < F$).',
      referenceSystem: 'Eje óptico con $X^+$ hacia la luz incidente (zona real delante del espejo): $F > 0$, $x > 0$, y $x\' < 0$ detrás del espejo.',
      roadmap: 'Calcular $F = R/2$; despejar $x\'$ con la ecuación de Gauss; evaluar $A = -x\'/x$ para determinar aumento, orientación y carácter virtual.',
    },
    glossary: [
      {
        symbol: 'R',
        name: 'Radio de curvatura del espejo',
        value: '60 cm',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Radio geométrico de la esfera reflectora cóncava de tocador.'
      },
      {
        symbol: 'x',
        name: 'Distancia objeto al vértice',
        value: '20 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Separación del rostro al espejo. Cumple x < F, régimen de imagen virtual directa.'
      },
      {
        symbol: 'h',
        name: 'Altura del objeto real',
        value: '3 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Dimensión física inicial del objeto a observar.'
      },
      {
        symbol: 'F',
        name: 'Distancia focal del espejo',
        value: '+30 cm',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'F = R/2 = 60/2 = +30 cm (foco real delante del espejo).'
      },
      {
        symbol: "x'",
        name: 'Distancia imagen virtual',
        value: '-60 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición de la imagen formada. Al dar x\' < 0, se ubica a 60 cm detrás de la superficie reflectora.'
      },
      {
        symbol: 'A',
        name: 'Aumento lateral transversal',
        value: '+3',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Cociente A = -x\'/x = -(-60)/20 = +3. La imagen se ve derecha y con el triple de tamaño.'
      },
      {
        symbol: "h'",
        name: 'Altura de la imagen virtual',
        value: '+9 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura percibida por el observador: h\' = A · h = 3 · 3 cm = +9 cm.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Distancia Focal y Posición de la Imagen (x\')',
        questionPrompt: 'Determine la distancia focal y la posición analítica donde se forma la imagen.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación de la Distancia Focal (F)',
            explanation: 'Un espejo de aumento es cóncavo, así que su foco es real ($F > 0$) e igual a la mitad del radio de curvatura:',
            formulaKatex: 'F = \\frac{R}{2} = \\frac{60\\text{ cm}}{2} = +30\\text{ cm}',
            didacticNotes: [
              'Como $x = 20\\text{ cm} < F$, el objeto queda entre el foco y el vértice del espejo.'
            ],
            keyTakeaway: '$F = +30\\text{ cm}$ define la distancia focal del espejo cóncavo.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Posición Imagen ($x\'$) mediante Gauss',
            explanation: 'Despejamos $1/x\'$ de la ecuación de Gauss para ubicar la imagen:',
            formulaKatex: '\\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{F} \\implies \\frac{1}{x\'} = \\frac{1}{F} - \\frac{1}{x}',
            substitutionKatex: '\\frac{1}{x\'} = \\frac{1}{\\textcolor{#c084fc}{30\\text{ cm}}} - \\frac{1}{\\textcolor{#38bdf8}{20\\text{ cm}}} = \\frac{2 - 3}{60\\text{ cm}} = -\\frac{1}{60\\text{ cm}} \\implies \\mathbf{\\textcolor{#38bdf8}{x\' = -60\\text{ cm}}}',
            resultKatex: 'x\' = -60\\text{ cm}',
            didacticNotes: [
              'El signo negativo ($x\' = -60\\text{ cm} < 0$) indica que la imagen se forma detrás del espejo por prolongación de los rayos reflejados divergentes.'
            ],
            keyTakeaway: '$x\' = -60\\text{ cm}$ demuestra que la imagen es virtual y se ubica $60\\text{ cm}$ detrás del espejo.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo del Aumento Lateral (A) y Altura de la Imagen',
        questionPrompt: 'Calcule el aumento lateral.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fórmula del Aumento Lateral Transversal',
            explanation: 'Relacionamos las distancias al vértice con el aumento lateral $A$:',
            formulaKatex: 'A = -\\frac{x\'}{x}',
            substitutionKatex: 'A = -\\frac{(\\textcolor{#38bdf8}{-60\\text{ cm}})}{\\textcolor{#38bdf8}{20\\text{ cm}}} = \\mathbf{\\textcolor{#c084fc}{+3}}',
            resultKatex: 'A = +3',
            didacticNotes: [
              'Como $A = +3 > 0$, la imagen es DERECHA (misma orientación que el objeto).',
              'Su módulo $|A| = 3$ triplica el tamaño: $h\' = A \\cdot h = 3 \\cdot 3\\text{ cm} = +9\\text{ cm}$.'
            ],
            keyTakeaway: 'El aumento es $A = +3$, por lo que la imagen se agranda 3 veces y es derecha.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Descripción y Caracterización Detallada de la Imagen',
        questionPrompt: 'En base al aumento, describa la imagen que resulta.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caracterización Física y Justificación Óptica',
            explanation: 'Interpretamos los signos de $x\' = -60\\text{ cm}$, $A = +3$ y $h\' = +9\\text{ cm}$:',
            formulaKatex: '\\begin{cases} x\' < 0 \\implies \\mathbf{\\text{Virtual}} \\\\ A > 0 \\implies \\mathbf{\\text{Derecha}} \\\\ |A| > 1 \\implies \\mathbf{\\text{Mayor (triplicada)}} \\end{cases}',
            didacticNotes: [
              '1. VIRTUAL ($x\' < 0$): no puede proyectarse en pantalla porque se forma detrás del espejo por prolongación de rayos divergentes.',
              '2. DERECHA ($A > 0$): conserva la orientación vertical del rostro.',
              '3. MAYOR ($|A| = 3$): triplica la altura del objeto (de $3\\text{ cm}$ pasa a $9\\text{ cm}$).'
            ],
            keyTakeaway: 'La imagen es virtual, derecha, de mayor tamaño (3 veces) y ubicada a $60\\text{ cm}$ detrás del espejo.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'El aumento lateral es A = +3. La imagen resultante es VIRTUAL, DERECHA, de MAYOR TAMAÑO (triplicada, h\' = 9 cm) y se forma a 60 cm detrás del espejo cóncavo.',
      katex: 'A = +3, \\quad x\' = -60\\text{ cm}, \\quad h\' = +9\\text{ cm} \\quad \\left(\\text{Virtual, Derecha y Aumentada 3x}\\right)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "En espejos de maquillaje/afeitado, el objeto se coloca a menor distancia que el foco (x < F). Esto genera una imagen VIRTUAL (x' < 0), DERECHA (A > 0) y de MAYOR TAMAÑO (A = 3).",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "En espejos de maquillaje/afeitado, el objeto se coloca a menor distancia que el foco (x < F). Esto genera una imagen VIRTUAL (x' < 0), DERECHA (A > 0) y de MAYOR TAMAÑO (A = 3).",
    },
    referenceFormula: {
      formula: "A = \\frac{y'}{y} = -\\frac{x'}{x}, \\quad \\frac{1}{x} + \\frac{1}{x'} = \\frac{1}{F}",
      title: "Aumento Lateral y Fórmula de Descartes (Espejo Cóncavo)",
      canonPage: "Página 2 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Olvidar el signo menos en el aumento lateral",
        mistakeType: "Error de Signo",
        explanation: "Calcular A = x'/x sin el signo negativo de cátedra. Como x' = -60 cm, A = -(-60)/20 = +3 (positiva = imagen derecha).",
      },
      {
        title: "Suponer que el espejo es convexo",
        mistakeType: "Error Conceptual Crítico",
        explanation: "Creer que por dar imagen derecha es convexo. Los espejos convexos SIEMPRE reducen el tamaño (|A| < 1); para agrandar debe ser cóncavo.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-05-1",
        author: "Camila Maidana",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿Cómo justifico en el parcial que la imagen es derecha a partir del signo de A?",
        votes: 22,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "Escribes: 'Dado que A = +3 > 0, el vector altura de la imagen tiene el mismo sentido que el del objeto, concluyéndose rigurosamente que la imagen es derecha'.",
            votes: 31,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-06',
    unitId: 'optica',
    number: 6,
    title: 'Espejo Esférico: Identificación de Concavidad, Radio de Curvatura y Altura de Imagen',
    shortTitle: 'Identificación de espejo esférico',
    shortSummary: 'Un espejo esférico forma imagen a 4 cm por detrás de un objeto de 3 cm ubicado a 6 cm; identificar tipo, radio y altura.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 6 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Espejos Convexos', 'Imagen Virtual', 'Radio Negativo', 'Aumento Lateral'],
    statement: `Un espejo esférico produce una imagen a una distancia de 4 cm por detrás del espejo cuando el objeto de 3 cm de altura se encuentra a 6cm por delante del espejo.
a) ¿Es cóncavo o convexo?
b) Calcule el radio de curvatura del espejo
c) ¿Cuál será la altura de la imagen?`,
    initialData: [
      {
        label: 'Posición del objeto',
        symbol: 'x',
        value: '6',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Es la distancia del objeto real colocado por delante del espejo (x = +6 cm).',
        mentionInStatement: '6cm por delante del espejo'
      },
      {
        label: 'Posición de la imagen',
        symbol: "x'",
        value: '-4',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Al formarse por detrás del espejo, se trata de una imagen virtual formada por prolongaciones, por lo que x\' adopta signo negativo: x\' = -4 cm.',
        mentionInStatement: '4 cm por detrás del espejo'
      },
      {
        label: 'Altura del objeto',
        symbol: 'h',
        value: '3',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Es el tamaño vertical original del objeto (h = 3 cm).',
        mentionInStatement: 'objeto de 3 cm de altura'
      }
    ],
    simulation: {
      type: 'optics-bench',
      opticalElementType: 'convex-mirror',
      focalLength: -12,
      objectDistance: 6,
      objectHeight: 3,
    },
    strategy: {
      phenomenon: 'Reflexión en espejo esférico formando una imagen virtual ($x\' < 0$) más cercana al vértice que el objeto.',
      referenceSystem: 'Eje óptico con $X^+$ delante del espejo: $x = +6\\text{ cm}$ y $x\' = -4\\text{ cm}$ detrás de la cara reflectora.',
      roadmap: 'Hallar $F$ con Gauss para clasificar el espejo por su signo; calcular $R = 2F$ y la altura imagen $y\' = A \\cdot h$.',
    },
    glossary: [
      {
        symbol: 'x',
        name: 'Distancia objeto al vértice',
        value: '6 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Ubicación del objeto real frente a la cara reflectora.'
      },
      {
        symbol: "x'",
        name: 'Distancia imagen virtual',
        value: '-4 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Posición de la imagen por detrás del espejo (negativa por ser virtual).'
      },
      {
        symbol: 'h',
        name: 'Altura del objeto',
        value: '3 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Altura física del cuerpo real.'
      },
      {
        symbol: 'F',
        name: 'Distancia focal del espejo',
        value: '-12 cm',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Foco negativo, lo que ratifica que el espejo es convexo.'
      },
      {
        symbol: 'R',
        name: 'Radio de curvatura',
        value: '-24 cm',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Radio geométrico del casquete esférico: R = 2·F = -24 cm.'
      },
      {
        symbol: 'y\'',
        name: 'Altura de la imagen',
        value: '2 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Tamaño resultante: y\' = A · h = (4/6) · 3 cm = 2 cm (derecha y reducida).'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Determinación del Tipo de Espejo (Cóncavo o Convexo)',
        questionPrompt: '¿Es cóncavo o convexo?',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Distancia Focal por la Ecuación de Gauss',
            explanation: 'Con $x = +6\\text{ cm}$ y $x\' = -4\\text{ cm}$ (imagen virtual detrás del espejo), despejamos $F$ de Gauss:',
            formulaKatex: '\\frac{1}{F} = \\frac{1}{x} + \\frac{1}{x\'} = \\frac{1}{6\\text{ cm}} + \\frac{1}{-4\\text{ cm}} = \\frac{2 - 3}{12\\text{ cm}} = -\\frac{1}{12\\text{ cm}}',
            resultKatex: 'F = -12\\text{ cm}',
            didacticNotes: [
              'Al dar $F < 0$, el foco queda detrás de la cara reflectora (foco virtual).',
              'Todo espejo esférico con foco virtual ($F < 0$) es un ESPEJO CONVEXO.'
            ],
            keyTakeaway: 'El espejo es CONVEXO porque su distancia focal resulta negativa ($F = -12\\text{ cm}$).'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo del Radio de Curvatura (R)',
        questionPrompt: 'Calcule el radio de curvatura del espejo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre Radio y Distancia Focal',
            explanation: 'En aproximación paraxial, el radio de curvatura es el doble de la distancia focal:',
            formulaKatex: 'R = 2 \\cdot F = 2 \\cdot (-12\\text{ cm}) = -24\\text{ cm}',
            resultKatex: 'R = -24\\text{ cm}',
            didacticNotes: [
              'El signo negativo ubica al centro de curvatura $C$ detrás de la superficie reflectora.'
            ],
            keyTakeaway: 'El radio de curvatura es $R = -24\\text{ cm}$.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Cálculo de la Altura de la Imagen ($y\'$)',
        questionPrompt: '¿Cuál será la altura de la imagen?',
        steps: [
          {
            stepNumber: 1,
            title: 'Aumento Lateral y Altura Final',
            explanation: 'Calculamos el aumento $A = -x\'/x$ y multiplicamos por $h = 3\\text{ cm}$:',
            formulaKatex: 'A = -\\frac{x\'}{x} = -\\frac{-4\\text{ cm}}{6\\text{ cm}} = +\\frac{2}{3}',
            substitutionKatex: 'y\' = A \\cdot h \\implies y\' = \\left(+\\frac{2}{3}\\right) \\cdot (3\\text{ cm}) = \\mathbf{\\textcolor{#38bdf8}{+2\\text{ cm}}}',
            resultKatex: 'y\' = 2\\text{ cm}',
            didacticNotes: [
              'La imagen es DERECHA ($A > 0$), VIRTUAL ($x\' < 0$) y MENOR ($y\' = 2\\text{ cm} < 3\\text{ cm}$), rasgo típico del espejo convexo.'
            ],
            keyTakeaway: 'La altura de la imagen es $y\' = 2\\text{ cm}$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) El espejo es CONVEXO (F = -12 cm). b) El radio de curvatura es R = -24 cm. c) La altura de la imagen es y\' = 2 cm (imagen virtual, derecha y de menor tamaño).',
      katex: '\\text{a) Convexo}, \\quad R = -24\\text{ cm}, \\quad y\' = 2\\text{ cm}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Cuando el enunciado dice 'imagen a 4 cm por detrás del espejo', se traduce matemáticamente como x' = -4 cm. Al aplicar Descartes, R = -24 cm < 0, lo que demuestra formalmente que el espejo es CONVEXO.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Cuando el enunciado dice 'imagen a 4 cm por detrás del espejo', se traduce matemáticamente como x' = -4 cm. Al aplicar Descartes, R = -24 cm < 0, lo que demuestra formalmente que el espejo es CONVEXO.",
    },
    referenceFormula: {
      formula: "\\frac{1}{x} + \\frac{1}{x'} = \\frac{2}{R}, \\quad A = -\\frac{x'}{x} = \\frac{y'}{y}",
      title: "Fórmula de Descartes y Determinación de Concavidad",
      canonPage: "Página 2 y 3 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Signo de la imagen detrás del espejo",
        mistakeType: "Error de Signo Crítico",
        explanation: "Escribir x' = +4 cm, lo que daría 1/F = 1/6 + 1/4 = 5/12 → F = 2,4 cm y R = +4,8 cm (cóncavo), anulando completamente la resolución del problema.",
      },
      {
        title: "Inversión de la imagen virtual",
        mistakeType: "Error en Propiedades",
        explanation: "Decir que la imagen es invertida cuando y' = 2 cm > 0 y A = -(-4)/6 = +2/3 > 0 (derecha y menor).",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-06-1",
        author: "Bruno Morales",
        university: "UTN FRBA",
        timeAgo: "hace 6 días",
        question: "¿Siempre que R sea negativo el espejo es convexo?",
        votes: 15,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "En el sistema de referencia canónico de la UTN con el objeto en la zona real (x > 0), el centro de curvatura de un espejo convexo está detrás de la superficie reflectora, por lo que F < 0 y R < 0 siempre.",
            votes: 26,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-07',
    unitId: 'optica',
    number: 7,
    title: 'Velocidad de la Luz en el Interior del Diamante',
    shortTitle: 'Velocidad de la luz en diamante',
    shortSummary: 'A partir del índice de refracción del diamante y la velocidad de la luz en el vacío, calcular su rapidez de propagación interna.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Óptica)',
    difficulty: 'Básico',
    tags: ['Índice de Refracción', 'Velocidad de la Luz', 'Medio Refringente', 'Canon UTN'],
    statement: `Hallar la velocidad de la luz en el interior del diamante.`,
    initialData: [
      {
        label: 'Índice de refracción del diamante',
        symbol: 'n',
        value: '2.42',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Es el índice de refracción absoluto canónico del diamante respecto al vacío, tabulado en los textos y resúmenes oficiales de cátedra de la UTN FRBA (n = 2,42).',
        mentionInStatement: 'interior del diamante'
      },
      {
        label: 'Velocidad de la luz en el vacío',
        symbol: 'c',
        value: '3.00 × 10⁸',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Constante física universal canónica adoptada en la cátedra de Física I de la UTN FRBA para la propagación electromagnética en el vacío.',
        mentionInStatement: 'velocidad de la luz'
      }
    ],
    simulation: {
      type: 'diamond-light-speed',
      refractiveIndex: 2.42,
      cVacuum: 3.0e8,
      speedInMedium: 1.24e8,
    },
    strategy: {
      phenomenon: 'Propagación de la luz en un medio dieléctrico homogéneo e isótropo (diamante).',
      referenceSystem: 'Velocidad de propagación en el vacío $c = 3{,}00 \\cdot 10^8\\text{ m/s}$ tomada como referencia adimensional para $n = c/v$.',
      roadmap: 'Plantear la definición de índice de refracción absoluto $n = c/v$, despejar $v$ y reemplazar con $n = 2{,}42$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la velocidad de propagación en el medio cristalino',
        questionPrompt: 'Hallar la velocidad de la luz en el interior del diamante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Hipótesis y Definición de Índice de Refracción',
            explanation: 'El índice de refracción absoluto de un medio transparente se define (definición evaluada en la guía, complementaria a la ley de Snell de la página 2 del Resumen) como el cociente entre $c$ y la velocidad de fase $v$ en el medio:',
            formulaKatex: 'n = \\frac{c}{v}',
            didacticNotes: [
              'El índice $n$ es adimensional y siempre cumple $n \\ge 1$ en medios transparentes ordinarios.',
              'A mayor índice $n$, mayor frenado óptico de la onda.'
            ]
          },
          {
            stepNumber: 2,
            title: 'Despeje Analítico de la Velocidad de Propagación',
            explanation: 'Despejamos $v$ de la definición antes de reemplazar datos:',
            formulaKatex: 'v = \\frac{c}{n}',
            didacticNotes: [
              'En parciales de cátedra conviene dejar explícito el despeje simbólico previo al reemplazo.'
            ]
          },
          {
            stepNumber: 3,
            title: 'Invarianza de la Frecuencia y Compresión de Longitud de Onda',
            explanation: 'Al pasar del vacío al diamante, la frecuencia $f$ queda fijada por la fuente; lo que se acorta en el medio es la longitud de onda:',
            formulaKatex: '\\lambda_n = \\frac{\\lambda_0}{n} \\implies v = \\lambda_n \\cdot f = \\frac{\\lambda_0}{n} \\cdot f = \\frac{c}{n}',
            keyTakeaway: 'La frecuencia $f$ es invariante, mientras $\\lambda$ en el diamante cae a $1/2{,}42 = 41{,}3\\%$ de $\\lambda_0$.'
          },
          {
            stepNumber: 4,
            title: 'Sustitución Numérica y Unidades en el SI',
            explanation: 'Reemplazamos $c = 3{,}00 \\cdot 10^8\\text{ m/s}$ y $n = 2{,}42$:',
            formulaKatex: 'v = \\frac{c}{n}',
            substitutionKatex: 'v = \\frac{3{,}00 \\cdot 10^8\\text{ m/s}}{2{,}42} \\implies v \\approx 1{,}24 \\cdot 10^8\\text{ m/s}',
            resultKatex: 'v \\approx 1{,}24 \\cdot 10^8\\text{ m/s}'
          },
          {
            stepNumber: 5,
            title: 'Comprobación Cruzada contra la Guía Oficial UTN',
            explanation: 'El resultado coincide con la respuesta oficial de la Guía de Problemas de Óptica (UTN FRBA): "$7\\text{-}\\; v = 1{,}24 \\cdot 10^8\\text{ m/s}$".',
            formulaKatex: 'v = 1{,}24 \\cdot 10^8\\text{ m/s}',
            keyTakeaway: 'Validación exitosa conforme al resultado oficial.'
          }
        ]
      }
    ],
    glossary: [
      {
        symbol: 'n',
        name: 'Índice de refracción del diamante',
        value: '2.42',
        colorKey: 'optics',
        status: 'Constante física',
        description: 'Medida óptica de la reducción de velocidad de la luz en la red cristalina del carbono.'
      },
      {
        symbol: 'c',
        name: 'Velocidad de la luz en el vacío',
        value: '3.00 × 10⁸ m/s',
        colorKey: 'velocity',
        status: 'Constante física',
        description: 'Constante universal fundamental de propagación de ondas electromagnéticas.'
      },
      {
        symbol: 'v',
        name: 'Velocidad de la luz en el diamante',
        value: '1.24 × 10⁸ m/s',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
        description: 'Velocidad efectiva de avance de los frentes de onda en el interior del diamante.'
      }
    ],
    finalAnswer: {
      text: 'La velocidad de la luz en el interior del diamante es de aproximadamente 1,24 × 10⁸ m/s (coincidiendo con la respuesta oficial de la cátedra UTN: v = 1,24 . 10⁸ m/s), propagándose a un 41,3% de su velocidad en el vacío.',
      katex: 'v = 1{,}24 \\cdot 10^8\\text{ m/s}'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '70% Media',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Alejandro Gómez',
      role: 'Profesor Titular - Cátedra Física I UTN FRBA',
      text: 'En los exámenes parciales de UTN FRBA, recuerda siempre escribir la definición canónica $n = c/v$ antes de sustituir los números. No olvides colocar las unidades del SI ($10^8\\text{ m/s}$) para no perder décimas de calificación.'
    },
    referenceFormula: {
      formula: 'n = \\frac{c}{v} \\implies v = \\frac{c}{n}',
      title: 'Definición de Índice de Refracción Absoluto (evaluada en Guía, no recuadrada en Resumen)',
      canonPage: 'Definición de índice absoluto evaluada en Guía (no recuadrada en pág. 2 del Resumen)',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)'
    },
    examTraps: [
      {
        title: 'Multiplicar en lugar de dividir',
        mistakeType: 'Error de Fórmula',
        explanation: 'Calcular erróneamente $v = c \\cdot n = 7{,}26 \\cdot 10^8\\text{ m/s}$, obteniendo una velocidad superior a la de la luz en el vacío, lo cual es físicamente inadmisible y anula el ejercicio.'
      },
      {
        title: 'Creer que la frecuencia de la luz disminuye',
        mistakeType: 'Error Conceptual Crítico',
        explanation: 'Asumir que al propagarse más lento, la frecuencia de la onda luminosa disminuye. La frecuencia depende exclusivamente de la fuente emisora; la cantidad que se contrae es la longitud de onda $\\lambda = \\lambda_0 / n$.'
      }
    ],
    qaDiscussion: [
      {
        id: 'q-optica-07-1',
        author: 'Nicolás Ferrero',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: '¿Por qué en el enunciado no nos dieron el índice de refracción del diamante n = 2,42? ¿Tenemos que saberlo de memoria?',
        votes: 18,
        answers: [
          {
            author: 'Dra. Viviana Sánchez',
            role: 'JTP Física I UTN FRBA',
            isTeacher: true,
            text: 'En los exámenes presenciales de la UTN suele figurar en la tabla de constantes al pie del enunciado, o bien se toma el valor estándar 2,42 del Resumen Oficial de Cátedra. En coloquios orales es muy valorado recordar que el diamante tiene uno de los índices más altos de la naturaleza.',
            votes: 24
          }
        ]
      }
    ]
  },
  {
    id: 'optica-08',
    unitId: 'optica',
    number: 8,
    title: 'Reflexión Total Interna y Dispersión Cromática en Dióptra Vidrio-Aire',
    shortTitle: 'Reflexión total y dispersión',
    shortSummary: 'Vidrio con índices 1,51 (rojo) y 1,53 (violeta) hacia aire: hallar ángulos límite y analizar incidencia de luz blanca a 41°.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Reflexión Total Interna', 'Ley de Snell', 'Dispersión Cromática', 'Ángulo Crítico'],
    statement: `Los índices de refracción de cierto vidrio para la luz roja y violeta son respectivamente 1,51 y 1,53.
a) Halle los ángulos límites de reflexión total para el caso en que estos rayos incidan sobre la dióptra vidrio-aire.
b) ¿Qué pasa si un rayo de luz blanca incide sobre la dióptra con un ángulo de 41°?`,
    initialData: [
      {
        label: 'Índice de refracción del vidrio para luz roja',
        symbol: 'n_{\\text{rojo}}',
        value: '1.51',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Es el índice de refracción del vidrio para la componente roja del espectro visible (mayor longitud de onda y menor índice relativo).',
        mentionInStatement: '1,51'
      },
      {
        label: 'Índice de refracción del vidrio para luz violeta',
        symbol: 'n_{\\text{violeta}}',
        value: '1.53',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Es el índice de refracción para la componente violeta (menor longitud de onda, mayor dispersión y mayor índice).',
        mentionInStatement: '1,53'
      },
      {
        label: 'Índice de refracción del aire',
        symbol: 'n_{\\text{aire}}',
        value: '1.00',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Medio exterior hacia el cual intentan refractarse los rayos luminosos.',
        mentionInStatement: 'vidrio-aire'
      },
      {
        label: 'Ángulo de incidencia propuesto en b)',
        symbol: '\\theta_i',
        value: '41',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo de ataque del haz de luz blanca contra la interfaz, medido respecto de la recta normal.',
        mentionInStatement: 'ángulo de 41°'
      }
    ],
    simulation: {
      type: 'total-reflection-dispersion',
      nRed: 1.51,
      nViolet: 1.53,
      initialIncidentAngleDeg: 41.0
    },
    strategy: {
      phenomenon: 'Refracción con dispersión cromática y reflexión total interna en la interfaz vidrio-aire ($n_1 > n_2$).',
      referenceSystem: 'Ángulos medidos respecto de la recta normal a la dióptra; medio incidente vidrio ($n_1$) y medio emergente aire ($n_2 = 1$).',
      roadmap: 'Hallar el ángulo límite $\\theta_L = \\arcsin(1/n)$ para rojo y violeta; comparar el ángulo incidente $\\theta_i = 41^\\circ$ con cada $\\theta_L$.',
    },
    glossary: [
      {
        symbol: 'n_{\\text{rojo}}',
        name: 'Índice de refracción luz roja',
        value: '1.51',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Constante refractiva del vidrio para el extremo de longitud de onda larga del espectro.'
      },
      {
        symbol: 'n_{\\text{violeta}}',
        name: 'Índice de refracción luz violeta',
        value: '1.53',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Constante refractiva del vidrio para el extremo de longitud de onda corta del espectro.'
      },
      {
        symbol: '\\theta_{L,\\text{rojo}}',
        name: 'Ángulo límite para la luz roja',
        value: '41.47°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo crítico a partir del cual la luz roja experimenta reflexión total interna.'
      },
      {
        symbol: '\\theta_{L,\\text{violeta}}',
        name: 'Ángulo límite para la luz violeta',
        value: '40.81°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo crítico a partir del cual la luz violeta experimenta reflexión total interna.'
      },
      {
        symbol: '\\theta_i',
        name: 'Ángulo de incidencia',
        value: '41°',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Ángulo de prueba del haz de luz blanca incidente en el inciso b.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de los Ángulos Límites de Reflexión Total para Luz Roja y Violeta',
        questionPrompt: 'Halle los ángulos límites de reflexión total para el caso en que estos rayos incidan sobre la dióptra vidrio-aire.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fundamento Físico del Ángulo Crítico o Límite',
            explanation: 'La reflexión total ocurre al pasar de un medio más refringente ($n_1$) a otro menos refringente ($n_2 < n_1$). El ángulo límite $\\theta_L$ corresponde al rayo refractado rasante ($\\theta_2 = 90^\\circ$):',
            formulaKatex: 'n_1 \\cdot \\sin(\\theta_L) = n_2 \\cdot \\sin(90^\\circ) \\implies \\sin(\\theta_L) = \\frac{n_2}{n_1} = \\frac{1}{n_1}',
            didacticNotes: [
              'Si $\\theta_i > \\theta_L$, Snell no admite solución real y toda la energía incidente se refleja dentro del vidrio.',
              'Como $n_{\\text{violeta}} > n_{\\text{rojo}}$, el violeta tiene menor ángulo límite.'
            ],
            keyTakeaway: 'El seno del ángulo límite es inversamente proporcional al índice de refracción.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo del Ángulo Límite para el Rayo Rojo',
            explanation: 'Reemplazamos $n_{\\text{rojo}} = 1{,}51$ y $n_{\\text{aire}} = 1{,}00$:',
            formulaKatex: '\\sin(\\theta_{L,\\text{rojo}}) = \\frac{1}{n_{\\text{rojo}}}',
            substitutionKatex: '\\sin(\\theta_{L,\\text{rojo}}) = \\frac{1{,}00}{1{,}51} \\approx 0{,}66225 \\implies \\theta_{L,\\text{rojo}} = \\arcsin(0{,}66225) \\approx \\textcolor{#f87171}{\\mathbf{41{,}47^\\circ}}',
            resultKatex: '\\theta_{L,\\text{rojo}} = 41{,}47^\\circ',
            didacticNotes: [
              'Equivale a $41^\\circ 28\'$.',
              'Coincide con la respuesta oficial de la guía: $i_{L,\\text{rojo}} = 41{,}47^\\circ$.'
            ],
            keyTakeaway: 'El rayo rojo se refleja totalmente para incidencias mayores a $41{,}47^\\circ$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Ángulo Límite para el Rayo Violeta',
            explanation: 'Reemplazamos $n_{\\text{violeta}} = 1{,}53$ y $n_{\\text{aire}} = 1{,}00$:',
            formulaKatex: '\\sin(\\theta_{L,\\text{violeta}}) = \\frac{1}{n_{\\text{violeta}}}',
            substitutionKatex: '\\sin(\\theta_{L,\\text{violeta}}) = \\frac{1{,}00}{1{,}53} \\approx 0{,}65359 \\implies \\theta_{L,\\text{violeta}} = \\arcsin(0{,}65359) \\approx \\textcolor{#c084fc}{\\mathbf{40{,}81^\\circ}}',
            resultKatex: '\\theta_{L,\\text{violeta}} = 40{,}81^\\circ',
            didacticNotes: [
              'Equivale a $40^\\circ 49\'$.',
              'Coincide con la respuesta oficial de la guía: $i_{L,\\text{violeta}} = 40{,}81^\\circ$.'
            ],
            keyTakeaway: 'El violeta alcanza reflexión total antes que el rojo por su mayor índice.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Comportamiento de la Luz Blanca con Ángulo de Incidencia de 41°',
        questionPrompt: '¿Qué pasa si un rayo de luz blanca incide sobre la dióptra con un ángulo de 41°?',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación del Ángulo de Incidencia con los Ángulos Límites',
            explanation: 'La luz blanca superpone longitudes de onda desde el rojo hasta el violeta. Comparamos $\\theta_i = 41^\\circ$ con ambos ángulos críticos:',
            formulaKatex: '\\theta_{L,\\text{violeta}} = 40{,}81^\\circ < \\theta_i = 41^\\circ < \\theta_{L,\\text{rojo}} = 41{,}47^\\circ',
            didacticNotes: [
              'Como $41^\\circ$ cae entre ambos ángulos críticos, rojo y violeta se comportan distinto al llegar a la interfaz.'
            ],
            keyTakeaway: 'El ángulo de $41^\\circ$ supera el límite del violeta pero no alcanza el del rojo.'
          },
          {
            stepNumber: 2,
            title: 'Reflexión Total de las Componentes Azules y Violetas',
            explanation: 'Para el violeta, $\\theta_i = 41^\\circ > 40{,}81^\\circ$: no hay rayo transmitido y sufre REFLEXIÓN TOTAL INTERNA:',
            formulaKatex: '\\theta_i > \\theta_{L,\\text{violeta}} \\implies \\text{Reflexión Total Interna (TIR)}',
            substitutionKatex: '\\theta_r = \\theta_i = \\textcolor{#c084fc}{\\mathbf{41^\\circ}} \\quad [\\text{hacia el interior del vidrio}]',
            resultKatex: '\\text{Violeta: Reflexión total a } 41^\\circ',
            didacticNotes: [
              'No emerge luz violeta al aire: toda longitud de onda con $n > 1/\\sin(41^\\circ) \\approx 1{,}524$ queda reflejada dentro del vidrio.'
            ],
            keyTakeaway: 'El violeta no puede salir al aire y se refleja $100\\%$ dentro del vidrio.'
          },
          {
            stepNumber: 3,
            title: 'Refracción al Aire de las Componentes Rojas y Dispersión Espectral',
            explanation: 'Para el rojo, $\\theta_i = 41^\\circ < 41{,}47^\\circ$, así que sí emerge al aire cumpliendo la Ley de Snell:',
            formulaKatex: 'n_{\\text{rojo}} \\cdot \\sin(\\theta_i) = n_{\\text{aire}} \\cdot \\sin(\\theta_{r,\\text{rojo}})',
            substitutionKatex: '\\sin(\\theta_{r,\\text{rojo}}) = 1{,}51 \\cdot \\sin(41^\\circ) \\approx 0{,}99065 \\implies \\theta_{r,\\text{rojo}} = \\arcsin(0{,}99065) \\approx \\textcolor{#f87171}{\\mathbf{82{,}16^\\circ}}',
            resultKatex: '\\theta_{r,\\text{rojo}} \\approx 82{,}16^\\circ',
            didacticNotes: [
              'El rayo rojo emerge casi rasante a la cara del vidrio ($82{,}16^\\circ$ respecto de la normal).',
              'La luz blanca se separa por dispersión: el violeta/azul se refleja totalmente hacia adentro y el rojo/naranja sale al aire.'
            ],
            keyTakeaway: 'El violeta se refleja totalmente y el rojo emerge refractado al aire a $82{,}16^\\circ$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) Los ángulos límites de reflexión total son θL,rojo = 41,47° (41° 28\') y θL,violeta = 40,81° (40° 49\').\nb) Al incidir luz blanca a 41°, se produce una separación cromática: las componentes violetas y azules (con θL < 41°) sufren reflexión total interna y rebotan dentro del vidrio; mientras que las componentes rojas y naranjas (con θL > 41°) logran refractarse y emergen al aire con un ángulo de 82,16° respecto de la normal.',
      katex: '\\theta_{L,\\text{rojo}} = 41{,}47^\\circ, \\; \\theta_{L,\\text{violeta}} = 40{,}81^\\circ; \\quad \\text{Violeta: TIR } (\\theta_r = 41^\\circ), \\; \\text{Rojo: Refracción } (\\theta_r \\approx 82{,}16^\\circ)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "95% Extrema (Frecuente en Parcial)",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Problema clásico de parcial. Para $i = 41^\\circ$, la componente violeta ($i_L = 40{,}81^\\circ$) sufre REFLEXIÓN TOTAL porque $i > i_L$. En cambio, la componente roja ($i_L = 41{,}47^\\circ$) cumple $i < i_L$, por lo que se REFRACTA hacia el aire.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Problema clásico de parcial. Para $i = 41^\\circ$, la componente violeta ($i_L = 40{,}81^\\circ$) sufre REFLEXIÓN TOTAL porque $i > i_L$. En cambio, la componente roja ($i_L = 41{,}47^\\circ$) cumple $i < i_L$, por lo que se REFRACTA hacia el aire.",
    },
    referenceFormula: {
      formula: "\\sin(i_L) = \\frac{n_2}{n_1} \\quad (n_1 > n_2)",
      title: "Ángulo Límite de Reflexión Total (derivado de la Ley de Snell)",
      canonPage: "Página 2 de 37 (Ley de Snell)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Invertir el cociente en la Ley de Snell para el ángulo límite",
        mistakeType: "Error Matemático",
        explanation: "Escribir $\\sin(i_L) = n_1/n_2 = 1{,}51/1{,}00 = 1{,}51 > 1$, provocando un error de dominio trigonométrico.",
      },
      {
        title: "Olvidar la separación cromática a 41°",
        mistakeType: "Error Conceptual de Parcial",
        explanation: "Decir que 'toda la luz se refleja' o 'toda se refracta', sin notar que $41^\\circ$ está justo entre los dos ángulos límites rojo y violeta.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-08-1",
        author: "Sofía Guidi",
        university: "UTN FRBA",
        timeAgo: "hace 2 días",
        question: "¿Qué color de rayo ve un observador colocado en el aire a 41°?",
        votes: 28,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "En el aire sólo emerge la luz roja (y colores cercanos al rojo con $i_L > 41^\\circ$). Los colores hacia el violeta quedan atrapados por reflexión total interna.",
            votes: 39,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-09',
    unitId: 'optica',
    number: 9,
    title: 'Refracción en Piscina: Foco Subacuático y Mancha Luminosa Superficial',
    shortTitle: 'Refracción y mancha en piscina',
    shortSummary: 'Un foco en el fondo de una piscina con agua de 2 m de profundidad irradia en toda dirección; hallar el diámetro luminoso.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Ángulo Límite', 'Reflexión Total Interna', 'Piscina', 'Ley de Snell'],
    statement: `En el fondo de una piscina de 2m de profundidad llena de agua, se encuentra un foco que irradia luz en todas direcciones. ¿Cuál es el diámetro de la mancha luminosa que se observa en la superficie?`,
    initialData: [
      {
        label: 'Profundidad de la piscina',
        symbol: 'h',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Es la profundidad del agua (h = 2 m), que mide la separación vertical entre el foco emisor en el fondo y la superficie libre del agua.',
        mentionInStatement: 'piscina de 2m de profundidad'
      },
      {
        label: 'Índice de refracción del agua',
        symbol: 'n_{\\text{agua}}',
        value: '1.333',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Índice de refracción del agua ($n \\approx 4/3 = 1{,}333$). Como $n_{\\text{agua}} > n_{\\text{aire}}$, los rayos que inciden con ángulos mayores al límite sufren reflexión total interna.',
        mentionInStatement: 'llena de agua'
      }
    ],
    simulation: {
      type: 'pool-light-cone',
      depthMeters: 2.0,
      refractiveIndexWater: 4 / 3,
    },
    strategy: {
      phenomenon: 'Reflexión total interna en la superficie plana agua-aire formando un cono de luz emergente.',
      referenceSystem: 'Normal vertical hacia arriba en la superficie del agua ($n_{\\text{agua}} = 4/3$, $n_{\\text{aire}} = 1$); profundidad $h = 2\\text{ m}$.',
      roadmap: 'Hallar el ángulo límite $\\theta_c$ con Snell ($\\theta_2 = 90^\\circ$); calcular el radio $R = h\\tan(\\theta_c)$ y duplicar para obtener $D = 2R$.',
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Profundidad de la piscina',
        value: '2 m',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Distancia vertical desde el foco en el fondo hasta la superficie del agua.'
      },
      {
        symbol: 'n',
        name: 'Índice de refracción del agua',
        value: '1.333 (4/3)',
        colorKey: 'optics',
        status: 'Constante física',
        description: 'Constante óptica del medio en el cual está sumergido el foco emisor.'
      },
      {
        symbol: '\\theta_c',
        name: 'Ángulo límite de reflexión total',
        value: '48.6°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo máximo con la normal con el que un rayo logra refractarse al aire.'
      },
      {
        symbol: 'R',
        name: 'Radio de la mancha luminosa',
        value: '2.268 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Radio del círculo de luz en la superficie: R = h · tan(θc).'
      },
      {
        symbol: 'D',
        name: 'Diámetro de la mancha luminosa',
        value: '4.536 m',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Diámetro total de la mancha circular observada desde arriba: D = 2 · R.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo del Ángulo Límite y Diámetro de la Mancha Circular',
        questionPrompt: '¿Cuál es el diámetro de la mancha luminosa que se observa en la superficie?',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Reflexión Total Interna y Ángulo Límite',
            explanation: 'La luz pasa del agua ($n_1 = 1{,}333$) al aire ($n_2 = 1$). El ángulo límite $\\theta_c$ corresponde al rayo refractado rasante ($\\theta_2 = 90^\\circ$):',
            formulaKatex: 'n_{\\text{agua}} \\cdot \\sin(\\theta_c) = n_{\\text{aire}} \\cdot \\sin(90^\\circ) \\implies \\sin(\\theta_c) = \\frac{1}{n_{\\text{agua}}}',
            substitutionKatex: '\\sin(\\theta_c) = \\frac{1}{1{,}333} = 0{,}75 \\implies \\theta_c = \\arcsin(0{,}75) \\approx \\mathbf{\\textcolor{#c084fc}{48{,}59^\\circ}}',
            resultKatex: '\\theta_c = 48{,}59^\\circ',
            didacticNotes: [
              'Todo rayo con incidencia $\\le 48{,}59^\\circ$ logra refractarse al aire.',
              'Los rayos con ángulo mayor se reflejan totalmente hacia el fondo.'
            ],
            keyTakeaway: 'El cono de luz emergente abre con semiángulo $\\theta_c = 48{,}59^\\circ$.'
          },
          {
            stepNumber: 2,
            title: 'Geometría del Cono y Radio de la Mancha (R)',
            explanation: 'En el triángulo rectángulo formado por la profundidad $h$ y el radio $R$ en la superficie:',
            formulaKatex: 'R = h \\cdot \\tan(\\theta_c)',
            substitutionKatex: 'R = (\\textcolor{#38bdf8}{2\\text{ m}}) \\cdot \\tan(\\textcolor{#c084fc}{48{,}59^\\circ}) = 2 \\cdot 1{,}1339 \\implies \\mathbf{\\textcolor{#34d399}{R = 2{,}268\\text{ m}}}',
            resultKatex: 'R = 2{,}268\\text{ m}',
            didacticNotes: [
              'Sin pasar por el ángulo: $R = \\frac{h}{\\sqrt{n^2 - 1}} = \\frac{2\\text{ m}}{\\sqrt{16/9 - 1}} = 2{,}268\\text{ m}$.'
            ],
            keyTakeaway: 'El radio del círculo iluminado en la superficie es $2{,}268\\text{ m}$.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Diámetro Total (D)',
            explanation: 'Multiplicamos el radio por 2 para hallar el diámetro de la mancha:',
            formulaKatex: 'D = 2 \\cdot R',
            substitutionKatex: 'D = 2 \\cdot (\\textcolor{#34d399}{2{,}268\\text{ m}}) \\implies \\mathbf{\\textcolor{#34d399}{D = 4{,}536\\text{ m}}}',
            resultKatex: 'D = 4{,}536\\text{ m}',
            didacticNotes: [
              'Errata de la guía: la respuesta impresa dice $D = 4{,}356\\text{ m}$, pero con $n = 4/3$ resulta $4{,}536\\text{ m}$ (transposición de dígitos $53 \\to 35$).'
            ],
            keyTakeaway: 'El diámetro de la mancha luminosa es $D = 4{,}536\\text{ m}$ (la guía informa $4{,}356\\text{ m}$ por errata).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'El diámetro de la mancha luminosa circular que se observa en la superficie del agua es D = 4,536 m (radio R = 2,268 m, determinado por el cono de luz en ángulo límite de reflexión total θc = 48,6° a 2 m de profundidad). Nota: la respuesta impresa en la guía (4,356 m) es una errata por transposición de dígitos.',
      katex: 'D = 4,536\\text{ m} \\quad (R = 2,268\\text{ m}, \\; \\theta_c = 48,59^\\circ)'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Cuidado con la trampa más común de la guía! El problema pide el DIÁMETRO de la mancha luminosa circular en la superficie. Primero calculás el radio con $r = h \\tan(i_L)$ y luego lo multiplicás obligatoriamente por 2 ($D = 2r = 4{,}536\\text{ m}$).",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Cuidado con la trampa más común de la guía! El problema pide el DIÁMETRO de la mancha luminosa circular en la superficie. Primero calculás el radio con $r = h \\tan(i_L)$ y luego lo multiplicás obligatoriamente por 2 ($D = 2r = 4{,}536\\text{ m}$).",
    },
    referenceFormula: {
      formula: "\\sin(i_L) = \\frac{1}{n}, \\quad r = h \\cdot \\tan(i_L), \\quad D = 2r",
      title: "Cono de Iluminación y Mancha Luminosa (ángulo límite derivado de Snell)",
      canonPage: "Página 2 de 37 (Ley de Snell)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Informar el radio en lugar del diámetro",
        mistakeType: "Pérdida del 50% de Puntaje",
        explanation: "Calcular correctamente $r = 2{,}268\\text{ m}$ pero olvidar duplicarlo, perdiendo la mitad del puntaje.",
      },
      {
        title: "Usar seno en vez de tangente en la geometría",
        mistakeType: "Error Trigonométrico",
        explanation: "Plantear $r = h \\sin(i_L)$ en vez de $r = h \\tan(i_L)$, confundiendo cateto opuesto sobre hipotenusa con cateto opuesto sobre adyacente.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-09-1",
        author: "Esteban Carrizo",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿Qué índice de refracción se asume para el agua si no está en el texto?",
        votes: 17,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "Para el agua siempre se adopta el valor oficial de cátedra UTN: n = 4/3 ≈ 1,333.",
            votes: 25,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-10',
    unitId: 'optica',
    number: 10,
    title: 'Moneda en Fondo de Vaso con Agua y Espejo Plano Superior',
    shortTitle: 'Moneda en agua y espejo plano',
    shortSummary: 'Un espejo plano está a altura h sobre una moneda en un vaso vacío y luego con agua de altura p; hallar la distancia a su imagen.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Óptica)',
    difficulty: 'Avanzado',
    tags: ['Espejo Plano', 'Dióptra Plana', 'Profundidad Aparente', 'Ley de Snell Paraxial'],
    statement: `Un espejo plano E se encuentra dispuesto horizontalmente a una altura $h$ por encima del fondo de un vaso vacío.
a) ¿Dónde se encuentra la imagen dada por el espejo de una delgada moneda colocada en el fondo del vaso?
b) Al llenar el vaso con agua, ¿se desplaza la imagen de la moneda? Deducir una expresión general de la distancia entre la moneda y su imagen, en función de $h$, $n$ (índice de refracción absoluto del agua) y $p$ (altura que alcanza el líquido en el vaso).`,
    initialData: [
      {
        label: 'Altura del espejo sobre el fondo del vaso',
        symbol: 'h',
        value: 'h',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Distancia geométrica vertical fija entre el fondo del vaso (donde reposa la moneda) y el plano reflectante del espejo.',
        mentionInStatement: 'altura h por encima del fondo'
      },
      {
        label: 'Índice de refracción del agua',
        symbol: 'n',
        value: 'n',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Índice de refracción absoluto del líquido (para el agua n ≈ 1,33 > 1).',
        mentionInStatement: 'índice de refracción absoluto del agua'
      },
      {
        label: 'Altura del agua en el vaso',
        symbol: 'p',
        value: 'p',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Espesor de la columna líquida vertida en el vaso (cumple 0 ≤ p ≤ h).',
        mentionInStatement: 'altura que alcanza el líquido en el vaso'
      }
    ],
    simulation: {
      type: 'submerged-coin-mirror',
      mirrorHeightH: 20,
      waterLevelP: 12,
      waterRefractiveIndex: 1.333
    },
    strategy: {
      phenomenon: 'Reflexión en espejo plano horizontal combinada con refracción en dióptra plana agua-aire (profundidad aparente).',
      referenceSystem: 'Eje vertical medido desde el fondo del vaso hacia el espejo ubicado a altura $h$; capa de agua de espesor $p$ e índice $n$.',
      roadmap: 'Sin agua, usar simetría del espejo plano ($D = 2h$); con agua, elevar el objeto a $p\' = p/n$ y sumar distancia espejo-imagen al fondo.',
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura del espejo',
        value: 'h',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Distancia fija desde la moneda en el fondo hasta el espejo plano.'
      },
      {
        symbol: 'p',
        name: 'Altura de la columna de agua',
        value: 'p',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Profundidad real de líquido vertido en el vaso.'
      },
      {
        symbol: 'n',
        name: 'Índice de refracción del líquido',
        value: 'n > 1',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Constante refractiva del líquido vertido respecto del aire.'
      },
      {
        symbol: "p'",
        name: 'Profundidad aparente',
        value: 'p / n',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Profundidad a la que parece encontrarse la moneda sumergida debido a la refracción en la superficie agua-aire.'
      },
      {
        symbol: 'D',
        name: 'Distancia moneda - imagen',
        value: '2h - p(n-1)/n',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia total entre la moneda física en el fondo y la imagen virtual final producida por el espejo.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Posición de la Imagen en Vaso Vacío (Sin Agua, p = 0)',
        questionPrompt: '¿Dónde se encuentra la imagen dada por el espejo de una delgada moneda colocada en el fondo del vaso?',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedad Simétrica del Espejo Plano',
            explanation: 'En el vaso vacío, todo el trayecto entre la moneda y el espejo es aire homogéneo ($n = 1$). Por las leyes de la reflexión en espejos planos, un objeto puntual situado a una distancia $s$ frente a la superficie reflectora produce una imagen virtual simétrica detrás del espejo a la misma distancia:',
            formulaKatex: 's\' = s = h',
            didacticNotes: [
              'La imagen virtual se forma exactamente a una altura $h$ por encima del espejo (detrás de la cara reflectante).',
              'La distancia entre el objeto real (la moneda) y su imagen reflejada es la suma de ambas distancias.'
            ],
            keyTakeaway: 'En espejo plano, la distancia objeto-espejo es exactamente igual a la distancia imagen-espejo.'
          },
          {
            stepNumber: 2,
            title: 'Distancia Total entre la Moneda y su Imagen',
            explanation: 'Sumamos la distancia desde la moneda hasta el espejo y desde el espejo hasta la imagen virtual:',
            formulaKatex: 'D = s + s\' = h + h = 2h',
            substitutionKatex: 'D = \\mathbf{\\textcolor{#34d399}{2h}}',
            resultKatex: 'D = 2h',
            didacticNotes: [
              'Coincide con la respuesta oficial de la cátedra de Física UTN: a) 2h.',
              'La imagen está ubicada a una distancia $h$ por encima del espejo, es decir, a $2h$ del fondo del vaso.'
            ],
            keyTakeaway: 'Con el vaso vacío, la distancia entre la moneda y su imagen es exactamente 2h.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Deducción de la Expresión General con Agua (p > 0) y Desplazamiento',
        questionPrompt: 'Al llenar el vaso con agua, ¿se desplaza la imagen de la moneda? Deducir una expresión general de la distancia entre la moneda y su imagen, en función de h, n y p.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refracción en la Dióptra Plana Agua-Aire: Profundidad Aparente',
            explanation: 'Al llenar el vaso hasta una altura $p$, la luz que emana de la moneda atraviesa primero la capa de agua de espesor $p$ con índice $n$ y luego se refracta al aire ($n_{\\text{aire}} = 1$). Para rayos paraxiales (ángulos de observación casi perpendiculares), la relación de Snell $\\tan(\\theta_1) \\approx \\sin(\\theta_1)$ establece la fórmula de la profundidad aparente $p\'$:',
            formulaKatex: 'p\' = \\frac{p}{n}',
            didacticNotes: [
              'Dado que $n > 1$ (para el agua $n \\approx 1{,}333$), la profundidad aparente $p\' < p$.',
              'Esto significa que la moneda parece estar más cerca de la superficie del agua que en la realidad.'
            ],
            keyTakeaway: 'Debido a la refracción, el fondo sumergido parece elevarse a una profundidad aparente p\' = p / n.'
          },
          {
            stepNumber: 2,
            title: 'Elevación Aparente de la Moneda (Δy)',
            explanation: 'La distancia que se eleva aparentemente la moneda respecto de su posición física en el fondo es:',
            formulaKatex: '\\Delta y = p - p\' = p - \\frac{p}{n} = p \\cdot \\left(1 - \\frac{1}{n}\\right) = p \\cdot \\frac{n - 1}{n}',
            didacticNotes: [
              'Como $n > 1$, la diferencia $n - 1 > 0$, por lo que $\\Delta y > 0$ siempre representa un ascenso efectivo hacia el espejo.'
            ],
            keyTakeaway: 'La moneda aparente asciende una cantidad Δy = p(n - 1)/n.'
          },
          {
            stepNumber: 3,
            title: 'Distancia Aparente desde el Objeto hasta el Espejo (d)',
            explanation: 'El espejo "ve" el objeto luminoso proveniente de la moneda no en su posición real, sino en su posición aparente. La distancia desde la moneda aparente hasta el espejo es la columna de aire $(h - p)$ más la profundidad aparente $p\'$:',
            formulaKatex: 'd = (h - p) + p\' = h - p + \\frac{p}{n} = h - p \\cdot \\frac{n - 1}{n}',
            didacticNotes: [
              'También se puede razonar directamente restando la elevación a la altura total: $d = h - \\Delta y = h - p\\frac{n-1}{n}$.'
            ],
            keyTakeaway: 'La distancia del objeto aparente al espejo es d = h - p(n - 1)/n.'
          },
          {
            stepNumber: 4,
            title: 'Deducción de la Distancia Moneda Real - Imagen Final (D)',
            explanation: 'El espejo plano forma la imagen a una distancia $d$ por encima de él ($s\' = d$). La distancia total $D$ entre la MONEDA REAL (que está físicamente en el fondo, a distancia $h$ por debajo del espejo) y la IMAGEN REFLEJADA (que está a distancia $d$ por encima del espejo) es la suma de ambas:',
            formulaKatex: 'D = h + d = h + \\left(h - p \\cdot \\frac{n - 1}{n}\\right)',
            substitutionKatex: 'D = \\mathbf{\\textcolor{#34d399}{2h - p \\cdot \\frac{n - 1}{n}}}',
            resultKatex: 'D = 2h - p \\cdot \\frac{n - 1}{n}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la guía de la UTN: b) 2h - p(n - 1)/n.',
              'Si el vaso estuviese vacío ($p = 0$), la fórmula se reduce naturalmente al inciso a: $D = 2h$.'
            ],
            keyTakeaway: 'La distancia entre la moneda y su imagen es D = 2h - p·(n - 1)/n.'
          },
          {
            stepNumber: 5,
            title: 'Conclusión: Desplazamiento Efectivo de la Imagen',
            explanation: 'Al agregar agua, la distancia $D$ entre la moneda y su imagen disminuye en una cantidad exactamente igual a:',
            formulaKatex: '\\Delta D = D_{\\text{vacío}} - D = 2h - \\left(2h - p \\cdot \\frac{n - 1}{n}\\right) = p \\cdot \\frac{n - 1}{n}',
            didacticNotes: [
              '¿Se desplaza la imagen de la moneda? SÍ, la imagen se desplaza hacia abajo (se acerca a la moneda real) una distancia igual a $p\\frac{n-1}{n}$.',
              'Al ser $n > 1$ y $p > 0$, el desplazamiento siempre achica la distancia total objeto-imagen.'
            ],
            keyTakeaway: 'La imagen se desplaza hacia abajo acercándose a la moneda en una magnitud p(n - 1)/n.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) En vaso vacío la imagen se encuentra a una altura h por encima del espejo, por lo que la distancia entre la moneda y su imagen es D = 2h.\nb) Al llenar el vaso con agua, SÍ se desplaza la imagen: se traslada hacia abajo (acercándose a la moneda real). La expresión general de la distancia entre la moneda y su imagen es D = 2h - p·(n - 1)/n.',
      katex: 'D = 2h - p \\cdot \\frac{n - 1}{n} \\quad (\\text{la imagen se acerca } \\Delta D = p\\frac{n - 1}{n})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "La columna de agua de altura p actúa como una lámina de caras paralelas que produce un acercamiento aparente Δy = p(1 - 1/n). Al deducir la distancia a la imagen del espejo, combínalo con la simetría especular para llegar a 2h - p(n-1)/n.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "La columna de agua de altura p actúa como una lámina de caras paralelas que produce un acercamiento aparente Δy = p(1 - 1/n). Al deducir la distancia a la imagen del espejo, combínalo con la simetría especular para llegar a 2h - p(n-1)/n.",
    },
    referenceFormula: {
      formula: "n_1 \\sin(i) = n_2 \\sin(j) \\implies p' = \\frac{p}{n} \\implies \\Delta y = p \\left(1 - \\frac{1}{n}\\right)",
      title: "Profundidad Aparente (Snell paraxial) y Espejo Plano",
      canonPage: "Página 2 de 37 (Ley de Snell)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Sumar en vez de restar el desplazamiento aparente",
        mistakeType: "Error de Signo",
        explanation: "Creer que el agua aleja el fondo cuando la refracción hace que los rayos diverjan más rápido, aproximando la imagen al observador.",
      },
      {
        title: "Omitir el factor 2 de la reflexión",
        mistakeType: "Error de Planteo",
        explanation: "Olvidar que en un espejo plano la distancia entre el objeto y su imagen es el doble de la distancia que separa al objeto del espejo.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-10-1",
        author: "Guillermo Fabbri",
        university: "UTN FRBA",
        timeAgo: "hace 5 días",
        question: "¿Qué pasa si el vaso se llena por completo hasta el espejo (p = h)?",
        votes: 21,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "Sustituyendo p = h en la fórmula de cátedra: 2h - h(n-1)/n = h(1 + 1/n) = h(n+1)/n, lo cual concuerda con la marcha directa de rayos.",
            votes: 30,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-11',
    unitId: 'optica',
    number: 11,
    title: 'Refracción y Desviación Angular en Prisma Óptico',
    shortTitle: 'Refracción en prisma óptico',
    shortSummary: 'Un rayo ingresa por la cara izquierda de un prisma de vidrio con n = 1,5 y emerge al aire; calcular los ángulos α, β y δ.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Óptica)',
    difficulty: 'Típico de Parcial',
    tags: ['Prisma Óptico', 'Ley de Snell', 'Desviación Angular', 'Típico de Parcial', 'Geometría Euclídea'],
    statement: `Un rayo luminoso entra por la cara izquierda del prisma de la figura cuyo índice de refracción es $n = 1{,}5$ y emerge al aire como se muestra. Calcular $\\alpha$, $\\beta$ y $\\delta$.`,
    initialData: [
      {
        label: 'Ángulo recto del prisma',
        symbol: '\\gamma_1',
        value: '90',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo recto del prisma rectángulo, entre la cara vertical de entrada y la base (dato de la figura).',
        mentionInStatement: 'del prisma de la figura'
      },
      {
        label: 'Ángulo en la base del prisma',
        symbol: '\\gamma_2',
        value: '65',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo entre la base y la cara inclinada de salida (dato de la figura). Junto con el ángulo recto permite hallar $\\alpha$, el ángulo del vértice superior, porque los tres ángulos interiores suman $180^\\circ$.',
        mentionInStatement: 'del prisma de la figura'
      },
      {
        label: 'Índice de refracción del prisma',
        symbol: 'n',
        value: '1.5',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Índice de refracción absoluto del vidrio del prisma respecto al aire circundante (n = 1,5).',
        mentionInStatement: 'cuyo índice de refracción es n = 1,5'
      },
      {
        label: 'Índice del medio exterior (aire)',
        symbol: 'n_{\\text{aire}}',
        value: '1.0',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Índice de refracción del aire exterior donde emerge el rayo luminoso.',
        mentionInStatement: 'emerge al aire'
      }
    ],
    simulation: {
      type: 'prism-refraction',
      prismAngleDeg: 25,
      refractiveIndex: 1.5,
      incidentAngleDeg: 0,
      emergentAngleDeg: 39.34,
      deviationAngleDeg: 14.34,
    },
    strategy: {
      phenomenon: 'Refracción sucesiva en un prisma óptico rectángulo ($n = 1{,}5$) con entrada normal en la primera cara.',
      referenceSystem: 'Ángulos medidos respecto de la normal local en cada cara del prisma; aire exterior ($n_{\\text{aire}} = 1{,}0$).',
      roadmap: 'Usar $i_1 = 0^\\circ$ en la entrada; deducir $\\alpha = 25^\\circ$ por suma de ángulos del triángulo; aplicar Snell en la cara inclinada para $\\beta$ y obtener $\\delta = \\beta - \\alpha$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Incidencia normal en la primera cara y ángulo de incidencia interno',
        questionPrompt: 'Determinar el ángulo de incidencia interno sobre la segunda cara del prisma.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Hipótesis: Incidencia Normal en la Cara 1',
            explanation: 'El rayo entra perpendicular a la cara vertical izquierda ($i_1 = 0^\\circ$), así que no se desvía:',
            formulaKatex: 'i_1 = 0^\\circ \\implies \\sin(r_1) = \\frac{n_{\\text{aire}}}{n} \\sin(0^\\circ) = 0 \\implies r_1 = 0^\\circ',
            didacticNotes: [
              'Al incidir normal a la superficie, avanza horizontalmente dentro del prisma hasta la segunda cara.'
            ]
          },
          {
            stepNumber: 2,
            title: 'Deducción Geométrica del Ángulo de Incidencia en la Cara Inclinada',
            explanation: 'Con los ángulos $90^\\circ$ y $65^\\circ$ del prisma hallamos $\\alpha$. Por lados respectivamente perpendiculares, el ángulo entre el rayo horizontal y la normal a la cara inclinada vale $\\alpha$:',
            formulaKatex: '\\alpha = 180^\\circ - 90^\\circ - 65^\\circ = 25^\\circ \\implies \\theta_{i2} = \\alpha = 25^\\circ',
            keyTakeaway: 'El ángulo de incidencia interno sobre la segunda cara vale $\\alpha = 25^\\circ$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo del ángulo de emergencia beta mediante la Ley de Snell',
        questionPrompt: 'Calcular el ángulo de emergencia beta al salir al aire.',
        steps: [
          {
            stepNumber: 3,
            title: 'Aplicación Canónica de la Ley de Snell en la Segunda Cara',
            explanation: 'Aplicamos Snell en la salida vidrio-aire para hallar $\\sin(\\beta)$:',
            formulaKatex: 'n \\cdot \\sin(\\alpha) = n_{\\text{aire}} \\cdot \\sin(\\beta)',
            substitutionKatex: '1{,}5 \\cdot \\sin(25^\\circ) = 1{,}0 \\cdot \\sin(\\beta) \\implies \\sin(\\beta) = 0{,}633927',
            didacticNotes: [
              'Con $\\sin(25^\\circ) = 0{,}422618$, resulta $\\sin(\\beta) = 1{,}5 \\cdot 0{,}422618 = 0{,}633927$.'
            ]
          },
          {
            stepNumber: 4,
            title: 'Cálculo en Grados y Minutos Sexagesimales',
            explanation: 'Despejamos $\\beta$ con arco seno y pasamos la fracción decimal a minutos:',
            formulaKatex: '\\beta = \\arcsin(\\sin\\beta)',
            substitutionKatex: '\\beta = \\arcsin(0{,}633927) = 39{,}3405^\\circ \\implies \\beta = 39^\\circ + (0{,}3405 \\times 60)^\\prime = 39^\\circ 20{,}43^\\prime',
            resultKatex: '\\beta \\approx 39^\\circ 20^\\prime',
            keyTakeaway: 'Coincide con la respuesta oficial: $\\beta = 39^\\circ 20\'$.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Deducción y cálculo de la desviación angular total delta',
        questionPrompt: 'Calcular la desviación angular total delta sufrida por el rayo luminoso.',
        steps: [
          {
            stepNumber: 5,
            title: 'Deducción Geométrica del Ángulo de Desviación Delta',
            explanation: 'La desviación angular $\\delta$ es el ángulo comprendido entre la dirección original del rayo incidente (horizontal) y la dirección final del rayo refractado emergente. Dado que la normal está inclinada $\\alpha = 25^\\circ$ respecto a la horizontal y el rayo emerge a un ángulo $\\beta$ respecto a esa misma normal:',
            formulaKatex: '\\delta = \\beta - \\alpha',
            substitutionKatex: '\\delta = 39^\\circ 20^\\prime - 25^\\circ 00^\\prime',
            resultKatex: '\\delta = 14^\\circ 20^\\prime',
            keyTakeaway: 'El rayo luminoso se desvía 14° 20′ hacia la base del prisma respecto a su trayectoria horizontal original.'
          }
        ]
      }
    ],
    glossary: [
      {
        symbol: '\\alpha',
        name: 'Ángulo del prisma / incidencia interna',
        value: '25°',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo del vértice superior del prisma (alpha = 180° − 90° − 65°); coincide con el ángulo de incidencia interno sobre la segunda cara.'
      },
      {
        symbol: '\\beta',
        name: 'Ángulo de emergencia al aire',
        value: '39° 20′',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo formado por el rayo refractado con la normal a la cara inclinada en el medio aire.'
      },
      {
        symbol: '\\delta',
        name: 'Desviación angular total',
        value: '14° 20′',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Ángulo total de desvío del rayo emergente respecto a la dirección incidente original (delta = beta - alpha).'
      }
    ],
    finalAnswer: {
      text: 'Los ángulos canónicos del prisma son: ángulo de incidencia interno alpha = 25°, ángulo de emergencia en el aire beta = 39° 20′, y desviación angular total delta = 14° 20′ (coincidiendo 100% con la respuesta oficial de la cátedra UTN: alpha = 25°; beta = 39° 20′; delta = 14° 20′).',
      katex: '\\alpha = 25^\\circ, \\quad \\beta = 39^\\circ 20^\\prime, \\quad \\delta = 14^\\circ 20^\\prime'
    },
    cátedra: 'UTN FRBA - Cátedra Física I',
    catedra: 'UTN FRBA - Cátedra Física I',
    examFrequency: '92% Muy Alta',
    validatedBy: 'Cátedra de Física I — UTN FRBA',
    cátedraAdvice: {
      professor: 'Ing. Alejandro Gómez',
      role: 'Profesor Titular - Cátedra Física I UTN FRBA',
      text: '¡Atención en el parcial! Muchos alumnos miden el ángulo de refracción contra la cara del vidrio y no contra la NORMAL. Recuerda que la Ley de Snell $n_1 \\sin i = n_2 \\sin r$ se formula SIEMPRE respecto a la recta perpendicular (normal) a la superficie de contacto.'
    },
    referenceFormula: {
      formula: 'n_1 \\sin(i) = n_2 \\sin(j), \\quad \\delta = i_1 + i_2 - A',
      title: 'Ley de Snell (canon) y Desviación Angular en Prisma (derivada de Snell)',
      canonPage: 'Página 2 de 37 (Ley de Snell)',
      canonDoc: 'Resumen de Cátedra Física I UTN FRBA (V.4)'
    },
    examTraps: [
      {
        title: 'Medir ángulos respecto a la cara del prisma en vez de la normal',
        mistakeType: 'Error Conceptual Crítico',
        explanation: 'Tomar el ángulo complementario ($90^\\circ - 25^\\circ = 65^\\circ$) como si fuera el ángulo de incidencia en la Ley de Snell. Los profesores anulan el ejercicio completo si se aplica Snell contra la superficie física en vez de la recta normal.'
      },
      {
        title: 'Confusión entre minutos sexagesimales y decimales',
        mistakeType: 'Error de Notación Numérica',
        explanation: 'Escribir $39{,}34^\\circ$ como $39^\\circ 34^\\prime$. Recuerda que $0{,}34^\\circ \\times 60 = 20{,}4^\\prime$, por lo que la respuesta correcta exigida por la cátedra es $39^\\circ 20^\\prime$.'
      }
    ],
    qaDiscussion: [
      {
        id: 'q-optica-11-1',
        author: 'Martina Benítez',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Por qué en este caso delta = beta - alpha y no delta = i1 + i2 - A como en la fórmula general de prismas?',
        votes: 31,
        answers: [
          {
            author: 'Ing. Marcelo Rossi',
            role: 'Profesor Adjunto - Cátedra Física I UTN',
            isTeacher: true,
            text: '¡Excelente pregunta! Es exactamente la misma fórmula. En la fórmula general delta = i1 + i2 - A, aquí i1 = 0° (incidencia normal), i2 es beta, y el ángulo del prisma A es alpha. Por ende: delta = 0 + beta - alpha = beta - alpha.',
            votes: 42
          }
        ]
      }
    ]
  },
  {
    id: 'optica-12',
    unitId: 'optica',
    number: 12,
    title: 'Lente Delgada Convergente y Efecto Lupa (Aumento y Marcha de Rayos)',
    shortTitle: 'Lente convergente y lupa',
    shortSummary: 'Un objeto de 2 cm se ubica a 5 cm a la derecha de una lente delgada de 10 D; calcular el aumento, el tamaño y tipo de imagen.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Óptica)',
    difficulty: 'Básico',
    tags: ['Lentes Delgadas', 'Ecuación de Gauss', 'Aumento Lateral', 'Efecto Lupa', 'Potencia Óptica'],
    statement: `Un objeto de 2 cm de alto se coloca a 5 cm a la derecha de una lente delgada de P= 10 D. Calcule el aumento y el tamaño de la imagen y justifique sus características.`,
    initialData: [
      {
        label: 'Altura del objeto',
        symbol: 'y',
        value: '2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Dimensión física perpendicular al eje óptico del objeto luminoso.',
        mentionInStatement: '2 cm de alto'
      },
      {
        label: 'Distancia objeto a la lente',
        symbol: 'x',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Posición del objeto real respecto del plano principal de la lente (x = 5 cm < F, régimen de lupa).',
        mentionInStatement: '5 cm a la derecha'
      },
      {
        label: 'Potencia óptica de la lente',
        symbol: 'P',
        value: '+10',
        unit: 'D',
        colorKey: 'optics',
        whyThisData: 'Poder de convergencia de la lente medido en dioptrías (P > 0 indica lente convergente).',
        mentionInStatement: 'P= 10 D'
      }
    ],
    simulation: {
      type: 'thin-lens-magnifier',
      powerDiopters: 10,
      objectHeightCm: 2.0,
      objectDistCm: 5.0
    },
    strategy: {
      phenomenon: 'Refracción en lente delgada convergente actuando como lupa ($x < F$).',
      referenceSystem: 'Convención UTN: $F > 0$ convergente, $x > 0$ objeto real; imagen virtual del mismo lado ($x\' > 0$) y real del lado opuesto ($x\' < 0$).',
      roadmap: 'Obtener $F = 1/P$; despejar $x\'$ con Gauss ($1/x - 1/x\' = 1/F$); calcular $A = x\'/x$ y $y\' = A \\cdot y$ para caracterizar la imagen.',
    },
    glossary: [
      {
        symbol: 'P',
        name: 'Potencia de la lente',
        value: '+10 D',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Capacidad de convergencia de la lente delgada: P = 1 / F (con F en metros).'
      },
      {
        symbol: 'F',
        name: 'Distancia focal',
        value: '10 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia desde el centro óptico hasta los focos principales (a ambos lados de la lente).'
      },
      {
        symbol: 'x',
        name: 'Distancia objeto',
        value: '5 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Distancia medida sobre el eje óptico desde el objeto hasta la lente.'
      },
      {
        symbol: "x'",
        name: 'Distancia imagen',
        value: '+10 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición donde se intersectan las prolongaciones virtuales de los rayos refractados. En lentes, x\' > 0 indica imagen virtual (del mismo lado que el objeto): está a 10 cm de la lente.'
      },
      {
        symbol: 'A',
        name: 'Aumento lateral',
        value: '+2',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Cociente entre el tamaño de la imagen y del objeto: A = y\' / y = x\' / x. Positivo indica imagen derecha.'
      },
      {
        symbol: "y'",
        name: 'Tamaño de la imagen',
        value: '4 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura resultante de la imagen virtual producida por la lente.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de la Distancia Focal a partir de la Potencia Óptica',
        questionPrompt: 'Determine la distancia focal de la lente de P = 10 D.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición de Dioptría y Relación con la Distancia Focal',
            explanation: 'La potencia óptica $P$ de una lente delgada se define como la inversa de su distancia focal $F$ expresada en metros:',
            formulaKatex: 'P = \\frac{1}{F} \\implies F = \\frac{1}{P}',
            substitutionKatex: 'F = \\frac{1}{\\textcolor{#38bdf8}{10\\text{ D}}} = 0{,}10\\text{ m} = \\mathbf{\\textcolor{#34d399}{10\\text{ cm}}}',
            resultKatex: 'F = 10\\text{ cm}',
            didacticNotes: [
              'Como la potencia es positiva ($P = +10\\text{ D}$), la lente es estrictamente convergente.',
              'Los focos se ubican simétricamente a $10\\text{ cm}$ a ambos lados del centro óptico de la lente.'
            ],
            keyTakeaway: 'Una lente de 10 dioptrías tiene una distancia focal de F = 10 cm.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Posición Analítica de la Imagen por Ecuación de Gauss',
        questionPrompt: 'Calcule la posición donde se forma la imagen del objeto situado a 5 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de la Fórmula de las Lentes Delgadas',
            explanation: 'La fórmula de las lentes delgadas de la cátedra relaciona la distancia objeto $x$, la distancia imagen $x\'$ y la distancia focal $F$:',
            formulaKatex: '\\frac{1}{x} - \\frac{1}{x\'} = \\frac{1}{F} \\implies \\frac{1}{x\'} = \\frac{1}{x} - \\frac{1}{F}',
            substitutionKatex: '\\frac{1}{x\'} = \\frac{1}{\\textcolor{#38bdf8}{5\\text{ cm}}} - \\frac{1}{\\textcolor{#34d399}{10\\text{ cm}}} = \\frac{2 - 1}{10} = \\frac{1}{10\\text{ cm}} \\implies x\' = \\mathbf{\\textcolor{#f87171}{+10\\text{ cm}}}',
            resultKatex: 'x\' = +10\\text{ cm}',
            didacticNotes: [
              'En lentes, el signo positivo de $x\'$ indica de forma inequívoca que la imagen es VIRTUAL (las imágenes reales tienen $x\' < 0$).',
              'La imagen virtual se forma del mismo lado de la lente en el que se encuentra el objeto, a $10\\text{ cm}$ del centro óptico ($|x\'| = 10\\text{ cm}$).'
            ],
            keyTakeaway: 'x\' = +10 cm: la imagen es virtual y se ubica a 10 cm de la lente, del mismo lado que el objeto.'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Cálculo del Aumento Lateral y Tamaño de la Imagen',
        questionPrompt: 'Calcule el aumento y el tamaño de la imagen y justifique sus características.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fórmula del Aumento Lateral Transversal (A)',
            explanation: 'El aumento lateral $A$ para una lente delgada se define como la razón de las alturas o el cociente entre las distancias imagen y objeto:',
            formulaKatex: 'A = \\frac{y\'}{y} = \\frac{x\'}{x}',
            substitutionKatex: 'A = \\frac{\\textcolor{#f87171}{+10\\text{ cm}}}{\\textcolor{#38bdf8}{5\\text{ cm}}} = \\mathbf{\\textcolor{#34d399}{+2}}',
            resultKatex: 'A = 2',
            didacticNotes: [
              'El signo positivo ($A > 0$) significa que la imagen es DERECHA (conserva la misma orientación que el objeto).',
              'El módulo ($|A| = 2 > 1$) indica que la imagen es MAYOR (está amplificada al doble).'
            ],
            keyTakeaway: 'El aumento lateral es A = +2 (imagen derecha y el doble de grande).'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la Altura de la Imagen (y\')',
            explanation: 'Multiplicamos el aumento lateral por la altura original del objeto:',
            formulaKatex: 'y\' = A \\cdot y',
            substitutionKatex: 'y\' = (\\textcolor{#34d399}{+2}) \\cdot (\\textcolor{#38bdf8}{2\\text{ cm}}) = \\mathbf{\\textcolor{#34d399}{4\\text{ cm}}}',
            resultKatex: 'y\' = 4\\text{ cm}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial de la guía UTN: A = 2; y\' = 4 cm.',
              'Justificación física: Dado que el objeto se encuentra entre el foco y la lente ($x < F$), los rayos refractados divergen al atravesar la lente. Sus prolongaciones hacia atrás se intersectan formando una imagen VIRTUAL, DERECHA y MAYOR (principio operativo de una lupa).'
            ],
            keyTakeaway: 'El tamaño de la imagen es y\' = 4 cm (virtual, derecha y mayor).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'Aumento lateral A = 2; tamaño de la imagen y\' = 4 cm.\nJustificación de características: Al ubicarse el objeto a una distancia menor que la distancia focal (x = 5 cm < F = 10 cm), la lente convergente opera como LUPA, produciendo una imagen VIRTUAL (x\' = +10 cm; |x\'| = 10 cm), DERECHA (A > 0) y MAYOR (|A| = 2).',
      katex: 'A = 2, \\quad y\' = 4\\text{ cm} \\quad (\\text{Imagen virtual, derecha y mayor})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Recuerda siempre la definición canónica de dioptría! P = 1/F exige que la distancia focal F esté expresada en METROS. Si P = 10 D, entonces F = 0,10 m = 10 cm.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "¡Recuerda siempre la definición canónica de dioptría! P = 1/F exige que la distancia focal F esté expresada en METROS. Si P = 10 D, entonces F = 0,10 m = 10 cm.",
    },
    referenceFormula: {
      formula: "P = \\frac{1}{F}, \\quad \\frac{1}{x} - \\frac{1}{x'} = \\frac{1}{F}, \\quad A = \\frac{x'}{x} = \\frac{y'}{y}",
      title: "Fórmula de Gauss para Lentes Delgadas y Potencia Óptica",
      canonPage: "Página 2 y 5 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Usar centímetros directamente en la fórmula de potencia",
        mistakeType: "Error de Unidades",
        explanation: "Escribir F = 1/10 = 0,1 cm, lo que altera el resultado por dos órdenes de magnitud.",
      },
      {
        title: "Confundir la fórmula de lentes con la de espejos",
        mistakeType: "Error de Fórmula",
        explanation: "Usar el signo más de Descartes (1/x + 1/x') en vez del signo menos de Gauss de la cátedra UTN (1/x - 1/x' = 1/F).",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-12-1",
        author: "Rodrigo Paz",
        university: "UTN FRBA",
        timeAgo: "hace 4 días",
        question: "¿Por qué el aumento A = +2 da imagen derecha?",
        votes: 15,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "En lentes, A = y'/y = x'/x. Como A = +2 > 0, la altura y' = 2 × 2 = 4 cm tiene el mismo signo vertical que el objeto: imagen derecha.",
            votes: 20,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-13',
    unitId: 'optica',
    number: 13,
    title: 'Lente Divergente y Formación de Imagen Virtual de una Hormiga',
    shortTitle: 'Lente divergente e imagen',
    shortSummary: 'Hallar abscisa focal y potencia de una lente divergente que forma imagen virtual a 50 cm de una hormiga ubicada a 1 m.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 13 (Guía de Óptica)',
    difficulty: 'Intermedio',
    tags: ['Lentes Delgadas', 'Lente Divergente', 'Potencia Óptica', 'Imagen Virtual', 'Dioptrías', 'Trazado de Rayos'],
    statement: `¿Cuál debe ser la abscisa focal y la potencia de una lente divergente para que forme una imagen virtual a 50 cm de la lente de una hormiga que está a 1 m a la derecha de la misma? Localice gráficamente y describa la imagen.`,
    initialData: [
      {
        label: 'Posición del objeto (hormiga)',
        symbol: 'x',
        value: '1 m (100 cm)',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia a la que se ubica la hormiga (objeto real, x > 0) respecto del plano principal de la lente.',
        mentionInStatement: 'hormiga que está a 1 m a la derecha'
      },
      {
        label: 'Posición de la imagen virtual deseada',
        symbol: "x'",
        value: '+50 cm',
        unit: 'cm',
        colorKey: 'optics',
        whyThisData: 'Al ser una imagen virtual dada por una lente delgada, se localiza del mismo lado que el objeto. En la convención de la cátedra (1/x − 1/x\' = 1/F) las imágenes virtuales de lentes llevan x\' > 0, por lo que x\' = +50 cm (a 50 cm de la lente).',
        mentionInStatement: 'imagen virtual a 50 cm de la lente'
      }
    ],
    glossary: [
      {
        symbol: 'x',
        name: 'Distancia objeto',
        description: 'Distancia medida desde el centro óptico de la lente hasta la posición real de la hormiga.',
        value: '100 cm (1 m)',
        colorKey: 'distance',
        status: 'Dato inicial'
      },
      {
        symbol: "x'",
        name: 'Distancia imagen',
        description: 'Distancia desde el centro óptico hasta la posición donde converge la prolongación virtual de los rayos. En lentes, x\' > 0 indica imagen virtual.',
        value: '+50 cm',
        colorKey: 'optics',
        status: 'Dato inicial'
      },
      {
        symbol: 'F',
        name: 'Abscisa focal (distancia focal)',
        description: 'Parámetro intrínseco de la lente. Para lentes divergentes es estrictamente negativo.',
        value: '-100 cm (-1 m)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'P',
        name: 'Potencia óptica',
        description: 'Inversa de la distancia focal expresada en metros: P = 1 / F(m). Se mide en dioptrías (D = m⁻¹).',
        value: '-1,0 D',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio'
      },
      {
        symbol: 'A',
        name: 'Aumento lateral',
        description: 'Razón entre la altura de la imagen y la altura del objeto: A = x\' / x = y\' / y.',
        value: '+0,5 (reducida a la mitad y derecha)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio'
      }
    ],
    simulation: {
      type: 'diverging-lens-ant'
    },
    strategy: {
      phenomenon: 'Refracción en lente delgada divergente formando imagen virtual derecha y reducida.',
      referenceSystem: 'Convención UTN: objeto real $x = +100\\text{ cm}$, imagen virtual del mismo lado $x\' = +50\\text{ cm}$ ($x\' > 0$).',
      roadmap: 'Despejar $F$ con Gauss ($1/x - 1/x\' = 1/F$); pasar $F$ a metros para hallar $P = 1/F$; calcular $A = x\'/x$ para describir la imagen.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Resolución de: Abscisa focal y potencia de la lente divergente',
        questionPrompt: '¿Cuál debe ser la abscisa focal y la potencia de una lente divergente para que forme una imagen virtual a 50 cm de la lente de una hormiga que está a 1 m a la derecha de la misma?',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación de la fórmula de las lentes delgadas de la cátedra',
            explanation: 'Con objeto real ($x = +100\\text{ cm}$) e imagen virtual del mismo lado ($x\' = +50\\text{ cm}$), reemplazamos en la ecuación de Gauss de lentes:',
            formulaKatex: '\\frac{1}{x} - \\frac{1}{x\'} = \\frac{1}{F}',
            substitutionKatex: '\\frac{1}{F} = \\frac{1}{\\textcolor{#fbbf24}{100\\text{ cm}}} - \\frac{1}{\\textcolor{#c084fc}{50\\text{ cm}}} = -\\frac{1}{100\\text{ cm}} \\implies F = \\mathbf{\\textcolor{#f87171}{-100\\text{ cm}}} = -1\\text{ m}',
            resultKatex: 'F = -100\\text{ cm} = -1\\text{ m}',
            didacticNotes: [
              'El signo negativo ($F = -100\\text{ cm}$) confirma que la lente es DIVERGENTE.',
              'Signos de la cátedra: objeto real $x = +100\\text{ cm}$; imagen virtual (del mismo lado que la hormiga) $x\' = +50\\text{ cm}$ (las reales llevan $x\' < 0$).'
            ],
            keyTakeaway: 'La abscisa focal requerida es $F = -100\\text{ cm} = -1\\text{ m}$.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo de la potencia óptica de la lente',
            explanation: 'La potencia óptica $P$ mide la capacidad de refracción o divergencia del sistema y se define como la recíproca de la distancia focal $F$ expresada rigurosamente en metros ($[P] = \\text{m}^{-1} = \\text{Dioptrías (D)}$):',
            formulaKatex: 'P = \\frac{1}{F\\text{ (m)}}',
            substitutionKatex: 'P = \\frac{1}{\\textcolor{#f87171}{-1\\text{ m}}} = \\mathbf{\\textcolor{#f87171}{-1\\text{ D}}}',
            resultKatex: 'P = -1\\text{ D}',
            didacticNotes: [
              'Las lentes convergentes poseen potencias positivas ($P > 0$), mientras que las lentes divergentes poseen potencias negativas ($P < 0$).',
              'El valor coincide de forma exacta con la respuesta oficial de la guía UTN: P = -1 D; F = -100 cm.'
            ],
            keyTakeaway: 'La potencia de la lente divergente es $P = -1\\text{ D}$.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Resolución de: Localización gráfica y descripción de las características de la imagen',
        questionPrompt: 'Localice gráficamente y describa la imagen.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo del aumento lateral (magnificación)',
            explanation: 'El aumento lateral $A$ determina la orientación y la proporción de tamaño de la imagen respecto del objeto:',
            formulaKatex: 'A = \\frac{x\'}{x} = \\frac{y\'}{y}',
            substitutionKatex: 'A = \\frac{\\textcolor{#c084fc}{+50\\text{ cm}}}{\\textcolor{#fbbf24}{100\\text{ cm}}} = \\mathbf{\\textcolor{#34d399}{+0{,}5}}',
            resultKatex: 'A = +0{,}5 \\implies y\' = 0{,}5 \\cdot y',
            didacticNotes: [
              'Al ser $A > 0$, la imagen es DERECHA (no se invierte respecto a la hormiga).',
              'Al ser $|A| = 0{,}5 < 1$, la imagen es MENOR (se reduce al 50% de la altura de la hormiga).'
            ],
            keyTakeaway: 'El aumento es $A = +0{,}5$, produciendo una imagen reducida al 50% y en la misma orientación.'
          },
          {
            stepNumber: 2,
            title: 'Trazado de rayos y descripción física completa',
            explanation: 'Para localizar gráficamente la imagen desde la cúspide de la hormiga trazamos dos rayos notables:\n\n1. **Rayo paralelo:** Viaja paralelo al eje principal hasta la lente y diverge al refractarse, de modo que su prolongación rectilínea hacia atrás pasa por el foco virtual del lado de incidencia ($F$).\n2. **Rayo central:** Incide en el vértice/centro óptico $O$ de la lente y prosigue su marcha en línea recta sin sufrir desviación angular.\n\nLa intersección de la prolongación virtual del rayo paralelo con el rayo central ubica de forma unívoca la imagen virtual a $50\\text{ cm}$ de la lente.',
            formulaKatex: '\\text{Características: Virtual, Derecha y Menor}',
            didacticNotes: [
              'Toda lente divergente, ante cualquier objeto real colocado a cualquier distancia finita por delante de ella, produce SIEMPRE una imagen virtual, derecha y de menor tamaño que el objeto, ubicada entre el foco virtual y la lente.'
            ],
            keyTakeaway: 'La imagen es virtual, derecha, menor y se ubica a 50 cm de la lente del mismo lado que la hormiga.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: '• Abscisa focal: F = -100 cm (-1 m).\n• Potencia óptica: P = -1 D (dioptrías).\n• Aumento lateral: A = +0,5.\n• Descripción de la imagen: Virtual (formada por prolongación de rayos refractados), Derecha (A > 0) y Menor (|A| = 0,5, reducida al 50%), ubicada a 50 cm de la lente (x\' = +50 cm).',
      katex: 'F = -100\\text{ cm}, \\quad P = -1\\text{ D}, \\quad A = +0{,}5 \\quad (\\text{Virtual, derecha y menor; } x\' = +50\\text{ cm})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Toda lente divergente tiene distancia focal negativa (F < 0) y potencia negativa (P < 0). Sus imágenes son SIEMPRE virtuales, derechas y menores que el objeto.",
    },
    catedraAdvice: {
      professor: "Ing. Marcelo Rossi",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Toda lente divergente tiene distancia focal negativa (F < 0) y potencia negativa (P < 0). Sus imágenes son SIEMPRE virtuales, derechas y menores que el objeto.",
    },
    referenceFormula: {
      formula: "\\frac{1}{x} - \\frac{1}{x'} = \\frac{1}{F}, \\quad P = \\frac{1}{F} < 0",
      title: "Lentes Divergentes y Potencia Negativa Canónica",
      canonPage: "Página 2 y 5 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Omitir el signo negativo en la potencia y la focal",
        mistakeType: "Error de Signo Crítico",
        explanation: "Escribir P = +1 D y F = +100 cm creyendo que la potencia siempre es positiva, lo cual corresponde a una lente convergente.",
      },
      {
        title: "Afirmar que se puede proyectar en pantalla",
        mistakeType: "Error Conceptual",
        explanation: "Afirmar que la imagen de la hormiga es real; las lentes divergentes nunca forman imágenes reales con objetos reales.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-13-1",
        author: "Matías Gómez",
        university: "UTN FRBA",
        timeAgo: "hace 6 días",
        question: "¿Qué signo tienen x y x' en la convención de la cátedra para la lente divergente?",
        votes: 18,
        answers: [
          {
            author: "Ing. Marcelo Rossi",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "En el resumen UTN con eje positivo hacia la izquierda: x = 100 cm (objeto real a la derecha) y x' = 50 cm (imagen virtual del mismo lado). Al despejar: 1/F = 1/100 - 1/50 = -1/100 => F = -100 cm.",
            votes: 28,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-14',
    unitId: 'optica',
    number: 14,
    title: 'Método de Bessel: Dos Posiciones Conjugadas de Enfoque en Pantalla',
    shortTitle: 'Método de Bessel en pantalla',
    shortSummary: 'Objeto de 5 cm a 18 cm de una pantalla con lente convergente de 4 cm de foco: hallar las dos posiciones de enfoque y alturas.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 14 (Guía de Óptica)',
    difficulty: 'Avanzado',
    tags: ['Lentes Delgadas', 'Método de Bessel', 'Posiciones Conjugadas', 'Ecuación Cuadrática de Enfoque'],
    statement: `Se coloca un objeto de 5 cm de altura a 18 cm de una pantalla. Hallar:
a) ¿En qué puntos entre la pantalla y el objeto puede colocarse una lente delgada convergente de 4 cm de distancia focal para obtener la imagen del objeto en la pantalla?
b) El tamaño de la imagen en cada caso.`,
    initialData: [
      {
        label: 'Altura del objeto luminoso',
        symbol: 'y',
        value: '5',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Dimensión transversal original del objeto que será proyectado sobre la pantalla.',
        mentionInStatement: 'objeto de 5 cm de altura'
      },
      {
        label: 'Distancia fija objeto - pantalla',
        symbol: 'D',
        value: '18',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Separación fija D entre el plano del objeto y el plano de la pantalla receptora (D = 18 cm).',
        mentionInStatement: 'a 18 cm de una pantalla'
      },
      {
        label: 'Distancia focal de la lente',
        symbol: 'F',
        value: '4',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia focal de la lente convergente utilizada (cumple la condición de Bessel D ≥ 4F ya que 18 ≥ 16).',
        mentionInStatement: '4 cm de distancia focal'
      }
    ],
    simulation: {
      type: 'bessel-lens-positions',
      screenDistCm: 18,
      focalLengthCm: 4,
      objectHeightCm: 5.0
    },
    strategy: {
      phenomenon: 'Proyección real en pantalla fija mediante lente delgada convergente (posiciones conjugadas de Bessel, $D > 4F$).',
      referenceSystem: 'Convención UTN: objeto real $x > 0$ e imagen real en pantalla $x\' = -(D - x) < 0$, con separación fija $D = x + |x\'| = 18\\text{ cm}$.',
      roadmap: 'Reemplazar $x\' = -(D - x)$ en Gauss ($1/x - 1/x\' = 1/F$) para obtener la cuadrática en $x$; hallar $x_1, x_2$ y luego $y\' = (x\'/x)\\,y$ en cada caso.',
    },
    glossary: [
      {
        symbol: 'D',
        name: 'Distancia objeto - pantalla',
        value: '18 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Separación espacial total invariable entre el objeto y la pantalla de proyección.'
      },
      {
        symbol: 'F',
        name: 'Distancia focal de la lente',
        value: '4 cm',
        colorKey: 'distance',
        status: 'Dato inicial',
        description: 'Parámetro de curvatura de la lente convergente.'
      },
      {
        symbol: 'x_1',
        name: 'Primera posición de la lente',
        value: '6 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia objeto-lente para la imagen real ampliada (x\'₁ = -12 cm, A₁ = -2).'
      },
      {
        symbol: 'x_2',
        name: 'Segunda posición de la lente',
        value: '12 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia objeto-lente para la imagen real reducida (posición conjugada; x\'₂ = -6 cm, A₂ = -0,5).'
      },
      {
        symbol: "y'_1",
        name: 'Tamaño de imagen en posición 1',
        value: '10 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura de la imagen real e invertida proyectada con la lente en x1 = 6 cm.'
      },
      {
        symbol: "y'_2",
        name: 'Tamaño de imagen en posición 2',
        value: '2.5 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Altura de la imagen real e invertida proyectada con la lente en x2 = 12 cm.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Deducción de las Posiciones Conjugadas de la Lente (Método de Bessel)',
        questionPrompt: '¿En qué puntos entre la pantalla y el objeto puede colocarse una lente delgada convergente de 4 cm de distancia focal para obtener la imagen del objeto en la pantalla?',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la Condición Geométrica y Ecuación de Gauss',
            explanation: 'Sea $x$ la distancia desde el objeto hasta la lente. Como la pantalla está a una distancia total $D = 18\\text{ cm}$, la imagen nítida es REAL y se forma a una distancia $D - x$ de la lente del lado opuesto al objeto; en la convención de la cátedra las imágenes reales de lentes tienen $x\' < 0$, es decir $x\' = -(D - x)$. Sustituimos en la fórmula de lentes:',
            formulaKatex: '\\frac{1}{F} = \\frac{1}{x} - \\frac{1}{x\'} = \\frac{1}{x} + \\frac{1}{D - x} = \\frac{D}{x(D - x)}',
            didacticNotes: [
              'Multiplicando cruzado: $x(D - x) = F \\cdot D \\implies D \\cdot x - x^2 = F \\cdot D$.',
              'Reordenamos como una ecuación cuadrática en la incógnita $x$: $x^2 - D \\cdot x + F \\cdot D = 0$.'
            ],
            keyTakeaway: 'La condición de enfoque en pantalla fija conduce a la ecuación cuadrática x² - D·x + F·D = 0.'
          },
          {
            stepNumber: 2,
            title: 'Resolución de la Ecuación Cuadrática de Enfoque',
            explanation: 'Sustituimos $D = 18\\text{ cm}$ y $F = 4\\text{ cm}$:',
            formulaKatex: 'x^2 - 18 x + (4 \\cdot 18) = 0 \\implies x^2 - 18 x + 72 = 0',
            substitutionKatex: 'x = \\frac{-(-18) \\pm \\sqrt{(-18)^2 - 4 \\cdot 1 \\cdot 72}}{2} = \\frac{18 \\pm \\sqrt{324 - 288}}{2} = \\frac{18 \\pm \\sqrt{36}}{2} = \\frac{18 \\pm 6}{2}',
            resultKatex: 'x_1 = 6\\text{ cm}, \\quad x_2 = 12\\text{ cm}',
            didacticNotes: [
              'Obtenemos dos raíces reales y positivas: $x_1 = (18 - 6)/2 = 6\\text{ cm}$ y $x_2 = (18 + 6)/2 = 12\\text{ cm}$.',
              'Ambas soluciones se encuentran entre el objeto ($0\\text{ cm}$) y la pantalla ($18\\text{ cm}$).',
              'Coincide exactamente con la respuesta oficial de la guía: a) 6 cm y 12 cm.'
            ],
            keyTakeaway: 'La lente puede colocarse a 6 cm o a 12 cm del objeto (ambas posiciones enfocan nítidamente).'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Cálculo del Tamaño de la Imagen en Cada Posición Conjugada',
        questionPrompt: 'Calcule el tamaño de la imagen en cada caso.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso 1: Lente en x1 = 6 cm (Posición Cercana al Objeto)',
            explanation: 'Calculamos la posición de la pantalla $x\'_1$ (imagen real: $x\'_1 < 0$, a $12\\text{ cm}$ de la lente), el aumento lateral $A_1$ y el tamaño $y\'_1$:',
            formulaKatex: 'x\'_1 = -(D - x_1) = -(18\\text{ cm} - 6\\text{ cm}) = -12\\text{ cm}, \\quad A_1 = \\frac{x\'_1}{x_1}',
            substitutionKatex: 'A_1 = \\frac{-12\\text{ cm}}{6\\text{ cm}} = -2 \\implies y\'_1 = A_1 \\cdot y = (-2) \\cdot (5\\text{ cm}) = \\mathbf{\\textcolor{#34d399}{-10\\text{ cm}}}',
            resultKatex: '|y\'_1| = 10\\text{ cm} \\quad (\\text{real e invertida})',
            didacticNotes: [
              'En la primera posición, la imagen proyectada sobre la pantalla es REAL ($x\'_1 = -12\\text{ cm}$), INVERTIDA ($A_1 < 0$) y MAYOR (tamaño 10 cm, amplificada 2 veces).'
            ],
            keyTakeaway: 'En x1 = 6 cm, el tamaño de la imagen es de 10 cm (invertida).'
          },
          {
            stepNumber: 2,
            title: 'Caso 2: Lente en x2 = 12 cm (Posición Lejana del Objeto)',
            explanation: 'Calculamos la posición de la pantalla $x\'_2$ (imagen real: $x\'_2 < 0$, a $6\\text{ cm}$ de la lente), el aumento lateral $A_2$ y el tamaño $y\'_2$:',
            formulaKatex: 'x\'_2 = -(D - x_2) = -(18\\text{ cm} - 12\\text{ cm}) = -6\\text{ cm}, \\quad A_2 = \\frac{x\'_2}{x_2}',
            substitutionKatex: 'A_2 = \\frac{-6\\text{ cm}}{12\\text{ cm}} = -0{,}5 \\implies y\'_2 = A_2 \\cdot y = (-0{,}5) \\cdot (5\\text{ cm}) = \\mathbf{\\textcolor{#34d399}{-2{,}5\\text{ cm}}}',
            resultKatex: '|y\'_2| = 2{,}5\\text{ cm} \\quad (\\text{real e invertida})',
            didacticNotes: [
              'En la segunda posición, la imagen proyectada sobre la pantalla es REAL ($x\'_2 = -6\\text{ cm}$), INVERTIDA ($A_2 < 0$) y MENOR (tamaño 2,5 cm, reducida a la mitad).',
              'Teorema notable de Bessel: Nótese que $y = \\sqrt{|y\'_1| \\cdot |y\'_2|} = \\sqrt{10 \\cdot 2{,}5} = \\sqrt{25} = 5\\text{ cm}$, confirmando la relación clásica de la óptica geométrica.'
            ],
            keyTakeaway: 'En x2 = 12 cm, el tamaño de la imagen es de 2,5 cm (invertida).'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) La lente delgada convergente puede colocarse a 6 cm o a 12 cm del objeto (posiciones conjugadas de Bessel entre el objeto y la pantalla).\nb) Tamaño de la imagen:\n• En x1 = 6 cm: |y\'1| = 10 cm (imagen real, x\'1 = -12 cm, invertida y mayor, A1 = -2).\n• En x2 = 12 cm: |y\'2| = 2,5 cm (imagen real, x\'2 = -6 cm, invertida y menor, A2 = -0,5).',
      katex: 'x_1 = 6\\text{ cm} \\implies |y\'_1| = 10\\text{ cm}; \\quad x_2 = 12\\text{ cm} \\implies |y\'_2| = 2{,}5\\text{ cm} \\quad (\\text{reales e invertidas})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "90% Muy Alta (Clásico de Parcial)",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "El método de Bessel exige que la distancia fija entre objeto y pantalla cumpla D ≥ 4F. En este ejercicio D = 18 cm > 4(4 cm) = 16 cm, lo que garantiza dos posiciones conjugadas de enfoque nítido: x1 = 6 cm y x2 = 12 cm.",
    },
    catedraAdvice: {
      professor: "Ing. Alejandro Gómez",
      role: "Profesor Titular - Cátedra Física I",
      text: "El método de Bessel exige que la distancia fija entre objeto y pantalla cumpla D ≥ 4F. En este ejercicio D = 18 cm > 4(4 cm) = 16 cm, lo que garantiza dos posiciones conjugadas de enfoque nítido: x1 = 6 cm y x2 = 12 cm.",
    },
    referenceFormula: {
      formula: "\\frac{1}{x} - \\frac{1}{x'} = \\frac{1}{F}, \\quad D = x + |x'| \\implies x^2 - D x + D F = 0",
      title: "Ecuación de Gauss para Lentes Delgadas y Vínculo Geométrico (Método de Bessel)",
      canonPage: "Página 2 de 37 (Ecuación de Gauss para lentes)",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Omitir la segunda solución de la ecuación cuadrática",
        mistakeType: "Pérdida de Puntaje",
        explanation: "Calcular únicamente x1 = 6 cm y descartar x2 = 12 cm, olvidando que el problema pide explícitamente 'en qué puntos' (en plural).",
      },
      {
        title: "Confundir cuál posición aumenta y cuál reduce el tamaño",
        mistakeType: "Error de Asignación",
        explanation: "Para x1 = 6 cm, la imagen es amplificada (y' = 10 cm); para x2 = 12 cm, es reducida (y' = 2,5 cm).",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-14-1",
        author: "Federico Varela",
        university: "UTN FRBA",
        timeAgo: "hace 3 días",
        question: "¿Qué ocurre con el producto de los dos aumentos de Bessel A1 * A2?",
        votes: 25,
        answers: [
          {
            author: "Ing. Alejandro Gómez",
            role: "Profesor Titular",
            isTeacher: true,
            text: "¡Es una propiedad maravillosa de Bessel! A1 = -12/6 = -2 y A2 = -6/12 = -0,5. El producto |A1 · A2| = 2 × 0,5 = 1. La media geométrica de las imágenes da la altura del objeto: sqrt(10 × 2,5) = 5 cm.",
            votes: 36,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-15',
    unitId: 'optica',
    number: 15,
    title: 'Combinación de Dos Lentes Delgadas Convergentes: Imágenes Sucesivas y Aumento Total',
    shortTitle: 'Dos lentes convergentes en serie',
    shortSummary: 'Dos lentes convergentes de focos 12 cm y 8 cm separadas 40 cm con objeto a 20 cm; hallar ambas imágenes y el aumento total.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 15 (Guía 0 de Óptica Geométrica)',
    difficulty: 'Avanzado',
    tags: ['Lentes Delgadas', 'Lentes Compuestas', 'Ecuación de Gauss', 'Aumento Lateral', 'Banco Óptico'],
    statement: `15- Dos lentes delgadas convergentes de 12 cm y 8 cm respectivamente de abscisas focales, se combinan de manera tal que se encuentran a 40 cm de distancia. Delante de la primera, a 20 cm de ella, se ubica un objeto.
a) Determinar la posición de la imagen que da la primera lente.
b) Hallar la posición de la imagen que da la segunda lente.
c) Hallar el aumento de la combinación de las dos lentes y las características de cada una de las imágenes obtenidas.`,
    initialData: [
      {
        label: 'Abscisa focal de la primera lente',
        symbol: 'F_1',
        value: '+12',
        unit: 'cm',
        colorKey: 'optics',
        whyThisData: 'Distancia focal de la primera lente delgada convergente ($F_1 > 0$ por ser convergente).',
        mentionInStatement: '12 cm y 8 cm respectivamente de abscisas focales'
      },
      {
        label: 'Abscisa focal de la segunda lente',
        symbol: 'F_2',
        value: '+8',
        unit: 'cm',
        colorKey: 'optics',
        whyThisData: 'Distancia focal de la segunda lente delgada convergente ($F_2 > 0$ por ser convergente).',
        mentionInStatement: '8 cm respectivamente de abscisas focales'
      },
      {
        label: 'Distancia de separación entre lentes',
        symbol: 'd',
        value: '40',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Distancia fija sobre el eje óptico entre los centros geométricos de ambas lentes. Determina la posición del objeto para la segunda lente: $x_2 = d + x\'_1$ (con $x\'_1 < 0$ por ser imagen real).',
        mentionInStatement: 'se encuentran a 40 cm de distancia'
      },
      {
        label: 'Distancia objeto a la primera lente',
        symbol: 'x_1',
        value: '20',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Posición del objeto real situado en el espacio objeto (a la izquierda) de la primera lente ($x_1 > 0$ para un objeto real, según la convención de la cátedra).',
        mentionInStatement: 'Delante de la primera, a 20 cm de ella, se ubica un objeto'
      }
    ],
    simulation: {
      type: 'double-lens-bench',
      focalLength1: 12.0,
      focalLength2: 8.0,
      lensSeparation: 40.0,
      objectDistance: 20.0,
      objectHeight: 1.8,
    },
    strategy: {
      phenomenon: 'Sistema óptico centrado de dos lentes convergentes donde la primera imagen actúa como objeto de la segunda.',
      referenceSystem: 'Convención UTN en cada lente por separado ($x > 0$ real; $x\' < 0$ real); acoplamiento $x_2 = d + x\'_1$ con $d = 40\\text{ cm}$.',
      roadmap: 'Aplicar Gauss en $L_1$ para hallar $x\'_1$; trasladar a $L_2$ con $x_2 = d + x\'_1$ y resolver $x\'_2$; multiplicar aumentos $A = A_1 \\cdot A_2$.',
    },
    glossary: [
      {
        symbol: 'x\'_1',
        name: 'Posición de la primera imagen intermedia',
        value: '-30 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición de la imagen intermedia $I_1$ formada por la primera lente. Es real ($x\'_1 < 0$) y está a $30\\text{ cm}$ de la lente, del lado opuesto al objeto.'
      },
      {
        symbol: 'A_1',
        name: 'Aumento lateral de la primera lente',
        value: '-1,5',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Cociente $x\'_1 / x_1$. Indica que la primera imagen es invertida y $1{,}5$ veces mayor.'
      },
      {
        symbol: 'x_2',
        name: 'Distancia objeto para la segunda lente',
        value: '10 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia desde la imagen intermedia $I_1$ hasta la segunda lente: $x_2 = d + x\'_1 = 40\\text{ cm} + (-30\\text{ cm}) = 10\\text{ cm}$.'
      },
      {
        symbol: 'x\'_2',
        name: 'Posición de la imagen final',
        value: '-40 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición de la imagen final $I_2$ producida por el sistema. Es real ($x\'_2 < 0$) y está a $40\\text{ cm}$ de la segunda lente, del lado opuesto al objeto.'
      },
      {
        symbol: 'A_2',
        name: 'Aumento lateral de la segunda lente',
        value: '-4',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Cociente $x\'_2 / x_2$. La segunda lente invierte nuevamente la imagen intermedia y la amplifica $4$ veces.'
      },
      {
        symbol: 'A',
        name: 'Aumento lateral total de la combinación',
        value: '+6',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Producto de los aumentos laterales: $A = A_1 \\cdot A_2 = (-1{,}5) \\cdot (-4) = +6$.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Posición de la Imagen Producida por la Primera Lente (x\'1)',
        questionPrompt: 'a) Determinar la posición de la imagen que da la primera lente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la Ecuación de Gauss para Lente Delgada 1',
            explanation: 'Para la primera lente delgada convergente, disponemos de $F_1 = +12\\text{ cm}$ y la distancia objeto $x_1 = 20\\text{ cm}$. Aplicamos la fórmula de las lentes delgadas de la cátedra:',
            formulaKatex: '\\frac{1}{x_1} - \\frac{1}{x\'_1} = \\frac{1}{F_1} \\implies \\frac{1}{x\'_1} = \\frac{1}{x_1} - \\frac{1}{F_1}',
            didacticNotes: [
              'La convención de la cátedra considera positivas las distancias focales convergentes y las distancias objeto de objetos reales. En lentes, las imágenes reales tienen $x\' < 0$ y las virtuales $x\' > 0$.'
            ],
            keyTakeaway: 'La ecuación de Gauss permite calcular la posición x\'1 de la imagen intermedia.'
          },
          {
            stepNumber: 2,
            title: 'Cálculo Numérico de la Posición x\'1',
            explanation: 'Sustituimos los valores numéricos y resolvemos la resta de fracciones con común denominador 60:',
            formulaKatex: '\\frac{1}{x\'_1} = \\frac{1}{20} - \\frac{1}{12} = \\frac{3 - 5}{60} = -\\frac{2}{60} = -\\frac{1}{30}',
            substitutionKatex: 'x\'_1 = \\mathbf{\\textcolor{#38bdf8}{-30\\text{ cm}}}',
            resultKatex: 'x\'_1 = -30\\text{ cm}',
            didacticNotes: [
              'Como $x\'_1 < 0$, la primera imagen $I_1$ es **real**: se forma a $30\\text{ cm}$ detrás de la primera lente (a su derecha, del lado opuesto al objeto), con $|x\'_1| = 30\\text{ cm}$.',
              'Los rayos de luz convergen físicamente en ese punto del espacio.'
            ],
            keyTakeaway: 'x\'1 = -30 cm: la imagen intermedia es real y se ubica a 30 cm a la derecha de la primera lente.'
          }
        ]
      },
      {
        letter: 'b',
        title: 'Posición de la Imagen Producida por la Segunda Lente (x\'2)',
        questionPrompt: 'b) Hallar la posición de la imagen que da la segunda lente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinación de la Distancia Objeto para la Segunda Lente (x2)',
            explanation: 'En los sistemas ópticos compuestos, la imagen intermedia dada por la primera lente ($I_1$) actúa como el objeto para la segunda lente. Como ambas lentes están a una distancia $d = 40\\text{ cm}$, y la imagen $I_1$ se halla a $30\\text{ cm}$ de $L_1$ (entre ambas lentes), la distancia objeto $x_2$ respecto de $L_2$ es (con $x\'_1 = -30\\text{ cm}$, porque $I_1$ es real):',
            formulaKatex: 'x_2 = d + x\'_1 = 40\\text{ cm} + (-30\\text{ cm}) = \\mathbf{\\textcolor{#38bdf8}{10\\text{ cm}}}',
            didacticNotes: [
              'Como $I_1$ se encuentra en el espacio de incidencia de la luz para la lente 2 (a su izquierda), constituye un objeto **real** para la segunda lente con $x_2 = +10\\text{ cm}$.'
            ],
            keyTakeaway: 'La distancia objeto para la segunda lente es x2 = 10 cm.'
          },
          {
            stepNumber: 2,
            title: 'Aplicación de la Ecuación de Gauss en la Segunda Lente',
            explanation: 'Para la segunda lente convergente, tenemos $F_2 = +8\\text{ cm}$ y $x_2 = 10\\text{ cm}$. Aplicamos nuevamente la fórmula de las lentes delgadas de la cátedra:',
            formulaKatex: '\\frac{1}{x_2} - \\frac{1}{x\'_2} = \\frac{1}{F_2} \\implies \\frac{1}{x\'_2} = \\frac{1}{x_2} - \\frac{1}{F_2}',
            substitutionKatex: '\\frac{1}{x\'_2} = \\frac{1}{10} - \\frac{1}{8} = \\frac{4 - 5}{40} = -\\frac{1}{40} \\implies x\'_2 = \\mathbf{\\textcolor{#34d399}{-40\\text{ cm}}}',
            resultKatex: 'x\'_2 = -40\\text{ cm}',
            didacticNotes: [
              'Al ser $x\'_2 < 0$, la imagen final es **real** y se forma a $40\\text{ cm}$ detrás de la segunda lente (a su derecha), con $|x\'_2| = 40\\text{ cm}$.',
              'Es proyectable sobre una pantalla situada a $40\\text{ cm}$ de la segunda lente.'
            ],
            keyTakeaway: 'La posición de la imagen final dada por la segunda lente es $x\'_2 = -40\\text{ cm}$ (real, a 40 cm de $L_2$).'
          }
        ]
      },
      {
        letter: 'c',
        title: 'Aumento Lateral Total y Características de las Imágenes',
        questionPrompt: 'c) Hallar el aumento de la combinación de las dos lentes y las características de cada una de las imágenes obtenidas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de los Aumentos Laterales Parciales y Total',
            explanation: 'El aumento lateral $A_i$ de cada lente delgada se define como $A_i = x\'_i / x_i$. El aumento total $A$ del sistema combinado es el producto de los aumentos individuales:',
            formulaKatex: 'A_1 = \\frac{x\'_1}{x_1}, \\qquad A_2 = \\frac{x\'_2}{x_2}, \\qquad A = A_1 \\cdot A_2',
            substitutionKatex: '\\begin{cases} A_1 = \\frac{-30\\text{ cm}}{20\\text{ cm}} = \\mathbf{\\textcolor{#fbbf24}{-1{,}5}} \\\\ A_2 = \\frac{-40\\text{ cm}}{10\\text{ cm}} = \\mathbf{\\textcolor{#fbbf24}{-4}} \\\\ A = (-1{,}5) \\cdot (-4) = \\mathbf{\\textcolor{#34d399}{+6}} \\end{cases}',
            resultKatex: 'A = 6',
            didacticNotes: [
              'El aumento total $A = +6$ es estrictamente positivo. Esto revela que la imagen final resulta **derecha** respecto del objeto original (se invirtió dos veces: primero por la lente 1 y luego por la lente 2).',
              'El factor de escala es $6$: la imagen final es $6$ veces más grande que el objeto original.'
            ],
            keyTakeaway: 'El aumento de la combinación es $A = 6$.'
          },
          {
            stepNumber: 2,
            title: 'Caracterización Física Rigurosa de Ambas Imágenes',
            explanation: 'Resumen descriptivo de las propiedades ópticas:',
            formulaKatex: '\\begin{aligned} \\textbf{Primera Imagen } (I_1): & \\quad \\text{Real, Invertida y Mayor } (|A_1| = 1{,}5). \\\\ \\textbf{Segunda Imagen } (I_2): & \\quad \\text{Real, Derecha respecto al objeto original y Mayor } (A = +6). \\end{aligned}',
            didacticNotes: [
              'Primera imagen $I_1$: Real (rayos convergentes en $x\'_1 = -30\\text{ cm}$, $x\'_1 < 0$), invertida respecto al objeto (signo de $A_1 < 0$), y aumentada $1{,}5$ veces.',
              'Segunda imagen (final) $I_2$: Real (rayos emergentes convergen en $x\'_2 = -40\\text{ cm}$, $x\'_2 < 0$), derecha respecto al objeto original (signo de $A > 0$), y aumentada $6$ veces.',
              'Esta configuración de dos lentes delgadas convergentes constituye el principio óptico básico de instrumentos como el microscopio compuesto y el telescopio terrestre.'
            ],
            keyTakeaway: '$I_1$ es real, invertida y $1{,}5\\times$; $I_2$ es real, derecha respecto al objeto original y $6\\times$.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'a) x\'1 = -30 cm: la imagen está a 30 cm de la primera lente (imagen real e invertida).\nb) x\'2 = -40 cm: la imagen está a 40 cm de la segunda lente (imagen real).\nc) A = 6. Características: la primera imagen I1 es real, invertida y de mayor tamaño (|A1| = 1,5); la imagen final I2 es real, derecha respecto al objeto original (al invertirse dos veces) y 6 veces mayor (A = 6).',
      katex: 'x\'_1 = -30\\text{ cm}, \\quad x\'_2 = -40\\text{ cm}, \\quad A = 6 \\quad (\\text{imagen final real, derecha y 6 veces mayor})'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "85% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Regla de oro para sistemas centrados de dos lentes: LA IMAGEN DE LA PRIMERA LENTE ACTÚA COMO OBJETO DE LA SEGUNDA. Bajo la convención UTN (x'₁ < 0 real), la posición relativa es x₂ = d + x'₁ = 40 cm + (-30 cm) = 10 cm.",
    },
    catedraAdvice: {
      professor: "Ing. Horacio Martínez",
      role: "Profesor Adjunto - Cátedra Física I",
      text: "Regla de oro para sistemas centrados de dos lentes: LA IMAGEN DE LA PRIMERA LENTE ACTÚA COMO OBJETO DE LA SEGUNDA. Bajo la convención UTN (x'₁ < 0 real), la posición relativa es x₂ = d + x'₁ = 40 cm + (-30 cm) = 10 cm.",
    },
    referenceFormula: {
      formula: "A_{\\text{total}} = A_1 \\cdot A_2, \\quad x_2 = d + x'_1 \\; (x'_1 < 0)",
      title: "Sistemas Ópticos Compuestos e Imágenes Sucesivas",
      canonPage: "Página 2 y 5 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Sumar los aumentos en vez de multiplicarlos",
        mistakeType: "Error de Fórmula",
        explanation: "Escribir $A_{\\text{total}} = A_1 + A_2 = -1{,}5 + (-4) = -5{,}5$ en lugar del producto $A_{\\text{total}} = (-1{,}5) \\times (-4) = +6$.",
      },
      {
        title: "Medir x2 desde la primera lente",
        mistakeType: "Error de Sistema de Referencia",
        explanation: "Olvidar trasladar el origen de coordenadas al centro óptico de la segunda lente al aplicar la segunda ecuación de Gauss.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-15-1",
        author: "Mariano Díaz",
        university: "UTN FRBA",
        timeAgo: "hace 5 días",
        question: "¿La imagen final es derecha o invertida?",
        votes: 17,
        answers: [
          {
            author: "Ing. Horacio Martínez",
            role: "Profesor Adjunto",
            isTeacher: true,
            text: "La primera lente invierte ($A_1 = -1{,}5$). La segunda lente invierte nuevamente ($A_2 = -4$). Dos inversiones consecutivas resultan en una imagen final DERECHA ($A_{\\text{total}} = +6 > 0$).",
            votes: 29,
          },
        ],
      },
    ]
  },
  {
    id: 'optica-16',
    unitId: 'optica',
    number: 16,
    title: 'Proyector de Diapositivas: Lente Delgada y Distancia de Proyección',
    shortTitle: 'Proyector de diapositivas',
    shortSummary: 'Un proyector con lente de 9,6 cm de foco debe amplificar 24 veces una diapositiva; determinar la distancia hasta la pantalla.',
    sourcePdf: 'Guia-de-problemas-optica-1.pdf',
    officialExerciseRef: 'Problema 16 (Guía 1)',
    difficulty: 'Intermedio',
    tags: ['Lente Delgada', 'Convergente', 'Proyector', 'Aumento Lateral', 'Imagen Real'],
    statement: 'Se quiere que un proyector de diapositivas proyecte en la pantalla una imagen amplificada 24 veces. Se sabe que la abscisa focal de la lente del proyector es de 9,6 cm. Determinar a qué distancia de la transparencia se debe colocar la pantalla.',
    initialData: [
      {
        label: 'Aumento lateral en la pantalla',
        symbol: '|A|',
        value: '24',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Para que la imagen se forme nítidamente sobre una pantalla física opaca, debe ser una imagen **real** producida por la convergencia efectiva de los rayos de luz. En lentes delgadas, toda imagen real formada a partir de un objeto real es **invertida** y tiene $x\' < 0$, por lo que el aumento lateral algebraico es necesariamente negativo: $A = x\'/x = -24$.',
        mentionInStatement: 'amplificada 24 veces'
      },
      {
        label: 'Distancia focal de la lente',
        symbol: 'F',
        value: '9,6',
        unit: 'cm',
        colorKey: 'optics',
        whyThisData: 'Un proyector óptico utiliza una lente **convergente** para hacer converger los haces luminosos sobre la pantalla lejana. En la convención de la cátedra, la distancia focal de una lente convergente es estrictamente positiva: $F = +9{,}6\\text{ cm}$.',
        mentionInStatement: 'abscisa focal de la lente del proyector es de 9,6 cm'
      }
    ],
    simulation: {
      type: 'slide-projector',
      focalLengthCm: 9.6,
      magnification: 24,
      slideHeightMm: 24
    },
    strategy: {
      phenomenon: 'Proyección real e invertida ampliada con lente delgada convergente.',
      referenceSystem: 'Convención UTN: diapositiva real $x > 0$, pantalla real $x\' < 0$, aumento $A = x\'/x = -24$ y distancia total $d = x + |x\'|$.',
      roadmap: 'Vincular $x\' = -24x$ desde el aumento; sustituir en Gauss ($1/x - 1/x\' = 1/F$) para hallar $x$; calcular $|x\'|$ y sumar $d = x + |x\'|$.',
    },
    glossary: [
      {
        symbol: 'F',
        name: 'Abscisa focal de la lente',
        value: '+9,6 cm',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Distancia entre el centro óptico de la lente convergente y sus focos principales. Es positiva ($F > 0$).'
      },
      {
        symbol: 'A',
        name: 'Aumento lateral',
        value: '-24',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Cociente entre el tamaño de la imagen y el del objeto: $A = y\'/y = x\'/x$. El signo negativo indica inversión en pantalla.'
      },
      {
        symbol: 'x',
        name: 'Distancia objeto (diapositiva a lente)',
        value: '10 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia medida sobre el eje óptico desde la transparencia hasta el plano principal de la lente.'
      },
      {
        symbol: 'x\'',
        name: 'Distancia imagen (lente a pantalla)',
        value: '-240 cm',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Posición de la imagen real sobre el eje óptico. Es negativa ($x\' < 0$, imagen real) y su módulo $|x\'| = 240\\text{ cm}$ es la distancia desde la lente hasta la pantalla.'
      },
      {
        symbol: 'd',
        name: 'Distancia total diapositiva - pantalla',
        value: '250 cm (2,5 m)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
        description: 'Distancia geométrica total entre el soporte de la diapositiva y el lienzo de la pantalla: $d = x + |x\'|$.'
      }
    ],
    sections: [
      {
        letter: 'a',
        title: 'Determinación de la Distancia Diapositiva - Pantalla (d)',
        questionPrompt: 'Determinar a qué distancia de la transparencia se debe colocar la pantalla.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre Distancias y Aumento Lateral',
            explanation: 'Sobre una pantalla se proyecta una imagen **real e invertida** ($A < 0$), lo que fija la relación entre $x\'$ y $x$:',
            formulaKatex: 'A = \\frac{x\'}{x} = -24 \\implies x\' = \\mathbf{\\textcolor{#38bdf8}{-24x}}',
            didacticNotes: [
              'Por eso la diapositiva se coloca invertida en el portaplacas para verse derecha en la pared.',
              'En módulo, la distancia lente-pantalla vale $|x\'| = 24x$.'
            ],
            keyTakeaway: 'La distancia imagen es $x\' = -24x$ ($24$ veces mayor en módulo que $x$).'
          },
          {
            stepNumber: 2,
            title: 'Aplicación de la Fórmula de las Lentes Delgadas de la Cátedra',
            explanation: 'Reemplazamos $x\' = -24x$ y $F = 9{,}6\\text{ cm}$ en Gauss para despejar $x$:',
            formulaKatex: '\\frac{1}{F} = \\frac{1}{x} - \\frac{1}{x\'} = \\frac{1}{x} + \\frac{1}{24x}',
            substitutionKatex: '\\frac{1}{9{,}6\\text{ cm}} = \\frac{25}{24x} \\implies 24x = 25 \\cdot 9{,}6\\text{ cm} = 240\\text{ cm} \\implies x = \\mathbf{\\textcolor{#34d399}{10\\text{ cm}}}',
            resultKatex: 'x = 10\\text{ cm}',
            didacticNotes: [
              'Como $x = 10\\text{ cm} > F = 9{,}6\\text{ cm}$, la lente forma una imagen real lejana ($|x\'| \\gg F$).'
            ],
            keyTakeaway: 'La lente debe ubicarse a $x = 10\\text{ cm}$ de la diapositiva.'
          },
          {
            stepNumber: 3,
            title: 'Cálculo de la Distancia Lente - Pantalla y Distancia Total Diapositiva - Pantalla',
            explanation: 'Con $x = 10\\text{ cm}$, calculamos $x\' = -24x$ y sumamos $d = x + |x\'|$:',
            formulaKatex: 'x\' = -24x, \\qquad d = x + |x\'|',
            substitutionKatex: 'x\' = -24 \\cdot 10\\text{ cm} = \\mathbf{\\textcolor{#38bdf8}{-240\\text{ cm}}} \\implies d = 10\\text{ cm} + 240\\text{ cm} = \\mathbf{\\textcolor{#fbbf24}{250\\text{ cm}}} = \\mathbf{\\textcolor{#34d399}{2{,}5\\text{ m}}}',
            resultKatex: 'd = 250\\text{ cm} = 2{,}5\\text{ m}',
            didacticNotes: [
              'La pantalla queda a $240\\text{ cm}$ de la lente y a $d = 250\\text{ cm} = 2{,}5\\text{ m}$ de la diapositiva.'
            ],
            keyTakeaway: 'La pantalla debe colocarse a $d = 250\\text{ cm}$ de la transparencia.'
          }
        ]
      }
    ],
    finalAnswer: {
      text: 'd = 250 cm (distancia diapositiva a pantalla = 250 cm, con x = 10 cm y x\' = -240 cm: la pantalla está a 240 cm de la lente).',
      katex: 'd = x + |x\'| = 10\\text{ cm} + 240\\text{ cm} = 250\\text{ cm} = 2{,}5\\text{ m}'
    },
    cátedra: "UTN FRBA - Cátedra Física I",
    catedra: "UTN FRBA - Cátedra Física I",
    examFrequency: "80% Alta",
    validatedBy: "Cátedra de Física I — UTN FRBA",
    cátedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "El proyector proyecta sobre pantalla, por lo que la imagen es real e invertida (A = -24 => x' = -24x). La distancia solicitada entre la diapositiva y la pantalla es d = x + |x'| = 10 cm + 240 cm = 250 cm.",
    },
    catedraAdvice: {
      professor: "Dra. Viviana Sánchez",
      role: "JTP Física I",
      text: "El proyector proyecta sobre pantalla, por lo que la imagen es real e invertida (A = -24 => x' = -24x). La distancia solicitada entre la diapositiva y la pantalla es d = x + |x'| = 10 cm + 240 cm = 250 cm.",
    },
    referenceFormula: {
      formula: "A = \\frac{x'}{x} = -24, \\quad \\frac{1}{x} - \\frac{1}{x'} = \\frac{1}{F}, \\quad d = x + |x'|",
      title: "Aumento Lateral y Distancia Objeto-Pantalla en Proyección",
      canonPage: "Página 2 y 5 de 37",
      canonDoc: "Resumen de Cátedra Física I UTN FRBA (V.4)",
    },
    examTraps: [
      {
        title: "Responder la distancia lente-pantalla (x')",
        mistakeType: "Error de Lectura de Enunciado",
        explanation: "Responder 240 cm en lugar de sumar la distancia objeto x = 10 cm para dar la distancia total dia-pantalla 250 cm.",
      },
      {
        title: "Suponer imagen virtual para el proyector",
        mistakeType: "Error Conceptual Crítico",
        explanation: "Asumir x < F; si la diapositiva estuviera más cerca que el foco, no se formaría imagen real sobre la pantalla del aula.",
      },
    ],
    qaDiscussion: [
      {
        id: "q-optica-16-1",
        author: "Santiago López",
        university: "UTN FRBA",
        timeAgo: "hace 1 semana",
        question: "¿Por qué las diapositivas se colocan de cabeza en el proyector?",
        votes: 32,
        answers: [
          {
            author: "Dra. Viviana Sánchez",
            role: "JTP Física I",
            isTeacher: true,
            text: "Porque la lente convergente del proyector forma una imagen real e invertida (A = -24). Al colocar la transparencia al revés, la proyección en la pantalla se ve derecha.",
            votes: 45,
          },
        ],
      },
    ]
  }
];
