import { Exercise } from '@/types/exercise';

export const DINAMICA_P98_P119: Exercise[] = [
  // =========================================================================
  // PROBLEMA 98: PÉNDULO IDEAL EN PUNTOS A, B Y C
  // =========================================================================
  {
    id: 'dinamica-98',
    unitId: 'dinamica-punto',
    number: 98,
    title: 'Problema 98: Péndulo Ideal — Velocidad, Tensión y Aceleración en Tres Puntos',
    shortTitle: 'Péndulo ideal en puntos A, B y C',
    shortSummary: 'Un péndulo de 0,5 kg y 1 m cae desde la horizontal A; hallar velocidad, tensión y aceleración total en A, B y C (53°).',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 98 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Trabajo y Energía', 'Péndulo Simple', 'Dinámica Circular', 'Tensión', 'Aceleración Intrínseca'],
    statement: `El péndulo ideal de la figura cuya lenteja posee una masa $0{,}5\\text{ kg}$, tiene una longitud de $1\\text{ m}$. Cuando se lo deja oscilar, la masa baja describiendo un arco de circunferencia.
a) Calcular el módulo de la velocidad con que cruza la vertical que pasa por $O$ (punto $B$).
b) Ídem para el punto $C$.
c) Hallar para ambos casos la tensión de la cuerda.
d) Hallar la aceleración en los puntos $A$, $B$, y $C$, en módulo dirección y sentido.`,
    initialData: [
      {
        label: 'Masa de la Lenteja',
        symbol: 'm',
        value: '0.5',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa puntual suspendida del hilo ideal.',
        mentionInStatement: '0,5 kg',
      },
      {
        label: 'Longitud del Hilo',
        symbol: 'l',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de la trayectoria circular alrededor del pivote O.',
        mentionInStatement: '1 m',
      },
      {
        label: 'Ángulo en el Punto C',
        symbol: '\\theta_C',
        value: '53',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Ángulo respecto de la vertical OB indicado en la figura.',
        mentionInStatement: 'punto C',
      },
      {
        label: 'Aceleración Gravitatoria',
        symbol: 'g',
        value: '10',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Valor canónico UTN FRBA.',
        mentionInStatement: '',
      },
    ],
    simulation: {
      type: 'pendulum-three-points',
      massKg: 0.5,
      lengthM: 1,
      angleCDeg: 53,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad en el Punto B (Cruce por la Vertical)',
        questionPrompt: 'Calcular el módulo de la velocidad con que cruza la vertical que pasa por O (punto B).',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Energía Mecánica entre A y B',
            explanation:
              'La tensión $\\vec{T}$ es siempre perpendicular al desplazamiento, por lo que $L_T = 0$. Solo trabaja la fuerza peso (conservativa). Tomando nivel cero de energía potencial en $B$, en $A$ el hilo está horizontal ($h_A = l = 1\\text{ m}$, $v_A = 0$):',
            formulaKatex: 'm g l = \\frac{1}{2} m v_B^2 \\implies v_B = \\sqrt{2 g l}',
            substitutionKatex: 'v_B = \\sqrt{2 \\cdot 10\\text{ m/s}^2 \\cdot 1\\text{ m}} = \\sqrt{20}\\text{ m/s}',
            resultKatex: 'v_B = \\sqrt{20}\\text{ m/s} \\approx 4{,}47\\text{ m/s}',
            didacticNotes: [
              'La rapidez en el punto más bajo es independiente de la masa de la lenteja.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad en el Punto C (θ = 53°)',
        questionPrompt: 'Calcular el módulo de la velocidad en el punto C.',
        steps: [
          {
            stepNumber: 2,
            title: 'Energía Mecánica entre A y C',
            explanation:
              'Respecto del nivel de $A$, la lenteja desciende una altura $\\Delta h = l \\cos 53^\\circ = 1 \\cdot 0{,}6 = 0{,}6\\text{ m}$ (es decir, queda a $h_C = l(1 - \\cos 53^\\circ) = 0{,}4\\text{ m}$ sobre $B$):',
            formulaKatex: 'm g l = m g l (1 - \\cos 53^\\circ) + \\frac{1}{2} m v_C^2 \\implies v_C = \\sqrt{2 g l \\cos 53^\\circ}',
            substitutionKatex: 'v_C = \\sqrt{2 \\cdot 10\\text{ m/s}^2 \\cdot 1\\text{ m} \\cdot 0{,}6} = \\sqrt{12}\\text{ m/s}',
            resultKatex: 'v_C = \\sqrt{12}\\text{ m/s} \\approx 3{,}46\\text{ m/s}',
            didacticNotes: [
              'Con la convención UTN FRBA: $\\cos 53^\\circ = 0{,}6$ y $\\sin 53^\\circ = 0{,}8$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Tensión de la Cuerda en B y C',
        questionPrompt: 'Hallar para ambos casos la tensión de la cuerda.',
        steps: [
          {
            stepNumber: 3,
            title: 'Dinámica Radial en B y en C',
            explanation:
              'Proyectamos la Segunda Ley de Newton sobre el eje radial apuntando hacia el centro $O$:\n$$T - m g \\cos\\theta = m a_c = m \\frac{v^2}{l}$$\nEn $B$ ($\\theta = 0^\\circ$, $v_B^2 = 2gl$) y en $C$ ($\\theta = 53^\\circ$, $v_C^2 = 2gl\\cos 53^\\circ$):',
            formulaKatex: 'T_B = m g + m \\frac{v_B^2}{l} = 3 m g \\quad ; \\quad T_C = m g \\cos 53^\\circ + m \\frac{v_C^2}{l} = 3 m g \\cos 53^\\circ',
            substitutionKatex: 'T_B = 3(0{,}5)(10) = 15\\text{ N} \\quad ; \\quad T_C = 3(0{,}5)(10)(0{,}6) = 9\\text{ N}',
            resultKatex: 'T_B = 15\\text{ N} \\quad ; \\quad T_C = 9\\text{ N}',
            didacticNotes: [
              'En el punto inferior B la tensión triplica al peso cuando se suelta desde la horizontal.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Aceleración en Módulo, Dirección y Sentido en A, B y C',
        questionPrompt: 'Hallar la aceleración en los puntos A, B y C, en módulo dirección y sentido.',
        steps: [
          {
            stepNumber: 4,
            title: 'Componentes Intrínsecas en Cada Posición',
            explanation:
              '1. En **A** ($v_A = 0$): $a_{c,A} = 0$, $a_{t,A} = g \\sin 90^\\circ = 10\\text{ m/s}^2$ vertical hacia abajo.\n2. En **B** ($\\theta = 0^\\circ$): $a_{t,B} = 0$, $a_{c,B} = \\frac{v_B^2}{l} = 20\\text{ m/s}^2$ vertical hacia arriba.\n3. En **C** ($\\theta = 53^\\circ$): $a_{c,C} = \\frac{12}{1} = 12\\text{ m/s}^2$ hacia $O$ y $a_{t,C} = g \\sin 53^\\circ = 8\\text{ m/s}^2$ tangente hacia $B$:',
            formulaKatex: 'a_C = \\sqrt{a_{c,C}^2 + a_{t,C}^2} \\quad ; \\quad \\tan\\varphi = \\frac{a_{t,C}}{a_{c,C}}',
            substitutionKatex: 'a_C = \\sqrt{12^2 + 8^2} = \\sqrt{208} \\approx 14{,}4\\text{ m/s}^2 \\quad ; \\quad \\varphi = \\arctan\\left(\\frac{8}{12}\\right) \\approx 33{,}7^\\circ',
            resultKatex: 'a_A = 10\\text{ m/s}^2 (\\downarrow) \\; ; \\; a_B = 20\\text{ m/s}^2 (\\uparrow) \\; ; \\; a_C \\approx 14{,}4\\text{ m/s}^2 \\text{ a } 33{,}7^\\circ \\text{ de la cuerda}',
            didacticNotes: [
              'El ángulo de 33,7° se mide desde la dirección de la cuerda (hacia O) hacia la derecha.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación Energética y Dinámica Intrínseca en el Péndulo',
      formula: 'v(\\theta) = \\sqrt{2 g l \\cos\\theta}, \\quad T = 3 m g \\cos\\theta, \\quad \\vec{a} = a_c \\check{e}_n + a_t \\check{e}_t',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo, Energía y Movimiento Circular (Guía Pág. 24 y 43–44, Prob. 98)',
    },
    examTraps: [
      {
        title: 'Igualar la tensión al peso en el punto B',
        explanation:
          'En el punto más bajo la velocidad es máxima y la trayectoria es curva, por lo que existe aceleración centrípeta hacia arriba: T_B = P + m v_B²/l = 15 N, no 5 N.',
        mistakeType: 'Olvidar la Aceleración Centrípeta en el Punto Inferior',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Combina energía para hallar velocidades rápidamente sin integrar ecuaciones diferenciales, y luego pasa a coordenadas intrínsecas (normal y tangencial) para despejar tensiones y aceleraciones.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-98',
        author: 'Lucía F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cómo se define el sentido de 33,7° en la aceleración del punto C?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La componente normal a_c = 12 m/s² apunta por la cuerda hacia O y la tangencial a_t = 8 m/s² apunta perpendicularmente hacia la derecha (descenso). La resultante queda a arctan(8/12) = 33,7° desde la cuerda hacia la derecha.',
            votes: 22,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Péndulo ideal: la tensión es perpendicular al arco ($L_T = 0$), luego $E_{mf} = E_{m0}$ da las rapideces y Newton radial da tensiones y $a_c$.',
      referenceSystem: 'Nivel $h = 0$ en el punto más bajo $B$; eje radial positivo hacia el centro $O$, longitud $l = 1\\text{ m}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a,b) Hallar $v_B$ y $v_C$ por $E_m$ → c) despejar $T_B, T_C$ con Newton radial → d) calcular $a_c, a_t$ en $A, B, C$.',
    },
    finalAnswer: {
      text: 'a) v_B = √20 ≈ 4,47 m/s; b) v_C = √12 ≈ 3,46 m/s; c) T_B = 15 N, T_C = 9 N; d) a_A = 10 m/s² (↓), a_B = 20 m/s² (↑), a_C ≈ 14,4 m/s² a 33,7° desde la cuerda hacia la derecha.',
      katex: 'v_B \\approx 4{,}47\\text{ m/s}, \\; v_C \\approx 3{,}46\\text{ m/s}, \\; T_B = 15\\text{ N}, \\; T_C = 9\\text{ N}, \\; a_C \\approx 14{,}4\\text{ m/s}^2',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 99: PÉNDULO DE 50 CM — ÁNGULO INICIAL Y RAPIDEZ A 37°
  // =========================================================================
  {
    id: 'dinamica-99',
    unitId: 'dinamica-punto',
    number: 99,
    title: 'Problema 99: Péndulo de 50 cm — Ángulo de Separación y Velocidad a 37°',
    shortTitle: 'Péndulo: ángulo inicial y v a 37°',
    shortSummary: 'Un péndulo de 50 cm pasa por el punto inferior a 1,71 m/s; hallar el ángulo inicial α y la rapidez cuando θ = 37°.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 99 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Conservación de Energía', 'Péndulo', 'Trigonometría', 'Velocidad'],
    statement: `Un péndulo compuesto por una cuerda de longitud $50\\text{ cm}$ y una lenteja de masa $m$, se separa de la vertical con un ángulo $\\alpha$.
a) Determinar dicho ángulo si el valor del módulo de la velocidad de la esfera, cuando la misma pasa por su posición inferior, es de $1{,}71\\text{ m/s}$.
b) Determinar el módulo de la velocidad de la esfera al pasar por el punto en que el ángulo con la vertical es de $37^\\circ$.`,
    initialData: [
      {
        label: 'Longitud de la Cuerda',
        symbol: 'l',
        value: '0.5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Radio de giro de la lenteja en unidades del SI (50 cm = 0,5 m).',
        mentionInStatement: '50 cm',
      },
      {
        label: 'Rapidez en el Punto Inferior',
        symbol: 'v_{\\text{inf}}',
        value: '1.71',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad máxima en la posición más baja de la oscilación.',
        mentionInStatement: '1,71 m/s',
      },
      {
        label: 'Ángulo Intermedio',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Posición angular en la cual se solicita la rapidez.',
        mentionInStatement: '37°',
      },
    ],
    simulation: {
      type: 'pendulum-angle-speed',
      lengthM: 0.5,
      vBottomMs: 1.71,
      angleCDeg: 37,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación del Ángulo Inicial α',
        questionPrompt: 'Determinar el ángulo α si la rapidez en la posición inferior es 1,71 m/s.',
        steps: [
          {
            stepNumber: 1,
            title: 'Altura Inicial en Función del Ángulo α',
            explanation:
              'Tomando el nivel cero en el punto inferior, la altura al separarse un ángulo $\\alpha$ es $h_\\alpha = l(1 - \\cos\\alpha)$. Como la tensión no realiza trabajo, se conserva la energía mecánica:',
            formulaKatex: 'm g l (1 - \\cos\\alpha) = \\frac{1}{2} m v_{\\text{inf}}^2 \\implies \\cos\\alpha = 1 - \\frac{v_{\\text{inf}}^2}{2 g l}',
            substitutionKatex: '\\cos\\alpha = 1 - \\frac{(1{,}71)^2}{2 \\cdot 10 \\cdot 0{,}5} = 1 - \\frac{2{,}9241}{10} \\approx 0{,}7076',
            resultKatex: '\\alpha \\approx 45^\\circ',
            didacticNotes: [
              'La masa m se cancela completamente en la ecuación energética.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Rapidez al Pasar por θ = 37°',
        questionPrompt: 'Determinar el módulo de la velocidad cuando el ángulo con la vertical es 37°.',
        steps: [
          {
            stepNumber: 2,
            title: 'Balance Energético entre el Punto Inferior y θ = 37°',
            explanation:
              'A los $37^\\circ$, la altura respecto del punto inferior es $h_{37^\\circ} = l(1 - \\cos 37^\\circ) = 0{,}5(1 - 0{,}8) = 0{,}1\\text{ m}$:',
            formulaKatex: '\\frac{1}{2} m v_{\\text{inf}}^2 = \\frac{1}{2} m v_{37^\\circ}^2 + m g l (1 - \\cos 37^\\circ)',
            substitutionKatex: 'v_{37^\\circ} = \\sqrt{1{,}71^2 - 2 \\cdot 10 \\cdot 0{,}5 \\cdot (1 - 0{,}8)} = \\sqrt{2{,}9241 - 2} = \\sqrt{0{,}9241}',
            resultKatex: 'v_{37^\\circ} \\approx 0{,}96\\text{ m/s}',
            didacticNotes: [
              'Usar la energía en el punto inferior evita acumular errores de redondeo de α.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relación Altura-Ángulo en Oscilaciones Pendulares',
      formula: 'h(\\theta) = l(1 - \\cos\\theta), \\quad v(\\theta) = \\sqrt{v_{\\text{inf}}^2 - 2 g l (1 - \\cos\\theta)}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Conservación de la Energía (Guía Pág. 24 y 44, Prob. 99)',
    },
    examTraps: [
      {
        title: 'Usar l·cos(α) o l·sen(α) como altura respecto al punto inferior',
        explanation:
          'La altura respecto al punto más bajo siempre es l - l·cos(α) = l(1 - cos α), nunca l·cos(α).',
        mistakeType: 'Error Geométrico en Desnivel Pendular',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Verifica siempre que 1 - cos(θ) valga 0 para θ = 0° (punto más bajo) y 1 para θ = 90° (horizontal); es una comprobación rápida infalible en el examen.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-99',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué da casi 45° exacto?',
        votes: 11,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Con g = 10 m/s², √(10·(1 - √2/2)) ≈ 1,7114 m/s, que en el enunciado se redondeó a 1,71 m/s.',
            votes: 14,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sin roce en el pivote ni aire, la tensión no trabaja ($L_T = 0$) y la conservación $E_{mf} = E_{m0}$ vincula altura inicial y rapidez.',
      referenceSystem: 'Nivel $h = 0$ en el punto inferior del arco ($l = 0{,}5\\text{ m}$), ángulo $\\alpha$ desde la vertical y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Igualar $mgl(1-\\cos\\alpha) = \\frac{1}{2}mv_{\\text{inf}}^2$ para despejar $\\alpha$ → b) repetir en $\\theta = 37^\\circ$.',
    },
    finalAnswer: {
      text: 'a) α = 45°; b) v = 0,96 m/s.',
      katex: '\\text{a) } \\alpha = 45^\\circ \\quad ; \\quad \\text{b) } v = 0{,}96\\text{ m/s}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 100: PÉNDULO CON CLAVO P — CONDICIÓN DE VUELTA COMPLETA
  // =========================================================================
  {
    id: 'dinamica-100',
    unitId: 'dinamica-punto',
    number: 100,
    title: 'Problema 100: Péndulo Interrumpido por Clavo — Condición de Vuelta Completa',
    shortTitle: 'Péndulo con clavo y vuelta mínima',
    shortSummary: 'Un péndulo de largo l se suelta horizontalmente y choca un clavo P a distancia d bajo O; demostrar que d ≥ 0,6 l para dar una vuelta.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 100 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Péndulo con Clavo', 'Vuelta Completa', 'Tensión Mínima', 'Conservación de Energía'],
    statement: `En el péndulo de la figura el hilo tiene una masa despreciable. Se coloca un clavo en la posición $P$ a una distancia $d$ por debajo del punto $O$.
Demostrar que $d$ debe ser por lo menos $0{,}6\\,l$ para que el punto material de masa $m$ pueda dar al menos una vuelta completa con centro en el clavo.`,
    initialData: [
      {
        label: 'Longitud Total del Hilo',
        symbol: 'l',
        value: 'l',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Parámetro simbólico de longitud del péndulo antes de tocar el clavo.',
        mentionInStatement: '0,6 l',
      },
      {
        label: 'Posición del Clavo P',
        symbol: 'd',
        value: '\\ge 0.6\\,l',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia vertical del clavo P por debajo del pivote O.',
        mentionInStatement: 'distancia d por debajo del punto O',
      },
      {
        label: 'Radio de Giro Alrededor del Clavo',
        symbol: 'R',
        value: 'l - d',
        unit: 'm',
        colorKey: 'optics',
        whyThisData: 'Radio efectivo de la circunferencia centrada en P.',
        mentionInStatement: 'con centro en el clavo',
      },
    ],
    simulation: {
      type: 'pendulum-peg-loop',
      lengthM: 1,
      pegRatioD: 0.6,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Demostración Energética y Dinámica de d ≥ 0,6 l',
        questionPrompt: 'Demostrar que d debe ser por lo menos 0,6 l para dar al menos una vuelta completa alrededor de P.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Dinámica en el Punto Superior del Rulo Alrededor de P',
            explanation:
              'Al chocar el hilo contra el clavo $P$, la masa pasa a girar con radio $R = l - d$. En el punto más alto de esta circunferencia (a una altura $2R = 2(l - d)$ sobre el punto inferior), la Segunda Ley de Newton radial hacia $P$ es:\n$$T + m g = m \\frac{v_{\\text{cima}}^2}{R}$$\nPara que el hilo no pierda tensión ($T \\ge 0$):',
            formulaKatex: 'v_{\\text{cima}}^2 \\ge g R = g(l - d)',
            substitutionKatex: 'T \\ge 0 \\implies m \\frac{v_{\\text{cima}}^2}{l - d} \\ge m g',
            resultKatex: 'v_{\\text{cima}}^2 \\ge g(l - d)',
            didacticNotes: [
              'Si v_cima² < g R, el hilo se destensa antes de llegar arriba y la masa abandona la trayectoria circular.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Conservación de Energía y Despeje de d',
            explanation:
              'La masa parte del reposo desde la horizontal a la altura de $O$ (altura $l$ sobre el punto más bajo). Igualando la energía mecánica inicial con la del punto superior del rulo:',
            formulaKatex: 'm g l = m g \\cdot 2(l - d) + \\frac{1}{2} m v_{\\text{cima}}^2 \\implies v_{\\text{cima}}^2 = 2 g (2d - l)',
            substitutionKatex: '2 g (2d - l) \\ge g(l - d) \\implies 4d - 2l \\ge l - d \\implies 5d \\ge 3l',
            resultKatex: 'd \\ge \\frac{3}{5} l = 0{,}6\\,l',
            didacticNotes: [
              'Nota sobre la guía impresa: la hoja de respuestas (pág. 44 / pág. 46 del archivo) imprime "v = 1,41 m/s", remanente de una edición numérica anterior; la demostración simbólica solicitada por el enunciado vigente es d ≥ 0,6 l.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Tensión No Nula en Rulo Pendular',
      formula: 'T + m g = m \\frac{v^2}{l - d} \\ge m g \\implies d \\ge \\frac{3}{5} l = 0{,}6\\,l',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Dinámica Circular y Energía (Guía Pág. 24 y 44, Prob. 100)',
    },
    examTraps: [
      {
        title: 'Suponer que basta con v_cima = 0 para dar la vuelta',
        explanation:
          'Con un hilo flexible (a diferencia de una barra rígida), si v_cima = 0 la cuerda se afloja mucho antes de alcanzar la cima. Se requiere v_cima² ≥ g R.',
        mistakeType: 'Error de Condición Límite en Hilo Flexible',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Mide todas las alturas desde el punto más bajo de la trayectoria: inicial y₀ = l, cima del rulo y_cima = 2(l - d). Así los signos nunca fallan.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-100',
        author: 'Sofía L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la página de respuestas dice v = 1,41 m/s en el 100?',
        votes: 28,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Es una errata de arrastre de una edición vieja de la guía donde se daba l numérico y se pedía v en la cima (√2 ≈ 1,41 m/s). El enunciado actual pide únicamente demostrar d ≥ 0,6 l.',
            votes: 41,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Péndulo con clavo: se conserva $E_m$ hasta la cima del rulo de radio $R = l - d$, donde el hilo tenso exige $T \\ge 0$ en Newton radial.',
      referenceSystem: 'Nivel $h = 0$ en el punto más bajo; partida horizontal en $y_0 = l$, cima en $2(l-d)$ y eje radial hacia $P$.',
      roadmap: 'Imponer $T \\ge 0 \\implies v_{\\text{cima}}^2 \\ge g(l-d)$ → sustituir en $E_{m0} = E_{m,\\text{cima}}$ → despejar $d \\ge 0{,}6\\,l$.',
    },
    finalAnswer: {
      text: 'Demostrado: d ≥ 0,6 l. (Nota de guía pág. 46: la hoja de respuestas imprime erróneamente "v = 1,41 m/s" de una versión previa, mientras el enunciado vigente pide demostrar d ≥ 0,6 l).',
      katex: 'd \\ge 0{,}6\\,l \\quad (\\text{Guía p. 46 imprime errata } v = 1{,}41\\text{ m/s})',
    },
    examFrequency: '85% Alta (Clásico Teórico-Práctico)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 101: RAMPA Y PISTA CIRCULAR (LOOPING) — ALTURA MÍNIMA 2,5 R
  // =========================================================================
  {
    id: 'dinamica-101',
    unitId: 'dinamica-punto',
    number: 101,
    title: 'Problema 101: Rampa y Pista Circular Vertical — Altura Mínima 2,5 R',
    shortTitle: 'Rampa y rulo circular vertical',
    shortSummary: 'Una partícula desliza sin roce desde altura h hacia un rulo vertical de radio R; hallar h mínima para completar la vuelta sin despegarse.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 101 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Looping', 'Conservación de Energía', 'Normal Nula', 'Dinámica Circular'],
    statement: `Por una rampa sin rozamiento se deja deslizar una partícula desde una altura $h$. Al finalizar la rampa sigue una pista vertical y circular como muestra la figura. ¿Desde qué altura habrá que soltar la partícula para que pueda dar una vuelta completa sin desprenderse de la pista?`,
    initialData: [
      {
        label: 'Radio del Rulo Circular',
        symbol: 'R',
        value: 'R',
        unit: 'm',
        colorKey: 'optics',
        whyThisData: 'Radio de la pista circular vertical mostrado en la figura.',
        mentionInStatement: 'pista vertical y circular',
      },
      {
        label: 'Altura de Lanzamiento',
        symbol: 'h',
        value: 'h_{\\text{mín}}',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Incógnita medida desde el punto B hasta la posición A.',
        mentionInStatement: 'altura h',
      },
    ],
    simulation: {
      type: 'ramp-circular-loop',
      radiusM: 1,
      releaseHeightRatio: 2.5,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Altura Mínima h para No Desprenderse en C',
        questionPrompt: 'Hallar la altura h mínima para dar una vuelta completa sin desprenderse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición Crítica en el Punto Más Alto C',
            explanation:
              'En el punto superior $C$ ($h_C = 2R$), tanto la normal $N$ como el peso $m g$ apuntan hacia el centro del rulo. El límite de no desprendimiento ocurre cuando $N = 0$:',
            formulaKatex: 'N + m g = m \\frac{v_C^2}{R} \\xrightarrow{N \\ge 0} v_C^2 \\ge g R',
            substitutionKatex: 'v_{C,\\text{mín}}^2 = g R',
            resultKatex: 'v_C^2 \\ge g R',
            didacticNotes: [
              'El punto crítico de desprendimiento es C, pues allí la velocidad es mínima y el peso actúa enteramente en dirección centrípeta.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Conservación de la Energía Mecánica de A a C',
            explanation:
              'Al no haber rozamiento, se conserva la energía mecánica entre $A$ ($v_A = 0$, $y_A = h$) y $C$ ($y_C = 2R$):',
            formulaKatex: 'm g h = m g (2 R) + \\frac{1}{2} m v_C^2',
            substitutionKatex: 'm g h_{\\text{mín}} = 2 m g R + \\frac{1}{2} m (g R) = \\frac{5}{2} m g R',
            resultKatex: 'h_{\\text{mín}} = 2{,}5\\,R',
            didacticNotes: [
              'Si se soltara desde h = 2R, llegaría con velocidad cero a C pero caería antes por pérdida de contacto.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Looping en Pista Vertical Lisa',
      formula: 'h_{\\text{mín}} = 2R + \\frac{v_{C,\\text{mín}}^2}{2g} = 2R + \\frac{R}{2} = 2{,}5\\,R',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Energía y Dinámica Circular (Guía Pág. 24–25 y 44, Prob. 101)',
    },
    examTraps: [
      {
        title: 'Responder h = 2 R pensando solo en la energía potencial',
        explanation:
          'Igualar mgh = mg(2R) supone v_C = 0. Sin velocidad tangencial en C, la partícula se despega de la pista antes de llegar a C.',
        mistakeType: 'Ignorar la Energía Cinética Requerida en la Cima',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'El resultado h = 2,5 R es una piedra angular en Física I. Ten siempre claro cómo deducirlo en dos líneas: dinámica en C (N = 0 ⇒ v² = gR) + energía entre A y C.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-101',
        author: 'Nicolás B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Si h = 2,5 R, con qué fuerza presiona la pista en el punto inferior B?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En B, v_B² = 2 g (2,5 R) = 5 g R, así que N_B - mg = m (5gR)/R ⇒ N_B = 6 mg.',
            votes: 24,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Rizo liso: $L_N = 0$ conserva $E_m$; para no despegarse en la cima del círculo de radio $R$ imponemos $N \\ge 0$ en la ecuación centrípeta.',
      referenceSystem: 'Nivel $h = 0$ en la base de la pista circular ($y_C = 2R$), reposo en $y_A = h$ y eje radial hacia el centro.',
      roadmap: 'De $N = 0$ en $C$ obtener $v_C^2 = gR$ → igualar $mgh = mg(2R) + \\frac{1}{2}mv_C^2$ → despejar $h = 2{,}5\\,R$.',
    },
    finalAnswer: {
      text: 'h = 2,5 R.',
      katex: 'h = 2{,}5\\,R',
    },
    examFrequency: '95% Muy Alta (Clásico de Parcial)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 102: CAÍDA VERTICAL SOBRE RESORTE
  // =========================================================================
  {
    id: 'dinamica-102',
    unitId: 'dinamica-punto',
    number: 102,
    title: 'Problema 102: Caída Vertical sobre un Resorte — Máximo Acortamiento',
    shortTitle: 'Caída vertical sobre resorte',
    shortSummary: 'Un bloque de 2 kg cae desde 50 cm sobre un resorte vertical de k = 2400 N/m; calcular el máximo acortamiento del resorte.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 102 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Energía Potencial Elástica', 'Caída Libre', 'Ecuación Cuadrática', 'Conservación'],
    statement: `Se deja caer un bloque de $2\\text{ kg}$ de masa desde una altura de $50\\text{ cm}$ sobre un resorte vertical cuya constante elástica es $2400\\text{ N/m}$. Hallar el máximo acortamiento del resorte.`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa que cae libremente hasta comprimir el resorte.',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Altura sobre el Resorte',
        symbol: 'h_0',
        value: '0.5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia desde la posición inicial hasta el extremo libre del resorte (50 cm = 0,5 m).',
        mentionInStatement: '50 cm',
      },
      {
        label: 'Constante Elástica',
        symbol: 'k',
        value: '2400',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte vertical.',
        mentionInStatement: '2400 N/m',
      },
    ],
    simulation: {
      type: 'vertical-drop-spring',
      massKg: 2,
      dropHeightM: 0.5,
      springKNm: 2400,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Cálculo de la Compresión Máxima Δx',
        questionPrompt: 'Hallar el máximo acortamiento del resorte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Balance de Energía Mecánica con Nivel Cero en Compresión Máxima',
            explanation:
              'Cuando el resorte se acorta $\\Delta x$, el bloque desciende en total $h_0 + \\Delta x$. Tomando $y = 0$ en el punto de máxima compresión (donde $v = 0$):',
            formulaKatex: 'm g (h_0 + \\Delta x) = \\frac{1}{2} k \\Delta x^2',
            substitutionKatex: '2 \\cdot 10 \\cdot (0{,}5 + \\Delta x) = \\frac{1}{2} \\cdot 2400 \\cdot \\Delta x^2 \\implies 1200 \\Delta x^2 - 20 \\Delta x - 10 = 0',
            resultKatex: '120 \\Delta x^2 - 2 \\Delta x - 1 = 0',
            didacticNotes: [
              'No olvidar incluir el descenso adicional Δx en la energía potencial gravitatoria.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Resolución de la Ecuación Cuadrática',
            explanation:
              'Aplicamos la fórmula resolvente descartando la raíz negativa (que correspondería a un estiramiento no físico):',
            formulaKatex: '\\Delta x = \\frac{2 + \\sqrt{(-2)^2 - 4(120)(-1)}}{2 \\cdot 120}',
            substitutionKatex: '\\Delta x = \\frac{2 + \\sqrt{484}}{240} = \\frac{2 + 22}{240} = \\frac{24}{240} = 0{,}10\\text{ m}',
            resultKatex: '\\Delta x = 0{,}10\\text{ m} = 10\\text{ cm}',
            didacticNotes: [
              'La raíz cuadrada √484 = 22 es exacta.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Balance Gravitatorio-Elástico en Impacto Vertical',
      formula: 'm g (h_0 + \\Delta x) = \\frac{1}{2} k \\Delta x^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Energía Mecánica con Resortes (Guía Pág. 25 y 44, Prob. 102)',
    },
    examTraps: [
      {
        title: 'Omitir el término m·g·Δx y plantear m·g·h₀ = ½ k Δx²',
        explanation:
          'Durante la compresión del resorte el bloque sigue descendiendo y la gravedad continúa realizando trabajo positivo m·g·Δx. Omitirlo daría 9,1 cm en lugar de 10 cm.',
        mistakeType: 'Omisión del Desnivel Durante la Compresión',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Fija el nivel cero de altura en la posición final más baja del bloque; así la altura inicial es directamente h₀ + Δx y evitas errores de signo.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-102',
        author: 'Valentín S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué representa la otra raíz negativa de la cuadrática (-20/240 m)?',
        votes: 13,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Correspondería a una solución matemática si el bloque estuviera enganchado al resorte y oscilara por encima de la longitud natural, pero al solo apoyarse desde arriba Δx ≥ 0.',
            votes: 17,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Caída libre sobre resorte ideal: solo actúan peso y fuerza elástica (ambas conservativas), luego $E_{mf} = E_{m0}$.',
      referenceSystem: 'Nivel $h = 0$ en la compresión máxima (elongación $\\Delta x = 0$ antes del contacto); altura inicial $h_0 + \\Delta x$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Igualar $mg(h_0 + \\Delta x) = \\frac{1}{2}k\\Delta x^2$ → resolver la cuadrática tomando $\\Delta x > 0$.',
    },
    finalAnswer: {
      text: 'Δx = 10 cm (0,10 m).',
      katex: '\\Delta x = 10\\text{ cm} = 0{,}10\\text{ m}',
    },
    examFrequency: '90% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 103: PLANO INCLINADO Y RESORTE — SIN Y CON ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-103',
    unitId: 'dinamica-punto',
    number: 103,
    title: 'Problema 103: Plano Inclinado con Resorte — Sin Roce y con Rozamiento',
    shortTitle: 'Plano inclinado 37° con resorte',
    shortSummary: 'Un bloque de 10 kg baja por un plano de 37° y comprime un resorte 60 cm; hallar distancia y velocidad sin roce y luego con μc = 0,5.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 103 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Plano Inclinado', 'Resorte', 'Rozamiento Cinético', 'Teorema Trabajo-Energía'],
    statement: `Un resorte ideal de constante elástica $1000\\text{ N/m}$ se coloca en la parte inferior de un plano inclinado de $37^\\circ$ como indica la figura.
Desde el extremo superior del plano y a partir del reposo se deja deslizar sin rozamiento un bloque de $10\\text{ kg}$, se observa que se detiene después de comprimir el resorte $60\\text{ cm}$.
Calcular:
a) la distancia que deslizó el bloque hasta detenerse.
b) la velocidad del bloque en el instante en que toma contacto con el resorte.
c) repetir a) y b) considerando que entre el bloque y el plano existe rozamiento (coeficiente de rozamiento cinemático $0{,}5$) y que se suelta desde la misma posición que en la situación anterior.`,
    initialData: [
      {
        label: 'Constante del Resorte',
        symbol: 'k',
        value: '1000',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte en la base del plano.',
        mentionInStatement: '1000 N/m',
      },
      {
        label: 'Ángulo del Plano',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación del plano (sen 37° = 0,6; cos 37° = 0,8).',
        mentionInStatement: '37°',
      },
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa que desliza desde el reposo.',
        mentionInStatement: '10 kg',
      },
      {
        label: 'Compresión Inicial (Sin Roce)',
        symbol: '\\Delta x',
        value: '0.6',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Acortamiento observado sin fricción (60 cm = 0,6 m).',
        mentionInStatement: '60 cm',
      },
      {
        label: 'Coeficiente Cinético (Inciso c)',
        symbol: '\\mu_c',
        value: '0.5',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Coeficiente de roce cinemático en la segunda situación.',
        mentionInStatement: '0,5',
      },
    ],
    simulation: {
      type: 'incline-spring-friction-cases',
      massKg: 10,
      angleDeg: 37,
      springKNm: 1000,
      compressionM: 0.6,
      muC: 0.5,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Distancia Total Deslizada Sin Rozamiento',
        questionPrompt: 'Calcular la distancia que deslizó el bloque hasta detenerse.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conservación de la Energía Mecánica Sin Fricción',
            explanation:
              'La altura descendida al recorrer una distancia $d$ por el plano de $37^\\circ$ es $h = d \\sin 37^\\circ$. Igualando energía gravitatoria inicial y elástica final:',
            formulaKatex: 'm g d \\sin 37^\\circ = \\frac{1}{2} k \\Delta x^2',
            substitutionKatex: '10 \\cdot 10 \\cdot d \\cdot 0{,}6 = \\frac{1}{2} (1000)(0{,}6)^2 \\implies 60 d = 180',
            resultKatex: 'd = 3\\text{ m}',
            didacticNotes: [
              'De estos 3 m totales, los primeros 2,4 m corresponden al tramo libre antes de tocar el resorte.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad de Contacto con el Resorte (Sin Roce)',
        questionPrompt: 'Calcular la velocidad del bloque en el instante en que toma contacto con el resorte.',
        steps: [
          {
            stepNumber: 2,
            title: 'Tramo Libre Antes del Resorte',
            explanation:
              'El bloque recorre libremente $d_{\\text{libre}} = d - \\Delta x = 3 - 0{,}6 = 2{,}4\\text{ m}$ antes de tocar el resorte:',
            formulaKatex: 'm g d_{\\text{libre}} \\sin 37^\\circ = \\frac{1}{2} m v^2 \\implies v = \\sqrt{2 g d_{\\text{libre}} \\sin 37^\\circ}',
            substitutionKatex: 'v = \\sqrt{2 \\cdot 10 \\cdot 2{,}4 \\cdot 0{,}6} = \\sqrt{28{,}8}',
            resultKatex: 'v \\approx 5{,}37\\text{ m/s}',
            didacticNotes: [
              'Coincide exactamente con la respuesta b) = 5,37 m/s de la guía.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Repetición con Rozamiento Cinético (μc = 0,5)',
        questionPrompt: 'Repetir a) y b) con rozamiento μc = 0,5 soltándolo desde la misma posición inicial.',
        steps: [
          {
            stepNumber: 3,
            title: 'Velocidad al Contactar el Resorte con Roce',
            explanation:
              'La distancia al resorte sigue siendo $d_{\\text{libre}} = 2{,}4\\text{ m}$. La fuerza de rozamiento es $f_r = \\mu_c m g \\cos 37^\\circ = 0{,}5 \\cdot 100 \\cdot 0{,}8 = 40\\text{ N}$. Aplicando $\\Delta E_m = L_{fr}$ hasta el contacto:',
            formulaKatex: '\\frac{1}{2} m v\'^2 = (m g \\sin 37^\\circ - f_r) d_{\\text{libre}}',
            substitutionKatex: '\\frac{1}{2}(10) v\'^2 = (60 - 40) \\cdot 2{,}4 = 48\\text{ J} \\implies v\' = \\sqrt{9{,}6}',
            resultKatex: 'v\' \\approx 3{,}10\\text{ m/s}',
            didacticNotes: [
              'La guía redondea 3,098 m/s a 3,1 m/s.',
            ],
          },
          {
            stepNumber: 4,
            title: 'Distancia Total Exacta con Roce en Todo el Recorrido',
            explanation:
              'La fricción también actúa durante la compresión $\\Delta x\'$. Aplicando trabajo y energía desde la partida hasta la detención ($d\' = 2{,}4 + \\Delta x\'$):',
            formulaKatex: '(m g \\sin 37^\\circ - f_r)(2{,}4 + \\Delta x\') = \\frac{1}{2} k \\Delta x\'^2',
            substitutionKatex: '20(2{,}4 + \\Delta x\') = 500 \\Delta x\'^2 \\implies 25 \\Delta x\'^2 - \\Delta x\' - 2{,}4 = 0 \\implies \\Delta x\' = \\frac{1 + \\sqrt{241}}{50} \\approx 0{,}3305\\text{ m}',
            resultKatex: 'd\' = 2{,}4 + 0{,}3305 \\approx 2{,}73\\text{ m}',
            didacticNotes: [
              'Nota sobre la guía pág. 46: allí figura d = 2,775 m, valor que se obtiene al resolver 500 Δx² - 60 Δx - 48 = 0 ignorando la fuerza de rozamiento durante la compresión del resorte. El resultado físico exacto con rozamiento en todo el plano es d ≈ 2,73 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Fuerzas No Conservativas con Resorte en Plano Inclinado',
      formula: '(m g \\sin\\theta - \\mu_c m g \\cos\\theta)(d_{\\text{libre}} + \\Delta x) = \\frac{1}{2} k \\Delta x^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Teorema del Trabajo y Energía Mecánica (Guía Pág. 25 y 44, Prob. 103)',
    },
    examTraps: [
      {
        title: 'Suponer que el bloque recorre los mismos 3 m con rozamiento',
        explanation:
          'Al partir desde la misma posición inicial, lo que permanece invariante es d_libre = 2,4 m hasta el resorte, no la compresión Δx ni la distancia total.',
        mistakeType: 'Confusión de Condición Inicial Fija',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Adrián Méndez / U.D.B. Física UTN FRBA',
      role: 'Docente Física I',
      text: 'En un parcial, incluye siempre L_fr = -fr · (d_libre + Δx) en la cuadrática final; despreciar el roce durante el acortamiento del resorte es una aproximación que solo se admite si el enunciado lo aclara.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-103',
        author: 'Camila V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la respuesta de la guía dice 2,775 m en el inciso c)?',
        votes: 31,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Quien redactó la respuesta original de la guía omitió -fr·Δx durante la compresión (48 + 60Δx = 500Δx² ⇒ Δx ≈ 0,375 m ⇒ 2,4 + 0,375 = 2,775 m). Con roce en todo el plano da exacto 2,73 m.',
            votes: 48,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sin roce (a,b) se conserva $E_{mf} = E_{m0}$; con roce cinético (c) aplicamos $L_{\\text{FNC}} = E_{mf} - E_{m0}$ incluyendo la fricción al comprimir.',
      referenceSystem: 'Nivel $h = 0$ en la máxima compresión del resorte ($\\alpha = 37^\\circ$, $\\Delta x = 0$ en resorte libre) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Igualar $mgd\\sin 37^\\circ = \\frac{1}{2}k\\Delta x^2$ → b) conservar $E_m$ en tramo libre → c) sumar $L_{f_r} = -f_r d$ hasta contacto y detención.',
    },
    finalAnswer: {
      text: 'a) d = 3 m; b) v = 5,37 m/s; c) v ≈ 3,10 m/s y d ≈ 2,73 m exacto (la guía pág. 46 imprime 2,775 m al ignorar el roce durante la compresión del resorte).',
      katex: '\\text{a) } 3\\text{ m}, \\; \\text{b) } 5{,}37\\text{ m/s}, \\; \\text{c) } v \\approx 3{,}10\\text{ m/s}, \\; d \\approx 2{,}73\\text{ m (guía: } 2{,}775\\text{ m)}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 104: PROYECTIL DISPARADO POR RESORTE VERTICAL
  // =========================================================================
  {
    id: 'dinamica-104',
    unitId: 'dinamica-punto',
    number: 104,
    title: 'Problema 104: Disparo Vertical por Resorte — Altura Máxima 5000 m',
    shortTitle: 'Disparo vertical con resorte',
    shortSummary: 'Un resorte vertical acumula 2500 J y dispara un proyectil de 50 g; calcular la altura máxima alcanzada despreciando el aire.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 104 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Energía Potencial Elástica', 'Energía Potencial Gravitatoria', 'Conversión de Unidades'],
    statement: `Calcular la altura máxima que alcanzará un proyectil de $50\\text{ g}$, disparado por un resorte vertical que acumuló una energía de $2500\\text{ J}$.`,
    initialData: [
      {
        label: 'Masa del Proyectil',
        symbol: 'm',
        value: '0.05',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Conversión obligatoria de 50 g al Sistema Internacional (0,05 kg).',
        mentionInStatement: '50 g',
      },
      {
        label: 'Energía Elástica Acumulada',
        symbol: 'E_{pe}',
        value: '2500',
        unit: 'J',
        colorKey: 'force',
        whyThisData: 'Energía potencial elástica inicial disponible para impulsar al proyectil.',
        mentionInStatement: '2500 J',
      },
    ],
    simulation: {
      type: 'spring-vertical-launch',
      massKg: 0.05,
      springEnergyJ: 2500,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Conservación de la Energía Mecánica',
        questionPrompt: 'Calcular la altura máxima alcanzada por el proyectil.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión Elástica-Gravitatoria',
            explanation:
              'En el instante inicial ($v = 0$, nivel de referencia $h = 0$), toda la energía es elástica ($E_{pe} = 2500\\text{ J}$). En la altura máxima ($v = 0$, resorte relajado), toda la energía se transformó en potencial gravitatoria:',
            formulaKatex: 'E_{pe} = m g h_{\\text{máx}} \\implies h_{\\text{máx}} = \\frac{E_{pe}}{m g}',
            substitutionKatex: 'h_{\\text{máx}} = \\frac{2500\\text{ J}}{0{,}05\\text{ kg} \\cdot 10\\text{ m/s}^2} = \\frac{2500}{0{,}5}',
            resultKatex: 'h_{\\text{máx}} = 5000\\text{ m}',
            didacticNotes: [
              'No hace falta conocer k ni la compresión Δx por separado, porque el dato ya es la energía Epe.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Transformación Directa Epe → Epg',
      formula: 'E_{pe} = m g h_{\\text{máx}} \\implies h_{\\text{máx}} = \\frac{E_{pe}}{m g}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Conservación de la Energía (Guía Pág. 25 y 44, Prob. 104)',
    },
    examTraps: [
      {
        title: 'Reemplazar la masa en gramos (50) en lugar de kilogramos (0,05)',
        explanation:
          'Un Joule equivale a 1 kg·m²/s². Usar m = 50 da 5 m en vez de 5000 m (error de factor 1000).',
        mistakeType: 'Error de Conversión de Unidades SI',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Pasa siempre gramos a kilogramos antes de empezar a sustituir en las fórmulas de energía; es la forma más rápida de evitar errores por potencias de diez.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-104',
        author: 'Marcos D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Hace falta saber si el resorte se suelta desde la compresión máxima?',
        votes: 8,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Sí, la altura h = 5000 m se mide justamente desde el punto de disparo en que el resorte acumula esos 2500 J.',
            votes: 12,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Disparo vertical por resorte en el vacío: conversión íntegra de energía potencial elástica $E_{PE}$ en potencial gravitatoria $E_{PG}$ ($E_{mf} = E_{m0}$).',
      referenceSystem: 'Nivel $h = 0$ en la boca del disparo ($v_0 = 0$, $E_{PE,0} = 2500\\text{ J}$), masa $0{,}05\\text{ kg}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Igualar $m g h_{\\text{máx}} = E_{PE,0}$ → despejar $h_{\\text{máx}}$.',
    },
    finalAnswer: {
      text: 'h_máx = 5000 m.',
      katex: 'h_{\\text{máx}} = 5000\\text{ m}',
    },
    examFrequency: '65% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 105: TRAYECTORIA TRAPEZOIDAL ABCDEF CON ROCE Y RESORTE EN F
  // =========================================================================
  {
    id: 'dinamica-105',
    unitId: 'dinamica-punto',
    number: 105,
    title: 'Problema 105: Pista Trapezoidal con Roce Parcial ABCDEF y Resorte en F',
    shortTitle: 'Pista ABCDEF con roce y resorte',
    shortSummary: 'Un bloque de 2 kg parte de A a 12 m/s sobre pista ABCDEF con μc = 0,1; calcular la compresión máxima del resorte en F.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 105 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Trabajo del Rozamiento', 'Pista Por Tramos', 'Resorte', 'Energía Mecánica'],
    statement: `Un bloque de masa $2\\text{ kg}$ se desliza sobre la trayectoria de la figura. En $A$ su velocidad es de $12\\text{ m/s}$ y al llegar a $F$ comienza a comprimir el resorte de constante elástica $216\\text{ N/m}$.
El coeficiente de roce cinético es $0{,}1$ en el tramo $ABCDEF$ y se puede considerar nula la fuerza de rozamiento fuera de dicho tramo.
Calcular la máxima compresión experimentada por el resorte si:
Datos: $AB = EF = 2\\text{ m}$ ; $BC = DE = 5\\text{ m}$ ; $CD = 8\\text{ m}$ ; $h_D = h_C = 4\\text{ m}$.`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa que recorre la pista desde A hasta comprimir el resorte en F.',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Velocidad Inicial en A',
        symbol: 'v_A',
        value: '12',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Determina la energía cinética inicial EcA = 144 J.',
        mentionInStatement: '12 m/s',
      },
      {
        label: 'Constante del Resorte',
        symbol: 'k',
        value: '216',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte ubicado a partir de F.',
        mentionInStatement: '216 N/m',
      },
      {
        label: 'Coeficiente de Roce en ABCDEF',
        symbol: '\\mu_c',
        value: '0.1',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Actúa exclusivamente en ABCDEF; después de F el roce es nulo.',
        mentionInStatement: '0,1 en el tramo ABCDEF',
      },
    ],
    simulation: {
      type: 'trapezoid-track-spring',
      massKg: 2,
      vAMs: 12,
      springKNm: 216,
      muC: 0.1,
      plateauHeightM: 4,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Trabajo Total del Rozamiento y Compresión en F',
        questionPrompt: 'Calcular la máxima compresión experimentada por el resorte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo de Rozamiento por Tramos en ABCDEF',
            explanation:
              'En las rampas $BC$ y $DE$, $\\sin\\alpha = 4/5 = 0{,}8$ y $\\cos\\alpha = 0{,}6$.\n- Tramos horizontales ($AB, CD, EF$): $f_r = \\mu_c mg = 2\\text{ N}$, con $L_{AB} = -4\\text{ J}$, $L_{CD} = -16\\text{ J}$ y $L_{EF} = -4\\text{ J}$.\n- Rampas ($BC, DE$): $f_r = \\mu_c mg\\cos\\alpha = 1{,}2\\text{ N}$, con $L_{BC} = L_{DE} = -6\\text{ J}$.',
            formulaKatex: 'L_{fr,\\text{total}} = L_{AB} + L_{BC} + L_{CD} + L_{DE} + L_{EF}',
            substitutionKatex: 'L_{fr,\\text{total}} = -4 - 6 - 16 - 6 - 4 = -36\\text{ J}',
            resultKatex: 'L_{fr} = -36\\text{ J}',
            didacticNotes: [
              'En las rampas inclinadas la normal es m·g·cos(α) = 12 N, NO m·g.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Teorema del Trabajo y Energía Mecánica hasta Máxima Compresión',
            explanation:
              'Tanto $A$ como $F$ están al mismo nivel ($h_A = h_F = 0$), y pasado $F$ no hay rozamiento. En $A$, $E_{m,A} = \\frac{1}{2}(2)(12^2) = 144\\text{ J}$:',
            formulaKatex: '\\frac{1}{2} k \\Delta x^2 - \\frac{1}{2} m v_A^2 = L_{fr}',
            substitutionKatex: '\\frac{1}{2}(216)\\Delta x^2 = 144 - 36 = 108\\text{ J} \\implies 108 \\Delta x^2 = 108',
            resultKatex: '\\Delta x = 1\\text{ m}',
            didacticNotes: [
              'Además conviene verificar que en la meseta superior (h = 4 m), mgh = 80 J y hasta C perdió 10 J, así que llega a C con 144 - 80 - 10 = 54 J > 0 y logra cruzar.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Suma de Trabajos Disipativos por Tramos',
      formula: 'L_{fr} = -\\mu_c m g \\left( L_{\\text{horiz}} + L_{\\text{rampa}} \\cos\\alpha \\right), \\quad \\Delta E_m = L_{fr}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo de Fuerzas No Conservativas (Guía Pág. 25–26 y 44, Prob. 105)',
    },
    examTraps: [
      {
        title: 'Usar N = m·g en las rampas BC y DE o no verificar si cruza la cima C',
        explanation:
          'En los tramos inclinados la normal disminuye a m·g·cos(α). Además, siempre hay que chequear que la energía alcance para superar la altura intermedia C.',
        mistakeType: 'Error de Normal en Rampa / Chequeo Energético Intermedio',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Observa que L_fr = -μc · m · g · (proyección horizontal total) para planos rectos! Como BC·cos(α) = 3 m, la suma horizontal total es 2 + 3 + 8 + 3 + 2 = 18 m, y 2 N · 18 m = 36 J.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-105',
        author: 'Paula R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿El truco de multiplicar μc·m·g por la proyección horizontal funciona siempre?',
        votes: 25,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Sí, para tramos rectos con igual μc, porque fr·Δs = μc·m·g·cos(α)·Δs = μc·m·g·Δx_horizontal.',
            votes: 33,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Pista con rozamiento en tramos planos e inclinados y resorte al final: $L_{\\text{FNC}} = E_{mf} - E_{m0}$ suma el trabajo del roce tramo a tramo.',
      referenceSystem: 'Nivel $h = 0$ en los tramos $AB$ y $EF$; $h_C = h_D = 4\\text{ m}$, $\\Delta x = 0$ en $F$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $L_{f_r}$ en cada tramo de $ABCDEF$ → igualar $\\frac{1}{2}k\\Delta x^2 = E_{c,A} + L_{f_r}$ → despejar $\\Delta x$.',
    },
    finalAnswer: {
      text: 'Δx = 1 m (con trabajo total de roce L_fr = -36 J).',
      katex: '\\Delta x = 1\\text{ m} \\quad (L_{fr} = -36\\text{ J})',
    },
    examFrequency: '90% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 106: ÍDEM 105 CON vA = 6 m/s Y CD = 9 m — NO LLEGA AL RESORTE
  // =========================================================================
  {
    id: 'dinamica-106',
    unitId: 'dinamica-punto',
    number: 106,
    title: 'Problema 106: Pista Trapezoidal con Velocidad Insuficiente — Barrera de Energía',
    shortTitle: 'Pista trapezoidal con vA = 6 m/s',
    shortSummary: 'Con las mismas condiciones del problema 105 pero vA = 6 m/s y CD = 9 m, verificar si el bloque llega a comprimir el resorte en F.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 106 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Barrera de Potencial', 'Energía Insuficiente', 'Trabajo y Energía', 'Verificación Física'],
    statement: `Ídem problema anterior, si la velocidad en $A$ es $6\\text{ m/s}$ y $CD = 9\\text{ m}$.`,
    initialData: [
      {
        label: 'Velocidad Inicial en A',
        symbol: 'v_A',
        value: '6',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Energía cinética inicial reducida a EcA = 36 J.',
        mentionInStatement: '6 m/s',
      },
      {
        label: 'Longitud de la Meseta CD',
        symbol: 'CD',
        value: '9',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Nuevo largo del tramo horizontal superior.',
        mentionInStatement: 'CD = 9 m',
      },
      {
        label: 'Altura de la Meseta',
        symbol: 'h_C',
        value: '4',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Barrera gravitatoria de 80 J heredada del problema 105.',
        mentionInStatement: 'Ídem problema anterior',
      },
    ],
    simulation: {
      type: 'trapezoid-track-short-launch',
      massKg: 2,
      vAMs: 6,
      springKNm: 216,
      muC: 0.1,
      cdLengthM: 9,
      plateauHeightM: 4,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Verificación de la Barrera Energética en C',
        questionPrompt: 'Determinar la máxima compresión del resorte o si logra alcanzarlo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Inicial Frente a la Barrera de la Rampa BC',
            explanation:
              'En $A$ la energía inicial es $E_{c,A} = \\frac{1}{2}(2)(6^2) = 36\\text{ J}$, mientras que alcanzar $C$ ($h_C = 4\\text{ m}$) exige $E_{PG,C} = 80\\text{ J}$ más $|L_{f_r,AC}| = 10\\text{ J}$ ($90\\text{ J}$ en total):',
            formulaKatex: 'E_{c,A} = 36\\text{ J} < m g h_C + |L_{fr,AC}| = 80\\text{ J} + 10\\text{ J} = 90\\text{ J}',
            substitutionKatex: 'E_{m,B} = 36 - 4 = 32\\text{ J} \\implies s_{BC,\\text{máx}} = \\frac{32}{16 + 1{,}2} \\approx 1{,}86\\text{ m} < 5\\text{ m}',
            resultKatex: '\\text{No llega al resorte}',
            didacticNotes: [
              'Además, el trabajo total de rozamiento en todo ABCDEF sería |L_fr,total| = 38 J (ya mayor que EcA = 36 J), y la barrera potencial mgh_C = 80 J impide por sí sola cruzar la meseta.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Accesibilidad Energética en Pistas con Altura',
      formula: 'E_{m,A} < E_{pg,C} + |L_{fr,AC}| \\implies \\text{No supera la cima C}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Energía Mecánica y Puntos de Retorno (Guía Pág. 26 y 44, Prob. 106)',
    },
    examTraps: [
      {
        title: 'Plantear directamente EcA + L_fr_total = ½ k Δx² sin chequear la cima C',
        explanation:
          'Con CD = 9 m, L_fr_total = -38 J da EcA + L_fr = -2 J < 0, pero incluso si L_fr hubiera sido -20 J, igual no podría subir los 80 J de la meseta C.',
        mistakeType: 'Trampa de Balance Global sin Estados Intermedios',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Nunca apliques trabajo-energía entre extremos A y F sin verificar antes los puntos más altos intermedios; la energía debe ser positiva en todo el trayecto.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-106',
        author: 'Julián P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Qué pasa con el bloque después de frenar en la rampa BC?',
        votes: 14,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Como tan(53°) = 4/3 ≈ 1,33 > μc = 0,1, desciende nuevamente hacia B y A sin alcanzar jamás el punto F.',
            votes: 18,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Comparación energética contra barrera de potencial y roce: si $E_{m,A}$ no supera $E_{PG}(C) + |L_{f_r}(AC)|$, el bloque frena en la rampa $BC$.',
      referenceSystem: 'Nivel $h = 0$ en el tramo $AB$ ($v_A = 6\\text{ m/s}$), $h_C = 4\\text{ m}$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Comparar $E_{c,A} = 36\\text{ J}$ con los $90\\text{ J}$ requeridos hasta $C$ → calcular la distancia de frenado en $BC$.',
    },
    finalAnswer: {
      text: 'No llega al resorte (EcA = 36 J < Epg,C = 80 J y menor que el trabajo disipativo total |L_fr| = 38 J).',
      katex: '\\text{No llega al resorte } (E_{cA} = 36\\text{ J} < 80\\text{ J})',
    },
    examFrequency: '85% Alta (Trampa Conceptual Clásica)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 107: IMPACTO HORIZONTAL CONTRA RESORTE CON ROZAMIENTO
  // =========================================================================
  {
    id: 'dinamica-107',
    unitId: 'dinamica-punto',
    number: 107,
    title: 'Problema 107: Impacto Horizontal contra Resorte en Superficie con Roce',
    shortTitle: 'Impacto horizontal contra resorte',
    shortSummary: 'Un bloque de 2 kg choca en piso rugoso (μc = 0,3) con un resorte de k = 2 N/m y lo comprime 2 m; hallar la velocidad de impacto.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 107 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Trabajo y Energía', 'Resorte Horizontal', 'Rozamiento Cinético'],
    statement: `Un bloque de masa $2\\text{ kg}$ que se desplaza sobre una superficie horizontal choca con un resorte de constante elástica $2\\text{ N/m}$. El resorte sufre un acortamiento máximo de $2\\text{ m}$; si el coeficiente de rozamiento cinético entre el bloque y la superficie horizontal es $0{,}3$; calcular con qué velocidad impactó el bloque sobre el resorte.`,
    initialData: [
      {
        label: 'Masa del Bloque',
        symbol: 'm',
        value: '2',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa que impacta contra el resorte.',
        mentionInStatement: '2 kg',
      },
      {
        label: 'Constante Elástica',
        symbol: 'k',
        value: '2',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte horizontal.',
        mentionInStatement: '2 N/m',
      },
      {
        label: 'Acortamiento Máximo',
        symbol: '\\Delta x',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Distancia de frenado durante el contacto con el resorte.',
        mentionInStatement: '2 m',
      },
      {
        label: 'Coeficiente de Roce Cinético',
        symbol: '\\mu_c',
        value: '0.3',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Genera fuerza de fricción fr = 6 N a lo largo de los 2 m.',
        mentionInStatement: '0,3',
      },
    ],
    simulation: {
      type: 'horizontal-friction-spring-impact',
      massKg: 2,
      springKNm: 2,
      compressionM: 2,
      muC: 0.3,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Velocidad de Impacto mediante Trabajo y Energía',
        questionPrompt: 'Calcular con qué velocidad impactó el bloque sobre el resorte.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo de Fricción y Energía Elástica',
            explanation:
              'Sobre el plano horizontal, la normal es $N = m g = 2 \\cdot 10 = 20\\text{ N}$, de modo que $f_r = \\mu_c N = 0{,}3 \\cdot 20 = 6\\text{ N}$. Durante la compresión $\\Delta x = 2\\text{ m}$, el trabajo del rozamiento es $L_{fr} = -6 \\cdot 2 = -12\\text{ J}$.',
            formulaKatex: '\\left(\\frac{1}{2} k \\Delta x^2\\right) - \\left(\\frac{1}{2} m v_0^2\\right) = -f_r \\Delta x',
            substitutionKatex: '\\frac{1}{2}(2)(2^2) - \\frac{1}{2}(2) v_0^2 = -12 \\implies 4 - v_0^2 = -12 \\implies v_0^2 = 16',
            resultKatex: 'v_0 = 4\\text{ m/s}',
            didacticNotes: [
              'La energía cinética inicial de 16 J se reparte en 4 J elásticos y 12 J disipados por fricción.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Balance Energético Horizontal con Resorte y Roce',
      formula: '\\frac{1}{2} m v_0^2 = \\frac{1}{2} k \\Delta x^2 + \\mu_c m g \\Delta x',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo de Fuerzas No Conservativas (Guía Pág. 26 y 44, Prob. 107)',
    },
    examTraps: [
      {
        title: 'Invertir el signo de L_fr al despejar v₀',
        explanation:
          'Al despejar la velocidad inicial, la energía inicial debe ser MAYOR que la elástica final (4 + 12 = 16 J), nunca menor (4 - 12 = -8 J).',
        mistakeType: 'Error de Signo en ΔEm = L_fr',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Adrián Méndez / U.D.B. Física UTN FRBA',
      role: 'Docente Física I',
      text: 'Piensa siempre en términos de inventario energético: la energía que traía el bloque (Ec₀) debe alcanzar tanto para comprimir el resorte (Epe) como para pagar el peaje de la fricción (|L_fr|).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-107',
        author: 'Federico M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Al llegar a Δx = 2 m el bloque rebota o queda quieto?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En el instante de compresión máxima la fuerza elástica vale k·Δx = 4 N, menor que fr = 6 N; por lo tanto queda detenido sin rebotar.',
            votes: 13,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Impacto horizontal contra resorte con piso rugoso: $L_{f_r} = E_{mf} - E_{m0}$ relaciona la energía elástica final con la cinética inicial.',
      referenceSystem: 'Plano horizontal $h = 0$ constante, $\\Delta x = 0$ al impacto ($\\Delta x = 2\\text{ m}$ final) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $L_{f_r} = -\\mu_c m g \\Delta x$ → despejar $v_0$ desde $\\frac{1}{2}k\\Delta x^2 - \\frac{1}{2}m v_0^2 = L_{f_r}$.',
    },
    finalAnswer: {
      text: 'v = 4 m/s.',
      katex: 'v = 4\\text{ m/s}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 108: CAÍDA CON PÉRDIDA DEL 25% POR AIRE SOBRE RESORTE VERTICAL
  // =========================================================================
  {
    id: 'dinamica-108',
    unitId: 'dinamica-punto',
    number: 108,
    title: 'Problema 108: Caída Vertical con Rozamiento del Aire sobre Resorte',
    shortTitle: 'Caída con pérdida de aire y resorte',
    shortSummary: 'Un cuerpo de 1 kg cae sobre un resorte de k = 30000 N/m perdiendo 25% de energía en el aire y lo acorta 10 cm; hallar la altura inicial.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 108 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Pérdida Energética', 'Resorte Vertical', 'Energía Mecánica', 'Porcentaje Disipado'],
    statement: `Se deja caer un cuerpo de masa $1\\text{ kg}$ sobre un resorte vertical, desde una determinada altura. La constante elástica del resorte es $30000\\text{ N/m}$. El cuerpo pierde el $25\\%$ de su energía mecánica por rozamiento con el aire. Determinar el valor de la altura para que el resorte tenga un acortamiento máximo de $10\\text{ cm}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa que cae sobre el resorte vertical.',
        mentionInStatement: '1 kg',
      },
      {
        label: 'Constante Elástica',
        symbol: 'k',
        value: '30000',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Rigidez del resorte.',
        mentionInStatement: '30000 N/m',
      },
      {
        label: 'Fracción de Energía Perdida',
        symbol: '\\Delta E_{\\text{aire}}/E_i',
        value: '25',
        unit: '%',
        colorKey: 'optics',
        whyThisData: 'El sistema conserva el 75% de su energía mecánica inicial.',
        mentionInStatement: '25 %',
      },
      {
        label: 'Acortamiento Máximo',
        symbol: '\\Delta x',
        value: '0.1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Compresión del resorte (10 cm = 0,1 m).',
        mentionInStatement: '10 cm',
      },
    ],
    simulation: {
      type: 'air-drag-drop-spring',
      massKg: 1,
      springKNm: 30000,
      compressionM: 0.1,
      airLossFraction: 0.25,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Altura Inicial Considerando el 25% de Disipación',
        questionPrompt: 'Determinar el valor de la altura para que el resorte tenga un acortamiento máximo de 10 cm.',
        steps: [
          {
            stepNumber: 1,
            title: 'Energía Elástica Final y Energía Inicial Total',
            explanation:
              'Tomando nivel cero de altura en la máxima compresión, la altura inicial del cuerpo es $h + \\Delta x$. Como se pierde el $25\\%$, llega al estado final el $75\\%$ ($0{,}75$) de la energía inicial:',
            formulaKatex: '0{,}75 \\cdot m g (h + \\Delta x) = \\frac{1}{2} k \\Delta x^2',
            substitutionKatex: '0{,}75 \\cdot 1 \\cdot 10 \\cdot (h + 0{,}1) = \\frac{1}{2} (30000)(0{,}1)^2 = 150\\text{ J}',
            resultKatex: '7{,}5 (h + 0{,}1) = 150 \\implies h + 0{,}1 = 20\\text{ m} \\implies h = 19{,}9\\text{ m}',
            didacticNotes: [
              'La distancia de caída hasta el extremo libre del resorte es h = 19,9 m (exactamente 20 m menos los 0,1 m de compresión).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Balance con Pérdida Porcentual de Energía Mecánica',
      formula: '(1 - p) \\, m g (h + \\Delta x) = \\frac{1}{2} k \\Delta x^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Fuerzas No Conservativas (Guía Pág. 26 y 44, Prob. 108)',
    },
    examTraps: [
      {
        title: 'Olvidar restar Δx = 0,1 m al responder h',
        explanation:
          'Los 20 m son el descenso total hasta la compresión máxima; la altura sobre el resorte es 20 - 0,1 = 19,9 m.',
        mistakeType: 'Error de Nivel de Referencia',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Presta mucha atención al nivel cero de altura en ejercicios con resortes verticales: definir y = 0 en la máxima compresión aclara al instante la diferencia entre h y h + Δx.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-108',
        author: 'Agustín T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué da 19,9 m y no 20 m?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque h es la altura medida desde el extremo superior del resorte sin deformar, y al comprimirse 10 cm (0,1 m) baja un total de 20 m.',
            votes: 17,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Caída con pérdida del $25\\%$ de $E_m$ por aire hasta comprimir resorte: $E_{mf} = 0{,}75\\,E_{m0}$ halla la altura inicial sin conocer la fuerza del aire.',
      referenceSystem: 'Nivel $h = 0$ en la máxima compresión ($\\Delta x = 0{,}1\\text{ m}$); altura inicial $h + \\Delta x$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $E_{PE} = \\frac{1}{2}k\\Delta x^2$ → igualar $0{,}75\\,mg(h+\\Delta x) = E_{PE}$ → despejar $h$.',
    },
    finalAnswer: {
      text: 'h = 19,9 m.',
      katex: 'h = 19{,}9\\text{ m}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 109: RAMPA FINITA DE 18 m Y VUELO PARABÓLICO
  // =========================================================================
  {
    id: 'dinamica-109',
    unitId: 'dinamica-punto',
    number: 109,
    title: 'Problema 109: Rampa Finita de 18 m con Roce y Vuelo Parabólico Posterior',
    shortTitle: 'Rampa finita 18 m y vuelo libre',
    shortSummary: 'Un móvil sube a 20 m/s por una rampa de 18 m inclinada 37° con μc = 0,5 y sale despedido; hallar altura máxima y rapidez al caer.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 109 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Rampa Finita', 'Tiro Oblicuo Energético', 'Rozamiento Cinético', 'Errata de Guía'],
    statement: `Una rampa de $18\\text{ m}$ de longitud está inclinada hacia arriba $37^\\circ$. Desde la parte inferior se lanza un móvil con velocidad $20\\text{ m/s}$. El coeficiente de rozamiento cinético entre el cuerpo y la rampa es $0{,}5$. Determinar, usando únicamente consideraciones energéticas:
a) la máxima altura a que llega el móvil;
b) el módulo de la velocidad con que llega al plano horizontal que pasa por la parte inferior de la rampa.`,
    initialData: [
      {
        label: 'Longitud Finita de la Rampa',
        symbol: 'L',
        value: '18',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'El cuerpo abandona la rampa al recorrer estos 18 m.',
        mentionInStatement: '18 m de longitud',
      },
      {
        label: 'Ángulo de Inclinación',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'La altura del extremo superior es h_top = 18 · sen 37° = 10,8 m.',
        mentionInStatement: '37°',
      },
      {
        label: 'Velocidad de Lanzamiento',
        symbol: 'v_0',
        value: '20',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez inicial en la base de la rampa.',
        mentionInStatement: '20 m/s',
      },
      {
        label: 'Coeficiente de Roce Cinético',
        symbol: '\\mu_c',
        value: '0.5',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Fricción presente únicamente sobre los 18 m de la rampa.',
        mentionInStatement: '0,5',
      },
    ],
    simulation: {
      type: 'finite-ramp-parabolic-launch',
      rampLengthM: 18,
      angleDeg: 37,
      v0Ms: 20,
      muC: 0.5,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Altura Máxima Considerando Rampa Finita y Vuelo Parabólico',
        questionPrompt: 'Determinar la máxima altura a que llega el móvil usando consideraciones energéticas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Rapidez al Salir por el Extremo Superior de la Rampa (18 m)',
            explanation:
              'La altura de la cima de la rampa es $h_{\\text{top}} = L \\sin 37^\\circ = 18 \\cdot 0{,}6 = 10{,}8\\text{ m}$. La fuerza de roce es $f_r = \\mu_c m g \\cos 37^\\circ = 0{,}5 \\cdot m \\cdot 10 \\cdot 0{,}8 = 4 m$. Aplicando $\\Delta E_m = L_{fr}$ en los $18\\text{ m}$:',
            formulaKatex: '\\frac{1}{2} m v_{\\text{top}}^2 + m g h_{\\text{top}} - \\frac{1}{2} m v_0^2 = -f_r L',
            substitutionKatex: '\\frac{1}{2} v_{\\text{top}}^2 = \\frac{1}{2}(20^2) - 10(10{,}8) - 4(18) = 200 - 108 - 72 = 20',
            resultKatex: 'v_{\\text{top}} = \\sqrt{40}\\text{ m/s} \\approx 6{,}32\\text{ m/s}',
            didacticNotes: [
              'Como v_top > 0, el móvil efectivamente llega al borde de la rampa y sale despedido como proyectil a 37°.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Altura Máxima del Tramo Parabólico en el Aire',
            explanation:
              'Fuera de la rampa no actúa rozamiento. En la cúspide de la parábola la velocidad vertical se anula y sobrevive la componente horizontal $v_x = v_{\\text{top}} \\cos 37^\\circ$:',
            formulaKatex: '\\frac{1}{2} m v_{\\text{top}}^2 + m g h_{\\text{top}} = \\frac{1}{2} m (v_{\\text{top}} \\cos 37^\\circ)^2 + m g h_{\\text{máx}}',
            substitutionKatex: 'h_{\\text{máx}} = h_{\\text{top}} + \\frac{v_{\\text{top}}^2 \\sin^2 37^\\circ}{2 g} = 10{,}8 + \\frac{40 \\cdot (0{,}6)^2}{20} = 10{,}8 + 0{,}72',
            resultKatex: 'h_{\\text{máx}} = 11{,}52\\text{ m}',
            didacticNotes: [
              'Nota sobre errata de la guía (pág. 46 del archivo / pág. 44 de guía): allí aparece impreso "11,96 m respecto de la posición de máximo acortamiento", texto copiado por error de otra versión con resorte. El valor físico exacto para este enunciado de rampa finita de 18 m es h_máx = 11,52 m.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Rapidez al Regresar al Plano Horizontal Inferior',
        questionPrompt: 'Determinar el módulo de la velocidad con que llega al plano horizontal inferior.',
        steps: [
          {
            stepNumber: 3,
            title: 'Conservación de la Energía durante el Vuelo Libre hasta el Piso',
            explanation:
              'Desde la salida de la rampa ($h_{\\text{top}} = 10{,}8\\text{ m}$, $v_{\\text{top}}^2 = 40$) hasta el piso ($h = 0$), solo trabaja el peso:',
            formulaKatex: '\\frac{1}{2} m v_{\\text{piso}}^2 = \\frac{1}{2} m v_{\\text{top}}^2 + m g h_{\\text{top}}',
            substitutionKatex: 'v_{\\text{piso}} = \\sqrt{v_{\\text{top}}^2 + 2 g h_{\\text{top}}} = \\sqrt{40 + 2 \\cdot 10 \\cdot 10{,}8} = \\sqrt{256}',
            resultKatex: 'v_{\\text{piso}} = 16\\text{ m/s}',
            didacticNotes: [
              'Este resultado (16 m/s) coincide exactamente con la respuesta b) oficial y confirma que el móvil sale por el extremo superior de la rampa.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo de Fuerzas No Conservativas y Ecuaciones Horarias MRUV',
      formula: 'L_{\\text{FNC}} = E_{mf} - E_{m0}, \\quad v_y(t) = v_{0y} + a_y t, \\quad y(t) = y_0 + v_{0y} t + \\frac{1}{2} a_y t^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Páginas 12 (L_FNC = E_mf - E_m0) y 6 (Ecuaciones horarias MRUV) — Guía Prob. 109',
    },
    examTraps: [
      {
        title: 'Suponer que la rampa es infinita o anular toda la velocidad en la cima de la parábola',
        explanation:
          'En la altura máxima del vuelo parabólico v ≠ 0 porque persiste v_x = v_top·cos 37°. Si se igualara v = 0 daría 12,8 m en lugar de 11,52 m.',
        mistakeType: 'Error de Velocidad Nula en Cima Parabólica',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular y Coautor de la Guía',
      text: 'Siempre compara el alcance de frenado en una rampa (aquí 20 m) con su longitud real (18 m). Al ser 18 m < 20 m, el cuerpo se despega de la rampa con energía cinética residual.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-109',
        author: 'Matías E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la guía dice "respecto de la posición de máximo acortamiento" en el 109 a) si no hay resorte?',
        votes: 34,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Es una errata de imprenta de la guía 2007 (se mezcló la respuesta de otro problema con resorte). La respuesta física correcta del enunciado es h_máx = 11,52 m, y b) v = 16 m/s.',
            votes: 52,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Rampa con roce seguida de tiro oblicuo sin aire: usamos $L_{\\text{FNC}} = \\Delta E_m$ en la rampa y luego $E_{mf} = E_{m0}$ junto a cinemática en la cúspide.',
      referenceSystem: 'Nivel $h = 0$ en la base de la rampa de $37^\\circ$ ($L = 18\\text{ m}$, cima a $10{,}8\\text{ m}$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $v_{\\text{top}}^2$ con $L_{f_r} = \\Delta E_m$ → a) sumar ascenso parabólico hasta $v_y = 0$ → b) conservar $E_m$ hasta $h = 0$.',
    },
    finalAnswer: {
      text: 'a) v_top = √40 ≈ 6,32 m/s y h_máx = 11,52 m (nota errata guía pág. 46: imprime "11,96 m respecto de la posición de máximo acortamiento"); b) v = 16 m/s.',
      katex: '\\text{a) } h_{\\text{máx}} = 11{,}52\\text{ m } (\\text{errata guía: } 11{,}96\\text{ m}) \\quad ; \\quad \\text{b) } v = 16\\text{ m/s}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 110: RIEL ELEVADO CON ROCE Y CAÍDA AL PISO
  // =========================================================================
  {
    id: 'dinamica-110',
    unitId: 'dinamica-punto',
    number: 110,
    title: 'Problema 110: Riel Elevado con Rozamiento y Caída Libre al Piso',
    shortTitle: 'Riel elevado con roce y caída',
    shortSummary: 'Un cuerpo de 20 kg parte del reposo a 35 m, sale de un riel a 20 m con 15 m/s y cae al piso; hallar trabajo del roce, rapidez y del peso.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 110 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Trabajo de Fricción', 'Trabajo del Peso', 'Energía Mecánica', 'Trayectoria Curva'],
    statement: `Un pequeño cuerpo de masa $20\\text{ kg}$ que está en reposo a $35\\text{ m}$ de altura sobre el piso, se lo deja deslizar sobre el riel cuyo otro extremo está a $20\\text{ m}$ sobre el piso. El cuerpo abandona el riel con una velocidad horizontal de $15\\text{ m/s}$ y llega al piso. Entre el cuerpo y el riel existe rozamiento y se desprecia la resistencia con el aire.
Hallar:
a) el trabajo de la fuerza de roce.
b) el módulo de la velocidad con que llega al piso (usando consideraciones energéticas).
c) el trabajo de la fuerza peso en todo el trayecto.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '20',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del móvil que desliza y luego cae.',
        mentionInStatement: '20 kg',
      },
      {
        label: 'Altura Inicial en A',
        symbol: 'h_A',
        value: '35',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Cota inicial en reposo sobre el piso.',
        mentionInStatement: '35 m',
      },
      {
        label: 'Altura de Salida del Riel B',
        symbol: 'h_B',
        value: '20',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Altura del extremo del riel.',
        mentionInStatement: '20 m',
      },
      {
        label: 'Velocidad de Salida en B',
        symbol: 'v_B',
        value: '15',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez horizontal al abandonar el riel.',
        mentionInStatement: '15 m/s',
      },
    ],
    simulation: {
      type: 'elevated-rail-friction-drop',
      massKg: 20,
      startHeightM: 35,
      exitHeightM: 20,
      exitSpeedMs: 15,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Trabajo de la Fuerza de Roce en el Riel',
        questionPrompt: 'Hallar el trabajo de la fuerza de roce.',
        steps: [
          {
            stepNumber: 1,
            title: 'Variación de Energía Mecánica en el Riel (A → B)',
            explanation:
              'Calculamos la energía mecánica en $A$ ($v_A = 0$) y en la salida $B$:',
            formulaKatex: 'L_{fr} = E_{m,B} - E_{m,A} = \\left(m g h_B + \\frac{1}{2} m v_B^2\\right) - m g h_A',
            substitutionKatex: 'L_{fr} = \\left(20 \\cdot 10 \\cdot 20 + \\frac{1}{2} \\cdot 20 \\cdot 15^2\\right) - (20 \\cdot 10 \\cdot 35) = 6250 - 7000',
            resultKatex: 'L_{fr} = -750\\text{ J}',
            didacticNotes: [
              'No se necesita la forma geométrica del riel para calcular el trabajo total del roce.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Rapidez al Llegar al Piso (B → C)',
        questionPrompt: 'Hallar el módulo de la velocidad con que llega al piso usando consideraciones energéticas.',
        steps: [
          {
            stepNumber: 2,
            title: 'Conservación en el Vuelo Libre hasta el Piso',
            explanation:
              'Al despreciarse la resistencia del aire, entre la salida $B$ y el piso $C$ ($h_C = 0$) la energía mecánica permanece igual a $6250\\text{ J}$:',
            formulaKatex: '\\frac{1}{2} m v_C^2 = E_{m,B} \\implies v_C = \\sqrt{\\frac{2 E_{m,B}}{m}}',
            substitutionKatex: 'v_C = \\sqrt{\\frac{2 \\cdot 6250}{20}} = \\sqrt{625}',
            resultKatex: 'v_C = 25\\text{ m/s}',
            didacticNotes: [
              'El signo ni la dirección del vector velocidad importan en la energía cinética escalar.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Trabajo de la Fuerza Peso en Todo el Trayecto',
        questionPrompt: 'Hallar el trabajo de la fuerza peso en todo el trayecto.',
        steps: [
          {
            stepNumber: 3,
            title: 'Fuerza Conservativa Independiente de la Trayectoria',
            explanation:
              'El trabajo del peso entre $A$ ($h_A = 35\\text{ m}$) y el piso $C$ ($h_C = 0$) depende únicamente del desnivel vertical:',
            formulaKatex: 'L_P = -\\Delta E_{pg} = m g (h_A - h_C)',
            substitutionKatex: 'L_P = 20\\text{ kg} \\cdot 10\\text{ m/s}^2 \\cdot (35\\text{ m} - 0\\text{ m})',
            resultKatex: 'L_P = 7000\\text{ J}',
            didacticNotes: [
              'Verificación global: L_P + L_fr = 7000 - 750 = 6250 J = Ec_C.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Energía Mecánica y Trabajo Conservativo del Peso',
      formula: 'L_{fr} = \\Delta E_m, \\quad L_P = m g (h_i - h_f)',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo y Energía Mecánica (Guía Pág. 26 y 44, Prob. 110)',
    },
    examTraps: [
      {
        title: 'Intentar usar cinemática de tiro oblicuo para hallar el módulo v_C',
        explanation:
          'El enunciado exige explícitamente usar consideraciones energéticas; además, con energía basta igualar ½mv_C² = 6250 J en una sola línea.',
        mistakeType: 'Desvío Metodológico Respecto al Enunciado',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Cuando desconozcas la forma de una pista curva pero tengas alturas y velocidades en los extremos, el teorema ΔEm = L_no_conservativo resuelve el problema sin descomponer fuerzas.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-110',
        author: 'Martina Q. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿El trabajo del peso incluye tanto el tramo del riel como la caída?',
        votes: 10,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Sí, "en todo el trayecto" va desde 35 m hasta 0 m, por eso L_P = 20·10·35 = 7000 J.',
            votes: 15,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Riel con roce seguido de caída libre: $L_{\\text{FNC}} = \\Delta E_m$ da el trabajo de fricción en el riel; en el aire se conserva $E_m$ y $L_P$ depende solo de $\\Delta h$.',
      referenceSystem: 'Nivel $h = 0$ en el piso ($h_A = 35\\text{ m}$, $h_B = 20\\text{ m}$), $v_A = 0$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Restar $E_m(B) - E_m(A)$ → b) igualar $\\frac{1}{2}mv_{\\text{piso}}^2 = E_m(B)$ → c) calcular $L_P = mgh_A$.',
    },
    finalAnswer: {
      text: 'a) L_fr = -750 J; b) v = 25 m/s; c) L_P = 7000 J.',
      katex: '\\text{a) } L_{fr} = -750\\text{ J} \\quad ; \\quad \\text{b) } v = 25\\text{ m/s} \\quad ; \\quad \\text{c) } L_P = 7000\\text{ J}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 111: PLANO INCLINADO 37°, RESORTE Y DETENCIÓN TRAS REBOTE
  // =========================================================================
  {
    id: 'dinamica-111',
    unitId: 'dinamica-punto',
    number: 111,
    title: 'Problema 111: Plano Inclinado con Resorte y Posición de Detención tras Rebote',
    shortTitle: 'Rebote en resorte sobre plano 37°',
    shortSummary: 'Un cuerpo de 10 kg desliza por plano 37° (μc = 0,2), comprime 1 m un resorte y rebota; hallar distancia entre posición inicial y detención.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 111 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Rebote Elástico', 'Rozamiento Bidireccional', 'Plano Inclinado', 'Trabajo y Energía'],
    statement: `Un resorte ideal y sin masa puede comprimirse $2\\text{ m}$ con una fuerza de $880\\text{ N}$. Se coloca el mismo en la parte inferior de un plano inclinado $37^\\circ$ con la horizontal como muestra la figura. Se suelta un cuerpo de masa $10\\text{ kg}$ en la parte superior del plano inclinado. Al descender produce un acortamiento máximo del resorte de $1\\text{ m}$. El coeficiente de rozamiento cinético entre el cuerpo y el plano inclinado es $0{,}2$.
Determinar cuál será la distancia entre la posición inicial y la posición de detención después de rebotar una vez en el resorte.`,
    initialData: [
      {
        label: 'Constante Elástica (Ley de Hooke)',
        symbol: 'k',
        value: '440',
        unit: 'N/m',
        colorKey: 'force',
        whyThisData: 'Obtenida de F = k·Δx ⇒ k = 880 N / 2 m = 440 N/m.',
        mentionInStatement: '2 m con una fuerza de 880 N',
      },
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa soltada desde el reposo.',
        mentionInStatement: '10 kg',
      },
      {
        label: 'Ángulo del Plano',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación del plano (sen 37° = 0,6; cos 37° = 0,8).',
        mentionInStatement: '37°',
      },
      {
        label: 'Compresión Máxima',
        symbol: '\\Delta x',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Acortamiento máximo del resorte al final del descenso.',
        mentionInStatement: '1 m',
      },
      {
        label: 'Coeficiente Cinético',
        symbol: '\\mu_c',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Genera fr = 16 N tanto al bajar como al subir.',
        mentionInStatement: '0,2',
      },
    ],
    simulation: {
      type: 'incline-spring-rebound-stop',
      massKg: 10,
      angleDeg: 37,
      springKNm: 440,
      compressionM: 1,
      muC: 0.2,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Distancia Total de Bajada, Rebote y Diferencia Final',
        questionPrompt: 'Determinar la distancia entre la posición inicial y la posición de detención después de rebotar una vez.',
        steps: [
          {
            stepNumber: 1,
            title: 'Constante k y Distancia de Descenso d₁',
            explanation:
              'Por la Ley de Hooke, $k = \\frac{880\\text{ N}}{2\\text{ m}} = 440\\text{ N/m}$. La fuerza de roce vale $f_r = \\mu_c m g \\cos 37^\\circ = 0{,}2 \\cdot 100 \\cdot 0{,}8 = 16\\text{ N}$. En el descenso $d_1$ hasta comprimir $1\\text{ m}$ ($E_{pe} = \\frac{1}{2} \\cdot 440 \\cdot 1^2 = 220\\text{ J}$):',
            formulaKatex: '(m g \\sin 37^\\circ - f_r) \\, d_1 = \\frac{1}{2} k \\Delta x^2',
            substitutionKatex: '(60 - 16) \\, d_1 = 220 \\implies 44 \\, d_1 = 220',
            resultKatex: 'd_1 = 5\\text{ m}',
            didacticNotes: [
              'Al descender, el peso empuja hacia abajo y el roce se opone hacia arriba.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Distancia de Rebote d₂ y Separación Final d',
            explanation:
              'Al rebotar hacia arriba, tanto la componente del peso como el rozamiento se oponen al ascenso. Partiendo de $E_{pe} = 220\\text{ J}$ hasta detenerse:',
            formulaKatex: '(m g \\sin 37^\\circ + f_r) \\, d_2 = \\frac{1}{2} k \\Delta x^2 \\implies d = d_1 - d_2',
            substitutionKatex: '(60 + 16) \\, d_2 = 220 \\implies d_2 = \\frac{220}{76} \\approx 2{,}895\\text{ m} \\implies d = 5 - 2{,}895',
            resultKatex: 'd \\approx 2{,}1\\text{ m por debajo de la posición inicial}',
            didacticNotes: [
              'El signo del trabajo del roce siempre es negativo en cada tramo porque la fricción cambia de sentido al invertirse el movimiento.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Descenso y Rebote con Fricción en Plano Inclinado',
      formula: 'd_1 = \\frac{\\frac{1}{2}k\\Delta x^2}{m g \\sin\\theta - f_r}, \\quad d_2 = \\frac{\\frac{1}{2}k\\Delta x^2}{m g \\sin\\theta + f_r}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo No Conservativo Bidireccional (Guía Pág. 27 y 44, Prob. 111)',
    },
    examTraps: [
      {
        title: 'Responder d₂ = 2,89 m en lugar de la distancia respecto a la posición inicial',
        explanation:
          'El problema pide la distancia entre la posición inicial (arriba) y la de detención tras el rebote: d = d₁ - d₂ = 5 - 2,895 ≈ 2,1 m por debajo.',
        mistakeType: 'Error de Lectura de Posición de Referencia',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Adrián Méndez / U.D.B. Física UTN FRBA',
      role: 'Docente Física I',
      text: 'Distingue claramente los denominadores: bajando se restan (mg·sen 37° - fr = 44 N) porque el peso ayuda; subiendo se suman (mg·sen 37° + fr = 76 N) porque ambos frenan.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-111',
        author: 'Ramiro C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo sé que k vale 440 N/m con la primera oración?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Por la Ley de Hooke F = k · Δx ⇒ k = 880 N / 2 m = 440 N/m.',
            votes: 14,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Ida y vuelta con roce y resorte: aplicamos $L_{f_r} = \\Delta E_m$ por separado en la bajada (hasta comprimir $1\\text{ m}$) y en el rebote.',
      referenceSystem: 'Plano de $37^\\circ$ con $\\Delta x = 0$ en el resorte libre; distancia $d_1$ de descenso, $d_2$ de ascenso y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar $k$ por Hooke → despejar $d_1$ de la bajada → despejar $d_2$ del ascenso desde $E_{PE}$ → restar $d_1 - d_2$.',
    },
    finalAnswer: {
      text: 'd = 2,1 m por debajo de la posición inicial sobre el plano.',
      katex: 'd = 2{,}1\\text{ m por debajo de la posición inicial}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 112: VALLE CURVO A-B-C-D CON ROCE CONSTANTE Y RESORTE
  // =========================================================================
  {
    id: 'dinamica-112',
    unitId: 'dinamica-punto',
    number: 112,
    title: 'Problema 112: Valle Curvo con Roce de Módulo Constante y Resorte',
    shortTitle: 'Valle curvo con roce y resorte',
    shortSummary: 'Una partícula de 0,1 kg baja desde A (2 m) por un valle B y comprime 6 cm un resorte a 44 cm; hallar roce, rapidez en B y trabajo elástico.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 112 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Fuerza de Roce Constante', 'Trabajo Elástico', 'Conservación de Energía'],
    statement: `Un punto material de masa $0{,}1\\text{ kg}$ se desliza a partir del reposo en $A$, a lo largo de la trayectoria indicada en la figura, sometido a la acción de una fuerza de roce supuesta de módulo constante. El punto $A$ está a $2\\text{ m}$ de altura y los puntos $C$ y $D$ a $44\\text{ cm}$, todos ellos con respecto a $B$. La longitud recorrida por el punto material desde $A$ hasta $B$ es $2{,}5\\text{ m}$ y de $B$ hasta lograr la máxima compresión del resorte es $1{,}5\\text{ m}$. La constante elástica del resorte es de $200\\text{ N/m}$ y el máximo acortamiento de éste es $6\\text{ cm}$. Calcular, usando únicamente consideraciones energéticas:
a) el módulo de la fuerza de roce supuesta constante.
b) el módulo de la velocidad al pasar por el punto $B$.
c) el trabajo realizado por la fuerza elástica para detener al punto material.`,
    initialData: [
      {
        label: 'Masa de la Partícula',
        symbol: 'm',
        value: '0.1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa del punto material que desliza desde el reposo en A.',
        mentionInStatement: '0,1 kg',
      },
      {
        label: 'Alturas respecto a B',
        symbol: 'h_A, h_D',
        value: '2 ; 0.44',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Niveles verticales de partida y de máxima compresión (44 cm = 0,44 m).',
        mentionInStatement: '2 m de altura y los puntos C y D a 44 cm',
      },
      {
        label: 'Longitudes de Trayectoria',
        symbol: 's_{AB}, s_{BD}',
        value: '2.5 ; 1.5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Longitud total recorrida s_AD = 4,0 m para calcular el trabajo del roce.',
        mentionInStatement: '2,5 m y ... 1,5 m',
      },
      {
        label: 'Resorte (k y Δx)',
        symbol: 'k ; \\Delta x',
        value: '200 ; 0.06',
        unit: 'N/m ; m',
        colorKey: 'force',
        whyThisData: 'Parámetros elásticos (6 cm = 0,06 m).',
        mentionInStatement: '200 N/m y ... 6 cm',
      },
    ],
    simulation: {
      type: 'curved-valley-spring-friction',
      massKg: 0.1,
      hAM: 2,
      hCM: 0.44,
      sABM: 2.5,
      sBDM: 1.5,
      springKNm: 200,
      compressionM: 0.06,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Módulo de la Fuerza de Roce Constante',
        questionPrompt: 'Calcular el módulo de la fuerza de roce supuesta constante.',
        steps: [
          {
            stepNumber: 1,
            title: 'Balance Energético entre A y la Compresión Máxima en D',
            explanation:
              'Calculamos la energía mecánica en $A$ ($v_A = 0$) y en $D$ ($v_D = 0$, tomando $h_B = 0$):\n$$E_{m,A} = m g h_A = 0{,}1 \\cdot 10 \\cdot 2 = 2{,}00\\text{ J}$$\n$$E_{m,D} = m g h_D + \\frac{1}{2} k \\Delta x^2 = 0{,}1 \\cdot 10 \\cdot 0{,}44 + \\frac{1}{2}(200)(0{,}06)^2 = 0{,}44 + 0{,}36 = 0{,}80\\text{ J}$$\nComo $|f_r|$ es constante sobre $s_{AD} = 2{,}5 + 1{,}5 = 4{,}0\\text{ m}$:',
            formulaKatex: 'L_{fr,AD} = -|f_r| \\, s_{AD} = E_{m,D} - E_{m,A}',
            substitutionKatex: '-|f_r| \\cdot 4{,}0\\text{ m} = 0{,}80\\text{ J} - 2{,}00\\text{ J} = -1{,}20\\text{ J}',
            resultKatex: '|f_r| = 0{,}3\\text{ N}',
            didacticNotes: [
              'Por ser |fr| constante y siempre opuesta al desplazamiento, L_fr = -|fr|·s incluso en trayectorias curvas.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Rapidez al Pasar por el Punto B',
        questionPrompt: 'Calcular el módulo de la velocidad al pasar por el punto B.',
        steps: [
          {
            stepNumber: 2,
            title: 'Teorema de Energía entre A y B',
            explanation:
              'Entre $A$ y $B$ ($h_B = 0$), el rozamiento disipa $L_{fr,AB} = -0{,}3 \\cdot 2{,}5 = -0{,}75\\text{ J}$:',
            formulaKatex: '\\frac{1}{2} m v_B^2 = E_{m,A} + L_{fr,AB}',
            substitutionKatex: '\\frac{1}{2}(0{,}1) v_B^2 = 2{,}00 - 0{,}75 = 1{,}25\\text{ J} \\implies v_B^2 = 25',
            resultKatex: 'v_B = 5\\text{ m/s}',
            didacticNotes: [
              'La energía cinética en B es 1,25 J.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Trabajo de la Fuerza Elástica',
        questionPrompt: 'Calcular el trabajo realizado por la fuerza elástica para detener al punto material.',
        steps: [
          {
            stepNumber: 3,
            title: 'Relación entre Trabajo Elástico y Energía Potencial Elástica',
            explanation:
              'Al comprimirse el resorte desde su longitud natural hasta $\\Delta x = 0{,}06\\text{ m}$, la fuerza elástica se opone al movimiento y realiza trabajo negativo:',
            formulaKatex: 'L_{fe} = -\\Delta E_{pe} = -\\frac{1}{2} k \\Delta x^2',
            substitutionKatex: 'L_{fe} = -\\frac{1}{2}(200\\text{ N/m})(0{,}06\\text{ m})^2',
            resultKatex: 'L_{fe} = -0{,}36\\text{ J}',
            didacticNotes: [
              'El signo negativo es fundamental: el resorte absorbe energía cinética frenando la partícula.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo Disipativo en Trayectoria Curva y Trabajo Elástico',
      formula: 'L_{fr} = -|f_r| \\, s, \\quad L_{fe} = -\\Delta E_{pe} = -\\frac{1}{2} k \\Delta x^2',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo de Fuerzas Variables y No Conservativas (Guía Pág. 27 y 44, Prob. 112)',
    },
    examTraps: [
      {
        title: 'Responder +0,36 J para el trabajo de la fuerza elástica en el inciso c)',
        explanation:
          'La energía almacenada es +0,36 J, pero el trabajo que realiza la fuerza elástica sobre el cuerpo mientras lo frena es negativo: L_fe = -ΔEpe = -0,36 J.',
        mistakeType: 'Error de Signo en Trabajo de Fuerza Conservativa',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Recuerda la regla de oro del signo del trabajo: si una fuerza frena al cuerpo (sentido contrario al desplazamiento), su trabajo es negativo, sea fricción o resorte.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-112',
        author: 'Solange G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo se justifica que s_AB = 2,5 m incluya la curva sin saber el ángulo?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque el enunciado asume |fr| constante en todo momento; entonces ∫ fr · dr = -|fr| ∫ ds = -|fr| · s directamente.',
            votes: 14,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Curva con roce de módulo constante: $L_{f_r} = -|f_r|\\,s = \\Delta E_m$ evita conocer la geometría exacta y $L_{\\text{elást}} = -\\Delta E_{PE}$ da el trabajo del resorte.',
      referenceSystem: 'Nivel $h = 0$ en $B$ ($h_A = 2\\text{ m}$, $h_D = 0{,}44\\text{ m}$, $\\Delta x = 0$ en $C$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Evaluar $E_m(D) - E_m(A) = -|f_r|s_{AD}$ → b) aplicar $\\Delta E_m = L_{f_r,AB}$ hasta $B$ → c) calcular $L_{\\text{elást}} = -E_{PE}$.',
    },
    finalAnswer: {
      text: 'a) |fr| = 0,3 N; b) v_B = 5 m/s; c) L_fe = -0,36 J.',
      katex: '\\text{a) } |f_r| = 0{,}3\\text{ N} \\quad ; \\quad \\text{b) } v_B = 5\\text{ m/s} \\quad ; \\quad \\text{c) } L_{fe} = -0{,}36\\text{ J}',
    },
    examFrequency: '90% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 113: TIRO VERTICAL EN EL VACÍO POR ENERGÍA
  // =========================================================================
  {
    id: 'dinamica-113',
    unitId: 'dinamica-punto',
    number: 113,
    title: 'Problema 113: Tiro Vertical en el Vacío — Energía Potencial Máxima y Posición',
    shortTitle: 'Tiro vertical por energía',
    shortSummary: 'Un cuerpo de 10 kg se lanza hacia arriba en el vacío a 20 m/s; calcular su energía potencial máxima y su altura cuando v = 10 m/s.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 113 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Conservación de Energía', 'Tiro Vertical', 'Energía Potencial', 'Energía Cinética'],
    statement: `Un cuerpo de masa $10\\text{ kg}$ se lanza verticalmente hacia arriba en el vacío con una velocidad de $20\\text{ m/s}$. Calcular usando únicamente consideraciones energéticas:
a) la energía potencial máxima adquirida por el cuerpo.
b) la posición respecto del lanzamiento cuando la velocidad es $10\\text{ m/s}$.`,
    initialData: [
      {
        label: 'Masa del Cuerpo',
        symbol: 'm',
        value: '10',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa lanzada verticalmente hacia arriba.',
        mentionInStatement: '10 kg',
      },
      {
        label: 'Velocidad de Lanzamiento',
        symbol: 'v_0',
        value: '20',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Define la energía mecánica total inicial del sistema.',
        mentionInStatement: '20 m/s',
      },
      {
        label: 'Rapidez Intermedia',
        symbol: 'v',
        value: '10',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez en la posición solicitada en el inciso b).',
        mentionInStatement: '10 m/s',
      },
    ],
    simulation: {
      type: 'vertical-throw-energy-levels',
      massKg: 10,
      v0Ms: 20,
      targetSpeedMs: 10,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Energía Potencial Máxima Adquirida',
        questionPrompt: 'Calcular la energía potencial máxima adquirida por el cuerpo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión Total de Energía Cinética Inicial',
            explanation:
              'En el vacío se conserva la energía mecánica. Tomando $E_{p0} = 0$ en el punto de lanzamiento, en la altura máxima ($v = 0$) toda la energía cinética inicial se convierte en potencial:',
            formulaKatex: 'E_{p,\\text{máx}} = E_{c,0} = \\frac{1}{2} m v_0^2',
            substitutionKatex: 'E_{p,\\text{máx}} = \\frac{1}{2}(10\\text{ kg})(20\\text{ m/s})^2 = 2000\\text{ J}',
            resultKatex: 'E_{p,\\text{máx}} = 2\\text{ kJ}',
            didacticNotes: [
              'No hace falta calcular primero la altura máxima (20 m) para conocer Ep_máx.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Posición cuando la Velocidad es 10 m/s',
        questionPrompt: 'Calcular la posición respecto del lanzamiento cuando la velocidad es 10 m/s.',
        steps: [
          {
            stepNumber: 2,
            title: 'Reparto Energético a Mitad de Rapidez',
            explanation:
              'Cuando $v = 10\\text{ m/s}$, la energía cinética vale $E_c = \\frac{1}{2}(10)(10^2) = 500\\text{ J}$, por lo que los restantes $1500\\text{ J}$ están en energía potencial:',
            formulaKatex: 'E_{m,0} = \\frac{1}{2} m v^2 + m g x \\implies x = \\frac{E_{m,0} - \\frac{1}{2} m v^2}{m g}',
            substitutionKatex: 'x = \\frac{2000 - 500}{10 \\cdot 10} = \\frac{1500}{100}',
            resultKatex: 'x = 15\\text{ m}',
            didacticNotes: [
              'Al reducirse la rapidez a la mitad, la energía cinética cae a la cuarta parte (25%) y el 75% restante ya se elevó (0,75 · 20 m = 15 m).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación en Tiro Vertical sin Rozamiento',
      formula: '\\frac{1}{2} m v_0^2 = \\frac{1}{2} m v^2 + m g x = E_{p,\\text{máx}}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Conservación de la Energía Mecánica (Guía Pág. 27 y 44, Prob. 113)',
    },
    examTraps: [
      {
        title: 'Suponer que a mitad de velocidad (10 m/s) está a mitad de altura (10 m)',
        explanation:
          'La energía cinética depende de v² (relación cuadrática), no linealmente de v. Por eso a v = v₀/2 alcanzó el 75% de la altura máxima (15 m).',
        mistakeType: 'Error de Proporcionalidad Lineal Errónea',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'El examen pide "usando únicamente consideraciones energéticas": evita usar ecuaciones horarias y(t) o Torricelli, y plantea directamente Em_inicial = Em_final.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-113',
        author: 'Bruno H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Vale x = 15 m tanto subiendo como bajando?',
        votes: 12,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Sí, como la energía cinética depende de v² = (±10)² = 100, la posición es 15 m tanto en el ascenso como en el descenso.',
            votes: 16,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Tiro vertical en el vacío: la conservación $E_{mf} = E_{m0}$ convierte toda la energía cinética inicial en $E_{PG}$ en el vértice.',
      referenceSystem: 'Nivel $h = 0$ en el punto de lanzamiento ($v_0 = 20\\text{ m/s}$ hacia arriba) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Igualar $E_{PG,\\text{máx}} = E_{c0}$ → b) restar $E_c(10\\text{ m/s})$ de $E_m$ y despejar $x = E_{PG}/(mg)$.',
    },
    finalAnswer: {
      text: 'a) Ep = 2 kJ; b) x = 15 m.',
      katex: '\\text{a) } E_p = 2\\text{ kJ} \\quad ; \\quad \\text{b) } x = 15\\text{ m}',
    },
    examFrequency: '70% Media',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 114: PROBLEMA 22 a) POR CONSIDERACIONES ENERGÉTICAS
  // =========================================================================
  {
    id: 'dinamica-114',
    unitId: 'dinamica-punto',
    number: 114,
    title: 'Problema 114: Máquina de Atwood (Prob. 22 a) por Método Energético',
    shortTitle: 'Atwood (Prob. 22 a) por energía',
    shortSummary: 'Resolver el problema 22 a) usando energía: en una Atwood con M = 1 kg y sobrecarga m recorren 2 m en 2 s desde el reposo; hallar m.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 114 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Máquina de Atwood', 'Sistema de Cuerpos', 'Conservación de Energía', 'Sobrecarga'],
    statement: `Resolver el problema 22 a) usando únicamente consideraciones energéticas.`,
    initialData: [
      {
        label: 'Masa Base (Prob. 22)',
        symbol: 'M',
        value: '1',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Cada una de las dos masas simétricas de la máquina de Atwood del Prob. 22.',
        mentionInStatement: 'problema 22 a)',
      },
      {
        label: 'Desplazamiento Vertical',
        symbol: '\\Delta y',
        value: '2',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desnivel recorrido desde el reposo en t = 2 s.',
        mentionInStatement: 'problema 22 a)',
      },
      {
        label: 'Rapidez Alcanzada a los 2 s',
        symbol: 'v',
        value: '2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Para MRUV desde el reposo, v = 2·Δy / t = 2 m/s.',
        mentionInStatement: 'problema 22 a)',
      },
    ],
    simulation: {
      type: 'atwood-energy-method',
      baseMKg: 1,
      addedMKg: 2 / 9,
      distanceM: 2,
      timeS: 2,
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Determinación Energética de la Sobrecarga m',
        questionPrompt: 'Hallar el valor de m del problema 22 a) usando únicamente consideraciones energéticas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Rapidez Final a partir del Desplazamiento y Tiempo',
            explanation:
              'Del Problema 22 sabemos que el sistema parte del reposo ($v_0 = 0$) y recorre $\\Delta y = 2\\text{ m}$ en $t = 2\\text{ s}$ con aceleración constante, por lo que $v_{\\text{prom}} = \\frac{\\Delta y}{t} = \\frac{0 + v}{2} \\implies v = \\frac{2 \\Delta y}{t} = 2\\text{ m/s}$.',
            formulaKatex: 'v = \\frac{2 \\Delta y}{t}',
            substitutionKatex: 'v = \\frac{2 \\cdot 2\\text{ m}}{2\\text{ s}} = 2\\text{ m/s}',
            resultKatex: 'v = 2\\text{ m/s}',
            didacticNotes: [
              'No hace falta calcular la tensión T porque es fuerza interna del sistema y la cuerda es inextensible (L_T = 0).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Conservación de la Energía Mecánica del Sistema Completo',
            explanation:
              'Mientras la rama izquierda ($M$) sube $\\Delta y$ y la rama derecha ($M + m$) baja $\\Delta y$, la variación neta de energía potencial gravitatoria es $-m g \\Delta y$ y ambos bloques adquieren rapidez $v$:',
            formulaKatex: '\\Delta E_c + \\Delta E_{pg} = 0 \\implies \\frac{1}{2}(2M + m) v^2 = m g \\Delta y',
            substitutionKatex: '\\frac{1}{2}(2 + m)(2^2) = m \\cdot 10 \\cdot 2 \\implies 4 + 2m = 20m \\implies 18m = 4',
            resultKatex: 'm = \\frac{2}{9}\\text{ kg} \\approx 0{,}22\\text{ kg}',
            didacticNotes: [
              'El método energético evita por completo plantear DCL separados y la incógnita intermedia T.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Conservación Energética en Máquina de Atwood',
      formula: '\\frac{1}{2}(2M + m) v^2 = m g \\Delta y',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Sistemas de Cuerpos por Energía (Guía Pág. 27 y 42, Prob. 22 y 114)',
    },
    examTraps: [
      {
        title: 'Olvidar una de las masas M en la energía cinética total',
        explanation:
          'Los tres bloques (M que sube, M y m que bajan) se mueven con igual rapidez v; la masa inercial en ½ m_total v² es 2M + m, no M + m.',
        mistakeType: 'Error de Masa Inercial Incompleta',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Comparar este problema 114 con el 22 demuestra la potencia del enfoque energético: las fuerzas de vínculo ideales (tensiones internas) hacen trabajo neto nulo.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-114',
        author: 'Leandro K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la energía potencial de M se cancela en el balance?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque una masa M sube Δy (+MgΔy) mientras su gemela M baja Δy (-MgΔy); solo la sobrecarga m produce variación neta -mgΔy.',
            votes: 21,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Máquina de Atwood por energía: el trabajo interno de la cuerda es nulo ($L_T = 0$) y $\\Delta E_c + \\Delta E_{PG} = 0$ vincula directo la masa $m$ con $v$.',
      referenceSystem: 'Mismo desplazamiento vertical $\\Delta y = 2\\text{ m}$ para ambos bloques ($M$ sube, $M+m$ baja) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Hallar rapidez final $v = 2\\Delta y/t$ por MRUV → igualar $\\frac{1}{2}(2M+m)v^2 = mg\\Delta y$ → despejar $m$.',
    },
    finalAnswer: {
      text: 'm = 2/9 kg ≈ 0,22 kg.',
      katex: 'm = \\frac{2}{9}\\text{ kg} \\approx 0{,}22\\text{ kg}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 115: PROBLEMA 49 POR CONSIDERACIONES ENERGÉTICAS (ALTURA h)
  // =========================================================================
  {
    id: 'dinamica-115',
    unitId: 'dinamica-punto',
    number: 115,
    title: 'Problema 115: Sistema Vinculado con Roce (Prob. 49) por Método Energético',
    shortTitle: 'Sistema Prob. 49 por energía',
    shortSummary: 'Resolver la altura ascendida por m₂ = 40 kg en el sistema del problema 49 (m₁ = 60 kg, μc = 0,2, v₀ = 2 m/s) usando solo energía.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 115 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Sistema Vinculado', 'Trabajo y Energía', 'Rozamiento Cinético', 'Frenado'],
    statement: `Para el problema 49 hallar, usando únicamente consideraciones energéticas, la altura que sube la masa $m_2$.`,
    initialData: [
      {
        label: 'Masa sobre Mesa Horizontal (Prob. 49)',
        symbol: 'm_1',
        value: '60',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Desliza hacia la izquierda sobre mesa rugosa con μc = 0,2.',
        mentionInStatement: 'problema 49',
      },
      {
        label: 'Masa Colgante (Prob. 49)',
        symbol: 'm_2',
        value: '40',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Asciende verticalmente la altura h solicitada.',
        mentionInStatement: 'masa m_2',
      },
      {
        label: 'Velocidad Inicial',
        symbol: 'v_0',
        value: '2',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez inicial de ambos cuerpos antes de detenerse.',
        mentionInStatement: 'problema 49',
      },
      {
        label: 'Coeficiente Cinético',
        symbol: '\\mu_c',
        value: '0.2',
        unit: 'adimensional',
        colorKey: 'force',
        whyThisData: 'Produce fr = 120 N sobre m₁ mientras avanza una distancia h.',
        mentionInStatement: 'problema 49',
      },
    ],
    simulation: {
      type: 'table-pulley-energy-stop',
      m1Kg: 60,
      m2Kg: 40,
      v0Ms: 2,
      muC: 0.2,
      muE: 0.7,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Altura Ascendida por m₂ mediante Trabajo y Energía',
        questionPrompt: 'Hallar, usando únicamente consideraciones energéticas, la altura que sube la masa m₂.',
        steps: [
          {
            stepNumber: 1,
            title: 'Teorema Trabajo-Energía para el Sistema (m₁ + m₂)',
            explanation:
              'Al desplazarse $h$, $m_2$ sube $h$ y $m_1$ desliza $h$ con $f_{rc} = \\mu_c m_1 g = 120\\text{ N}$ (trabajo neto de la cuerda $L_T = 0$). Aplicamos $\\Delta E_m = L_{fr}$ desde $v_0 = 2\\text{ m/s}$ hasta detenerse:',
            formulaKatex: 'm_2 g h - \\frac{1}{2}(m_1 + m_2) v_0^2 = -f_{rc} \\, h',
            substitutionKatex: '40 \\cdot 10 \\cdot h - \\frac{1}{2}(60 + 40)(2^2) = -120 \\, h \\implies 400 h - 200 = -120 h',
            resultKatex: '520 h = 200 \\implies h = \\frac{5}{13}\\text{ m} \\approx 0{,}385\\text{ m}',
            didacticNotes: [
              'En el Problema 49 de la guía se redondeó 5/13 ≈ 0,3846 m a 0,39 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Trabajo y Energía en Sistemas Vinculados con Roce',
      formula: 'h = \\frac{\\frac{1}{2}(m_1 + m_2) v_0^2}{m_2 g + \\mu_c m_1 g}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo-Energía en Sistemas (Guía Pág. 27 y 41, Prob. 49 y 115)',
    },
    examTraps: [
      {
        title: 'Considerar solo la energía cinética de m₂ en ½ m₂ v₀²',
        explanation:
          'Ambos cuerpos están en movimiento inicialmente; la energía cinética total disponible para disipar y elevar es ½(m₁ + m₂)v₀² = 200 J, no 80 J.',
        mistakeType: 'Error de Sistema Parcial',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Para sistemas vinculados, aplicar ΔEm = L_no_conservativo al conjunto completo cancela automáticamente las tensiones internas y ahorra la mitad del álgebra.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-115',
        author: 'Daniela P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta verificar aquí si después vuelve como en el 49?',
        votes: 9,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'No, el 115 solo pide la altura que sube m₂ hasta detenerse (5/13 ≈ 0,385 m).',
            votes: 13,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Sistema bloque–polea con roce por energía: la tensión inextensible suma trabajo neto nulo y $L_{f_r} = E_{mf} - E_{m0}$ da directo la altura de frenado.',
      referenceSystem: 'Desplazamiento común $h$ ($m_1$ avanza $h$ sobre la mesa con $\\mu_c = 0{,}2$, $m_2$ sube $h$ desde $y_{2,i} = 0$) y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Calcular $E_{c0}$ del sistema y $f_{rc} = \\mu_c m_1 g$ → igualar $-f_{rc}h = m_2 gh - E_{c0}$ → despejar $h$.',
    },
    finalAnswer: {
      text: 'h = 5/13 m ≈ 0,385 m (en Prob. 49 redondeado a 0,39 m).',
      katex: 'h = \\frac{5}{13}\\text{ m} \\approx 0{,}385\\text{ m}',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 116: POLEA Y RESORTE ANCLADO AL PISO (CASOS I Y II)
  // =========================================================================
  {
    id: 'dinamica-116',
    unitId: 'dinamica-punto',
    number: 116,
    title: 'Problema 116: Polea y Resorte Fijo al Piso — Constante k y Velocidad Máxima',
    shortTitle: 'Polea y resorte anclado al piso',
    shortSummary: 'Dos cuerpos a altura h = 1 m cuelgan de polea; el 1 se une a resorte de l₀ = 0,6 m fijo al piso y el 2 frena al llegar; hallar k y v máxima.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 116 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Avanzado',
    tags: ['Elongación Inicial del Resorte', 'Velocidad Máxima', 'Equilibrio Dinámico', 'Sistema Polea-Resorte'],
    statement: `Los cuerpos $1$ y $2$ unidos a una cuerda cuelgan de la polea de masa despreciable, como se muestra en la figura, encontrándose ambos a la misma altura $h$. Un resorte de constante $k$ y longitud $l_0$ fijo en uno de sus extremos al piso, se engancha al cuerpo $1$. Desde esa posición se deja al sistema en libertad, sabiendo que la masa $2$ se detiene justo al llegar al piso, calcular para los siguientes datos:
a) la constante $k$ del resorte.
b) la posición en que es máxima la velocidad y el valor de la misma.
Datos: I) $l_0 = 0{,}6\\text{ m}$ ; $m_1 = 0$ ; $m_2 = 9\\text{ kg}$ ; $h = 1\\text{ m}$
       II) $l_0 = 0{,}6\\text{ m}$ ; $m_1 = 6\\text{ kg}$ ; $m_2 = 9\\text{ kg}$ ; $h = 1\\text{ m}$`,
    initialData: [
      {
        label: 'Longitud Natural del Resorte',
        symbol: 'l_0',
        value: '0.6',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Implica que al inicio (h = 1 m) el resorte ya está estirado Δx_i = 0,4 m.',
        mentionInStatement: 'l_0 = 0,6 m',
      },
      {
        label: 'Altura Inicial de Ambos Cuerpos',
        symbol: 'h',
        value: '1',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Al llegar 2 al piso, 1 sube a 2 m (Δx_f = 1,4 m).',
        mentionInStatement: 'h = 1 m',
      },
      {
        label: 'Masa 2 y Masa 1 (Casos I y II)',
        symbol: 'm_1 ; m_2',
        value: '0 / 6 ; 9',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masas vinculadas en los dos conjuntos de datos.',
        mentionInStatement: 'm_1 = 0; m_2 = 9 kg / m_1 = 6 kg',
      },
    ],
    simulation: {
      type: 'pulley-floor-spring-system',
      l0M: 0.6,
      hM: 1,
      m2Kg: 9,
      defaultCase: 'I',
      gravity: 10,
    },
    sections: [
      {
        letter: 'a',
        title: 'Constante k del Resorte (Casos I y II)',
        questionPrompt: 'Calcular la constante k del resorte para los casos I y II.',
        steps: [
          {
            stepNumber: 1,
            title: 'Deformación Inicial y Final del Resorte y Balance Energético',
            explanation:
              'Como ambos parten a $h = 1\\text{ m}$ y $l_0 = 0{,}6\\text{ m}$, el resorte inicia estirado $\\Delta x_i = 0{,}4\\text{ m}$; al bajar $m_2$ al piso ($v_f = 0$), $m_1$ sube a $2\\text{ m}$ ($\\Delta x_f = 1{,}4\\text{ m}$):',
            formulaKatex: '(m_2 - m_1) g h = \\frac{1}{2} k (\\Delta x_f^2 - \\Delta x_i^2)',
            substitutionKatex: '\\text{I) } 90(1) = \\frac{1}{2}k(1{,}4^2 - 0{,}4^2) = 0{,}9 k \\quad ; \\quad \\text{II) } (9 - 6)\\cdot 10 \\cdot 1 = 0{,}9 k',
            resultKatex: '\\text{I) } k = 100\\text{ N/m} \\quad ; \\quad \\text{II) } k = \\frac{100}{3} \\approx 33{,}33\\text{ N/m}',
            didacticNotes: [
              'El error más común es asumir Δx_i = 0 en lugar de Δx_i = h - l₀ = 0,4 m.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Posición y Valor de la Velocidad Máxima (Casos I y II)',
        questionPrompt: 'Calcular la posición en que es máxima la velocidad y su valor para ambos casos.',
        steps: [
          {
            stepNumber: 2,
            title: 'Condición Dinámica de Velocidad Máxima (a = 0)',
            explanation:
              'La velocidad es máxima cuando la aceleración se anula (equilibrio dinámico entre pesos y fuerza elástica): $(m_2 - m_1) g = k \\Delta x_{\\text{eq}}$.\n- En I): $90 = 100 \\Delta x_{\\text{eq}} \\implies \\Delta x_{\\text{eq}} = 0{,}9\\text{ m}$.\n- En II): $30 = 33{,}33 \\Delta x_{\\text{eq}} \\implies \\Delta x_{\\text{eq}} = 0{,}9\\text{ m}$.\nEn ambos casos, el cuerpo $1$ sube a $y_1 = 0{,}6 + 0{,}9 = 1{,}5\\text{ m}$ y el cuerpo $2$ desciende $0{,}5\\text{ m}$, quedando a altura $h\' = 0{,}5\\text{ m}$ del piso.',
            formulaKatex: '\\frac{1}{2}(m_1 + m_2) v_{\\text{máx}}^2 = (m_2 - m_1) g \\Delta y - \\frac{1}{2} k (\\Delta x_{\\text{eq}}^2 - \\Delta x_i^2)',
            substitutionKatex: '\\text{I) } \\frac{9}{2} v_{\\text{máx}}^2 = 45 - 50(0{,}81 - 0{,}16) = 12{,}5\\text{ J} \\quad ; \\quad \\text{II) } \\frac{15}{2} v_{\\text{máx}}^2 = 15 - \\frac{50}{3}(0{,}65) = \\frac{25}{6}\\text{ J}',
            resultKatex: '\\text{I) } h\' = 0{,}5\\text{ m}, \\; v_{\\text{máx}} = \\frac{5}{3} \\approx 1{,}67\\text{ m/s} \\quad ; \\quad \\text{II) } h\' = 0{,}5\\text{ m}, \\; v_{\\text{máx}} \\approx 0{,}745\\text{ m/s}',
            didacticNotes: [
              'Nota de precisión: 5/3 m/s = 1,666... ≈ 1,67 m/s (la guía pág. 46 imprime truncado "1,66 m/s").',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Energía con Elongación Inicial No Nula y Condición de v_máx',
      formula: '\\Delta E_{pe} = \\frac{1}{2} k (\\Delta x_f^2 - \\Delta x_i^2), \\quad a = 0 \\iff k \\Delta x_{\\text{eq}} = (m_2 - m_1) g',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Sección Trabajo Elástico y Puntos de Equilibrio (Guía Pág. 28 y 44, Prob. 116)',
    },
    examTraps: [
      {
        title: 'Calcular ΔEpe como ½ k (Δx_f - Δx_i)² en lugar de ½ k (Δx_f² - Δx_i²)',
        explanation:
          'La energía elástica es cuadrática: Δ(x²) ≠ (Δx)². Aquí (1,4² - 0,4²) = 1,80, mientras que (1,4 - 0,4)² = 1,00.',
        mistakeType: 'Error Algebraico en Variación de Energía Elástica',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Horacio Cassia / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Siempre que te den l₀ junto con una altura inicial h distinta de l₀, anota Δx_i = h - l₀ antes de escribir ninguna ecuación de energía.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-116',
        author: 'Ezequiel L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué la velocidad máxima ocurre justo en h′ = 0,5 m (la mitad del recorrido)?',
        votes: 22,
        answers: [
          {
            author: 'Ing. Horacio Cassia',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'Porque el sistema parte del reposo arriba (1 m) y vuelve a detenerse abajo (0 m); como ejecuta un movimiento armónico simple simétrico, el centro de equilibrio está justo en el punto medio (0,5 m).',
            votes: 29,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Polea ideal con resorte pre-estirado: se conserva $E_m$ para despejar $k$ en la detención y la velocidad máxima ocurre al anularse la aceleración ($a = 0$).',
      referenceSystem: 'Altura $y = 0$ en el piso; cuerpo $2$ parte en $h = 1\\text{ m}$, resorte de largo natural $l_0 = 0{,}6\\text{ m}$ fijo al piso y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'a) Igualar $\\Delta E_{PG} + \\Delta E_{PE} = 0$ hasta el piso para hallar $k$ → b) hallar $\\Delta x_{\\text{eq}}$ con $a = 0$ y evaluar $v_{\\text{máx}}$ por $E_m$.',
    },
    finalAnswer: {
      text: 'I) k = 100 N/m, h′ = 0,5 m, v_máx ≈ 1,67 m/s (guía imprime 1,66 m/s); II) k = 33,33 N/m, h′ = 0,5 m, v_máx = 0,745 m/s.',
      katex: '\\text{I) } k = 100\\text{ N/m}, \\; h\' = 0{,}5\\text{ m}, \\; v_{\\text{máx}} \\approx 1{,}67\\text{ m/s} \\quad ; \\quad \\text{II) } k = 33{,}33\\text{ N/m}, \\; h\' = 0{,}5\\text{ m}, \\; v_{\\text{máx}} = 0{,}745\\text{ m/s}',
    },
    examFrequency: '95% Muy Alta (Clásico Completo de Sistemas y Energía)',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 117: POTENCIA DE MOTOR Y RENDIMIENTO (EN HP)
  // =========================================================================
  {
    id: 'dinamica-117',
    unitId: 'dinamica-punto',
    number: 117,
    title: 'Problema 117: Potencia Mecánica de un Motor con Rendimiento del 75%',
    shortTitle: 'Potencia de motor y rendimiento',
    shortSummary: 'Un motor de 75% de rendimiento levanta a un hombre de 80 kg a 0,3 m/s constantes; calcular la potencia del motor en HP.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 117 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Potencia Mecánica', 'Rendimiento', 'Conversión a HP', 'Velocidad Constante'],
    statement: `Hallar la potencia (en $\\text{HP}$) que debe tener un motor para levantar un hombre de $80\\text{ kg}$ a una velocidad de módulo $0{,}3\\text{ m/s}$ si su rendimiento es del $75\\%$ ($1\\text{ HP} = 745\\text{ W}$).`,
    initialData: [
      {
        label: 'Masa del Hombre',
        symbol: 'm',
        value: '80',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Determina el peso P = 800 N que debe equilibrar el cable.',
        mentionInStatement: '80 kg',
      },
      {
        label: 'Velocidad de Ascenso',
        symbol: 'v',
        value: '0.3',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Rapidez constante (F_motor = P = 800 N).',
        mentionInStatement: '0,3 m/s',
      },
      {
        label: 'Rendimiento del Motor',
        symbol: '\\eta',
        value: '0.75',
        unit: 'adimensional',
        colorKey: 'optics',
        whyThisData: 'Relación entre potencia útil y potencia entregada (75% = 0,75).',
        mentionInStatement: '75 %',
      },
    ],
    simulation: {
      type: 'motor-efficiency-vertical-lift',
      massKg: 80,
      speedMs: 0.3,
      efficiency: 0.75,
      wattsPerHp: 745,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Potencia Útil, Rendimiento y Conversión a HP',
        questionPrompt: 'Hallar la potencia (en HP) que debe tener el motor.',
        steps: [
          {
            stepNumber: 1,
            title: 'Potencia Útil y Potencia Nominal del Motor',
            explanation:
              'Como sube a velocidad constante, la fuerza que ejerce el cable iguala al peso ($F = m g = 80 \\cdot 10 = 800\\text{ N}$). La potencia útil es $P_{\\text{útil}} = F \\cdot v = 800 \\cdot 0{,}3 = 240\\text{ W}$. Dividiendo por el rendimiento $\\eta = 0{,}75$:',
            formulaKatex: 'P_{\\text{motor}} = \\frac{P_{\\text{útil}}}{\\eta} = \\frac{m g v}{\\eta}',
            substitutionKatex: 'P_{\\text{motor}} = \\frac{240\\text{ W}}{0{,}75} = 320\\text{ W} = \\frac{320}{745}\\text{ HP}',
            resultKatex: 'P_{\\text{motor}} \\approx 0{,}43\\text{ HP}',
            didacticNotes: [
              'La equivalencia oficial de la cátedra es 1 HP = 745 W (también indicada en el propio enunciado).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Potencia Mecánica y Rendimiento (definiciones evaluadas en Guía, no impresas en Resumen)',
      formula: 'P_m = \\frac{L}{\\Delta t} = \\vec{F} \\cdot \\vec{v}, \\quad \\eta = \\frac{P_{\\text{útil}}}{P_{\\text{entregada}}}, \\quad 1\\text{ HP} = 745\\text{ W}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Definición de Potencia Mecánica — evaluada en Guía UTN, omitida en Resumen (ver Trabajo pág. 10)',
    },
    examTraps: [
      {
        title: 'Multiplicar por 0,75 en lugar de dividir por 0,75',
        explanation:
          'El motor debe tener MÁS potencia que la útil debido a las pérdidas: P_motor = P_útil / η = 320 W, no 240 · 0,75 = 180 W.',
        mistakeType: 'Error Conceptual de Rendimiento',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Adrián Méndez / U.D.B. Física UTN FRBA',
      role: 'Docente Física I',
      text: 'Recuerda siempre esta desigualdad de sentido común: la potencia consumida/nominal del motor siempre supera a la potencia útil entregada a la carga (P_motor ≥ P_útil).',
    },
    qaDiscussion: [
      {
        id: 'qa-din-117',
        author: 'Lucas A. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué pasa si uso 746 W en vez de 745 W?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'En ambos casos 320/745 = 0,4295 ≈ 0,43 HP, pero respeta siempre la conversión dada por la cátedra (1 HP = 745 W).',
            votes: 11,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Definición de potencia mecánica (evaluada en guía fuera del Resumen; ver Trabajo pág. 10): en MRU vertical $F = mg$, $P_{\\text{útil}} = Fv$ y $P_{\\text{motor}} = P_{\\text{útil}}/\\eta$.',
      referenceSystem: 'Ascenso vertical a rapidez constante $v = 0{,}3\\text{ m/s}$, rendimiento $\\eta = 0{,}75$, $|g| = 10\\text{ m/s}^2$ y $1\\text{ HP} = 745\\text{ W}$.',
      roadmap: 'Calcular $F = mg$ y $P_{\\text{útil}} = Fv$ → dividir por $\\eta = 0{,}75$ → convertir de $\\text{W}$ a $\\text{HP}$.',
    },
    finalAnswer: {
      text: 'P = 0,43 HP.',
      katex: 'P = 0{,}43\\text{ HP}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 118: POTENCIA INSTANTÁNEA EN RAMPA ACELERADA A LOS 5 s
  // =========================================================================
  {
    id: 'dinamica-118',
    unitId: 'dinamica-punto',
    number: 118,
    title: 'Problema 118: Potencia Instantánea de Motor en Rampa Acelerada a los 5 s',
    shortTitle: 'Potencia instantánea en rampa',
    shortSummary: 'Un motor sube 500 kg por rampa de 37° (μc = 0,25) con aceleración 0,4 m/s² desde el reposo; hallar su potencia instantánea a los 5 s.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 118 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Potencia Instantánea', 'Plano Inclinado con Roce', 'Segunda Ley de Newton'],
    statement: `Por medio de un motor se hace subir un cuerpo por una rampa inclinada $37^\\circ$ con la horizontal, con una aceleración de $0{,}4\\text{ m/s}^2$. La masa del móvil es de $500\\text{ kg}$, el coeficiente de rozamiento cinético entre el móvil y la rampa es $0{,}25$.
Determinar la potencia instantánea que debe tener ese motor a los $5\\text{ s}$ de haber iniciado su movimiento.`,
    initialData: [
      {
        label: 'Masa del Móvil',
        symbol: 'm',
        value: '500',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa impulsada hacia arriba por la rampa.',
        mentionInStatement: '500 kg',
      },
      {
        label: 'Ángulo de la Rampa',
        symbol: '\\theta',
        value: '37',
        unit: '°',
        colorKey: 'optics',
        whyThisData: 'Inclinación del plano (sen 37° = 0,6; cos 37° = 0,8).',
        mentionInStatement: '37°',
      },
      {
        label: 'Aceleración de Subida',
        symbol: 'a',
        value: '0.4',
        unit: 'm/s²',
        colorKey: 'acceleration',
        whyThisData: 'Aceleración constante partiendo del reposo.',
        mentionInStatement: '0,4 m/s²',
      },
      {
        label: 'Coeficiente Cinético y Tiempo',
        symbol: '\\mu_c ; t',
        value: '0.25 ; 5',
        unit: '- ; s',
        colorKey: 'time',
        whyThisData: 'Fricción sobre la rampa e instante de evaluación.',
        mentionInStatement: '0,25 ... 5 s',
      },
    ],
    simulation: {
      type: 'motor-incline-instant-power',
      massKg: 500,
      angleDeg: 37,
      accelMs2: 0.4,
      muC: 0.25,
      targetTimeS: 5,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Fuerza Tractora del Motor y Potencia Instantánea en t = 5 s',
        questionPrompt: 'Determinar la potencia instantánea del motor a los 5 s de iniciado el movimiento.',
        steps: [
          {
            stepNumber: 1,
            title: 'Segunda Ley de Newton para la Fuerza del Motor',
            explanation:
              'Calculamos la componente del peso $P_x = m g \\sin 37^\\circ = 500 \\cdot 10 \\cdot 0{,}6 = 3000\\text{ N}$ y el rozamiento $f_r = \\mu_c m g \\cos 37^\\circ = 0{,}25 \\cdot 500 \\cdot 10 \\cdot 0{,}8 = 1000\\text{ N}$. Como acelera hacia arriba:',
            formulaKatex: 'F_m - P_x - f_r = m a \\implies F_m = P_x + f_r + m a',
            substitutionKatex: 'F_m = 3000 + 1000 + 500 \\cdot 0{,}4 = 4200\\text{ N}',
            resultKatex: 'F_m = 4200\\text{ N}',
            didacticNotes: [
              'La fuerza del motor vence al peso paralelo, a la fricción y además provee la fuerza neta m·a.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Velocidad y Potencia Instantánea a los 5 s',
            explanation:
              'Partiendo del reposo ($v_0 = 0$), a los $t = 5\\text{ s}$ la rapidez es $v(5\\text{ s}) = a t = 0{,}4 \\cdot 5 = 2\\text{ m/s}$:',
            formulaKatex: 'P(t) = F_m \\cdot v(t)',
            substitutionKatex: 'P(5\\text{ s}) = 4200\\text{ N} \\cdot 2\\text{ m/s} = 8400\\text{ W}',
            resultKatex: 'P = 8{,}4\\text{ kW}',
            didacticNotes: [
              'En un movimiento acelerado con fuerza constante, la potencia instantánea crece linealmente con el tiempo.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Potencia Instantánea (definición evaluada en Guía, no impresa en Resumen)',
      formula: 'P(t) = \\vec{F} \\cdot \\vec{v}(t) = (m g \\sin\\theta + \\mu_c m g \\cos\\theta + m a) \\, a t',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Definición de Potencia Mecánica — evaluada en Guía UTN, omitida en Resumen (ver Trabajo pág. 10)',
    },
    examTraps: [
      {
        title: 'Calcular la potencia media L / t usando v_media = 1 m/s en vez de v(5 s) = 2 m/s',
        explanation:
          'El enunciado pide la potencia INSTANTÁNEA a los 5 s, por lo que debe evaluarse con la velocidad instantánea v(5 s) = 2 m/s (8,4 kW), no con la velocidad media (4,2 kW).',
        mistakeType: 'Confusión entre Potencia Media e Instantánea',
      },
    ],
    catedraAdvice: {
      professor: 'Ing. Martín Menéndez / U.D.B. Física UTN FRBA',
      role: 'Profesor Titular de Física I',
      text: 'Diferencia siempre potencia media (ΔL / Δt) de potencia instantánea (F · v(t)). En exámenes finales suelen preguntar ambas para verificar si conoces la distinción.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-118',
        author: 'Florencia D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Por qué asumimos que parte del reposo si el texto no dice v₀ = 0?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Martín Menéndez',
            role: 'Profesor Titular Física I',
            isTeacher: true,
            text: 'En la guía de la UTN, la expresión "a los 5 s de haber iniciado su movimiento" indica partida desde el reposo (v₀ = 0).',
            votes: 19,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Potencia instantánea (evaluada en guía fuera del Resumen; ver Trabajo pág. 10): $P(t) = F\\,v(t)$, donde $F$ sale de Newton en la rampa y $v(t)$ de MRUV.',
      referenceSystem: 'Eje $+x$ subiendo por la rampa de $37^\\circ$ ($a = 0{,}4\\text{ m/s}^2$, $v_0 = 0$), terna $3$-$4$-$5$ y $|g| = 10\\text{ m/s}^2$.',
      roadmap: 'Despejar $F = ma + P_x + f_r$ por Newton → hallar $v(5\\text{ s}) = at$ → multiplicar $P = F\\cdot v(5\\text{ s})$.',
    },
    finalAnswer: {
      text: 'P = 8,4 kW (8400 W).',
      katex: 'P = 8{,}4\\text{ kW}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 119: CAMIÓN SUBIENDO MONTAÑA — POTENCIA MÍNIMA EN HP
  // =========================================================================
  {
    id: 'dinamica-119',
    unitId: 'dinamica-punto',
    number: 119,
    title: 'Problema 119: Ascenso de Camión por Montaña — Potencia Mínima en HP',
    shortTitle: 'Potencia mínima de camión en HP',
    shortSummary: 'Un camión de 30000 kg sube 1000 m de desnivel en 40 minutos a velocidad constante; hallar su potencia mínima necesaria en HP.',
    sourcePdf: 'BF1AP4 2007 - DinamProblemPtoMaterial.pdf',
    officialExerciseRef: 'Problema 119 (Guía de Dinámica del Punto Material - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Potencia Media', 'Energía Potencial', 'Conversión a HP', 'Tiempo en Minutos'],
    statement: `Un camión de $30000\\text{ kg}$ de masa asciende con velocidad constante, una montaña de altura $1000\\text{ m}$ en un tiempo de $40\\text{ minutos}$. Calcular la potencia mínima del camión (en $\\text{HP}$) necesaria para poder subirla.`,
    initialData: [
      {
        label: 'Masa del Camión',
        symbol: 'm',
        value: '30000',
        unit: 'kg',
        colorKey: 'force',
        whyThisData: 'Masa elevada un desnivel de 1000 m.',
        mentionInStatement: '30000 kg',
      },
      {
        label: 'Altura de la Montaña',
        symbol: 'h',
        value: '1000',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Desnivel vertical ganado (ΔEpg = mgh).',
        mentionInStatement: '1000 m',
      },
      {
        label: 'Tiempo de Ascenso',
        symbol: '\\Delta t',
        value: '2400',
        unit: 's',
        colorKey: 'time',
        whyThisData: 'Conversión de 40 minutos al SI (40 × 60 = 2400 s).',
        mentionInStatement: '40 minutos',
      },
    ],
    simulation: {
      type: 'truck-mountain-min-power',
      massKg: 30000,
      heightM: 1000,
      timeMin: 40,
      wattsPerHp: 745,
      gravity: 10,
    },
    sections: [
      {
        letter: '',
        title: 'Potencia Mínima sin Pérdidas ni Rozamiento',
        questionPrompt: 'Calcular la potencia mínima del camión (en HP) necesaria para subir la montaña.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trabajo Mínimo y Potencia Media en Watts y HP',
            explanation:
              'La potencia mínima corresponde al caso ideal sin rozamiento ni pérdidas ($\\eta = 100\\%$), donde el trabajo del motor solo incrementa la energía potencial gravitatoria (pues $v = \\text{cte} \\implies \\Delta E_c = 0$). Con $\\Delta t = 40\\text{ min} = 2400\\text{ s}$:',
            formulaKatex: 'P_{\\text{mín}} = \\frac{\\Delta E_{pg}}{\\Delta t} = \\frac{m g h}{\\Delta t}',
            substitutionKatex: 'P_{\\text{mín}} = \\frac{30000\\text{ kg} \\cdot 10\\text{ m/s}^2 \\cdot 1000\\text{ m}}{2400\\text{ s}} = \\frac{3 \\cdot 10^8\\text{ J}}{2400\\text{ s}} = 125000\\text{ W}',
            resultKatex: 'P_{\\text{mín}} = \\frac{125000}{745}\\text{ HP} \\approx 168\\text{ HP}',
            didacticNotes: [
              'No hace falta conocer la pendiente ni la longitud del camino porque ΔEpg solo depende de la altura vertical h = 1000 m.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Potencia Mecánica Media y Equivalencia 1 HP = 745 W (evaluadas en Guía, no impresas en Resumen)',
      formula: 'P_m = \\frac{L}{\\Delta t} = \\frac{m g h}{\\Delta t}, \\quad 1\\text{ HP} = 745\\text{ W}',
      canonDoc: 'Resumen - Física 16.12.12 V.4',
      canonPage: 'Definición de Potencia Mecánica — evaluada en Guía UTN, omitida en Resumen (ver Trabajo pág. 10)',
    },
    examTraps: [
      {
        title: 'Dividir por 40 minutos sin convertir a segundos',
        explanation:
          'El Watt equivale a 1 J/s. Dividir por 40 da un resultado 60 veces mayor y dimensionalmente erróneo.',
        mistakeType: 'Error de Conversión Temporal (min → s)',
      },
    ],
    catedraAdvice: {
      professor: 'Lic. Eduardo La Lorgia / U.D.B. Física UTN FRBA',
      role: 'JTP de Cátedra',
      text: 'Cuando un enunciado pide "potencia mínima", significa trabajo puramente útil sin fricciones (ΔEm / Δt). Conviertan siempre minutos a segundos y dividan por 745 W/HP para responder en HP.',
    },
    qaDiscussion: [
      {
        id: 'qa-din-119',
        author: 'Gabriel O. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo se puede calcular la potencia sin saber el ángulo de la montaña?',
        votes: 13,
        answers: [
          {
            author: 'Lic. Eduardo La Lorgia',
            role: 'JTP Cátedra de Física I',
            isTeacher: true,
            text: 'Porque sin rozamiento el trabajo mínimo es igual a ΔEpg = mgh, que depende únicamente de la altura total (1000 m) y no del ángulo de la ruta.',
            votes: 18,
          },
        ],
      },
    ],
    strategy: {
      phenomenon: 'Potencia mínima media en ascenso constante (evaluada en guía fuera del Resumen; ver Trabajo pág. 10): sin pérdidas ni $\\Delta E_c$, $L_{\\text{mín}} = \\Delta E_{PG}$ y $P_{\\text{mín}} = L_{\\text{mín}}/\\Delta t$.',
      referenceSystem: 'Desnivel vertical $h = 1000\\text{ m}$, $\\Delta t = 2400\\text{ s}$, $|g| = 10\\text{ m/s}^2$ y $1\\text{ HP} = 745\\text{ W}$.',
      roadmap: 'Calcular $L_{\\text{mín}} = mgh$ → dividir por $\\Delta t = 2400\\text{ s}$ → convertir $\\text{W}$ a $\\text{HP}$.',
    },
    finalAnswer: {
      text: 'P = 168 HP (125 kW con 1 HP = 745 W).',
      katex: 'P = 168\\text{ HP}',
    },
    examFrequency: '75% Media-Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
