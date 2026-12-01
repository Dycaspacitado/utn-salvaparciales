import { Exercise } from '@/types/exercise';

export const AM1_TP8_S2_EXERCISES: Exercise[] = [
  {
    id: 'am1-tp8-13',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 13,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 13 (Práctica 8)',
    title: 'Límite de sucesión, infinitésimo por acotada y teorema de intercalación',
    statement: `Sea $(a_n)$ con $a_n = n \\cdot 2^{-n}$:
a) Calcular: $\\lim_{n \\to \\infty} a_n \\;;\\; \\lim_{n \\to \\infty} (2a_n + 5)$
b) Sea $(b_n)_{n \\in \\N}$ tal que $|b_n| \\le 3$, hallar $\\lim_{n \\to \\infty} (a_n b_n)$
c) Sea $(c_n)_{n \\in \\N}$ tal que $a_n \\le c_n \\le \\frac{n^2 + n + 1}{2n^3 - 5}$, hallar $\\lim_{n \\to \\infty} (2 + c_n)$`,
    strategy: {
      phenomenon: 'La sucesión $a_n = \\frac{n}{2^n}$ tiende a $0$ porque el crecimiento exponencial de $2^n$ domina al polinómico de $n$. Esto convierte a $(a_n)$ en un infinitésimo útil tanto para anular sucesiones acotadas como para acorralar sucesiones mediante el teorema de intercalación (sándwich).',
      referenceSystem: 'Resultado previo $\\lim_{n\\to\\infty} \\frac{n^k}{a^n} = 0$ ($a > 1$), propiedad de infinitésimo por acotada, álgebra de límites finitos y teorema de intercalación.',
      roadmap: 'Calculamos $\\lim a_n = 0$ y $\\lim(2a_n + 5) = 5$ en $a)$ $\\rightarrow$ aplicamos infinitésimo por acotada en $b)$ $\\rightarrow$ verificamos los límites de ambos extremos de la desigualdad en $c)$ para aplicar sándwich y concluir $\\lim(2 + c_n) = 2$.',
    },
    initialData: [
      {
        label: 'Sucesión base',
        symbol: 'a_n',
        value: 'n / 2^n -> 0',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Al ser $a_n \\to 0$, $(a_n)$ es un infinitésimo que permite resolver los tres incisos.',
        mentionInStatement: 'a_n = n \\cdot 2^{-n}',
      },
      {
        label: 'Acotación de b_n',
        symbol: '|b_n|',
        value: '<= 3',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'No requiere conocer si $(b_n)$ converge ni oscila: basta con la cota uniforme $|b_n| \\le 3$.',
        mentionInStatement: '|b_n| \\le 3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Convergencia del infinitésimo aₙ = n / 2ⁿ hacia L = 0',
      subtitle: 'La sucesión crece hasta n = 1, 2 (a₁ = a₂ = 0.5) y luego decrece exponencialmente a 0',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 16],
      yRange: [-0.05, 0.65],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'n * pow(2, -n)',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 0,
      },
    },
    glossary: [
      {
        symbol: '0 \\times \\text{acotada}',
        name: 'Infinitésimo por acotada',
        value: '\\lim (a_n b_n) = 0',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'El producto de una sucesión con límite $0$ por cualquier sucesión acotada tiende a $0$.',
      },
    ],
    tags: ['Sucesiones', 'Infinitésimo por Acotada', 'Sándwich', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\lim_{n\\to\\infty} a_n$ y $\\lim_{n\\to\\infty}(2a_n + 5)$',
        questionPrompt: 'Calcular $\\lim_{n \\to \\infty} a_n$ y $\\lim_{n \\to \\infty} (2a_n + 5)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite de $a_n = \\frac{n}{2^n}$ y álgebra de límites',
            explanation: 'Por la propiedad de órdenes de infinitos vista en el Problema 6 ($\\lim_{n\\to\\infty} \\frac{n^k}{a^n} = 0$ con $k = 1 > 0$ y $a = 2 > 1$), resulta $\\lim_{n\\to\\infty} a_n = 0$. Luego, por álgebra de límites finitos, $\\lim_{n\\to\\infty}(2a_n + 5) = 2\\cdot 0 + 5 = 5$.',
            formulaKatex: '\\lim_{n \\to \\infty} \\frac{n}{2^n} = 0, \\qquad \\lim_{n \\to \\infty} (2a_n + 5) = 2(0) + 5 = 5',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\lim_{n\\to\\infty} (a_n b_n)$ con $|b_n| \\le 3$',
        questionPrompt: 'Hallar $\\lim_{n \\to \\infty} (a_n b_n)$ sabiendo que $|b_n| \\le 3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedad de infinitésimo por sucesión acotada',
            explanation: 'Aunque no sepamos si $(b_n)$ tiene límite (podría oscilar como $3(-1)^n$), como $|b_n| \\le 3$ se cumple $-3|a_n| \\le a_n b_n \\le 3|a_n|$ con $a_n \\to 0$.',
            theoremName: 'Propiedad de Infinitésimo por Acotada',
            hypotheses: [
              {
                label: 'Factor infinitésimo',
                conditionKatex: '\\lim_{n \\to \\infty} a_n = 0',
                verified: true,
                justification: 'Demostrado en el inciso a).',
              },
              {
                label: 'Factor acotado',
                conditionKatex: '\\exists\\,M = 3 > 0:\\; |b_n| \\le M \\;\\forall n \\in \\N',
                verified: true,
                justification: 'Dato explícito $|b_n| \\le 3$.',
              },
            ],
            formulaKatex: '0 \\le |a_n b_n| \\le 3|a_n| \\xrightarrow[n\\to\\infty]{} 0 \\implies \\lim_{n \\to \\infty} (a_n b_n) = 0',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\lim_{n\\to\\infty} (2 + c_n)$ por intercalación',
        questionPrompt: 'Hallar $\\lim_{n \\to \\infty} (2 + c_n)$ sabiendo que $a_n \\le c_n \\le \\frac{n^2 + n + 1}{2n^3 - 5}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite de las cotas y Teorema de Intercalación (Sándwich)',
            explanation: 'La cota inferior cumple $\\lim_{n\\to\\infty} a_n = 0$. Para la cota superior dividimos numerador y denominador por $n^3$, obteniendo límite $0$. Por el teorema de intercalación, $\\lim_{n\\to\\infty} c_n = 0$, y por suma de límites $\\lim_{n\\to\\infty}(2 + c_n) = 2$.',
            theoremName: 'Teorema de Intercalación (Sándwich)',
            hypotheses: [
              {
                label: 'Desigualdad para $n \\ge 2$',
                conditionKatex: 'a_n \\le c_n \\le \\frac{n^2 + n + 1}{2n^3 - 5}',
                verified: true,
                justification: 'Dada por hipótesis ($2n^3 - 5 > 0$ para todo $n \\ge 2$).',
              },
              {
                label: 'Igualdad de límites extremos',
                conditionKatex: '\\lim a_n = \\lim \\frac{n^2+n+1}{2n^3-5} = 0',
                verified: true,
                justification: '$\\lim \\frac{1/n + 1/n^2 + 1/n^3}{2 - 5/n^3} = \\frac{0}{2} = 0$.',
              },
            ],
            formulaKatex: '\\lim_{n \\to \\infty} c_n = 0 \\implies \\lim_{n \\to \\infty} (2 + c_n) = 2 + 0 = 2',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 0 y 5; b) 0; c) 2.',
      katex: 'a)\\; 0 \\text{ y } 5 \\quad | \\quad b)\\; 0 \\quad | \\quad c)\\; 2',
    },
    difficulty: 'Básico',
    examFrequency: '80% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'En $b)$ está terminantemente prohibido aplicar $\\lim(a_n b_n) = \\lim a_n \\cdot \\lim b_n$ porque no sabemos si $\\lim b_n$ existe: el argumento correcto es siempre infinitésimo por acotada.',
    },
    referenceFormula: {
      formula: '(\\lim a_n = 0 \\land |b_n| \\le M) \\implies \\lim(a_n b_n) = 0',
      title: 'Infinitésimo por Acotada y Sándwich',
      canonPage: 'Página 9 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Suponer que $\\lim b_n$ existe en el inciso b)',
        mistakeType: 'Error de Hipótesis',
        explanation: 'Escribir $\\lim(a_n b_n) = 0 \\cdot \\lim b_n = 0$ es incorrecto si $b_n = 3(-1)^n$ no tiene límite; la cota $|b_n| \\le 3$ permite acotar directamente $|a_n b_n| \\le 3|a_n|$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-13-1',
        author: 'Lucas Carrizo',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $c)$, ¿para $n = 1$ no queda $2n^3 - 5 = -3 < 0$?',
        votes: 11,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 10,
            timeAgo: 'hace 2 días',
            text: 'Sí, para $n = 1$ el denominador es negativo, pero los límites cuando $n \\to \\infty$ dependen solo de la cola de la sucesión ($n \\ge 2$, donde $2n^3 - 5 \\ge 11 > 0$).',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-14',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 14,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 14 (Práctica 8)',
    title: 'Límite de la sucesión geométrica qⁿ según el parámetro real q',
    statement: `a) Analizar la existencia de los siguientes límites:
a) $\\lim_{n \\to \\infty} 2^n$ | b) $\\lim_{n \\to \\infty} (1/2)^n$ | c) $\\lim_{n \\to \\infty} (-2)^n$
d) $\\lim_{n \\to \\infty} (-1/2)^n$ | e) $\\lim_{n \\to \\infty} 1^n$ | f) $\\lim_{n \\to \\infty} (-1)^n$
b) Analice la existencia del $\\lim_{n \\to \\infty} q^n \\quad \\forall q \\in \\R$ (el resultado de este límite se utilizará para estudiar la convergencia de la serie geométrica).`,
    strategy: {
      phenomenon: 'El comportamiento asintótico de $q^n$ se divide en cinco regímenes de $q \\in \\R$: crecimiento a $+\\infty$ ($q > 1$), constante $1$ ($q = 1$), convergencia a $0$ ($|q| < 1$), oscilación acotada ($q = -1$) y oscilación no acotada con signo alternado ($q < -1$).',
      referenceSystem: 'Definición de límite de sucesiones, desigualdad de Bernoulli $(1+h)^n \\ge 1 + nh$ para $q > 1$ y acotación $|q|^n = \\frac{1}{(1/|q|)^n} \\to 0$ para $0 < |q| < 1$.',
      roadmap: 'Analizamos los 6 casos particulares del cuadro en $a)$ $\\rightarrow$ generalizamos los 5 intervalos de $q \\in \\R$ en $b)$ destacando la tabla de clasificación necesaria para series geométricas.',
    },
    initialData: [
      {
        label: 'Región de convergencia a cero',
        symbol: '|q| < 1',
        value: 'lim q^n = 0',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Es la condición imprescindible (aunque sola sería necesaria, en geométricas también resulta suficiente) para que $\\sum a q^n$ converja.',
        mentionInStatement: '\\lim_{n \\to \\infty} q^n',
      },
      {
        label: 'Casos oscilantes (q <= -1)',
        symbol: '(-1)^n, (-2)^n',
        value: 'No existe el límite',
        unit: '',
        colorKey: 'acceleration',
        whyThisData: 'Alternan de signo en pares e impares, por lo que dos subsucesiones tienen distinto comportamiento.',
        mentionInStatement: '(-2)^n',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sucesión geométrica oscilante convergente (-1/2)ⁿ hacia L = 0',
      subtitle: 'Los términos pares (+) y los impares (-) convergen ambos al límite 0 cuando |q| < 1',
      xLabel: 'n',
      yLabel: 'qⁿ',
      xRange: [0.5, 13],
      yRange: [-0.65, 0.45],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow(-0.5, n)',
        nMin: 1,
        nMax: 12,
        initialN: 10,
        limitL: 0,
      },
    },
    glossary: [
      {
        symbol: 'q^n',
        name: 'Sucesión geométrica de razón q',
        value: '0 \\text{ si } |q| < 1',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Converge exclusivamente para $q \\in (-1; 1]$ ($0$ si $|q|<1$, $1$ si $q=1$).',
      },
    ],
    tags: ['Sucesión Geométrica', 'Existencia de Límite', 'Parámetro q', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) Análisis de los seis límites particulares a)–f)',
        questionPrompt: 'Analizar la existencia de los límites $2^n, (1/2)^n, (-2)^n, (-1/2)^n, 1^n$ y $(-1)^n$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación individual de los 6 casos',
            explanation: 'Notamos en particular el caso c) $(-2)^n$: aunque la sección Respuestas de la guía anota brevemente «$\\infty$» (aludiendo a $|(-2)^n| \\to +\\infty$), en sentido estricto $\\lim_{n\\to\\infty}(-2)^n$ NO existe ni finito ni infinito con signo definido, porque la subsucesión par tiende a $+\\infty$ y la impar a $-\\infty$.',
            formulaKatex: '\\begin{array}{c|c|c} \\text{Sucesión} & \\text{Límite } (n\\to\\infty) & \\text{Clasificación} \\\\ \\hline a)\\; 2^n & +\\infty & \\text{Divergente a } +\\infty \\\\ b)\\; (1/2)^n & 0 & \\text{Convergente a } 0 \\\\ c)\\; (-2)^n & \\nexists\\; (|(-2)^n|\\to+\\infty) & \\text{Oscilante no acotada} \\\\ d)\\; (-1/2)^n & 0 & \\text{Convergente a } 0 \\\\ e)\\; 1^n & 1 & \\text{Convergente a } 1 \\\\ f)\\; (-1)^n & \\nexists & \\text{Oscilante acotada } (\\pm 1) \\end{array}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) Análisis completo de $\\lim_{n \\to \\infty} q^n$ para todo $q \\in \\R$',
        questionPrompt: 'Analizar la existencia de $\\lim_{n \\to \\infty} q^n$ para todo $q \\in \\R$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Clasificación en los cinco casos reales de $q$',
            explanation: 'Separamos $q > 1$ (usando Bernoulli $q^n = (1+h)^n \\ge 1+nh \\to +\\infty$), $q = 1$, $|q| < 1$ (para $q = 0$ es $0$; para $0 < |q| < 1$, $1/|q| > 1 \\implies |q|^n = \\frac{1}{(1/|q|)^n} \\to 0$), $q = -1$ y $q < -1$.',
            formulaKatex: '\\lim_{n \\to \\infty} q^n = \\begin{cases} +\\infty & \\text{si } q > 1 \\text{ (diverge)} \\\\ 1 & \\text{si } q = 1 \\text{ (converge)} \\\\ 0 & \\text{si } |q| < 1 \\text{ (converge)} \\\\ \\nexists & \\text{si } q = -1 \\text{ (oscila entre } -1 \\text{ y } 1\\text{)} \\\\ \\nexists & \\text{si } q < -1 \\text{ (oscila con } |q|^n \\to +\\infty\\text{)} \\end{cases}',
            keyTakeaway: 'Por lo tanto, $\\lim_{n\\to\\infty} q^n$ existe finito si y solo si $q \\in (-1; 1]$, y vale $0$ únicamente para $|q| < 1$.',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) a) +infinito, b) 0, c) no existe (oscila no acotada), d) 0, e) 1, f) no existe (oscila). b) Converge a 0 si |q| < 1, a 1 si q = 1; diverge a +infinito si q > 1; oscila (no existe) si q <= -1.',
      katex: 'a)\\; +\\infty,\\; 0,\\; \\nexists,\\; 0,\\; 1,\\; \\nexists \\qquad | \\qquad b)\\; \\exists\\text{ finito } \\lim q^n \\iff q \\in (-1; 1]',
    },
    difficulty: 'Básico',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Recordá la diferencia precisa entre $q \\in (-1; 1]$ (donde la sucesión $q^n$ converge) y $|q| < 1$ (donde la serie geométrica $\\sum q^n$ converge): en $q = 1$, la sucesión $1^n \\to 1$, pero como $1 \\ne 0$, la serie $\\sum 1^n$ diverge.',
    },
    referenceFormula: {
      formula: '\\lim_{n \\to \\infty} q^n = 0 \\iff |q| < 1',
      title: 'Límite de la Sucesión Geométrica',
      canonPage: 'Página 11 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Escribir $\\lim (-2)^n = -\\infty$ o $+\\infty$ en vez de oscilante',
        mistakeType: 'Error de Clasificación',
        explanation: 'Para $n$ par vale $2^n \\to +\\infty$ y para $n$ impar vale $-2^n \\to -\\infty$, de modo que el límite no existe; la guía anota $\\infty$ en alusión al módulo $|(-2)^n| \\to +\\infty$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-14-1',
        author: 'Paula Giménez',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo justifico formalmente que si $0 < |q| < 1$ entonces $q^n \\to 0$?',
        votes: 13,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 2 días',
            text: 'Escribí $|q| = \\frac{1}{1 + h}$ con $h > 0$. Por desigualdad de Bernoulli $(1+h)^n \\ge 1 + nh > nh$, luego $0 \\le |q^n| < \\frac{1}{nh} \\to 0$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-15',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 15,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 15 (Práctica 8)',
    title: 'Definición de convergencia mediante sumas parciales y series telescópicas',
    statement: `Dada la serie $\\sum_{n=1}^{\\infty} \\frac{1}{n(n+1)}$:
a) Determinar la sucesión de sumas parciales recurriendo a la descomposición en fracciones simples.
b) Calcular, aplicando la definición, si existe, la suma de la serie dada.
c) Utilizando la misma línea de razonamientos de a) y b), probar que $\\sum_{n=1}^{\\infty} \\ln\\left(1 + \\frac{1}{n}\\right)$ es divergente.`,
    strategy: {
      phenomenon: 'Por definición, la convergencia de una serie $\\sum a_n$ equivale a la existencia del límite finito de su sucesión de sumas parciales $S_n = \\sum_{k=1}^n a_k$. En las series telescópicas de forma $\\sum (b_k - b_{k+1})$, los términos intermedios se cancelan en cadena dejando una fórmula cerrada para $S_n$.',
      referenceSystem: 'Definición $S = \\lim_{n\\to\\infty} S_n$, descomposición en fracciones simples $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$ y propiedad $\\ln\\left(1 + \\frac{1}{k}\\right) = \\ln(k+1) - \\ln k$.',
      roadmap: 'Calculamos $S_n = 1 - \\frac{1}{n+1}$ cancelando términos en $a)$ $\\rightarrow$ tomamos $\\lim_{n\\to\\infty} S_n = 1$ en $b)$ $\\rightarrow$ escribimos la suma parcial telescópica $\\ln(n+1)$ en $c)$ y probamos que diverge a $+\\infty$.',
    },
    initialData: [
      {
        label: 'Descomposición telescópica',
        symbol: 'a_k',
        value: '1/k - 1/(k+1)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Permite colapsar la suma parcial de $n$ términos en apenas el primero y el último.',
        mentionInStatement: 'fracciones simples',
      },
      {
        label: 'Identidad logarítmica en c)',
        symbol: '\\ln(1 + 1/k)',
        value: 'ln(k + 1) - ln(k)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Muestra que aunque el término general tiende a $\\ln(1) = 0$, la suma parcial $\\ln(n+1)$ crece sin cota.',
        mentionInStatement: '\\ln\\left(1 + \\frac{1}{n}\\right)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sumas parciales Sₙ = 1 - 1/(n+1) de la serie telescópica ∑ 1/[n(n+1)]',
      subtitle: 'Los términos aₙ = 1/[n(n+1)] decrecen rápidamente y Sₙ converge monótonamente a S = 1',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [0.5, 16],
      yRange: [0, 1.15],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '1 / (n * (n + 1))',
        partialSumExpr: '1 - 1 / (n + 1)',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 1,
      },
    },
    glossary: [
      {
        symbol: 'S_n = b_1 - b_{n+1}',
        name: 'Suma parcial telescópica',
        value: 'S = b_1 - \\lim b_{n+1}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'La serie telescópica converge si y solo si existe el límite finito $\\lim_{n\\to\\infty} b_{n+1}$.',
      },
    ],
    tags: ['Series Telescópicas', 'Sumas Parciales', 'Definición', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) Sucesión de sumas parciales $S_n$',
        questionPrompt: 'Determinar $S_n$ usando fracciones simples.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición y cancelación telescópica',
            explanation: 'Descomponemos $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$. Al sumar desde $k = 1$ hasta $k = n$ se cancelan todos los términos intermedios.',
            formulaKatex: 'S_n = \\sum_{k=1}^{n} \\left(\\frac{1}{k} - \\frac{1}{k+1}\\right) = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{n} - \\frac{1}{n+1}\\right) = 1 - \\frac{1}{n + 1} \\quad \\forall n \\in \\N',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) Suma de la serie por definición',
        questionPrompt: 'Calcular la suma de la serie aplicando la definición.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite de la sucesión de sumas parciales',
            explanation: 'Aplicamos la definición de suma de una serie numérica tomando el límite cuando $n \\to \\infty$.',
            theoremName: 'Definición de Convergencia de Serie Telescópica',
            hypotheses: [
              {
                label: 'Expresión cerrada de $S_n$',
                conditionKatex: 'S_n = 1 - \\frac{1}{n+1} \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Obtenida por cancelación telescópica en el inciso a).',
              },
            ],
            formulaKatex: 'S = \\lim_{n \\to \\infty} S_n = \\lim_{n \\to \\infty} \\left(1 - \\frac{1}{n + 1}\\right) = 1 \\implies \\text{la serie converge a } S = 1',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) Divergencia de $\\sum_{n=1}^{\\infty} \\ln\\left(1 + \\frac{1}{n}\\right)$',
        questionPrompt: 'Probar que $\\sum_{n=1}^{\\infty} \\ln\\left(1 + \\frac{1}{n}\\right)$ es divergente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Telescopía logarítmica y límite de $S_n$',
            explanation: 'Reescribimos $\\ln\\left(1 + \\frac{1}{k}\\right) = \\ln\\left(\\frac{k+1}{k}\\right) = \\ln(k+1) - \\ln k$. Al sumar hasta $n$, colapsa dejando $\\ln(n+1) - \\ln 1 = \\ln(n+1)$, que tiende a $+\\infty$.',
            formulaKatex: 'S_n = \\sum_{k=1}^n \\big(\\ln(k+1) - \\ln k\\big) = \\ln(n + 1) - \\ln 1 = \\ln(n + 1) \\xrightarrow[n\\to\\infty]{} +\\infty',
            keyTakeaway: 'Como $\\lim_{n\\to\\infty} S_n = +\\infty$, la serie diverge (a pesar de que su término general $\\ln(1+1/n)$ tiende a $0$).',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) S_n = 1 - 1/(n+1); b) Converge a S = 1; c) S_n = ln(n+1) -> +infinito, por lo tanto diverge.',
      katex: 'a)\\; S_n = 1 - \\frac{1}{n + 1} \\quad | \\quad b)\\; S = 1 \\quad | \\quad c)\\; S_n = \\ln(n + 1) \\to +\\infty \\;\\;(\\text{diverge})',
    },
    difficulty: 'Básico',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'El inciso $c)$ demuestra por qué $\\lim a_n = 0$ es condición NECESARIA pero NO suficiente: $\\ln(1+1/n) \\to 0$ y sin embargo su suma parcial $\\ln(n+1)$ crece hasta $+\\infty$.',
    },
    referenceFormula: {
      formula: 'S = \\lim_{n \\to \\infty} S_n = \\lim_{n \\to \\infty} \\sum_{k=1}^n a_k',
      title: 'Definición de Convergencia por Sumas Parciales',
      canonPage: 'Página 11 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Concluir que $\\sum \\ln(1 + 1/n)$ converge porque $\\ln(1 + 1/n) \\to 0$',
        mistakeType: 'Error en Condición Necesaria',
        explanation: 'Que $a_n \\to 0$ nunca demuestra convergencia; solo permite seguir investigando con sumas parciales u otros criterios.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-15-1',
        author: 'Tomás Quiroga',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $c)$, ¿también se puede sumar diciendo $\\sum \\ln(\\frac{k+1}{k}) = \\ln\\prod \\frac{k+1}{k}$?',
        votes: 12,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 11,
            timeAgo: 'hace 2 días',
            text: 'Sí, para cada $S_n$ finito es exactamente lo mismo: $\\ln\\left(\\frac{2}{1}\\cdot\\frac{3}{2}\\cdots\\frac{n+1}{n}\\right) = \\ln(n+1) \\to +\\infty$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-16',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 16,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 16 (Práctica 8)',
    title: 'Convergencia y suma de series geométricas con índice inicial desplazado',
    statement: `Dadas las siguientes series geométricas, analizar si convergen, divergen u oscilan y, de ser posible, hallar su suma. Justificar.
a) $\\sum_{n=0}^{\\infty} \\frac{1}{3^n}$
b) $\\sum_{n=3}^{\\infty} 2\\left(\\frac{1}{4}\\right)^n$
c) $\\sum_{n=1}^{\\infty} (-7)$
d) $\\sum_{n=5}^{\\infty} (-1)^{n+1}$
e) $\\sum_{n=1}^{\\infty} 3\\left(\\frac{5}{2}\\right)^{n+1}$`,
    strategy: {
      phenomenon: 'Toda serie geométrica tiene la forma $\\sum_{n=n_0}^{\\infty} a \\cdot q^{n - n_0}$, donde $a$ es el PRIMER TÉRMINO (evaluado en $n = n_0$, NO necesariamente en $n = 0$) y $q$ es la razón constante. Converge si y solo si $|q| < 1$, con suma $\\frac{\\text{primer término}}{1 - q}$.',
      referenceSystem: 'Criterio de la serie geométrica: $|q| < 1 \\implies S = \\frac{a_0}{1 - q}$; $|q| \\ge 1$ (con $a_0 \\ne 0$) $\\implies$ diverge u oscila porque $a_n \\not\\to 0$.',
      roadmap: 'Identificamos primer término y razón $q$ en los 5 incisos $a)$–$e)$, aplicamos $|q| < 1$ para calcular la suma exacta en $a), b)$, y justificamos divergencia u oscilación mediante $S_N$ y condición necesaria en $c), d), e)$.',
    },
    initialData: [
      {
        label: 'Fórmula general con desplazamiento',
        symbol: 'S',
        value: 'primer_termino / (1 - q) si |q| < 1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'En $b)$ la suma arranca en $n = 3$, por lo que el primer término es $2(1/4)^3 = 1/32$ y no $2$.',
        mentionInStatement: '\\sum_{n=3}^{\\infty} 2\\left(\\frac{1}{4}\\right)^n',
      },
      {
        label: 'Criterio de no convergencia',
        symbol: '|q| >= 1',
        value: 'Diverge (q>=1) u oscila (q<=-1)',
        unit: '',
        colorKey: 'acceleration',
        whyThisData: 'Cubre los casos $c)$ ($q=1$, término $-7$), $d)$ ($q=-1$) y $e)$ ($q=5/2 > 1$).',
        mentionInStatement: 'convergen, divergen u oscilan',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie geométrica ∑ 1/3ⁿ (n ≥ 0) convergente a S = 3/2',
      subtitle: 'Las sumas parciales Sₙ se acercan geométricamente a 1.5 conforme los términos (1/3)ⁿ caen a 0',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [-0.5, 11],
      yRange: [0, 1.7],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(1/3, n)',
        partialSumExpr: '1.5 * (1 - pow(1/3, n + 1))',
        nMin: 0,
        nMax: 10,
        initialN: 8,
        limitL: 1.5,
      },
    },
    glossary: [
      {
        symbol: '\\frac{a_{\\text{inicial}}}{1 - q}',
        name: 'Suma geométrica desplazada',
        value: '|q| < 1',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Fórmula universal válida cualquiera sea el índice inicial $n_0$ de la sumatoria.',
      },
    ],
    tags: ['Serie Geométrica', 'Índice Desplazado', 'Oscilante', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\sum_{n=0}^{\\infty} \\frac{1}{3^n}$',
        questionPrompt: 'Analizar convergencia y suma de $\\sum_{n=0}^{\\infty} \\frac{1}{3^n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Serie geométrica con $a = 1$ y $q = \\frac{1}{3}$',
            explanation: 'Como $|q| = \\frac{1}{3} < 1$, la serie converge.',
            theoremName: 'Criterio de la Serie Geométrica',
            hypotheses: [
              {
                label: 'Razón en $(-1; 1)$',
                conditionKatex: '|q| = \\left|\\frac{1}{3}\\right| < 1',
                verified: true,
                justification: 'La razón $\\frac{1}{3}$ tiene módulo estrictamente menor que $1$.',
              },
            ],
            formulaKatex: 'S = \\frac{a}{1 - q} = \\frac{1}{1 - 1/3} = \\frac{3}{2}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\sum_{n=3}^{\\infty} 2\\left(\\frac{1}{4}\\right)^n$',
        questionPrompt: 'Analizar convergencia y suma de $\\sum_{n=3}^{\\infty} 2\\left(\\frac{1}{4}\\right)^n$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Índice inicial $n_0 = 3$: $a_{\\text{inicial}} = 2(1/4)^3 = \\frac{1}{32}$',
            explanation: 'Reindexando $k = n - 3$ queda $\\sum_{k=0}^\\infty \\frac{1}{32}\\left(\\frac{1}{4}\\right)^k$. Como $|q| = \\frac{1}{4} < 1$, converge.',
            formulaKatex: 'S = \\frac{2(1/4)^3}{1 - 1/4} = \\frac{2/64}{3/4} = \\frac{1/32}{3/4} = \\frac{1}{24}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\sum_{n=1}^{\\infty} (-7)$',
        questionPrompt: 'Analizar $\\sum_{n=1}^{\\infty} (-7)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Serie constante (razón $q = 1$, primer término $-7$)',
            explanation: 'La suma parcial $n$-ésima es $S_n = \\sum_{k=1}^n (-7) = -7n \\to -\\infty$ (también falla la condición necesaria: $\\lim (-7) = -7 \\ne 0$). Por lo tanto diverge a $-\\infty$.',
            formulaKatex: 'S_n = -7n \\xrightarrow[n\\to\\infty]{} -\\infty \\implies \\text{divergente a } -\\infty',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\sum_{n=5}^{\\infty} (-1)^{n+1}$',
        questionPrompt: 'Analizar $\\sum_{n=5}^{\\infty} (-1)^{n+1}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Serie geométrica oscilante ($q = -1$)',
            explanation: 'Los términos alternan $1, -1, 1, -1, \\dots$ ($\\lim a_n \\nexists$), por lo que las sumas parciales alternan entre $1$ (cantidad impar de términos) y $0$ (cantidad par de términos).',
            formulaKatex: 'S_n = \\begin{cases} 1 & \\text{si } n \\text{ es impar} \\\\ 0 & \\text{si } n \\text{ es par} \\end{cases} \\implies \\lim_{n \\to \\infty} S_n \\; \\nexists \\;\\;(\\text{oscilante})',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\sum_{n=1}^{\\infty} 3\\left(\\frac{5}{2}\\right)^{n+1}$',
        questionPrompt: 'Analizar $\\sum_{n=1}^{\\infty} 3\\left(\\frac{5}{2}\\right)^{n+1}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Razón $q = \\frac{5}{2} > 1$',
            explanation: 'Todos los términos son positivos y crecen sin cota ($\\lim_{n\\to\\infty} 3(5/2)^{n+1} = +\\infty \\ne 0$), por lo que $|q| = \\frac{5}{2} \\ge 1$ y la serie diverge a $+\\infty$.',
            formulaKatex: 'q = \\frac{5}{2} > 1 \\implies S_n \\xrightarrow[n\\to\\infty]{} +\\infty \\implies \\text{divergente}',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Converge a 3/2; b) Converge a 1/24; c) Divergente a -infinito; d) Oscilante; e) Divergente a +infinito.',
      katex: 'a)\\; S = \\frac{3}{2} \\quad | \\quad b)\\; S = \\frac{1}{24} \\quad | \\quad c)\\; \\text{DV } (-\\infty) \\quad | \\quad d)\\; \\text{Oscilante} \\quad | \\quad e)\\; \\text{DV } (+\\infty)',
    },
    difficulty: 'Básico',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Cuidado con la fórmula de un apunte que omite el primer término $a$ (escribiendo $\\frac{1}{1-q}$): siempre usá $S = \\frac{\\text{primer término}}{1 - q}$, especialmente cuando el índice empieza en $n = 3$ como en $b)$.',
    },
    referenceFormula: {
      formula: '\\sum_{n=n_0}^{\\infty} a q^{n - n_0} = \\frac{a}{1 - q} \\iff |q| < 1',
      title: 'Criterio y Suma de la Serie Geométrica',
      canonPage: 'Página 11 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Usar $a = 2$ en lugar de $a = 2(1/4)^3 = 1/32$ en el inciso b)',
        mistakeType: 'Error de Índice Inicial',
        explanation: 'Evaluar la suma geométrica como $\\frac{2}{1 - 1/4} = \\frac{8}{3}$ incluye los términos $n=0, 1, 2$ que no están en $\\sum_{n=3}^\\infty$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-16-1',
        author: 'Matías Rosales',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $b)$, ¿puedo calcular $\\sum_{n=0}^\\infty 2(1/4)^n$ y restar $n=0,1,2$?',
        votes: 14,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 2 días',
            text: 'Sí: $\\frac{8}{3} - (2 + \\frac{1}{2} + \\frac{1}{8}) = \\frac{8}{3} - \\frac{21}{8} = \\frac{1}{24}$, exactamente igual.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-17',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 17,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 17 (Práctica 8)',
    title: 'Series telescópicas y geométricas combinadas (definición y suma exacta)',
    statement: `Discutir la convergencia de las siguientes series numéricas usando la definición, series telescópicas o series geométricas. En el caso de que converjan determine sus sumas:
a) $\\sum_{n=1}^{\\infty} \\frac{1}{(2n - 1)(2n + 1)}$
b) $\\sum_{n=8}^{\\infty} \\frac{96}{2^{2n - 1}}$
c) $\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 2n}$
d) $\\sum_{n=1}^{\\infty} \\frac{2^n + (-3)^n}{6^n}$
e) $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n + 1} - \\sqrt{n}}{\\sqrt{n + n^2}}$
f) $\\sum_{n=1}^{\\infty} \\int_n^{n+1} e^{\\sqrt{x}}\\,dx$`,
    strategy: {
      phenomenon: 'Cinco de estas series colapsan exactamente mediante telescopía ($a, c, e$) o combinación de geométricas ($b, d$), mientras que en $f)$ la propiedad aditiva de la integral definida convierte la suma parcial en una única integral divergente.',
      referenceSystem: 'Fracciones simples telescópicas ($1/(n(n+2))$ tiene salto de $2$ índices!), álgebra de series geométricas convergentes y aditividad de la integral $\\sum_{k=1}^N \\int_k^{k+1} = \\int_1^{N+1}$.',
      roadmap: 'Calculamos cada inciso $a)$–$f)$ escribiendo explícitamente $S_N$ o separando geométricas convergentes, verificando en $c)$ la suma exacta $S = \\frac{3}{4}$ frente a la errata $1/2$ de las respuestas.',
    },
    initialData: [
      {
        label: 'Salto de paso 2 en c)',
        symbol: '\\frac{1}{n(n+2)}',
        value: '1/2 * (1/n - 1/(n+2))',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Al ser paso $2$, en $S_N$ sobreviven DOS términos iniciales ($1 + 1/2$) y dos finales.',
        mentionInStatement: '\\frac{1}{n^2 + 2n}',
      },
      {
        label: 'Racionalización en e)',
        symbol: '\\sqrt{n + n^2}',
        value: 'sqrt(n) * sqrt(n + 1)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Al dividir $(\\sqrt{n+1} - \\sqrt{n})$ por $\\sqrt{n}\\sqrt{n+1}$ se revela la telescópica $\\frac{1}{\\sqrt{n}} - \\frac{1}{\\sqrt{n+1}}$.',
        mentionInStatement: '\\sqrt{n + n^2}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sumas parciales de 17c) ∑ 1/(n² + 2n) convergiendo a S = 3/4 = 0.75',
      subtitle: 'Ya en n = 3 la suma parcial S₃ = 1/3 + 1/8 + 1/15 = 0.525 supera a 0.5, probando que S = 3/4',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [0.5, 16],
      yRange: [0, 0.9],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '1 / (n * n + 2 * n)',
        partialSumExpr: '0.5 * (1.5 - 1 / (n + 1) - 1 / (n + 2))',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 0.75,
      },
    },
    glossary: [
      {
        symbol: 'S_N = \\frac{3}{4} - \\dots',
        name: 'Telescópica de paso 2',
        value: 'S = 3/4',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
        description: 'Cuando la diferencia telescópica es $b_k - b_{k+2}$, quedan dos términos iniciales $b_1 + b_2$.',
      },
    ],
    tags: ['Telescópicas', 'Geométricas', 'Definición', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\sum_{n=1}^{\\infty} \\frac{1}{(2n - 1)(2n + 1)}$',
        questionPrompt: 'Discutir convergencia y suma de $\\sum_{n=1}^{\\infty} \\frac{1}{(2n - 1)(2n + 1)}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Telescópica vía fracciones simples',
            explanation: 'Descomponemos $\\frac{1}{(2k-1)(2k+1)} = \\frac{1}{2}\\left(\\frac{1}{2k-1} - \\frac{1}{2k+1}\\right)$ y sumamos hasta $N$.',
            formulaKatex: 'S_N = \\frac{1}{2}\\left(1 - \\frac{1}{2N + 1}\\right) \\xrightarrow[N\\to\\infty]{} \\frac{1}{2} \\implies \\text{converge a } S = \\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\sum_{n=8}^{\\infty} \\frac{96}{2^{2n - 1}}$',
        questionPrompt: 'Discutir convergencia y suma de $\\sum_{n=8}^{\\infty} \\frac{96}{2^{2n - 1}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reescritura como geométrica de razón $q = \\frac{1}{4}$',
            explanation: 'Como $\\frac{96}{2^{2n-1}} = \\frac{192}{4^n}$, tenemos una geométrica con $q = \\frac{1}{4}$ ($|q| < 1$) y primer término para $n = 8$ igual a $a_8 = \\frac{192}{4^8} = \\frac{3}{4^5} = \\frac{3}{1024}$.',
            formulaKatex: 'S = \\frac{3/1024}{1 - 1/4} = \\frac{3/1024}{3/4} = \\frac{1}{256}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 2n}$',
        questionPrompt: 'Discutir convergencia y suma de $\\sum_{n=1}^{\\infty} \\frac{1}{n^2 + 2n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Telescópica de paso 2 y fe de erratas de la Guía',
            explanation: 'Factorizamos $n^2 + 2n = n(n+2)$ y descomponemos $\\frac{1}{k(k+2)} = \\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k+2}\\right)$. Al cancelar en $S_N$ permanecen dos términos positivos iniciales ($k=1$ y $k=2$). Nota: la guía en Respuestas (p. 36) imprime erróneamente $1/2$, pero ya $S_3 = \\frac{1}{3} + \\frac{1}{8} + \\frac{1}{15} = 0{,}525 > 0{,}5$; la suma exacta es $\\frac{3}{4}$.',
            formulaKatex: 'S_N = \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{N + 1} - \\frac{1}{N + 2}\\right) \\xrightarrow[N\\to\\infty]{} \\frac{1}{2}\\cdot\\frac{3}{2} = \\frac{3}{4}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\sum_{n=1}^{\\infty} \\frac{2^n + (-3)^n}{6^n}$',
        questionPrompt: 'Discutir convergencia y suma de $\\sum_{n=1}^{\\infty} \\frac{2^n + (-3)^n}{6^n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Linealidad de dos geométricas convergentes',
            explanation: 'Separamos $\\frac{2^n + (-3)^n}{6^n} = \\left(\\frac{1}{3}\\right)^n + \\left(-\\frac{1}{2}\\right)^n$. Como ambas series geométricas tienen razón con módulo $< 1$, su suma también converge y es la suma de ambas sumas.',
            theoremName: 'Linealidad de Series Convergentes',
            hypotheses: [
              {
                label: 'Convergencia de cada sumando',
                conditionKatex: '|1/3| < 1 \\quad \\land \\quad |-1/2| < 1',
                verified: true,
                justification: 'Ambas son series geométricas convergentes desde $n = 1$.',
              },
            ],
            formulaKatex: 'S = \\frac{1/3}{1 - 1/3} + \\frac{-1/2}{1 - (-1/2)} = \\frac{1}{2} - \\frac{1}{3} = \\frac{1}{6}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n + 1} - \\sqrt{n}}{\\sqrt{n + n^2}}$',
        questionPrompt: 'Discutir convergencia y suma de $\\sum_{n=1}^{\\infty} \\frac{\\sqrt{n + 1} - \\sqrt{n}}{\\sqrt{n + n^2}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Separación en suma telescópica',
            explanation: 'Factorizamos $\\sqrt{n + n^2} = \\sqrt{n(n+1)} = \\sqrt{n}\\sqrt{n+1}$ y dividimos cada término del numerador.',
            formulaKatex: 'a_k = \\frac{\\sqrt{k+1} - \\sqrt{k}}{\\sqrt{k}\\sqrt{k+1}} = \\frac{1}{\\sqrt{k}} - \\frac{1}{\\sqrt{k+1}} \\implies S_N = 1 - \\frac{1}{\\sqrt{N+1}} \\xrightarrow[N\\to\\infty]{} 1',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f) $\\sum_{n=1}^{\\infty} \\int_n^{n+1} e^{\\sqrt{x}}\\,dx$',
        questionPrompt: 'Discutir la convergencia de $\\sum_{n=1}^{\\infty} \\int_n^{n+1} e^{\\sqrt{x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Condición necesaria y suma parcial aditiva',
            explanation: 'Para todo $x \\in [n; n+1]$ ($n \\ge 1$) se cumple $\\sqrt{x} \\ge 1 \\implies e^{\\sqrt{x}} \\ge e$, por lo que $a_n = \\int_n^{n+1} e^{\\sqrt{x}}\\,dx \\ge e \\cdot 1 = e > 0$. Como $\\lim_{n\\to\\infty} a_n \\ne 0$ (y además $S_N = \\int_1^{N+1} e^{\\sqrt{x}}\\,dx \\ge eN \\to +\\infty$), la serie diverge.',
            formulaKatex: 'a_n = \\int_n^{n+1} e^{\\sqrt{x}}\\,dx \\ge e > 0 \\implies S_N = \\int_1^{N+1} e^{\\sqrt{x}}\\,dx \\ge eN \\xrightarrow[N\\to\\infty]{} +\\infty \\;\\;(\\text{divergente})',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Converge a 1/2; b) Converge a 1/256; c) Converge a 3/4; d) Converge a 1/6; e) Converge a 1; f) Divergente.',
      katex: 'a)\\; \\frac{1}{2} \\quad | \\quad b)\\; \\frac{1}{256} \\quad | \\quad c)\\; \\frac{3}{4} \\quad | \\quad d)\\; \\frac{1}{6} \\quad | \\quad e)\\; 1 \\quad | \\quad f)\\; \\text{Divergente}',
    },
    difficulty: 'Intermedio',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'En $d)$ solo podés distribuir la suma $\\sum (u_n + v_n) = \\sum u_n + \\sum v_n$ después de verificar que AMBAS series convergen por separado; si una divergiera no podrías separar la suma sin chequear primero.',
    },
    referenceFormula: {
      formula: '\\sum_{k=1}^N (b_k - b_{k+2}) = b_1 + b_2 - b_{N+1} - b_{N+2}',
      title: 'Telescópica de Paso 2 y Linealidad',
      canonPage: 'Página 11 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Errata en Respuestas de la Guía para 17c) ($S = 1/2$)',
        mistakeType: 'Fe de Erratas Oficial',
        explanation: 'La sección Respuestas p. 36 imprime $S = 1/2$ por olvidar sumar $1/2$ dentro del paréntesis de $S_N = \\frac{1}{2}(1 + \\frac{1}{2} - \\frac{1}{N+1} - \\frac{1}{N+2})$; el valor exacto es $\\frac{3}{4}$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-17-1',
        author: 'Lucía Paredes',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $b)$, ¿cómo pasé de $2^{2n-1}$ a $4^n$?',
        votes: 10,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 9,
            timeAgo: 'hace 2 días',
            text: '$2^{2n-1} = \\frac{2^{2n}}{2} = \\frac{4^n}{2}$, entonces $\\frac{96}{4^n / 2} = \\frac{192}{4^n}$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-18',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 18,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 18 (Práctica 8)',
    title: 'Suma de series geométricas en función del parámetro x y dominio de convergencia',
    statement: `Sabiendo que $\\sum_{n=0}^{\\infty} q^n = \\frac{1}{1 - q}$ si $|q| < 1$, indicar cuál es la suma de las siguientes series y qué condición debe cumplir $x$:
a) $\\sum_{n=1}^{\\infty} \\left(-\\frac{1}{x}\\right)^n$
b) $\\sum_{n=2}^{\\infty} (-x)^{n - 1}$
c) $\\sum_{n=0}^{\\infty} x^{2n}$
d) $\\sum_{n=0}^{\\infty} (2x - 3)^n$`,
    strategy: {
      phenomenon: 'Cada serie depende de un parámetro real $x$ que fija simultáneamente la razón $q(x)$ y, cuando el índice inicial es $\\ge 1$, el primer término $a_0(x)$. El conjunto de convergencia se halla resolviendo $|q(x)| < 1$.',
      referenceSystem: 'Condición necesaria y suficiente $|q(x)| < 1$ para convergencia de la serie geométrica, junto con $S(x) = \\frac{\\text{primer término}}{1 - q(x)}$ (o restando los términos faltantes a $\\frac{1}{1 - q(x)}$).',
      roadmap: 'Identificamos razón $q(x)$ y primer término en los 4 incisos $a)$–$d)$, resolvemos $|q(x)| < 1$ para hallar el intervalo de convergencia en $x$ y simplificamos la expresión racional de $S(x)$.',
    },
    initialData: [
      {
        label: 'Condición geométrica',
        symbol: '|q(x)| < 1',
        value: 'Convergencia absoluta de la geométrica',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Equivale a $-1 < q(x) < 1$ (o $|1/x| < 1 \\iff |x| > 1$ en $a$).',
        mentionInStatement: 'si |q| < 1',
      },
      {
        label: 'Desplazamiento del índice',
        symbol: 'n = 1, 2',
        value: 'Restar términos faltantes o usar a_inicial/(1-q)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'En $a)$ y $b)$ la serie no arranca en $q^0 = 1$, sino en $q^1$.',
        mentionInStatement: '\\sum_{n=1}^{\\infty}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie geométrica ∑ (2x - 3)ⁿ evaluada en x = 1.25 (q = -0.5, S = 2/3)',
      subtitle: 'En x ∈ (1; 2) la razón q = 2x - 3 verifica |q| < 1 y las sumas parciales convergen a 1/(4 - 2x)',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [-0.5, 11],
      yRange: [-0.6, 1.15],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'pow(-0.5, n)',
        partialSumExpr: '(1 - pow(-0.5, n + 1)) / 1.5',
        nMin: 0,
        nMax: 10,
        initialN: 8,
        limitL: 0.6667,
      },
    },
    glossary: [
      {
        symbol: 'x \\in (1; 2)',
        name: 'Condición en d)',
        value: '|2x - 3| < 1',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Intervalo abierto donde la razón $q(x) = 2x - 3$ tiene módulo menor que $1$.',
      },
    ],
    tags: ['Serie Geométrica', 'Parámetro x', 'Dominio de Convergencia', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\sum_{n=1}^{\\infty} \\left(-\\frac{1}{x}\\right)^n$',
        questionPrompt: 'Determinar suma y condición sobre $x$ para $\\sum_{n=1}^{\\infty} \\left(-\\frac{1}{x}\\right)^n$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Razón $q = -\\frac{1}{x}$ e índice $n \\ge 1$',
            explanation: 'Con $x \\ne 0$, la razón es $q = -\\frac{1}{x}$ y el primer término ($n = 1$) es $-\\frac{1}{x}$. Converge si y solo si $\\left|-\\frac{1}{x}\\right| < 1 \\iff |x| > 1$.',
            theoremName: 'Criterio de la Serie Geométrica',
            hypotheses: [
              {
                label: 'Módulo de la razón $< 1$',
                conditionKatex: '\\left|-\\frac{1}{x}\\right| < 1 \\iff |x| > 1',
                verified: true,
                justification: 'Define la condición $x \\in (-\\infty; -1) \\cup (1; +\\infty)$.',
              },
            ],
            formulaKatex: 'S(x) = \\frac{-1/x}{1 - (-1/x)} = \\frac{-1/x}{(x + 1)/x} = \\frac{-1}{x + 1} \\qquad (|x| > 1)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\sum_{n=2}^{\\infty} (-x)^{n - 1}$',
        questionPrompt: 'Determinar suma y condición sobre $x$ para $\\sum_{n=2}^{\\infty} (-x)^{n - 1}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primer término $(-x)^{2-1} = -x$ y razón $q = -x$',
            explanation: 'Converge si y solo si $|-x| < 1 \\iff |x| < 1$.',
            formulaKatex: 'S(x) = \\frac{-x}{1 - (-x)} = \\frac{-x}{1 + x} \\qquad (|x| < 1)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\sum_{n=0}^{\\infty} x^{2n}$',
        questionPrompt: 'Determinar suma y condición sobre $x$ para $\\sum_{n=0}^{\\infty} x^{2n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Reescritura $(x^2)^n$ con primer término $1$ y razón $q = x^2$',
            explanation: 'Converge si y solo si $|x^2| < 1 \\iff |x| < 1$.',
            formulaKatex: 'S(x) = \\frac{1}{1 - x^2} \\qquad (|x| < 1)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\sum_{n=0}^{\\infty} (2x - 3)^n$',
        questionPrompt: 'Determinar suma y condición sobre $x$ para $\\sum_{n=0}^{\\infty} (2x - 3)^n$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desigualdad $|2x - 3| < 1$ y suma',
            explanation: 'Resolvemos $-1 < 2x - 3 < 1 \\iff 2 < 2x < 4 \\iff 1 < x < 2$.',
            formulaKatex: 'S(x) = \\frac{1}{1 - (2x - 3)} = \\frac{1}{4 - 2x} \\qquad (x \\in (1; 2))',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) S = -1/(x+1) con |x| > 1; b) S = -x/(1+x) con |x| < 1; c) S = 1/(1-x^2) con |x| < 1; d) S = 1/(4-2x) con x en (1; 2).',
      katex: 'a)\\; \\frac{-1}{x+1}\\;(|x|>1) \\quad | \\quad b)\\; \\frac{-x}{1+x}\\;(|x|<1) \\quad | \\quad c)\\; \\frac{1}{1-x^2}\\;(|x|<1) \\quad | \\quad d)\\; \\frac{1}{4-2x}\\;(x\\in(1;2))',
    },
    difficulty: 'Intermedio',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Este ejercicio es la antesala directa de las series de potencias: recordar que la suma obtenida SOLO vale dentro del intervalo donde $|q(x)| < 1$ (por ejemplo, en $a)$ no vale evaluar en $x = 0$ ni $x = 1$).',
    },
    referenceFormula: {
      formula: '\\sum_{n=0}^{\\infty} q(x)^n = \\frac{1}{1 - q(x)} \\iff |q(x)| < 1',
      title: 'Serie Geométrica Paramétrica',
      canonPage: 'Página 11 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Olvidar excluir $q(x) = -1$ (o escribir $|x| \\le 1$) en los intervalos',
        mistakeType: 'Error de Extremos',
        explanation: 'En una serie geométrica, los extremos $|q| = 1$ NUNCA convergen porque el término general no tiende a $0$; la desigualdad es siempre estricta ($|q| < 1$).',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-18-1',
        author: 'Nicolás Ibarra',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: 'En $a)$ si $x = -2$ la suma da $-1/(-1) = 1$, ¿es positivo aunque los términos empiecen en $1/2$?',
        votes: 8,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 8,
            timeAgo: 'hace 1 día',
            text: 'Sí: para $x = -2$, $-\\frac{1}{x} = +\\frac{1}{2}$, así que la serie es $\\sum_{n=1}^\\infty (1/2)^n = 1/2 + 1/4 + 1/8 + \\dots = 1$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-19',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 19,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 19 (Práctica 8)',
    title: 'Modelado físico con serie geométrica: rebotes sucesivos de una pelota',
    statement: `Se deja caer una pelota desde una altura de $100\\text{ cm}$. Cada vez que golpea el piso rebota a $2/3$ de su altura anterior. Hallar la distancia total recorrida.`,
    strategy: {
      phenomenon: 'La pelota cae inicialmente $h_0 = 100\\text{ cm}$, pero cada rebote $k \\ge 1$ recorre la altura $h_k = 100(2/3)^k$ DOS veces (subida y bajada). Así, la distancia total se modela sumando la caída inicial más el doble de una serie geométrica de razón $q = 2/3$.',
      referenceSystem: 'Altura inicial $h_0 = 100\\text{ cm} = 1\\text{ m}$, factor de rebote $q = \\frac{2}{3} \\in (0; 1)$ y suma de la serie geométrica infinita.',
      roadmap: 'Modelamos la distancia acumulada tras $N$ rebotes $\\rightarrow$ expresamos el límite como $100 + 2\\sum_{k=1}^\\infty 100(2/3)^k$ $\\rightarrow$ calculamos la suma exacta ($500\\text{ cm} = 5\\text{ m}$).',
    },
    initialData: [
      {
        label: 'Caída inicial',
        symbol: 'h_0',
        value: '100 cm = 1 m',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData: 'El primer descenso se recorre una sola vez (no hay subida previa).',
        mentionInStatement: 'altura de 100cm',
      },
      {
        label: 'Razón de rebote',
        symbol: 'q',
        value: '2/3',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Como $|q| = 2/3 < 1$, la serie de distancias converge a un total finito pese a los infinitos rebotes teóricos.',
        mentionInStatement: '2/3 de su altura anterior',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Distancia acumulada Dₙ (en metros) en los primeros n rebotes',
      subtitle: 'Parte en h₀ = 1 m (rebote 0) y en cada rebote k ≥ 1 suma 2·(2/3)^k m hasta converger a 5 m',
      xLabel: 'Rebote n',
      yLabel: 'Distancia (m)',
      xRange: [-0.5, 16],
      yRange: [0, 5.5],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'n == 0 ? 1 : 2 * pow(2/3, n)',
        partialSumExpr: '5 - 4 * pow(2/3, n)',
        nMin: 0,
        nMax: 15,
        initialN: 12,
        limitL: 5,
      },
    },
    glossary: [
      {
        symbol: '2h_k',
        name: 'Recorrido por rebote',
        value: '2 \\cdot 100(2/3)^k',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Cada rebote posterior a la caída inicial contribuye con un ascenso y un descenso de igual longitud.',
      },
    ],
    tags: ['Modelado', 'Serie Geométrica', 'Rebotes', 'TP 8'],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo de la trayectoria en serie geométrica',
        explanation: 'La pelota cae primero $100\\text{ cm}$. Tras el primer impacto sube $\\frac{2}{3}\\cdot 100$ y vuelve a bajar esa misma distancia; tras el segundo sube $(2/3)^2\\cdot 100$ y baja lo mismo, y así sucesivamente.',
        formulaKatex: 'D = 100 + 2\\left[100\\left(\\frac{2}{3}\\right) + 100\\left(\\frac{2}{3}\\right)^2 + 100\\left(\\frac{2}{3}\\right)^3 + \\dots\\right] = 100 + 2\\sum_{k=1}^{\\infty} 100\\left(\\frac{2}{3}\\right)^k',
      },
      {
        stepNumber: 2,
        title: 'Cálculo de la suma total',
        explanation: 'La serie dentro del factor $2$ es geométrica con primer término $a_1 = 100\\cdot\\frac{2}{3}$ y razón $q = \\frac{2}{3}$ ($|q| < 1$).',
        theoremName: 'Criterio de la Serie Geométrica',
        hypotheses: [
          {
            label: 'Razón de módulo menor que 1',
            conditionKatex: '|q| = \\frac{2}{3} < 1',
            verified: true,
            justification: 'Garantiza la convergencia de la serie de alturas.',
          },
        ],
        formulaKatex: 'D = 100 + 2\\cdot\\frac{100\\cdot\\frac{2}{3}}{1 - \\frac{2}{3}} = 100 + 2\\cdot 200 = 500\\text{ cm} = 5\\text{ m}',
      },
    ],
    finalAnswer: {
      text: 'La distancia total recorrida por la pelota es 500 cm (5 m).',
      katex: 'D = 500\\text{ cm} = 5\\text{ m}',
    },
    difficulty: 'Básico',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Antes de aplicar la fórmula geométrica hacé un esquema de los 3 primeros trazos (bajada 100, subida+bajada 200/3, subida+bajada 400/9): eso evita el error clásico de multiplicar también el primer $100$ por $2$ o de olvidarse el factor $2$ en los rebotes.',
    },
    referenceFormula: {
      formula: 'D = h_0 + 2\\sum_{k=1}^{\\infty} h_0 q^k = h_0\\frac{1 + q}{1 - q} \\quad (0 < q < 1)',
      title: 'Distancia Total en Rebotes Geométricos',
      canonPage: 'Página 11 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Multiplicar por $2$ también la caída inicial $h_0 = 100\\text{ cm}$',
        mistakeType: 'Error de Modelado',
        explanation: 'Como la pelota se deja caer desde el reposo en $h_0$, antes del primer choque con el piso NO hay subida previa; duplicar $h_0$ daría $6\\text{ m}$ en lugar de $5\\text{ m}$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-19-1',
        author: 'Julián Méndez',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo da $5\\text{ m}$ si la guía no aclara unidades en la pregunta?',
        votes: 9,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 8,
            timeAgo: 'hace 2 días',
            text: 'Como $100\\text{ cm} = 1\\text{ m}$, $500\\text{ cm}$ equivale exactamente a los $5\\text{ m}$ impresos en la sección Respuestas.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-20',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 20,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 20 (Práctica 8)',
    title: 'Propiedades de linealidad, series geométricas y series p (armónicas generalizadas)',
    statement: `Usando las propiedades generales de las series y de las series geométricas y armónicas generalizadas; indicar, si es posible, si convergen o divergen:
a) $\\sum_{n=1}^{\\infty} \\left(\\frac{2}{n^2} + \\frac{3}{\\sqrt[3]{n}}\\right)$
b) $\\sum_{n=1}^{\\infty} \\left(\\frac{2}{\\sqrt[3]{n}} - \\frac{3}{\\sqrt{n}}\\right)$
c) $\\sum_{n=2}^{\\infty} \\frac{2n + 3}{n^2}$
d) $\\sum_{n=5}^{\\infty} \\left(2 + \\frac{3}{n^3}\\right)$
e) $\\sum_{n=4}^{\\infty} \\frac{(-5)^n + (-2)^n}{10^n}$`,
    strategy: {
      phenomenon: 'La linealidad de series garantiza tres reglas inmediatas: $\\text{CV} + \\text{CV} = \\text{CV}$, $\\text{CV} + \\text{DV} = \\text{DV}$, mientras que $\\text{DV} - \\text{DV}$ es indeterminado mediante propiedades generales solas (requiere un criterio adicional como comparación).',
      referenceSystem: 'Criterio de series $p$ ($\\sum n^{-p}$ converge $\\iff p > 1$), series geométricas ($|q| < 1$) y propiedades algebraicas de suma/múltiplo escalar.',
      roadmap: 'Descomponemos cada término general en suma de series $p$ o geométricas conocidas en $a)$–$e)$ e indicamos dónde las propiedades deciden ($a, c, d, e$) y dónde no es posible decidir solo con ellas ($b$).',
    },
    initialData: [
      {
        label: 'Criterio de series p',
        symbol: '\\sum 1/n^p',
        value: 'CV si p > 1 | DV si p <= 1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Permite clasificar instantáneamente $1/n^2$ ($p=2$, CV), $1/n^{1/3}$ ($p=1/3$, DV), $1/n$ (armónica, DV) y $1/n^3$ (CV).',
        mentionInStatement: 'armónicas generalizadas',
      },
      {
        label: 'Álgebra de convergencia',
        symbol: 'CV + DV',
        value: 'Siempre DV | DV - DV indeterminado',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Explica por qué $a), c), d)$ divergen y $b)$ responde «no es posible» solo con propiedades generales.',
        mentionInStatement: 'propiedades generales',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Serie convergente 20e) ∑ [(-5)ⁿ + (-2)ⁿ] / 10ⁿ (n ≥ 4)',
      subtitle: 'Suma de dos geométricas convergentes de razones -1/2 y -1/5; converge rápidamente a S = 43/1000 = 0.043',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [3.5, 15],
      yRange: [-0.05, 0.1],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '(pow(-5, n) + pow(-2, n)) / pow(10, n)',
        nMin: 4,
        nMax: 14,
        initialN: 10,
        limitL: 0.043,
      },
    },
    glossary: [
      {
        symbol: '\\sum_{n=1}^{\\infty} \\frac{1}{n^p}',
        name: 'Serie p o armónica generalizada',
        value: 'p > 1 => CV',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Diverge para $p \\le 1$ (en particular la serie armónica $p = 1$) y converge para $p > 1$.',
      },
    ],
    tags: ['Series p', 'Linealidad', 'Geométricas', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\sum_{n=1}^{\\infty} \\left(\\frac{2}{n^2} + \\frac{3}{\\sqrt[3]{n}}\\right)$',
        questionPrompt: 'Clasificar $\\sum_{n=1}^{\\infty} \\left(\\frac{2}{n^2} + \\frac{3}{\\sqrt[3]{n}}\\right)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma de serie $p=2$ (CV) y serie $p=1/3$ (DV)',
            explanation: '$\\sum \\frac{2}{n^2}$ converge por ser múltiplo de serie $p = 2 > 1$, mientras $\\sum \\frac{3}{n^{1/3}}$ diverge ($p = 1/3 \\le 1$). Como $\\text{CV} + \\text{DV} = \\text{DV}$ (si la suma convergiera, restándole la convergente daría que la divergente converge, absurdo), la serie diverge.',
            theoremName: 'Propiedad de Linealidad y Series p',
            hypotheses: [
              {
                label: 'Clasificación de sumandos',
                conditionKatex: '\\sum \\frac{2}{n^2} \\text{ CV } (p=2>1), \\quad \\sum \\frac{3}{n^{1/3}} \\text{ DV } (p=1/3 \\le 1)',
                verified: true,
                justification: 'Suma de una serie convergente con una divergente.',
              },
            ],
            formulaKatex: '\\text{CV} + \\text{DV} \\implies \\text{divergente}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\sum_{n=1}^{\\infty} \\left(\\frac{2}{\\sqrt[3]{n}} - \\frac{3}{\\sqrt{n}}\\right)$',
        questionPrompt: 'Indicar si es posible decidir solo con propiedades generales.',
        steps: [
          {
            stepNumber: 1,
            title: 'Diferencia de dos series divergentes ($\\infty - \\infty$)',
            explanation: 'Ambas series $\\sum \\frac{2}{n^{1/3}}$ ($p = 1/3 \\le 1$) y $\\sum \\frac{3}{n^{1/2}}$ ($p = 1/2 \\le 1$) divergen a $+\\infty$. Las propiedades generales de linealidad no permiten decidir $\\text{DV} - \\text{DV}$ («no es posible» solo con propiedades generales; usando criterios de comparación del Problema 24+ se vería que diverge por dominar $n^{-1/3}$).',
            formulaKatex: '\\sum \\frac{2}{n^{1/3}} \\;(\\text{DV}) - \\sum \\frac{3}{n^{1/2}} \\;(\\text{DV}) \\implies \\text{no es posible decidir solo con propiedades}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\sum_{n=2}^{\\infty} \\frac{2n + 3}{n^2}$',
        questionPrompt: 'Clasificar $\\sum_{n=2}^{\\infty} \\frac{2n + 3}{n^2}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición en armónica (DV) + serie $p=2$ (CV)',
            explanation: 'Dividimos el numerador por $n^2$: $\\frac{2n + 3}{n^2} = \\frac{2}{n} + \\frac{3}{n^2}$. La primera es múltiplo de la serie armónica ($p = 1$, DV) y la segunda converge ($p = 2 > 1$). Luego $\\text{DV} + \\text{CV} = \\text{DV}$.',
            formulaKatex: '\\sum_{n=2}^{\\infty} \\left(\\frac{2}{n} + \\frac{3}{n^2}\\right) = \\text{DV} + \\text{CV} \\implies \\text{divergente}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\sum_{n=5}^{\\infty} \\left(2 + \\frac{3}{n^3}\\right)$',
        questionPrompt: 'Clasificar $\\sum_{n=5}^{\\infty} \\left(2 + \\frac{3}{n^3}\\right)$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma de serie divergente ($\\sum 2$) y convergente ($p = 3$)',
            explanation: 'Tanto por linealidad ($\\sum 2$ diverge y $\\sum 3/n^3$ converge con $p=3>1$) como por condición necesaria ($\\lim a_n = 2 \\ne 0$), la serie diverge.',
            formulaKatex: '\\sum_{n=5}^{\\infty} 2 \\;(\\text{DV}) + \\sum_{n=5}^{\\infty} \\frac{3}{n^3} \\;(\\text{CV}) \\implies \\text{divergente}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\sum_{n=4}^{\\infty} \\frac{(-5)^n + (-2)^n}{10^n}$',
        questionPrompt: 'Clasificar $\\sum_{n=4}^{\\infty} \\frac{(-5)^n + (-2)^n}{10^n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Suma de dos series geométricas convergentes',
            explanation: 'Separamos $\\left(-\\frac{1}{2}\\right)^n + \\left(-\\frac{1}{5}\\right)^n$. Ambas series geométricas convergen porque $|-1/2| < 1$ y $|-1/5| < 1$; por linealidad su suma converge con valor $\\frac{(-1/2)^4}{3/2} + \\frac{(-1/5)^4}{6/5} = \\frac{1}{24} + \\frac{1}{750} = \\frac{43}{1000} = 0{,}043$.',
            formulaKatex: '\\sum_{n=4}^{\\infty} \\left(-\\frac{1}{2}\\right)^n \\;(\\text{CV}) + \\sum_{n=4}^{\\infty} \\left(-\\frac{1}{5}\\right)^n \\;(\\text{CV}) \\implies \\text{convergente } \\left(S = \\frac{43}{1000}\\right)',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Divergente; b) No es posible decidir solo con propiedades generales; c) Divergente; d) Divergente; e) Convergente.',
      katex: 'a)\\; \\text{DV} \\quad | \\quad b)\\; \\text{No es posible} \\quad | \\quad c)\\; \\text{DV} \\quad | \\quad d)\\; \\text{DV} \\quad | \\quad e)\\; \\text{CV}',
    },
    difficulty: 'Básico',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Recordá la advertencia del apunte (UTNIANOS p. 94): en una serie $p$ ($p > 1$), $\\frac{1}{p-1}$ es el valor de la integral $\\int_1^\\infty x^{-p}\\,dx$, NO la suma de la serie $\\sum_{n=1}^\\infty \\frac{1}{n^p}$.',
    },
    referenceFormula: {
      formula: '\\sum_{n=1}^{\\infty} \\frac{1}{n^p} \\text{ converge} \\iff p > 1',
      title: 'Series p y Propiedades de Linealidad',
      canonPage: 'Página 12 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Suponer en $b)$ que $\\text{DV} - \\text{DV} = 0$ o que diverge automáticamente por linealidad',
        mistakeType: 'Error de Álgebra de Series',
        explanation: 'Al restar dos series divergentes puede obtenerse cualquier resultado según las colas; por ejemplo $\\sum (\\frac{1}{n} - \\frac{1}{n}) = 0$ converge, mientras $\\sum (\\frac{2}{n^{1/3}} - \\frac{3}{n^{1/2}})$ diverge.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-20-1',
        author: 'Solange Castro',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En $c)$ y $d)$ los índices empiezan en $n = 2$ y $n = 5$: ¿cambia la convergencia?',
        votes: 13,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 12,
            timeAgo: 'hace 2 días',
            text: 'Nunca: por propiedad de supresión finita de términos, quitar o agregar un número finito de sumandos iniciales no altera el carácter convergente o divergente de la serie.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-21',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 21,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 21 (Práctica 8)',
    title: 'Condición necesaria de convergencia: cuándo decide y cuándo no',
    statement: `Aplicando condición necesaria de convergencia, determinar si es posible, la convergencia de las siguientes series:
a) $\\sum_{n=5}^{\\infty} \\left(\\frac{2n + 3}{2n - 1}\\right)^{3n}$
b) $\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n^2 + n}}$
c) $\\sum_{n=1}^{\\infty} \\big[5 + 2(-1)^n\\big]^n$
d) $\\sum_{n=0}^{\\infty} \\cos n$
e) $\\sum_{n=0}^{\\infty} (1 + \\cos(n\\pi))$
f) $\\sum_{n=-1}^{\\infty} \\left(1 - \\frac{3}{n}\\right)^{n^2}$`,
    strategy: {
      phenomenon: 'El teorema de la condición necesaria establece que si $\\sum a_n$ converge entonces $\\lim_{n\\to\\infty} a_n = 0$. Su contrarrecíproco es un criterio de NO convergencia: si $\\lim a_n \\ne 0$ (o no existe), la serie NO converge; pero si $\\lim a_n = 0$, el criterio NO decide.',
      referenceSystem: 'Contrarrecíproco $\\lim_{n\\to\\infty} a_n \\ne 0 \\implies \\sum a_n$ no converge, junto con límites tipo $e$ ($a, f$) y oscilación trigonométrica ($d, e$).',
      roadmap: 'Calculamos $\\lim_{n\\to\\infty} a_n$ en los 6 incisos $a)$–$f)$, concluyendo «no converge» cuando el límite no es $0$ ($a, c, d, e$) y «no es posible decidir por condición necesaria» cuando el límite vale $0$ ($b, f$).',
    },
    initialData: [
      {
        label: 'Contrarrecíproco útil',
        symbol: '\\lim a_n \\ne 0',
        value: 'La serie NO converge',
        unit: '',
        colorKey: 'acceleration',
        whyThisData: 'Permite descartar inmediatamente convergencia en $a), c), d)$ y $e)$.',
        mentionInStatement: 'condición necesaria',
      },
      {
        label: 'Caso inconcluso',
        symbol: '\\lim a_n = 0',
        value: 'El criterio NO decide',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'En $b)$ y $f)$ el término general tiende a $0$ (aunque $b)$ diverge y $f)$ converge por otros criterios).',
        mentionInStatement: 'si es posible',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Término general de 21f): aₙ = (1 - 3/n)^{n²} tendiendo rápido a 0',
      subtitle: 'Como aₙ → 0 (aunque n = 1,2 dan valores pequeños), la condición necesaria NO alcanza para decidir',
      xLabel: 'n',
      yLabel: 'aₙ',
      xRange: [0.5, 11],
      yRange: [-0.2, 4.2],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: 'pow(1 - 3 / n, n * n)',
        nMin: 1,
        nMax: 10,
        initialN: 8,
        limitL: 0,
      },
    },
    glossary: [
      {
        symbol: '\\lim a_n = 0',
        name: 'Condición necesaria (no suficiente)',
        value: 'No garantiza convergencia',
        colorKey: 'velocity',
        status: 'Dato inicial',
        description: 'Toda serie convergente cumple $a_n \\to 0$, pero muchas series divergentes (como $\\sum 1/\\sqrt{n^2+n}$) también cumplen $a_n \\to 0$.',
      },
    ],
    tags: ['Condición Necesaria', 'Límite Tipo e', 'No Convergencia', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\sum_{n=5}^{\\infty} \\left(\\frac{2n + 3}{2n - 1}\\right)^{3n}$',
        questionPrompt: 'Aplicar condición necesaria a $\\sum_{n=5}^{\\infty} \\left(\\frac{2n + 3}{2n - 1}\\right)^{3n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite tipo $1^\\infty$ igual a $e^6 \\ne 0$',
            explanation: 'Escribimos $\\frac{2n+3}{2n-1} = 1 + \\frac{4}{2n-1}$ y llevamos al límite fundamental $\\left(1 + \\frac{1}{u_n}\\right)^{u_n} \\to e$.',
            theoremName: 'Criterio de la Condición Necesaria',
            hypotheses: [
              {
                label: 'Límite del término general distinto de $0$',
                conditionKatex: '\\lim_{n \\to \\infty} a_n \\ne 0',
                verified: true,
                justification: 'Resulta $e^6 > 0$.',
              },
            ],
            formulaKatex: '\\lim_{n \\to \\infty} \\left(1 + \\frac{4}{2n - 1}\\right)^{\\frac{2n-1}{4}\\cdot\\frac{12n}{2n-1}} = e^6 \\ne 0 \\implies \\text{no converge (diverge)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n^2 + n}}$',
        questionPrompt: 'Aplicar condición necesaria a $\\sum_{n=1}^{\\infty} \\frac{1}{\\sqrt{n^2 + n}}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Término general tiende a $0$: criterio inconcluso',
            explanation: 'Tenemos $\\lim_{n\\to\\infty} \\frac{1}{\\sqrt{n^2 + n}} = 0$, por lo cual solo aplicando condición necesaria NO es posible decidir (luego con comparación asintótica con $\\frac{1}{n}$ se verá que diverge).',
            formulaKatex: '\\lim_{n \\to \\infty} \\frac{1}{\\sqrt{n^2 + n}} = 0 \\implies \\text{no es posible determinar por condición necesaria}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\sum_{n=1}^{\\infty} [5 + 2(-1)^n]^n$',
        questionPrompt: 'Aplicar condición necesaria a $\\sum_{n=1}^{\\infty} [5 + 2(-1)^n]^n$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cota inferior $3^n \\to +\\infty$',
            explanation: 'Como $5 + 2(-1)^n$ alterna entre $7$ ($n$ par) y $3$ ($n$ impar), vale $a_n \\ge 3^n \\to +\\infty \\ne 0$, por lo que la serie no converge (diverge).',
            formulaKatex: '[5 + 2(-1)^n]^n \\ge 3^n \\xrightarrow[n\\to\\infty]{} +\\infty \\ne 0 \\implies \\text{no converge}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\sum_{n=0}^{\\infty} \\cos n$',
        questionPrompt: 'Aplicar condición necesaria a $\\sum_{n=0}^{\\infty} \\cos n$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inexistencia de $\\lim_{n\\to\\infty} \\cos n$',
            explanation: 'Al avanzar $n$ en pasos de $1$ radián ($< \\pi$), en todo intervalo de longitud $2\\pi$ hay enteros donde $\\cos n > 0{,}5$ y otros donde $\\cos n < -0{,}5$, de modo que $\\lim_{n\\to\\infty} \\cos n$ no existe (no tiende a $0$) y la serie no converge.',
            formulaKatex: '\\lim_{n \\to \\infty} \\cos n \\;\\nexists \\;(\\ne 0) \\implies \\text{no converge}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\sum_{n=0}^{\\infty} (1 + \\cos(n\\pi))$',
        questionPrompt: 'Aplicar condición necesaria a $\\sum_{n=0}^{\\infty} (1 + \\cos(n\\pi))$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Oscilación entre $0$ y $2$',
            explanation: 'Como $\\cos(n\\pi) = (-1)^n$, los términos alternan entre $1 + 1 = 2$ ($n$ par) y $1 - 1 = 0$ ($n$ impar). Así $\\lim_{n\\to\\infty} a_n$ no existe (y las sumas parciales crecen como $2, 2, 4, 4, 6, \\dots \\to +\\infty$).',
            formulaKatex: 'a_n = 1 + (-1)^n = \\begin{cases} 2 & n \\text{ par} \\\\ 0 & n \\text{ impar} \\end{cases} \\implies \\lim_{n\\to\\infty} a_n \\;\\nexists \\implies \\text{no converge}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f) $\\sum_{n=-1}^{\\infty} \\left(1 - \\frac{3}{n}\\right)^{n^2}$',
        questionPrompt: 'Aplicar condición necesaria a $\\sum_{n=-1}^{\\infty} \\left(1 - \\frac{3}{n}\\right)^{n^2}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite $0$ con base tendiendo a $e^{-3} < 1$',
            explanation: 'Nota: en $n = 0$ la expresión no está definida (se interpreta para la cola $n \\ge 1$, pues el límite depende solo de $n \\to \\infty$). Escribimos $a_n = \\left[\\left(1 - \\frac{3}{n}\\right)^n\\right]^n$. Como $\\left(1 - \\frac{3}{n}\\right)^n \\to e^{-3} < 1$ y el exponente exterior $n \\to +\\infty$, tenemos $(e^{-3})^\\infty = 0$. Al ser $\\lim a_n = 0$, la condición necesaria NO decide.',
            formulaKatex: '\\lim_{n\\to\\infty} \\left[\\left(1 - \\frac{3}{n}\\right)^n\\right]^n = \\lim_{n\\to\\infty} (e^{-3} + o(1))^n = 0 \\implies \\text{no es posible decidir por condición necesaria}',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) No converge; b) No es posible decidir; c) No converge; d) No converge; e) No converge; f) No es posible decidir.',
      katex: 'a)\\; \\text{No CV} \\quad | \\quad b)\\; \\text{No decide} \\quad | \\quad c)\\; \\text{No CV} \\quad | \\quad d)\\; \\text{No CV} \\quad | \\quad e)\\; \\text{No CV} \\quad | \\quad f)\\; \\text{No decide}',
    },
    difficulty: 'Intermedio',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'En parciales teóricos y prácticos, nunca respondas «converge por condición necesaria»: la condición necesaria SOLO sirve para demostrar que una serie NO converge (cuando $\\lim a_n \\ne 0$ o no existe).',
    },
    referenceFormula: {
      formula: '\\sum_{n=1}^{\\infty} a_n \\text{ converge} \\implies \\lim_{n\\to\\infty} a_n = 0 \\qquad (\\text{contrarrecíproco: } \\lim a_n \\ne 0 \\implies \\text{no converge})',
      title: 'Condición Necesaria de Convergencia',
      canonPage: 'Página 10 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Tratar $(1 - 3/n)^{n^2}$ en $f)$ como $(1 - 3/n)^n \\to e^{-3} \\ne 0$',
        mistakeType: 'Error de Exponente',
        explanation: 'El exponente es $n^2 = n \\cdot n$, no $n$: la base $(1 - 3/n)^n$ tiende a $e^{-3} \\approx 0{,}0498 < 1$, que elevado a la $n$ tiende a $0$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-21-1',
        author: 'Bruno Figueroa',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: '¿Cómo justifico formalmente que $\\cos n$ no tiende a $0$ sin hacer cuentas largas?',
        votes: 17,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 16,
            timeAgo: 'hace 1 día',
            text: 'Si $\\cos n \\to 0$ entonces $\\cos(n+1) \\to 0$, pero $\\cos(n+1) - \\cos(n-1) = -2\\sen n\\sen 1 \\implies \\sen n \\to 0$, contradiciendo $\\sen^2 n + \\cos^2 n = 1$!',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-22',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 22,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 22 (Práctica 8)',
    title: 'Recuperar el término general aₙ y la suma S a partir de las sumas parciales Sₙ',
    statement: `Si la suma de los $n$ primeros términos de una serie es $S_n = \\frac{4n + 1}{n + 3} - \\frac{1}{3}$, analizar la convergencia de la serie, calcular el término $a_{20}$ y hallar el término general $a_n$. Justificar.`,
    strategy: {
      phenomenon: 'La sucesión de sumas parciales $S_n = \\sum_{k=1}^n a_k$ contiene toda la información de la serie: el límite $\\lim_{n\\to\\infty} S_n$ da directamente convergencia y suma, mientras que cada término individual se recupera por diferencia $a_n = S_n - S_{n-1}$ para $n \\ge 2$ (y $a_1 = S_1$).',
      referenceSystem: 'Definición de suma $S = \\lim_{n\\to\\infty} S_n$ y relación fundamental $a_n = S_n - S_{n-1}$ ($n \\ge 2$), $a_1 = S_1$.',
      roadmap: 'Tomamos $\\lim_{n\\to\\infty} S_n$ para probar convergencia a $S = 11/3$ $\\rightarrow$ evaluamos $a_{20} = S_{20} - S_{19} = 1/46$ $\\rightarrow$ deducimos la fórmula algebraica de $a_n$ y verificamos que también vale para $n = 1$.',
    },
    initialData: [
      {
        label: 'Suma parcial dada',
        symbol: 'S_n',
        value: '(4n + 1)/(n + 3) - 1/3',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Permite hallar tanto la suma total tomando límite como cualquier término $a_n$ mediante resta consecutiva.',
        mentionInStatement: '\\frac{4n + 1}{n + 3} - \\frac{1}{3}',
      },
      {
        label: 'Relación de recurrencia',
        symbol: 'a_n',
        value: 'S_n - S_{n-1} (n >= 2)',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'La constante $-1/3$ se cancela al restar $S_n - S_{n-1}$, pero sí contribuye a $a_1 = S_1$ y a $S$.',
        mentionInStatement: 'término general a_n',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sumas parciales Sₙ = (4n+1)/(n+3) - 1/3 convergiendo a S = 11/3 ≈ 3.667',
      subtitle: 'Los términos aₙ = 11 / [(n+2)(n+3)] decrecen telescópicamente hacia 0',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [0.5, 16],
      yRange: [0, 4],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: '11 / ((n + 2) * (n + 3))',
        partialSumExpr: '(4 * n + 1) / (n + 3) - 1 / 3',
        nMin: 1,
        nMax: 15,
        initialN: 12,
        limitL: 3.6667,
      },
    },
    glossary: [
      {
        symbol: 'a_1 = S_1',
        name: 'Primer término desde sumas parciales',
        value: '11/12',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Debe verificarse siempre por separado si la fórmula obtenida para $n \\ge 2$ coincide con $S_1$.',
      },
    ],
    tags: ['Sumas Parciales', 'Término General', 'Convergencia', 'TP 8'],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Análisis de convergencia mediante $\\lim_{n\\to\\infty} S_n$',
        explanation: 'Por definición, la serie converge si existe el límite finito de $S_n$. Dividiendo numerador y denominador por $n$, $\\frac{4n+1}{n+3} \\to 4$.',
        theoremName: 'Definición de Convergencia de Serie Numérica',
        hypotheses: [
          {
            label: 'Existencia de límite finito de $S_n$',
            conditionKatex: '\\lim_{n\\to\\infty} S_n = L \\in \\R',
            verified: true,
            justification: '$L = 4 - \\frac{1}{3} = \\frac{11}{3}$ es un número real finito.',
          },
        ],
        formulaKatex: 'S = \\lim_{n\\to\\infty} \\left(\\frac{4n + 1}{n + 3} - \\frac{1}{3}\\right) = 4 - \\frac{1}{3} = \\frac{11}{3} \\implies \\text{la serie converge a } \\frac{11}{3}',
      },
      {
        stepNumber: 2,
        title: 'Cálculo de $a_{20}$ y fórmula general de $a_n$',
        explanation: 'Para $n \\ge 2$ tenemos $a_n = S_n - S_{n-1}$ (donde la constante $-1/3$ se cancela). Luego comprobamos $n = 1$: $S_1 = \\frac{5}{4} - \\frac{1}{3} = \\frac{11}{12}$, que coincide con $\\frac{11}{(1+3)(1+2)} = \\frac{11}{12}$.',
        formulaKatex: 'a_n = \\frac{4n + 1}{n + 3} - \\frac{4(n - 1) + 1}{(n - 1) + 3} = \\frac{(4n+1)(n+2) - (4n-3)(n+3)}{(n+3)(n+2)} = \\frac{11}{(n+3)(n+2)} \\quad \\forall n \\ge 1',
        substitutionKatex: 'a_{20} = S_{20} - S_{19} = \\frac{11}{(20 + 3)(20 + 2)} = \\frac{11}{23 \\cdot 22} = \\frac{1}{46}',
      },
    ],
    finalAnswer: {
      text: 'Converge a S = 11/3; a_20 = 1/46; a_n = 11 / [(n+3)(n+2)] para todo n >= 1.',
      katex: 'S = \\frac{11}{3}, \\qquad a_{20} = \\frac{1}{46}, \\qquad a_n = \\frac{11}{(n + 3)(n + 2)} \\;\\;(\\forall n \\ge 1)',
    },
    difficulty: 'Básico',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Siempre verificá $a_1 = S_1$ contra tu fórmula de $S_n - S_{n-1}$: si la suma parcial trajera otra constante distinta de $-1/3$, el primer término $a_1$ NO obedecería la fórmula válida para $n \\ge 2$ y deberías definir $a_n$ por tramos.',
    },
    referenceFormula: {
      formula: 'a_n = S_n - S_{n-1} \\;\\;(n \\ge 2), \\qquad a_1 = S_1, \\qquad S = \\lim_{n\\to\\infty} S_n',
      title: 'Relación entre Sumas Parciales y Término General',
      canonPage: 'Página 10 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Responder que el término general es $S_n$ o confundir $S_{20}$ con $a_{20}$',
        mistakeType: 'Error Conceptual',
        explanation: '$S_n$ es la suma acumulada hasta $n$, no el $n$-ésimo término; $a_{20}$ es $S_{20} - S_{19} = 1/46$, no $S_{20} = 81/23 - 1/3$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-22-1',
        author: 'Camila Roldán',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo simplifico $(4n+1)(n+2) - (4n-3)(n+3)$ sin equivocarme?',
        votes: 9,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 9,
            timeAgo: 'hace 2 días',
            text: '$(4n^2 + 9n + 2) - (4n^2 + 9n - 9) = 2 - (-9) = 11$: los términos $4n^2$ y $9n$ se cancelan exactamente.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-23',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 23,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 23 (Práctica 8)',
    title: 'Convergencia y término específico desde sumas parciales con índice inicial n = 2',
    statement: `Sabiendo que la suma de los primeros términos de la serie $\\sum_{n=2}^{\\infty} a_n$ es $S_n = \\frac{5n^2 - 3n + 2}{n^2 - 1}$ ($n \\ge 2$), determinar el término $a_6$ y discutir la convergencia de la serie. Justificar.`,
    strategy: {
      phenomenon: 'Al estar indexada la serie desde $n = 2$, $S_n = \\sum_{k=2}^n a_k$ está definida para $n \\ge 2$ (evitando la singularidad $n = 1$ del denominador $n^2 - 1$). Tanto el límite de $S_n$ como $a_6 = S_6 - S_5$ se obtienen por definición directa.',
      referenceSystem: 'Definición $S = \\lim_{n\\to\\infty} S_n$ y diferencia $a_k = S_k - S_{k-1}$ para $k \\ge 3$.',
      roadmap: 'Evaluamos $S_6$ y $S_5$ para calcular $a_6 = S_6 - S_5 = \\frac{2}{105}$ $\\rightarrow$ tomamos $\\lim_{n\\to\\infty} S_n = 5$ para justificar que la serie converge.',
    },
    initialData: [
      {
        label: 'Suma parcial en n >= 2',
        symbol: 'S_n',
        value: '(5n^2 - 3n + 2)/(n^2 - 1)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'El índice inicial $n = 2$ asegura $n^2 - 1 \\ge 3 > 0$ para todo término de la serie.',
        mentionInStatement: 'S_n = \\frac{5n^2 - 3n + 2}{n^2 - 1}',
      },
      {
        label: 'Término solicitado',
        symbol: 'a_6',
        value: 'S_6 - S_5',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'No hace falta derivar la fórmula general de $a_n$ cuando solo piden $a_6$ puntual.',
        mentionInStatement: 'término a_6',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Sumas parciales Sₙ = (5n² - 3n + 2)/(n² - 1) convergiendo a S = 5',
      subtitle: 'La serie ∑ (n ≥ 2) converge a 5 porque lim Sₙ = 5; en n = 6, S₆ - S₅ = 2/105',
      xLabel: 'n',
      yLabel: 'Sₙ',
      xRange: [1.5, 16],
      yRange: [0, 6],
      sequenceSeriesConfig: {
        kind: 'sequence',
        termExpr: '(5 * n * n - 3 * n + 2) / (n * n - 1)',
        nMin: 2,
        nMax: 15,
        initialN: 12,
        limitL: 5,
      },
    },
    glossary: [
      {
        symbol: 'a_6 = S_6 - S_5',
        name: 'Sexto término de la serie',
        value: '2/105',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
        description: 'Diferencia exacta entre la suma acumulada hasta $n = 6$ y hasta $n = 5$.',
      },
    ],
    tags: ['Sumas Parciales', 'Convergencia', 'TP 8'],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Cálculo del término $a_6 = S_6 - S_5$',
        explanation: 'Como la serie inicia en $n = 2$ y $6 > 2$, aplicamos $a_6 = S_6 - S_5$.',
        formulaKatex: 'S_6 = \\frac{5(36) - 18 + 2}{36 - 1} = \\frac{164}{35}, \\qquad S_5 = \\frac{5(25) - 15 + 2}{25 - 1} = \\frac{112}{24} = \\frac{14}{3}',
        substitutionKatex: 'a_6 = S_6 - S_5 = \\frac{164}{35} - \\frac{14}{3} = \\frac{492 - 490}{105} = \\frac{2}{105}',
      },
      {
        stepNumber: 2,
        title: 'Discusión de convergencia mediante $\\lim_{n\\to\\infty} S_n$',
        explanation: 'Dividiendo numerador y denominador de $S_n$ por $n^2$ obtenemos un límite finito.',
        theoremName: 'Definición de Convergencia de Serie Numérica',
        hypotheses: [
          {
            label: 'Límite finito de las sumas parciales',
            conditionKatex: '\\lim_{n \\to \\infty} S_n = 5 \\in \\R',
            verified: true,
            justification: '$\\lim_{n\\to\\infty} \\frac{5 - 3/n + 2/n^2}{1 - 1/n^2} = \\frac{5}{1} = 5$.',
          },
        ],
        formulaKatex: 'S = \\lim_{n\\to\\infty} S_n = 5 \\implies \\text{la serie es convergente y su suma es } 5',
      },
    ],
    finalAnswer: {
      text: 'a_6 = 2/105 y la serie es convergente (con suma S = 5).',
      katex: 'a_6 = \\frac{2}{105}, \\qquad \\text{la serie converge a } S = 5',
    },
    difficulty: 'Básico',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'Observá que la fórmula $S_n = \\frac{5n^2 - 3n + 2}{n^2 - 1}$ decrece monótonamente desde $S_2 = 16/3 = 5{,}33\\dots$ hacia $5$, lo cual significa que los términos $a_n$ para $n \\ge 3$ alternan o pueden tener signo negativo (de hecho $a_3 = S_3 - S_2 = 38/8 - 16/3 = -7/12 < 0$, mientras $a_6 = +2/105 > 0$); nada exige que $a_n$ sea positiva.',
    },
    referenceFormula: {
      formula: 'a_k = S_k - S_{k-1} \\quad (k \\ge n_0 + 1)',
      title: 'Cálculo de Término Puntual desde $S_n$',
      canonPage: 'Página 10 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Evaluar $S_6$ en lugar de $S_6 - S_5$',
        mistakeType: 'Error de Lectura',
        explanation: '$S_6 = 164/35$ es la suma de los términos $a_2 + a_3 + a_4 + a_5 + a_6$, mientras el enunciado pide solo $a_6 = 2/105$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-23-1',
        author: 'Martina Solís',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Si $a_6$ dio $2/105$ y la serie converge, hace falta calcular la fórmula general $a_n$?',
        votes: 7,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 7,
            timeAgo: 'hace 2 días',
            text: 'No hace falta: en este ejercicio solo piden $a_6$ y la convergencia, ambas resueltas directamente con $S_6 - S_5$ y $\\lim S_n$.',
          },
        ],
      },
    ],
  },
  {
    id: 'am1-tp8-24',
    unitId: 'am1-tp8',
    subjectId: 'am1',
    number: 24,
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 24 (Práctica 8)',
    title: 'Criterios de comparación directa y en el límite (verificación de hipótesis de signo)',
    statement: `De ser aplicables los criterios de comparación, discutir la convergencia, en cada caso, justificando:
a) $\\sum_{n=1}^{\\infty} \\frac{1}{3^n + 1}$
b) $\\sum_{n=1}^{\\infty} \\frac{1}{n + 2^n}$
c) $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n}$
d) $\\sum_{n=1}^{\\infty} \\left[3 + \\frac{(-1)^n}{2n}\\right]$
e) $\\sum_{n=1}^{\\infty} \\frac{\\ln(1/n)}{n}$
f) $\\sum_{n=1}^{\\infty} \\frac{1}{n!}$`,
    strategy: {
      phenomenon: 'Los criterios de comparación directa y en el límite exigen como hipótesis indispensable que todos los términos (al menos desde cierto $n_0$) tengan SIGNO CONSTANTE (no negativos $a_n \\ge 0$, o todos $\\le 0$ sacando el signo menos en $e$). Cuando los signos alternan como en $c)$, el criterio de comparación NO es aplicable.',
      referenceSystem: 'Criterio de Comparación Directa ($0 \\le a_n \\le b_n$ y $\\sum b_n$ CV $\\implies \\sum a_n$ CV; $0 \\le b_n \\le a_n$ y $\\sum b_n$ DV $\\implies \\sum a_n$ DV) y series patrón (geométricas, armónica y $p$-series).',
      roadmap: 'Verificamos primero la constancia de signo en los 6 incisos $a)$–$f)$ $\\rightarrow$ aplicamos la desigualdad de comparación adecuada en $a, b, d, e, f$ y descartamos la aplicabilidad de comparación en la serie alternada $c)$.',
    },
    initialData: [
      {
        label: 'Hipótesis de signo constante',
        symbol: 'a_n >= 0',
        value: 'Obligatoria para comparar',
        unit: '',
        colorKey: 'acceleration',
        whyThisData: 'Descarta de plano el inciso $c)$ $\\sum (-1)^n/n$, cuyos términos cambian de signo en cada paso.',
        mentionInStatement: 'De ser aplicables',
      },
      {
        label: 'Cota para el factorial',
        symbol: 'n!',
        value: '>= 2^n (n >= 4) o >= n(n-1)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Permite acotar $\\frac{1}{n!} \\le \\frac{1}{2^{n-1}}$ para todo $n \\ge 1$, comparando con una geométrica convergente.',
        mentionInStatement: '\\frac{1}{n!}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'sequence-series',
      title: 'Comparación 24f): 1/n! converge velozmente por debajo de (1/2)ⁿ⁻¹',
      subtitle: 'Las sumas parciales de ∑ 1/n! (n ≥ 1) convergen rápidamente a e - 1 ≈ 1.7183',
      xLabel: 'n',
      yLabel: 'aₙ , Sₙ',
      xRange: [0.5, 9],
      yRange: [0, 1.9],
      sequenceSeriesConfig: {
        kind: 'series',
        termExpr: 'n <= 1 ? 1 : (n == 2 ? 0.5 : (n == 3 ? 1/6 : (n == 4 ? 1/24 : (n == 5 ? 1/120 : (n == 6 ? 1/720 : (n == 7 ? 1/5040 : 1/40320))))))',
        nMin: 1,
        nMax: 8,
        initialN: 7,
        limitL: 1.7183,
      },
    },
    glossary: [
      {
        symbol: '0 \\le a_n \\le b_n',
        name: 'Comparación directa (cota superior)',
        value: '\\sum b_n \\text{ CV} \\implies \\sum a_n \\text{ CV}',
        colorKey: 'optics',
        status: 'Dato inicial',
        description: 'Si una serie de términos no negativos está mayorada por una serie convergente, entonces converge.',
      },
    ],
    tags: ['Criterio de Comparación', 'Signo Constante', 'Factorial', 'TP 8'],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a) $\\sum_{n=1}^{\\infty} \\frac{1}{3^n + 1}$',
        questionPrompt: 'Discutir mediante comparación $\\sum_{n=1}^{\\infty} \\frac{1}{3^n + 1}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Mayoración por la geométrica $\\sum \\frac{1}{3^n}$',
            explanation: 'Todos los términos son positivos. Como $3^n + 1 > 3^n > 0$, invertimos la desigualdad.',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Términos no negativos y desigualdad',
                conditionKatex: '0 < \\frac{1}{3^n + 1} < \\frac{1}{3^n} \\quad \\forall n \\ge 1',
                verified: true,
                justification: 'Denominador mayor implica fracción menor.',
              },
              {
                label: 'Convergencia de la mayorante',
                conditionKatex: '\\sum_{n=1}^\\infty \\left(\\frac{1}{3}\\right)^n \\text{ converge}',
                verified: true,
                justification: 'Geométrica con razón $q = 1/3$ ($|q| < 1$).',
              },
            ],
            formulaKatex: '0 < \\frac{1}{3^n + 1} < \\left(\\frac{1}{3}\\right)^n \\implies \\text{convergente}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b) $\\sum_{n=1}^{\\infty} \\frac{1}{n + 2^n}$',
        questionPrompt: 'Discutir mediante comparación $\\sum_{n=1}^{\\infty} \\frac{1}{n + 2^n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Mayoración por $\\sum \\frac{1}{2^n}$',
            explanation: 'Como $n + 2^n > 2^n > 0$ para todo $n \\ge 1$, tenemos $0 < \\frac{1}{n + 2^n} < \\left(\\frac{1}{2}\\right)^n$. Al converger la geométrica de razón $1/2$, nuestra serie converge.',
            formulaKatex: '0 < \\frac{1}{n + 2^n} < \\left(\\frac{1}{2}\\right)^n \\implies \\text{convergente}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c) $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n}$',
        questionPrompt: 'Verificar si es aplicable el criterio de comparación a $\\sum_{n=2}^{\\infty} \\frac{(-1)^n}{n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Serie alternada: no se puede aplicar comparación',
            explanation: 'Los términos cambian de signo en cada paso ($+1/2, -1/3, +1/4, \\dots$). Como los criterios de comparación directa y en el límite requieren términos de signo constante ($a_n \\ge 0$ o $a_n \\le 0$ desde cierto $n_0$), NO se puede aplicar el criterio de comparación (luego con el criterio de Leibniz para alternadas se probará que converge condicionalmente).',
            theoremName: 'Hipótesis de Signo del Criterio de Comparación',
            hypotheses: [
              {
                label: 'Signo constante desde algún $n_0$',
                conditionKatex: 'a_n \\ge 0 \\text{ (o } a_n \\le 0\\text{) } \\forall n \\ge n_0',
                verified: false,
                justification: '$a_n = (-1)^n / n$ toma infinitos valores positivos e infinitos negativos.',
              },
            ],
            formulaKatex: '\\text{Signo alternado} \\implies \\text{no se puede aplicar el criterio de comparación}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d) $\\sum_{n=1}^{\\infty} \\left[3 + \\frac{(-1)^n}{2n}\\right]$',
        questionPrompt: 'Discutir mediante comparación $\\sum_{n=1}^{\\infty} \\left[3 + \\frac{(-1)^n}{2n}\\right]$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Términos positivos acotados inferiormente por $5/2$',
            explanation: 'Aunque aparece $(-1)^n$, como $\\left|\\frac{(-1)^n}{2n}\\right| \\le \\frac{1}{2}$ para todo $n \\ge 1$, todo término es estrictamente positivo: $3 + \\frac{(-1)^n}{2n} \\ge 3 - \\frac{1}{2} = \\frac{5}{2} > 0$. Comparando por debajo con la serie divergente $\\sum_{n=1}^\\infty \\frac{5}{2}$ (o por $\\lim a_n = 3 \\ne 0$), diverge.',
            formulaKatex: 'a_n \\ge \\frac{5}{2} > 0 \\quad \\forall n \\ge 1 \\quad \\land \\quad \\sum_{n=1}^\\infty \\frac{5}{2} \\text{ diverge} \\implies \\text{divergente}',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e) $\\sum_{n=1}^{\\infty} \\frac{\\ln(1/n)}{n}$',
        questionPrompt: 'Discutir mediante comparación $\\sum_{n=1}^{\\infty} \\frac{\\ln(1/n)}{n}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Serie de términos no positivos ($a_n = -\\frac{\\ln n}{n} \\le 0$)',
            explanation: 'Sacamos el signo menos fuera: $\\sum_{n=1}^\\infty \\frac{\\ln(1/n)}{n} = -\\sum_{n=1}^\\infty \\frac{\\ln n}{n}$, quedando todos los términos $\\ge 0$. Para $n \\ge 3 > e$ se cumple $\\ln n > 1 \\implies \\frac{\\ln n}{n} > \\frac{1}{n} > 0$. Como la serie armónica $\\sum \\frac{1}{n}$ diverge, nuestra serie diverge (a $-\\infty$).',
            formulaKatex: '\\frac{\\ln n}{n} > \\frac{1}{n} > 0 \\;\\;(\\forall n \\ge 3) \\implies \\sum_{n=1}^\\infty \\frac{\\ln n}{n} \\text{ DV} \\implies \\sum_{n=1}^\\infty \\frac{\\ln(1/n)}{n} \\text{ divergente}',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f) $\\sum_{n=1}^{\\infty} \\frac{1}{n!}$',
        questionPrompt: 'Discutir mediante comparación $\\sum_{n=1}^{\\infty} \\frac{1}{n!}$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Mayoración por $2^{-(n-1)}$ para todo $n \\ge 1$',
            explanation: 'Como $n! = 1 \\cdot 2 \\cdot 3 \\cdots n \\ge 1 \\cdot 2 \\cdot 2 \\cdots 2 = 2^{n-1}$ para todo $n \\ge 1$ (también sirve $\\frac{1}{n!} \\le \\frac{1}{n(n-1)}$ para $n \\ge 2$), tenemos $0 < \\frac{1}{n!} \\le \\left(\\frac{1}{2}\\right)^{n-1}$, mayorada por una geométrica convergente.',
            formulaKatex: '0 < \\frac{1}{n!} \\le \\left(\\frac{1}{2}\\right)^{n-1} \\;\\;(\\forall n \\ge 1) \\implies \\text{convergente}',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Convergente; b) Convergente; c) No se puede aplicar el criterio de comparación; d) Divergente; e) Divergente; f) Convergente.',
      katex: 'a)\\; \\text{CV} \\quad | \\quad b)\\; \\text{CV} \\quad | \\quad c)\\; \\text{No aplicable} \\quad | \\quad d)\\; \\text{DV} \\quad | \\quad e)\\; \\text{DV} \\quad | \\quad f)\\; \\text{CV}',
    },
    difficulty: 'Intermedio',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra de Análisis Matemático I — UTN FRBA',
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Docentes de Práctica',
      text: 'No te dejes engañar por el $(-1)^n$ en $d)$: $3 + \\frac{(-1)^n}{2n}$ es SIEMPRE positivo ($\\ge 2{,}5$), por eso sí aplica comparación; en cambio $c)$ alterna signo y la comparación queda prohibida.',
    },
    referenceFormula: {
      formula: '0 \\le a_n \\le b_n:\\; \\big(\\sum b_n \\text{ CV} \\implies \\sum a_n \\text{ CV}\\big), \\qquad \\big(\\sum a_n \\text{ DV} \\implies \\sum b_n \\text{ DV}\\big)',
      title: 'Criterio de Comparación Directa',
      canonPage: 'Página 12 de 16',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
    },
    examTraps: [
      {
        title: 'Acotar $\\frac{1}{n!}$ con $\\frac{1}{n}$ hacia arriba y concluir divergencia o duda',
        mistakeType: 'Desigualdad Inútil',
        explanation: 'Escribir $\\frac{1}{n!} \\le \\frac{1}{n}$ es cierto pero inútil porque $\\sum \\frac{1}{n}$ diverge; para probar convergencia necesitás mayorar con una serie CONVERGENTE como $2^{-(n-1)}$ o $\\frac{1}{n(n-1)}$.',
      },
    ],
    qaDiscussion: [
      {
        id: 'q-am1-tp8-24-1',
        author: 'Valentín Ferreyra',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: 'En $e)$, ¿cómo aplico comparación si $\\frac{\\ln(1/n)}{n}$ es negativa?',
        votes: 16,
        answers: [
          {
            author: 'Docente AM I',
            role: 'Ayudante de Cátedra',
            isTeacher: true,
            votes: 15,
            timeAgo: 'hace 1 día',
            text: 'Como todos los términos tienen el mismo signo ($\\le 0$), multiplicás por $-1$ la serie completa: $\\sum (-a_n)$ tiene términos no negativos y diverge por comparación con $\\sum 1/n$, luego $\\sum a_n = -\\sum (-a_n)$ también diverge.',
          },
        ],
      },
    ],
  },
];
