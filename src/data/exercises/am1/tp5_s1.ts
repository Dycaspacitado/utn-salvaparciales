import { Exercise } from '@/types/exercise';

export const AM1_TP5_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: VERIFICACIÓN DE PRIMITIVAS POR DERIVACIÓN (6 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp5-01',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Verificación de Primitivas mediante Derivación (6 Incisos)',
    shortTitle: 'V o F sobre primitivas (1a–1f)',
    shortSummary:
      'Decidir el valor de verdad de seis proposiciones sobre si F(x) es primitiva de f(x) comprobando si F\'(x) = f(x) en su dominio.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['Primitiva', 'Verdadero o Falso', 'Derivación', 'Logaritmo'],
    statement: `Decidir el valor de verdad de las siguientes proposiciones:
a) $F(x) = \\frac{1}{x} + c$ es una primitiva de $f(x) = \\ln x$
b) $F(x) = x^2 - 3$ es una primitiva de $f(x) = 2x$
c) $F(x) = e^{2x} + \\sqrt{2}$ es una primitiva de $f(x) = e^{2x}$
d) $F(x) = 2^x 3^x + 2$ es una primitiva de $f(x) = 6^x \\ln 6$
e) $F(x) = \\ln x$ es una primitiva de $f(x) = \\frac{1}{x}$
f) $F(x) = \\ln|x| + 1$ es una primitiva de $f(x) = \\frac{1}{x}$`,
    initialData: [
      {
        label: 'Definición de primitiva',
        symbol: 'F\'(x) = f(x)',
        value: '\\forall x \\in I',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Para probar que $F$ es primitiva de $f$ en un intervalo $I$, se deriva $F(x)$ y se compara con $f(x)$.',
        mentionInStatement: 'es una primitiva de',
      },
      {
        label: 'Caso módulo (1f)',
        symbol: '(\\ln|x|)\'',
        value: '\\frac{1}{x} \\; (x\\ne 0)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Para $x > 0$ da $1/x$ y para $x < 0$ da $\\frac{-1}{-x} = 1/x$, extendiendo la primitiva a $\\R - \\{0\\}$.',
        mentionInStatement: 'F(x) = \\ln|x| + 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitivas de 1/x: ln(x) en (0; +∞) vs. ln|x| + C en ℝ - {0}',
      subtitle: 'Deslizá C para ver la familia de primitivas ln|x| + C cuya derivada coincide con f(x) = 1/x en ambas ramas.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-4, 4],
      probeInitial: 1,
      constantCConfig: {
        min: -2,
        max: 2,
        step: 0.5,
        initial: 1,
        label: 'Constante C en ln|x| + C',
      },
      curves: [
        { id: 'prim1f', label: 'F(x) = ln|x| + C', expr: 'ln(abs(x)) + C', color: '#38bdf8' },
        { id: 'fn1f', label: 'f(x) = 1/x = F\'(x)', expr: '1 / x', color: '#34d399', dashed: true },
      ],
      asymptotes: [
        { type: 'vertical', value: 0, label: 'x = 0', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Comprobación directa de la definición de función primitiva (antiderivada): $F$ es primitiva de $f$ en un dominio abierto $I$ si y solo si $F\'(x) = f(x)$ para todo $x \\in I$.',
      referenceSystem:
        'Se deriva cada $F(x)$ propuesta con las reglas de TP 4a (no hace falta integrar $f$).',
      roadmap:
        'Derivar $F(x)$ en cada uno de los 6 incisos (a–f) → simplificar $2^x 3^x = 6^x$ en (d) y abrir $|x|$ en (f) → comparar $F\'(x)$ con $f(x)$.',
    },
    glossary: [
      {
        symbol: 'F(x) + C',
        name: 'Familia de primitivas',
        description: 'Si $F$ es primitiva de $f$ en un intervalo, toda otra primitiva en ese intervalo difiere en una constante $C \\in \\R$.',
        value: 'F\'(x) = f(x)',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$F(x) = \\frac{1}{x} + c$ vs. $f(x) = \\ln x$',
        questionPrompt: 'Decidir si F(x)=1/x + c es primitiva de f(x)=ln x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación de $F(x)$',
            explanation: 'Derivamos $F(x) = x^{-1} + c$ para $x \\ne 0$:',
            formulaKatex: 'F\'(x) = -\\frac{1}{x^2} \\ne \\ln x',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'b',
        title: '$F(x) = x^2 - 3$ vs. $f(x) = 2x$',
        questionPrompt: 'Decidir si F(x)=x²-3 es primitiva de f(x)=2x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación de $F(x)$',
            explanation: 'Derivamos $F(x) = x^2 - 3$ en todo $\\R$:',
            formulaKatex: 'F\'(x) = 2x - 0 = 2x = f(x)',
            resultKatex: '\\text{Verdadera}',
          },
        ],
      },
      {
        letter: 'c',
        title: '$F(x) = e^{2x} + \\sqrt{2}$ vs. $f(x) = e^{2x}$',
        questionPrompt: 'Decidir si F(x)=e^(2x)+√2 es primitiva de f(x)=e^(2x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación por Regla de la Cadena',
            explanation: 'Al derivar $e^{2x}$ aparece el factor $2$ de la derivada interna:',
            formulaKatex: 'F\'(x) = 2e^{2x} + 0 = 2e^{2x} \\ne e^{2x}',
            resultKatex: '\\text{Falsa}',
          },
        ],
      },
      {
        letter: 'd',
        title: '$F(x) = 2^x 3^x + 2$ vs. $f(x) = 6^x \\ln 6$',
        questionPrompt: 'Decidir si F(x)=2^x·3^x+2 es primitiva de f(x)=6^x ln 6.',
        steps: [
          {
            stepNumber: 1,
            title: 'Unificación de Bases y Derivación',
            explanation: 'Como $2^x \\cdot 3^x = (2\\cdot 3)^x = 6^x$, resulta $F(x) = 6^x + 2$:',
            formulaKatex: 'F\'(x) = 6^x \\ln 6 + 0 = 6^x \\ln 6 = f(x)',
            resultKatex: '\\text{Verdadera}',
          },
        ],
      },
      {
        letter: 'e',
        title: '$F(x) = \\ln x$ vs. $f(x) = \\frac{1}{x}$',
        questionPrompt: 'Decidir si F(x)=ln x es primitiva de f(x)=1/x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Derivación en el Dominio $(0; +\\infty)$',
            explanation: 'Sobre el dominio natural $(0; +\\infty)$ de $F(x) = \\ln x$:',
            formulaKatex: 'F\'(x) = \\frac{1}{x} = f(x) \\quad \\forall x \\in (0; +\\infty)',
            resultKatex: '\\text{Verdadera (en } (0; +\\infty)\\text{)}',
          },
        ],
      },
      {
        letter: 'f',
        title: '$F(x) = \\ln|x| + 1$ vs. $f(x) = \\frac{1}{x}$',
        questionPrompt: 'Decidir si F(x)=ln|x|+1 es primitiva de f(x)=1/x.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis por Signo de $x$ en $\\R - \\{0\\}$',
            explanation: 'Abrimos $|x|$ para $x > 0$ y $x < 0$:',
            formulaKatex:
              '\\begin{cases} x > 0: & F(x) = \\ln x + 1 \\implies F\'(x) = \\frac{1}{x} \\\\ x < 0: & F(x) = \\ln(-x) + 1 \\implies F\'(x) = \\frac{-1}{-x} = \\frac{1}{x} \\end{cases}',
            resultKatex: 'F\'(x) = \\frac{1}{x} = f(x) \\; \\forall x \\ne 0 \\implies \\text{Verdadera}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Función Primitiva',
      formula: 'F(x) \\text{ es primitiva de } f(x) \\text{ en } I \\iff F\'(x) = f(x) \\; \\forall x \\in I',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 16',
    },
    examTraps: [
      {
        title: 'Confundir 1a invirtiendo primitiva y derivada entre 1/x y ln x',
        mistakeType: 'Inversión integral-derivada',
        explanation:
          'La derivada de $\\ln x$ es $1/x$ (inciso e), pero la derivada de $1/x$ es $-1/x^2$, NO $\\ln x$.',
      },
      {
        title: 'Olvidar que ln|x| también vale para x < 0 en 1f',
        mistakeType: 'Error de signo en regla de la cadena',
        explanation:
          'Para $x < 0$, $(\\ln(-x))\' = \\frac{(-x)\'}{-x} = \\frac{-1}{-x} = +\\frac{1}{x}$ (sin signo menos).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para comprobar cualquier integral indefinida en un parcial, derivá tu resultado y verificá que recuperás exactamente el integrando.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-01',
        author: 'Camila S.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué tanto $\\ln x$ como $\\ln|x|+1$ son verdaderas para $1/x$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $\\ln x$ es primitiva de $1/x$ en el intervalo $(0; +\\infty)$, mientras que $\\ln|x| + 1$ es primitiva de $1/x$ en cada rama de $\\R - \\{0\\}$.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) F; b) V; c) F; d) V; e) V; f) V.',
      katex: '\\text{a) F} \\quad ; \\quad \\text{b) V} \\quad ; \\quad \\text{c) F} \\quad ; \\quad \\text{d) V} \\quad ; \\quad \\text{e) V} \\quad ; \\quad \\text{f) V}',
    },
    linearResolution: {
      subtitle: 'Verificación de primitivas por derivación directa, término por término y analizando el dominio en cada caso',
      incisos: [
        {
          letter: 'a',
          title: '$F(x) = \\frac{1}{x} + c$ vs. $f(x) = \\ln x$',
          statementPrompt: 'Decidir si $F(x) = \\frac{1}{x} + c$ es una primitiva de $f(x) = \\ln x$.',
          colorLegend: [
            { color: 'amber', label: 'Dominio común $(0; +\\infty)$ donde existen $F$ y $f$' },
            { color: 'blue', label: 'Expresión reescrita como potencia ($x^{-1}$) y su término constante' },
            { color: 'purple', label: 'Regla de la potencia y derivada de la constante' },
            { color: 'teal', label: 'Derivada obtenida $F\'(x)$' },
            { color: 'red', label: 'Comparación con $f(x) = \\ln x$ y conclusión' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La proposición y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Queremos comprobar si $F$ es primitiva de $f$, es decir, si se cumple $F\'(x) = f(x)$ en su dominio:',
                  items: [
                    'Identificar el dominio de $F(x)$ y de $f(x)$ para saber dónde podemos compararlas.',
                    'Reescribir $\\frac{1}{x}$ como potencia negativa $x^{-1}$ para derivar término por término.',
                    'Calcular $F\'(x)$ aplicando la regla de la potencia y la derivada de una constante.',
                    'Comparar $F\'(x)$ con $f(x) = \\ln x$ y emitir el valor de verdad.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Definición de primitiva: $F$ es primitiva de $f$ en un intervalo abierto $I$ si y solo si $F\'(x) = f(x)$ para todo $x \\in I$.',
                    'Regla de la potencia: $(x^n)\' = n \\cdot x^{n-1}$ para todo $n \\in \\R$.',
                    'Derivada de una constante: $(c)\' = 0$ para cualquier constante real $c$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Analizar el dominio donde comparar $F\'(x)$ y $f(x)$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Primero miramos dónde está definida cada función: $F(x) = \\frac{1}{x} + c$ exige $x \\ne 0$ (dominio $\\R - \\{0\\}$), mientras que $f(x) = \\ln x$ exige argumento positivo $x > 0$.',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(F) = \\R - \\{0\\}, \\qquad \\Dom(f) = \\cAmber{(0; +\\infty)}',
                },
                {
                  kind: 'prose',
                  text: 'Para que la igualdad $F\'(x) = f(x)$ tenga sentido, debemos compararlas dentro de la intersección $\\cAmber{I = (0; +\\infty)}$.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Derivar $F(x)$ término por término',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Reescribir el cociente como potencia negativa',
                },
                {
                  kind: 'prose',
                  text: 'Antes de derivar, reescribimos $\\frac{1}{x} = x^{-1}$ usando la propiedad $\\frac{1}{x^n} = x^{-n}$:',
                },
                {
                  kind: 'math',
                  katex: 'F(x) = \\frac{1}{x} + c = \\cBlue{x^{-1}} + \\cBlue{c}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Derivar cada término en $\\cAmber{(0; +\\infty)}$',
                },
                {
                  kind: 'prose',
                  text: 'En $\\cBlue{x^{-1}}$ aplicamos la regla de la potencia $(x^n)\' = n \\cdot x^{n-1}$ con $n = -1$, y la constante $\\cBlue{c}$ tiene derivada $\\cPurple{0}$:',
                },
                {
                  kind: 'math',
                  katex: '(\\cBlue{x^{-1}})\' = \\cPurple{-1} \\cdot x^{\\cPurple{-1-1}} = -1 \\cdot x^{-2} = -x^{-2} = -\\frac{1}{x^2}, \\qquad (\\cBlue{c})\' = \\cPurple{0}',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos ambas derivadas término a término:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = (\\cBlue{x^{-1}})\' + (\\cBlue{c})\' = -\\frac{1}{x^2} + \\cPurple{0} = \\boxed{\\cTeal{-\\frac{1}{x^2}}}',
                },
                {
                  kind: 'callout',
                  title: 'Cuidado con la trampa clásica',
                  text: 'Muchos estudiantes ven juntos $\\frac{1}{x}$ y $\\ln x$ y responden Verdadero de memoria. Pero $(\\ln x)\' = \\frac{1}{x}$ (como veremos en el inciso e), NO al revés: derivar $\\frac{1}{x}$ da $-\\frac{1}{x^2}$, nunca $\\ln x$.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Comparar $F\'(x)$ con $f(x)$ y concluir',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Comparamos el resultado $\\cTeal{F\'(x)}$ con $\\cRed{f(x) = \\ln x}$ en el dominio común $\\cAmber{(0; +\\infty)}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{-\\frac{1}{x^2}} \\neq \\cRed{\\ln x} \\quad \\text{en } \\cAmber{(0; +\\infty)}',
                },
                {
                  kind: 'prose',
                  text: 'Basta probar un punto cualquiera, por ejemplo $x = 1 \\in \\cAmber{(0; +\\infty)}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{F\'(1)} = -\\frac{1}{1^2} = -\\frac{1}{1} = -1 \\neq 0 = \\ln 1 = \\cRed{f(1)}',
                },
                {
                  kind: 'verdictPill',
                  color: 'red',
                  text: 'Falso · $F\'(x) = -\\frac{1}{x^2} \\neq \\ln x$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso a)',
            lines: [
              {
                color: 'red',
                text: 'Falso: en $\\cAmber{(0; +\\infty)}$, $F\'(x) = -\\frac{1}{x^2} \\neq \\ln x$.',
              },
            ],
          },
        },
        {
          letter: 'b',
          title: '$F(x) = x^2 - 3$ vs. $f(x) = 2x$',
          statementPrompt: 'Decidir si $F(x) = x^2 - 3$ es una primitiva de $f(x) = 2x$.',
          colorLegend: [
            { color: 'amber', label: 'Dominio de validez $\\R$' },
            { color: 'blue', label: 'Términos de $F(x)$: potencia $x^2$ y constante $-3$' },
            { color: 'purple', label: 'Aplicación de la regla de la potencia y derivada de constante' },
            { color: 'emerald', label: 'Coincidencia exacta $F\'(x) = 2x = f(x)$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La proposición y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Verificamos si $F(x) = x^2 - 3$ cumple $F\'(x) = f(x)$:',
                  items: [
                    'Determinar el dominio donde $F$ y $f$ están definidas.',
                    'Derivar $F(x)$ término por término.',
                    'Comparar $F\'(x)$ con $f(x) = 2x$ para todo $x$ del dominio.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Derivada de una suma/resta: $(u + v)\' = u\' + v\'$.',
                    'Regla de la potencia: $(x^n)\' = n \\cdot x^{n-1}$, y en particular $x^1 = x$.',
                    'Derivada de una constante: $(-3)\' = 0$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Verificar el dominio de ambas funciones',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tanto $F(x) = x^2 - 3$ como $f(x) = 2x$ son funciones polinómicas, por lo que están definidas y son derivables en todos los reales:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(F) = \\Dom(f) = \\cAmber{\\R}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Derivar $F(x)$ término por término',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Escribimos $F(x) = \\cBlue{x^2} + (\\cBlue{-3})$ y derivamos cada término por separado:',
                },
                {
                  kind: 'math',
                  katex: '(\\cBlue{x^2})\' = \\cPurple{2}x^{\\cPurple{2-1}} = 2x^1 = 2x, \\qquad (\\cBlue{-3})\' = \\cPurple{0}',
                },
                {
                  kind: 'prose',
                  text: 'Ahora reunimos los dos términos (sumar $(-3)\' = 0$ o restar $(3)\' = 0$ da exactamente lo mismo):',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = (\\cBlue{x^2})\' + (\\cBlue{-3})\' = 2x - \\cPurple{0} = \\boxed{\\cEmerald{2x}}',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué no molesta el $-3$?',
                  text: 'Toda constante aditiva tiene derivada $0$. Por eso, cualquier función de la forma $x^2 + C$ (con $C = -3$ en particular) comparte exactamente la misma derivada $2x$.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Comparar con $f(x)$ y concluir',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Vemos que para todo $x \\in \\cAmber{\\R}$ se verifica la identidad exacta:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = \\cEmerald{2x} = f(x) \\quad \\forall x \\in \\cAmber{\\R}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verdadero · $F\'(x)$ coincide con $f(x)$ en todo $\\R$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso b)',
            lines: [
              {
                color: 'emerald',
                text: 'Verdadero: $F\'(x) = 2x - 0 = 2x = f(x)$ para todo $x \\in \\R$.',
              },
            ],
          },
        },
        {
          letter: 'c',
          title: '$F(x) = e^{2x} + \\sqrt{2}$ vs. $f(x) = e^{2x}$',
          statementPrompt: 'Decidir si $F(x) = e^{2x} + \\sqrt{2}$ es una primitiva de $f(x) = e^{2x}$.',
          colorLegend: [
            { color: 'amber', label: 'Dominio de validez $\\R$' },
            { color: 'purple', label: 'Exponencial externa $e^u$' },
            { color: 'blue', label: 'Variable auxiliar $u = 2x$ y su derivada $u\' = 2$' },
            { color: 'teal', label: 'Derivada de la constante $\\sqrt{2}$' },
            { color: 'red', label: 'Factor $2$ sobrante al comparar $F\'(x)$ con $f(x)$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La proposición y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Comprobamos por derivación si $F(x) = e^{2x} + \\sqrt{2}$ recupera $f(x) = e^{2x}$:',
                  items: [
                    'Confirmar el dominio común de $F$ y $f$.',
                    'Derivar $e^{2x}$ aplicando la regla de la cadena con variable auxiliar $u = 2x$.',
                    'Derivar la constante $\\sqrt{2}$ y sumar ambos resultados.',
                    'Comparar $F\'(x)$ con $f(x) = e^{2x}$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Regla de la cadena para exponencial: si $u = u(x)$, entonces $(e^u)\' = e^u \\cdot u\'$.',
                    'Derivada de constante: $(\\sqrt{2})\' = 0$ porque $\\sqrt{2}$ es un número real fijo sin $x$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio de ambas funciones',
              blocks: [
                {
                  kind: 'prose',
                  text: 'La exponencial $e^{2x}$ existe y es derivable para todo número real, así que:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(F) = \\Dom(f) = \\cAmber{\\R}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Derivar $F(x)$ término por término',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Aplicar la regla de la cadena a $e^{2x}$ con variable auxiliar $u$',
                },
                {
                  kind: 'prose',
                  text: 'Definimos la variable auxiliar $\\cBlue{u = 2x}$ para el exponente y calculamos su derivada:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{u} = \\cBlue{2x} \\implies \\cBlue{u\'} = (2x)\' = 2 \\cdot (x^1)\' = 2 \\cdot 1x^{1-1} = 2 \\cdot x^0 = 2 \\cdot 1 = \\cBlue{2}',
                },
                {
                  kind: 'prose',
                  text: 'Ahora aplicamos $(e^u)\' = e^u \\cdot u\'$ y sustituimos $\\cBlue{u = 2x}$ y $\\cBlue{u\' = 2}$:',
                },
                {
                  kind: 'math',
                  katex: '(\\cPurple{e}^{\\cBlue{2x}})\' = (\\cPurple{e}^{\\cBlue{u}})\' = \\cPurple{e}^{\\cBlue{u}} \\cdot \\cBlue{u\'} = \\cPurple{e}^{\\cBlue{2x}} \\cdot \\cBlue{2} = \\cRed{2}\\cPurple{e}^{2x}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Derivar el término constante $\\sqrt{2}$ y sumar',
                },
                {
                  kind: 'prose',
                  text: 'Aclaración importante: $\\sqrt{2}$ es un número fijo sin $x$ (no depende de la variable de derivación), por lo tanto es una constante y su derivada vale $\\cTeal{0}$:',
                },
                {
                  kind: 'math',
                  katex: '(\\cTeal{\\sqrt{2}})\' = \\cTeal{0} \\implies F\'(x) = (\\cPurple{e}^{\\cBlue{2x}})\' + (\\cTeal{\\sqrt{2}})\' = \\cRed{2}e^{2x} + \\cTeal{0} = \\boxed{\\cRed{2}e^{2x}}',
                },
                {
                  kind: 'callout',
                  title: '¿Cuál sería la verdadera primitiva de $e^{2x}$?',
                  text: 'Como al derivar $e^{2x}$ aparece un factor $2$ multiplicando, para compensarlo la primitiva correcta de $e^{2x}$ es $\\frac{1}{2}e^{2x} + C$, no $e^{2x} + \\sqrt{2}$.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Comparar $F\'(x)$ con $f(x)$ y concluir',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como $e^{2x} > 0$ para todo $x \\in \\cAmber{\\R}$, el doble de $e^{2x}$ nunca coincide con $e^{2x}$:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = \\cRed{2}e^{2x} \\neq e^{2x} = f(x) \\quad \\forall x \\in \\cAmber{\\R}',
                },
                {
                  kind: 'prose',
                  text: 'Por ejemplo, evaluando en $x = 0$ se ve la diferencia numérica directa:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(0) = \\cRed{2}e^{2 \\cdot 0} = 2e^0 = 2 \\cdot 1 = 2 \\neq 1 = e^0 = e^{2 \\cdot 0} = f(0)',
                },
                {
                  kind: 'verdictPill',
                  color: 'red',
                  text: 'Falso · $F\'(x) = 2e^{2x} \\neq e^{2x}$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso c)',
            lines: [
              {
                color: 'red',
                text: 'Falso: por la regla de la cadena, $F\'(x) = 2e^{2x} \\neq e^{2x}$.',
              },
            ],
          },
        },
        {
          letter: 'd',
          title: '$F(x) = 2^x 3^x + 2$ vs. $f(x) = 6^x \\ln 6$',
          statementPrompt: 'Decidir si $F(x) = 2^x 3^x + 2$ es una primitiva de $f(x) = 6^x \\ln 6$.',
          colorLegend: [
            { color: 'amber', label: 'Dominio de validez $\\R$' },
            { color: 'blue', label: 'Producto de potencias $2^x \\cdot 3^x$ unificado con $a^x b^x = (ab)^x$' },
            { color: 'purple', label: 'Derivada de exponencial general $(6^x)\' = 6^x \\ln 6$' },
            { color: 'teal', label: 'Derivada de la constante $2$' },
            { color: 'emerald', label: 'Igualdad exacta $F\'(x) = 6^x \\ln 6 = f(x)$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La proposición y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Queremos saber si la derivada de $F(x) = 2^x 3^x + 2$ coincide con $f(x) = 6^x \\ln 6$:',
                  items: [
                    'Verificar el dominio de $F$ y $f$.',
                    'Reescribir $2^x \\cdot 3^x$ usando la ley de potencias $a^x b^x = (ab)^x$.',
                    'Derivar $F(x)$ término por término calculando $(6^x)\'$ y $(2)\'$ antes de sumar.',
                    'Comparar $F\'(x)$ con $f(x)$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Ley de potencias de igual exponente: $a^x b^x = (ab)^x$ para bases $a, b > 0$.',
                    'Derivada exponencial general: $(a^x)\' = a^x \\ln a$ (para $a > 0$, $a \\neq 1$).',
                    'Derivada de constante: $(2)\' = 0$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio y unificación de bases con $a^x b^x = (ab)^x$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tanto $2^x$, $3^x$ como $6^x$ están definidas y son derivables en $\\cAmber{\\R}$. Aplicamos la ley de potencias $a^x b^x = (ab)^x$ con $a = 2$ y $b = 3$:',
                },
                {
                  kind: 'math',
                  katex: 'a^x b^x = (ab)^x \\quad \\xrightarrow{a=2,\\; b=3} \\quad \\cBlue{2^x \\cdot 3^x} = (\\cBlue{2 \\cdot 3})^x = \\cBlue{6^x}',
                },
                {
                  kind: 'prose',
                  text: 'Reemplazamos en $F(x)$ para dejar una sola exponencial más la constante:',
                },
                {
                  kind: 'math',
                  katex: 'F(x) = \\cBlue{2^x \\cdot 3^x} + \\cTeal{2} = \\cBlue{6^x} + \\cTeal{2}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Derivar $F(x)$ término por término',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Derivamos primero cada término por separado: en $\\cBlue{6^x}$ usamos $(a^x)\' = a^x \\ln a$ con $a = 6$, y la constante $\\cTeal{2}$ tiene derivada $0$:',
                },
                {
                  kind: 'math',
                  katex: '(\\cBlue{6^x})\' = \\cPurple{6^x \\ln 6}, \\qquad (\\cTeal{2})\' = \\cTeal{0}',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos ambas derivadas:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = (\\cBlue{6^x})\' + (\\cTeal{2})\' = \\cPurple{6^x \\ln 6} + \\cTeal{0} = \\boxed{\\cEmerald{6^x \\ln 6}}',
                },
                {
                  kind: 'callout',
                  title: 'Comprobación alternativa por regla del producto',
                  text: 'Si deriváramos $2^x \\cdot 3^x$ sin simplificar antes con regla del producto, obtenemos el mismo resultado:',
                  katex: '(2^x)\'3^x + 2^x(3^x)\' = 2^x \\ln 2 \\cdot 3^x + 2^x \\cdot 3^x \\ln 3 = (2 \\cdot 3)^x(\\ln 2 + \\ln 3) = 6^x \\ln(2 \\cdot 3) = 6^x \\ln 6',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Comparar con $f(x)$ y concluir',
              blocks: [
                {
                  kind: 'prose',
                  text: 'La derivada coincide término a término con $f(x)$ en todo $\\cAmber{\\R}$:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = \\cEmerald{6^x \\ln 6} = f(x) \\quad \\forall x \\in \\cAmber{\\R}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verdadero · $F\'(x)$ coincide con $f(x)$ en todo $\\R$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso d)',
            lines: [
              {
                color: 'emerald',
                text: 'Verdadero: como $2^x \\cdot 3^x = (2 \\cdot 3)^x = 6^x$, resulta $F\'(x) = 6^x \\ln 6 + 0 = 6^x \\ln 6 = f(x)$ para todo $x \\in \\R$.',
              },
            ],
          },
        },
        {
          letter: 'e',
          title: '$F(x) = \\ln x$ vs. $f(x) = \\frac{1}{x}$',
          statementPrompt: 'Decidir si $F(x) = \\ln x$ es una primitiva de $f(x) = \\frac{1}{x}$.',
          colorLegend: [
            { color: 'amber', label: 'Restricción $\\Dom(\\ln x) = (0; +\\infty)$ vs. $\\Dom(\\ln|x|+1) = \\R - \\{0\\}$' },
            { color: 'blue', label: 'Función $F(x) = \\ln x$' },
            { color: 'purple', label: 'Regla de derivación del logaritmo natural' },
            { color: 'emerald', label: 'Igualdad verificada en $(0; +\\infty)$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La proposición y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Analizamos con cuidado el dominio antes de derivar $F(x) = \\ln x$:',
                  items: [
                    'Identificar la restricción $\\Dom(\\ln x) = (0; +\\infty)$ y compararla con $\\Dom(f) = \\R - \\{0\\}$ y con $\\Dom(\\ln|x|+1) = \\R - \\{0\\}$.',
                    'Derivar $F(x) = \\ln x$ en $(0; +\\infty)$.',
                    'Comparar $F\'(x)$ con $f(x)$ aclarando en qué intervalo vale.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Dominio del logaritmo natural: $\\ln x$ exige argumento estrictamente positivo ($x > 0$), por lo que $\\Dom(\\ln x) = (0; +\\infty)$.',
                    'Derivada de $\\ln x$: $(\\ln x)\' = \\frac{1}{x}$ para todo $x \\in (0; +\\infty)$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Comparar $\\Dom(\\ln x)$ frente a $\\Dom(f)$ y $\\Dom(\\ln|x|+1)$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'El logaritmo $\\cBlue{\\ln x}$ solo existe si su argumento es estrictamente positivo ($x > 0$), mientras que $f(x) = \\frac{1}{x}$ (y $\\ln|x| + 1$ del inciso f) existe para todo $x \\neq 0$:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(\\ln x) = \\cAmber{(0; +\\infty)} \\subsetneq \\Dom(f) = \\R - \\{0\\} = \\Dom(\\ln|x| + 1)',
                },
                {
                  kind: 'prose',
                  text: 'Por lo tanto, $F(x) = \\ln x$ solo está definida y puede actuar como primitiva en el intervalo $\\cAmber{(0; +\\infty)}$ (no en $(-\\infty; 0)$).',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Derivar $F(x)$ en $(0; +\\infty)$',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Para todo $x \\in \\cAmber{(0; +\\infty)}$, derivamos por tabla:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = (\\cBlue{\\ln x})\' = \\boxed{\\cPurple{\\frac{1}{x}}}',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Comparar y destacar el rol del dominio',
              blocks: [
                {
                  kind: 'prose',
                  text: 'En todo el intervalo donde $F$ existe, su derivada coincide exactamente con $f(x)$:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = \\cEmerald{\\frac{1}{x}} = f(x) \\quad \\forall x \\in \\cAmber{(0; +\\infty)}',
                },
                {
                  kind: 'callout',
                  title: 'Diferencia clave entre $\\Dom(\\ln x) = (0; +\\infty)$ y $\\Dom(\\ln|x|+1) = \\R - \\{0\\}$',
                  text: '$F(x) = \\ln x$ es una primitiva válida de $f(x) = \\frac{1}{x}$ únicamente en $(0; +\\infty)$, porque para $x \\le 0$ ni siquiera existe $\\ln x$. En el inciso f), el valor absoluto $\\ln|x|+1$ extiende el dominio a $\\R - \\{0\\}$.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verdadero en $(0; +\\infty)$ · $F\'(x) = \\frac{1}{x}$ para todo $x > 0$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso e)',
            lines: [
              {
                color: 'emerald',
                text: 'Verdadero (en $\\Dom(\\ln x) = \\cAmber{(0; +\\infty)}$): $F\'(x) = \\frac{1}{x} = f(x)$ para todo $x > 0$.',
              },
            ],
          },
        },
        {
          letter: 'f',
          title: '$F(x) = \\ln|x| + 1$ vs. $f(x) = \\frac{1}{x}$',
          statementPrompt: 'Decidir si $F(x) = \\ln|x| + 1$ es una primitiva de $f(x) = \\frac{1}{x}$.',
          colorLegend: [
            { color: 'amber', label: 'Dominio completo $\\Dom(\\ln|x|+1) = \\R - \\{0\\}$ frente a $\\Dom(\\ln x) = (0; +\\infty)$' },
            { color: 'blue', label: 'Rama positiva $x > 0$ donde $|x| = x$' },
            { color: 'purple', label: 'Rama negativa $x < 0$ donde $|x| = -x$ y cadena con $u = -x \\implies u\' = -1$' },
            { color: 'teal', label: 'Derivada de la constante $+1$' },
            { color: 'emerald', label: 'Resultado $F\'(x) = \\frac{1}{x}$ tras cancelar el signo menos' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La proposición y el plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Para derivar $\\ln|x| + 1$, abrimos el valor absoluto en dos ramas:',
                  items: [
                    'Identificar $\\Dom(\\ln|x|+1) = \\R - \\{0\\}$ en contraste con $\\Dom(\\ln x) = (0; +\\infty)$.',
                    'Abrir $|x| = x$ para $x > 0$ y $|x| = -x$ para $x < 0$.',
                    'Derivar cada rama: en $x < 0$, usar regla de la cadena con $u = -x$ ($u\' = -1$) y simplificar.',
                    'Unificar ambas ramas y concluir que $F\'(x) = \\frac{1}{x}$ en todo $\\R - \\{0\\}$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Definición de valor absoluto: $|x| = x$ si $x > 0$, y $|x| = -x$ si $x < 0$.',
                    'Regla de la cadena para logaritmo: si $u = u(x) > 0$, entonces $(\\ln u)\' = \\frac{1}{u} \\cdot u\'$.',
                    'Simplificación de signos: $\\frac{-1}{-x} = \\frac{1}{x}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Dominio $\\R - \\{0\\}$ y apertura del valor absoluto',
              blocks: [
                {
                  kind: 'prose',
                  text: 'El argumento $|x|$ del logaritmo debe ser estrictamente positivo. Como $|x| > 0 \\iff x \\neq 0$, el dominio de $F(x) = \\ln|x| + 1$ cubre toda la recta salvo el cero (a diferencia de $\\Dom(\\ln x) = (0; +\\infty)$):',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(\\ln|x| + 1) = \\cAmber{\\R - \\{0\\}} = (-\\infty; 0) \\cup (0; +\\infty) = \\Dom(f)',
                },
                {
                  kind: 'prose',
                  text: 'Primero abrimos la definición de $|x|$ para $x \\neq 0$ y luego la sustituimos en $F(x)$:',
                },
                {
                  kind: 'math',
                  katex: '|x| = \\begin{cases} \\cBlue{x} & \\text{si } \\cBlue{x > 0} \\\\ \\cPurple{-x} & \\text{si } \\cPurple{x < 0} \\end{cases} \\implies F(x) = \\begin{cases} \\cBlue{\\ln(x)} + \\cTeal{1} & \\text{si } \\cBlue{x > 0} \\\\ \\cPurple{\\ln(-x)} + \\cTeal{1} & \\text{si } \\cPurple{x < 0} \\end{cases}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Derivar término por término en cada rama',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Rama positiva $x \\in (0; +\\infty)$',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cBlue{x > 0}$, vale $|x| = x$. Derivamos $\\ln x$ y la constante $\\cTeal{1}$ por separado y sumamos:',
                },
                {
                  kind: 'math',
                  katex: '(\\cBlue{\\ln x})\' = \\frac{1}{x}, \\qquad (\\cTeal{1})\' = \\cTeal{0} \\implies F\'(x) = \\frac{1}{x} + \\cTeal{0} = \\cEmerald{\\frac{1}{x}} \\quad (\\cBlue{x > 0})',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Rama negativa $x \\in (-\\infty; 0)$ (regla de la cadena y cancelación)',
                },
                {
                  kind: 'prose',
                  text: 'Cuando $\\cPurple{x < 0}$, resulta $-x > 0$ y $|x| = -x$. Aplicamos la regla de la cadena con la variable auxiliar $\\cPurple{u = -x}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{u} = \\cPurple{-x} \\implies \\cPurple{u\'} = (-x)\' = -1 \\cdot (x^1)\' = -1 \\cdot 1 = \\cPurple{-1}',
                },
                {
                  kind: 'prose',
                  text: 'Sustituimos en $(\\ln u)\' = \\frac{1}{u} \\cdot u\'$ y simplificamos el factor $-1$:',
                },
                {
                  kind: 'math',
                  katex: '(\\cPurple{\\ln(-x)})\' = \\frac{1}{\\cPurple{-x}} \\cdot (\\cPurple{-1}) = \\frac{\\cPurple{-1}}{\\cPurple{-1} \\cdot x} = \\frac{\\cancel{\\cPurple{-1}}}{\\cancel{\\cPurple{-1}} \\cdot x} = \\frac{1}{x}',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos finalmente la derivada de la constante $(\\cTeal{1})\' = \\cTeal{0}$:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = (\\cPurple{\\ln(-x)})\' + (\\cTeal{1})\' = \\frac{1}{x} + \\cTeal{0} = \\boxed{\\cEmerald{\\frac{1}{x}}} \\quad (\\cPurple{x < 0})',
                },
                {
                  kind: 'callout',
                  title: 'Cuidado con los signos y comparación con e)',
                  text: 'En $x < 0$ el factor $-1$ del numerador cancela el $-1$ del denominador (no queda $-\\frac{1}{x}$). Así, mientras $\\ln x$ solo existe en $(0; +\\infty)$, $\\ln|x| + 1$ cubre $\\R - \\{0\\}$ y es primitiva en ambas ramas:',
                  katex: '\\frac{-1}{-1 \\cdot x} = \\frac{\\cancel{-1}}{\\cancel{-1} \\cdot x} = +\\frac{1}{x}',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Unificar ambas ramas y concluir',
              blocks: [
                {
                  kind: 'prose',
                  text: 'En las dos ramas de $\\cAmber{\\R - \\{0\\}}$ obtuvimos exactamente la misma expresión:',
                },
                {
                  kind: 'math',
                  katex: 'F\'(x) = \\cEmerald{\\frac{1}{x}} = f(x) \\quad \\forall x \\in \\cAmber{\\R - \\{0\\}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Verdadero en $\\R - \\{0\\}$ · $F\'(x) = \\frac{1}{x}$ para $x > 0$ y $x < 0$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso f)',
            lines: [
              {
                color: 'emerald',
                text: 'Verdadero en $\\Dom(\\ln|x|+1) = \\cAmber{\\R - \\{0\\}}$: $F\'(x) = \\frac{1}{x} = f(x)$ tanto en $(-\\infty; 0)$ como en $(0; +\\infty)$.',
              },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Respuesta global · Valores de verdad (1a–1f)',
        lines: [
          { color: 'red', text: 'a) Falso: $F\'(x) = -\\frac{1}{x^2} \\neq \\ln x$ en $(0; +\\infty)$.' },
          { color: 'emerald', text: 'b) Verdadero: $F\'(x) = 2x = f(x)$ en $\\R$.' },
          { color: 'red', text: 'c) Falso: $F\'(x) = 2e^{2x} \\neq e^{2x}$ en $\\R$.' },
          { color: 'emerald', text: 'd) Verdadero: $F(x) = 6^x + 2 \\implies F\'(x) = 6^x \\ln 6 = f(x)$ en $\\R$.' },
          { color: 'emerald', text: 'e) Verdadero en $(0; +\\infty)$: $F\'(x) = \\frac{1}{x} = f(x)$ para $x > 0$.' },
          { color: 'emerald', text: 'f) Verdadero en $\\R - \\{0\\}$: $F\'(x) = \\frac{1}{x} = f(x)$ en ambas ramas ($x > 0$ y $x < 0$).' },
        ],
      },
    },
  },

  // =========================================================================
  // PROBLEMA 2: PROPIEDADES DE LA INTEGRAL INDEFINIDA (5 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp5-02',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Propiedades Lineales, Regla del Producto y Sustitución Abstracta',
    shortTitle: 'Propiedades de la integral (2a–2e)',
    shortSummary:
      'Expresar simbólicamente el resultado de cinco integrales generales usando linealidad, derivada del producto y diferencial d(g(x)) y d(f\'(x)).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['Propiedades de Integrales', 'Linealidad', 'Diferencial', 'Sustitución Simbólica'],
    statement: `Expresar el resultado de los siguientes cálculos aplicando convenientemente las propiedades de la integral:
a) $\\int k\\,f(x)\\,dx =$
b) $\\int [f(x) + g(x)]\\,dx$
c) $\\int [f'(x)g(x) + f(x)g'(x)]\\,dx$
d) $\\int [f(g(x))g'(x)]\\,dx$
e) $\\int e^{f'(x)} f''(x)\\,dx$`,
    initialData: [
      {
        label: 'Linealidad (a, b)',
        symbol: 'k\\int f,\\; \\int f + \\int g',
        value: 'k \\in \\R',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Permite extraer constantes multiplicativas y distribuir la integral respecto de la suma.',
        mentionInStatement: 'propiedades de la integral',
      },
      {
        label: 'Diferencial de composición',
        symbol: 'd(u(x))',
        value: 'u\'(x)\\,dx',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Identifica $g\'(x)\\,dx = d(g(x))$ en (d) y $f\'\'(x)\\,dx = d(f\'(x))$ en (e).',
        mentionInStatement: 'g\'(x)dx',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Ilustración de 2e: ∫ e^(f\'(x))·f\'\'(x) dx = e^(f\'(x)) + C para f(x) = x²/2',
      subtitle: 'Con f(x) = x²/2 (f\'(x) = x, f\'\'(x) = 1), la familia e^(f\'(x)) + C coincide con eˣ + C.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-2, 2.5],
      yRange: [-1, 8],
      probeInitial: 1,
      constantCConfig: {
        min: -2,
        max: 2,
        step: 0.5,
        initial: 0,
        label: 'Constante C',
      },
      curves: [
        { id: 'prim2e', label: 'F(x) = eˣ + C', expr: 'exp(x) + C', color: '#38bdf8' },
        { id: 'int2e', label: 'Integrando eˣ = F\'(x)', expr: 'exp(x)', color: '#34d399', dashed: true },
      ],
    },
    strategy: {
      phenomenon:
        'Manejo simbólico de las propiedades de linealidad y de las reglas inversas de derivación (producto y regla de la cadena en forma diferencial).',
      referenceSystem:
        'Todas las igualdades entre integrales indefinidas representan familias de primitivas salvo constante aditiva $C \\in \\R$.',
      roadmap:
        'Aplicar homogeneidad y aditividad en (a, b) → reconocer $(f\\cdot g)\'$ en (c) → escribir en forma diferencial $d(g(x))$ y $d(f\'(x))$ para (d, e).',
    },
    glossary: [
      {
        symbol: '(f(x)g(x))\'',
        name: 'Derivada del producto',
        description: 'Igual a $f\'(x)g(x) + f(x)g\'(x)$, cuya primitiva inmediata es $f(x)g(x) + C$.',
        value: 'f\'g + fg\'',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$\\int k\\,f(x)\\,dx$',
        questionPrompt: 'Expresar el resultado de ∫ k·f(x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedad de Homogeneidad (Constante Multiplicativa)',
            explanation: 'Toda constante real $k$ sale fuera del signo integral (para $k \\ne 0$; si $k=0$ da una constante $C$):',
            formulaKatex: '\\int k\\,f(x)\\,dx = k\\int f(x)\\,dx',
            resultKatex: 'k\\int f(x)\\,dx',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\int [f(x) + g(x)]\\,dx$',
        questionPrompt: 'Expresar el resultado de ∫ [f(x) + g(x)] dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedad de Aditividad',
            explanation: 'La integral de una suma de funciones integrables es la suma de sus integrales:',
            formulaKatex: '\\int [f(x) + g(x)]\\,dx = \\int f(x)\\,dx + \\int g(x)\\,dx',
            resultKatex: '\\int f(x)\\,dx + \\int g(x)\\,dx',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\int [f\'(x)g(x) + f(x)g\'(x)]\\,dx$',
        questionPrompt: 'Expresar el resultado de ∫ [f\'(x)g(x) + f(x)g\'(x)] dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inversa de la Regla del Producto',
            explanation: 'Reconocemos que el integrando es exactamente la derivada del producto $(f(x)\\cdot g(x))\'$:',
            formulaKatex: '\\int [f\'(x)g(x) + f(x)g\'(x)]\\,dx = \\int (f(x)\\cdot g(x))\'\\,dx = f(x)\\cdot g(x) + C',
            resultKatex: 'f(x)\\cdot g(x) + C',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\int [f(g(x))g\'(x)]\\,dx$',
        questionPrompt: 'Expresar el resultado de ∫ [f(g(x))g\'(x)] dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cambio de Variable Simbólico $u = g(x)$',
            explanation: 'Como $du = g\'(x)\\,dx = d(g(x))$, si $F$ es una primitiva de $f$ ($F\'=f$), resulta:',
            formulaKatex: '\\int f(g(x))g\'(x)\\,dx = \\int f(g(x))\\,d(g(x)) = F(g(x)) + C',
            resultKatex: '\\int f(g(x))\\,d(g(x)) = F(g(x)) + C',
          },
        ],
      },
      {
        letter: 'e',
        title: '$\\int e^{f\'(x)} f\'\'(x)\\,dx$',
        questionPrompt: 'Expresar el resultado de ∫ e^(f\'(x)) f\'\'(x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $u = f\'(x) \\implies du = f\'\'(x)\\,dx$',
            explanation: 'Reconocemos el diferencial $d(f\'(x)) = f\'\'(x)\\,dx$:',
            formulaKatex: '\\int e^{f\'(x)} f\'\'(x)\\,dx = \\int e^{f\'(x)}\\,d(f\'(x)) = e^{f\'(x)} + C',
            resultKatex: 'e^{f\'(x)} + C',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Linealidad y Regla de Sustitución en Forma Diferencial',
      formula: '\\int [k_1 f + k_2 g]\\,dx = k_1\\int f\\,dx + k_2\\int g\\,dx \\quad ; \\quad \\int f(u)\\,du = F(u) + C',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar la constante + C en (c), (d) y (e)',
        mistakeType: 'Omisión de constante',
        explanation:
          'Una vez que desaparece el símbolo integral $\\int$ y queda una función primitiva explícita, siempre debe agregarse $+ C$ ($C \\in \\R$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'El inciso (d) es la justificación teórica del método de sustitución que aplicarás en el Problema 6.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-02',
        author: 'Tomás P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué en (a) y (b) la guía no escribe $+ C$ al final?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en (a) y (b) el símbolo $\\int$ sigue presente en ambos lados de la igualdad (representando ya conjuntos de primitivas). En (c) y (e) al eliminar $\\int$ sí aparece $+ C$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) k∫f(x)dx; b) ∫f(x)dx + ∫g(x)dx; c) f(x)·g(x) + C; d) ∫f(g(x))d(g(x)) = F(g(x)) + C; e) e^(f\'(x)) + C.',
      katex:
        '\\text{a) } k\\int f(x)\\,dx \\;;\\; \\text{b) } \\int f(x)\\,dx + \\int g(x)\\,dx \\;;\\; \\text{c) } f(x)g(x)+C \\;;\\; \\text{d) } \\int f(g(x))\\,d(g(x)) \\;;\\; \\text{e) } e^{f\'(x)}+C',
    },
  },

  // =========================================================================
  // PROBLEMA 3: PRIMITIVA DEL VALOR ABSOLUTO F(x) = x|x/2|
  // =========================================================================
  {
    id: 'am1-tp5-03',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Demostración de que F(x) = x|x/2| es Primitiva de |x|',
    shortTitle: 'Primitiva de |x|: F(x) = x|x/2|',
    shortSummary:
      'Demostrar analíticamente por tramos y cociente incremental en x = 0 que F(x) = x|x/2| satisface F\'(x) = |x| para todo x ∈ ℝ.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['Primitiva', 'Valor Absoluto', 'Derivabilidad en Empalme', 'Cociente Incremental'],
    statement: `Mostrar que una primitiva de la función $f(x) = |x|$ es $F(x) = x\\left|\\frac{x}{2}\\right|$.`,
    initialData: [
      {
        label: 'Integrando módulo',
        symbol: 'f(x)',
        value: '|x|',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Función continua en todo $\\R$ definida por $x$ ($x\\ge 0$) y $-x$ ($x<0$).',
        mentionInStatement: 'f(x) = |x|',
      },
      {
        label: 'Primitiva propuesta',
        symbol: 'F(x)',
        value: '\\frac{x|x|}{2}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Equivale a $x^2/2$ para $x\\ge 0$ y $-x^2/2$ para $x<0$; empalma suavemente en $x=0$.',
        mentionInStatement: 'F(x) = x|x/2|',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva F(x) = x|x|/2 + C y su Derivada f(x) = |x|',
      subtitle: 'Aunque |x| tiene un punto anguloso en (0; 0), su primitiva x|x|/2 es derivable en todo ℝ con tangente horizontal en (0; 0).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 3],
      yRange: [-4, 5],
      probeInitial: 1,
      constantCConfig: {
        min: -2,
        max: 2,
        step: 0.5,
        initial: 0,
        label: 'Constante C en F(x) + C',
      },
      curves: [
        { id: 'F3', label: 'F(x) = x|x/2| + C', expr: 'x * abs(x / 2) + C', color: '#38bdf8' },
        { id: 'f3', label: 'f(x) = |x| = F\'(x)', expr: 'abs(x)', color: '#34d399', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: 'F\'(0) = |0| = 0', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Para probar que $F$ es primitiva de $|x|$ en todo $\\R$ no basta derivar por reglas en $x > 0$ y $x < 0$: en el punto de empalme $x = 0$ es obligatorio verificar continuidad y derivabilidad mediante el cociente incremental.',
      referenceSystem:
        'Definición por tramos de $F(x) = x\\left|\\frac{x}{2}\\right| = \\frac{x|x|}{2}$.',
      roadmap:
        'Escribir $F(x)$ por tramos para $x \\ge 0$ y $x < 0$ → derivar en $(0; +\\infty)$ y $(-\\infty; 0)$ → verificar continuidad y derivabilidad en $x = 0$ por cociente incremental.',
    },
    glossary: [
      {
        symbol: '\\int |x|\\,dx = \\frac{x|x|}{2} + C',
        name: 'Primitiva canónica del módulo',
        description: 'Fórmula cerrada válida en todo $\\R$ (presente también en el Compendio UTNIANOS p. 38).',
        value: '\\frac{x|x|}{2} + C',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Expresión por Tramos de $F(x)$ y Derivada para $x \\ne 0$',
        explanation:
          'Usando $\\left|\\frac{x}{2}\\right| = \\frac{|x|}{2}$, escribimos $F(x)$ por tramos y derivamos en los intervalos abiertos $(-\\infty; 0)$ y $(0; +\\infty)$:',
        formulaKatex:
          'F(x) = x\\left|\\frac{x}{2}\\right| = \\begin{cases} \\frac{x^2}{2} & \\text{si } x \\ge 0 \\\\ -\\frac{x^2}{2} & \\text{si } x < 0 \\end{cases}',
        substitutionKatex:
          '\\begin{cases} x > 0 \\implies F\'(x) = \\frac{2x}{2} = x = |x| \\\\ x < 0 \\implies F\'(x) = -\\frac{2x}{2} = -x = |x| \\end{cases}',
        resultKatex: 'F\'(x) = |x| \\quad \\forall x \\in \\R - \\{0\\}',
      },
      {
        stepNumber: 2,
        title: 'Continuidad y Derivabilidad en el Empalme $x = 0$',
        explanation:
          'Comprobamos que $F$ es continua en $x = 0$ ($\\lim_{x\\to 0^-} (-x^2/2) = 0 = \\lim_{x\\to 0^+} (x^2/2) = F(0)$) y calculamos los cocientes incrementales laterales:',
        formulaKatex:
          'F\'(0^+) = \\lim_{h\\to 0^+}\\frac{\\frac{h^2}{2} - 0}{h} = \\lim_{h\\to 0^+}\\frac{h}{2} = 0 \\quad ; \\quad F\'(0^-) = \\lim_{h\\to 0^-}\\frac{-\\frac{h^2}{2} - 0}{h} = \\lim_{h\\to 0^-}\\left(-\\frac{h}{2}\\right) = 0',
        resultKatex: 'F\'(0) = 0 = |0| \\implies F\'(x) = |x| \\; \\forall x \\in \\R \\; \\blacksquare',
        keyTakeaway:
          'Esta identidad permite integrar inmediatamente valores absolutos: $\\int |x|\\,dx = \\frac{x|x|}{2} + C$.',
      },
    ],
    referenceFormula: {
      title: 'Integral Indefinida del Valor Absoluto',
      formula: '\\int |x|\\,dx = \\frac{x|x|}{2} + C',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 37–78 de 100',
    },
    examTraps: [
      {
        title: 'Escribir ∫|x|dx = x²/2 sin el signo para x < 0',
        mistakeType: 'Pérdida de signo',
        explanation:
          'Para $x < 0$, $(x^2/2)\' = x < 0$, que NO es $|x| = -x$. El factor $x|x|/2$ invierte automáticamente el signo cuando $x < 0$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Nunca dejes sin verificar el punto de empalme $x = 0$ cuando demostrás que una función por tramos es primitiva en todo $\\R$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-03',
        author: 'Solange K.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Puedo escribir $F(x) = x\\left|\\frac{x}{2}\\right|$ también como $\\frac{x^2}{2}\\sg(x)$?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Para $x \\ne 0$ coinciden, pero recordá que en nuestra guía $\\sg(0)$ no está definida, mientras que $x|x/2|$ vale $0$ en $x=0$ y está definida en todo $\\R$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Demostrado: F\'(x) = |x| para x > 0, x < 0 y por cociente incremental en x = 0 (F\'(0)=0).',
      katex: 'F\'(x) = |x| \\; \\forall x \\in \\R \\implies \\int |x|\\,dx = x\\left|\\frac{x}{2}\\right| + C',
    },
  },

  // =========================================================================
  // PROBLEMA 4: CINEMÁTICA INVERSA DESDE ACELERACIÓN a(t) = 5t
  // =========================================================================
  {
    id: 'am1-tp5-04',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Velocidad y Posición por Primitivas Sucesivas desde a(t) = 5t',
    shortTitle: 'Cinemática inversa desde a(t) = 5t',
    shortSummary:
      'Integrar a(t) = 5t imponiendo v(0) = 0 (parte del reposo) y luego integrar v(t) imponiendo x(0) = 3 (parte del km 3).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['Cinemática', 'Primitiva Particular', 'Condición Inicial', 'Integración Sucesiva'],
    statement: `La aceleración de un móvil en función del tiempo es $a(t) = 5t$.
a) Hallar la velocidad en función del tiempo, sabiendo que parte del reposo.
b) Hallar la posición en función del tiempo, sabiendo que parte del km $3$.`,
    initialData: [
      {
        label: 'Aceleración dada',
        symbol: 'a(t)',
        value: '5t',
        unit: '',
        colorKey: 'acceleration',
        whyThisData: 'Como $a(t) = v\'(t)$, su primitiva general da la velocidad salvo una constante $C_1$.',
        mentionInStatement: 'a(t)= 5t',
      },
      {
        label: 'Condición inicial velocidad',
        symbol: 'v(0)',
        value: '0',
        unit: '',
        colorKey: 'velocity',
        whyThisData: '"Parte del reposo" fija $v(0) = 0 \\implies C_1 = 0$.',
        mentionInStatement: 'parte del reposo',
      },
      {
        label: 'Condición inicial posición',
        symbol: 'x(0)',
        value: '3',
        unit: 'km',
        colorKey: 'distance',
        whyThisData: '"Parte del km 3" fija $x(0) = 3 \\implies C_2 = 3$.',
        mentionInStatement: 'parte del km 3',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Curvas Cinemáticas: a(t) = 5t, v(t) = (5/2)t² y x(t) = (5/6)t³ + C₂',
      subtitle: 'Deslizá C₂ para ver cómo la condición inicial x(0) = 3 selecciona la trayectoria única x(t) = (5/6)t³ + 3.',
      xLabel: 't',
      yLabel: 'x(t), v(t), a(t)',
      xRange: [0, 3],
      yRange: [0, 26],
      probeInitial: 1.5,
      constantCConfig: {
        min: 0,
        max: 6,
        step: 0.5,
        initial: 3,
        label: 'Posición inicial x(0) = C₂',
      },
      curves: [
        { id: 'xt', label: 'x(t) = (5/6)t³ + C₂', expr: '(5 / 6) * pow(x, 3) + C', domain: [0, 3], color: '#38bdf8' },
        { id: 'vt', label: 'v(t) = (5/2)t²', expr: '2.5 * x * x', domain: [0, 3], color: '#34d399' },
        { id: 'at', label: 'a(t) = 5t', expr: '5 * x', domain: [0, 3], color: '#f87171', dashed: true },
      ],
      points: [
        { x: 0, y: 3, label: 'x(0) = 3', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 0, label: 'v(0) = 0', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Problema de valores iniciales en dos etapas: la aceleración es la derivada de la velocidad ($v\'(t) = a(t)$) y la velocidad es la derivada de la posición ($x\'(t) = v(t)$). Cada integración introduce una constante arbitraria que se determina con la condición en $t = 0$.',
      referenceSystem:
        'Tiempo $t \\ge 0$; posición inicial en el kilómetro $3$ y velocidad inicial nula.',
      roadmap:
        'Integrar $a(t) = 5t$ y hallar $C_1$ con $v(0) = 0$ (a) → integrar $v(t) = \\frac{5}{2}t^2$ y hallar $C_2$ con $x(0) = 3$ (b).',
    },
    glossary: [
      {
        symbol: 'v(t) = \\frac{5}{2}t^2',
        name: 'Velocidad instantánea',
        description: 'Primitiva particular de $a(t) = 5t$ que satisface $v(0) = 0$.',
        value: '\\frac{5}{2}t^2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'x(t) = \\frac{5}{6}t^3 + 3',
        name: 'Posición del móvil',
        description: 'Primitiva particular de $v(t) = \\frac{5}{2}t^2$ que satisface $x(0) = 3$.',
        value: '\\frac{5}{6}t^3 + 3',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Velocidad en función del tiempo',
        questionPrompt: 'Hallar v(t) sabiendo que parte del reposo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primitiva de $a(t) = 5t$ y Condición $v(0) = 0$',
            explanation:
              'Como $v\'(t) = a(t) = 5t$, integramos respecto de $t$ y evaluamos en $t = 0$:',
            formulaKatex: 'v(t) = \\int 5t\\,dt = \\frac{5}{2}t^2 + C_1',
            substitutionKatex: 'v(0) = \\frac{5}{2}(0)^2 + C_1 = 0 \\implies C_1 = 0',
            resultKatex: 'v(t) = \\frac{5}{2}t^2',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Posición en función del tiempo',
        questionPrompt: 'Hallar x(t) sabiendo que parte del km 3.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primitiva de $v(t) = \\frac{5}{2}t^2$ y Condición $x(0) = 3$',
            explanation:
              'Como $x\'(t) = v(t) = \\frac{5}{2}t^2$, integramos nuevamente e imponemos $x(0) = 3$:',
            formulaKatex: 'x(t) = \\int \\frac{5}{2}t^2\\,dt = \\frac{5}{2}\\cdot\\frac{t^3}{3} + C_2 = \\frac{5}{6}t^3 + C_2',
            substitutionKatex: 'x(0) = \\frac{5}{6}(0)^3 + C_2 = 3 \\implies C_2 = 3',
            resultKatex: 'x(t) = \\frac{5}{6}t^3 + 3',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Integración Sucesiva con Condiciones Iniciales',
      formula: 'v(t) = \\int a(t)\\,dt \\; (v(0)=v_0) \\quad ; \\quad x(t) = \\int v(t)\\,dt \\; (x(0)=x_0)',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 16',
    },
    examTraps: [
      {
        title: 'Omitir las constantes C₁ y C₂ al integrar',
        mistakeType: 'Olvido de constante de integración',
        explanation:
          'Si olvidaras $+ C_2$, obtendrías $x(t) = \\frac{5}{6}t^3$ y perderías la posición inicial $x(0) = 3$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para comprobar el resultado derivá dos veces $x(t)$: $x\'(t) = \\frac{5}{2}t^2$ (con $x(0)=3$) y $x\'\'(t) = 5t$ (con $v(0)=0$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-04',
        author: 'Gael R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Puedo dejar las constantes expresadas sin unidades como en la respuesta de la guía?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: como el enunciado no especifica unidades para $t$ ni para $5$ (solo dice km $3$), la convención de la guía es dejar la expresión matemática pura $v(t)=\\frac{5}{2}t^2$ y $x(t)=\\frac{5}{6}t^3+3$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) v(t) = (5/2)t²; b) x(t) = (5/6)t³ + 3.',
      katex: '\\text{a) } v(t) = \\frac{5}{2}t^2 \\quad ; \\quad \\text{b) } x(t) = \\frac{5}{6}t^3 + 3',
    },
  },

  // =========================================================================
  // PROBLEMA 5: INTEGRALES INMEDIATAS POR DESCOMPOSICIÓN Y TABLA (10 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp5-05',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Integrales Inmediatas por Tabla y Descomposición Algebraica (10 Incisos)',
    shortTitle: 'Integrales inmediatas (5a–5j)',
    shortSummary:
      'Resolver las 10 integrales inmediatas del Problema 5 aplicando linealidad, potencias fraccionarias, división de monomios y tabla básica (con +C obligatorio).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 5)',
    difficulty: 'Básico',
    tags: ['Integrales Inmediatas', 'Descomposición', 'Tabla de Integrales', 'Constante C'],
    statement: `Resolver las siguientes integrales aplicando las reglas de integración:
a) $\\int (2x + 3)\\,dx$
b) $\\int \\left(2x^3 - \\frac{1}{4}x^2 + \\sqrt{3}\\right)\\,dx$
c) $\\int \\left(\\sqrt{x} + \\sqrt[5]{x^4} - \\frac{3}{x}\\right)\\,dx$
d) $\\int \\left(\\frac{x^5 + 3x^4 - 2x}{4x}\\right)\\,dx$
e) $\\int \\left(\\frac{5}{x^3} + \\frac{2x}{\\sqrt[3]{x^4}}\\right)\\,dx$
f) $\\int \\left(4e^x + 5\\cos x - \\frac{7}{2}\\right)\\,dx$
g) $\\int \\left(\\frac{3}{1 + x^2} - \\sen x\\right)\\,dx$
h) $\\int \\left(\\frac{2 + \\sqrt{1 - x^2}}{\\sqrt{1 - x^2}}\\right)\\,dx$
i) $\\int \\frac{(x + 2)^2}{\\sqrt{x}}\\,dx$
j) $\\int (\\sec^2 x - \\cosec^2 x)\\,dx$`,
    initialData: [
      {
        label: 'Regla de la potencia',
        symbol: '\\int x^\\alpha\\,dx',
        value: '\\frac{x^{\\alpha+1}}{\\alpha+1}+C \\;(\\alpha\\ne -1)',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Convierte raíces $\\sqrt[n]{x^m} = x^{m/n}$ y denominadores $x^{-k}$ en integrales inmediatas.',
        mentionInStatement: 'reglas de integración',
      },
      {
        label: 'Caso especial α = -1',
        symbol: '\\int \\frac{1}{x}\\,dx',
        value: '\\ln|x| + C',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Único exponente que no sigue la regla polinómica y se integra con logaritmo del valor absoluto.',
        mentionInStatement: '- \\frac{3}{x}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitivas de 5g: 3·arctg(x) + cos(x) + C y su Integrando 3/(1+x²) - sen(x)',
      subtitle: 'Deslizá C para observar la familia de primitivas F(x) + C en el inciso 5g.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-5, 6],
      probeInitial: 1,
      constantCConfig: {
        min: -2,
        max: 2,
        step: 0.5,
        initial: 0,
        label: 'Constante C',
      },
      curves: [
        { id: 'prim5g', label: '5g: F(x) = 3arctg(x) + cos(x) + C', expr: '3 * atan(x) + cos(x) + C', color: '#38bdf8' },
        { id: 'int5g', label: 'Integrando: 3/(1+x²) - sen(x)', expr: '3 / (1 + x * x) - sin(x)', color: '#34d399', dashed: true },
      ],
    },
    strategy: {
      phenomenon:
        'Transformación algebraica previa de sumas, cocientes con un único monomio en el denominador y raíces en potencias racionales $x^{m/n}$ para aplicar directamente la linealidad y la tabla oficial de primitivas.',
      referenceSystem:
        'Tabla de primitivas inmediatas UTN FRBA con constante aditiva $+ C$ ($C \\in \\R$) en toda integral indefinida.',
      roadmap:
        'Separar sumas/restas → convertir radicales y cocientes simples en potencias $x^\\alpha$ (c, d, e, h, i) → aplicar tabla básica verificando signos trigonométricos en (f, g, j).',
    },
    glossary: [
      {
        symbol: '\\int \\sec^2 x\\,dx',
        name: 'Primitiva de secante al cuadrado',
        description: 'Como $(\\tg x)\' = \\sec^2 x$, su primitiva inmediata es $\\tg x + C$.',
        value: '\\tg x + C',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$\\int (2x + 3)\\,dx$',
        questionPrompt: 'Resolver ∫ (2x + 3) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Linealidad y Potencia',
            explanation: 'Aplicamos linealidad e integramos cada término:',
            formulaKatex: '\\int (2x + 3)\\,dx = 2\\frac{x^2}{2} + 3x + C = x^2 + 3x + C',
            resultKatex: 'x^2 + 3x + C',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\int \\left(2x^3 - \\frac{1}{4}x^2 + \\sqrt{3}\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (2x³ - (1/4)x² + √3) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Regla de Potencias Polinómicas',
            explanation: 'Integramos término a término:',
            formulaKatex:
              '\\int \\left(2x^3 - \\frac{1}{4}x^2 + \\sqrt{3}\\right)\\,dx = 2\\frac{x^4}{4} - \\frac{1}{4}\\frac{x^3}{3} + \\sqrt{3}\\,x + C',
            resultKatex: '\\frac{x^4}{2} - \\frac{1}{12}x^3 + \\sqrt{3}\\,x + C',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\int \\left(\\sqrt{x} + \\sqrt[5]{x^4} - \\frac{3}{x}\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (√x + ⁵√(x⁴) - 3/x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Exponentes Racionales y $\\ln|x|$',
            explanation: 'Reescribimos $\\sqrt{x} = x^{1/2}$ y $\\sqrt[5]{x^4} = x^{4/5}$:',
            formulaKatex:
              '\\int \\left(x^{1/2} + x^{4/5} - \\frac{3}{x}\\right)\\,dx = \\frac{x^{3/2}}{3/2} + \\frac{x^{9/5}}{9/5} - 3\\ln|x| + C',
            resultKatex: '\\frac{2}{3}x^{3/2} + \\frac{5}{9}x^{9/5} - 3\\ln|x| + C',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\int \\left(\\frac{x^5 + 3x^4 - 2x}{4x}\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (x⁵ + 3x⁴ - 2x)/(4x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'División Término a Término por $4x$ ($x \\ne 0$)',
            explanation: 'Distribuimos el denominador monomio antes de integrar:',
            formulaKatex:
              '\\int \\left(\\frac{1}{4}x^4 + \\frac{3}{4}x^3 - \\frac{1}{2}\\right)\\,dx = \\frac{1}{4}\\frac{x^5}{5} + \\frac{3}{4}\\frac{x^4}{4} - \\frac{1}{2}x + C',
            resultKatex: '\\frac{x^5}{20} + \\frac{3x^4}{16} - \\frac{1}{2}x + C',
          },
        ],
      },
      {
        letter: 'e',
        title: '$\\int \\left(\\frac{5}{x^3} + \\frac{2x}{\\sqrt[3]{x^4}}\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (5/x³ + 2x/∛(x⁴)) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Conversión a Potencias Negativas',
            explanation: 'Notar que $\\frac{x}{x^{4/3}} = x^{1 - 4/3} = x^{-1/3}$:',
            formulaKatex:
              '\\int \\left(5x^{-3} + 2x^{-1/3}\\right)\\,dx = 5\\frac{x^{-2}}{-2} + 2\\frac{x^{2/3}}{2/3} + C',
            resultKatex: '-\\frac{5}{2}x^{-2} + 3x^{2/3} + C',
          },
        ],
      },
      {
        letter: 'f',
        title: '$\\int \\left(4e^x + 5\\cos x - \\frac{7}{2}\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (4eˣ + 5 cos x - 7/2) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Tabla Básica ($\\int \\cos x\\,dx = +\\sen x + C$)',
            explanation: 'Integramos cada término verificando que $(\\sen x)\' = +\\cos x$:',
            formulaKatex:
              '\\int \\left(4e^x + 5\\cos x - \\frac{7}{2}\\right)\\,dx = 4e^x + 5\\sen x - \\frac{7}{2}x + C',
            resultKatex: '4e^x + 5\\sen x - \\frac{7}{2}x + C',
            didacticNotes: [
              'Fe de erratas en la guía impresa (p. 30): la hoja de respuestas imprime por error $-5\\sen x$ en lugar de $+5\\sen x$. Al derivar $+5\\sen x$ se obtiene $+5\\cos x$, confirmando el signo positivo.',
            ],
          },
        ],
      },
      {
        letter: 'g',
        title: '$\\int \\left(\\frac{3}{1 + x^2} - \\sen x\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (3/(1+x²) - sen x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primitivas de $\\frac{1}{1+x^2}$ y $-\\sen x$',
            explanation: 'Como $(\\arctg x)\' = \\frac{1}{1+x^2}$ y $(\\cos x)\' = -\\sen x$:',
            formulaKatex: '\\int \\left(\\frac{3}{1 + x^2} - \\sen x\\right)\\,dx = 3\\arctg x + \\cos x + C',
            resultKatex: '3\\arctg x + \\cos x + C',
          },
        ],
      },
      {
        letter: 'h',
        title: '$\\int \\left(\\frac{2 + \\sqrt{1 - x^2}}{\\sqrt{1 - x^2}}\\right)\\,dx$',
        questionPrompt: 'Resolver ∫ (2 + √(1-x²))/√(1-x²) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición de la Fracción',
            explanation: 'Separamos en dos fracciones sobre $|x| < 1$:',
            formulaKatex:
              '\\int \\left(\\frac{2}{\\sqrt{1 - x^2}} + \\frac{\\sqrt{1 - x^2}}{\\sqrt{1 - x^2}}\\right)\\,dx = \\int \\left(\\frac{2}{\\sqrt{1 - x^2}} + 1\\right)\\,dx',
            resultKatex: '2\\arcsen x + x + C',
          },
        ],
      },
      {
        letter: 'i',
        title: '$\\int \\frac{(x + 2)^2}{\\sqrt{x}}\\,dx$',
        questionPrompt: 'Resolver ∫ (x+2)²/√x dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desarrollo del Cuadrado y División por $x^{1/2}$',
            explanation: 'Expandimos $(x + 2)^2 = x^2 + 4x + 4$ y dividimos por $x^{1/2}$ ($x > 0$):',
            formulaKatex:
              '\\int \\frac{x^2 + 4x + 4}{x^{1/2}}\\,dx = \\int \\left(x^{3/2} + 4x^{1/2} + 4x^{-1/2}\\right)\\,dx',
            substitutionKatex: '= \\frac{x^{5/2}}{5/2} + 4\\frac{x^{3/2}}{3/2} + 4\\frac{x^{1/2}}{1/2} + C',
            resultKatex: '\\frac{2}{5}x^{5/2} + \\frac{8}{3}x^{3/2} + 8\\sqrt{x} + C',
          },
        ],
      },
      {
        letter: 'j',
        title: '$\\int (\\sec^2 x - \\cosec^2 x)\\,dx$',
        questionPrompt: 'Resolver ∫ (sec²x - cosec²x) dx.',
        steps: [
          {
            stepNumber: 1,
            title: 'Primitivas Trigonométricas Directas',
            explanation: 'Recordamos $(\\tg x)\' = \\sec^2 x$ y $(\\cotg x)\' = -\\cosec^2 x$:',
            formulaKatex: '\\int \\sec^2 x\\,dx - \\int \\cosec^2 x\\,dx = \\tg x - (-\\cotg x) + C',
            resultKatex: '\\tg x + \\cotg x + C',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Tabla Básica de Integrales Indefinidas UTN FRBA',
      formula: '\\int x^\\alpha\\,dx = \\frac{x^{\\alpha+1}}{\\alpha+1}+C\\;(\\alpha\\ne -1) \\;;\\; \\int\\frac{dx}{\\sqrt{1-x^2}}=\\arcsen x+C \\;;\\; \\int\\frac{dx}{1+x^2}=\\arctg x+C',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 16',
    },
    examTraps: [
      {
        title: 'Confundir los signos al integrar sen x y cos x',
        mistakeType: 'Error de signo trigonométrico',
        explanation:
          '$\\int \\cos x\\,dx = +\\sen x + C$ (porque $(\\sen x)\'=\\cos x$) y $\\int \\sen x\\,dx = -\\cos x + C$ (porque $(\\cos x)\'=-\\sen x$).',
      },
      {
        title: 'Intentar distribuir la integral sobre un producto o cociente sin desarrollar',
        mistakeType: 'Error algebraico grave',
        explanation:
          '$\\int \\frac{(x+2)^2}{\\sqrt{x}}\\,dx$ NO es $\\frac{\\int (x+2)^2\\,dx}{\\int \\sqrt{x}\\,dx}$: la integral nunca distribuye respecto del producto ni del cociente.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Antes de buscar métodos complejos, mirá si el denominador es un solo monomio (como $4x$ en 5d o $\\sqrt{x}$ en 5i): desarrollar el numerador y dividir término a término resuelve el problema al instante.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-05',
        author: 'Valentina B.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 5h, si en lugar de $2 + \\sqrt{1 - x^2}$ hubiera una suma con $x$ en el numerador, ¿seguiría siendo inmediata?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: $\\frac{x}{\\sqrt{1 - x^2}}$ se resuelve inmediatamente por sustitución $t = 1 - x^2$, que es precisamente el tema del Problema 6.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) x²+3x+C; b) x⁴/2 - x³/12 + √3x + C; c) (2/3)x^(3/2) + (5/9)x^(9/5) - 3ln|x| + C; d) x⁵/20 + 3x⁴/16 - x/2 + C; e) -5/(2x²) + 3x^(2/3) + C; f) 4eˣ + 5sen x - (7/2)x + C (errata guía: -5sen x); g) 3arctg x + cos x + C; h) 2arcsen x + x + C; i) (2/5)x^(5/2) + (8/3)x^(3/2) + 8√x + C; j) tg x + cotg x + C.',
      katex:
        '\\text{a) } x^2+3x+C \\;;\\; \\text{f) } 4e^x+5\\sen x-\\tfrac{7}{2}x+C \\;;\\; \\text{h) } 2\\arcsen x+x+C \\;;\\; \\text{j) } \\tg x+\\cotg x+C',
    },
  },

  // =========================================================================
  // PROBLEMA 6: INTEGRALES POR SUSTITUCIÓN (14 INCISOS a–n)
  // =========================================================================
  {
    id: 'am1-tp5-06',
    unitId: 'am1-tp5',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Integrales por el Método de Sustitución (14 Incisos)',
    shortTitle: 'Integrales por sustitución (6a–6n)',
    shortSummary:
      'Resolver los 14 incisos del Problema 6 explicitando la sustitución t = g(x), el diferencial dt = g\'(x) dx, el regreso a la variable original x y la constante +C.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 5)',
    difficulty: 'Intermedio',
    tags: ['Método de Sustitución', 'Cambio de Variable', 'Logaritmos', 'Trigonometría', 'Constante C'],
    statement: `Resolver las siguientes integrales aplicando el método de sustitución:
a) $\\int \\frac{e^x}{e^x + 3}\\,dx$
b) $\\int \\frac{\\sen(2x)}{3 + \\cos(2x)}\\,dx$
c) $\\int (\\cos x + 3)^{10}\\sen x\\,dx$
d) $\\int \\sqrt[5]{\\sen(3x)}\\cos(3x)\\,dx$
e) $\\int \\frac{\\ln(x + 2)}{x + 2}\\,dx$
f) $\\int \\frac{x}{x^2 + 1}\\,dx$
g) $\\int x\\sen(x^2)\\,dx$
h) $\\int e^{5x}\\sqrt{e^{5x} + 3}\\,dx$
i) $\\int \\frac{2 + x}{x - 3}\\,dx$
j) $\\int \\left(\\frac{\\arctg x}{1 + x^2}\\right)\\,dx$
k) $\\int \\sen(2x - 1)\\,dx$
l) $\\int \\frac{\\sen x - 3}{\\cos^2 x}\\,dx$
m) $\\int \\frac{\\cos(\\ln x)}{x}\\,dx$
n) $\\int \\left(\\frac{2}{9 + (x - 2)^2}\\right)\\,dx$`,
    initialData: [
      {
        label: 'Esquema de sustitución',
        symbol: 't = g(x)',
        value: 'dt = g\'(x)\\,dx',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Toda sustitución exige declarar $t = g(x)$, calcular $dt = g\'(x)\\,dx$, integrar en $t$ y volver a $x$ sumando $+C$.',
        mentionInStatement: 'método de sustitución',
      },
      {
        label: 'Forma logarítmica f\'/f',
        symbol: '\\int \\frac{g\'(x)}{g(x)}\\,dx',
        value: '\\ln|g(x)| + C',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Resuelve directamente los incisos (a), (b) y (f) mediante $t = g(x)$.',
        mentionInStatement: '\\frac{e^x}{e^x + 3}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Primitiva de 6f: ½ ln(x² + 1) + C y su Integrando x / (x² + 1)',
      subtitle: 'Deslizá C para verificar la familia de primitivas ½ ln(x²+1) + C cuya derivada es x/(x²+1).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-4, 4],
      yRange: [-2, 4],
      probeInitial: 1,
      constantCConfig: {
        min: -1.5,
        max: 2,
        step: 0.5,
        initial: 0,
        label: 'Constante C',
      },
      curves: [
        { id: 'prim6f', label: '6f: F(x) = ½ ln(x²+1) + C', expr: '0.5 * ln(x * x + 1) + C', color: '#38bdf8' },
        { id: 'int6f', label: 'Integrando: x / (x²+1)', expr: 'x / (x * x + 1)', color: '#34d399', dashed: true },
      ],
    },
    strategy: {
      phenomenon:
        'Reversión de la regla de la cadena: se elige $t = g(x)$ cuya derivada $g\'(x)$ aparezca multiplicando a $dx$ (salvo una constante numérica), simplificando la integral a una inmediata en $t$.',
      referenceSystem:
        'Para funciones racionales impropias simples como $(2+x)/(x-3)$ en (i) se usa $t = x - 3$; para $\\frac{2}{9+(x-2)^2}$ en (n) se extrae $9$ para normalizar a $1 + t^2$.',
      roadmap:
        'Resolver los 14 incisos (a–n) declarando explícitamente $t$ y $dt$, integrando en $t$, volviendo a $x$ y añadiendo $+C$.',
    },
    glossary: [
      {
        symbol: '\\int \\frac{dx}{a^2 + (x-x_0)^2}',
        name: 'Patrón arcotangente desplazado (6n)',
        description: 'Sacando $a^2$ factor común y sustituyendo $t = \\frac{x-x_0}{a}$ da $\\frac{1}{a}\\arctg\\left(\\frac{x-x_0}{a}\\right) + C$.',
        value: '\\frac{1}{a}\\arctg\\left(\\frac{x-x_0}{a}\\right)+C',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$\\int \\frac{e^x}{e^x + 3}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = e^x + 3$',
            explanation: 'Tomamos $t = e^x + 3 > 0 \\implies dt = e^x\\,dx$:',
            formulaKatex: '\\int \\frac{dt}{t} = \\ln|t| + C = \\ln(e^x + 3) + C',
            resultKatex: '\\ln(e^x + 3) + C',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\int \\frac{\\sen(2x)}{3 + \\cos(2x)}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = 3 + \\cos(2x)$',
            explanation: 'Tomamos $t = 3 + \\cos(2x) \\implies dt = -2\\sen(2x)\\,dx \\implies \\sen(2x)\\,dx = -\\frac{1}{2}\\,dt$:',
            formulaKatex: '-\\frac{1}{2}\\int \\frac{dt}{t} = -\\frac{1}{2}\\ln|t| + C',
            resultKatex: '-\\frac{1}{2}\\ln|3 + \\cos(2x)| + C',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\int (\\cos x + 3)^{10}\\sen x\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\cos x + 3$',
            explanation: 'Tomamos $t = \\cos x + 3 \\implies dt = -\\sen x\\,dx \\implies \\sen x\\,dx = -dt$:',
            formulaKatex: '-\\int t^{10}\\,dt = -\\frac{t^{11}}{11} + C',
            resultKatex: '-\\frac{(\\cos x + 3)^{11}}{11} + C',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\int \\sqrt[5]{\\sen(3x)}\\cos(3x)\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\sen(3x)$',
            explanation: 'Tomamos $t = \\sen(3x) \\implies dt = 3\\cos(3x)\\,dx \\implies \\cos(3x)\\,dx = \\frac{1}{3}\\,dt$:',
            formulaKatex: '\\frac{1}{3}\\int t^{1/5}\\,dt = \\frac{1}{3}\\cdot\\frac{t^{6/5}}{6/5} + C = \\frac{5}{18}t^{6/5} + C',
            resultKatex: '\\frac{5}{18}(\\sen(3x))^{6/5} + C',
          },
        ],
      },
      {
        letter: 'e',
        title: '$\\int \\frac{\\ln(x + 2)}{x + 2}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\ln(x + 2)$',
            explanation: 'Para $x > -2$, tomamos $t = \\ln(x + 2) \\implies dt = \\frac{1}{x + 2}\\,dx$:',
            formulaKatex: '\\int t\\,dt = \\frac{t^2}{2} + C',
            resultKatex: '\\frac{\\ln^2(x + 2)}{2} + C',
          },
        ],
      },
      {
        letter: 'f',
        title: '$\\int \\frac{x}{x^2 + 1}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = x^2 + 1$',
            explanation: 'Tomamos $t = x^2 + 1 > 0 \\implies dt = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}\\,dt$:',
            formulaKatex: '\\frac{1}{2}\\int \\frac{dt}{t} = \\frac{1}{2}\\ln|t| + C',
            resultKatex: '\\frac{1}{2}\\ln(x^2 + 1) + C',
          },
        ],
      },
      {
        letter: 'g',
        title: '$\\int x\\sen(x^2)\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = x^2$',
            explanation: 'Tomamos $t = x^2 \\implies dt = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}\\,dt$:',
            formulaKatex: '\\frac{1}{2}\\int \\sen t\\,dt = -\\frac{1}{2}\\cos t + C',
            resultKatex: '-\\frac{1}{2}\\cos(x^2) + C',
          },
        ],
      },
      {
        letter: 'h',
        title: '$\\int e^{5x}\\sqrt{e^{5x} + 3}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = e^{5x} + 3$',
            explanation: 'Tomamos $t = e^{5x} + 3 \\implies dt = 5e^{5x}\\,dx \\implies e^{5x}\\,dx = \\frac{1}{5}\\,dt$:',
            formulaKatex: '\\frac{1}{5}\\int t^{1/2}\\,dt = \\frac{1}{5}\\cdot\\frac{2}{3}t^{3/2} + C',
            resultKatex: '\\frac{2}{15}(e^{5x} + 3)^{3/2} + C',
          },
        ],
      },
      {
        letter: 'i',
        title: '$\\int \\frac{2 + x}{x - 3}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = x - 3$ (o división previa)',
            explanation: 'Tomamos $t = x - 3 \\implies x = t + 3$ y $dx = dt$ ($x \\ne 3$):',
            formulaKatex: '\\int \\frac{2 + (t + 3)}{t}\\,dt = \\int \\left(1 + \\frac{5}{t}\\right)\\,dt = t + 5\\ln|t| + C_1',
            substitutionKatex: '= (x - 3) + 5\\ln|x - 3| + C_1 = x + 5\\ln|x - 3| + C \\; (C = C_1 - 3)',
            resultKatex: 'x + 5\\ln|x - 3| + C',
          },
        ],
      },
      {
        letter: 'j',
        title: '$\\int \\left(\\frac{\\arctg x}{1 + x^2}\\right)\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\arctg x$',
            explanation: 'Tomamos $t = \\arctg x \\implies dt = \\frac{1}{1 + x^2}\\,dx$:',
            formulaKatex: '\\int t\\,dt = \\frac{t^2}{2} + C',
            resultKatex: '\\frac{\\arctg^2 x}{2} + C',
          },
        ],
      },
      {
        letter: 'k',
        title: '$\\int \\sen(2x - 1)\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = 2x - 1$',
            explanation: 'Tomamos $t = 2x - 1 \\implies dt = 2\\,dx \\implies dx = \\frac{1}{2}\\,dt$:',
            formulaKatex: '\\frac{1}{2}\\int \\sen t\\,dt = -\\frac{1}{2}\\cos t + C',
            resultKatex: '-\\frac{\\cos(2x - 1)}{2} + C',
          },
        ],
      },
      {
        letter: 'l',
        title: '$\\int \\frac{\\sen x - 3}{\\cos^2 x}\\,dx$',
        questionPrompt: 'Resolver por descomposición y sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Descomposición + Sustitución $t = \\cos x$',
            explanation: 'Separamos en dos integrales: $\\int \\frac{\\sen x}{\\cos^2 x}\\,dx - 3\\int \\frac{dx}{\\cos^2 x}$. En la primera sustituimos $t = \\cos x \\implies dt = -\\sen x\\,dx$; la segunda es inmediata ($-3\\tg x$):',
            formulaKatex:
              '-\\int t^{-2}\\,dt - 3\\tg x = -\\left(\\frac{t^{-1}}{-1}\\right) - 3\\tg x + C = \\frac{1}{t} - 3\\tg x + C',
            resultKatex: '\\frac{1}{\\cos x} - 3\\tg x + C',
          },
        ],
      },
      {
        letter: 'm',
        title: '$\\int \\frac{\\cos(\\ln x)}{x}\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Sustitución $t = \\ln x$',
            explanation: 'Para $x > 0$, tomamos $t = \\ln x \\implies dt = \\frac{1}{x}\\,dx$:',
            formulaKatex: '\\int \\cos t\\,dt = \\sen t + C',
            resultKatex: '\\sen(\\ln x) + C',
          },
        ],
      },
      {
        letter: 'n',
        title: '$\\int \\left(\\frac{2}{9 + (x - 2)^2}\\right)\\,dx$',
        questionPrompt: 'Resolver por sustitución.',
        steps: [
          {
            stepNumber: 1,
            title: 'Normalización a $1 + t^2$ con $t = \\frac{x - 2}{3}$',
            explanation: 'Sacamos $9$ factor común en el denominador y sustituimos $t = \\frac{x - 2}{3} \\implies dt = \\frac{1}{3}\\,dx \\implies dx = 3\\,dt$:',
            formulaKatex:
              '\\frac{2}{9}\\int \\frac{dx}{1 + \\left(\\frac{x - 2}{3}\\right)^2} = \\frac{2}{9}\\int \\frac{3\\,dt}{1 + t^2} = \\frac{2}{3}\\int \\frac{dt}{1 + t^2}',
            resultKatex: '\\frac{2}{3}\\arctg\\left(\\frac{x - 2}{3}\\right) + C',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Método de Sustitución (Cambio de Variable)',
      formula: 't = g(x) \\implies dt = g\'(x)\\,dx \\implies \\int f(g(x))g\'(x)\\,dx = \\int f(t)\\,dt = F(t)+C',
      canonDoc: 'Resumen AM I — 2do Parcial (UTN FRBA)',
      canonPage: 'Páginas 1–2 de 16',
    },
    examTraps: [
      {
        title: 'Olvidar el factor de escala de dt (p. ej. 1/2, 1/3, 1/5)',
        mistakeType: 'Diferencial incompleto',
        explanation:
          'Si $t = 3x$ o $t = \\sen(3x)$, entonces $dt = 3\\cos(3x)\\,dx$; omitir dividir por $3$ cambia el resultado en un factor $3$.',
      },
      {
        title: 'Dejar la respuesta en función de t sin volver a x',
        mistakeType: 'Respuesta incompleta',
        explanation:
          'La variable auxiliar $t$ es solo un paso intermedio; la primitiva final siempre debe expresarse en la variable original $x$ más $+C$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el inciso (i) recordá que la constante $-3$ proveniente de $t = x - 3$ puede absorberse dentro de la constante arbitraria $+C$, por eso la respuesta de la guía dice simplemente $x + 5\\ln|x - 3| + C$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp5-06',
        author: 'Renata M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 6c, ¿qué pasa si en vez de $t = \\cos x + 3$ sustituyo $t = \\cos x$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Quedaría $-\\int (t + 3)^{10}\\,dt$, que igualmente lleva a $-\\frac{(t + 3)^{11}}{11} + C = -\\frac{(\\cos x + 3)^{11}}{11} + C$. Tomar $t = \\cos x + 3$ directamente ahorra un paso.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) ln(eˣ+3)+C; b) -(1/2)ln|3+cos(2x)|+C; c) -(cos x+3)¹¹/11+C; d) (5/18)(sen(3x))^(6/5)+C; e) ln²(x+2)/2+C; f) (1/2)ln(x²+1)+C; g) -(1/2)cos(x²)+C; h) (2/15)(e^(5x)+3)^(3/2)+C; i) x+5ln|x-3|+C; j) arctg²(x)/2+C; k) -cos(2x-1)/2+C; l) 1/cos x - 3tg x + C; m) sen(ln x)+C; n) (2/3)arctg((x-2)/3)+C.',
      katex:
        '\\text{a) } \\ln(e^x+3)+C \\;;\\; \\text{d) } \\tfrac{5}{18}(\\sen(3x))^{6/5}+C \\;;\\; \\text{i) } x+5\\ln|x-3|+C \\;;\\; \\text{n) } \\tfrac{2}{3}\\arctg\\left(\\tfrac{x-2}{3}\\right)+C',
    },
  },
];
