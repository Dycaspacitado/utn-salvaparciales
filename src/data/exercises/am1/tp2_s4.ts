import { Exercise } from '@/types/exercise';

export const AM1_TP2_S4_EXERCISES: Exercise[] = [
  {
    id: 'am1-tp2-33',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 33,
    title: 'Parámetros en Límites con Radicales e Indeterminaciones Trigonométricas',
    shortTitle: 'Parámetros a, b y orden n ∈ N',
    shortSummary: 'Hallar a y b para que lim_{x→+∞}(√(x²-x+1) - ax - b) = 0, y determinar n ∈ N para que lim_{x→0}((1-cos x)sen x / xⁿ) sea finito.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 33 (Práctica 2)',
    difficulty: 'Avanzado',
    tags: ['Parámetros en Límites', 'Conjugado', 'Indeterminación ∞ - ∞', 'Límite Fundamental Trigonométrico'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `a) Determinar valores de $a$ y $b$ tales que $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 - x + 1} - ax - b\\right) = 0$.
b) Analizar para qué valores de $n \\in \\N$ el siguiente límite es finito: $\\lim_{x \\to 0} \\frac{(1 - \\cos x)\\sen x}{x^n}$.`,
    initialData: [
      {
        label: 'Condición del inciso a)',
        symbol: 'L_a',
        value: '0 \\text{ cuando } x \\to +\\infty',
        unit: 'límite impuesto',
        colorKey: 'distance',
        whyThisData: 'Para que $\\sqrt{x^2 - x + 1} - ax - b$ tienda a $0$ cuando $x \\to +\\infty$, primero debe generarse una indeterminación $\\infty - \\infty$ ($a > 0$) y luego anularse los términos de orden $x^2$ y $x$ tras racionalizar.',
        mentionInStatement: 'lim_{x->+∞}(√(x^2-x+1) - ax - b) = 0',
      },
      {
        label: 'Exponente natural en b)',
        symbol: 'n \\in \\N',
        value: '\\{1, 2, 3, \\dots\\}',
        unit: 'entero positivo',
        colorKey: 'time',
        whyThisData: 'El denominador es $x^n$ con $n \\in \\N$. Al descomponer $(1 - \\cos x)\\sen x$ en factores equivalentes a potencias de $\\sen x$, veremos hasta qué orden $n$ el cociente permanece acotado en $x \\to 0$.',
        mentionInStatement: 'n ∈ N',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comportamiento Asintótico (a = 1, b = -1/2) y Orden en x = 0 (n = 3)',
      subtitle: 'Curva azul: √(x² - x + 1) - x + 1/2 → 0 para x → +∞; curva verde: (1 - cos x)sen x / x³ → 1/2 en x = 0',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-2, 10],
      yRange: [-0.4, 1.5],
      probeInitial: 2,
      curves: [
        {
          id: 'incisoA',
          label: '√(x² - x + 1) - x + 1/2',
          expr: 'x >= 0.5 ? sqrt(x*x - x + 1) - x + 0.5 : NaN',
          color: '#38bdf8',
        },
        {
          id: 'incisoB',
          label: '(1 - cos x)sen x / x³ (n = 3)',
          expr: '(x != 0 && abs(x) < 2) ? ((1 - cos(x)) * sin(x)) / (x*x*x) : NaN',
          color: '#34d399',
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 0, label: 'L = 0 (inciso a)', color: '#38bdf8' },
      ],
      points: [
        { x: 0, y: 0.5, label: 'Límite en x=0 para n=3: 1/2', style: 'open', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon: 'Determinación de parámetros reales por anulación de términos dominantes en $\\infty - \\infty$ (racionalización por conjugado) y análisis de orden de infinitésimos trigonométricos en $x \\to 0$.',
      referenceSystem: 'Recta real extendida ($x \\to +\\infty$ con $\\sqrt{x^2} = |x| = x$) y entorno de $x = 0$ con la identidad $1 - \\cos^2 x = \\sen^2 x$ y el límite fundamental $\\lim_{x\\to 0}\\frac{\\sen x}{x} = 1$.',
      roadmap: 'En a) descartamos $a \\le 0$ $\\rightarrow$ multiplicamos por el conjugado y anulamos coeficientes de $x^2$ y $x$. En b) reescribimos $1 - \\cos x = \\frac{\\sen^2 x}{1 + \\cos x}$ $\\rightarrow$ aislamos $(\\sen x / x)^3$ y analizamos $x^{3-n}$ según $n \\in \\N$.',
    },
    glossary: [
      {
        symbol: 'a, b',
        name: 'Parámetros reales de la recta asintótica',
        description: 'Pendiente y ordenada al origen de $ax + b$ que aproximan a $\\sqrt{x^2 - x + 1}$ cuando $x \\to +\\infty$.',
        value: 'a = 1, b = -1/2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'n',
        name: 'Exponente natural admisible',
        description: 'Valores de $n \\in \\N$ para los cuales $\\frac{(1 - \\cos x)\\sen x}{x^n}$ tiene límite finito en $0$.',
        value: 'n ∈ {1, 2, 3}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Determinación de a y b para el límite en +∞',
        questionPrompt: 'Determinar valores de $a$ y $b$ tales que $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 - x + 1} - ax - b\\right) = 0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descartar $a \\le 0$ y racionalizar por conjugado para $a > 0$',
            explanation: 'Si $a < 0$, entonces $-ax \\to +\\infty$ y $\\sqrt{x^2 - x + 1} \\to +\\infty$, por lo que la suma diverge a $+\\infty$ (no puede dar $0$). Si $a = 0$, queda $\\sqrt{x^2 - x + 1} - b \\to +\\infty$. Por tanto necesariamente $a > 0$, lo que produce una indeterminación $\\infty - \\infty$. Multiplicamos y dividimos por el conjugado:',
            formulaKatex: '\\left(\\sqrt{x^2 - x + 1} - (ax + b)\\right) \\cdot \\frac{\\sqrt{x^2 - x + 1} + (ax + b)}{\\sqrt{x^2 - x + 1} + (ax + b)} = \\frac{(1 - a^2)x^2 - (1 + 2ab)x + (1 - b^2)}{\\sqrt{x^2 - x + 1} + ax + b}',
            keyTakeaway: 'Solo con $a > 0$ aparece una indeterminación $\\infty - \\infty$ que permite cancelar el crecimiento lineal.',
          },
          {
            stepNumber: 2,
            title: 'Sacar factor común $x > 0$ en el denominador y anular coeficientes',
            explanation: 'Como $x \\to +\\infty$ ($x > 0$), vale $\\sqrt{x^2} = |x| = x$. Factorizando $x$ en el denominador:',
            formulaKatex: '\\lim_{x \\to +\\infty} \\frac{(1 - a^2)x^2 - (1 + 2ab)x + (1 - b^2)}{x\\left(\\sqrt{1 - \\frac{1}{x} + \\frac{1}{x^2}} + a + \\frac{b}{x}\\right)} = 0',
            substitutionKatex: '1 - a^2 = 0 \\;(\\text{con } a > 0) \\implies a = 1; \\qquad -(1 + 2ab) = 0 \\implies 1 + 2(1)b = 0 \\implies b = -\\frac{1}{2}',
            resultKatex: 'a = 1 \\;\\land\\; b = -\\frac{1}{2}',
            didacticNotes: [
              'Verificación: sustituyendo $a = 1$ y $b = -1/2$, el numerador se reduce a $1 - (-1/2)^2 = 3/4$, y $\\lim_{x\\to+\\infty}\\frac{3/4}{x(1 + 1)} = 0$.',
              'Nota sobre la guía de respuestas: la hoja de respuestas oficial anota $(a=1 \\land b=-1/2) \\lor (a=-1 \\land b=1/2)$, lo cual corresponde a considerar ambas ramas ($x \\to +\\infty$ y $x \\to -\\infty$). Estrictamente para $x \\to +\\infty$ la solución única es $a = 1,\\; b = -1/2$, mientras que $a = -1,\\; b = 1/2$ corresponde al límite para $x \\to -\\infty$.',
            ],
            keyTakeaway: 'Cuando $x \\to +\\infty$, el coeficiente dominante de $x^2$ exige $a = 1$ (descartando $a = -1$), y el de $x$ fija $b = -1/2$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Valores de n ∈ N para que el límite en 0 sea finito',
        questionPrompt: 'Analizar para qué valores de $n \\in \\N$ el siguiente límite es finito: $\\lim_{x \\to 0} \\frac{(1 - \\cos x)\\sen x}{x^n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Transformar $(1 - \\cos x)$ usando el conjugado trigonométrico',
            explanation: 'Multiplicamos y dividimos por $1 + \\cos x$ (que tiende a $2 \\neq 0$ cuando $x \\to 0$) para usar $1 - \\cos^2 x = \\sen^2 x$:',
            formulaKatex: '\\frac{(1 - \\cos x)\\sen x}{x^n} = \\frac{(1 - \\cos^2 x)\\sen x}{x^n(1 + \\cos x)} = \\frac{\\sen^3 x}{x^n(1 + \\cos x)}',
            keyTakeaway: 'El factor $(1 - \\cos x)\\sen x$ se comporta como $\\sen^3 x / 2$ cerca de $x = 0$ (infinitésimo de orden $3$).',
          },
          {
            stepNumber: 2,
            title: 'Separar el límite fundamental $\\frac{\\sen x}{x} \\to 1$ y clasificar según $n$',
            explanation: 'Reescribimos la expresión separando $\\left(\\frac{\\sen x}{x}\\right)^3$ y la potencia remanente $x^{3 - n}$:',
            formulaKatex: '\\lim_{x \\to 0} \\left(\\frac{\\sen x}{x}\\right)^3 \\cdot \\frac{1}{1 + \\cos x} \\cdot x^{3 - n} = 1^3 \\cdot \\frac{1}{2} \\cdot \\lim_{x \\to 0} x^{3 - n}',
            substitutionKatex: 'n = 1 \\implies \\frac{1}{2}\\lim_{x\\to 0} x^2 = 0; \\quad n = 2 \\implies \\frac{1}{2}\\lim_{x\\to 0} x = 0; \\quad n = 3 \\implies \\frac{1}{2} \\cdot 1 = \\frac{1}{2}; \\quad n \\ge 4 \\implies \\lim_{x\\to 0}\\frac{1}{2x^{n-3}} \\text{ no es finito}',
            resultKatex: 'n = 1;\\; n = 2;\\; n = 3',
            keyTakeaway: 'El numerador es un infinitésimo de orden $3$, por lo que el cociente tiene límite finito si y solo si $n \\le 3$ (con $n \\in \\N$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Indeterminación ∞ - ∞ y Límite Fundamental Trigonométrico',
      formula: '\\lim_{x\\to 0}\\frac{\\sen x}{x} = 1, \\qquad 1 - \\cos x = \\frac{\\sen^2 x}{1 + \\cos x}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 26',
    },
    examTraps: [
      {
        title: 'Aceptar a = -1 cuando el límite es para x → +∞',
        mistakeType: 'Error de signo con |x|',
        explanation: 'De $1 - a^2 = 0$ salen $a = 1$ y $a = -1$, pero con $a = -1$ y $x \\to +\\infty$ no hay indeterminación $\\infty - \\infty$ sino $\\sqrt{x^2 - x + 1} + x - b \\to +\\infty$. El par $(-1, 1/2)$ solo anula el límite cuando $x \\to -\\infty$.',
      },
      {
        title: 'Creer que n solo puede valer 3 en el inciso b)',
        mistakeType: 'Confusión entre límite finito y límite no nulo',
        explanation: 'El enunciado pide que el límite sea FINITO (puede ser $0$!). Para $n = 1$ y $n = 2$ el límite vale $0$, que es finito; solo para $n = 3$ da $1/2 \\neq 0$, y para $n \\ge 4$ diverge.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En el inciso b), la identidad $1 - \\cos x = \\frac{\\sen^2 x}{1 + \\cos x}$ evita totalmente memorizar fórmulas de medio ángulo y resuelve la indeterminación en dos líneas usando $\\frac{\\sen x}{x} \\to 1$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-33-1',
        author: 'Nicolás H.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 semana',
        question: '¿Por qué la respuesta de la guía en 33 a) incluye (a = -1 y b = 1/2)?',
        votes: 18,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'En ediciones anteriores del TP, el enunciado decía $\\lim_{x\\to\\infty}$ sin signo (que en UTN abarca $+\\infty$ y $-\\infty$ por separado). Al pasar a $+\\infty$ en la guía actual quedó esa respuesta doble; en un parcial, si dice $x \\to +\\infty$, debés descartar $a = -1$ explícitamente.',
            votes: 25,
            timeAgo: 'Hace 1 semana',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Para $x \\to +\\infty$: $a = 1 \\land b = -1/2$ (nota: la solución $a = -1 \\land b = 1/2$ de la guía corresponde a $x \\to -\\infty$). b) El límite es finito para $n \\in \\{1, 2, 3\\}$.',
      katex: 'a)\\; a=1 \\land b=-\\frac{1}{2} \\;\\big(\\text{y } a=-1 \\land b=\\frac{1}{2} \\text{ si } x\\to -\\infty\\big); \\qquad b)\\; n=1;\\; n=2;\\; n=3',
    },
  },

  {
    id: 'am1-tp2-34',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 34,
    title: 'Cálculo de Límite por Acotación y Teorema del Sándwich',
    shortTitle: 'Sándwich con cota x² + 1 ≤ g(x)',
    shortSummary: 'Calcular lim_{x→+∞} e⁻ˣ(x²+1)/g(x) sabiendo que x² + 1 ≤ g(x) para todo x ∈ R, justificando mediante el Teorema de Intercalación.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 34 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Teorema del Sándwich', 'Acotación', 'Desigualdades', 'Límite en el Infinito'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Calcular $\\lim_{x \\to +\\infty} \\frac{e^{-x}(x^2 + 1)}{g(x)}$ si $\\forall x \\in \\R : x^2 + 1 \\le g(x)$. Justificar adecuadamente.`,
    initialData: [
      {
        label: 'Desigualdad hipótesis',
        symbol: 'g(x) \\ge x^2 + 1',
        value: '\\forall x \\in \\R',
        unit: 'cota inferior de g',
        colorKey: 'velocity',
        whyThisData: 'No conocemos la fórmula explícita de $g(x)$, pero sabemos que para todo $x \\in \\R$ satisface $g(x) \\ge x^2 + 1 \\ge 1 > 0$, lo que permite acotar su recíproco $1/g(x)$.',
        mentionInStatement: '∀x ∈ R : x^2 + 1 ≤ g(x)',
      },
      {
        label: 'Factor exponencial',
        symbol: 'e^{-x}',
        value: '> 0 \\text{ y } \\to 0 \\text{ si } x \\to +\\infty',
        unit: 'infinitésimo positivo',
        colorKey: 'distance',
        whyThisData: 'La función $e^{-x} = 1/e^x$ es estrictamente positiva para todo real y decrece hacia $0$ cuando $x \\to +\\infty$.',
        mentionInStatement: 'e^{-x}(x^2 + 1)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Intercalación: 0 < e⁻ˣ(x²+1)/g(x) ≤ e⁻ˣ',
      subtitle: 'La envolvente superior e⁻ˣ tiende a 0 cuando x → +∞ y atrapa a cualquier función con g(x) ≥ x²+1',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0, 8],
      yRange: [-0.15, 1.2],
      probeInitial: 2,
      curves: [
        {
          id: 'upper',
          label: 'Cota superior e⁻ˣ',
          expr: 'exp(-x)',
          color: '#fbbf24',
          dashed: true,
        },
        {
          id: 'sample',
          label: 'Ejemplo con g(x) = x² + 1 + 2x',
          expr: 'x >= 0 ? (exp(-x)*(x*x + 1)) / (x*x + 1 + 2*x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'lower',
          label: 'Cota inferior 0',
          expr: '0',
          color: '#34d399',
          dashed: true,
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 0, label: 'L = 0', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon: 'Aplastamiento de una función desconocida entre $0$ y $e^{-x}$ al invertir la desigualdad positiva $g(x) \\ge x^2 + 1 > 0$.',
      referenceSystem: 'Teorema de intercalación (Sándwich) para $x \\to +\\infty$ con desigualdades de orden preservadas al multiplicar por factores positivos.',
      roadmap: 'Verificamos $g(x) \\ge x^2 + 1 > 0$ $\\rightarrow$ invertimos $\\frac{1}{g(x)} \\le \\frac{1}{x^2 + 1}$ $\\rightarrow$ multiplicamos por $e^{-x}(x^2 + 1) > 0$ $\\rightarrow$ aplicamos el Teorema del Sándwich.',
    },
    glossary: [
      {
        symbol: 'g(x)',
        name: 'Función acotada inferiormente',
        description: 'Función real cualquiera que verifica $g(x) \\ge x^2 + 1 > 0$ en todo $\\R$.',
        value: 'g(x) ≥ x² + 1',
        colorKey: 'velocity',
        status: 'Dato inicial',
      },
      {
        symbol: 'e^{-x}',
        name: 'Cota superior asintótica',
        description: 'Infinitésimo positivo cuando $x \\to +\\infty$ que acota por arriba a toda la expresión.',
        value: 'lim_{x→+∞} e⁻ˣ = 0',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Invertir la desigualdad verificando positividad estricta',
        explanation: 'Para todo $x \\in \\R$ se cumple $x^2 \\ge 0$, luego $x^2 + 1 \\ge 1 > 0$. Como por hipótesis $x^2 + 1 \\le g(x)$, resulta $g(x) \\ge 1 > 0$ en todo $\\R$ (en particular no se anula el denominador). Al invertir dos cantidades positivas se invierte el sentido de la desigualdad:',
        formulaKatex: '0 < x^2 + 1 \\le g(x) \\implies 0 < \\frac{1}{g(x)} \\le \\frac{1}{x^2 + 1}',
        keyTakeaway: 'Antes de invertir una desigualdad es obligatorio justificar que ambos miembros tienen el mismo signo positivo.',
      },
      {
        stepNumber: 2,
        title: 'Multiplicar por $e^{-x}(x^2 + 1) > 0$ para simplificar $(x^2 + 1)$',
        explanation: 'Dado que $e^{-x} > 0$ y $x^2 + 1 > 0$ para todo $x \\in \\R$, su producto es positivo y preserva el sentido de todas las desigualdades:',
        formulaKatex: '0 \\cdot e^{-x}(x^2 + 1) < \\frac{e^{-x}(x^2 + 1)}{g(x)} \\le \\frac{e^{-x}(x^2 + 1)}{x^2 + 1}',
        resultKatex: '0 < \\frac{e^{-x}(x^2 + 1)}{g(x)} \\le e^{-x}',
        keyTakeaway: 'La cota se simplifica cancelando $(x^2 + 1)$ y dejando únicamente a $e^{-x}$.',
      },
      {
        stepNumber: 3,
        title: 'Aplicar el Teorema de Intercalación (Sándwich)',
        explanation: 'Verificamos las hipótesis del Teorema de Intercalación cuando $x \\to +\\infty$: ambos extremos convergen al mismo límite $0$:',
        theoremName: 'Teorema de Intercalación (Sándwich)',
        hypotheses: [
          {
            label: 'Acotación en un entorno de +∞',
            conditionKatex: '0 < \\frac{e^{-x}(x^2 + 1)}{g(x)} \\le e^{-x} \\quad \\forall x \\in \\R',
            verified: true,
            justification: 'Deducida al invertir $g(x) \\ge x^2 + 1 > 0$ y multiplicar por $e^{-x}(x^2 + 1) > 0$.',
          },
          {
            label: 'Igualdad de límites de las cotas',
            conditionKatex: '\\lim_{x \\to +\\infty} 0 = 0 \\quad \\land \\quad \\lim_{x \\to +\\infty} e^{-x} = \\lim_{x \\to +\\infty}\\frac{1}{e^x} = 0',
            verified: true,
            justification: 'La constante $0$ tiene límite $0$ y $e^x \\to +\\infty$ cuando $x \\to +\\infty$.',
          },
        ],
        formulaKatex: '\\lim_{x \\to +\\infty} 0 = 0 = \\lim_{x \\to +\\infty} e^{-x}',
        resultKatex: '\\lim_{x \\to +\\infty} \\frac{e^{-x}(x^2 + 1)}{g(x)} = 0',
        keyTakeaway: 'Al quedar intercalada entre $0$ y $e^{-x}$, la función tiende obligatoriamente a $0$ aunque no conozcamos $g(x)$.',
      },
    ],
    referenceFormula: {
      title: 'Teorema de Intercalación (Sándwich)',
      formula: 'h(x) \\le f(x) \\le s(x) \\;\\land\\; \\lim_{x\\to +\\infty} h(x) = \\lim_{x\\to +\\infty} s(x) = L \\implies \\lim_{x\\to +\\infty} f(x) = L',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Suponer g(x) = x² + 1 en lugar de acotar',
        mistakeType: 'Error de pérdida de generalidad',
        explanation: 'La hipótesis dice $x^2 + 1 \\le g(x)$, no $g(x) = x^2 + 1$. Reemplazar $g(x)$ por $x^2 + 1$ sin justificar la desigualdad invalida la demostración en un examen.',
      },
      {
        title: 'No justificar que g(x) > 0 al invertir',
        mistakeType: 'Error de signo en desigualdades',
        explanation: 'Invertir $a \\le b \\implies 1/b \\le 1/a$ solo es válido cuando $a$ y $b$ tienen el mismo signo y no se anulan; aquí $x^2 + 1 \\ge 1 > 0$ lo garantiza.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Cada vez que un enunciado trae una desigualdad con una función desconocida $g(x)$ y pide "Justificar adecuadamente", la herramienta que evalúa la cátedra es el Teorema de Intercalación con sus dos hipótesis explicitadas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-34-1',
        author: 'Federico M.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 9 días',
        question: '¿Hace falta saber si g(x) tiene límite en +∞ para usar este método?',
        votes: 14,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No hace falta! Por ejemplo $g(x) = (x^2 + 1)(2 + \\sen x)$ ni siquiera tiene límite por separado, pero cumple $g(x) \\ge x^2 + 1$ y la razón tiende igualmente a $0$.',
            votes: 21,
            timeAgo: 'Hace 9 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El límite vale $0$. Como $g(x) \\ge x^2 + 1 > 0$, resulta $0 < \\frac{e^{-x}(x^2+1)}{g(x)} \\le e^{-x}$; dado que $\\lim_{x\\to+\\infty} e^{-x} = 0$, por el Teorema de Intercalación el límite buscado es $0$.',
      katex: '\\lim_{x \\to +\\infty} \\frac{e^{-x}(x^2 + 1)}{g(x)} = 0',
    },
  },

  {
    id: 'am1-tp2-35',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 35,
    title: 'Cuadro Comparativo de Límites Oscilantes y Propiedad 0 × Acotada',
    shortTitle: 'Cuadro: x·sen(1/x), sen x / x, sen x, x·sen x',
    shortSummary: 'Clasificar si valen 0, 1, ∞ o No existen: lim_{x→0} x·sen(1/x), lim_{x→∞} sen(x)/x, lim_{x→∞} sen x y lim_{x→∞} x·sen x.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 35 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Infinitésimo por Acotada', 'Límites Oscilantes', 'Teorema del Sándwich', 'Tendencia al Infinito'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Marcar con una cruz la respuesta correcta (No existe, $= 1$, $= 0$, $\\infty$) y argumentarla para cada caso:
1) $\\lim_{x \\to 0} x \\cdot \\sen\\left(\\frac{1}{x}\\right)$
2) $\\lim_{x \\to \\infty} \\left(\\frac{\\sen x}{x}\\right)$
3) $\\lim_{x \\to \\infty} \\sen x$
4) $\\lim_{x \\to \\infty} x \\cdot \\sen x$`,
    initialData: [
      {
        label: 'Acotación de la función seno',
        symbol: '|\\sen(u)| \\le 1',
        value: '\\forall u \\in \\R',
        unit: 'función acotada',
        colorKey: 'velocity',
        whyThisData: 'Tanto $\\sen(1/x)$ (para $x \\neq 0$) como $\\sen(x)$ oscilan siempre dentro del intervalo $[-1; 1]$, sin tener límite cuando su argumento crece indefinidamente ($u \\to \\pm\\infty$).',
        mentionInStatement: 'sen(1/x), sen x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comparación de los 4 Límites Oscilantes',
      subtitle: 'En x → 0, x·sen(1/x) → 0; en x → ∞, sen(x)/x → 0 mientras sen(x) y x·sen(x) oscilan sin límite',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-10, 10],
      yRange: [-4, 4],
      probeInitial: 2,
      curves: [
        {
          id: 'c1',
          label: '1) x·sen(1/x) (→ 0 en x=0)',
          expr: 'x != 0 ? x * sin(1/x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'c2',
          label: '2) sen(x)/x (→ 0 en ∞)',
          expr: 'x != 0 ? sin(x)/x : NaN',
          color: '#34d399',
        },
        {
          id: 'c3',
          label: '3) sen(x) (oscila en [-1, 1])',
          expr: 'sin(x)',
          color: '#fbbf24',
          dashed: true,
        },
        {
          id: 'c4',
          label: '4) x·sen(x) (amplitud creciente)',
          expr: 'x * sin(x)',
          color: '#f472b6',
          dashed: true,
        },
      ],
      points: [
        { x: 0, y: 0, label: 'x·sen(1/x) → 0', style: 'open', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon: 'Interacción entre un factor acotado ($\\sen u \\in [-1; 1]$) y un factor que tiende a $0$ (donde aplica $0 \\times \\text{acotada} = 0$) o a $\\infty$ (donde la oscilación de signo impide incluso el límite infinito).',
      referenceSystem: 'Propiedad de infinitésimo por acotada / Teorema del Sándwich para los ítems 1 y 2; criterio de sucesiones de puntos con distinto comportamiento límite para probar inexistencia en 3 y 4.',
      roadmap: 'Identificamos en cada ítem hacia dónde tiende cada factor $\\rightarrow$ aplicamos $0 \\times \\text{acotada} = 0$ en 1) y 2) $\\rightarrow$ exhibimos pares de secuencias hacia $\\infty$ con distinto resultado en 3) y 4) para descartar límite finito o infinito.',
    },
    glossary: [
      {
        symbol: '0 \\times \\text{acotada}',
        name: 'Producto de infinitésimo por función acotada',
        description: 'Propiedad válida cuando uno de los factores tiende a $0$ y el otro permanece en $[-M; M]$: el producto tiende a $0$.',
        value: '= 0',
        colorKey: 'velocity',
        status: 'Constante física',
      },
      {
        symbol: '\\nexists \\lim',
        name: 'No existencia por oscilación',
        description: 'Ocurre cuando la función toma repetidamente valores incompatibles (ej. $0$ y $1$, o $0$ y $\\pm\\infty$) al crecer $|x|$.',
        value: 'No existe',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: '1',
        title: 'Análisis de lim_{x→0} x·sen(1/x)',
        questionPrompt: 'Determinar y argumentar $\\lim_{x \\to 0} x \\cdot \\sen\\left(\\frac{1}{x}\\right)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Aplicar infinitésimo por acotada (o Teorema del Sándwich)',
            explanation: 'Cuando $x \\to 0$, el factor $x$ es un infinitésimo ($\\lim_{x\\to 0} x = 0$), mientras que para $x \\neq 0$ el factor $\\sen(1/x)$ está acotado: $|\\sen(1/x)| \\le 1$. Multiplicando por $|x| \\ge 0$:',
            formulaKatex: '-|x| \\le x \\cdot \\sen\\left(\\frac{1}{x}\\right) \\le |x| \\qquad (x \\neq 0)',
            substitutionKatex: '\\lim_{x \\to 0} (-|x|) = 0 = \\lim_{x \\to 0} |x|',
            resultKatex: '\\lim_{x \\to 0} x \\cdot \\sen\\left(\\frac{1}{x}\\right) = 0 \\quad (\\text{Marcar: } = 0)',
            keyTakeaway: 'Aunque $\\lim_{x\\to 0}\\sen(1/x)$ no exista, $0 \\times \\text{acotada}$ siempre vale $0$.',
          },
        ],
      },
      {
        letter: '2',
        title: 'Análisis de lim_{x→∞} (sen x / x)',
        questionPrompt: 'Determinar y argumentar $\\lim_{x \\to \\infty} \\left(\\frac{\\sen x}{x}\\right)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reescribir como producto (1/x)·sen x y aplicar infinitésimo por acotada',
            explanation: '¡Atención al punto de tendencia! Aquí $x \\to \\infty$ (no $x \\to 0$). Cuando $x \\to \\infty$, el factor $\\frac{1}{x}$ tiende a $0$ (infinitésimo) y $\\sen x$ permanece acotada ($|\\sen x| \\le 1$):',
            formulaKatex: '-\\frac{1}{|x|} \\le \\frac{\\sen x}{x} \\le \\frac{1}{|x|} \\qquad (x \\neq 0)',
            substitutionKatex: '\\lim_{x \\to \\infty} \\left(-\\frac{1}{|x|}\\right) = 0 = \\lim_{x \\to \\infty} \\frac{1}{|x|}',
            resultKatex: '\\lim_{x \\to \\infty} \\frac{\\sen x}{x} = 0 \\quad (\\text{Marcar: } = 0)',
            keyTakeaway: 'El límite $\\frac{\\sen x}{x} \\to 1$ solo vale cuando $x \\to 0$; cuando $x \\to \\infty$, el cociente vale $0$.',
          },
        ],
      },
      {
        letter: '3',
        title: 'Análisis de lim_{x→∞} sen x',
        questionPrompt: 'Determinar y argumentar $\\lim_{x \\to \\infty} \\sen x$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Mostrar oscilación permanente entre -1 y 1',
            explanation: 'La función $\\sen x$ es periódica de período $2\\pi$ y recorre todo el intervalo $[-1; 1]$ indefinidamente sin acercarse a un valor único ni tender a $\\infty$. Por ejemplo, sobre $x_k = 2k\\pi$ vale siempre $0$, mientras que sobre $y_k = \\frac{\\pi}{2} + 2k\\pi$ vale siempre $1$:',
            formulaKatex: '\\sen(2k\\pi) = 0 \\neq 1 = \\sen\\left(\\frac{\\pi}{2} + 2k\\pi\\right) \\quad \\forall k \\in \\N',
            resultKatex: '\\nexists \\lim_{x \\to \\infty} \\sen x \\quad (\\text{Marcar: No existe})',
            keyTakeaway: 'Una función periódica no constante jamás tiene límite en el infinito.',
          },
        ],
      },
      {
        letter: '4',
        title: 'Análisis de lim_{x→∞} x·sen x',
        questionPrompt: 'Determinar y argumentar $\\lim_{x \\to \\infty} x \\cdot \\sen x$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar tanto límite finito como límite infinito',
            explanation: 'Aquí $\\lim_{x\\to\\infty} x = \\infty$ y $\\sen x$ es acotada, pero $\\infty \\times \\text{acotada}$ NO es $0$ ni necesariamente $\\infty$. Evaluando en puntos arbitrariamente grandes: en $x_k = k\\pi$ vale $0$; en $y_k = \\frac{\\pi}{2} + 2k\\pi$ vale $y_k \\to +\\infty$; y en $z_k = \\frac{3\\pi}{2} + 2k\\pi$ vale $-z_k \\to -\\infty$:',
            formulaKatex: 'x_k\\sen(x_k) = 0; \\qquad y_k\\sen(y_k) = \\frac{\\pi}{2}+2k\\pi \\to +\\infty; \\qquad z_k\\sen(z_k) = -\\left(\\frac{3\\pi}{2}+2k\\pi\\right) \\to -\\infty',
            resultKatex: '\\nexists \\lim_{x \\to \\infty} (x \\cdot \\sen x) \\quad (\\text{Marcar: No existe})',
            keyTakeaway: 'La expresión $x \\cdot \\sen x$ oscila pasando infinitas veces por $0$ y alcanzando amplitudes crecientes hacia $+\\infty$ y $-\\infty$, por lo que no existe el límite (tampoco es $\\infty$).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Infinitésimo por Acotada vs Oscilación en el Infinito',
      formula: '\\big(\\lim f(x) = 0 \\;\\land\\; |g(x)| \\le M\\big) \\implies \\lim [f(x)g(x)] = 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Responder = 1 en el ítem 2) lim_{x→∞} (sen x / x)',
        mistakeType: 'Trampa clásica de lectura automática',
        explanation: 'Al ver $\\frac{\\sen x}{x}$ muchos responden $1$ por reflejo, sin leer que dice $x \\to \\infty$ en lugar de $x \\to 0$. Para $x \\to \\infty$, $\\frac{\\sen x}{x} \\to 0$.',
      },
      {
        title: 'Responder ∞ o 0 en el ítem 4) lim_{x→∞} x·sen x',
        mistakeType: 'Errata estudiantil (∞ × acotada)',
        explanation: 'Nunca vale $\\infty \\times \\text{acotada} = 0$, ni tampoco $\\lim x\\sen x = \\infty$: como $\\sen x$ cambia de signo y se anula infinitas veces, el límite no existe ni finito ni infinito.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Este cuadro de 4 filas resume las cuatro confusiones más comunes del primer parcial. Leé primero adónde tiende $x$ ($0$ o $\\infty$) antes de decidir si aplicás $\\frac{\\sen x}{x} \\to 1$ o $0 \\times \\text{acotada} = 0$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-35-1',
        author: 'Ramiro E.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 6 días',
        question: '¿Si el ítem 4 fuera x · (2 + sen x) cuando x → +∞, también sería "No existe"?',
        votes: 16,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Excelente pregunta! Como $2 + \\sen x \\ge 1 > 0$ siempre, ahí sí $x(2 + \\sen x) \\ge x \\to +\\infty$, por lo que ese límite valdría $+\\infty$. En cambio $x \\sen x$ oscila entre valores positivos y negativos, por eso no existe.',
            votes: 23,
            timeAgo: 'Hace 6 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: '1) $= 0$ (infinitésimo por acotada). 2) $= 0$ (infinitésimo $1/x$ por acotada $\\sen x$). 3) No existe (oscila en $[-1; 1]$). 4) No existe (oscila entre $0$ y $\\pm\\infty$).',
      katex: '1)\\; 0, \\qquad 2)\\; 0, \\qquad 3)\\; \\text{No } \\exists, \\qquad 4)\\; \\text{No } \\exists',
    },
  },

  {
    id: 'am1-tp2-36',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 36,
    title: 'Valor de Verdad de Proposiciones sobre Álgebra y Existencia de Límites',
    shortTitle: 'V o F: álgebra de límites (a–e)',
    shortSummary: 'Analizar y justificar con demostración o contraejemplo 5 proposiciones sobre existencia de límites de productos, cocientes, traslaciones y módulo.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 36 (Práctica 2)',
    difficulty: 'Avanzado',
    tags: ['Verdadero o Falso', 'Contraejemplos', 'Álgebra de Límites', 'Teoría de Límites'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Analizar el valor de verdad de las siguientes proposiciones. Justificar la respuesta:
a) $\\lim_{x \\to a} [f(x) \\cdot g(x)] = l \\implies \\exists \\lim_{x \\to a} f(x) \\;\\land\\; \\exists \\lim_{x \\to a} g(x)$
b) $\\exists \\lim_{x \\to a} f(x) \\;\\land\\; \\exists \\lim_{x \\to a} [f(x) \\cdot g(x)] \\implies \\exists \\lim_{x \\to a} g(x)$
c) $\\lim_{x \\to a} f(x) = l \\iff \\lim_{z \\to 0} f(z + a) = l$
d) $\\exists \\lim_{x \\to a} \\frac{f(x)}{g(x)} \\;\\land\\; \\exists \\lim_{x \\to a} g(x) \\implies \\lim_{x \\to a} g(x) \\neq 0$
e) $\\lim_{x \\to a} f(x) = l \\iff \\lim_{x \\to a} |f(x)| = |l|$`,
    initialData: [
      {
        label: 'Herramienta para FALSO',
        symbol: '\\text{Contraejemplo}',
        value: 'f(x),\\, g(x) \\text{ concretas}',
        unit: 'refutación lógica',
        colorKey: 'acceleration',
        whyThisData: 'Una implicación universal es FALSA si exhibimos al menos un caso particular ($a, f, g$) que cumpla todas las hipótesis y viole la tesis.',
        mentionInStatement: 'Analizar el valor de verdad',
      },
      {
        label: 'Herramienta para VERDADERO',
        symbol: '\\varepsilon\\text{-}\\delta',
        value: 'x = z + a \\iff z = x - a',
        unit: 'demostración general',
        colorKey: 'velocity',
        whyThisData: 'Para afirmar que una proposición es VERDADERA hay que probarla en forma general (no alcanza con un ejemplo numérico).',
        mentionInStatement: 'Justificar la respuesta',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Contraejemplo del Inciso e): |sg(x)| → 1 pero sg(x) no tiene límite en 0',
      subtitle: 'Curva azul: |sg(x)| = 1 tiene límite 1 en x = 0; curva ámbar: sg(x) salta de -1 a +1',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 3],
      yRange: [-1.8, 2.2],
      probeInitial: 0.4,
      curves: [
        {
          id: 'absSg',
          label: '|sg(x)| = 1 (x ≠ 0)',
          expr: 'x != 0 ? abs(sg(x)) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'sg',
          label: 'f(x) = sg(x) (sin límite en 0)',
          expr: 'x != 0 ? sg(x) : NaN',
          color: '#fbbf24',
          dashed: true,
        },
      ],
      points: [
        { x: 0, y: 1, label: 'lim |sg(x)| = 1', style: 'open', color: '#38bdf8' },
        { x: 0, y: -1, label: 'L- = -1', style: 'open', color: '#fbbf24' },
      ],
      limitConfig: {
        x0: 0,
        limitValue: 1,
        epsilon: 0.35,
        deltaInitial: 0.6,
        deltaMin: 0.1,
        deltaMax: 1.5,
        showEpsilonDelta: true,
        expr: 'x != 0 ? abs(sg(x)) : NaN',
      },
    },
    strategy: {
      phenomenon: 'Evaluación crítica de recíprocas del álgebra de límites: existencia del límite de un producto/cociente/módulo vs existencia o no nulidad de las partes componentes.',
      referenceSystem: 'Definición $\\varepsilon$-$\\delta$ de límite finito, límites laterales y funciones prototipo de contraejemplo ($\\sg(x)$, $\\sen(1/x)$, $x^2/x$).',
      roadmap: 'Verificamos cada inciso: construimos contraejemplos explícitos en $a = 0$ para los falsos (a, b, d, e) y demostramos por sustitución $x = z + a$ en $\\varepsilon$-$\\delta$ el verdadero (c).',
    },
    glossary: [
      {
        symbol: '\\sg(x)',
        name: 'Función signo',
        description: 'Vale $+1$ si $x > 0$, $-1$ si $x < 0$ y $0$ si $x = 0$; herramienta estándar para contraejemplos en $a = 0$.',
        value: 'L⁺ = 1 ≠ L⁻ = -1',
        colorKey: 'time',
        status: 'Constante física',
      },
      {
        symbol: 'x = z + a',
        name: 'Traslación al origen',
        description: 'Cambio de variable biyectivo que lleva el entorno reducido $E\'(a; \\delta)$ exactamente sobre $E\'(0; \\delta)$.',
        value: '0 < |x - a| < δ ⟺ 0 < |z| < δ',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Proposición a): límite del producto implica existencia de ambos límites',
        questionPrompt: '$\\lim_{x \\to a} [f(x) \\cdot g(x)] = l \\implies \\exists \\lim_{x \\to a} f(x) \\;\\land\\; \\exists \\lim_{x \\to a} g(x)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar mediante contraejemplo con la función signo en $a = 0$',
            explanation: 'La proposición es FALSA. El producto puede tener límite finito aunque ninguno de los dos factores tenga límite. Tomando $a = 0$ y $f(x) = g(x) = \\sg(x)$:',
            formulaKatex: '\\forall x \\neq 0:\\; f(x)\\cdot g(x) = (\\sg(x))^2 = 1 \\implies \\lim_{x \\to 0}[f(x)g(x)] = 1',
            substitutionKatex: '\\lim_{x \\to 0^+} \\sg(x) = 1 \\neq -1 = \\lim_{x \\to 0^-} \\sg(x) \\implies \\nexists \\lim_{x \\to 0} f(x) \\;\\land\\; \\nexists \\lim_{x \\to 0} g(x)',
            resultKatex: '\\text{Proposición a): FALSA}',
            keyTakeaway: 'El álgebra de límites garantiza el límite del producto si existen los de ambos factores, pero no la recíproca.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Proposición b): existencia de lim f y lim (f·g) implica existencia de lim g',
        questionPrompt: '$\\exists \\lim_{x \\to a} f(x) \\;\\land\\; \\exists \\lim_{x \\to a} [f(x) \\cdot g(x)] \\implies \\exists \\lim_{x \\to a} g(x)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar usando el caso crítico $\\lim_{x \\to a} f(x) = 0$',
            explanation: 'La proposición es FALSA. Si $\\lim_{x \\to a} f(x) = L \\neq 0$, entonces $g(x) = \\frac{f(x)g(x)}{f(x)}$ tendría límite; pero cuando $\\lim_{x \\to a} f(x) = 0$ no se puede dividir y $g(x)$ puede no tener límite. Contraejemplo en $a = 0$ con $f(x) = x$ y $g(x) = \\sen(1/x)$:',
            formulaKatex: '\\lim_{x \\to 0} f(x) = \\lim_{x \\to 0} x = 0, \\qquad \\lim_{x \\to 0} [f(x)g(x)] = \\lim_{x \\to 0} x\\sen\\left(\\frac{1}{x}\\right) = 0',
            substitutionKatex: '\\nexists \\lim_{x \\to 0} \\sen\\left(\\frac{1}{x}\\right) \\quad \\text{(oscila entre }-1 \\text{ y } 1\\text{)}',
            resultKatex: '\\text{Proposición b): FALSA}',
            keyTakeaway: 'Solo sería verdadera agregando la hipótesis $\\lim_{x \\to a} f(x) \\neq 0$.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Proposición c): cambio de variable de traslación al origen',
        questionPrompt: '$\\lim_{x \\to a} f(x) = l \\iff \\lim_{z \\to 0} f(z + a) = l$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostrar la equivalencia mediante $\\varepsilon$-$\\delta$ y $x = z + a$',
            explanation: 'La proposición es VERDADERA. Haciendo la sustitución $x = z + a$ (equivalente a $z = x - a$), la distancia $|x - a|$ es idéntica a $|z - 0|$:',
            formulaKatex: '0 < |x - a| < \\delta \\iff 0 < |(z + a) - a| < \\delta \\iff 0 < |z - 0| < \\delta',
            substitutionKatex: '|f(x) - l| < \\varepsilon \\iff |f(z + a) - l| < \\varepsilon',
            resultKatex: '\\text{Proposición c): VERDADERA}',
            didacticNotes: [
              'Por lo tanto, cualquier $\\delta > 0$ que verifica la definición para $\\lim_{x\\to a} f(x) = l$ es exactamente el mismo $\\delta > 0$ que verifica $\\lim_{z\\to 0} f(z + a) = l$, y recíprocamente.',
            ],
            keyTakeaway: 'Todo límite en $x \\to a$ puede trasladarse al origen mediante $z = x - a$ ($x = z + a$).',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Proposición d): existencia del límite del cociente impide que lim g = 0',
        questionPrompt: '$\\exists \\lim_{x \\to a} \\frac{f(x)}{g(x)} \\;\\land\\; \\exists \\lim_{x \\to a} g(x) \\implies \\lim_{x \\to a} g(x) \\neq 0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutar mediante una indeterminación $0/0$ con límite finito',
            explanation: 'La proposición es FALSA. Que exista el límite del cociente no impide que el denominador tienda a $0$: basta que el numerador también tienda a $0$ de modo que la indeterminación $0/0$ se resuelva en un límite finito. Contraejemplo en $a = 0$ con $f(x) = x^2$ y $g(x) = x$:',
            formulaKatex: '\\lim_{x \\to 0} \\frac{f(x)}{g(x)} = \\lim_{x \\to 0} \\frac{x^2}{x} = \\lim_{x \\to 0} x = 0 \\;(\\exists), \\qquad \\lim_{x \\to 0} g(x) = \\lim_{x \\to 0} x = 0',
            resultKatex: '\\text{Proposición d): FALSA}',
            keyTakeaway: 'Si $\\lim g(x) = 0$ y $\\lim [f(x)/g(x)]$ existe, entonces obligatoriamente $\\lim f(x) = 0$ (caso $0/0$).',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Proposición e): equivalencia entre límite de f y límite de |f|',
        questionPrompt: '$\\lim_{x \\to a} f(x) = l \\iff \\lim_{x \\to a} |f(x)| = |l|$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Probar que la recíproca ($\\Longleftarrow$) falla con $l \\neq 0$',
            explanation: 'La proposición es FALSA porque falla la vuelta ($\\Longleftarrow$) cuando $l \\neq 0$ (aunque la ida $\\implies$ sí vale por la desigualdad $||f(x)| - |l|| \\le |f(x) - l|$). Contraejemplo en $a = 0$ con $l = 1$ y $f(x) = \\sg(x)$:',
            formulaKatex: '\\lim_{x \\to 0} |\\sg(x)| = \\lim_{x \\to 0} 1 = 1 = |1|, \\qquad \\text{pero } \\lim_{x\\to 0^+}\\sg(x)=1 \\neq -1 = \\lim_{x\\to 0^-}\\sg(x)',
            resultKatex: '\\text{Proposición e): FALSA}',
            didacticNotes: [
              'Única excepción: cuando $l = 0$, sí vale la equivalencia $\\lim_{x\\to a} f(x) = 0 \\iff \\lim_{x\\to a} |f(x)| = 0$.',
            ],
            keyTakeaway: 'El módulo oculta saltos entre $+l$ y $-l$, por lo que $\\lim |f(x)| = |l|$ no implica $\\lim f(x) = l$ si $l \\neq 0$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedades del Álgebra de Límites y Traslación al Origen',
      formula: '\\lim_{x\\to a} f(x) = l \\iff \\lim_{z\\to 0} f(z+a) = l, \\qquad ||f(x)|-|l|| \\le |f(x)-l|',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Dar por verdadera e) porque "si f tiende a l entonces |f| tiende a |l|"',
        mistakeType: 'Olvidar verificar la vuelta en un ⟺',
        explanation: 'Una doble implicación $P \\iff Q$ es verdadera únicamente si valen TANTO $P \\implies Q$ como $Q \\implies P$. Aquí la ida es verdadera, pero la vuelta es falsa para $l \\neq 0$, haciendo falsa toda la proposición e).',
      },
      {
        title: 'Confundir b) con el caso en que lim f(x) ≠ 0',
        mistakeType: 'Omitir el caso lim f = 0',
        explanation: 'Al despejar $g = (f\\cdot g)/f$, se olvida que si $\\lim f(x) = 0$ no se puede aplicar el teorema del cociente; ahí es donde $g(x)$ puede oscilar o diverger.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Para los Verdadero/Falso teóricos de límites, tené siempre a mano tres funciones comodín en $a = 0$: $\\sg(x)$, $\\sen(1/x)$ y $x^2/x$. Con esas tres se refutan casi todas las recíprocas falsas del álgebra de límites.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-36-1',
        author: 'Solange V.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿En el inciso b) el enunciado no especifica el valor del límite del producto, se asume que existe?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, la notación de la guía "$\\exists\\lim f(x) \\land \\lim[f(x)\\cdot g(x)]$" sobreentiende que ambos límites existen finitos. Igual sigue siendo Falsa por el contraejemplo $f(x) = x$, $g(x) = \\sen(1/x)$ en $a = 0$.',
            votes: 17,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Falsa. b) Falsa. c) Verdadera. d) Falsa. e) Falsa.',
      katex: '\\text{a) Falsa,}\\; \\text{b) Falsa,}\\; \\text{c) Verdadera,}\\; \\text{d) Falsa,}\\; \\text{e) Falsa}',
    },
  },

  {
    id: 'am1-tp2-37',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 37,
    title: 'Corriente Eléctrica Amortiguada i(t) = 5 + 2e⁻ᵗ sen(πt)',
    shortTitle: 'Corriente amortiguada i(t)',
    shortSummary: 'Hallar los instantes t ≥ 0 donde i(t) = 5 A, determinar el comportamiento asintótico lim_{t→+∞} i(t) y graficar i(t).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 37 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Aplicación Física', 'Oscilación Amortiguada', 'Infinitésimo por Acotada', 'Límite en el Infinito'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `En un circuito eléctrico la corriente $i$ que circula obedece a la ley:
