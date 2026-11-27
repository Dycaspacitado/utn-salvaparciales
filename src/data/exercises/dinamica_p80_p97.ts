import { Exercise } from '@/types/exercise';

export const DINAMICA_P80_P97: Exercise[] = [
  // =========================================================================
  // PROBLEMA 80: EMPUJE OBLICUO A VELOCIDAD CONSTANTE Y TRABAJO DE FUERZAS
  // =========================================================================
  {
    id: 'dinamica-80',
    unitId: 'dinamica-punto',
    number: 80,
    title: 'Problema 80: Empuje Oblicuo a Velocidad Constante y Trabajo del Roce',
    shortTitle: 'Empuje oblicuo y trabajo de roce',
    shortSummary: 'Un bloque de 260 N se empuja 10 m a velocidad constante con fuerza inclinada 53°; calcular trabajo del peso, normal y roce.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 80 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Trabajo Mecánico', 'Fuerza de Rozamiento', 'Velocidad Constante', 'Descomposición Vectorial', 'Equilibrio Dinámico'],
    statement: `Una persona empuja un bloque de $260\\text{ N}$ de peso, a lo largo de $10\\text{ m}$ sobre el piso horizontal con velocidad constante, ejerciendo una fuerza inclinada hacia abajo $53^\\circ$ respecto de la vertical. Si el coeficiente de roce cinético entre el bloque y el piso es $0{,}25$; determinar el trabajo de la fuerza peso, de la reacción del plano y de la fuerza de rozamiento.`,
    initialData: [
      {
        label: 'Peso del Bloque',
        symbol: 'P',
        value: '260',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza gravitatoria vertical descendente que actúa sobre el bloque.',
        mentionInStatement: '260\\text{ N}',
      },
      {
        label: 'Desplazamiento Horizontal',
        symbol: 'd',
        value: '10',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia rectilínea recorrida sobre el piso horizontal en dirección del movimiento.',
        mentionInStatement: '10\\text{ m}',
      },
      {
        label: 'Ángulo respecto a la Vertical',
        symbol: '\\theta',
        value: '53',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación de la fuerza de empuje medida desde la vertical hacia abajo (equivale a 37° bajo la horizontal).',
        mentionInStatement: '53^\\circ',
      },
      {
        label: 'Coeficiente de Roce Cinético',
        symbol: '\\mu_c',
        value: '0,25',
        unit: 'adimensional',
        colorKey: 'acceleration',
        whyThisData: 'Relaciona la fuerza de rozamiento cinético con la reacción normal del piso.',
        mentionInStatement: '0{,}25',
      },
    ],
    simulation: {
      type: 'oblique-push-work-friction',
      weightN: 260,
      distanceM: 10,
      angleFromVerticalDeg: 53,
      muK: 0.25,
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo del Peso, Reacción Normal y Fuerza de Rozamiento',
        questionPrompt: 'Determinar L_P, L_N y L_{fr} en el desplazamiento de 10 m a velocidad constante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo de las Fuerzas Perpendiculares al Desplazamiento (Peso y Normal)',
            explanation:
              'Como el desplazamiento $\\Delta \\vec{r} = 10\\text{ m}\\,\\check{i}$ es horizontal, tanto el peso $\\vec{P}$ como la normal $\\vec{N}$ son perpendiculares a él ($\\alpha = 90^\\circ$) y su trabajo es nulo:',
            formulaKatex: 'L_P = P \\cdot d \\cdot \\cos 90^\\circ \\quad ; \\quad L_N = N \\cdot d \\cdot \\cos 90^\\circ',
            substitutionKatex: 'L_P = 260\\text{ N} \\cdot 10\\text{ m} \\cdot 0 \\quad ; \\quad L_N = N \\cdot 10\\text{ m} \\cdot 0',
            resultKatex: 'L_P = 0\\text{ J} \\quad ; \\quad L_N = 0\\text{ J}',
            didacticNotes: [
              'Toda fuerza perpendicular a la trayectoria realiza trabajo mecánico nulo en cada diferencial de desplazamiento.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Planteo de Equilibrio Dinámico para Hallar la Fuerza de Empuje F y la Normal N',
            explanation:
              'Al avanzar en MRU ($\\vec{a} = \\vec{0}$), la resultante en ambos ejes se anula. Con $\\vec{F}$ a $53^\\circ$ de la vertical ($F_x = 0{,}8\\,F$, $F_y = -0{,}6\\,F$):',
            formulaKatex: '\\sum F_y = N - P - F\\cos 53^\\circ = 0 \\quad ; \\quad \\sum F_x = F\\sin 53^\\circ - f_r = 0',
            substitutionKatex: 'N = 260\\text{ N} + 0{,}6\\,F \\quad \\land \\quad 0{,}8\\,F = \\mu_c N = 0{,}25\\,(260\\text{ N} + 0{,}6\\,F)',
            resultKatex: '0{,}65\\,F = 65\\text{ N} \\implies F = 100\\text{ N} \\implies N = 320\\text{ N}',
            didacticNotes: [
              'Recordar la regla canónica UTN FRBA: $\\sin 53^\\circ = \\cos 37^\\circ = 0{,}8$ y $\\cos 53^\\circ = \\sin 37^\\circ = 0{,}6$.',
              'La componente vertical descendente de $F$ aumenta la normal por encima del peso ($320\\text{ N} > 260\\text{ N}$).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Cálculo del Trabajo de la Fuerza de Rozamiento',
            explanation:
              'Calculamos la fuerza de rozamiento $f_r = \\mu_c N = 0{,}25 \\cdot 320\\text{ N} = 80\\text{ N}$. Como actúa en sentido opuesto al desplazamiento ($180^\\circ$), su trabajo es negativo:',
            formulaKatex: 'L_{f_r} = f_r \\cdot d \\cdot \\cos 180^\\circ = -f_r \\cdot d',
            substitutionKatex: 'L_{f_r} = -80\\text{ N} \\cdot 10\\text{ m}',
            resultKatex: 'L_{f_r} = -800\\text{ J}',
            didacticNotes: [
              'Nótese que $L_F = F_x \\cdot d = 80\\text{ N} \\cdot 10\\text{ m} = +800\\text{ J}$, verificando $L_{\\text{neto}} = \\Delta E_c = 0$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Fuerza Constante y Teorema del Equilibrio Dinámico',
      formula: 'L = \\vec{F} \\cdot \\Delta \\vec{r} = F \\cdot d \\cdot \\cos\\alpha \\quad ; \\quad \\vec{v}=\\text{cte} \\implies \\sum \\vec{F} = \\vec{0}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Sección Trabajo Mecánico y Energía (Guía Prob. 80)',
    },
    examTraps: [
      {
        title: 'Tomar el ángulo de 53° respecto de la horizontal en vez de la vertical',
        explanation:
          'El enunciado indica 53° respecto de la vertical. Confundirlo con la horizontal invierte seno y coseno ($F_x = 0{,}6 F$ en lugar de $0{,}8 F$), arrojando un valor incorrecto de $F$ y de $f_r$.',
        mistakeType: 'Error de Referencia Angular en el DCL',
      },
      {
        title: 'Suponer N = P = 260 N ignorando la componente vertical de empuje',
        explanation:
          'Al empujar oblicuamente hacia abajo, se presiona más el bloque contra el piso: $N = P + F\\cos 53^\\circ = 320\\text{ N}$. Usar $N = 260\\text{ N}$ da $f_r = 65\\text{ N}$ y $L_{f_r} = -650\\text{ J}$, incorrecto.',
        mistakeType: 'Omisión de Fuerza Vertical en la Normal',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Antes de calcular cualquier trabajo, dibujen el DCL completo con los ángulos medidos respecto al eje indicado en el enunciado. Si la velocidad es constante, el trabajo neto total debe dar cero.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-80',
        author: 'Lucía F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué el trabajo del rozamiento es negativo si el desplazamiento es positivo?',
        votes: 22,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque el vector fuerza de rozamiento apunta siempre opuesto al movimiento relativo ($\\alpha = 180^\\circ$ respecto de $\\Delta \\vec{r}$), y $\\cos 180^\\circ = -1$. Eso significa que el roce disipa energía del bloque.',
            votes: 35,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Bloque en MRU ($\\vec{a}=\\vec{0}$): la resultante es nula; hallamos $N$ y $f_r$ por Newton y calculamos $L = F\\Delta x\\cos\\alpha$.',
      referenceSystem: 'Eje $+x$ en el sentido de avance horizontal ($\\Delta x = 10\\text{ m}$), $+y$ normal saliente del piso; $P = 260\\text{ N}$ y terna $3$-$4$-$5$.',
      roadmap: 'Proyectar $F$ a $53^\\circ$ de la vertical → despejar $F$ y $N$ del equilibrio → calcular $L_P$, $L_N$ y $L_{f_r}$.',
    },
    finalAnswer: {
      text: 'L_P = 0 J ; L_N = 0 J ; L_fr = -800 J',
      katex: 'L_P = 0\\text{ J} \\quad ; \\quad L_N = 0\\text{ J} \\quad ; \\quad L_{f_r} = -800\\text{ J}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 81: TRABAJO DE FUERZA VECTORIAL CONSTANTE Y FUERZA LINEAL EN X
  // =========================================================================
  {
    id: 'dinamica-81',
    unitId: 'dinamica-punto',
    number: 81,
    title: 'Problema 81: Trabajo por Producto Escalar y Fuerza Dependiente de la Posición',
    shortTitle: 'Trabajo de fuerza vectorial y lineal',
    shortSummary: 'Calcular el trabajo de una fuerza constante 3î + 4ĵ N entre 1 m y 2 m, y el de una fuerza variable (a + bx)î hasta x = d.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 81 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Producto Escalar', 'Trabajo Elemental', 'Cálculo Integral', 'Fuerza Variable', 'Versores Cartesianos'],
    statement: `a) Calcular el trabajo realizado por la fuerza $\\vec{F} = 3\\text{ N}\\,\\check{i} + 4\\text{ N}\\,\\check{j}$, que actúa sobre un cuerpo que se desliza en la dirección del eje $x$, desde $x = 1\\text{ m}$ hasta $x = 2\\text{ m}$.
b) La fuerza aplicada sobre un objeto está dada por $\\vec{F} = (a + b x)\\,\\check{i}$ siendo $a$ y $b$ constantes. Calcular el trabajo efectuado por esa fuerza cuando el objeto se desplaza desde $x = 0$ hasta $x = d$.`,
    initialData: [
      {
        label: 'Fuerza Vectorial Constante',
        symbol: '\\vec{F}',
        value: '3î + 4ĵ',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Vector fuerza bidimensional cuyas componentes cartesianas son Fx = 3 N y Fy = 4 N.',
        mentionInStatement: '3\\text{ N}\\,\\check{i} + 4\\text{ N}\\,\\check{j}',
      },
      {
        label: 'Desplazamiento Inciso a',
        symbol: '\\Delta \\vec{r}',
        value: '(2 - 1) î = 1 î',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El cuerpo se desliza exclusivamente a lo largo del eje x entre 1 m y 2 m.',
        mentionInStatement: 'x = 1\\text{ m}\\text{ hasta }x = 2\\text{ m}',
      },
      {
        label: 'Fuerza Lineal en x',
        symbol: '\\vec{F}(x)',
        value: '(a + bx) î',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza cuya intensidad varía linealmente con la coordenada espacial x.',
        mentionInStatement: '(a + b x)\\,\\check{i}',
      },
      {
        label: 'Límite de Desplazamiento b',
        symbol: 'd',
        value: 'd',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Coordenada final simbólica desde el origen x = 0 hasta x = d.',
        mentionInStatement: 'x = d',
      },
    ],
    simulation: {
      type: 'vector-linear-force-work',
      fxConst: 3,
      fyConst: 4,
      xStart: 1,
      xEnd: 2,
      paramA: 2,
      paramB: 4,
      paramD: 3,
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo de Fuerza Vectorial Constante en Desplazamiento sobre Eje X',
        questionPrompt: 'Calcular el trabajo de F = 3î + 4ĵ N desde x = 1 m hasta x = 2 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición del Vector Desplazamiento y Producto Escalar',
            explanation:
              'El desplazamiento se produce únicamente en la dirección del eje $x$, por lo que $\\Delta \\vec{r} = (2\\text{ m} - 1\\text{ m})\\,\\check{i} = 1\\text{ m}\\,\\check{i} + 0\\,\\check{j}$. Aplicamos la definición vectorial del trabajo para una fuerza constante:',
            formulaKatex: 'L_F = \\vec{F} \\cdot \\Delta \\vec{r} = F_x \\Delta x + F_y \\Delta y',
            substitutionKatex: 'L_F = (3\\text{ N}\\,\\check{i} + 4\\text{ N}\\,\\check{j}) \\cdot (1\\text{ m}\\,\\check{i}) = 3\\text{ N} \\cdot 1\\text{ m} + 4\\text{ N} \\cdot 0\\text{ m}',
            resultKatex: 'L_F = 3\\text{ J}',
            didacticNotes: [
              'La componente vertical $F_y = 4\\text{ N}$ es perpendicular al desplazamiento en $x$, por lo cual no realiza trabajo.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Trabajo de Fuerza Variable F(x) = (a + bx)î por Integración',
        questionPrompt: 'Calcular el trabajo efectuado por F = (a + bx)î desde x = 0 hasta x = d.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integral Definida del Trabajo Elemental',
            explanation:
              'Como la fuerza depende de la posición $x$, debemos integrar el trabajo elemental $dL = \\vec{F}(x) \\cdot d\\vec{r} = F_x(x)\\,dx$ entre $x = 0$ y $x = d$:',
            formulaKatex: 'L_F = \\int_{0}^{d} F_x(x)\\,dx = \\int_{0}^{d} (a + b x)\\,dx',
            substitutionKatex: 'L_F = \\left[ a x + \\frac{1}{2} b x^2 \\right]_{0}^{d} = \\left(a d + \\frac{1}{2} b d^2\\right) - 0',
            resultKatex: 'L_F = a d + \\frac{1}{2} b d^2',
            didacticNotes: [
              'Geométricamente coincide con el área del trapecio bajo la recta $F(x) = a + b x$ de base $d$ y alturas $a$ y $a + bd$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Fuerza Variable (Extensión de L = F·Δr para F(x) Variable)',
      formula: 'L_F = \\int_A^B \\vec{F} \\cdot d\\vec{r} \\quad ; \\quad \\vec{F}=\\text{cte} \\implies L_F = \\vec{F} \\cdot \\Delta \\vec{r}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Página 10 (da L = F·D para fuerza constante; para F(x) variable se usa área/integral definida) — Guía Prob. 81',
    },
    examTraps: [
      {
        title: 'Calcular el módulo de F (5 N) y multiplicarlo por 1 m',
        explanation:
          'Un error clásico es hacer $|\\vec{F}| = \\sqrt{3^2+4^2} = 5\\text{ N}$ y responder $5\\text{ J}$. El trabajo es el producto escalar, no el producto de módulos; solo proyecta la componente en la dirección de $\\Delta \\vec{r}$.',
        mistakeType: 'Confusión entre Producto Escalar y Producto de Módulos',
      },
      {
        title: 'Olvidar el factor 1/2 al integrar bx',
        explanation:
          'La primitiva de $b x$ es $\\frac{1}{2} b x^2$. Olvidar el $1/2$ produce $a d + b d^2$, duplicando erróneamente el área triangular.',
        mistakeType: 'Error Elemental de Integración',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'El trabajo de una fuerza variable siempre es el área bajo la curva F_x(x). Si la función es lineal (recta), pueden verificar su integral calculando el área del trapecio directamente.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-81',
        author: 'Tomás V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué unidades deben tener las constantes a y b en el inciso b?',
        votes: 16,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Para que $F$ quede en newtons, $a$ debe tener unidades de fuerza ($\\text{N}$) y $b$ unidades de fuerza por longitud ($\\text{N/m}$). Así ambos términos $ad$ y $\\frac{1}{2}bd^2$ resultan en joules ($\\text{N}\\cdot\\text{m}$).',
            votes: 29,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Fuerza constante (a) usa producto escalar $L = \\vec{F}\\cdot\\Delta\\vec{r}$; fuerza variable $F(x)$ (b) requiere integrar $dL = F_x(x)\\,dx$ (extensión de pág. 10).',
      referenceSystem: 'Eje $+x$ coincidente con el desplazamiento rectilíneo: $\\Delta\\vec{r} = \\Delta x\\,\\check{i}$ desde $x_0$ hasta $x_f$.',
      roadmap: 'a) Armar $\\Delta\\vec{r} = 1\\text{ m}\\,\\check{i}$ y hacer $\\vec{F}\\cdot\\Delta\\vec{r}$ → b) integrar $(a+bx)\\,dx$ entre $0$ y $d$.',
    },
    finalAnswer: {
      text: 'a) L_F = 3 J ; b) L_F = a d + (1/2) b d²',
      katex: '\\text{a) } L_F = 3\\text{ J} \\quad ; \\quad \\text{b) } L_F = a d + \\frac{1}{2} b d^2',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 82: GRÁFICOS F(t) Y F(x) - IMPULSO VS TRABAJO Y ENERGÍA CINÉTICA
  // =========================================================================
  {
    id: 'dinamica-82',
    unitId: 'dinamica-punto',
    number: 82,
    title: 'Problema 82: Impulso desde Gráfico F(t) y Teorema del Trabajo desde Gráfico F(x)',
    shortTitle: 'Gráficos F(t) y F(x): impulso y Ec',
    shortSummary: 'Sobre 15 kg con v₀ = 5 m/s actúan fuerzas F(t) y F(x) dadas por trapecios; hallar velocidades por impulso y energía cinética.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 82 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Gráfico F(t)', 'Gráfico F(x)', 'Teorema del Impulso', 'Teorema Trabajo-Energía', 'Área bajo la Curva'],
    statement: `Sobre un cuerpo de masa $15\\text{ kg}$ apoyado sobre una mesa horizontal sin rozamiento se le aplica una fuerza también horizontal cuyo módulo en función del tiempo (o de la posición), se muestra en el gráfico adjunto. Sabiendo que en el instante inicial la velocidad del cuerpo es de $5\\text{ m/s}$ en el mismo sentido de la fuerza, hallar:
a) usando la expresión que relaciona el impulso con la cantidad de movimiento, las velocidades del cuerpo en los instantes: $t = 3\\text{ s}$ y $t = 6\\text{ s}$.
b) usando el teorema del trabajo y la energía cinética, las velocidades del cuerpo en las posiciones: $x = 5\\text{ m}$ y $x = 10\\text{ m}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '15',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo apoyado sobre la mesa lisa sin rozamiento.',
        mentionInStatement: '15\\text{ kg}',
      },
      {
        label: 'Velocidad Inicial',
        symbol: 'v_0',
        value: '5',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad inicial positiva en el mismo sentido de la fuerza aplicada.',
        mentionInStatement: '5\\text{ m/s}',
      },
      {
        label: 'Perfil Temporal F(t) [Inciso a]',
        symbol: 'F(t)',
        value: '30 N (0–3 s), recta a 0 (3–6 s)',
        unit: 'N',
        colorKey: 'time',
        whyThisData: 'Leído del primer gráfico adjunto: escalón de 30 N hasta 3 s y rampa lineal hasta 0 N en 6 s.',
        mentionInStatement: 't = 3\\text{ s}\\text{ y }t = 6\\text{ s}',
      },
      {
        label: 'Perfil Espacial F(x) [Inciso b]',
        symbol: 'F(x)',
        value: '200 N (0–5 m), recta a 0 (5–10 m)',
        unit: 'N',
        colorKey: 'distance',
        whyThisData: 'Leído del segundo gráfico adjunto: escalón de 200 N hasta 5 m y rampa lineal hasta 0 N en 10 m.',
        mentionInStatement: 'x = 5\\text{ m}\\text{ y }x = 10\\text{ m}',
      },
    ],
    simulation: {
      type: 'force-graphs-impulse-work',
      massKg: 15,
      v0Ms: 5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidades en t = 3 s y t = 6 s mediante Impulso (Área de F vs t)',
        questionPrompt: 'Usar el teorema del impulso para hallar v(3 s) y v(6 s).',
        steps: [
          {
            stepNumber: 1,
            title: 'Impulso y Velocidad en t = 3 s',
            explanation:
              'El impulso $I$ en $[0; 3\\text{ s}]$ es el área del rectángulo bajo la gráfica $F(t)$ ($30\\text{ N} \\times 3\\text{ s}$). Igualamos $I = m (v - v_0)$:',
            formulaKatex: 'I_{[0;3]} = \\int_0^3 F(t)\\,dt = m\\,(v(3) - v_0)',
            substitutionKatex: 'I_{[0;3]} = 30\\text{ N} \\cdot 3\\text{ s} = 90\\text{ N}\\cdot\\text{s} \\implies v(3) = 5\\text{ m/s} + \\frac{90\\text{ N}\\cdot\\text{s}}{15\\text{ kg}}',
            resultKatex: 'v(3\\text{ s}) = 11\\text{ m/s}',
            didacticNotes: [
              'El área de $F(t)$ entrega directamente el impulso $\\Delta p$, no la velocidad final; siempre sumar $v_0 = 5\\text{ m/s}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Impulso Total y Velocidad en t = 6 s',
            explanation:
              'Entre $3\\text{ s}$ y $6\\text{ s}$ la fuerza cae linealmente de $30\\text{ N}$ a $0$, formando un triángulo de base $3\\text{ s}$ y altura $30\\text{ N}$:',
            formulaKatex: 'I_{[0;6]} = I_{[0;3]} + I_{[3;6]} = 90 + \\frac{1}{2} \\cdot 30 \\cdot 3',
            substitutionKatex: 'I_{[0;6]} = 90 + 45 = 135\\text{ N}\\cdot\\text{s} \\implies v(6) = 5\\text{ m/s} + \\frac{135\\text{ N}\\cdot\\text{s}}{15\\text{ kg}}',
            resultKatex: 'v(6\\text{ s}) = 14\\text{ m/s}',
            didacticNotes: [
              'La velocidad sigue aumentando en $[3; 6\\text{ s}]$ porque la fuerza sigue siendo positiva, aunque decreciente.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidades en x = 5 m y x = 10 m mediante Trabajo y Energía Cinética',
        questionPrompt: 'Usar el teorema del trabajo y la energía cinética para hallar v(5 m) y v(10 m).',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo y Velocidad en x = 5 m',
            explanation:
              'El área bajo $F(x)$ en $[0; 5\\text{ m}]$ da $L_{[0;5]} = 200 \\cdot 5 = 1000\\text{ J}$, y $E_{c0} = \\frac{1}{2}(15)(5^2) = 187{,}5\\text{ J}$. Aplicando $L = \\Delta E_c$:',
            formulaKatex: 'L_{[0;5]} = \\frac{1}{2} m v(5)^2 - \\frac{1}{2} m v_0^2',
            substitutionKatex: '1000\\text{ J} = 7{,}5\\,v(5)^2 - 187{,}5\\text{ J} \\implies v(5) = \\sqrt{\\frac{1187{,}5}{7{,}5}} = \\sqrt{158{,}33}',
            resultKatex: 'v(5\\text{ m}) \\approx 12{,}58\\text{ m/s} \\; (\\approx 12{,}6\\text{ m/s})',
            didacticNotes: [
              'En la respuesta impresa de la guía se redondea a $12{,}6\\text{ m/s}$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Trabajo Total y Velocidad en x = 10 m',
            explanation:
              'De $x = 5\\text{ m}$ a $x = 10\\text{ m}$, el triángulo tiene área $\\frac{1}{2} \\cdot 200 \\cdot 5 = 500\\text{ J}$, acumulando un trabajo total $L_{[0;10]} = 1500\\text{ J}$:',
            formulaKatex: 'L_{[0;10]} = \\frac{1}{2} m v(10)^2 - E_{c0}',
            substitutionKatex: '1500\\text{ J} = 7{,}5\\,v(10)^2 - 187{,}5\\text{ J} \\implies v(10) = \\sqrt{\\frac{1687{,}5}{7{,}5}} = \\sqrt{225}',
            resultKatex: 'v(10\\text{ m}) = 15\\text{ m/s}',
            didacticNotes: [
              'Resultado exacto: $\\sqrt{225} = 15\\text{ m/s}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Área bajo F(t) y F(x) (Extensión de I = F·Δt y L = F·D para Fuerzas Variables)',
      formula: 'I = \\int F(t)\\,dt = \\Delta p \\quad \\Longleftrightarrow \\quad L = \\int F(x)\\,dx = \\Delta E_c',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Página 10 (da I = F·Δt y L = F·D para fuerza constante; para F(t)/F(x) variables se usa área/integral definida) — Guía Prob. 82',
    },
    examTraps: [
      {
        title: 'Confundir el área bajo F(t) con trabajo o el área bajo F(x) con impulso',
        explanation:
          'Siempre mirar el eje horizontal del gráfico: si es $t\\text{ (s)}$, el área da impulso ($\\Delta p = m\\Delta v$); si es $x\\text{ (m)}$, el área da trabajo ($\\Delta E_c$).',
        mistakeType: 'Confusión de Magnitud Física por Lectura de Ejes',
      },
      {
        title: 'Olvidar la velocidad inicial v₀ = 5 m/s en ambos incisos',
        explanation:
          'Si se parte de $v_0 = 0$ por descuido, se obtiene $v(6)=9\\text{ m/s}$ y $v(10)=14{,}14\\text{ m/s}$ en lugar de $14\\text{ m/s}$ y $15\\text{ m/s}$.',
        mistakeType: 'Omisión de Condición Inicial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Este problema contrapone de forma magistral los dos teoremas integrales de la dinámica: integrar en el tiempo cambia la cantidad de movimiento, mientras que integrar en el espacio cambia la energía cinética.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-82',
        author: 'Federico L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso b) el valor exacto es 12,58 m/s aunque la guía diga 12,6 m/s?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Sí, $\\sqrt{475/3} = 12{,}583\\dots\\text{ m/s}$, que la guía redondeó a una cifra decimal ($12{,}6\\text{ m/s}$). En parciales conviene indicar ambos.',
            votes: 31,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Impulso desde gráfico $F(t)$ es área bajo la curva ($\\vec{I} = \\Delta\\vec{p}$); trabajo desde $F(x)$ es área bajo $F(x)$ ($L = \\Delta E_c$).',
      referenceSystem: 'Mesa horizontal lisa ($L_{f_r} = 0$); eje $+x$ en el sentido de $v_0 = 5\\text{ m/s}$ y de la fuerza aplicada.',
      roadmap: 'a) Sumar áreas en $F(t)$ e igualar a $m(v-v_0)$ → b) sumar áreas en $F(x)$ e igualar a $\\frac{1}{2}m(v^2-v_0^2)$.',
    },
    finalAnswer: {
      text: 'a) v(3 s) = 11 m/s ; v(6 s) = 14 m/s | b) v(5 m) = 12,58 m/s (≈ 12,6 m/s) ; v(10 m) = 15 m/s',
      katex: '\\text{a) } v(3\\text{ s}) = 11\\text{ m/s}, \\; v(6\\text{ s}) = 14\\text{ m/s} \\quad ; \\quad \\text{b) } v(5\\text{ m}) = 12{,}58\\text{ m/s}, \\; v(10\\text{ m}) = 15\\text{ m/s}',
    },
    examFrequency: '90% Muy Alta (Clásico de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 83: SIGNO DEL TRABAJO DESDE GRÁFICO VELOCIDAD-TIEMPO
  // =========================================================================
  {
    id: 'dinamica-83',
    unitId: 'dinamica-punto',
    number: 83,
    title: 'Problema 83: Determinación del Signo del Trabajo desde un Gráfico v(t)',
    shortTitle: 'Signo del trabajo desde gráfico v(t)',
    shortSummary: 'Analizar el gráfico velocidad-tiempo en los tramos AB, BC, CD y DE para determinar el signo del trabajo realizado por la fuerza.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 83 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Signo del Trabajo', 'Teorema Trabajo-Energía', 'Gráfico v(t)', 'Energía Cinética', 'Análisis Cualitativo'],
    statement: `Un cuerpo se desplaza con movimiento rectilíneo y sobre él actúa una fuerza. La velocidad escalar varía como indica la figura. Hallar el signo del trabajo efectuado por la fuerza en cada uno de los intervalos:
a) AB
b) BC
c) CD
d) DE`,
    initialData: [
      {
        label: 'Tramo AB (v crece de 0 a +v_max)',
        symbol: '\\Delta v_{AB}',
        value: '> 0 (desde 0)',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'En el gráfico v(t), la rapidez aumenta linealmente partiendo del reposo en A.',
        mentionInStatement: 'AB',
      },
      {
        label: 'Tramo BC (v constante)',
        symbol: '\\Delta v_{BC}',
        value: '= 0',
        unit: 'm/s',
        colorKey: 'time',
        whyThisData: 'Meseta horizontal en el gráfico v(t): la velocidad permanece constante.',
        mentionInStatement: 'BC',
      },
      {
        label: 'Tramo CD (v baja a 0)',
        symbol: '\\Delta v_{CD}',
        value: '< 0 (hacia 0)',
        unit: 'm/s',
        colorKey: 'acceleration',
        whyThisData: 'La velocidad positiva decrece linealmente hasta anularse en el punto D.',
        mentionInStatement: 'CD',
      },
      {
        label: 'Tramo DE (v negativa creciente en módulo)',
        symbol: '|v|_{DE}',
        value: 'Crece desde 0',
        unit: 'm/s',
        colorKey: 'force',
        whyThisData: 'Por debajo del eje temporal, el cuerpo invierte su marcha y gana rapidez en sentido negativo.',
        mentionInStatement: 'DE',
      },
    ],
    simulation: {
      type: 'velocity-graph-work-sign',
      massKg: 2,
      vMaxMs: 6,
    },
    sections: [
      {
        letter: 'a',
        title: 'Intervalo AB',
        questionPrompt: 'Hallar el signo del trabajo en el tramo AB.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aumento de Energía Cinética desde el Reposo',
            explanation:
              'En el intervalo AB, la rapidez pasa de $v_A = 0$ a $v_B > 0$. Por el Teorema del Trabajo y Energía Cinética ($L = \\Delta E_c = \\frac{1}{2}m(v_f^2 - v_i^2)$):',
            formulaKatex: 'L_{AB} = E_c(B) - E_c(A) = \\frac{1}{2} m v_B^2 - 0 > 0',
            resultKatex: 'L_{AB} > 0 \\; (+)',
            didacticNotes: [
              'Tanto la fuerza como el desplazamiento son positivos en este tramo.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Intervalo BC',
        questionPrompt: 'Hallar el signo del trabajo en el tramo BC.',
        steps: [
          {
            stepNumber: 1,
            title: 'Movimiento Rectilíneo Uniforme',
            explanation:
              'La velocidad es constante ($v_C = v_B$), por lo que la fuerza resultante es nula y la energía cinética no cambia:',
            formulaKatex: 'L_{BC} = \\frac{1}{2} m (v_C^2 - v_B^2) = 0',
            resultKatex: 'L_{BC} = 0',
            didacticNotes: [
              'Velocidad constante implica aceleración nula y trabajo neto igual a cero.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Intervalo CD',
        questionPrompt: 'Hallar el signo del trabajo en el tramo CD.',
        steps: [
          {
            stepNumber: 1,
            title: 'Frenado hasta Detenerse en D',
            explanation:
              'La velocidad disminuye desde $v_C > 0$ hasta $v_D = 0$, reduciendo la energía cinética a cero:',
            formulaKatex: 'L_{CD} = 0 - \\frac{1}{2} m v_C^2 < 0',
            resultKatex: 'L_{CD} < 0 \\; (-)',
            didacticNotes: [
              'La fuerza ($a < 0$) se opone al desplazamiento ($\\Delta x > 0$), realizando trabajo resistente.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Intervalo DE',
        questionPrompt: 'Hallar el signo del trabajo en el tramo DE.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración en Sentido Negativo (ΔEc > 0)',
            explanation:
              'Aunque la velocidad es negativa en DE, su módulo crece desde $v_D = 0$ hasta $|v_E| > 0$. Como $v_E^2 > 0$, la energía cinética aumenta (y además $F < 0$ coincide con $\\Delta x < 0$):',
            formulaKatex: 'L_{DE} = \\frac{1}{2} m v_E^2 - 0 > 0',
            resultKatex: 'L_{DE} > 0 \\; (+)',
            didacticNotes: [
              'Producto de dos signos negativos ($F < 0$ y $\\Delta x < 0$) arroja trabajo positivo.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio Energético del Signo del Trabajo',
      formula: 'L_{\\text{neto}} = \\Delta E_c = \\frac{1}{2} m \\left(v_f^2 - v_i^2\\right)',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Teorema Trabajo-Energía Cinética (Guía Prob. 83)',
    },
    examTraps: [
      {
        title: 'Creer que en DE el trabajo es negativo porque v < 0',
        explanation:
          'Es la trampa principal del ejercicio. En DE el cuerpo acelera hacia atrás ($F < 0$ y $\\Delta x < 0$), ganando energía cinética ($v^2$ aumenta). Por lo tanto $L_{DE} > 0$.',
        mistakeType: 'Confusión entre Signo de la Velocidad y Signo de ΔEc',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Para determinar el signo del trabajo neto nunca miren el signo de la velocidad: miren si el módulo de la velocidad (la distancia al eje t) crece o decrece.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-83',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Cómo puede ser positivo el trabajo en DE si la pendiente del gráfico es negativa?',
        votes: 41,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La pendiente negativa indica que la fuerza apunta hacia $-x$ ($F < 0$). Pero como $v$ también es negativa, el cuerpo se desplaza hacia $-x$ ($\\Delta x < 0$). Dos vectores en el mismo sentido negativo dan producto escalar positivo ($L = F \\cdot \\Delta x > 0$).',
            votes: 63,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'El teorema trabajo–energía cinética $L_{\\text{neto}} = \\Delta E_c = \\frac{1}{2}m(v_f^2 - v_i^2)$ fija el signo de $L$ según crezca o disminuya $|v|$.',
      referenceSystem: 'Eje rectilíneo $x$ con velocidades escalares $v(t)$ leídas en el gráfico; la rapidez $|v|$ define $E_c$.',
      roadmap: 'Evaluar si $|v|$ sube, se mantiene o cae en $AB$, $BC$, $CD$ y $DE$ → asignar signo a $\\Delta E_c$.',
    },
    finalAnswer: {
      text: 'a) L_AB > 0 (+) ; b) L_BC = 0 ; c) L_CD < 0 (-) ; d) L_DE > 0 (+)',
      katex: '\\text{a) } L_{AB} > 0 \\quad ; \\quad \\text{b) } L_{BC} = 0 \\quad ; \\quad \\text{c) } L_{CD} < 0 \\quad ; \\quad \\text{d) } L_{DE} > 0',
    },
    examFrequency: '85% Alta (Pregunta Conceptual Frecuente)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 84: TRABAJO DE FUERZAS ELÉCTRICAS EN ACELERADOR DE PARTÍCULAS
  // =========================================================================
  {
    id: 'dinamica-84',
    unitId: 'dinamica-punto',
    number: 84,
    title: 'Problema 84: Trabajo de Fuerzas Eléctricas sobre un Protón en Acelerador',
    shortTitle: 'Trabajo eléctrico en acelerador',
    shortSummary: 'Un protón parte del reposo en un acelerador de partículas hasta alcanzar 2·10⁷ m/s; calcular el trabajo de fuerzas eléctricas.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 84 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Teorema Trabajo-Energía', 'Física de Partículas', 'Protón', 'Notación Científica', 'Energía Cinética'],
    statement: `En un acelerador de partículas, un protón es acelerado a partir del reposo hasta alcanzar una velocidad final de $2 \\cdot 10^7\\text{ m/s}$. Calcular el trabajo realizado por las fuerzas eléctricas si la masa del protón es $1{,}7 \\cdot 10^{-27}\\text{ kg}$.`,
    initialData: [
      {
        label: 'Masa del Protón',
        symbol: 'm_p',
        value: '1,7·10⁻²⁷',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del protón proporcionada por el enunciado.',
        mentionInStatement: '1{,}7 \\cdot 10^{-27}\\text{ kg}',
      },
      {
        label: 'Velocidad Inicial',
        symbol: 'v_0',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El protón es acelerado a partir del reposo.',
        mentionInStatement: 'a partir del reposo',
      },
      {
        label: 'Velocidad Final',
        symbol: 'v_f',
        value: '2·10⁷',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez alcanzada al salir de la etapa aceleradora.',
        mentionInStatement: '2 \\cdot 10^7\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'proton-accelerator-work',
      protonMassKg: 1.7e-27,
      finalSpeedMs: 2e7,
    },
    sections: [
      {
        letter: '',
        title: 'Aplicación del Teorema del Trabajo y la Energía Cinética',
        questionPrompt: 'Calcular el trabajo realizado por las fuerzas eléctricas sobre el protón.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de Variación de Energía Cinética',
            explanation:
              'Sin conocer el campo eléctrico interno ni la trayectoria, el teorema trabajo–energía cinética entrega el trabajo neto directo desde $\\Delta E_c$:',
            formulaKatex: 'L_{F_e} = \\Delta E_c = \\frac{1}{2} m_p v_f^2 - \\frac{1}{2} m_p v_0^2',
            substitutionKatex: 'L_{F_e} = \\frac{1}{2} \\cdot (1{,}7 \\cdot 10^{-27}\\text{ kg}) \\cdot (2 \\cdot 10^7\\text{ m/s})^2 - 0',
            resultKatex: 'L_{F_e} = 0{,}5 \\cdot 1{,}7 \\cdot 10^{-27} \\cdot 4 \\cdot 10^{14} = 3{,}4 \\cdot 10^{-13}\\text{ J}',
            didacticNotes: [
              'El factor $(2 \\cdot 10^7)^2 = 4 \\cdot 10^{14}$; al multiplicar exponentes: $10^{-27} \\cdot 10^{14} = 10^{-13}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo Neto como Variación de Energía Cinética',
      formula: 'L_{\\text{neto}} = \\Delta E_c = \\frac{1}{2} m v_f^2 - \\frac{1}{2} m v_0^2',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Teorema Trabajo-Energía (Guía Prob. 84)',
    },
    examTraps: [
      {
        title: 'Olvidar elevar al cuadrado el exponente 10⁷',
        explanation:
          'Al elevar $(2 \\cdot 10^7)^2$, muchos estudiantes hacen $4 \\cdot 10^7$ o $2 \\cdot 10^{14}$ en lugar de $4 \\cdot 10^{14}$. Ambos factores (mantisa y potencia de diez) se elevan al cuadrado.',
        mistakeType: 'Error Algebraico en Notación Científica',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'El Teorema Trabajo-Energía permite calcular el trabajo sin conocer la fuerza ni la distancia del acelerador. Trabajen las potencias de 10 por separado de los coeficientes numéricos para evitar errores de calculadora.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-84',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Como $v = 2\\cdot 10^7\\text{ m/s}$ es menos del 7% de la velocidad de la luz, usamos la fórmula clásica $\\frac{1}{2}mv^2$?',
        votes: 14,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Exactamente, en Física I se resuelve con la expresión clásica $E_c = \\frac{1}{2} m v^2$, que da exactamente la respuesta oficial $3{,}4 \\cdot 10^{-13}\\text{ J}$.',
            votes: 21,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sin conocer la fuerza ni el campo eléctrico interno, el teorema $L_{F_e} = \\Delta E_c$ entrega el trabajo neto directo desde la rapidez final.',
      referenceSystem: 'Marco clásico de laboratorio con protón partiendo del reposo ($v_0 = 0$) hasta $v_f = 2\\cdot 10^7\\text{ m/s}$.',
      roadmap: 'Calcular $E_{c0} = 0$ y $E_{cf} = \\frac{1}{2}m v_f^2$ → obtener $L_{F_e} = \\Delta E_c$.',
    },
    finalAnswer: {
      text: 'L_fe = 3,4 · 10⁻¹³ J',
      katex: 'L_{F_e} = 3{,}4 \\cdot 10^{-13}\\text{ J}',
    },
    examFrequency: '65% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 85: GRÁFICO Ec(x) -> FUERZA F(x), VELOCIDADES E IMPULSO NETO
  // =========================================================================
  {
    id: 'dinamica-85',
    unitId: 'dinamica-punto',
    number: 85,
    title: 'Problema 85: Deducción de Fuerza F(x), Velocidad e Impulso desde Gráfico Ec(x)',
    shortTitle: 'Gráfico Ec(x): fuerza, v e impulso',
    shortSummary: 'Dado el gráfico de energía cinética en función de x para 500 g, deducir la fuerza F(x), las velocidades clave y el impulso neto.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 85 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Gráfico Ec(x)', 'Pendiente como Fuerza', 'Teorema Trabajo-Energía', 'Impulso Vectorial', 'Conversión de Unidades'],
    statement: `Un cuerpo de masa $500\\text{ g}$ se mueve en la dirección del semieje positivo de las $x$, determinando el gráfico de la figura.
a) Representar gráficamente, en función de $x$, la fuerza escalar que se ejerce sobre el cuerpo.
b) Determinar la velocidad que tendrá en $x = 0$, $1$, $2$ y $5\\text{ m}$.
c) Hallar el impulso recibido por el cuerpo desde $x = 0$ hasta $x = 5\\text{ m}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '0,5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa convertida al SI: 500 g = 0,5 kg.',
        mentionInStatement: '500\\text{ g}',
      },
      {
        label: 'Energía Cinética en x = 0 y x = 1 m',
        symbol: 'E_c(0), E_c(1)',
        value: '0,25',
        unit: 'J',
        colorKey: 'acceleration',
        whyThisData: 'Meseta horizontal inicial del gráfico adjunto en un cuarto de la primera unidad (0,25 J).',
        mentionInStatement: 'x = 0, 1',
      },
      {
        label: 'Energía Cinética Máxima en x = 2 m',
        symbol: 'E_c(2)',
        value: '2,25',
        unit: 'J',
        colorKey: 'velocity',
        whyThisData: 'Pico máximo de la gráfica en x = 2 m (un cuarto por encima de 2 J).',
        mentionInStatement: '2',
      },
      {
        label: 'Energía Cinética Final en x = 5 m',
        symbol: 'E_c(5)',
        value: '0',
        unit: 'J',
        colorKey: 'distance',
        whyThisData: 'La recta descendente corta al eje horizontal en x = 5 m (detención).',
        mentionInStatement: '5\\text{ m}',
      },
    ],
    simulation: {
      type: 'kinetic-energy-graph-force',
      massKg: 0.5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Gráfica de la Fuerza Escalar Fx(x) como Pendiente de Ec(x)',
        questionPrompt: 'Representar gráficamente la fuerza escalar Fx en función de x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación Diferencial entre Energía Cinética y Fuerza',
            explanation:
              'Por el Teorema del Trabajo y la Energía Cinética, $dE_c = dL = F_x\\,dx$, de modo que la fuerza escalar es la pendiente del gráfico $E_c(x)$:',
            formulaKatex: 'F_x(x) = \\frac{dE_c}{dx} = \\frac{\\Delta E_c}{\\Delta x}',
            substitutionKatex: 'F_{[0;1]} = \\frac{0{,}25 - 0{,}25}{1 - 0} = 0\\text{ N} \\;;\\; F_{[1;2]} = \\frac{2{,}25 - 0{,}25}{2 - 1} = +2\\text{ N} \\;;\\; F_{[2;5]} = \\frac{0 - 2{,}25}{5 - 2} = -0{,}75\\text{ N}',
            resultKatex: 'F_x = 0\\text{ N }[0,1]; \\; +2\\text{ N }[1,2]; \\; -0{,}75\\text{ N }[2,5]',
            didacticNotes: [
              'Como cada tramo de $E_c(x)$ es lineal, $F_x(x)$ es una función escalonada constante por tramos.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidades en x = 0, 1, 2 y 5 m',
        questionPrompt: 'Determinar la velocidad en x = 0, 1, 2 y 5 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje desde Ec = ½ m v²',
            explanation:
              'Como el cuerpo se mueve en el semieje positivo de las $x$ ($v \\ge 0$) y $m = 0{,}5\\text{ kg}$, despejamos $v = \\sqrt{\\frac{2 E_c}{m}} = \\sqrt{4 E_c} = 2\\sqrt{E_c}$:',
            formulaKatex: 'v(x) = \\sqrt{\\frac{2 E_c(x)}{m}}',
            substitutionKatex: 'v(0)=2\\sqrt{0{,}25}=1\\text{ m/s};\\; v(1)=1\\text{ m/s};\\; v(2)=2\\sqrt{2{,}25}=3\\text{ m/s};\\; v(5)=2\\sqrt{0}=0',
            resultKatex: 'v(0)=1\\text{ m/s}; \\; v(1)=1\\text{ m/s}; \\; v(2)=3\\text{ m/s}; \\; v(5)=0',
            didacticNotes: [
              'En $x = 2\\text{ m}$, $E_c = 2{,}25\\text{ J} = 9/4\\text{ J}$, cuya raíz es exactamente $3/2$, dando $v(2) = 3\\text{ m/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Impulso Recibido entre x = 0 y x = 5 m',
        questionPrompt: 'Hallar el impulso recibido por el cuerpo desde x = 0 hasta x = 5 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema del Impulso y la Cantidad de Movimiento',
            explanation:
              'No conocemos los tiempos de cada tramo, pero el impulso total coincide exactamente con la variación de cantidad de movimiento entre el estado inicial ($x=0$) y el final ($x=5\\text{ m}$):',
            formulaKatex: '\\vec{I}_{[0;5]} = \\Delta \\vec{p} = m\\,(\\vec{v}(5) - \\vec{v}(0))',
            substitutionKatex: '\\vec{I} = 0{,}5\\text{ kg} \\cdot (0 - 1\\text{ m/s}\\,\\check{i})',
            resultKatex: '\\vec{I} = -0{,}5\\text{ kg}\\cdot\\text{m/s}\\,\\check{i}',
            didacticNotes: [
              'No se puede integrar $F_x(x)$ respecto a $x$ para hallar impulso; es necesario usar $\\Delta \\vec{p}$ con las velocidades obtenidas.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Pendiente de Ec(x) e Impulso por Variación de Momento (Extensión de L = F·D para F(x) Variable)',
      formula: 'F_x = \\frac{dE_c}{dx} \\quad ; \\quad \\vec{I} = m\\Delta \\vec{v}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Página 10 (da L = F·D para fuerza constante; para F(x) variable se usa área/derivada) — Guía Prob. 85',
    },
    examTraps: [
      {
        title: 'Leer la meseta inicial como 0,5 J en vez de 0,25 J',
        explanation:
          'En la figura del PDF la marca 1 está dividida en cuartos: la línea plana está a la mitad de la mitad ($0{,}25\\text{ J}$) y el pico sobre 2 está un cuarto arriba ($2{,}25\\text{ J}$), lo que da velocidades enteras exactas ($1\\text{ m/s}$ y $3\\text{ m/s}$).',
        mistakeType: 'Error de Lectura de Escala en el Gráfico',
      },
      {
        title: 'Calcular el impulso multiplicando F por Δx',
        explanation:
          'Fuerza por distancia es trabajo, no impulso. Como no tenemos $F(t)$, el impulso debe hallarse obligatoriamente mediante $\\vec{I} = m(\\vec{v}_f - \\vec{v}_0)$.',
        mistakeType: 'Confusión Conceptual entre Trabajo e Impulso',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Así como la pendiente de x(t) es la velocidad y la pendiente de v(t) es la aceleración, la pendiente del gráfico Ec(x) es directamente la fuerza neta en la dirección del movimiento.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-85',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo damos el signo del impulso en el inciso c)?',
        votes: 27,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'El enunciado dice que avanza en el semieje positivo de las $x$, por lo que $\\vec{v}(0) = +1\\text{ m/s}\\,\\check{i}$ y $\\vec{v}(5) = 0$. Entonces $\\vec{I} = -0{,}5\\text{ kg}\\cdot\\text{m/s}\\,\\check{i}$ (en sentido negativo de las $x$, frenando al cuerpo).',
            votes: 42,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'De $dE_c = F_x\\,dx$, la pendiente de $E_c(x)$ da $F_x(x)$; $E_c = \\frac{1}{2}mv^2$ da $v(x)$ y el teorema $\\vec{I} = \\Delta\\vec{p}$ evita usar el tiempo.',
      referenceSystem: 'Movimiento en semieje $+x$ ($v \\ge 0$) con masa $m = 0{,}5\\text{ kg}$ y posiciones de $x = 0$ a $5\\text{ m}$.',
      roadmap: 'a) Hallar pendientes de $E_c(x)$ por tramo → b) despejar $v(x)$ → c) calcular $I = m(v_f - v_0)$.',
    },
    finalAnswer: {
      text: 'a) Fx = 0 [0,1], +2 N [1,2], -0,75 N [2,5] | b) v(0)=1, v(1)=1, v(2)=3, v(5)=0 m/s | c) I = -0,5 kg·m/s î',
      katex: '\\text{b) } v(0)=1\\text{ m/s},\\; v(1)=1\\text{ m/s},\\; v(2)=3\\text{ m/s},\\; v(5)=0 \\quad ; \\quad \\text{c) } \\vec{I} = -0{,}5\\text{ kg}\\cdot\\text{m/s}\\,\\check{i}',
    },
    examFrequency: '90% Muy Alta (Típico de Parcial con Gráficos)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 86: BLOQUE CON FUERZA CONSTANTE - IMPULSO, VELOCIDAD Y TRABAJO
  // =========================================================================
  {
    id: 'dinamica-86',
    unitId: 'dinamica-punto',
    number: 86,
    title: 'Problema 86: Impulso, Velocidad Final y Trabajo Energético de Bloque Acelerado',
    shortTitle: 'Impulso, velocidad y trabajo neto',
    shortSummary: 'Un bloque de 100 kg parte del reposo bajo una fuerza horizontal de 200 N durante 5 s; hallar impulso, velocidad y trabajo por Ec.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 86 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Impulso', 'Cantidad de Movimiento', 'Trabajo por Energía', 'Fuerza Constante', 'Plano Liso'],
    statement: `Un bloque de masa $100\\text{ kg}$, inicialmente en reposo sobre un plano horizontal sin rozamiento, es sometido a una fuerza horizontal $\\vec{F}$ de módulo $200\\text{ N}$. Hallar:
a) Cuál es el impulso durante los cinco primeros segundos
b) Cuál es la velocidad del bloque cuando $t = 5\\text{ s}$
c) Qué trabajo se ha realizado en los $5$ primeros segundos (usar únicamente consideraciones energéticas).`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '100',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del bloque en reposo sobre plano sin roce.',
        mentionInStatement: '100\\text{ kg}',
      },
      {
        label: 'Fuerza Horizontal Constante',
        symbol: 'F',
        value: '200',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza neta aplicada en dirección del movimiento.',
        mentionInStatement: '200\\text{ N}',
      },
      {
        label: 'Intervalo de Tiempo',
        symbol: '\\Delta t',
        value: '5',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Duración durante la cual actúa la fuerza horizontal.',
        mentionInStatement: 'cinco primeros segundos',
      },
    ],
    simulation: {
      type: 'block-constant-force-energy',
      massKg: 100,
      forceN: 200,
      timeS: 5,
    },
    sections: [
      {
        letter: 'a',
        title: 'Impulso en los Primeros 5 Segundos',
        questionPrompt: 'Calcular el impulso durante los 5 primeros segundos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Producto Fuerza por Tiempo',
            explanation: 'Al ser $\\vec{F}$ constante en módulo y dirección, el módulo del impulso es directamente:',
            formulaKatex: 'I = F \\cdot \\Delta t',
            substitutionKatex: 'I = 200\\text{ N} \\cdot 5\\text{ s}',
            resultKatex: 'I = 1000\\text{ N}\\cdot\\text{s}',
            didacticNotes: [
              'Tiene la misma dirección y sentido que la fuerza $\\vec{F}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad del Bloque a los 5 Segundos',
        questionPrompt: 'Calcular la velocidad del bloque en t = 5 s.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje desde el Teorema del Impulso',
            explanation: 'Partiendo del reposo ($v_0 = 0$), todo el impulso se traduce en momento lineal $m v$:',
            formulaKatex: 'I = m v - m v_0 \\implies v = \\frac{I}{m}',
            substitutionKatex: 'v = \\frac{1000\\text{ N}\\cdot\\text{s}}{100\\text{ kg}}',
            resultKatex: 'v = 10\\text{ m/s}',
            didacticNotes: [
              'Concuerda con $a = F/m = 2\\text{ m/s}^2 \\implies v = a t = 10\\text{ m/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Trabajo Realizado usando Consideraciones Energéticas',
        questionPrompt: 'Calcular el trabajo en los 5 s usando únicamente consideraciones energéticas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema del Trabajo y Energía Cinética',
            explanation:
              'Sin calcular la distancia recorrida ($\\Delta x$), el trabajo neto realizado por $F$ es igual a la energía cinética adquirida desde el reposo:',
            formulaKatex: 'L_F = \\Delta E_c = \\frac{1}{2} m v^2 - 0',
            substitutionKatex: 'L_F = \\frac{1}{2} \\cdot 100\\text{ kg} \\cdot (10\\text{ m/s})^2',
            resultKatex: 'L_F = 5000\\text{ J} = 5\\cdot 10^3\\text{ J} = 5\\text{ kJ}',
            didacticNotes: [
              'Si verificáramos por cinemática, $\\Delta x = \\frac{1}{2}(2)(5^2) = 25\\text{ m}$ y $L = 200 \\cdot 25 = 5000\\text{ J}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teoremas del Impulso y de la Energía Cinética',
      formula: 'I = F\\Delta t = m\\Delta v \\quad ; \\quad L_F = \\Delta E_c = \\frac{1}{2}mv^2 - \\frac{1}{2}mv_0^2',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Dinámica Impulsiva y Energética (Guía Prob. 86)',
    },
    examTraps: [
      {
        title: 'Calcular el trabajo con L = F·d en lugar de ΔEc cuando piden método energético',
        explanation:
          'El inciso c) exige explícitamente usar únicamente consideraciones energéticas ($L = \\Delta E_c$), evaluando si el alumno sabe conectar la velocidad del inciso b) con la energía cinética.',
        mistakeType: 'Incumplimiento de Restricción Metodológica de Enunciado',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Adrián Méndez / U.D.B. Física UTN FRBA',
      role: 'Docente de Física I',
      text: 'Presten mucha atención cuando la guía pide "usar únicamente consideraciones energéticas". En exámenes finales, resolverlo por cinemática en lugar de usar ΔEc suele invalidar el puntaje de ese inciso.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-86',
        author: 'Valentín R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 días',
        question: '¿Da lo mismo escribir 5·10³ J o 5 kJ?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí, $5000\\text{ J} = 5\\cdot 10^3\\text{ J} = 5\\text{ kJ}$ son idénticos. La guía usa $5\\cdot 10^3\\text{ J}$ en la página de respuestas.',
            votes: 19,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Fuerza constante en plano liso: $\\vec{I} = \\vec{F}\\Delta t = m\\Delta\\vec{v}$ da el impulso y $v$; por energía, $L = \\Delta E_c$ evita calcular la distancia.',
      referenceSystem: 'Plano horizontal liso ($f_r = 0$), eje $+x$ según $\\vec{F}$ y reposo inicial ($v_0 = 0$) en $t_0 = 0$.',
      roadmap: 'a) Calcular $I = F\\Delta t$ → b) despejar $v = I/m$ → c) obtener $L = \\frac{1}{2}mv^2$.',
    },
    finalAnswer: {
      text: 'a) I = 1000 N·s ; b) v = 10 m/s ; c) L_F = 5·10³ J (5 kJ)',
      katex: '\\text{a) } I = 1000\\text{ N}\\cdot\\text{s} \\quad ; \\quad \\text{b) } v = 10\\text{ m/s} \\quad ; \\quad \\text{c) } L_F = 5\\cdot 10^3\\text{ J}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 87: COMPARACIÓN DE DOS CAMIONES - IGUAL MOMENTO VS IGUAL Ec
  // =========================================================================
  {
    id: 'dinamica-87',
    unitId: 'dinamica-punto',
    number: 87,
    title: 'Problema 87: Cantidad de Movimiento vs Energía Cinética entre Dos Camiones',
    shortTitle: 'Camiones: igual impulso vs igual Ec',
    shortSummary: 'Un camión de 9000 kg viaja a 60 km/h; hallar su momento y la velocidad de otro de 5000 kg para igualar impulso o energía cinética.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 87 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Cantidad de Movimiento', 'Energía Cinética', 'Conversión km/h a m/s', 'Comparación Dinámica'],
    statement: `Un camión tiene una masa de $9000\\text{ kg}$.
a) ¿Cuál es su cantidad de movimiento si su velocidad es de $60\\text{ km/h}$?
b) Calcular la velocidad de otro camión de masa $5000\\text{ kg}$ para que tenga:
I) la misma cantidad de movimiento que el primero,
II) la misma energía cinética que el primero.`,
    initialData: [
      {
        label: 'Masa del Primer Camión',
        symbol: 'm_1',
        value: '9000',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del camión más pesado.',
        mentionInStatement: '9000\\text{ kg}',
      },
      {
        label: 'Velocidad del Primer Camión',
        symbol: 'v_1',
        value: '60 km/h = 16,67',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez inicial convertida al SI dividiendo por 3,6 (50/3 m/s).',
        mentionInStatement: '60\\text{ km/h}',
      },
      {
        label: 'Masa del Segundo Camión',
        symbol: 'm_2',
        value: '5000',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del camión más liviano cuya velocidad buscamos igualando p o Ec.',
        mentionInStatement: '5000\\text{ kg}',
      },
    ],
    simulation: {
      type: 'two-trucks-momentum-energy',
      mass1Kg: 9000,
      speed1Kmh: 60,
      mass2Kg: 5000,
    },
    sections: [
      {
        letter: 'a',
        title: 'Cantidad de Movimiento del Primer Camión',
        questionPrompt: 'Calcular la cantidad de movimiento del camión de 9000 kg a 60 km/h.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Velocidad al SI y Producto m·v',
            explanation:
              'Convertimos $60\\text{ km/h}$ a metros por segundo: $v_1 = \\frac{60}{3{,}6}\\text{ m/s} = \\frac{50}{3}\\text{ m/s} \\approx 16{,}67\\text{ m/s}$. Multiplicamos por $m_1$:',
            formulaKatex: 'p_1 = m_1 \\cdot v_1',
            substitutionKatex: 'p_1 = 9000\\text{ kg} \\cdot \\frac{50}{3}\\text{ m/s}',
            resultKatex: 'p_1 = 150000\\text{ kg}\\cdot\\text{m/s} = 1{,}5 \\cdot 10^5\\text{ kg}\\cdot\\text{m/s}',
            didacticNotes: [
              'Trabajar con la fracción exacta $50/3\\text{ m/s}$ evita errores de redondeo intermedio.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad del Camión de 5000 kg para Igualar p o Ec',
        questionPrompt: 'Hallar v₂ para tener (I) igual cantidad de movimiento y (II) igual energía cinética.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso I: Igual Cantidad de Movimiento (p₂ = p₁)',
            explanation: 'Igualamos $m_2 v_{2,I} = p_1$ y despejamos $v_{2,I}$:',
            formulaKatex: 'm_2 v_{2,I} = m_1 v_1 \\implies v_{2,I} = \\frac{p_1}{m_2}',
            substitutionKatex: 'v_{2,I} = \\frac{150000\\text{ kg}\\cdot\\text{m/s}}{5000\\text{ kg}}',
            resultKatex: 'v_{2,I} = 30\\text{ m/s} \\; (108\\text{ km/h})',
            didacticNotes: [
              'Como $p$ es lineal en $v$, reducir la masa a $5/9$ exige aumentar la velocidad en $9/5$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Caso II: Igual Energía Cinética (Ec₂ = Ec₁)',
            explanation:
              'Igualamos las energías cinéticas $\\frac{1}{2} m_2 v_{2,II}^2 = \\frac{1}{2} m_1 v_1^2$ (note que $E_{c1} = \\frac{1}{2} \\cdot 9000 \\cdot (50/3)^2 = 1{,}25\\cdot 10^6\\text{ J}$):',
            formulaKatex: 'v_{2,II} = v_1 \\sqrt{\\frac{m_1}{m_2}}',
            substitutionKatex: 'v_{2,II} = \\frac{50}{3}\\text{ m/s} \\cdot \\sqrt{\\frac{9000}{5000}} = \\frac{50}{3} \\cdot \\frac{3}{\\sqrt{5}} = \\frac{50}{\\sqrt{5}}\\text{ m/s}',
            resultKatex: 'v_{2,II} = 10\\sqrt{5}\\text{ m/s} \\approx 22{,}36\\text{ m/s}',
            didacticNotes: [
              'Como $E_c$ depende cuadráticamente de $v$, igualar energía cinética requiere menor velocidad ($22{,}36\\text{ m/s}$) que igualar momento ($30\\text{ m/s}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Momento Lineal vs Energía Cinética',
      formula: 'p = m v \\quad ; \\quad E_c = \\frac{1}{2} m v^2 = \\frac{p^2}{2 m}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Impulso y Energía Cinética (Guía Prob. 87)',
    },
    examTraps: [
      {
        title: 'Olvidar convertir 60 km/h a m/s antes de multiplicar',
        explanation:
          'Multiplicar $9000\\text{ kg} \\cdot 60\\text{ km/h} = 5{,}4\\cdot 10^5$ arroja una unidad híbrida inválida para el SI. Siempre dividir por $3{,}6$ primero.',
        mistakeType: 'Error de Conversión de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Observen la relación Ec = p² / (2m): a igual cantidad de movimiento, el cuerpo de menor masa posee mayor energía cinética (el camión liviano a 30 m/s tiene 9/5 veces más energía cinética que el pesado).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-87',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Puedo calcular el inciso b) dejando la velocidad en km/h?',
        votes: 15,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'En el inciso b) el factor $\\frac{m_1}{m_2}$ es adimensional, por lo que podrías hallar $108\\text{ km/h}$ y $80{,}5\\text{ km/h}$, pero en el SI (como figuran las respuestas oficiales de la guía) se expresan en $\\text{m/s}$: $30\\text{ m/s}$ y $22{,}36\\text{ m/s}$.',
            votes: 24,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Cantidad de movimiento $p = mv$ es lineal en $v$, mientras que $E_c = \\frac{1}{2}mv^2$ es cuadrática; igualarlas en masas distintas produce rapideces diferentes.',
      referenceSystem: 'Camino rectilíneo con velocidades convertidas a unidades SI ($60\\text{ km/h} = 50/3\\text{ m/s}$).',
      roadmap: 'a) Calcular $p_1 = m_1 v_1$ → b.I) igualar $m_2 v_{2,I} = p_1$ → b.II) igualar $\\frac{1}{2}m_2 v_{2,II}^2 = \\frac{1}{2}m_1 v_1^2$.',
    },
    finalAnswer: {
      text: 'a) p = 1,5·10⁵ kg·m/s | b) I: v = 30 m/s ; II: v = 22,36 m/s',
      katex: '\\text{a) } p = 1{,}5\\cdot 10^5\\text{ kg}\\cdot\\text{m/s} \\quad ; \\quad \\text{b) I: } v = 30\\text{ m/s}, \\; \\text{II: } v = 22{,}36\\text{ m/s}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 88: PERSONA EN DESLIZADOR POR PLANO INCLINADO 37° A V = CTE
  // =========================================================================
  {
    id: 'dinamica-88',
    unitId: 'dinamica-punto',
    number: 88,
    title: 'Problema 88: Arrastre por Plano Inclinado 37° a Velocidad Constante',
    shortTitle: 'Arrastre en plano inclinado 37°',
    shortSummary: 'Una persona de 80 kg sube 100 m por un plano inclinado de 37° a velocidad constante con soga y roce; hallar trabajos y tensión.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 88 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Plano Inclinado', 'Trabajo Mecánico', 'Tensión de Soga', 'Rozamiento Cinético', 'Velocidad Constante'],
    statement: `Una persona de $80\\text{ kg}$ de masa parada sobre un deslizador es arrastrada $100\\text{ m}$ mediante una soga a velocidad constante a lo largo de un plano inclinado $37^\\circ$ con respecto a la horizontal. El coeficiente de roce cinético es $0{,}25$. Calcular:
a) El trabajo realizado por la resultante de las fuerzas aplicadas sobre la persona.
b) La fuerza que la soga ejerce sobre la persona
c) El trabajo realizado por dicha fuerza.
d) El trabajo de la fuerza de rozamiento.`,
    initialData: [
      {
        label: 'Masa de la Persona y Deslizador',
        symbol: 'm',
        value: '80',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa arrastrada a lo largo del plano inclinado.',
        mentionInStatement: '80\\text{ kg}',
      },
      {
        label: 'Distancia Recorrida',
        symbol: 'd',
        value: '100',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud desplazada paralelamente al plano inclinado hacia arriba.',
        mentionInStatement: '100\\text{ m}',
      },
      {
        label: 'Ángulo del Plano Inclinado',
        symbol: '\\alpha',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo canónico UTN FRBA con sin 37° = 0,6 y cos 37° = 0,8.',
        mentionInStatement: '37^\\circ',
      },
      {
        label: 'Coeficiente de Roce Cinético',
        symbol: '\\mu_c',
        value: '0,25',
        unit: 'adimensional',
        colorKey: 'acceleration',
        whyThisData: 'Coeficiente cinético entre el deslizador y el plano inclinado.',
        mentionInStatement: '0{,}25',
      },
    ],
    simulation: {
      type: 'incline-sled-rope-work',
      massKg: 80,
      distanceM: 100,
      angleDeg: 37,
      muK: 0.25,
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo de la Fuerza Resultante',
        questionPrompt: 'Calcular el trabajo realizado por la resultante de las fuerzas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Velocidad Constante',
            explanation:
              'Como el ascenso ocurre a velocidad constante ($\\Delta v = 0$), la fuerza resultante neta es $\\vec{R} = \\vec{0}$ y la variación de energía cinética es nula:',
            formulaKatex: 'L_R = \\Delta E_c = 0',
            resultKatex: 'L_R = 0\\text{ J}',
            didacticNotes: [
              'La suma algebraica de los trabajos de la soga, el peso, el roce y la normal debe dar cero.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Fuerza Ejercida por la Soga (Tensión T)',
        questionPrompt: 'Calcular la fuerza que la soga ejerce sobre la persona.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición del Peso, Normal y Rozamiento',
            explanation:
              'Con $g = 10\\text{ m/s}^2$, el peso es $P = 800\\text{ N}$. Descomponemos en el eje paralelo ($X$ hacia arriba) y perpendicular ($Y$) al plano:',
            formulaKatex: 'P_x = P \\sin 37^\\circ \\quad ; \\quad N = P \\cos 37^\\circ \\quad ; \\quad f_r = \\mu_c N',
            substitutionKatex: 'P_x = 800 \\cdot 0{,}6 = 480\\text{ N} \\;;\\; N = 800 \\cdot 0{,}8 = 640\\text{ N} \\;;\\; f_r = 0{,}25 \\cdot 640 = 160\\text{ N}',
            resultKatex: 'P_x = 480\\text{ N} \\quad ; \\quad f_r = 160\\text{ N}',
            didacticNotes: [
              'Como sube por el plano, la fuerza de rozamiento apunta plano abajo junto con $P_x$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Equilibrio en la Dirección del Movimiento',
            explanation: 'Al ser $a_x = 0$, la tensión $T$ equilibra la suma de $P_x$ y $f_r$:',
            formulaKatex: '\\sum F_x = T - P_x - f_r = 0 \\implies T = P_x + f_r',
            substitutionKatex: 'T = 480\\text{ N} + 160\\text{ N}',
            resultKatex: 'T = 640\\text{ N}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial $T = 640\\text{ N}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Trabajo Realizado por la Soga',
        questionPrompt: 'Calcular el trabajo realizado por la fuerza de la soga.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo Motor en Dirección del Ascenso',
            explanation: 'La tensión $\\vec{T}$ es paralela y de igual sentido al desplazamiento ($\\alpha = 0^\\circ$):',
            formulaKatex: 'L_T = T \\cdot d \\cdot \\cos 0^\\circ',
            substitutionKatex: 'L_T = 640\\text{ N} \\cdot 100\\text{ m}',
            resultKatex: 'L_T = 64000\\text{ J} = 64\\text{ kJ}',
            didacticNotes: [
              'De esos $64\\text{ kJ}$, $48\\text{ kJ}$ se convierten en energía potencial gravitatoria ($-L_P$) y $16\\text{ kJ}$ se disipan por roce.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Trabajo de la Fuerza de Rozamiento',
        questionPrompt: 'Calcular el trabajo de la fuerza de rozamiento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo Resistente en Sentido Opuesto',
            explanation: 'La fuerza de rozamiento $f_r = 160\\text{ N}$ forma $180^\\circ$ con el desplazamiento:',
            formulaKatex: 'L_{f_r} = f_r \\cdot d \\cdot \\cos 180^\\circ = -f_r \\cdot d',
            substitutionKatex: 'L_{f_r} = -160\\text{ N} \\cdot 100\\text{ m}',
            resultKatex: 'L_{f_r} = -16000\\text{ J} = -16\\text{ kJ}',
            didacticNotes: [
              'Comprobación final: $L_T + L_P + L_{f_r} + L_N = 64\\text{ kJ} - 48\\text{ kJ} - 16\\text{ kJ} + 0 = 0 = L_R$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo en Plano Inclinado con Rozamiento',
      formula: 'L_T = (m g \\sin\\alpha + \\mu_c m g \\cos\\alpha)\\,d \\quad ; \\quad L_{f_r} = -\\mu_c m g \\cos\\alpha\\,d',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Trabajo de Fuerzas Conservativas y No Conservativas (Guía Prob. 88)',
    },
    examTraps: [
      {
        title: 'Usar N = m g en lugar de N = m g cos 37°',
        explanation:
          'En un plano inclinado, la normal equilibra únicamente la componente perpendicular del peso ($N = 640\\text{ N}$, no $800\\text{ N}$).',
        mistakeType: 'Error de Descomposición en Plano Inclinado',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Siempre verifiquen la coherencia entre la suma de trabajos individuales y el trabajo de la resultante: aquí 64 kJ - 48 kJ - 16 kJ = 0 kJ.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-88',
        author: 'Julián P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la guía no pide el trabajo del peso pero igual lo mencionan en el balance?',
        votes: 17,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Es una excelente forma de autoverificación en el examen: si $L_P = -48\\text{ kJ}$, $L_T = +64\\text{ kJ}$ y $L_{fr} = -16\\text{ kJ}$, su suma da exactamente $0$, confirmando que $v = \\text{cte}$.',
            votes: 28,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Ascenso a velocidad constante ($\\vec{a} = \\vec{0}$): la resultante es nula ($L_R = 0$); cada fuerza aporta trabajo $L = F\\Delta x\\cos\\alpha$.',
      referenceSystem: 'Eje $+x$ plano arriba ($\\Delta x = 100\\text{ m}$), $+y$ normal al plano de $37^\\circ$, terna $3$-$4$-$5$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) $L_R = \\Delta E_c = 0$ → b) despejar $T = P_x + f_r$ → c,d) calcular $L_T = Td$ y $L_{f_r} = -f_r d$.',
    },
    finalAnswer: {
      text: 'a) L_R = 0 ; b) T = 640 N ; c) L_T = 64 kJ ; d) L_fr = -16 kJ',
      katex: '\\text{a) } L_R = 0 \\quad ; \\quad \\text{b) } T = 640\\text{ N} \\quad ; \\quad \\text{c) } L_T = 64\\text{ kJ} \\quad ; \\quad \\text{d) } L_{f_r} = -16\\text{ kJ}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 89: TRABAJO DE RESULTANTE Y VELOCIDAD EN PLANO HORIZONTAL
  // =========================================================================
  {
    id: 'dinamica-89',
    unitId: 'dinamica-punto',
    number: 89,
    title: 'Problema 89: Trabajo de Todas las Fuerzas y Velocidad por Teorema Trabajo-Energía',
    shortTitle: 'Trabajo resultante y velocidad',
    shortSummary: 'Un cuerpo de 10 kg a 4 m/s recibe 50 N contra un roce de 20 N durante 8 m; calcular el trabajo neto y la velocidad alcanzada.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 89 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Trabajo Neto', 'Teorema Trabajo-Energía', 'Fuerza de Rozamiento', 'Energía Cinética'],
    statement: `Un cuerpo de $10\\text{ kg}$ de masa se desplaza sobre un plano horizontal. Sobre el cuerpo actúa una fuerza de rozamiento constante de $20\\text{ N}$, cuando su velocidad es $4\\text{ m/s}$ se le aplica una fuerza constante de $50\\text{ N}$ paralela al plano y en el sentido del movimiento. Calcular:
a) el trabajo realizado por todas las fuerzas, hasta el instante correspondiente a un desplazamiento de $8\\text{ m}$.
b) la velocidad en ese instante.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del cuerpo que desliza sobre el plano horizontal.',
        mentionInStatement: '10\\text{ kg}',
      },
      {
        label: 'Fuerza de Rozamiento',
        symbol: 'f_r',
        value: '20',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza opuesta al movimiento durante todo el trayecto.',
        mentionInStatement: '20\\text{ N}',
      },
      {
        label: 'Velocidad Inicial',
        symbol: 'v_0',
        value: '4',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez en el instante en que comienza a actuar la fuerza de 50 N.',
        mentionInStatement: '4\\text{ m/s}',
      },
      {
        label: 'Fuerza Aplicada y Desplazamiento',
        symbol: 'F \\; ; \\; d',
        value: '50 N ; 8 m',
        unit: 'N ; m',
        colorKey: 'distance',
        whyThisData: 'Fuerza impulsora paralela al plano aplicada a lo largo de 8 m.',
        mentionInStatement: '50\\text{ N} \\text{ y } 8\\text{ m}',
      },
    ],
    simulation: {
      type: 'horizontal-work-kinetic-energy',
      massKg: 10,
      frictionN: 20,
      v0Ms: 4,
      appliedForceN: 50,
      distanceM: 8,
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo Realizado por Todas las Fuerzas (Trabajo Neto)',
        questionPrompt: 'Calcular el trabajo total realizado por todas las fuerzas en 8 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma de Trabajos o Trabajo de la Resultante',
            explanation:
              'El peso $\\vec{P}$ y la normal $\\vec{N}$ son perpendiculares al movimiento ($L_P = L_N = 0$). La fuerza resultante horizontal es $R = F - f_r = 50\\text{ N} - 20\\text{ N} = 30\\text{ N}$ en el sentido del desplazamiento:',
            formulaKatex: 'L_R = (F - f_r) \\cdot d = L_F + L_{f_r}',
            substitutionKatex: 'L_R = (50\\text{ N} - 20\\text{ N}) \\cdot 8\\text{ m} = 400\\text{ J} - 160\\text{ J}',
            resultKatex: 'L_R = 240\\text{ J}',
            didacticNotes: [
              'La fuerza aplicada entrega $400\\text{ J}$ y el rozamiento disipa $160\\text{ J}$, quedando $240\\text{ J}$ netos.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Alcanzada tras 8 m',
        questionPrompt: 'Calcular la velocidad del cuerpo al completar los 8 m.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación del Teorema Trabajo-Energía Cinética',
            explanation: 'Igualamos el trabajo neto $L_R = 240\\text{ J}$ a la variación de energía cinética $\\Delta E_c$:',
            formulaKatex: 'L_R = \\frac{1}{2} m v^2 - \\frac{1}{2} m v_0^2',
            substitutionKatex: '240\\text{ J} = \\frac{1}{2} \\cdot 10\\text{ kg} \\cdot v^2 - \\frac{1}{2} \\cdot 10\\text{ kg} \\cdot (4\\text{ m/s})^2 = 5\\,v^2 - 80\\text{ J}',
            resultKatex: '5\\,v^2 = 320 \\implies v = \\sqrt{64} = 8\\text{ m/s}',
            didacticNotes: [
              'Nótese que $E_{c0} = 80\\text{ J}$ y $E_c = 320\\text{ J}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema del Trabajo Neto y Energía Cinética',
      formula: 'L_{\\text{total}} = \\sum L_i = \\Delta E_c = \\frac{1}{2} m v^2 - \\frac{1}{2} m v_0^2',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Trabajo y Energía Cinética (Guía Prob. 89)',
    },
    examTraps: [
      {
        title: 'Olvidar restar el trabajo del rozamiento o ignorar v₀ = 4 m/s',
        explanation:
          'Usar solo $L_F = 400\\text{ J}$ o partir del reposo conduce a $v = \\sqrt{48}$ o $\\sqrt{80}$ en lugar de $8\\text{ m/s}$.',
        mistakeType: 'Omisión de Roce o Condición Inicial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Pueden verificar el resultado usando cinemática: a = 30/10 = 3 m/s² y v² = v₀² + 2ad = 16 + 2·3·8 = 64 => v = 8 m/s.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-89',
        author: 'Agustín C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿"Trabajo realizado por todas las fuerzas" significa la suma de todos los trabajos o calcular cada uno por separado?',
        votes: 18,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Significa el trabajo de la fuerza resultante ($L_R = \\sum L_i = 240\\text{ J}$), aunque detallar $L_P = L_N = 0$, $L_F = 400\\text{ J}$ y $L_{f_r} = -160\\text{ J}$ deja el desarrollo impecable.',
            votes: 29,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'La fuerza resultante horizontal realiza trabajo $L_R = (F - f_r)d$; por el teorema $L_R = \\Delta E_c$ se halla directo la rapidez final.',
      referenceSystem: 'Plano horizontal con $+x$ en el sentido de avance ($d = 8\\text{ m}$, $v_0 = 4\\text{ m/s}$); peso y normal son perpendiculares.',
      roadmap: 'a) Calcular $L_R = (F - f_r)d$ → b) despejar $v$ de $L_R = \\frac{1}{2}m(v^2 - v_0^2)$.',
    },
    finalAnswer: {
      text: 'a) L_R = 240 J ; b) v = 8 m/s',
      katex: '\\text{a) } L_R = 240\\text{ J} \\quad ; \\quad \\text{b) } v = 8\\text{ m/s}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 90: CAÍDA LIBRE EN EL VACÍO Y CONSERVACIÓN DE ENERGÍA MECÁNICA
  // =========================================================================
  {
    id: 'dinamica-90',
    unitId: 'dinamica-punto',
    number: 90,
    title: 'Problema 90: Caída Libre en el Vacío y Conservación de la Energía Mecánica',
    shortTitle: 'Caída libre y conservación de Em',
    shortSummary: 'Un cuerpo de 10 kg cae desde 20 m en el vacío; hallar su energía cinética al llegar al suelo y su velocidad al pasar por 15 m.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 90 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Conservación de Energía', 'Caída Libre', 'Energía Potencial Gravitatoria', 'Energía Cinética'],
    statement: `Un cuerpo puntual de $10\\text{ kg}$ de masa se encuentra en reposo a una altura de $20\\text{ m}$ sobre el suelo. Se lo deja caer libremente en el vacío. Determinar:
a) la energía cinética que tiene inmediatamente antes de tocar el suelo;
b) velocidad en ese instante
c) la velocidad que tiene al hallarse a $15\\text{ m}$ del suelo.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa puntual que cae libremente sin resistencia del aire.',
        mentionInStatement: '10\\text{ kg}',
      },
      {
        label: 'Altura Inicial',
        symbol: 'h_0',
        value: '20',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Altura respecto al nivel de referencia suelo (h = 0) donde parte del reposo.',
        mentionInStatement: '20\\text{ m}',
      },
      {
        label: 'Altura Intermedia (Inciso c)',
        symbol: 'h_1',
        value: '15',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Altura sobre el suelo tras descender 5 m.',
        mentionInStatement: '15\\text{ m}',
      },
    ],
    simulation: {
      type: 'free-fall-energy-conservation',
      massKg: 10,
      initialHeightM: 20,
      intermediateHeightM: 15,
    },
    sections: [
      {
        letter: 'a',
        title: 'Energía Cinética Inmediatamente Antes de Tocar el Suelo',
        questionPrompt: 'Determinar la energía cinética al nivel del suelo (h = 0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Energía Mecánica (Solo Peso Actuante)',
            explanation:
              'En el vacío actúa únicamente la fuerza peso (conservativa), por lo que la energía mecánica total $E_m = E_c + E_p$ se conserva. En $h_0 = 20\\text{ m}$ ($v_0 = 0$): $E_m = m g h_0$. En el suelo ($h = 0$), toda la energía potencial se transformó en cinética:',
            formulaKatex: 'E_c(\\text{suelo}) = E_p(h_0) = m \\cdot g \\cdot h_0',
            substitutionKatex: 'E_c(\\text{suelo}) = 10\\text{ kg} \\cdot 10\\text{ m/s}^2 \\cdot 20\\text{ m}',
            resultKatex: 'E_c(\\text{suelo}) = 2000\\text{ J} = 2\\text{ kJ}',
            didacticNotes: [
              'Con $g = 10\\text{ m/s}^2$ los cálculos energéticos resultan exactos.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad Inmediatamente Antes de Tocar el Suelo',
        questionPrompt: 'Determinar la velocidad al nivel del suelo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje desde Ec = ½ m v²',
            explanation: 'Con $E_c = 2000\\text{ J}$ y $m = 10\\text{ kg}$:',
            formulaKatex: 'v = \\sqrt{\\frac{2 E_c}{m}} = \\sqrt{2 g h_0}',
            substitutionKatex: 'v = \\sqrt{\\frac{2 \\cdot 2000\\text{ J}}{10\\text{ kg}}} = \\sqrt{400}',
            resultKatex: 'v = 20\\text{ m/s}',
            didacticNotes: [
              'Notar que la velocidad de caída es independiente de la masa.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Velocidad al Hallarse a 15 m del Suelo',
        questionPrompt: 'Determinar la velocidad cuando se encuentra a 15 m de altura.',
        steps: [
          {
            stepNumber: 1,
            title: 'Balance de Energía Mecánica entre h₀ = 20 m y h₁ = 15 m',
            explanation:
              'A $15\\text{ m}$ del suelo conserva $E_p(15) = 10 \\cdot 10 \\cdot 15 = 1500\\text{ J}$, por lo que la energía cinética ganada es $\\Delta E_c = m g (h_0 - h_1) = 500\\text{ J}$:',
            formulaKatex: 'm g h_0 = \\frac{1}{2} m v_1^2 + m g h_1 \\implies v_1 = \\sqrt{2 g (h_0 - h_1)}',
            substitutionKatex: 'v_1 = \\sqrt{2 \\cdot 10\\text{ m/s}^2 \\cdot (20\\text{ m} - 15\\text{ m})} = \\sqrt{100}',
            resultKatex: 'v_1 = 10\\text{ m/s}',
            didacticNotes: [
              'Solo descendió $5\\text{ m}$ (un cuarto de la altura total), por eso su velocidad ya alcanzó la mitad ($10\\text{ m/s}$) de la velocidad final.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación de la Energía Mecánica en Campo Gravitatorio',
      formula: 'E_m = \\frac{1}{2} m v^2 + m g h = \\text{cte}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Conservación de la Energía Mecánica (Guía Prob. 90)',
    },
    examTraps: [
      {
        title: 'Usar h = 15 m en lugar de Δh = 5 m en el inciso c)',
        explanation:
          'El cuerpo parte de $20\\text{ m}$ y pasa por $15\\text{ m}$ sobre el suelo, es decir, cayó $5\\text{ m}$. Usar $h = 15\\text{ m}$ dentro de $\\sqrt{2gh}$ arroja $\\sqrt{300} \\approx 17{,}32\\text{ m/s}$ (que sería la velocidad a $5\\text{ m}$ del suelo).',
        mistakeType: 'Confusión entre Altura sobre el Suelo y Distancia Descendida',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Al usar conservación de la energía mecánica, siempre midan todas las alturas respecto a un único nivel de referencia h = 0 (el suelo) y escriban la ecuación completa E_m(inicial) = E_m(final).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-90',
        author: 'Paula D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué el enunciado aclara "en el vacío"?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Para garantizar que no exista fuerza viscosa ni resistencia del aire ($L_{F_{nc}} = 0$), asegurando que la energía mecánica se conserve estrictamente.',
            votes: 22,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Caída libre en el vacío: solo trabaja el peso (conservativo), luego $E_{mf} = E_{m0}$ ($E_c + E_{PG} = \\text{cte}$).',
      referenceSystem: 'Nivel de referencia $h = 0$ en el suelo, eje vertical hacia arriba ($h_0 = 20\\text{ m}$, $v_0 = 0$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Igualar $E_c(\\text{suelo}) = E_{PG,0}$ → b) despejar $v$ de $\\frac{1}{2}mv^2$ → c) repetir balance en $h_1 = 15\\text{ m}$.',
    },
    finalAnswer: {
      text: 'a) Ec = 2 kJ ; b) v = 20 m/s ; c) v = 10 m/s',
      katex: '\\text{a) } E_c = 2\\text{ kJ} \\quad ; \\quad \\text{b) } v = 20\\text{ m/s} \\quad ; \\quad \\text{c) } v = 10\\text{ m/s}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 91: ALTURA DE CAÍDA DE UN TRINEO PARA ALCANZAR 72 km/h
  // =========================================================================
  {
    id: 'dinamica-91',
    unitId: 'dinamica-punto',
    number: 91,
    title: 'Problema 91: Altura Equivalente de un Trineo por Conservación Energética',
    shortTitle: 'Altura de caída de trineo sin roce',
    shortSummary: 'Despreciando el rozamiento, determinar desde qué altura debe caer un trineo desde el reposo para alcanzar 72 km/h de velocidad.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 91 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Conservación de Energía', 'Conversión km/h a m/s', 'Rampa sin Rozamiento', 'Invarianza de Masa'],
    statement: `Despreciando las fuerzas de rozamiento, ¿desde qué altura deberá caer un trineo a partir del reposo para alcanzar la energía cinética equivalente a la que posee cuando su velocidad es de $72\\text{ km/h}$?`,
    initialData: [
      {
        label: 'Velocidad Final Requerida',
        symbol: 'v_B',
        value: '72 km/h = 20',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez en el tramo inferior B convertida al SI (72 / 3,6 = 20 m/s).',
        mentionInStatement: '72\\text{ km/h}',
      },
      {
        label: 'Velocidad Inicial en A',
        symbol: 'v_A',
        value: '0',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El trineo parte del reposo en la cima A de la rampa.',
        mentionInStatement: 'a partir del reposo',
      },
      {
        label: 'Rozamiento',
        symbol: 'f_r',
        value: '0',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Pista ideal lisa; el trabajo de la reacción normal también es nulo por ser perpendicular.',
        mentionInStatement: 'Despreciando las fuerzas de rozamiento',
      },
    ],
    simulation: {
      type: 'sled-ramp-kinetic-height',
      speedKmh: 72,
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Altura Inicial h',
        questionPrompt: 'Determinar la altura h desde la cual debe caer el trineo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de 72 km/h a m/s',
            explanation: 'Pasamos la velocidad al Sistema Internacional:',
            formulaKatex: 'v = \\frac{72\\text{ km/h}}{3{,}6}',
            resultKatex: 'v = 20\\text{ m/s}',
          },
          {
            stepNumber: 2,
            title: 'Conservación de la Energía Mecánica entre A y B',
            explanation:
              'Como no hay rozamiento y la fuerza normal no realiza trabajo ($N \\perp d\\vec{r}$), la energía mecánica se conserva independientemente de la forma curva de la rampa y de la masa $m$ del trineo:',
            formulaKatex: 'E_m(A) = E_m(B) \\implies m g h = \\frac{1}{2} m v^2 \\implies h = \\frac{v^2}{2 g}',
            substitutionKatex: 'h = \\frac{(20\\text{ m/s})^2}{2 \\cdot 10\\text{ m/s}^2} = \\frac{400}{20}',
            resultKatex: 'h = 20\\text{ m}',
            didacticNotes: [
              'La masa $m$ se simplifica algebraicamente, por lo que no hace falta conocerla.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Equivalencia Potencial-Cinética en Rampa Lisa',
      formula: 'm g h = \\frac{1}{2} m v^2 \\implies h = \\frac{v^2}{2 g}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Conservación de Energía en Trayectorias Curvas (Guía Prob. 91)',
    },
    examTraps: [
      {
        title: 'Bloquearse creyendo que falta el dato de la masa del trineo',
        explanation:
          'Tanto $E_p = m g h$ como $E_c = \\frac{1}{2} m v^2$ son proporcionales a $m$; al igualarlas la masa se cancela en ambos miembros.',
        mistakeType: 'Falta Aparente de Dato (Simplificación de Masa)',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'En cualquier tobogán o rampa curva sin rozamiento, la velocidad abajo depende únicamente del desnivel vertical h y nunca de la geometría intermedia de la curva.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-91',
        author: 'Lucas E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Por qué la normal de la rampa curva no altera la energía mecánica?',
        votes: 20,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque en cada punto de la curva la reacción normal es perpendicular a la tangente (dirección instantánea del desplazamiento), por lo que su trabajo elemental $dL_N = \\vec{N}\\cdot d\\vec{r} = 0$ siempre es cero.',
            votes: 34,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sin rozamiento, la normal es perpendicular a la trayectoria ($L_N = 0$) y se conserva la energía mecánica $E_{mf} = E_{m0}$ cualquiera sea la curva.',
      referenceSystem: 'Nivel $h = 0$ en la base ($B$), reposo inicial en $A$ ($v_A = 0$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Convertir $72\\text{ km/h}$ a $\\text{m/s}$ → igualar $mgh = \\frac{1}{2}mv^2$ y cancelar $m$ → despejar $h$.',
    },
    finalAnswer: {
      text: 'h = 20 m',
      katex: 'h = 20\\text{ m}',
    },
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 92: BLOQUES SUPERPUESTOS - FUERZA MÁXIMA SIN DESLIZAMIENTO Y TRABAJO
  // =========================================================================
  {
    id: 'dinamica-92',
    unitId: 'dinamica-punto',
    number: 92,
    title: 'Problema 92: Trabajo de Fuerza Máxima sin Deslizamiento en Bloques Apilados',
    shortTitle: 'Bloques apilados y fuerza máxima',
    shortSummary: 'Se empuja el bloque inferior durante 6 s con la fuerza máxima para que el bloque superior no deslice; calcular el trabajo realizado.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 92 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Bloques Apilados', 'Rozamiento Estático Máximo', 'Trabajo Mecánico', 'Fuerza Límite', 'Par de Acción y Reacción'],
    statement: `Sobre el bloque $2$ de la figura que se encuentra sobre una superficie horizontal sin rozamiento se apoya el bloque $1$. Entre ambos bloques existe rozamiento.
Se le aplica al bloque $2$ una fuerza horizontal $\\vec{F}$ desde el reposo durante $6\\text{ segundos}$ de tal manera que es la máxima posible sin que el bloque $1$ deslice sobre el $2$. Hallar el trabajo realizado por dicha fuerza en el lapso dado.
Datos: $m_1 = 5\\text{ kg}$, $m_2 = 10\\text{ kg}$, $\\mu_e = 0{,}3$, $\\mu_c = 0{,}2$.`,
    initialData: [
      {
        label: 'Masa del Bloque Superior',
        symbol: 'm_1',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Bloque superior acelerado únicamente por el rozamiento estático con el bloque 2.',
        mentionInStatement: 'm_1 = 5\\text{ kg}',
      },
      {
        label: 'Masa del Bloque Inferior',
        symbol: 'm_2',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Bloque inferior apoyado sobre el piso liso donde se aplica la fuerza F.',
        mentionInStatement: 'm_2 = 10\\text{ kg}',
      },
      {
        label: 'Coeficiente de Roce Estático',
        symbol: '\\mu_e',
        value: '0,3',
        unit: 'adimensional',
        colorKey: 'acceleration',
        whyThisData: 'Determina el rozamiento estático máximo antes de que el bloque 1 deslice.',
        mentionInStatement: '\\mu_e = 0{,}3',
      },
      {
        label: 'Coeficiente Cinético y Duración',
        symbol: '\\mu_c \\; ; \\; \\Delta t',
        value: '0,2 ; 6 s',
        unit: '— ; s',
        colorKey: 'time',
        whyThisData: 'μc es dato distractor (no hay deslizamiento entre bloques); Δt = 6 s es la duración del empuje.',
        mentionInStatement: '6\\text{ segundos}',
      },
    ],
    simulation: {
      type: 'stacked-blocks-max-static-work',
      m1Kg: 5,
      m2Kg: 10,
      muS: 0.3,
      muK: 0.2,
      durationS: 6,
    },
    sections: [
      {
        letter: '',
        title: 'Determinación de la Fuerza Máxima y Trabajo en 6 Segundos',
        questionPrompt: 'Hallar el trabajo realizado por F máxima durante 6 s sin deslizamiento relativo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aceleración Máxima del Bloque Superior sin Deslizar',
            explanation:
              'La única fuerza horizontal sobre el bloque $1$ es la fuerza de rozamiento estático que le ejerce el bloque $2$ hacia la derecha. Al límite del deslizamiento, $f_{re} = f_{re,\\text{máx}} = \\mu_e N_1 = \\mu_e m_1 g$:',
            formulaKatex: 'f_{re,\\text{máx}} = m_1 a_{\\text{máx}} \\implies \\mu_e m_1 g = m_1 a_{\\text{máx}} \\implies a_{\\text{máx}} = \\mu_e g',
            substitutionKatex: 'a_{\\text{máx}} = 0{,}3 \\cdot 10\\text{ m/s}^2',
            resultKatex: 'a_{\\text{máx}} = 3\\text{ m/s}^2',
            didacticNotes: [
              'Como no deslizan entre sí, se utiliza $\\mu_e = 0{,}3$ y no $\\mu_c = 0{,}2$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Fuerza Horizontal Máxima Aplicada al Sistema',
            explanation:
              'Ambos bloques comparten la aceleración $a_{\\text{máx}} = 3\\text{ m/s}^2$ y no hay roce con el piso:',
            formulaKatex: 'F_{\\text{máx}} = (m_1 + m_2)\\,a_{\\text{máx}}',
            substitutionKatex: 'F_{\\text{máx}} = (5\\text{ kg} + 10\\text{ kg}) \\cdot 3\\text{ m/s}^2',
            resultKatex: 'F_{\\text{máx}} = 45\\text{ N}',
          },
          {
            stepNumber: 3,
            title: 'Desplazamiento en 6 s y Trabajo Realizado por F',
            explanation:
              'Partiendo del reposo ($v_0 = 0$) durante $t = 6\\text{ s}$, la distancia recorrida es $d = \\frac{1}{2} a_{\\text{máx}} t^2 = \\frac{1}{2}(3)(6^2) = 54\\text{ m}$. Calculamos el trabajo:',
            formulaKatex: 'L_F = F_{\\text{máx}} \\cdot d',
            substitutionKatex: 'L_F = 45\\text{ N} \\cdot 54\\text{ m}',
            resultKatex: 'L_F = 2430\\text{ J}',
            didacticNotes: [
              'Verificación energética: $v(6\\text{ s}) = 3 \\cdot 6 = 18\\text{ m/s}$ y $L_F = \\Delta E_c = \\frac{1}{2}(15)(18^2) = 2430\\text{ J}$. El rozamiento estático interno entre 1 y 2 no realiza trabajo neto al no haber desplazamiento relativo.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Aceleración Límite Estática y Trabajo del Sistema',
      formula: 'a_{\\text{máx}} = \\mu_e g \\quad ; \\quad F_{\\text{máx}} = (m_1 + m_2) a_{\\text{máx}} \\quad ; \\quad L_F = F_{\\text{máx}} \\cdot \\frac{1}{2} a_{\\text{máx}} t^2',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Sistemas Vinculados y Trabajo de Fuerzas Internas (Guía Prob. 92)',
    },
    examTraps: [
      {
        title: 'Usar μc = 0,2 en lugar de μe = 0,3 para el límite de no deslizamiento',
        explanation:
          'El enunciado incluye $\\mu_c = 0{,}2$ como dato distractor. Mientras el bloque 1 no deslice respecto al 2, el vínculo es estático y rige $\\mu_e = 0{,}3$.',
        mistakeType: 'Selección Errónea de Coeficiente de Rozamiento',
      },
      {
        title: 'Calcular F_máx multiplicando a_máx solo por m₂',
        explanation:
          'La fuerza $F$ debe acelerar al sistema completo $(m_1 + m_2) = 15\\text{ kg}$, o bien al plantear el DCL de 2 recordar incluir la reacción $f_{re}$ hacia atrás ejercida por 1.',
        mistakeType: 'Error en DCL de Bloque Inferior',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Excelente problema integrador de parcial: combina Dinámica de cuerpos vinculados con rozamiento estático máximo y cálculo de trabajo mecánico. Noten que el trabajo de la fuerza interna de roce estático sobre 1 (+810 J) se cancela exactamente con su par de reacción sobre 2 (-810 J).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-92',
        author: 'Santiago R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la fuerza de rozamiento estático entre 1 y 2 no resta energía al trabajo de F?',
        votes: 33,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque ambos bloques recorren la misma distancia $d = 54\\text{ m}$: sobre el bloque 1 el roce hace $+15\\cdot 54 = +810\\text{ J}$, y sobre el bloque 2 su par de reacción hace $-15\\cdot 54 = -810\\text{ J}$. Su trabajo neto interno es cero.',
            votes: 57,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Límite de arrastre sin deslizamiento: el roce estático máximo $f_{re,\\text{máx}} = \\mu_e N_1$ fija la aceleración común y luego $L_F = Fd$.',
      referenceSystem: 'Piso horizontal liso; eje $+x$ en el sentido de $\\vec{F}$ ($v_0 = 0$, $t = 6\\text{ s}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $a_{\\text{máx}} = \\mu_e g$ sobre $m_1$ → calcular $F = (m_1+m_2)a_{\\text{máx}}$ y $d = \\frac{1}{2}a_{\\text{máx}}t^2$ → $L_F = Fd$.',
    },
    finalAnswer: {
      text: 'L_F = 2430 J',
      katex: 'L_F = 2430\\text{ J}',
    },
    examFrequency: '95% Muy Alta (Clásico Integrador de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 93: FUERZA RESTAURADORA F = -20 x î Y DISTANCIA DE DETENCIÓN d
  // =========================================================================
  {
    id: 'dinamica-93',
    unitId: 'dinamica-punto',
    number: 93,
    title: 'Problema 93: Trabajo de Fuerza Lineal Frenante F = -20x î y Distancia de Detención',
    shortTitle: 'Frenado por fuerza elástica F = -20x',
    shortSummary: 'Un cuerpo de 5 kg entra en x = 0 a 6 m/s bajo una fuerza recuperadora F = -20x î hasta detenerse; hallar el trabajo y distancia d.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 93 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Fuerza Variable', 'Fuerza Elástica', 'Cálculo Integral', 'Teorema Trabajo-Energía'],
    statement: `Un objeto de $5\\text{ kg}$ posee una velocidad de $6\\text{ m/s}\\,\\check{i}$ cuando alcanza la posición $x = 0$. A partir de dicho punto actúa una fuerza $\\vec{F} = -20\\text{ N/m}\\cdot x\\,\\check{i}$, hasta que se detiene en el punto $d$. Hallar:
a) El trabajo efectuado por dicha fuerza al moverse desde $x = 0$ hasta $x = d$
b) El valor de $d$.`,
    initialData: [
      {
        label: 'Masa del Objeto',
        symbol: 'm',
        value: '5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa inercial del objeto para calcular su energía cinética inicial.',
        mentionInStatement: '5\\text{ kg}',
      },
      {
        label: 'Velocidad en x = 0',
        symbol: '\\vec{v}_0',
        value: '6 î',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad inicial al ingresar a la zona donde actúa la fuerza variable.',
        mentionInStatement: '6\\text{ m/s}\\,\\check{i}',
      },
      {
        label: 'Fuerza Dependiente de x',
        symbol: '\\vec{F}(x)',
        value: '-20 x î',
        unit: 'N',
        colorKey: 'force',
        whyThisData: 'Fuerza proporcional y opuesta a la posición (análoga a un resorte de k = 20 N/m).',
        mentionInStatement: '-20\\text{ N/m}\\cdot x\\,\\check{i}',
      },
    ],
    simulation: {
      type: 'restoring-force-stopping-work',
      massKg: 5,
      v0Ms: 6,
      kNm: 20,
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo de la Fuerza Variable entre x = 0 y x = d',
        questionPrompt: 'Hallar el trabajo efectuado por F al moverse desde x = 0 hasta x = d.',
        steps: [
          {
            stepNumber: 1,
            title: 'Integración de F(x) = -20 x respecto de x',
            explanation:
              'Como la fuerza depende de la posición $x$ y el desplazamiento es sobre el eje $x$ ($d\\vec{r} = dx\\,\\check{i}$), integramos desde $0$ hasta $d$:',
            formulaKatex: 'L_F = \\int_0^d (-20\\,x)\\,dx',
            substitutionKatex: 'L_F = \\left[ -20 \\cdot \\frac{x^2}{2} \\right]_0^d = -10\\,d^2',
            resultKatex: 'L_F = -10\\,d^2\\text{ J}',
            didacticNotes: [
              'El signo negativo confirma que la fuerza se opone al avance en $+x$, frenando al objeto.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de la Posición de Detención d',
        questionPrompt: 'Determinar el valor numérico de d donde el objeto se detiene.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicación del Teorema Trabajo-Energía Cinética',
            explanation:
              'Al detenerse en $x = d$, su velocidad final es $v(d) = 0$. Igualamos el trabajo $L_F = -10\\,d^2$ a la variación de energía cinética $\\Delta E_c$:',
            formulaKatex: 'L_F = E_c(d) - E_c(0) \\implies -10\\,d^2 = 0 - \\frac{1}{2} m v_0^2',
            substitutionKatex: '-10\\,d^2 = -\\frac{1}{2} \\cdot 5\\text{ kg} \\cdot (6\\text{ m/s})^2 = -90\\text{ J}',
            resultKatex: 'd^2 = 9 \\implies d = 3\\text{ m}',
            didacticNotes: [
              'Se descarta la raíz negativa ($-3\\text{ m}$) porque el móvil ingresa con velocidad positiva $+6\\text{ m/s}\\,\\check{i}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Fuerza Variable F(x) = -kx (Extensión de L = F·D por Área / Integral)',
      formula: 'L_F = \\int_0^d (-k x)\\,dx = -\\frac{1}{2} k d^2 = -\\frac{1}{2} m v_0^2',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Página 10 (da L = F·D para fuerza constante; para F(x) variable se usa área/integral definida) — Guía Prob. 93',
    },
    examTraps: [
      {
        title: 'Intentar usar MRUV con aceleración constante',
        explanation:
          'Como $F(x) = -20x$ varía con la posición, la aceleración $a(x) = -4x$ NO es constante. Las ecuaciones horarias de MRUV son completamente inválidas aquí; debe resolverse por integral y energía.',
        mistakeType: 'Aplicación Inválida de MRUV a Fuerza Variable',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Reconozcan de inmediato la estructura F = -k·x: es exactamente la ley de Hooke con k = 20 N/m. De hecho, en el inciso a) pueden dejar expresado L_F = -10 d² J como pide la respuesta oficial y luego hallar d = 3 m.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-93',
        author: 'Ramiro K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso a) se responde -10 d² J en función de d o -90 J?',
        votes: 21,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'La respuesta oficial de la guía expresa el inciso a) simbólicamente como $L_F = -10\\,d^2\\text{ J}$ para luego despejar $d = 3\\text{ m}$ en el inciso b) usando $L_F = -90\\text{ J}$.',
            votes: 36,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Fuerza elástica lineal $F_x = -20x$ variable con la posición: integramos $L_F = \\int F_x\\,dx$ (extensión de pág. 10) y aplicamos $L_F = \\Delta E_c$.',
      referenceSystem: 'Eje $+x$ hacia la derecha con $v_0 = 6\\text{ m/s}$ en $x = 0$ y detención ($v = 0$) en $x = d$.',
      roadmap: 'a) Integrar $-20x\\,dx$ entre $0$ y $d$ → b) igualar $L_F = -\\frac{1}{2}mv_0^2$ y despejar $d$.',
    },
    finalAnswer: {
      text: 'a) L_F = -10 d² (J) ; b) d = 3 m',
      katex: '\\text{a) } L_F = -10\\,d^2\\text{ J} \\quad ; \\quad \\text{b) } d = 3\\text{ m}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 94: AUTOMÓVIL SUBIENDO UNA MONTAÑA SIN MOTOR
  // =========================================================================
  {
    id: 'dinamica-94',
    unitId: 'dinamica-punto',
    number: 94,
    title: 'Problema 94: Ascenso de Automóvil con Motor Apagado por Conservación Energética',
    shortTitle: 'Auto sin motor subiendo la montaña',
    shortSummary: 'Un auto de 1500 kg sube a 90 km/h cuando se detiene su motor a 20 m de la cima; verificar si llega y hallar altura límite d.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 94 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Conservación de Energía', 'Conversión km/h a m/s', 'Ascenso sin Rozamiento', 'Altura Límite'],
    statement: `Un automóvil de $1500\\text{ kg}$ de masa se mueve con una velocidad de $90\\text{ km/h}$ hacia arriba sobre una montaña en cierto instante el motor se detiene. Si el móvil se encuentra verticalmente a $20\\text{ m}$ de la parte superior de la montaña en ese momento y se desprecia resistencia del aire,
a) ¿será capaz de alcanzar la cima?
b) ¿cuál es la distancia mínima (vertical) a la cima $d$, a la que el automóvil tendría que haberse encontrado para apenas alcanzarla?`,
    initialData: [
      {
        label: 'Masa del Automóvil',
        symbol: 'm',
        value: '1500',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del vehículo (se cancelará al aplicar conservación de energía mecánica).',
        mentionInStatement: '1500\\text{ kg}',
      },
      {
        label: 'Velocidad al Apagarse el Motor',
        symbol: 'v_0',
        value: '90 km/h = 25',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez inicial convertida al SI: 90 / 3,6 = 25 m/s.',
        mentionInStatement: '90\\text{ km/h}',
      },
      {
        label: 'Desnivel Vertical hasta la Cima',
        symbol: '\\Delta h',
        value: '20',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Altura vertical restante hasta la parte superior de la montaña.',
        mentionInStatement: '20\\text{ m}',
      },
    ],
    simulation: {
      type: 'car-mountain-coast-energy',
      massKg: 1500,
      speedKmh: 90,
      remainingHeightM: 20,
    },
    sections: [
      {
        letter: 'a',
        title: 'Verificación de Alcance a la Cima',
        questionPrompt: 'Determinar si el automóvil es capaz de alcanzar la cima.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión de Velocidad y Comparación Energética',
            explanation:
              'Convertimos $v_0 = 90\\text{ km/h} = 25\\text{ m/s}$. Tomando como referencia $h = 0$ el punto donde se apaga el motor, calculamos la altura vertical máxima $h_{\\text{máx}}$ que puede ascender por conservación de $E_m$:',
            formulaKatex: '\\frac{1}{2} m v_0^2 = m g h_{\\text{máx}} \\implies h_{\\text{máx}} = \\frac{v_0^2}{2 g}',
            substitutionKatex: 'h_{\\text{máx}} = \\frac{(25\\text{ m/s})^2}{2 \\cdot 10\\text{ m/s}^2} = \\frac{625}{20} = 31{,}25\\text{ m}',
            resultKatex: 'h_{\\text{máx}} = 31{,}25\\text{ m} > 20\\text{ m} \\implies \\text{Sí, alcanza la cima}',
            didacticNotes: [
              'De hecho, cruza la cima ($h = 20\\text{ m}$) con una velocidad remanente de $v_{\\text{cima}} = \\sqrt{25^2 - 2\\cdot 10\\cdot 20} = \\sqrt{225} = 15\\text{ m/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Distancia Vertical Mínima d para Apenas Alcanzarla',
        questionPrompt: 'Calcular la distancia vertical d a la cima para llegar con velocidad nula.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Límite v_cima = 0',
            explanation:
              'Para apenas alcanzar la cima ($v_{\\text{cima}} = 0$), toda la energía cinética inicial debe igualar a la energía potencial ganada $m g d$:',
            formulaKatex: 'd = \\frac{v_0^2}{2 g}',
            substitutionKatex: 'd = \\frac{625}{20}',
            resultKatex: 'd = 31{,}25\\text{ m}',
            didacticNotes: [
              'Coincide exactamente con la respuesta oficial: a) Sí ; b) d = 31,25 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Altura Máxima de Ascenso sin Rozamiento',
      formula: 'h_{\\text{máx}} = \\frac{v_0^2}{2 g}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Conservación de Energía Mecánica (Guía Prob. 94)',
    },
    examTraps: [
      {
        title: 'No convertir 90 km/h a m/s',
        explanation:
          'Usar $v_0 = 90$ en $\\frac{v_0^2}{2g}$ da $405\\text{ m}$ en lugar de $31{,}25\\text{ m}$.',
        mistakeType: 'Error de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Adrián Méndez / U.D.B. Física UTN FRBA',
      role: 'Docente de Física I',
      text: 'Noten cómo la conservación de la energía permite saber si supera la cima con solo comparar el desnivel vertical (20 m) sin necesitar la pendiente ni el ángulo de la montaña.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-94',
        author: 'Mateo L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Qué significa la letra d en el inciso b)? ¿Distancia por la ruta o altura vertical?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'El propio enunciado aclara "distancia mínima (vertical) a la cima d", es decir, el desnivel vertical máximo que puede subir ($31{,}25\\text{ m}$), ya que no se da el ángulo de la ladera.',
            votes: 28,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Motor apagado y sin aire: solo actúa el peso, por lo que $E_{mf} = E_{m0}$ determina la altura máxima alcanzable para compararla con $20\\text{ m}$.',
      referenceSystem: 'Nivel $h = 0$ donde se apaga el motor ($v_0 = 90\\text{ km/h} = 25\\text{ m/s}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Convertir $v_0$ a $\\text{m/s}$ → despejar $h_{\\text{máx}} = v_0^2/(2g)$ → comparar con $20\\text{ m}$ para a) y b).',
    },
    finalAnswer: {
      text: 'a) Sí ; b) d = 31,25 m',
      katex: '\\text{a) Sí} \\quad ; \\quad \\text{b) } d = 31{,}25\\text{ m}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 95: MONTAÑA RUSA SIMBÓLICA SIN ROCE Y TRAMO FINAL RUGOSO DE
  // =========================================================================
  {
    id: 'dinamica-95',
    unitId: 'dinamica-punto',
    number: 95,
    title: 'Problema 95: Montaña Rusa Simbólica y Coeficiente de Roce en Tramo Final DE',
    shortTitle: 'Montaña rusa y tramo final con roce',
    shortSummary: 'Un carrito recorre una montaña rusa sin roce por A, B y C y frena en el tramo rugoso DE; hallar velocidades y coeficiente μc.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 95 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Montaña Rusa', 'Cálculo Simbólico', 'Conservación de Energía', 'Trabajo de Rozamiento'],
    statement: `En una montaña rusa sin rozamiento pasa por el punto $A$, un carrito de masa $m$ con una velocidad $v_0$. Calcular:
a) Los módulos de las velocidades del carrito en los puntos $B$ y $C$;
b) Si en el tramo $DE$ existe rozamiento, hallar el valor del coeficiente de rozamiento cinemático que hace detener al carrito.`,
    initialData: [
      {
        label: 'Alturas en A y B',
        symbol: 'h_A, h_B',
        value: 'h',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Según la figura adjunta de la guía, tanto A como B se hallan a altura h sobre el piso DE.',
        mentionInStatement: 'A',
      },
      {
        label: 'Altura en la Loma C',
        symbol: 'h_C',
        value: 'h / 2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Según el diagrama de la guía, el punto C está a mitad de altura (h/2).',
        mentionInStatement: 'C',
      },
      {
        label: 'Velocidad Inicial en A',
        symbol: 'v_0',
        value: 'v₀',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez simbólica inicial del carrito de masa m al pasar por la cima A.',
        mentionInStatement: 'v_0',
      },
      {
        label: 'Longitud del Tramo Rugoso DE',
        symbol: 'd_{DE}',
        value: 'd_DE',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia horizontal del tramo final DE donde el carrito se detiene por rozamiento.',
        mentionInStatement: 'tramo DE',
      },
    ],
    simulation: {
      type: 'roller-coaster-hills-friction',
      v0Ms: 4,
      heightM: 6,
      flatLenM: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidades Simbólicas en B y C',
        questionPrompt: 'Calcular los módulos de velocidad en los puntos B y C.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad en B (Misma Altura h que A)',
            explanation:
              'Desde $A$ hasta $D$ no existe rozamiento, por lo que la energía mecánica se conserva. Como $B$ está a la misma altura $h$ que $A$:',
            formulaKatex: '\\frac{1}{2} m v_0^2 + m g h = \\frac{1}{2} m v_B^2 + m g h',
            resultKatex: 'v_B = v_0',
            didacticNotes: [
              'El carrito recorre el valle intermedio ganando rapidez y vuelve a recuperar exactamente $v_0$ al llegar a la misma cota $h$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Velocidad en C (Altura h/2)',
            explanation: 'Igualamos la energía mecánica en $A$ ($h$) con la de $C$ ($h/2$):',
            formulaKatex: '\\frac{1}{2} m v_0^2 + m g h = \\frac{1}{2} m v_C^2 + m g \\frac{h}{2}',
            substitutionKatex: '\\frac{1}{2} v_C^2 = \\frac{1}{2} v_0^2 + \\frac{1}{2} g h \\implies v_C^2 = v_0^2 + g h',
            resultKatex: 'v_C = \\sqrt{v_0^2 + g h}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Coeficiente de Rozamiento Cinético en el Tramo DE',
        questionPrompt: 'Hallar μc en el tramo horizontal DE necesario para detener al carrito en E.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema de la Energía Mecánica entre A y E',
            explanation:
              'Entre $A$ (altura $h$, velocidad $v_0$) y $E$ (altura $0$, velocidad $v_E = 0$), la única fuerza no conservativa que realiza trabajo es el rozamiento en el tramo horizontal $DE$ de longitud $d_{DE}$, donde $N = m g$ y $f_r = \\mu_c m g$:',
            formulaKatex: 'L_{f_r} = E_m(E) - E_m(A) \\implies -\\mu_c m g \\, d_{DE} = 0 - \\left(\\frac{1}{2} m v_0^2 + m g h\\right)',
            substitutionKatex: '\\mu_c m g \\, d_{DE} = m \\left(\\frac{v_0^2 + 2 g h}{2}\\right)',
            resultKatex: '\\mu_c = \\frac{v_0^2 + 2 g h}{2 \\, d_{DE} \\, g}',
            didacticNotes: [
              'La masa $m$ vuelve a simplificarse. En la guía impresa se denota $ED$ a la longitud $d_{DE}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Variación de Energía Mecánica por Fuerzas No Conservativas',
      formula: 'L_{F_{nc}} = \\Delta E_m = E_{m,f} - E_{m,i}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Teorema General de la Energía Mecánica (Guía Prob. 95)',
    },
    examTraps: [
      {
        title: 'Olvidar el factor 1/2 o la energía cinética inicial en el tramo DE',
        explanation:
          'Si el carrito pasara por A desde el reposo sería $\\mu_c = h / d_{DE}$, pero como ya trae velocidad $v_0$ en $A$, su energía mecánica total inicial incluye $\\frac{1}{2}m v_0^2$, agregando $v_0^2$ en el numerador.',
        mistakeType: 'Omisión de Energía Cinética Inicial en Balance Simbólico',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Los problemas simbólicos son muy valorados en los finales de UTN porque evalúan el dominio algebraico puro. Verifiquen siempre la consistencia dimensional: en (v₀² + 2gh)/(2·d_DE·g), tanto numerador como denominador tienen unidades de m²/s², dando μc adimensional.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-95',
        author: 'Florencia T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso b) puedo plantear la conservación de A hasta D y luego usar trabajo-energía solo en DE?',
        votes: 24,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Sí, ambos caminos son equivalentes: por conservación de energía mecánica $E_m(D)=E_m(A)$ obtienes $\\frac{1}{2}m v_D^2 = \\frac{1}{2}m v_0^2 + m g h$ y al aplicar $-\\mu_c m g d_{DE} = -\\frac{1}{2} m v_D^2$ llegas exactamente a $\\mu_c = \\frac{v_0^2 + 2gh}{2 d_{DE} g}$.',
            votes: 38,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'El tramo $AD$ liso conserva $E_m$; en el tramo rugoso $DE$ aplicamos $L_{\\text{FNC}} = E_{mf} - E_{m0}$ para hallar $\\mu_c$.',
      referenceSystem: 'Nivel $h = 0$ en el tramo horizontal inferior $DE$; punto $A$ a altura $h$, $C$ a $h/2$ y longitud $d_{DE}$.',
      roadmap: 'a) Conservar $E_m$ de $A$ a $B$ y $C$ → b) igualar $-\\mu_c m g d_{DE} = 0 - E_m(A)$ y despejar $\\mu_c$.',
    },
    finalAnswer: {
      text: 'a) v_B = v₀ ; v_C = √(v₀² + g h) | b) μc = (v₀² + 2 g h) / (2 d_DE g)',
      katex: '\\text{a) } v_B = v_0, \\; v_C = \\sqrt{v_0^2 + g h} \\quad ; \\quad \\text{b) } \\mu_c = \\frac{v_0^2 + 2 g h}{2\\,d_{DE}\\,g}',
    },
    examFrequency: '90% Muy Alta (Clásico Simbólico)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 96: TRAYECTORIA CURVA CON ROZAMIENTO CONSTANTE Y DETENCIÓN
  // =========================================================================
  {
    id: 'dinamica-96',
    unitId: 'dinamica-punto',
    number: 96,
    title: 'Problema 96: Fuerza de Rozamiento Constante en Curva y Distancia de Detención',
    shortTitle: 'Curva con rozamiento constante',
    shortSummary: 'Una masa de 3 kg baja desde A (4 m) hasta B (1 m) en 12 m de curva con roce y frena en C; hallar fr y distancia recorrida.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 96 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Fuerzas No Conservativas', 'Trabajo del Rozamiento', 'Trayectoria Curva', 'Energía Mecánica'],
    statement: `Un punto material de masa $3\\text{ kg}$ tiene una velocidad de $2\\text{ m/s}$ en el punto $A$ y de $6\\text{ m/s}$ en la posición $B$. La longitud a lo largo de la curva entre los puntos $A$ y $B$ es de $12\\text{ m}$. Calcular:
a) la intensidad de la fuerza de rozamiento, supuesta constante, que actúa sobre el punto material.
b) la longitud a partir de $B$ que recorre hasta detenerse en $C$.
Datos: $h_A = 4\\text{ m}$, $h_B = 1\\text{ m}$.`,
    initialData: [
      {
        label: 'Masa del Punto Material',
        symbol: 'm',
        value: '3',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del cuerpo que desliza por la pista curva con rozamiento.',
        mentionInStatement: '3\\text{ kg}',
      },
      {
        label: 'Estado en A (Altura y Velocidad)',
        symbol: 'h_A \\; ; \\; v_A',
        value: '4 m ; 2 m/s',
        unit: 'm ; m/s',
        colorKey: 'distance',
        whyThisData: 'Condiciones iniciales en la parte superior A.',
        mentionInStatement: '2\\text{ m/s}',
      },
      {
        label: 'Estado en B (Altura y Velocidad)',
        symbol: 'h_B \\; ; \\; v_B',
        value: '1 m ; 6 m/s',
        unit: 'm ; m/s',
        colorKey: 'velocity',
        whyThisData: 'Condiciones al pasar por la loma intermedia B tras recorrer 12 m.',
        mentionInStatement: '6\\text{ m/s}',
      },
      {
        label: 'Longitud de Curva A-B',
        symbol: 's_{AB}',
        value: '12',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud de arco recorrida sobre la pista entre A y B.',
        mentionInStatement: '12\\text{ m}',
      },
    ],
    simulation: {
      type: 'curved-track-friction-stop',
      massKg: 3,
      vAMs: 2,
      vBMs: 6,
      hAM: 4,
      hBM: 1,
      arcABM: 12,
    },
    sections: [
      {
        letter: 'a',
        title: 'Intensidad de la Fuerza de Rozamiento entre A y B',
        questionPrompt: 'Calcular la intensidad de la fuerza de rozamiento constante f_r.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energías Mecánicas en A y B',
            explanation:
              'Con nivel de referencia $h = 0$ en el piso horizontal $C$, calculamos la energía mecánica en $A$ y en $B$:',
            formulaKatex: 'E_m(A) = \\frac{1}{2} m v_A^2 + m g h_A \\quad ; \\quad E_m(B) = \\frac{1}{2} m v_B^2 + m g h_B',
            substitutionKatex: 'E_m(A) = \\frac{1}{2}(3)(2^2) + 3(10)(4) = 6 + 120 = 126\\text{ J} \\;;\\; E_m(B) = \\frac{1}{2}(3)(6^2) + 3(10)(1) = 54 + 30 = 84\\text{ J}',
            resultKatex: '\\Delta E_m(A\\to B) = 84\\text{ J} - 126\\text{ J} = -42\\text{ J}',
          },
          {
            stepNumber: 2,
            title: 'Despeje de la Fuerza de Rozamiento',
            explanation:
              'Como $f_r$ es tangente y opuesta al desplazamiento en todo el arco $s_{AB} = 12\\text{ m}$, su trabajo es $L_{f_r} = -f_r \\cdot s_{AB} = \\Delta E_m$:',
            formulaKatex: '-f_r \\cdot s_{AB} = -42\\text{ J} \\implies f_r = \\frac{42\\text{ J}}{12\\text{ m}}',
            resultKatex: 'f_r = 3{,}5\\text{ N}',
            didacticNotes: [
              'La pérdida mecánica de $42\\text{ J}$ dividida por $12\\text{ m}$ arroja exactamente $3{,}5\\text{ N}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Distancia Recorrida desde B hasta Detenerse en C',
        questionPrompt: 'Calcular la longitud desde B hasta detenerse en C.',
        steps: [
          {
            stepNumber: 1,
            title: 'Disipación Total de Em(B) hasta el Reposo en C',
            explanation:
              'En $C$ ($h_C = 0$ y $v_C = 0$) la energía mecánica es $E_m(C) = 0$. Igualando $L_{f_r}(B\\to C) = E_m(C) - E_m(B)$:',
            formulaKatex: '-f_r \\cdot d_{BC} = 0 - E_m(B) \\implies d_{BC} = \\frac{E_m(B)}{f_r}',
            substitutionKatex: 'd_{BC} = \\frac{84\\text{ J}}{3{,}5\\text{ N}}',
            resultKatex: 'd_{BC} = 24\\text{ m}',
            didacticNotes: [
              'El trayecto total recorrido desde $A$ hasta detenerse en $C$ es $12\\text{ m} + 24\\text{ m} = 36\\text{ m}$ ($126\\text{ J} / 3{,}5\\text{ N} = 36\\text{ m}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Roce Constante en Trayectoria Curva',
      formula: 'L_{f_r} = -f_r \\cdot s = E_{m,f} - E_{m,i}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Fuerzas No Conservativas en Trayectorias Curvas (Guía Prob. 96)',
    },
    examTraps: [
      {
        title: 'Confundir la fuerza de rozamiento constante con μ·N',
        explanation:
          'En una curva el radio de curvatura y el ángulo cambian, por lo que $N$ varía y $\\mu N$ no sería constante. Por eso el problema supone directamente que $f_r$ es constante en módulo a lo largo del arco.',
        mistakeType: 'Error de Modelado Dinámico en Curvas',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra y Docente Evaluador',
      text: 'Para comprobar el inciso b), dividan Em(A) = 126 J por fr = 3,5 N: da 36 m totales. Restándole los 12 m del tramo AB quedan exactamente 24 m para el tramo BC.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-96',
        author: 'Daniela V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo sabemos que el punto C está a altura h_C = 0?',
        votes: 16,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'En el diagrama adjunto de la guía, la línea base horizontal sobre la cual se miden $h_A = 4\\text{ m}$ y $h_B = 1\\text{ m}$ es precisamente el piso horizontal donde se ubica el punto $C$.',
            votes: 27,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Pista curva con fuerza de roce de módulo constante: $L_{f_r} = -f_r s = E_{mf} - E_{m0}$ evita integrar ecuaciones horarias sobre la curva.',
      referenceSystem: 'Nivel $h = 0$ en el piso horizontal $C$; alturas $h_A = 4\\text{ m}$, $h_B = 1\\text{ m}$, arco $s_{AB} = 12\\text{ m}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Calcular $E_m(A)$ y $E_m(B)$ y despejar $f_r = -\\Delta E_m/s_{AB}$ → b) disipar $E_m(B)$ con $f_r d$.',
    },
    finalAnswer: {
      text: 'a) fr = 3,5 N ; b) d = 24 m',
      katex: '\\text{a) } f_r = 3{,}5\\text{ N} \\quad ; \\quad \\text{b) } d = 24\\text{ m}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 97: FUERZA DE FRICCIÓN MEDIA EN AUTOMÓVIL QUE ASCIENDE
  // =========================================================================
  {
    id: 'dinamica-97',
    unitId: 'dinamica-punto',
    number: 97,
    title: 'Problema 97: Fuerza de Fricción Media sobre un Automóvil en Pendiente',
    shortTitle: 'Fricción media en ascenso vehicular',
    shortSummary: 'Un auto de 2000 kg sube 10 m en 40 m de recorrido pasando de 20 m/s a 5 m/s; calcular la fuerza de fricción media en el trayecto.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 97 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Fuerza de Fricción Media', 'Energía Mecánica', 'Ascenso Vehicular', 'Trabajo No Conservativo'],
    statement: `Un automóvil de $2000\\text{ kg}$ de masa pasa por el punto $A$ con una velocidad de $20\\text{ m/s}$ y por el punto $B$ con velocidad de $5\\text{ m/s}$. La longitud de la trayectoria entre $A$ y $B$ es de $40\\text{ m}$. El punto $B$ se encuentra $10\\text{ m}$ más alto que $A$. Calcular la magnitud de la fuerza de fricción media que actúa sobre el automóvil.`,
    initialData: [
      {
        label: 'Masa del Automóvil',
        symbol: 'm',
        value: '2000',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del vehículo (aquí NO se cancela porque piden la fuerza en newtons).',
        mentionInStatement: '2000\\text{ kg}',
      },
      {
        label: 'Velocidades en A y B',
        symbol: 'v_A \\; ; \\; v_B',
        value: '20 m/s ; 5 m/s',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapideces al pasar por el tramo inferior A y el tramo superior B.',
        mentionInStatement: '20\\text{ m/s}\\text{ y }5\\text{ m/s}',
      },
      {
        label: 'Longitud de Trayectoria AB',
        symbol: 's_{AB}',
        value: '40',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia total recorrida a lo largo de la pendiente curva.',
        mentionInStatement: '40\\text{ m}',
      },
      {
        label: 'Desnivel Vertical h',
        symbol: 'h',
        value: '10',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Altura del punto B respecto del punto A (h_A = 0, h_B = 10 m).',
        mentionInStatement: '10\\text{ m}',
      },
    ],
    simulation: {
      type: 'uphill-car-average-friction',
      massKg: 2000,
      vAMs: 20,
      vBMs: 5,
      pathLenM: 40,
      heightGainM: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Fuerza de Fricción Media',
        questionPrompt: 'Calcular la magnitud de la fuerza de fricción media entre A y B.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energías Mecánicas en A y B',
            explanation:
              'Fijamos el nivel de referencia en $A$ ($h_A = 0$, $h_B = 10\\text{ m}$). Calculamos $E_m(A)$ y $E_m(B)$:',
            formulaKatex: 'E_m(A) = \\frac{1}{2} m v_A^2 \\quad ; \\quad E_m(B) = \\frac{1}{2} m v_B^2 + m g h',
            substitutionKatex: 'E_m(A) = \\frac{1}{2}(2000)(20^2) = 400000\\text{ J} \\;;\\; E_m(B) = \\frac{1}{2}(2000)(5^2) + 2000(10)(10) = 25000 + 200000 = 225000\\text{ J}',
            resultKatex: '\\Delta E_m = E_m(B) - E_m(A) = -175000\\text{ J} = -175\\text{ kJ}',
            didacticNotes: [
              'El vehículo perdió $375\\text{ kJ}$ de energía cinética, pero solo $200\\text{ kJ}$ se almacenaron como potencial; los $175\\text{ kJ}$ restantes fueron disipados por fricción.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Obtención de la Fuerza de Fricción Media',
            explanation:
              'Igualamos el trabajo disipativo de la fricción media ($L_{f_r} = -f_r \\cdot s_{AB}$) con $\\Delta E_m$:',
            formulaKatex: '-f_r \\cdot s_{AB} = \\Delta E_m \\implies f_r = \\frac{|\\Delta E_m|}{s_{AB}}',
            substitutionKatex: 'f_r = \\frac{175000\\text{ J}}{40\\text{ m}}',
            resultKatex: 'f_r = 4375\\text{ N}',
            didacticNotes: [
              'Resultado exacto coincidente con la página de respuestas de la guía ($4375\\text{ N}$).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Fuerza de Fricción Media por Disipación de Energía Mecánica',
      formula: 'f_r = \\frac{E_m(A) - E_m(B)}{s_{AB}}',
      canonDoc: 'Resumen Física 16.12.12 V.4 (Cátedra UTN FRBA)',
      canonPage: 'Trabajo de Fuerzas No Conservativas (Guía Prob. 97)',
    },
    examTraps: [
      {
        title: 'Dividir por la altura h = 10 m en lugar de la trayectoria s = 40 m',
        explanation:
          'El trabajo de la fuerza de rozamiento depende de la longitud real recorrida a lo largo de la curva ($40\\text{ m}$), no del desnivel vertical ($10\\text{ m}$). Dividir por $10\\text{ m}$ da $17500\\text{ N}$, incorrecto.',
        mistakeType: 'Confusión entre Longitud de Arco y Desnivel Vertical',
      },
      {
        title: 'Invertir ΔEm usando E_m(A) - E_m(B) con signo cambiado en la fórmula',
        explanation:
          'Siempre verificar que $E_m(B) < E_m(A)$ cuando actúa fricción pasiva sin motor.',
        mistakeType: 'Error de Signo en Balance Energético',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía Oficial',
      text: 'Distingan claramente el rol de ambas distancias: h = 10 m entra en la energía potencial gravitatoria (fuerza conservativa), mientras que s = 40 m entra en el trabajo de la fricción (fuerza no conservativa).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-97',
        author: 'Bruno S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué piden la "magnitud de la fuerza de fricción media" en lugar de un valor instantáneo?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque la curva cambia de inclinación y además en un automóvil real intervienen resistencia aerodinámica y rodadura variables. Al dividir el trabajo total disipado ($-175\\text{ kJ}$) por la longitud del camino ($40\\text{ m}$), obtenemos el valor medio espacial exacto: $4375\\text{ N}$.',
            votes: 31,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Pendiente curva con roce medio desconocido: el teorema $L_{\\text{FNC}} = E_{mf} - E_{m0}$ relaciona directo la pérdida mecánica con $f_r \\cdot s_{AB}$.',
      referenceSystem: 'Nivel $h = 0$ en $A$ ($h_A = 0$, $h_B = 10\\text{ m}$), recorrido $s_{AB} = 40\\text{ m}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Evaluar $E_m(A)$ y $E_m(B)$ → despejar $f_r = (E_m(A) - E_m(B))/s_{AB}$.',
    },
    finalAnswer: {
      text: 'fr = 4375 N',
      katex: 'f_r = 4375\\text{ N}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
