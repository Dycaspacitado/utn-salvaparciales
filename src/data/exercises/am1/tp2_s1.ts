import { Exercise } from '@/types/exercise';

export const AM1_TP2_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: CONCEPTO INTUITIVO DE LÍMITE EN 4 FUNCIONES EN x = 2
  // =========================================================================
  {
    id: 'am1-tp2-01',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Comportamiento en un Entorno Reducido vs. Valor en el Punto',
    shortTitle: 'Límite en E\'(2; δ) vs. valor en x=2',
    shortSummary:
      'Graficar y comparar f, g, h y k en torno a x = 2 para distinguir la existencia del límite funcional del valor puntual f(2) y los límites laterales.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Límite Funcional', 'Entorno Reducido', 'Límites Laterales', 'Definición ε-δ'],
    statement: `Dadas las funciones:
$f: \\R \\to \\R \\;/\\; f(x) = -x + 3$
$g: \\R - \\{2\\} \\to \\R \\;/\\; g(x) = \\frac{-x^2 + 5x - 6}{x - 2}$
$h: \\R \\to \\R \\;/\\; h(x) = \\begin{cases} -x + 3 & \\text{si } x \\ne 2 \\\\ -1 & \\text{si } x = 2 \\end{cases}$
$k: \\R \\to \\R \\;/\\; k(x) = \\begin{cases} -x + 3 & \\text{si } x \\ge 2 \\\\ x^2 & \\text{si } x < 2 \\end{cases}$
a) Graficarlas.
b) Teniendo en cuenta las gráficas completar:
   b1) $\\lim_{x \\to 2} f(x) =$
   b2) $\\lim_{x \\to 2} g(x) =$
   b3) $\\lim_{x \\to 2} h(x) =$
   b4) $\\lim_{x \\to 2} k(x) =$
c) Comparar el comportamiento de las funciones en un $E'(2; \\delta)$ y en $x = 2$.
d) Escribir la definición de límite para las funciones del inciso b, en los casos en que exista.`,
    initialData: [
      {
        label: 'Función lineal f',
        symbol: 'f(x)',
        value: '-x + 3',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Está definida en $x = 2$ con $f(2) = 1$ y coincide con $-x + 3$ en todo $E\'(2; \\delta)$.',
        mentionInStatement: 'f(x) = -x + 3',
      },
      {
        label: 'Función racional con hueco g',
        symbol: 'g(x)',
        value: '\\frac{-x^2+5x-6}{x-2}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Para $x \\ne 2$ se simplifica a $-x + 3$, pero $x = 2$ no pertenece a su dominio.',
        mentionInStatement: 'g(x) = \\frac{-x^2 + 5x - 6}{x - 2}',
      },
      {
        label: 'Función con salto puntual h',
        symbol: 'h(x)',
        value: '\\begin{cases}-x+3 & x\\ne 2\\\\ -1 & x=2\\end{cases}',
        unit: '',
        colorKey: 'time',
        whyThisData: 'En $E\'(2; \\delta)$ vale $-x + 3$, mientras que en $x = 2$ su valor puntual es $-1 \\ne 1$.',
        mentionInStatement: 'h(x)',
      },
      {
        label: 'Función por tramos con salto k',
        symbol: 'k(x)',
        value: '\\begin{cases}-x+3 & x\\ge 2\\\\ x^2 & x<2\\end{cases}',
        unit: '',
        colorKey: 'force',
        whyThisData: 'A derecha de $2$ tiende a $1$ y a izquierda de $2$ tiende a $4$, generando un salto finito.',
        mentionInStatement: 'k(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Comparación Gráfica en E\'(2; δ): f, g, h y k',
      subtitle: 'Mové la sonda cerca de x = 2: f, g y h comparten el límite 1; k salta entre 4 (izquierda) y 1 (derecha).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1, 5],
      yRange: [-2, 6],
      probeInitial: 2,
      limitConfig: {
        x0: 2,
        limitValue: 1,
        epsilon: 0.6,
        deltaInitial: 0.6,
        deltaMin: 0.1,
        deltaMax: 1.5,
        showEpsilonDelta: true,
        expr: '-x + 3',
      },
      curves: [
        { id: 'fgh', label: 'f, g (x≠2), h (x≠2): -x + 3', expr: '-x + 3', color: '#38bdf8' },
        { id: 'k', label: 'k(x): x² (x<2) / -x+3 (x≥2)', expr: 'x >= 2 ? -x + 3 : x * x', color: '#f43f5e', dashed: true },
      ],
      points: [
        { x: 2, y: 1, label: 'f(2)=1, k(2)=1 (hueco para g y h)', style: 'closed', color: '#38bdf8' },
        { x: 2, y: -1, label: 'h(2) = -1', style: 'closed', color: '#fbbf24' },
        { x: 2, y: 4, label: 'L⁻(k) = 4 (abierto)', style: 'open', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'El límite cuando $x \\to 2$ depende exclusivamente del comportamiento de la función en un entorno reducido $E\'(2; \\delta)$ (con $x \\ne 2$) y es completamente independiente de si la función está definida en $x = 2$ o del valor que tome allí.',
      referenceSystem:
        'Recta real en torno a $a = 2$: se analizan valores de $x$ en $E\'(2; \\delta) = (2 - \\delta; 2) \\cup (2; 2 + \\delta)$ y se compara el límite por derecha ($x \\to 2^+$) y por izquierda ($x \\to 2^-$).',
      roadmap:
        'Factorizar $-x^2+5x-6 = -(x-2)(x-3)$ para graficar $g$ → trazar $f, g, h, k$ → leer los límites en $x \\to 2$ → contrastar $E\'(2; \\delta)$ vs. $x = 2$ → enunciar la definición $\\varepsilon$-$\\delta$ para $f, g, h$.',
    },
    glossary: [
      {
        symbol: "E'(2; \\delta)",
        name: 'Entorno reducido de centro 2',
        description: 'Conjunto $\\{x \\in \\R : 0 < |x - 2| < \\delta\\}$; excluye explícitamente al punto $x = 2$.',
        value: '(2-\\delta; 2)\\cup(2; 2+\\delta)',
        colorKey: 'distance',
        status: 'Propiedad en vértice',
      },
      {
        symbol: '\\lim_{x \\to 2} k(x)',
        name: 'Límite de k en x = 2',
        description: 'No existe porque los límites laterales $L^+ = 1$ y $L^- = 4$ son distintos.',
        value: '\\nexists \\; (L^+=1, L^-=4)',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Gráficas de $f$, $g$, $h$ y $k$',
        questionPrompt: 'Graficar las cuatro funciones dadas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Simplificación Algebraica de $g(x)$ y Descripción Gráfica',
            explanation:
              'Factorizamos el numerador de $g(x)$ para identificar su relación con $f(x)$ cuando $x \\ne 2$:',
            formulaKatex: '-x^2 + 5x - 6 = -(x^2 - 5x + 6) = -(x - 2)(x - 3)',
            substitutionKatex: 'g(x) = \\frac{-(x - 2)(x - 3)}{x - 2} = -x + 3 \\quad (\\forall x \\ne 2)',
            resultKatex:
              '\\begin{cases} f: \\text{recta } y = -x + 3 \\text{ completa, pasa por } (2; 1) \\\\ g: \\text{recta } y = -x + 3 \\text{ con punto abierto en } (2; 1) \\\\ h: \\text{recta } y = -x + 3 \\text{ con hueco en } (2; 1) \\text{ y punto aislado } (2; -1) \\\\ k: \\text{parábola } y = x^2 \\text{ para } x < 2 \\text{ (hueco en } (2; 4)\\text{) y semirrecta } y = -x+3 \\text{ desde } (2; 1) \\end{cases}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de los Cuatro Límites en $x = 2$',
        questionPrompt: 'Determinar b1) lím f(x), b2) lím g(x), b3) lím h(x) y b4) lím k(x) cuando x → 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límites de $f$, $g$ y $h$ (b1, b2, b3)',
            explanation:
              'Para $x \\ne 2$, las tres funciones coinciden con $-x + 3$, por lo que cuando $x$ se aproxima a $2$ por ambos lados todas tienden a $-2 + 3 = 1$:',
            formulaKatex: '\\lim_{x \\to 2} f(x) = 1 \\quad ; \\quad \\lim_{x \\to 2} g(x) = 1 \\quad ; \\quad \\lim_{x \\to 2} h(x) = 1',
            resultKatex: '\\text{b1) } 1 \\quad ; \\quad \\text{b2) } 1 \\quad ; \\quad \\text{b3) } 1',
          },
          {
            stepNumber: 2,
            title: 'Análisis de Límites Laterales para $k$ (b4)',
            explanation:
              'En $k(x)$ cambian las leyes a izquierda y derecha de $2$, por lo que evaluamos los límites laterales:',
            formulaKatex:
              'L^+ = \\lim_{x \\to 2^+} k(x) = \\lim_{x \\to 2^+} (-x + 3) = 1 \\quad ; \\quad L^- = \\lim_{x \\to 2^-} k(x) = \\lim_{x \\to 2^-} x^2 = 4',
            resultKatex: 'L^+ \\ne L^- \\implies \\text{No } \\exists \\lim_{x \\to 2} k(x) \\quad (L^+ = 1,\\; L^- = 4)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Comparación en $E\'(2; \\delta)$ y en $x = 2$',
        questionPrompt: 'Comparar el comportamiento de las funciones en un E\'(2; δ) y en x = 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Independencia del Límite respecto del Valor en el Punto',
            explanation:
              'Comparamos ambos ámbitos para cada función:',
            formulaKatex:
              '\\forall x \\in E\'(2; \\delta):\\; f(x) = g(x) = h(x) = -x + 3',
            resultKatex:
              '\\text{En } x = 2:\\; f(2)=1,\\; \\nexists\\, g(2),\\; h(2)=-1,\\; k(2)=1',
            didacticNotes: [
              'Las funciones $f$, $g$ y $h$ son idénticas en todo $E\'(2; \\delta)$ y por eso comparten el mismo límite $1$, sin importar que $g(2)$ no exista o que $h(2) = -1$.',
              'En cambio $k$ coincide con $-x+3$ solo en el semientorno derecho $(2; 2+\\delta)$ (límite $1$), mientras que en $(2-\\delta; 2)$ vale $x^2$ (límite $4$), impidiendo la existencia del límite bilateral aunque $k(2)=1$ exista.',
            ],
          },
        ],
      },
      {
        letter: 'd',
        title: 'Definición Formal de Límite para $f$, $g$ y $h$',
        questionPrompt: 'Escribir la definición de límite para las funciones del inciso b en los casos en que exista.',
        steps: [
          {
            stepNumber: 1,
            title: 'Enunciado $\\varepsilon$-$\\delta$ para $f$, $g$ y $h$ (excluyendo $k$)',
            explanation:
              'Como el límite existe y vale $L = 1$ para $f$, $g$ y $h$ (pero no para $k$), la definición formal para cada $\\varphi \\in \\{f, g, h\\}$ es:',
            formulaKatex:
              '\\lim_{x \\to 2} \\varphi(x) = 1 \\iff \\forall \\varepsilon > 0,\\; \\exists \\delta > 0 \\;:/\\; \\forall x \\in \\Dom(\\varphi),\\; 0 < |x - 2| < \\delta \\implies |\\varphi(x) - 1| < \\varepsilon',
            resultKatex: '\\text{Válido para } f, g \\text{ y } h \\; (\\text{no aplica a } k)',
            keyTakeaway:
              'La desigualdad estricta $0 < |x - 2|$ es la que garantiza que $x = 2$ queda excluido de la definición de límite.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición Formal de Límite Finito (ε-δ) y Unicidad de Laterales',
      formula: '\\lim_{x \\to a} f(x) = L \\iff \\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : (0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Creer que h(2) = -1 cambia el valor de lím h(x) cuando x → 2',
        mistakeType: 'Confusión límite vs imagen',
        explanation:
          'El límite en $x = 2$ ignora el valor puntual $h(2) = -1$ porque solo evalúa $0 < |x - 2| < \\delta$.',
      },
      {
        title: 'Olvidar que k(2) = 1 pero no existe el límite de k en 2',
        mistakeType: 'Confusión existencia puntual vs límite',
        explanation:
          'Que exista $k(2) = 1$ no garantiza que exista $\\lim_{x\\to 2} k(x)$: los laterales valen $1$ y $4$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Tené presente este cuarteto de funciones: resume las 4 situaciones posibles en un punto (existe función y límite iguales, falta función pero existe límite, existen ambos distintos, existe función pero no límite).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-01',
        author: 'Agustín T.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Por qué para $g(x)$ puedo cancelar $(x - 2)$ al calcular el límite si $x = 2$ anula el denominador?',
        votes: 18,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque dentro del límite trabajamos en $E\'(2; \\delta)$, donde $x \\ne 2$ y por tanto $x - 2 \\ne 0$. Eso legitima la simplificación dentro del límite.',
            votes: 23,
          },
        ],
      },
    ],
    linearResolution: {
      subtitle: 'Comparación en torno a x = 2 · Incisos a) a d)',
      overviewLegend: [
        { color: 'blue', label: 'Ley en el entorno reducido $E\'(2; \\delta)$' },
        { color: 'red', label: 'Factor $(x - 2)$ que causa $0/0$ o punto excluido' },
        { color: 'amber', label: 'Valor puntual en $x = 2$ o tramo $x < 2$ de $k$' },
        { color: 'emerald', label: 'Resultado del límite o conclusión verificada' },
      ],
      incisos: [
        {
          letter: 'a',
          title: 'Factorización de g(x) y gráficas de f, g, h y k',
          statementPrompt: 'Graficar $f(x)=-x+3$, $g(x)=\\frac{-x^2+5x-6}{x-2}$, $h(x)$ y $k(x)$.',
          colorLegend: [
            { color: 'blue', label: 'Expresión lineal $-x + 3$' },
            { color: 'red', label: 'Factor $(x - 2)$ y hueco en $x = 2$' },
            { color: 'amber', label: 'Valor puntual $h(2)=-1$ y parábola $x^2$' },
            { color: 'emerald', label: 'Descripción gráfica final' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Qué vamos a hacer para graficar las cuatro funciones alrededor de $x = 2$:',
                  items: [
                    'Trazar la recta base $f(x) = -x + 3$ con su dominio y algunos puntos.',
                    'Hallar el dominio de $g(x)$ y factorizar $-x^2 + 5x - 6$ para simplificar cuando $x \\ne 2$.',
                    'Describir $h(x)$ como la misma recta con un salto puntual en $x = 2$.',
                    'Separar los dos tramos de $k(x)$ a izquierda ($x < 2$) y derecha ($x \\ge 2$) de $2$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Factorización cuadrática: $ax^2 + bx + c = a(x - x_1)(x - x_2)$ usando las raíces de la resolvente.',
                    'Cancelación en fracciones: $\\frac{A \\cdot C}{C} = A$ vale **únicamente cuando $C \\ne 0$**.',
                    'Punto lleno ($\\bullet$) si $x = 2$ pertenece al dominio con ese valor; punto abierto ($\\circ$) si falta o no alcanza ese valor.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Gráfica de la recta base f(x)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'La función $f$ tiene dominio $\\Dom(f) = \\R$ y su gráfica es una recta de pendiente $-1$ y ordenada al origen $3$. Evaluamos tres puntos:',
                },
                {
                  kind: 'math',
                  katex: 'f(x) = \\cBlue{-x + 3} \\implies f(0) = -(0) + 3 = 3,\\quad f(2) = -(2) + 3 = \\cEmerald{1},\\quad f(3) = -(3) + 3 = 0',
                },
                {
                  kind: 'prose',
                  text: 'Como $x = 2$ pertenece a $\\Dom(f)$, la gráfica incluye el punto lleno $(2; 1)$ sin ninguna interrupción.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'f(x): recta completa y = -x + 3 pasando por (2; 1) con punto lleno.',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Factorización y simplificación de g(x)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Dominio y evaluación directa en x = 2',
                },
                {
                  kind: 'prose',
                  text: 'El denominador $\\cRed{x - 2}$ no puede valer cero. Sumamos $\\cAmber{2}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: 'x - 2 \\ne 0 \\implies x - \\cancel{2} \\cAmber{+ \\cancel{2}} \\ne 0 \\cAmber{+ 2} \\implies x \\ne \\cRed{2} \\implies \\Dom(g) = \\R - \\{\\cRed{2}\\}',
                },
                {
                  kind: 'prose',
                  text: 'Si evaluamos numerador y denominador por separado en $x = 2$, ambos dan cero (forma $0/0$):',
                },
                {
                  kind: 'math',
                  katex: '\\text{Numerador en } 2: -(2)^2 + 5 \\cdot 2 - 6 = -4 + 10 - 6 = 6 - 6 = 0 \\qquad \\text{Denominador en } 2: \\cRed{2 - 2} = 0',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Factorizar $-x^2 + 5x - 6$',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $-1$ para dejar positivo el coeficiente principal:',
                },
                {
                  kind: 'math',
                  katex: '-x^2 + 5x - 6 = (-1)\\cdot x^2 + (-1)\\cdot(-5x) + (-1)\\cdot 6 = -1\\cdot(x^2 - 5x + 6) = -(x^2 - 5x + 6)',
                },
                {
                  kind: 'prose',
                  text: 'Buscamos las raíces de $x^2 - 5x + 6 = 0$ con la resolvente ($a=1$, $b=-5$, $c=6$):',
                },
                {
                  kind: 'math',
                  katex: 'x = \\frac{-(-5) \\pm \\sqrt{(-5)^2 - 4 \\cdot 1 \\cdot 6}}{2 \\cdot 1} = \\frac{5 \\pm \\sqrt{25 - 24}}{2} = \\frac{5 \\pm \\sqrt{1}}{2} = \\frac{5 \\pm 1}{2}',
                },
                {
                  kind: 'math',
                  katex: 'x_1 = \\frac{5 + 1}{2} = \\frac{6}{2} = \\frac{\\cancel{2} \\cdot 3}{\\cancel{2} \\cdot 1} = 3 \\qquad ; \\qquad x_2 = \\frac{5 - 1}{2} = \\frac{4}{2} = \\frac{\\cancel{2} \\cdot 2}{\\cancel{2} \\cdot 1} = 2',
                },
                {
                  kind: 'prose',
                  text: 'Escribimos $x^2 - 5x + 6 = (x - 2)(x - 3)$ y verificamos distribuyendo:',
                },
                {
                  kind: 'math',
                  katex: '-\\cRed{(x - 2)}(x - 3) = -\\big(x \\cdot x - 3x - 2x + (-2)(-3)\\big) = -(x^2 - 5x + 6) = -x^2 + 5x - 6',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Simplificar para $x \\ne 2$',
                },
                {
                  kind: 'prose',
                  text: 'Para todo $x \\in \\Dom(g)$ se cumple $x \\ne 2$, luego $\\cRed{x - 2} \\ne 0$ y podemos cancelar el factor común entre numerador y denominador:',
                },
                {
                  kind: 'math',
                  katex: 'g(x) = \\frac{-\\cRed{(\\cancel{x - 2})}(x - 3)}{\\cRed{\\cancel{x - 2}}} = -(x - 3) = (-1)\\cdot x + (-1)\\cdot(-3) = \\cBlue{-x + 3} \\qquad (\\forall x \\ne 2)',
                },
                {
                  kind: 'prose',
                  text: 'Al acercarse $x$ a $2$, la altura del hueco se obtiene evaluando $-(x - 3)$ en $x = 2$:',
                },
                {
                  kind: 'math',
                  katex: '-(2 - 3) = -(-1) = 1',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué g(x) no es la misma función que f(x)?',
                  text: 'Aunque para todo $x \\ne 2$ coinciden en la fórmula $\\cBlue{-x + 3}$, la función $g$ no existe en $\\cRed{x = 2}$. Por eso su gráfica es la recta $y = -x + 3$ con un **punto abierto (hueco)** en $(2; 1)$.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'g(x): recta y = -x + 3 con un hueco (punto abierto) en (2; 1).',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Gráficas de h(x) y k(x)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '3.1 · Función h(x) con salto puntual en x = 2',
                },
                {
                  kind: 'prose',
                  text: 'Para todo $x \\ne 2$, $h(x)$ vale $\\cBlue{-x + 3}$ (tendiendo a $-(2) + 3 = 1$, por lo que tiene un hueco en $(2; 1)$). Sin embargo, en $x = 2$ la definición fija $\\cAmber{h(2) = -1}$:',
                },
                {
                  kind: 'math',
                  katex: 'h(x) = \\begin{cases} \\cBlue{-x + 3} & \\text{si } x \\ne 2 \\\\ \\cAmber{-1} & \\text{si } x = 2 \\end{cases} \\implies \\text{hueco en } (2; 1) \\text{ y punto aislado en } \\cAmber{(2; -1)}',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Función por tramos k(x) con dos leyes distintas',
                },
                {
                  kind: 'prose',
                  text: 'A la izquierda de $2$ ($x < 2$) dibujamos la parábola $\\cAmber{y = x^2}$, que al acercarse a $x = 2$ tiende a $2^2 = 4$ (punto abierto en $(2; 4)$). A partir de $x \\ge 2$ dibujamos la semirrecta $\\cBlue{y = -x + 3}$, que arranca con punto lleno en $(2; 1)$:',
                },
                {
                  kind: 'math',
                  katex: 'k(2) = -2 + 3 = 1',
                },
                {
                  kind: 'math',
                  katex: 'k(x) = \\begin{cases} \\cAmber{x^2} & \\text{si } x < 2 \\;\\;(\\text{llega abierto a } \\cAmber{(2; 4)}) \\\\ \\cBlue{-x + 3} & \\text{si } x \\ge 2 \\;\\;(\\text{arranca cerrado en } (2; 1)) \\end{cases}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'h: recta con hueco (2; 1) y punto (2; -1). k: parábola hasta (2; 4) abierto y semirrecta desde (2; 1) cerrado.',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Resumen gráfico · Inciso a)',
            lines: [
              { color: 'blue', text: '$f$: recta completa $y = -x + 3$ con punto lleno $(2; 1)$.' },
              { color: 'red', text: '$g$: recta $y = -x + 3$ con punto abierto (hueco) en $(2; 1)$.' },
              { color: 'amber', text: '$h$: recta $y = -x + 3$ con hueco en $(2; 1)$ y punto aislado $(2; -1)$.' },
              { color: 'emerald', text: '$k$: parábola $y = x^2$ para $x < 2$ (hueco $(2; 4)$) y semirrecta $y = -x + 3$ para $x \\ge 2$ (punto lleno $(2; 1)$).' },
            ],
          },
        },
        {
          letter: 'b',
          title: 'Cálculo de los cuatro límites cuando x → 2',
          statementPrompt: 'Completar b1) $\\lim_{x\\to 2} f(x)$, b2) $\\lim_{x\\to 2} g(x)$, b3) $\\lim_{x\\to 2} h(x)$ y b4) $\\lim_{x\\to 2} k(x)$.',
          colorLegend: [
            { color: 'blue', label: 'Ley válida en $E\'(2; \\delta)$ ($-x + 3$)' },
            { color: 'red', label: 'Factor $(x - 2)$ cancelado / no existencia' },
            { color: 'amber', label: 'Valor puntual $h(2)$ o rama izquierda $x^2$' },
            { color: 'emerald', label: 'Valor del límite calculado' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Para calcular cada límite cuando $x \\to 2$:',
                  items: [
                    'Evaluar $f(x)$ directamente por ser polinómica.',
                    'Simplificar el factor $(x - 2)$ en $g(x)$ dentro del límite porque $x \\to 2$ implica $x \\ne 2$.',
                    'Determinar el límite de $h(x)$ usando únicamente la regla para $x \\ne 2$.',
                    'Calcular los límites laterales $2^+$ y $2^-$ de $k(x)$ y compararlos.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'En $\\lim_{x \\to 2}$, la variable $x$ recorre un entorno reducido $E\'(2; \\delta)$, es decir, **siempre se cumple $x \\ne 2$**.',
                    'Criterio de existencia: un límite existe y vale $L$ si y solo si los dos laterales ($\\lim_{x \\to a^+} \\varphi(x)$ y $\\lim_{x \\to a^-} \\varphi(x)$) existen finitos y valen ambos $L$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Límites de f, g y h (incisos b1, b2 y b3)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Límite b1) para f(x)',
                },
                {
                  kind: 'prose',
                  text: 'Sustituimos $x$ por $2$ en la expresión lineal $\\cBlue{-x + 3}$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to 2} f(x) = \\lim_{x \\to 2} (\\cBlue{-x + 3}) = -(2) + 3 = -2 + 3 = \\boxed{\\cEmerald{1}}',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Límite b2) para g(x) salvando la indeterminación 0/0',
                },
                {
                  kind: 'prose',
                  text: 'Si reemplazamos $x = 2$ aparece $\\frac{0}{0}$. Factorizamos $-x^2 + 5x - 6 = -(x - 2)(x - 3)$ y, como dentro del límite $x \\ne 2$ (luego $\\cRed{x - 2} \\ne 0$), cancelamos el factor común antes de evaluar:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to 2} g(x) = \\lim_{x \\to 2} \\frac{-x^2 + 5x - 6}{x - 2} = \\lim_{x \\to 2} \\frac{-\\cRed{(\\cancel{x - 2})}(x - 3)}{\\cRed{\\cancel{x - 2}}} = \\lim_{x \\to 2} \\big(-(x - 3)\\big) = -(2 - 3) = -(-1) = \\boxed{\\cEmerald{1}}',
                },
                {
                  kind: 'subhead',
                  title: '1.3 · Límite b3) para h(x)',
                },
                {
                  kind: 'prose',
                  text: 'Al acercarse $x$ a $2$ sin llegar a ser $2$ ($x \\ne 2$), la función $h(x)$ toma exclusivamente su rama $\\cBlue{-x + 3}$:',
                },
                {
                  kind: 'math',
                  katex: '\\lim_{x \\to 2} h(x) = \\lim_{x \\to 2} (\\cBlue{-x + 3}) = -(2) + 3 = -2 + 3 = \\boxed{\\cEmerald{1}}',
                },
                {
                  kind: 'callout',
                  title: '¡Cuidado! ¿Por qué h(2) = -1 no afecta el límite?',
                  text: 'El valor puntual $\\cAmber{h(2) = -1}$ ocurre **exactamente en $x = 2$**, punto que queda excluido de $E\'(2; \\delta)$. El límite solo mira a qué altura se acercan las imágenes cuando $x$ rodea a $2$.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'b1) lím f(x) = 1   ·   b2) lím g(x) = 1   ·   b3) lím h(x) = 1',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Límites laterales para k(x) (inciso b4)',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Como la ley de $k(x)$ cambia justo en $x = 2$, debemos estudiar el límite por derecha ($x > 2$) y por izquierda ($x < 2$) por separado.',
                },
                {
                  kind: 'subhead',
                  title: '2.1 · Límite lateral por derecha (x → 2⁺)',
                },
                {
                  kind: 'prose',
                  text: 'Para valores $x > 2$ rige la rama $\\cBlue{-x + 3}$:',
                },
                {
                  kind: 'math',
                  katex: 'L^+ = \\lim_{x \\to 2^+} k(x) = \\lim_{x \\to 2^+} (\\cBlue{-x + 3}) = -(2) + 3 = -2 + 3 = \\cEmerald{1}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Límite lateral por izquierda (x → 2⁻)',
                },
                {
                  kind: 'prose',
                  text: 'Para valores $x < 2$ rige la rama parabólica $\\cAmber{x^2}$:',
                },
                {
                  kind: 'math',
                  katex: 'L^- = \\lim_{x \\to 2^-} k(x) = \\lim_{x \\to 2^-} \\cAmber{x^2} = 2^2 = 2 \\cdot 2 = \\cAmber{4}',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Comparación de los laterales',
                },
                {
                  kind: 'prose',
                  text: 'Comparamos ambos resultados:',
                },
                {
                  kind: 'math',
                  katex: 'L^+ = \\cEmerald{1} \\ne \\cAmber{4} = L^- \\implies \\boxed{\\cRed{\\text{No existe } \\lim_{x \\to 2} k(x)}}',
                },
                {
                  kind: 'verdictPill',
                  color: 'red',
                  text: 'b4) No existe $\\lim_{x \\to 2} k(x)$ porque los laterales son distintos ($L^+ = 1$ y $L^- = 4$).',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Resultados de los límites · Inciso b)',
            lines: [
              { color: 'emerald', text: 'b1) $\\lim_{x\\to 2} f(x) = 1$, b2) $\\lim_{x\\to 2} g(x) = 1$, b3) $\\lim_{x\\to 2} h(x) = 1$.' },
              { color: 'red', text: 'b4) $\\nexists \\lim_{x\\to 2} k(x)$ porque $L^+ = 1 \\ne 4 = L^-$.' },
            ],
          },
        },
        {
          letter: 'c',
          title: 'Comparación en E\'(2; δ) y en x = 2',
          statementPrompt: 'Comparar el comportamiento de las funciones en un $E\'(2; \\delta)$ y en $x = 2$.',
          colorLegend: [
            { color: 'blue', label: 'Comportamiento en el entorno reducido $E\'(2; \\delta)$' },
            { color: 'amber', label: 'Valor puntual en $x = 2$' },
            { color: 'emerald', label: 'Conclusión conceptual' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'Comparamos dos situaciones distintas:',
                  items: [
                    'Qué valores toman $f, g, h$ y $k$ en el entorno reducido $E\'(2; \\delta)$ (con $x \\ne 2$).',
                    'Cuánto vale cada función exactamente en $x = 2$.',
                    'Qué determina la existencia del límite.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Entorno reducido: $E\'(2; \\delta) = \\{x \\in \\R : 0 < |x - 2| < \\delta\\}$, es decir, $(2 - \\delta; 2) \\cup (2; 2 + \\delta)$.',
                    'La condición $0 < |x - 2|$ deja afuera al punto $x = 2$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Comportamiento en E\'(2; δ) vs. valor en x = 2',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · En el entorno reducido E\'(2; δ)',
                },
                {
                  kind: 'prose',
                  text: 'Para todo $x \\ne 2$ dentro de $E\'(2; \\delta)$, las tres primeras funciones son algebraicamente idénticas:',
                },
                {
                  kind: 'math',
                  katex: '\\forall x \\in E\'(2; \\delta):\\quad f(x) = g(x) = h(x) = \\cBlue{-x + 3}',
                },
                {
                  kind: 'prose',
                  text: 'Por el contrario, $k(x)$ parte el entorno reducido en dos mitades con tendencias incompatibles ($x^2 \\to 4$ en $(2-\\delta; 2)$ y $-x+3 \\to 1$ en $(2; 2+\\delta)$).',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · En el punto exacto x = 2',
                },
                {
                  kind: 'math',
                  katex: '\\cAmber{f(2) = -(2) + 3 = 1},\\qquad \\cRed{\\nexists\\, g(2)},\\qquad \\cAmber{h(2) = -1},\\qquad \\cAmber{k(2) = -(2) + 3 = 1}',
                },
                {
                  kind: 'bullets',
                  items: [
                    '$f$: existe $f(2) = 1$ y coincide con su límite $1$.',
                    '$g$: **no está definida** en $x = 2$, pero igualmente su límite vale $1$.',
                    '$h$: vale $h(2) = -1$, distinto de su límite $1$.',
                    '$k$: está definida con $k(2) = 1$, pero **no tiene límite** en $x = 2$.',
                  ],
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'El límite depende exclusivamente de E\'(2; δ) y es independiente de que exista o de cuánto valga la función en x = 2.',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Conclusión comparativa · Inciso c)',
            lines: [
              { color: 'blue', text: 'En $E\'(2; \\delta)$, $f = g = h = -x + 3$ (por eso comparten el límite $1$), mientras $k$ salta entre $x^2$ y $-x+3$.' },
              { color: 'amber', text: 'En $x = 2$ las cuatro difieren: $f(2)=1$, $\\nexists\\, g(2)$, $h(2)=-1$, $k(2)=1$; esto confirma que el valor puntual no decide el límite.' },
            ],
          },
        },
        {
          letter: 'd',
          title: 'Definición formal ε-δ para los casos con límite existente',
          statementPrompt: 'Escribir la definición de límite para las funciones del inciso b, en los casos en que exista.',
          colorLegend: [
            { color: 'purple', label: 'Tolerancia vertical $\\varepsilon > 0$ alrededor de $L = 1$' },
            { color: 'teal', label: 'Radio horizontal $\\delta > 0$ de $E\'(2; \\delta)$' },
            { color: 'blue', label: 'Desigualdad $|\\varphi(x) - 1|$' },
            { color: 'emerald', label: 'Elección $\\delta = \\varepsilon$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Planteo inicial y plan',
              blocks: [
                {
                  kind: 'planList',
                  intro: 'En el inciso b) vimos que el límite en $x = 2$ existe y vale $L = 1$ para $f$, $g$ y $h$, y no existe para $k$:',
                  items: [
                    'Escribir la definición $\\varepsilon$-$\\delta$ para $\\varphi \\in \\{f, g, h\\}$ (dejando afuera $k$).',
                    'Despejar $\\delta$ en función de $\\varepsilon$ a partir de $|\\varphi(x) - 1| < \\varepsilon$.',
                    'Verificar que tomando $\\delta = \\varepsilon$ la implicación se cumple para todo $\\varepsilon > 0$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    'Propiedad del módulo: $|-u| = |u|$, por lo que $|2 - x| = |x - 2|$.',
                    'La condición $0 < |x - 2| < \\delta$ garantiza simultáneamente que $x \\ne 2$ y que la distancia de $x$ a $2$ es menor que $\\delta$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Enunciado formal de la definición para f, g y h',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Para cada función $\\varphi \\in \\{f, g, h\\}$ (no aplica a $k$, cuyo límite en $2$ no existe), decir que $\\lim_{x \\to 2} \\varphi(x) = 1$ significa:',
                },
                {
                  kind: 'math',
                  katex: '\\forall \\cPurple{\\varepsilon} > 0,\\; \\exists \\cTeal{\\delta} > 0 \\;:/\\; \\forall x \\in \\Dom(\\varphi),\\; \\big(0 < |x - 2| < \\cTeal{\\delta} \\implies |\\cBlue{\\varphi(x)} - 1| < \\cPurple{\\varepsilon}\\big)',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Hallar δ = ε y verificar',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Reemplazar $\\varphi(x)$ para $x \\ne 2$',
                },
                {
                  kind: 'prose',
                  text: 'La hipótesis $0 < |x - 2| < \\cTeal{\\delta}$ deja afuera a $x = 2$, así que $f$, $g$ y $h$ valen $\\cBlue{-x + 3}$ en todo el entorno reducido. Reemplazamos $\\varphi(x)$ y restamos:',
                },
                {
                  kind: 'math',
                  katex: '|\\cBlue{\\varphi(x)} - 1| = |(\\cBlue{-x + 3}) - 1| = |-x + 3 - 1| = |-x + 2|',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $-1$ dentro del módulo y usamos $|a \\cdot b| = |a| \\cdot |b|$:',
                },
                {
                  kind: 'math',
                  katex: '|-x + 2| = |(-1)\\cdot x + (-1)\\cdot(-2)| = |-(x - 2)| = |-1| \\cdot |x - 2| = 1 \\cdot |x - 2| = |x - 2|',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Elegir $\\delta$ en función de $\\varepsilon$',
                },
                {
                  kind: 'prose',
                  text: 'Queremos que $|\\varphi(x) - 1| < \\cPurple{\\varepsilon}$, lo cual equivale a pedir $|x - 2| < \\cPurple{\\varepsilon}$. Como partimos de $0 < |x - 2| < \\cTeal{\\delta}$, elegimos:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cTeal{\\delta} = \\cPurple{\\varepsilon}} \\quad (> 0)',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Comprobar',
                },
                {
                  kind: 'prose',
                  text: 'Dado cualquier $\\cPurple{\\varepsilon} > 0$, fijamos $\\cTeal{\\delta} = \\cPurple{\\varepsilon} > 0$. Si $x \\in \\Dom(\\varphi)$ cumple $0 < |x - 2| < \\cTeal{\\delta}$ (por lo que $x \\ne 2$ en los tres casos $f, g, h$), se deduce:',
                },
                {
                  kind: 'math',
                  katex: '|\\cBlue{\\varphi(x)} - 1| = |(\\cBlue{-x + 3}) - 1| = |-(x - 2)| = |-1|\\cdot|x - 2| = |x - 2| < \\cTeal{\\delta} = \\cPurple{\\varepsilon}',
                },
                {
                  kind: 'callout',
                  title: '¿Sirven otros valores de δ?',
                  text: 'Sí: $\\cTeal{\\delta = \\varepsilon}$ es el radio máximo que cumple la definición, pero cualquier $0 < \\delta \\le \\varepsilon$ (por ejemplo $\\delta = \\varepsilon / 2$) también satisface la desigualdad.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Demostrado: con δ = ε se verifica la definición formal ε-δ para f, g y h.',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Definición formal · Inciso d)',
            lines: [
              { color: 'blue', text: 'Para $\\varphi \\in \\{f, g, h\\}$: $\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : \\forall x \\in \\Dom(\\varphi),\\; (0 < |x - 2| < \\delta \\implies |\\varphi(x) - 1| < \\varepsilon)$, verificada tomando $\\delta = \\varepsilon$.' },
              { color: 'red', text: 'No aplica a $k$ porque $\\nexists \\lim_{x \\to 2} k(x)$.' },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Síntesis del Problema 1 (incisos a–d)',
        lines: [
          { color: 'blue', text: 'a) $f, g$ y $h$ coinciden con la recta $y=-x+3$ salvo en $x=2$; $k$ une parábola $x^2$ ($x<2$) con semirrecta $-x+3$ ($x\\ge 2$).' },
          { color: 'emerald', text: 'b) b1) $\\lim f = 1$; b2) $\\lim g = 1$; b3) $\\lim h = 1$; b4) $\\nexists \\lim k$ ($L^+ = 1 \\ne L^- = 4$).' },
          { color: 'amber', text: 'c) En $E\'(2; \\delta)$ vale $f=g=h=-x+3$; en $x=2$ difieren ($f(2)=1$, $\\nexists g(2)$, $h(2)=-1$, $k(2)=1$).' },
          { color: 'purple', text: 'd) Definición $\\varepsilon$-$\\delta$ válida para $f, g, h$ con $\\delta = \\varepsilon$ (excluida $k$).' },
        ],
      },
    },
    finalAnswer: {
      text: 'b1) 1; b2) 1; b3) 1; b4) No existe (L⁺ = 1, L⁻ = 4). c) f, g y h coinciden con -x+3 en E\'(2; δ) pero difieren en x=2; k tiene distintos límites laterales. d) Definición ε-δ para f, g y h.',
      katex:
        '\\text{b1) } 1 \\quad ; \\quad \\text{b2) } 1 \\quad ; \\quad \\text{b3) } 1 \\quad ; \\quad \\text{b4) No } \\exists\\; (L^+=1,\\; L^-=4)',
    },
  },

  // =========================================================================
  // PROBLEMA 2: CÁLCULO DE DELTAS Y DEMOSTRACIÓN FORMAL DE g(x) EN x=2
  // =========================================================================
  {
    id: 'am1-tp2-02',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Determinación de δ(ε) y Demostración Formal ε-δ de g(x)',
    shortTitle: 'Cálculo de δ y prueba ε-δ para g(x)',
    shortSummary:
      'Hallar radios δ para ε = 0,5; 0,2 y 0,1 en g(x)=(-x²+5x-6)/(x-2), graficar las bandas ε-δ y demostrar formalmente que lím_{x→2} g(x) = 1.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Definición ε-δ', 'Radio δ', 'Entorno Reducido', 'Demostración de Límite'],
    statement: `Siendo $g$ la función del ejercicio 1 ($g: \\R - \\{2\\} \\to \\R \\;/\\; g(x) = \\frac{-x^2 + 5x - 6}{x - 2}$):
a) Obtener algunos $\\delta$ (radio del entorno reducido con centro $2$) para $\\varepsilon = 0{,}5$, $\\varepsilon = 0{,}2$, $\\varepsilon = 0{,}1$.
b) Graficar lo obtenido en a).
c) Demostrar por definición que $\\lim_{x \\to 2} g(x) = 1$.`,
    initialData: [
      {
        label: 'Función racional g',
        symbol: 'g(x)',
        value: '\\frac{-x^2+5x-6}{x-2}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Para $x \\ne 2$ equivale a $-x + 3$, lo que vuelve lineal la relación $|g(x) - 1| = |x - 2|$.',
        mentionInStatement: 'g la función del ejercicio 1',
      },
      {
        label: 'Tolerancias ε dadas',
        symbol: '\\varepsilon',
        value: '0{,}5 \\;;\\; 0{,}2 \\;;\\; 0{,}1',
        unit: '',
        colorKey: 'time',
        whyThisData: 'Permiten experimentar numéricamente cómo se achica $\\delta$ al achicarse $\\varepsilon$ antes de generalizar la demostración.',
        mentionInStatement: '\\varepsilon = 0{,}5 , \\varepsilon = 0{,}2 , \\varepsilon = 0{,}1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Bandas ε-δ alrededor de (2; 1) para g(x)',
      subtitle: 'Ajustá el deslizador δ para comprobar que |g(x) - 1| < ε en todo E\'(2; δ) cuando δ ≤ ε.',
      xLabel: 'x',
      yLabel: 'g(x)',
      xRange: [0.5, 3.5],
      yRange: [-0.5, 2.5],
      probeInitial: 2.2,
      limitConfig: {
        x0: 2,
        limitValue: 1,
        epsilon: 0.5,
        deltaInitial: 0.5,
        deltaMin: 0.05,
        deltaMax: 1.0,
        showEpsilonDelta: true,
        expr: '(-x * x + 5 * x - 6) / (x - 2)',
      },
      points: [
        { x: 2, y: 1, label: '(2; 1) punto límite (hueco)', style: 'open', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Relación cuantitativa entre la tolerancia vertical $\\varepsilon > 0$ alrededor de $L = 1$ y el radio horizontal $\\delta > 0$ del entorno reducido $E\'(2; \\delta)$.',
      referenceSystem:
        'Para $x \\ne 2$, $g(x) = -x + 3$, por lo que la condición $|g(x) - 1| < \\varepsilon$ se reduce a $|x - 2| < \\varepsilon$.',
      roadmap:
        'Simplificar $|g(x) - 1|$ para $x \\ne 2$ → deducir $\\delta_{\\text{máx}} = \\varepsilon$ y dar valores concretos para $0{,}5$; $0{,}2$; $0{,}1$ → describir el rectángulo $(2-\\delta; 2+\\delta) \\times (1-\\varepsilon; 1+\\varepsilon)$ → redactar la prueba universal $\\forall \\varepsilon > 0, \\delta = \\varepsilon$.',
    },
    glossary: [
      {
        symbol: '\\delta(\\varepsilon)',
        name: 'Radio del entorno reducido',
        description: 'Cualquier $0 < \\delta \\le \\varepsilon$ garantiza que $g(E\'(2; \\delta)) \\subseteq E(1; \\varepsilon)$.',
        value: '0 < \\delta \\le \\varepsilon',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Obtención de $\\delta$ para $\\varepsilon = 0{,}5$, $0{,}2$ y $0{,}1$',
        questionPrompt: 'Obtener algunos δ para ε = 0,5, ε = 0,2 y ε = 0,1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Relación entre $|g(x) - 1|$ y $|x - 2|$',
            explanation:
              'Para todo $x \\in \\Dom(g) = \\R - \\{2\\}$ se cumple $g(x) = \\frac{-(x-2)(x-3)}{x-2} = -x + 3$. Reemplazamos en $|g(x) - 1| < \\varepsilon$:',
            formulaKatex: '|g(x) - 1| = |(-x + 3) - 1| = |2 - x| = |x - 2| < \\varepsilon',
            resultKatex: '\\text{Basta elegir cualquier } 0 < \\delta \\le \\varepsilon \\quad (\\delta_{\\text{máx}} = \\varepsilon)',
          },
          {
            stepNumber: 2,
            title: 'Valores Concretos para Cada $\\varepsilon$',
            explanation:
              'Tomando $\\delta = \\varepsilon$ (o cualquier valor positivo menor, como $\\delta = \\varepsilon/2$):',
            formulaKatex:
              '\\begin{cases} \\varepsilon = 0{,}5 \\implies 0 < \\delta \\le 0{,}5 \\; (\\text{p. ej. } \\delta = 0{,}5 \\text{ o } 0{,}3) \\\\ \\varepsilon = 0{,}2 \\implies 0 < \\delta \\le 0{,}2 \\; (\\text{p. ej. } \\delta = 0{,}2 \\text{ o } 0{,}1) \\\\ \\varepsilon = 0{,}1 \\implies 0 < \\delta \\le 0{,}1 \\; (\\text{p. ej. } \\delta = 0{,}1 \\text{ o } 0{,}05) \\end{cases}',
            resultKatex: '\\delta_1 = 0{,}5 \\; ; \\quad \\delta_2 = 0{,}2 \\; ; \\quad \\delta_3 = 0{,}1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Interpretación Gráfica de las Bandas $\\varepsilon$-$\\delta$',
        questionPrompt: 'Graficar lo obtenido en a).',
        steps: [
          {
            stepNumber: 1,
            title: 'Rectángulos de Tolerancia Centrados en $(2; 1)$',
            explanation:
              'Sobre la recta $y = -x + 3$ (con punto abierto en $(2; 1)$), cada par $(\\varepsilon, \\delta)$ define una franja horizontal $y \\in (1 - \\varepsilon; 1 + \\varepsilon)$ y una franja vertical $x \\in (2 - \\delta; 2 + \\delta) - \\{2\\}$:',
            formulaKatex:
              '\\varepsilon = 0{,}5: x \\in (1{,}5; 2{,}5)-\\{2\\} \\implies y \\in (0{,}5; 1{,}5) \\quad ; \\quad \\varepsilon = 0{,}1: x \\in (1{,}9; 2{,}1)-\\{2\\} \\implies y \\in (0{,}9; 1{,}1)',
            resultKatex: '\\text{Toda la gráfica en } E\'(2; \\delta) \\text{ queda dentro de la banda } (1 - \\varepsilon; 1 + \\varepsilon)',
            didacticNotes: [
              'En el simulador interactivo superior podés deslizar $\\delta$ y observar directamente las franjas alrededor del punto abierto $(2; 1)$.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Demostración Formal $\\varepsilon$-$\\delta$ de $\\lim_{x \\to 2} g(x) = 1$',
        questionPrompt: 'Demostrar por definición que lím_{x→2} g(x) = 1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Prueba Universal para Todo $\\varepsilon > 0$',
            explanation:
              'Sea $\\varepsilon > 0$ arbitrario. Elegimos $\\delta = \\varepsilon > 0$. Suponemos $x \\in \\Dom(g)$ y $0 < |x - 2| < \\delta$:',
            formulaKatex:
              '0 < |x - 2| < \\delta \\implies x \\ne 2 \\implies g(x) = \\frac{-(x-2)(x-3)}{x-2} = -x + 3',
            substitutionKatex:
              '|g(x) - 1| = |(-x + 3) - 1| = |2 - x| = |x - 2| < \\delta = \\varepsilon',
            resultKatex: '\\forall \\varepsilon > 0,\\; \\exists \\delta = \\varepsilon > 0 : (0 < |x - 2| < \\delta \\implies |g(x) - 1| < \\varepsilon) \\; \\blacksquare',
            keyTakeaway:
              'Cualquier $\\delta$ positivo menor o igual que $\\delta_{\\text{máx}} = \\varepsilon$ también verifica la implicación.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Relación ε-δ en Entornos Centrados en a = 2',
      formula: '0 < |x - 2| < \\delta \\implies |g(x) - 1| < \\varepsilon',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Pensar que δ es único para cada ε',
        mistakeType: 'Error conceptual',
        explanation:
          'Si $\\delta_0$ sirve para un $\\varepsilon$, cualquier $\\delta \\in (0; \\delta_0)$ también sirve porque achica aún más el entorno reducido.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En demostraciones $\\varepsilon$-$\\delta$, primero hacé un cálculo auxiliar desde $|f(x) - L| < \\varepsilon$ hacia $|x - a| < \\dots$, y luego redactá la prueba en orden lógico directo: "Dado $\\varepsilon > 0$, tomo $\\delta = \\dots$".',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-02',
        author: 'Brenda K.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: '¿Si pongo $\\delta = \\varepsilon / 2$ en lugar de $\\delta = \\varepsilon$ también está bien demostrado?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, totalmente: $|g(x) - 1| = |x - 2| < \\varepsilon/2 < \\varepsilon$. La definición pide que exista al menos un $\\delta > 0$, no exige que sea el máximo.',
            votes: 14,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Cualquier 0 < δ ≤ ε: para ε=0,5 vale δ=0,5; para ε=0,2 vale δ=0,2; para ε=0,1 vale δ=0,1. c) Demostrado eligiendo δ = ε.',
      katex:
        '\\text{a) } 0 < \\delta \\le \\varepsilon \\; (0{,}5;\\; 0{,}2;\\; 0{,}1) \\quad ; \\quad \\text{c) } \\forall \\varepsilon > 0,\\; \\delta = \\varepsilon > 0',
    },
  },

  // =========================================================================
  // PROBLEMA 3: DEMOSTRACIONES FORMALES ε-δ (6 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp2-03',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Demostraciones Formales por Definición ε-δ (6 Casos)',
    shortTitle: 'Demostraciones ε-δ (lineales, constante, cuadráticas)',
    shortSummary:
      'Demostrar mediante la definición ε-δ seis límites fundamentales: tres rectas, una función constante y dos parábolas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Definición ε-δ', 'Demostración Formal', 'Límites Elementales', 'Cuadráticas'],
    statement: `Demostrar por definición los siguientes límites:
a) $\\lim_{x \\to 1} (2x - 3) = -1$
b) $\\lim_{x \\to -2} (-3x + 1) = 7$
c) $\\lim_{x \\to a} k = k$ ($k$ constante real)
d) $\\lim_{x \\to a} (mx + b) = ma + b$ ($m \\ne 0$)
e) $\\lim_{x \\to 0} x^2 = 0$
f) $\\lim_{x \\to 1} 5(x - 1)^2 + 2 = 2$`,
    initialData: [
      {
        label: 'Caso lineal general (d)',
        symbol: '\\delta_d',
        value: '\\frac{\\varepsilon}{|m|}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Generaliza los incisos (a) y (b): la pendiente $|m|$ divide a $\\varepsilon$.',
        mentionInStatement: '\\lim_{x \\to a} (mx + b) = ma + b \\; (m \\ne 0)',
      },
      {
        label: 'Caso cuadrático centrado (f)',
        symbol: '\\delta_f',
        value: '\\sqrt{\\frac{\\varepsilon}{5}}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Al restar $L = 2$ queda $5|x - 1|^2 < \\varepsilon$, despejándose con raíz cuadrada.',
        mentionInStatement: '\\lim_{x \\to 1} 5(x - 1)^2 + 2 = 2',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Explorador ε-δ: Caso Lineal (3a) y Caso Cuadrático (3f)',
      subtitle: 'Comprobá cómo en 3f la relación δ = √(ε/5) mantiene la parábola dentro de la banda 2 ± ε.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1, 3],
      yRange: [-2, 6],
      probeInitial: 1,
      limitConfig: {
        x0: 1,
        limitValue: 2,
        epsilon: 0.8,
        deltaInitial: 0.4,
        deltaMin: 0.05,
        deltaMax: 1.0,
        showEpsilonDelta: true,
        expr: '5 * pow(x - 1, 2) + 2',
      },
      curves: [
        { id: 'f3f', label: '3f: 5(x-1)² + 2 (en x₀=1, L=2)', expr: '5 * pow(x - 1, 2) + 2', color: '#38bdf8' },
        { id: 'f3a', label: '3a: 2x - 3 (en x₀=1, L=-1)', expr: '2 * x - 3', color: '#34d399', dashed: true },
      ],
      points: [
        { x: 1, y: 2, label: '(1; 2) límite 3f', style: 'closed', color: '#38bdf8' },
        { x: 1, y: -1, label: '(1; -1) límite 3a', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Construcción explícita de $\\delta(\\varepsilon) > 0$ en la definición $\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : (0 < |x - a| < \\delta \\implies |f(x) - L| < \\varepsilon)$.',
      referenceSystem:
        'Para funciones afines se factoriza $|m||x - a|$; para la función constante $|k - k| = 0 < \\varepsilon$ vale para cualquier $\\delta > 0$; para las cuadráticas centradas en el vértice se despeja $|x - a|^2 < \\varepsilon / c$.',
      roadmap:
        'Resolver los seis incisos siguiendo la estructura canónica de 2 etapas: cálculo auxiliar de $|f(x) - L| < \\varepsilon$ → redacción directa eligiendo $\\delta$ en función de $\\varepsilon$.',
    },
    glossary: [
      {
        symbol: '\\delta = \\frac{\\varepsilon}{|m|}',
        name: 'Delta para función lineal',
        description: 'Válido para toda recta de pendiente $m \\ne 0$.',
        value: '\\frac{\\varepsilon}{|m|}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\delta = \\sqrt{\\frac{\\varepsilon}{5}}',
        name: 'Delta para 5(x-1)² + 2 en x = 1',
        description: 'Se obtiene al tomar raíz cuadrada en $5|x-1|^2 < \\varepsilon$.',
        value: '\\sqrt{\\varepsilon / 5}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostrar $\\lim_{x \\to 1} (2x - 3) = -1$',
        questionPrompt: 'Demostrar por definición que lím_{x→1} (2x - 3) = -1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo Auxiliar y Demostración',
            explanation:
              'Analizamos $|(2x - 3) - (-1)| = |2x - 2| = 2|x - 1| < \\varepsilon \\iff |x - 1| < \\frac{\\varepsilon}{2}$. Prueba directa: dado $\\varepsilon > 0$, elegimos $\\delta = \\frac{\\varepsilon}{2} > 0$. Si $0 < |x - 1| < \\delta$:',
            formulaKatex: '|(2x - 3) - (-1)| = 2|x - 1| < 2\\delta = 2\\left(\\frac{\\varepsilon}{2}\\right) = \\varepsilon',
            resultKatex: '\\delta = \\frac{\\varepsilon}{2} \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Demostrar $\\lim_{x \\to -2} (-3x + 1) = 7$',
        questionPrompt: 'Demostrar por definición que lím_{x→-2} (-3x + 1) = 7.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo Auxiliar y Demostración',
            explanation:
              'Notar que $|-3x - 6| = |-3(x + 2)| = 3|x - (-2)|$. Dado $\\varepsilon > 0$, elegimos $\\delta = \\frac{\\varepsilon}{3} > 0$. Si $0 < |x - (-2)| < \\delta$:',
            formulaKatex: '|(-3x + 1) - 7| = |-3x - 6| = 3|x + 2| < 3\\delta = 3\\left(\\frac{\\varepsilon}{3}\\right) = \\varepsilon',
            resultKatex: '\\delta = \\frac{\\varepsilon}{3} \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Demostrar $\\lim_{x \\to a} k = k$ ($k \\in \\R$)',
        questionPrompt: 'Demostrar por definición que lím_{x→a} k = k.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración para Función Constante',
            explanation:
              'Dado cualquier $\\varepsilon > 0$, elegimos cualquier $\\delta > 0$ (por ejemplo $\\delta = 1$). Para todo $x$ con $0 < |x - a| < \\delta$:',
            formulaKatex: '|f(x) - k| = |k - k| = 0 < \\varepsilon',
            resultKatex: '\\forall \\delta > 0 \\text{ verifica la definición } \\blacksquare',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Demostrar $\\lim_{x \\to a} (mx + b) = ma + b$ ($m \\ne 0$)',
        questionPrompt: 'Demostrar por definición que lím_{x→a} (mx + b) = ma + b (m ≠ 0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración General Lineal con $|m|$',
            explanation:
              'Como $m \\ne 0$, $|m| > 0$ y podemos dividir por $|m|$. Dado $\\varepsilon > 0$, elegimos $\\delta = \\frac{\\varepsilon}{|m|} > 0$. Si $0 < |x - a| < \\delta$:',
            formulaKatex: '|(mx + b) - (ma + b)| = |m(x - a)| = |m|\\,|x - a| < |m|\\delta = |m|\\cdot\\frac{\\varepsilon}{|m|} = \\varepsilon',
            resultKatex: '\\delta = \\frac{\\varepsilon}{|m|} \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'e',
        title: 'Demostrar $\\lim_{x \\to 0} x^2 = 0$',
        questionPrompt: 'Demostrar por definición que lím_{x→0} x² = 0.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración Cuadrática en el Origen',
            explanation:
              'Dado $\\varepsilon > 0$, elegimos $\\delta = \\sqrt{\\varepsilon} > 0$. Si $0 < |x - 0| < \\delta$, entonces $|x| < \\sqrt{\\varepsilon}$ y elevando al cuadrado:',
            formulaKatex: '|x^2 - 0| = |x|^2 < \\delta^2 = (\\sqrt{\\varepsilon})^2 = \\varepsilon',
            resultKatex: '\\delta = \\sqrt{\\varepsilon} \\; \\blacksquare',
          },
        ],
      },
      {
        letter: 'f',
        title: 'Demostrar $\\lim_{x \\to 1} \\left[5(x - 1)^2 + 2\\right] = 2$',
        questionPrompt: 'Demostrar por definición que lím_{x→1} [5(x - 1)² + 2] = 2.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración Cuadrática Trasladada',
            explanation:
              'Dado $\\varepsilon > 0$, elegimos $\\delta = \\sqrt{\\frac{\\varepsilon}{5}} > 0$. Si $0 < |x - 1| < \\delta$, entonces $|x - 1|^2 < \\frac{\\varepsilon}{5}$:',
            formulaKatex: '|5(x - 1)^2 + 2 - 2| = 5|x - 1|^2 < 5\\delta^2 = 5\\left(\\frac{\\varepsilon}{5}\\right) = \\varepsilon',
            resultKatex: '\\delta = \\sqrt{\\frac{\\varepsilon}{5}} \\; \\blacksquare',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Demostraciones ε-δ Canónicas (Lineal y Constante)',
      formula: '\\lim_{x\\to a}(mx+b) = ma+b \\; (\\delta = \\tfrac{\\varepsilon}{|m|}) \\quad ; \\quad \\lim_{x\\to a} k = k \\; (\\forall \\delta > 0)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar el valor absoluto |m| en el inciso (d) cuando m < 0',
        mistakeType: 'Signo de δ',
        explanation:
          'Si escribieras $\\delta = \\varepsilon / m$ con $m < 0$, resultaría $\\delta < 0$, lo cual viola $\\delta > 0$. Siempre va $|m|$ en el denominador (como en (b) donde $|-3| = 3$).',
      },
      {
        title: 'Escribir δ en función de x',
        mistakeType: 'Dependencia inválida',
        explanation:
          'El radio $\\delta$ solo puede depender de $\\varepsilon$ (y de parámetros fijos $a, m$), nunca de la variable $x$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Observá que los incisos (c) y (d) son los que la guía cita luego en el Problema 7a para validar $\\lim_{x\\to a} k = k$ y $\\lim_{x\\to a} x = a$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-03',
        author: 'Mateo R.',
        university: 'UTN FRBA',
        timeAgo: 'hace 4 días',
        question: 'En 3c) $\\lim_{x\\to a} k = k$, ¿puedo elegir $\\delta = \\varepsilon$?',
        votes: 7,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: cualquier $\\delta > 0$ sirve (por ejemplo $\\delta = 1$ o $\\delta = \\varepsilon$), porque $|k - k| = 0 < \\varepsilon$ se cumple independientemente de $x$.',
            votes: 11,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Demostrados los 6 límites con: a) δ = ε/2; b) δ = ε/3; c) todo δ > 0; d) δ = ε/|m|; e) δ = √ε; f) δ = √(ε/5).',
      katex:
        '\\text{a) } \\delta=\\frac{\\varepsilon}{2} \\;;\\; \\text{b) } \\delta=\\frac{\\varepsilon}{3} \\;;\\; \\text{c) } \\forall\\delta>0 \\;;\\; \\text{d) } \\delta=\\frac{\\varepsilon}{|m|} \\;;\\; \\text{e) } \\delta=\\sqrt{\\varepsilon} \\;;\\; \\text{f) } \\delta=\\sqrt{\\frac{\\varepsilon}{5}}',
    },
  },

  // =========================================================================
  // PROBLEMA 4: CONTRATEST DEL CUANTIFICADOR "PARA TODO ε" EN FUNCIÓN CON SALTO
  // =========================================================================
  {
    id: 'am1-tp2-04',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Importancia del Cuantificador ∀ε > 0 en una Función con Salto',
    shortTitle: 'Fallo de ε pequeño en función con salto',
    shortSummary:
      'Analizar por qué f(x)={2x si x≥1; 1,99 si x<1} admite δ para ε=0,5 y ε=0,1 pero falla para ε=0,0001, refutando que lím_{x→1} f(x) = 2.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Definición ε-δ', 'Cuantificador Universal', 'Salto Finito', 'Límites Laterales'],
    statement: `Si $f(x) = \\begin{cases} 2x & x \\ge 1 \\\\ 1{,}99 & x < 1 \\end{cases}$:
a) Representar $f$ en $[0; 2]$.
b) Hallar $\\delta$, si es posible, tal que $0 < |x - 1| < \\delta \\implies |f(x) - 2| < \\varepsilon$ con:
   b1) $\\varepsilon = 0{,}5$
   b2) $\\varepsilon = 0{,}1$
   b3) $\\varepsilon = 0{,}0001$
c) Tomando como base los resultados obtenidos analíticamente en b), ¿es posible afirmar que $\\lim_{x \\to 1} f(x) = 2$?`,
    initialData: [
      {
        label: 'Rama derecha (x ≥ 1)',
        symbol: 'f_+(x)',
        value: '2x',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Para $x > 1$ tiende a $2$, por lo que se acerca a $2$ tanto como se quiera.',
        mentionInStatement: '2x \\quad x \\ge 1',
      },
      {
        label: 'Rama izquierda (x < 1)',
        symbol: 'f_-(x)',
        value: '1{,}99',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Está fija a distancia $0{,}01$ por debajo de $2$: cualquier $\\varepsilon \\le 0{,}01$ deja toda la rama izquierda fuera de la banda $(2 - \\varepsilon; 2 + \\varepsilon)$.',
        mentionInStatement: '1{,}99 \\quad x < 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Trampa del Salto 0,01 en x = 1: Bandas ε = 0,1 vs. ε = 0,0001',
      subtitle: 'La rama izquierda y = 1,99 queda dentro de la banda ε = 0,1 pero fuera de cualquier banda con ε ≤ 0,01.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [0, 2],
      yRange: [1.5, 4.1],
      probeInitial: 0.9,
      limitConfig: {
        x0: 1,
        limitValue: null,
        leftLimit: 1.99,
        rightLimit: 2,
        epsilon: 0.1,
        deltaInitial: 0.05,
        deltaMin: 0.005,
        deltaMax: 0.4,
        showEpsilonDelta: true,
        expr: 'x >= 1 ? 2 * x : 1.99',
      },
      points: [
        { x: 1, y: 2, label: 'f(1) = 2 (cerrado)', style: 'closed', color: '#38bdf8' },
        { x: 1, y: 1.99, label: 'L⁻ = 1,99 (abierto)', style: 'open', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Un límite existe si y solo si la condición $\\varepsilon$-$\\delta$ se satisface para TODOS los $\\varepsilon > 0$ arbitrariamente pequeños. Que funcione para valores grandes de $\\varepsilon$ (como $0{,}5$ y $0{,}1$) no alcanza si falla cuando $\\varepsilon$ baja del tamaño del salto ($0{,}01$).',
      referenceSystem:
        'Intervalo $[0; 2]$ dividido en $x < 1$ (donde $|f(x) - 2| = 0{,}01$) y $x > 1$ (donde $|f(x) - 2| = 2(x - 1)$).',
      roadmap:
        'Describir la gráfica en $[0; 2]$ → resolver $0 < |x-1| < \\delta \\implies |f(x)-2| < \\varepsilon$ analizando ambos lados de $x = 1$ para $\\varepsilon = 0{,}5$; $0{,}1$; $0{,}0001$ → concluir negativamente en (c) apelando a $\\forall \\varepsilon > 0$.',
    },
    glossary: [
      {
        symbol: '|1{,}99 - 2| = 0{,}01',
        name: 'Salto entre ramas en x = 1',
        description: 'Distancia constante de la rama izquierda respecto de $L = 2$; impide hallar $\\delta$ cuando $\\varepsilon \\le 0{,}01$.',
        value: '0{,}01',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Representación Gráfica de $f$ en $[0; 2]$',
        questionPrompt: 'Representar f en [0; 2].',
        steps: [
          {
            stepNumber: 1,
            title: 'Trazado de Ambos Tramos en $[0; 2]$',
            explanation:
              'La gráfica consta de dos segmentos rectos:',
            formulaKatex:
              '\\begin{cases} x \\in [0; 1): \\text{segmento horizontal } y = 1{,}99 \\text{ desde } (0; 1{,}99) \\text{ cerrado hasta } (1; 1{,}99) \\text{ abierto} \\\\ x \\in [1; 2]: \\text{segmento recto } y = 2x \\text{ desde } (1; 2) \\text{ cerrado hasta } (2; 4) \\text{ cerrado} \\end{cases}',
            resultKatex: '\\text{Salto vertical de } 0{,}01 \\text{ en } x = 1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Búsqueda de $\\delta$ para $\\varepsilon = 0{,}5$, $0{,}1$ y $0{,}0001$',
        questionPrompt: 'Hallar δ, si es posible, para ε = 0,5; ε = 0,1 y ε = 0,0001.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis para $\\varepsilon = 0{,}5$ (sub-inciso a)',
            explanation:
              'Separamos los dos lados de $E\'(1; \\delta)$:',
            formulaKatex:
              '\\begin{cases} x \\in (1 - \\delta; 1): |1{,}99 - 2| = 0{,}01 < 0{,}5 \\; (\\text{se cumple siempre}) \\\\ x \\in (1; 1 + \\delta): |2x - 2| = 2(x - 1) < 0{,}5 \\iff x - 1 < 0{,}25 \\end{cases}',
            resultKatex: '\\text{Es posible: sirve todo } 0 < \\delta \\le 0{,}25 \\; (\\text{p. ej. } \\delta = 0{,}25)',
          },
          {
            stepNumber: 2,
            title: 'Análisis para $\\varepsilon = 0{,}1$ (sub-inciso b)',
            explanation:
              'Repetimos el análisis por ambos lados:',
            formulaKatex:
              '\\begin{cases} x \\in (1 - \\delta; 1): |1{,}99 - 2| = 0{,}01 < 0{,}1 \\; (\\text{se cumple siempre}) \\\\ x \\in (1; 1 + \\delta): 2(x - 1) < 0{,}1 \\iff x - 1 < 0{,}05 \\end{cases}',
            resultKatex: '\\text{Es posible: sirve todo } 0 < \\delta \\le 0{,}05 \\; (\\text{p. ej. } \\delta = 0{,}05)',
          },
          {
            stepNumber: 3,
            title: 'Análisis para $\\varepsilon = 0{,}0001$ (sub-inciso c)',
            explanation:
              'Para todo $\\delta > 0$, existen puntos $x \\in (1 - \\delta; 1) \\cap [0; 2]$ a la izquierda de $1$ donde $f(x) = 1{,}99$:',
            formulaKatex: '|f(x) - 2| = |1{,}99 - 2| = 0{,}01 > 0{,}0001 = \\varepsilon',
            resultKatex: '\\text{NO existe ningún } \\delta > 0 \\text{ para } \\varepsilon = 0{,}0001',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Conclusión sobre $\\lim_{x \\to 1} f(x) = 2$',
        questionPrompt: '¿Es posible afirmar que lím_{x→1} f(x) = 2?',
        steps: [
          {
            stepNumber: 1,
            title: 'Refutación por Fallo del Cuantificador Universal $\\forall \\varepsilon > 0$',
            explanation:
              'NO es posible afirmar que $\\lim_{x \\to 1} f(x) = 2$. La definición exige que para **todo** $\\varepsilon > 0$ exista $\\delta > 0$ que cumpla la implicación. Basta que falle para un solo $\\varepsilon > 0$ (aquí falla para $\\varepsilon = 0{,}0001$ y en general para todo $\\varepsilon \\le 0{,}01$) para negar el límite:',
            formulaKatex: '\\lim_{x \\to 1^-} f(x) = 1{,}99 \\ne 2 = \\lim_{x \\to 1^+} f(x)',
            resultKatex: '\\text{No } \\exists \\lim_{x \\to 1} f(x) \\implies \\lim_{x \\to 1} f(x) \\ne 2',
            keyTakeaway:
              'Comprobar un límite con pocos valores numéricos grandes de $\\varepsilon$ nunca prueba su existencia; un único $\\varepsilon > 0$ sin $\\delta$ válido lo refuta.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Negación de la Definición de Límite',
      formula: '\\lim_{x\\to a} f(x) \\ne L \\iff \\exists \\varepsilon_0 > 0 \\;:/\\; \\forall \\delta > 0,\\; \\exists x \\in E\'(a;\\delta) \\text{ con } |f(x)-L| \\ge \\varepsilon_0',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar chequear el semientorno izquierdo (1 - δ; 1) en b3',
        mistakeType: 'Análisis unilateral',
        explanation:
          'Si solo miraras $x > 1$, despejarías $\\delta = 0{,}00005$ y creerías erróneamente que el límite vale $2$. El entorno reducido $E\'(1; \\delta)$ incluye ambos lados.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este ejercicio ilustra por qué el cuantificador "para todo $\\varepsilon > 0$" es insustituible: un salto diminuto de $0{,}01$ puede pasar desapercibido con $\\varepsilon = 0{,}1$, pero queda expuesto al tomar $\\varepsilon < 0{,}01$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-04',
        author: 'Ezequiel M.',
        university: 'UTN FRBA',
        timeAgo: 'hace 5 días',
        question: '¿A partir de qué valor exacto de $\\varepsilon$ deja de existir $\\delta$ en este ejercicio?',
        votes: 12,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Para todo $\\varepsilon \\le 0{,}01$: como la desigualdad de la definición es estricta ($|f(x) - 2| < \\varepsilon$), incluso en $\\varepsilon = 0{,}01$ falla porque $0{,}01 < 0{,}01$ es falso.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b1) δ ≤ 0,25; b2) δ ≤ 0,05; b3) No existe δ > 0. c) No, porque falla para ε = 0,0001 (y para todo ε ≤ 0,01).',
      katex:
        '\\text{b1) } 0 < \\delta \\le 0{,}25 \\;;\\; \\text{b2) } 0 < \\delta \\le 0{,}05 \\;;\\; \\text{b3) } \\nexists\\,\\delta > 0 \\quad ; \\quad \\text{c) No existe } \\lim_{x\\to 1} f(x)',
    },
  },

  // =========================================================================
  // PROBLEMA 5: FUNCIÓN DE DIRICHLET MODIFICADA (NO EXISTE LÍMITE EN 0)
  // =========================================================================
  {
    id: 'am1-tp2-05',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: No Existencia de Límite por Densidad de Racionales e Irracionales',
    shortTitle: 'Dirichlet: inexistencia de límite',
    shortSummary:
      'Demostrar por definición ε-δ que la función que vale 1 en ℚ y -1 en I no tiende a 1, ni a -1, ni a ningún número real L cuando x → 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 2)',
    difficulty: 'Avanzado',
    tags: ['Definición ε-δ', 'No Existencia', 'Densidad de Q e I', 'Dirichlet'],
    statement: `Sea $f(x) = \\begin{cases} 1 & \\text{si } x \\in \\Q \\text{ (racionales)} \\\\ -1 & \\text{si } x \\in I \\text{ (irracionales)} \\end{cases}$:
a) Demostrar utilizando la definición de límite que $\\lim_{x \\to 0} f(x) \\ne 1$.
b) Demostrar utilizando la definición de límite que $\\lim_{x \\to 0} f(x) \\ne -1$. ¿Existe $L \\in \\R$ tal que $\\lim_{x \\to 0} f(x) = L$?`,
    initialData: [
      {
        label: 'Valor en racionales',
        symbol: 'f|_{\\Q}',
        value: '1',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Como $\\Q$ es denso en $\\R$, todo entorno reducido $E\'(0; \\delta)$ contiene números racionales donde $f(x) = 1$.',
        mentionInStatement: '1 \\text{ si } x \\in \\Q',
      },
      {
        label: 'Valor en irracionales',
        symbol: 'f|_I',
        value: '-1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Como $I = \\R - \\Q$ es denso en $\\R$, todo entorno reducido $E\'(0; \\delta)$ contiene irracionales donde $f(x) = -1$.',
        mentionInStatement: '-1 \\text{ si } x \\in I',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Doble Recta Densa y = 1 (ℚ) e y = -1 (I) en E\'(0; δ)',
      subtitle: 'Para cualquier δ > 0 hay puntos en ambas rectas horizontales; ninguna banda de radio ε ≤ 1 puede encerrar ambas.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-2, 2],
      yRange: [-2.2, 2.2],
      probeInitial: 0,
      limitConfig: {
        x0: 0,
        limitValue: null,
        epsilon: 0.8,
        deltaInitial: 0.6,
        deltaMin: 0.1,
        deltaMax: 1.5,
        showEpsilonDelta: true,
        expr: '1',
      },
      curves: [
        { id: 'rat', label: 'Puntos en ℚ: y = 1 (denso)', expr: '1', color: '#38bdf8', dashed: true },
        { id: 'irr', label: 'Puntos en I: y = -1 (denso)', expr: '-1', color: '#f43f5e', dashed: true },
      ],
      points: [
        { x: 0, y: 1, label: 'f(0) = 1 (0 ∈ ℚ)', style: 'closed', color: '#38bdf8' },
      ],
    },
    strategy: {
      phenomenon:
        'Oscilación total entre $+1$ y $-1$ en todo entorno reducido de $x = 0$ debido a la densidad tanto de $\\Q$ como de $I = \\R - \\Q$ en la recta real.',
      referenceSystem:
        'Negación de la definición $\\varepsilon$-$\\delta$: basta exhibir un $\\varepsilon_0 > 0$ (por ejemplo $\\varepsilon_0 = 1$) para el cual ningún $\\delta > 0$ encierre los valores de $f$ en $E(L; \\varepsilon_0)$.',
      roadmap:
        'Para $\\ne 1$ exhibir irracionales en $E\'(0; \\delta)$ con $\\varepsilon = 1$ → para $\\ne -1$ exhibir racionales en $E\'(0; \\delta)$ con $\\varepsilon = 1$ → para cualquier $L \\in \\R$ usar la desigualdad triangular $|1 - (-1)| \\le |1 - L| + |L - (-1)|$.',
    },
    glossary: [
      {
        symbol: '\\Q \\text{ e } I \\text{ densos}',
        name: 'Propiedad de densidad en ℝ',
        description: 'Todo intervalo abierto $(a; b)$ con $a < b$ contiene infinitos números racionales e infinitos irracionales.',
        value: '\\forall \\delta > 0,\\; E\'(0;\\delta)\\cap\\Q \\ne \\emptyset \\; \\land \\; E\'(0;\\delta)\\cap I \\ne \\emptyset',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Demostración de que $\\lim_{x \\to 0} f(x) \\ne 1$',
        questionPrompt: 'Demostrar utilizando la definición de límite que lím_{x→0} f(x) ≠ 1.',
        steps: [
          {
            stepNumber: 1,
            title: 'Negación $\\varepsilon$-$\\delta$ usando Puntos Irracionales',
            explanation:
              'Para negar que el límite sea $1$, elegimos $\\varepsilon_0 = 1$ (también sirve cualquier $0 < \\varepsilon_0 \\le 2$). Sea $\\delta > 0$ arbitrario. Por densidad de los irracionales en $\\R$, existe al menos un $x_0 \\in I \\cap E\'(0; \\delta)$ (por ejemplo $x_0 = \\frac{\\sqrt{2}}{n}$ con $n \\in \\N$ suficientemente grande):',
            formulaKatex: '0 < |x_0 - 0| < \\delta \\quad \\land \\quad x_0 \\in I \\implies f(x_0) = -1',
            substitutionKatex: '|f(x_0) - 1| = |-1 - 1| = 2 \\ge 1 = \\varepsilon_0',
            resultKatex: '\\exists \\varepsilon_0 = 1 : \\forall \\delta > 0,\\; \\exists x_0 \\in E\'(0;\\delta) \\text{ con } |f(x_0) - 1| \\ge \\varepsilon_0 \\implies \\lim_{x \\to 0} f(x) \\ne 1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Demostración de $\\lim_{x \\to 0} f(x) \\ne -1$ e Inexistencia de Todo $L \\in \\R$',
        questionPrompt: 'Demostrar que lím_{x→0} f(x) ≠ -1 y determinar si existe algún L ∈ ℝ tal que lím_{x→0} f(x) = L.',
        steps: [
          {
            stepNumber: 1,
            title: 'Negación $\\varepsilon$-$\\delta$ para $L = -1$',
            explanation:
              'Elegimos nuevamente $\\varepsilon_0 = 1$. Para cualquier $\\delta > 0$, por densidad de $\\Q$ existe $x_1 \\in \\Q \\cap E\'(0; \\delta)$ (p. ej. $x_1 = \\frac{1}{n}$ con $\\frac{1}{n} < \\delta$):',
            formulaKatex: '0 < |x_1| < \\delta \\quad \\land \\quad x_1 \\in \\Q \\implies f(x_1) = 1',
            substitutionKatex: '|f(x_1) - (-1)| = |1 + 1| = 2 \\ge 1 = \\varepsilon_0',
            resultKatex: '\\lim_{x \\to 0} f(x) \\ne -1',
          },
          {
            stepNumber: 2,
            title: 'Inexistencia de Cualquier Límite Real $L \\in \\R$',
            explanation:
              'Supongamos por el absurdo que existiera $L \\in \\R$ tal que $\\lim_{x \\to 0} f(x) = L$. Tomando $\\varepsilon = 1$, existiría $\\delta > 0$ tal que $|f(x) - L| < 1$ para todo $x \\in E\'(0; \\delta)$. Eligiendo $x_1 \\in \\Q \\cap E\'(0; \\delta)$ y $x_0 \\in I \\cap E\'(0; \\delta)$:',
            formulaKatex: '2 = |1 - (-1)| = |f(x_1) - f(x_0)| = |(f(x_1) - L) + (L - f(x_0))|',
            substitutionKatex: '2 \\le |f(x_1) - L| + |f(x_0) - L| < 1 + 1 = 2',
            resultKatex: '2 < 2 \\; (\\text{absurdo}) \\implies \\text{No } \\exists L \\in \\R \\text{ tal que } \\lim_{x \\to 0} f(x) = L',
            keyTakeaway:
              'La distancia entre las dos ramas densas es $2$; ninguna banda de radio $\\varepsilon = 1$ (diámetro $2$) centrada en $L$ puede contener simultáneamente a $1$ y a $-1$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Densidad de ℚ e I y Negación de Límite',
      formula: '\\forall \\delta > 0,\\; \\exists x_1 \\in \\Q \\cap E\'(a;\\delta),\\; \\exists x_0 \\in I \\cap E\'(a;\\delta)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Intentar usar límites laterales para justificar la inexistencia aquí',
        mistakeType: 'Argumento insuficiente',
        explanation:
          'Ni siquiera existen los límites laterales en $x = 0$, porque tanto a la derecha como a la izquierda de $0$ los racionales e irracionales siguen mezclados densamente. Se debe usar la definición $\\varepsilon$-$\\delta$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Para elegir un $\\varepsilon_0$ seguro que sirva para cualquier candidato $L \\in \\R$, basta tomar la mitad de la distancia entre los dos valores densos: como $|1 - (-1)| = 2$, $\\varepsilon_0 = 1$ funciona siempre.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-05',
        author: 'Franco H.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Cómo sé que realmente existe un irracional dentro de $(0; \\delta)$ por más chico que sea $\\delta$?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Por propiedad arquimediana, siempre existe $n \\in \\N$ tal que $n > \\frac{\\sqrt{2}}{\\delta}$, luego $x_0 = \\frac{\\sqrt{2}}{n}$ es irracional y cumple $0 < x_0 < \\delta$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) lím_{x→0} f(x) ≠ 1 (falla con ε=1 en irracionales); b) lím_{x→0} f(x) ≠ -1 (falla con ε=1 en racionales) y no existe ningún L ∈ ℝ tal que lím_{x→0} f(x) = L.',
      katex:
        '\\lim_{x\\to 0} f(x) \\ne 1 \\; \\land \\; \\lim_{x\\to 0} f(x) \\ne -1 \\; \\land \\; \\nexists\\, L \\in \\R : \\lim_{x\\to 0} f(x) = L',
    },
  },

  // =========================================================================
  // PROBLEMA 6: DIRICHLET CONVERGENTE EN x = 0 (CONO |x|)
  // =========================================================================
  {
    id: 'am1-tp2-06',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Función sobre ℚ e I cuyo Límite Sí Existe en x = 0',
    shortTitle: 'Límite en x=0 de f(x)={x en ℚ; 0 en I}',
    shortSummary:
      'Determinar si existe lím_{x→0} f(x) para f(x)=x en ℚ y 0 en I, y demostrar formalmente por definición ε-δ que su límite es 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Definición ε-δ', 'Densidad de Q e I', 'Existencia de Límite', 'Acotación'],
    statement: `Sea $f(x) = \\begin{cases} x & \\text{si } x \\in \\Q \\text{ (racionales)} \\\\ 0 & \\text{si } x \\in I \\text{ (irracionales)} \\end{cases}$. ¿Existe $L \\in \\R$ tal que $\\lim_{x \\to 0} f(x) = L$? En caso afirmativo demostrar por definición.`,
    initialData: [
      {
        label: 'Rama en racionales',
        symbol: 'f|_{\\Q}(x)',
        value: 'x',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Cuando $x \\to 0$ sobre los racionales, $x \\to 0$.',
        mentionInStatement: 'x \\text{ si } x \\in \\Q',
      },
      {
        label: 'Rama en irracionales',
        symbol: 'f|_I(x)',
        value: '0',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Cuando $x \\to 0$ sobre los irracionales, la función vale constantemente $0$, coincidiendo en $x = 0$ con la otra rama.',
        mentionInStatement: '0 \\text{ si } x \\in I',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Convergencia en (0; 0) de las Ramas y = x (ℚ) e y = 0 (I)',
      subtitle: 'A diferencia del Problema 5, aquí ambas ramas densas se juntan en el origen (0; 0): elegir δ = ε encierra ambas.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-1.5, 1.5],
      yRange: [-1.5, 1.5],
      probeInitial: 0,
      limitConfig: {
        x0: 0,
        limitValue: 0,
        epsilon: 0.6,
        deltaInitial: 0.6,
        deltaMin: 0.1,
        deltaMax: 1.2,
        showEpsilonDelta: true,
        expr: 'x',
      },
      curves: [
        { id: 'rat', label: 'Rama en ℚ: y = x', expr: 'x', color: '#38bdf8', dashed: true },
        { id: 'irr', label: 'Rama en I: y = 0', expr: '0', color: '#34d399', dashed: true },
      ],
      points: [
        { x: 0, y: 0, label: 'Límite en (0; 0)', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Aunque $f$ salta entre $x$ y $0$ en todo punto $a \\ne 0$, en $x = 0$ ambas ramas ($y = x$ e $y = 0$) se tocan en $0$, permitiendo acotar $|f(x) - 0| \\le |x|$ para todo $x \\in \\R$.',
      referenceSystem:
        'Entorno reducido $E\'(0; \\delta)$ donde se analiza simultáneamente $x \\in \\Q$ y $x \\in I$.',
      roadmap:
        'Proponer $L = 0$ → acotar $|f(x) - 0| \\le |x|$ en ambos casos → demostrar por definición eligiendo $\\delta = \\varepsilon$.',
    },
    glossary: [
      {
        symbol: '|f(x) - 0| \\le |x|',
        name: 'Cota uniforme de las dos ramas',
        description: 'Vale $|x|$ si $x \\in \\Q$ y $0 \\le |x|$ si $x \\in I$.',
        value: '\\delta = \\varepsilon',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Identificación del Candidato $L = 0$',
        explanation:
          'Si existe el límite $L$, al acercarnos por irracionales $f(x) = 0$ fuerza que $L = 0$; y al acercarnos por racionales $f(x) = x$ también se aproxima a $0$. Por lo tanto, el único candidato posible es $L = 0$. Además, para todo $x \\in \\R$:',
        formulaKatex:
          '|f(x) - 0| = \\begin{cases} |x| & \\text{si } x \\in \\Q \\\\ 0 & \\text{si } x \\in I \\end{cases} \\implies |f(x) - 0| \\le |x|',
        resultKatex: '\\text{Candidato: } L = 0',
      },
      {
        stepNumber: 2,
        title: 'Demostración Formal $\\varepsilon$-$\\delta$',
        explanation:
          'Sea $\\varepsilon > 0$ arbitrario. Elegimos $\\delta = \\varepsilon > 0$. Consideremos cualquier $x \\in \\R$ tal que $0 < |x - 0| < \\delta$, es decir $0 < |x| < \\varepsilon$. Analizamos ambos casos posibles para $x$:',
        formulaKatex:
          '\\begin{cases} \\text{Si } x \\in \\Q: & |f(x) - 0| = |x - 0| = |x| < \\delta = \\varepsilon \\\\ \\text{Si } x \\in I: & |f(x) - 0| = |0 - 0| = 0 < \\varepsilon \\end{cases}',
        resultKatex:
          '\\forall \\varepsilon > 0,\\; \\exists \\delta = \\varepsilon > 0 : (0 < |x| < \\delta \\implies |f(x) - 0| < \\varepsilon) \\implies \\lim_{x \\to 0} f(x) = 0 \\; \\blacksquare',
        keyTakeaway:
          'Una función definida por ramas sobre $\\Q$ e $I$ tiene límite en $a$ únicamente cuando ambas ramas tienden al mismo valor en $a$ (aquí $x = 0$).',
      },
    ],
    referenceFormula: {
      title: 'Definición ε-δ en x₀ = 0 con Desigualdad por Ramas',
      formula: '0 < |x| < \\delta \\implies |f(x) - 0| \\le |x| < \\delta = \\varepsilon',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Creer que toda función partida en ℚ e I carece de límite en cualquier punto',
        mistakeType: 'Falsa generalización del Ej. 5',
        explanation:
          'En todo $a \\ne 0$ efectivamente no existe el límite (porque $a \\ne 0$), pero en $a = 0$ ambas ramas valen $0$ y sí existe el límite.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En la demostración tenés que verificar explícitamente la desigualdad $|f(x) - 0| < \\varepsilon$ para los dos subconjuntos del dominio ($x \\in \\Q$ y $x \\in I$), sin asumir que $f(x) = x$ en todo el entorno.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-06',
        author: 'Lautaro D.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿Qué pasaría si me pidieran $\\lim_{x \\to 3} f(x)$ para esta misma función?',
        votes: 13,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No existiría, porque cerca de $3$ la rama racional tiende a $3$ y la irracional vale $0$: sería exactamente el mismo fenómeno de oscilación entre $3$ y $0$ que en el Problema 5.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'Sí, existe L = 0: lím_{x→0} f(x) = 0, demostrado eligiendo δ = ε para todo ε > 0.',
      katex: '\\exists\\, L = 0 : \\lim_{x \\to 0} f(x) = 0 \\quad (\\delta = \\varepsilon)',
    },
  },

  // =========================================================================
  // PROBLEMA 7: LÍMITES DE FUNCIONES ELEMENTALES Y PROPIEDADES ALGEBRAICAS
  // =========================================================================
  {
    id: 'am1-tp2-07',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Límites Elementales, Composición de Límites y Álgebra de Límites',
    shortTitle: 'Límites elementales y propiedades',
    shortSummary:
      'Visualizar los 12 límites elementales, ejemplificar las 10 propiedades de composición de límites y enunciar coloquialmente con ejemplos las 6 leyes algebraicas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Límites Elementales', 'Propiedades de Límites', 'Álgebra de Límites', 'Funciones Elementales'],
    statement: `a) Visualizar gráficamente los límites de las siguientes $12$ funciones elementales (constante, identidad, potencia, raíz $n$-ésima, logaritmo, exponencial, $\\sen$, $\\cos$, $\\arcsen$, $\\arccos$, $\\arctg$, módulo).
b) Sabiendo que $\\lim_{x \\to a} f(x) = l$, ejemplificar cada una de las $10$ propiedades de límites:
   1) $\\lim [f(x)]^n = l^n$ ($n \\in \\N$); 2) $\\lim \\sqrt[n]{f(x)} = \\sqrt[n]{l}$ ($l > 0$ si $n$ par); 3) $\\lim \\log_b f(x) = \\log_b l$; 4) $\\lim b^{f(x)} = b^l$; 5) $\\lim \\sen f(x) = \\sen l$; 6) $\\lim \\cos f(x) = \\cos l$; 7) $\\lim \\arcsen f(x) = \\arcsen l$; 8) $\\lim \\arccos f(x) = \\arccos l$; 9) $\\lim \\arctg f(x) = \\arctg l$; 10) $\\lim |f(x)| = |l|$.
c) Enunciar en lenguaje coloquial las $6$ propiedades algebraicas de los límites cuando $\\lim_{x \\to a} f(x) = L_1$ y $\\lim_{x \\to a} g(x) = L_2$ ($L_1, L_2 \\in \\R$) y ejemplificar cada una (suma, resta, constante por función, producto, cociente con $L_2 \\ne 0$, y potencia funcional $[f(x)]^{g(x)}$).`,
    initialData: [
      {
        label: 'Tabla 7a (12 límites básicos)',
        symbol: 'E_{\\text{elem}}',
        value: '12 \\text{ funciones}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Constituyen la base elemental para evaluar límites directos sin recurrir a la definición $\\varepsilon$-$\\delta$ en cada paso.',
        mentionInStatement: '12 funciones elementales',
      },
      {
        label: 'Reglas 7b (10 propiedades)',
        symbol: 'P_{\\text{comp}}',
        value: '10 \\text{ reglas}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Permiten introducir el límite dentro de potencias, raíces, logaritmos, exponenciales, trigonométricas, inversas y módulo respetando sus dominios.',
        mentionInStatement: '10 propiedades de límites',
      },
      {
        label: 'Álgebra 7c (6 operaciones)',
        symbol: 'P_{\\text{alg}}',
        value: '6 \\text{ operaciones}',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Establecen suma, resta, múltiplo escalar, producto, cociente ($L_2 \\ne 0$) y potencial-exponencial ($L_1^{L_2}$ definido).',
        mentionInStatement: '6 propiedades algebraicas',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Visualización de Funciones Elementales y sus Límites en x = a',
      subtitle: 'Explorá con la sonda el comportamiento en torno a x = a de funciones elementales: x², √x, ln(x), sen(x) y arctg(x).',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3, 5],
      yRange: [-3, 5],
      probeInitial: 1,
      curves: [
        { id: 'sq', label: 'x² (polinómica)', expr: 'x * x', color: '#38bdf8' },
        { id: 'rt', label: '√x (x > 0)', expr: 'sqrt(x)', color: '#34d399' },
        { id: 'lnx', label: 'ln(x) (x > 0)', expr: 'ln(x)', color: '#fbbf24' },
        { id: 'sn', label: 'sen(x)', expr: 'sin(x)', color: '#c084fc' },
        { id: 'at', label: 'arctg(x)', expr: 'atan(x)', color: '#f472b6' },
      ],
      points: [
        { x: 1, y: 1, label: 'x² y √x en (1; 1)', style: 'closed', color: '#38bdf8' },
        { x: 1, y: 0, label: 'ln(1) = 0', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Sistematización de las propiedades operativas de los límites finitos: evaluación en funciones elementales, intercambio de límite con funciones elementales externas y álgebra de límites.',
      referenceSystem:
        'Hipótesis de límites finitos $l, L_1, L_2 \\in \\R$ respetando las condiciones de existencia de raíces pares ($l > 0$), logaritmos ($l > 0, b > 0, b \\ne 1$), $\\arcsen/\\arccos$ ($l \\in (-1; 1)$), cocientes ($L_2 \\ne 0$) y $L_1^{L_2}$.',
      roadmap:
        'Listar las 12 fórmulas elementales con sus restricciones de dominio (7a) → dar 10 ejemplos numéricos explícitos (7b) → redactar en lenguaje coloquial las 6 leyes algebraicas con su ejemplo (7c).',
    },
    glossary: [
      {
        symbol: 'L_2 \\ne 0',
        name: 'Hipótesis del límite del cociente',
        description: 'Requisito indispensable para que $\\lim \\frac{f}{g} = \\frac{L_1}{L_2}$.',
        value: 'L_2 \\ne 0',
        colorKey: 'force',
        status: 'Propiedad en vértice',
      },
      {
        symbol: 'l \\in (-1; 1)',
        name: 'Condición para arcsen y arccos',
        description: 'En la tabla 7a/7b garantiza un entorno bilateral completo alrededor de $l$ dentro del dominio $[-1; 1]$.',
        value: '(-1; 1)',
        colorKey: 'optics',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Tabla de Límites de las 12 Funciones Elementales',
        questionPrompt: 'Visualizar gráficamente los límites de las 12 funciones elementales.',
        steps: [
          {
            stepNumber: 1,
            title: 'Las 12 Funciones Elementales y sus Condiciones de Dominio',
            explanation:
              'En toda función elemental, si $a$ pertenece a un intervalo abierto incluido en su dominio, el límite cuando $x \\to a$ coincide con el valor de la función en $a$:',
            formulaKatex:
              '\\begin{array}{l|l} \\lim_{x\\to a} k = k \\; (k\\in\\R) & \\lim_{x\\to a} x = a \\\\ \\lim_{x\\to a} x^n = a^n \\; (n\\in\\N) & \\lim_{x\\to a} \\sqrt[n]{x} = \\sqrt[n]{a} \\; (a>0 \\text{ si } n \\text{ par}) \\\\ \\lim_{x\\to a} \\log_b x = \\log_b a \\; (a,b\\in\\R^+, b\\ne 1) & \\lim_{x\\to a} b^x = b^a \\; (b\\in\\R^+) \\\\ \\lim_{x\\to a} \\sen x = \\sen a & \\lim_{x\\to a} \\cos x = \\cos a \\\\ \\lim_{x\\to a} \\arcsen x = \\arcsen a \\; (a\\in(-1;1)) & \\lim_{x\\to a} \\arccos x = \\arccos a \\; (a\\in(-1;1)) \\\\ \\lim_{x\\to a} \\arctg x = \\arctg a \\; (a\\in\\R) & \\lim_{x\\to a} |x| = |a| \\; (a\\in\\R) \\end{array}',
            resultKatex: '\\text{12 límites elementales verificados gráficamente}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Ejemplificación de las 10 Propiedades con $\\lim_{x \\to a} f(x) = l$',
        questionPrompt: 'Ejemplificar cada una de las 10 propiedades de límites cuando lím_{x→a} f(x) = l.',
        steps: [
          {
            stepNumber: 1,
            title: 'Ejemplos 1 al 5 (Potencia, Raíz, Logaritmo, Exponencial, Seno)',
            explanation:
              'Construimos un ejemplo concreto válido para cada propiedad 1–5:',
            formulaKatex:
              '\\begin{aligned} &\\text{1) } \\lim_{x\\to 1}(2x+1)^3 = (\\lim_{x\\to 1}(2x+1))^3 = 3^3 = 27 \\\\ &\\text{2) } \\lim_{x\\to 2}\\sqrt{x+2} = \\sqrt{\\lim_{x\\to 2}(x+2)} = \\sqrt{4} = 2 \\; (l=4>0) \\\\ &\\text{3) } \\lim_{x\\to 5}\\log_2(x+3) = \\log_2(\\lim_{x\\to 5}(x+3)) = \\log_2(8) = 3 \\\\ &\\text{4) } \\lim_{x\\to 1} 3^{x+1} = 3^{\\lim_{x\\to 1}(x+1)} = 3^2 = 9 \\\\ &\\text{5) } \\lim_{x\\to \\pi/2}\\sen(x-\\tfrac{\\pi}{3}) = \\sen(\\tfrac{\\pi}{2}-\\tfrac{\\pi}{3}) = \\sen(\\tfrac{\\pi}{6}) = \\tfrac{1}{2} \\end{aligned}',
            resultKatex: '\\text{Propiedades 1 a 5 ejemplificadas}',
          },
          {
            stepNumber: 2,
            title: 'Ejemplos 6 al 10 (Coseno, Inversas Trigonométricas y Módulo)',
            explanation:
              'Construimos ejemplos concretos respetando $l \\in (-1; 1)$ en $\\arcsen$ y $\\arccos$:',
            formulaKatex:
              '\\begin{aligned} &\\text{6) } \\lim_{x\\to 0}\\cos(2x+\\pi) = \\cos(\\pi) = -1 \\\\ &\\text{7) } \\lim_{x\\to 1}\\arcsen(\\tfrac{x}{2}) = \\arcsen(\\tfrac{1}{2}) = \\tfrac{\\pi}{6} \\; (l=\\tfrac{1}{2}\\in(-1;1)) \\\\ &\\text{8) } \\lim_{x\\to 0}\\arccos(x+\\tfrac{1}{2}) = \\arccos(\\tfrac{1}{2}) = \\tfrac{\\pi}{3} \\; (l=\\tfrac{1}{2}\\in(-1;1)) \\\\ &\\text{9) } \\lim_{x\\to 2}\\arctg(x-1) = \\arctg(1) = \\tfrac{\\pi}{4} \\\\ &\\text{10) } \\lim_{x\\to 1}|x-4| = |\\lim_{x\\to 1}(x-4)| = |-3| = 3 \\end{aligned}',
            resultKatex: '\\text{Propiedades 6 a 10 ejemplificadas}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Enunciado Coloquial y Ejemplos de las 6 Propiedades Algebraicas',
        questionPrompt: 'Enunciar en lenguaje coloquial las 6 propiedades algebraicas de límites y ejemplificar cada una.',
        steps: [
          {
            stepNumber: 1,
            title: 'Propiedades 1, 2 y 3 (Suma, Diferencia y Producto por Escalar)',
            explanation:
              'Si $f$ y $g$ tienen límites finitos $L_1$ y $L_2$ en $a$: (1) El límite de la suma es la suma de los límites; (2) el límite de la resta es la resta de los límites; (3) el límite de una constante por una función es la constante por el límite de la función.',
            formulaKatex:
              '\\begin{aligned} &\\text{1) } \\lim_{x\\to 1}[x^2 + (3x)] = 1 + 3 = 4 \\\\ &\\text{2) } \\lim_{x\\to 2}[5x - x^2] = 10 - 4 = 6 \\\\ &\\text{3) } \\lim_{x\\to 3}[4\\cdot (x+1)] = 4\\cdot \\lim_{x\\to 3}(x+1) = 4\\cdot 4 = 16 \\end{aligned}',
            resultKatex: '\\text{Leyes 1, 2 y 3 enunciadas y ejemplificadas}',
          },
          {
            stepNumber: 2,
            title: 'Propiedades 4, 5 y 6 (Producto, Cociente y Potencial-Exponencial)',
            explanation:
              '(4) El límite de un producto es el producto de los límites; (5) el límite de un cociente es el cociente de los límites siempre que el límite del denominador sea distinto de cero ($L_2 \\ne 0$); (6) el límite de una potencia funcional $f(x)^{g(x)}$ es el límite de la base elevado al límite del exponente siempre que $L_1^{L_2}$ esté definido en $\\R$ (por ejemplo $L_1 > 0$).',
            formulaKatex:
              '\\begin{aligned} &\\text{4) } \\lim_{x\\to 0}[(x+2)\\cos x] = 2\\cdot 1 = 2 \\\\ &\\text{5) } \\lim_{x\\to 1}\\frac{x+3}{x+1} = \\frac{4}{2} = 2 \\; (L_2 = 2 \\ne 0) \\\\ &\\text{6) } \\lim_{x\\to 2}(x+1)^{x-1} = (2+1)^{2-1} = 3^1 = 3 \\; (\\exists\\, 3^1) \\end{aligned}',
            resultKatex: '\\text{Leyes 4, 5 y 6 enunciadas y ejemplificadas}',
            keyTakeaway:
              'Las propiedades algebraicas exigen que $L_1$ y $L_2$ sean finitos; cuando $L_2 = 0$ o aparecen $0/0$, $\\infty/\\infty$ o $1^\\infty$, no aplican directamente.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedades Aritméticas del Límite Finito',
      formula: '\\lim_{x\\to a}[f(x)\\pm g(x)] = L_1 \\pm L_2 \\;;\\; \\lim_{x\\to a}[f(x)g(x)] = L_1 L_2 \\;;\\; \\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\frac{L_1}{L_2}\\; (L_2\\ne 0)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Aplicar la regla del cociente cuando L₂ = 0',
        mistakeType: 'Violación de hipótesis',
        explanation:
          'Solo cuando $\\lim g(x) = L_2 \\ne 0$ vale $\\lim (f/g) = L_1/L_2$. Si $L_2 = 0$, hay indeterminación $0/0$ (si $L_1 = 0$) o límite infinito (si $L_1 \\ne 0$).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En el Problema 8 siguiente vas a aplicar estas mismas reglas paso a paso; tené siempre presente qué hipótesis ($l > 0$, $L_2 \\ne 0$, existencia de $L_1^{L_2}$) legitima cada paso.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-07',
        author: 'Celeste N.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: '¿Por qué en $\\lim \\arcsen x$ piden $a \\in (-1; 1)$ abierto y no $[-1; 1]$ cerrado?',
        votes: 9,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en los extremos $a = \\pm 1$ solo tiene sentido analizar el límite lateral desde el interior del dominio ($x \\to 1^-$ o $x \\to -1^+$). En el abierto $(-1; 1)$ existe un entorno bilateral completo.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Los 12 límites elementales coinciden con el valor de la función en los puntos interiores de su dominio; b) 10 ejemplos válidos respetando restricciones; c) Enunciado coloquial y ejemplos de suma, resta, escalar, producto, cociente (L₂≠0) y potencia funcional.',
      katex:
        '\\text{Límites finitos } L_1, L_2 \\in \\R \\implies \\text{álgebra válida salvo } L_2=0 \\text{ o } \\nexists\\, L_1^{L_2}',
    },
  },

  // =========================================================================
  // PROBLEMA 8: LÍMITES DIRECTOS APLICANDO PROPIEDADES (4 INCISOS)
  // =========================================================================
  {
    id: 'am1-tp2-08',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Cálculo Directo por Álgebra de Límites (4 Incisos)',
    shortTitle: 'Cálculo directo por propiedades (8a–8d)',
    shortSummary:
      'Evaluar cuatro límites no indeterminados aplicando explícitamente las propiedades algebraicas y límites elementales del Problema 7.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Álgebra de Límites', 'Límites Directos', 'Propiedades', 'Trigonometría', 'Exponenciales'],
    statement: `Utilizando las propiedades algebraicas de los límites y el límite de las funciones elementales enunciadas en el ejercicio 7, calcular los siguientes límites (indicando las propiedades utilizadas):
a) $\\lim_{x \\to 2} \\frac{x^2 - 2x}{x^3 + 3x - 4}$
b) $\\lim_{x \\to \\pi/6} \\tg(2x)$
c) $\\lim_{x \\to 3} \\frac{\\sen(x - 3) + e^{x^2}}{\\ln(x - 2) + x^3 - 8x}$
d) $\\lim_{x \\to 1} \\left((1 + x)\\sqrt{3 - x}\\right)^{\\frac{x}{x + 3}}$`,
    initialData: [
      {
        label: 'Inciso a (cociente polinómico)',
        symbol: 'L_a',
        value: '\\lim_{x\\to 2} \\frac{x^2-2x}{x^3+3x-4}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'El numerador tiende a $0$ pero el denominador tiende a $10 \\ne 0$: ¡no es indeterminación!',
        mentionInStatement: '\\lim_{x \\to 2} \\frac{x^2 - 2x}{x^3 + 3x - 4}',
      },
      {
        label: 'Inciso b (tangente)',
        symbol: 'L_b',
        value: '\\lim_{x\\to \\pi/6} \\tg(2x)',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Reescribiendo $\\tg(2x) = \\frac{\\sen(2x)}{\\cos(2x)}$ el denominador tiende a $\\cos(\\pi/3) = \\frac{1}{2} \\ne 0$.',
        mentionInStatement: '\\lim_{x \\to \\pi/6} \\tg(2x)',
      },
      {
        label: 'Inciso c (seno, exp, ln)',
        symbol: 'L_c',
        value: '\\lim_{x\\to 3} \\frac{\\sen(x-3)+e^{x^2}}{\\ln(x-2)+x^3-8x}',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'El denominador tiende a $0 + 27 - 24 = 3 \\ne 0$ y $\\ln(3 - 2) = 0$.',
        mentionInStatement: '\\lim_{x \\to 3} \\frac{\\sen(x - 3) + e^{x^2}}{\\ln(x - 2) + x^3 - 8x}',
      },
      {
        label: 'Inciso d (potencia funcional)',
        symbol: 'L_d',
        value: '\\lim_{x\\to 1} ((1+x)\\sqrt{3-x})^{\\frac{x}{x+3}}',
        unit: '',
        colorKey: 'time',
        whyThisData: 'Base tiende a $2\\sqrt{2} > 0$ y exponente tiende a $1/4$, aplicando la regla 7c-6.',
        mentionInStatement: '\\lim_{x \\to 1} \\left((1 + x)\\sqrt{3 - x}\\right)^{\\frac{x}{x + 3}}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Verificación Gráfica del Inciso 8a y 8d',
      subtitle: 'En 8a el cociente se anula en (2; 0) sin indeterminarse porque el denominador vale 10 ≠ 0.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1, 4],
      yRange: [-2, 4],
      probeInitial: 2,
      limitConfig: {
        x0: 2,
        limitValue: 0,
        epsilon: 0.4,
        deltaInitial: 0.5,
        deltaMin: 0.1,
        deltaMax: 1.2,
        showEpsilonDelta: true,
        expr: '(x * x - 2 * x) / (x * x * x + 3 * x - 4)',
      },
      curves: [
        { id: 'f8a', label: '8a: (x²-2x)/(x³+3x-4) en x→2', expr: '(x * x - 2 * x) / (x * x * x + 3 * x - 4)', color: '#38bdf8' },
        { id: 'f8d', label: '8d: ((1+x)√(3-x))^(x/(x+3)) en x→1', expr: 'pow((1 + x) * sqrt(3 - x), x / (x + 3))', color: '#34d399' },
      ],
      points: [
        { x: 2, y: 0, label: '8a: (2; 0)', style: 'closed', color: '#38bdf8' },
        { x: 1, y: Math.pow(2, 3 / 8), label: '8d: (1; 2^(3/8))', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Evaluación paso a paso de límites finitos no indeterminados comprobando primero que cada denominador y cada función compuesta cumplen las hipótesis de las leyes del Problema 7.',
      referenceSystem:
        'Cada paso cita explícitamente la propiedad utilizada (suma/resta, producto, cociente con $L_2 \\ne 0$, potencias, raíces, $\\sen$, $\\cos$, $\\ln$, exponencial).',
      roadmap:
        'Evaluar numerador y denominador por separado → verificar denominador no nulo en (a, b, c) y positividad de radicando/base en (c, d) → simplificar potencias fraccionarias en (d).',
    },
    glossary: [
      {
        symbol: '0 / 10 = 0',
        name: 'Cociente no indeterminado (8a)',
        description: 'Cuando el numerador tiende a $0$ y el denominador tiende a $k \\ne 0$, el límite es directamente $0$.',
        value: '0',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '(2\\sqrt{2})^{1/4} = 2^{3/8}',
        name: 'Simplificación exponencial (8d)',
        description: 'Como $2\\sqrt{2} = 2^1 \\cdot 2^{1/2} = 2^{3/2}$, al elevar a $1/4$ resulta $2^{3/8}$.',
        value: '2^{3/8}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo de $\\lim_{x \\to 2} \\frac{x^2 - 2x}{x^3 + 3x - 4}$',
        questionPrompt: 'Calcular el límite indicando las propiedades utilizadas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite del Numerador, del Denominador y Propiedad del Cociente',
            explanation:
              'Aplicamos las propiedades de potencia, múltiplo escalar y suma/resta (7a y 7c) a numerador y denominador por separado:',
            formulaKatex:
              '\\lim_{x\\to 2}(x^2 - 2x) = 2^2 - 2\\cdot 2 = 0 \\quad ; \\quad \\lim_{x\\to 2}(x^3 + 3x - 4) = 2^3 + 3\\cdot 2 - 4 = 10 \\ne 0',
            substitutionKatex:
              '\\lim_{x\\to 2}\\frac{x^2 - 2x}{x^3 + 3x - 4} = \\frac{\\lim_{x\\to 2}(x^2 - 2x)}{\\lim_{x\\to 2}(x^3 + 3x - 4)} = \\frac{0}{10}',
            resultKatex: '\\lim_{x \\to 2} \\frac{x^2 - 2x}{x^3 + 3x - 4} = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de $\\lim_{x \\to \\pi/6} \\tg(2x)$',
        questionPrompt: 'Calcular lím_{x→π/6} tg(2x) indicando propiedades.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición de Tangente, Propiedades Trigonométricas y Cociente',
            explanation:
              'Escribimos $\\tg(2x) = \\frac{\\sen(2x)}{\\cos(2x)}$. Usando producto por escalar, $\\lim \\sen f(x)$ (7b-5), $\\lim \\cos f(x)$ (7b-6) y cociente (7c-5):',
            formulaKatex:
              '\\lim_{x\\to \\pi/6}\\sen(2x) = \\sen\\left(\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2} \\quad ; \\quad \\lim_{x\\to \\pi/6}\\cos(2x) = \\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2} \\ne 0',
            substitutionKatex:
              '\\lim_{x\\to \\pi/6}\\tg(2x) = \\frac{\\sqrt{3}/2}{1/2}',
            resultKatex: '\\lim_{x \\to \\pi/6} \\tg(2x) = \\sqrt{3}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Cálculo de $\\lim_{x \\to 3} \\frac{\\sen(x - 3) + e^{x^2}}{\\ln(x - 2) + x^3 - 8x}$',
        questionPrompt: 'Calcular el límite indicando las propiedades utilizadas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación por Propiedades Elementales y Cociente',
            explanation:
              'Por las propiedades de $\\sen f(x)$, $e^{f(x)}$, $\\ln f(x)$ (con $\\lim(x-2)=1>0$), potencias y suma:',
            formulaKatex:
              '\\lim_{x\\to 3}[\\sen(x - 3) + e^{x^2}] = \\sen(0) + e^{3^2} = 0 + e^9 = e^9',
            substitutionKatex:
              '\\lim_{x\\to 3}[\\ln(x - 2) + x^3 - 8x] = \\ln(1) + 3^3 - 8\\cdot 3 = 0 + 27 - 24 = 3 \\ne 0',
            resultKatex:
              '\\lim_{x \\to 3} \\frac{\\sen(x - 3) + e^{x^2}}{\\ln(x - 2) + x^3 - 8x} = \\frac{e^9}{3}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Cálculo de $\\lim_{x \\to 1} \\left((1 + x)\\sqrt{3 - x}\\right)^{\\frac{x}{x + 3}}$',
        questionPrompt: 'Calcular el límite indicando las propiedades utilizadas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite de la Base, del Exponente y Regla Potencial-Exponencial',
            explanation:
              'Calculamos por separado el límite de la base (producto y raíz par con radicando $\\lim(3-x)=2>0$) y el límite del exponente (cociente con denominador $4 \\ne 0$):',
            formulaKatex:
              'L_1 = \\lim_{x\\to 1}[(1 + x)\\sqrt{3 - x}] = (1 + 1)\\sqrt{3 - 1} = 2\\sqrt{2} > 0 \\quad ; \\quad L_2 = \\lim_{x\\to 1}\\frac{x}{x + 3} = \\frac{1}{4}',
            substitutionKatex:
              'L_d = L_1^{L_2} = (2\\sqrt{2})^{1/4} = \\left(2 \\cdot 2^{1/2}\\right)^{1/4} = \\left(2^{3/2}\\right)^{1/4}',
            resultKatex:
              '\\lim_{x \\to 1} \\left((1 + x)\\sqrt{3 - x}\\right)^{\\frac{x}{x + 3}} = (2\\sqrt{2})^{1/4} = 2^{3/8}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedad Potencial-Exponencial y Cociente de Límites',
      formula: '\\lim_{x\\to a} [f(x)]^{g(x)} = L_1^{L_2} \\; (\\text{si } L_1>0) \\quad ; \\quad \\frac{0}{k} = 0 \\; (k \\ne 0)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Confundir 0/10 con una indeterminación en 8a',
        mistakeType: 'Falsa indeterminación',
        explanation:
          'Solo $0/0$ es indeterminación; $0/10$ es un cociente perfectamente definido que vale $0$. No hace falta factorizar aunque el numerador se anule.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Siempre evaluá el denominador antes de factorizar o racionalizar: te ahorra trabajo innecesario cuando el límite es directo como en el inciso (a).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-08',
        author: 'Ignacio F.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: 'En 8d, ¿es obligatorio escribir $2^{3/8}$ o alcanza con $(2\\sqrt{2})^{1/4}$?',
        votes: 8,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Ambas expresiones son iguales y válidas; la guía muestra las dos formas $(2\\sqrt{2})^{1/4} = 2^{3/8}$ para practicar leyes de exponentes.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 0; b) √3; c) e⁹/3; d) (2√2)^{1/4} = 2^{3/8}.',
      katex:
        '\\text{a) } 0 \\quad ; \\quad \\text{b) } \\sqrt{3} \\quad ; \\quad \\text{c) } \\frac{e^9}{3} \\quad ; \\quad \\text{d) } (2\\sqrt{2})^{1/4} = 2^{3/8}',
    },
  },

  // =========================================================================
  // PROBLEMA 9: INDETERMINACIONES 0/0 (8 INCISOS: FACTOREO, RUFFINI, CONJUGADO)
  // =========================================================================
  {
    id: 'am1-tp2-09',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Indeterminaciones 0/0 por Factoreo, Ruffini y Conjugado (8 Incisos)',
    shortTitle: 'Indeterminaciones 0/0 (9a–9h)',
    shortSummary:
      'Resolver ocho indeterminaciones 0/0 usando factorización polinómica, Regla de Ruffini, multiplicación por conjugado y cambio de variable para raíz cúbica.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Indeterminación 0/0', 'Factoreo', 'Ruffini', 'Conjugado', 'Cambio de Variable'],
    statement: `Calcular los siguientes límites (indeterminaciones del tipo $0/0$):
a) $\\lim_{x \\to 1} \\frac{x^2 - 2x + 1}{x^3 - x}$
b) $\\lim_{x \\to 1} \\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1}$
c) $\\lim_{x \\to 0} \\frac{\\sqrt{3} - \\sqrt{3 + x}}{x}$
d) $\\lim_{x \\to -3} \\frac{x^2 + x - 6}{x + 3}$
e) $\\lim_{x \\to 4} \\frac{x - 4}{\\sqrt{x + 5} - 3}$
f) $\\lim_{x \\to 1} \\frac{x^2 - 1}{x^5 + x^3 - 3x + 1}$
g) $\\lim_{x \\to 1} \\left[\\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1}\\right]^{\\frac{-x^2 + 1}{x - 1}}$
h) $\\lim_{x \\to 8} \\frac{\\sqrt[3]{x} - 2}{x - 8}$`,
    initialData: [
      {
        label: 'Técnica polinómica (a, d, f)',
        symbol: '(x - x_0)',
        value: '\\text{Factoreo / Ruffini}',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Toda raíz común $x_0$ de dos polinomios permite extraer el factor $(x - x_0)$ y cancelarlo en $E\'(x_0; \\delta)$.',
        mentionInStatement: 'indeterminaciones del tipo 0/0',
      },
      {
        label: 'Técnica con radicales (c, e, h)',
        symbol: '\\text{Conj.} / t^3=x',
        value: 'a^2-b^2 \\;;\\; a^3-b^3',
        unit: '',
        colorKey: 'velocity',
        whyThisData: 'Las raíces cuadradas se racionalizan por conjugado $(a-b)(a+b)=a^2-b^2$; la raíz cúbica en (h) se resuelve con $t = \\sqrt[3]{x}$ y diferencia de cubos.',
        mentionInStatement: '\\sqrt{3} - \\sqrt{3 + x}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Salvando Huecos 0/0: Incisos 9a, 9b y 9c',
      subtitle: 'Observá los puntos abiertos en x₀ donde la expresión original es 0/0, mientras el límite existe y vale el valor de la curva simplificada.',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-1.5, 2.5],
      yRange: [-1, 2],
      probeInitial: 1,
      limitConfig: {
        x0: 1,
        limitValue: 0.5,
        epsilon: 0.3,
        deltaInitial: 0.4,
        deltaMin: 0.05,
        deltaMax: 0.8,
        showEpsilonDelta: true,
        expr: '((x - 1) * sqrt(2 - x)) / (x * x - 1)',
      },
      curves: [
        { id: 'f9b', label: '9b: (x-1)√(2-x)/(x²-1) → 1/2 en x=1', expr: '((x - 1) * sqrt(2 - x)) / (x * x - 1)', color: '#38bdf8' },
        { id: 'f9a', label: '9a: (x²-2x+1)/(x³-x) → 0 en x=1', expr: '(x * x - 2 * x + 1) / (x * x * x - x)', color: '#34d399' },
        { id: 'f9c', label: '9c: (√3 - √(3+x))/x → -1/(2√3) en x=0', expr: '(sqrt(3) - sqrt(3 + x)) / x', color: '#c084fc' },
      ],
      points: [
        { x: 1, y: 0.5, label: '9b: hueco (1; 1/2)', style: 'open', color: '#38bdf8' },
        { x: 1, y: 0, label: '9a: hueco (1; 0)', style: 'open', color: '#34d399' },
        { x: 0, y: -1 / (2 * Math.sqrt(3)), label: '9c: hueco (0; -1/(2√3))', style: 'open', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Eliminación algebraica de la indeterminación $0/0$ cancelando el factor que se anula en $x_0$ (válido dentro del límite porque $x \\ne x_0$ en $E\'(x_0; \\delta)$), utilizando únicamente herramientas algebraicas permitidas en TP 2.',
      referenceSystem:
        'Identidades algebraicas: trinomio cuadrado perfecto, diferencia de cuadrados $(a-b)(a+b) = a^2-b^2$, Ruffini para grado $\\ge 3$ y diferencia de cubos $t^3 - 8 = (t-2)(t^2+2t+4)$.',
      roadmap:
        'Verificar tipo $0/0$ en los 8 incisos → factorizar o multiplicar por conjugado (o sustituir $t = \\sqrt[3]{x}$ en h) → simplificar para $x \\ne x_0$ → evaluar por propiedades de límites elementales.',
    },
    glossary: [
      {
        symbol: 'x^5+x^3-3x+1',
        name: 'Polinomio factorizado por Ruffini (9f)',
        description: 'Tiene raíz $x = 1$, por lo que se descompone como $(x-1)(x^4+x^3+2x^2+2x-1)$.',
        value: '(x-1)(x^4+x^3+2x^2+2x-1)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't = \\sqrt[3]{x}',
        name: 'Sustitución en raíz cúbica (9h)',
        description: 'Transforma la raíz cúbica en un cociente polinómico $(t - 2)/(t^3 - 8)$ con $t \\to 2$.',
        value: 't \\to 2',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: '$\\lim_{x \\to 1} \\frac{x^2 - 2x + 1}{x^3 - x}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Factoreo y Cancelación de $(x - 1)$',
            explanation:
              'Verificamos $0/0$ en $x = 1$. Factorizamos numerador (cuadrado de un binomio) y denominador (factor común y diferencia de cuadrados):',
            formulaKatex:
              '\\lim_{x\\to 1}\\frac{(x - 1)^2}{x(x^2 - 1)} = \\lim_{x\\to 1}\\frac{(x - 1)^2}{x(x - 1)(x + 1)}',
            substitutionKatex: '= \\lim_{x\\to 1}\\frac{x - 1}{x(x + 1)} = \\frac{1 - 1}{1 \\cdot 2}',
            resultKatex: '\\lim_{x \\to 1} \\frac{x^2 - 2x + 1}{x^3 - x} = 0',
          },
        ],
      },
      {
        letter: 'b',
        title: '$\\lim_{x \\to 1} \\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Diferencia de Cuadrados en el Denominador',
            explanation:
              'Factorizamos $x^2 - 1 = (x - 1)(x + 1)$ y cancelamos $(x - 1)$ en $E\'(1; \\delta)$:',
            formulaKatex:
              '\\lim_{x\\to 1}\\frac{(x - 1)\\sqrt{2 - x}}{(x - 1)(x + 1)} = \\lim_{x\\to 1}\\frac{\\sqrt{2 - x}}{x + 1}',
            substitutionKatex: '= \\frac{\\sqrt{2 - 1}}{1 + 1}',
            resultKatex: '\\lim_{x \\to 1} \\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1} = \\frac{1}{2}',
          },
        ],
      },
      {
        letter: 'c',
        title: '$\\lim_{x \\to 0} \\frac{\\sqrt{3} - \\sqrt{3 + x}}{x}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Multiplicación por el Conjugado del Numerador',
            explanation:
              'Es $0/0$ en $x = 0$. Multiplicamos numerador y denominador por $\\sqrt{3} + \\sqrt{3 + x} \\ne 0$ en $E\'(0; \\delta)$:',
            formulaKatex:
              '\\lim_{x\\to 0}\\frac{(\\sqrt{3} - \\sqrt{3 + x})(\\sqrt{3} + \\sqrt{3 + x})}{x(\\sqrt{3} + \\sqrt{3 + x})} = \\lim_{x\\to 0}\\frac{3 - (3 + x)}{x(\\sqrt{3} + \\sqrt{3 + x})}',
            substitutionKatex:
              '= \\lim_{x\\to 0}\\frac{-x}{x(\\sqrt{3} + \\sqrt{3 + x})} = \\lim_{x\\to 0}\\frac{-1}{\\sqrt{3} + \\sqrt{3 + x}} = \\frac{-1}{\\sqrt{3} + \\sqrt{3}}',
            resultKatex: '\\lim_{x \\to 0} \\frac{\\sqrt{3} - \\sqrt{3 + x}}{x} = -\\frac{1}{2\\sqrt{3}}',
          },
        ],
      },
      {
        letter: 'd',
        title: '$\\lim_{x \\to -3} \\frac{x^2 + x - 6}{x + 3}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Factoreo de la Cuadrática',
            explanation:
              'Buscamos las raíces de $x^2 + x - 6$ ($x = -3$ y $x = 2$) para factorizarlo como $(x + 3)(x - 2)$:',
            formulaKatex:
              '\\lim_{x\\to -3}\\frac{(x + 3)(x - 2)}{x + 3} = \\lim_{x\\to -3}(x - 2) = -3 - 2',
            resultKatex: '\\lim_{x \\to -3} \\frac{x^2 + x - 6}{x + 3} = -5',
          },
        ],
      },
      {
        letter: 'e',
        title: '$\\lim_{x \\to 4} \\frac{x - 4}{\\sqrt{x + 5} - 3}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Multiplicación por el Conjugado del Denominador',
            explanation:
              'Es $0/0$ en $x = 4$. Multiplicamos numerador y denominador por $\\sqrt{x + 5} + 3$:',
            formulaKatex:
              '\\lim_{x\\to 4}\\frac{(x - 4)(\\sqrt{x + 5} + 3)}{(\\sqrt{x + 5} - 3)(\\sqrt{x + 5} + 3)} = \\lim_{x\\to 4}\\frac{(x - 4)(\\sqrt{x + 5} + 3)}{(x + 5) - 9}',
            substitutionKatex:
              '= \\lim_{x\\to 4}\\frac{(x - 4)(\\sqrt{x + 5} + 3)}{x - 4} = \\lim_{x\\to 4}(\\sqrt{x + 5} + 3) = \\sqrt{9} + 3',
            resultKatex: '\\lim_{x \\to 4} \\frac{x - 4}{\\sqrt{x + 5} - 3} = 6',
          },
        ],
      },
      {
        letter: 'f',
        title: '$\\lim_{x \\to 1} \\frac{x^2 - 1}{x^5 + x^3 - 3x + 1}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0).',
        steps: [
          {
            stepNumber: 1,
            title: 'Regla de Ruffini para $P(x) = x^5 + x^3 - 3x + 1$ en $x = 1$',
            explanation:
              'Como $P(1) = 1 + 1 - 3 + 1 = 0$, dividimos por $(x - 1)$ completando los coeficientes con ceros ($1, 0, 1, 0, -3, 1$):',
            formulaKatex:
              '\\begin{array}{c|cccccc} & 1 & 0 & 1 & 0 & -3 & 1 \\\\ 1 & & 1 & 1 & 2 & 2 & -1 \\\\ \\hline & 1 & 1 & 2 & 2 & -1 & 0 \\end{array}',
            substitutionKatex:
              '\\lim_{x\\to 1}\\frac{(x - 1)(x + 1)}{(x - 1)(x^4 + x^3 + 2x^2 + 2x - 1)} = \\lim_{x\\to 1}\\frac{x + 1}{x^4 + x^3 + 2x^2 + 2x - 1} = \\frac{1 + 1}{1 + 1 + 2 + 2 - 1}',
            resultKatex: '\\lim_{x \\to 1} \\frac{x^2 - 1}{x^5 + x^3 - 3x + 1} = \\frac{2}{5}',
          },
        ],
      },
      {
        letter: 'g',
        title: '$\\lim_{x \\to 1} \\left[\\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1}\\right]^{\\frac{-x^2 + 1}{x - 1}}$',
        questionPrompt: 'Calcular el límite (indeterminaciones 0/0 en base y exponente).',
        steps: [
          {
            stepNumber: 1,
            title: 'Límite de la Base, del Exponente y Regla Potencial-Exponencial',
            explanation:
              'Tanto la base (resuelta en el inciso b) como el exponente presentan indeterminación $0/0$:',
            formulaKatex:
              'L_1 = \\lim_{x\\to 1}\\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1} = \\frac{1}{2} \\quad ; \\quad L_2 = \\lim_{x\\to 1}\\frac{-(x^2 - 1)}{x - 1} = \\lim_{x\\to 1}-(x + 1) = -2',
            substitutionKatex:
              'L_1^{L_2} = \\left(\\frac{1}{2}\\right)^{-2} = 2^2',
            resultKatex:
              '\\lim_{x \\to 1} \\left[\\frac{(x - 1)\\sqrt{2 - x}}{x^2 - 1}\\right]^{\\frac{-x^2 + 1}{x - 1}} = 4',
          },
        ],
      },
      {
        letter: 'h',
        title: '$\\lim_{x \\to 8} \\frac{\\sqrt[3]{x} - 2}{x - 8}$',
        questionPrompt: 'Calcular el límite (indeterminación 0/0 con raíz cúbica).',
        steps: [
          {
            stepNumber: 1,
            title: 'Cambio de Variable $t = \\sqrt[3]{x}$ y Diferencia de Cubos',
            explanation:
              'Proponemos la sustitución $t = \\sqrt[3]{x}$, de modo que $x = t^3$ y cuando $x \\to 8$, resulta $t \\to 2$. Factorizamos $t^3 - 8 = (t - 2)(t^2 + 2t + 4)$:',
            formulaKatex:
              '\\lim_{x\\to 8}\\frac{\\sqrt[3]{x} - 2}{x - 8} = \\lim_{t\\to 2}\\frac{t - 2}{t^3 - 8} = \\lim_{t\\to 2}\\frac{t - 2}{(t - 2)(t^2 + 2t + 4)}',
            substitutionKatex: '= \\lim_{t\\to 2}\\frac{1}{t^2 + 2t + 4} = \\frac{1}{2^2 + 2\\cdot 2 + 4}',
            resultKatex: '\\lim_{x \\to 8} \\frac{\\sqrt[3]{x} - 2}{x - 8} = \\frac{1}{12}',
            keyTakeaway:
              'Para raíces de índice $n > 2$, el cambio $t = \\sqrt[n]{x}$ convierte la raíz en un cociente polinómico estándar sin usar técnicas adelantadas.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Indeterminación 0/0 por Factoreo, Conjugado y Sustitución',
      formula: 'a^2 - b^2 = (a-b)(a+b) \\quad ; \\quad a^3 - b^3 = (a-b)(a^2+ab+b^2)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Olvidar los coeficientes nulos al aplicar Ruffini en 9f',
        mistakeType: 'Error de grado en Ruffini',
        explanation:
          'En $x^5 + x^3 - 3x + 1$ faltan los términos en $x^4$ y $x^2$; si no colocás los ceros $(1, 0, 1, 0, -3, 1)$, la división queda mal.',
      },
      {
        title: 'Usar el conjugado cuadrado (a+b) para una raíz cúbica en 9h',
        mistakeType: 'Identidad incorrecta',
        explanation:
          '$(\\sqrt[3]{x} - 2)(\\sqrt[3]{x} + 2)$ no elimina la raíz cúbica; se necesita el factor $a^2 + ab + b^2$ o la sustitución $t = \\sqrt[3]{x}$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'En Práctica 2 las indeterminaciones $0/0$ se resuelven estrictamente por álgebra (factoreo, Ruffini, conjugado, cambio de variable); queda terminantemente prohibido usar reglas posteriores.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-09',
        author: 'Julieta C.',
        university: 'UTN FRBA',
        timeAgo: 'hace 1 día',
        question: 'En 9c, si la respuesta es $-\\frac{1}{2\\sqrt{3}}$, ¿tengo que racionalizarla a $-\\frac{\\sqrt{3}}{6}$?',
        votes: 10,
        answers: [
          {
            author: 'Prof. Paola B.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Ambas son equivalentes; la guía oficial la deja escrita como $-1/(2\\sqrt{3})$, pero racionalizar a $-\\sqrt{3}/6$ también es correcto.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) 0; b) 1/2; c) -1/(2√3); d) -5; e) 6; f) 2/5; g) 4; h) 1/12.',
      katex:
        '\\text{a) } 0 \\;;\\; \\text{b) } \\frac{1}{2} \\;;\\; \\text{c) } -\\frac{1}{2\\sqrt{3}} \\;;\\; \\text{d) } -5 \\;;\\; \\text{e) } 6 \\;;\\; \\text{f) } \\frac{2}{5} \\;;\\; \\text{g) } 4 \\;;\\; \\text{h) } \\frac{1}{12}',
    },
  },

  // =========================================================================
  // PROBLEMA 10: DEFINICIÓN DE INFINITÉSIMO Y PUNTOS DONDE f ES INFINITÉSIMO
  // =========================================================================
  {
    id: 'am1-tp2-10',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Definición de Infinitésimo y Puntos donde f(x) → 0',
    shortTitle: 'Infinitésimos y ecuaciones f(a)=0',
    shortSummary:
      'Definir infinitésimo en x = a y determinar en qué valores reales son infinitésimos x³-x, eˣ+1 y sen(πx/2).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 2)',
    difficulty: 'Básico',
    tags: ['Infinitésimos', 'Ceros', 'Ecuación Exponencial', 'Ecuación Trigonométrica'],
    statement: `a) Definir infinitésimo.
b) Determinar en qué valores de $x$ las siguientes funciones son infinitésimos:
   b1) $f(x) = x^3 - x$
   b2) $f(x) = e^x + 1$
   b3) $f(x) = \\sen\\left(\\frac{\\pi x}{2}\\right)$`,
    initialData: [
      {
        label: 'Función b1',
        symbol: 'f_1(x)',
        value: 'x^3 - x',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Polinomio de grado 3 con tres raíces reales donde $\\lim_{x\\to a} f_1(x) = 0$.',
        mentionInStatement: 'f(x) = x^3 - x',
      },
      {
        label: 'Función b2',
        symbol: 'f_2(x)',
        value: 'e^x + 1',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Como $e^x > 0$ para todo $x \\in \\R$, resulta $f_2(x) > 1$ y nunca tiende a $0$ en ningún punto finito.',
        mentionInStatement: 'f(x) = e^x + 1',
      },
      {
        label: 'Función b3',
        symbol: 'f_3(x)',
        value: '\\sen\\left(\\frac{\\pi x}{2}\\right)',
        unit: '',
        colorKey: 'optics',
        whyThisData: 'Se anula periódicamente cuando el argumento $\\frac{\\pi x}{2}$ es múltiplo entero de $\\pi$.',
        mentionInStatement: 'f(x) = \\sen\\left(\\frac{\\pi x}{2}\\right)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Infinitésimos en los Puntos de Corte con y = 0 (b1, b2 y b3)',
      subtitle: 'Las raíces x = -1, 0, 1 (b1) y x = 2k (b3) son puntos donde f es infinitésimo; eˣ + 1 nunca corta el eje x.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-4.5, 4.5],
      yRange: [-2, 4],
      probeInitial: 0,
      curves: [
        { id: 'b1', label: 'b1: x³ - x', expr: 'pow(x, 3) - x', color: '#38bdf8' },
        { id: 'b2', label: 'b2: eˣ + 1 (> 1)', expr: 'exp(x) + 1', color: '#f43f5e' },
        { id: 'b3', label: 'b3: sen(πx/2)', expr: 'sin(PI * x / 2)', color: '#c084fc' },
      ],
      points: [
        { x: -1, y: 0, label: '(-1; 0) b1', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 0, label: '(0; 0) b1 y b3', style: 'closed', color: '#fbbf24' },
        { x: 1, y: 0, label: '(1; 0) b1', style: 'closed', color: '#38bdf8' },
        { x: -4, y: 0, label: '(-4; 0) b3', style: 'closed', color: '#c084fc' },
        { x: -2, y: 0, label: '(-2; 0) b3', style: 'closed', color: '#c084fc' },
        { x: 2, y: 0, label: '(2; 0) b3', style: 'closed', color: '#c084fc' },
        { x: 4, y: 0, label: '(4; 0) b3', style: 'closed', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Un infinitésimo no es un "número muy chico", sino una FUNCIÓN cuyo límite cuando $x \\to a$ es $0$. Para las funciones elementales del inciso (b), por el Problema 7a el límite en $x = a$ coincide con su valor en $a$.',
      referenceSystem:
        'Recta real $\\R$: se busca todo $a \\in \\R$ tal que $\\lim_{x \\to a} f(x) = 0$.',
      roadmap:
        'Enunciar formalmente la definición de infinitésimo (a) → resolver $\\lim_{x\\to a} f(x) = 0$ mediante factoreo (b1), acotación exponencial (b2) y ecuación trigonométrica con $k \\in \\Z$ (b3).',
    },
    glossary: [
      {
        symbol: '\\lim_{x \\to a} f(x) = 0',
        name: 'Infinitésimo en x = a',
        description: 'La función $f$ es un infinitésimo para $x \\to a$ si su límite en ese punto vale cero.',
        value: '0',
        colorKey: 'velocity',
        status: 'Propiedad en vértice',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Definición de Infinitésimo',
        questionPrompt: 'Definir infinitésimo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición Formal',
            explanation:
              'Una función $f$ es un infinitésimo en $x = a$ (o para $x \\to a$) si y solo si el límite de $f(x)$ cuando $x$ tiende a $a$ es cero:',
            formulaKatex:
              'f \\text{ es infinitésimo para } x \\to a \\iff \\lim_{x \\to a} f(x) = 0',
            resultKatex:
              '\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : (0 < |x - a| < \\delta \\implies |f(x)| < \\varepsilon)',
            didacticNotes: [
              'Importante: ser infinitésimo siempre es relativo a un punto (o a $\\pm\\infty$); no tiene sentido decir "x es un infinitésimo" sin aclarar $x \\to 0$.',
            ],
          },
        ],
      },
      {
        letter: 'b',
        title: 'Valores de $x$ donde $f$ es Infinitésimo (b1, b2, b3)',
        questionPrompt: 'Determinar en qué valores de x las funciones b1, b2 y b3 son infinitésimos.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inciso b1: $f(x) = x^3 - x$',
            explanation:
              'Por límites de funciones elementales (Ej. 7a), $\\lim_{x \\to a}(x^3 - x) = a^3 - a$. Igualamos a cero y factorizamos:',
            formulaKatex: 'a^3 - a = 0 \\iff a(a^2 - 1) = 0 \\iff a(a - 1)(a + 1) = 0',
            resultKatex: 'x = 0 \\; \\lor \\; x = 1 \\; \\lor \\; x = -1',
          },
          {
            stepNumber: 2,
            title: 'Inciso b2: $f(x) = e^x + 1$',
            explanation:
              'Como $e^a > 0$ para todo $a \\in \\R$, se cumple $\\lim_{x \\to a}(e^x + 1) = e^a + 1 > 1 > 0$:',
            formulaKatex: 'e^a + 1 = 0 \\iff e^a = -1 \\; (\\text{imposible en } \\R)',
            resultKatex: '\\text{No } \\exists x \\in \\R',
          },
          {
            stepNumber: 3,
            title: 'Inciso b3: $f(x) = \\sen\\left(\\frac{\\pi x}{2}\\right)$',
            explanation:
              'Por límite de la función seno (Ej. 7b-5), $\\lim_{x \\to a}\\sen\\left(\\frac{\\pi x}{2}\\right) = \\sen\\left(\\frac{\\pi a}{2}\\right)$. Igualamos a cero:',
            formulaKatex:
              '\\sen\\left(\\frac{\\pi a}{2}\\right) = 0 \\iff \\frac{\\pi a}{2} = k\\pi \\quad (k \\in \\Z)',
            substitutionKatex: 'a = \\frac{2k\\pi}{\\pi} = 2k',
            resultKatex: 'x = 2k,\\; k \\in \\Z',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Infinitésimo y Ceros de sen(u)',
      formula: '\\lim_{x\\to a} f(x) = 0 \\quad ; \\quad \\sen(u) = 0 \\iff u = k\\pi \\; (k \\in \\Z)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 5 de 26',
    },
    examTraps: [
      {
        title: 'Dar solo x = 0 y x = 2 en b3 olvidando los infinitos múltiplos k ∈ ℤ',
        mistakeType: 'Solución trigonométrica incompleta',
        explanation:
          '$\\sen(\\pi x / 2) = 0$ tiene infinitas soluciones: todos los enteros pares $x = 2k$ con $k \\in \\Z$ (positivos, negativos y el cero).',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Recordá que $e^x + 1$ sí puede acercarse a $1$ cuando $x \\to -\\infty$, pero nunca se acerca a $0$ para ningún valor real.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-10',
        author: 'Renata P.',
        university: 'UTN FRBA',
        timeAgo: 'hace 3 días',
        question: '¿Un número constante como $0{,}00001$ es un infinitésimo?',
        votes: 15,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No: $\\lim_{x\\to a} 0{,}00001 = 0{,}00001 \\ne 0$. El único número constante que es infinitésimo es $f(x) = 0$.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) f es infinitésimo en a si lím_{x→a} f(x) = 0; b1) x = 0 ∨ x = 1 ∨ x = -1; b2) No ∃ x ∈ ℝ; b3) x = 2k, k ∈ ℤ.',
      katex:
        '\\text{b1) } x=0 \\lor x=1 \\lor x=-1 \\quad ; \\quad \\text{b2) No } \\exists x \\in \\R \\quad ; \\quad \\text{b3) } x = 2k,\\; k \\in \\Z',
    },
  },

  // =========================================================================
  // PROBLEMA 11: LÍMITES LATERALES GRÁFICOS, FORMALES Y DEMOSTRACIÓN ε-δ
  // =========================================================================
  {
    id: 'am1-tp2-11',
    unitId: 'am1-tp2',
    subjectId: 'am1',
    number: 11,
    title: 'Problema 11: Límites Laterales — Gráfica, Definición Formal y Prueba ε-δ',
    shortTitle: 'Límites laterales y prueba ε-δ',
    shortSummary:
      'Graficar f(x)={-2x+3 si x≤1; 3x-5 si x>1}, hallar sus límites laterales en x=1, expresarlos formalmente y demostrarlos por definición ε-δ.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 11 (Práctica 2)',
    difficulty: 'Intermedio',
    tags: ['Límites Laterales', 'Definición ε-δ', 'Función por Tramos', 'Salto Finito'],
    statement: `Dada la función $f(x) = \\begin{cases} -2x + 3 & \\text{si } x \\le 1 \\\\ 3x - 5 & \\text{si } x > 1 \\end{cases}$:
a) Graficar $f$.
b) Determinar los siguientes límites:
   b1) $\\lim_{x \\to 1^+} f(x) =$
   b2) $\\lim_{x \\to 1^-} f(x) =$
c) Expresar formalmente lo que obtuvo en b).
d) Demostrar por definición los dos límites laterales hallados.`,
    initialData: [
      {
        label: 'Tramo izquierdo (x ≤ 1)',
        symbol: 'f_-(x)',
        value: '-2x + 3',
        unit: '',
        colorKey: 'distance',
        whyThisData: 'Semirrecta decreciente que termina en el punto cerrado $(1; 1)$, fijando $L^- = 1$.',
        mentionInStatement: '-2x + 3 \\quad \\text{si } x \\le 1',
      },
      {
        label: 'Tramo derecho (x > 1)',
        symbol: 'f_+(x)',
        value: '3x - 5',
        unit: '',
        colorKey: 'force',
        whyThisData: 'Semirrecta creciente que parte del punto abierto $(1; -2)$, fijando $L^+ = -2$.',
        mentionInStatement: '3x - 5 \\quad \\text{si } x > 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'limit-explorer',
      title: 'Límites Laterales en x = 1: L⁺ = -2 y L⁻ = 1',
      subtitle: 'Observá las dos semirrectas y comprobá que los entornos laterales (1; 1+δ) y (1-δ; 1) se acercan a valores distintos.',
      xLabel: 'x',
      yLabel: 'f(x)',
      xRange: [-1, 3.5],
      yRange: [-4, 5],
      probeInitial: 1,
      limitConfig: {
        x0: 1,
        limitValue: null,
        leftLimit: 1,
        rightLimit: -2,
        epsilon: 0.6,
        deltaInitial: 0.2,
        deltaMin: 0.05,
        deltaMax: 0.8,
        showEpsilonDelta: true,
        expr: 'x <= 1 ? -2 * x + 3 : 3 * x - 5',
      },
      points: [
        { x: 1, y: 1, label: 'f(1) = L⁻ = 1 (cerrado)', style: 'closed', color: '#38bdf8' },
        { x: 1, y: -2, label: 'L⁺ = -2 (abierto)', style: 'open', color: '#f43f5e' },
      ],
    },
    strategy: {
      phenomenon:
        'Estudio completo de límites laterales en un punto de empalme $x = 1$: determinación gráfica/algebraica, formulación $\\varepsilon$-$\\delta$ lateral (semientorno derecho $1 < x < 1 + \\delta$ e izquierdo $1 - \\delta < x < 1$) y demostración directa.',
      referenceSystem:
        'Eje real partido en $x = 1$: cada límite lateral restringe $x$ a un único semientorno de radio $\\delta > 0$.',
      roadmap:
        'Trazar las dos semirrectas con punto cerrado $(1; 1)$ y abierto $(1; -2)$ → calcular $L^+ = -2$ y $L^- = 1$ → escribir las definiciones laterales formales → demostrar eligiendo $\\delta_+ = \\varepsilon/3$ y $\\delta_- = \\varepsilon/2$.',
    },
    glossary: [
      {
        symbol: 'L^+ = \\lim_{x\\to 1^+} f(x)',
        name: 'Límite lateral derecho',
        description: 'Valor al que tiende $f$ cuando $x$ se acerca a $1$ con $x > 1$.',
        value: '-2',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'L^- = \\lim_{x\\to 1^-} f(x)',
        name: 'Límite lateral izquierdo',
        description: 'Valor al que tiende $f$ cuando $x$ se acerca a $1$ con $x < 1$.',
        value: '1',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Gráfica de $f(x)$',
        questionPrompt: 'Graficar f.',
        steps: [
          {
            stepNumber: 1,
            title: 'Semirrectas con Empalme Discontinuo en $x = 1$',
            explanation:
              'Para $x \\le 1$ trazamos la recta $y = -2x + 3$ (pasa por $(0; 3)$ y termina cerrada en $(1; 1)$). Para $x > 1$ trazamos la recta $y = 3x - 5$ (parte abierta desde $(1; -2)$ y pasa por $(2; 1)$):',
            formulaKatex:
              'f(1) = -2(1) + 3 = 1 \\quad ; \\quad \\text{tramo } x > 1 \\text{ parte de } (1; -2) \\text{ abierto}',
            resultKatex: '\\text{Gráfica con salto vertical de } 3 \\text{ unidades en } x = 1',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Cálculo de $\\lim_{x \\to 1^+} f(x)$ y $\\lim_{x \\to 1^-} f(x)$',
        questionPrompt: 'Determinar b1) lím_{x→1⁺} f(x) y b2) lím_{x→1⁻} f(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación en Cada Semientorno',
            explanation:
              'En el semientorno derecho ($x > 1$) usamos $3x - 5$; en el semientorno izquierdo ($x < 1$) usamos $-2x + 3$:',
            formulaKatex:
              '\\text{b1) } \\lim_{x \\to 1^+} f(x) = \\lim_{x \\to 1^+} (3x - 5) = 3(1) - 5 = -2',
            substitutionKatex:
              '\\text{b2) } \\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^-} (-2x + 3) = -2(1) + 3 = 1',
            resultKatex: '\\text{b1) } -2 \\quad ; \\quad \\text{b2) } 1',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Expresión Formal de Ambos Límites Laterales',
        questionPrompt: 'Expresar formalmente lo que obtuvo en b).',
        steps: [
          {
            stepNumber: 1,
            title: 'Definiciones $\\varepsilon$-$\\delta$ Unilaterales',
            explanation:
              'Reemplazamos el entorno reducido bilateral $0 < |x - 1| < \\delta$ por cada semientorno correspondiente:',
            formulaKatex:
              '\\lim_{x \\to 1^+} f(x) = -2 \\iff \\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : (1 < x < 1 + \\delta \\implies |f(x) + 2| < \\varepsilon)',
            substitutionKatex:
              '\\lim_{x \\to 1^-} f(x) = 1 \\iff \\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : (1 - \\delta < x < 1 \\implies |f(x) - 1| < \\varepsilon)',
            resultKatex: '\\text{Como } L^+ = -2 \\ne 1 = L^-, \\text{ no } \\exists \\lim_{x \\to 1} f(x)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Demostración por Definición de los Dos Límites Laterales',
        questionPrompt: 'Demostrar por definición los dos límites laterales hallados.',
        steps: [
          {
            stepNumber: 1,
            title: 'Demostración de $\\lim_{x \\to 1^+} f(x) = -2$',
            explanation:
              'Sea $\\varepsilon > 0$ arbitrario. Elegimos $\\delta = \\frac{\\varepsilon}{3} > 0$. Si $1 < x < 1 + \\delta$, entonces $x > 1$ (luego $f(x) = 3x - 5$) y $0 < x - 1 < \\delta$:',
            formulaKatex:
              '|f(x) - (-2)| = |(3x - 5) + 2| = |3x - 3| = 3(x - 1) < 3\\delta = 3\\left(\\frac{\\varepsilon}{3}\\right) = \\varepsilon \\; \\blacksquare',
            resultKatex: '\\delta_+ = \\frac{\\varepsilon}{3}',
          },
          {
            stepNumber: 2,
            title: 'Demostración de $\\lim_{x \\to 1^-} f(x) = 1$',
            explanation:
              'Sea $\\varepsilon > 0$ arbitrario. Elegimos $\\delta = \\frac{\\varepsilon}{2} > 0$. Si $1 - \\delta < x < 1$, entonces $x < 1$ (luego $f(x) = -2x + 3$) y $0 < 1 - x < \\delta$:',
            formulaKatex:
              '|f(x) - 1| = |(-2x + 3) - 1| = |-2x + 2| = 2|x - 1| = 2(1 - x) < 2\\delta = 2\\left(\\frac{\\varepsilon}{2}\\right) = \\varepsilon \\; \\blacksquare',
            resultKatex: '\\delta_- = \\frac{\\varepsilon}{2}',
            keyTakeaway:
              'En cada límite lateral trabaja únicamente la rama definida en ese semientorno, por lo que no se usa valor absoluto completo $|x - 1| < \\delta$ sino $1 < x < 1+\\delta$ o $1-\\delta < x < 1$.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definiciones Formales de Límites Laterales',
      formula: 'L^+ = \\lim_{x\\to a^+} f(x) \\; (a < x < a+\\delta) \\quad ; \\quad L^- = \\lim_{x\\to a^-} f(x) \\; (a-\\delta < x < a)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 4 de 26',
    },
    examTraps: [
      {
        title: 'Invertir los signos de x - 1 y 1 - x al quitar el valor absoluto en (d)',
        mistakeType: 'Error de signo en módulo',
        explanation:
          'Cuando $x < 1$, $x - 1 < 0$, así que $|x - 1| = 1 - x$, no $x - 1$.',
      },
      {
        title: 'Escribir 1 ≤ x < 1 + δ en la definición del límite por derecha',
        mistakeType: 'Inclusión indebida del punto',
        explanation:
          'El límite lateral también excluye al punto $x = 1$: siempre es desigualdad estricta $1 < x < 1 + \\delta$.',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I — UTN FRBA',
      role: 'U.D.B. Matemática',
      text: 'Este formato completo (graficar, hallar laterales, formalizar y demostrar por definición) es clásico de primeros parciales para evaluar comprensión de límites laterales.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp2-11',
        author: 'Solange V.',
        university: 'UTN FRBA',
        timeAgo: 'hace 2 días',
        question: '¿En 11 b2) no importa que $x \\le 1$ incluya al $1$ en la rama $-2x + 3$?',
        votes: 11,
        answers: [
          {
            author: 'Prof. Silvina C.',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Exacto: en $\\lim_{x\\to 1^-} f(x)$ solo miramos $x < 1$. Que $f(1) = 1$ coincida con $L^- = 1$ solo nos dice además que la función es continua por izquierda, pero el límite lateral sería igualmente $1$ aunque $f(1)$ valiera otro número.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'b1) lím_{x→1⁺} f(x) = -2; b2) lím_{x→1⁻} f(x) = 1 (luego no existe lím_{x→1} f(x)); d) demostrados con δ₊ = ε/3 y δ₋ = ε/2.',
      katex:
        '\\lim_{x\\to 1^+} f(x) = -2 \\; (\\delta_+ = \\tfrac{\\varepsilon}{3}) \\quad ; \\quad \\lim_{x\\to 1^-} f(x) = 1 \\; (\\delta_- = \\tfrac{\\varepsilon}{2})',
    },
  },
];