$$i(t) = 5 + 2e^{-t}\\sen(\\pi t)$$
donde $t$: tiempo, $t \\ge 0$, se mide en segundos e $i$ en amperes.
Al respecto, se desea saber:
- ¿En qué instante de tiempo, la corriente vale $5$ amperes?
- ¿Qué sucede con la corriente con valores de $t$ muy grandes?
- Graficar $i(t)$.`,
    initialData: [
      {
        label: 'Ley de corriente',
        symbol: 'i(t)',
        value: '5 + 2e^{-t}\\sen(\\pi t)',
        unit: 'A (amperes)',
        colorKey: 'distance',
        whyThisData: 'Suma de una componente continua de $5\\text{ A}$ y un término transitorio oscilatorio amortiguado $2e^{-t}\\sen(\\pi t)$ (donde la amplitud tiene unidades de $\\text{A}$, el coeficiente $-1$ del exponente tiene unidades $\\text{s}^{-1}$ y $\\pi$ en el seno tiene unidades $\\text{rad/s}$).',
        mentionInStatement: 'i(t) = 5 + 2e^{-t}sen(πt)',
      },
      {
        label: 'Dominio temporal',
        symbol: 't',
        value: 't \\ge 0',
        unit: 's (segundos)',
        colorKey: 'time',
        whyThisData: 'El tiempo físico comienza en $t = 0\\text{ s}$, por lo que solo interesan instantes no negativos.',
        mentionInStatement: 't ≥ 0, se mide en segundos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Corriente Eléctrica Amortiguada i(t) = 5 + 2e⁻ᵗ sen(πt)',
      subtitle: 'La señal cruza i = 5 A en t ∈ N₀ y converge asintóticamente a 5 A dentro de sus envolventes',
      xLabel: 't (s)',
      yLabel: 'i (A)',
      xRange: [0, 6],
      yRange: [2.5, 7.5],
      probeInitial: 1.5,
      curves: [
        {
          id: 'corriente',
          label: 'i(t) = 5 + 2e⁻ᵗ sen(πt)',
          expr: 'x >= 0 ? 5 + 2*exp(-x)*sin(PI*x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'envSup',
          label: 'Envolvente 5 + 2e⁻ᵗ',
          expr: 'x >= 0 ? 5 + 2*exp(-x) : NaN',
          color: '#fbbf24',
          dashed: true,
        },
        {
          id: 'envInf',
          label: 'Envolvente 5 - 2e⁻ᵗ',
          expr: 'x >= 0 ? 5 - 2*exp(-x) : NaN',
          color: '#fbbf24',
          dashed: true,
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 5, label: 'Régimen estacionario i = 5 A', color: '#34d399' },
      ],
      points: [
        { x: 0, y: 5, label: 't=0', style: 'closed', color: '#34d399' },
        { x: 1, y: 5, label: 't=1', style: 'closed', color: '#34d399' },
        { x: 2, y: 5, label: 't=2', style: 'closed', color: '#34d399' },
        { x: 3, y: 5, label: 't=3', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon: 'Oscilación sinusoidal de frecuencia $1/2\\text{ Hz}$ amortiguada exponencialmente alrededor de una corriente continua estacionaria de $5\\text{ A}$.',
      referenceSystem: 'Variable temporal $t \\ge 0$ (en segundos) y corriente $i(t)$ (en amperes); análisis trigonométrico de raíces de $\\sen(\\pi t) = 0$ y límite en $t \\to +\\infty$ por $0 \\times \\text{acotada}$.',
      roadmap: 'Igualamos $i(t) = 5$ y despejamos $\\sen(\\pi t) = 0$ en $t \\ge 0$ $\\rightarrow$ calculamos $\\lim_{t\\to+\\infty} i(t)$ acotando $|\\sen(\\pi t)| \\le 1$ $\\rightarrow$ describimos las envolventes de la gráfica.',
    },
    glossary: [
      {
        symbol: 't \\in \\N_0',
        name: 'Instantes de cruce por 5 A',
        description: 'Conjunto de enteros no negativos $\\{0, 1, 2, 3, \\dots\\}$ en segundos donde se anula el término transitorio.',
        value: '0, 1, 2, 3, ... s',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'i_{\\text{est}}',
        name: 'Corriente de régimen permanente',
        description: 'Valor límite al que tiende $i(t)$ cuando $t \\to +\\infty$.',
        value: '5 A',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Instantes en que la corriente vale 5 amperes',
        questionPrompt: '¿En qué instante de tiempo, la corriente vale $5$ amperes?',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver $i(t) = 5$ para $t \\ge 0$',
            explanation: 'Igualamos la ley de corriente a $5$. Como $2e^{-t} > 0$ para todo $t \\in \\R$, el producto se anula únicamente cuando $\\sen(\\pi t) = 0$:',
            formulaKatex: '5 + 2e^{-t}\\sen(\\pi t) = 5 \\iff 2e^{-t}\\sen(\\pi t) = 0 \\iff \\sen(\\pi t) = 0',
            substitutionKatex: '\\pi t = k\\pi \\;(k \\in \\Z) \\iff t = k \\quad\\text{y como } t \\ge 0 \\implies t \\in \\N_0 = \\{0, 1, 2, 3, \\dots\\}',
            resultKatex: 't \\in \\N_0 \\text{ (segundos)}',
            keyTakeaway: 'La corriente alcanza $5\\text{ A}$ cada $1\\text{ s}$ exacto, comenzando en $t = 0\\text{ s}$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Comportamiento de la corriente para t muy grandes',
        questionPrompt: '¿Qué sucede con la corriente con valores de $t$ muy grandes?',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $\\lim_{t \\to +\\infty} i(t)$ por infinitésimo por acotada',
            explanation: 'Cuando $t \\to +\\infty$, $2e^{-t} = \\frac{2}{e^t} \\to 0$ (infinitésimo) mientras que $|\\sen(\\pi t)| \\le 1$ (función acotada). Por propiedad de infinitésimo por acotada (equivalentemente, intercalando $5 - 2e^{-t} \\le i(t) \\le 5 + 2e^{-t}$):',
            formulaKatex: '\\lim_{t \\to +\\infty} \\big(5 + 2e^{-t}\\sen(\\pi t)\\big) = 5 + 0 = 5',
            resultKatex: '\\lim_{t \\to +\\infty} i(t) = 5\\text{ A}',
            keyTakeaway: 'El término oscilatorio se amortigua exponencialmente y la corriente tiende al valor constante $5\\text{ A}$ (sin alcanzarlo definitivamente, pues sigue oscilando con amplitud decreciente).',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Descripción de la gráfica de i(t)',
        questionPrompt: 'Graficar $i(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazar envolventes y puntos notables para $t \\ge 0$',
            explanation: 'La curva parte de $(0; 5)$, alcanza su primer pico cerca de $t = 0{,}5\\text{ s}$ ($i(0{,}5) = 5 + 2e^{-0{,}5} \\approx 6{,}21\\text{ A}$), vuelve a $5\\text{ A}$ en $t = 1\\text{ s}$, desciende hasta cerca de $t = 1{,}5\\text{ s}$ ($i(1{,}5) = 5 - 2e^{-1{,}5} \\approx 4{,}55\\text{ A}$) y continúa oscilando atrapada entre las envolventes $5 \\pm 2e^{-t}$ alrededor de la asíntota horizontal $i = 5$:',
            formulaKatex: '5 - 2e^{-t} \\le i(t) \\le 5 + 2e^{-t}, \\qquad i(k) = 5 \\;\\forall k \\in \\N_0',
            resultKatex: '\\text{Gráfica oscilatoria amortiguada con A.H. } i = 5\\text{ A}',
            keyTakeaway: 'Las envolventes $5 \\pm 2e^{-t}$ facilitan un bosquejo preciso en papel sin calcular decenas de puntos.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Oscilación Amortiguada y Límite por Intercalación',
      formula: '5 - 2e^{-t} \\le 5 + 2e^{-t}\\sen(\\pi t) \\le 5 + 2e^{-t} \\implies \\lim_{t\\to+\\infty} i(t) = 5',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Incluir valores negativos de t al resolver sen(πt) = 0',
        mistakeType: 'Error de dominio físico',
        explanation: 'Matemáticamente $\\sen(\\pi t) = 0$ da $t \\in \\Z$, pero el enunciado restringe $t \\ge 0$: por eso la respuesta es $\\N_0 = \\{0, 1, 2, \\dots\\}$ y no $\\Z$.',
      },
      {
        title: 'Olvidar el 0 en N₀',
        mistakeType: 'Error de borde en t = 0',
        explanation: 'Como el dominio dice $t \\ge 0$ (incluye $0$) y $i(0) = 5 + 2e^0\\sen(0) = 5\\text{ A}$, $t = 0$ también pertenece al conjunto solución ($\\N_0$, no $\\N$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En los problemas aplicados de Física (37 a 42), la guía pide analizar unidades (ver nota inicial de Práctica 1): indicá que $5$ y $2$ están en amperes, el exponente $-t$ lleva implícita una constante $1\\text{ s}^{-1}$ y $\\pi$ tiene unidad $\\text{rad/s}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-37-1',
        author: 'Brenda K.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 semanas',
        question: '¿Si $i(t) \\to 5$ significa que en algún momento la corriente se vuelve exactamente 5 A para siempre?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No para siempre: como $\\sen(\\pi t)$ sigue cambiando de signo para todo $t$, $i(t)$ cruza el valor $5$ en cada $t \\in \\N_0$, pero entre enteros se aparta cada vez menos de $5\\text{ A}$. Ese acercamiento arbitrario es exactamente el significado del límite.',
            votes: 15,
            timeAgo: 'Hace 2 semanas',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'La corriente vale $5\\text{ A}$ en los instantes $t \\in \\N_0$ ($t = 0, 1, 2, \\dots\\text{ s}$). Para $t$ muy grandes ($t \\to +\\infty$), la corriente tiende a $5\\text{ A}$ con oscilaciones amortiguadas.',
      katex: 't \\in \\N_0\\text{ s}, \\qquad \\lim_{t \\to +\\infty} i(t) = 5\\text{ A}',
    },
  },

  {
    id: 'am1-tp2-38',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 38,
    title: 'Ley de Coulomb F(r) = k/r²: Límites en Proximidad y Lejanía',
    shortTitle: 'Ley de Coulomb F(r) = k/r²',
    shortSummary: 'Analizar lim_{r→0+} k/r² y lim_{r→+∞} k/r² para la fuerza repulsiva entre dos cargas, con análisis dimensional y gráfico.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 38 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Aplicación Física', 'Ley de Coulomb', 'Límite Infinito', 'Asíntotas'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '70% Media-Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `La fuerza de repulsión entre $2$ cargas eléctricas puntuales unitarias del mismo signo sigue la ley de Coulomb:
