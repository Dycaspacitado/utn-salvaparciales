import { Exercise } from '@/types/exercise';

export const CINEMATICA_RIGIDO_P7_P12: Exercise[] = [
  // =========================================================================
  // PROBLEMA 7: AUTOMÓVIL CON RUEDAS D = 0,8 m FRENANDO EN 40 VUELTAS
  // =========================================================================
  {
    id: 'cinematica-rigido-07',
    unitId: 'cinematica-rigido',
    number: 7,
    title: 'Problema 7: Frenado Uniforme de las Ruedas de un Automóvil',
    shortTitle: 'Frenado de ruedas de un automóvil',
    shortSummary: 'Un automóvil a 72 km/h con ruedas de 0,8 m de diámetro frena uniformemente en 40 vueltas; calcular ω, γ y distancia recorrida.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 7 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Básico',
    tags: ['Rodadura sin Resbalar', 'MCUV', 'Aceleración Angular', 'Frenado', 'CIR'],
    statement: `Un automóvil que circula a una velocidad de módulo $72\\text{ km/h}$ tiene ruedas de $0{,}8\\text{ m}$ de diámetro.
a) ¿Cuál es el módulo de la velocidad angular de las ruedas alrededor del eje?
b) Si las ruedas se frenan uniformemente, deteniéndose al cabo de $40$ vueltas ¿Cuál es el módulo de la aceleración angular?
c) ¿Qué distancia recorre el automóvil durante ese lapso de frenado?`,
    initialData: [
      {
        label: 'Velocidad inicial del automóvil',
        symbol: 'v_0',
        value: '72',
        unit: 'km/h',
        colorKey: 'velocity',
        whyThisData: 'Corresponde a la velocidad de traslación del centro de masa de las ruedas (equivale a 20 m/s).',
        mentionInStatement: '72\\text{ km/h}',
      },
      {
        label: 'Diámetro de las ruedas',
        symbol: 'D',
        value: '0,8',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Permite calcular el radio R = D/2 = 0,4 m necesario para vincular traslación y rotación.',
        mentionInStatement: '0{,}8\\text{ m}',
      },
      {
        label: 'Vueltas hasta detenerse',
        symbol: 'n',
        value: '40',
        unit: 'vueltas',
        colorKey: 'optics',
        whyThisData: 'Define el desplazamiento angular total durante el frenado: Δθ = 2π·n = 80π rad.',
        mentionInStatement: '40',
      },
    ],
    simulation: {
      type: 'car-wheel-braking',
      speedKmh: 72,
      diameterM: 0.8,
      revolutionsToStop: 40,
    },
    strategy: {
      phenomenon: 'Rodadura sin resbalar con frenado uniforme (Resumen pp. 6–7 y 25–28): $v_{\\text{CM}} = |\\omega| R$ da $\\omega_0$; luego las horarias $\\omega(t_f) = 0$ y $\\Delta\\theta = \\omega_0 t_f + \\frac{1}{2}\\gamma t_f^2$ fijan $t_f$, $\\gamma$ y $\\Delta x = R\\Delta\\theta$.',
      referenceSystem: 'Sentido $+x$ de marcha hacia adelante ($v_0 = 20\\text{ m/s}$), radio de rueda $R = 0{,}4\\text{ m}$ y $\\Delta\\theta = 80\\pi\\text{ rad}$.',
      roadmap: 'Calcular $|\\omega_0| = v_0/R$ → Despejar $t_f$ y $|\\gamma|$ desde $\\Delta\\theta = \\frac{1}{2}\\omega_0 t_f$ → Calcular distancia $\\Delta x = R\\Delta\\theta$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Módulo de la Velocidad Angular Inicial de las Ruedas',
        questionPrompt: '¿Cuál es el módulo de la velocidad angular $|\\omega|$ de las ruedas alrededor del eje?',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión al Sistema Internacional y Radio de la Rueda',
            explanation:
              'Convertimos la velocidad de $\\text{km/h}$ a $\\text{m/s}$ dividiendo por $3{,}6$ y obtenemos el radio $R$ a partir del diámetro $D = 0{,}8\\text{ m}$:',
            formulaKatex: 'v_{\\text{CM}} = \\frac{72}{3{,}6}\\text{ m/s} \\quad ; \\quad R = \\frac{D}{2}',
            substitutionKatex: 'v_{\\text{CM}} = 20\\text{ m/s} \\quad ; \\quad R = \\frac{0{,}8\\text{ m}}{2} = 0{,}4\\text{ m}',
            resultKatex: 'v_{\\text{CM}} = 20\\text{ m/s} \\quad ; \\quad R = 0{,}4\\text{ m}',
          },
          {
            stepNumber: 2,
            title: 'Condición de Rodadura sin Deslizamiento',
            explanation:
              'Como las ruedas ruedan sin resbalar, el punto de contacto con el pavimento es el Centro Instantáneo de Rotación (CIR) y se cumple $v_{\\text{CM}} = |\\omega| \\cdot R$:',
            formulaKatex: '|\\omega| = \\frac{v_{\\text{CM}}}{R}',
            substitutionKatex: '|\\omega| = \\frac{20\\text{ m/s}}{0{,}4\\text{ m}}',
            resultKatex: '|\\omega| = 50\\text{ s}^{-1}',
            didacticNotes: [
              'En el SI el radián es adimensional, por lo que la cátedra expresa la velocidad angular en $\\text{s}^{-1}$ (equivalente a $\\text{rad/s}$).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Módulo de la Aceleración Angular de Frenado',
        questionPrompt: 'Si las ruedas se frenan uniformemente, deteniéndose al cabo de 40 vueltas, ¿cuál es $|\\gamma|$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje del Tiempo de Frenado t_f y de γ desde Ecuaciones Horarias',
            explanation:
              'Un total de $n = 40$ vueltas equivale a $\\Delta\\theta = 2\\pi \\cdot n = 80\\pi\\text{ rad}$. De $\\omega(t_f) = \\omega_0 + \\gamma\\,t_f = 0$ despejamos $\\gamma = -\\omega_0/t_f$ y lo sustituimos en $\\Delta\\theta = \\omega_0\\,t_f + \\frac{1}{2}\\gamma\\,t_f^2 = \\frac{1}{2}\\omega_0\\,t_f$ para hallar $t_f$ y luego $\\gamma$:',
            formulaKatex: '\\Delta\\theta = \\frac{1}{2}\\omega_0\\,t_f \\implies t_f = \\frac{2\\,\\Delta\\theta}{\\omega_0} \\quad ; \\quad |\\gamma| = \\frac{|\\omega_0|}{t_f}',
            substitutionKatex: 't_f = \\frac{2 \\cdot 80\\pi}{50\\text{ s}^{-1}} = \\frac{16\\pi}{5}\\text{ s} \\approx 10{,}053\\text{ s} \\implies |\\gamma| = \\frac{50\\text{ s}^{-1}}{16\\pi/5\\text{ s}} = \\frac{2500}{160\\pi}\\text{ s}^{-2} \\approx 4{,}974\\text{ s}^{-2}',
            resultKatex: '|\\gamma| = 4{,}97\\text{ s}^{-2} \\; (\\text{guía oficial redondeada: } 5\\text{ s}^{-2})',
            didacticNotes: [
              'Nota de redondeo oficial: el cálculo exacto arroja $4{,}974\\text{ s}^{-2}$ (o $4{,}976\\text{ s}^{-2}$ usando $\\pi \\approx 3{,}14$), pero la clave de respuestas de la guía lo redondea a $5\\text{ s}^{-2}$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Distancia Recorrida Durante el Frenado',
        questionPrompt: '¿Qué distancia $|x|$ recorre el automóvil durante ese lapso de frenado?',
        steps: [
          {
            stepNumber: 1,
            title: 'Longitud Desarrollada por Rodadura sin Resbalar',
            explanation:
              'En rodadura pura cada vuelta avanza un perímetro $2\\pi R$, de modo que la distancia total recorrida es $\\Delta x = R \\cdot \\Delta\\theta$ (equivalentemente $\\Delta x = v_0 t_f + \\frac{1}{2} a_{\\text{CM}} t_f^2$):',
            formulaKatex: '|\\Delta x| = R \\cdot \\Delta\\theta = R \\cdot (2\\pi\\,n)',
            substitutionKatex: '|\\Delta x| = 0{,}4\\text{ m} \\cdot 80\\pi = 32\\pi\\text{ m} \\approx 100{,}53\\text{ m}',
            resultKatex: '|x| = 100{,}53\\text{ m} \\; (\\text{guía oficial redondeada: } 100\\text{ m})',
            didacticNotes: [
              'Comprobación cruzada con el valor redondeado $|\\gamma| = 5\\text{ s}^{-2}$: $|a_{\\text{CM}}| = |\\gamma|\\,R = 2\\text{ m/s}^2$, $t_f = v_0/|a_{\\text{CM}}| = 10\\text{ s}$, luego $\\Delta x = v_0 t_f - \\frac{1}{2}|a_{\\text{CM}}|t_f^2 = 200 - 100 = 100\\text{ m}$ exactos.',
              'Con $\\pi \\approx 3{,}14$, resulta $\\Delta x = 32 \\cdot 3{,}14 = 100{,}48\\text{ m}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rodadura sin Deslizamiento y Ecuaciones Horarias Angulares',
      formula: 'v_{\\text{CM}} = |\\omega|\\,R \\quad ; \\quad \\omega(t) = \\omega_0 + \\gamma\\,t \\quad ; \\quad \\Delta\\theta(t) = \\omega_0\\,t + \\frac{1}{2}\\gamma\\,t^2 \\quad ; \\quad \\Delta x = R\\,\\Delta\\theta',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Págs. 6–7 y 25–28 (Ecuaciones horarias MCUV, Rodadura y CIR)',
    },
    examTraps: [
      {
        title: 'Usar el diámetro D = 0,8 m en lugar del radio R = 0,4 m',
        explanation:
          'El vínculo de rodadura $v_{\\text{CM}} = \\omega\\,R$ emplea siempre el radio. Sustituir $0{,}8\\text{ m}$ reduce $\\omega$ a la mitad ($25\\text{ s}^{-1}$) y duplica erróneamente la distancia recorrida.',
        mistakeType: 'Confusión entre Diámetro y Radio',
      },
      {
        title: 'Olvidar el factor 2π al convertir vueltas en radianes',
        explanation:
          'Las ecuaciones horarias del MCUV exigen ángulos en radianes: $40\\text{ vueltas} = 80\\pi\\text{ rad} \\approx 251{,}3\\text{ rad}$, nunca $\\Delta\\theta = 40$.',
        mistakeType: 'Error de Unidad Angular',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra de Física I · U.D.B. Física',
      role: 'UTN Facultad Regional Buenos Aires',
      text: 'En problemas de rodadura pura pueden resolver el frenado tanto en variables angulares ($\\omega_0, \\gamma, \\Delta\\theta$) como en variables lineales del CM ($v_0, a_{\\text{CM}} = \\gamma R, \\Delta x$). Verifiquen siempre que ambos caminos coincidan.',
    },
    qaDiscussion: [
      {
        id: 'qa-rig-07',
        author: 'Tomás R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la respuesta oficial dice $|\\gamma| = 5\\text{ s}^{-2}$ y $|x| = 100\\text{ m}$ si con la calculadora da $4{,}97$ y $100{,}53$?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'La guía redondea $|\\gamma| = 4{,}974\\text{ s}^{-2}$ a $5\\text{ s}^{-2}$ (1 cifra significativa) y al sustituir ese valor en $|x| = v_0^2/(2|\\gamma| R) = 400/4$ obtiene $100\\text{ m}$. En un parcial conviene dejar explícitos $4{,}97\\text{ s}^{-2}$ y $100{,}53\\text{ m}$ aclarando el redondeo.',
            votes: 28,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $|\\omega| = 50\\text{ s}^{-1}$ ; b) $|\\gamma| = 4{,}97\\text{ s}^{-2}$ ($\\approx 5\\text{ s}^{-2}$) ; c) $|x| = 100{,}53\\text{ m}$ ($\\approx 100\\text{ m}$)',
      katex: 'a)\\;|\\omega| = 50\\text{ s}^{-1} \\quad ; \\quad b)\\;|\\gamma| \\approx 4{,}97\\text{ s}^{-2} \\; (5\\text{ s}^{-2}) \\quad ; \\quad c)\\;|x| \\approx 100{,}53\\text{ m} \\; (100\\text{ m})',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 8: COMPATIBILIDAD DE VELOCIDADES EN 6 DISCOS Y CIR (R = 10 cm)
  // =========================================================================
  {
    id: 'cinematica-rigido-08',
    unitId: 'cinematica-rigido',
    number: 8,
    title: 'Problema 8: Compatibilidad de Velocidades en Discos y Posición del CIR',
    shortTitle: 'Compatibilidad de velocidades y CIR',
    shortSummary: 'Analizar seis configuraciones de velocidades en un disco de 10 cm para decidir compatibilidad rígida, ω y posición del CIR.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 8 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Condición de Rigidez', 'CIR', 'Traslación Pura', 'Rotación Pura', 'Rototraslación'],
    statement: `Para cada disco mostrado en la figura, decir si es o no posible el movimiento.
De ser posible, encontrar su velocidad angular y la posición del eje instantáneo de rotación respecto del centro de cada disco.
Considerar: $|\\text{v}_1| = 10\\text{ cm/s}$    $|\\text{v}_2| = 2\\text{ cm/s}$    $R = 10\\text{ cm}$`,
    initialData: [
      {
        label: 'Módulo de velocidad 1',
        symbol: '|v_1|',
        value: '10',
        unit: 'cm/s',
        colorKey: 'velocity',
        whyThisData: 'Velocidad tangencial asignada al borde superior (y al inferior o centro según el caso).',
        mentionInStatement: '|\\text{v}_1| = 10\\text{ cm/s}',
      },
      {
        label: 'Módulo de velocidad 2',
        symbol: '|v_2|',
        value: '2',
        unit: 'cm/s',
        colorKey: 'velocity',
        whyThisData: 'Segunda velocidad de borde utilizada en los casos d), e) y f).',
        mentionInStatement: '|\\text{v}_2| = 2\\text{ cm/s}',
      },
      {
        label: 'Radio del disco',
        symbol: 'R',
        value: '10',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fija la distancia desde el centro O hasta los puntos de la periferia.',
        mentionInStatement: 'R = 10\\text{ cm}',
      },
    ],
    simulation: {
      type: 'disk-velocities-compatibility',
      v1CmS: 10,
      v2CmS: 2,
      radiusCm: 10,
    },
    strategy: {
      phenomenon: 'Compatibilidad cinemática en cuerpo rígido plano (Resumen p. 26): las proyecciones de velocidad a lo largo de la recta que une dos puntos deben ser iguales ($\\vec{v}_A\\cdot\\hat{u}_{AB} = \\vec{v}_B\\cdot\\hat{u}_{AB}$); si cumple, el CIR surge de $\\vec{v} = \\vec{\\omega}\\times\\vec{r}$.',
      referenceSystem: 'Eje vertical o radial desde el centro de cada disco de radio $R = 10\\text{ cm}$, verificando rigidez antes de ubicar el CIR.',
      roadmap: 'Verificar invarianza de la distancia en cada caso (a–f) → Descartar casos imposibles → Calcular $\\omega$ y posición del CIR en los posibles.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Casos a), b) y c): Velocidades Horizontales de Igual Módulo',
        questionPrompt: 'Analizar compatibilidad, $|\\omega|$ y posición del CIR respecto del centro en los discos a), b) y c).',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso a): Borde Superior (+i) y Borde Inferior (+i) con v1',
            explanation:
              'Ambos puntos poseen el mismo vector velocidad $\\vec{v}_{\\text{sup}} = \\vec{v}_{\\text{inf}} = 10\\text{ cm/s}\\,\\check{i}$. La proyección sobre la recta vertical que los une es nula en ambos ($0 = 0$), por lo que es compatible y corresponde a una traslación pura:',
            formulaKatex: '\\vec{v}_{\\text{sup}} - \\vec{v}_{\\text{inf}} = \\vec{\\omega} \\times (2R\\,\\check{j}) = \\vec{0}',
            substitutionKatex: '10\\,\\check{i} - 10\\,\\check{i} = \\vec{0} \\implies \\vec{\\omega} = \\vec{0}',
            resultKatex: '\\text{Posible: Traslación pura } (|\\omega| = 0 \\; ; \\; \\text{CIR en el infinito})',
          },
          {
            stepNumber: 2,
            title: 'Caso b): Borde Superior (+i) y Borde Inferior (-i) con v1',
            explanation:
              'La velocidad del centro es el promedio $\\vec{v}_O = \\frac{10\\,\\check{i} + (-10\\,\\check{i})}{2} = \\vec{0}$. Por ser velocidades opuestas simétricas, el disco ejecuta una rotación pura horaria ($-\\check{k}$) alrededor de su centro:',
            formulaKatex: '\\vec{v}_{\\text{sup}} - \\vec{v}_{\\text{inf}} = (-\\omega\\,\\check{k}) \\times (2R\\,\\check{j}) = 2\\omega R\\,\\check{i}',
            substitutionKatex: '20\\text{ cm/s} = 2\\,\\omega\\,(10\\text{ cm}) \\implies |\\omega| = 1\\text{ s}^{-1}',
            resultKatex: '\\text{Posible: } \\vec{r}_{\\text{CIR}} = \\vec{0} \\; (\\text{rotación pura}) \\; ; \\; |\\omega| = 1\\text{ s}^{-1}',
          },
          {
            stepNumber: 3,
            title: 'Caso c): Borde Superior (+i) y Centro O (-i) con v1',
            explanation:
              'La distancia entre el borde superior y el centro es $R = 10\\text{ cm}$. Al tener sentidos opuestos sobre la misma vertical, la velocidad se anula exactamente en el punto medio entre ambos ($y = +R/2 = +5\\text{ cm}$):',
            formulaKatex: '\\vec{v}_{\\text{sup}} - \\vec{v}_O = (-\\omega\\,\\check{k}) \\times (R\\,\\check{j}) = \\omega R\\,\\check{i} \\quad ; \\quad \\vec{v}_O = (-\\omega\\,\\check{k}) \\times (-\\vec{r}_{\\text{CIR}})',
            substitutionKatex: '10 - (-10) = \\omega\\,(10) \\implies |\\omega| = 2\\text{ s}^{-1} \\quad ; \\quad -10\\,\\check{i} = (-2\\,\\check{k}) \\times (-y_{\\text{CIR}}\\,\\check{j}) \\implies y_{\\text{CIR}} = +5\\text{ cm}',
            resultKatex: '\\text{Posible: } \\vec{r}_{\\text{CIR}} = 5\\text{ cm}\\,\\check{j} \\quad ; \\quad |\\omega| = 2\\text{ s}^{-1}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Casos d), e) y f): Combinación de v1 = 10 cm/s y v2 = 2 cm/s',
        questionPrompt: 'Analizar compatibilidad, $|\\omega|$ y posición del CIR respecto del centro en los discos d), e) y f).',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso d): Borde Superior v1 (+i) y Borde Inferior v2 (+i)',
            explanation:
              'Ambos puntos se mueven hacia la derecha con distinta rapidez ($10\\text{ cm/s}$ y $2\\text{ cm/s}$), cumpliendo la condición de rigidez a lo largo de la vertical. El centro tiene $\\vec{v}_O = \\frac{10+2}{2}\\,\\check{i} = 6\\text{ cm/s}\\,\\check{i}$ y el CIR cae fuera del disco por debajo del centro:',
            formulaKatex: '|\\omega| = \\frac{v_1 - v_2}{2R} \\quad ; \\quad y_{\\text{CIR}} = -\\frac{v_O}{|\\omega|}',
            substitutionKatex: '|\\omega| = \\frac{10 - 2}{2 \\cdot 10} = 0{,}4\\text{ s}^{-1} \\quad ; \\quad y_{\\text{CIR}} = -\\frac{6}{0{,}4} = -15\\text{ cm}',
            resultKatex: '\\text{Posible: } \\vec{r}_{\\text{CIR}} = 15\\text{ cm}\\,(-\\check{j}) \\quad ; \\quad |\\omega| = 0{,}4\\text{ s}^{-1}',
            didacticNotes: [
              'Errata de impresión en la guía oficial: el inciso d) figura en la hoja de respuestas con la letra borrosa parecida a «a)». Corresponde inequívocamente al caso d).',
            ],
          },
          {
            stepNumber: 2,
            title: 'Caso e): Borde Superior v1 (+i) y Borde Derecho v2 (-j)',
            explanation:
              'Verificamos la condición de rigidez proyectando ambas velocidades sobre la cuerda que une $P_1(0, R)$ con $P_2(R, 0)$, cuyo vector dirección es $\\Delta\\vec{r} = R\\,\\check{i} - R\\,\\check{j}$ (ángulo $45^\\circ$):',
            formulaKatex: '\\vec{v}_1 \\cdot \\hat{u}_{12} \\stackrel{?}{=} \\vec{v}_2 \\cdot \\hat{u}_{12} \\quad \\text{con } \\hat{u}_{12} = \\frac{\\check{i} - \\check{j}}{\\sqrt{2}}',
            substitutionKatex: 'v_{1,\\parallel} = \\frac{10}{\\sqrt{2}} \\approx 7{,}07\\text{ cm/s} \\neq v_{2,\\parallel} = \\frac{2}{\\sqrt{2}} \\approx 1{,}41\\text{ cm/s}',
            resultKatex: '\\text{NO es posible: velocidades incompatibles con la condición de rigidez}',
            didacticNotes: [
              'Aunque las perpendiculares a $\\vec{v}_1$ y $\\vec{v}_2$ se cortan en el centro O, ambos puntos equidistan $R$ de O y deberían tener igual rapidez ($|v_1| = |v_2|$), lo cual es falso.',
            ],
          },
          {
            stepNumber: 3,
            title: 'Caso f): Borde Superior v1 (+i) y Borde Inferior v2 (-i)',
            explanation:
              'Tienen sentidos opuestos sobre la vertical: la velocidad del centro es $\\vec{v}_O = \\frac{10 - 2}{2}\\,\\check{i} = 4\\text{ cm/s}\\,\\check{i}$ y el giro horario tiene rapidez angular:',
            formulaKatex: '|\\omega| = \\frac{v_1 + v_2}{2R} \\quad ; \\quad y_{\\text{CIR}} = -\\frac{v_O}{|\\omega|}',
            substitutionKatex: '|\\omega| = \\frac{10 + 2}{20} = 0{,}6\\text{ s}^{-1} \\quad ; \\quad y_{\\text{CIR}} = -\\frac{4}{0{,}6} = -\\frac{20}{3}\\text{ cm} \\approx -6{,}67\\text{ cm}',
            resultKatex: '\\text{Posible: } \\vec{r}_{\\text{CIR}} = 6{,}67\\text{ cm}\\,(-\\check{j}) \\quad ; \\quad |\\omega| = 0{,}6\\text{ s}^{-1}',
            didacticNotes: [
              'Errata de la guía oficial: en la hoja de respuestas del inciso f) figura impreso «r = 6,66 cm/s (-j)». La unidad correcta es cm (es una posición, no velocidad) y el redondeo correcto de 20/3 es 6,67 cm.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición de Rigidez y Eje Instantáneo de Rotación (CIR)',
      formula: '(\\vec{v}_A - \\vec{v}_B)\\cdot(\\vec{r}_A - \\vec{r}_B) = 0 \\quad ; \\quad \\vec{v}_P = \\vec{\\omega} \\times \\vec{r}_{P/\\text{CIR}}',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Págs. 24–28 (Condición de Rigidez, Rototraslación y CIR)',
    },
    examTraps: [
      {
        title: 'Aceptar el caso e) solo porque las perpendiculares se cruzan en el centro',
        explanation:
          'Si el CIR estuviera en el centro O, todos los puntos a distancia R deberían tener igual rapidez. Como 10 cm/s ≠ 2 cm/s, el disco se deformaría y el movimiento es físicamente imposible.',
        mistakeType: 'Fallo al Verificar la Condición de Rigidez',
      },
      {
        title: 'Confundir la distancia desde el borde con la posición respecto del centro',
        explanation:
          'El enunciado pide la posición del CIR respecto del centro O: en d) queda a 5 cm debajo del borde inferior, es decir a 15 cm (-j) del centro; en f) queda a 6,67 cm (-j) del centro.',
        mistakeType: 'Error de Origen de Coordenadas',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra de Física I · U.D.B. Física',
      role: 'UTN Facultad Regional Buenos Aires',
      text: 'Para dos puntos cualesquiera de un cuerpo rígido, verifiquen primero que la proyección de sus velocidades sobre la recta que los une sea idéntica. Recién cuando esa condición se cumple tiene sentido buscar ω y el CIR.',
    },
    qaDiscussion: [
      {
        id: 'qa-rig-08',
        author: 'Camila S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo puede el CIR en el caso d) estar a 15 cm del centro si el disco solo mide 10 cm de radio?',
        votes: 24,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'El CIR es un punto del espacio solidario al plano del movimiento, no necesariamente perteneciente al material del disco. En el caso d) el perfil lineal de velocidades se anula 5 cm por debajo del borde inferior.',
            votes: 31,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Traslación pura ; b) $r = 0$, $|\\omega| = 1\\text{ s}^{-1}$ ; c) $\\vec{r} = 5\\text{ cm}\\,\\check{j}$, $|\\omega| = 2\\text{ s}^{-1}$ ; d) $\\vec{r} = 15\\text{ cm}\\,(-\\check{j})$, $|\\omega| = 0{,}4\\text{ s}^{-1}$ ; e) Incompatibles ; f) $\\vec{r} = 6{,}67\\text{ cm}\\,(-\\check{j})$, $|\\omega| = 0{,}6\\text{ s}^{-1}$',
      katex: 'a)\\;\\text{Traslación} \\quad b)\\;r=0,\\;|\\omega|=1\\text{ s}^{-1} \\quad c)\\;\\vec{r}=5\\text{ cm}\\,\\check{j},\\;|\\omega|=2\\text{ s}^{-1} \\quad d)\\;\\vec{r}=15\\text{ cm}(-\\check{j}),\\;|\\omega|=0{,}4\\text{ s}^{-1} \\quad e)\\;\\text{Incomp.} \\quad f)\\;\\vec{r}=6{,}67\\text{ cm}(-\\check{j}),\\;|\\omega|=0{,}6\\text{ s}^{-1}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 9: CILINDRO ESCALONADO (RANURA a=2 cm, EXTERIOR b=6 cm) A 30 RPM
  // =========================================================================
  {
    id: 'cinematica-rigido-09',
    unitId: 'cinematica-rigido',
    number: 9,
    title: 'Problema 9: Cilindro con Ranura Rodando sin Resbalar sobre Varilla',
    shortTitle: 'Cilindro escalonado rodando en varilla',
    shortSummary: 'Un cilindro de radio 6 cm con ranura de 2 cm rueda sin resbalar a 30 rpm horario sobre una varilla; hallar vA, vB y vC.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 9 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['Rodadura sin Resbalar', 'CIR', 'Cilindro Escalonado', 'Velocidad Vectorial'],
    statement: `Un cilindro de radio $b$ posee una ranura delgada de radio $a$. Rueda sin resbalar sobre una varilla rígida con una frecuencia de $30\\text{ r.p.m.}$ en el sentido horario. Determinar las velocidades de los puntos A, B y C respecto de un sistema de referencia fijo en la Tierra.
$a = 2\\text{ cm}$
$b = 6\\text{ cm}$`,
    initialData: [
      {
        label: 'Radio de la ranura interna',
        symbol: 'a',
        value: '2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Es el radio que apoya y rueda sin resbalar sobre la varilla fija, fijando el CIR a distancia a bajo el centro.',
        mentionInStatement: 'a = 2\\text{ cm}',
      },
      {
        label: 'Radio del cilindro exterior',
        symbol: 'b',
        value: '6',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Determina la altura de los puntos B (+b) y C (-b) respecto del centro.',
        mentionInStatement: 'b = 6\\text{ cm}',
      },
      {
        label: 'Frecuencia de rotación horaria',
        symbol: 'f',
        value: '30',
        unit: 'r.p.m.',
        colorKey: 'time',
        whyThisData: 'Equivale a 0,5 s⁻¹ y permite hallar |ω| = 2πf = π s⁻¹ ≈ 3,14 s⁻¹.',
        mentionInStatement: '30\\text{ r.p.m.}',
      },
    ],
    simulation: {
      type: 'grooved-cylinder-rolling',
      innerRadiusCm: 2,
      outerRadiusCm: 6,
      freqRpm: 30,
    },
    strategy: {
      phenomenon: 'Rodadura pura de cilindro ranurado sobre varilla fija al suelo (Resumen p. 26): el contacto en $C$ sobre la ranura de radio $a$ es el CIR ($\\vec{v}_C = \\vec{0}$), por lo que $\\vec{v}_P = \\vec{\\omega}\\times\\vec{r}_{P/\\text{CIR}}$.',
      referenceSystem: 'Ejes cartesianos $(\\check{i}, \\check{j})$ con $+x$ horizontal a la derecha, $+y$ hacia arriba y rotación horaria $\\vec{\\omega} = -\\omega\\check{k}$ ($\\pi \\approx 3{,}14$).',
      roadmap: 'Calcular $\\vec{\\omega}$ desde $30\\text{ r.p.m.}$ → Hallar $\\vec{v}_O$, $\\vec{v}_B$ y $\\vec{v}_A$ mediante $\\vec{\\omega}\\times\\vec{r}_{P/C}$ → Repetir para rotación antihoraria.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad Angular, Ubicación del CIR y Velocidad del Punto B',
        questionPrompt: 'Determinar la velocidad del punto B respecto de un sistema fijo en la Tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Velocidad Angular y Posición del CIR',
            explanation:
              'Convertimos la frecuencia $f = 30\\text{ r.p.m.} = 0{,}5\\text{ s}^{-1}$ y adoptamos $\\pi \\approx 3{,}14$ (convención numérica de la guía). Al rodar la ranura de radio $a$ sin resbalar sobre la varilla fija, el punto de contacto en $(0, -a)$ es el CIR:',
            formulaKatex: '\\vec{\\omega} = -2\\pi f\\,\\check{k} \\quad ; \\quad \\vec{r}_{\\text{CIR}/O} = -a\\,\\check{j}',
            substitutionKatex: '\\vec{\\omega} = -2 \\cdot 3{,}14 \\cdot 0{,}5\\,\\check{k} = -3{,}14\\text{ s}^{-1}\\,\\check{k}',
            resultKatex: '\\vec{\\omega} = -3{,}14\\,\\check{k}\\text{ s}^{-1} \\quad ; \\quad \\text{CIR en } (0, -2\\text{ cm})',
          },
          {
            stepNumber: 2,
            title: 'Velocidad del Punto Superior B',
            explanation:
              'El punto $B$ se halla en el borde superior del cilindro a una distancia vertical $b + a = 6 + 2 = 8\\text{ cm}$ por encima del CIR:',
            formulaKatex: '\\vec{v}_B = \\vec{\\omega} \\times \\vec{r}_{B/\\text{CIR}} = (-\\omega\\,\\check{k}) \\times (b+a)\\,\\check{j}',
            substitutionKatex: '\\vec{v}_B = 3{,}14\\text{ s}^{-1} \\cdot (6 + 2)\\text{ cm}\\,\\check{i} = 3{,}14 \\cdot 8\\text{ cm/s}\\,\\check{i}',
            resultKatex: '\\vec{v}_B = 25{,}12\\text{ cm/s}\\,\\check{i}',
            didacticNotes: [
              'La guía aproxima $\\pi \\approx 3{,}14$, obteniendo exactamente $8 \\cdot 3{,}14 = 25{,}12\\text{ cm/s}$ (con $\\pi$ completo sería $25{,}13\\text{ cm/s}$).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad del Punto A (Borde Derecho de la Ranura)',
        questionPrompt: 'Determinar la velocidad del punto A respecto de un sistema fijo en la Tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Vector Posición desde el CIR y Producto Vectorial',
            explanation:
              'El punto $A$ se encuentra en $(+a, 0)$ respecto del centro $O$, por lo que su posición relativa al CIR es $\\vec{r}_{A/\\text{CIR}} = a\\,\\check{i} + a\\,\\check{j} = 2\\,\\check{i} + 2\\,\\check{j}\\text{ cm}$:',
            formulaKatex: '\\vec{v}_A = \\vec{\\omega} \\times \\vec{r}_{A/\\text{CIR}} = (-\\omega\\,\\check{k}) \\times (a\\,\\check{i} + a\\,\\check{j}) = \\omega a\\,\\check{i} - \\omega a\\,\\check{j}',
            substitutionKatex: '\\vec{v}_A = 6{,}28\\,\\check{i} - 6{,}28\\,\\check{j}\\text{ cm/s} \\implies |\\vec{v}_A| = \\sqrt{6{,}28^2 + (-6{,}28)^2} = 6{,}28\\sqrt{2}\\text{ cm/s}',
            resultKatex: '|\\vec{v}_A| = 8{,}88\\text{ cm/s} \\quad ; \\quad \\alpha = -45^\\circ',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Velocidad del Punto Inferior C',
        questionPrompt: 'Determinar la velocidad del punto C respecto de un sistema fijo en la Tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Punto Situado por Debajo del CIR',
            explanation:
              'El punto $C$ está en $(0, -b) = (0, -6\\text{ cm})$, es decir, $b - a = 4\\text{ cm}$ por debajo del CIR ($\\vec{r}_{C/\\text{CIR}} = -(b - a)\\,\\check{j}$):',
            formulaKatex: '\\vec{v}_C = \\vec{\\omega} \\times \\vec{r}_{C/\\text{CIR}} = (-\\omega\\,\\check{k}) \\times \\bigl(-(b - a)\\,\\check{j}\\bigr) = -\\omega(b - a)\\,\\check{i}',
            substitutionKatex: '\\vec{v}_C = -3{,}14\\text{ s}^{-1} \\cdot (6 - 2)\\text{ cm}\\,\\check{i} = -3{,}14 \\cdot 4\\text{ cm/s}\\,\\check{i}',
            resultKatex: '\\vec{v}_C = -12{,}56\\text{ cm/s}\\,\\check{i}',
            didacticNotes: [
              'Al encontrarse por debajo del punto de apoyo sobre la varilla (CIR), el punto C retrocede instantáneamente hacia la izquierda ($-\\check{i}$) mientras el centro avanza hacia la derecha.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Campo de Velocidades desde el CIR en Rodadura sobre Ranura',
      formula: '\\vec{v}_P = \\vec{\\omega} \\times \\vec{r}_{P/\\text{CIR}} \\quad ; \\quad \\vec{v}_O = \\vec{\\omega} \\times (+a\\,\\check{j}) = \\omega a\\,\\check{i}',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Págs. 26–28 (Rototraslación y CIR)',
    },
    examTraps: [
      {
        title: 'Colocar el CIR en el punto C (borde inferior del cilindro grande)',
        explanation:
          'El enunciado aclara que rueda sin resbalar sobre la varilla con la ranura de radio a = 2 cm, no sobre el piso en C. El CIR está en y = -a, por lo que C sí tiene velocidad (-12,56 cm/s i).',
        mistakeType: 'Ubicación Errónea del Punto de Contacto',
      },
      {
        title: 'Olvidar el signo negativo de vC al quedar debajo del CIR',
        explanation:
          'Todo punto situado por debajo del CIR en un giro horario hacia la derecha se mueve hacia -x. Usar la misma dirección que B invierte el signo de vC.',
        mistakeType: 'Error de Signo en el Producto Vectorial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra de Física I · U.D.B. Física',
      role: 'UTN Facultad Regional Buenos Aires',
      text: 'En cilindros escalonados o carreteles, identifiquen primero qué circunferencia hace contacto sin deslizar con el apoyo fijo: ese único punto tiene velocidad cero y define toda la distribución de velocidades.',
    },
    qaDiscussion: [
      {
        id: 'qa-rig-09',
        author: 'Lucas P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Cómo es posible que el punto C se mueva hacia la izquierda si todo el cilindro avanza hacia la derecha?',
        votes: 27,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque la velocidad tangencial de rotación en C ($\\omega b = 18{,}84\\text{ cm/s}$ hacia la izquierda) supera a la velocidad de traslación del centro ($\\omega a = 6{,}28\\text{ cm/s}$ hacia la derecha). Su suma neta da $-12{,}56\\text{ cm/s}\\,\\check{i}$.',
            votes: 36,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\vec{v}_B = 25{,}12\\text{ cm/s}\\,\\check{i}$ ; b) $|\\vec{v}_A| = 8{,}88\\text{ cm/s}$ ($\\alpha = -45^\\circ$) ; c) $\\vec{v}_C = -12{,}56\\text{ cm/s}\\,\\check{i}$',
      katex: 'a)\\;\\vec{v}_B = 25{,}12\\text{ cm/s}\\,\\check{i} \\quad ; \\quad b)\\;|\\vec{v}_A| = 8{,}88\\text{ cm/s} \\; (\\alpha = -45^\\circ) \\quad ; \\quad c)\\;\\vec{v}_C = -12{,}56\\text{ cm/s}\\,\\check{i}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 10: LÁMINA RECTANGULAR EN EL PLANO XY (3x4 cm, vA=10 cm/s)
  // =========================================================================
  {
    id: 'cinematica-rigido-10',
    unitId: 'cinematica-rigido',
    number: 10,
    title: 'Problema 10: Movimiento Plano de una Lámina Delgada Rectangular',
    shortTitle: 'Movimiento plano de lámina rectangular',
    shortSummary: 'Una lámina rectangular de 3 por 4 cm gira a 30 rpm antihorario con vA de 10 cm/s; determinar vB y la posición del CIR.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 10 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Rototraslación Plana', 'Ecuación Fundamental', 'CIR', 'Producto Vectorial'],
    statement: `Los puntos A y B están sobre una lámina delgada que se mueve en el plano $xy$, Se sabe que el punto A tiene una velocidad de módulo $10\\text{ cm/s}$.
a) Determinar la velocidad del punto B respecto de un sistema de referencia fijo en la Tierra.
b) Hallar la posición del eje instantáneo de rotación.
$\\alpha = 37^\\circ$
$\\beta = 53^\\circ$
$a = 3\\text{ cm}$
$b = 4\\text{ cm}$
$f = 30\\text{ r.p.m.}$`,
    initialData: [
      {
        label: 'Módulo de velocidad del punto A',
        symbol: '|v_A|',
        value: '10',
        unit: 'cm/s',
        colorKey: 'velocity',
        whyThisData: 'Con el ángulo β = 53° debajo del eje +x define completamente el vector vA.',
        mentionInStatement: '10\\text{ cm/s}',
      },
      {
        label: 'Dimensiones de la lámina',
        symbol: 'a, b',
        value: '3\\text{ y }4',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'Fijan el vector relativo $\\vec{r}_{B/A} = 4\\,\\check{i} + 3\\,\\check{j}\\text{ cm}$ (diagonal $AB = 5\\text{ cm}$, $\\alpha = 37^\\circ$).',
        mentionInStatement: 'a = 3\\text{ cm}',
      },
      {
        label: 'Frecuencia angular antihoraria',
        symbol: 'f',
        value: '30',
        unit: 'r.p.m.',
        colorKey: 'optics',
        whyThisData: 'La figura indica ω saliente (⊙), por lo que ω = +2πf k = +3,14 k s⁻¹.',
        mentionInStatement: '30\\text{ r.p.m.}',
      },
    ],
    simulation: {
      type: 'rectangular-lamina-motion',
      sideACm: 3,
      sideBCm: 4,
      alphaDeg: 37,
      betaDeg: 53,
      vACmS: 10,
      freqRpm: 30,
    },
    strategy: {
      phenomenon: 'Movimiento plano general de lámina rígida (Resumen p. 26): superponemos traslación de $A$ y rotación alrededor de $A$ mediante $\\vec{V}_B = \\vec{V}_A + \\vec{\\omega}\\times\\vec{R}_{B/A}$, y ubicamos el CIR imponiendo $\\vec{V}_{\\text{CIR}} = \\vec{0}$.',
      referenceSystem: 'Ejes $(\\check{i}, \\check{j})$ en el plano $xy$ con $A$ como punto base, $\\vec{\\omega} = +3{,}14\\check{k}\\text{ s}^{-1}$ saliente y terna $3$–$4$–$5$ ($37^\\circ, 53^\\circ$).',
      roadmap: 'Descomponer $\\vec{V}_A$, $\\vec{R}_{B/A}$ y $\\vec{\\omega}$ → Calcular $\\vec{V}_B$ → Imponer $\\vec{V}_{\\text{CIR}} = \\vec{0}$ para ubicar el CIR sobre $AB$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad del Punto B mediante Superposición de Rototraslación',
        questionPrompt: 'Determinar la velocidad del punto B respecto de un sistema de referencia fijo en la Tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Expresión Vectorial de vA, rB/A y ω',
            explanation:
              'Descomponemos $\\vec{v}_A$ (inclinada $\\beta = 53^\\circ$ bajo el eje $+x$) y $\\vec{r}_{B/A}$ desde la esquina inferior izquierda $A$ hasta la superior derecha $B$, usando $\\pi \\approx 3{,}14$:',
            formulaKatex: '\\vec{v}_A = |\\vec{v}_A|(\\cos 53^\\circ\\,\\check{i} - \\sin 53^\\circ\\,\\check{j}) \\quad ; \\quad \\vec{r}_{B/A} = b\\,\\check{i} + a\\,\\check{j} \\quad ; \\quad \\vec{\\omega} = +2\\pi f\\,\\check{k}',
            substitutionKatex: '\\vec{v}_A = 10(0{,}6\\,\\check{i} - 0{,}8\\,\\check{j}) = 6\\,\\check{i} - 8\\,\\check{j}\\text{ cm/s} \\quad ; \\quad \\vec{r}_{B/A} = 4\\,\\check{i} + 3\\,\\check{j}\\text{ cm} \\quad ; \\quad \\vec{\\omega} = +3{,}14\\,\\check{k}\\text{ s}^{-1}',
            resultKatex: '\\vec{v}_A = (6\\,\\check{i} - 8\\,\\check{j})\\text{ cm/s} \\quad ; \\quad \\vec{\\omega} = +3{,}14\\,\\check{k}\\text{ s}^{-1}',
          },
          {
            stepNumber: 2,
            title: 'Aplicación de la Ecuación Cinemática Fundamental del Rígido',
            explanation:
              'Calculamos $\\vec{v}_B = \\vec{v}_A + \\vec{\\omega} \\times \\vec{r}_{B/A}$, recordando que $\\check{k} \\times \\check{i} = +\\check{j}$ y $\\check{k} \\times \\check{j} = -\\check{i}$:',
            formulaKatex: '\\vec{v}_B = \\vec{v}_A + \\vec{\\omega} \\times \\vec{r}_{B/A}',
            substitutionKatex: '\\vec{v}_B = (6\\,\\check{i} - 8\\,\\check{j}) + (3{,}14\\,\\check{k}) \\times (4\\,\\check{i} + 3\\,\\check{j}) = (6 - 9{,}42)\\,\\check{i} + (-8 + 12{,}56)\\,\\check{j}',
            resultKatex: '\\vec{v}_B = -3{,}42\\text{ cm/s}\\,\\check{i} + 4{,}56\\text{ cm/s}\\,\\check{j}',
            didacticNotes: [
              'Con el valor $\\pi \\approx 3{,}14$ adoptado por la cátedra, resulta exactamente $-9{,}42$ y $+12{,}56$ para el término rotacional, dando $-3{,}42\\,\\check{i} + 4{,}56\\,\\check{j}\\text{ cm/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Posición del Eje Instantáneo de Rotación (CIR)',
        questionPrompt: 'Hallar la posición del eje instantáneo de rotación.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición del CIR (V_CIR = 0) y Perpendicularidad con AB',
            explanation:
              'Observamos que $\\alpha + \\beta = 37^\\circ + 53^\\circ = 90^\\circ$, lo que significa que $\\vec{V}_A$ es perpendicular a la diagonal $AB$ ($\\vec{V}_A \\cdot \\vec{R}_{B/A} = 6\\cdot 4 - 8\\cdot 3 = 0$). Imponiendo $\\vec{V}_{\\text{CIR}} = \\vec{V}_A + \\vec{\\omega} \\times \\vec{R}_{\\text{CIR}/A} = \\vec{0}$, el vector $\\vec{R}_{\\text{CIR}/A}$ resulta perpendicular a $\\vec{V}_A$ sobre el segmento $AB$:',
            formulaKatex: '\\vec{V}_{\\text{CIR}} = \\vec{V}_A + \\vec{\\omega} \\times \\vec{R}_{\\text{CIR}/A} = \\vec{0} \\implies d_A = \\frac{|\\vec{V}_A|}{|\\vec{\\omega}|}',
            substitutionKatex: 'd_A = \\frac{10\\text{ cm/s}}{3{,}14\\text{ s}^{-1}} \\approx 3{,}18\\text{ cm}',
            resultKatex: '\\text{Sobre el segmento } AB \\text{ a } 3{,}18\\text{ cm de } A',
            didacticNotes: [
              'Verificación: la distancia restante hasta B es $d_B = 5 - 3{,}18 = 1{,}82\\text{ cm}$, y $|\\vec{V}_B| = \\omega\\,d_B = 3{,}14 \\cdot 1{,}82 \\approx 5{,}70\\text{ cm/s} = \\sqrt{(-3{,}42)^2 + 4{,}56^2}$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuación Vectorial de Rototraslación y Ubicación del CIR',
      formula: '\\vec{V}_B = \\vec{V}_A + \\vec{\\omega} \\times \\vec{R}_{B/A} \\quad ; \\quad \\vec{V}_{\\text{CIR}} = \\vec{V}_A + \\vec{\\omega} \\times \\vec{R}_{\\text{CIR}/A} = \\vec{0}',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Pág. 26 (Ecuación fundamental y Eje Instantáneo de Rotación)',
    },
    examTraps: [
      {
        title: 'Tomar el signo de ω como negativo por costumbre',
        explanation:
          'El diagrama marca explícitamente ω saliente (⊙), que por regla de la mano derecha es antihorario (+k). Poner -k invierte todo el término ω × rB/A.',
        mistakeType: 'Error de Signo en el Vector Velocidad Angular',
      },
      {
        title: 'Confundir β = 53° con el ángulo respecto del eje y',
        explanation:
          'En la figura β = 53° está medido desde la horizontal inferior (+x) hacia abajo, por lo que vx = +vA cos 53° = +6 cm/s y vy = -vA sen 53° = -8 cm/s.',
        mistakeType: 'Error de Proyección Trigonométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra de Física I · U.D.B. Física',
      role: 'UTN Facultad Regional Buenos Aires',
      text: 'Cuando dos velocidades conocidas son perpendiculares al segmento que las une y de sentidos opuestos, el CIR siempre cae dentro del segmento y divide su longitud en razón directa a los módulos de velocidad.',
    },
    qaDiscussion: [
      {
        id: 'qa-rig-10',
        author: 'Valentina M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 días',
        question: '¿Cómo sé en qué dirección queda el CIR respecto de A sin hacer productos vectoriales dobles?',
        votes: 21,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Girá el vector $\\vec{v}_A$ $90^\\circ$ en el mismo sentido de $\\vec{\\omega}$ (antihorario): como $\\vec{v}_A$ apunta a $-53^\\circ$, al rotar $+90^\\circ$ apunta a $+37^\\circ$, que es exactamente la dirección de la diagonal desde A hacia B.',
            votes: 29,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\vec{v}_B = -3{,}42\\text{ cm/s}\\,\\check{i} + 4{,}56\\text{ cm/s}\\,\\check{j}$ ; b) Sobre el segmento $AB$ a $3{,}18\\text{ cm}$ de $A$',
      katex: 'a)\\;\\vec{v}_B = -3{,}42\\text{ cm/s}\\,\\check{i} + 4{,}56\\text{ cm/s}\\,\\check{j} \\quad ; \\quad b)\\;\\text{Sobre } AB \\text{ a } 3{,}18\\text{ cm de } A',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 11: RUEDA CON DESLIZAMIENTO (vC=1 m/s, ω=5 s^-1 HORARIO)
  // =========================================================================
  {
    id: 'cinematica-rigido-11',
    unitId: 'cinematica-rigido',
    number: 11,
    title: 'Problema 11: Rueda con Deslizamiento y Velocidades de Puntos P y Q',
    shortTitle: 'Rueda con deslizamiento y cálculo CIR',
    shortSummary: 'Una rueda de 30 cm avanza a 1 m/s y rota a 5 s⁻¹ horario deslizando; calcular las velocidades de los puntos P y Q y el CIR.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 11 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Típico de Parcial',
    tags: ['Rodadura con Deslizamiento', 'Rototraslación', 'CIR', 'Producto Vectorial'],
    statement: `Una rueda se mueve de tal modo que su centro tiene una velocidad de $1\\text{ m/s}$ hacia la derecha. Sabiendo que su velocidad angular es de $5\\text{ s}^{-1}$, determinar las velocidades de los puntos $P$ y $Q$ respecto de un sistema de referencia fijo en la Tierra.
$\\alpha = 30^\\circ$
$d = 20\\text{ cm}$
$R = 30\\text{ cm}$`,
    initialData: [
      {
        label: 'Velocidad del centro C de la rueda',
        symbol: 'v_C',
        value: '1',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Equivale a 100 cm/s hacia la derecha (+i).',
        mentionInStatement: '1\\text{ m/s}',
      },
      {
        label: 'Módulo de velocidad angular horaria',
        symbol: '|\\omega|',
        value: '5',
        unit: 's⁻¹',
        colorKey: 'optics',
        whyThisData: 'La figura indica ω entrante (⊗), es decir ω = -5 k s⁻¹.',
        mentionInStatement: '5\\text{ s}^{-1}',
      },
      {
        label: 'Posición polar de P y radio R',
        symbol: 'd, R',
        value: '20\\text{ y }30',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'P dista d = 20 cm del centro con α = 30° arriba del semieje -x; Q está en el fondo a distancia R = 30 cm.',
        mentionInStatement: 'd = 20\\text{ cm}',
      },
    ],
    simulation: {
      type: 'wheel-slipping-kinematics',
      vCenterMs: 1,
      omegaRadS: 5,
      radiusCm: 30,
      pointPDistCm: 20,
      alphaDeg: 30,
    },
    strategy: {
      phenomenon: 'Rueda con deslizamiento ($v_C \\neq \\omega R$, Resumen p. 26): el punto de apoyo no tiene velocidad nula ($v_Q \\neq 0$), por lo que aplicamos directamente la ecuación fundamental $\\vec{v}_X = \\vec{v}_C + \\vec{\\omega}\\times\\vec{r}_{X/C}$.',
      referenceSystem: 'Ejes $(\\check{i}, \\check{j})$ con centro $C$ avanzando en $+\\check{i}$ ($100\\text{ cm/s}$) y giro horario $\\vec{\\omega} = -5\\check{k}\\text{ s}^{-1}$.',
      roadmap: 'Expresar $\\vec{r}_{P/C}$ y $\\vec{r}_{Q/C}$ → Calcular $\\vec{v}_P$ y su módulo/ángulo → Hallar $\\vec{v}_Q$ y ubicar el CIR fuera de la rueda.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Velocidad del Punto P (Interior a Distancia d = 20 cm)',
        questionPrompt: 'Determinar la velocidad del punto P respecto de un sistema de referencia fijo en la Tierra.',
        steps: [
          {
            stepNumber: 1,
            title: 'Vector Posición de P Respecto al Centro C y Vector ω',
            explanation:
              'Trabajamos en centímetros y segundos ($v_C = 100\\text{ cm/s}\\,\\check{i}$, $\\vec{\\omega} = -5\\text{ s}^{-1}\\,\\check{k}$ por ser horario $\\otimes$). En la figura, $P$ está en el segundo cuadrante a $\\alpha = 30^\\circ$ por encima del semieje $-x$:',
            formulaKatex: '\\vec{r}_{P/C} = -d\\cos 30^\\circ\\,\\check{i} + d\\sin 30^\\circ\\,\\check{j}',
            substitutionKatex: '\\vec{r}_{P/C} = -20\\cdot\\frac{\\sqrt{3}}{2}\\,\\check{i} + 20\\cdot 0{,}5\\,\\check{j} = -10\\sqrt{3}\\,\\check{i} + 10\\,\\check{j}\\text{ cm} \\approx -17{,}32\\,\\check{i} + 10\\,\\check{j}\\text{ cm}',
            resultKatex: '\\vec{r}_{P/C} = (-17{,}32\\,\\check{i} + 10\\,\\check{j})\\text{ cm}',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de vP por Rototraslación',
            explanation:
              'Sumamos la velocidad de traslación del centro $\\vec{v}_C$ y la rotación respecto de C:',
            formulaKatex: '\\vec{v}_P = \\vec{v}_C + \\vec{\\omega} \\times \\vec{r}_{P/C}',
            substitutionKatex: '\\vec{v}_P = 100\\,\\check{i} + (-5\\,\\check{k}) \\times (-10\\sqrt{3}\\,\\check{i} + 10\\,\\check{j}) = (100 + 50)\\,\\check{i} + 50\\sqrt{3}\\,\\check{j} = 150\\,\\check{i} + 86{,}60\\,\\check{j}\\text{ cm/s}',
            resultKatex: '|\\vec{v}_P| = 100\\sqrt{3}\\text{ cm/s} \\approx 173{,}21\\text{ cm/s} \\; (\\text{guía: } 173{,}15\\text{ cm/s}) \\; ; \\; \\theta_P = 30^\\circ',
            didacticNotes: [
              'Nota de redondeo oficial: el cálculo exacto es $100\\sqrt{3} \\approx 173{,}21\\text{ cm/s}$; la guía imprime $173{,}15\\text{ cm/s}$ por redondeos intermedios. Además, la clave reutiliza la letra $\\alpha = 30^\\circ$ para indicar el ángulo de $\\vec{v}_P$ sobre el semieje $+x$ ($\\arctan(50\\sqrt{3}/150) = 30^\\circ$).',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad del Punto Q (Contacto con el Piso) y Ubicación del CIR',
        questionPrompt: 'Determinar la velocidad del punto Q respecto de un sistema de referencia fijo en la Tierra y verificar con el CIR.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de vQ y Comprobación de Deslizamiento',
            explanation:
              'El punto $Q$ está en el extremo inferior ($\\vec{r}_{Q/C} = -R\\,\\check{j} = -30\\text{ cm}\\,\\check{j}$). Aplicando la ecuación de rototraslación:',
            formulaKatex: '\\vec{v}_Q = \\vec{v}_C + \\vec{\\omega} \\times \\vec{r}_{Q/C}',
            substitutionKatex: '\\vec{v}_Q = 100\\,\\check{i} + (-5\\,\\check{k}) \\times (-30\\,\\check{j}) = 100\\,\\check{i} - 150\\,\\check{i}',
            resultKatex: '\\vec{v}_Q = -50\\text{ cm/s}\\,\\check{i} = -0{,}5\\text{ m/s}\\,\\check{i}',
            didacticNotes: [
              'Como $\\vec{v}_Q \\neq \\vec{0}$ ($\\omega R = 150\\text{ cm/s} > v_C = 100\\text{ cm/s}$), la rueda patina hacia la izquierda en su base y el CIR NO está en Q, sino por encima del piso a $y_{\\text{CIR}} = -v_C/\\omega = -20\\text{ cm}$ respecto del centro C (10 cm arriba de Q).',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Rototraslación General (Con o Sin Deslizamiento)',
      formula: '\\vec{v}_P = \\vec{v}_C + \\vec{\\omega} \\times \\vec{r}_{P/C} \\quad ; \\quad y_{\\text{CIR}/C} = -\\frac{v_C}{\\omega}',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Págs. 26–28 (Rototraslación y Posición del CIR respecto del CM)',
    },
    examTraps: [
      {
        title: 'Asumir automáticamente vQ = 0 por estar apoyada en el suelo',
        explanation:
          'El enunciado da vC = 1 m/s y ω = 5 s⁻¹ de forma independiente sin decir "rueda sin resbalar". Como vC ≠ ωR (100 ≠ 150 cm/s), hay deslizamiento y Q se mueve a -50 cm/s i.',
        mistakeType: 'Falsa Hipótesis de Rodadura Pura',
      },
      {
        title: 'Mezclar metros (vC = 1 m/s) con centímetros (R = 30 cm, d = 20 cm)',
        explanation:
          'Unificar todas las longitudes en cm (o en m) antes de sumar vC y ω×r evita errores de factor 100.',
        mistakeType: 'Inconsistencia de Unidades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra de Física I · U.D.B. Física',
      role: 'UTN Facultad Regional Buenos Aires',
      text: 'Nunca asuman rodadura sin resbalar si el enunciado ya les entrega tanto vCM como ω. Calculen vQ primero para verificar si vale cero o si el cuerpo desliza.',
    },
    qaDiscussion: [
      {
        id: 'qa-rig-11',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: 'Si quisiera hallar vP usando el CIR en lugar del centro C, ¿da el mismo resultado?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Sí, idéntico: el CIR está en $(0, -20\\text{ cm})$ respecto de C. Entonces $\\vec{r}_{P/\\text{CIR}} = (-10\\sqrt{3}\\,\\check{i} + 30\\,\\check{j})\\text{ cm}$, cuya distancia es $\\sqrt{300+900} = 20\\sqrt{3}\\text{ cm}$, y $|\\vec{v}_P| = 5 \\cdot 20\\sqrt{3} = 100\\sqrt{3}\\text{ cm/s}$.',
            votes: 25,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$|\\vec{v}_P| = 173{,}21\\text{ cm/s}$ (guía: $173{,}15\\text{ cm/s}$, $\\alpha = 30^\\circ$) ; $\\vec{v}_Q = -50\\text{ cm/s}\\,\\check{i}$',
      katex: '|\\vec{v}_P| = 100\\sqrt{3}\\text{ cm/s} \\approx 173{,}21\\text{ cm/s} \\; (\\alpha = 30^\\circ) \\quad ; \\quad \\vec{v}_Q = -50\\text{ cm/s}\\,\\check{i}',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 12: ESCALERA DE 5 m DESLIZÁNDOSE CONTRA PARED LISA
  // =========================================================================
  {
    id: 'cinematica-rigido-12',
    unitId: 'cinematica-rigido',
    number: 12,
    title: 'Problema 12: Escalera Deslizándose sobre Pared Vertical y Piso',
    shortTitle: 'Escalera deslizándose sobre pared lisa',
    shortSummary: 'Una escalera de 5 m desliza contra una pared lisa bajando su extremo superior a 3 m/s a 3 m de altura; hallar vB y vC.',
    sourcePdf: 'Cuerpo Rígido - Guía.pdf',
    officialExerciseRef: 'Problema 12 (Guía de Cinemática del Cuerpo Rígido - U.D.B. Física UTN FRBA)',
    difficulty: 'Intermedio',
    tags: ['CIR', 'Escalera Deslizante', 'Condición de Rigidez', 'Punto Medio'],
    statement: `Una escalera homogénea de $5\\text{ m}$ de longitud se encuentra apoyada sobre una pared lisa. Si el punto A en el instante que se encuentra a $3\\text{ m}$ de altura desciende a $3\\text{ m/s}$, hallar en dicho instante:
a) La velocidad del extremo B.
b) La velocidad del punto medio de la escalera (C).`,
    initialData: [
      {
        label: 'Longitud de la escalera',
        symbol: 'L',
        value: '5',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Mantiene constante la distancia entre A y B (triángulo rectángulo 3-4-5 m).',
        mentionInStatement: '5\\text{ m}',
      },
      {
        label: 'Altura instantánea del extremo A',
        symbol: 'y_A',
        value: '3',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Permite hallar la posición horizontal del extremo B: xB = √(5² - 3²) = 4 m.',
        mentionInStatement: '3\\text{ m}',
      },
      {
        label: 'Velocidad descendente de A',
        symbol: '\\vec{v}_A',
        value: '-3\\,\\check{j}',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'El extremo A está restringido a la pared vertical y desciende (-j).',
        mentionInStatement: '3\\text{ m/s}',
      },
    ],
    simulation: {
      type: 'sliding-ladder-kinematics',
      lengthM: 5,
      heightAM: 3,
      vADownMs: 3,
    },
    strategy: {
      phenomenon: 'Ligadura geométrica de barra rígida apoyada en pared y piso (Resumen p. 26): las velocidades de ambos extremos restringidas a los ejes fijan el CIR por intersección de perpendiculares, y $\\vec{v}_B = \\vec{v}_A + \\vec{\\omega}\\times\\vec{r}_{B/A}$ determina $\\omega$ y $\\vec{v}_B$.',
      referenceSystem: 'Eje $+x$ sobre el piso a la derecha, $+y$ sobre la pared hacia arriba, ángulo con la pared $37^\\circ$ ($L = 5\\text{ m}$) y extremo $A$ bajando en $-\\check{j}$.',
      roadmap: 'Hallar $\\vec{r}_{B/A}$ en terna $3$–$4$–$5$ → Plantear $\\vec{v}_B = \\vec{v}_A + \\vec{\\omega}\\times\\vec{r}_{B/A}$ → Despejar $\\omega$, $v_B$ y $\\vec{v}_{\\text{CM}}$.',
    },
    sections: [
      {
        letter: 'a',
        title: 'Ubicación del CIR y Velocidad del Extremo B',
        questionPrompt: 'Hallar en dicho instante la velocidad del extremo B.',
        steps: [
          {
            stepNumber: 1,
            title: 'Geometría Instantánea y Posición del CIR',
            explanation:
              'Con el origen en la esquina entre pared ($x=0$) y piso ($y=0$), $A = (0; 3)\\text{ m}$ y la coordenada de $B$ en el piso es $x_B = \\sqrt{L^2 - y_A^2} = \\sqrt{5^2 - 3^2} = 4\\text{ m}$. Trazando la perpendicular a $\\vec{v}_A$ (vertical) por $A$ y a $\\vec{v}_B$ (horizontal) por $B$, ambas se intersecan en el CIR:',
            formulaKatex: 'x_B = \\sqrt{L^2 - y_A^2} \\quad ; \\quad \\text{CIR} = (x_B, y_A) \\quad ; \\quad |\\omega| = \\frac{|\\vec{v}_A|}{x_B}',
            substitutionKatex: 'x_B = 4\\text{ m} \\implies \\text{CIR} = (4\\text{ m},\\; 3\\text{ m}) \\quad ; \\quad |\\omega| = \\frac{3\\text{ m/s}}{4\\text{ m}} = 0{,}75\\text{ s}^{-1}',
            resultKatex: '\\vec{\\omega} = +0{,}75\\text{ s}^{-1}\\,\\check{k} \\; (\\text{antihorario})',
          },
          {
            stepNumber: 2,
            title: 'Velocidad del Extremo Inferior B',
            explanation:
              'El extremo $B(4\\text{ m}, 0)$ dista $y_A = 3\\text{ m}$ por debajo del CIR ($\\vec{r}_{B/\\text{CIR}} = -3\\text{ m}\\,\\check{j}$):',
            formulaKatex: '\\vec{v}_B = \\vec{\\omega} \\times \\vec{r}_{B/\\text{CIR}}',
            substitutionKatex: '\\vec{v}_B = (+0{,}75\\,\\check{k}) \\times (-3\\,\\check{j}) = +2{,}25\\text{ m/s}\\,\\check{i}',
            resultKatex: '\\vec{v}_B = 2{,}25\\text{ m/s}\\,\\check{i} \\quad ; \\quad |\\vec{v}_B| = 2{,}25\\text{ m/s}',
            didacticNotes: [
              'Comprobación por condición de rigidez: $x_B v_{Bx} + y_A v_{Ay} = 0 \\implies 4\\,v_{Bx} + 3(-3) = 0 \\implies v_{Bx} = 9/4 = 2{,}25\\text{ m/s}$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Velocidad del Punto Medio C de la Escalera',
        questionPrompt: 'Hallar en dicho instante la velocidad del punto medio de la escalera (C).',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo desde el CIR y Verificación por Promedio Lineal',
            explanation:
              'El punto medio $C$ se ubica en $(2\\text{ m}; 1{,}5\\text{ m})$, por lo que $\\vec{r}_{C/\\text{CIR}} = -2\\,\\check{i} - 1{,}5\\,\\check{j}\\text{ m}$ (equivalentemente, por ser $C$ el punto medio de $AB$, $\\vec{v}_C = \\frac{\\vec{v}_A + \\vec{v}_B}{2}$):',
            formulaKatex: '\\vec{v}_C = \\vec{\\omega} \\times \\vec{r}_{C/\\text{CIR}} = \\frac{\\vec{v}_A + \\vec{v}_B}{2}',
            substitutionKatex: '\\vec{v}_C = \\frac{-3\\,\\check{j} + 2{,}25\\,\\check{i}}{2} = 1{,}125\\,\\check{i} - 1{,}5\\,\\check{j}\\text{ m/s} \\implies |\\vec{v}_C| = \\sqrt{1{,}125^2 + (-1{,}5)^2}',
            resultKatex: '\\vec{v}_C = 1{,}125\\text{ m/s}\\,\\check{i} - 1{,}5\\text{ m/s}\\,\\check{j} \\quad ; \\quad |\\vec{v}_C| = 1{,}875\\text{ m/s}',
            didacticNotes: [
              'Comprobación geométrica: $C$ describe siempre una circunferencia de radio $L/2 = 2{,}5\\text{ m}$ centrada en la esquina, por lo que $|\\vec{v}_C| = |\\omega|\\,(L/2) = 0{,}75 \\cdot 2{,}5 = 1{,}875\\text{ m/s}$ exactos.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Construcción Geométrica del CIR y Campo de Velocidades en Barra Rígida',
      formula: '\\text{CIR} = (x_B, y_A) \\quad ; \\quad \\vec{v}_P = \\vec{\\omega} \\times \\vec{r}_{P/\\text{CIR}} \\quad ; \\quad \\vec{v}_C = \\frac{\\vec{v}_A + \\vec{v}_B}{2}',
      canonDoc: 'Resumen Oficial UTN FRBA — Cinemática del Cuerpo Rígido',
      canonPage: 'Págs. 26–28 (Movimiento Plano y Eje Instantáneo de Rotación)',
    },
    examTraps: [
      {
        title: 'Suponer que |vB| = |vA| = 3 m/s por rigidez de la escalera',
        explanation:
          'Lo que se conserva igual entre A y B es únicamente la proyección de sus velocidades a lo largo de la escalera, no sus módulos totales. Como yA = 3 m ≠ xB = 4 m, |vB| = 2,25 m/s ≠ 3 m/s.',
        mistakeType: 'Error Conceptual sobre Condición de Rigidez',
      },
      {
        title: 'Invertir las distancias al CIR al calcular ω y vB',
        explanation:
          'La distancia desde A hasta el CIR es horizontal (xB = 4 m), y desde B hasta el CIR es vertical (yA = 3 m). Confundirlas invierte la razón 3/4 y da vB = 4 m/s.',
        mistakeType: 'Error Geométrico en la Posición del CIR',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra de Física I · U.D.B. Física',
      role: 'UTN Facultad Regional Buenos Aires',
      text: 'El método gráfico del CIR convierte el problema de la escalera en dos pasos aritméticos: trazan las perpendiculares a vA y vB para ubicar el CIR en (xB, yA) y multiplican cada distancia por ω.',
    },
    qaDiscussion: [
      {
        id: 'qa-rig-12',
        author: 'Federico L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué es válido hacer el promedio $\\vec{v}_C = (\\vec{v}_A + \\vec{v}_B)/2$ para el punto medio?',
        votes: 20,
        answers: [
          {
            author: 'Ing. Adrián Méndez',
            role: 'Docente Física I',
            isTeacher: true,
            text: 'Porque en todo cuerpo rígido la velocidad varía linealmente con la posición: $\\vec{v}(\\vec{r}) = \\vec{v}_A + \\vec{\\omega}\\times(\\vec{r}-\\vec{r}_A)$. Al evaluar en el punto medio $\\vec{r}_C = (\\vec{r}_A + \\vec{r}_B)/2$, resulta exactamente $(\\vec{v}_A + \\vec{v}_B)/2$.',
            votes: 27,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\vec{v}_B = 2{,}25\\text{ m/s}\\,\\check{i}$ ($|\\vec{v}_B| = 2{,}25\\text{ m/s}$) ; b) $\\vec{v}_C = 1{,}125\\text{ m/s}\\,\\check{i} - 1{,}5\\text{ m/s}\\,\\check{j}$ ($|\\vec{v}_C| = 1{,}875\\text{ m/s}$)',
      katex: 'a)\\;\\vec{v}_B = 2{,}25\\text{ m/s}\\,\\check{i} \\; (|\\vec{v}_B|=2{,}25\\text{ m/s}) \\quad ; \\quad b)\\;\\vec{v}_C = 1{,}125\\text{ m/s}\\,\\check{i} - 1{,}5\\text{ m/s}\\,\\check{j} \\; (|\\vec{v}_C|=1{,}875\\text{ m/s})',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Física I · UTN FRBA',
  },
];
