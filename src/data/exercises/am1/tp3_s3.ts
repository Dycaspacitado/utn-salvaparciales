import { Exercise } from '@/types/exercise';

export const AM1_TP3_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 20: FUNCIÓN DISCONTINUA EN TODO R CON |f| CONTINUA EN R
  // =========================================================================
  {
    id: 'am1-tp3-20',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 20,
    title: 'Problema 20: Función Discontinua en Todo R cuyo Módulo es Continuo',
    shortTitle: 'f discontinua en todo R, |f| continua',
    shortSummary:
      'Construir una función f(x) discontinua en todos los puntos de R (tipo Dirichlet ±1) cuyo valor absoluto |f(x)| = 1 sea continuo en todo R.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 20 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Continuidad Puntual', 'Discontinuidad de 2ª Especie', 'Función de Dirichlet'],
    statement: `Hallar una función $f(x)$ que sea discontinua en todos sus puntos pero $|f|$ sea continua $\\forall x \\in \\R$.`,
    initialData: [
      {
        label: 'Propiedad de densidad en R',
        symbol: '\\Q \\text{ y } \\R - \\Q',
        value: '\\text{densos en } \\R',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'En todo entorno reducido $E\'(a; \\delta)$ hay simultáneamente números racionales e irracionales, impidiendo la existencia de límite si $f$ toma valores constantes distintos en cada conjunto.',
        mentionInStatement: 'discontinua en todos sus puntos',
      },
      {
        label: 'Condición sobre el módulo',
        symbol: '|f(x)|',
        value: '\\text{continua } \\forall x \\in \\R',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Al elegir valores opuestos $+1$ y $-1$, la función $|f(x)|$ colapsa a la constante $1$, que es continua en todo $\\R$.',
        mentionInStatement: '|f| \\text{ sea continua}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Niveles de f(x) (±1 en Q / R−Q) y Función Módulo |f(x)| = 1',
      subtitle: 'f oscila entre y = 1 (Q) e y = −1 (R−Q), mientras |f(x)| = 1 es constante y continua',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-2, 2],
      probeInitial: 1,
      curves: [
        {
          id: 'mod-f',
          label: '|f(x)| = 1 (continua en R)',
          expr: '1',
          color: '#34d399',
          lineWidth: 2.8,
        },
        {
          id: 'rama-q',
          label: 'f(x) = 1 si x ∈ Q (denso)',
          expr: '1',
          color: '#38bdf8',
          dashed: true,
          lineWidth: 1.6,
        },
        {
          id: 'rama-irr',
          label: 'f(x) = -1 si x ∉ Q (denso)',
          expr: '-1',
          color: '#f87171',
          dashed: true,
          lineWidth: 1.6,
        },
      ],
    },
    strategy: {
      phenomenon:
        'Construcción de una función totalmente discontinua (discontinuidad esencial de 2ª especie en todo punto) cuyo valor absoluto neutraliza la oscilación de signo y resulta continuo.',
      referenceSystem:
        'Recta real $\\R$ particionada en los subconjuntos densos $\\Q$ (racionales) e $\\mathbb{I} = \\R - \\Q$ (irracionales).',
      roadmap:
        'Definir $f(x) = \\pm 1$ según $x \\in \\Q$ o $x \\notin \\Q$ $\\to$ probar que no existe $\\lim_{x\\to a} f(x)$ en ningún $a \\in \\R$ $\\to$ verificar que $|f(x)| = 1$ es continua en todo $\\R$.',
    },
    glossary: [
      {
        symbol: 'f(x)',
        name: 'Variante bipolar de Dirichlet',
        description: 'Vale 1 en Q y −1 en R − Q.',
        value: '\\pm 1',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '|f(x)|',
        name: 'Módulo de f',
        description: 'Función constante igual a 1 en todo R.',
        value: '1',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Definición Analítica de la Función f(x)',
        explanation:
          'Elegimos dos valores opuestos no nulos (por ejemplo $+1$ y $-1$) asignados respectivamente a racionales e irracionales:',
        formulaKatex:
          'f: \\R \\to \\R \\; / \\; f(x) = \\begin{cases} 1 & \\text{si } x \\in \\Q \\\\ -1 & \\text{si } x \\notin \\Q \\end{cases}',
        resultKatex: '\\Dom(f) = \\R',
      },
      {
        stepNumber: 2,
        title: 'Prueba de Discontinuidad en Todo Punto a ∈ R',
        explanation:
          'Sea $a \\in \\R$ arbitrario. En cualquier entorno reducido $E\'(a; \\delta)$ existen infinitos racionales $x_1 \\in \\Q$ (con $f(x_1) = 1$) e infinitos irracionales $x_2 \\notin \\Q$ (con $f(x_2) = -1$). Si existiera $\\lim_{x \\to a} f(x) = L$, tomando $\\varepsilon = \\frac{1}{2}$ deberían cumplirse simultáneamente $|1 - L| < \\frac{1}{2}$ y $|-1 - L| < \\frac{1}{2}$, lo que implica $2 = |1 - (-1)| \\le |1 - L| + |L - (-1)| < 1$, absurdo. Por lo tanto:',
        formulaKatex: '\\forall a \\in \\R: \\; \\nexists \\lim_{x \\to a} f(x)',
        resultKatex: 'f \\text{ presenta discontinuidad esencial de segunda especie } \\forall a \\in \\R',
      },
      {
        stepNumber: 3,
        title: 'Continuidad de |f| en Todo R',
        explanation:
          'Al tomar valor absoluto, ambos tramos colapsan al mismo valor $1$:',
        formulaKatex:
          '|f(x)| = \\begin{cases} |1| = 1 & \\text{si } x \\in \\Q \\\\ |-1| = 1 & \\text{si } x \\notin \\Q \\end{cases} = 1 \\quad \\forall x \\in \\R',
        substitutionKatex: '\\forall a \\in \\R: \\; \\lim_{x \\to a} |f(x)| = \\lim_{x \\to a} 1 = 1 = |f(a)|',
        resultKatex: '|f| \\text{ es continua } \\forall x \\in \\R',
        keyTakeaway:
          'La continuidad de |f| no implica la continuidad de f, porque el valor absoluto oculta saltos entre valores opuestos (+c y −c).',
      },
    ],
    referenceFormula: {
      title: 'Discontinuidad Esencial de 2ª Especie y Continuidad Puntual',
      formula: 'f \\text{ continua en } a \\iff \\exists f(a) \\land \\exists \\lim_{x\\to a} f(x) = f(a)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 26',
    },
    examTraps: [
      {
        title: 'Proponer la función de Dirichlet clásica (1 y 0) en lugar de (1 y −1)',
        explanation:
          'Si $f$ vale $1$ en $\\Q$ y $0$ en $\\R - \\Q$, entonces $|f(x)| = f(x)$ sigue siendo discontinua en todo $\\R$. Es indispensable usar valores opuestos $+c$ y $-c$ ($c \\ne 0$).',
        mistakeType: 'Error de Construcción',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para justificar en el parcial que $\\nexists \\lim_{x\\to a} f(x)$, mencionen explícitamente la densidad de $\\Q$ y de los irracionales en $\\R$ y muestren la contradicción con $\\varepsilon = 1/2$ (o mediante subsucesiones que tienden a $a$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-20',
        author: 'Martín P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Funciona también si pongo $f(x) = x$ para $x \\in \\Q$ y $f(x) = -x$ para $x \\notin \\Q$?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Cuidado: esa función es continua en $x = 0$ (porque ambos tramos tienden a $0$), así que falla en el requisito "discontinua en todos sus puntos". Con $+1$ y $-1$ (o $e^x$ y $-e^x$) sí es discontinua en todo $\\R$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$f(x) = 1$ si $x \\in \\Q$ y $f(x) = -1$ si $x \\notin \\Q$: es discontinua esencial de 2ª especie en todo $\\R$, pero $|f(x)| = 1$ es continua $\\forall x \\in \\R$.',
      katex: 'f(x) = \\begin{cases} 1 & x \\in \\Q \\\\ -1 & x \\notin \\Q \\end{cases} \\implies |f(x)| = 1',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 21: CONTRAEJEMPLOS DE AFIRMACIONES FALSAS SOBRE CONTINUIDAD
  // =========================================================================
  {
    id: 'am1-tp3-21',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 21,
    title: 'Problema 21: Contraejemplos para Afirmaciones Falsas sobre Continuidad',
    shortTitle: 'Contraejemplos sobre continuidad',
    shortSummary:
      'Construir contraejemplos analíticos y gráficos en a = 0 que refutan cuatro proposiciones falsas sobre |f|, f·g, f+g y g∘f.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 21 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Contraejemplos', 'Álgebra de Continuidad', 'Composición de Funciones'],
    statement: `Las siguientes afirmaciones son FALSAS. Dar un contraejemplo para cada una y grafique:

a) $f(a) \\ne \\lim_{x \\to a} f(x) \\implies |f|$ es discontinua en $a$

b) $f$ y $g$ son discontinuas en $a \\implies f \\cdot g$ es discontinua en $a$

c) $f$ y $g$ son discontinuas en $a \\implies f + g$ es discontinua en $a$

d) $f$ discontinua en $a$ y $g$ discontinua en $f(a) \\implies g \\circ f$ es discontinua en $a$`,
    initialData: [
      {
        label: 'Punto de prueba elegido',
        symbol: 'a',
        value: '0',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Elegir $a = 0$ simplifica la escritura de funciones por tramos y la verificación gráfica de límites laterales y valores puntuales.',
        mentionInStatement: 'en } a',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Contraejemplos en a = 0: f(x) vs |f(x)| = 1 y f(x) + g(x) = 0',
      subtitle: 'f₁ tiene hueco en (0; 1) y punto aislado (0; −1), pero |f₁(x)| = 1 es continua',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 3],
      yRange: [-2, 2],
      probeInitial: 1,
      curves: [
        {
          id: 'mod-a',
          label: 'a) |f(x)| = 1 (continua)',
          expr: '1',
          color: '#34d399',
          lineWidth: 2.6,
        },
        {
          id: 'salto-b',
          label: 'b/c) f(x) = sg(x) (±1, discontinua en 0)',
          expr: 'x >= 0 ? 1 : -1',
          color: '#38bdf8',
          dashed: true,
          lineWidth: 2,
        },
        {
          id: 'suma-c',
          label: 'c) (f + g)(x) = 0 (continua)',
          expr: '0',
          color: '#fbbf24',
          lineWidth: 2.2,
        },
      ],
      points: [
        { x: 0, y: 1, label: 'lim f = 1 (hueco a)', style: 'open', color: '#34d399' },
        { x: 0, y: -1, label: 'f(0) = -1 (a)', style: 'closed', color: '#f87171' },
      ],
    },
    strategy: {
      phenomenon:
        'Refutación de implicaciones falsas mediante contraejemplos concretos donde se cumplen estrictamente las hipótesis y falla la tesis.',
      referenceSystem:
        'Análisis puntual en $a = 0$: funciones por tramos con discontinuidad evitable o salto finito entre $+1$ y $-1$ que se cancelan al tomar módulo, producto, suma o composición.',
      roadmap:
        'Construir $f$ con salto evitable $\\pm 1$ en a) $\\to$ usar $\\pm 1$ por tramos para $f\\cdot g = 1$ en b) y $f+g = 0$ en c) $\\to$ elegir $f(x) \\in \\{0, 1\\}$ y $g$ con salto en $0$ tal que $g(0)=g(1)=1$ en d).',
    },
    glossary: [
      {
        symbol: 'g \\circ f',
        name: 'Composición de funciones',
        description: '(g ∘ f)(x) = g(f(x)); puede ser continua aun cuando f y g sean discontinuas.',
        value: '1 \\text{ en el contraejemplo d)}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Contraejemplo para |f| cuando f(a) ≠ lim f(x)',
        questionPrompt: 'Dar un contraejemplo con lim_{x→a} f(x) ≠ f(a) pero |f| continua en a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Función con Discontinuidad Evitable de Signo Opuesto',
            explanation:
              'Para que la hipótesis $f(a) \\ne \\lim_{x \\to a} f(x)$ tenga sentido, el límite de $f$ debe existir y diferir de $f(a)$. En $a = 0$, definimos:',
            formulaKatex:
              'f(x) = \\begin{cases} 1 & \\text{si } x \\ne 0 \\\\ -1 & \\text{si } x = 0 \\end{cases}',
            substitutionKatex:
              '\\lim_{x \\to 0} f(x) = 1 \\ne -1 = f(0) \\quad ; \\quad |f(x)| = 1 \\; \\forall x \\in \\R',
            resultKatex: '|f| \\text{ es constante } 1, \\text{ luego es continua en } a = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Contraejemplo para el Producto de Dos Discontinuas',
        questionPrompt: 'Dar f y g discontinuas en a = 0 tales que f·g sea continua en a = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Producto de Dos Funciones con Salto ±1',
            explanation:
              'Tomamos $a = 0$ y ambas funciones iguales con salto finito de $-1$ a $+1$:',
            formulaKatex:
              'f(x) = g(x) = \\begin{cases} 1 & \\text{si } x \\ge 0 \\\\ -1 & \\text{si } x < 0 \\end{cases}',
            substitutionKatex:
              '\\lim_{x \\to 0^+} f = 1 \\ne -1 = \\lim_{x \\to 0^-} f \\; ; \\quad (f \\cdot g)(x) = \\begin{cases} 1 \\cdot 1 = 1 & x \\ge 0 \\\\ (-1)(-1) = 1 & x < 0 \\end{cases}',
            resultKatex: '(f \\cdot g)(x) = 1 \\; \\forall x \\in \\R \\text{ es continua en } a = 0',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Contraejemplo para la Suma de Dos Discontinuas',
        questionPrompt: 'Dar f y g discontinuas en a = 0 tales que f + g sea continua en a = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma de Dos Discontinuas Opuestas',
            explanation:
              'Tomamos en $a = 0$ una función y su opuesta, ambas con discontinuidad esencial de 1ª especie:',
            formulaKatex:
              'f(x) = \\begin{cases} 1 & x \\ge 0 \\\\ -1 & x < 0 \\end{cases} \\quad ; \\quad g(x) = -f(x) = \\begin{cases} -1 & x \\ge 0 \\\\ 1 & x < 0 \\end{cases}',
            substitutionKatex: '(f + g)(x) = f(x) - f(x) = 0 \\quad \\forall x \\in \\R',
            resultKatex: '(f + g)(x) = 0 \\text{ es continua en } a = 0',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Contraejemplo para la Composición g ∘ f',
        questionPrompt: 'Dar f discontinua en a y g discontinua en f(a) tal que g ∘ f sea continua en a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Composición que Colapsa los Dos Valores de f',
            explanation:
              'Elegimos $a = 0$, $f$ discontinua evitable en $0$ con $f(0) = 0$, y $g$ discontinua de salto en $y = f(0) = 0$ pero que tome el mismo valor en $0$ y en $1$:',
            formulaKatex:
              'f(x) = \\begin{cases} 1 & \\text{si } x \\ne 0 \\\\ 0 & \\text{si } x = 0 \\end{cases} \\quad ; \\quad g(y) = \\begin{cases} 1 & \\text{si } y \\ge 0 \\\\ -1 & \\text{si } y < 0 \\end{cases}',
            substitutionKatex:
              'f \\text{ discontinua en } 0 \\; (1 \\ne 0); \\; g \\text{ discontinua en } f(0)=0 \\; (1 \\ne -1); \\; f(x) \\in \\{0,1\\} \\subset [0;+\\infty) \\implies (g \\circ f)(x) = g(f(x)) = 1 \\; \\forall x \\in \\R',
            resultKatex: '(g \\circ f)(x) = 1 \\text{ es continua en } a = 0',
            keyTakeaway:
              'Las propiedades del álgebra de continuidad son implicaciones en un solo sentido: si f y g son continuas entonces suma, producto y composición lo son, pero la falla de alguna no obliga a que la operación falle.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Álgebra de Funciones Continuas (Condición Suficiente)',
      formula: 'f, g \\text{ continuas en } a \\implies f+g, \\; f\\cdot g, \\; |f| \\text{ continuas en } a \\quad (\\text{no vale la recíproca})',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 26',
    },
    examTraps: [
      {
        title: 'Elegir en a) una función sin límite en x = a',
        explanation:
          'Si en a) usan la función signo ($+1$ para $x \\ge 0$, $-1$ para $x < 0$), no existe $\\lim_{x\\to 0} f(x)$ y no cumplen estrictamente la escritura $f(a) \\ne \\lim_{x\\to a} f(x)$. Conviene la discontinuidad evitable ($1$ si $x\\ne 0$, $-1$ si $x=0$).',
        mistakeType: 'Rigor de Hipótesis',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para refutar implicaciones de tipo Verdadero/Falso en parciales, un único contraejemplo bien verificado (mostrando que cumple las hipótesis y contradice la tesis) basta como demostración completa.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-21',
        author: 'Carla D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En el inciso d) también sirve $f(x) = \\text{salto}$ en $0$ con $f(x) \\in \\{-1, 1\\}$ y $g(y) = 1$ si $y \\ne 0$, $g(0) = 0$?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: '¡Atención! Si $f(0) = 1$, entonces $g$ sería continua en $f(0) = 1$ y no cumplirías la hipótesis "$g$ discontinua en $f(a)$". Por eso hace falta que $f(a)$ caiga justo en el punto de discontinuidad de $g$ (como $f(0) = 0$).',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $f(x)=1$ ($x\\ne 0$), $f(0)=-1$; b) $f=g=\\pm 1$ según $x\\ge 0$ o $x<0$; c) $f$ igual y $g=-f$; d) $f(x)=1$ ($x\\ne 0$), $f(0)=0$ y $g(y)=1$ ($y\\ge 0$), $-1$ ($y<0$).',
      katex:
        'a)\\,|f|=1 \\; ; \\quad b)\\,f\\cdot g=1 \\; ; \\quad c)\\,f+g=0 \\; ; \\quad d)\\,(g\\circ f)(x)=1',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 22: CONTINUIDAD DE f + g Y f · g CON f CONTINUA Y g DISCONTINUA
  // =========================================================================
  {
    id: 'am1-tp3-22',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 22,
    title: 'Problema 22: Continuidad de Suma y Producto (f Continua, g Discontinua)',
    shortTitle: 'f continua y g discontinua: f+g y f·g',
    shortSummary:
      'Demostrar por reducción al absurdo que f + g es siempre discontinua en a si f es continua y g discontinua, y analizar la ambigüedad en f · g.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 22 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Reducción al Absurdo', 'Álgebra de Continuidad', 'Teoría'],
    statement: `a) Probar que si $f$ es continua en $a$ y $g$ es discontinua en $a$ entonces $f + g$ es discontinua en $a$.

b) Con las mismas hipótesis que en a), ¿se puede afirmar la continuidad o la discontinuidad para el producto?`,
    initialData: [
      {
        label: 'Hipótesis sobre f',
        symbol: 'f',
        value: '\\text{continua en } a',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Permite aplicar el álgebra de funciones continuas: si $f+g$ también lo fuera, la resta $(f+g)-f=g$ sería continua.',
        mentionInStatement: 'f \\text{ es continua en } a',
      },
      {
        label: 'Hipótesis sobre g',
        symbol: 'g',
        value: '\\text{discontinua en } a',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Actúa como contradicción en la demostración del inciso a) y genera dos casos posibles en b) según $f(a) = 0$ o $f(a) \\ne 0$.',
        mentionInStatement: 'g \\text{ es discontinua en } a',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Inciso b): Producto f·g Continuo vs Discontinuo en a = 0',
      subtitle: 'Con g(x) = sg(x): x·g(x) = |x| es continua (f(0)=0), mientras 1·g(x) es discontinua',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 3],
      yRange: [-2, 3],
      probeInitial: 1,
      curves: [
        {
          id: 'prod-continuo',
          label: 'f₁(x)·g(x) = x·sg(x) = |x| (continua)',
          expr: 'abs(x)',
          color: '#34d399',
          lineWidth: 2.5,
        },
        {
          id: 'prod-discontinuo',
          label: 'f₂(x)·g(x) = 1·sg(x) (discontinua)',
          expr: 'x >= 0 ? 1 : -1',
          color: '#f87171',
          dashed: true,
          lineWidth: 2.2,
        },
      ],
      points: [
        { x: 0, y: 0, label: 'x·sg(x) continua en 0', style: 'closed', color: '#34d399' },
        { x: 0, y: 1, label: 'salto +1', style: 'closed', color: '#f87171' },
        { x: 0, y: -1, label: 'salto -1', style: 'open', color: '#f87171' },
      ],
    },
    strategy: {
      phenomenon:
        'Comportamiento asimétrico entre la suma (operación invertible en toda $\\R$ mediante resta) y el producto (invertible mediante división solo cuando $f(a) \\ne 0$) respecto de la continuidad puntual.',
      referenceSystem:
        'Álgebra de funciones continuas en un punto $a$: suma, resta y cociente con denominador no nulo.',
      roadmap:
        'En a) suponer $f + g$ continua y despejar $g = (f + g) - f$ para llegar a absurdo $\\to$ en b) dar dos ejemplos (uno continuo con $f(0) = 0$ y otro discontinuo con $f(0) \\ne 0$).',
    },
    glossary: [
      {
        symbol: 'g = (f+g) - f',
        name: 'Despeje por diferencia',
        description: 'Si dos funciones son continuas en a, su diferencia también lo es.',
        value: '\\text{Absurdo en a)}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostración por el Absurdo para f + g',
        questionPrompt: 'Probar que f + g es discontinua en a si f es continua en a y g es discontinua en a.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reducción al Absurdo usando Álgebra de Continuidad',
            explanation:
              'Supongamos por el absurdo que la función suma $s(x) = f(x) + g(x)$ fuera continua en $a$. Como $f$ es continua en $a$ por hipótesis, por álgebra de funciones continuas la diferencia $s - f$ también sería continua en $a$. Sin embargo:',
            formulaKatex: '(s - f)(x) = [f(x) + g(x)] - f(x) = g(x)',
            substitutionKatex: 's \\text{ continua en } a \\land f \\text{ continua en } a \\implies g = s - f \\text{ continua en } a \\; (\\text{contradicción!})',
            resultKatex: '\\text{Por lo tanto, } f + g \\text{ es discontinua en } a',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Indecidibilidad General del Producto f · g',
        questionPrompt: 'Determinar si se puede afirmar continuidad o discontinuidad de f · g con las mismas hipótesis.',
        steps: [
          {
            stepNumber: 1,
            title: 'Dos Ejemplos Opuestos según f(a) = 0 o f(a) ≠ 0',
            explanation:
              'No se puede afirmar ninguna de las dos: el producto puede ser continuo (si $f(a) = 0$ absorbe la discontinuidad de $g$) o discontinuo (si $f(a) \\ne 0$, donde por cociente $g = \\frac{f\\cdot g}{f}$ sería continua si $f\\cdot g$ lo fuera). Ejemplos en $a = 0$ con $g(x) = 1$ si $x \\ge 0$ y $g(x) = -1$ si $x < 0$ (discontinua en $0$):',
            formulaKatex:
              '\\begin{aligned} \\text{1) } f_1(x) = x \\; (\\text{continua en } 0) &\\implies (f_1 \\cdot g)(x) = |x| \\; (\\text{continua en } 0) \\\\ \\text{2) } f_2(x) = 1 \\; (\\text{continua en } 0) &\\implies (f_2 \\cdot g)(x) = g(x) \\; (\\text{discontinua en } 0) \\end{aligned}',
            resultKatex: '\\text{No se puede afirmar ni continuidad ni discontinuidad para } f \\cdot g',
            keyTakeaway:
              'La diferencia entre a) y b) radica en que todo número real tiene inverso aditivo (−f), pero 0 no tiene inverso multiplicativo: si f(a) = 0, no se puede dividir por f cerca de a.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Álgebra de Continuidad: Diferencia y Cociente',
      formula: 'f, s \\text{ continuas en } a \\implies s - f \\text{ continua en } a \\; ; \\quad \\frac{p}{f} \\text{ continua si } f(a) \\ne 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 10 de 26',
    },
    examTraps: [
      {
        title: 'Aplicar el mismo argumento del absurdo al producto dividiendo por f(x)',
        explanation:
          'Si $f(a) = 0$, la función $g = \\frac{f\\cdot g}{f}$ no está definida en $a$, por lo que la prueba del absurdo falla exactamente cuando $f(a) = 0$.',
        mistakeType: 'División por Cero Oculta',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso b), recuerden exhibir un ejemplo donde $f\\cdot g$ sea continua y otro donde sea discontinua: es la forma más convincente de probar que no puede afirmarse ninguna de las dos propiedades.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-22',
        author: 'Ignacio S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Si $g$ tiene una discontinuidad de salto infinito (como $1/x$), $x \\cdot (1/x)$ también puede ser continua?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Ojo: $x \\cdot (1/x)$ vale $1$ para $x \\ne 0$ pero no existe en $x = 0$ (discontinuidad evitable en $0$). En cambio, si $g(0) = 5$ y $g(x) = 1/x$ ($x \\ne 0$), con $f(x) = x^2$ resulta $(f\\cdot g)(x) = x$ para $x\\ne 0$ y $0$ en $x=0$, ¡que sí es continua en $0$!',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Demostrado por absurdo ($g = (f+g)-f$ sería continua). b) No se puede afirmar ni continuidad ni discontinuidad en general.',
      katex: 'a)\\,f+g \\text{ discontinua en } a \\quad ; \\quad b)\\,\\text{No se puede afirmar (depende de } f(a)\\text{ y } g\\text{)}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 23: MÁXIMO Y MÍNIMO GLOBALES DE x² Y −x² EN DISTINTOS INTERVALOS
  // =========================================================================
  {
    id: 'am1-tp3-23',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 23,
    title: 'Problema 23: Extremos Globales de x² y −x² según el Tipo de Intervalo',
    shortTitle: 'Extremos globales de x² y −x²',
    shortSummary:
      'Determinar existencia de máximo y mínimo globales de f(x) = x² en (0, 1), [−1, 1] y (0, 8], aplicando Weierstrass en el compacto y analizando g(x) = −x².',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 23 (Práctica 3)',
    difficulty: 'Básico',
    tags: ['Teorema de Weierstrass', 'Extremos Absolutos', 'Intervalo Cerrado'],
    statement: `Determinar si la función $f(x) = x^2$ tiene máximo y mínimo globales en:

a) $(0, 1)$   b) $[-1, 1]$   c) $(0, 8]$

¿Se modifican las respuestas si $g(x) = -x^2$? Justificar cada respuesta.`,
    initialData: [
      {
        label: 'Función cuadrática convexa',
        symbol: 'f(x)',
        value: 'x^2',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Continua en todo $\\R$, con imagen no negativa: alcanza su mínimo global absoluto en $x = 0$ si $0$ pertenece al intervalo.',
        mentionInStatement: 'f(x) = x^2',
      },
      {
        label: 'Función cuadrática reflejada',
        symbol: 'g(x)',
        value: '-x^2',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Al multiplicar por $-1$, los máximos de $f$ pasan a ser mínimos de $g$ y los mínimos de $f$ pasan a ser máximos de $g$.',
        mentionInStatement: 'g(x) = -x^2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Extremos de f(x) = x² y g(x) = −x² en [−1; 1] y (0; 1)',
      subtitle: 'En [−1; 1] ambos alcanzan máximo y mínimo globales (Weierstrass); en (0; 1) ninguno',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.5, 2.2],
      yRange: [-2.2, 2.2],
      probeInitial: 0.5,
      curves: [
        {
          id: 'f-x2',
          label: 'f(x) = x² en [-1; 1]',
          expr: 'x*x',
          color: '#38bdf8',
          domain: [-1, 1],
          lineWidth: 2.6,
        },
        {
          id: 'g-menos-x2',
          label: 'g(x) = -x² en [-1; 1]',
          expr: '-x*x',
          color: '#f87171',
          dashed: true,
          domain: [-1, 1],
          lineWidth: 2.3,
        },
      ],
      points: [
        { x: 0, y: 0, label: 'Mín f / Máx g (0;0)', style: 'critical', color: '#34d399' },
        { x: 1, y: 1, label: 'Máx f (1;1)', style: 'closed', color: '#38bdf8' },
        { x: -1, y: 1, label: 'Máx f (-1;1)', style: 'closed', color: '#38bdf8' },
        { x: 1, y: -1, label: 'Mín g (1;-1)', style: 'closed', color: '#f87171' },
      ],
    },
    strategy: {
      phenomenon:
        'Influencia de la compacidad (cerrado y acotado) del intervalo sobre la existencia de máximo y mínimo absolutos: el Teorema de Weierstrass garantiza ambos en $[a; b]$, mientras que en abiertos o semiabiertos pueden perderse.',
      referenceSystem:
        'Análisis de la imagen $\\Imf(f)$ en cada subintervalo y verificación de las hipótesis de Weierstrass.',
      roadmap:
        'Determinar la imagen de $x^2$ en $(0; 1)$, $[-1; 1]$ y $(0; 8]$ $\\to$ aplicar Weierstrass en $[-1; 1]$ $\\to$ invertir los extremos al pasar a $g(x) = -x^2$.',
    },
    glossary: [
      {
        symbol: 'M, m',
        name: 'Máximo y mínimo globales',
        description: 'Mayor y menor valor efectivamente alcanzado por la función dentro del intervalo.',
        value: '\\text{En } [-1;1]: M=1, \\; m=0',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Intervalo Abierto (0; 1)',
        questionPrompt: 'Analizar máximo y mínimo globales de f(x) = x² y g(x) = −x² en (0, 1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Imagen Abierta Sin Extremos Alcanzados',
            explanation:
              'Para $x \\in (0; 1)$ se cumple $0 < x^2 < 1$, es decir $\\Imf(f) = (0; 1)$. El ínfimo ($0$) y el supremo ($1$) no pertenecen al conjunto imagen porque $0 \\notin (0; 1)$ y $1 \\notin (0; 1)$: para cualquier $x_0 \\in (0; 1)$ siempre hay valores menores (por ejemplo $(x_0/2)^2$) y mayores (por ejemplo $((x_0+1)/2)^2$). Para $g(x) = -x^2$, la imagen es $(-1; 0)$ y tampoco se alcanzan ni máximo ni mínimo:',
            formulaKatex: '\\Imf(f|_{(0;1)}) = (0; 1) \\quad ; \\quad \\Imf(g|_{(0;1)}) = (-1; 0)',
            resultKatex: '\\text{No tienen máximo ni mínimo globales (ni } f \\text{ ni } g\\text{)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Intervalo Cerrado y Acotado [−1; 1] (Weierstrass)',
        questionPrompt: 'Analizar máximo y mínimo globales de f(x) = x² y g(x) = −x² en [−1, 1].',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Weierstrass y Valores Extremos',
            explanation:
              'En $[-1; 1]$ tanto $f(x) = x^2$ como $g(x) = -x^2$ satisfacen las hipótesis del Teorema de Weierstrass, por lo que garantizan máximo y mínimo globales:',
            theoremName: 'Teorema de Weierstrass',
            hypotheses: [
              {
                label: 'Intervalo cerrado y acotado',
                conditionKatex: '[-1; 1] \\subset \\R \\text{ es compacto}',
                verified: true,
                justification: 'Ambos extremos −1 y 1 pertenecen al intervalo y son finitos.',
              },
              {
                label: 'Continuidad en el intervalo cerrado',
                conditionKatex: 'f, g \\in C([-1; 1])',
                verified: true,
                justification: 'Por ser funciones polinómicas, x² y −x² son continuas en todo R.',
              },
            ],
            formulaKatex:
              '\\begin{aligned} f(x)=x^2 \\text{ en } [-1;1]: &\\; \\Imf(f) = [0; 1] \\implies M = 1 \\text{ (en } x=\\pm 1\\text{)}, \\; m = 0 \\text{ (en } x=0\\text{)} \\\\ g(x)=-x^2 \\text{ en } [-1;1]: &\\; \\Imf(g) = [-1; 0] \\implies M = 0 \\text{ (en } x=0\\text{)}, \\; m = -1 \\text{ (en } x=\\pm 1\\text{)} \\end{aligned}',
            resultKatex: 'f \\text{ y } g \\text{ tienen Máximo y Mínimo globales (se intercambian valores)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Intervalo Semiabierto (0; 8]',
        questionPrompt: 'Analizar máximo y mínimo globales de f(x) = x² y g(x) = −x² en (0, 8].',
        steps: [
          {
            stepNumber: 1,
            title: 'Cambio de Máximo a Mínimo al Pasar a g(x) = −x²',
            explanation:
              'En $(0; 8]$ la función $f(x) = x^2$ recorre $(0; 64]$: alcanza su máximo global en $x = 8$ ($M = 64$), pero su ínfimo $0$ no se alcanza porque $0 \\notin (0; 8]$, por lo que no tiene mínimo. Al pasar a $g(x) = -x^2$, la imagen es $[-64; 0)$: sí se modifica la respuesta, pues $g$ pasa a tener mínimo global ($m = -64$ en $x = 8$) y no tiene máximo global (supremo $0$ no alcanzado):',
            formulaKatex:
              'f|_{(0;8]} \\to (0; 64] \\; (\\exists \\text{ Máx}=64, \\; \\nexists \\text{ Mín}) \\quad ; \\quad g|_{(0;8]} \\to [-64; 0) \\; (\\exists \\text{ Mín}=-64, \\; \\nexists \\text{ Máx})',
            resultKatex: 'f: \\text{ solo Máx} \\quad ; \\quad g: \\text{ solo Mín (sí se modifica)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Weierstrass (Extremos Absolutos)',
      formula: 'f \\text{ continua en } [a; b] \\implies \\exists x_1, x_2 \\in [a; b] : f(x_1) \\le f(x) \\le f(x_2) \\; \\forall x \\in [a; b]',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Creer que si un intervalo no es cerrado nunca hay extremos',
        explanation:
          'Weierstrass es una condición suficiente, no necesaria: en $(0; 8]$, aunque no sea cerrado, $f(x) = x^2$ sí tiene máximo global ($64$), y en $(-1; 1)$, $f(x) = x^2$ sí tiene mínimo global ($0$).',
        mistakeType: 'Confusión Necesario vs Suficiente',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para responder si $g(x) = -x^2$ modifica la respuesta, comparen tanto la existencia (en c pasa de tener solo máximo a tener solo mínimo) como los valores concretos en b.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-23',
        author: 'Agustina H. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso b) el máximo de $f$ se alcanza en dos puntos ($-1$ y $1$)? ¿Eso es válido?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: el valor máximo global $M = 1$ es único, aunque puede alcanzarse en más de un punto del intervalo ($x = -1$ y $x = 1$).',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Para $f(x)=x^2$: a) No; b) Máx ($1$) y Mín ($0$); c) Solo Máx ($64$). Con $g(x)=-x^2$: a) igual (No); b) siguen existiendo ambos (Mín $-1$, Máx $0$); c) se invierte a solo Mín ($-64$).',
      katex: 'f: \\; a)\\,\\text{No}, \\; b)\\,\\text{Máx y Mín}, \\; c)\\,\\text{Máx} \\quad ; \\quad g: \\; a)\\,\\text{No}, \\; b)\\,\\text{Máx y Mín}, \\; c)\\,\\text{Mín}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 24: TEOREMA DE WEIERSTRASS EN FUNCIÓN RACIONAL SOBRE [3, 10]
  // =========================================================================
  {
    id: 'am1-tp3-24',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 24,
    title: 'Problema 24: Existencia de Extremos Absolutos en [3; 10] por Weierstrass',
    shortTitle: 'Weierstrass en función racional [3; 10]',
    shortSummary:
      'Justificar mediante las hipótesis del Teorema de Weierstrass que f(x) = (x⁴+x³)/(x⁴−3x²−4) tiene máximo y mínimo absolutos en [3; 10].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 24 (Práctica 3)',
    difficulty: 'Intermedio',
    tags: ['Teorema de Weierstrass', 'Función Racional', 'Continuidad en Intervalo Cerrado'],
    statement: `Dada la función $f(x) = \\frac{x^4 + x^3}{x^4 - 3x^2 - 4}$, ¿tiene máximo y mínimos globales o absolutos en el intervalo $[3, 10]$? Justificar la respuesta.`,
    initialData: [
      {
        label: 'Denominador bicuadrático',
        symbol: 'Q(x)',
        value: 'x^4 - 3x^2 - 4',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Sus raíces reales determinan las únicas discontinuidades de la función racional $f$; hay que verificar que ninguna caiga en $[3; 10]$.',
        mentionInStatement: 'x^4 - 3x^2 - 4',
      },
      {
        label: 'Intervalo cerrado dado',
        symbol: '[a; b]',
        value: '[3; 10]',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Intervalo cerrado y acotado donde se verifican las hipótesis del Teorema de Weierstrass.',
        mentionInStatement: '[3, 10]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Continuidad de f(x) = (x⁴ + x³)/(x⁴ − 3x² − 4) en [3; 10]',
      subtitle: 'Las asíntotas verticales x = ±2 quedan fuera de [3; 10], garantizando extremos globales',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [1.5, 10.5],
      yRange: [0, 5],
      probeInitial: 4,
      curves: [
        {
          id: 'rac-weierstrass',
          label: 'f(x) en [3; 10] (continua)',
          expr: '(x*x*x*x + x*x*x)/(x*x*x*x - 3*x*x - 4)',
          color: '#38bdf8',
          domain: [3, 10],
          lineWidth: 2.8,
        },
        {
          id: 'rac-ext',
          label: 'f(x) fuera de [3; 10]',
          expr: 'abs(x - 2) > 0.05 ? (x*x*x*x + x*x*x)/(x*x*x*x - 3*x*x - 4) : NaN',
          color: '#94a3b8',
          dashed: true,
          domain: [2.1, 3],
          lineWidth: 1.6,
        },
      ],
      asymptotes: [{ type: 'vertical', value: 2, label: 'A.V. x = 2 ∉ [3;10]', color: '#f472b6' }],
      points: [
        { x: 3, y: 108 / 50, label: 'f(3) = 54/25 = 2,16', style: 'closed', color: '#34d399' },
        { x: 10, y: 11000 / 9696, label: 'f(10) ≈ 1,134', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Garantía de existencia de extremos absolutos de una función racional sobre un intervalo cerrado y acotado verificando que sus polos queden fuera del intervalo.',
      referenceSystem:
        'Factorización bicuadrática $x^4 - 3x^2 - 4 = (x^2 - 4)(x^2 + 1)$ y Teorema de Weierstrass en $[3; 10]$.',
      roadmap:
        'Hallar los ceros del denominador $Q(x)$ y armar cuadro de signos $\\to$ comprobar $\\{-2, 2\\} \\cap [3; 10] = \\emptyset$ $\\to$ verificar las hipótesis de Weierstrass y concluir existencia.',
    },
    glossary: [
      {
        symbol: '\\Dom(f)',
        name: 'Dominio natural de f',
        description: 'Todos los reales excepto las dos raíces reales del denominador (±2).',
        value: '\\R - \\{-2; 2\\}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Factorización del Denominador y Dominio de f',
        explanation:
          'Por álgebra de funciones continuas, el cociente de polinomios $f(x) = \\frac{P(x)}{Q(x)}$ es continuo en todo punto donde $Q(x) \\ne 0$. Factorizamos $Q(x)$ como bicuadrática ($u = x^2$):',
        formulaKatex:
          'Q(x) = x^4 - 3x^2 - 4 = (x^2 - 4)(x^2 + 1) = (x - 2)(x + 2)(x^2 + 1)',
        substitutionKatex:
          'Q(x) = 0 \\iff x = 2 \\; \\lor \\; x = -2 \\quad (\\text{pues } x^2 + 1 \\ge 1 > 0 \\; \\forall x \\in \\R)',
        resultKatex: '\\Dom(f) = \\R - \\{-2; 2\\}',
      },
      {
        stepNumber: 2,
        title: 'Cuadro de Signos de Q(x) y Continuidad en [3; 10]',
        explanation:
          'Construimos la tabla de signos de $Q(x)$ por intervalos y observamos que el intervalo cerrado $[3; 10]$ está íntegramente contenido en $(2; +\\infty)$, donde $Q(x) > 0$ no se anula jamás:',
        formulaKatex:
          '\\begin{array}{c|ccccc} x & (-\\infty; -2) & -2 & (-2; 2) & 2 & (2; +\\infty) \\\\ \\hline Q(x)=x^4-3x^2-4 & + & 0 & - & 0 & + \\\\ f(x) & \\text{continua} & \\nexists & \\text{continua} & \\nexists & \\text{continua} \\end{array}',
        resultKatex: '[3; 10] \\subset (2; +\\infty) \\subset \\Dom(f) \\implies f \\text{ es continua en } [3; 10]',
      },
      {
        stepNumber: 3,
        title: 'Aplicación del Teorema de Weierstrass',
        explanation:
          'Verificamos formalmente las hipótesis del Teorema de Weierstrass sobre $[3; 10]$ (en TP 3 afirmamos la existencia de extremos absolutos; su cálculo analítico exacto corresponde a prácticas posteriores):',
        theoremName: 'Teorema de Weierstrass',
        hypotheses: [
          {
            label: 'Intervalo cerrado y acotado',
            conditionKatex: '[3; 10] \\text{ es cerrado y acotado}',
            verified: true,
            justification: 'Los extremos x = 3 y x = 10 están incluidos y son finitos.',
          },
          {
            label: 'Continuidad en todo el intervalo cerrado',
            conditionKatex: 'f \\in C([3; 10])',
            verified: true,
            justification: 'Ningún punto de discontinuidad (±2) pertenece a [3; 10], y f es cociente de polinomios continuos.',
          },
        ],
        formulaKatex: '\\exists x_m, x_M \\in [3; 10] : \\; f(x_m) \\le f(x) \\le f(x_M) \\quad \\forall x \\in [3; 10]',
        resultKatex: '\\text{Sí: tiene máximo y mínimo absolutos en } [3; 10] \\text{ por el Teorema de Weierstrass}',
      },
    ],
    referenceFormula: {
      title: 'Teorema de Weierstrass y Continuidad de Funciones Racionales',
      formula: 'f(x) = \\frac{P(x)}{Q(x)} \\text{ continua en } [a; b] \\iff Q(x) \\ne 0 \\; \\forall x \\in [a; b]',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Responder que no tiene extremos sin factorizar el denominador',
        explanation:
          'Aunque $f$ tiene dos asíntotas verticales en $x = \\pm 2$, ambas quedan fuera de $[3; 10]$, por lo que sobre $[3; 10]$ la función es perfectamente continua y acotada.',
        mistakeType: 'Omisión de Análisis de Dominio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el TP 3, cuando una pregunta pide "¿tiene máximo y mínimos absolutos?" sobre un intervalo cerrado, basta y sobra con demostrar que cumple Weierstrass; no intenten aún calcular los valores extremos con técnicas de TP 4.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-24',
        author: 'Lucas B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Qué habría pasado si el intervalo pedido hubiera sido $[1; 10]$?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'En $[1; 10]$ estaría incluido $x = 2$, donde $f$ tiene una asíntota vertical ($\\lim_{x\\to 2^+} f(x) = +\\infty$ y $\\lim_{x\\to 2^-} f(x) = -\\infty$), así que $f$ no sería continua ni acotada y no tendría extremos globales.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Sí, tiene máximo y mínimo absolutos en $[3; 10]$ porque $f$ es continua en $[3; 10]$ (sus discontinuidades $\\pm 2 \\notin [3; 10]$) y verifica el Teorema de Weierstrass.',
      katex: '\\text{Sí, existen máximo y mínimo absolutos en } [3; 10] \\text{ (Teorema de Weierstrass)}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 25: ACOTACIÓN Y EXTREMOS GLOBALES (5 CASOS)
  // =========================================================================
  {
    id: 'am1-tp3-25',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 25,
    title: 'Problema 25: Acotación y Extremos Globales en Cinco Funciones',
    shortTitle: 'Acotación y extremos en 5 casos',
    shortSummary:
      'Analizar si cinco funciones están acotadas en el intervalo dado y si alcanzan máximo y mínimo globales (Weierstrass, asíntotas y supremo/ínfimo).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 25 (Práctica 3)',
    difficulty: 'Típico de Parcial',
    tags: ['Acotación', 'Teorema de Weierstrass', 'Supremo e Ínfimo', 'Extremos Globales'],
    statement: `Analizar si cada una de las funciones está o no acotada en el intervalo que se indica a continuación. ¿Cuál alcanza máximo y mínimo global? Justificar cada una de las respuestas.

a) $f(x) = \\frac{1}{1 - x^2}$ en $\\left[-4, -\\frac{3}{2}\\right]$   b) $f(x) = \\frac{1}{1 - x^2}$ en $\\left[-\\frac{3}{2}, -\\frac{1}{2}\\right]$

c) $g(x) = \\ln x$ en $(0, 1)$   d) $h(x) = e^{-x}$ en $\\R$   e) $m(x) = e^{-\\frac{1}{x^2}}$ en $\\R$`,
    initialData: [
      {
        label: 'Polos de 1/(1 − x²)',
        symbol: '1 - x^2 = 0',
        value: 'x = \\pm 1',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'El polo $x = -1$ queda fuera de $[-4; -3/2]$ en a), pero cae dentro de $[-3/2; -1/2]$ en b), rompiendo la acotación.',
        mentionInStatement: '\\frac{1}{1 - x^2}',
      },
      {
        label: 'Cota exponencial en e)',
        symbol: '-\\frac{1}{x^2}',
        value: '< 0 \\quad (x \\ne 0)',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Al ser el exponente estrictamente negativo, $0 < e^{-1/x^2} < 1$, lo que acota a $m(x)$ entre $0$ y $1$ sin alcanzarlos.',
        mentionInStatement: 'e^{-\\frac{1}{x^2}}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comparación de Acotación: 1/(1−x²), ln(x) y e^(−1/x²)',
      subtitle: 'm(x) = e^(−1/x²) está acotada en (0; 1) sin alcanzar sus cotas; 1/(1−x²) explota en x = −1',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4.2, 3],
      yRange: [-4, 4],
      probeInitial: -2,
      curves: [
        {
          id: 'f-1-x2',
          label: 'a/b) f(x) = 1/(1 - x²)',
          expr: 'abs(1 - x*x) > 0.02 ? 1/(1 - x*x) : NaN',
          color: '#38bdf8',
          lineWidth: 2.3,
        },
        {
          id: 'g-ln',
          label: 'c) g(x) = ln(x) en (0; 1)',
          expr: 'x > 0.01 ? ln(x) : NaN',
          color: '#fbbf24',
          domain: [0.01, 1],
          lineWidth: 2.3,
        },
        {
          id: 'm-exp',
          label: 'e) m(x) = e^(-1/x²)',
          expr: 'abs(x) > 0.02 ? exp(-1/(x*x)) : NaN',
          color: '#34d399',
          lineWidth: 2.5,
        },
      ],
      asymptotes: [
        { type: 'vertical', value: -1, label: 'A.V. x = -1', color: '#f472b6' },
        { type: 'horizontal', value: 1, label: 'y = 1 (supremo m)', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Distinción entre acotación (existencia de cotas finitas superior e inferior) y existencia de extremos globales (que el supremo y el ínfimo pertenezcan a la imagen de la función).',
      referenceSystem:
        'Cuadro comparativo por casos usando Weierstrass para compactos, límites en polos/extremos abiertos y propiedades de monotonía de $\\ln x$ y $e^u$.',
      roadmap:
        'Aplicar Weierstrass en a) $\\to$ detectar polo $x = -1$ en b) $\\to$ analizar extremos abiertos en c) $\\to$ evaluar $\\pm\\infty$ en d) $\\to$ acotar $0 < e^{-1/x^2} < 1$ en e) y resumir en tabla.',
    },
    glossary: [
      {
        symbol: '\\text{Acotada}',
        name: 'Función acotada en I',
        description: 'Existe K > 0 tal que |f(x)| ≤ K para todo x ∈ I.',
        value: '\\text{Sí en a) y e)}',
        colorKey: 'velocity',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): f(x) = 1/(1 − x²) en [−4; −3/2]',
        questionPrompt: 'Analizar acotación y extremos globales de 1/(1−x²) en [−4, −3/2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Weierstrass en [−4; −3/2]',
            explanation:
              'Las únicas raíces del denominador $1 - x^2 = 0$ son $x = \\pm 1$, y ninguna pertenece a $[-4; -3/2]$. Por lo tanto, $f$ verifica el Teorema de Weierstrass:',
            theoremName: 'Teorema de Weierstrass',
            hypotheses: [
              {
                label: 'Intervalo cerrado y acotado',
                conditionKatex: '[-4; -3/2] \\text{ es compacto}',
                verified: true,
                justification: 'Ambos extremos son finitos y están incluidos.',
              },
              {
                label: 'Continuidad en [−4; −3/2]',
                conditionKatex: '1 - x^2 \\ne 0 \\; \\forall x \\in [-4; -3/2]',
                verified: true,
                justification: 'Para x ∈ [−4; −3/2] se cumple x² ≥ 9/4 > 1, luego 1 − x² ≤ −5/4 < 0.',
              },
            ],
            formulaKatex: '\\text{Por Weierstrass: } f \\text{ está acotada y alcanza Máx y Mín globales en } [-4; -3/2]',
            resultKatex: '\\text{Acotada; tiene máximo y mínimo globales (Weierstrass)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): f(x) = 1/(1 − x²) en [−3/2; −1/2]',
        questionPrompt: 'Analizar acotación y extremos globales de 1/(1−x²) en [−3/2, −1/2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Singularidad Interior en x = −1',
            explanation:
              'El punto $x = -1$ pertenece al interior del intervalo $[-3/2; -1/2]$ y anula el denominador. Al acercarnos a $-1$ por ambos lados la función diverge sin cota:',
            formulaKatex:
              '\\lim_{x \\to (-1)^-} \\frac{1}{1 - x^2} = -\\infty \\quad ; \\quad \\lim_{x \\to (-1)^+} \\frac{1}{1 - x^2} = +\\infty',
            resultKatex: '\\text{No acotada (ni superior ni inferiormente); no tiene máximo ni mínimo globales}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): g(x) = ln x en (0; 1)',
        questionPrompt: 'Analizar acotación y extremos globales de ln(x) en (0, 1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Comportamiento en los Extremos Abiertos 0⁺ y 1⁻',
            explanation:
              'Para $x \\in (0; 1)$ la función $g(x) = \\ln x$ es estrictamente creciente y negativa ($\\ln x < 0$). Al acercarnos a $0^+$ tiende a $-\\infty$ (no está acotada inferiormente ni tiene mínimo). Al acercarnos a $1^-$ tiende a $0$, por lo que está acotada superiormente (su supremo es $0$), pero como $1 \\notin (0; 1)$ dicho valor $0$ no se alcanza dentro del intervalo abierto:',
            formulaKatex:
              '\\lim_{x \\to 0^+} \\ln x = -\\infty \\quad ; \\quad \\ln x < 0 \\; \\forall x \\in (0; 1) \\quad ; \\quad \\lim_{x \\to 1^-} \\ln x = 0',
            resultKatex: '\\text{No acotada inferiormente; acotada superiormente (supremo } 0 \\text{ no alcanzado, sin máximo ni mínimo en } (0;1)\\text{)}',
            didacticNotes: [
              'Nota sobre la guía impresa: en la sección de respuestas de la guía figura "Tiene máximo M = 0", lo cual solo sería válido si el intervalo dado fuera semiabierto (0; 1]. En el abierto (0; 1), 0 es el supremo pero no es máximo porque g(x) < 0 para todo x ∈ (0; 1).',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): h(x) = e^{−x} en R',
        questionPrompt: 'Analizar acotación y extremos globales de e^{−x} en R.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites en ±∞ y Positividad Estricta',
            explanation:
              'Como $e^{-x} > 0$ para todo $x \\in \\R$ y $\\lim_{x\\to +\\infty} e^{-x} = 0$, la función está acotada inferiormente (ínfimo $0$, no alcanzado, luego sin mínimo). Cuando $x \\to -\\infty$, $e^{-x} \\to +\\infty$, por lo que no está acotada superiormente (sin máximo):',
            formulaKatex: '\\lim_{x \\to -\\infty} e^{-x} = +\\infty \\quad ; \\quad e^{-x} > 0 \\; \\forall x \\in \\R \\; \\land \\; \\lim_{x \\to +\\infty} e^{-x} = 0',
            resultKatex: '\\text{No acotada superiormente; no tiene máximo ni mínimo globales}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): m(x) = e^{−1/x²} en R − {0}',
        questionPrompt: 'Analizar acotación y extremos globales de e^{−1/x²} en su dominio.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotación entre 0 y 1 sin Alcanzar Extremos',
            explanation:
              'Para todo $x \\ne 0$, $-\\frac{1}{x^2} < 0$, luego $0 < e^{-1/x^2} < e^0 = 1$: la función está acotada en todo su dominio $\\R - \\{0\\}$. Además $\\lim_{x\\to 0} e^{-1/x^2} = 0$ (ínfimo $0$ no alcanzado) y $\\lim_{x\\to\\pm\\infty} e^{-1/x^2} = 1$ (supremo $1$ no alcanzado). Resumimos los cinco casos:',
            formulaKatex:
              '\\begin{array}{c|ccc} \\text{Caso} & \\text{Acotada} & \\text{Máximo global} & \\text{Mínimo global} \\\\ \\hline a) \\; 1/(1-x^2) \\text{ en } [-4;-3/2] & \\text{Sí} & \\text{Sí (Weierstrass)} & \\text{Sí (Weierstrass)} \\\\ b) \\; 1/(1-x^2) \\text{ en } [-3/2;-1/2] & \\text{No} & \\text{No} & \\text{No} \\\\ c) \\; \\ln x \\text{ en } (0;1) & \\text{Solo sup.} & \\text{No (supremo } 0\\text{)} & \\text{No} \\\\ d) \\; e^{-x} \\text{ en } \\R & \\text{Solo inf.} & \\text{No} & \\text{No} \\\\ e) \\; e^{-1/x^2} \\text{ en } \\R-\\{0\\} & \\text{Sí } (0 < m < 1) & \\text{No (supremo } 1\\text{)} & \\text{No (ínfimo } 0\\text{)} \\end{array}',
            resultKatex: '\\text{Acotada en } (0; 1), \\text{ pero no alcanza máximo ni mínimo globales}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acotación vs Existencia de Extremos Globales',
      formula: 'f \\text{ acotada} \\iff \\exists K > 0 : |f(x)| \\le K \\quad (\\text{no garantiza que } \\sup \\text{ o } \\inf \\text{ se alcancen})',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Concluir que una función acotada siempre tiene máximo y mínimo',
        explanation:
          'El caso e) $m(x) = e^{-1/x^2}$ demuestra lo contrario: $0 < m(x) < 1$ está acotada en todo su dominio, pero no alcanza ni $0$ ni $1$ porque el dominio no es un intervalo cerrado y acotado.',
        mistakeType: 'Error Conceptual sobre Weierstrass',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Distingan siempre con precisión entre *supremo/ínfimo* y *máximo/mínimo*: un valor es máximo solo si además de ser cota superior pertenece a la imagen $\\Imf(f)$ dentro del intervalo dado.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-25',
        author: 'Valentín R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso e) $m(x)$ está definida en $x = 0$?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, porque $1/x^2$ exige $x \\ne 0$. Aunque el enunciado escribe "en $\\R$", se entiende en su dominio natural $\\R - \\{0\\}$. Si se la redefiniera con $m(0) = 0$, entonces sí alcanzaría mínimo $0$ en $x = 0$, pero seguiría sin máximo.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Acotada, tiene Máx y Mín (Weierstrass); b) No acotada; c) No acotada inferiormente (supremo $0$ no alcanzado en $(0;1)$); d) No acotada superiormente, sin extremos; e) Acotada ($0 < m < 1$), sin máximo ni mínimo.',
      katex: 'a)\\,\\text{Acotada, Máx y Mín} \\; ; \\; b)\\,\\text{No acot.} \\; ; \\; c)\\,\\text{No acot. inf.} \\; ; \\; d)\\,\\text{No acot. sup.} \\; ; \\; e)\\,\\text{Acotada (sin Máx/Mín)}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: TEOREMA DE BOLZANO — HIPÓTESIS VS RAÍCES
  // =========================================================================
  {
    id: 'am1-tp3-26',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 26,
    title: 'Problema 26: Hipótesis del Teorema de Bolzano vs Existencia de Raíces',
    shortTitle: 'Bolzano: hipótesis vs raíces',
    shortSummary:
      'Analizar hipótesis de Bolzano y raíces de una función por tramos en [1, 4] y de h(x) = 5/(2 − cos²x) − 4 en [0; 2π], aclarando que Bolzano es condición suficiente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 26 (Práctica 3)',
    difficulty: 'Típico de Parcial',
    tags: ['Teorema de Bolzano', 'Condición Suficiente', 'Raíces Trigonométricas'],
    statement: `a) Sea $f(x) = \\begin{cases} x & \\text{si } x \\le 2 \\\\ -x + 3 & \\text{si } x > 2 \\end{cases}$
a1) Analizar si $f$ verifica las hipótesis del teorema de Bolzano en $[1, 4]$.
a2) Hallar las raíces de $f(x)$ en $[1, 4]$. ¿Hay contradicción con la respuesta de a1)?

b) Sean $f(x) = \\cos x$ y $g(x) = \\frac{5}{2 - x^2} - 4$, determinar las raíces de $h(x) = (g \\circ f)(x)$ en el intervalo $[0; 2\\pi]$. ¿Cumple la función $h$ con las hipótesis del Teorema de Bolzano en el intervalo dado? ¿La respuesta obtenida sobre las raíces es coherente con lo que establece el teorema? Justificar.`,
    initialData: [
      {
        label: 'Función por tramos del inciso a)',
        symbol: 'f(x)',
        value: 'x \\; (x\\le 2); \\; -x+3 \\; (x>2)',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Presenta salto finito en $x = 2 \\in (1; 4)$ ($2 \\ne 1$), violando la hipótesis de continuidad pese a tener $f(1)\\cdot f(4) < 0$ y una raíz en $x = 3$.',
        mentionInStatement: 'f(x)',
      },
      {
        label: 'Función compuesta del inciso b)',
        symbol: 'h(x) = g(f(x))',
        value: '\\frac{5}{2 - \\cos^2 x} - 4',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Es continua en $[0; 2\\pi]$ (pues $2 - \\cos^2 x \\ge 1 > 0$), pero $h(0) = h(2\\pi) = 1 > 0$ tienen igual signo.',
        mentionInStatement: 'h(x) = (g \\circ f)(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Inciso b): h(x) = 5/(2 − cos²x) − 4 en [0; 2π]',
      subtitle: 'h(0) = h(2π) = 1 > 0 (falla cambio de signo en extremos), pero tiene 4 raíces interiores',
      xLabel: 'x (rad)',
      yLabel: 'h(x)',
      xRange: [0, 6.3],
      yRange: [-2, 1.5],
      probeInitial: 1,
      curves: [
        {
          id: 'h-compuesta',
          label: 'h(x) = 5/(2 - cos²x) - 4',
          expr: '5/(2 - cos(x)*cos(x)) - 4',
          color: '#38bdf8',
          domain: [0, 2 * Math.PI],
          lineWidth: 2.5,
        },
      ],
      points: [
        { x: Math.PI / 6, y: 0, label: 'π/6', style: 'closed', color: '#34d399' },
        { x: (5 * Math.PI) / 6, y: 0, label: '5π/6', style: 'closed', color: '#34d399' },
        { x: (7 * Math.PI) / 6, y: 0, label: '7π/6', style: 'closed', color: '#34d399' },
        { x: (11 * Math.PI) / 6, y: 0, label: '11π/6', style: 'closed', color: '#34d399' },
        { x: 0, y: 1, label: 'h(0) = 1 > 0', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Comprensión lógica del Teorema de Bolzano como implicación ($\\implies$) y no equivalencia ($\\iff$): cuando falla la continuidad (inciso a) o el cambio de signo en extremos (inciso b), el teorema no es aplicable, pero igualmente pueden existir raíces.',
      referenceSystem:
        'Checklist formal de las hipótesis de Bolzano ($f$ continua en $[a; b]$ y $f(a)\\cdot f(b) < 0$) combinado con resolución algebraica/trigonométrica de raíces.',
      roadmap:
        'Verificar hipótesis de Bolzano en a1) $\\to$ hallar raíces en a2) y explicar ausencia de contradicción $\\to$ resolver $h(x) = 0$ en $[0; 2\\pi]$ en b) y chequear hipótesis de Bolzano.',
    },
    glossary: [
      {
        symbol: 'H \\implies T',
        name: 'Implicación suficiente (Bolzano)',
        description: 'Si se cumplen las hipótesis, existe al menos una raíz; si no se cumplen, el teorema no decide.',
        value: '\\text{No es } \\iff',
        colorKey: 'force',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a1',
        title: 'Inciso a1): Verificación de Hipótesis de Bolzano en [1; 4]',
        questionPrompt: 'Analizar si f(x) verifica las hipótesis del Teorema de Bolzano en [1, 4].',
        steps: [
          {
            stepNumber: 1,
            title: 'Chequeo de Continuidad en x = 2 y Signo en Extremos',
            explanation:
              'Analizamos el punto de empalme $x = 2 \\in (1; 4)$: $\\lim_{x\\to 2^-} f(x) = 2 = f(2)$, pero $\\lim_{x\\to 2^+} f(x) = -2 + 3 = 1 \\ne 2$. Luego $f$ presenta una discontinuidad esencial de 1ª especie con salto finito en $x = 2$:',
            theoremName: 'Teorema de Bolzano',
            hypotheses: [
              {
                label: 'Continuidad en el intervalo cerrado [1; 4]',
                conditionKatex: 'f \\in C([1; 4])',
                verified: false,
                justification: 'Falla en x = 2 ∈ (1; 4) porque lim_{x→2−} f(x) = 2 ≠ 1 = lim_{x→2+} f(x).',
              },
              {
                label: 'Signos opuestos en los extremos',
                conditionKatex: 'f(1) \\cdot f(4) < 0',
                verified: true,
                justification: 'f(1) = 1 > 0 y f(4) = −4 + 3 = −1 < 0, luego f(1)·f(4) = −1 < 0.',
              },
            ],
            formulaKatex: '\\lim_{x \\to 2^-} f(x) = 2 \\ne 1 = \\lim_{x \\to 2^+} f(x)',
            resultKatex: '\\text{No verifica las hipótesis de Bolzano en } [1; 4]',
          },
        ],
      },
      {
        letter: 'a2',
        title: 'Inciso a2): Raíces en [1; 4] y Coherencia Lógica',
        questionPrompt: 'Hallar las raíces de f(x) en [1, 4] y justificar si hay contradicción con a1).',
        steps: [
          {
            stepNumber: 1,
            title: 'Búsqueda por Tramos y Ausencia de Contradicción',
            explanation:
              'En $[1; 2]$, $f(x) = x \\ge 1 > 0$ no tiene raíces. En $(2; 4]$, $-x + 3 = 0 \\iff x = 3 \\in (2; 4]$. No hay ninguna contradicción con a1): el Teorema de Bolzano brinda una condición suficiente ($\\text{hipótesis} \\implies \\exists \\text{ raíz}$), no necesaria. Al no cumplirse las hipótesis, el teorema no garantiza raíz, pero tampoco impide que exista:',
            formulaKatex: 'x \\in (2; 4]: \\; -x + 3 = 0 \\iff x = 3',
            resultKatex: '\\text{Raíz: } x = 3 \\; ; \\quad \\text{No hay contradicción}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Raíces y Hipótesis de Bolzano para h = g ∘ f en [0; 2π]',
        questionPrompt: 'Determinar las raíces de h(x) = 5/(2 − cos²x) − 4 en [0; 2π] y verificar Bolzano.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de las Cuatro Raíces en [0; 2π]',
            explanation:
              'Componemos $h(x) = g(f(x)) = \\frac{5}{2 - \\cos^2 x} - 4$. Como $0 \\le \\cos^2 x \\le 1$, el denominador $2 - \\cos^2 x \\in [1; 2]$ nunca se anula. Igualamos a cero:',
            formulaKatex:
              '\\frac{5}{2 - \\cos^2 x} - 4 = 0 \\iff \\frac{5}{2 - \\cos^2 x} = 4 \\iff 5 = 8 - 4\\cos^2 x \\iff \\cos^2 x = \\frac{3}{4}',
            substitutionKatex:
              '|\\cos x| = \\frac{\\sqrt{3}}{2} \\implies \\begin{cases} \\cos x = \\frac{\\sqrt{3}}{2} \\implies x = \\frac{\\pi}{6}, \\; \\frac{11\\pi}{6} \\\\ \\cos x = -\\frac{\\sqrt{3}}{2} \\implies x = \\frac{5\\pi}{6}, \\; \\frac{7\\pi}{6} \\end{cases}',
            resultKatex: '\\text{Raíces en } [0; 2\\pi]: \\; \\left\\{\\frac{\\pi}{6}; \\; \\frac{5\\pi}{6}; \\; \\frac{7\\pi}{6}; \\; \\frac{11\\pi}{6}\\right\\}',
          },
          {
            stepNumber: 2,
            title: 'Chequeo de Hipótesis de Bolzano para h en [0; 2π]',
            explanation:
              'Verificamos las dos hipótesis sobre $[0; 2\\pi]$:',
            theoremName: 'Teorema de Bolzano',
            hypotheses: [
              {
                label: 'Continuidad de h en [0; 2π]',
                conditionKatex: 'h \\in C([0; 2\\pi])',
                verified: true,
                justification: 'cos(x) es continua en R y 2 − cos²(x) ≥ 1 > 0 en todo [0; 2π].',
              },
              {
                label: 'Signos opuestos en los extremos',
                conditionKatex: 'h(0) \\cdot h(2\\pi) < 0',
                verified: false,
                justification: 'h(0) = 5/(2−1) − 4 = 1 > 0 y h(2π) = 5/(2−1) − 4 = 1 > 0, luego h(0)·h(2π) = 1 > 0.',
              },
            ],
            formulaKatex: 'h(0) = 1 > 0 \\quad \\land \\quad h(2\\pi) = 1 > 0',
            resultKatex: '\\text{No cumple las hipótesis en } [0; 2\\pi]; \\text{ sí es coherente (Bolzano es condición suficiente, no necesaria)}',
            keyTakeaway:
              'Que f(a) y f(b) tengan igual signo solo indica que puede haber cero o una cantidad par de raíces interiores (aquí hay 4), nunca que no haya raíces.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Teorema de Bolzano (Condición Suficiente)',
      formula: 'f \\in C([a; b]) \\land f(a)\\cdot f(b) < 0 \\implies \\exists c \\in (a; b) : f(c) = 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Escribir Bolzano con doble implicación (⟺)',
        explanation:
          'Tal como advierte la fe de erratas del Canon UTN FRBA, Bolzano es una implicación ($\\implies$), nunca una equivalencia ($\\iff$): que fallen las hipótesis no implica ausencia de raíces.',
        mistakeType: 'Error Lógico (Fe de Erratas)',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso b), si quisiéramos detectar las raíces usando Bolzano, deberíamos particionar $[0; 2\\pi]$ en subintervalos convenientes donde sí cambie de signo, como $[0; \\pi/2]$, $[\\pi/2; \\pi]$, $[\\pi; 3\\pi/2]$ y $[3\\pi/2; 2\\pi]$ (donde $h(\\pi/2) = -3/2 < 0$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-26',
        author: 'Nadia G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo justifico rápido que $\\frac{5}{2 - \\cos^2 x}$ nunca tiene denominador cero?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Como $-1 \\le \\cos x \\le 1$, al elevar al cuadrado queda $0 \\le \\cos^2 x \\le 1$, de donde $1 \\le 2 - \\cos^2 x \\le 2$. Así el denominador siempre vale al menos $1$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a1) No (discontinua en $x=2$); a2) $x = 3$ (no hay contradicción). b) Raíces $\\{\\pi/6; 5\\pi/6; 7\\pi/6; 11\\pi/6\\}$; no cumple cambio de signo en $[0; 2\\pi]$, pero es coherente porque Bolzano no es condición necesaria.',
      katex: 'a1)\\,\\text{No}, \\; a2)\\,x=3 \\quad ; \\quad b)\\,\\left\\{\\frac{\\pi}{6};\\frac{5\\pi}{6};\\frac{7\\pi}{6};\\frac{11\\pi}{6}\\right\\}, \\; \\text{no verifica Bolzano en } [0;2\\pi]',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: PARÁMETROS μ Y λ PARA HIPÓTESIS DE BOLZANO EN [1, 5]
  // =========================================================================
  {
    id: 'am1-tp3-27',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 27,
    title: 'Problema 27: Parámetros μ y λ para Verificar Bolzano en [1; 5]',
    shortTitle: 'Parámetros μ y λ para Bolzano',
    shortSummary:
      'Determinar μ y λ para que dos funciones por tramos verifiquen continuidad y cambio de signo del Teorema de Bolzano en [1; 5].',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 27 (Práctica 3)',
    difficulty: 'Típico de Parcial',
    tags: ['Teorema de Bolzano', 'Parámetros de Continuidad', 'Función por Tramos'],
    statement: `Hallar, si existen, los valores de los parámetros $\\mu$ y $\\lambda$ para que la función $h$ verifique las hipótesis del Teorema de Bolzano en el intervalo $[1, 5]$:

a) $h(x) = \\begin{cases} 2 + \\lambda x^3 & ; \\; x > 3 \\\\ 2 - x^2 & ; \\; 1 \\le x \\le 3 \\\\ \\mu x & ; \\; x < 1 \\end{cases}$

b) $h(x) = \\begin{cases} 2\\mu^2 - \\lambda^2 x & \\text{si } x > 2 \\\\ x^3 - 4x & \\text{si } x \\le 2 \\end{cases}$`,
    initialData: [
      {
        label: 'Intervalo de Bolzano',
        symbol: '[a; b]',
        value: '[1; 5]',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Exige continuidad en todos los puntos de $[1; 5]$ (con punto de empalme interior $x = 3$ en a) y $x = 2$ en b)) y signos opuestos entre $h(1)$ y $h(5)$.',
        mentionInStatement: '[1, 5]',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Inciso a): Empalme Continuo con μ = 1 y λ = −1/3 en [1; 5]',
      subtitle: 'h(1) = 1 > 0, empalme en (3; −7) y h(5) = −119/3 ≈ −39,67 < 0',
      xLabel: 'x',
      yLabel: 'h(x)',
      xRange: [0, 5.5],
      yRange: [-42, 6],
      probeInitial: 3,
      curves: [
        {
          id: 'h-a-completa',
          label: 'h(x) continua con μ = 1, λ = -1/3',
          expr: 'x > 3 ? (2 - (x*x*x)/3) : (x >= 1 ? (2 - x*x) : x)',
          color: '#38bdf8',
          domain: [0, 5.5],
          lineWidth: 2.5,
        },
      ],
      points: [
        { x: 1, y: 1, label: 'h(1) = 1 > 0', style: 'closed', color: '#34d399' },
        { x: 3, y: -7, label: 'Empalme (3; -7)', style: 'closed', color: '#fbbf24' },
        { x: 5, y: -119 / 3, label: 'h(5) = -119/3 < 0', style: 'closed', color: '#f87171' },
      ],
    },
    strategy: {
      phenomenon:
        'Ajuste simultáneo de parámetros reales para satisfacer las dos condiciones de Bolzano: continuidad en los puntos de empalme del intervalo y cambio de signo en los extremos $h(1)$ y $h(5)$.',
      referenceSystem:
        'Continuidad puntual por igualación de límites laterales al valor de la función, y desigualdad $h(1) \\cdot h(5) < 0$.',
      roadmap:
        'En a) igualar laterales en $x = 3$ (y en $x = 1$ para continuidad global) y comprobar $h(1)\\cdot h(5) < 0$ $\\to$ en b) igualar laterales en $x = 2$ para hallar $\\mu^2 = \\lambda^2$ y probar que $h(5) \\le 0$ tiene el mismo signo que $h(1) = -3$.',
    },
    glossary: [
      {
        symbol: '\\mu, \\lambda',
        name: 'Parámetros reales',
        description: 'Constantes a ajustar para lograr continuidad y cambio de signo en [1; 5].',
        value: 'a) \\; \\mu=1, \\lambda=-\\frac{1}{3} \\; ; \\; b) \\; \\nexists',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Determinación de μ y λ en h(x)',
        questionPrompt: 'Hallar μ y λ para que h verifique Bolzano en [1, 5].',
        steps: [
          {
            stepNumber: 1,
            title: 'Continuidad en el Punto Interior x = 3 y en x = 1',
            explanation:
              'Cada tramo es polinómico, luego continuo en el interior de su región. En $x = 3 \\in (1; 5)$ exigimos que ambos límites laterales coincidan con $h(3) = 2 - 3^2 = -7$. Además, en $x = 1$ (extremo izquierdo de $[1; 5]$), la continuidad sobre el cerrado $[1; 5]$ requiere continuidad por derecha ($\\lim_{x\\to 1^+} h(x) = 1 = h(1)$, válida para todo $\\mu$), pero si se pide continuidad de $h$ también por izquierda en $x = 1$ (criterio de la guía oficial), igualamos $\\lim_{x\\to 1^-} h(x) = h(1)$:',
            formulaKatex:
              '\\begin{aligned} x=3: &\\; \\lim_{x\\to 3^+} (2 + \\lambda x^3) = 2 + 27\\lambda = -7 = \\lim_{x\\to 3^-} (2 - x^2) \\implies 27\\lambda = -9 \\implies \\lambda = -\\frac{1}{3} \\\\ x=1: &\\; \\lim_{x\\to 1^-} (\\mu x) = \\mu = 1 = h(1) \\implies \\mu = 1 \\end{aligned}',
            resultKatex: '\\mu = 1 \\quad ; \\quad \\lambda = -\\frac{1}{3}',
          },
          {
            stepNumber: 2,
            title: 'Verificación de Hipótesis de Bolzano en [1; 5]',
            explanation:
              'Comprobamos las dos hipótesis con $\\lambda = -\\frac{1}{3}$ y $\\mu = 1$:',
            theoremName: 'Teorema de Bolzano',
            hypotheses: [
              {
                label: 'Continuidad en [1; 5]',
                conditionKatex: 'h \\in C([1; 5])',
                verified: true,
                justification: 'Con λ = −1/3 los tramos empalman continuamente en x = 3 (−7 = −7), y en x = 1 con μ = 1 empalma en 1.',
              },
              {
                label: 'Cambio de signo en extremos',
                conditionKatex: 'h(1) \\cdot h(5) < 0',
                verified: true,
                justification: 'h(1) = 2 − 1² = 1 > 0 y h(5) = 2 − 125/3 = −119/3 < 0.',
              },
            ],
            formulaKatex: 'h(1) = 1 > 0 \\quad \\land \\quad h(5) = -\\frac{119}{3} < 0',
            resultKatex: '\\mu = 1 \\; , \\quad \\lambda = -\\frac{1}{3}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Imposibilidad de Satisfacer Bolzano en [1; 5]',
        questionPrompt: 'Analizar si existen μ y λ para que el segundo caso verifique Bolzano en [1, 5].',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición de Continuidad en x = 2 ∈ (1; 5)',
            explanation:
              'Cada tramo polinómico es continuo en su dominio abierto. En $x = 2 \\in (1; 5)$ debe cumplirse $\\lim_{x\\to 2^+} h(x) = \\lim_{x\\to 2^-} h(x) = h(2)$:',
            formulaKatex: 'h(2) = 2^3 - 4(2) = 0 \\quad ; \\quad \\lim_{x \\to 2^+} (2\\mu^2 - \\lambda^2 x) = 2\\mu^2 - 2\\lambda^2',
            substitutionKatex: '2\\mu^2 - 2\\lambda^2 = 0 \\iff \\mu^2 = \\lambda^2',
            resultKatex: '\\mu^2 = \\lambda^2 \\text{ (necesario para continuidad en } [1; 5]\\text{)}',
          },
          {
            stepNumber: 2,
            title: 'Incompatibilidad con el Cambio de Signo h(1) · h(5) < 0',
            explanation:
              'Evaluamos $h$ en los extremos de $[1; 5]$ imponiendo la condición de continuidad $\\mu^2 = \\lambda^2$:',
            theoremName: 'Teorema de Bolzano',
            hypotheses: [
              {
                label: 'Continuidad en [1; 5]',
                conditionKatex: '\\mu^2 = \\lambda^2',
                verified: true,
                justification: 'Garantiza el empalme continuo en x = 2.',
              },
              {
                label: 'Cambio de signo h(1) · h(5) < 0',
                conditionKatex: 'h(1) = -3 < 0 \\land h(5) > 0',
                verified: false,
                justification: 'Al sustituir μ² = λ² resulta h(5) = 2λ² − 5λ² = −3λ² ≤ 0, luego h(1)·h(5) = 9λ² ≥ 0.',
              },
            ],
            formulaKatex: 'h(1) = 1^3 - 4(1) = -3 < 0 \\quad ; \\quad h(5) = 2\\mu^2 - 5\\lambda^2 = 2\\lambda^2 - 5\\lambda^2 = -3\\lambda^2 \\le 0',
            resultKatex: '\\text{No existen } \\mu, \\lambda \\in \\R \\text{ que verifiquen ambas hipótesis de Bolzano}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Condición Conjunta de Bolzano en Funciones por Tramos',
      formula: '\\lim_{x\\to c^+} h(x) = \\lim_{x\\to c^-} h(x) = h(c) \\quad \\land \\quad h(a)\\cdot h(b) < 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar verificar la condición de signos h(1)·h(5) < 0 en el inciso b)',
        explanation:
          'Muchos estudiantes igualan en $x = 2$, obtienen $\\mu = \\pm \\lambda$ y concluyen erróneamente que existen infinitos pares, sin comprobar que para todos ellos $h(5) = -3\\lambda^2 \\le 0$ tiene el mismo signo que $h(1) = -3$.',
        mistakeType: 'Verificación Incompleta de Hipótesis',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso a), mencionen siempre que la continuidad estricta en $[1; 5]$ solo usa la rama derecha en $x = 1$, mientras que pedir $\\mu = 1$ surge de asegurar la continuidad completa de $h$ también en $x = 1$ (tal como figura en las respuestas de la guía).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-27',
        author: 'Ezequiel M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Si en b) elegimos $\\lambda = 0$ y $\\mu = 0$, entonces $h(5) = 0$: eso cuenta como cambio de signo?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: las hipótesis de Bolzano exigen $h(1) \\cdot h(5) < 0$ (signos estrictamente opuestos). Con $\\lambda = \\mu = 0$ da $h(5) = 0$ y $h(1) \\cdot h(5) = 0$, aunque de hecho $x = 5$ ya sería raíz.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\mu = 1, \\lambda = -1/3$; b) No existen $\\mu, \\lambda \\in \\R$.',
      katex: 'a) \\; \\mu = 1, \\; \\lambda = -\\frac{1}{3} \\quad ; \\quad b) \\; \\text{No existen}',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: EXISTENCIA DE CERO DE f(x) = cos x − x
  // =========================================================================
  {
    id: 'am1-tp3-28',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 28,
    title: 'Problema 28: Existencia de Raíz de f(x) = cos x − x por Bolzano',
    shortTitle: 'Existencia de cero de cos x − x',
    shortSummary:
      'Demostrar mediante el Teorema de Bolzano sobre [0; π/2] que f(x) = cos x − x admite al menos una raíz real.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 28 (Práctica 3)',
    difficulty: 'Básico',
    tags: ['Teorema de Bolzano', 'Ecuación Trascendente', 'Existencia de Raíces'],
    statement: `¿La función $f(x) = \\cos x - x$ admite al menos un cero? Justificar la respuesta.`,
    initialData: [
      {
        label: 'Función trascendente',
        symbol: 'f(x)',
        value: '\\cos x - x',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'No puede despejarse $x$ algebraicamente en $\\cos x = x$, por lo que la existencia de raíz se demuestra con el Teorema de Bolzano.',
        mentionInStatement: 'f(x) = \\cos x - x',
      },
      {
        label: 'Intervalo de prueba elegido',
        symbol: '[a; b]',
        value: '\\left[0; \\frac{\\pi}{2}\\right]',
        unit: 'rad',
        colorKey: 'optics',
        whyThisData:
          'Permite evaluar exactamente $f(0) = 1 > 0$ y $f(\\pi/2) = -\\pi/2 < 0$ sin calculadora.',
        mentionInStatement: '\\cos x - x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Cero de f(x) = cos(x) − x en [0; π/2]',
      subtitle: 'f(0) = 1 > 0 y f(π/2) = −π/2 < 0 ⇒ existe c ≈ 0,7391 donde cos(c) = c',
      xLabel: 'x (rad)',
      yLabel: 'f(x)',
      xRange: [-0.5, 2],
      yRange: [-2, 1.5],
      probeInitial: 0.74,
      curves: [
        {
          id: 'cos-menos-x',
          label: 'f(x) = cos(x) - x',
          expr: 'cos(x) - x',
          color: '#38bdf8',
          lineWidth: 2.6,
        },
        {
          id: 'eje-x',
          label: 'y = 0',
          expr: '0',
          color: '#94a3b8',
          dashed: true,
          lineWidth: 1.3,
        },
      ],
      points: [
        { x: 0, y: 1, label: 'f(0) = 1 > 0', style: 'closed', color: '#34d399' },
        { x: 0.7391, y: 0, label: 'Raíz c ≈ 0,7391', style: 'critical', color: '#fbbf24' },
        { x: Math.PI / 2, y: -Math.PI / 2, label: 'f(π/2) = -π/2 < 0', style: 'closed', color: '#f87171' },
      ],
    },
    strategy: {
      phenomenon:
        'Prueba de existencia de solución de una ecuación trascendente ($\\cos x = x$) eligiendo un intervalo cerrado $[a; b]$ con evaluación exacta y cambio de signo.',
      referenceSystem:
        'Variable $x$ en radianes sobre $[0; \\pi/2]$; chequeo formal de las hipótesis del Teorema de Bolzano.',
      roadmap:
        'Justificar continuidad en $[0; \\pi/2]$ $\\to$ evaluar $f(0)$ y $f(\\pi/2)$ $\\to$ completar checklist de Bolzano y concluir $\\exists c \\in (0; \\pi/2) : f(c) = 0$.',
    },
    glossary: [
      {
        symbol: 'c',
        name: 'Punto fijo del coseno',
        description: 'Única solución real de cos(x) = x (aproximadamente 0,7391 rad).',
        value: '\\approx 0{,}7391',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Elección del Intervalo [0; π/2] y Evaluación de Signos',
        explanation:
          'Elegimos el intervalo cerrado $[0; \\frac{\\pi}{2}]$ porque en ambos extremos conocemos el valor exacto de $\\cos x$:',
        formulaKatex:
          'f(0) = \\cos(0) - 0 = 1 > 0 \\quad ; \\quad f\\left(\\frac{\\pi}{2}\\right) = \\cos\\left(\\frac{\\pi}{2}\\right) - \\frac{\\pi}{2} = -\\frac{\\pi}{2} < 0',
        resultKatex: 'f(0) \\cdot f\\left(\\frac{\\pi}{2}\\right) = -\\frac{\\pi}{2} < 0',
      },
      {
        stepNumber: 2,
        title: 'Aplicación del Teorema de Bolzano',
        explanation:
          'Comprobamos formalmente ambas hipótesis sobre $[0; \\frac{\\pi}{2}]$:',
        theoremName: 'Teorema de Bolzano',
        hypotheses: [
          {
            label: 'Continuidad en [0; π/2]',
            conditionKatex: 'f \\in C\\left(\\left[0; \\frac{\\pi}{2}\\right]\\right)',
            verified: true,
            justification: 'cos(x) y x son continuas en todo R; su diferencia es continua en R y en particular en [0; π/2].',
          },
          {
            label: 'Signos opuestos en los extremos',
            conditionKatex: 'f(0) \\cdot f\\left(\\frac{\\pi}{2}\\right) < 0',
            verified: true,
            justification: 'f(0) = 1 > 0 y f(π/2) = −π/2 < 0.',
          },
        ],
        formulaKatex: '\\exists c \\in \\left(0; \\frac{\\pi}{2}\\right) : \\; f(c) = \\cos c - c = 0',
        resultKatex: '\\text{Sí: admite al menos un cero en } \\left(0; \\frac{\\pi}{2}\\right)',
        keyTakeaway:
          'Siempre que puedan elegir extremos donde las funciones trigonométricas o logarítmicas valgan 0 o 1 (como 0, π/2, 1, e), evitan depender de calculadora.',
      },
    ],
    referenceFormula: {
      title: 'Existencia de Raíces vía Teorema de Bolzano',
      formula: 'f \\in C([a; b]) \\land f(a)\\cdot f(b) < 0 \\implies \\exists c \\in (a; b) : f(c) = 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Evaluar cos(x) en grados sexagesimales en lugar de radianes',
        explanation:
          'En Análisis Matemático I el argumento de $\\cos x$ está siempre en radianes ($\\cos(90^\\circ)$ corresponde a $\\cos(\\pi/2) = 0$, no a $\\cos(90)$).',
        mistakeType: 'Error de Unidades Angulares',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'También es válido usar el intervalo $[0; 1]$ ($f(0)=1 > 0$ y $f(1) = \\cos 1 - 1 < 0$ porque $\\cos x \\le 1$ y en $1\\text{ rad}$ no alcanza $1$). Sin embargo, $[0; \\pi/2]$ resulta más directo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-28',
        author: 'Bruno L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Hace falta probar que la raíz es única en el problema 28?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, el enunciado solo pregunta si "admite al menos un cero", que es exactamente lo que garantiza el Teorema de Bolzano.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Sí, $f(x) = \\cos x - x$ admite al menos un cero en $(0; \\pi/2)$ por el Teorema de Bolzano ($f$ continua en $[0; \\pi/2]$, $f(0) = 1 > 0$ y $f(\\pi/2) = -\\pi/2 < 0$).',
      katex: '\\text{Sí: } \\exists c \\in \\left(0; \\frac{\\pi}{2}\\right) : \\; \\cos c - c = 0 \\quad (c \\approx 0{,}7391)',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 29: EXISTENCIA, UNICIDAD GRÁFICA Y BISECCIÓN DE ln x = 3 − 2x
  // =========================================================================
  {
    id: 'am1-tp3-29',
    unitId: 'am1-tp3',
    subjectId: 'am1',
    number: 29,
    title: 'Problema 29: Existencia, Unicidad Gráfica y Bisección de ln x = 3 − 2x',
    shortTitle: 'Raíz de ln x = 3 − 2x y bisección',
    shortSummary:
      'Probar existencia de raíz por Bolzano en [1; 2], justificar unicidad gráficamente (ln x creciente vs 3 − 2x decreciente) y aproximar con error < 10⁻¹ por bisección.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 29 (Práctica 3)',
    difficulty: 'Típico de Parcial',
    tags: ['Teorema de Bolzano', 'Método de Bisección', 'Unicidad Gráfica'],
    statement: `a) Demostrar que la ecuación $\\ln x = 3 - 2x$ tiene al menos una raíz. Con un procedimiento gráfico verificar que es única.

b) Hallar una aproximación de la raíz con un error $< 10^{-1}$.`,
    initialData: [
      {
        label: 'Función auxiliar de raíces',
        symbol: 'f(x)',
        value: '\\ln x + 2x - 3',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Los ceros de $f(x)$ en su dominio $(0; +\\infty)$ coinciden exactamente con las soluciones de $\\ln x = 3 - 2x$.',
        mentionInStatement: '\\ln x = 3 - 2x',
      },
      {
        label: 'Tolerancia de aproximación',
        symbol: '\\varepsilon_{\\text{máx}}',
        value: '10^{-1} = 0{,}1',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Fija el número de pasos del Método de Bisección desde $[1; 2]$ hasta lograr un error garantizado menor que $0{,}1$.',
        mentionInStatement: '< 10^{-1}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Intersección Única de y₁ = ln(x) e y₂ = 3 − 2x',
      subtitle: 'ln(x) estrictamente creciente y 3 − 2x estrictamente decreciente ⇒ raíz única c ≈ 1,35',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.2, 3],
      yRange: [-2, 2.5],
      probeInitial: 1.35,
      curves: [
        {
          id: 'curva-ln',
          label: 'y₁ = ln(x) (creciente)',
          expr: 'x > 0 ? ln(x) : NaN',
          color: '#38bdf8',
          domain: [0.2, 3],
          lineWidth: 2.5,
        },
        {
          id: 'recta-dec',
          label: 'y₂ = 3 - 2x (decreciente)',
          expr: '3 - 2*x',
          color: '#34d399',
          lineWidth: 2.5,
        },
      ],
      points: [
        { x: 1.35, y: 0.3, label: 'Intersección c ≈ 1,35', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Combinación de existencia (Teorema de Bolzano sobre $f(x) = \\ln x + 2x - 3$), unicidad geométrica (intersección de una curva estrictamente creciente con una recta estrictamente decreciente) y localización numérica por Bisección.',
      referenceSystem:
        'Semieje positivo $(0; +\\infty)$, intervalo inicial $[1; 2]$ de amplitud $1$, y particiones sucesivas por punto medio $m_k = (a_k + b_k)/2$.',
      roadmap:
        'Aplicar Bolzano a $f$ en $[1; 2]$ $\\to$ justificar intersección única de $\\ln x$ y $3 - 2x$ $\\to$ iterar bisección en $[1; 2]$ hasta intervalo de ancho $0{,}0625 < 0{,}1$.',
    },
    glossary: [
      {
        symbol: 'm_k',
        name: 'Punto medio de bisección',
        description: 'Aproximación de la raíz con cota de error |c − m_k| ≤ (b_k − a_k)/2.',
        value: '1{,}34375 \\; (\\text{cota } \\le 0{,}03125)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Existencia por Bolzano y Unicidad Gráfica',
        questionPrompt: 'Demostrar existencia de al menos una raíz de ln x = 3 − 2x y verificar gráficamente su unicidad.',
        steps: [
          {
            stepNumber: 1,
            title: 'Existencia en [1; 2] mediante Teorema de Bolzano',
            explanation:
              'Definimos $f(x) = \\ln x + 2x - 3$ con dominio $(0; +\\infty)$ y la evaluamos en $[1; 2]$:',
            theoremName: 'Teorema de Bolzano',
            hypotheses: [
              {
                label: 'Continuidad en [1; 2]',
                conditionKatex: 'f \\in C([1; 2])',
                verified: true,
                justification: 'ln(x) es continua en (0; +∞) y 2x − 3 es continua en R; luego su suma es continua en [1; 2] ⊂ (0; +∞).',
              },
              {
                label: 'Signos opuestos en los extremos',
                conditionKatex: 'f(1) \\cdot f(2) < 0',
                verified: true,
                justification: 'f(1) = ln 1 + 2 − 3 = −1 < 0 y f(2) = ln 2 + 4 − 3 = 1 + ln 2 > 0.',
              },
            ],
            formulaKatex: '\\exists c \\in (1; 2) : \\; \\ln c + 2c - 3 = 0 \\iff \\ln c = 3 - 2c',
            resultKatex: '\\text{Existe al menos una raíz } c \\in (1; 2)',
          },
          {
            stepNumber: 2,
            title: 'Unicidad por Procedimiento Gráfico',
            explanation:
              'Graficamos simultáneamente $y_1 = \\ln x$ (estrictamente creciente en $(0; +\\infty)$) e $y_2 = 3 - 2x$ (recta de pendiente negativa $-2$, estrictamente decreciente en $\\R$). Para todo $x \\in (0; c)$ se cumple $\\ln x < \\ln c = 3 - 2c < 3 - 2x$, y para todo $x > c$ se cumple $\\ln x > \\ln c = 3 - 2c > 3 - 2x$. Por lo tanto, ambas curvas se cortan en un único punto:',
            formulaKatex: 'y_1 = \\ln x \\; (\\uparrow \\text{ en } (0; +\\infty)) \\quad \\cap \\quad y_2 = 3 - 2x \\; (\\downarrow \\text{ en } \\R) = \\{(c; \\ln c)\\}',
            resultKatex: '\\text{La raíz } c \\in (1; 2) \\text{ es única}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Aproximación con Error < 10⁻¹ por Método de Bisección',
        questionPrompt: 'Hallar una aproximación de la raíz con error menor que 0,1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Iteraciones de Bisección desde [1; 2]',
            explanation:
              'Partimos del intervalo $[1; 2]$ (donde $f(1) = -1 < 0$ y $f(2) \\approx +1{,}693 > 0$) y dividimos sucesivamente por el punto medio $m_k = \\frac{a_k + b_k}{2}$ conservando el subintervalo con cambio de signo:',
            formulaKatex:
              '\\begin{array}{c|ccccc} k & [a_k; b_k] & m_k & f(m_k) & \\text{Nuevo intervalo} & \\text{Error máx. del punto medio} \\\\ \\hline 1 & [1; 2] & 1{,}5 & +0{,}4055 & [1; 1{,}5] & 0{,}25 \\\\ 2 & [1; 1{,}5] & 1{,}25 & -0{,}2769 & [1{,}25; 1{,}5] & 0{,}125 \\\\ 3 & [1{,}25; 1{,}5] & 1{,}375 & +0{,}0685 & [1{,}25; 1{,}375] & 0{,}0625 < 0{,}1 \\\\ 4 & [1{,}25; 1{,}375] & 1{,}3125 & -0{,}1031 & [1{,}3125; 1{,}375] & 0{,}03125 < 0{,}1 \\end{array}',
            substitutionKatex:
              '\\text{En } [1{,}3125; 1{,}375] \\text{ la longitud total es } 1{,}375 - 1{,}3125 = 0{,}0625 < 0{,}1, \\text{ y su punto medio es } m = 1{,}34375',
            resultKatex: 'c \\approx 1{,}34375 \\; (\\text{o } 1{,}34) \\text{ con error } \\le 0{,}03125 < 10^{-1}',
            keyTakeaway:
              'En cada paso de bisección el intervalo se reduce a la mitad: tras 4 subdivisiones desde ancho 1, incluso la longitud completa del intervalo (0,0625) es menor que 0,1.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Cota de Error del Método de Bisección',
      formula: 'c \\in [a_k; b_k], \\; m_k = \\frac{a_k + b_k}{2} \\implies |c - m_k| \\le \\frac{b - a}{2^{k}}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 11 de 26',
    },
    examTraps: [
      {
        title: 'Elegir x = 0 como extremo izquierdo del intervalo para ln x',
        explanation:
          'El dominio de $\\ln x$ es $(0; +\\infty)$, por lo que $x = 0$ no pertenece al dominio y no puede usarse $[0; 2]$ en Bolzano.',
        mistakeType: 'Error de Dominio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para demostrar unicidad en el TP 3, usen el cruce gráfico de una función estrictamente creciente con una estrictamente decreciente (no hace falta usar herramientas diferenciales para justificar que $\\ln x$ crece y $3 - 2x$ decrece).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp3-29',
        author: 'Julián V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Si paro en el punto medio $1{,}3125$ del intervalo $[1{,}25; 1{,}375]$, el error ya es menor que $0{,}1$?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: como la raíz está en $[1{,}25; 1{,}375]$ de ancho $0{,}125$, cualquier punto dentro de ese intervalo dista de su punto medio $1{,}3125$ a lo sumo $\\frac{0{,}125}{2} = 0{,}0625 < 0{,}1$. Haciendo un paso más hasta $[1{,}3125; 1{,}375]$ garantizás incluso que todo el intervalo mide menos que $0{,}1$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Existe raíz en $(1; 2)$ por Bolzano y es única por intersección de $\\ln x$ (creciente) y $3 - 2x$ (decreciente). b) $c \\approx 1{,}34375$ (o $1{,}34$) con error $< 10^{-1}$.',
      katex: 'c \\in (1{,}3125; \\; 1{,}375) \\implies c \\approx 1{,}34375 \\quad (|e| < 10^{-1})',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