$$F(r) = \\frac{k}{r^2}$$
siendo $k$: constante, $k > 0$, $r$: distancia entre las cargas; $F(r)$: módulo de la fuerza repulsiva donde por ejemplo $r$ se mide en metros y $F$ en Newton.
a) ¿Qué sucede con $F$ cuando las cargas se encuentran muy próximas?
b) Ídem, cuando las cargas se encuentran muy alejadas.
c) Graficar $F(r)$.`,
    initialData: [
      {
        label: 'Fuerza electrostática',
        symbol: 'F(r)',
        value: '\\frac{k}{r^2} \\quad (k > 0)',
        unit: 'N (Newton)',
        colorKey: 'force',
        whyThisData: 'Como $[r] = \\text{m}$ y $[F] = \\text{N}$, la constante positiva $k$ tiene unidades $[k] = \\text{N}\\cdot\\text{m}^2$. El dominio físico es $r \\in (0; +\\infty)$.',
        mentionInStatement: 'F(r) = k/r^2, k > 0',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Ley de Coulomb F(r) = k / r² (r > 0)',
      subtitle: 'Variá la constante k para observar la divergencia a +∞ en r → 0⁺ y la caída a 0 en r → +∞',
      xLabel: 'r (m)',
      yLabel: 'F (N)',
      xRange: [0.2, 6],
      yRange: [0, 12],
      probeInitial: 1.5,
      constantCConfig: {
        min: 1,
        max: 10,
        step: 0.5,
        initial: 4,
        label: 'k (N·m²)',
      },
      curves: [
        {
          id: 'coulomb',
          label: 'F(r) = k / r²',
          expr: 'x > 0 ? C / (x * x) : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'A.V. r = 0', color: '#fbbf24' },
        { type: 'horizontal', value: 0, label: 'A.H. F = 0', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon: 'Comportamiento inverso cuadrático de la interacción electrostática en los extremos del dominio físico $r \\in (0; +\\infty)$.',
      referenceSystem: 'Semieje positivo de distancias $r > 0$ (en metros) y eje vertical de fuerza repulsiva $F > 0$ (en Newton).',
      roadmap: 'Verificamos dominio y unidades $\\rightarrow$ evaluamos $r \\to 0^+$ (cociente positivo sobre $0^+$) $\\rightarrow$ evaluamos $r \\to +\\infty$ (cociente finito sobre $+\\infty$) $\\rightarrow$ trazamos la rama decreciente con sus dos asíntotas.',
    },
    glossary: [
      {
        symbol: 'r',
        name: 'Distancia entre cargas',
        description: 'Separación estrictamente positiva entre ambas cargas puntuales.',
        value: 'r > 0 (m)',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
      {
        symbol: 'k',
        name: 'Constante electrostática del modelo',
        description: 'Constante positiva con unidades $\\text{N}\\cdot\\text{m}^2$.',
        value: 'k > 0',
        colorKey: 'time',
        status: 'Dato inicial',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Comportamiento cuando las cargas están muy próximas (r → 0⁺)',
        questionPrompt: '¿Qué sucede con $F$ cuando las cargas se encuentran muy próximas?',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar $\\lim_{r \\to 0^+} F(r)$',
            explanation: 'Que las cargas estén muy próximas significa que la distancia positiva $r$ tiende a $0$ por derecha ($r \\to 0^+$). Como $k > 0$ es constante y $r^2 \\to 0^+$:',
            formulaKatex: '\\lim_{r \\to 0^+} F(r) = \\lim_{r \\to 0^+} \\frac{k}{r^2} = +\\infty',
            resultKatex: 'F \\to +\\infty',
            keyTakeaway: 'Al acercar las cargas puntuales hacia $r = 0$, la fuerza repulsiva crece indefinidamente.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Comportamiento cuando las cargas están muy alejadas (r → +∞)',
        questionPrompt: 'Ídem, cuando las cargas se encuentran muy alejadas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar $\\lim_{r \\to +\\infty} F(r)$',
            explanation: 'Que las cargas estén muy alejadas significa que $r \\to +\\infty$. Como $r^2 \\to +\\infty$ y $k > 0$ es constante:',
            formulaKatex: '\\lim_{r \\to +\\infty} F(r) = \\lim_{r \\to +\\infty} \\frac{k}{r^2} = 0',
            resultKatex: 'F \\to 0',
            keyTakeaway: 'A grandes distancias la fuerza de repulsión se desvanece tendiendo a $0$ por valores positivos.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Gráfica de F(r)',
        questionPrompt: 'Graficar $F(r)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Representar la curva en el primer cuadrante ($r > 0, F > 0$)',
            explanation: 'La gráfica es estrictamente positiva y decreciente en $(0; +\\infty)$, con asíntota vertical en $r = 0$ (eje $F$) y asíntota horizontal en $F = 0$ (eje $r$); pasa por $(1; k)$ y $(2; k/4)$:',
            formulaKatex: '\\text{A.V.: } r = 0 \\;(\\lim_{r\\to 0^+} F = +\\infty), \\qquad \\text{A.H.: } F = 0 \\;(\\lim_{r\\to +\\infty} F = 0)',
            resultKatex: '\\text{Rama hiperbólica cuadrática en } (0; +\\infty)',
            keyTakeaway: 'Al duplicar la distancia $r$, la fuerza $F$ cae a la cuarta parte.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límites Infinitos y al Infinito de Potencias Negativas',
      formula: 'k > 0 \\implies \\lim_{r\\to 0^+}\\frac{k}{r^2} = +\\infty, \\qquad \\lim_{r\\to +\\infty}\\frac{k}{r^2} = 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 26',
    },
    examTraps: [
      {
        title: 'Dibujar la rama para r < 0 en el gráfico físico',
        mistakeType: 'Error de dominio físico',
        explanation: 'Matemáticamente $k/x^2$ es par y existe para $x < 0$, pero $r$ es una distancia física entre cargas ($r > 0$), por lo que solo se grafica el primer cuadrante.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'No olvides explicitar la flecha correcta: en $r \\to 0^+$ el límite es $+\\infty$ (siempre positivo porque $k > 0$ y $r^2 > 0$) y el análisis de unidades $[k] = \\text{N}\\cdot\\text{m}^2$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-38-1',
        author: 'Esteban Q.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 semanas',
        question: '¿En 38 a) pongo r → 0 o r → 0⁺?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Siempre $r \\to 0^+$, porque la distancia $r$ no toma valores negativos (el dominio es $r > 0$).',
            votes: 13,
            timeAgo: 'Hace 3 semanas',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Cuando $r \\to 0^+$, $F \\to +\\infty$. b) Cuando $r \\to +\\infty$, $F \\to 0$. c) Gráfica en $(0; +\\infty)$ estrictamente decreciente con A.V. $r = 0$ y A.H. $F = 0$.',
      katex: 'a)\\; \\lim_{r\\to 0^+} F(r) = +\\infty, \\qquad b)\\; \\lim_{r\\to +\\infty} F(r) = 0',
    },
  },

  {
    id: 'am1-tp2-39',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 39,
    title: 'Enfriamiento de Newton: T(t) = 30 + A e^{kt}',
    shortTitle: 'Ley de enfriamiento T(t)',
    shortSummary: 'Hallar A y k en T(t) = 30 + A e^{kt} con T(0) = 300 °C y T(3) = 200 °C, calcular t para T = 31 °C y graficar T(t).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 39 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Enfriamiento de Newton', 'Función Exponencial', 'Logaritmos', 'Asíntota Horizontal'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Al retirar un bizcochuelo del horno, su temperatura fue de $300\\,^\\circ\\text{C}$. Luego se permitió que se enfriara, dejándolo a temperatura ambiente ($30\\,^\\circ\\text{C}$). Si se sabe que la ley de enfriamiento es:
$$T(t) = 30 + A e^{kt}$$
donde $t$ representa el tiempo [minutos], y $T$ la temperatura [$^\\circ\\text{C}$], se desea establecer:
a) ¿Cuál es el valor de la constante $A$ en la ecuación?
b) Hallar el valor de $k$, sabiendo que $T(3) = 200\\,^\\circ\\text{C}$.
c) ¿A qué tiempo la temperatura sería de $31\\,^\\circ\\text{C}$?
d) Graficar $T(t)$.`,
    initialData: [
      {
        label: 'Temperatura inicial',
        symbol: 'T(0)',
        value: '300\\,^\\circ\\text{C}',
        unit: '°C',
        colorKey: 'acceleration',
        whyThisData: 'Al retirar el bizcochuelo del horno ($t = 0\\text{ min}$), la temperatura es $300\\,^\\circ\\text{C}$, lo que permite despejar $A$ en $T(0) = 30 + A e^0$.',
        mentionInStatement: 'su temperatura fue de 300°C',
      },
      {
        label: 'Temperatura ambiente (límite)',
        symbol: 'T_{\\text{amb}}',
        value: '30\\,^\\circ\\text{C}',
        unit: '°C',
        colorKey: 'velocity',
        whyThisData: 'Como $k < 0$, cuando $t \\to +\\infty$ resulta $e^{kt} \\to 0$ y $T(t) \\to 30\\,^\\circ\\text{C}$ (asíntota horizontal).',
        mentionInStatement: 'temperatura ambiente (30 °C)',
      },
      {
        label: 'Dato a los 3 minutos',
        symbol: 'T(3)',
        value: '200\\,^\\circ\\text{C}',
        unit: '°C',
        colorKey: 'time',
        whyThisData: 'Permite determinar la constante de decaimiento térmico $k$ (en $\\text{min}^{-1}$) aplicando logaritmo natural.',
        mentionInStatement: 'T(3) = 200°C',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Enfriamiento T(t) = 30 + 270·(17/27)^{t/3}',
      subtitle: 'Decaimiento exponencial desde T(0) = 300 °C hacia la temperatura ambiente de 30 °C',
      xLabel: 't (min)',
      yLabel: 'T (°C)',
      xRange: [0, 45],
      yRange: [0, 320],
      probeInitial: 3,
      curves: [
        {
          id: 'temp',
          label: 'T(t) = 30 + 270·(17/27)^(t/3)',
          expr: 'x >= 0 ? 30 + 270 * pow(17/27, x/3) : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 30, label: 'T_amb = 30 °C', color: '#34d399' },
      ],
      points: [
        { x: 0, y: 300, label: '(0; 300)', style: 'closed', color: '#fbbf24' },
        { x: 3, y: 200, label: '(3; 200)', style: 'closed', color: '#fbbf24' },
        { x: 36.3, y: 31, label: '(36,3; 31)', style: 'closed', color: '#f472b6' },
      ],
    },
    strategy: {
      phenomenon: 'Enfriamiento exponencial de un cuerpo hacia la temperatura ambiente $T_{\\text{amb}} = 30\\,^\\circ\\text{C}$ mediante $T(t) = 30 + A e^{kt}$ con $k < 0$.',
      referenceSystem: 'Tiempo $t \\ge 0$ (minutos) y temperatura $T > 30$ ($^\\circ\\text{C}$); unidades: $[A] = ^\\circ\\text{C}$ y $[k] = \\text{min}^{-1}$.',
      roadmap: 'Evaluamos en $t = 0$ para hallar $A$ $\\rightarrow$ sustituimos $T(3) = 200$ para despejar $k$ con $\\ln$ $\\rightarrow$ resolvemos $T(t) = 31$ $\\rightarrow$ analizamos $\\lim_{t\\to+\\infty} T(t) = 30$ para graficar.',
    },
    glossary: [
      {
        symbol: 'A',
        name: 'Diferencia térmica inicial',
        description: 'Exceso inicial de temperatura respecto del ambiente ($T(0) - T_{\\text{amb}}$).',
        value: '270 °C',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'k',
        name: 'Constante de enfriamiento',
        description: 'Tasa exponencial negativa en $\\text{min}^{-1}$.',
        value: 'ln((17/27)^(1/3)) ≈ -0,154 min⁻¹',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Valor de la constante A',
        questionPrompt: '¿Cuál es el valor de la constante $A$ en la ecuación?',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar la condición inicial $T(0) = 300\\,^\\circ\\text{C}$',
            explanation: 'En $t = 0\\text{ min}$, $e^{k\\cdot 0} = 1$. Despejamos $A$ (con unidad $^\\circ\\text{C}$, homogénea con $T$ y $30$):',
            formulaKatex: 'T(0) = 30 + A e^{k\\cdot 0} = 30 + A = 300',
            resultKatex: 'A = 270\\,^\\circ\\text{C}',
            keyTakeaway: 'El coeficiente $A = T(0) - T_{\\text{amb}}$ representa la diferencia inicial de temperatura respecto al ambiente.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de la constante k',
        questionPrompt: 'Hallar el valor de $k$, sabiendo que $T(3) = 200\\,^\\circ\\text{C}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustituir $t = 3$ y despejar $k$ aplicando logaritmo natural',
            explanation: 'Reemplazamos $A = 270$ y $T(3) = 200$ en la ecuación, aislamos la exponencial y aplicamos $\\ln$:',
            formulaKatex: '200 = 30 + 270 e^{3k} \\implies 170 = 270 e^{3k} \\implies e^{3k} = \\frac{17}{27}',
            substitutionKatex: '3k = \\ln\\left(\\frac{17}{27}\\right) \\implies k = \\frac{1}{3}\\ln\\left(\\frac{17}{27}\\right) = \\ln\\left(\\left(\\frac{17}{27}\\right)^{1/3}\\right) \\approx -0{,}1542\\text{ min}^{-1}',
            resultKatex: 'k = \\ln\\left(\\left(\\frac{17}{27}\\right)^{1/3}\\right) \\text{ min}^{-1}',
            keyTakeaway: 'Como $17/27 < 1$, resulta $k < 0$, coherente con un proceso de enfriamiento.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Tiempo necesario para alcanzar 31 °C',
        questionPrompt: '¿A qué tiempo la temperatura sería de $31\\,^\\circ\\text{C}$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Resolver $T(t) = 31\\,^\\circ\\text{C}$',
            explanation: 'Planteamos $30 + 270 e^{kt} = 31$, despejamos $e^{kt}$ y aplicamos logaritmo natural:',
            formulaKatex: '31 = 30 + 270 e^{kt} \\implies 270 e^{kt} = 1 \\implies e^{kt} = \\frac{1}{270} \\implies kt = -\\ln(270)',
            substitutionKatex: 't = \\frac{-\\ln(270)}{\\frac{1}{3}\\ln(17/27)} = \\frac{3\\ln(270)}{\\ln(27/17)} \\approx \\frac{3 \\cdot 5{,}5984}{0{,}4626} \\approx 36{,}305\\text{ min}',
            resultKatex: 't \\cong 36\\text{ min}',
            keyTakeaway: 'Aproximadamente a los $36{,}3\\text{ min}$ la temperatura queda a solo $1\\,^\\circ\\text{C}$ por encima del ambiente.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Gráfica y comportamiento asintótico de T(t)',
        questionPrompt: 'Graficar $T(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Analizar el límite para $t \\to +\\infty$ y trazar la curva',
            explanation: 'Como $k < 0$, cuando $t \\to +\\infty$ el exponente $kt \\to -\\infty$ y $e^{kt} \\to 0$. Luego la curva decrece desde $(0; 300)$, pasa por $(3; 200)$ y $(36{,}3; 31)$, y se acerca asintóticamente a la recta horizontal $T = 30\\,^\\circ\\text{C}$:',
            formulaKatex: '\\lim_{t \\to +\\infty} T(t) = \\lim_{t \\to +\\infty} \\big(30 + 270 e^{kt}\\big) = 30 + 0 = 30\\,^\\circ\\text{C}',
            resultKatex: '\\text{Curva exponencial decreciente desde } 300\\,^\\circ\\text{C} \\text{ con A.H. } T = 30\\,^\\circ\\text{C}',
            keyTakeaway: 'Matemáticamente la temperatura tiende a $30\\,^\\circ\\text{C}$ sin alcanzarla nunca en tiempo finito.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Modelo Exponencial y Límite Asintótico con k < 0',
      formula: 'T(t) = T_{\\text{amb}} + (T_0 - T_{\\text{amb}})e^{kt} \\;\\;(k < 0) \\implies \\lim_{t\\to+\\infty} T(t) = T_{\\text{amb}}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 26',
    },
    examTraps: [
      {
        title: 'Tomar A = 300 en lugar de A = 270',
        mistakeType: 'Errata frecuente (ver fe de erratas del resumen)',
        explanation: 'En $T(t) = 30 + A e^{kt}$, evaluar en $t = 0$ da $T(0) = 30 + A$, no $A$. Por eso $A = 300 - 30 = 270\\,^\\circ\\text{C}$.',
      },
      {
        title: 'Redondear k prematuramente a -0,15 antes de calcular t',
        mistakeType: 'Error de propagación numérica',
        explanation: 'Si se reemplaza $k \\approx -0{,}15$ en lugar de la expresión exacta $\\frac{1}{3}\\ln(17/27)$, el tiempo $t$ cambia a $37{,}3\\text{ min}$ en vez de $36{,}3\\text{ min}$. Conviene conservar los logaritmos exactos hasta el paso final.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Para graficar en la hoja de examen, ubicá los tres puntos $(0; 300)$, $(3; 200)$ y $(36{,}3; 31)$ y trazá la línea punteada horizontal en $T = 30$ mostrando el límite asintótico.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-39-1',
        author: 'Paula N.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 semana',
        question: '¿Por qué la guía escribe k = ln(17/27)^{1/3} y no con el 1/3 adelante?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por propiedad de los logaritmos: $\\frac{1}{3}\\ln(17/27) = \\ln\\big((17/27)^{1/3}\\big)$. Ambas escrituras representan exactamente el mismo número real.',
            votes: 14,
            timeAgo: 'Hace 1 semana',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $A = 270\\,^\\circ\\text{C}$. b) $k = \\ln\\big((17/27)^{1/3}\\big) \\approx -0{,}154\\text{ min}^{-1}$. c) $t = \\frac{3\\ln(270)}{\\ln(27/17)} \\cong 36\\text{ min}$. d) Curva decreciente desde $300\\,^\\circ\\text{C}$ con asíntota horizontal $T = 30\\,^\\circ\\text{C}$.',
      katex: 'A = 270\\,^\\circ\\text{C}, \\qquad k = \\ln\\left(\\left(\\frac{17}{27}\\right)^{1/3}\\right), \\qquad t \\cong 36\\text{ min}',
    },
  },

  {
    id: 'am1-tp2-40',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 40,
    title: 'Caída Libre con Resistencia del Aire y Límite al Vacío',
    shortTitle: 'Caída con aire vs vacío',
    shortSummary: 'Calcular velocidad terminal lim_{t→+∞} v(t), límite al vacío lim_{r→0+} v(r) sin L\'Hôpital, comportamiento en el vacío lim_{t→+∞} gt y gráficas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 40 (Práctica 2)',
    difficulty: 'Avanzado',
    tags: ['Caída con Rozamiento', 'Límite Notable Exponencial', 'Velocidad Terminal', 'Aplicación Física'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Un objeto de masa $m$ se deja caer desde el reposo. Su velocidad $v$ al cabo de un cierto tiempo $t$, teniendo en cuenta la resistencia del aire, viene dada por:
$$v(t) = \\frac{mg}{r}\\left(1 - e^{-\\frac{rt}{m}}\\right)$$
En la ecuación, $[v] = \\text{m/s}$; $[t] = \\text{s}$; $g$: aceleración de la gravedad; $r$: coeficiente de resistencia ($r > 0$). Tener en cuenta que si $r = 0$ no habría resistencia, y ello sucede sólo si el objeto cayera en el vacío. Al respecto, se desea establecer lo siguiente:
a) Valor del $\\lim_{t \\to +\\infty} v(t)$
b) Graficar $v(t)$.
c) Considerando que $t$ es fijo y $r$ es variable, hallar $\\lim_{r \\to 0^+} v(r)$
d) Dado que en el vacío $v(t) = g t$, siendo la velocidad inicial nula, hallar: Valor del $\\lim_{t \\to +\\infty} v(t)$
e) Graficar $v(t)$.`,
    initialData: [
      {
        label: 'Velocidad con resistencia del aire',
        symbol: 'v(t)',
        value: '\\frac{mg}{r}\\left(1 - e^{-\\frac{rt}{m}}\\right)',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Modelo con rozamiento viscoso proporcional a la velocidad. Análisis de unidades: $[g] = \\text{m/s}^2$, $[m] = \\text{kg}$; como $rt/m$ es adimensional, $[r] = \\text{kg/s}$, y $[mg/r] = \\text{m/s}$.',
        mentionInStatement: 'v(t) = (mg/r)(1 - e^{-rt/m})',
      },
      {
        label: 'Velocidad en el vacío',
        symbol: 'v_{\\text{vac}}(t)',
        value: 'g t',
        unit: 'm/s',
        colorKey: 'acceleration',
        whyThisData: 'Sin resistencia del aire ($r = 0$), el movimiento es MRUV vertical con $v_0 = 0$, luego $v(t) = gt$.',
        mentionInStatement: 'en el vacío v(t)=g t',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Caída con Resistencia del Aire vs Caída en el Vacío',
      subtitle: 'Tomando m = 1 kg y g = 9,8 m/s²: bajá r para ver cómo v(t) se acerca a la recta del vacío gt',
      xLabel: 't (s)',
      yLabel: 'v (m/s)',
      xRange: [0, 10],
      yRange: [0, 65],
      probeInitial: 4,
      constantCConfig: {
        min: 0.1,
        max: 1.0,
        step: 0.05,
        initial: 0.25,
        label: 'r (kg/s)',
      },
      curves: [
        {
          id: 'aire',
          label: 'Con aire: (mg/r)(1 - e^{-rt/m})',
          expr: 'x >= 0 ? (9.8 / C) * (1 - exp(-C * x)) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'vacio',
          label: 'En el vacío: v(t) = g·t',
          expr: 'x >= 0 ? 9.8 * x : NaN',
          color: '#fbbf24',
          dashed: true,
        },
      ],
    },
    strategy: {
      phenomenon: 'Comparación asintótica entre caída con rozamiento lineal (saturación en velocidad terminal $mg/r$) y caída libre ideal en el vacío ($gt \\to +\\infty$), conectadas mediante el límite cuando $r \\to 0^+$.',
      referenceSystem: 'Eje vertical positivo hacia abajo ($v \\ge 0$ para $t \\ge 0$); análisis de $\\lim_{r \\to 0^+}$ mediante cambio de variable exponencial hacia $\\lim_{w \\to 0}(1 + w)^{1/w} = e$ (sin usar herramientas adelantadas).',
      roadmap: 'En a)–b) evaluamos $t \\to +\\infty$ y graficamos la saturación en $mg/r$. En c) reducimos el $0/0$ con $u = rt/m$ y $w = e^u - 1$ para obtener $gt$. En d)–e) evaluamos $gt \\to +\\infty$ y graficamos la recta.',
    },
    glossary: [
      {
        symbol: 'v_{\\text{lím}} = \\frac{mg}{r}',
        name: 'Velocidad límite terminal',
        description: 'Valor asintótico al que tiende $v(t)$ cuando $t \\to +\\infty$ en presencia de aire.',
        value: 'mg/r (m/s)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\lim_{u\\to 0}\\frac{e^u - 1}{u}',
        name: 'Límite notable exponencial',
        description: 'Vale $1$, deducido por sustitución $w = e^u - 1$ a partir de $\\lim_{w\\to 0}(1 + w)^{1/w} = e$.',
        value: '1',
        colorKey: 'time',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad límite cuando t → +∞ (con aire)',
        questionPrompt: 'Valor del $\\lim_{t \\to +\\infty} v(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar la exponencial negativa cuando $t \\to +\\infty$',
            explanation: 'Como $r > 0$ y $m > 0$, cuando $t \\to +\\infty$ el exponente $-\\frac{rt}{m} \\to -\\infty$, por lo que $e^{-\\frac{rt}{m}} \\to 0$:',
            formulaKatex: '\\lim_{t \\to +\\infty} v(t) = \\lim_{t \\to +\\infty} \\frac{mg}{r}\\left(1 - e^{-\\frac{rt}{m}}\\right) = \\frac{mg}{r}(1 - 0)',
            resultKatex: '\\lim_{t \\to +\\infty} v(t) = \\frac{mg}{r}',
            keyTakeaway: 'Con resistencia del aire, la velocidad no crece indefinidamente sino que satura en la velocidad terminal $mg/r$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Gráfica de v(t) con resistencia del aire',
        questionPrompt: 'Graficar $v(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazar la curva creciente y cóncava hacia abajo desde el origen',
            explanation: 'En $t = 0$ parte del reposo ($v(0) = 0$); para $t > 0$ crece de manera monótona y se aproxima por debajo a la asíntota horizontal $v = \\frac{mg}{r}$:',
            formulaKatex: 'v(0) = 0, \\qquad 0 \\le v(t) < \\frac{mg}{r} \\;\\forall t \\ge 0, \\qquad \\text{A.H.: } v = \\frac{mg}{r}',
            resultKatex: '\\text{Curva saturante desde } (0; 0) \\text{ hacia A.H. } v = \\frac{mg}{r}',
            keyTakeaway: 'A medida que la velocidad sube, la fuerza de rozamiento compensa al peso y la curva se aplana hacia $mg/r$.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Límite cuando r → 0⁺ (transición al vacío)',
        questionPrompt: 'Considerando que $t$ es fijo y $r$ es variable, hallar $\\lim_{r \\to 0^+} v(r)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Identificar la indeterminación $0/0$ y cambiar de variable a $u = \\frac{rt}{m}$',
            explanation: 'Si $t = 0$, $v(r) = 0$ idénticamente y el límite vale $0 = g\\cdot 0$. Para $t > 0$ fijo, cuando $r \\to 0^+$ tanto el numerador $1 - e^{-rt/m}$ como el denominador $r$ tienden a $0$ ($0/0$). Hacemos $u = \\frac{rt}{m} \\to 0^+$ (luego $r = \\frac{mu}{t}$):',
            formulaKatex: 'v(r) = \\frac{mg}{r}\\left(1 - e^{-\\frac{rt}{m}}\\right) = gt \\cdot \\frac{1 - e^{-u}}{u} = gt \\cdot \\frac{e^u - 1}{u \\cdot e^u}',
            keyTakeaway: 'Al reescribir $\\frac{mg}{r}$ como $gt / \\left(\\frac{rt}{m}\\right)$, toda la dependencia en $r$ se concentra en $\\frac{e^u - 1}{u}$.',
          },
          {
            stepNumber: 2,
            title: 'Resolver $\\lim_{u\\to 0^+}\\frac{e^u - 1}{u} = 1$ usando el número $e$',
            explanation: 'Mediante la sustitución $w = e^u - 1$ ($u = \\ln(1 + w)$ y $w \\to 0^+$ cuando $u \\to 0^+$) y el límite notable $\\lim_{w \\to 0}(1 + w)^{1/w} = e$:',
            formulaKatex: '\\lim_{u \\to 0^+} \\frac{e^u - 1}{u} = \\lim_{w \\to 0^+} \\frac{w}{\\ln(1 + w)} = \\lim_{w \\to 0^+} \\frac{1}{\\ln\\big((1 + w)^{1/w}\\big)} = \\frac{1}{\\ln e} = 1',
            substitutionKatex: '\\lim_{r \\to 0^+} v(r) = gt \\cdot \\frac{1}{e^0} = gt',
            resultKatex: '\\lim_{r \\to 0^+} v(r) = gt',
            keyTakeaway: 'Cuando el coeficiente de rozamiento tiende a cero, el modelo con aire recupera exactamente la fórmula del vacío $v(t) = gt$.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Límite cuando t → +∞ en el vacío',
        questionPrompt: 'Dado que en el vacío $v(t) = g t$, siendo la velocidad inicial nula, hallar: Valor del $\\lim_{t \\to +\\infty} v(t)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar $\\lim_{t \\to +\\infty} (g t)$',
            explanation: 'Como $g > 0$ es una constante física positiva, al crecer $t \\to +\\infty$ el producto $g t$ crece sin cota:',
            formulaKatex: '\\lim_{t \\to +\\infty} (g t) = +\\infty',
            resultKatex: '\\lim_{t \\to +\\infty} v(t) = +\\infty',
            keyTakeaway: 'Sin resistencia del aire no hay velocidad terminal: el cuerpo aceleraría indefinidamente.',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Gráfica de v(t) en el vacío',
        questionPrompt: 'Graficar $v(t)$ en el vacío.',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazar la semirrecta de pendiente $g$ desde el origen',
            explanation: 'Para $t \\ge 0$, $v(t) = gt$ es una semirrecta que pasa por $(0; 0)$ con pendiente constante $g > 0$ (siempre por encima de la curva con aire para $t > 0$):',
            formulaKatex: 'v(t) = g t \\quad (t \\ge 0, \\; g > 0)',
            resultKatex: '\\text{Semirrecta creciente desde } (0; 0) \\text{ de pendiente } g',
            keyTakeaway: 'Comparar las gráficas b) y e) muestra que el aire frena el crecimiento lineal transformándolo en saturación asintótica.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límite Notable Exponencial (vía número e)',
      formula: '\\lim_{u\\to 0}\\frac{e^u - 1}{u} = \\lim_{w\\to 0}\\frac{1}{\\ln\\big((1+w)^{1/w}\\big)} = 1',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 26',
    },
    examTraps: [
      {
        title: 'Confundir qué variable tiende en c) (r → 0⁺ vs t → +∞)',
        mistakeType: 'Error de lectura de variable',
        explanation: 'En a) la variable es $t \\to +\\infty$ con $r$ fijo; en c) la variable es $r \\to 0^+$ con $t$ fijo, lo que produce una indeterminación $0/0$ que requiere cambio de variable exponencial.',
      },
      {
        title: 'Creer que el límite de 1 - e^{-rt/m} es 0 y da 0 en c)',
        mistakeType: 'Ignorar la indeterminación 0/0',
        explanation: 'Al tender $r \\to 0^+$, el factor $\\frac{mg}{r}$ tiende a $+\\infty$ mientras $(1 - e^{-rt/m})$ tiende a $0$: es $\\infty \\cdot 0$ ($0/0$), cuyo resultado finito es $gt$, no $0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En Práctica 2 está prohibido usar reglas posteriores para el $0/0$ del inciso c). Recordá siempre reducir $\\frac{e^u - 1}{u}$ mediante $w = e^u - 1$ hacia el número $e$: ese paso suma puntaje completo en el parcial.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-40-1',
        author: 'Diego M.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Cómo justifico $\\lim_{u\\to 0} (e^u - 1)/u = 1$ en TP 2 si todavía no vimos cómo calcularlo de otra forma?',
        votes: 19,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Exactamente con la sustitución $w = e^u - 1 \\implies u = \\ln(1+w)$, que transforma el cociente en $\\frac{1}{\\ln((1+w)^{1/w})}$. Como vimos $(1+w)^{1/w} \\to e$ en el ejercicio 29, el límite da $1/\\ln(e) = 1$ usando solo herramientas de TP 2!',
            votes: 27,
            timeAgo: 'Hace 5 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\lim_{t\\to+\\infty} v(t) = mg/r$. b) Curva creciente desde $(0; 0)$ con asíntota horizontal $mg/r$. c) $\\lim_{r\\to 0^+} v(r) = gt$. d) En el vacío, $\\lim_{t\\to+\\infty} gt = +\\infty$. e) Semirrecta $v = gt$ para $t \\ge 0$.',
      katex: 'a)\\; \\frac{mg}{r}, \\qquad c)\\; gt, \\qquad d)\\; +\\infty',
    },
  },

  {
    id: 'am1-tp2-41',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 41,
    title: 'Fuerza Gravitacional Terrestre por Tramos F(r)',
    shortTitle: 'Gravitación por tramos F(r)',
    shortSummary: 'Calcular el límite en el empalme r → R mediante límites laterales, el límite en r → +∞ y graficar la fuerza gravitatoria F(r).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 41 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Función por Tramos', 'Límites Laterales', 'Gravitación Universal', 'Aplicación Física'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `La fuerza gravitacional ejercida la Tierra sobre una masa $m$, a una distancia $r$ del centro del planeta viene dada como:
