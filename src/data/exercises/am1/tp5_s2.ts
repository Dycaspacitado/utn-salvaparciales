import { Exercise } from '@/types/exercise';

export const AM1_TP5_S2_EXERCISES: Exercise[] = [
  {
    id: 'am1-tp5-07',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 7,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 5)',
    title: 'Integrales trigonométricas con reducción de potencias pares',
    statement: `Teniendo en cuenta que:
$$\\sen^2 x = \\frac{1 - \\cos(2x)}{2} \\qquad \\text{y que} \\qquad \\cos^2 x = \\frac{1 + \\cos(2x)}{2}$$
resolver:
a) $\\int \\cos^2 x\\,dx$
b) $\\int \\cos^3 x\\,dx$
c) $\\int \\cos^4 x\\,dx$
d) $\\int \\cos^2 x \\sen^2 x\\,dx$`,
    strategy: {
      phenomenon: 'Las potencias pares de $\\sen x$ y $\\cos x$ no admiten una sustitución directa inmediata; en cambio, las fórmulas del ángulo doble linealizan el grado $2$ a grado $1$ en $\\cos(2x)$, mientras que las potencias impares como $\\cos^3 x$ permiten separar un factor $\\cos x\\,dx$ para sustituir $t = \\sen x$.',
      referenceSystem: 'Identidades trigonométricas pitagórica ($\\sen^2 x + \\cos^2 x = 1$) y de ángulo doble ($\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$, $\\sen^2 x = \\frac{1 - \\cos(2x)}{2}$, $\\sen(2x) = 2\\sen x\\cos x$), junto con primitivas inmediatas con constante $C \\in \\R$.',
      roadmap: 'Aplicamos linealización directa en $a)$, sustitución $t = \\sen x$ en $b)$, doble linealización ($\\cos^2 x$ y luego $\\cos^2(2x)$) en $c)$, y producto $\\sen x\\cos x = \\frac{1}{2}\\sen(2x)$ seguido de ángulo doble en $d)$, agregando $+ C$ en cada caso.',
    },
    initialData: [
      {
        label: 'Identidad para coseno al cuadrado',
        symbol: '\\cos^2 x',
        value: '\\frac{1 + \\cos(2x)}{2}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Convierte una potencia cuadrática en una expresión lineal en $\\cos(2x)$, integrable de forma inmediata mediante $u = 2x$.',
        mentionInStatement: '\\cos^2 x = \\frac{1 + \\cos(2x)}{2}',
      },
      {
        label: 'Identidad para seno al cuadrado',
        symbol: '\\sen^2 x',
        value: '\\frac{1 - \\cos(2x)}{2}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Permite bajar el grado de $\\sen^2 x$ en productos pares como $\\cos^2 x \\sen^2 x$ y simplificar mediante diferencia de cuadrados.',
        mentionInStatement: '\\sen^2 x = \\frac{1 - \\cos(2x)}{2}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Familia de primitivas de f(x) = cos²(x) según C',
      subtitle: 'Mové el deslizador C para ver que todas las curvas F(x) + C tienen la misma pendiente f(x)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-4, 4],
      probeInitial: 0.7854,
      constantCConfig: { min: -3, max: 3, step: 0.25, initial: 0, label: 'Constante C' },
      curves: [
        { label: 'F(x)+C = x/2 + sen(2x)/4 + C', expr: '0.5 * x + 0.25 * sin(2 * x) + C', color: '#2563eb' },
        { label: "f(x) = cos²(x) = F'(x)", expr: 'pow(cos(x), 2)', color: '#d97706', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: 'F(0) = 0 (con C=0)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: 'C \\in \\R',
        name: 'Constante de integración',
        value: '\\text{Familia de primitivas}',
        colorKey: 'optics',
        status: 'Constante física',
        description: 'Toda integral indefinida representa infinitas funciones que difieren en una constante real arbitraria.',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\int \\cos^2 x\\,dx$',
        questionPrompt: 'Calcular $\\int \\cos^2 x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Linealización con ángulo doble e integración inmediata',
            explanation: 'Reemplazamos $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$ y distribuimos la integral por linealidad. Para el segundo término usamos la sustitución $t = 2x \\implies dt = 2\\,dx \\implies dx = \\frac{dt}{2}$.',
            formulaKatex: '\\int \\cos^2 x\\,dx = \\int \\frac{1 + \\cos(2x)}{2}\\,dx = \\frac{1}{2}\\int dx + \\frac{1}{2}\\int \\cos(2x)\\,dx = \\frac{1}{2}x + \\frac{1}{4}\\sen(2x) + C',
            keyTakeaway: 'Verificamos derivando: $\\left(\\frac{1}{2}x + \\frac{1}{4}\\sen(2x) + C\\right)\' = \\frac{1}{2} + \\frac{1}{2}\\cos(2x) = \\cos^2 x$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\int \\cos^3 x\\,dx$',
        questionPrompt: 'Calcular $\\int \\cos^3 x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separar un factor $\\cos x$ y aplicar identidad pitagórica',
            explanation: 'Como el exponente es impar, apartamos un factor $\\cos x$ para formar el diferencial de $\\sen x$, y convertimos $\\cos^2 x = 1 - \\sen^2 x$.',
            formulaKatex: '\\int \\cos^3 x\\,dx = \\int \\cos^2 x \\cdot \\cos x\\,dx = \\int (1 - \\sen^2 x)\\cos x\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Sustitución $t = \\sen x$',
            explanation: 'Definimos $t = \\sen x \\implies dt = \\cos x\\,dx$. La integral se vuelve polinómica en $t$ y luego regresamos a $x$.',
            formulaKatex: '\\int (1 - t^2)\\,dt = t - \\frac{t^3}{3} + C = \\sen x - \\frac{\\sen^3 x}{3} + C',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\int \\cos^4 x\\,dx$',
        questionPrompt: 'Calcular $\\int \\cos^4 x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primera aplicación de ángulo doble',
            explanation: 'Escribimos $\\cos^4 x = (\\cos^2 x)^2$ y desarrollamos el cuadrado del binomio.',
            formulaKatex: '\\cos^4 x = \\left(\\frac{1 + \\cos(2x)}{2}\\right)^2 = \\frac{1}{4} + \\frac{1}{2}\\cos(2x) + \\frac{1}{4}\\cos^2(2x)',
          },
          {
            stepNumber: 2,
            title: 'Segunda aplicación de ángulo doble e integración',
            explanation: 'Reducimos $\\cos^2(2x) = \\frac{1 + \\cos(4x)}{2}$ para eliminar el término cuadrático restante y luego integramos término a término.',
            formulaKatex: '\\cos^4 x = \\frac{1}{4} + \\frac{1}{2}\\cos(2x) + \\frac{1}{8}(1 + \\cos(4x)) = \\frac{3}{8} + \\frac{1}{2}\\cos(2x) + \\frac{1}{8}\\cos(4x)',
            keyTakeaway: 'Integrando cada sumando: $\\int \\cos^4 x\\,dx = \\frac{3}{8}x + \\frac{1}{4}\\sen(2x) + \\frac{1}{32}\\sen(4x) + C$.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\int \\cos^2 x \\sen^2 x\\,dx$',
        questionPrompt: 'Calcular $\\int \\cos^2 x \\sen^2 x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Producto de identidades de ángulo doble',
            explanation: 'Multiplicamos las dos identidades dadas (equivalentemente $\\cos x \\sen x = \\frac{1}{2}\\sen(2x)$) para formar una diferencia de cuadrados.',
            formulaKatex: '\\cos^2 x \\sen^2 x = \\frac{1 + \\cos(2x)}{2} \\cdot \\frac{1 - \\cos(2x)}{2} = \\frac{1 - \\cos^2(2x)}{4} = \\frac{\\sen^2(2x)}{4}',
          },
          {
            stepNumber: 2,
            title: 'Nueva reducción de grado e integración',
            explanation: 'Aplicamos $\\sen^2(2x) = \\frac{1 - \\cos(4x)}{2}$ y luego integramos.',
            formulaKatex: '\\int \\frac{1 - \\cos(4x)}{8}\\,dx = \\frac{1}{8}x - \\frac{1}{32}\\sen(4x) + C',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Primitivas trigonométricas halladas por ángulo doble y sustitución t = sen(x) con constante C.',
      katex: 'a) \\frac{1}{2}x + \\frac{1}{4}\\sen(2x) + C \\\\ b) \\sen x - \\frac{\\sen^3 x}{3} + C \\\\ c) \\frac{3}{8}x + \\frac{1}{4}\\sen(2x) + \\frac{1}{32}\\sen(4x) + C \\\\ d) \\frac{1}{8}x - \\frac{1}{32}\\sen(4x) + C',
    },
    difficulty: 'Básico',
    tags: ['Primitivas', 'Trigonométricas', 'Ángulo Doble', 'TP 5'],
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Para potencias pares de seno o coseno usá siempre las fórmulas del ángulo doble; para potencias impares separá una unidad y sustituí la cofunción. No te olvides de dividir por la derivada del argumento ($2$ en $\\cos(2x)$ y $4$ en $\\cos(4x)$).',
    },
    referenceFormula: {
      formula: '\\cos^2 u = \\frac{1 + \\cos(2u)}{2}, \\qquad \\sen^2 u = \\frac{1 - \\cos(2u)}{2}',
      title: 'Identidades de Reducción Trigonométrica',
      canonPage: 'Página 2 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Olvidar el factor $1/2$ o $1/4$ al integrar $\\cos(2x)$ o $\\cos(4x)$',
        mistakeType: 'Error de Sustitución',
        explanation: 'Al integrar $\\cos(kx)$ la primitiva es $\\frac{1}{k}\\sen(kx) + C$, nunca $\\sen(kx)$. En $c)$ y $d)$ el doble uso del ángulo doble produce $4x$, cuya primitiva lleva factor $\\frac{1}{4}$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp5-07-1',
        author: 'Tomás Quiroga',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En el inciso $b)$ también podría usarse $\\cos^2 x = \\frac{1+\\cos(2x)}{2}$?',
        votes: 14,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 2 días',
            text: 'Conviene mucho más separar $\\cos x\\,dx$: así $\\int (1 - \\sen^2 x)\\cos x\\,dx$ sale en un paso con $t = \\sen x$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp5-08',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 8,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 5)',
    title: 'Método de integración por partes (ILPET, reiteradas y cíclicas)',
    statement: `Resolver aplicando el método de integración por partes:
a) $\\int x e^x\\,dx$
b) $\\int x^2 e^x\\,dx$
c) $\\int (3 + x)\\sen x\\,dx$
d) $\\int (2 - x^2)\\cos x\\,dx$
e) $\\int \\sen^2 x\\,dx$
f) $\\int (x + 2)^{\\frac{1}{2}} x^2\\,dx$
g) $\\int x^2 \\ln x\\,dx$
h) $\\int \\ln(x)\\,dx$
i) $\\int \\sen(\\ln x)\\,dx$
j) $\\int \\left(\\frac{x}{\\sqrt{2 + x}}\\right)dx$
k) $\\int x 3^x\\,dx$
l) $\\int \\cos x\\,e^{x/3}\\,dx$
m) $\\int \\arcsen x\\,dx$
n) $\\int x\\sqrt{2 - x}\\,dx$`,
    strategy: {
      phenomenon: 'Cuando el integrando es producto de funciones de distinta naturaleza (polinómica por exponencial, trigonométrica, logarítmica o trigonométrica inversa), la regla del producto invertida transforma $\\int u\\,dv$ en $uv - \\int v\\,du$. En productos trigonométrica-exponencial o $\\sen(\\ln x)$ aparecen integrales cíclicas.',
      referenceSystem: 'Fórmula $\\int u\\,dv = u\\cdot v - \\int v\\,du$ y criterio de prioridad ILPET (Inversas trigonométricas, Logarítmicas, Polinómicas, Exponenciales, Trigonométricas) para elegir $u$ (salvo en $f, j, n$ donde $u$ es el factor polinómico para bajar el grado frente a la raíz lineal).',
      roadmap: 'Para cada uno de los 14 incisos $a)$–$n)$ identificamos explícitamente $u, du, dv, v$, aplicamos partes (reiterando cuando el grado es $2$ o despejando la incógnita $I$ en integrales cíclicas) y agregamos $+ C$.',
    },
    initialData: [
      {
        label: 'Fórmula de partes',
        symbol: '\\int u\\,dv',
        value: 'u \\cdot v - \\int v\\,du',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Proviene de integrar la regla de derivación del producto $(u\\cdot v)\' = u\'v + uv\'$.',
        mentionInStatement: 'integración por partes',
      },
      {
        label: 'Prioridad sugerida para u',
        symbol: 'u',
        value: 'Inversa, Logarítmica, Polinómica, Exp, Trig',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'La regla ILPET elige como $u$ la función cuya derivada sea más simple que ella misma (por ejemplo $\\ln x$ o $\\arcsen x$, que desaparecen al derivar).',
        mentionInStatement: 'método de integración por partes',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva de f(x) = x·eˣ y verificación gráfica',
      subtitle: 'Variá la constante C para desplazar F(x) = (x - 1)eˣ + C sin cambiar su derivada f(x) = x·eˣ',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 2.5],
      yRange: [-3, 6],
      probeInitial: 1,
      constantCConfig: { min: -2, max: 3, step: 0.25, initial: 0, label: 'Constante C' },
      curves: [
        { label: 'F(x)+C = (x - 1)e^x + C', expr: '(x - 1) * exp(x) + C', color: '#2563eb' },
        { label: 'f(x) = x·e^x', expr: 'x * exp(x)', color: '#d97706', dashed: true },
      ],
      points: [
        { x: 0, y: -1, label: 'F(0) = -1 (C=0, mínimo de F)', style: 'critical' },
      ],
    },
    glossary: [
      {
        symbol: 'I = \\dots - kI',
        name: 'Integral cíclica',
        value: '(1+k)I = \\text{términos} + C',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Al aplicar partes dos veces en $e^{ax}\\cos(bx)$ o $\\sen(\\ln x)$, reaparece la integral original $I$ con distinto coeficiente y se despeja algebraicamente.',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\int x e^x\\,dx$',
        questionPrompt: 'Resolver $\\int x e^x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Elección de $u$ y $dv$ (ILPET: polinómica antes que exponencial)',
            explanation: 'Tomamos $u = x \\implies du = dx$ y $dv = e^x\\,dx \\implies v = e^x$.',
            formulaKatex: '\\int x e^x\\,dx = x e^x - \\int e^x\\,dx = x e^x - e^x + C = e^x(x - 1) + C',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\int x^2 e^x\\,dx$',
        questionPrompt: 'Resolver $\\int x^2 e^x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primera aplicación de partes',
            explanation: 'Elegimos $u = x^2 \\implies du = 2x\\,dx$ y $dv = e^x\\,dx \\implies v = e^x$.',
            formulaKatex: '\\int x^2 e^x\\,dx = x^2 e^x - 2\\int x e^x\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Segunda aplicación usando el resultado de a)',
            explanation: 'Reemplazamos $\\int x e^x\\,dx = e^x(x - 1) + C_1$ (atención a incluir $x^2$ en el resultado final, corrigiendo la omisión de potencia en algunos apuntes).',
            formulaKatex: 'x^2 e^x - 2e^x(x - 1) + C = e^x(x^2 - 2x + 2) + C',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\int (3 + x)\\sen x\\,dx$',
        questionPrompt: 'Resolver $\\int (3 + x)\\sen x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Elección $u = 3 + x$, $dv = \\sen x\\,dx$',
            explanation: 'Derivamos $u = 3 + x \\implies du = dx$ e integramos $dv = \\sen x\\,dx \\implies v = -\\cos x$.',
            formulaKatex: '\\int (3 + x)\\sen x\\,dx = -(3 + x)\\cos x - \\int (-\\cos x)\\,dx = -(3 + x)\\cos x + \\sen x + C',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\int (2 - x^2)\\cos x\\,dx$',
        questionPrompt: 'Resolver $\\int (2 - x^2)\\cos x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primera integración por partes',
            explanation: 'Tomamos $u = 2 - x^2 \\implies du = -2x\\,dx$ y $dv = \\cos x\\,dx \\implies v = \\sen x$.',
            formulaKatex: '\\int (2 - x^2)\\cos x\\,dx = (2 - x^2)\\sen x + 2\\int x\\sen x\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Segunda integración por partes sobre $\\int x\\sen x\\,dx$',
            explanation: 'En la nueva integral elegimos $u_1 = x \\implies du_1 = dx$ y $dv_1 = \\sen x\\,dx \\implies v_1 = -\\cos x$, luego agrupamos los términos con $\\sen x$.',
            formulaKatex: '(2 - x^2)\\sen x + 2\\big(-x\\cos x + \\int \\cos x\\,dx\\big) = (2 - x^2)\\sen x - 2x\\cos x + 2\\sen x + C = (4 - x^2)\\sen x - 2x\\cos x + C',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\int \\sen^2 x\\,dx$',
        questionPrompt: 'Resolver $\\int \\sen^2 x\\,dx$ por partes.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomponer $\\sen^2 x = \\sen x \\cdot \\sen x$ y despejar $I$',
            explanation: 'Sea $I = \\int \\sen^2 x\\,dx$. Tomamos $u = \\sen x \\implies du = \\cos x\\,dx$ y $dv = \\sen x\\,dx \\implies v = -\\cos x$.',
            formulaKatex: 'I = -\\sen x\\cos x + \\int \\cos^2 x\\,dx = -\\sen x\\cos x + \\int (1 - \\sen^2 x)\\,dx = -\\sen x\\cos x + x - I + C_1',
          },
          {
            stepNumber: 2,
            title: 'Despeje algebraico de $I$',
            explanation: 'Pasamos $-I$ sumando al primer miembro y usamos $2\\sen x\\cos x = \\sen(2x)$.',
            formulaKatex: '2I = x - \\sen x\\cos x + C_1 \\implies I = \\frac{1}{2}\\left[x - \\frac{\\sen(2x)}{2}\\right] + C',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f) $\\int (x + 2)^{1/2} x^2\\,dx$',
        questionPrompt: 'Resolver $\\int (x + 2)^{\\frac{1}{2}} x^2\\,dx$ ($x \\ge -2$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Primera aplicación de partes ($u = x^2$)',
            explanation: 'Elegimos $u = x^2 \\implies du = 2x\\,dx$ y $dv = (x + 2)^{1/2}\\,dx \\implies v = \\frac{2}{3}(x + 2)^{3/2}$.',
            formulaKatex: 'I = \\frac{2}{3}x^2(x+2)^{3/2} - \\frac{4}{3}\\int x(x+2)^{3/2}\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Segunda aplicación sobre $\\int x(x+2)^{3/2}\\,dx$',
            explanation: 'Tomamos $u_1 = x \\implies du_1 = dx$ y $dv_1 = (x+2)^{3/2}\\,dx \\implies v_1 = \\frac{2}{5}(x+2)^{5/2}$. Luego $\\int (x+2)^{5/2}\\,dx = \\frac{2}{7}(x+2)^{7/2}$.',
            formulaKatex: '\\int x(x+2)^{3/2}\\,dx = \\frac{2}{5}x(x+2)^{5/2} - \\frac{2}{5}\\cdot\\frac{2}{7}(x+2)^{7/2} + C_1 = \\frac{2}{5}x(x+2)^{5/2} - \\frac{4}{35}(x+2)^{7/2} + C_1',
            keyTakeaway: 'Sustituyendo en $I$: $I = \\frac{2}{3}x^2(x+2)^{\\frac{3}{2}} - \\frac{4}{3}\\left[\\frac{2}{5}x(x+2)^{\\frac{5}{2}} - \\frac{4}{35}(x+2)^{\\frac{7}{2}}\\right] + C$.',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g) $\\int x^2 \\ln x\\,dx$',
        questionPrompt: 'Resolver $\\int x^2 \\ln x\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Prioridad ILPET: $u = \\ln x$',
            explanation: 'Tomamos $u = \\ln x \\implies du = \\frac{1}{x}\\,dx$ y $dv = x^2\\,dx \\implies v = \\frac{x^3}{3}$.',
            formulaKatex: '\\int x^2\\ln x\\,dx = \\frac{x^3}{3}\\ln x - \\frac{1}{3}\\int x^2\\,dx = \\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h) $\\int \\ln(x)\\,dx$',
        questionPrompt: 'Resolver $\\int \\ln(x)\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Artificio $dv = 1\\,dx$',
            explanation: 'Elegimos $u = \\ln x \\implies du = \\frac{1}{x}\\,dx$ y $dv = dx \\implies v = x$.',
            formulaKatex: '\\int \\ln x\\,dx = x\\ln x - \\int x\\cdot\\frac{1}{x}\\,dx = x\\ln x - x + C = x(\\ln x - 1) + C',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i) $\\int \\sen(\\ln x)\\,dx$',
        questionPrompt: 'Resolver $\\int \\sen(\\ln x)\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Doble integración por partes con $dv = dx$',
            explanation: 'Sea $I = \\int \\sen(\\ln x)\\,dx$. Primero $u = \\sen(\\ln x) \\implies du = \\frac{\\cos(\\ln x)}{x}\\,dx$, $dv = dx \\implies v = x$. Luego repetimos en $\\int \\cos(\\ln x)\\,dx$ con $u_1 = \\cos(\\ln x)$, $dv_1 = dx$.',
            formulaKatex: 'I = x\\sen(\\ln x) - \\int \\cos(\\ln x)\\,dx = x\\sen(\\ln x) - \\big[x\\cos(\\ln x) + \\int \\sen(\\ln x)\\,dx\\big]',
          },
          {
            stepNumber: 2,
            title: 'Despeje de la integral cíclica $I$',
            explanation: 'Agrupamos $-I$ con $I$ en el primer miembro y dividimos por $2$.',
            formulaKatex: '2I = x\\big(\\sen(\\ln x) - \\cos(\\ln x)\\big) + C_1 \\implies I = \\frac{x}{2}\\big(\\sen(\\ln x) - \\cos(\\ln x)\\big) + C',
          },
        ],
      },
      {
        letter: 'j',
        title: 'Inciso j) $\\int \\frac{x}{\\sqrt{2 + x}}\\,dx$',
        questionPrompt: 'Resolver $\\int \\left(\\frac{x}{\\sqrt{2 + x}}\\right)dx$ ($x > -2$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Partes con $u = x$ y $dv = (2 + x)^{-1/2}\\,dx$',
            explanation: 'Derivamos $u = x \\implies du = dx$ e integramos $dv = (2 + x)^{-1/2}\\,dx \\implies v = 2(2 + x)^{1/2}$.',
            formulaKatex: '\\int \\frac{x}{\\sqrt{2+x}}\\,dx = 2x(2+x)^{1/2} - 2\\int (2+x)^{1/2}\\,dx = 2\\left[x(2+x)^{\\frac{1}{2}} - \\frac{2}{3}(2+x)^{\\frac{3}{2}}\\right] + C',
          },
        ],
      },
      {
        letter: 'k',
        title: 'Inciso k) $\\int x 3^x\\,dx$',
        questionPrompt: 'Resolver $\\int x 3^x\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Partes con $u = x$ y $dv = 3^x\\,dx$',
            explanation: 'Recordamos $\\int 3^x\\,dx = \\frac{3^x}{\\ln 3}$. Tomamos $u = x \\implies du = dx$ y $v = \\frac{3^x}{\\ln 3}$.',
            formulaKatex: '\\int x 3^x\\,dx = \\frac{x 3^x}{\\ln 3} - \\frac{1}{\\ln 3}\\int 3^x\\,dx = \\frac{3^x}{\\ln 3}\\left(x - \\frac{1}{\\ln 3}\\right) + C',
          },
        ],
      },
      {
        letter: 'l',
        title: 'Inciso l) $\\int \\cos x\\,e^{x/3}\\,dx$',
        questionPrompt: 'Resolver $\\int \\cos x\\,e^{x/3}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Doble aplicación de partes para integral cíclica',
            explanation: 'Sea $I = \\int \\cos x\\,e^{x/3}\\,dx$. En la 1ª aplicamos $u = \\cos x$ ($du = -\\sen x\\,dx$) y $dv = e^{x/3}\\,dx$ ($v = 3e^{x/3}$). En la 2ª tomamos $u_1 = \\sen x$ ($du_1 = \\cos x\\,dx$) y $dv_1 = e^{x/3}\\,dx$ ($v_1 = 3e^{x/3}$).',
            formulaKatex: 'I = 3e^{x/3}\\cos x + 3\\int \\sen x\\,e^{x/3}\\,dx = 3e^{x/3}\\cos x + 3\\Big[3e^{x/3}\\sen x - 3I\\Big]',
          },
          {
            stepNumber: 2,
            title: 'Despejar $I$ de $I = 3e^{x/3}(\\cos x + 3\\sen x) - 9I$',
            explanation: 'Sumamos $9I$ a ambos miembros obteniendo $10I$, y dividimos por $10$.',
            formulaKatex: '10I = 3e^{x/3}(\\cos x + 3\\sen x) + C_1 \\implies I = \\frac{3}{10}e^{x/3}(\\cos x + 3\\sen x) + C',
          },
        ],
      },
      {
        letter: 'm',
        title: 'Inciso m) $\\int \\arcsen x\\,dx$',
        questionPrompt: 'Resolver $\\int \\arcsen x\\,dx$ ($|x| < 1$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Partes con $u = \\arcsen x$ y $dv = dx$',
            explanation: 'Tomamos $u = \\arcsen x \\implies du = \\frac{1}{\\sqrt{1 - x^2}}\\,dx$ y $v = x$. Luego sustituimos $t = 1 - x^2 \\implies dt = -2x\\,dx$.',
            formulaKatex: '\\int \\arcsen x\\,dx = x\\arcsen x - \\int \\frac{x}{\\sqrt{1-x^2}}\\,dx = x\\arcsen x + \\frac{1}{2}\\int t^{-1/2}\\,dt = x\\arcsen x + \\sqrt{1 - x^2} + C',
          },
        ],
      },
      {
        letter: 'n',
        title: 'Inciso n) $\\int x\\sqrt{2 - x}\\,dx$',
        questionPrompt: 'Resolver $\\int x\\sqrt{2 - x}\\,dx$ ($x \\le 2$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Partes con $u = x$ y $dv = (2 - x)^{1/2}\\,dx$',
            explanation: 'Por regla de la cadena al integrar $(2 - x)^{1/2}$ aparece un signo menos: $v = -\\frac{2}{3}(2 - x)^{3/2}$, y luego integramos $(2 - x)^{3/2}$ generando otro signo menos.',
            formulaKatex: '\\int x\\sqrt{2-x}\\,dx = -\\frac{2}{3}x(2-x)^{3/2} + \\frac{2}{3}\\int (2-x)^{3/2}\\,dx = -\\frac{2}{3}x(2-x)^{\\frac{3}{2}} - \\frac{4}{15}(2-x)^{\\frac{5}{2}} + C',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las 14 integrales resueltas por integración por partes (ILPET, reiteradas y cíclicas) con constante C.',
      katex: 'a) e^x(x - 1) + C | b) e^x(x^2 - 2x + 2) + C | c) -(3 + x)\\cos x + \\sen x + C \\\\ d) (4 - x^2)\\sen x - 2x\\cos x + C | e) \\frac{1}{2}\\left[x - \\frac{\\sen(2x)}{2}\\right] + C | f) \\frac{2}{3}x^2(x+2)^{3/2} - \\frac{4}{3}\\left[\\frac{2}{5}x(x+2)^{5/2} - \\frac{4}{35}(x+2)^{7/2}\\right] + C \\\\ g) \\frac{x^3}{3}\\ln x - \\frac{x^3}{9} + C | h) x(\\ln x - 1) + C | i) \\frac{x}{2}(\\sen(\\ln x) - \\cos(\\ln x)) + C \\\\ j) 2\\left[x(2+x)^{1/2} - \\frac{2}{3}(2+x)^{3/2}\\right] + C | k) \\frac{3^x}{\\ln 3}\\left(x - \\frac{1}{\\ln 3}\\right) + C | l) \\frac{3}{10}e^{x/3}(\\cos x + 3\\sen x) + C \\\\ m) x\\arcsen x + \\sqrt{1 - x^2} + C | n) -\\frac{2}{3}x(2-x)^{3/2} - \\frac{4}{15}(2-x)^{5/2} + C',
    },
    difficulty: 'Intermedio',
    tags: ['Primitivas', 'Integración por Partes', 'ILPET', 'Cíclicas', 'TP 5'],
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'En las integrales cíclicas (como $e)$, $i)$ y $l)$) mantené siempre el mismo criterio de elección de $u$ en el segundo paso (si empezaste eligiendo la trigonométrica como $u$, volvé a elegir la trigonométrica en la segunda pasada), porque si invertís el orden volvés a $0 = 0$.',
    },
    referenceFormula: {
      formula: '\\int u\\,dv = u\\cdot v - \\int v\\,du \\qquad (\\text{Prioridad ILPET})',
      title: 'Integración por Partes',
      canonPage: 'Página 3 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Invertir la elección de $u$ y $dv$ en la segunda integración por partes',
        mistakeType: 'Trampa Cíclica',
        explanation: 'En $l)$ $\\int \\cos x\\,e^{x/3}\\,dx$, si en el paso 1 derivamos $\\cos x$ y en el paso 2 integramos $\\sen x$, deshacemos el paso 1 y obtenemos la identidad trivial $I = I$.',
      },
      {
        title: 'Perder el signo menos de la regla de la cadena en $(2-x)^k$',
        mistakeType: 'Error de Signo',
        explanation: 'En $n)$, $\\int (2 - x)^{1/2}\\,dx = -\\frac{2}{3}(2 - x)^{3/2} + C$ porque $d(2-x) = -dx$. Omitir el signo menos cambia ambos términos del resultado.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp5-08-1',
        author: 'Martina Solís',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: 'En $f)$ y $j)$, ¿no es más corto sustituir $t = \\sqrt{x+2}$ en lugar de usar partes?',
        votes: 19,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 1 día',
            text: 'Sí, la sustitución $t = \\sqrt{x+2}$ es válida, pero el enunciado del Problema 8 pide expresamente resolver aplicando el método de integración por partes.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp5-09',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 9,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 5)',
    title: 'Descomposición en fracciones simples (Casos I, II, III y división previa)',
    statement: `Resolver aplicando el método de integración por descomposición en fracciones simples:
a) $\\int \\frac{x + 1}{x^2 - 4}\\,dx$
b) $\\int \\frac{x^2}{9 - x^2}\\,dx$
c) $\\int \\frac{2x}{x^2 + x - 2}\\,dx$
d) $\\int \\frac{5 - x}{x^2 + 2x + 1}\\,dx$
e) $\\int \\frac{x^3}{x^2 + 4x + 4}\\,dx$
f) $\\int \\frac{x - 2}{x^2 + 1}\\,dx$
g) $\\int \\frac{x + 5}{x^3 - 6x^2 + 9x}\\,dx$
h) $\\int \\frac{x^2 - 3x}{(x - 1)(x^2 - 4x + 4)}\\,dx$
i) $\\int \\frac{3}{(x - 2)(x^2 + 9)}\\,dx$
j) $\\int \\frac{x^4}{1 - x^{10}}\\,dx$
k) $\\int \\frac{e^x}{e^{2x} - 4}\\,dx$
l) $\\int \\frac{\\ln x + 1}{x(\\ln^3 x + \\ln^2 x - 2\\ln x)}\\,dx$`,
    strategy: {
      phenomenon: 'Toda función racional $\\frac{P(x)}{Q(x)}$ admite primitivas elementales: si $\\operatorname{gr}(P) \\ge \\operatorname{gr}(Q)$ se divide primero; si es propia, se factoriza $Q(x)$ en $\\R$ en factores lineales simples (Caso I), lineales múltiples (Caso II) y cuadráticos irreducibles (Caso III). En $j, k, l$ una sustitución previa convierte el integrando en racional.',
      referenceSystem: 'División polinómica $P(x) = C(x)Q(x) + R(x)$ con $\\operatorname{gr}(R) < \\operatorname{gr}(Q)$, descomposición en fracciones simples y primitivas inmediatas ($\\ln|x-r|$, $(x-r)^{-k}$ y $\\arctg$).',
      roadmap: 'Resolvemos los 12 incisos $a)$–$l)$ verificando primero el grado del numerador, factorizando el denominador, hallando todas las constantes por evaluación en raíces o igualación de coeficientes e integrando término a término con $+ C$.',
    },
    initialData: [
      {
        label: 'Condición de fracción propia',
        symbol: '\\operatorname{gr}(P) < \\operatorname{gr}(Q)',
        value: 'Dividir primero si gr(P) >= gr(Q)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'En $b)$ y $e)$ el numerador tiene grado mayor o igual que el denominador; sin división previa la descomposición falla.',
        mentionInStatement: 'fracciones simples',
      },
      {
        label: 'Sustituciones previas',
        symbol: 'j, k, l',
        value: 't = x^5 | t = e^x | t = ln(x)',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Transforman integrandos no racionales o de grado elevado en cocientes de polinomios tratables por fracciones simples.',
        mentionInStatement: '1 - x^{10}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva F(x)+C de (x+1)/(x² - 4) e integrando f(x)',
      subtitle: 'Observá las asíntotas verticales en x = -2 y x = 2 donde se anula el denominador',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-5, 5],
      yRange: [-5, 5],
      probeInitial: 0,
      constantCConfig: { min: -3, max: 3, step: 0.25, initial: 0, label: 'Constante C' },
      curves: [
        { label: 'F(x)+C = (1/4)ln|x+2| + (3/4)ln|x-2| + C', expr: 'abs(x) != 2 ? 0.25 * (ln(abs(x + 2)) + 3 * ln(abs(x - 2))) + C : NaN', color: '#2563eb' },
        { label: 'f(x) = (x+1)/(x² - 4)', expr: 'abs(x) != 2 ? (x + 1) / (x * x - 4) : NaN', color: '#d97706', dashed: true },
      ],
      asymptotes: [
        { type: 'vertical', value: -2, label: 'x = -2' },
        { type: 'vertical', value: 2, label: 'x = 2' },
      ],
    },
    glossary: [
      {
        symbol: '\\frac{A}{x-r} + \\frac{B}{(x-r)^2}',
        name: 'Caso II (raíz doble)',
        value: 'Un término por cada potencia hasta m',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Cada raíz real de multiplicidad $m$ aporta $m$ fracciones simples con denominadores $(x-r)^1, \\dots, (x-r)^m$.',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\int \\frac{x + 1}{x^2 - 4}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x + 1}{x^2 - 4}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso I: raíces reales simples $x = 2$ y $x = -2$',
            explanation: 'Factorizamos $x^2 - 4 = (x - 2)(x + 2)$, planteamos $\\frac{x + 1}{x^2 - 4} = \\frac{A}{x + 2} + \\frac{B}{x - 2}$ y multiplicamos por $(x+2)(x-2)$: $x + 1 = A(x - 2) + B(x + 2)$. Evaluando en $x = -2$ sale $-1 = -4A \\implies A = \\frac{1}{4}$; en $x = 2$ sale $3 = 4B \\implies B = \\frac{3}{4}$.',
            formulaKatex: '\\int \\left(\\frac{1/4}{x + 2} + \\frac{3/4}{x - 2}\\right)dx = \\frac{1}{4}\\big[\\ln|x + 2| + 3\\ln|x - 2|\\big] + C',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\int \\frac{x^2}{9 - x^2}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x^2}{9 - x^2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'División previa por igual grado',
            explanation: 'Como $\\operatorname{gr}(P) = \\operatorname{gr}(Q) = 2$, dividimos (o reescribimos $x^2 = -(9 - x^2) + 9$).',
            formulaKatex: '\\frac{x^2}{9 - x^2} = -1 + \\frac{9}{9 - x^2} = -1 + \\frac{9}{(3 - x)(3 + x)}',
          },
          {
            stepNumber: 2,
            title: 'Fracciones simples sobre $\\frac{9}{(3 - x)(3 + x)}$',
            explanation: 'Planteamos $\\frac{9}{(3-x)(3+x)} = \\frac{A}{3+x} + \\frac{B}{3-x} \\implies 9 = A(3-x) + B(3+x)$. Con $x = -3$ resulta $A = \\frac{3}{2}$; con $x = 3$ resulta $B = \\frac{3}{2}$. Integramos recordando $\\int \\frac{dx}{3-x} = -\\ln|3-x|$.',
            formulaKatex: '\\int \\left(-1 + \\frac{3/2}{x + 3} + \\frac{3/2}{3 - x}\\right)dx = -x + \\frac{3}{2}\\ln|x + 3| - \\frac{3}{2}\\ln|x - 3| + C = -x + \\frac{3}{2}\\ln\\left|\\frac{x + 3}{x - 3}\\right| + C',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\int \\frac{2x}{x^2 + x - 2}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{2x}{x^2 + x - 2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso I: factorización $(x - 1)(x + 2)$',
            explanation: 'Planteamos $\\frac{2x}{(x-1)(x+2)} = \\frac{A}{x - 1} + \\frac{B}{x + 2} \\implies 2x = A(x + 2) + B(x - 1)$. Evaluando en $x = 1$: $2 = 3A \\implies A = \\frac{2}{3}$; en $x = -2$: $-4 = -3B \\implies B = \\frac{4}{3}$.',
            formulaKatex: '\\int \\left(\\frac{2/3}{x - 1} + \\frac{4/3}{x + 2}\\right)dx = \\frac{2}{3}\\ln|x - 1| + \\frac{4}{3}\\ln|x + 2| + C',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\int \\frac{5 - x}{x^2 + 2x + 1}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{5 - x}{x^2 + 2x + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso II: raíz doble $x = -1$',
            explanation: 'Como $x^2 + 2x + 1 = (x + 1)^2$, planteamos $\\frac{5 - x}{(x + 1)^2} = \\frac{A}{x + 1} + \\frac{B}{(x + 1)^2} \\implies 5 - x = A(x + 1) + B$. Evaluando en $x = -1$: $B = 6$; igualando el coeficiente de $x$: $A = -1$.',
            formulaKatex: '\\int \\left(-\\frac{1}{x + 1} + \\frac{6}{(x + 1)^2}\\right)dx = -\\ln|x + 1| - \\frac{6}{x + 1} + C',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\int \\frac{x^3}{x^2 + 4x + 4}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x^3}{x^2 + 4x + 4}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'División de polinomios ($\\operatorname{gr}(P) = 3 > 2$)',
            explanation: 'Dividiendo $x^3$ entre $x^2 + 4x + 4$ obtenemos cociente $x - 4$ y resto $12x + 16$: en efecto, $(x - 4)(x^2 + 4x + 4) + (12x + 16) = x^3$.',
            formulaKatex: '\\frac{x^3}{(x + 2)^2} = x - 4 + \\frac{12x + 16}{(x + 2)^2}',
          },
          {
            stepNumber: 2,
            title: 'Caso II sobre el resto $\\frac{12x + 16}{(x + 2)^2}$',
            explanation: 'Planteamos $\\frac{12x + 16}{(x+2)^2} = \\frac{A}{x + 2} + \\frac{B}{(x + 2)^2} \\implies 12x + 16 = A(x + 2) + B$. Resulta $A = 12$ y en $x = -2$, $B = -8$.',
            formulaKatex: '\\int \\left(x - 4 + \\frac{12}{x + 2} - \\frac{8}{(x + 2)^2}\\right)dx = \\frac{x^2}{2} - 4x + 12\\ln|x + 2| + \\frac{8}{x + 2} + C',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f) $\\int \\frac{x - 2}{x^2 + 1}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x - 2}{x^2 + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separación en derivada del denominador y $\\arctg$',
            explanation: 'El denominador $x^2 + 1$ es irreducible en $\\R$. Separamos la fracción en dos términos inmediatos (el primero con sustitución $t = x^2 + 1 \\implies dt = 2x\\,dx$).',
            formulaKatex: '\\int \\frac{x}{x^2 + 1}\\,dx - 2\\int \\frac{1}{x^2 + 1}\\,dx = \\frac{1}{2}\\ln(x^2 + 1) - 2\\arctg x + C',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g) $\\int \\frac{x + 5}{x^3 - 6x^2 + 9x}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x + 5}{x^3 - 6x^2 + 9x}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización $x(x - 3)^2$ (raíz simple $0$ y doble $3$)',
            explanation: 'Planteamos $\\frac{x + 5}{x(x - 3)^2} = \\frac{A}{x} + \\frac{B}{x - 3} + \\frac{D}{(x - 3)^2} \\implies x + 5 = A(x - 3)^2 + Bx(x - 3) + Dx$.',
            formulaKatex: 'x = 0 \\implies 5 = 9A \\implies A = \\frac{5}{9}; \\quad x = 3 \\implies 8 = 3D \\implies D = \\frac{8}{3}; \\quad [x^2]:\\; 0 = A + B \\implies B = -\\frac{5}{9}',
          },
          {
            stepNumber: 2,
            title: 'Integración término a término',
            explanation: 'Integramos los dos logaritmos y la potencia $(x - 3)^{-2}$.',
            formulaKatex: '\\int \\left(\\frac{5/9}{x} - \\frac{5/9}{x - 3} + \\frac{8/3}{(x - 3)^2}\\right)dx = \\frac{5}{9}\\ln|x| - \\frac{5}{9}\\ln|x - 3| - \\frac{8}{3(x - 3)} + C',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h) $\\int \\frac{x^2 - 3x}{(x - 1)(x^2 - 4x + 4)}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x^2 - 3x}{(x - 1)(x^2 - 4x + 4)}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización $(x - 1)(x - 2)^2$ y cálculo de constantes',
            explanation: 'Planteamos $\\frac{x^2 - 3x}{(x - 1)(x - 2)^2} = \\frac{A}{x - 1} + \\frac{B}{x - 2} + \\frac{D}{(x - 2)^2} \\implies x^2 - 3x = A(x - 2)^2 + B(x - 1)(x - 2) + D(x - 1)$.',
            formulaKatex: 'x = 1 \\implies -2 = A; \\quad x = 2 \\implies -2 = D; \\quad [x^2]:\\; 1 = A + B \\implies B = 3',
          },
          {
            stepNumber: 2,
            title: 'Integración',
            explanation: 'Sustituimos $A = -2, B = 3, D = -2$ e integramos cada sumando.',
            formulaKatex: '\\int \\left(-\\frac{2}{x - 1} + \\frac{3}{x - 2} - \\frac{2}{(x - 2)^2}\\right)dx = -2\\ln|x - 1| + 3\\ln|x - 2| + \\frac{2}{x - 2} + C',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i) $\\int \\frac{3}{(x - 2)(x^2 + 9)}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{3}{(x - 2)(x^2 + 9)}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso I + Caso III ($x^2 + 9$ irreducible)',
            explanation: 'Planteamos $\\frac{3}{(x - 2)(x^2 + 9)} = \\frac{A}{x - 2} + \\frac{Bx + D}{x^2 + 9} \\implies 3 = A(x^2 + 9) + (Bx + D)(x - 2)$.',
            formulaKatex: 'x = 2 \\implies 3 = 13A \\implies A = \\frac{3}{13}; \\quad [x^2]:\\; 0 = A + B \\implies B = -\\frac{3}{13}; \\quad [x^0]:\\; 3 = 9A - 2D \\implies D = -\\frac{6}{13}',
          },
          {
            stepNumber: 2,
            title: 'Integración de logaritmos y $\\arctg(x/3)$',
            explanation: 'Separamos $\\frac{Bx + D}{x^2 + 9} = -\\frac{3}{26}\\frac{2x}{x^2 + 9} - \\frac{6}{13}\\frac{1}{x^2 + 9}$, usando $\\int \\frac{dx}{x^2 + 3^2} = \\frac{1}{3}\\arctg\\left(\\frac{x}{3}\\right)$.',
            formulaKatex: '\\frac{3}{13}\\ln|x - 2| - \\frac{3}{26}\\ln(x^2 + 9) - \\frac{6}{13}\\cdot\\frac{1}{3}\\arctg\\left(\\frac{x}{3}\\right) + C = \\frac{3}{13}\\ln\\left|\\frac{x - 2}{\\sqrt{x^2 + 9}}\\right| - \\frac{2}{13}\\arctg\\left(\\frac{x}{3}\\right) + C',
          },
        ],
      },
      {
        letter: 'j',
        title: 'Inciso j) $\\int \\frac{x^4}{1 - x^{10}}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{x^4}{1 - x^{10}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución previa $t = x^5$',
            explanation: 'Notamos que $x^{10} = (x^5)^2$ y el numerador contiene a $(x^5)\'$ salvo constante: sea $t = x^5 \\implies dt = 5x^4\\,dx \\implies x^4\\,dx = \\frac{dt}{5}$.',
            formulaKatex: '\\int \\frac{x^4}{1 - (x^5)^2}\\,dx = \\frac{1}{5}\\int \\frac{dt}{1 - t^2}',
          },
          {
            stepNumber: 2,
            title: 'Fracciones simples y corrección de errata en la Guía',
            explanation: 'Descomponemos $\\frac{1}{(1-t)(1+t)} = \\frac{1/2}{1+t} + \\frac{1/2}{1-t}$. Nota: la sección Respuestas de la guía imprime por error de tipografía $\\frac{1}{10} + \\ln|\\dots|$ y adjunta $(t = \\ln x)$ que pertenece al inciso $l)$; la constante $\\frac{1}{10}$ multiplica al logaritmo.',
            formulaKatex: '\\frac{1}{10}\\big(\\ln|1 + t| - \\ln|1 - t|\\big) + C = \\frac{1}{10}\\ln\\left|\\frac{x^5 + 1}{x^5 - 1}\\right| + C',
          },
        ],
      },
      {
        letter: 'k',
        title: 'Inciso k) $\\int \\frac{e^x}{e^{2x} - 4}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{e^x}{e^{2x} - 4}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = e^x$ y fracciones simples',
            explanation: 'Con $t = e^x \\implies dt = e^x\\,dx$, tenemos $\\int \\frac{dt}{t^2 - 4}$. Descomponemos $\\frac{1}{(t-2)(t+2)} = \\frac{1/4}{t - 2} - \\frac{1/4}{t + 2}$.',
            formulaKatex: '\\int \\frac{e^x}{e^{2x} - 4}\\,dx = \\int \\frac{dt}{t^2 - 4} = \\frac{1}{4}\\ln\\left|\\frac{t - 2}{t + 2}\\right| + C = \\frac{1}{4}\\ln\\left|\\frac{e^x - 2}{e^x + 2}\\right| + C',
          },
        ],
      },
      {
        letter: 'l',
        title: 'Inciso l) $\\int \\frac{\\ln x + 1}{x(\\ln^3 x + \\ln^2 x - 2\\ln x)}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{\\ln x + 1}{x(\\ln^3 x + \\ln^2 x - 2\\ln x)}\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\ln x \\implies dt = \\frac{dx}{x}$',
            explanation: 'Transformamos la integral en una función racional en $t$ y factorizamos $t^3 + t^2 - 2t = t(t - 1)(t + 2)$.',
            formulaKatex: '\\int \\frac{t + 1}{t(t - 1)(t + 2)}\\,dt = \\int \\left(\\frac{A}{t} + \\frac{B}{t - 1} + \\frac{D}{t + 2}\\right)dt',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de $A, B, D$ e integración',
            explanation: 'De $t + 1 = A(t - 1)(t + 2) + Bt(t + 2) + Dt(t - 1)$ evaluando en $t = 0, 1, -2$ obtenemos $A = -\\frac{1}{2}$, $B = \\frac{2}{3}$, $D = -\\frac{1}{6}$. Luego volvemos a $t = \\ln x$.',
            formulaKatex: '-\\frac{1}{2}\\ln|t| + \\frac{2}{3}\\ln|t - 1| - \\frac{1}{6}\\ln|t + 2| + C = -\\frac{1}{2}\\ln|\\ln x| + \\frac{2}{3}\\ln|\\ln x - 1| - \\frac{1}{6}\\ln|\\ln x + 2| + C',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las 12 integrales racionales y reducibles resueltas por división previa y fracciones simples con constante C.',
      katex: 'a) \\frac{1}{4}[\\ln|x+2| + 3\\ln|x-2|] + C | b) -x + \\frac{3}{2}\\ln\\left|\\frac{x+3}{x-3}\\right| + C | c) \\frac{2}{3}\\ln|x-1| + \\frac{4}{3}\\ln|x+2| + C \\\\ d) -\\frac{6}{x+1} - \\ln|x+1| + C | e) \\frac{x^2}{2} - 4x + \\frac{8}{x+2} + 12\\ln|x+2| + C | f) \\frac{1}{2}\\ln(x^2+1) - 2\\arctg x + C \\\\ g) \\frac{5}{9}\\ln|x| - \\frac{8}{3(x-3)} - \\frac{5}{9}\\ln|x-3| + C | h) -2\\ln|x-1| + \\frac{2}{x-2} + 3\\ln|x-2| + C | i) \\frac{3}{13}\\ln\\left|\\frac{x-2}{\\sqrt{x^2+9}}\\right| - \\frac{2}{13}\\arctg\\left(\\frac{x}{3}\\right) + C \\\\ j) \\frac{1}{10}\\ln\\left|\\frac{x^5+1}{x^5-1}\\right| + C | k) \\frac{1}{4}\\ln\\left|\\frac{e^x-2}{e^x+2}\\right| + C | l) -\\frac{1}{2}\\ln|\\ln x| + \\frac{2}{3}\\ln|\\ln x - 1| - \\frac{1}{6}\\ln|\\ln x + 2| + C',
    },
    difficulty: 'Avanzado',
    tags: ['Primitivas', 'Fracciones Simples', 'División de Polinomios', 'TP 5'],
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Siempre revisá el grado del numerador antes de descomponer. Si $\\operatorname{gr}(P) \\ge \\operatorname{gr}(Q)$ (como en $b)$ y $e)$) debés hacer primero la división larga de polinomios.',
    },
    referenceFormula: {
      formula: '\\frac{P(x)}{Q(x)} = C(x) + \\frac{R(x)}{Q(x)}, \\qquad \\int \\frac{dx}{(x-a)^2 + b^2} = \\frac{1}{b}\\arctg\\left(\\frac{x-a}{b}\\right) + C',
      title: 'División Polinómica y Fracciones Simples',
      canonPage: 'Página 4 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Errata de impresión en Respuestas de la Guía para 9j)',
        mistakeType: 'Fe de Erratas Oficial',
        explanation: 'La sección Respuestas imprime $\\frac{1}{10} + \\ln|\\frac{x^5+1}{x^5-1}| + C \\; (t=\\ln x)$. El signo $+$ es una errata tipográfica (el factor $\\frac{1}{10}$ multiplica al logaritmo) y $(t=\\ln x)$ corresponde al inciso $l)$.',
      },
      {
        title: 'Olvidar el signo menos al integrar $\\frac{1}{a - x}$',
        mistakeType: 'Error de Signo',
        explanation: 'En $b)$ y $j)$, $\\int \\frac{dx}{3 - x} = -\\ln|3 - x| + C$, no $+\\ln|3 - x|$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp5-09-1',
        author: 'Luciano Benítez',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: 'En $i)$ me quedó $-\\frac{3}{26}\\ln(x^2+9)$ pero la respuesta de la guía dice $\\frac{3}{13}\\ln|\\frac{x-2}{\\sqrt{x^2+9}}|$; ¿es lo mismo?',
        votes: 22,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 3 días',
            text: 'Exactamente igual: por propiedad de logaritmos, $-\\frac{3}{26}\\ln(x^2+9) = -\\frac{3}{13}\\ln\\sqrt{x^2+9}$, que al combinarse con $+\\frac{3}{13}\\ln|x-2|$ forma el cociente.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp5-10',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 10,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 5)',
    title: 'Cuadráticas irreducibles en el denominador: completar cuadrados y descomponer',
    statement: `Calcular:
a) $\\int \\frac{1}{x^2 + 2x + 5}\\,dx$
b) $\\int \\frac{x - 3}{x^2 + 2x + 5}\\,dx$
c) $\\int \\frac{x}{(x - 2)(x^2 + 2x + 5)}\\,dx$`,
    strategy: {
      phenomenon: 'El trinomio $x^2 + 2x + 5$ tiene discriminante $\\Delta = 4 - 20 = -16 < 0$, por lo que es irreducible en $\\R$. Completando cuadrados se escribe $(x + 1)^2 + 2^2$, reduciendo el denominador a la forma estándar de $\\arctg$, mientras que todo numerador lineal $Mx + N$ se separa en un múltiplo de la derivada $(2x + 2)$ más una constante.',
      referenceSystem: 'Completación de cuadrados $x^2 + 2x + 5 = (x + 1)^2 + 4$, identidad $x - 3 = \\frac{1}{2}(2x + 2) - 4$ y Caso III de fracciones simples.',
      roadmap: 'En $a)$ completamos cuadrados y usamos $\\arctg$; en $b)$ armamos la derivada del denominador $2x + 2$ y reutilizamos $a)$; en $c)$ descomponemos en $\\frac{A}{x - 2} + \\frac{Bx + D}{x^2 + 2x + 5}$ y aplicamos $a)$ y $b)$.',
    },
    initialData: [
      {
        label: 'Cuadrática irreducible',
        symbol: 'x^2 + 2x + 5',
        value: '(x + 1)^2 + 2^2',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'El discriminante $\\Delta = -16 < 0$ impide factorizar en $\\R$, y al completar cuadrados queda suma de cuadrados con $a = 2$.',
        mentionInStatement: 'x^2 + 2x + 5',
      },
      {
        label: 'Derivada del denominador',
        symbol: '(x^2 + 2x + 5)\'',
        value: '2x + 2',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Permite separar la parte $\\ln(x^2 + 2x + 5)$ de la parte $\\arctg\\left(\\frac{x+1}{2}\\right)$ en $b)$ y $c)$.',
        mentionInStatement: 'x - 3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva F(x)+C = ½ arctg((x+1)/2) + C del inciso a)',
      subtitle: 'La curva F(x) es acotada entre asíntotas horizontales y tiene pendiente máxima f(-1) = 1/4',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-6, 4],
      yRange: [-2.5, 2.5],
      probeInitial: -1,
      constantCConfig: { min: -1.5, max: 1.5, step: 0.25, initial: 0, label: 'Constante C' },
      curves: [
        { label: 'F(x)+C = 0.5*arctg((x+1)/2) + C', expr: '0.5 * atan((x + 1) / 2) + C', color: '#2563eb' },
        { label: 'f(x) = 1/(x² + 2x + 5)', expr: '1 / (x * x + 2 * x + 5)', color: '#d97706', dashed: true },
      ],
      points: [
        { x: -1, y: 0, label: 'P.I. de F: (-1; 0) para C=0', style: 'inflection' },
      ],
    },
    glossary: [
      {
        symbol: 'Mx + N',
        name: 'Descomposición lineal sobre irreducible',
        value: 'k(2ax+b) + r',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Todo numerador lineal sobre $ax^2+bx+c$ se reescribe en términos de $2ax+b$ (genera $\\ln$) y una constante (genera $\\arctg$).',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\int \\frac{1}{x^2 + 2x + 5}\\,dx$',
        questionPrompt: 'Calcular $\\int \\frac{1}{x^2 + 2x + 5}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Completar cuadrados y sustituir $u = \\frac{x + 1}{2}$',
            explanation: 'Escribimos $x^2 + 2x + 5 = (x + 1)^2 + 4 = 4\\left[\\left(\\frac{x+1}{2}\\right)^2 + 1\\right]$. Con $u = \\frac{x + 1}{2} \\implies dx = 2\\,du$ obtenemos directamente $\\arctg$.',
            formulaKatex: '\\int \\frac{dx}{(x + 1)^2 + 4} = \\frac{1}{4}\\int \\frac{2\\,du}{u^2 + 1} = \\frac{1}{2}\\arctg\\left(\\frac{x + 1}{2}\\right) + C',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\int \\frac{x - 3}{x^2 + 2x + 5}\\,dx$',
        questionPrompt: 'Calcular $\\int \\frac{x - 3}{x^2 + 2x + 5}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Construir la derivada $2x + 2$ en el numerador',
            explanation: 'Expresamos $x - 3 = \\frac{1}{2}(2x + 2) - 4$. Así la primera integral se resuelve con $t = x^2 + 2x + 5$ y la segunda usa directamente el resultado del inciso $a)$.',
            formulaKatex: '\\int \\frac{x - 3}{x^2 + 2x + 5}\\,dx = \\frac{1}{2}\\int \\frac{2x + 2}{x^2 + 2x + 5}\\,dx - 4\\int \\frac{1}{x^2 + 2x + 5}\\,dx',
          },
          {
            stepNumber: 2,
            title: 'Integración de ambas partes',
            explanation: 'Como $x^2 + 2x + 5 = (x + 1)^2 + 4 > 0$ para todo $x \\in \\R$, también puede escribirse $\\ln(x^2 + 2x + 5)$ o $\\ln|x^2 + 2x + 5|$.',
            formulaKatex: '\\frac{1}{2}\\ln|x^2 + 2x + 5| - 4\\cdot\\frac{1}{2}\\arctg\\left(\\frac{x + 1}{2}\\right) + C = \\frac{1}{2}\\ln|x^2 + 2x + 5| - 2\\arctg\\left(\\frac{x + 1}{2}\\right) + C',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\int \\frac{x}{(x - 2)(x^2 + 2x + 5)}\\,dx$',
        questionPrompt: 'Calcular $\\int \\frac{x}{(x - 2)(x^2 + 2x + 5)}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Fracciones simples (Caso I + Caso III)',
            explanation: 'Planteamos $\\frac{x}{(x - 2)(x^2 + 2x + 5)} = \\frac{A}{x - 2} + \\frac{Bx + D}{x^2 + 2x + 5} \\implies x = A(x^2 + 2x + 5) + (Bx + D)(x - 2)$.',
            formulaKatex: 'x = 2 \\implies 2 = 13A \\implies A = \\frac{2}{13}; \\quad [x^2]:\\; 0 = A + B \\implies B = -\\frac{2}{13}; \\quad [x^0]:\\; 0 = 5A - 2D \\implies D = \\frac{5}{13}',
          },
          {
            stepNumber: 2,
            title: 'Reescribir $Bx + D$ con $2x + 2$ e integrar',
            explanation: 'Notamos que $-\\frac{2}{13}x + \\frac{5}{13} = -\\frac{1}{13}(2x + 2) + \\frac{7}{13}$, lo que separa un logaritmo inmediato y un múltiplo de la integral $a)$.',
            formulaKatex: '\\int \\left(\\frac{2/13}{x - 2} - \\frac{1}{13}\\frac{2x + 2}{x^2 + 2x + 5} + \\frac{7}{13}\\frac{1}{x^2 + 2x + 5}\\right)dx = \\frac{2}{13}\\ln|x - 2| - \\frac{1}{13}\\ln|x^2 + 2x + 5| + \\frac{7}{26}\\arctg\\left(\\frac{x + 1}{2}\\right) + C',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Primitivas de cuadráticas irreducibles obtenidas completando cuadrados y separando derivada del denominador.',
      katex: 'a) \\frac{1}{2}\\arctg\\left(\\frac{x + 1}{2}\\right) + C \\\\ b) \\frac{1}{2}\\ln|x^2 + 2x + 5| - 2\\arctg\\left(\\frac{x + 1}{2}\\right) + C \\\\ c) \\frac{2}{13}\\ln|x - 2| - \\frac{1}{13}\\ln|x^2 + 2x + 5| + \\frac{7}{26}\\arctg\\left(\\frac{x + 1}{2}\\right) + C',
    },
    difficulty: 'Intermedio',
    tags: ['Primitivas', 'Completar Cuadrados', 'Cuadráticas Irreducibles', 'TP 5'],
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'El trío a), b), c) muestra la escalera completa del Caso III: primero dominás el denominador completando cuadrados, luego armás la derivada del denominador en el numerador y por último lo integrás como subproblema de fracciones simples.',
    },
    referenceFormula: {
      formula: '\\int \\frac{Mx + N}{ax^2 + bx + c}\\,dx = \\frac{M}{2a}\\ln|ax^2 + bx + c| + \\left(N - \\frac{Mb}{2a}\\right)\\int \\frac{dx}{a\\big[(x + \\frac{b}{2a})^2 + k^2\\big]}',
      title: 'Integración de Cuadráticas Irreducibles',
      canonPage: 'Página 3 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Intentar factorizar $x^2 + 2x + 5$ en reales o olvidar el factor $1/2$ en $\\arctg$',
        mistakeType: 'Error Algebraico',
        explanation: 'En $\\int \\frac{dx}{(x+1)^2 + 2^2}$ el parámetro $a = 2$ aporta un factor $\\frac{1}{2}$ delante de $\\arctg\\left(\\frac{x+1}{2}\\right)$, no $\\arctg(x+1)$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp5-10-1',
        author: 'Camila Roldán',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $c)$, ¿da lo mismo si hallo $B$ y $D$ evaluando en $x = 0$ y $x = 1$ en lugar de comparar coeficientes?',
        votes: 11,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 2 días',
            text: 'Sí, cualquier sistema válido con 3 valores de $x$ (o igualación de potencias) arroja $A = 2/13$, $B = -2/13$, $D = 5/13$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp5-11',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 11,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 11 (Práctica 5)',
    title: 'Estrategia mixta: elegir el método óptimo de integración',
    statement: `Resolver con el método que considere más adecuado en cada caso:
a) $\\int e^{6x} \\cos(e^{3x})\\,dx$
b) $\\int \\sqrt[3]{\\sqrt{2x} + 3}\\,dx$
c) $\\int \\frac{\\ln(2x)\\,\\sen(\\ln(2x))}{x}\\,dx$
d) $\\int \\frac{\\cos x}{\\sen^2 x + 1}\\,dx$
e) $\\int \\sqrt{x}\\,\\ln^2 x\\,dx$
f) $\\int \\frac{e^{\\frac{2}{x}}}{x^2\\left(1 + e^{\\frac{2}{x}}\\right)}\\,dx$
g) $\\int \\frac{6}{e^{2x} + e^{-2x}}\\,dx$
h) $\\int 2x\\,\\ln^2(x^2 + 1)\\,dx$
i) $\\int \\frac{\\sen x\\cos x}{4 - \\cos^2 x}\\,dx$
j) $\\int x\\sqrt[3]{\\frac{2 - x}{3}}\\,dx$
k) $\\int (4x + 4)\\ln(1/x)\\,dx$
l) $\\int \\frac{\\sqrt{x}}{x + 3}\\,dx$`,
    strategy: {
      phenomenon: 'En un parcial los integrandos no indican qué método aplicar. La clave está en detectar primero sustituciones que simplifiquen composiciones ($e^{3x}$, $\\ln(2x)$, $\\sen x$, $e^{2/x}$, $\\sqrt{x}$, $\\sqrt[3]{\\dots}$) y solo después aplicar integración por partes o fracciones simples.',
      referenceSystem: 'Regla de la cadena invertida (sustitución), integración por partes (ILPET, incluyendo $u = \\ln^2$), sustituciones racionalizantes para radicales y primitivas de $\\arctg$ y $\\ln$.',
      roadmap: 'Analizamos la estructura de los 12 incisos $a)$–$l)$ justificando el método elegido, ejecutamos cada cambio de variable o integración por partes con todos los pasos intermedios y expresamos el resultado en $x$ con $+ C$.',
    },
    initialData: [
      {
        label: 'Sustituciones racionalizantes',
        symbol: 'b, j, l',
        value: 't^3 = sqrt(2x)+3 | t^3 = (2-x)/3 | t = sqrt(x)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Eliminan raíces cúbicas o cuadradas convirtiendo el integrando en un polinomio o cociente racional.',
        mentionInStatement: '\\sqrt[3]{\\sqrt{2x} + 3}',
      },
      {
        label: 'Combinación sustitución + partes',
        symbol: 'a, c, h',
        value: 't = e^{3x} | t = ln(2x) | t = x^2+1',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Primero simplifican el argumento compuesto y dejan una integral elemental por partes ($t\\cos t$, $t\\sen t$, $\\ln^2 t$).',
        mentionInStatement: 'e^{6x} \\cos(e^{3x})',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva de f(x) = 6 / (e^{2x} + e^{-2x}) (inciso g)',
      subtitle: 'F(x) = 3·arctg(e^{2x}) + C conecta las asíntotas horizontales C y C + 3π/2',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2.5, 2.5],
      yRange: [-1, 6.5],
      probeInitial: 0,
      constantCConfig: { min: -1, max: 2, step: 0.25, initial: 0, label: 'Constante C' },
      curves: [
        { label: 'F(x)+C = 3*arctg(exp(2x)) + C', expr: '3 * atan(exp(2 * x)) + C', color: '#2563eb' },
        { label: 'f(x) = 6 / (e^{2x} + e^{-2x})', expr: '6 / (exp(2 * x) + exp(-2 * x))', color: '#d97706', dashed: true },
      ],
      points: [
        { x: 0, y: 2.3562, label: 'F(0) = 3π/4 (C=0)', style: 'closed' },
      ],
    },
    glossary: [
      {
        symbol: 't = g(x)',
        name: 'Sustitución previa a partes',
        value: 'Simplifica antes de derivar u',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Aplicar primero una sustitución cuando aparece $g\'(x)\\,dx$ evita derivadas encadenadas complejas en integración por partes.',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\int e^{6x} \\cos(e^{3x})\\,dx$',
        questionPrompt: 'Resolver $\\int e^{6x} \\cos(e^{3x})\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = e^{3x}$ seguida de partes',
            explanation: 'Como $e^{6x} = e^{3x}\\cdot e^{3x}$, ponemos $t = e^{3x} \\implies dt = 3e^{3x}\\,dx$. Queda $\\frac{1}{3}\\int t\\cos t\\,dt$, que integramos por partes con $u = t$, $dv = \\cos t\\,dt$.',
            formulaKatex: '\\frac{1}{3}\\int t\\cos t\\,dt = \\frac{1}{3}\\big(t\\sen t + \\cos t\\big) + C = \\frac{1}{3}\\big(e^{3x}\\sen(e^{3x}) + \\cos(e^{3x})\\big) + C',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\int \\sqrt[3]{\\sqrt{2x} + 3}\\,dx$',
        questionPrompt: 'Resolver $\\int \\sqrt[3]{\\sqrt{2x} + 3}\\,dx$ ($x \\ge 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución doble $t^3 = \\sqrt{2x} + 3$',
            explanation: 'Despejamos $\\sqrt{2x} = t^3 - 3 \\implies 2x = (t^3 - 3)^2 \\implies dx = 3t^2(t^3 - 3)\\,dt$. La integral se vuelve puramente polinómica.',
            formulaKatex: '\\int t \\cdot 3t^2(t^3 - 3)\\,dt = \\int (3t^6 - 9t^3)\\,dt = \\frac{3}{7}t^7 - \\frac{9}{4}t^4 + C',
          },
          {
            stepNumber: 2,
            title: 'Factorización y vuelta a la variable $x$',
            explanation: 'Sacamos factor común $t^4 = (\\sqrt{2x} + 3)^{4/3}$ y sustituimos $t^3 = \\sqrt{2x} + 3$.',
            formulaKatex: 't^4\\left(\\frac{3}{7}t^3 - \\frac{9}{4}\\right) + C = (\\sqrt{2x} + 3)^{\\frac{4}{3}}\\left(\\frac{3}{7}(\\sqrt{2x} + 3) - \\frac{9}{4}\\right) + C = (\\sqrt{2x} + 3)^{\\frac{4}{3}}\\left(\\frac{3}{7}\\sqrt{2x} - \\frac{27}{28}\\right) + C',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\int \\frac{\\ln(2x)\\,\\sen(\\ln(2x))}{x}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{\\ln(2x)\\,\\sen(\\ln(2x))}{x}\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\ln(2x)$ e integración por partes',
            explanation: 'Tenemos $dt = \\frac{2}{2x}\\,dx = \\frac{dx}{x}$, quedando $\\int t\\sen t\\,dt$. Aplicamos partes con $u = t$, $dv = \\sen t\\,dt \\implies v = -\\cos t$.',
            formulaKatex: '\\int t\\sen t\\,dt = -t\\cos t + \\int \\cos t\\,dt = -\\ln(2x)\\cos(\\ln(2x)) + \\sen(\\ln(2x)) + C',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\int \\frac{\\cos x}{\\sen^2 x + 1}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{\\cos x}{\\sen^2 x + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución inmediata $t = \\sen x$',
            explanation: 'Con $t = \\sen x \\implies dt = \\cos x\\,dx$, obtenemos la primitiva elemental de $\\arctg$.',
            formulaKatex: '\\int \\frac{dt}{t^2 + 1} = \\arctg t + C = \\arctg(\\sen x) + C',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\int \\sqrt{x}\\,\\ln^2 x\\,dx$',
        questionPrompt: 'Resolver $\\int \\sqrt{x}\\,\\ln^2 x\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dos integraciones por partes con $u = \\ln^2 x$ y luego $u_1 = \\ln x$',
            explanation: 'En la 1ª pasada: $u = \\ln^2 x \\implies du = \\frac{2\\ln x}{x}\\,dx$, $dv = x^{1/2}\\,dx \\implies v = \\frac{2}{3}x^{3/2}$. En la 2ª pasada sobre $\\int x^{1/2}\\ln x\\,dx$ tomamos $u_1 = \\ln x$, $dv_1 = x^{1/2}\\,dx$.',
            formulaKatex: 'I = \\frac{2}{3}x^{3/2}\\ln^2 x - \\frac{4}{3}\\left(\\frac{2}{3}x^{3/2}\\ln x - \\frac{4}{9}x^{3/2}\\right) + C = \\frac{2}{3}x^{\\frac{3}{2}}\\left(\\ln^2 x - \\frac{4}{3}\\ln x + \\frac{8}{9}\\right) + C',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f) $\\int \\frac{e^{2/x}}{x^2(1 + e^{2/x})}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{e^{\\frac{2}{x}}}{x^2\\left(1 + e^{\\frac{2}{x}}\\right)}\\,dx$ ($x \\ne 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = 1 + e^{2/x}$',
            explanation: 'Derivamos $t = 1 + e^{2/x} \\implies dt = e^{2/x}\\left(-\\frac{2}{x^2}\\right)dx \\implies \\frac{e^{2/x}}{x^2}\\,dx = -\\frac{dt}{2}$. Como $t > 1 > 0$, no requiere módulo en el logaritmo.',
            formulaKatex: '-\\frac{1}{2}\\int \\frac{dt}{t} = -\\frac{1}{2}\\ln t + C = -\\frac{1}{2}\\ln\\left(1 + e^{\\frac{2}{x}}\\right) + C',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g) $\\int \\frac{6}{e^{2x} + e^{-2x}}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{6}{e^{2x} + e^{-2x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Multiplicar por $e^{2x}/e^{2x}$ y sustituir $t = e^{2x}$',
            explanation: 'Reescribimos el integrando como $\\frac{6e^{2x}}{e^{4x} + 1}$. Con $t = e^{2x} \\implies dt = 2e^{2x}\\,dx$, resulta inmediato.',
            formulaKatex: '\\int \\frac{6e^{2x}}{(e^{2x})^2 + 1}\\,dx = 3\\int \\frac{dt}{t^2 + 1} = 3\\arctg(e^{2x}) + C',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h) $\\int 2x\\,\\ln^2(x^2 + 1)\\,dx$',
        questionPrompt: 'Resolver $\\int 2x\\,\\ln^2(x^2 + 1)\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = x^2 + 1$ y doble integración por partes',
            explanation: 'Con $t = x^2 + 1 \\implies dt = 2x\\,dx$, queda $\\int \\ln^2 t\\,dt$. Aplicamos partes con $u = \\ln^2 t$, $dv = dt$ y luego partes sobre $\\int \\ln t\\,dt = t(\\ln t - 1)$.',
            formulaKatex: '\\int \\ln^2 t\\,dt = t\\ln^2 t - 2\\int \\ln t\\,dt = t(\\ln^2 t - 2\\ln t + 2) + C = (x^2 + 1)\\big(\\ln^2(x^2 + 1) - 2\\ln(x^2 + 1) + 2\\big) + C',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i) $\\int \\frac{\\sen x\\cos x}{4 - \\cos^2 x}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{\\sen x\\cos x}{4 - \\cos^2 x}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = 4 - \\cos^2 x$',
            explanation: 'Como $(\\cos^2 x)\' = -2\\cos x\\sen x$, tenemos $dt = 2\\sen x\\cos x\\,dx \\implies \\sen x\\cos x\\,dx = \\frac{dt}{2}$. (Equivalentemente, con $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$ se obtiene $\\frac{1}{2}\\ln(7 - \\cos(2x)) + C_1$, que difiere solo en $\\frac{1}{2}\\ln 2$).',
            formulaKatex: '\\frac{1}{2}\\int \\frac{dt}{t} = \\frac{1}{2}\\ln|4 - \\cos^2 x| + C',
          },
        ],
      },
      {
        letter: 'j',
        title: 'Inciso j) $\\int x\\sqrt[3]{\\frac{2 - x}{3}}\\,dx$',
        questionPrompt: 'Resolver $\\int x\\sqrt[3]{\\frac{2 - x}{3}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución lineal $t = \\frac{2 - x}{3}$',
            explanation: 'Despejamos $x = 2 - 3t \\implies dx = -3\\,dt$, eliminando el radical compuesto.',
            formulaKatex: '\\int (2 - 3t)t^{1/3}(-3\\,dt) = \\int (-6t^{1/3} + 9t^{4/3})\\,dt = -\\frac{9}{2}t^{4/3} + \\frac{27}{7}t^{7/3} + C',
            keyTakeaway: 'Volviendo a $x$: $-\\frac{9}{2}\\left(\\frac{2 - x}{3}\\right)^{\\frac{4}{3}} + \\frac{27}{7}\\left(\\frac{2 - x}{3}\\right)^{\\frac{7}{3}} + C$.',
          },
        ],
      },
      {
        letter: 'k',
        title: 'Inciso k) $\\int (4x + 4)\\ln(1/x)\\,dx$',
        questionPrompt: 'Resolver $\\int (4x + 4)\\ln(1/x)\\,dx$ ($x > 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Integración por partes con $u = \\ln(1/x) = -\\ln x$',
            explanation: 'Elegimos $u = \\ln(1/x) \\implies du = -\\frac{1}{x}\\,dx$ y $dv = (4x + 4)\\,dx \\implies v = 2x^2 + 4x$.',
            formulaKatex: '(2x^2 + 4x)\\ln\\left(\\frac{1}{x}\\right) - \\int (2x^2 + 4x)\\left(-\\frac{1}{x}\\right)dx = (2x^2 + 4x)\\ln\\left(\\frac{1}{x}\\right) + \\int (2x + 4)\\,dx = (2x^2 + 4x)\\ln\\left(\\frac{1}{x}\\right) + x^2 + 4x + C',
          },
        ],
      },
      {
        letter: 'l',
        title: 'Inciso l) $\\int \\frac{\\sqrt{x}}{x + 3}\\,dx$',
        questionPrompt: 'Resolver $\\int \\frac{\\sqrt{x}}{x + 3}\\,dx$ ($x \\ge 0$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\sqrt{x}$ y división algebraica',
            explanation: 'Con $t = \\sqrt{x} \\implies x = t^2$ y $dx = 2t\\,dt$, queda $\\int \\frac{2t^2}{t^2 + 3}\\,dt$. Sumando y restando $3$ en $t^2$ dividimos el polinomio impropio.',
            formulaKatex: '2\\int \\frac{t^2 + 3 - 3}{t^2 + 3}\\,dt = 2\\int \\left(1 - \\frac{3}{t^2 + 3}\\right)dt = 2t - \\frac{6}{\\sqrt{3}}\\arctg\\left(\\frac{t}{\\sqrt{3}}\\right) + C = 2\\sqrt{x} - 2\\sqrt{3}\\arctg\\left(\\frac{\\sqrt{x}}{\\sqrt{3}}\\right) + C',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Las 12 integrales resueltas combinando sustitución, partes y racionalización de radicales con constante C.',
      katex: 'a) \\frac{1}{3}(e^{3x}\\sen(e^{3x}) + \\cos(e^{3x})) + C | b) (\\sqrt{2x}+3)^{4/3}(\\frac{3}{7}\\sqrt{2x} - \\frac{27}{28}) + C | c) -\\ln(2x)\\cos(\\ln(2x)) + \\sen(\\ln(2x)) + C \\\\ d) \\arctg(\\sen x) + C | e) \\frac{2}{3}x^{3/2}(\\ln^2 x - \\frac{4}{3}\\ln x + \\frac{8}{9}) + C | f) -\\frac{1}{2}\\ln(1 + e^{2/x}) + C \\\\ g) 3\\arctg(e^{2x}) + C | h) (x^2+1)(\\ln^2(x^2+1) - 2\\ln(x^2+1) + 2) + C | i) \\frac{1}{2}\\ln|4 - \\cos^2 x| + C \\\\ j) -\\frac{9}{2}(\\frac{2-x}{3})^{4/3} + \\frac{27}{7}(\\frac{2-x}{3})^{7/3} + C | k) (2x^2+4x)\\ln(1/x) + x^2 + 4x + C | l) 2\\sqrt{x} - 2\\sqrt{3}\\arctg(\\sqrt{x}/\\sqrt{3}) + C',
    },
    difficulty: 'Avanzado',
    tags: ['Primitivas', 'Sustitución', 'Partes', 'Método Mixto', 'TP 5'],
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Antes de lanzarte a integrar por partes, revisá si la derivada de una subexpresión ya está multiplicando al integrando (como $e^{3x}dx$ en $a$, $dx/x$ en $c$, $2x\\,dx$ en $h$): una sustitución previa acorta el ejercicio a la mitad.',
    },
    referenceFormula: {
      formula: '\\int f(g(x))g\'(x)\\,dx = \\int f(t)\\,dt \\qquad (t = g(x))',
      title: 'Sustitución y Estrategia Combinada',
      canonPage: 'Página 1 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Confundir $\\frac{1}{e^{2x} + e^{-2x}}$ con $\\ln$ en el inciso $g)$',
        mistakeType: 'Error de Identificación',
        explanation: 'Como falta un factor exponencial en el numerador, al multiplicar por $e^{2x}/e^{2x}$ el denominador se vuelve $(e^{2x})^2 + 1$ y la primitiva es $\\arctg(e^{2x})$, no un logaritmo.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp5-11-1',
        author: 'Valentín Ferreyra',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: 'En el inciso $i)$ obtuve $\\frac{1}{2}\\ln(4 - \\cos^2 x) + C$ pero la guía dice $\\frac{\\ln(7 - \\cos(2x))}{2} + C$. ¿Ambas están bien?',
        votes: 17,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 1 día',
            text: 'Sí: como $\\cos^2 x = \\frac{1 + \\cos(2x)}{2}$, tenemos $4 - \\cos^2 x = \\frac{7 - \\cos(2x)}{2}$, así que los logaritmos solo difieren en la constante $-\\frac{1}{2}\\ln 2$ absorbida por $+C$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp5-12',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 12,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 12 (Práctica 5)',
    title: 'Sustitución trigonométrica, completación de cuadrados y tabla para radicales cuadráticos',
    statement: `a) Utilizando la sustitución $x = \\sen t$ calcular $\\int \\sqrt{1 - x^2}\\,dx$
b) Utilizando a) calcular:
b1) $\\int \\sqrt{4 - x^2}\\,dx$
b2) $\\int \\sqrt{4x - x^2}\\,dx$
b3) $\\int \\sqrt{12x - 3x^2 - 8}\\,dx$
c) Utilizando la tabla de integrales calcular:
c1) $\\int \\sqrt{4 + x^2}\\,dx$
c2) $\\int \\sqrt{x^2 - 4}\\,dx$
c3) $\\int \\sqrt{12x + 3x^2}\\,dx$`,
    strategy: {
      phenomenon: 'Las raíces cuadradas de trinomios cuadráticos se reducen a tres formas canónicas según los signos de $u^2$ y $a^2$: $\\sqrt{a^2 - u^2}$ (produce $\\arcsen$), $\\sqrt{u^2 + a^2}$ y $\\sqrt{u^2 - a^2}$ (producen $\\ln|u + \\sqrt{u^2 \\pm a^2}|$).',
      referenceSystem: 'Sustitución trigonométrica $x = \\sen t$ ($t \\in [-\\pi/2; \\pi/2]$, donde $\\cos t \\ge 0$) para $\\sqrt{1 - x^2}$, completación de cuadrados y fórmulas de tabla para $\\sqrt{u^2 \\pm a^2}$ con constante $+C$.',
      roadmap: 'Demostramos en $a)$ la fórmula base mediante $x = \\sen t$; luego escalamos y completamos cuadrados en $b1, b2, b3$ para reducirlas al caso $a)$; finalmente aplicamos la tabla verificada en $c1, c2, c3$ corrigiendo la conocida errata de los apuntes en $\\sqrt{u^2 - a^2}$.',
    },
    initialData: [
      {
        label: 'Restricción del ángulo t',
        symbol: 't = \\arcsen x',
        value: '[-pi/2; pi/2] donde cos(t) >= 0',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Garantiza que $\\sqrt{\\cos^2 t} = |\\cos t| = \\cos t = \\sqrt{1 - x^2}$ sin ambigüedad de signo.',
        mentionInStatement: 'x = \\sen t',
      },
      {
        label: 'Fórmulas canónicas de tabla',
        symbol: '\\sqrt{u^2 \\pm a^2}',
        value: '(u/2)sqrt + (+/- a^2/2) ln|u + sqrt|',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Diferencia clave: lleva $+\\frac{a^2}{2}\\ln$ para $u^2 + a^2$ y $-\\frac{a^2}{2}\\ln$ para $u^2 - a^2$ (nunca $\\arcsen$).',
        mentionInStatement: 'tabla de integrales',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva F(x)+C de √(1 - x²) en (-1; 1)',
      subtitle: 'Con C = 0, F(x) = ½ arcsen(x) + ½ x√(1 - x²) crece de -π/4 a π/4',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.5, 1.5],
      yRange: [-2, 2],
      probeInitial: 0.5,
      constantCConfig: { min: -1, max: 1, step: 0.25, initial: 0, label: 'Constante C' },
      curves: [
        { label: 'F(x)+C = 0.5*arcsen(x) + 0.5*x*sqrt(1-x^2) + C', expr: 'abs(x) <= 1 ? 0.5 * asin(x) + 0.5 * x * sqrt(1 - x * x) + C : NaN', domain: [-1, 1], color: '#2563eb' },
        { label: 'f(x) = sqrt(1 - x^2)', expr: 'abs(x) <= 1 ? sqrt(1 - x * x) : NaN', domain: [-1, 1], color: '#d97706', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: 'P.I. (0; 0) para C=0', style: 'inflection' },
      ],
    },
    glossary: [
      {
        symbol: '\\sqrt{u^2 - a^2}',
        name: 'Integral hiperbólica/logarítmica',
        value: '\\frac{u}{2}\\sqrt{u^2-a^2} - \\frac{a^2}{2}\\ln|u+\\sqrt{u^2-a^2}|',
        colorKey: 'acceleration',
        status: 'Dato inicial',
        description: 'A diferencia de $\\sqrt{a^2-u^2}$ (que lleva $\\arcsen$), $\\sqrt{u^2-a^2}$ lleva logaritmo natural con signo menos.',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\int \\sqrt{1 - x^2}\\,dx$ por sustitución $x = \\sen t$',
        questionPrompt: 'Utilizando $x = \\sen t$ calcular $\\int \\sqrt{1 - x^2}\\,dx$ ($|x| \\le 1$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución trigonométrica $x = \\sen t$',
            explanation: 'Con $x = \\sen t$ ($t \\in [-\\pi/2; \\pi/2]$) tenemos $dx = \\cos t\\,dt$ y $\\sqrt{1 - \\sen^2 t} = \\cos t \\ge 0$. Aplicamos $\\cos^2 t = \\frac{1 + \\cos(2t)}{2}$.',
            formulaKatex: '\\int \\sqrt{1 - x^2}\\,dx = \\int \\cos^2 t\\,dt = \\frac{t}{2} + \\frac{\\sen(2t)}{4} + C = \\frac{t}{2} + \\frac{\\sen t\\cos t}{2} + C',
          },
          {
            stepNumber: 2,
            title: 'Regreso a la variable $x$',
            explanation: 'Como $t = \\arcsen x$, $\\sen t = x$ y $\\cos t = \\sqrt{1 - x^2}$, obtenemos la fórmula buscada.',
            formulaKatex: '\\int \\sqrt{1 - x^2}\\,dx = \\frac{1}{2}\\arcsen x + \\frac{1}{2}x\\sqrt{1 - x^2} + C',
          },
        ],
      },
      {
        letter: 'b1',
        title: 'Inciso b1) $\\int \\sqrt{4 - x^2}\\,dx$',
        questionPrompt: 'Utilizando a) calcular $\\int \\sqrt{4 - x^2}\\,dx$ ($|x| \\le 2$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorizar $4$ y sustituir $u = \\frac{x}{2}$',
            explanation: 'Sacamos factor común $4$: $\\sqrt{4 - x^2} = 2\\sqrt{1 - \\left(\\frac{x}{2}\\right)^2}$. Con $u = \\frac{x}{2} \\implies dx = 2\\,du$, aplicamos el resultado de $a)$.',
            formulaKatex: '4\\int \\sqrt{1 - u^2}\\,du = 4\\left[\\frac{1}{2}\\arcsen u + \\frac{1}{2}u\\sqrt{1 - u^2}\\right] + C = 2\\arcsen\\left(\\frac{x}{2}\\right) + \\frac{1}{2}x\\sqrt{4 - x^2} + C',
          },
        ],
      },
      {
        letter: 'b2',
        title: 'Inciso b2) $\\int \\sqrt{4x - x^2}\\,dx$',
        questionPrompt: 'Utilizando a) calcular $\\int \\sqrt{4x - x^2}\\,dx$ ($0 \\le x \\le 4$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Completar cuadrados: $4x - x^2 = 4 - (x - 2)^2$',
            explanation: 'Factorizamos $4$ dentro de la raíz y sustituimos $u = \\frac{x - 2}{2} \\implies dx = 2\\,du$ (o equivalentemente $u = \\frac{2 - x}{2} \\implies dx = -2\\,du$, que da la forma $-2\\arcsen\\left(\\frac{2-x}{2}\\right) - \\frac{2-x}{2}\\sqrt{4x-x^2}+C$, idéntica por imparidad de $\\arcsen$).',
            formulaKatex: '4\\int \\sqrt{1 - u^2}\\,du = 2\\arcsen\\left(\\frac{x - 2}{2}\\right) + \\left(\\frac{x - 2}{2}\\right)\\sqrt{4x - x^2} + C',
          },
        ],
      },
      {
        letter: 'b3',
        title: 'Inciso b3) $\\int \\sqrt{12x - 3x^2 - 8}\\,dx$',
        questionPrompt: 'Utilizando a) calcular $\\int \\sqrt{12x - 3x^2 - 8}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extraer $3$ y completar cuadrados',
            explanation: 'Escribimos $12x - 3x^2 - 8 = -3(x^2 - 4x + 4) + 12 - 8 = 4 - 3(x - 2)^2 = 4\\left[1 - \\left(\\frac{\\sqrt{3}(x - 2)}{2}\\right)^2\\right]$.',
            formulaKatex: 'u = \\frac{\\sqrt{3}(x - 2)}{2} \\implies dx = \\frac{2}{\\sqrt{3}}\\,du',
          },
          {
            stepNumber: 2,
            title: 'Aplicar a) y volver a $x$',
            explanation: 'Multiplicando el factor $2$ de $\\sqrt{4}$ por $\\frac{2}{\\sqrt{3}}$ resulta $\\frac{4}{\\sqrt{3}}\\int \\sqrt{1 - u^2}\\,du$. (Con $u = \\frac{\\sqrt{3}(2-x)}{2}$ queda $-\\frac{2}{\\sqrt{3}}\\arcsen\\left(\\frac{\\sqrt{3}(2-x)}{2}\\right) - \\frac{2-x}{2}\\sqrt{12x-3x^2-8} + C$, exactamente equivalente).',
            formulaKatex: '\\frac{4}{\\sqrt{3}}\\left[\\frac{1}{2}\\arcsen u + \\frac{1}{2}u\\sqrt{1 - u^2}\\right] + C = \\frac{2}{\\sqrt{3}}\\arcsen\\left(\\frac{\\sqrt{3}(x - 2)}{2}\\right) + \\left(\\frac{x - 2}{2}\\right)\\sqrt{12x - 3x^2 - 8} + C',
          },
        ],
      },
      {
        letter: 'c1',
        title: 'Inciso c1) $\\int \\sqrt{4 + x^2}\\,dx$',
        questionPrompt: 'Utilizando la tabla de integrales calcular $\\int \\sqrt{4 + x^2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar fórmula de tabla $\\int \\sqrt{x^2 + a^2}\\,dx$ con $a = 2$',
            explanation: 'De la tabla: $\\int \\sqrt{x^2 + a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2 + a^2} + \\frac{a^2}{2}\\ln\\big(x + \\sqrt{x^2 + a^2}\\big) + C$. Como $x + \\sqrt{x^2 + 4} > 0$ para todo $x \\in \\R$, el argumento del logaritmo es siempre positivo.',
            formulaKatex: '\\int \\sqrt{x^2 + 4}\\,dx = \\frac{x}{2}\\sqrt{x^2 + 4} + 2\\ln\\big(x + \\sqrt{x^2 + 4}\\big) + C',
          },
        ],
      },
      {
        letter: 'c2',
        title: 'Inciso c2) $\\int \\sqrt{x^2 - 4}\\,dx$',
        questionPrompt: 'Utilizando la tabla de integrales calcular $\\int \\sqrt{x^2 - 4}\\,dx$ ($|x| \\ge 2$).',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar fórmula de tabla $\\int \\sqrt{x^2 - a^2}\\,dx$ con $a = 2$',
            explanation: 'Cuidado: la fórmula correcta de tabla es $\\frac{x}{2}\\sqrt{x^2 - a^2} - \\frac{a^2}{2}\\ln\\left|x + \\sqrt{x^2 - a^2}\\right| + C$ (corrigiendo el error de apuntes que confunden $\\sqrt{x^2 - 1}$ con $\\arcsen$).',
            formulaKatex: '\\int \\sqrt{x^2 - 4}\\,dx = \\frac{x}{2}\\sqrt{x^2 - 4} - 2\\ln\\left|x + \\sqrt{x^2 - 4}\\right| + C',
          },
        ],
      },
      {
        letter: 'c3',
        title: 'Inciso c3) $\\int \\sqrt{12x + 3x^2}\\,dx$',
        questionPrompt: 'Utilizando la tabla de integrales calcular $\\int \\sqrt{12x + 3x^2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Completar cuadrados y aplicar tabla para $\\sqrt{u^2 - 4}$',
            explanation: 'Extraemos $3$: $12x + 3x^2 = 3(x^2 + 4x) = 3\\big[(x + 2)^2 - 4\\big]$. Con $u = x + 2$ ($du = dx$) usamos directamente $c2)$ multiplicado por $\\sqrt{3}$.',
            formulaKatex: '\\sqrt{3}\\int \\sqrt{u^2 - 4}\\,du = \\frac{\\sqrt{3}(x + 2)}{2}\\sqrt{(x + 2)^2 - 4} - 2\\sqrt{3}\\ln\\left|x + 2 + \\sqrt{(x + 2)^2 - 4}\\right| + C',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Primitivas con radicales cuadráticos obtenidas por sustitución trigonométrica, completación de cuadrados y tabla.',
      katex: 'a) \\frac{1}{2}\\arcsen x + \\frac{1}{2}x\\sqrt{1-x^2} + C \\\\ b1) 2\\arcsen(\\frac{x}{2}) + \\frac{1}{2}x\\sqrt{4-x^2} + C | b2) 2\\arcsen(\\frac{x-2}{2}) + (\\frac{x-2}{2})\\sqrt{4x-x^2} + C | b3) \\frac{2}{\\sqrt{3}}\\arcsen(\\frac{\\sqrt{3}(x-2)}{2}) + (\\frac{x-2}{2})\\sqrt{12x-3x^2-8} + C \\\\ c1) \\frac{x}{2}\\sqrt{x^2+4} + 2\\ln(x+\\sqrt{x^2+4}) + C | c2) \\frac{x}{2}\\sqrt{x^2-4} - 2\\ln|x+\\sqrt{x^2-4}| + C | c3) \\frac{\\sqrt{3}(x+2)}{2}\\sqrt{(x+2)^2-4} - 2\\sqrt{3}\\ln|x+2+\\sqrt{(x+2)^2-4}| + C',
    },
    difficulty: 'Avanzado',
    tags: ['Primitivas', 'Sustitución Trigonométrica', 'Tabla de Integrales', 'TP 5'],
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Para memorizar las tres integrales con raíz sin errores de signo: siempre empiezan con $\\frac{u}{2}\\sqrt{\\text{radicando}}$, y el segundo término lleva $+\\frac{a^2}{2}\\arcsen(u/a)$ si $u^2$ es negativo, $+\\frac{a^2}{2}\\ln$ si ambos son positivos, y $-\\frac{a^2}{2}\\ln$ si $a^2$ es negativo.',
    },
    referenceFormula: {
      formula: '\\int \\sqrt{u^2 \\pm a^2}\\,du = \\frac{u}{2}\\sqrt{u^2 \\pm a^2} \\pm \\frac{a^2}{2}\\ln\\left|u + \\sqrt{u^2 \\pm a^2}\\right| + C',
      title: 'Tabla de Integrales con Radicales Cuadráticos',
      canonPage: 'Página 1 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Errata en apunte Resumen 2do Parcial p. 1 para $\\sqrt{x^2 - a^2}$',
        mistakeType: 'Fe de Erratas Obligatoria',
        explanation: 'Un apunte estudiantil escaneado escribe erróneamente $\\arcsen$ en la tabla de $\\int\\sqrt{x^2 - 1}\\,dx$. En realidad $\\sqrt{x^2 - a^2}$ lleva $-\\frac{a^2}{2}\\ln|x + \\sqrt{x^2 - a^2}| + C$; solo $\\sqrt{a^2 - x^2}$ lleva $\\arcsen$.',
      },
      {
        title: 'Sacar el coeficiente $3$ fuera de la raíz sin tomar raíz cuadrada',
        mistakeType: 'Error Algebraico',
        explanation: 'En $b3)$ y $c3)$, $\\sqrt{3(\\dots)} = \\sqrt{3}\\sqrt{\\dots}$, nunca $3\\sqrt{\\dots}$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp5-12-1',
        author: 'Sofía Pellegrini',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $b2)$ y $b3)$ las Respuestas oficiales tienen un signo menos y $(2 - x)$ en lugar de $(x - 2)$. ¿Es equivalente?',
        votes: 16,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 2 días',
            text: 'Totalmente equivalente porque $\\arcsen(-w) = -\\arcsen(w)$ y $-\\frac{2-x}{2} = +\\frac{x-2}{2}$. Ambos coinciden exactamente al derivar.',
          },
        ],
      },
    ],
  },
];
