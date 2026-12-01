import { Exercise } from '@/types/exercise';

export const AM1_TP7_S2_EXERCISES: Exercise[] = [
  {
    id: 'am1-tp7-07',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 7,
    title: 'Convergencia de Integrales Impropias por Criterios de Comparación',
    shortTitle: 'Criterios de comparación (a–h)',
    shortSummary: 'Analizar la convergencia de 8 integrales impropias (a–h) verificando no negatividad y aplicando Comparación Directa / en el Límite contra p-integrales y exponenciales.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 7)',
    difficulty: 'Avanzado',
    tags: ['Criterio de Comparación', 'Integrales Impropias', 'p-Integrales', 'Hipótesis de Positividad'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '95% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Utilizando el Criterio de Comparación analice la convergencia de las siguientes integrales:
a) $\\int_{1}^{+\\infty} e^{-x^2}\\,dx$
b) $\\int_{0}^{+\\infty} e^{-x^2}\\,dx$
c) $\\int_{0}^{+\\infty} \\frac{5 + \\cos^2 x}{x^2 + 1}\\,dx$
d) $\\int_{0}^{+\\infty} \\frac{1}{x^2 + e^{5x}}\\,dx$
e) $\\int_{0}^{+\\infty} \\frac{e^x}{x^2 + e^{5x}}\\,dx$
f) $\\int_{1}^{+\\infty} \\frac{\\sqrt[3]{4 + \\sqrt{x}}}{\\sqrt{x}}\\,dx$
g) $\\int_{0}^{\\pi/6} \\frac{1}{x\\,\\sen(3x)}\\,dx$
h) $\\int_{0}^{2} \\frac{1}{e^{3\\sqrt{x}}\\sqrt{x}}\\,dx$`,
    initialData: [
      {
        label: 'Criterio de Comparación Directa',
        symbol: '0 \\le f(x) \\le g(x)',
        value: 'g \\text{ CV} \\implies f \\text{ CV};\\; f \\text{ DV} \\implies g \\text{ DV}',
        unit: 'hipótesis f, g ≥ 0',
        colorKey: 'velocity',
        whyThisData: 'Para aplicar comparación directa es obligatorio verificar primero que ambas funciones son no negativas ($0 \\le f(x) \\le g(x)$) en la cola o entorno singular.',
        mentionInStatement: 'Criterio de Comparación',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Comparación 7a): 0 < e^{-x²} ≤ e^{-x} en [1; +∞)',
      subtitle: 'La exponencial e^{-x} (ámbar) acota por encima a e^{-x²} (azul) y su integral converge a e⁻¹',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [0.5, 4],
      yRange: [0, 0.6],
      probeInitial: 1.5,
      curves: [
        {
          id: 'ex2',
          label: 'f(x) = e^{-x²}',
          expr: 'x >= 1 ? exp(-x*x) : NaN',
          color: '#38bdf8',
        },
        {
          id: 'ex1',
          label: 'Cota g(x) = e^{-x}',
          expr: 'x >= 1 ? exp(-x) : NaN',
          color: '#fbbf24',
          dashed: true,
        },
      ],
      shadedRegion: {
        upperExpr: 'exp(-x*x)',
        xMin: 1,
        xMax: 4,
        label: 'Área convergente bajo e^{-x²}',
        interactiveUpperSlider: {
          min: 1.5,
          max: 4,
          step: 0.25,
          initial: 3,
          label: 'Límite superior b',
        },
      },
    },
    strategy: {
      phenomenon: 'Determinación de convergencia de integrales sin primitiva elemental acotando su integrando no negativo contra integrales exponenciales o $p$-integrales conocidas.',
      referenceSystem: 'Criterios de Comparación Directa y Comparación en el Límite ($0 \\le f, g$) junto con los resultados de $p$-integrales de 1ª y 2ª especie.',
      roadmap: 'En cada inciso verificamos la no negatividad del integrando $\\rightarrow$ construimos una desigualdad válida en el dominio de integración $\\rightarrow$ concluimos convergencia o divergencia por el comportamiento de la integral de referencia.',
    },
    glossary: [
      {
        symbol: 'p\\text{-integral}',
        name: 'Patrón de comparación',
        description: 'En $[1; +\\infty)$ converge $\\iff p > 1$; en $(0; a]$ (en $0^+$) converge $\\iff p < 1$.',
        value: '1ª: p > 1; 2ª: p < 1',
        colorKey: 'time',
        status: 'Constante física',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Inciso a): ∫₁^{+∞} e^{-x²} dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{1}^{+\\infty} e^{-x^2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar $0 < e^{-x^2} \\le e^{-x}$ para $x \\ge 1$',
            explanation: 'En $[1; +\\infty)$ se verifica $x^2 \\ge x \\implies -x^2 \\le -x$. Como la exponencial es positiva y creciente:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'No negatividad y acotación en [1; +∞)',
                conditionKatex: '0 < e^{-x^2} \\le e^{-x} \\quad \\forall x \\ge 1',
                verified: true,
                justification: 'Para $x \\ge 1$ vale $x^2 \\ge x$ y toda exponencial es estrictamente positiva.',
              },
              {
                label: 'Convergencia de la integral mayorante',
                conditionKatex: '\\int_1^{+\\infty} e^{-x}\\,dx = e^{-1} < +\\infty',
                verified: true,
                justification: 'Integral exponencial convergente ($k = -1 < 0$ en ej. 6 a).',
              },
            ],
            formulaKatex: '0 < e^{-x^2} \\le e^{-x} \\;(\\forall x \\ge 1) \\quad\\land\\quad \\int_1^{+\\infty} e^{-x}\\,dx = \\lim_{b\\to+\\infty}\\big[-e^{-x}\\big]_1^b = \\frac{1}{e}',
            resultKatex: '\\text{Convergente}',
            didacticNotes: [
              'Cuidado con la errata del apunte Resumen 2º p. 8: la comparación correcta para $x \\ge 1$ es con $e^{-x}$, nunca con $e^x$.',
            ],
            keyTakeaway: 'Acotar por una exponencial negativa convergente prueba la convergencia sin necesidad de primitiva elemental.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Inciso b): ∫₀^{+∞} e^{-x²} dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{0}^{+\\infty} e^{-x^2}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Partir en $[0; 1]$ (propia) y $[1; +\\infty)$ (convergente por a)',
            explanation: 'Escribimos $\\int_0^{+\\infty} e^{-x^2}\\,dx = \\int_0^1 e^{-x^2}\\,dx + \\int_1^{+\\infty} e^{-x^2}\\,dx$. El primer término es una integral propia finita ($e^{-x^2}$ es continua en $[0; 1]$) y el segundo converge por el inciso a):',
            formulaKatex: '\\int_0^{+\\infty} e^{-x^2}\\,dx = \\underbrace{\\int_0^1 e^{-x^2}\\,dx}_{\\text{propia (finita)}} + \\underbrace{\\int_1^{+\\infty} e^{-x^2}\\,dx}_{\\text{CV por inciso a)}}',
            resultKatex: '\\text{Convergente}',
            keyTakeaway: 'En $[0; 1)$ no vale $x^2 \\ge x$, por eso es obligatorio separar en $x = 1$ antes de usar $e^{-x^2} \\le e^{-x}$.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Inciso c): ∫₀^{+∞} (5 + cos² x)/(x² + 1) dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{0}^{+\\infty} \\frac{5 + \\cos^2 x}{x^2 + 1}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar $0 < \\frac{5 + \\cos^2 x}{x^2 + 1} \\le \\frac{6}{x^2 + 1}$ en $[0; +\\infty)$',
            explanation: 'Como $0 \\le \\cos^2 x \\le 1$, el numerador está acotado entre $5$ y $6$, y el denominador es positivo:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Positividad y cota superior',
                conditionKatex: '0 < \\frac{5 + \\cos^2 x}{x^2 + 1} \\le \\frac{6}{x^2 + 1} \\quad \\forall x \\ge 0',
                verified: true,
                justification: '$5 + \\cos^2 x \\le 5 + 1 = 6$ y $x^2 + 1 \\ge 1 > 0$.',
              },
              {
                label: 'Convergencia de la mayorante',
                conditionKatex: '\\int_0^{+\\infty} \\frac{6}{x^2 + 1}\\,dx = 3\\pi < +\\infty',
                verified: true,
                justification: '$6\\lim_{b\\to+\\infty}[\\arctg x]_0^b = 6(\\pi/2) = 3\\pi$.',
              },
            ],
            formulaKatex: '0 < \\frac{5 + \\cos^2 x}{x^2 + 1} \\le \\frac{6}{x^2 + 1}, \\qquad \\int_0^{+\\infty} \\frac{6}{x^2+1}\\,dx = 3\\pi',
            resultKatex: '\\text{Convergente}',
            keyTakeaway: 'Aprovechar la acotación $\\cos^2 x \\le 1$ reduce el cociente a $\\frac{6}{x^2 + 1}$.',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Inciso d): ∫₀^{+∞} 1/(x² + e^{5x}) dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{0}^{+\\infty} \\frac{1}{x^2 + e^{5x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar el denominador por debajo con $e^{5x}$ (o $x^2 + 1$)',
            explanation: 'Para todo $x \\ge 0$ se cumple $x^2 \\ge 0$ y $e^{5x} \\ge 1$, por lo que $x^2 + e^{5x} \\ge e^{5x} > 0$:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Positividad y cota superior exponencial',
                conditionKatex: '0 < \\frac{1}{x^2 + e^{5x}} \\le e^{-5x} \\quad \\forall x \\ge 0',
                verified: true,
                justification: '$x^2 \\ge 0 \\implies x^2 + e^{5x} \\ge e^{5x} > 0$.',
              },
              {
                label: 'Convergencia de ∫₀^{+∞} e^{-5x} dx',
                conditionKatex: '\\int_0^{+\\infty} e^{-5x}\\,dx = \\frac{1}{5} < +\\infty',
                verified: true,
                justification: 'Exponencial con exponente $-5x$ ($k = -5 < 0$).',
              },
            ],
            formulaKatex: '0 < \\frac{1}{x^2 + e^{5x}} \\le e^{-5x}, \\qquad \\int_0^{+\\infty} e^{-5x}\\,dx = \\lim_{b\\to+\\infty}\\left[-\\frac{e^{-5x}}{5}\\right]_0^b = \\frac{1}{5}',
            resultKatex: '\\text{Convergente}',
            keyTakeaway: 'Eliminar un sumando positivo del denominador agranda la fracción y da una cota directa.',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Inciso e): ∫₀^{+∞} e^x / (x² + e^{5x}) dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{0}^{+\\infty} \\frac{e^x}{x^2 + e^{5x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar por $e^{-4x}$ en $[0; +\\infty)$',
            explanation: 'Como $x^2 \\ge 0$ y $e^x > 0$ en $[0; +\\infty)$, resulta $x^2 + e^{5x} \\ge e^{5x} > 0$:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Positividad y cota superior',
                conditionKatex: '0 < \\frac{e^x}{x^2 + e^{5x}} \\le \\frac{e^x}{e^{5x}} = e^{-4x} \\quad \\forall x \\ge 0',
                verified: true,
                justification: 'El denominador supera a $e^{5x}$ y el numerador $e^x$ es positivo.',
              },
              {
                label: 'Convergencia de la mayorante',
                conditionKatex: '\\int_0^{+\\infty} e^{-4x}\\,dx = \\frac{1}{4} < +\\infty',
                verified: true,
                justification: 'Integral exponencial con $k = -4 < 0$.',
              },
            ],
            formulaKatex: '0 < \\frac{e^x}{x^2 + e^{5x}} \\le e^{-4x}, \\qquad \\int_0^{+\\infty} e^{-4x}\\,dx = \\frac{1}{4}',
            resultKatex: '\\text{Convergente}',
            keyTakeaway: 'El término $e^{5x}$ domina por completo a $e^x$ y $x^2$ en el infinito.',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Inciso f): ∫₁^{+∞} ∛(4 + √x) / √x dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{1}^{+\\infty} \\frac{\\sqrt[3]{4 + \\sqrt{x}}}{\\sqrt{x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotar por debajo con $1/\\sqrt{x}$ ($p$-integral con $p = 1/2$)',
            explanation: 'Para $x \\ge 1$, $\\sqrt{x} \\ge 1 \\implies 4 + \\sqrt{x} \\ge 5 > 1 \\implies \\sqrt[3]{4 + \\sqrt{x}} > 1$:',
            theoremName: 'Criterio de Comparación Directa',
            hypotheses: [
              {
                label: 'Positividad y cota inferior en [1; +∞)',
                conditionKatex: '\\frac{\\sqrt[3]{4 + \\sqrt{x}}}{\\sqrt{x}} > \\frac{1}{\\sqrt{x}} > 0 \\quad \\forall x \\ge 1',
                verified: true,
                justification: 'Numerador mayor que $1$ y denominador $\\sqrt{x} > 0$.',
              },
              {
                label: 'Divergencia de la minorante',
                conditionKatex: '\\int_1^{+\\infty} \\frac{dx}{x^{1/2}} = +\\infty',
                verified: true,
                justification: '$p$-integral de 1ª especie con $p = 1/2 \\le 1$.',
              },
            ],
            formulaKatex: '\\frac{\\sqrt[3]{4 + \\sqrt{x}}}{\\sqrt{x}} > \\frac{1}{x^{1/2}} > 0 \\;(\\forall x \\ge 1), \\qquad \\int_1^{+\\infty} x^{-1/2}\\,dx = +\\infty',
            resultKatex: '\\text{Divergente}',
            keyTakeaway: 'El integrando decrece aún más lento que $x^{-1/2}$, por lo que diverge a $+\\infty$.',
          },
        ],
      },
      {
        letter: 'g',
        title: 'Inciso g): ∫₀^{π/6} 1 / (x sen(3x)) dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{0}^{\\pi/6} \\frac{1}{x\\,\\sen(3x)}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: '2ª especie en $0^+$; comparar con $\\frac{1}{3x^2}$ ($p$-integral con $p = 2$)',
            explanation: 'Para $x \\in (0; \\pi/6]$ vale $0 < 3x \\le \\pi/2$, luego $0 < \\sen(3x) \\le 3x$, por lo que $0 < x\\sen(3x) \\le 3x^2$ (o equivalentemente por Comparación en el Límite $\\lim_{x\\to 0^+}\\frac{1/(x\\sen 3x)}{1/(3x^2)} = \\lim_{x\\to 0^+}\\frac{3x}{\\sen 3x} = 1$):',
            theoremName: 'Criterio de Comparación Directa (2ª especie en 0⁺)',
            hypotheses: [
              {
                label: 'Positividad y cota inferior en (0; π/6]',
                conditionKatex: '\\frac{1}{x\\,\\sen(3x)} \\ge \\frac{1}{3x^2} > 0 \\quad \\forall x \\in (0; \\pi/6]',
                verified: true,
                justification: 'Como $\\sen u \\le u$ para $u > 0$, se invierte la desigualdad positiva.',
              },
              {
                label: 'Divergencia de la p-integral minorante en 0⁺',
                conditionKatex: '\\int_0^{\\pi/6} \\frac{dx}{3x^2} = +\\infty',
                verified: true,
                justification: '$p$-integral de 2ª especie en $0^+$ con $p = 2 \\ge 1$ diverge.',
              },
            ],
            formulaKatex: '\\frac{1}{x\\,\\sen(3x)} \\ge \\frac{1}{3x^2} > 0, \\qquad \\int_0^{\\pi/6} \\frac{dx}{3x^2} = \\lim_{t\\to 0^+}\\left[-\\frac{1}{3x}\\right]_t^{\\pi/6} = +\\infty',
            resultKatex: '\\text{Divergente}',
            keyTakeaway: 'Cerca de $x = 0^+$, $\\frac{1}{x\\sen(3x)}$ se comporta como $\\frac{1}{3x^2}$ ($p = 2 \\ge 1$), divergiendo.',
          },
        ],
      },
      {
        letter: 'h',
        title: 'Inciso h): ∫₀² 1 / (e^{3√x} √x) dx',
        questionPrompt: 'Analizar la convergencia de $\\int_{0}^{2} \\frac{1}{e^{3\\sqrt{x}}\\sqrt{x}}\\,dx$.',
        steps: [
          {
            stepNumber: 1,
            title: '2ª especie en $0^+$; acotar por $\\frac{1}{\\sqrt{x}}$ ($p$-integral con $p = 1/2 < 1$)',
            explanation: 'Para todo $x \\in (0; 2]$, como $3\\sqrt{x} > 0$, resulta $e^{3\\sqrt{x}} > 1$:',
            theoremName: 'Criterio de Comparación Directa (2ª especie en 0⁺)',
            hypotheses: [
              {
                label: 'Positividad y cota superior en (0; 2]',
                conditionKatex: '0 < \\frac{1}{e^{3\\sqrt{x}}\\sqrt{x}} < \\frac{1}{\\sqrt{x}} = \\frac{1}{x^{1/2}} \\quad \\forall x \\in (0; 2]',
                verified: true,
                justification: '$e^{3\\sqrt{x}} > 1$ y $\\sqrt{x} > 0$ en $(0; 2]$.',
              },
              {
                label: 'Convergencia de la p-integral mayorante en 0⁺',
                conditionKatex: '\\int_0^2 \\frac{dx}{x^{1/2}} = 2\\sqrt{2} < +\\infty',
                verified: true,
                justification: '$p$-integral de 2ª especie en $0^+$ con $p = 1/2 < 1$ converge.',
              },
            ],
            formulaKatex: '0 < \\frac{1}{e^{3\\sqrt{x}}\\sqrt{x}} < x^{-1/2}, \\qquad \\int_0^2 x^{-1/2}\\,dx = \\lim_{t\\to 0^+}\\big[2\\sqrt{x}\\big]_t^2 = 2\\sqrt{2}',
            resultKatex: '\\text{Convergente}',
            keyTakeaway: 'Cerca de $0^+$, $e^{3\\sqrt{x}} \\to 1$ y la singularidad es del tipo $x^{-1/2}$ ($p = 1/2 < 1$), convergente.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Criterio de Comparación Directa y p-Integrales',
      formula: '0\\le f(x)\\le g(x) \\implies \\left(\\int g\\text{ CV}\\implies\\int f\\text{ CV}\\right) \\land \\left(\\int f\\text{ DV}\\implies\\int g\\text{ DV}\\right)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 16',
    },
    examTraps: [
      {
        title: 'Invertir la regla de p-integrales entre 1ª y 2ª especie',
        mistakeType: 'Error clásico en p-integrales',
        explanation: 'En $[1; +\\infty)$ converge para $p > 1$; en $(0; a]$ (singularidad en $0^+$) converge para $p < 1$! En $p = 1$ divergen ambas.',
      },
      {
        title: 'Usar desigualdades en sentido contrario al criterio',
        mistakeType: 'Error lógico de comparación',
        explanation: 'Acotar $f \\le g$ cuando $\\int g$ DIVERGE no sirve para nada, igual que acotar $f \\ge g$ cuando $\\int g$ CONVERGE.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Antes de escribir la desigualdad en Comparación Directa, chequeá siempre la positividad ($0 \\le f(x) \\le g(x)$) en TODO el intervalo (o separá un tramo propio como en 7 b).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-07-1',
        author: 'Ignacio M.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿En 7 g) se puede usar Comparación en el Límite en vez de sen(3x) ≤ 3x?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí! Con $g(x) = \\frac{1}{3x^2}$, como $f, g > 0$ en $(0; \\pi/6]$ y $\\lim_{x\\to 0^+}\\frac{f(x)}{g(x)} = \\lim_{x\\to 0^+}\\frac{3x}{\\sen(3x)} = 1 \\in (0; +\\infty)$, ambas tienen el mismo carácter (divergen).',
            votes: 20,
            timeAgo: 'Hace 5 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Convergen: a), b), c), d), e), h). Divergen: f), g).',
      katex: '\\text{CV: a), b), c), d), e), h)}; \\qquad \\text{DV: f), g)}',
    },
  },

  {
    id: 'am1-tp7-08',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 8,
    title: 'Áreas con Asíntotas Vertical y Horizontal de f(x) = 1/√(x+1) + 3',
    shortTitle: 'Áreas asintóticas de 1/√(x+1) + 3',
    shortSummary: 'Graficar f(x) = 1/√(x+1) + 3, probar que el área hasta la A.H. y=3 en x≥0 diverge a +∞, y calcular el área 5 entre f, los ejes y la A.V. x=-1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 7)',
    difficulty: 'Intermedio',
    tags: ['Área Impropia', 'Asíntota Horizontal', 'Asíntota Vertical', 'Interpretación Geométrica'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Dada $f(x) = \\frac{1}{\\sqrt{x + 1}} + 3$:
a) Representarla gráficamente.
b) Determinar, si es posible, el área de la región limitada por la gráfica de $f$ y su asíntota horizontal con $x \\ge 0$. Interpretar en un gráfico.
c) Determinar, si es posible, el área de la región limitada por la gráfica de $f(x)$, los ejes coordenados y la asíntota vertical. Interpretar en un gráfico.`,
    initialData: [
      {
        label: 'Dominio y asíntotas de f',
        symbol: '\\operatorname{Dom}(f)',
        value: '(-1; +\\infty)',
        unit: 'A.V. x=-1, A.H. y=3',
        colorKey: 'distance',
        whyThisData: 'El radicando en el denominador exige $x + 1 > 0 \\iff x > -1$, generando asíntota vertical en $x = -1$ y asíntota horizontal en $y = 3$.',
        mentionInStatement: 'f(x) = 1/√(x+1) + 3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Región de Área Finita (= 5) entre f(x) = 1/√(x+1) + 3, los Ejes y la A.V. x = -1',
      subtitle: 'En [-1; 0] el área converge a 5; en cambio, entre f(x) y la A.H. y = 3 para x ≥ 0 el área diverge a +∞',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.3, 5],
      yRange: [0, 8],
      probeInitial: -0.5,
      curves: [
        {
          id: 'f8',
          label: 'f(x) = 1/√(x + 1) + 3',
          expr: 'x > -1 ? 1 / sqrt(x + 1) + 3 : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: -1, label: 'A.V. x = -1', color: '#fbbf24' },
        { type: 'horizontal', value: 3, label: 'A.H. y = 3', color: '#34d399' },
      ],
      shadedRegion: {
        upperExpr: 'x > -1 ? 1 / sqrt(x + 1) + 3 : NaN',
        xMin: -1,
        xMax: 0,
        label: 'Área en (-1; 0] = 5',
      },
      points: [
        { x: 0, y: 4, label: '(0; 4)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon: 'Contraste geométrico entre un área no acotada divergente hacia $+\\infty$ (cola $1/\\sqrt{x+1}$ de orden $p = 1/2$) y un área no acotada convergente hacia la A.V. $x = -1$ (orden $p = 1/2 < 1$).',
      referenceSystem: 'Asíntota vertical $x = -1$ (en 2ª especie) y asíntota horizontal $y = 3$ (en 1ª especie sobre $[0; +\\infty)$).',
      roadmap: 'En a) hallamos dominio, asíntotas y ordenada al origen $(0; 4)$. En b) calculamos $\\int_0^{+\\infty}(f(x) - 3)\\,dx$ y probamos que diverge. En c) calculamos $\\int_{-1}^0 f(x)\\,dx$ como límite $t \\to -1^+$ obteniendo área $5$.',
    },
    glossary: [
      {
        symbol: 'A_c = 5',
        name: 'Área en (-1; 0]',
        description: 'Área finita comprendida entre $f(x)$, $y = 0$, $x = 0$ y $x = -1$.',
        value: '5',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Estudio gráfico de f(x) = 1/√(x+1) + 3',
        questionPrompt: 'Representar gráficamente $f(x) = \\frac{1}{\\sqrt{x + 1}} + 3$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Determinar dominio, asíntotas e intersecciones',
            explanation: 'Dominio $(-1; +\\infty)$. Como $f(x) > 3 > 0$, no corta al eje $x$. Corta al eje $y$ en $f(0) = 4$:',
            formulaKatex: '\\text{A.V.: } x = -1 \\;\\left(\\lim_{x\\to -1^+} f(x) = +\\infty\\right); \\qquad \\text{A.H.: } y = 3 \\;\\left(\\lim_{x\\to +\\infty} f(x) = 3\\right)',
            resultKatex: '\\text{Curva decreciente en } (-1; +\\infty) \\text{ pasando por } (0; 4)',
            keyTakeaway: 'Es la traslación de $1/\\sqrt{x}$ una unidad a la izquierda y tres hacia arriba.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Área entre f y la asíntota horizontal y = 3 para x ≥ 0',
        questionPrompt: 'Determinar, si es posible, el área de la región limitada por la gráfica de $f$ y su asíntota horizontal con $x \\ge 0$.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $\\int_0^{+\\infty} (f(x) - 3)\\,dx$ como límite de 1ª especie',
            explanation: 'Como $f(x) > 3$ en $[0; +\\infty)$, el área entre techo $f(x)$ y piso $y = 3$ viene dada por la integral impropia de 1ª especie:',
            formulaKatex: 'A_b = \\int_0^{+\\infty} \\left(\\frac{1}{\\sqrt{x + 1}} + 3 - 3\\right)dx = \\lim_{b\\to+\\infty}\\int_0^b (x + 1)^{-1/2}\\,dx = \\lim_{b\\to+\\infty}\\big[2\\sqrt{x + 1}\\big]_0^b',
            substitutionKatex: '= \\lim_{b\\to+\\infty} \\big(2\\sqrt{b + 1} - 2\\big) = +\\infty',
            resultKatex: '\\text{No es posible (el área diverge a } +\\infty\\text{)}',
            keyTakeaway: 'La franja entre $f(x)$ y su A.H. $y = 3$ para $x \\ge 0$ encierra área infinita.',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Área limitada por f(x), los ejes coordenados y la A.V. x = -1',
        questionPrompt: 'Determinar, si es posible, el área de la región limitada por $f(x)$, los ejes coordenados y la asíntota vertical.',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $\\int_{-1}^0 f(x)\\,dx$ como integral impropia de 2ª especie',
            explanation: 'La región está comprendida entre $x = -1$ (A.V.) y $x = 0$ (eje $y$), con techo $f(x) > 0$ y piso $y = 0$ (eje $x$). Tomamos el límite por derecha $t \\to -1^+$:',
            formulaKatex: 'A_c = \\int_{-1}^0 \\left(\\frac{1}{\\sqrt{x + 1}} + 3\\right)dx = \\lim_{t\\to -1^+}\\big[2\\sqrt{x + 1} + 3x\\big]_t^0',
            substitutionKatex: '= \\lim_{t\\to -1^+}\\big((2 + 0) - (2\\sqrt{t + 1} + 3t)\\big) = 2 - (0 - 3) = 5',
            resultKatex: '\\text{Es posible: la integral impropia converge y el área es } 5',
            keyTakeaway: 'Aunque la curva sube hasta $+\\infty$ pegada a $x = -1$, la región entre $x = -1$ y $x = 0$ tiene área finita igual a $5$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Área Bajo Curva con Asíntotas por Integral Impropia',
      formula: 'A = \\lim_{t\\to a^+}\\int_t^b \\big(f_{\\text{techo}}(x) - f_{\\text{piso}}(x)\\big)\\,dx',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar restar y = 3 (la asíntota horizontal) en el inciso b)',
        mistakeType: 'Error de techo menos piso',
        explanation: 'El inciso b) pide el área entre $f(x)$ y su A.H. $y = 3$, por lo que el integrando es $f(x) - 3 = 1/\\sqrt{x+1}$ (si bien sin restar $3$ también divergiría, el planteo del área entre dos curvas exige techo menos piso).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'El ejercicio 8 muestra una paradoja clásica muy linda: la misma función $1/\\sqrt{x+1}$ tiene área INFINITA en su cola horizontal hacia $+\\infty$, pero área FINITA ($5$) en su pico vertical contra la asíntota $x = -1$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-08-1',
        author: 'Camila T.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Cómo sé que la región del inciso c) está entre x = -1 y x = 0 y no hacia la derecha de 0?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque menciona "los ejes coordenados Y la asíntota vertical": el único recinto cerrado lateralmente entre la A.V. $x = -1$ y el eje $y$ ($x = 0$) es el intervalo $(-1; 0]$, acotado abajo por el eje $x$ ($y = 0$).',
            votes: 16,
            timeAgo: 'Hace 4 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b) No es posible ($\\int_0^{+\\infty} (f(x) - 3)\\,dx = +\\infty$). c) Sí es posible: la integral impropia $\\int_{-1}^0 f(x)\\,dx$ converge a $5$.',
      katex: 'b)\\; \\text{No es posible } (+\\infty); \\qquad c)\\; \\text{Área} = 5',
    },
  },

  {
    id: 'am1-tp7-09',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 9,
    title: 'Área Impropia Divergente de f(x) = tg x · sec x en [0; π]',
    shortTitle: 'Área de tg x · sec x en [0; π]',
    shortSummary: 'Detectar la asíntota vertical interior en x = π/2 de f(x) = tg x · sec x ≥ 0 en [0; π] y probar que el área diverge a +∞.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 7)',
    difficulty: 'Intermedio',
    tags: ['Área Impropia', 'Segunda Especie', 'Asíntota Vertical Interior', 'Trigonometría'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Dada $f(x) = \\tg x \\cdot \\sec x$, esquematizar y determinar si es posible el área de la región limitada por la gráfica de $f$, el eje $x$ con $0 \\le x \\le \\pi$.`,
    initialData: [
      {
        label: 'Signo y singularidad en [0; π]',
        symbol: 'f(x) = \\frac{\\sen x}{\\cos^2 x}',
        value: 'f(x) \\ge 0,\\; \\text{A.V. } x = \\frac{\\pi}{2}',
        unit: '0 ≤ x ≤ π',
        colorKey: 'acceleration',
        whyThisData: 'Como $\\sen x \\ge 0$ y $\\cos^2 x > 0$ en $[0; \\pi]\\setminus\\{\\pi/2\\}$, la función nunca es negativa en $[0; \\pi]$ y presenta una asíntota vertical interior en $x = \\pi/2$.',
        mentionInStatement: 'f(x) = tg x · sec x, 0 ≤ x ≤ π',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'f(x) = tg(x)·sec(x) = sen(x)/cos²(x) en [0; π]',
      subtitle: 'En ambos lados de la asíntota vertical x = π/2 la función es no negativa y el área diverge a +∞',
      xLabel: 'x (rad)',
      yLabel: 'f(x)',
      xRange: [0, 3.15],
      yRange: [0, 12],
      probeInitial: 1,
      curves: [
        {
          id: 'f9',
          label: 'f(x) = tg(x)·sec(x)',
          expr: '(x >= 0 && x <= PI && abs(cos(x)) > 0.05) ? sin(x)/(cos(x)*cos(x)) : NaN',
          color: '#38bdf8',
        },
      ],
      asymptotes: [
        { type: 'vertical', value: 1.5708, label: 'A.V. x = π/2', color: '#fbbf24' },
      ],
      shadedRegion: {
        upperExpr: 'abs(cos(x)) > 0.05 ? sin(x)/(cos(x)*cos(x)) : NaN',
        xMin: 0,
        xMax: 3.14,
        label: 'Área divergente (+∞)',
      },
    },
    strategy: {
      phenomenon: 'Imposibilidad de definir área finita en $[0; \\pi]$ debido a una asíntota vertical interior de orden $2$ en $x = \\pi/2$ con integrando positivo en ambos flancos.',
      referenceSystem: 'Partición obligatoria en $x = \\pi/2$ en dos integrales impropias de 2ª especie sobre $[0; \\pi/2)$ y $(\\pi/2; \\pi]$.',
      roadmap: 'Reescribimos $f(x) = \\frac{\\sen x}{\\cos^2 x} \\ge 0$ y localizamos la A.V. $x = \\pi/2$ $\\rightarrow$ partimos en $\\pi/2$ verificando que Barrow directo es inválido $\\rightarrow$ integramos $\\sec x$ en $[0; t]$ con $t \\to \\pi/2^-$ obteniendo $+\\infty$.',
    },
    glossary: [
      {
        symbol: 'x = \\frac{\\pi}{2}',
        name: 'Asíntota vertical interior',
        description: 'Único cero de $\\cos x$ en $[0; \\pi]$, donde $f(x) \\to +\\infty$ por ambos lados.',
        value: 'π/2 ∈ (0; π)',
        colorKey: 'acceleration',
        status: 'Dato inicial',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Analizar el signo de $f$ y localizar la asíntota vertical en $[0; \\pi]$',
        explanation: 'Reescribimos $f(x) = \\frac{\\sen x}{\\cos x}\\cdot\\frac{1}{\\cos x} = \\frac{\\sen x}{\\cos^2 x}$. Para $x \\in [0; \\pi]\\setminus\\{\\pi/2\\}$ se cumple $\\sen x \\ge 0$ y $\\cos^2 x > 0$, luego $f(x) \\ge 0$ en todo el intervalo (el gráfico yace por encima del eje $x$, con $f(0) = f(\\pi) = 0$ y simetría respecto a $x = \\pi/2$). Además, en $x = \\pi/2 \\in (0; \\pi)$:',
        theoremName: 'Regla de Barrow (impedimento por discontinuidad infinita)',
        hypotheses: [
          {
            label: 'Continuidad en [0; π]',
            conditionKatex: 'f \\in C([0; \\pi])',
            verified: false,
            justification: '$\\cos(\\pi/2) = 0$ y $\\lim_{x\\to \\pi/2} \\frac{\\sen x}{\\cos^2 x} = +\\infty$, por lo que $f$ es discontinua en $\\pi/2$.',
          },
        ],
        formulaKatex: 'f(x) = \\frac{\\sen x}{\\cos^2 x} \\ge 0, \\qquad \\lim_{x \\to \\frac{\\pi}{2}} f(x) = +\\infty',
        keyTakeaway: 'El área buscada corresponde a una integral impropia de 2ª especie partida en $x = \\pi/2$.',
      },
      {
        stepNumber: 2,
        title: 'Partir en $x = \\pi/2$ y evaluar $\\lim_{t\\to \\frac{\\pi}{2}^-} \\int_0^t \\tg x\\sec x\\,dx$',
        explanation: 'Con primitiva $(\\sec x)\' = \\tg x \\sec x$, analizamos la primera rama $[0; \\pi/2)$:',
        formulaKatex: '\\int_0^{\\pi/2} \\tg x\\sec x\\,dx = \\lim_{t\\to \\frac{\\pi}{2}^-} \\big[\\sec x\\big]_0^t = \\lim_{t\\to \\frac{\\pi}{2}^-} \\left(\\frac{1}{\\cos t} - 1\\right) = +\\infty',
        substitutionKatex: '\\text{Análogamente en } (\\pi/2; \\pi]:\\; \\lim_{s\\to \\frac{\\pi}{2}^+} \\big[\\sec x\\big]_s^{\\pi} = \\lim_{s\\to \\frac{\\pi}{2}^+} \\left(-1 - \\frac{1}{\\cos s}\\right) = +\\infty',
        resultKatex: '\\text{No es posible (la integral impropia diverge a } +\\infty\\text{)}',
        keyTakeaway: 'Al diverger los límites en ambos lados de la asíntota $x = \\pi/2$, el área de la región es infinita.',
      },
    ],
    referenceFormula: {
      title: 'Área con Discontinuidad Infinita Interior',
      formula: 'f(x) \\ge 0 \\;\\land\\; \\lim_{x\\to c^-}\\int_a^x f(t)\\,dt = +\\infty \\implies \\text{Área infinita (No es posible)}',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 8 de 16',
    },
    examTraps: [
      {
        title: 'Evaluar [sec x]₀^π = sec(π) - sec(0) = -1 - 1 = -2 sin ver la asíntota en π/2',
        mistakeType: 'Trampa clásica de Barrow atravesando A.V.',
        explanation: 'Evaluar $[\\sec x]_0^\\pi = -2$ viola la continuidad en $\\pi/2$ y da un resultado absurdo negativo para una función $f(x) \\ge 0$!',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'Siempre que te pidan un área en un intervalo $[a; b]$ con funciones trigonométricas como $\\tg x$ o $\\sec x$, verificá de inmediato si $\\pi/2$ (u otro cero de $\\cos x$) cae dentro de $[a; b]$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-09-1',
        author: 'Tomás L.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Cómo es que f(x) es positiva a la derecha de π/2 si tg x es negativa ahí?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en $(\\pi/2; \\pi)$ tanto $\\tg x$ como $\\sec x$ son NEGATIVAS, así que su producto $\\tg x \\cdot \\sec x = \\frac{\\sen x}{\\cos^2 x}$ es POSITIVO!',
            votes: 17,
            timeAgo: 'Hace 3 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'No es posible determinar un área finita: $f(x) = \\frac{\\sen x}{\\cos^2 x} \\ge 0$ presenta una asíntota vertical en $x = \\pi/2 \\in (0; \\pi)$ y ambas integrales impropias laterales divergen a $+\\infty$.',
      katex: '\\text{No es posible } \\left(\\lim_{t\\to \\frac{\\pi}{2}^-}\\int_0^t \\tg x\\sec x\\,dx = +\\infty\\right)',
    },
  },

  {
    id: 'am1-tp7-10',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 10,
    title: 'Recaudación Empresarial f(t) = t e^{5-t}: Máximo, Acumulado a t = 10 y Tiempo Ilimitado',
    shortTitle: 'Recaudación f(t) = t e^{5-t}',
    shortSummary: 'Hallar el instante de recaudación instantánea máxima (t = 1), lo recaudado hasta t = 10 (e⁵ - 11e⁻⁵) y el total a tiempo ilimitado (e⁵).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 7)',
    difficulty: 'Intermedio',
    tags: ['Aplicación Económica', 'Integración por Partes', 'Integral Impropia', 'Máximo Absoluto'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `En una empresa se determinó que la recaudación en cada instante $t$ está dada por $f(t) = t \\cdot e^{5 - t}$ millones de pesos.
a) ¿En qué momento la recaudación de dinero será máxima?
b) ¿Cuánto será lo recaudado hasta el instante $t = 10$?
c) ¿Cuánto se recaudaría si el tiempo fuese ilimitado? (suponer la variable $t$ continua).`,
    initialData: [
      {
        label: 'Tasa instantánea de recaudación',
        symbol: 'f(t)',
        value: 't\\,e^{5 - t}',
        unit: 'millones de $/u.t.',
        colorKey: 'distance',
        whyThisData: 'Para $t \\ge 0$, $f(t) \\ge 0$ mide la velocidad de ingreso; la recaudación acumulada en $[0; T]$ es $\\int_0^T f(t)\\,dt$.',
        mentionInStatement: 'f(t) = t.e^{5-t} millones de pesos',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Tasa de Recaudación f(t) = t·e^{5-t} y Recaudación Acumulada',
      subtitle: 'Pico máximo en t = 1 (f(1) = e⁴ ≈ 54,6) y área total acumulada convergente a e⁵ ≈ 148,41',
      xLabel: 't',
      yLabel: 'f(t)',
      xRange: [0, 12],
      yRange: [0, 62],
      probeInitial: 1,
      curves: [
        {
          id: 'f10',
          label: 'f(t) = t·e^{5-t}',
          expr: 'x >= 0 ? x * exp(5 - x) : NaN',
          color: '#38bdf8',
        },
      ],
      shadedRegion: {
        upperExpr: 'x * exp(5 - x)',
        xMin: 0,
        xMax: 12,
        label: 'Recaudación acumulada hasta T',
        interactiveUpperSlider: {
          min: 1,
          max: 12,
          step: 0.5,
          initial: 10,
          label: 'Instante final T',
        },
      },
      points: [
        { x: 1, y: 54.598, label: 'Máximo en t = 1', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon: 'Estudio combinado de máximo de tasa instantánea $f(t)$ mediante signo de $f\'(t)$, acumulación finita en $[0; 10]$ por partes e integral impropia de 1ª especie en $[0; +\\infty)$.',
      referenceSystem: 'Tiempo continuo $t \\ge 0$; integración por partes con prioridad ILPET ($u = t$, $dv = e^{5-t}dt$) y L\'Hôpital en $\\frac{b+1}{e^b}$ cuando $b \\to +\\infty$.',
      roadmap: 'En a) derivamos $f(t)$ y armamos tabla de monotonía en $[0; +\\infty)$ para $t = 1$. En b) integramos por partes y evaluamos en $[0; 10]$. En c) tomamos $\\lim_{b\\to+\\infty}\\int_0^b f(t)\\,dt$.',
    },
    glossary: [
      {
        symbol: 't = 1',
        name: 'Instante de recaudación instantánea máxima',
        description: 'Único punto crítico en $[0; +\\infty)$, donde $f(1) = e^4 \\approx 54{,}60$.',
        value: '1',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'e^5',
        name: 'Recaudación total ilimitada',
        description: 'Valor límite de $\\int_0^b t e^{5-t}\\,dt$ cuando $b \\to +\\infty$.',
        value: '≈ 148,41 millones',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Momento en que la recaudación instantánea será máxima',
        questionPrompt: '¿En qué momento la recaudación de dinero será máxima?',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivar $f(t) = t e^{5-t}$ y clasificar con tabla de monotonía en $[0; +\\infty)$',
            explanation: 'Calculamos $f\'(t)$ por regla del producto y cadena:',
            formulaKatex: "f'(t) = 1\\cdot e^{5-t} + t\\cdot (-e^{5-t}) = (1 - t)e^{5-t} = 0 \\iff t = 1",
            substitutionKatex: '\\begin{array}{c|ccc} t & [0; 1) & 1 & (1; +\\infty) \\\\ \\hline f\'(t) & + & 0 & - \\\\ f(t) & \\nearrow & \\text{Máx. abs. } (e^4) & \\searrow \\end{array}',
            resultKatex: 't = 1',
            keyTakeaway: 'La recaudación instantánea alcanza su máximo absoluto en $t = 1$.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Recaudación acumulada hasta t = 10',
        questionPrompt: '¿Cuánto será lo recaudado hasta el instante $t = 10$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Integrar por partes ($u = t$, $dv = e^{5-t}dt$) y aplicar Barrow en $[0; 10]$',
            explanation: 'Con $u = t \\implies du = dt$ y $dv = e^{5-t}dt \\implies v = -e^{5-t}$, calculamos la primitiva y evaluamos entre $0$ y $10$:',
            theoremName: 'Integración por Partes y Regla de Barrow',
            hypotheses: [
              {
                label: 'Continuidad de f en [0; 10]',
                conditionKatex: 'f \\in C([0; 10])',
                verified: true,
                justification: '$t e^{5-t}$ es producto de funciones continuas en $\\R$.',
              },
            ],
            formulaKatex: '\\int t e^{5-t}\\,dt = -t e^{5-t} + \\int e^{5-t}\\,dt = -(t + 1)e^{5-t} + C',
            substitutionKatex: '\\int_0^{10} t e^{5-t}\\,dt = \\big[-(t + 1)e^{5-t}\\big]_0^{10} = -11 e^{-5} - (-1\\cdot e^5)',
            resultKatex: 'e^5 - 11e^{-5} \\approx 148{,}339\\text{ millones de pesos}',
            keyTakeaway: 'Ya en $t = 10$ se recaudó prácticamente todo el total asintótico ($148{,}34$ de $148{,}41$ millones).',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Recaudación acumulada si el tiempo fuese ilimitado',
        questionPrompt: '¿Cuánto se recaudaría si el tiempo fuese ilimitado?',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular $\\int_0^{+\\infty} t e^{5-t}\\,dt$ mediante límite $b \\to +\\infty$',
            explanation: 'Evaluamos la integral impropia de 1ª especie usando L\'Hôpital en el término indeterminado $\\infty/\\infty$:',
            formulaKatex: '\\int_0^{+\\infty} t e^{5-t}\\,dt = \\lim_{b\\to+\\infty}\\big[-(t + 1)e^{5-t}\\big]_0^b = \\lim_{b\\to+\\infty}\\left(-\\frac{(b + 1)e^5}{e^b}\\right) + e^5',
            substitutionKatex: '\\lim_{b\\to+\\infty}\\frac{b + 1}{e^b} \\stackrel{\\text{L\'H}}{=} \\lim_{b\\to+\\infty}\\frac{1}{e^b} = 0',
            resultKatex: 'e^5 \\approx 148{,}413\\text{ millones de pesos}',
            keyTakeaway: 'Aun en un horizonte infinito, la recaudación total acumulada es finita y vale $e^5$ millones de pesos.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Acumulación por Integral Impropia de Tasa Continua',
      formula: 'R_{\\text{total}} = \\lim_{b\\to+\\infty}\\int_0^b f(t)\\,dt = \\lim_{b\\to+\\infty}\\big[-(t+1)e^{5-t}\\big]_0^b = e^5',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Confundir f(t) acumulada con f(t) instantánea en b) y c)',
        mistakeType: 'Error de interpretación de magnitud',
        explanation: 'En a) se pide cuándo es máxima la tasa $f(t)$ ($f\'(t) = 0$); en b) y c) se pide lo RECAUDADO acumulado, que es la integral $\\int_0^T f(t)\\,dt$, no evaluar $f(10)$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En el inciso c), no pongas $\\lim_{b\\to+\\infty} b e^{5-b} = 0$ sin justificar la indeterminación $\\infty\\cdot 0$: reescribilo como $\\frac{b+1}{e^b}$ y aplicá L\'Hôpital en un paso.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-10-1',
        author: 'Martina S.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué el signo del término evaluado en t = 0 queda positivo (+ e⁵)?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Gustavo M.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque la primitiva es $-(t+1)e^{5-t}$, y en la Regla de Barrow restamos $F(0)$: $-F(0) = -\\big(-(0+1)e^5\\big) = +e^5$!',
            votes: 14,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $t = 1$. b) $-11 e^{-5} + e^5 \\approx 148{,}339$ millones de pesos. c) $e^5 \\approx 148{,}413$ millones de pesos.',
      katex: 'a)\\; t = 1; \\qquad b)\\; e^5 - 11e^{-5}; \\qquad c)\\; e^5',
    },
  },

  {
    id: 'am1-tp7-11',
    unitId: 'am1-tp7',
    subjectId: 'am1',
    number: 11,
    title: 'Llenado de Tanque de 100 m³ con Caudal V(t) = (t + 1)e^{-0,1(t + 1)}',
    shortTitle: 'Llenado de tanque V(t) (100 m³)',
    shortSummary: 'Calcular el agua acumulada en los primeros 20 s (-310e^{-2,1} + 110e^{-0,1} ≈ 61,57 m³) y demostrar que en t→+∞ converge a 110e^{-0,1} ≈ 99,53 m³ < 100 m³ (no desborda).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 11 (Práctica 7)',
    difficulty: 'Avanzado',
    tags: ['Caudal e Integral', 'Integración por Partes', 'Integral Impropia', 'Errata de Guía'],
    catedra: 'Análisis Matemático I — UDB Matemática (UTN FRBA)',
    examFrequency: '90% Muy Alta',
    validatedBy: 'Cátedra Análisis Matemático I UTN FRBA',
    statement: `Por un caño circula agua que se deposita en un tanque de volumen $100\\text{ m}^3$, a una velocidad instantánea de $V(t) = (t + 1)\\cdot e^{-0{,}1(t + 1)}$ con $t \\ge 0$ y expresado en $\\text{m}^3/\\text{s}$. Se pide:
a) ¿Cuál es la cantidad de agua acumulada en los primeros $20\\text{ s}$?
b) Si la circulación de agua continúa indefinidamente, ¿se desborda el tanque en algún momento?`,
    initialData: [
      {
        label: 'Caudal instantáneo',
        symbol: 'V(t)',
        value: '(t + 1)e^{-0{,}1(t + 1)}',
        unit: 'm³/s (t ≥ 0)',
        colorKey: 'velocity',
        whyThisData: 'El caudal $V(t) > 0$ es la tasa de variación del volumen acumulado, de modo que el volumen ingresado hasta el instante $T$ es $\\int_0^T V(t)\\,dt$.',
        mentionInStatement: 'V(t) = (t+1).e^{-0,1(t+1)}',
      },
      {
        label: 'Capacidad del tanque',
        symbol: 'V_{\\text{tanque}}',
        value: '100',
        unit: 'm³',
        colorKey: 'distance',
        whyThisData: 'El tanque desbordaría si y solo si el volumen total acumulado superara $100\\text{ m}^3$.',
        mentionInStatement: 'tanque de volumen 100 m^3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'area-integral',
      title: 'Caudal V(t) = (t+1)e^{-0,1(t+1)} y Volumen Acumulado (Límite 99,53 m³ < 100 m³)',
      subtitle: 'Deslizá T para ver el agua acumulada: en T = 20 s vale 61,57 m³, y cuando T → +∞ tiende a 99,53 m³',
      xLabel: 't (s)',
      yLabel: 'V(t) (m³/s)',
      xRange: [0, 50],
      yRange: [0, 4.2],
      probeInitial: 20,
      curves: [
        {
          id: 'caudal',
          label: 'V(t) = (t+1)e^{-0,1(t+1)}',
          expr: 'x >= 0 ? (x + 1) * exp(-0.1 * (x + 1)) : NaN',
          color: '#38bdf8',
        },
      ],
      shadedRegion: {
        upperExpr: '(x + 1) * exp(-0.1 * (x + 1))',
        xMin: 0,
        xMax: 50,
        label: 'Volumen acumulado (m³)',
        interactiveUpperSlider: {
          min: 5,
          max: 50,
          step: 5,
          initial: 20,
          label: 'Tiempo T (s)',
        },
      },
      points: [
        { x: 9, y: 3.6788, label: 'Caudal pico en t = 9 s', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon: 'Acumulación de agua a caudal positivo decreciente en el infinito, comparando la integral impropia convergente con la capacidad máxima de $100\\text{ m}^3$.',
      referenceSystem: 'Sustitución $u = t + 1$ e integración por partes ($U = u$, $dW = e^{-0{,}1 u}du$) para obtener la primitiva exacta $F(t) = -10(t + 11)e^{-0{,}1(t+1)}$.',
      roadmap: 'Hallamos la primitiva mediante $u = t + 1$ y partes $\\rightarrow$ evaluamos en $[0; 20]$ para el inciso a) $\\rightarrow$ tomamos $\\lim_{b\\to+\\infty}\\int_0^b V(t)\\,dt = 110e^{-0{,}1} \\approx 99{,}532\\text{ m}^3$ y comparamos con $100\\text{ m}^3$.',
    },
    glossary: [
      {
        symbol: 'Q(20)',
        name: 'Agua acumulada en 20 s',
        description: 'Valor de $\\int_0^{20} V(t)\\,dt$.',
        value: '≈ 61,57 m³',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'Q_{\\infty}',
        name: 'Agua total acumulada (t → +∞)',
        description: 'Valor exacto $110 e^{-0{,}1} \\approx 99{,}532\\text{ m}^3 < 100\\text{ m}^3$.',
        value: '≈ 99,53 m³ < 100 m³',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cantidad de agua acumulada en los primeros 20 segundos',
        questionPrompt: '¿Cuál es la cantidad de agua acumulada en los primeros $20\\text{ s}$?',
        steps: [
          {
            stepNumber: 1,
            title: 'Calcular la primitiva de $V(t)$ por sustitución y partes',
            explanation: 'Con $u = t + 1$ ($du = dt$) e integrando por partes ($U = u$, $dW = e^{-0{,}1 u}du \\implies W = -10e^{-0{,}1 u}$):',
            formulaKatex: '\\int u\\,e^{-0{,}1 u}\\,du = -10u\\,e^{-0{,}1 u} + 10\\int e^{-0{,}1 u}\\,du = -10(u + 10)e^{-0{,}1 u} + C',
            substitutionKatex: 'F(t) = -10(t + 11)e^{-0{,}1(t + 1)}',
            keyTakeaway: 'Verificamos derivando: $F\'(t) = -10e^{-0{,}1(t+1)} + (t+11)e^{-0{,}1(t+1)} = (t+1)e^{-0{,}1(t+1)} = V(t)$.',
          },
          {
            stepNumber: 2,
            title: 'Evaluar por Regla de Barrow en $[0; 20]$',
            explanation: 'Como $V(t)$ es continua en $[0; 20]$, aplicamos Barrow entre $t = 0$ y $t = 20$:',
            theoremName: 'Regla de Barrow',
            hypotheses: [
              {
                label: 'Continuidad de V(t) en [0; 20]',
                conditionKatex: 'V \\in C([0; 20])',
                verified: true,
                justification: 'Producto de polinómica y exponencial, continuo en todo $\\R$.',
              },
            ],
            formulaKatex: 'Q(20) = \\int_0^{20} V(t)\\,dt = \\big[-10(t + 11)e^{-0{,}1(t + 1)}\\big]_0^{20} = -10(31)e^{-2{,}1} - \\big(-10(11)e^{-0{,}1}\\big)',
            resultKatex: 'Q(20) = -310e^{-2{,}1} + 110e^{-0{,}1} \\approx 61{,}57\\text{ m}^3',
            keyTakeaway: 'En los primeros $20\\text{ s}$ ingresan aproximadamente $61{,}57\\text{ m}^3$ de agua.',
          },
        ],
      },
      {
        letter: 'b',
        title: '¿Se desborda el tanque si continúa indefinidamente?',
        questionPrompt: 'Si la circulación de agua continúa indefinidamente, ¿se desborda el tanque en algún momento?',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluar la integral impropia $\\int_0^{+\\infty} V(t)\\,dt$ y comparar con $100\\text{ m}^3$',
            explanation: 'Calculamos el volumen acumulado límite tomando $b \\to +\\infty$ y aplicando L\'Hôpital sobre $\\frac{b+11}{e^{0{,}1(b+1)}}$:',
            formulaKatex: 'Q_{\\infty} = \\lim_{b\\to+\\infty}\\int_0^b V(t)\\,dt = \\lim_{b\\to+\\infty}\\left(-\\frac{10(b + 11)}{e^{0{,}1(b + 1)}}\\right) + 110e^{-0{,}1}',
            substitutionKatex: '\\lim_{b\\to+\\infty}\\frac{10(b + 11)}{e^{0{,}1(b + 1)}} \\stackrel{\\text{L\'H}}{=} \\lim_{b\\to+\\infty}\\frac{10}{0{,}1\\,e^{0{,}1(b + 1)}} = 0 \\implies Q_{\\infty} = 110e^{-0{,}1} \\approx 99{,}532\\text{ m}^3',
            resultKatex: 'Q_{\\infty} = 110e^{-0{,}1} \\approx 99{,}532\\text{ m}^3 < 100\\text{ m}^3 \\implies \\text{NO se desborda}',
            didacticNotes: [
              'Nota crítica sobre la guía de respuestas (p. 35): la hoja impresa afirma erróneamente "El tanque desborda" (probablemente por redondear $e^{-0{,}1} \\approx 0{,}91 \\implies 110\\times 0{,}91 = 100{,}1$ o por olvidar el factor $e^{-0{,}1}$ evaluando $110$). El cálculo exacto $110 e^{-0{,}1} \\approx 99{,}5321\\text{ m}^3$ es estrictamente menor que $100\\text{ m}^3$, y como $V(t) > 0$, el volumen $Q(t)$ crece siempre por debajo de $99{,}532\\text{ m}^3$ y nunca desborda.',
            ],
            keyTakeaway: 'El tanque tiende a llenarse hasta $99{,}53\\text{ m}^3$ sin llegar jamás a los $100\\text{ m}^3$ de capacidad.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Volumen Acumulado y Límite Asintótico en [0; +∞)',
      formula: 'Q_{\\infty} = \\lim_{b\\to+\\infty}\\int_0^b V(t)\\,dt = 110e^{-0{,}1} \\approx 99{,}532\\text{ m}^3 < 100\\text{ m}^3',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 7 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el factor e^{-0,1} al evaluar la primitiva en t = 0',
        mistakeType: 'Error aritmético frecuente (origen de la errata de guía)',
        explanation: 'Como el exponente es $-0{,}1(t + 1)$, en $t = 0$ NO vale $e^0 = 1$ sino $e^{-0{,}1} \\approx 0{,}904837$! Ese descuido convierte $99{,}53$ en $110$ e invierte la conclusión física.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'UDB Matemática',
      text: 'En problemas aplicados donde tenés que comparar con una cota ajustada ($99{,}53$ vs $100$), trabajá al menos con $4$ decimales en $e^{-0{,}1} \\approx 0{,}9048$: redondear a $0{,}91$ invierte el resultado!',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp7-11-1',
        author: 'Ramiro G.',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Por qué la respuesta de la guía dice que el tanque desborda si 110·e^{-0,1} da 99,53?',
        votes: 19,
        answers: [
          {
            author: 'Prof. Laura V.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es una errata confirmada en la hoja de respuestas impresa: $110 e^{-0{,}1} = 99{,}5321\\dots < 100$, por lo tanto matemáticamente el tanque NO se desborda en ningún momento.',
            votes: 28,
            timeAgo: 'Hace 2 días',
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $Q(20) = -310e^{-2{,}1} + 110e^{-0{,}1} \\approx 61{,}57\\text{ m}^3$. b) No se desborda en ningún momento: el límite total acumulado es $110e^{-0{,}1} \\approx 99{,}532\\text{ m}^3 < 100\\text{ m}^3$ (la respuesta impresa de la guía contiene una errata).',
      katex: 'a)\\; -310e^{-2{,}1} + 110e^{-0{,}1} \\approx 61{,}57\\text{ m}^3; \\qquad b)\\; \\text{No desborda } (110e^{-0{,}1} \\approx 99{,}532\\text{ m}^3 < 100\\text{ m}^3)',
    },
  },
];