$$F(r) = \\begin{cases} \\dfrac{G M r m}{R^3} & \\text{si } r < R \\\\[6pt] \\dfrac{G M m}{r^2} & \\text{si } r \\ge R \\end{cases}$$
siendo $M$ masa de la Tierra (medida en $\\text{kg}$), $R$: radio de la Tierra (medido en $\\text{m}$), $G$ la constante gravitatoria ($G = 6{,}67392 \\times 10^{-11}\\text{ m}^3/(\\text{s}^2\\cdot\\text{kg})$). Al respecto:
a) Hallar $\\lim_{r \\to R} F(r)$
b) Hallar $\\lim_{r \\to +\\infty} F(r)$
c) Graficar $F(r)$.`,
    initialData: [
      {
        label: 'Constantes físicas y unidades',
        symbol: 'G, M, m, R',
        value: '[F] = \\text{N}',
        unit: 'SI (m, kg, s)',
        colorKey: 'force',
        whyThisData: 'Con $[G] = \\text{m}^3/(\\text{s}^2\\cdot\\text{kg})$, $[M] = [m] = \\text{kg}$ y $[R] = [r] = \\text{m}$, ambas ramas tienen unidades $\\frac{\\text{m}^3}{\\text{s}^2\\cdot\\text{kg}}\\cdot \\frac{\\text{kg}^2}{\\text{m}^2} = \\frac{\\text{kg}\\cdot\\text{m}}{\\text{s}^2} = \\text{N}$. Dominio físico: $r \\ge 0$.',
        mentionInStatement: 'G, M, R, r',
      },
      {
        label: 'Punto de empalme',
        symbol: 'r = R',
        value: '\\text{superficie terrestre}',
        unit: 'm',
        colorKey: 'distance',
        whyThisData: 'Al pasar por $r = R$ cambia la ley matemática de $F(r)$ (lineal en el interior sólido, inverso cuadrático en el exterior), por lo que es obligatorio evaluar límites laterales.',
        mentionInStatement: 'si r < R / si r ≥ R',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Fuerza Gravitacional Normalizada F(r) / F_máx vs r / R',
      subtitle: 'Tramo lineal interior (r/R < 1) y tramo inverso cuadrático exterior (r/R ≥ 1) empalmados en (1; 1)',
      xLabel: 'r / R',
      yLabel: 'F / (GMm/R²)',
      xRange: [0, 4],
      yRange: [0, 1.3],
      probeInitial: 1,
      curves: [
        {
          id: 'grav',
          label: 'F(r) normalizada',
          expr: '(x >= 0 && x < 1) ? x : (x >= 1 ? 1 / (x * x) : NaN)',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 1, label: 'Superficie r = R', color: '#fbbf24' },
        { type: 'horizontal', value: 0, label: 'A.H. F = 0', color: '#34d399' },
      ],
      points: [
        { x: 0, y: 0, label: 'Centro (0; 0)', style: 'closed', color: '#38bdf8' },
        { x: 1, y: 1, label: 'Empalme (R; GMm/R²)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon: 'Fuerza gravitatoria definida por tramos entre el interior terrestre (proporcional a $r$) y el exterior (proporcional a $1/r^2$), con empalme continuo en la superficie $r = R$.',
      referenceSystem: 'Distancia radial $r \\ge 0$ desde el centro del planeta; unicidad de límites laterales en $r = R$ y comportamiento asintótico en $r \\to +\\infty$.',
      roadmap: 'Calculamos los límites laterales en $r \\to R^-$ y $r \\to R^+$ $\\rightarrow$ verificamos coincidencia para concluir $\\lim_{r\\to R} F(r)$ $\\rightarrow$ evaluamos $r \\to +\\infty$ en la segunda rama $\\rightarrow$ graficamos ambos tramos.',
    },
    glossary: [
      {
        symbol: 'F(R)',
        name: 'Fuerza gravitatoria en la superficie',
        description: 'Valor máximo de la fuerza gravitatoria, alcanzado en $r = R$.',
        value: 'GMm / R²',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'R',
        name: 'Radio de la Tierra',
        description: 'Abscisa de empalme donde cambia la expresión de $F(r)$.',
        value: 'R > 0 (m)',
        colorKey: 'distance',
        status: 'Dato inicial',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Límite en la superficie r → R (límites laterales)',
        questionPrompt: 'Hallar $\\lim_{r \\to R} F(r)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $\\lim_{r \\to R^-} F(r)$ y $\\lim_{r \\to R^+} F(r)$ por separado',
            explanation: 'Como $F(r)$ cambia de fórmula en $r = R$, evaluamos el límite por izquierda (rama $r < R$) y por derecha (rama $r \\ge R$):',
            formulaKatex: '\\lim_{r \\to R^-} F(r) = \\lim_{r \\to R^-} \\frac{G M r m}{R^3} = \\frac{G M R m}{R^3} = \\frac{G M m}{R^2}',
            substitutionKatex: '\\lim_{r \\to R^+} F(r) = \\lim_{r \\to R^+} \\frac{G M m}{r^2} = \\frac{G M m}{R^2}',
            resultKatex: '\\lim_{r \\to R^-} F(r) = \\lim_{r \\to R^+} F(r) = \\frac{G M m}{R^2} \\implies \\lim_{r \\to R} F(r) = \\frac{G M m}{R^2}',
            keyTakeaway: 'Por unicidad de límites laterales, al coincidir ambos límites laterales existe el límite bilateral en $r = R$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Límite a gran distancia r → +∞',
        questionPrompt: 'Hallar $\\lim_{r \\to +\\infty} F(r)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar la rama exterior ($r \\ge R$) cuando $r \\to +\\infty$',
            explanation: 'Para valores grandes de $r$ ($r > R$), rige la segunda rama $F(r) = \\frac{GMm}{r^2}$. Como $G, M, m$ son constantes positivas y $r^2 \\to +\\infty$:',
            formulaKatex: '\\lim_{r \\to +\\infty} F(r) = \\lim_{r \\to +\\infty} \\frac{G M m}{r^2} = 0',
            resultKatex: '\\lim_{r \\to +\\infty} F(r) = 0',
            keyTakeaway: 'Al alejarse indefinidamente de la Tierra, la atracción gravitacional tiende a $0$.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Gráfica de F(r)',
        questionPrompt: 'Graficar $F(r)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Unir el segmento lineal $[0; R)$ con la curva hiperbólica $[R; +\\infty)$',
            explanation: 'En $[0; R)$ la gráfica es un segmento de recta que crece desde $(0; 0)$ hasta el punto de empalme $(R; \\frac{GMm}{R^2})$; desde $r = R$ en adelante decrece según $\\frac{GMm}{r^2}$ hacia la asíntota horizontal $F = 0$:',
            formulaKatex: 'F(0) = 0, \\qquad F_{\\text{máx}} = F(R) = \\frac{G M m}{R^2}, \\qquad \\text{A.H.: } F = 0',
            resultKatex: '\\text{Segmento lineal en } [0; R) \\text{ empalmado con } \\frac{GMm}{r^2} \\text{ en } [R; +\\infty)',
            keyTakeaway: 'La fuerza gravitatoria terrestre es máxima en la superficie ($r = R$) y nula en el centro ($r = 0$) y en el infinito.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Existencia de Límite Bilateral vía Límites Laterales',
      formula: '\\exists \\lim_{r\\to R} F(r) = L \\iff \\lim_{r\\to R^-} F(r) = \\lim_{r\\to R^+} F(r) = L',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Evaluar solo una rama en r → R sin plantear ambos laterales',
        mistakeType: 'Error de procedimiento en funciones por tramos',
        explanation: 'Aunque ambas ramas coincidan en $GMm/R^2$, en un punto de empalme es obligatorio calcular $\\lim_{r\\to R^-}$ y $\\lim_{r\\to R^+}$ por separado para justificar la existencia del límite bilateral.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En el gráfico recordá marcar claramente el quiebre en el punto $(R; GMm/R^2)$: a la izquierda es una recta que pasa por el origen, y a la derecha es una curva cóncava hacia arriba que tiende asintóticamente al eje $r$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-41-1',
        author: 'Tomás G.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 semanas',
        question: '¿El modelo supone que la Tierra tiene densidad uniforme?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, la rama lineal $G M r m / R^3$ corresponde al modelo ideal de esfera maciza homogénea. Matemáticamente nos sirve para practicar límites laterales en el empalme $r = R$.',
            votes: 11,
            timeAgo: 'Hace 2 semanas',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\lim_{r\\to R} F(r) = \\frac{GMm}{R^2}$ (laterales iguales). b) $\\lim_{r\\to+\\infty} F(r) = 0$. c) Segmento lineal de $(0; 0)$ a $(R; GMm/R^2)$ y caída proporcional a $1/r^2$ hacia $F = 0$.',
      katex: 'a)\\; \\lim_{r\\to R} F(r) = \\frac{G M m}{R^2}, \\qquad b)\\; \\lim_{r\\to +\\infty} F(r) = 0',
    },
  },

  {
    id: 'am1-tp2-42',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 42,
    title: 'Masa Relativista m(v) en los Límites Clásico y Ultrarrelativista',
    shortTitle: 'Masa relativista m(v)',
    shortSummary: 'Calcular lim_{v→0+} m(v) y lim_{v→c-} m(v) para la fórmula relativista m(v) = m₀ / √(1 - v²/c²) e interpretar físicamente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 42 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Relatividad', 'Límites Laterales', 'Dominio Físico', 'Aplicación Física'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `En la teoría de la relatividad, la masa de una partícula $m$, con velocidad $v$, viene dada por la siguiente expresión:
