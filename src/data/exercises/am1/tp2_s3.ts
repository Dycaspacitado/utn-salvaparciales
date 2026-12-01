import { Exercise } from '@/types/exercise';

export const AM1_TP2_S3_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 22: ÁLGEBRA DE LÍMITES INFINITOS E INDETERMINACIONES
  // =========================================================================
  {
    id: 'am1-tp2-22',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 22,
    title: 'Problema 22: Álgebra de Límites Infinitos e Indeterminaciones',
    shortTitle: 'Álgebra de límites infinitos',
    shortSummary:
      'Determinar qué operaciones con límites finitos e infinitos permiten predecir el resultado y cuáles producen indeterminaciones (0·∞, ∞−∞, ∞/∞).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 22 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Límites Infinitos', 'Álgebra de Límites', 'Indeterminaciones'],
    statement: `Sabiendo que $\\lim_{x \\to a} f(x) = k \\land \\lim_{x \\to a} g(x) = \\infty$:

a) ¿Es posible conocer los siguientes límites?
a1) $\\lim_{x \\to a} [f(x) + g(x)]$   a2) $\\lim_{x \\to a} [f(x) - g(x)]$   a3) $\\lim_{x \\to a} f(x) \\cdot g(x)$
a4) $\\lim_{x \\to a} f(x) / g(x)$   a5) $\\lim_{x \\to a} 1 / f(x)$ si $k = 0$   a6) $\\lim_{x \\to a} 1 / g(x)$

b) Sabiendo que $\\lim_{x \\to a} f(x) = \\infty \\land \\lim_{x \\to a} g(x) = \\infty$, ¿es posible conocer los siguientes límites?
b1) $\\lim_{x \\to a} [f(x) + g(x)]$   b2) $\\lim_{x \\to a} [f(x) - g(x)]$   b3) $\\lim_{x \\to a} f(x) \\cdot g(x)$   b4) $\\lim_{x \\to a} f(x) / g(x)$`,
    initialData: [
      {
        label: 'Límite de f(x) en el inciso a)',
        symbol: '\\lim_{x \\to a} f(x)',
        value: 'k \\in \\R',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Representa una función convergente a un número real $k$; el caso $k = 0$ es crítico al multiplicar por $\\infty$ o al invertir $1/f(x)$.',
        mentionInStatement: '\\lim_{x \\to a} f(x) = k',
      },
      {
        label: 'Límite infinito de g(x)',
        symbol: '\\lim_{x \\to a} g(x)',
        value: '\\infty',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Indica que $|g(x)|$ crece sin cota en $E\'(a; \\delta)$ (puede ser $+\\infty$, $-\\infty$ o infinito sin signo definido).',
        mentionInStatement: '\\lim_{x \\to a} g(x) = \\infty',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Ejemplo de Indeterminación ∞/∞ vs Cociente k/∞',
      subtitle: 'Comparación entre 1/(1/x²) (→ ∞) y (2/x)/(1/x) → 2 cuando x → 0',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2.5, 3],
      yRange: [-5, 10],
      probeInitial: 0.5,
      curves: [
        {
          id: 'k-sobre-g',
          label: 'f(x)/g(x) = 2 / (1/x²) = 2x² → 0',
          expr: '2*x*x',
          color: '#34d399',
          lineWidth: 2.5,
        },
        {
          id: 'g-inf',
          label: 'g(x) = 1/x² → +∞',
          expr: '1/(x*x)',
          color: '#38bdf8',
          dashed: true,
          lineWidth: 2,
        },
      ],
      asymptotes: [{ type: 'vertical', value: 0, label: 'x = 0', color: '#f472b6' }],
      points: [{ x: 0, y: 0, label: '0/∞ → 0 en x=0', style: 'open', color: '#34d399' }],
    },
    strategy: {
      phenomenon:
        'Clasificación teórica de operaciones algebraicas con límites finitos e infinitos: distinguir los casos determinados (regla de los infinitos) de las formas indeterminadas ($0 \\cdot \\infty$, $\\infty - \\infty$, $\\infty/\\infty$).',
      referenceSystem:
        'Entorno reducido $E\'(a; \\delta)$ en $\\R$; distinguimos entre $\\infty$ con signo definido ($+\\infty$ o $-\\infty$) e $\\infty$ sin signo (cuando $|g(x)| \\to +\\infty$ oscilando o cambiando de signo).',
      roadmap:
        'Analizar cada operación a1..a6 para $k \\in \\R$ y $\\infty$ $\\to$ analizar b1..b4 para dos infinitos $\\to$ exhibir contraejemplos explícitos en cada indeterminación.',
    },
    glossary: [
      {
        symbol: '0 \\cdot \\infty',
        name: 'Indeterminación producto',
        description: 'Competencia entre un factor que tiende a 0 y otro que crece sin cota.',
        value: '\\text{No determinado}',
        colorKey: 'force',
        status: 'Constante física',
      },
      {
        symbol: '\\infty - \\infty',
        name: 'Indeterminación diferencia',
        description: 'Resta de dos infinitos del mismo signo (o suma de signos opuestos).',
        value: '\\text{No determinado}',
        colorKey: 'acceleration',
        status: 'Constante física',
      },
      {
        symbol: '\\infty / \\infty',
        name: 'Indeterminación cociente',
        description: 'Razón de crecimiento relativo entre dos funciones no acotadas.',
        value: '\\text{No determinado}',
        colorKey: 'optics',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a1',
        title: 'Suma de Límite Finito más Infinito',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) + g(x)] con lim f = k y lim g = ∞.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma Finito + Infinito',
            explanation:
              'Como $f(x)$ permanece acotada cerca de $k$ en un entorno reducido de $a$ mientras $|g(x)|$ crece sin límite, $|f(x) + g(x)| \\ge |g(x)| - |f(x)|$ también crece sin límite (conservando el signo de $g(x)$ si este fuera $+\\infty$ o $-\\infty$):',
            formulaKatex: '\\lim_{x \\to a} f(x) = k \\land \\lim_{x \\to a} g(x) = \\infty \\implies \\lim_{x \\to a} [f(x) + g(x)] = \\infty',
            resultKatex: '\\text{Sí, es posible: } \\lim_{x \\to a} [f(x) + g(x)] = \\infty',
          },
        ],
      },
      {
        letter: 'a2',
        title: 'Resta de Límite Finito menos Infinito',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) − g(x)] con lim f = k y lim g = ∞.',
        steps: [
          {
            stepNumber: 1,
            title: 'Resta Finito − Infinito',
            explanation:
              'Como $\\lim_{x \\to a} [-g(x)] = \\infty$ (con signo opuesto al de $g$), por el mismo argumento anterior:',
            formulaKatex: '\\lim_{x \\to a} [f(x) - g(x)] = \\lim_{x \\to a} [f(x) + (-g(x))] = \\infty',
            resultKatex: '\\text{Sí, es posible: } \\lim_{x \\to a} [f(x) - g(x)] = \\infty',
          },
        ],
      },
      {
        letter: 'a3',
        title: 'Producto de Límite Finito por Infinito',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) · g(x)].',
        steps: [
          {
            stepNumber: 1,
            title: 'Distinción según k ≠ 0 o k = 0',
            explanation:
              'Si $k \\ne 0$, entonces $|f(x)| > |k|/2 > 0$ cerca de $a$, luego $|f(x)g(x)|$ crece sin cota y el límite es $\\infty$ (con signo según $k$ y $g$). En cambio, si $k = 0$, se presenta la indeterminación $0 \\cdot \\infty$: por ejemplo, con $a = 0$ y $g(x) = 1/x^2$, si $f(x) = x^2$ da $1$, si $f(x) = x^3$ da $0$ y si $f(x) = x$ da $\\infty$:',
            formulaKatex:
              '\\begin{cases} k \\ne 0 \\implies \\lim_{x \\to a} [f(x)g(x)] = \\infty \\\\ k = 0 \\implies \\text{Indeterminación } 0 \\cdot \\infty \\text{ (no se puede conocer sin más datos)} \\end{cases}',
            resultKatex: '\\text{No si } k = 0 \\; (0 \\cdot \\infty) \\quad ; \\quad \\text{Sí si } k \\ne 0 \\; (\\infty)',
          },
        ],
      },
      {
        letter: 'a4',
        title: 'Cociente de Límite Finito sobre Infinito',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) / g(x)].',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotado sobre Infinito',
            explanation:
              'En un entorno reducido de $a$, $|f(x)| < |k| + 1$ está acotada mientras $\\frac{1}{|g(x)|} \\to 0$. Por la propiedad de cero por acotada, el cociente tiende siempre a $0$, incluso si $k = 0$:',
            formulaKatex: '\\left|\\frac{f(x)}{g(x)}\\right| \\le (|k| + 1) \\cdot \\frac{1}{|g(x)|} \\xrightarrow{x \\to a} 0',
            resultKatex: '\\text{Sí, es posible: } \\lim_{x \\to a} \\frac{f(x)}{g(x)} = 0',
          },
        ],
      },
      {
        letter: 'a5',
        title: 'Recíproco 1 / f(x) cuando k = 0',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [1 / f(x)] cuando lim f(x) = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Recíproco de un Infinitésimo',
            explanation:
              'Si $f(x) \\to 0$ y $f(x) \\ne 0$ en un entorno reducido $E\'(a; \\delta)$, entonces $\\frac{1}{|f(x)|}$ supera cualquier cota $M > 0$ (cuando $|f(x)| < 1/M$), por lo que el límite es $\\infty$ (si $f(x) > 0$ da $+\\infty$, si $f(x) < 0$ da $-\\infty$, y si cambia de signo como $f(x) = x$ en $a = 0$, en notación de cátedra se indica $\\infty$ sin signo). Nota: si $f$ se anulara infinitas veces cerca de $a$ (como $x\\sen(1/x)$), $1/f$ ni siquiera estaría definida en todo $E\'(a;\\delta)$:',
            formulaKatex: '\\lim_{x \\to a} f(x) = 0 \\; (f(x) \\ne 0 \\text{ en } E\'(a;\\delta)) \\implies \\lim_{x \\to a} \\frac{1}{f(x)} = \\infty',
            resultKatex: '\\text{Sí: } \\lim_{x \\to a} \\frac{1}{f(x)} = \\infty \\quad (\\text{o } \\pm\\infty \\text{ según el signo de } f)',
          },
        ],
      },
      {
        letter: 'a6',
        title: 'Recíproco 1 / g(x) cuando g(x) → ∞',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [1 / g(x)].',
        steps: [
          {
            stepNumber: 1,
            title: 'Recíproco de un Infinito',
            explanation:
              'Por definición de límite infinito, dado $\\varepsilon > 0$ existe $\\delta > 0$ tal que si $0 < |x - a| < \\delta$, entonces $|g(x)| > \\frac{1}{\\varepsilon}$, luego $\\left|\\frac{1}{g(x)} - 0\\right| < \\varepsilon$:',
            formulaKatex: '\\lim_{x \\to a} g(x) = \\infty \\implies \\lim_{x \\to a} \\frac{1}{g(x)} = 0',
            resultKatex: '\\text{Sí, es posible: } \\lim_{x \\to a} \\frac{1}{g(x)} = 0',
          },
        ],
      },
      {
        letter: 'b1',
        title: 'Suma de Dos Infinitos',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) + g(x)] con ambos límites infinitos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación de Signos en la Suma',
            explanation:
              'Solo es posible conocer el límite si ambos infinitos tienen el mismo signo: si $\\lim f = +\\infty$ y $\\lim g = +\\infty$, la suma tiende a $+\\infty$ (análogamente $-\\infty$ si ambos son $-\\infty$). Si tienen signos opuestos (o alguno oscila entre $+\\infty$ y $-\\infty$), resulta una indeterminación $\\infty - \\infty$ (por ejemplo, $(1/x^2 + 5) + (-1/x^2) = 5$ en $x \\to 0$):',
            formulaKatex:
              '\\sg\\left(\\lim_{x \\to a} f(x)\\right) = \\sg\\left(\\lim_{x \\to a} g(x)\\right) \\implies \\lim_{x \\to a}[f(x)+g(x)] = \\pm\\infty',
            resultKatex: '\\text{Solo si } \\sg(\\lim_{x\\to a} f(x)) = \\sg(\\lim_{x\\to a} g(x))',
          },
        ],
      },
      {
        letter: 'b2',
        title: 'Resta de Dos Infinitos',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) − g(x)] con ambos límites infinitos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación de Signos en la Resta',
            explanation:
              'Al escribir $f(x) - g(x) = f(x) + (-g(x))$, el signo de $-g$ es el opuesto al de $g$. Por lo tanto, solo se determina si $f$ y $g$ tienen signos distintos: $(+\\infty) - (-\\infty) = +\\infty$ y $(-\\infty) - (+\\infty) = -\\infty$. Si tienen igual signo, aparece la indeterminación $\\infty - \\infty$:',
            formulaKatex:
              '\\sg\\left(\\lim_{x \\to a} f(x)\\right) \\ne \\sg\\left(\\lim_{x \\to a} g(x)\\right) \\implies \\lim_{x \\to a}[f(x)-g(x)] = \\pm\\infty',
            resultKatex: '\\text{Solo si } \\sg(\\lim_{x\\to a} f(x)) \\ne \\sg(\\lim_{x\\to a} g(x))',
          },
        ],
      },
      {
        letter: 'b3',
        title: 'Producto de Dos Infinitos',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) · g(x)] con ambos límites infinitos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Producto Infinito × Infinito',
            explanation:
              'Si $|f(x)| > M$ y $|g(x)| > M$ (con $M > 1$) cerca de $a$, entonces $|f(x) \\cdot g(x)| > M^2$ crece sin cota. Por lo tanto el límite siempre es $\\infty$, y su signo se determina mediante la regla de los signos del producto cuando los signos de $f$ y $g$ estén definidos:',
            formulaKatex: '\\lim_{x \\to a} f(x) = \\infty \\land \\lim_{x \\to a} g(x) = \\infty \\implies \\lim_{x \\to a} [f(x)\\cdot g(x)] = \\infty',
            resultKatex: '\\text{Sí, es posible: } \\infty \\text{ (signo según regla de los signos)}',
          },
        ],
      },
      {
        letter: 'b4',
        title: 'Cociente de Dos Infinitos',
        questionPrompt: 'Determinar si es posible conocer lim_{x→a} [f(x) / g(x)] con ambos límites infinitos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación ∞ / ∞',
            explanation:
              'No es posible conocer el límite sin conocer las funciones concretas, pues se trata de la indeterminación $\\infty/\\infty$. Por ejemplo en $a = 0$: si $f(x) = 3/x^2$ y $g(x) = 1/x^2$, el cociente da $3$; si $f(x) = 1/x^4$ y $g(x) = 1/x^2$, da $+\\infty$; y si $f(x) = 1/|x|$ y $g(x) = 1/x^2$, da $0$:',
            formulaKatex: '\\frac{f(x)}{g(x)} \\to \\text{Indeterminación } \\frac{\\infty}{\\infty}',
            resultKatex: '\\text{No es posible: indeterminación } \\frac{\\infty}{\\infty}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Operaciones con Límites Infinitos e Indeterminaciones',
      formula: '0 \\cdot \\infty \\; ; \\quad \\infty - \\infty \\; ; \\quad \\frac{\\infty}{\\infty} \\; \\text{ son indeterminaciones}; \\quad \\frac{k}{\\infty} = 0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Suponer que ∞ − ∞ = 0 o que ∞ / ∞ = 1',
        explanation:
          'El símbolo $\\infty$ no es un número real sino un comportamiento de crecimiento sin cota; cancelar $\\infty - \\infty$ como $0$ o $\\infty/\\infty$ como $1$ es un error grave.',
        mistakeType: 'Error Conceptual con Infinitos',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En preguntas teóricas de álgebra de límites, cuando un caso sea indeterminado justifíquenlo siempre exhibiendo al menos dos pares de funciones que den resultados distintos.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-22',
        author: 'Ramiro C. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué en b1) la guía pide que los signos de los límites sean iguales si en la tabla figura $\\infty + \\infty = \\infty$?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en la notación de la cátedra $\\lim g(x) = \\infty$ (sin signo) incluye casos como $1/x$ en $x \\to 0$ (donde por derecha es $+\\infty$ y por izquierda $-\\infty$). Si $f(x)=1/x$ y $g(x)=-1/x$, ambos tienen límite $\\infty$, pero $f(x)+g(x)=0 \\to 0$!',
            votes: 19,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a1) $\\infty$; a2) $\\infty$; a3) no si $k=0$ ($0\\cdot\\infty$); a4) $0$; a5) $\\infty$; a6) $0$; b1) solo si $\\sg(\\lim f)=\\sg(\\lim g)$; b2) solo si $\\sg(\\lim f)\\ne\\sg(\\lim g)$; b3) $\\infty$; b4) indeterminación $\\infty/\\infty$.',
      katex:
        'a1)\\,\\infty \\; ; \\; a2)\\,\\infty \\; ; \\; a3)\\,\\text{no si } k=0 \\; ; \\; a4)\\,0 \\; ; \\; a5)\\,\\infty \\; ; \\; a6)\\,0 \\; ; \\; b3)\\,\\infty \\; ; \\; b4)\\,\\text{indet. } \\infty/\\infty',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 23: LÍMITES EN EL INFINITO Y DEFINICIÓN FORMAL M-EPSILON
  // =========================================================================
  {
    id: 'am1-tp2-23',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 23,
    title: 'Problema 23: Límites al Infinito de Hipérbola y Definición Formal M–ε',
    shortTitle: 'Límites en ±∞ y definición formal',
    shortSummary:
      'Graficar f(x) = 5/x + 2, calcular sus límites en +∞, −∞ e ∞, expresarlos formalmente y demostrarlos con M(ε); repetir a) y b) para la función por tramos s(x).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 23 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Límites al Infinito', 'Definición M-Épsilon', 'Función por Tramos'],
    statement: `Dada $f: \\R - \\{0\\} \\to \\R / f(x) = \\frac{5}{x} + 2$:

a) Graficar $f$ en su dominio.

b) Determinar: b1) $\\lim_{x \\to +\\infty} f(x) =$   b2) $\\lim_{x \\to -\\infty} f(x) =$   b3) $\\lim_{x \\to \\infty} f(x) =$

c) Expresar formalmente los límites anteriores.

d) Demostrar utilizando la definición.

Ídem a) y b) para $s(x) = \\begin{cases} \\frac{5}{x - 3} & \\text{si } x > 3 \\\\ \\frac{1}{x - 5} + 2 & \\text{si } x \\le 3 \\end{cases}$`,
    initialData: [
      {
        label: 'Función racional f(x)',
        symbol: 'f(x)',
        value: '\\frac{5}{x} + 2',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Hipérbola equilátera desplazada $2$ unidades hacia arriba, con dominio $\\R - \\{0\\}$ y límite $L = 2$ tanto en $+\\infty$ como en $-\\infty$.',
        mentionInStatement: 'f(x) = \\frac{5}{x} + 2',
      },
      {
        label: 'Función por tramos s(x)',
        symbol: 's(x)',
        value: '\\text{ramas en } x > 3 \\text{ y } x \\le 3',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Posee distinta ley en $+\\infty$ ($5/(x-3) \\to 0$) y en $-\\infty$ ($1/(x-5) + 2 \\to 2$), lo que impide la existencia de $\\lim_{x\\to\\infty} s(x)$.',
        mentionInStatement: 's(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comparación de f(x) = 5/x + 2 y s(x) en el Infinito',
      subtitle: 'f(x) converge a y = 2 en ambos infinitos; s(x) tiende a 0 en +∞ y a 2 en −∞',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-12, 15],
      yRange: [-6, 10],
      probeInitial: 6,
      curves: [
        {
          id: 'f-curva',
          label: 'f(x) = 5/x + 2',
          expr: '5/x + 2',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 's-der',
          label: 's(x) rama x > 3: 5/(x-3)',
          expr: 'x > 3 ? 5/(x - 3) : NaN',
          color: '#34d399',
          dashed: true,
          domain: [3.05, 15],
          lineWidth: 2.2,
        },
        {
          id: 's-izq',
          label: 's(x) rama x ≤ 3: 1/(x-5) + 2',
          expr: 'x <= 3 ? 1/(x - 5) + 2 : NaN',
          color: '#fbbf24',
          dashed: true,
          domain: [-12, 3],
          lineWidth: 2.2,
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 2, label: 'y = 2', color: '#38bdf8' },
        { type: 'vertical', value: 0, label: 'x = 0 (AV f)', color: '#f472b6' },
        { type: 'vertical', value: 3, label: 'x = 3 (AV der s)', color: '#34d399' },
      ],
      points: [
        { x: -2.5, y: 0, label: 'Raíz f: (-2,5; 0)', style: 'closed', color: '#38bdf8' },
        { x: 3, y: 1.5, label: 's(3) = 3/2', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Comportamiento asintótico horizontal de funciones racionales cuando $x \\to +\\infty$, $x \\to -\\infty$ y $x \\to \\infty$, junto con la demostración formal $\\varepsilon$-$M$ y el contraste con una función por tramos.',
      referenceSystem:
        'Plano cartesiano real; para el límite en $+\\infty$ exigimos $x > M$, para $-\\infty$ exigimos $x < -M$, y para $\\infty$ sin signo exigimos $|x| > M$ (coincidencia de ambos infinitos).',
      roadmap:
        'Trazar las ramas de $f(x)$ $\\to$ calcular los tres límites de $f$ $\\to$ redactar sus definiciones formales $\\to$ acotar $|f(x)-2| < \\varepsilon$ eligiendo $M = 5/\\varepsilon$ $\\to$ repetir a) y b) para $s(x)$.',
    },
    glossary: [
      {
        symbol: 'M(\\varepsilon)',
        name: 'Umbral de definición formal al infinito',
        description: 'Cota positiva tal que |x| > M garantiza |f(x) − L| < ε.',
        value: 'M = \\frac{5}{\\varepsilon}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\lim_{x\\to\\infty} s(x)',
        name: 'Límite global al infinito de s(x)',
        description: 'No existe porque las dos ramas tienden a valores distintos (0 y 2).',
        value: '\\text{No existe}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Gráfica de f(x) = 5/x + 2 en su Dominio',
        questionPrompt: 'Describir y graficar f(x) = 5/x + 2 en R − {0}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Elementos de la Hipérbola Equilátera',
            explanation:
              'La gráfica de $f(x) = \\frac{5}{x} + 2$ se obtiene trasladando $2$ unidades hacia arriba la hipérbola $y = \\frac{5}{x}$. Sus dos ramas viven en los cuadrantes respecto del centro $(0; 2)$: para $x > 0$, $f(x) > 2$ decrece desde $+\\infty$ acercándose a $y = 2$; para $x < 0$, $f(x) < 2$ decrece desde $y = 2$ hacia $-\\infty$, cortando al eje $x$ en $\\frac{5}{x} + 2 = 0 \\iff x = -\\frac{5}{2}$:',
            formulaKatex: '\\Dom(f) = \\R - \\{0\\} \\; ; \\quad \\text{Cero: } x = -\\frac{5}{2} \\; ; \\quad \\text{Ordenada al origen: } \\nexists',
            resultKatex: '\\text{Asíntotas de } f: \\; x = 0 \\text{ (vertical) e } y = 2 \\text{ (horizontal)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Límites de f(x) en +∞, −∞ e ∞',
        questionPrompt: 'Determinar b1) lim_{x→+∞} f(x), b2) lim_{x→−∞} f(x) y b3) lim_{x→∞} f(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en b1), b2) y b3)',
            explanation:
              'Como $\\frac{5}{x} \\to 0$ tanto cuando $x \\to +\\infty$ como cuando $x \\to -\\infty$, ambos límites laterales en el infinito coinciden en $2$, y en consecuencia existe también $\\lim_{x \\to \\infty} f(x) = 2$:',
            formulaKatex:
              '\\begin{aligned} b1) \\; \\lim_{x \\to +\\infty} \\left(\\frac{5}{x} + 2\\right) &= 0 + 2 = 2 \\\\ b2) \\; \\lim_{x \\to -\\infty} \\left(\\frac{5}{x} + 2\\right) &= 0 + 2 = 2 \\\\ b3) \\; \\lim_{x \\to \\infty} \\left(\\frac{5}{x} + 2\\right) &= 2 \\end{aligned}',
            resultKatex: 'b1) \\; 2 \\quad ; \\quad b2) \\; 2 \\quad ; \\quad b3) \\; 2',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Expresión Formal de los Límites al Infinito',
        questionPrompt: 'Escribir las definiciones formales correspondientes a b1), b2) y b3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Definiciones Formales (ε – M)',
            explanation:
              'Cada tendencia al infinito se formaliza con un umbral $M > 0$ dependiente de $\\varepsilon > 0$:',
            formulaKatex:
              '\\begin{aligned} b1) \\; \\lim_{x \\to +\\infty} f(x) = 2 &\\iff \\forall \\varepsilon > 0, \\; \\exists M > 0 \\; / \\; \\forall x \\in \\Dom(f): \\; x > M \\implies |f(x) - 2| < \\varepsilon \\\\ b2) \\; \\lim_{x \\to -\\infty} f(x) = 2 &\\iff \\forall \\varepsilon > 0, \\; \\exists M > 0 \\; / \\; \\forall x \\in \\Dom(f): \\; x < -M \\implies |f(x) - 2| < \\varepsilon \\\\ b3) \\; \\lim_{x \\to \\infty} f(x) = 2 &\\iff \\forall \\varepsilon > 0, \\; \\exists M > 0 \\; / \\; \\forall x \\in \\Dom(f): \\; |x| > M \\implies |f(x) - 2| < \\varepsilon \\end{aligned}',
            resultKatex: '\\text{Definiciones } (+\\infty), \\; (-\\infty) \\text{ y } (\\infty) \\text{ planteadas}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Demostración por Definición de f(x)',
        questionPrompt: 'Demostrar formalmente los límites anteriores usando la definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo Auxiliar y Elección de M(ε)',
            explanation:
              'Partimos de la desigualdad objetivo $|f(x) - 2| < \\varepsilon$ para hallar $M > 0$:',
            formulaKatex: '|f(x) - 2| = \\left|\\left(\\frac{5}{x} + 2\\right) - 2\\right| = \\frac{5}{|x|} < \\varepsilon \\iff |x| > \\frac{5}{\\varepsilon}',
            substitutionKatex:
              '\\text{Dado } \\varepsilon > 0, \\text{ elegimos } M = \\frac{5}{\\varepsilon} > 0.',
            resultKatex: 'M(\\varepsilon) = \\frac{5}{\\varepsilon}',
          },
          {
            stepNumber: 2,
            title: 'Verificación de b1), b2) y b3)',
            explanation:
              'Comprobamos la implicación directa en los tres casos con $M = \\frac{5}{\\varepsilon}$:',
            formulaKatex:
              '\\begin{aligned} \\text{Para } b3): \\; |x| > M = \\frac{5}{\\varepsilon} &\\implies \\frac{5}{|x|} < \\varepsilon \\implies |f(x) - 2| < \\varepsilon \\\\ \\text{Para } b1): \\; x > M > 0 \\implies |x| = x > \\frac{5}{\\varepsilon} &\\implies |f(x) - 2| < \\varepsilon \\\\ \\text{Para } b2): \\; x < -M < 0 \\implies |x| = -x > \\frac{5}{\\varepsilon} &\\implies |f(x) - 2| < \\varepsilon \\end{aligned}',
            resultKatex: '\\text{Quedan demostrados } b1), \\; b2) \\text{ y } b3)',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Ídem a) y b) para la Función por Tramos s(x)',
        questionPrompt: 'Analizar dominio, gráfica y límites en +∞, −∞ e ∞ para s(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Dominio y Gráfica de s(x)',
            explanation:
              'Para $x > 3$, la expresión $\\frac{5}{x - 3}$ no anula su denominador ($x - 3 > 0$). Para $x \\le 3$, la expresión $\\frac{1}{x - 5} + 2$ tampoco anula su denominador ($x - 5 \\le -2 < 0$). Por lo tanto $\\Dom(s) = \\R$: en $(-\\infty; 3]$ sigue una rama de hipérbola que parte cerca de $y = 2$ y termina en el punto lleno $(3; 3/2)$; en $(3; +\\infty)$ cae desde $+\\infty$ en $x = 3^+$ hacia $y = 0$:',
            formulaKatex: '\\Dom(s) = \\R \\quad ; \\quad s(3) = \\frac{1}{3 - 5} + 2 = \\frac{3}{2}',
            resultKatex: '\\text{Rama izquierda acotada hasta } (3; 3/2); \\text{ rama derecha con A.V. } x = 3^+',
          },
          {
            stepNumber: 2,
            title: 'Límites en +∞, −∞ e ∞ de s(x)',
            explanation:
              'Evaluamos cada extremo usando la rama correspondiente: para $x \\to +\\infty$ rige la rama $x > 3$, y para $x \\to -\\infty$ rige la rama $x \\le 3$:',
            formulaKatex:
              '\\begin{aligned} b1) \\; \\lim_{x \\to +\\infty} s(x) &= \\lim_{x \\to +\\infty} \\frac{5}{x - 3} = 0 \\\\ b2) \\; \\lim_{x \\to -\\infty} s(x) &= \\lim_{x \\to -\\infty} \\left(\\frac{1}{x - 5} + 2\\right) = 0 + 2 = 2 \\\\ b3) \\; \\lim_{x \\to \\infty} s(x) &: \\text{ no existe, pues } 0 \\ne 2 \\end{aligned}',
            resultKatex: 'b1) \\; 0 \\quad ; \\quad b2) \\; 2 \\quad ; \\quad b3) \\; \\text{No existe}',
            keyTakeaway:
              'El límite sin signo lim_{x→∞} f(x) solo existe cuando lim_{x→+∞} f(x) y lim_{x→−∞} f(x) existen y son iguales.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición Formal de Límite en el Infinito',
      formula: '\\lim_{x \\to \\infty} f(x) = L \\iff \\forall \\varepsilon > 0, \\; \\exists M > 0 : |x| > M \\implies |f(x) - L| < \\varepsilon',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Confundir lim_{x→∞} con lim_{x→+∞}',
        explanation:
          'En la cátedra UTN FRBA, $\\lim_{x \\to \\infty}$ (sin signo) exige que ambos extremos ($+\\infty$ y $-\\infty$) coincidan; si difieren como en $s(x)$, el límite en $\\infty$ no existe.',
        mistakeType: 'Convención de Notación UTN',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En funciones por tramos como $s(x)$, verifiquen siempre qué rama queda descartada fuera de su intervalo: la singularidad $x = 5$ de $\\frac{1}{x-5}+2$ no afecta al dominio de $s(x)$ porque esa fórmula solo se aplica para $x \\le 3$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-23',
        author: 'Julieta N. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué $s(x)$ no tiene discontinuidad en $x = 5$?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque la fórmula $\\frac{1}{x-5} + 2$ rige únicamente para $x \\le 3$. En $x = 5 > 3$ la función vale $\\frac{5}{5-3} = \\frac{5}{2}$, perfectamente definida.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Para $f$: b1) $2$, b2) $2$, b3) $2$ (con $M = 5/\\varepsilon$). Para $s$: b1) $0$, b2) $2$, b3) no existe.',
      katex: 'f: \\; b1)\\,2, \\; b2)\\,2, \\; b3)\\,2 \\quad ; \\quad s: \\; b1)\\,0, \\; b2)\\,2, \\; b3)\\,\\nexists',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 24: LÍMITES AL INFINITO DE FUNCIONES EXPONENCIALES
  // =========================================================================
  {
    id: 'am1-tp2-24',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 24,
    title: 'Problema 24: Límites al Infinito de Funciones Exponenciales r^x',
    shortTitle: 'Límites exponenciales en ±∞',
    shortSummary:
      'Calcular los límites en +∞, −∞ e ∞ de (1/2)^x y 3^x, y generalizar el comportamiento de r^x para r > 1 y 0 < r < 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 24 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Función Exponencial', 'Límites al Infinito', 'Asíntotas Horizontales'],
    statement: `a) Calcular los siguientes límites:
a1) $\\lim_{x \\to +\\infty} \\left(\\frac{1}{2}\\right)^x$   a2) $\\lim_{x \\to -\\infty} \\left(\\frac{1}{2}\\right)^x$   a3) $\\lim_{x \\to \\infty} \\left(\\frac{1}{2}\\right)^x$
a4) $\\lim_{x \\to +\\infty} 3^x$   a5) $\\lim_{x \\to -\\infty} 3^x$   a6) $\\lim_{x \\to \\infty} 3^x$

b) Completar:
Si $r > 1$, entonces $\\begin{cases} \\lim_{x \\to +\\infty} r^x = \\dots \\\\ \\lim_{x \\to -\\infty} r^x = \\dots \\end{cases}$
Si $0 < r < 1$, entonces $\\begin{cases} \\lim_{x \\to +\\infty} r^x = \\dots \\\\ \\lim_{x \\to -\\infty} r^x = \\dots \\end{cases}$`,
    initialData: [
      {
        label: 'Base menor que 1',
        symbol: 'r_1',
        value: '\\frac{1}{2} \\in (0; 1)',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Una base positiva menor que $1$ genera una exponencial estrictamente decreciente: $(1/2)^x = 2^{-x}$.',
        mentionInStatement: '\\left(\\frac{1}{2}\\right)^x',
      },
      {
        label: 'Base mayor que 1',
        symbol: 'r_2',
        value: '3 > 1',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Una base mayor que $1$ genera una exponencial estrictamente creciente en todo $\\R$.',
        mentionInStatement: '3^x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Comportamiento en ±∞ de (1/2)^x y 3^x',
      subtitle: 'Ambas pasan por (0; 1) con comportamientos opuestos en +∞ y −∞',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3.5, 3.5],
      yRange: [-0.5, 10],
      probeInitial: 1,
      curves: [
        {
          id: 'base-un-medio',
          label: 'f(x) = (1/2)^x',
          expr: 'pow(0.5, x)',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'base-tres',
          label: 'g(x) = 3^x',
          expr: 'pow(3, x)',
          color: '#34d399',
          lineWidth: 2.5,
        },
      ],
      asymptotes: [{ type: 'horizontal', value: 0, label: 'y = 0 (unilateral)', color: '#fbbf24' }],
      points: [{ x: 0, y: 1, label: '(0; 1)', style: 'closed', color: '#fbbf24' }],
    },
    strategy: {
      phenomenon:
        'Comportamiento asintótico unilateral de la función exponencial $r^x$: tiende a $0$ hacia un extremo y diverge a $+\\infty$ hacia el extremo opuesto, por lo cual el límite global en $\\infty$ no existe.',
      referenceSystem:
        'Eje real $\\R$ con $r > 0, r \\ne 1$; escribimos $x \\to -\\infty$ como $u = -x \\to +\\infty$ para transformar potencias negativas en recíprocos de exponenciales crecientes.',
      roadmap:
        'Evaluar a1..a3 para $r = 1/2$ $\\to$ evaluar a4..a6 para $r = 3$ $\\to$ sintetizar la regla general en b).',
    },
    glossary: [
      {
        symbol: 'r > 1',
        name: 'Exponencial creciente',
        description: 'Crece a +∞ cuando x → +∞ y tiende a 0 cuando x → −∞.',
        value: '0 \\text{ (izq.)}, \\; +\\infty \\text{ (der.)}',
        colorKey: 'velocity',
        status: 'Constante física',
      },
      {
        symbol: '0 < r < 1',
        name: 'Exponencial decreciente',
        description: 'Tiende a 0 cuando x → +∞ y crece a +∞ cuando x → −∞.',
        value: '+\\infty \\text{ (izq.)}, \\; 0 \\text{ (der.)}',
        colorKey: 'distance',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Límites de (1/2)^x y 3^x en +∞, −∞ e ∞',
        questionPrompt: 'Calcular a1..a6 para las bases 1/2 y 3.',
        steps: [
          {
            stepNumber: 1,
            title: 'Caso Base r = 1/2 (a1, a2, a3)',
            explanation:
              'Como $\\left(\\frac{1}{2}\\right)^x = \\frac{1}{2^x}$, al crecer $x \\to +\\infty$ el denominador $2^x \\to +\\infty$ y el cociente tiende a $0$. Cuando $x \\to -\\infty$, haciendo $u = -x \\to +\\infty$ resulta $2^u \\to +\\infty$. Como $0 \\ne +\\infty$, el límite en $\\infty$ no existe:',
            formulaKatex:
              'a1) \\; \\lim_{x \\to +\\infty} \\left(\\frac{1}{2}\\right)^x = 0 \\quad ; \\quad a2) \\; \\lim_{x \\to -\\infty} \\left(\\frac{1}{2}\\right)^x = +\\infty',
            resultKatex: 'a1) \\; 0 \\quad ; \\quad a2) \\; +\\infty \\quad ; \\quad a3) \\; \\text{No existe}',
          },
          {
            stepNumber: 2,
            title: 'Caso Base r = 3 (a4, a5, a6)',
            explanation:
              'Cuando $x \\to +\\infty$, $3^x$ crece sin cota hacia $+\\infty$. Cuando $x \\to -\\infty$ ($u = -x \\to +\\infty$), $3^x = \\frac{1}{3^u} \\to 0$. Nuevamente los dos infinitos no coinciden:',
            formulaKatex:
              'a4) \\; \\lim_{x \\to +\\infty} 3^x = +\\infty \\quad ; \\quad a5) \\; \\lim_{x \\to -\\infty} 3^x = 0',
            resultKatex: 'a4) \\; +\\infty \\quad ; \\quad a5) \\; 0 \\quad ; \\quad a6) \\; \\text{No existe}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Regla General para r^x según la Base r',
        questionPrompt: 'Completar el comportamiento de r^x en +∞ y −∞ para r > 1 y 0 < r < 1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Síntesis para r > 1 y 0 < r < 1',
            explanation:
              'Generalizando a partir de las propiedades de monotonía de la exponencial real:',
            formulaKatex:
              '\\text{Si } r > 1: \\; \\begin{cases} \\lim_{x \\to +\\infty} r^x = +\\infty \\\\ \\lim_{x \\to -\\infty} r^x = 0 \\end{cases} \\qquad \\text{Si } 0 < r < 1: \\; \\begin{cases} \\lim_{x \\to +\\infty} r^x = 0 \\\\ \\lim_{x \\to -\\infty} r^x = +\\infty \\end{cases}',
            resultKatex: 'r > 1 \\; (+\\infty,\\, 0) \\quad ; \\quad 0 < r < 1 \\; (0,\\, +\\infty)',
            keyTakeaway:
              'Esta regla resulta indispensable en indeterminaciones 1^∞, en límites laterales de e^{1/x} y en la convergencia de series geométricas.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límites Fundamentales de la Función Exponencial',
      formula: 'r > 1 \\implies r^{+\\infty} = +\\infty, \\; r^{-\\infty} = 0 \\quad ; \\quad 0 < r < 1 \\implies r^{+\\infty} = 0, \\; r^{-\\infty} = +\\infty',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Creer que r^{-∞} da negativo',
        explanation:
          'Para toda base positiva $r > 0$, la función exponencial $r^x > 0$ es siempre estrictamente positiva; en el extremo donde decrece se acerca a $0^+$, nunca a valores negativos ni a $-\\infty$.',
        mistakeType: 'Error de Signo Exponencial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para no equivocarse con $0 < r < 1$ en $x \\to -\\infty$, reescriban $(1/2)^x = 2^{-x}$: si $x \\to -\\infty$, entonces $-x \\to +\\infty$ y se lee directo $2^{+\\infty} = +\\infty$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-24',
        author: 'Martina V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Qué pasa si la base fuera $r = 1$?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Si $r = 1$, $1^x = 1$ es la función constante y su límite vale $1$ tanto en $+\\infty$ como en $-\\infty$ (siempre que la base sea exactamente $1$ y no una función que tiende a $1$).',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $(1/2)^x$: $0, +\\infty, \\nexists$; $3^x$: $+\\infty, 0, \\nexists$. b) $r>1 \\implies (+\\infty, 0)$; $0<r<1 \\implies (0, +\\infty)$.',
      katex:
        'a1)\\,0, \\; a2)\\,+\\infty, \\; a3)\\,\\nexists \\; ; \\; a4)\\,+\\infty, \\; a5)\\,0, \\; a6)\\,\\nexists',
    },
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 25: LÍMITES EN ∞, +∞ Y −∞ DE FUNCIONES ELEMENTALES
  // =========================================================================
  {
    id: 'am1-tp2-25',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 25,
    title: 'Problema 25: Límites en ∞, +∞ y −∞ de Polinomios, Exponencial, arctg y Logaritmo',
    shortTitle: 'Límites en ∞, +∞ y −∞',
    shortSummary:
      'Analizar la existencia y valor de los límites en ∞, +∞ y −∞ para seis funciones elementales, atendiendo al dominio en 1/ln(3 − x).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 25 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Límites al Infinito', 'Polinomios', 'Arcotangente', 'Dominio'],
    statement: `Para las siguientes funciones calcular, si existen: $\\lim_{x \\to \\infty} f(x)$, $\\lim_{x \\to +\\infty} f(x)$ y $\\lim_{x \\to -\\infty} f(x)$:

a) $f(x) = x^3 - 2x$   b) $f(x) = -x^3 - 2x$   c) $f(x) = x^4 - 2x^2$

d) $f(x) = 2 - e^{-x}$   e) $f(x) = \\arctg(x)$   f) $f(x) = \\frac{1}{\\ln(3 - x)}$`,
    initialData: [
      {
        label: 'Término dominante polinómico',
        symbol: 'a_n x^n',
        value: 'x^3, \\; -x^3, \\; x^4',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Al sacar factor común la mayor potencia de $x$, el signo y la paridad del término principal gobiernan el comportamiento en $+\\infty$ y $-\\infty$.',
        mentionInStatement: 'x^3 - 2x',
      },
      {
        label: 'Restricción de dominio en f)',
        symbol: 'D_f',
        value: '(-\\infty; 3) - \\{2\\}',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Como $\\ln(3 - x)$ exige $3 - x > 0 \\iff x < 3$ (y $x \\ne 2$ por el denominador), no existen puntos del dominio hacia $+\\infty$.',
        mentionInStatement: '\\frac{1}{\\ln(3 - x)}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Funciones Acotadas y Asintóticas en ±∞ (Incisos d, e, f)',
      subtitle: 'Comparación entre 2 − e^(−x), arctg(x) y 1/ln(3 − x)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-6, 6],
      yRange: [-4, 4],
      probeInitial: 2,
      curves: [
        {
          id: 'inciso-d',
          label: 'd) 2 - e^(-x)',
          expr: '2 - exp(-x)',
          color: '#38bdf8',
          lineWidth: 2.3,
        },
        {
          id: 'inciso-e',
          label: 'e) arctg(x)',
          expr: 'atan(x)',
          color: '#34d399',
          lineWidth: 2.3,
        },
        {
          id: 'inciso-f',
          label: 'f) 1/ln(3 - x) (x < 3, x ≠ 2)',
          expr: 'x < 3 && abs(x - 2) > 0.02 ? 1/ln(3 - x) : NaN',
          color: '#c084fc',
          domain: [-6, 2.98],
          lineWidth: 2.2,
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 2, label: 'y = 2 (d)', color: '#38bdf8' },
        { type: 'horizontal', value: Math.PI / 2, label: 'y = π/2 (e)', color: '#34d399' },
        { type: 'horizontal', value: -Math.PI / 2, label: 'y = -π/2 (e)', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Análisis completo del comportamiento en $\\pm\\infty$ y $\\infty$ para polinomios (extracción de potencia dominante), exponencial, $\\arctg(x)$ y logaritmo con dominio acotado superiormente.',
      referenceSystem:
        'Recta real extendida: verificar siempre primero si $+\\infty$ y $-\\infty$ son puntos de acumulación del dominio de la función.',
      roadmap:
        'Factorizar potencia principal en a), b), c) $\\to$ aplicar límites exponenciales en d) $\\to$ usar cotas asintóticas de $\\arctg$ en e) $\\to$ hallar $D_f$ en f) antes de tomar límite.',
    },
    glossary: [
      {
        symbol: '\\lim_{x\\to\\pm\\infty} \\arctg x',
        name: 'Asíntotas de la arcotangente',
        description: 'Valores extremos de la inversa de tg(x) en (-π/2; π/2).',
        value: '\\pm \\frac{\\pi}{2}',
        colorKey: 'velocity',
        status: 'Constante física',
      },
      {
        symbol: '\\Dom(f_f)',
        name: 'Dominio de 1 / ln(3 − x)',
        description: 'Acotado superiormente en x = 3, impide el paso al límite cuando x → +∞.',
        value: '(-\\infty; 3) - \\{2\\}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Polinomio f(x) = x³ − 2x',
        questionPrompt: 'Calcular lim_{x→∞}, lim_{x→+∞} y lim_{x→−∞} de x³ − 2x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización de x³',
            explanation:
              'Sacando $x^3$ factor común queda $f(x) = x^3\\left(1 - \\frac{2}{x^2}\\right)$. Como $1 - \\frac{2}{x^2} \\to 1$ cuando $x \\to \\pm\\infty$, el signo lo define $x^3$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} x^3\\left(1 - \\frac{2}{x^2}\\right) = +\\infty \\quad ; \\quad \\lim_{x \\to -\\infty} x^3\\left(1 - \\frac{2}{x^2}\\right) = -\\infty',
            resultKatex: '\\lim_{x\\to\\infty} f(x) = \\infty \\; ; \\quad \\lim_{x\\to+\\infty} f(x) = +\\infty \\; ; \\quad \\lim_{x\\to-\\infty} f(x) = -\\infty',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Polinomio f(x) = −x³ − 2x',
        questionPrompt: 'Calcular lim_{x→∞}, lim_{x→+∞} y lim_{x→−∞} de −x³ − 2x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización de −x³',
            explanation:
              'Escribimos $f(x) = -x^3\\left(1 + \\frac{2}{x^2}\\right)$. El signo negativo delante de $x^3$ invierte las tendencias en $+\\infty$ y $-\\infty$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\left[-x^3\\left(1 + \\frac{2}{x^2}\\right)\\right] = -\\infty \\quad ; \\quad \\lim_{x \\to -\\infty} \\left[-x^3\\left(1 + \\frac{2}{x^2}\\right)\\right] = +\\infty',
            resultKatex: '\\lim_{x\\to\\infty} f(x) = \\infty \\; ; \\quad \\lim_{x\\to+\\infty} f(x) = -\\infty \\; ; \\quad \\lim_{x\\to-\\infty} f(x) = +\\infty',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Polinomio Par f(x) = x⁴ − 2x²',
        questionPrompt: 'Calcular lim_{x→∞}, lim_{x→+∞} y lim_{x→−∞} de x⁴ − 2x².',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización de x⁴',
            explanation:
              'Sacamos factor común $x^4$: $f(x) = x^4\\left(1 - \\frac{2}{x^2}\\right)$. Como la potencia $x^4$ es par y positiva para todo $x \\ne 0$, ambos extremos tienden a $+\\infty$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} x^4\\left(1 - \\frac{2}{x^2}\\right) = +\\infty \\quad ; \\quad \\lim_{x \\to -\\infty} x^4\\left(1 - \\frac{2}{x^2}\\right) = +\\infty',
            resultKatex: '\\lim_{x\\to\\infty} f(x) = +\\infty \\; ; \\quad \\lim_{x\\to+\\infty} f(x) = +\\infty \\; ; \\quad \\lim_{x\\to-\\infty} f(x) = +\\infty',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Función Exponencial Desplazada f(x) = 2 − e^{−x}',
        questionPrompt: 'Calcular lim_{x→∞}, lim_{x→+∞} y lim_{x→−∞} de 2 − e^{−x}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis por Ramas +∞ y −∞',
            explanation:
              'Cuando $x \\to +\\infty$, $-x \\to -\\infty$ y $e^{-x} \\to 0$, luego $2 - e^{-x} \\to 2$. Cuando $x \\to -\\infty$, $-x \\to +\\infty$ y $e^{-x} \\to +\\infty$, luego $2 - e^{-x} \\to -\\infty$. Al ser distintos ($2 \\ne -\\infty$), el límite en $\\infty$ no existe:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} (2 - e^{-x}) = 2 - 0 = 2 \\quad ; \\quad \\lim_{x \\to -\\infty} (2 - e^{-x}) = 2 - (+\\infty) = -\\infty',
            resultKatex: '\\lim_{x\\to\\infty} f(x) \\text{ no existe} \\; ; \\quad \\lim_{x\\to+\\infty} f(x) = 2 \\; ; \\quad \\lim_{x\\to-\\infty} f(x) = -\\infty',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Función Arcotangente f(x) = arctg(x)',
        questionPrompt: 'Calcular lim_{x→∞}, lim_{x→+∞} y lim_{x→−∞} de arctg(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites Asintóticos de arctg(x)',
            explanation:
              'La función $\\tg(y)$ en $(-\\frac{\\pi}{2}; \\frac{\\pi}{2})$ crece a $+\\infty$ cuando $y \\to \\frac{\\pi}{2}^-$ y a $-\\infty$ cuando $y \\to -\\frac{\\pi}{2}^+$. Invirtiendo la biyección, $\\arctg(x)$ tiende a $\\frac{\\pi}{2}$ en $+\\infty$ y a $-\\frac{\\pi}{2}$ en $-\\infty$. Como $\\frac{\\pi}{2} \\ne -\\frac{\\pi}{2}$, no existe en $\\infty$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\arctg(x) = \\frac{\\pi}{2} \\quad ; \\quad \\lim_{x \\to -\\infty} \\arctg(x) = -\\frac{\\pi}{2}',
            resultKatex: '\\lim_{x\\to\\infty} f(x) \\text{ no existe} \\; ; \\quad \\lim_{x\\to+\\infty} f(x) = \\frac{\\pi}{2} \\; ; \\quad \\lim_{x\\to-\\infty} f(x) = -\\frac{\\pi}{2}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Función Logarítmica f(x) = 1 / ln(3 − x)',
        questionPrompt: 'Analizar dominio y límites en ∞, +∞ y −∞ de 1 / ln(3 − x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Restricción de Dominio y Límite en −∞',
            explanation:
              'Hallamos primero el dominio: el argumento del logaritmo exige $3 - x > 0 \\iff x < 3$, y el denominador exige $\\ln(3 - x) \\ne 0 \\iff 3 - x \\ne 1 \\iff x \\ne 2$. Así $D_f = (-\\infty; 3) - \\{2\\}$. Como $f$ no está definida para $x \\ge 3$, es imposible tomar $x \\to +\\infty$ ni $x \\to \\infty$; únicamente puede analizarse $x \\to -\\infty$, donde $3 - x \\to +\\infty \\implies \\ln(3 - x) \\to +\\infty$:',
            formulaKatex: 'D_f = (-\\infty; 3) - \\{2\\} \\implies \\text{solo } x \\to -\\infty: \\; \\lim_{x \\to -\\infty} \\frac{1}{\\ln(3 - x)} = 0',
            resultKatex: '\\text{Solo } \\lim_{x\\to-\\infty} f(x) = 0 \\; (\\nexists \\lim_{x\\to+\\infty} \\text{ ni } \\lim_{x\\to\\infty})',
            keyTakeaway:
              'Siempre calculen el dominio antes de evaluar límites al infinito: si el dominio está acotado en una dirección, el límite en esa dirección no tiene sentido.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límites Polinómicos y de Funciones Elementales en ±∞',
      formula: '\\lim_{x\\to\\pm\\infty} (a_n x^n + \\dots + a_0) = \\lim_{x\\to\\pm\\infty} a_n x^n \\quad ; \\quad \\lim_{x\\to\\pm\\infty} \\arctg(x) = \\pm\\frac{\\pi}{2}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 26',
    },
    examTraps: [
      {
        title: 'Inventar valores para lim_{x→+∞} 1/ln(3 − x)',
        explanation:
          'Si $x > 3$, $\\ln(3 - x)$ no es un número real; por lo tanto $+\\infty$ no es punto de acumulación de $D_f$ y no existe $\\lim_{x\\to+\\infty} f(x)$.',
        mistakeType: 'Error de Dominio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En polinomios de grado impar (incisos a y b), la guía acepta $\\lim_{x\\to\\infty} = \\infty$ (infinito sin signo), mientras que en $2 - e^{-x}$ o $\\arctg(x)$ donde un extremo es finito y el otro distinto, el límite en $\\infty$ directamente no existe.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-25',
        author: 'Tomás A. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué para $x^3 - 2x$ la guía dice que $\\lim_{x\\to\\infty}$ vale $\\infty$, pero para $2 - e^{-x}$ dice "no existe"?',
        votes: 18,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en $x^3 - 2x$, $|f(x)| \\to +\\infty$ tanto hacia $+\\infty$ como hacia $-\\infty$ (infinito sin signo), mientras que en $2 - e^{-x}$ hacia $+\\infty$ vale $2$ (finito) y hacia $-\\infty$ vale $-\\infty$: no tiende ni a un único número ni a $\\infty$ en ambos extremos.',
            votes: 23,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $\\infty, +\\infty, -\\infty$; b) $\\infty, -\\infty, +\\infty$; c) $+\\infty, +\\infty, +\\infty$; d) $\\nexists, 2, -\\infty$; e) $\\nexists, \\pi/2, -\\pi/2$; f) $D_f=(-\\infty;3)-\\{2\\}$, solo $\\lim_{x\\to-\\infty}=0$.',
      katex:
        'a)\\,\\infty,+\\infty,-\\infty \\; ; \\; b)\\,\\infty,-\\infty,+\\infty \\; ; \\; c)\\,+\\infty \\; ; \\; d)\\,\\nexists,2,-\\infty \\; ; \\; e)\\,\\nexists,\\tfrac{\\pi}{2},-\\tfrac{\\pi}{2} \\; ; \\; f)\\,\\lim_{x\\to-\\infty}=0',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 26: LÍMITES LATERALES EN EXPONENCIALES Y ARCTG(1/X)
  // =========================================================================
  {
    id: 'am1-tp2-26',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 26,
    title: 'Problema 26: Límites Laterales en Exponenciales e^{-1/x} y arctg(1/x)',
    shortTitle: 'Límites laterales e^(-1/x) y arctg(1/x)',
    shortSummary:
      'Analizar límites laterales e interpretación geométrica de e^(−1/x), 2/(1 + e^(−1/x)), e^(−1/|x−1|) y arctg(1/x).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 26 (Práctica 2)',
    difficulty: 'Típico de Parcial',
    tags: ['Límites Laterales', 'Exponenciales', 'Arcotangente', 'Salto Finito'],
    statement: `Calcular, si existen, los siguientes límites e interpretar geométricamente a partir de los resultados obtenidos:

a) $\\lim_{x \\to 0} e^{-\\frac{1}{x}}$   b) $\\lim_{x \\to 0} \\frac{2}{1 + e^{-\\frac{1}{x}}}$   c) $\\lim_{x \\to 1} e^{-\\frac{1}{|x - 1|}}$   d) $\\lim_{x \\to 0} \\arctg(1/x)$`,
    initialData: [
      {
        label: 'Comportamiento de 1/x cerca de 0',
        symbol: '\\frac{1}{x}',
        value: '0^+ \\to +\\infty \\; ; \\; 0^- \\to -\\infty',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'El cambio de signo de $1/x$ a izquierda y derecha de $0$ produce exponentes opuestos $-\\infty$ y $+\\infty$ en $e^{-1/x}$ y argumentos opuestos en $\\arctg(1/x)$.',
        mentionInStatement: 'e^{-\\frac{1}{x}}',
      },
      {
        label: 'Simetría por módulo en c)',
        symbol: '-\\frac{1}{|x - 1|}',
        value: '\\to -\\infty \\text{ en ambos lados}',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Al llevar módulo $|x - 1| > 0$, el cociente $-1/|x - 1|$ tiende a $-\\infty$ tanto por derecha como por izquierda de $1$.',
        mentionInStatement: 'e^{-\\frac{1}{|x - 1|}}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Salto Finito en x = 0 de f(x) = 2 / (1 + e^(−1/x))',
      subtitle: 'Límite lateral derecho = 2, límite lateral izquierdo = 0 (y arctg(1/x) en punteado)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2.5, 3],
      yRange: [-2.2, 2.6],
      probeInitial: 0.4,
      curves: [
        {
          id: 'sigmoide-salto',
          label: 'b) 2 / (1 + e^(-1/x))',
          expr: 'abs(x) > 0.01 ? 2 / (1 + exp(-1/x)) : NaN',
          color: '#38bdf8',
          lineWidth: 2.6,
        },
        {
          id: 'arctg-salto',
          label: 'd) arctg(1/x)',
          expr: 'abs(x) > 0.01 ? atan(1/x) : NaN',
          color: '#c084fc',
          dashed: true,
          lineWidth: 2,
        },
      ],
      limitConfig: {
        x0: 0,
        limitValue: null,
        leftLimit: 0,
        rightLimit: 2,
        epsilon: 0.3,
        deltaInitial: 0.4,
        showEpsilonDelta: false,
        expr: 'abs(x) > 0.01 ? 2 / (1 + exp(-1/x)) : NaN',
      },
      points: [
        { x: 0, y: 2, label: 'L⁺(b) = 2', style: 'open', color: '#38bdf8' },
        { x: 0, y: 0, label: 'L⁻(b) = 0', style: 'open', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Discontinuidades y comportamiento lateral alrededor de singularidades donde aparece $1/x$ o $1/|x-1|$ dentro de exponenciales o $\\arctg$.',
      referenceSystem:
        'Análisis separado por derecha ($x \\to x_0^+$) e izquierda ($x \\to x_0^-$) en un entorno reducido del punto de acumulación.',
      roadmap:
        'Determinar el signo y divergencia del argumento interno ($1/x$ o $-1/|x-1|$) $\\to$ aplicar límites de $e^u$ y $\\arctg(u)$ en $\\pm\\infty$ $\\to$ comparar laterales e interpretar el gráfico.',
    },
    glossary: [
      {
        symbol: 'L^+, L^-',
        name: 'Límites laterales',
        description: 'Existencia del límite global solo cuando L⁺ = L⁻ finitos e iguales.',
        value: 'L^+ = L^- \\iff \\exists L',
        colorKey: 'distance',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Límite de e^{−1/x} en x → 0',
        questionPrompt: 'Analizar lim_{x→0} e^{−1/x} e interpretar geométricamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites Laterales y Gráfica',
            explanation:
              'Cuando $x \\to 0^+$, $\\frac{1}{x} \\to +\\infty \\implies -\\frac{1}{x} \\to -\\infty$, luego $e^{-1/x} \\to 0$. Cuando $x \\to 0^-$, $\\frac{1}{x} \\to -\\infty \\implies -\\frac{1}{x} \\to +\\infty$, luego $e^{-1/x} \\to +\\infty$. Como los laterales son distintos ($0 \\ne +\\infty$), el límite no existe:',
            formulaKatex:
              '\\lim_{x \\to 0^+} e^{-\\frac{1}{x}} = 0 \\quad ; \\quad \\lim_{x \\to 0^-} e^{-\\frac{1}{x}} = +\\infty \\implies \\nexists \\lim_{x \\to 0} e^{-\\frac{1}{x}}',
            resultKatex: '\\text{No existe. Geométricamente: } x=0 \\text{ es A.V. por izquierda } (+\\infty) \\text{ y tiende a } (0;0) \\text{ por derecha}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Límite de 2 / (1 + e^{−1/x}) en x → 0',
        questionPrompt: 'Analizar lim_{x→0} 2 / (1 + e^{−1/x}) e interpretar geométricamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites Laterales y Salto Finito',
            explanation:
              'Aprovechando los resultados de a): por derecha ($x \\to 0^+$), $e^{-1/x} \\to 0 \\implies \\frac{2}{1 + 0} = 2$. Por izquierda ($x \\to 0^-$), $e^{-1/x} \\to +\\infty \\implies \\frac{2}{1 + (+\\infty)} = 0$. Al ser distintos, el límite no existe:',
            formulaKatex:
              '\\lim_{x \\to 0^+} \\frac{2}{1 + e^{-\\frac{1}{x}}} = \\frac{2}{1 + 0} = 2 \\quad ; \\quad \\lim_{x \\to 0^-} \\frac{2}{1 + e^{-\\frac{1}{x}}} = 0',
            resultKatex: '\\text{No existe. Geométricamente: salto finito en } x = 0 \\text{ de } y = 0 \\text{ (izq.) a } y = 2 \\text{ (der.)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Límite de e^{−1/|x−1|} en x → 1',
        questionPrompt: 'Analizar lim_{x→1} e^{−1/|x−1|} e interpretar geométricamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simetría Bilateral por Valor Absoluto',
            explanation:
              'Tanto para $x \\to 1^+$ como para $x \\to 1^-$, el módulo $|x - 1|$ es estrictamente positivo y tiende a $0^+$. Luego $\\frac{1}{|x - 1|} \\to +\\infty$ y $-\\frac{1}{|x - 1|} \\to -\\infty$ en ambos lados, por lo que ambos laterales valen $0$:',
            formulaKatex:
              '\\lim_{x \\to 1^+} e^{-\\frac{1}{|x-1|}} = \\lim_{x \\to 1^-} e^{-\\frac{1}{|x-1|}} = 0 \\implies \\lim_{x \\to 1} e^{-\\frac{1}{|x-1|}} = 0',
            resultKatex: 'L = 0 \\text{. Geométricamente: hueco abierto en el punto } (1; 0)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Límite de arctg(1/x) en x → 0',
        questionPrompt: 'Analizar lim_{x→0} arctg(1/x) e interpretar geométricamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites Laterales de arctg(1/x)',
            explanation:
              'Por derecha ($x \\to 0^+$), $\\frac{1}{x} \\to +\\infty \\implies \\arctg(1/x) \\to \\frac{\\pi}{2}$. Por izquierda ($x \\to 0^-$), $\\frac{1}{x} \\to -\\infty \\implies \\arctg(1/x) \\to -\\frac{\\pi}{2}$. Como $\\frac{\\pi}{2} \\ne -\\frac{\\pi}{2}$, el límite no existe:',
            formulaKatex:
              '\\lim_{x \\to 0^+} \\arctg\\left(\\frac{1}{x}\\right) = \\frac{\\pi}{2} \\quad ; \\quad \\lim_{x \\to 0^-} \\arctg\\left(\\frac{1}{x}\\right) = -\\frac{\\pi}{2}',
            resultKatex: '\\text{No existe. Geométricamente: salto finito en } x = 0 \\text{ de } -\\frac{\\pi}{2} \\text{ a } \\frac{\\pi}{2}',
            keyTakeaway:
              'Este ejercicio es un clásico absoluto de primer parcial (tanto en TP 2 como en clasificación de discontinuidades de TP 3).',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Unicidad y Límites Laterales',
      formula: '\\lim_{x \\to x_0} f(x) = L \\iff \\lim_{x \\to x_0^+} f(x) = \\lim_{x \\to x_0^-} f(x) = L',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Escribir e^{-1/0} = 0 sin separar laterales',
        explanation:
          'Solo cuando $x \\to 0^+$ el exponente $-1/x$ tiende a $-\\infty$ ($e^{-\\infty}=0$). Cuando $x \\to 0^-$, $-1/x$ es positivo y tiende a $+\\infty$, dando $+\\infty$ en a) y $0$ en b).',
        mistakeType: 'Omisión de Límites Laterales',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Siempre que aparezca $1/x$ o $1/(x - a)$ dentro de $e^u$, $\\arctg(u)$ o $\\operatorname{sgn}(u)$ sin valor absoluto, abran obligatoriamente en $x \\to a^+$ y $x \\to a^-$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-26',
        author: 'Diego F. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso c) la gráfica toca el punto $(1; 0)$?',
        votes: 15,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No, porque $x = 1$ anula el denominador $|x - 1|$ y no pertenece al dominio. La curva se aproxima a $(1; 0)$ por ambos lados dejando un punto hueco allí.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) no existe ($0 \\ne +\\infty$); b) no existe ($2 \\ne 0$); c) $0$; d) no existe ($\\pi/2 \\ne -\\pi/2$).',
      katex: 'a) \\; \\nexists \\quad ; \\quad b) \\; \\nexists \\quad ; \\quad c) \\; 0 \\quad ; \\quad d) \\; \\nexists',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 27: LÍMITES AL INFINITO DE FUNCIONES RACIONALES Y GRÁFICOS
  // =========================================================================
  {
    id: 'am1-tp2-27',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 27,
    title: 'Problema 27: Indeterminación ∞/∞ en Funciones Racionales y Selección de Gráfico',
    shortTitle: 'Racionales en ∞ y selección de gráfico',
    shortSummary:
      'Calcular cuatro límites racionales en ∞, generalizar el cociente de polinomios según grados p y q, e identificar el gráfico correcto de (−x³+8)/(x²+1).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 27 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Indeterminación ∞/∞', 'Funciones Racionales', 'Comparación de Grados'],
    statement: `a) Calcule los siguientes límites:
a1) $\\lim_{x \\to \\infty} \\frac{2x^2 + 3x - 2}{4x^3 - x + 3}$   a2) $\\lim_{x \\to \\infty} \\frac{5x^4 + 3x^3 - x + 4}{-x^3 - x + 10}$
a3) $\\lim_{x \\to \\infty} \\frac{-4x^2 + x - 1}{3x^2 - 2x + 7}$   a4) $\\lim_{x \\to \\infty} \\frac{|x - 1| + 3x^2}{|x^2 - 3|}$

b) Completar: si $a_p \\cdot b_q \\ne 0$; $\\lim_{x \\to \\infty} \\frac{a_0 + a_1 x + a_2 x^2 + \\dots + a_p x^p}{b_0 + b_1 x + b_2 x^2 + \\dots + b_q x^q} = \\begin{cases} \\dots & \\text{si } p < q \\\\ \\dots & \\text{si } p > q \\\\ \\dots & \\text{si } p = q \\end{cases}$

c) Analizando el comportamiento de la función $f(x) = \\frac{-x^3 + 8}{x^2 + 1}$ en el $\\pm\\infty$, indicar cuál de los siguientes gráficos corresponde a la misma.`,
    initialData: [
      {
        label: 'Grado del numerador y denominador',
        symbol: 'p, \\; q',
        value: '\\operatorname{gr}(P) = p \\; ; \\quad \\operatorname{gr}(Q) = q',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Al extraer $x^p$ en el numerador y $x^q$ en el denominador, la diferencia $p - q$ determina si el límite racional tiende a $0$, a $\\infty$ o al cociente $a_p / b_q$.',
        mentionInStatement: 'a_p x^p',
      },
      {
        label: 'Función del inciso c)',
        symbol: 'f(x)',
        value: '\\frac{-x^3 + 8}{x^2 + 1} = -x + \\frac{x + 8}{x^2 + 1}',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'La división polinómica muestra que para $|x|$ grande se comporta como $-x$ (asíntota oblicua $y = -x$), además $f(0) = 8$ y $f(2) = 0$.',
        mentionInStatement: 'f(x) = \\frac{-x^3 + 8}{x^2 + 1}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Inciso c): f(x) = (−x³ + 8)/(x² + 1) y su Recta Guía y = −x',
      subtitle: 'Primer gráfico (izquierda): f(0) = 8, raíz x = 2, f(+∞) → −∞, f(−∞) → +∞',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-8, 8],
      yRange: [-8, 9],
      probeInitial: 0,
      curves: [
        {
          id: 'f-inciso-c',
          label: 'f(x) = (-x³ + 8)/(x² + 1)',
          expr: '(-x*x*x + 8)/(x*x + 1)',
          color: '#38bdf8',
          lineWidth: 2.6,
        },
        {
          id: 'guia-menos-x',
          label: 'y = -x (comportamiento en ±∞)',
          expr: '-x',
          color: '#f472b6',
          dashed: true,
          lineWidth: 1.7,
        },
      ],
      asymptotes: [{ type: 'oblique', slope: -1, intercept: 0, label: 'y = -x', color: '#f472b6' }],
      points: [
        { x: 0, y: 8, label: '(0; 8)', style: 'closed', color: '#34d399' },
        { x: 2, y: 0, label: 'Raíz (2; 0)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Resolución de indeterminaciones $\\infty/\\infty$ en cocientes de polinomios extrayendo la mayor potencia de $x$ en numerador y denominador (o dividiendo por ella).',
      referenceSystem:
        'Comportamiento asintótico para $|x| \\to +\\infty$; cuando aparecen módulos ($|x-1|, |x^2-3|$), se acota o se factoriza $x^2 > 0$.',
      roadmap:
        'Resolver a1..a4 sacando potencias dominantes $\\to$ completar la regla general en b) $\\to$ dividir $(-x^3+8)/(x^2+1)$ y evaluar signos/intersecciones para elegir el primer gráfico en c).',
    },
    glossary: [
      {
        symbol: 'a_p / b_q',
        name: 'Cociente de coeficientes principales',
        description: 'Valor exacto del límite racional en ∞ cuando gr(P) = gr(Q).',
        value: '-\\frac{4}{3} \\text{ en a3)}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de Límites Racionales (a1 a a4)',
        questionPrompt: 'Resolver los cuatro límites racionales en ∞ (indeterminación ∞/∞).',
        steps: [
          {
            stepNumber: 1,
            title: 'Inciso a1) Grado 2 sobre Grado 3',
            explanation:
              'Sacamos factor común $x^2$ en el numerador y $x^3$ en el denominador (indeterminación $\\infty/\\infty$):',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{x^2\\left(2 + \\frac{3}{x} - \\frac{2}{x^2}\\right)}{x^3\\left(4 - \\frac{1}{x^2} + \\frac{3}{x^3}\\right)} = \\lim_{x \\to \\infty} \\frac{1}{x} \\cdot \\frac{2 + \\frac{3}{x} - \\frac{2}{x^2}}{4 - \\frac{1}{x^2} + \\frac{3}{x^3}}',
            resultKatex: 'a1) \\; 0 \\cdot \\frac{2}{4} = 0',
          },
          {
            stepNumber: 2,
            title: 'Inciso a2) Grado 4 sobre Grado 3',
            explanation:
              'Factorizamos $x^4$ arriba y $x^3$ abajo; queda un factor $x$ multiplicando a un cociente que tiende a $-5$:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{x^4\\left(5 + \\frac{3}{x} - \\frac{1}{x^3} + \\frac{4}{x^4}\\right)}{x^3\\left(-1 - \\frac{1}{x^2} + \\frac{10}{x^3}\\right)} = \\lim_{x \\to \\infty} x \\cdot \\frac{5 + \\frac{3}{x} - \\frac{1}{x^3} + \\frac{4}{x^4}}{-1 - \\frac{1}{x^2} + \\frac{10}{x^3}}',
            resultKatex: 'a2) \\; \\infty \\quad (-\\infty \\text{ si } x\\to+\\infty, \\; +\\infty \\text{ si } x\\to-\\infty)',
          },
          {
            stepNumber: 3,
            title: 'Inciso a3) Igual Grado (Grado 2)',
            explanation:
              'Sacamos factor común $x^2$ en ambos polinomios y simplificamos:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{x^2\\left(-4 + \\frac{1}{x} - \\frac{1}{x^2}\\right)}{x^2\\left(3 - \\frac{2}{x} + \\frac{7}{x^2}\\right)} = \\frac{-4 + 0 - 0}{3 - 0 + 0}',
            resultKatex: 'a3) \\; -\\frac{4}{3}',
          },
          {
            stepNumber: 4,
            title: 'Inciso a4) Cociente Racional con Valor Absoluto',
            explanation:
              'Para $|x| > \\sqrt{3}$ se cumple $x^2 - 3 > 0$, por lo que $|x^2 - 3| = x^2 - 3$. Sacando $x^2$ factor común en numerador y denominador, y usando $\\frac{|x - 1|}{x^2} \\le \\frac{|x| + 1}{x^2} = \\frac{1}{|x|} + \\frac{1}{x^2} \\to 0$:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{x^2\\left(\\frac{|x - 1|}{x^2} + 3\\right)}{x^2\\left(1 - \\frac{3}{x^2}\\right)} = \\frac{0 + 3}{1 - 0}',
            resultKatex: 'a4) \\; 3',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Regla General según Grados p y q',
        questionPrompt: 'Completar el límite genérico de P(x)/Q(x) cuando x → ∞.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comparación de Potencias Principales',
            explanation:
              'Extrayendo $x^p$ arriba y $x^q$ abajo resulta $x^{p-q} \\cdot \\frac{a_p + \\dots}{b_q + \\dots}$, de donde surgen los tres casos posibles:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{a_0 + a_1 x + \\dots + a_p x^p}{b_0 + b_1 x + \\dots + b_q x^q} = \\begin{cases} 0 & \\text{si } p < q \\\\ \\infty & \\text{si } p > q \\\\ \\dfrac{a_p}{b_q} & \\text{si } p = q \\end{cases}',
            resultKatex: '0 \\; (p < q) \\; ; \\quad \\infty \\; (p > q) \\; ; \\quad \\frac{a_p}{b_q} \\; (p = q)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Identificación del Gráfico de f(x) = (−x³ + 8)/(x² + 1)',
        questionPrompt: 'Analizar f(x) en ±∞ y determinar cuál de los dos gráficos de la guía corresponde.',
        steps: [
          {
            stepNumber: 1,
            title: 'Comportamiento en ±∞, División y Puntos Clave',
            explanation:
              'Al dividir $(-x^3 + 8)$ por $(x^2 + 1)$ obtenemos $f(x) = -x + \\frac{x + 8}{x^2 + 1}$. Como $\\frac{x + 8}{x^2 + 1} \\to 0$ cuando $x \\to \\pm\\infty$, para $|x|$ grande la curva se comporta como $y = -x$: tiende a $-\\infty$ cuando $x \\to +\\infty$ y a $+\\infty$ cuando $x \\to -\\infty$. Además $f(0) = 8 > 0$ y su única raíz real es $x = 2$. En la guía, el primer gráfico (izquierda) cumple $f(0) = 8$, corta al eje $x$ en $x = 2$ y decrece hacia $-\\infty$ a la derecha (el segundo gráfico hace lo opuesto, correspondiendo a $+x^3 - 8$).',
            formulaKatex:
              'f(x) = -x + \\frac{x + 8}{x^2 + 1} \\implies \\lim_{x \\to +\\infty} f(x) = -\\infty \\; ; \\quad \\lim_{x \\to -\\infty} f(x) = +\\infty',
            resultKatex: '\\text{Corresponde el primer gráfico (izquierda)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Regla de Grados para Límites Racionales en el Infinito',
      formula: '\\lim_{x\\to\\infty}\\frac{P_p(x)}{Q_q(x)} = 0 \\; (p<q), \\; \\infty \\; (p>q), \\; \\frac{a_p}{b_q} \\; (p=q)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 26',
    },
    examTraps: [
      {
        title: 'Dejar sin evaluar el término |x − 1| en a4)',
        explanation:
          'Al dividir por $x^2$, $|x - 1|/x^2$ tiende a $0$ porque $|x - 1|$ crece linealmente ($\\sim |x|$) frente a $x^2$; si en lugar de $3x^2$ hubiera habido $3x$, habría que separar $x \\to +\\infty$ y $x \\to -\\infty$.',
        mistakeType: 'Error con Valor Absoluto',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso c), además de mirar los límites en $+\\infty$ y $-\\infty$, verifiquen siempre un punto rápido como $f(0) = 8$ y la raíz $f(2) = 0$: eso descarta en segundos el gráfico reflejado.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-27',
        author: 'Sofía M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo justificamos la división $f(x) = -x + \\frac{x+8}{x^2+1}$ en el inciso c)?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por división entera de polinomios: $-x^3 + 8 = (-x)(x^2 + 1) + (x + 8)$. Dividiendo todo por $x^2 + 1$ se ve de inmediato que la diferencia $f(x) - (-x) = \\frac{x+8}{x^2+1} \\to 0$ en $\\pm\\infty$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a1) $0$; a2) $\\infty$; a3) $-4/3$; a4) $3$. b) $0$ ($p<q$), $\\infty$ ($p>q$), $a_p/b_q$ ($p=q$). c) El primer gráfico, $f(x) = -x + \\frac{x+8}{x^2+1}$.',
      katex: 'a1)\\,0 \\; ; \\; a2)\\,\\infty \\; ; \\; a3)\\,-\\frac{4}{3} \\; ; \\; a4)\\,3 \\; ; \\; c)\\,\\text{El primero}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 28: INDETERMINACIONES ∞/∞ E ∞ − ∞ CON RADICALES
  // =========================================================================
  {
    id: 'am1-tp2-28',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 28,
    title: 'Problema 28: Indeterminaciones ∞/∞ e ∞ − ∞ con Radicales y √(x²) = |x|',
    shortTitle: 'Límites en ∞ con radicales y |x|',
    shortSummary:
      'Resolver cinco límites al infinito con raíces cuadradas y cúbicas, separando x → +∞ y x → −∞ por √(x²) = |x| y racionalizando por conjugado.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 28 (Práctica 2)',
    difficulty: 'Típico de Parcial',
    tags: ['Radicales en ∞', 'Valor Absoluto', 'Conjugado', 'Indeterminación ∞−∞'],
    statement: `Calcular los siguientes límites:

a) $\\lim_{x \\to \\infty} \\frac{\\sqrt{x^2 + 1}}{x}$   b) $\\lim_{x \\to \\infty} \\frac{\\sqrt[3]{x^3 + 1}}{x}$

c) $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 2} - \\sqrt{x^2 + 1}\\right)$   d) $\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 2} - \\sqrt{2x^2 + 1}\\right)$

e) $\\lim_{x \\to \\infty} \\frac{\\sqrt{4x^2 + x + 1} + \\sqrt{x^2 + x}}{\\sqrt{9x^2 + x + 2} + 3x}$`,
    initialData: [
      {
        label: 'Identidad clave con raíz par',
        symbol: '\\sqrt{x^2}',
        value: '|x| = \\begin{cases} x & x \\ge 0 \\\\ -x & x < 0 \\end{cases}',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Al extraer $x^2$ de una raíz cuadrada aparece $|x|$, obligando a analizar por separado $x \\to +\\infty$ y $x \\to -\\infty$.',
        mentionInStatement: '\\sqrt{x^2 + 1}',
      },
      {
        label: 'Propiedad con raíz impar',
        symbol: '\\sqrt[3]{x^3}',
        value: 'x',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Las raíces de índice impar conservan el signo de $x$, sin introducir valor absoluto.',
        mentionInStatement: '\\sqrt[3]{x^3 + 1}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Separación +∞ / −∞ en √(x² + 1)/x y Caso e)',
      subtitle: 'a) tiende a +1 en +∞ y −1 en −∞; e) tiende a 1/2 en +∞ y diverge a −∞ en −∞',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-10, 10],
      yRange: [-4, 4],
      probeInitial: 4,
      curves: [
        {
          id: 'inciso-a',
          label: 'a) √(x² + 1) / x',
          expr: 'abs(x) > 0.05 ? sqrt(x*x + 1)/x : NaN',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'inciso-e',
          label: 'e) (√(4x²+x+1)+√(x²+x)) / (√(9x²+x+2)+3x)',
          expr: '(x*x + x >= 0) ? (sqrt(4*x*x + x + 1) + sqrt(x*x + x)) / (sqrt(9*x*x + x + 2) + 3*x) : NaN',
          color: '#34d399',
          lineWidth: 2.3,
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 1, label: 'y = 1 (a, +∞)', color: '#38bdf8' },
        { type: 'horizontal', value: -1, label: 'y = -1 (a, -∞)', color: '#38bdf8' },
        { type: 'horizontal', value: 0.5, label: 'y = 1/2 (e, +∞)', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Resolución de indeterminaciones $\\infty/\\infty$ e $\\infty - \\infty$ en expresiones irracionales, distinguiendo cuándo los coeficientes principales coinciden (conjugado necesario) y cuándo difieren (factor común $|x|$).',
      referenceSystem:
        'Análisis bilateral en $+\\infty$ ($|x| = x$) y en $-\\infty$ ($|x| = -x$); verificación de existencia del límite global en $\\infty$.',
      roadmap:
        'Aplicar $\\sqrt{x^2} = |x|$ en a) y $\\sqrt[3]{x^3} = x$ en b) $\\to$ racionalizar por conjugado en c) $\\to$ factorizar $|x|$ directamente en d) $\\to$ separar $+\\infty$ y $-\\infty$ en e).',
    },
    glossary: [
      {
        symbol: '\\frac{|x|}{x}',
        name: 'Función signo en ±∞',
        description: 'Vale +1 para x > 0 y −1 para x < 0.',
        value: '+1 \\; (+\\infty) \\; ; \\; -1 \\; (-\\infty)',
        colorKey: 'force',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Límite de √(x² + 1) / x en x → ∞',
        questionPrompt: 'Calcular lim_{x→∞} √(x² + 1) / x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separación en +∞ y −∞ por √(x²) = |x|',
            explanation:
              'Extraemos $x^2$ dentro de la raíz cuadrada usando $\\sqrt{x^2} = |x|$ (indeterminación $\\infty/\\infty$). Como $\\frac{|x|}{x} = +1$ para $x > 0$ y $-1$ para $x < 0$, los dos extremos difieren:',
            formulaKatex:
              '\\frac{\\sqrt{x^2\\left(1 + \\frac{1}{x^2}\\right)}}{x} = \\frac{|x|\\sqrt{1 + \\frac{1}{x^2}}}{x} \\implies \\begin{cases} \\lim_{x \\to +\\infty} = +1 \\\\ \\lim_{x \\to -\\infty} = -1 \\end{cases}',
            resultKatex: '\\text{No existe } \\lim_{x \\to \\infty} \\frac{\\sqrt{x^2 + 1}}{x} \\quad (1 \\ne -1)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Límite de ∛(x³ + 1) / x en x → ∞',
        questionPrompt: 'Calcular lim_{x→∞} ∛(x³ + 1) / x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Extracción en Raíz Cúbica',
            explanation:
              'Como el índice de la raíz es impar ($3$), vale $\\sqrt[3]{x^3} = x$ sin valor absoluto, por lo que $x$ se simplifica en ambos extremos:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{\\sqrt[3]{x^3\\left(1 + \\frac{1}{x^3}\\right)}}{x} = \\lim_{x \\to \\infty} \\frac{x\\sqrt[3]{1 + \\frac{1}{x^3}}}{x} = \\lim_{x \\to \\infty} \\sqrt[3]{1 + \\frac{1}{x^3}}',
            resultKatex: '\\lim_{x \\to \\infty} \\frac{\\sqrt[3]{x^3 + 1}}{x} = 1',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Límite de √(x² + 2) − √(x² + 1) en x → ∞',
        questionPrompt: 'Calcular lim_{x→∞} (√(x² + 2) − √(x² + 1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Racionalización por Conjugado',
            explanation:
              'Tenemos una indeterminación $\\infty - \\infty$ con igual coeficiente principal ($1 - 1 = 0$), por lo que multiplicamos y dividimos por el conjugado:',
            formulaKatex:
              '\\left(\\sqrt{x^2+2} - \\sqrt{x^2+1}\\right) \\cdot \\frac{\\sqrt{x^2+2} + \\sqrt{x^2+1}}{\\sqrt{x^2+2} + \\sqrt{x^2+1}} = \\frac{(x^2 + 2) - (x^2 + 1)}{\\sqrt{x^2 + 2} + \\sqrt{x^2 + 1}}',
            substitutionKatex:
              '= \\frac{1}{\\sqrt{x^2 + 2} + \\sqrt{x^2 + 1}} \\xrightarrow{x \\to \\pm\\infty} \\frac{1}{+\\infty} = 0',
            resultKatex: '\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 2} - \\sqrt{x^2 + 1}\\right) = 0',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Límite de √(x² + 2) − √(2x² + 1) en x → ∞',
        questionPrompt: 'Calcular lim_{x→∞} (√(x² + 2) − √(2x² + 1)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Factorización Directa de |x|',
            explanation:
              'Es una indeterminación $\\infty - \\infty$ con coeficientes principales distintos ($1 \\ne \\sqrt{2}$). Basta extraer $\\sqrt{x^2} = |x|$ en ambos términos sin necesidad de conjugado:',
            formulaKatex:
              '\\sqrt{x^2 + 2} - \\sqrt{2x^2 + 1} = |x|\\left(\\sqrt{1 + \\frac{2}{x^2}} - \\sqrt{2 + \\frac{1}{x^2}}\\right)',
            substitutionKatex:
              '\\text{Cuando } x \\to \\pm\\infty: \\; |x| \\to +\\infty \\quad \\text{y} \\quad \\left(\\sqrt{1 + \\frac{2}{x^2}} - \\sqrt{2 + \\frac{1}{x^2}}\\right) \\to 1 - \\sqrt{2} < 0',
            resultKatex: '\\lim_{x \\to \\infty} \\left(\\sqrt{x^2 + 2} - \\sqrt{2x^2 + 1}\\right) = -\\infty',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Límite de (√(4x²+x+1)+√(x²+x)) / (√(9x²+x+2)+3x) en x → ∞',
        questionPrompt: 'Analizar el límite en +∞ y −∞ del cociente irracional.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis para x → +∞',
            explanation:
              'Para $x > 0$, $|x| = x$. Sacamos factor común $x$ en numerador y denominador (la raíz cuadrada $\\sqrt{x^2 + x}$ está definida para $x \\ge 0$ y para $x \\le -1$):',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\frac{x\\left(\\sqrt{4 + \\frac{1}{x} + \\frac{1}{x^2}} + \\sqrt{1 + \\frac{1}{x}}\\right)}{x\\left(\\sqrt{9 + \\frac{1}{x} + \\frac{2}{x^2}} + 3\\right)} = \\frac{2 + 1}{3 + 3} = \\frac{1}{2}',
            resultKatex: '\\lim_{x \\to +\\infty} = \\frac{1}{2}',
          },
          {
            stepNumber: 2,
            title: 'Análisis para x → −∞ y Conclusión Global',
            explanation:
              'Para $x < 0$, $\\sqrt{x^2} = |x| = -x$, de modo que el denominador queda $\\sqrt{9x^2+x+2} + 3x$ ($\\infty - \\infty$). Racionalizando el denominador por su conjugado $\\sqrt{9x^2+x+2} - 3x > 0$:',
            formulaKatex:
              '\\sqrt{9x^2 + x + 2} + 3x = \\frac{x + 2}{\\sqrt{9x^2 + x + 2} - 3x} = \\frac{x\\left(1 + \\frac{2}{x}\\right)}{-x\\sqrt{9 + \\frac{1}{x} + \\frac{2}{x^2}} - 3x} \\xrightarrow{x \\to -\\infty} -\\frac{1}{6}',
            substitutionKatex:
              '\\text{Mientras tanto, el numerador } \\sqrt{4x^2+x+1} + \\sqrt{x^2+x} \\sim 3(-x) \\to +\\infty \\implies \\text{cociente } \\to -\\infty',
            resultKatex: '\\lim_{x \\to -\\infty} = -\\infty \\neq \\frac{1}{2} \\implies \\text{No existe } \\lim_{x \\to \\infty}',
            keyTakeaway:
              'Nunca simplifiquen √(x²) como x: para x → −∞ vale −x, lo que en el inciso e) transforma el denominador 3x + 3x en una cancelación 3|x| + 3x = 0.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Extracción de Factores en Radicales y Conjugado',
      formula: '\\sqrt{x^2} = |x| \\quad ; \\quad \\sqrt[3]{x^3} = x \\quad ; \\quad \\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 26',
    },
    examTraps: [
      {
        title: 'Simplificar √(x²) = x y responder 1 en el inciso a)',
        explanation:
          'Es el error más evaluado en el 1er Parcial: para $x < 0$, $\\sqrt{x^2} = -x$, por lo que $\\frac{\\sqrt{x^2+1}}{x}$ tiende a $-1$ en $-\\infty$ y el límite en $\\infty$ no existe.',
        mistakeType: 'Trampa Clásica de Parcial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso e), al racionalizar el denominador para $x \\to -\\infty$, verifiquen que el conjugado $\\sqrt{9x^2+x+2} - 3x$ es suma de dos términos positivos ($3|x| + 3|x| \\sim 6|x|$), nunca una indeterminación.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-28',
        author: 'Gabriel T. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso d) también sale multiplicando por el conjugado?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: queda $\\frac{-x^2+1}{|x|(\\sqrt{1+2/x^2}+\\sqrt{2+1/x^2})} = |x| \\cdot \\frac{-1+1/x^2}{1+\\sqrt{2}} \\to -\\infty$, aunque sacar $|x|$ directo es más rápido.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) no existe ($+1 \\ne -1$); b) $1$; c) $0$; d) $-\\infty$; e) no existe ($1/2$ en $+\\infty$ y $-\\infty$ en $-\\infty$).',
      katex: 'a)\\,\\nexists \\; ; \\quad b)\\,1 \\; ; \\quad c)\\,0 \\; ; \\quad d)\\,-\\infty \\; ; \\quad e)\\,\\nexists',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 29: NÚMERO e E INDETERMINACIONES 1^∞
  // =========================================================================
  {
    id: 'am1-tp2-29',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 29,
    title: 'Problema 29: Número e e Indeterminaciones 1^∞',
    shortTitle: 'Número e e indeterminación 1^∞',
    shortSummary:
      'Deducir lim_{z→0+} (1+z)^{1/z} = e por cambio de variable y resolver los nueve límites b1..b9 de tipo exponencial 1^∞.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 29 (Práctica 2)',
    difficulty: 'Típico de Parcial',
    tags: ['Número e', 'Indeterminación 1^∞', 'Cambio de Variable', 'Logaritmo'],
    statement: `a) Sabiendo que $\\lim_{x \\to +\\infty} \\left(1 + \\frac{1}{x}\\right)^x = e$, probar que $\\lim_{z \\to 0^+} (1 + z)^{\\frac{1}{z}} = e$.

b) Calcular los siguientes límites:
b1) $\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^{3x}$   b2) $\\lim_{x \\to \\infty} \\left(1 - \\frac{2}{x - 3}\\right)^x$   b3) $\\lim_{x \\to 0} (1 + x^2)^{3/x}$
b4) $\\lim_{x \\to 0} (1 + x^2)^{-3/x^3}$   b5) $\\lim_{x \\to +\\infty} \\left(\\frac{x + 1}{x + 2}\\right)^x$   b6) $\\lim_{x \\to +\\infty} \\left(\\frac{x^2 + 1}{x^2 - 1}\\right)^{x^2}$
b7) $\\lim_{x \\to +\\infty} \\left(\\frac{2x^2 + 1}{x^2 - 1}\\right)^{x^2}$   b8) $\\lim_{x \\to +\\infty} x\\,[\\ln(x + a) - \\ln x]$   b9) $\\lim_{x \\to 0} (1 + \\sen x)^{\\frac{1}{x}}$`,
    initialData: [
      {
        label: 'Límite notable de Euler en +∞',
        symbol: '\\lim_{u \\to \\infty} \\left(1 + \\frac{1}{u}\\right)^u',
        value: 'e',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Permite resolver toda forma $1^\\infty$ llevando la base a $1 + \\alpha(x)$ con $\\alpha(x) \\to 0$ y ajustando el exponente a $1/\\alpha(x)$.',
        mentionInStatement: '\\lim_{x \\to +\\infty} \\left(1 + \\frac{1}{x}\\right)^x = e',
      },
      {
        label: 'Forma estándar 1^∞',
        symbol: '[1 + \\alpha(x)]^{\\beta(x)}',
        value: '\\left[(1 + \\alpha)^{\\frac{1}{\\alpha}}\\right]^{\\alpha \\cdot \\beta}',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Cuando $\\alpha(x) \\to 0$ y $\\beta(x) \\to \\infty$, el resultado depende del límite del producto $\\alpha(x)\\cdot\\beta(x)$.',
        mentionInStatement: '(1 + z)^{\\frac{1}{z}}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Convergencia de b3), b4) y b9) cerca de x = 0',
      subtitle: 'b9) (1 + sen x)^(1/x) → e ≈ 2,718; b3) → 1; b4) salta entre 0 (0⁺) y +∞ (0⁻)',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.2, 1.5],
      yRange: [-0.5, 6],
      probeInitial: 0.25,
      curves: [
        {
          id: 'b9-sen',
          label: 'b9) (1 + sen x)^(1/x) → e',
          expr: 'abs(x) > 0.01 ? pow(1 + sin(x), 1/x) : NaN',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'b3-cuad',
          label: 'b3) (1 + x²)^(3/x) → 1',
          expr: 'abs(x) > 0.01 ? pow(1 + x*x, 3/x) : NaN',
          color: '#34d399',
          lineWidth: 2.3,
        },
        {
          id: 'b4-cub',
          label: 'b4) (1 + x²)^(-3/x³) (∄)',
          expr: 'abs(x) > 0.12 ? pow(1 + x*x, -3/(x*x*x)) : NaN',
          color: '#f87171',
          dashed: true,
          lineWidth: 2,
        },
      ],
      asymptotes: [{ type: 'horizontal', value: Math.E, label: 'y = e ≈ 2,718', color: '#fbbf24' }],
      points: [
        { x: 0, y: Math.E, label: 'b9): (0; e)', style: 'open', color: '#38bdf8' },
        { x: 0, y: 1, label: 'b3): (0; 1)', style: 'open', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Resolución de indeterminaciones de tipo $1^\\infty$ transformando la base a $1 + \\alpha(x)$ (con $\\alpha(x) \\to 0$ y $\\alpha(x) \\ne 0$) y reduciendo al límite notable de $e$, distinguiendo cuando el exponente diverge o no es indeterminado (b7).',
      referenceSystem:
        'Uso riguroso de $\\lim_{u \\to \\infty} (1 + 1/u)^u = e$ y $\\lim_{z \\to 0} (1 + z)^{1/z} = e$; control de laterales en $x \\to 0^+$ y $x \\to 0^-$ cuando el exponente es impar ($x, x^3$).',
      roadmap:
        'Probar a) sustituyendo $x = 1/z$ $\\to$ resolver b1..b6 llevando a forma $(1+\\alpha)^{1/\\alpha}$ $\\to$ detectar que b7 no es $1^\\infty$ sino $2^{+\\infty}$ $\\to$ resolver b8 por propiedades de $\\ln$ y b9 combinando con $\\frac{\\sen x}{x} \\to 1$.',
    },
    glossary: [
      {
        symbol: 'e',
        name: 'Número de Euler',
        description: 'Base del logaritmo natural y límite fundamental (1 + z)^{1/z} cuando z → 0.',
        value: '\\approx 2{,}71828',
        colorKey: 'optics',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostración de lim_{z→0+} (1 + z)^{1/z} = e',
        questionPrompt: 'Probar que lim_{z→0+} (1 + z)^{1/z} = e a partir de lim_{x→+∞} (1 + 1/x)^x = e.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cambio de Variable z = 1/x',
            explanation:
              'Definimos $z = \\frac{1}{x} \\iff x = \\frac{1}{z}$ (para $z > 0$). Cuando $z \\to 0^+$, la variable $x = \\frac{1}{z}$ tiende a $+\\infty$. Sustituyendo directamente:',
            formulaKatex: '\\lim_{z \\to 0^+} (1 + z)^{\\frac{1}{z}} = \\lim_{x \\to +\\infty} \\left(1 + \\frac{1}{x}\\right)^x = e',
            resultKatex: '\\lim_{z \\to 0^+} (1 + z)^{\\frac{1}{z}} = e',
          },
        ],
      },
      {
        letter: 'b1',
        title: 'Límite de (1 + 2/x)^{3x} en ∞',
        questionPrompt: 'Calcular lim_{x→∞} (1 + 2/x)^{3x}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ajuste de Exponente en Forma 1^∞',
            explanation:
              'Indeterminación $1^\\infty$. Escribimos $\\frac{2}{x} = \\frac{1}{x/2}$ y ajustamos el exponente multiplicando y dividiendo por $\\frac{x}{2}$:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\left(1 + \\frac{2}{x}\\right)^{3x} = \\lim_{x \\to \\infty} \\left[\\left(1 + \\frac{1}{x/2}\\right)^{\\frac{x}{2}}\\right]^{\\frac{2}{x} \\cdot 3x} = \\lim_{x \\to \\infty} \\left[\\left(1 + \\frac{1}{x/2}\\right)^{\\frac{x}{2}}\\right]^6',
            resultKatex: 'e^6',
          },
        ],
      },
      {
        letter: 'b2',
        title: 'Límite de (1 − 2/(x − 3))^x en ∞',
        questionPrompt: 'Calcular lim_{x→∞} (1 − 2/(x − 3))^x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Forma 1^∞ con Base Negativa Auxiliar',
            explanation:
              'Indeterminación $1^\\infty$. Tomamos $u = -\\frac{x - 3}{2} \\to \\infty$ cuando $x \\to \\infty$, de modo que $-\\frac{2}{x - 3} = \\frac{1}{u}$:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\left[\\left(1 + \\frac{-2}{x - 3}\\right)^{\\frac{x - 3}{-2}}\\right]^{\\frac{-2x}{x - 3}} = e^{\\lim_{x \\to \\infty} \\frac{-2x}{x - 3}}',
            resultKatex: 'e^{-2}',
          },
        ],
      },
      {
        letter: 'b3',
        title: 'Límite de (1 + x²)^{3/x} en x → 0',
        questionPrompt: 'Calcular lim_{x→0} (1 + x²)^{3/x}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Exponente Residual que Tiende a 0',
            explanation:
              'Indeterminación $1^\\infty$. Llevamos la base $1 + x^2$ a su recíproco $1/x^2$ en el exponente:',
            formulaKatex:
              '\\lim_{x \\to 0} \\left[(1 + x^2)^{\\frac{1}{x^2}}\\right]^{x^2 \\cdot \\frac{3}{x}} = \\lim_{x \\to 0} \\left[(1 + x^2)^{\\frac{1}{x^2}}\\right]^{3x}',
            substitutionKatex: 'e^{\\lim_{x \\to 0} 3x} = e^0',
            resultKatex: '1',
          },
        ],
      },
      {
        letter: 'b4',
        title: 'Límite de (1 + x²)^{−3/x³} en x → 0',
        questionPrompt: 'Calcular lim_{x→0} (1 + x²)^{−3/x³}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separación en Laterales 0⁺ y 0⁻',
            explanation:
              'Indeterminación $1^\\infty$. Al ajustar el exponente queda $\\left[(1 + x^2)^{1/x^2}\\right]^{-3/x}$. Como el exponente residual $-\\frac{3}{x}$ cambia de signo según el lado de $0$, analizamos los laterales:',
            formulaKatex:
              '\\begin{aligned} \\lim_{x \\to 0^+} \\left[(1 + x^2)^{\\frac{1}{x^2}}\\right]^{-\\frac{3}{x}} &= e^{-\\infty} = 0 \\\\ \\lim_{x \\to 0^-} \\left[(1 + x^2)^{\\frac{1}{x^2}}\\right]^{-\\frac{3}{x}} &= e^{+\\infty} = +\\infty \\end{aligned}',
            resultKatex: '\\text{No existe } (0 \\ne +\\infty)',
          },
        ],
      },
      {
        letter: 'b5',
        title: 'Límite de ((x + 1)/(x + 2))^x en +∞',
        questionPrompt: 'Calcular lim_{x→+∞} ((x + 1)/(x + 2))^x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma y Resta para Construir 1 + α(x)',
            explanation:
              'Indeterminación $1^\\infty$. Reescribimos la base como $\\frac{x + 2 - 1}{x + 2} = 1 - \\frac{1}{x + 2}$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\left(1 + \\frac{-1}{x + 2}\\right)^x = \\lim_{x \\to +\\infty} \\left[\\left(1 + \\frac{-1}{x + 2}\\right)^{-(x+2)}\\right]^{\\frac{-x}{x + 2}} = e^{\\lim_{x \\to +\\infty} \\frac{-x}{x+2}}',
            resultKatex: 'e^{-1}',
          },
        ],
      },
      {
        letter: 'b6',
        title: 'Límite de ((x² + 1)/(x² − 1))^{x²} en +∞',
        questionPrompt: 'Calcular lim_{x→+∞} ((x² + 1)/(x² − 1))^{x²}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición en 1 + 2/(x² − 1)',
            explanation:
              'Indeterminación $1^\\infty$. Descomponemos $\\frac{x^2 + 1}{x^2 - 1} = \\frac{x^2 - 1 + 2}{x^2 - 1} = 1 + \\frac{2}{x^2 - 1}$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\left[\\left(1 + \\frac{2}{x^2 - 1}\\right)^{\\frac{x^2 - 1}{2}}\\right]^{\\frac{2x^2}{x^2 - 1}} = e^{\\lim_{x \\to +\\infty} \\frac{2x^2}{x^2 - 1}}',
            resultKatex: 'e^2',
          },
        ],
      },
      {
        letter: 'b7',
        title: 'Límite de ((2x² + 1)/(x² − 1))^{x²} en +∞',
        questionPrompt: 'Calcular lim_{x→+∞} ((2x² + 1)/(x² − 1))^{x²}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Verificación de No Indeterminación (Base → 2)',
            explanation:
              '¡Atención! Aquí la base NO tiende a $1$: $\\lim_{x \\to +\\infty} \\frac{2x^2 + 1}{x^2 - 1} = 2 > 1$, mientras el exponente $x^2 \\to +\\infty$. Es una forma $2^{+\\infty}$ perfectamente determinada:',
            formulaKatex: '\\lim_{x \\to +\\infty} \\frac{2x^2 + 1}{x^2 - 1} = 2 > 1 \\; \\land \\; \\lim_{x \\to +\\infty} x^2 = +\\infty \\implies 2^{+\\infty} = +\\infty',
            resultKatex: '+\\infty \\quad (\\text{no es indeterminación } 1^\\infty)',
          },
        ],
      },
      {
        letter: 'b8',
        title: 'Límite de x [ln(x + a) − ln x] en +∞',
        questionPrompt: 'Calcular lim_{x→+∞} x [ln(x + a) − ln x].',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedades del Logaritmo y Número e',
            explanation:
              'Indeterminación $\\infty \\cdot 0$. Agrupamos la resta de logaritmos como logaritmo del cociente e introducimos $x$ como exponente:',
            formulaKatex:
              'x\\,[\\ln(x + a) - \\ln x] = x \\ln\\left(\\frac{x + a}{x}\\right) = \\ln\\left[\\left(1 + \\frac{a}{x}\\right)^x\\right]',
            substitutionKatex:
              '\\text{Como } \\lim_{x \\to +\\infty} \\left(1 + \\frac{a}{x}\\right)^x = e^a \\implies \\lim_{x \\to +\\infty} \\ln\\left[\\left(1 + \\frac{a}{x}\\right)^x\\right] = \\ln(e^a)',
            resultKatex: 'a',
          },
        ],
      },
      {
        letter: 'b9',
        title: 'Límite de (1 + sen x)^{1/x} en x → 0',
        questionPrompt: 'Calcular lim_{x→0} (1 + sen x)^{1/x}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Combinación de (1 + z)^{1/z} → e y sen(x)/x → 1',
            explanation:
              'Indeterminación $1^\\infty$. Ajustamos el exponente al infinitésimo $\\sen x \\to 0$ (no nulo en $E\'(0; \\pi)$):',
            formulaKatex:
              '\\lim_{x \\to 0} (1 + \\sen x)^{\\frac{1}{x}} = \\lim_{x \\to 0} \\left[(1 + \\sen x)^{\\frac{1}{\\sen x}}\\right]^{\\frac{\\sen x}{x}} = e^1',
            resultKatex: 'e',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Indeterminación 1^∞ y Límite del Número e',
      formula: '\\lim_{u \\to \\infty}\\left(1+\\frac{1}{u}\\right)^u = e \\quad ; \\quad \\lim_{z \\to 0}(1+z)^{\\frac{1}{z}} = e \\quad ; \\quad [1+\\alpha(x)]^{\\beta(x)} \\to e^{\\lim \\alpha(x)\\beta(x)}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 26',
    },
    examTraps: [
      {
        title: 'Aplicar la fórmula de e en b7) sin verificar que la base tienda a 1',
        explanation:
          'En b7) la base tiende a $2$, no a $1$. Si alguien resta $1$ ciegamente y hace $\\lim x^2\\left(\\frac{2x^2+1}{x^2-1} - 1\\right) = +\\infty$, por suerte da $+\\infty$, pero si la base tendiera a $1/2$ daría $0$ y la fórmula $1^\\infty$ fallaría por completo.',
        mistakeType: 'Aplicación Mecánica sin Verificar Hipótesis',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Antes de aplicar el artificio de $e$, comprueben siempre que la base tiende efectivamente a $1$ y que el exponente tiende a $\\infty$. Además, como vimos en b4), si el exponente residual es $c/x$ en $x \\to 0$, hay que abrir en $0^+$ y $0^-$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-29',
        author: 'Luciano K. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En b8) hay alguna restricción sobre $a$?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Para $x \\to +\\infty$, cualquiera sea $a \\in \\R$, eventualmente $x + a > 0$, así que $\\ln(x+a)$ existe en un entorno de $+\\infty$. Incluso si $a = 0$, $x(\\ln x - \\ln x) = 0$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $e$; b1) $e^6$; b2) $e^{-2}$; b3) $1$; b4) no existe; b5) $e^{-1}$; b6) $e^2$; b7) $+\\infty$; b8) $a$; b9) $e$.',
      katex:
        'b1)\\,e^6 \\; ; \\; b2)\\,e^{-2} \\; ; \\; b3)\\,1 \\; ; \\; b4)\\,\\nexists \\; ; \\; b5)\\,e^{-1} \\; ; \\; b6)\\,e^2 \\; ; \\; b7)\\,+\\infty \\; ; \\; b8)\\,a \\; ; \\; b9)\\,e',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 30: 15 LÍMITES MIXTOS E INDETERMINACIONES (a..o)
  // =========================================================================
  {
    id: 'am1-tp2-30',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 30,
    title: 'Problema 30: Práctica Integradora de Límites e Indeterminaciones (15 Casos)',
    shortTitle: 'Práctica integradora (15 límites)',
    shortSummary:
      'Clasificar si hay indeterminación (0/0, ∞−∞, 1^∞ o casos determinados/laterales) y calcular los quince límites a)..o) con técnicas algebraicas y notables.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 30 (Práctica 2)',
    difficulty: 'Avanzado',
    tags: ['Indeterminaciones', 'Límites Notables', 'Cero por Acotada', 'Límites Laterales'],
    statement: `En cada caso determinar si existe indeterminación, indicar de qué tipo y de ser posible calcular el límite indicado:

a) $\\lim_{x \\to 3^+} \\frac{9 - x^2}{\\sqrt{x} - \\sqrt{3}}$   b) $\\lim_{x \\to 0} \\frac{7^{1/x} - 2}{4 + 7^{1/x}}$   c) $\\lim_{x \\to \\infty} \\left(\\frac{x + 1}{4x - 1}\\right)^x$

d) $\\lim_{x \\to -1} \\frac{2}{2 - 3^{\\frac{1}{x+1}}}$   e) $\\lim_{x \\to -3} \\left[(x + 3)^2 \\sen\\frac{1}{\\sqrt[3]{x + 3}}\\right]$   f) $\\lim_{h \\to 0} \\frac{a^h - 1}{h}$ con $a > 0 \\land a \\ne 1$

g) $\\lim_{x \\to 0} (1 + 3x^2)^{\\frac{2}{x^2}}$   h) $\\lim_{x \\to +\\infty} e^{-x} \\cdot \\sen(2x)$   i) $\\lim_{x \\to 0} \\frac{e^x - 1}{\\sen(2x)}$

j) $\\lim_{x \\to \\infty} \\left(\\frac{2 + 3x}{4 + 3x}\\right)^{2x + 1}$   k) $\\lim_{x \\to 0} \\frac{5x - \\arcsen x}{5x + \\arctg x}$   l) $\\lim_{x \\to +\\infty} \\sqrt{x + 1} - \\sqrt{x + 2}$

m) $\\lim_{x \\to a} \\frac{\\cos x - \\cos a}{x - a}$   n) $\\lim_{x \\to \\infty} \\frac{\\frac{\\sen x}{x}}{1 + \\cos^2 x}$   o) $\\lim_{x \\to 0} \\frac{\\sen(x + |x|)}{x^2}$`,
    initialData: [
      {
        label: 'Límite notable exponencial',
        symbol: '\\lim_{h \\to 0} \\frac{a^h - 1}{h}',
        value: '\\ln(a)',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Se deduce en el inciso f) mediante la sustitución $u = a^h - 1$ y $(1+u)^{1/u} \\to e$, y luego se aplica directamente en el inciso i) para $a = e$.',
        mentionInStatement: '\\frac{a^h - 1}{h}',
      },
      {
        label: 'Límites de funciones inversas trigonométricas',
        symbol: '\\frac{\\arcsen x}{x}, \\; \\frac{\\arctg x}{x}',
        value: '\\to 1 \\text{ cuando } x \\to 0',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Por cambio de variable ($u = \\arcsen x$, $v = \\arctg x$), ambos cocientes se reducen a $\\frac{u}{\\sen u} \\to 1$ y $\\frac{v}{\\tg v} \\to 1$ en k).',
        mentionInStatement: '\\frac{5x - \\arcsen x}{5x + \\arctg x}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Exploración de Casos k), i) y o) en x → 0',
      subtitle: 'i) (e^x−1)/sen(2x) → 1/2; k) (5x−arcsen x)/(5x+arctg x) → 2/3; o) salta entre 0 y +∞',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-0.95, 0.95],
      yRange: [-1, 4],
      probeInitial: 0.2,
      curves: [
        {
          id: 'inciso-k',
          label: 'k) (5x - arcsen x)/(5x + arctg x) → 2/3',
          expr: 'abs(x) > 0.005 && abs(x) < 1 ? (5*x - asin(x))/(5*x + atan(x)) : NaN',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'inciso-i',
          label: 'i) (e^x - 1)/sen(2x) → 1/2',
          expr: 'abs(x) > 0.005 ? (exp(x) - 1)/sin(2*x) : NaN',
          color: '#34d399',
          lineWidth: 2.3,
        },
        {
          id: 'inciso-o',
          label: 'o) sen(x + |x|)/x² (0 en x<0, +∞ en 0⁺)',
          expr: 'abs(x) > 0.05 ? sin(x + abs(x))/(x*x) : NaN',
          color: '#f87171',
          dashed: true,
          lineWidth: 2,
        },
      ],
      points: [
        { x: 0, y: 2 / 3, label: 'k): (0; 2/3)', style: 'open', color: '#38bdf8' },
        { x: 0, y: 0.5, label: 'i): (0; 1/2)', style: 'open', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Batería integradora de todos los métodos de TP 2: primero diagnosticar si hay indeterminación ($0/0$, $\\infty/\\infty$, $\\infty-\\infty$, $1^\\infty$) o si es directo/lateral/$0 \\times \\text{acotada}$, y luego aplicar la técnica algebraica o notable correspondiente.',
      referenceSystem:
        'Estrictamente dentro de TP 2: factoreo, conjugado, cambio de variable, propiedades trigonométricas, $0 \\times \\text{acotada}$, $\\frac{\\sen u}{u} \\to 1$ y $(1 + u)^{1/u} \\to e$.',
      roadmap:
        'Diagnosticar el tipo de expresión en cada inciso a)..o) $\\to$ abrir laterales donde haya $1/x$, $1/(x+1)$, $|x|$ o base $\\in(0;1)$ en $\\infty$ $\\to$ simplificar algebraicamente y calcular.',
    },
    glossary: [
      {
        symbol: '0 \\times \\text{acot.}',
        name: 'Propiedad cero por acotada',
        description: 'No es indeterminación: siempre vale 0 (usada en e), h) y n)).',
        value: '0',
        colorKey: 'velocity',
        status: 'Constante física',
      },
      {
        symbol: '\\frac{a^h - 1}{h}',
        name: 'Cociente exponencial notable',
        description: 'Tiende a ln(a) cuando h → 0 mediante u = a^h − 1.',
        value: '\\ln(a)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): lim_{x→3+} (9 − x²) / (√x − √3)',
        questionPrompt: 'Determinar tipo de indeterminación y calcular lim_{x→3+} (9 − x²) / (√x − √3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 0/0 por Factoreo / Diferencia de Cuadrados',
            explanation:
              'Al evaluar en $x = 3^+$ tanto el numerador como el denominador tienden a $0$: indeterminación $0/0$. Factorizamos $9 - x^2 = (3 - x)(3 + x) = -(\\sqrt{x} - \\sqrt{3})(\\sqrt{x} + \\sqrt{3})(3 + x)$ y simplificamos $(\\sqrt{x} - \\sqrt{3}) \\ne 0$:',
            formulaKatex:
              '\\lim_{x \\to 3^+} \\frac{9 - x^2}{\\sqrt{x} - \\sqrt{3}} = \\lim_{x \\to 3^+} \\frac{-(\\sqrt{x} - \\sqrt{3})(\\sqrt{x} + \\sqrt{3})(3 + x)}{\\sqrt{x} - \\sqrt{3}} = \\lim_{x \\to 3^+} -(\\sqrt{x} + \\sqrt{3})(3 + x)',
            resultKatex: '-(2\\sqrt{3})(6) = -12\\sqrt{3}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): lim_{x→0} (7^{1/x} − 2) / (4 + 7^{1/x})',
        questionPrompt: 'Determinar si hay indeterminación y calcular lim_{x→0} (7^{1/x} − 2) / (4 + 7^{1/x}).',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis por Laterales (∞/∞ por derecha, directo por izquierda)',
            explanation:
              'No hay una única forma global porque $7^{1/x}$ cambia de comportamiento a ambos lados de $0$: por derecha ($x \\to 0^+$), $1/x \\to +\\infty \\implies 7^{1/x} \\to +\\infty$ (indeterminación $\\infty/\\infty$ que resolvemos dividiendo por $7^{1/x}$); por izquierda ($x \\to 0^-$), $1/x \\to -\\infty \\implies 7^{1/x} \\to 0$ (sin indeterminación):',
            formulaKatex:
              '\\lim_{x \\to 0^+} \\frac{1 - 2\\cdot 7^{-1/x}}{4\\cdot 7^{-1/x} + 1} = 1 \\quad ; \\quad \\lim_{x \\to 0^-} \\frac{0 - 2}{4 + 0} = -\\frac{1}{2}',
            resultKatex: '\\text{No existe } (1 \\ne -1/2)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): lim_{x→∞} ((x + 1)/(4x − 1))^x',
        questionPrompt: 'Determinar si hay indeterminación y calcular lim_{x→∞} ((x+1)/(4x−1))^x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sin Indeterminación: Base → 1/4',
            explanation:
              'No es indeterminado: la base tiende a $\\frac{1}{4} \\in (0; 1)$ tanto en $+\\infty$ como en $-\\infty$. Como el exponente tiende a $+\\infty$ o a $-\\infty$ según el extremo, separamos:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\left(\\frac{x+1}{4x-1}\\right)^x = \\left(\\frac{1}{4}\\right)^{+\\infty} = 0 \\quad ; \\quad \\lim_{x \\to -\\infty} \\left(\\frac{x+1}{4x-1}\\right)^x = \\left(\\frac{1}{4}\\right)^{-\\infty} = +\\infty',
            resultKatex: '\\text{No existe } (0 \\ne +\\infty)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): lim_{x→−1} 2 / (2 − 3^{1/(x+1)})',
        questionPrompt: 'Analizar lim_{x→−1} 2 / (2 − 3^{1/(x+1)}).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sin Indeterminación: Laterales Opuestos en −1',
            explanation:
              'No hay indeterminación en ninguno de los laterales de $x = -1$: por derecha ($x \\to -1^+$), $\\frac{1}{x+1} \\to +\\infty \\implies 3^{1/(x+1)} \\to +\\infty$; por izquierda ($x \\to -1^-$), $\\frac{1}{x+1} \\to -\\infty \\implies 3^{1/(x+1)} \\to 0$:',
            formulaKatex:
              '\\lim_{x \\to (-1)^+} \\frac{2}{2 - 3^{\\frac{1}{x+1}}} = \\frac{2}{-\\infty} = 0 \\quad ; \\quad \\lim_{x \\to (-1)^-} \\frac{2}{2 - 3^{\\frac{1}{x+1}}} = \\frac{2}{2 - 0} = 1',
            resultKatex: '\\text{No existe } (0 \\ne 1)',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): lim_{x→−3} [(x + 3)² sen(1 / ∛(x + 3))]',
        questionPrompt: 'Determinar tipo y calcular lim_{x→−3} [(x + 3)² sen(1 / ∛(x + 3))].',
        steps: [
          {
            stepNumber: 1,
            title: 'Sin Indeterminación: Cero por Acotada',
            explanation:
              'No existe indeterminación: cuando $x \\to -3$, $(x + 3)^2 \\to 0$ mientras el segundo factor cumple $\\left|\\sen\\left(\\frac{1}{\\sqrt[3]{x+3}}\\right)\\right| \\le 1$ para todo $x \\ne -3$. Es un producto infinitésimo por función acotada:',
            formulaKatex: '0 \\le \\left|(x + 3)^2 \\sen\\frac{1}{\\sqrt[3]{x + 3}}\\right| \\le (x + 3)^2 \\xrightarrow{x \\to -3} 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): lim_{h→0} (a^h − 1)/h (a > 0, a ≠ 1)',
        questionPrompt: 'Calcular lim_{h→0} (a^h − 1)/h utilizando herramientas algebraicas y el límite de e.',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 0/0 mediante Cambio u = a^h − 1',
            explanation:
              'Al tender $h \\to 0$, $a^h - 1 \\to 0$ y $h \\to 0$: indeterminación $0/0$. Efectuamos el cambio de variable $u = a^h - 1$ (que tiende a $0$ y es no nulo para $h \\ne 0$, ya que $a \\ne 1$), de donde $a^h = 1 + u \\iff h = \\log_a(1 + u) = \\frac{\\ln(1 + u)}{\\ln a}$:',
            formulaKatex:
              '\\lim_{h \\to 0} \\frac{a^h - 1}{h} = \\lim_{u \\to 0} \\frac{u}{\\frac{\\ln(1 + u)}{\\ln a}} = \\lim_{u \\to 0} \\frac{\\ln a}{\\frac{1}{u}\\ln(1 + u)} = \\lim_{u \\to 0} \\frac{\\ln a}{\\ln\\left[(1 + u)^{\\frac{1}{u}}\\right]}',
            substitutionKatex: '= \\frac{\\ln a}{\\ln e} = \\frac{\\ln a}{1}',
            resultKatex: '\\ln a',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): lim_{x→0} (1 + 3x²)^{2/x²}',
        questionPrompt: 'Calcular lim_{x→0} (1 + 3x²)^{2/x²}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 1^∞',
            explanation:
              'La base tiende a $1$ y el exponente a $+\\infty$ (indeterminación $1^\\infty$). Ajustamos el exponente al infinitésimo $3x^2$:',
            formulaKatex:
              '\\lim_{x \\to 0} (1 + 3x^2)^{\\frac{2}{x^2}} = \\lim_{x \\to 0} \\left[(1 + 3x^2)^{\\frac{1}{3x^2}}\\right]^{3x^2 \\cdot \\frac{2}{x^2}} = \\lim_{x \\to 0} \\left[(1 + 3x^2)^{\\frac{1}{3x^2}}\\right]^6',
            resultKatex: 'e^6',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): lim_{x→+∞} e^{−x} · sen(2x)',
        questionPrompt: 'Determinar tipo y calcular lim_{x→+∞} e^{−x} · sen(2x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sin Indeterminación: Cero por Acotada',
            explanation:
              'No existe indeterminación: cuando $x \\to +\\infty$, $e^{-x} \\to 0$ y $|\\sen(2x)| \\le 1$ está acotada. Por cero por acotada:',
            formulaKatex: '-e^{-x} \\le e^{-x}\\sen(2x) \\le e^{-x} \\xrightarrow{x \\to +\\infty} 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'i',
        title: 'Inciso i): lim_{x→0} (e^x − 1)/sen(2x)',
        questionPrompt: 'Calcular lim_{x→0} (e^x − 1)/sen(2x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 0/0 usando el Inciso f) y sen(2x)/(2x)',
            explanation:
              'Tanto $e^x - 1 \\to 0$ como $\\sen(2x) \\to 0$: indeterminación $0/0$. Multiplicamos y dividimos por $x$ y por $2x$, aplicando el inciso f) con $a = e$ ($\\frac{e^x-1}{x} \\to \\ln e = 1$) y $\\frac{2x}{\\sen(2x)} \\to 1$:',
            formulaKatex:
              '\\lim_{x \\to 0} \\frac{e^x - 1}{\\sen(2x)} = \\lim_{x \\to 0} \\left(\\frac{1}{2} \\cdot \\frac{e^x - 1}{x} \\cdot \\frac{2x}{\\sen(2x)}\\right) = \\frac{1}{2} \\cdot 1 \\cdot 1',
            resultKatex: '\\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'j',
        title: 'Inciso j): lim_{x→∞} ((2 + 3x)/(4 + 3x))^{2x + 1}',
        questionPrompt: 'Calcular lim_{x→∞} ((2 + 3x)/(4 + 3x))^{2x + 1}.',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 1^∞',
            explanation:
              'Como $\\frac{2+3x}{4+3x} \\to 1$ y $2x+1 \\to \\infty$, es indeterminación $1^\\infty$. Escribimos $\\frac{2 + 3x}{4 + 3x} = 1 - \\frac{2}{4 + 3x}$:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\left[\\left(1 + \\frac{-2}{4 + 3x}\\right)^{\\frac{4 + 3x}{-2}}\\right]^{\\frac{-2(2x + 1)}{4 + 3x}} = e^{\\lim_{x \\to \\infty} \\frac{-4x - 2}{3x + 4}}',
            resultKatex: 'e^{-4/3}',
          },
        ],
      },
      {
        letter: 'k',
        title: 'Inciso k): lim_{x→0} (5x − arcsen x)/(5x + arctg x)',
        questionPrompt: 'Calcular lim_{x→0} (5x − arcsen x)/(5x + arctg x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 0/0 con Inversas Trigonométricas',
            explanation:
              'Es indeterminación $0/0$. Dividimos numerador y denominador por $x \\ne 0$. Con $u = \\arcsen x \\to 0$, $\\frac{x}{\\arcsen x} = \\frac{\\sen u}{u} \\to 1 \\implies \\frac{\\arcsen x}{x} \\to 1$; análogamente con $v = \\arctg x \\to 0$, $\\frac{x}{\\arctg x} = \\frac{\\tg v}{v} \\to 1 \\implies \\frac{\\arctg x}{x} \\to 1$:',
            formulaKatex:
              '\\lim_{x \\to 0} \\frac{5 - \\frac{\\arcsen x}{x}}{5 + \\frac{\\arctg x}{x}} = \\frac{5 - 1}{5 + 1} = \\frac{4}{6}',
            resultKatex: '\\frac{2}{3}',
          },
        ],
      },
      {
        letter: 'l',
        title: 'Inciso l): lim_{x→+∞} (√(x + 1) − √(x + 2))',
        questionPrompt: 'Calcular lim_{x→+∞} (√(x + 1) − √(x + 2)).',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación ∞ − ∞ por Conjugado',
            explanation:
              'Forma indeterminada $\\infty - \\infty$. Multiplicamos y dividimos por el conjugado $\\sqrt{x + 1} + \\sqrt{x + 2}$:',
            formulaKatex:
              '\\lim_{x \\to +\\infty} \\frac{(x + 1) - (x + 2)}{\\sqrt{x + 1} + \\sqrt{x + 2}} = \\lim_{x \\to +\\infty} \\frac{-1}{\\sqrt{x + 1} + \\sqrt{x + 2}}',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'm',
        title: 'Inciso m): lim_{x→a} (cos x − cos a)/(x − a)',
        questionPrompt: 'Calcular lim_{x→a} (cos x − cos a)/(x − a) usando identidades trigonométricas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 0/0 mediante Diferencia de Cosenos',
            explanation:
              'Forma indeterminada $0/0$. Aplicamos la identidad trigonométrica $\\cos x - \\cos a = -2\\,\\sen\\left(\\frac{x + a}{2}\\right)\\sen\\left(\\frac{x - a}{2}\\right)$ y agrupamos con $\\frac{x - a}{2}$:',
            formulaKatex:
              '\\lim_{x \\to a} \\frac{-2\\,\\sen\\left(\\frac{x + a}{2}\\right)\\sen\\left(\\frac{x - a}{2}\\right)}{x - a} = \\lim_{x \\to a} \\left[-\\sen\\left(\\frac{x + a}{2}\\right) \\cdot \\frac{\\sen\\left(\\frac{x - a}{2}\\right)}{\\frac{x - a}{2}}\\right]',
            substitutionKatex: '= -\\sen\\left(\\frac{a + a}{2}\\right) \\cdot 1',
            resultKatex: '-\\sen a',
          },
        ],
      },
      {
        letter: 'n',
        title: 'Inciso n): lim_{x→∞} ((sen x)/x) / (1 + cos² x)',
        questionPrompt: 'Determinar tipo y calcular lim_{x→∞} ((sen x)/x) / (1 + cos² x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Sin Indeterminación: Cero por Acotada',
            explanation:
              'No existe indeterminación: en el numerador $\\frac{\\sen x}{x} \\to 0$ cuando $x \\to \\infty$ (ya que $\\frac{1}{x} \\to 0$ y $|\\sen x| \\le 1$), mientras que el denominador verifica $1 \\le 1 + \\cos^2 x \\le 2$, por lo que $\\frac{1}{2} \\le \\frac{1}{1 + \\cos^2 x} \\le 1$ está acotado:',
            formulaKatex: '0 \\le \\left|\\frac{\\sen x}{x(1 + \\cos^2 x)}\\right| \\le \\frac{1}{|x|} \\xrightarrow{x \\to \\infty} 0',
            resultKatex: '0',
          },
        ],
      },
      {
        letter: 'o',
        title: 'Inciso o): lim_{x→0} sen(x + |x|) / x²',
        questionPrompt: 'Determinar tipo y calcular lim_{x→0} sen(x + |x|) / x².',
        steps: [
          {
            stepNumber: 1,
            title: 'Indeterminación 0/0 con Laterales por Valor Absoluto',
            explanation:
              'Indeterminación $0/0$. Como figura $|x|$, abrimos en $x \\to 0^+$ ($|x| = x$) y $x \\to 0^-$ ($|x| = -x$):',
            formulaKatex:
              '\\begin{aligned} \\lim_{x \\to 0^+} \\frac{\\sen(x + x)}{x^2} &= \\lim_{x \\to 0^+} \\left(2 \\cdot \\frac{\\sen(2x)}{2x} \\cdot \\frac{1}{x}\\right) = 2 \\cdot 1 \\cdot (+\\infty) = +\\infty \\\\ \\lim_{x \\to 0^-} \\frac{\\sen(x - x)}{x^2} &= \\lim_{x \\to 0^-} \\frac{\\sen(0)}{x^2} = \\lim_{x \\to 0^-} 0 = 0 \\end{aligned}',
            resultKatex: '\\text{No existe } (+\\infty \\ne 0)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Límites Notables y Propiedad de Infinitésimo por Acotada',
      formula: '\\lim_{u\\to 0}\\frac{\\sen u}{u} = 1 \\; ; \\quad \\lim_{u\\to 0}\\frac{\\arcsen u}{u} = 1 \\; ; \\quad \\lim_{h\\to 0}\\frac{a^h-1}{h} = \\ln a',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 26',
    },
    examTraps: [
      {
        title: 'Aplicar sen(u)/u → 1 cuando u → ∞ en n) o cuando sen(0) = 0 en o)',
        explanation:
          'El límite notable $\\frac{\\sen u}{u} \\to 1$ solo vale cuando $u \\to 0$; cuando $u \\to \\infty$ vale $0$ (cero por acotada). En o) por izquierda, $x + |x| = 0$ idénticamente antes de pasar al límite, así que la función vale $0$ para todo $x < 0$.',
        mistakeType: 'Error de Condición del Límite Notable',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el TP 2 resuelvan f) y m) usando sustitución exponencial e identidades trigonométricas (como diferencia de cosenos); en evaluaciones del TP 2 está prohibido aplicar técnicas diferenciales adelantadas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-30',
        author: 'Paula R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso o) por izquierda da $0/0$?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: para todo $x < 0$ el numerador es exactamente $\\sen(x - x) = \\sen(0) = 0$ mientras el denominador $x^2 > 0$ es distinto de cero. El cociente es idénticamente $0$ en $(-\\infty; 0)$, por eso su límite vale $0$.',
            votes: 22,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $-12\\sqrt{3}$; b) $\\nexists$; c) $\\nexists$; d) $\\nexists$; e) $0$; f) $\\ln a$; g) $e^6$; h) $0$; i) $1/2$; j) $e^{-4/3}$; k) $2/3$; l) $0$; m) $-\\sen a$; n) $0$; o) $\\nexists$.',
      katex:
        'a)\\,-12\\sqrt{3} \\; ; \\; b,c,d,o)\\,\\nexists \\; ; \\; e,h,l,n)\\,0 \\; ; \\; f)\\,\\ln a \\; ; \\; g)\\,e^6 \\; ; \\; i)\\,\\frac{1}{2} \\; ; \\; j)\\,e^{-4/3} \\; ; \\; k)\\,\\frac{2}{3} \\; ; \\; m)\\,-\\sen a',
    },
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 31: INFINITÉSIMOS SIMULTÁNEOS Y COMPARACIÓN
  // =========================================================================
  {
    id: 'am1-tp2-31',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 31,
    title: 'Problema 31: Infinitésimos Simultáneos y Comparación de Órdenes',
    shortTitle: 'Infinitésimos simultáneos y comparación',
    shortSummary:
      'Hallar los puntos (finitos o ∞) donde α(x) y β(x) son infinitésimos simultáneos y comparar sus órdenes mediante el límite del cociente.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 31 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Infinitésimos Simultáneos', 'Orden de Infinitésimos', 'Infinitésimos Equivalentes'],
    statement: `Determinar para qué valores de la variable independiente las siguientes expresiones dadas en cada caso son infinitésimos simultáneos. En dichos casos compararlos.

a) $\\alpha(x) = \\cos x \\quad \\text{y} \\quad \\beta(x) = \\frac{\\pi}{2} - x$

b) $\\alpha(x) = 1 - \\tg x \\quad \\text{y} \\quad \\beta(x) = x - \\frac{\\pi}{4}$

c) $\\alpha(x) = \\frac{1}{x^2 + 3x - 2} \\quad \\text{y} \\quad \\beta(x) = \\frac{2}{4x^3 + x^2 - x + 3}$

d) $\\alpha(x) = \\sen(x - 1) \\quad \\text{y} \\quad \\beta(x) = |x - 1|$`,
    initialData: [
      {
        label: 'Definición de infinitésimo simultáneo',
        symbol: '\\lim_{x \\to x_0} \\alpha(x) = \\lim_{x \\to x_0} \\beta(x) = 0',
        value: 'x_0 \\text{ común}',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Solo tiene sentido comparar dos infinitésimos en el mismo punto $x_0$ (finito o $\\infty$) donde ambos tiendan simultáneamente a $0$.',
        mentionInStatement: 'infinitésimos simultáneos',
      },
      {
        label: 'Criterio de comparación',
        symbol: '\\lim_{x \\to x_0} \\frac{\\alpha(x)}{\\beta(x)}',
        value: '1, \\; k \\ne 0, \\; 0, \\; \\infty \\text{ o } \\nexists',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Según valga $1$ (equivalentes), $k \\ne 0$ (mismo orden), $0$ ($\\alpha$ de orden superior), $\\infty$ ($\\beta$ de orden superior) o no exista (no comparables).',
        mentionInStatement: 'compararlos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Comparación de Infinitésimos en a) x₀ = π/2 y d) x₀ = 1',
      subtitle: 'a) cos(x)/(π/2 − x) → 1 (equivalentes); d) sen(x−1)/|x−1| salta de −1 a +1',
      xLabel: 'x',
      yLabel: 'Cociente α/β',
      xRange: [0.2, 2.5],
      yRange: [-1.8, 2.0],
      probeInitial: 1.4,
      curves: [
        {
          id: 'cociente-a',
          label: 'a) cos(x) / (π/2 - x) → 1 en π/2',
          expr: 'abs(x - PI/2) > 0.01 ? cos(x)/(PI/2 - x) : NaN',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'cociente-d',
          label: 'd) sen(x - 1) / |x - 1| (salto en 1)',
          expr: 'abs(x - 1) > 0.01 ? sin(x - 1)/abs(x - 1) : NaN',
          color: '#f87171',
          dashed: true,
          lineWidth: 2.2,
        },
      ],
      limitConfig: {
        x0: Math.PI / 2,
        limitValue: 1,
        epsilon: 0.2,
        deltaInitial: 0.3,
        showEpsilonDelta: false,
        expr: 'abs(x - PI/2) > 0.01 ? cos(x)/(PI/2 - x) : NaN',
      },
      points: [
        { x: Math.PI / 2, y: 1, label: 'a): (π/2; 1)', style: 'open', color: '#38bdf8' },
        { x: 1, y: 1, label: 'd⁺: (1; 1)', style: 'open', color: '#f87171' },
        { x: 1, y: -1, label: 'd⁻: (1; -1)', style: 'open', color: '#f87171' },
      ],
    },
    strategy: {
      phenomenon:
        'Determinación de los valores $x_0$ donde $\\alpha(x)$ y $\\beta(x)$ se anulan o tienden a $0$ simultáneamente, y clasificación por orden relativo mediante $\\lim_{x\\to x_0} \\frac{\\alpha(x)}{\\beta(x)}$.',
      referenceSystem:
        'Regla de comparación de cátedra UTN FRBA (Página 6 del Resumen): $L = 1$ (equivalentes), $L = k \\ne 0$ (mismo orden), $L = 0$ ($\\alpha$ superior a $\\beta$), $L = \\infty$ ($\\beta$ superior a $\\alpha$), $\\nexists L$ (no comparables).',
      roadmap:
        'Igualar a cero la expresión más simple en a), b), d) y verificar si la otra también se anula $\\to$ analizar $x \\to \\infty$ en c) $\\to$ calcular el cociente usando cambios de variable e identidades trigonométricas (sin derivar).',
    },
    glossary: [
      {
        symbol: '\\alpha \\sim \\beta',
        name: 'Infinitésimos equivalentes',
        description: 'Infinitésimos simultáneos cuyo cociente tiende exactamente a 1.',
        value: '\\lim \\frac{\\alpha}{\\beta} = 1',
        colorKey: 'velocity',
        status: 'Constante física',
      },
      {
        symbol: '\\text{Mismo orden}',
        name: 'Infinitésimos del mismo orden',
        description: 'Cociente finito k ≠ 0 (no necesariamente igual a 1).',
        value: '\\lim \\frac{\\alpha}{\\beta} = k \\ne 0',
        colorKey: 'distance',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): cos(x) y π/2 − x',
        questionPrompt: 'Hallar dónde son infinitésimos simultáneos y compararlos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Valor Común x = π/2 y Cambio de Variable',
            explanation:
              'La función $\\beta(x) = \\frac{\\pi}{2} - x$ tiende a $0$ únicamente para $x \\to \\frac{\\pi}{2}$, donde también $\\alpha(\\pi/2) = \\cos(\\pi/2) = 0$. Hacemos $u = \\frac{\\pi}{2} - x \\to 0$ y usamos $\\cos\\left(\\frac{\\pi}{2} - u\\right) = \\sen u$:',
            formulaKatex:
              '\\lim_{x \\to \\frac{\\pi}{2}} \\frac{\\cos x}{\\frac{\\pi}{2} - x} = \\lim_{u \\to 0} \\frac{\\cos\\left(\\frac{\\pi}{2} - u\\right)}{u} = \\lim_{u \\to 0} \\frac{\\sen u}{u} = 1',
            resultKatex: 'x = \\frac{\\pi}{2} \\; ; \\quad \\text{son infinitésimos equivalentes}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): 1 − tg(x) y x − π/4',
        questionPrompt: 'Hallar dónde son infinitésimos simultáneos y compararlos algebraicamente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Valor Común x = π/4 e Identidad de tg(π/4 + u)',
            explanation:
              'Se cumple $\\beta(x) = x - \\frac{\\pi}{4} \\to 0 \\iff x \\to \\frac{\\pi}{4}$, donde $\\alpha(\\pi/4) = 1 - \\tg(\\pi/4) = 0$. Para comparar, sea $u = x - \\frac{\\pi}{4} \\to 0$, es decir $x = \\frac{\\pi}{4} + u$. Con la identidad $\\tg\\left(\\frac{\\pi}{4} + u\\right) = \\frac{\\tg(\\pi/4) + \\tg u}{1 - \\tg(\\pi/4)\\tg u} = \\frac{1 + \\tg u}{1 - \\tg u}$:',
            formulaKatex:
              '1 - \\tg\\left(\\frac{\\pi}{4} + u\\right) = 1 - \\frac{1 + \\tg u}{1 - \\tg u} = \\frac{(1 - \\tg u) - (1 + \\tg u)}{1 - \\tg u} = \\frac{-2\\tg u}{1 - \\tg u}',
            substitutionKatex:
              '\\lim_{x \\to \\frac{\\pi}{4}} \\frac{1 - \\tg x}{x - \\frac{\\pi}{4}} = \\lim_{u \\to 0} \\frac{-2}{1 - \\tg u} \\cdot \\frac{\\tg u}{u} = \\frac{-2}{1 - 0} \\cdot 1 = -2 \\ne 0',
            resultKatex: 'x = \\frac{\\pi}{4} \\; ; \\quad \\text{son infinitésimos del mismo orden}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): 1/(x²+3x−2) y 2/(4x³+x²−x+3)',
        questionPrompt: 'Hallar dónde son infinitésimos simultáneos y compararlos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Infinitésimos Simultáneos en x → ∞',
            explanation:
              'Ningún $x$ finito anula estos cocientes porque sus numeradores son $1 \\ne 0$ y $2 \\ne 0$. En cambio, cuando $x \\to \\infty$ (tanto $+\\infty$ como $-\\infty$), ambos denominadores tienden a $\\infty$ y ambas funciones tienden a $0$. Evaluamos el cociente $\\frac{\\beta(x)}{\\alpha(x)}$:',
            formulaKatex:
              '\\lim_{x \\to \\infty} \\frac{\\beta(x)}{\\alpha(x)} = \\lim_{x \\to \\infty} \\frac{2(x^2 + 3x - 2)}{4x^3 + x^2 - x + 3} = \\lim_{x \\to \\infty} \\frac{2x^2\\left(1 + \\frac{3}{x} - \\frac{2}{x^2}\\right)}{x^3\\left(4 + \\frac{1}{x} - \\frac{1}{x^2} + \\frac{3}{x^3}\\right)} = 0',
            resultKatex: 'x \\to \\infty \\; ; \\quad \\beta(x) \\text{ es de orden superior a } \\alpha(x)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): sen(x − 1) y |x − 1|',
        questionPrompt: 'Hallar dónde son infinitésimos simultáneos y compararlos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Valor Común x = 1 y Laterales Distintos',
            explanation:
              'El módulo $\\beta(x) = |x - 1|$ tiende a $0$ únicamente para $x \\to 1$, donde $\\alpha(1) = \\sen(0) = 0$. Al calcular el cociente en $x \\to 1$ abrimos por laterales:',
            formulaKatex:
              '\\begin{aligned} \\lim_{x \\to 1^+} \\frac{\\sen(x - 1)}{|x - 1|} &= \\lim_{x \\to 1^+} \\frac{\\sen(x - 1)}{x - 1} = 1 \\\\ \\lim_{x \\to 1^-} \\frac{\\sen(x - 1)}{|x - 1|} &= \\lim_{x \\to 1^-} \\frac{\\sen(x - 1)}{-(x - 1)} = -1 \\end{aligned}',
            resultKatex: 'x = 1 \\; ; \\quad \\text{no se pueden comparar (no existe el límite del cociente)}',
            keyTakeaway:
              'Que dos funciones tiendan a cero simultáneamente no garantiza que sean comparables: si el cociente salta entre 1 y −1 en los laterales, no existe orden relativo bilateral.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Comparación de Infinitésimos',
      formula: '\\lim_{x\\to x_0}\\frac{\\alpha(x)}{\\beta(x)} = \\begin{cases} 1 & \\text{equivalentes} \\\\ k \\ne 0 & \\text{mismo orden} \\\\ 0 & \\alpha \\text{ orden superior} \\\\ \\infty & \\beta \\text{ orden superior} \\end{cases}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 26',
    },
    examTraps: [
      {
        title: 'Buscar únicamente valores finitos en el inciso c)',
        explanation:
          'Una fracción con numerador constante no se anula en ningún $x \\in \\R$, pero sí es un infinitésimo cuando $x \\to \\infty$ porque su denominador diverge a $\\infty$.',
        mistakeType: 'Omisión del Caso x → ∞',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el inciso b), la identidad $\\tg(\\alpha + \\beta) = \\frac{\\tg\\alpha + \\tg\\beta}{1 - \\tg\\alpha\\tg\\beta}$ (con el signo correcto de la fe de erratas del Resumen p. 6) resuelve el límite sin recurrir a herramientas adelantadas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-31',
        author: 'Matías O. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso a) también existen otros puntos donde $\\cos x = 0$, como $x = 3\\pi/2$?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, $\\cos x$ se anula en $x = \\frac{\\pi}{2} + k\\pi$, pero $\\beta(x) = \\frac{\\pi}{2} - x$ solo se anula en $x = \\frac{\\pi}{2}$. Para ser infinitésimos simultáneos, ambos deben tender a $0$ en el mismo punto.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $x = \\pi/2$, equivalentes; b) $x = \\pi/4$, mismo orden; c) $x \\to \\infty$, $\\beta(x)$ de orden superior a $\\alpha(x)$; d) $x = 1$, no se pueden comparar.',
      katex:
        'a)\\,x=\\frac{\\pi}{2} \\; (\\text{equiv.}) \\; ; \\quad b)\\,x=\\frac{\\pi}{4} \\; (\\text{mismo orden}) \\; ; \\quad c)\\,x\\to\\infty \\; (\\beta \\text{ sup.}) \\; ; \\quad d)\\,x=1 \\; (\\text{no comparables})',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 32: PARÁMETRO a PARA INFINITÉSIMOS EQUIVALENTES
  // =========================================================================
  {
    id: 'am1-tp2-32',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 32,
    title: 'Problema 32: Determinación de Parámetro para Infinitésimos Equivalentes',
    shortTitle: 'Parámetro a para 1 − cos x ~ a·tg²x',
    shortSummary:
      'Hallar todos los puntos x₀ = 2kπ (k ∈ Z) donde 1 − cos x y a·tg²x son infinitésimos simultáneos y determinar a = 1/2 para que sean equivalentes.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 32 (Práctica 2)',
    difficulty: 'Típico de Parcial',
    tags: ['Infinitésimos Equivalentes', 'Parámetros', 'Identidades Trigonométricas'],
    statement: `Determinar el/los valor/es real/es de $a$ para que $\\varphi(x) = 1 - \\cos x$ y $\\mu(x) = a \\cdot \\tg^2 x$ sean infinitésimos equivalentes.`,
    initialData: [
      {
        label: 'Primer infinitésimo',
        symbol: '\\varphi(x)',
        value: '1 - \\cos x',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Se anula cuando $\\cos x = 1$, es decir en toda la familia de puntos $x_0 = 2k\\pi$ ($k \\in \\Z$).',
        mentionInStatement: '\\varphi(x) = 1 - \\cos x',
      },
      {
        label: 'Segundo infinitésimo',
        symbol: '\\mu(x)',
        value: 'a \\cdot \\tg^2 x',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'También se anula en $x_0 = 2k\\pi$ para todo $a \\in \\R$; para que exista equivalencia se requiere además $a \\ne 0$ y cociente límite $1$.',
        mentionInStatement: '\\mu(x) = a \\cdot \\tg^2 x',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Equivalencia de φ(x) = 1 − cos x y μ(x) = (1/2) tg²x en x₀ = 0',
      subtitle: 'Ambas curvas se tocan tangencialmente en x = 0 y su cociente tiende a 1',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.1, 1.1],
      yRange: [-0.2, 1.5],
      probeInitial: 0.3,
      curves: [
        {
          id: 'phi-curva',
          label: 'φ(x) = 1 - cos(x)',
          expr: '1 - cos(x)',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'mu-curva',
          label: 'μ(x) = (1/2) tg²(x)',
          expr: '0.5 * tan(x) * tan(x)',
          color: '#34d399',
          dashed: true,
          lineWidth: 2.3,
        },
        {
          id: 'cociente-phi-mu',
          label: 'φ(x) / μ(x) → 1',
          expr: 'abs(x) > 0.01 ? (1 - cos(x)) / (0.5 * tan(x) * tan(x)) : NaN',
          color: '#fbbf24',
          lineWidth: 2,
        },
      ],
      limitConfig: {
        x0: 0,
        limitValue: 1,
        epsilon: 0.15,
        deltaInitial: 0.3,
        showEpsilonDelta: false,
        expr: 'abs(x) > 0.01 ? (1 - cos(x)) / (0.5 * tan(x) * tan(x)) : NaN',
      },
      points: [
        { x: 0, y: 0, label: '(0; 0) cero común', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 1, label: 'Cociente → 1', style: 'open', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Determinación de todos los puntos $x_0$ donde dos funciones son infinitésimos simultáneos y ajuste del parámetro real $a$ para forzar equivalencia ($\\lim \\frac{\\varphi(x)}{\\mu(x)} = 1$).',
      referenceSystem:
        'Conjunto de ceros periódicos $x_0 = 2k\\pi$ ($k \\in \\Z$) con cambio de variable $u = x - 2k\\pi \\to 0$ e identidad pitagórica $1 - \\cos^2 u = \\sen^2 u$.',
      roadmap:
        'Hallar todos los $x_0$ donde $\\varphi(x_0) = \\mu(x_0) = 0$ $\\to$ trasladar al origen con $u = x - 2k\\pi$ $\\to$ simplificar $\\frac{1 - \\cos u}{a\\tg^2 u}$ multiplicando por $1 + \\cos u$ $\\to$ igualar el límite a $1$ y despejar $a$.',
    },
    glossary: [
      {
        symbol: 'x_0',
        name: 'Puntos de infinitésimo simultáneo',
        description: 'Raíces comunes de 1 − cos x = 0 y tg(x) = 0.',
        value: '2k\\pi \\; (k \\in \\Z)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'a',
        name: 'Parámetro de equivalencia',
        description: 'Único valor real que hace lim φ(x)/μ(x) = 1.',
        value: '\\frac{1}{2}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Puntos donde φ(x) y μ(x) son Infinitésimos Simultáneos',
        explanation:
          'Buscamos todos los valores $x_0 \\in \\R$ para los cuales $\\lim_{x \\to x_0} \\varphi(x) = 0$ y $\\lim_{x \\to x_0} \\mu(x) = 0$ simultáneamente:',
        formulaKatex:
          '\\varphi(x_0) = 0 \\iff 1 - \\cos x_0 = 0 \\iff \\cos x_0 = 1 \\iff x_0 = 2k\\pi \\quad (k \\in \\Z)',
        substitutionKatex:
          '\\text{En } x_0 = 2k\\pi: \\quad \\tg(2k\\pi) = 0 \\implies \\mu(2k\\pi) = a \\cdot 0^2 = 0 \\quad (\\forall a \\in \\R)',
        resultKatex: '\\text{Son infinitésimos simultáneos para } x_0 = 2k\\pi \\; (k \\in \\Z)',
      },
      {
        stepNumber: 2,
        title: 'Reducción del Cociente mediante Identidades Trigonométricas',
        explanation:
          'Sea $u = x - 2k\\pi \\to 0$. Por periodicidad de período $2\\pi$, $\\cos(2k\\pi + u) = \\cos u$ y $\\tg(2k\\pi + u) = \\tg u$. Para que exista el cociente $\\frac{\\varphi}{\\mu}$ se requiere $a \\ne 0$. Escribimos $\\tg^2 u = \\frac{\\sen^2 u}{\\cos^2 u}$ y multiplicamos numerador y denominador por $(1 + \\cos u)$:',
        formulaKatex:
          '\\frac{1 - \\cos u}{a \\tg^2 u} = \\frac{(1 - \\cos u)(1 + \\cos u)\\cos^2 u}{a\\,\\sen^2 u\\,(1 + \\cos u)} = \\frac{(1 - \\cos^2 u)\\cos^2 u}{a\\,\\sen^2 u\\,(1 + \\cos u)}',
        substitutionKatex:
          '= \\frac{\\sen^2 u \\cdot \\cos^2 u}{a\\,\\sen^2 u\\,(1 + \\cos u)} = \\frac{\\cos^2 u}{a\\,(1 + \\cos u)} \\quad (\\text{para } u \\ne m\\pi)',
        resultKatex: '\\frac{\\varphi(x)}{\\mu(x)} = \\frac{\\cos^2 u}{a\\,(1 + \\cos u)}',
      },
      {
        stepNumber: 3,
        title: 'Condición de Equivalencia y Despeje de a',
        explanation:
          'Tomamos el límite cuando $u \\to 0$ (donde $\\cos u \\to 1$) e igualamos el resultado a $1$, que es la condición necesaria y suficiente para que $\\varphi$ y $\\mu$ sean infinitésimos equivalentes:',
        formulaKatex:
          '\\lim_{x \\to 2k\\pi} \\frac{1 - \\cos x}{a\\,\\tg^2 x} = \\lim_{u \\to 0} \\frac{\\cos^2 u}{a\\,(1 + \\cos u)} = \\frac{1^2}{a\\,(1 + 1)} = \\frac{1}{2a}',
        substitutionKatex: '\\frac{1}{2a} = 1 \\iff a = \\frac{1}{2}',
        resultKatex: 'a = \\frac{1}{2} \\quad \\text{para } x_0 = 2k\\pi \\; (k \\in \\Z)',
        keyTakeaway:
          'De aquí surge el infinitésimo equivalente clásico de tabla para u → 0: 1 − cos(u) ~ u²/2 ~ (tg² u)/2.',
      },
    ],
    referenceFormula: {
      title: 'Infinitésimos Equivalentes Trigonométricos',
      formula: '1 - \\cos(u) = \\frac{\\sen^2(u)}{1 + \\cos(u)} \\sim \\frac{u^2}{2} \\quad (u \\to 0)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 6 de 26',
    },
    examTraps: [
      {
        title: 'Responder a = 1/2 sin indicar para qué valores de x₀ ocurre',
        explanation:
          'La equivalencia no vale en cualquier punto ni solo en $x_0 = 0$: ocurre en toda la familia periódica $x_0 = 2k\\pi$ ($k \\in \\Z$). En cambio en $x = (2k+1)\\pi$, $\\tg(x)=0$ pero $1-\\cos x = 2 \\ne 0$.',
        mistakeType: 'Respuesta Incompleta',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Multiplicar por $(1 + \\cos u)$ para convertir $1 - \\cos u$ en $\\frac{\\sen^2 u}{1 + \\cos u}$ es la técnica estándar más limpia de TP 2 para simplificar expresiones con $1 - \\cos u$ y funciones trigonométricas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-32',
        author: 'Esteban L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿También se puede resolver usando $1 - \\cos x = 2\\sen^2(x/2)$?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: $\\frac{2\\sen^2(u/2)}{a\\tg^2 u} = \\frac{2}{4a}\\left(\\frac{\\sen(u/2)}{u/2}\\right)^2 \\left(\\frac{u}{\\tg u}\\right)^2 \\to \\frac{1}{2a} = 1 \\implies a = \\frac{1}{2}$. Ambas vías son 100% válidas en TP 2.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: '$a = \\frac{1}{2}$, siendo infinitésimos simultáneos equivalentes en $x_0 = 2k\\pi$ con $k \\in \\Z$.',
      katex: 'a = \\frac{1}{2} \\quad (\\text{para } x_0 = 2k\\pi, \\; k \\in \\Z)',
    },
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
