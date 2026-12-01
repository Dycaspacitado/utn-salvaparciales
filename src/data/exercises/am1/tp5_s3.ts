import { Exercise } from '@/types/exercise';

export const AM1_TP5_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 13: ECUACIONES DIFERENCIALES ORDINARIAS A VARIABLES SEPARABLES
  // =========================================================================
  {
    id: 'am1-tp5-13',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 13,
    title: 'Problema 13: Ecuaciones Diferenciales Ordinarias de Variables Separables',
    shortTitle: 'EDO a variables separables (6 incisos)',
    shortSummary:
      'Resolver seis ecuaciones diferenciales de primer orden separando variables, aplicando sustitución y fracciones simples, y analizando soluciones singulares.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 13 (Práctica 5)',
    difficulty: 'Intermedio',
    tags: ['EDO', 'Variables Separables', 'Soluciones Singulares', 'Fracciones Simples'],
    statement: `Resolver las siguientes ecuaciones diferenciales:

a) $x\\,dy = y\\,dx$

b) $y\\,y' = x\\sen(x^2)$

c) $x\\,y' - y^2 = x\\,y^2$

d) $4x\\,dy - y\\,dx = x^2\\,dy$

e) $y' + 3y = 2$

f) $(1 + x^3)\\,y' = x^2\\,y$`,
    initialData: [
      {
        label: 'Forma separable estándar',
        symbol: 'g(y)\\,dy',
        value: 'f(x)\\,dx',
        unit: 'EDO 1º orden',
        colorKey: 'velocity',
        whyThisData:
          'Permite aislar las variables en miembros opuestos e integrar directamente mediante primitivas elementales.',
        mentionInStatement: 'x\\,dy = y\\,dx',
      },
      {
        label: 'Análisis de soluciones singulares',
        symbol: 'g_0(y)',
        value: '0',
        unit: 'const.',
        colorKey: 'force',
        whyThisData:
          'Al dividir por factores que dependen de $y$ (como $y$, $y^2$ o $2-3y$) deben verificarse aparte sus raíces para no perder soluciones constantes o singulares.',
        mentionInStatement: 'x\\,y\' - y^2 = x\\,y^2',
      },
      {
        label: 'Notación de constante general',
        symbol: 'k',
        value: 'k \\in \\mathbb{R}',
        unit: 'parámetro',
        colorKey: 'distance',
        whyThisData:
          'La constante exponencial $\\pm e^{C_1}$ (o $2C$) se reabsorbe en un único parámetro real $k$ para describir toda la familia integral.',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Familia de Curvas Integrales: Inciso e) y = k·e^(−3x) + 2/3',
      subtitle: 'Deslizá el parámetro k ∈ ℝ para visualizar cómo toda la familia tiende a la solución de equilibrio y = 2/3',
      xLabel: 'x',
      yLabel: 'y(x)',
      xRange: [-0.8, 2.5],
      yRange: [-2.5, 4],
      probeInitial: 0.5,
      constantCConfig: {
        min: -2.5,
        max: 2.5,
        step: 0.25,
        initial: 1.5,
        label: 'Parámetro k',
      },
      curves: [
        {
          id: 'edo-13e',
          expr: 'C * exp(-3 * x) + 2 / 3',
          label: 'y(x) = k·e^(−3x) + 2/3',
          color: '#38bdf8',
        },
        {
          id: 'edo-13a-ref',
          expr: 'C * x',
          label: 'Inciso a): y(x) = k·x',
          color: '#a78bfa',
          dashed: true,
        },
      ],
      asymptotes: [
        {
          type: 'horizontal',
          value: 2 / 3,
          label: 'Solución constante y = 2/3',
          color: '#34d399',
        },
      ],
      points: [
        { x: 0, y: 2 / 3, label: '(0; 2/3) equilibrio', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Todas las ecuaciones propuestas corresponden a EDO de primer orden a variables separables de la forma $M(x)\\,dx = N(y)\\,dy$ o $y\' = f(x)g(y)$, donde $y\' = \\frac{dy}{dx}$.',
      referenceSystem:
        'Plano real $(x, y)$ excluyendo los valores donde los denominadores se anulan; estudio aparte de los ceros del factor en $y$ para detectar soluciones constantes o singulares.',
      roadmap:
        'Reescribir $y\' = \\frac{dy}{dx}$ y agrupar diferenciales $\\to$ verificar soluciones donde el divisor en $y$ se anula $\\to$ separar variables e integrar ambos miembros $\\to$ aplicar propiedades de $\\ln$ y $|\\cdot|$ para despejar $y(x)$ con constante real $k$.',
    },
    glossary: [
      {
        symbol: 'EDO',
        name: 'Ecuación Diferencial Ordinaria',
        description: 'Relación entre una variable independiente x, una función incógnita y(x) y sus derivadas.',
        value: 'F(x, y, y\') = 0',
        colorKey: 'velocity',
        status: 'Dato inicial',
      },
      {
        symbol: 'y = 0',
        name: 'Solución singular (inciso c)',
        description: 'Solución de x·y\' − y² = x·y² que no se obtiene para ningún valor finito de k.',
        value: 'y(x) \\equiv 0',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Ecuación x dy = y dx',
        questionPrompt: 'Resolver la ecuación diferencial x dy = y dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de Soluciones Triviales y Separación de Variables',
            explanation:
              'La función constante $y = 0$ satisface trivialmente $x\\cdot 0 = 0\\cdot dx$. Además, la recta vertical $x = 0$ satisface la forma diferencial $0\\cdot dy = y\\cdot 0$, aunque no define una función $y(x)$. Suponiendo $x \\neq 0$ e $y \\neq 0$, dividimos ambos miembros por $x\\,y$ para separar variables:',
            formulaKatex: '\\frac{dy}{y} = \\frac{dx}{x}',
            didacticNotes: [
              'Siempre conviene chequear $y = 0$ antes de dividir por $y$ para asegurarse de no perder soluciones en el camino.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Integración de Ambos Miembros',
            explanation:
              'Integramos respecto de $y$ en el miembro izquierdo y respecto de $x$ en el miembro derecho, agregando una única constante de integración $C \\in \\R$:',
            formulaKatex: '\\int \\frac{dy}{y} = \\int \\frac{dx}{x} \\implies \\ln|y| = \\ln|x| + C',
          },
          {
            stepNumber: 3,
            title: 'Despeje de y(x) y Absorción de la Constante',
            explanation:
              'Aplicamos la función exponencial a ambos lados para eliminar los logaritmos:',
            formulaKatex: '|y| = e^{\\ln|x| + C} = e^C |x| \\implies y = \\pm e^C x',
            substitutionKatex: 'k = \\pm e^C \\neq 0, \\quad \\text{y como } y = 0 \\text{ corresponde a } k = 0:',
            resultKatex: 'y = k\\,x \\quad (k \\in \\R)',
            keyTakeaway:
              'La constante positiva $e^C$ junto con el doble signo $\\pm$ y la solución trivial $y = 0$ se sintetizan exactamente en $k \\in \\R$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Ecuación y y\' = x sen(x²)',
        questionPrompt: 'Resolver la ecuación diferencial y y\' = x sen(x²).',
        steps: [
          {
            stepNumber: 1,
            title: 'Reescritura con Diferenciales',
            explanation:
              'Escribimos $y\' = \\frac{dy}{dx}$ y multiplicamos ambos miembros por $dx$, quedando las variables ya separadas:',
            formulaKatex: 'y\\,\\frac{dy}{dx} = x\\sen(x^2) \\implies y\\,dy = x\\sen(x^2)\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Integración mediante Sustitución u = x²',
            explanation:
              'Integramos ambos miembros. Para el segundo miembro aplicamos la sustitución $u = x^2$, con $du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}$:',
            formulaKatex: '\\int y\\,dy = \\int x\\sen(x^2)\\,dx = \\frac{1}{2}\\int \\sen(u)\\,du',
            substitutionKatex: '\\frac{y^2}{2} = -\\frac{1}{2}\\cos(u) + C = -\\frac{1}{2}\\cos(x^2) + C',
            resultKatex: '\\frac{y^2}{2} + \\frac{1}{2}\\cos(x^2) = C',
          },
          {
            stepNumber: 3,
            title: 'Forma Implícita Final de la Familia Integral',
            explanation:
              'Multiplicamos toda la ecuación por $2$ y renombramos $k = 2C \\in \\R$ (con $k \\ge -1$ para que exista solución real):',
            formulaKatex: 'y^2 + \\cos(x^2) = k \\quad (k \\in \\R, \\; k \\ge -1)',
            resultKatex: 'y^2 + \\cos(x^2) = k \\quad (k \\in \\R)',
            keyTakeaway:
              'En EDO donde $y$ aparece al cuadrado se conserva la solución en forma implícita $y^2 + \\cos(x^2) = k$, que engloba las ramas positiva y negativa.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): Ecuación x y\' − y² = x y²',
        questionPrompt: 'Resolver la ecuación diferencial x y\' − y² = x y².',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización y Detección de la Solución Singular',
            explanation:
              'Pasamos $-y^2$ al segundo miembro y sacamos factor común $y^2$:',
            formulaKatex: 'x\\,\\frac{dy}{dx} = y^2(1 + x)',
            didacticNotes: [
              'Verificamos qué ocurre si $y \\equiv 0$: al sustituir queda $x\\cdot 0 - 0^2 = x\\cdot 0^2 \\implies 0 = 0$. Por lo tanto, $y = 0$ es solución.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Separación de Variables e Integración',
            explanation:
              'Para $y \\neq 0$ y $x \\neq 0$, dividimos por $x\\,y^2$ y descomponemos $\\frac{1 + x}{x} = \\frac{1}{x} + 1$:',
            formulaKatex: '\\int y^{-2}\\,dy = \\int \\left(\\frac{1}{x} + 1\\right)dx',
            resultKatex: '-\\frac{1}{y} = \\ln|x| + x + k \\quad (k \\in \\R)',
          },
          {
            stepNumber: 3,
            title: 'Despeje de y(x) y Registro de la Solución Singular',
            explanation:
              'Invertimos ambos miembros (en los intervalos donde el denominador no se anula) y agregamos explícitamente la solución singular $y = 0$, ya que ningún valor finito de $k$ la produce:',
            formulaKatex: 'y = -\\frac{1}{x + \\ln|x| + k} \\quad (k \\in \\R), \\qquad \\text{y solución singular } y = 0',
            resultKatex: 'y = -\\frac{1}{x + \\ln|x| + k} \\; (k \\in \\R) \\quad \\lor \\quad y = 0',
            keyTakeaway:
              'Cuando la separación divide por $y^2$, la solución nula $y = 0$ queda fuera del parámetro $k$ y debe informarse por separado como solución singular.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): Ecuación 4x dy − y dx = x² dy',
        questionPrompt: 'Resolver la ecuación diferencial 4x dy − y dx = x² dy.',
        steps: [
          {
            stepNumber: 1,
            title: 'Agrupación de Diferenciales y Análisis de Anulación',
            explanation:
              'Reunimos los términos con $dy$ en el primer miembro y los de $dx$ en el segundo:',
            formulaKatex: '(4x - x^2)\\,dy = y\\,dx \\iff x(4 - x)\\,dy = y\\,dx',
            didacticNotes: [
              'La función constante $y = 0$ satisface la ecuación (quedará absorbida en $k = 0$). Para $y \\neq 0$, $x \\neq 0$ y $x \\neq 4$, separamos variables.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Separación y Descomposición en Fracciones Simples',
            explanation:
              'Dividimos ambos miembros por $y\\,x(4 - x)$ y descomponemos el integrando en $x$ en fracciones simples:',
            formulaKatex: '\\frac{1}{x(4 - x)} = \\frac{A}{x} + \\frac{B}{4 - x} \\implies 1 = A(4 - x) + B\\,x',
            substitutionKatex: 'x = 0 \\implies 4A = 1 \\implies A = \\frac{1}{4}; \\qquad x = 4 \\implies 4B = 1 \\implies B = \\frac{1}{4}',
            resultKatex: '\\frac{dy}{y} = \\frac{1}{4}\\left(\\frac{1}{x} + \\frac{1}{4 - x}\\right)dx',
          },
          {
            stepNumber: 3,
            title: 'Integración y Despeje de y(x)',
            explanation:
              'Integramos miembro a miembro (recordando que $\\int \\frac{dx}{4 - x} = -\\ln|4 - x|$) y aplicamos propiedades de logaritmos:',
            formulaKatex: '\\ln|y| = \\frac{1}{4}\\left(\\ln|x| - \\ln|4 - x|\\right) + C = \\ln\\left|\\frac{x}{4 - x}\\right|^{1/4} + C',
            substitutionKatex: '|y| = e^C \\sqrt[4]{\\left|\\frac{x}{4 - x}\\right|} \\implies y = k\\sqrt[4]{\\left|\\frac{x}{4 - x}\\right|}',
            resultKatex: 'y = k\\sqrt[4]{\\left|\\frac{x}{4 - x}\\right|} \\quad (k \\in \\R, \\; x \\neq 4)',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): Ecuación y\' + 3y = 2',
        questionPrompt: 'Resolver la ecuación diferencial y\' + 3y = 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aislamiento de y\' y Chequeo de Equilibrio',
            explanation:
              'Despejamos $\\frac{dy}{dx} = 2 - 3y$. Observamos que si $2 - 3y = 0$, es decir $y = \\frac{2}{3}$, resulta $y\' = 0$ y $0 + 3\\cdot\\frac{2}{3} = 2$: la función constante $y = \\frac{2}{3}$ es solución de equilibrio.',
            formulaKatex: '\\frac{dy}{dx} = 2 - 3y',
          },
          {
            stepNumber: 2,
            title: 'Separación de Variables e Integración',
            explanation:
              'Para $y \\neq \\frac{2}{3}$, separamos e integramos con la sustitución $u = 2 - 3y$, $du = -3\\,dy$:',
            formulaKatex: '\\int \\frac{dy}{2 - 3y} = \\int dx \\implies -\\frac{1}{3}\\ln|2 - 3y| = x + C_1',
            resultKatex: '\\ln|2 - 3y| = -3x - 3C_1',
          },
          {
            stepNumber: 3,
            title: 'Despeje Explícito de y(x)',
            explanation:
              'Exponenciamos ambos miembros y absorbemos $\\mp\\frac{1}{3}e^{-3C_1}$ junto con el caso $y = \\frac{2}{3}$ en una sola constante $k \\in \\R$:',
            formulaKatex: '|2 - 3y| = e^{-3C_1} e^{-3x} \\implies 2 - 3y = \\pm e^{-3C_1} e^{-3x}',
            resultKatex: 'y = k\\,e^{-3x} + \\frac{2}{3} \\quad (k \\in \\R)',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): Ecuación (1 + x³) y\' = x² y',
        questionPrompt: 'Resolver la ecuación diferencial (1 + x³) y\' = x² y.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separación de Variables',
            explanation:
              'Verificamos que $y = 0$ es solución (quedará incluida en $k = 0$). Para $y \\neq 0$ y $x \\neq -1$ (donde $1 + x^3 \\neq 0$), separamos variables:',
            formulaKatex: '\\frac{dy}{y} = \\frac{x^2}{1 + x^3}\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Integración con Sustitución u = 1 + x³',
            explanation:
              'Tomamos $u = 1 + x^3$, por lo que $du = 3x^2\\,dx \\implies x^2\\,dx = \\frac{du}{3}$:',
            formulaKatex: '\\int \\frac{dy}{y} = \\int \\frac{x^2}{1 + x^3}\\,dx = \\frac{1}{3}\\int \\frac{du}{u}',
            resultKatex: '\\ln|y| = \\frac{1}{3}\\ln|1 + x^3| + C = \\ln\\left|\\sqrt[3]{1 + x^3}\\right| + C',
          },
          {
            stepNumber: 3,
            title: 'Despeje Final de la Familia de Soluciones',
            explanation:
              'Exponenciamos y reescribimos $|y| = e^C \\left|\\sqrt[3]{1 + x^3}\\right|$ absorbiendo el signo y $y = 0$ en $k \\in \\R$:',
            formulaKatex: 'y = k\\sqrt[3]{1 + x^3} \\quad (k \\in \\R)',
            resultKatex: 'y = k\\sqrt[3]{1 + x^3} \\quad (k \\in \\R)',
            didacticNotes: [
              'En $x = -1$ la derivada de $\\sqrt[3]{1 + x^3}$ no es finita cuando $k \\neq 0$, por lo que la solución es derivable en $(-\\infty; -1)$ y en $(-1; +\\infty)$.',
            ],
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Método de Separación de Variables y Ecuaciones Diferenciales',
      formula: 'N(y)\\,dy = M(x)\\,dx \\implies \\int N(y)\\,dy = \\int M(x)\\,dx + C',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar soluciones singulares al dividir por g(y)',
        explanation:
          'En el inciso c), al dividir por $y^2$ se excluye $y = 0$; como $y = -1/(x + \\ln|x| + k)$ nunca vale $0$ para ningún $k \\in \\R$, olvidar verificar $y = 0$ hace perder una solución.',
        mistakeType: 'Pérdida de Solución Singular',
      },
      {
        title: 'Errar el signo en ∫ dx / (4 − x)',
        explanation:
          'En el inciso d), la primitiva de $\\frac{1}{4 - x}$ es $-\\ln|4 - x|$ y no $+\\ln|4 - x|$, debido a la derivada interna de $4 - x$.',
        mistakeType: 'Error de Signo al Integrar',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En exámenes de AM1 UTN, verificá siempre si las constantes $C$ después de exponenciar pueden absorber $\\pm$ y el valor nulo ($k \\in \\R$), pero recordá que nunca pueden generar la solución $y = 0$ cuando la función despejada tiene a $y$ en el denominador.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-13',
        author: 'Tomás G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question:
          '¿Cómo sé si una solución constante queda incluida en la familia general o es singular?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sustituí la solución constante en tu fórmula general y fijate si existe algún número real $k$ que la reproduzca. En $y = k x$ o $y = k e^{-3x} + 2/3$, elegir $k = 0$ da $y = 0$ e $y = 2/3$, así que están incluidas. En $y = -1/(x + \\ln|x| + k)$ ningún $k \\in \\R$ anula el cociente, por eso $y = 0$ es singular.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $y = k\\,x$; b) $y^2 + \\cos(x^2) = k$; c) $y = -\\frac{1}{x + \\ln|x| + k}$ junto con $y = 0$; d) $y = k\\sqrt[4]{\\left|\\frac{x}{4 - x}\\right|}$; e) $y = k\\,e^{-3x} + \\frac{2}{3}$; f) $y = k\\sqrt[3]{1 + x^3}$ (con $k \\in \\R$).',
      katex:
        '\\text{a) } y = kx \\; | \\; \\text{b) } y^2 + \\cos(x^2) = k \\; | \\; \\text{c) } y = -\\frac{1}{x + \\ln|x| + k} \\lor y = 0 \\; | \\; \\text{d) } y = k\\sqrt[4]{\\left|\\frac{x}{4-x}\\right|} \\; | \\; \\text{e) } y = ke^{-3x} + \\frac{2}{3} \\; | \\; \\text{f) } y = k\\sqrt[3]{1+x^3}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 14: CURVAS CUYA RECTA TANGENTE PASA POR EL ORIGEN
  // =========================================================================
  {
    id: 'am1-tp5-14',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 14,
    title: 'Problema 14: Curvas Planas cuya Recta Tangente Pasa por el Origen',
    shortTitle: 'Tangente que pasa por el origen',
    shortSummary:
      'Plantear la condición geométrica de paso por (0, 0) sobre la recta tangente en (x, y) y resolver la EDO resultante para obtener rectas por el origen.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 14 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['EDO', 'Aplicación Geométrica', 'Recta Tangente', 'Familia de Curvas'],
    statement: `Hallar las curvas planas tales que la recta tangente en todo punto pasa por el origen.`,
    initialData: [
      {
        label: 'Punto genérico de tangencia',
        symbol: 'P_0',
        value: '(x, y)',
        unit: 'plano ℝ²',
        colorKey: 'distance',
        whyThisData:
          'Representa un punto cualquiera sobre la curva incógnita $y = f(x)$ donde se traza la recta tangente.',
        mentionInStatement: 'en todo punto',
      },
      {
        label: 'Punto obligado de la tangente',
        symbol: 'O',
        value: '(0, 0)',
        unit: 'origen',
        colorKey: 'force',
        whyThisData:
          'Evaluar la ecuación de la recta tangente en $(X, Y) = (0, 0)$ traduce el enunciado geométrico en una ecuación diferencial.',
        mentionInStatement: 'pasa por el origen',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Familia de Curvas Integrales: y = k·x',
      subtitle: 'Las únicas curvas cuya tangente en todo punto pasa por (0, 0) son las propias rectas que pasan por el origen',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-4, 4],
      probeInitial: 2,
      constantCConfig: {
        min: -3,
        max: 3,
        step: 0.25,
        initial: 1.5,
        label: 'Pendiente k',
      },
      curves: [
        {
          id: 'recta-k',
          expr: 'C * x',
          label: 'y = k·x',
          color: '#38bdf8',
        },
        {
          id: 'recta-ref',
          expr: '-0.5 * x',
          label: 'Ejemplo k = −0.5',
          color: '#a78bfa',
          dashed: true,
        },
      ],
      points: [
        { x: 0, y: 0, label: 'Origen (0; 0)', style: 'critical', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Problema geométrico inverso de la tangente: se busca una familia de curvas $y = y(x)$ cuya recta tangente en cada punto $(x, y)$ contenga al origen $(0, 0)$.',
      referenceSystem:
        'Coordenadas cartesianas $(X, Y)$ para la recta tangente y $(x, y)$ para el punto genérico de la curva ($x \\neq 0$).',
      roadmap:
        'Escribir la recta tangente en $(x, y)$ con pendiente $y\'$ $\\to$ imponer $(X, Y) = (0, 0)$ para obtener la EDO $y\' = y/x$ $\\to$ separar variables e integrar.',
    },
    glossary: [
      {
        symbol: 'Y - y = y\'(X - x)',
        name: 'Recta tangente en (x, y)',
        description: 'Ecuación punto-pendiente usando (X, Y) como variables corrientes de la recta para distinguirlas del punto de tangencia (x, y).',
        value: '0 - y = y\'(0 - x)',
        colorKey: 'velocity',
        status: 'Dato inicial',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo de la Ecuación de la Recta Tangente',
        explanation:
          'Sea $(x, y)$ un punto genérico de la curva buscada y sean $(X, Y)$ las coordenadas corrientes sobre su recta tangente. Como la pendiente de la tangente es $y\' = \\frac{dy}{dx}$, su ecuación es:',
        formulaKatex: 'Y - y = \\frac{dy}{dx}(X - x)',
        didacticNotes: [
          'Usar mayúsculas $(X, Y)$ para la recta y minúsculas $(x, y)$ para el punto de tangencia evita confundir las variables al reemplazar $(0, 0)$.',
        ],
      },
      {
        stepNumber: 2,
        title: 'Condición de Paso por el Origen',
        explanation:
          'Imponemos que el origen $(X, Y) = (0, 0)$ pertenezca a la recta tangente:',
        formulaKatex: '0 - y = \\frac{dy}{dx}(0 - x) \\implies -y = -x\\frac{dy}{dx} \\implies \\frac{dy}{dx} = \\frac{y}{x} \\quad (x \\neq 0)',
      },
      {
        stepNumber: 3,
        title: 'Resolución de la EDO por Separación de Variables',
        explanation:
          'Observamos que $y = 0$ satisface $x\\,dy = y\\,dx$. Para $y \\neq 0$ y $x \\neq 0$, separamos variables e integramos:',
        formulaKatex: '\\int \\frac{dy}{y} = \\int \\frac{dx}{x} \\implies \\ln|y| = \\ln|x| + C',
        substitutionKatex: '|y| = e^C |x| \\implies y = \\pm e^C x',
        resultKatex: 'y = k\\,x \\quad (k \\in \\R)',
        keyTakeaway:
          'Geométricamente resulta totalmente coherente: la recta tangente a una recta coincide con la propia recta, por lo que pasa por $(0, 0)$ en todo punto.',
      },
    ],
    referenceFormula: {
      title: 'Trayectorias y Familias de Curvas por EDO',
      formula: 'Y - y = y\'(X - x) \\quad \\xrightarrow{(X, Y)=(0,0)} \\quad y\' = \\frac{y}{x}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 16',
    },
    examTraps: [
      {
        title: 'Confundir (x, y) con (X, Y) al reemplazar el origen',
        explanation:
          'Si escribís $y - y_0 = y\'(x - x_0)$ y luego ponés $x = 0, y = 0$ sin distinguir variables, corrés riesgo de anular el punto de tangencia en lugar del punto por donde pasa la recta.',
        mistakeType: 'Confusión de Variables en Recta Tangente',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En problemas geométricos de EDO, anotá primero el par $(X, Y)$ para la recta tangente y $(x, y)$ para el punto sobre la curva: ese hábito elimina casi todos los errores de planteo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-14',
        author: 'Martina P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿La solución y = kx incluye también al eje x, y qué ocurre con el eje y?',
        votes: 7,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'El eje $x$ corresponde a $k = 0$ ($y = 0$) y es solución válida. El eje vertical $x = 0$ también tiene tangente que pasa por el origen (en la forma simétrica $x\\,dy = y\\,dx$), aunque no puede expresarse como función $y = f(x)$.',
            votes: 10,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las curvas buscadas constituyen la familia de rectas que pasan por el origen: $y = k\\,x$ ($k \\in \\R$).',
      katex: 'y = k\\,x \\quad (k \\in \\R)',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 15: CURVAS CON PENDIENTE IGUAL A x / y
  // =========================================================================
  {
    id: 'am1-tp5-15',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 15,
    title: 'Problema 15: Curvas con Pendiente Igual al Cociente Abscisa/Ordenada',
    shortTitle: 'Pendiente igual a x/y (hipérbolas)',
    shortSummary:
      'Traducir la condición dy/dx = x/y, separar variables e identificar la familia de hipérbolas equiláteras y² − x² = k.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 15 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['EDO', 'Variables Separables', 'Hipérbolas Equiláteras', 'Pendiente'],
    statement: `Hallar las curvas planas tales que la pendiente en cada punto es igual al cociente entre la abscisa y la ordenada del punto.`,
    initialData: [
      {
        label: 'Abscisa del punto',
        symbol: 'x',
        value: 'x \\in \\mathbb{R}',
        unit: 'coord. horizontal',
        colorKey: 'distance',
        whyThisData:
          'Constituye el numerador del cociente especificado en el enunciado.',
        mentionInStatement: 'entre la abscisa',
      },
      {
        label: 'Ordenada del punto',
        symbol: 'y',
        value: 'y \\neq 0',
        unit: 'coord. vertical',
        colorKey: 'force',
        whyThisData:
          'Al estar en el denominador del cociente $x/y$, la pendiente $y\'$ está definida fuera del eje de abscisas ($y \\neq 0$).',
        mentionInStatement: 'y la ordenada del punto',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Familia de Hipérbolas Equiláteras: y² − x² = k',
      subtitle: 'Mové k > 0 para ver las dos ramas y = ±√(x² + k) cuya pendiente en cada punto es x/y',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-4, 4],
      probeInitial: 1,
      constantCConfig: {
        min: 0.25,
        max: 4,
        step: 0.25,
        initial: 1,
        label: 'Constante k > 0',
      },
      curves: [
        {
          id: 'hip-pos',
          expr: 'sqrt(x * x + C)',
          label: 'y = +√(x² + k)',
          color: '#38bdf8',
        },
        {
          id: 'hip-neg',
          expr: '-sqrt(x * x + C)',
          label: 'y = −√(x² + k)',
          color: '#fb923c',
        },
        {
          id: 'asint-1',
          expr: 'x',
          label: 'Caso límite k = 0: y = x',
          color: '#94a3b8',
          dashed: true,
        },
      ],
      points: [],
    },
    strategy: {
      phenomenon:
        'La pendiente de la recta tangente en $(x, y)$ es $y\' = \\frac{dy}{dx}$, la cual debe igualar a la razón $\\frac{x}{y}$.',
      referenceSystem:
        'Plano cartesiano $(x, y)$ con $y \\neq 0$.',
      roadmap:
        'Escribir $\\frac{dy}{dx} = \\frac{x}{y}$ $\\to$ separar variables $y\\,dy = x\\,dx$ $\\to$ integrar ambos miembros $\\to$ agrupar constantes en $y^2 - x^2 = k$.',
    },
    glossary: [
      {
        symbol: 'y^2 - x^2 = k',
        name: 'Hipérbolas equiláteras',
        description: 'Familia de cónicas centradas en el origen con asíntotas y = ±x; para k = 0 degenera en dichas rectas (sin el origen).',
        value: 'k \\in \\mathbb{R}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Traducción a Ecuación Diferencial',
        explanation:
          'En cada punto $(x, y)$ con $y \\neq 0$, la pendiente de la curva es $\\frac{dy}{dx}$. Por enunciado debe igualar al cociente entre la abscisa $x$ y la ordenada $y$:',
        formulaKatex: '\\frac{dy}{dx} = \\frac{x}{y} \\qquad (y \\neq 0)',
      },
      {
        stepNumber: 2,
        title: 'Separación de Variables e Integración',
        explanation:
          'Multiplicamos por $y\\,dx$ para separar variables e integramos ambos miembros:',
        formulaKatex: 'y\\,dy = x\\,dx \\implies \\int y\\,dy = \\int x\\,dx',
        resultKatex: '\\frac{y^2}{2} = \\frac{x^2}{2} + C',
      },
      {
        stepNumber: 3,
        title: 'Ecuación Implícita de la Familia de Curvas',
        explanation:
          'Multiplicamos toda la igualdad por $2$ y definimos la constante arbitraria $k = 2C \\in \\R$:',
        formulaKatex: 'y^2 - x^2 = k \\quad (k \\in \\R)',
        resultKatex: 'y^2 - x^2 = k \\quad (k \\in \\R)',
        didacticNotes: [
          'Para $k > 0$ son hipérbolas equiláteras que cortan al eje $y$; para $k < 0$ cortan al eje $x$ (excluyendo los vértices donde $y = 0$); y para $k = 0$ se obtienen las rectas $y = \\pm x$ con $x \\neq 0$.',
        ],
      },
    ],
    referenceFormula: {
      title: 'Curvas Definidas por su Pendiente',
      formula: '\\frac{dy}{dx} = \\frac{x}{y} \\implies y^2 - x^2 = k',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 16',
    },
    examTraps: [
      {
        title: 'Invertir abscisa y ordenada',
        explanation:
          'El cociente entre abscisa y ordenada es $x/y$, no $y/x$. Confundirlas cambia las hipérbolas por rectas $y = kx$ (el Problema 14).',
        mistakeType: 'Inversión de Razón Geométrica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Verificá mentalmente el resultado derivando implícitamente $y^2 - x^2 = k$: da $2y\\,y\' - 2x = 0 \\implies y\' = x/y$, lo que confirma al instante la solución.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-15',
        author: 'Lucas M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Hace falta despejar y en función de x?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No es obligatorio porque una curva plana queda perfectamente descrita por la relación implícita $y^2 - x^2 = k$, tal como figura en la guía de respuestas de la cátedra.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Familia de hipérbolas equiláteras $y^2 - x^2 = k$ ($k \\in \\R$, con $y \\neq 0$).',
      katex: 'y^2 - x^2 = k \\quad (k \\in \\R)',
    },
    examFrequency: '60% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 16: CURVA POR (1, 6) CON TANGENTE QUE CORTA AL EJE Y EN 5y
  // =========================================================================
  {
    id: 'am1-tp5-16',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 16,
    title: 'Problema 16: Curva por (1, 6) cuya Tangente Corta al Eje Y en 5y',
    shortTitle: 'Solución particular con ordenada al origen 5y',
    shortSummary:
      'Plantear la intersección de la recta tangente con el eje de ordenadas en (0, 5y), resolver la EDO resultante y ajustar la constante con (1, 6).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 16 (Práctica 5)',
    difficulty: 'Intermedio',
    tags: ['EDO', 'Solución Particular', 'Recta Tangente', 'Problema de Valores Iniciales'],
    statement: `Hallar la curva plana que pasa por el $(1, 6)$ y satisface que en cada punto $(x, y)$ la recta tangente se interseca con el eje de ordenadas en un punto de ordenada $5y$.`,
    initialData: [
      {
        label: 'Condición inicial (punto de paso)',
        symbol: 'P_0',
        value: '(1, 6)',
        unit: 'plano ℝ²',
        colorKey: 'force',
        whyThisData:
          'Fija de manera única la constante arbitraria $C$ de la familia de soluciones para obtener una única curva particular.',
        mentionInStatement: 'pasa por el (1, 6)',
      },
      {
        label: 'Intersección tangente-eje Y',
        symbol: 'Q',
        value: '(0, 5y)',
        unit: 'eje de ordenadas',
        colorKey: 'velocity',
        whyThisData:
          'Todo punto sobre el eje de ordenadas tiene abscisa $X = 0$; imponer $Y = 5y$ cuando $X = 0$ determina la pendiente $y\'$.',
        mentionInStatement: 'eje de ordenadas en un punto de ordenada 5y',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'tangent-derivative',
      title: 'Curva Particular y = 6/x⁴ y Verificación Geométrica en (1; 6)',
      subtitle: 'En x = 1, y = 6 y la recta tangente Y = −24x + 30 corta al eje Y exactamente en 30 = 5·6',
      xLabel: 'x',
      yLabel: 'y(x)',
      xRange: [0.5, 3],
      yRange: [-2, 35],
      probeInitial: 1,
      derivativeConfig: {
        x0: 1,
        expr: '6 / (x * x * x * x)',
        showSecant: false,
        showDerivativeCurve: false,
      },
      points: [
        { x: 1, y: 6, label: 'Dato (1; 6)', style: 'critical', color: '#34d399' },
        { x: 0, y: 30, label: 'Corte eje Y: (0; 30) = (0; 5y)', style: 'inflection', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Problema con valor inicial: primero una condición geométrica sobre la ordenada al origen de la tangente define una EDO de variables separables, y luego el punto $(1, 6)$ selecciona la solución particular.',
      referenceSystem:
        'Coordenadas $(X, Y)$ sobre la recta tangente trazada en $(x, y)$, con $x > 0$ en la componente conexa que contiene a $(1, 6)$.',
      roadmap:
        'Escribir la tangente y evaluar en $(0, 5y)$ para hallar $y\' = -\\frac{4y}{x}$ $\\to$ separar variables e integrar para obtener $y = \\frac{C}{x^4}$ $\\to$ imponer $y(1) = 6$.',
    },
    glossary: [
      {
        symbol: 'y(1) = 6',
        name: 'Solución particular',
        description: 'Miembro único de la familia y = C/x⁴ que verifica la condición inicial dada.',
        value: 'y = 6 / x^4',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Ecuación de la Recta Tangente e Intersección con el Eje Y',
        explanation:
          'En un punto genérico $(x, y)$ de la curva ($x \\neq 0$), la recta tangente en variables corrientes $(X, Y)$ es $Y - y = \\frac{dy}{dx}(X - x)$. Como interseca al eje de ordenadas ($X = 0$) en $Y = 5y$, reemplazamos $(X, Y) = (0, 5y)$:',
        formulaKatex: '5y - y = \\frac{dy}{dx}(0 - x) \\implies 4y = -x\\frac{dy}{dx}',
        resultKatex: '\\frac{dy}{dx} = -\\frac{4y}{x}',
      },
      {
        stepNumber: 2,
        title: 'Solución General por Separación de Variables',
        explanation:
          'Notamos que $y = 0$ no puede pasar por $(1, 6)$. Para $y \\neq 0$ y $x \\neq 0$, separamos variables e integramos:',
        formulaKatex: '\\int \\frac{dy}{y} = -4\\int \\frac{dx}{x} \\implies \\ln|y| = -4\\ln|x| + C_1 = \\ln(x^{-4}) + C_1',
        substitutionKatex: '|y| = e^{C_1} x^{-4} \\implies y = \\frac{C}{x^4} \\quad (C \\in \\R)',
        resultKatex: 'y = \\frac{C}{x^4}',
      },
      {
        stepNumber: 3,
        title: 'Determinación de la Solución Particular con (1, 6)',
        explanation:
          'Sustituimos el punto dato $x = 1, y = 6$ en la familia general para hallar $C$:',
        formulaKatex: '6 = \\frac{C}{1^4} \\implies C = 6',
        resultKatex: 'y = \\frac{6}{x^4} \\quad (x > 0)',
        didacticNotes: [
          'La expresión $y = \\frac{6}{x^4}$ satisface la EDO para todo $x \\neq 0$; si se exige dominio conexo que contenga al punto dato $(1, 6)$, la rama correspondiente es $x \\in (0; +\\infty)$.',
        ],
      },
    ],
    referenceFormula: {
      title: 'Problema de Valores Iniciales (Solución Particular)',
      formula: 'y(x) = \\frac{C}{x^4}, \\quad y(x_0) = y_0 \\implies C = y_0 x_0^4',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el signo menos en (0 − x)',
        explanation:
          'Al evaluar la recta tangente en $X = 0$, la diferencia es $0 - x = -x$. Omitir ese signo menos arroja $y = 6x^4$ en lugar de $y = 6/x^4$, cuya tangente en $(1, 6)$ corta al eje $Y$ en $-18 \\neq 30$.',
        mistakeType: 'Error de Signo en Evaluación de Tangente',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Siempre comprobá tu solución particular con el punto dato: en $(1, 6)$, $y = 6/x^4$ tiene derivada $y\'(1) = -24$, su tangente es $Y - 6 = -24(X - 1)$, y en $X = 0$ vale $Y = 30 = 5\\cdot 6$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-16',
        author: 'Sofía D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Cómo se expresa la respuesta si el dominio se toma como ℝ − {0} o (0; +∞)?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'La fórmula $y = \\frac{6}{x^4}$ coincide en ambos casos; habitualmente en problemas de valor inicial se considera la componente conexa del punto inicial, es decir $x > 0$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La curva particular que pasa por $(1, 6)$ es $y = \\frac{6}{x^4}$ ($x > 0$).',
      katex: 'y = \\frac{6}{x^4} \\quad (x > 0)',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 17: LEY DE ENFRIAMIENTO / CALENTAMIENTO DE NEWTON (TERMÓMETRO)
  // =========================================================================
  {
    id: 'am1-tp5-17',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 17,
    title: 'Problema 17: Ley de Enfriamiento de Newton en un Termómetro',
    shortTitle: 'Ley de Newton: temperatura del termómetro',
    shortSummary:
      'Modelar la evolución térmica T(t) mediante T\'(t) = k(T(t) − A), determinar la constante térmica con los datos iniciales y calcular cuándo |T − 20| = 1 °C.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 17 (Práctica 5)',
    difficulty: 'Intermedio',
    tags: ['EDO', 'Ley de Newton', 'Modelo Exponencial', 'Problema de Valores Iniciales'],
    statement: `Un termómetro que marca $10^\\circ\\text{C}$ se lleva a una habitación de $20^\\circ\\text{C}$. En un minuto la temperatura del termómetro asciende a $15^\\circ\\text{C}$. Si la velocidad con que cambia la temperatura del termómetro es proporcional a la diferencia entre su temperatura y la de la habitación (que se mantiene constante):

a) Obtener y graficar el comportamiento de la temperatura del termómetro en función del tiempo.

b) ¿En qué instante el termómetro marcará una diferencia de $1^\\circ\\text{C}$ con respecto a la temperatura ambiente?`,
    initialData: [
      {
        label: 'Temperatura ambiente constante',
        symbol: 'A',
        value: '20^\\circ\\text{C}',
        unit: '°C',
        colorKey: 'force',
        whyThisData:
          'Es la temperatura de equilibrio hacia la cual tiende asintóticamente el termómetro cuando $t \\to +\\infty$.',
        mentionInStatement: 'habitación de 20 °C',
      },
      {
        label: 'Temperatura inicial del termómetro',
        symbol: 'T(0)',
        value: '10^\\circ\\text{C}',
        unit: '°C',
        colorKey: 'distance',
        whyThisData:
          'Con $T(0) = A + C$ determina la constante $C = T(0) - A = -10^\\circ\\text{C}$.',
        mentionInStatement: 'marca 10 °C',
      },
      {
        label: 'Medición al minuto',
        symbol: 'T(1)',
        value: '15^\\circ\\text{C}',
        unit: '°C (t = 1 min)',
        colorKey: 'velocity',
        whyThisData:
          'Permite hallar la constante de proporcionalidad térmica $k = -\\ln 2 \\text{ min}^{-1}$.',
        mentionInStatement: 'En un minuto ... asciende a 15 °C',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Evolución Térmica: T(t) = 20 − 10·2^(−t)',
      subtitle: 'Parte desde (0; 10 °C), pasa por (1; 15 °C) y alcanza 19 °C en t = ln(10)/ln(2) ≈ 3.32 min',
      xLabel: 't (min)',
      yLabel: 'T (°C)',
      xRange: [0, 6],
      yRange: [8, 22],
      probeInitial: 3.3219,
      curves: [
        {
          id: 'temp-t',
          expr: '20 - 10 * exp(-x * ln(2))',
          label: 'T(t) = 20 − 10·e^(−t·ln 2)',
          color: '#fb923c',
        },
        {
          id: 'diff-19',
          expr: '19',
          label: 'Objetivo T = 19 °C (ΔT = 1 °C)',
          color: '#a78bfa',
          dashed: true,
        },
      ],
      asymptotes: [
        {
          type: 'horizontal',
          value: 20,
          label: 'Ambiente A = 20 °C',
          color: '#34d399',
        },
      ],
      points: [
        { x: 0, y: 10, label: 'T(0) = 10 °C', style: 'closed', color: '#38bdf8' },
        { x: 1, y: 15, label: 'T(1) = 15 °C', style: 'inflection', color: '#38bdf8' },
        { x: 3.3219, y: 19, label: 't ≈ 3.32 min (19 °C)', style: 'critical', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Ley de enfriamiento/calentamiento de Newton: la rapidez de variación térmica $T\'(t)$ es proporcional a la diferencia respecto de la temperatura ambiente constante $A = 20^\\circ\\text{C}$.',
      referenceSystem:
        'Tiempo $t \\ge 0$ medido en minutos y temperatura $T(t)$ en grados Celsius, siendo $T(t) < 20$ en todo el proceso.',
      roadmap:
        'Plantear $T\'(t) = k(T(t) - 20)$ y resolver por separación de variables $\\to$ determinar $C$ con $T(0) = 10$ y $k$ con $T(1) = 15$ $\\to$ analizar su gráfico $\\to$ resolver $T(t) = 19$.',
    },
    glossary: [
      {
        symbol: 'T(0) = A + C',
        name: 'Constante de amplitud térmica',
        description: 'Diferencia inicial entre el objeto y el ambiente; en este caso C = 10 − 20 = −10 °C.',
        value: '-10^\\circ\\text{C}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't_*',
        name: 'Instante de diferencia 1 °C',
        description: 'Tiempo para alcanzar T = 19 °C.',
        value: '\\frac{\\ln 10}{\\ln 2} \\approx 3{,}32\\text{ min}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): Ley de Temperatura T(t) y Descripción de su Gráfico',
        questionPrompt:
          'Obtener y graficar el comportamiento de la temperatura del termómetro en función del tiempo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la EDO de Newton y Separación de Variables',
            explanation:
              'Si $T(t)$ es la temperatura del termómetro en el instante $t$ (en minutos) y $A = 20^\\circ\\text{C}$ la de la habitación, la ley enunciada establece:',
            formulaKatex: '\\frac{dT}{dt} = k\\,(T - 20)',
            didacticNotes: [
              'Como el termómetro parte de $10^\\circ\\text{C}$ hacia $20^\\circ\\text{C}$, se tiene $T(t) < 20$ para todo $t \\ge 0$, por lo que $T - 20 < 0$. Como la temperatura sube ($dT/dt > 0$), resultará $k < 0$.',
            ],
          },
          {
            stepNumber: 2,
            title: 'Resolución de la EDO General',
            explanation:
              'Separamos variables ($T \\neq 20$) e integramos respecto de $t$:',
            formulaKatex: '\\int \\frac{dT}{T - 20} = \\int k\\,dt \\implies \\ln|T - 20| = k\\,t + C_1',
            substitutionKatex: 'T(t) - 20 = C\\,e^{k\\,t} \\implies T(t) = 20 + C\\,e^{k\\,t}',
            resultKatex: 'T(t) = 20 + C\\,e^{k\\,t}',
          },
          {
            stepNumber: 3,
            title: 'Cálculo de las Constantes C y k, y Comportamiento Gráfico',
            explanation:
              'Aplicamos las dos mediciones dadas: primero $T(0) = 10$ y luego $T(1) = 15$:',
            formulaKatex: 'T(0) = 20 + C\\,e^0 = 10 \\implies C = -10',
            substitutionKatex: 'T(1) = 20 - 10\\,e^k = 15 \\implies 10\\,e^k = 5 \\implies e^k = \\frac{1}{2} \\implies k = -\\ln 2',
            resultKatex: 'T(t) = 20 - 10\\,e^{-t\\ln 2} = 20 - 10\\cdot 2^{-t} \\quad (t \\ge 0)',
            keyTakeaway:
              'La gráfica (ver laboratorio interactivo arriba) es una curva creciente y cóncava hacia abajo que parte de $(0; 10)$, pasa por $(1; 15)$ y tiene asíntota horizontal $T = 20$ cuando $t \\to +\\infty$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): Instante en que la Diferencia con el Ambiente es de 1 °C',
        questionPrompt:
          'Calcular en qué instante el termómetro marcará una diferencia de 1 °C respecto de los 20 °C ambiente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Traducción de la Diferencia Térmica',
            explanation:
              'Como $T(t) < 20$ para todo $t \\ge 0$, estar a $1^\\circ\\text{C}$ de la temperatura ambiente equivale a $20 - T(t) = 1$, es decir $T(t) = 19^\\circ\\text{C}$:',
            formulaKatex: '20 - 10\\cdot 2^{-t} = 19 \\implies 10\\cdot 2^{-t} = 1',
          },
          {
            stepNumber: 2,
            title: 'Despeje Logarítmico del Tiempo t',
            explanation:
              'Despejamos $2^t$ y aplicamos logaritmo natural en ambos miembros:',
            formulaKatex: '2^{-t} = \\frac{1}{10} \\implies 2^t = 10 \\implies t\\ln 2 = \\ln 10',
            resultKatex: 't = \\frac{\\ln 10}{\\ln 2} \\approx 3{,}32\\text{ minutos}',
            keyTakeaway:
              'Como en cada minuto la diferencia con el ambiente se reduce a la mitad ($10 \\to 5 \\to 2{,}5 \\to 1{,}25$ en $3$ min), es coherente que alcanzar $1^\\circ\\text{C}$ de diferencia tome un poco más de $3$ minutos.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ley de Enfriamiento / Calentamiento de Newton',
      formula: 'T\'(t) = k\\,(T(t) - A) \\implies T(t) = A + C\\,e^{k\\,t}, \\quad T(0) = A + C',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 16',
    },
    examTraps: [
      {
        title: 'Suponer erróneamente que C = T(0)',
        explanation:
          'Al evaluar $T(t) = A + C\\,e^{kt}$ en $t = 0$ resulta $T(0) = A + C$, por lo tanto $C = T(0) - A = 10 - 20 = -10$ y nunca $C = 10$.',
        mistakeType: 'Error de Condición Inicial',
      },
      {
        title: 'Plantear |T − 20| = 1 tomando T = 21 °C',
        explanation:
          'El termómetro se calienta desde $10^\\circ\\text{C}$ hacia $20^\\circ\\text{C}$ sin superar jamás la temperatura ambiente ($T(t) < 20$), por eso el valor buscado es $T = 19^\\circ\\text{C}$.',
        mistakeType: 'Lectura Física del Signo',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En modelos con condiciones en $t = 0$ y $t = 1$, dejá $e^k = 1/2$ tal cual o escribilo como $2^{-t}$: simplifica mucho los despejes de incisos posteriores.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-17',
        author: 'Julián V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Cambia algo si planteo T\'(t) = k(20 − T) en vez de k(T − 20)?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Solo cambia el signo de la constante $k$ (te quedará $k = +\\ln 2 > 0$ en lugar de $-\\ln 2$), pero la función solución final $T(t) = 20 - 10\\cdot 2^{-t}$ es exactamente la misma.',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $T(t) = 20 - 10\\,e^{-t\\ln 2} = 20 - 10\\cdot 2^{-t}$ ($t \\ge 0$); b) $t = \\frac{\\ln 10}{\\ln 2} \\approx 3{,}32\\text{ minutos}$.',
      katex:
        '\\text{a) } T(t) = 20 - 10\\cdot 2^{-t} \\quad ; \\qquad \\text{b) } t = \\frac{\\ln 10}{\\ln 2} \\approx 3{,}32\\text{ min}',
    },
    examFrequency: '80% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 18: BOLA ESFÉRICA DE NIEVE QUE SE DERRITE (dV/dt = k·A)
  // =========================================================================
  {
    id: 'am1-tp5-18',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 18,
    title: 'Problema 18: Bola Esférica de Nieve que se Derrite',
    shortTitle: 'Fusión de bola de nieve (dV/dt = k·A)',
    shortSummary:
      'Relacionar la variación de volumen y el área superficial de una esfera mediante regla de la cadena, integrar dr/dt = k y hallar el instante para d = 1 cm.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 18 (Práctica 5)',
    difficulty: 'Intermedio',
    tags: ['EDO', 'Regla de la Cadena', 'Modelización Geométrica', 'Esfera'],
    statement: `Una bola esférica de nieve se derrite de manera que la derivada de su volumen $V(t)$ respecto del tiempo es proporcional a su área en ese mismo momento. Si para $t = 0$ el diámetro es de $5\\text{ cm}$, y $30$ minutos después el diámetro es de $2\\text{ cm}$. ¿En qué momento el diámetro será de $1\\text{ cm}$?`,
    initialData: [
      {
        label: 'Volumen y área de la esfera',
        symbol: 'V(r),\\,A(r)',
        value: '\\frac{4}{3}\\pi r^3,\\; 4\\pi r^2',
        unit: 'cm³, cm²',
        colorKey: 'velocity',
        whyThisData:
          'Permiten expresar tanto $dV/dt$ como $A(t)$ en función de una única variable geométrica: el radio $r(t)$.',
        mentionInStatement: 'bola esférica ... volumen V(t) ... área',
      },
      {
        label: 'Diámetro inicial (t = 0)',
        symbol: 'r(0)',
        value: '\\frac{5}{2}\\text{ cm}',
        unit: 'cm (d₀ = 5 cm)',
        colorKey: 'distance',
        whyThisData:
          'Como el radio es la mitad del diámetro ($r = d/2$), $d(0) = 5\\text{ cm}$ fija la constante aditiva $C = 5/2$.',
        mentionInStatement: 'para t = 0 el diámetro es de 5 cm',
      },
      {
        label: 'Radio a los 30 minutos',
        symbol: 'r(30)',
        value: '1\\text{ cm}',
        unit: 'cm (d = 2 cm)',
        colorKey: 'force',
        whyThisData:
          'Determina la tasa constante de decrecimiento radial $k = -\\frac{1}{20}\\text{ cm/min}$.',
        mentionInStatement: '30 minutos después el diámetro es de 2 cm',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Evolución Lineal del Diámetro d(t) = 5 − t/10 y del Radio r(t) = 5/2 − t/20',
      subtitle: 'Como dr/dt = k es constante, el radio y el diámetro decrecen linealmente hasta extinguirse en t = 50 min',
      xLabel: 't (min)',
      yLabel: 'cm',
      xRange: [0, 52],
      yRange: [0, 5.5],
      probeInitial: 40,
      curves: [
        {
          id: 'diametro-t',
          expr: '5 - x / 10',
          label: 'Diámetro d(t) = 5 − t/10 (cm)',
          color: '#38bdf8',
        },
        {
          id: 'radio-t',
          expr: '2.5 - x / 20',
          label: 'Radio r(t) = 5/2 − t/20 (cm)',
          color: '#a78bfa',
          dashed: true,
        },
      ],
      points: [
        { x: 0, y: 5, label: 'd(0) = 5 cm', style: 'closed', color: '#34d399' },
        { x: 30, y: 2, label: 'd(30) = 2 cm', style: 'inflection', color: '#fb923c' },
        { x: 40, y: 1, label: 'd(40) = 1 cm', style: 'critical', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Fusión superficial de una esfera: aunque el volumen varía de modo no lineal con el radio ($V = \\frac{4}{3}\\pi r^3$), su derivada respecto del radio es justamente el área superficial ($\\frac{dV}{dr} = 4\\pi r^2 = A$), de modo que la rapidez radial $r\'(t)$ resulta constante.',
      referenceSystem:
        'Tiempo $t \\ge 0$ en minutos y radio $r(t) = \\frac{d(t)}{2}$ en centímetros, mientras $r(t) > 0$.',
      roadmap:
        'Derivar $V(t) = \\frac{4}{3}\\pi r^3(t)$ por regla de la cadena $\\to$ igualar $4\\pi r^2 r\'(t) = k\\,4\\pi r^2$ para obtener $r\'(t) = k$ $\\to$ integrar $r(t) = kt + C$ $\\to$ hallar $C$ y $k$ con los diámetros datos y resolver $r(t) = 1/2$.',
    },
    glossary: [
      {
        symbol: 'r\'(t) = k',
        name: 'Velocidad radial constante',
        description: 'Simplificación exacta al dividir dV/dt = 4πr²r\'(t) por el área A = 4πr².',
        value: '-\\frac{1}{20}\\text{ cm/min}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Modelización Geométrica y Regla de la Cadena',
        explanation:
          'Para una esfera de radio $r(t) > 0$, su volumen es $V(t) = \\frac{4}{3}\\pi\\,[r(t)]^3$ y su área superficial es $A(t) = 4\\pi\\,[r(t)]^2$. Derivando $V(t)$ respecto de $t$ por regla de la cadena e igualando según la hipótesis $\\frac{dV}{dt} = k\\,A(t)$:',
        formulaKatex: '\\frac{dV}{dt} = \\frac{4}{3}\\pi\\cdot 3\\,[r(t)]^2\\,r\'(t) = 4\\pi\\,[r(t)]^2\\,r\'(t)',
        substitutionKatex: '4\\pi\\,[r(t)]^2\\,\\frac{dr}{dt} = k\\cdot 4\\pi\\,[r(t)]^2',
        resultKatex: '\\frac{dr}{dt} = k \\quad (r(t) > 0)',
      },
      {
        stepNumber: 2,
        title: 'Integración de la EDO para el Radio r(t)',
        explanation:
          'Como $k$ es constante, integramos directamente respecto del tiempo $t$:',
        formulaKatex: '\\int dr = \\int k\\,dt \\implies r(t) = k\\,t + C \\quad (k, C \\in \\R)',
      },
      {
        stepNumber: 3,
        title: 'Determinación de C y k a Partir de los Diámetros',
        explanation:
          'Convertimos cada diámetro en radio mediante $r = \\frac{d}{2}$: $r(0) = \\frac{5}{2}\\text{ cm}$ y $r(30) = \\frac{2}{2} = 1\\text{ cm}$:',
        formulaKatex: 'r(0) = k\\cdot 0 + C = \\frac{5}{2} \\implies C = \\frac{5}{2}',
        substitutionKatex: 'r(30) = 30k + \\frac{5}{2} = 1 \\implies 30k = -\\frac{3}{2} \\implies k = -\\frac{1}{20}',
        resultKatex: 'r(t) = -\\frac{1}{20}t + \\frac{5}{2} \\quad (0 \\le t \\le 50)',
      },
      {
        stepNumber: 4,
        title: 'Instante en que el Diámetro es de 1 cm',
        explanation:
          'Un diámetro de $1\\text{ cm}$ corresponde a un radio $r(t) = \\frac{1}{2}\\text{ cm}$. Reemplazamos en la ley $r(t)$:',
        formulaKatex: '-\\frac{1}{20}t + \\frac{5}{2} = \\frac{1}{2} \\implies -\\frac{1}{20}t = -2',
        resultKatex: 't = 40\\text{ minutos}',
        keyTakeaway:
          'Como el diámetro $d(t) = 2r(t) = 5 - \\frac{t}{10}$ decrece a razón constante de $0{,}1\\text{ cm/min}$ ($3\\text{ cm}$ en $30\\text{ min}$), bajar otro centímetro adicional desde $2\\text{ cm}$ hasta $1\\text{ cm}$ lleva exactamente $10$ minutos más ($30 + 10 = 40\\text{ min}$).',
      },
    ],
    referenceFormula: {
      title: 'Relación entre Volumen y Área Esférica en EDO',
      formula: 'V = \\frac{4}{3}\\pi r^3, \\; A = 4\\pi r^2 \\implies \\frac{dV}{dt} = A\\,\\frac{dr}{dt} = k\\,A \\implies \\frac{dr}{dt} = k',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 16',
    },
    examTraps: [
      {
        title: 'Confundir diámetro con radio en los datos iniciales',
        explanation:
          'Si usás $r(0) = 5$ y $r(30) = 2$ sin dividir por $2$, si bien por linealidad coincidirá el tiempo $t = 40$ cuando pedís $r = 1$, la constante física $k$ y la función $r(t)$ quedarán duplicadas e incorrectas.',
        mistakeType: 'Error de Factor 2 (Diámetro vs Radio)',
      },
      {
        title: 'Olvidar derivar r(t) con la regla de la cadena',
        explanation:
          'Escribir $\\frac{dV}{dt} = 4\\pi r^2$ sin multiplicar por $r\'(t)$ elimina la incógnita diferencial e impide resolver la evolución temporal.',
        mistakeType: 'Omisión de Regla de la Cadena',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Cuando una magnitud geométrica (volumen, área, longitud) depende de otra $r(t)$ que varía con el tiempo, siempre aplicá primero la regla de la cadena $\\frac{dV}{dt} = \\frac{dV}{dr}\\frac{dr}{dt}$ antes de separar variables.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-18',
        author: 'Camila R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Tiene sentido físico esta ley para t > 50 minutos?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: en $t = 50$ minutos resulta $r(50) = 0$, instante en que la bola de nieve se derritió por completo, por lo que el dominio físico de validez del modelo es $0 \\le t \\le 50$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El diámetro será de $1\\text{ cm}$ a los $t = 40\\text{ minutos}$ (con $r(t) = -\\frac{1}{20}t + \\frac{5}{2}$ para $0 \\le t \\le 50\\text{ min}$).',
      katex: 't = 40\\text{ minutos} \\qquad \\left(r(t) = -\\frac{1}{20}t + \\frac{5}{2}\\right)',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