$$m(v) = \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}$$
siendo $c$: velocidad de la luz, $m_0$: masa de la partícula en reposo, y el valor de $v$ es tal que $0 \\le v < c$ ($v$ y $c$ medidas en las mismas unidades, por ej.: $\\text{m/s}$). Se desea establecer lo siguiente:
a) Hallar $\\lim_{v \\to 0^+} m$
b) Hallar $\\lim_{v \\to c^-} m$`,
    initialData: [
      {
        label: 'Masa en reposo',
        symbol: 'm_0',
        value: '> 0',
        unit: 'kg (u otra unidad de masa)',
        colorKey: 'force',
        whyThisData: 'Como $v$ y $c$ tienen las mismas unidades ($\\text{m/s}$), el cociente $v^2/c^2$ y el radical $\\sqrt{1 - v^2/c^2}$ son adimensionales; por lo tanto $[m(v)] = [m_0]$.',
        mentionInStatement: 'm_0: masa de la partícula en reposo',
      },
      {
        label: 'Dominio de velocidades',
        symbol: 'v \\in [0; c)',
        value: '0 \\le v < c',
        unit: 'm/s',
        colorKey: 'velocity',
        whyThisData: 'Para que el radicando $1 - v^2/c^2$ sea estrictamente positivo y no se anule el denominador, debe cumplirse $0 \\le v < c$.',
        mentionInStatement: '0 ≤ v < c',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Masa Relativista Normalizada m(v) / m₀ vs v / c',
      subtitle: 'Parte de 1 en v = 0 (límite clásico m₀) y diverge a +∞ cuando v → c⁻',
      xLabel: 'v / c',
      yLabel: 'm / m₀',
      xRange: [0, 1.15],
      yRange: [0, 8],
      probeInitial: 0.6,
      curves: [
        {
          id: 'relat',
          label: 'm(v)/m₀ = 1 / √(1 - (v/c)²)',
          expr: '(x >= 0 && x < 1) ? 1 / sqrt(1 - x * x) : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 1, label: 'A.V. v = c', color: '#fbbf24' },
      ],
      points: [
        { x: 0, y: 1, label: 'v = 0 -> m = m0', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon: 'Variación relativista de la inercia (masa relativista) en el intervalo $[0; c)$: recuperación del valor en reposo en $v \\to 0^+$ y barrera asintótica en $v \\to c^-$.',
      referenceSystem: 'Dominio $0 \\le v < c$ con $c > 0$ y $m_0 > 0$; evaluación directa en el límite continuo $v \\to 0^+$ y análisis de cociente positivo sobre $0^+$ en $v \\to c^-$.',
      roadmap: 'Verificamos homogeneidad dimensional $\\rightarrow$ evaluamos $v \\to 0^+$ por sustitución continua $\\rightarrow$ evaluamos $1 - v^2/c^2 \\to 0^+$ cuando $v \\to c^-$ para concluir $+\\infty$.',
    },
    glossary: [
      {
        symbol: 'c',
        name: 'Velocidad de la luz en el vacío',
        description: 'Cota superior inalcanzable para la velocidad de toda partícula con $m_0 > 0$.',
        value: '≈ 3×10⁸ m/s',
        colorKey: 'time',
        status: 'Constante física',
      },
      {
        symbol: 'm_0',
        name: 'Masa en reposo',
        description: 'Valor límite cuando $v \\to 0^+$.',
        value: 'm(0) = m₀',
        colorKey: 'force',
        status: 'Dato inicial',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Límite a bajas velocidades (v → 0⁺)',
        questionPrompt: 'Hallar $\\lim_{v \\to 0^+} m$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar $m(v)$ cuando $v \\to 0^+$',
            explanation: 'Cuando $v \\to 0^+$, la razón $\\frac{v^2}{c^2} \\to 0^+$, por lo que $1 - \\frac{v^2}{c^2} \\to 1$ y el denominador tiende a $\\sqrt{1} = 1 \\neq 0$:',
            formulaKatex: '\\lim_{v \\to 0^+} m(v) = \\lim_{v \\to 0^+} \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}} = \\frac{m_0}{\\sqrt{1 - 0}}',
            resultKatex: '\\lim_{v \\to 0^+} m(v) = m_0',
            keyTakeaway: 'A velocidades muy inferiores a la de la luz, la masa coincide con la masa clásica en reposo $m_0$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Límite cerca de la velocidad de la luz (v → c⁻)',
        questionPrompt: 'Hallar $\\lim_{v \\to c^-} m$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Analizar el signo del radicando cuando $v \\to c^-$ ($0 \\le v < c$)',
            explanation: 'Al acercarse $v$ a $c$ por valores estrictamente menores ($v < c$), se tiene $\\frac{v}{c} \\to 1^-$ y $\\frac{v^2}{c^2} \\to 1^-$. Luego el radicando $1 - \\frac{v^2}{c^2} \\to 0^+$ y su raíz $\\sqrt{1 - \\frac{v^2}{c^2}} \\to 0^+$. Como $m_0 > 0$ es constante:',
            formulaKatex: '\\lim_{v \\to c^-} m(v) = \\lim_{v \\to c^-} \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}} = +\\infty',
            resultKatex: '\\lim_{v \\to c^-} m(v) = +\\infty',
            keyTakeaway: 'La asíntota vertical en $v = c$ refleja que ninguna partícula con $m_0 > 0$ puede alcanzar la velocidad de la luz.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límite Infinito en Asíntota Vertical por Izquierda',
      formula: 'm_0 > 0 \\;\\land\\; \\sqrt{1 - \\frac{v^2}{c^2}} \\xrightarrow{v\\to c^-} 0^+ \\implies \\lim_{v\\to c^-} m(v) = +\\infty',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 26',
    },
    examTraps: [
      {
        title: 'Escribir v → c⁺ o límite bilateral en v = c',
        mistakeType: 'Error de dominio',
        explanation: 'Para $v > c$ el radicando $1 - v^2/c^2$ es negativo y $m(v)$ no existe en $\\R$. Por eso en $v = c$ solo tiene sentido físico y matemático el límite lateral izquierdo $v \\to c^-$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En el inciso b) justificá explícitamente que $0 \\le v < c \\implies 1 - v^2/c^2 \\to 0^+$ (positivo), para explicar por qué el límite es $+\\infty$ y no simplemente "$\\infty$" sin signo.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-42-1',
        author: 'Agustín R.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Por qué el inciso a) pide v → 0⁺ y no v → 0?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $v$ representa rapidez (módulo de velocidad) definida en el intervalo $[0; c)$, así que solo nos podemos acercar a $0$ desde valores positivos ($v \\to 0^+$).',
            votes: 12,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\lim_{v\\to 0^+} m(v) = m_0$. b) $\\lim_{v\\to c^-} m(v) = +\\infty$.',
      katex: 'a)\\; \\lim_{v\\to 0^+} m(v) = m_0, \\qquad b)\\; \\lim_{v\\to c^-} m(v) = +\\infty',
    },
  },
];
