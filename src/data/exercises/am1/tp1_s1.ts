import { Exercise } from '@/types/exercise';

export const AM1_TP1_S1_EXERCISES: Exercise[] = [
  // =========================================================================
  // PROBLEMA 1: FUNCIONES HIPERBÓLICAS E INVERSAS
  // =========================================================================
  {
    id: 'am1-tp1-01',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 1,
    title: 'Problema 1: Funciones Hiperbólicas, Identidad Fundamental e Inversas',
    shortTitle: 'Hiperbólicas: dominio, identidad e inversas',
    shortSummary:
      'Analizar dominio, ceros, paridad y gráfica de senh(x), cosh(x) y tgh(x); demostrar cosh²(x) − senh²(x) = 1 y deducir sus funciones inversas.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 1 (Práctica 1)',
    difficulty: 'Intermedio',
    tags: ['Funciones Hiperbólicas', 'Paridad', 'Identidad Hiperbólica', 'Función Inversa'],
    statement: `Sean las funciones: $f(x) = \\senh(x)$ (seno hiperbólico de $x$), $g(x) = \\cosh(x)$ (coseno hiperbólico de $x$) y $h(x) = \\tgh(x)$ (tangente hiperbólica de $x$), se pide:

a) Obtener los correspondientes dominios. Analizar la existencia de ceros en cada una y determinar su paridad. Realizar una gráfica aproximada de cada una de ellas.

b) Demostrar que: $\\cosh^2(x) - \\senh^2(x) = 1$ para todo valor de $x$.

c) Analizar si son, o no, biyectivas. En el caso de no serlo efectuar las restricciones necesarias para obtener la función inversa de cada una de ellas y determinar dichas funciones inversas.`,
    initialData: [
      {
        label: 'Seno hiperbólico',
        symbol: 'f(x) = \\senh(x)',
        value: '\\frac{e^x - e^{-x}}{2}',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Definición exponencial oficial de la parte impar de $e^x$; permite hallar dominio, ceros, paridad e inversa algebraicamente.',
        mentionInStatement: 'f(x) = \\senh(x)',
      },
      {
        label: 'Coseno hiperbólico',
        symbol: 'g(x) = \\cosh(x)',
        value: '\\frac{e^x + e^{-x}}{2}',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Definición exponencial de la parte par de $e^x$; como suma de exponenciales positivas resulta siempre mayor o igual que $1$.',
        mentionInStatement: 'g(x) = \\cosh(x)',
      },
      {
        label: 'Tangente hiperbólica',
        symbol: 'h(x) = \\tgh(x)',
        value: '\\frac{\\senh(x)}{\\cosh(x)}',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'Cociente entre seno y coseno hiperbólicos; su denominador nunca se anula y sus valores quedan acotados en $(-1; 1)$.',
        mentionInStatement: 'h(x) = \\tgh(x)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Funciones Hiperbólicas y Asíntotas de tgh(x)',
      subtitle: 'Comparación de senh(x), cosh(x) y tgh(x) en el plano real',
      xLabel: 'x',
      yLabel: 'y',
      xRange: [-3.5, 3.5],
      yRange: [-4, 4],
      probeInitial: 1,
      curves: [
        {
          id: 'sinh',
          label: 'f(x) = senh(x)',
          expr: 'sinh(x)',
          color: '#38bdf8',
          lineWidth: 2.5,
        },
        {
          id: 'cosh',
          label: 'g(x) = cosh(x)',
          expr: 'cosh(x)',
          color: '#34d399',
          lineWidth: 2.5,
        },
        {
          id: 'tanh',
          label: 'h(x) = tgh(x)',
          expr: 'tanh(x)',
          color: '#c084fc',
          lineWidth: 2.5,
        },
      ],
      asymptotes: [
        { type: 'horizontal', value: 1, label: 'y = 1', color: '#f472b6' },
        { type: 'horizontal', value: -1, label: 'y = -1', color: '#f472b6' },
      ],
      points: [
        { x: 0, y: 0, label: '(0; 0)', style: 'closed', color: '#38bdf8' },
        { x: 0, y: 1, label: '(0; 1) mín. cosh', style: 'critical', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Análisis algebraico de las funciones hiperbólicas a partir de sus definiciones exponenciales: dominio, raíces, simetría (paridad), identidad fundamental y resolución de ecuaciones cuadráticas en $e^x$ para invertirlas.',
      referenceSystem:
        'Plano cartesiano real $\\R^2$ sin unidades físicas; utilizamos la positividad estricta de la exponencial ($e^x > 0$ para todo $x \\in \\R$) y las propiedades de monotonía de $e^x$ y $\\ln(u)$.',
      roadmap:
        'Escribir definiciones exponenciales $\\to$ analizar dominio, ceros y paridad $\\to$ demostrar $\\cosh^2(x) - \\senh^2(x) = 1$ $\\to$ verificar biyectividad o restringir $\\Dom$ e $\\Imf$ $\\to$ despejar $x$ en función de $y$ mediante $e^{2x} + b e^x + c = 0$.',
    },
    glossary: [
      {
        symbol: '\\argsh(x)',
        name: 'Argumento seno hiperbólico',
        description: 'Inversa de senh(x) definida en todo R, expresada logarítmicamente.',
        value: '\\ln(x + \\sqrt{x^2 + 1})',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\argch(x)',
        name: 'Argumento coseno hiperbólico',
        description: 'Inversa de la restricción no negativa de cosh(x), con dominio [1; +∞).',
        value: '\\ln(x + \\sqrt{x^2 - 1})',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: '\\argth(x)',
        name: 'Argumento tangente hiperbólica',
        description: 'Inversa de tgh(x) con dominio abierto (-1; 1).',
        value: '\\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Dominios, Ceros, Paridad y Gráfica Aproximada',
        questionPrompt:
          'Obtener los dominios, analizar los ceros, determinar la paridad y describir las gráficas de senh(x), cosh(x) y tgh(x).',
        steps: [
          {
            stepNumber: 1,
            title: 'Definiciones Exponenciales y Dominios',
            explanation:
              'La función exponencial $e^x$ está definida y es estrictamente positiva para todo $x \\in \\R$. Por lo tanto, $\\senh(x)$ y $\\cosh(x)$ existen para todo real, y como $\\cosh(x) = \\frac{e^x + e^{-x}}{2} > 0$ nunca se anula, el cociente $\\tgh(x)$ tampoco presenta restricciones de denominador:',
            formulaKatex:
              '\\senh(x) = \\frac{e^x - e^{-x}}{2} \\; ; \\quad \\cosh(x) = \\frac{e^x + e^{-x}}{2} \\; ; \\quad \\tgh(x) = \\frac{e^x - e^{-x}}{e^x + e^{-x}}',
            resultKatex: '\\Dom(f) = \\R \\quad ; \\quad \\Dom(g) = \\R \\quad ; \\quad \\Dom(h) = \\R',
          },
          {
            stepNumber: 2,
            title: 'Existencia de Ceros',
            explanation:
              'Igualamos cada función a cero aprovechando que $e^x > 0$ para todo $x \\in \\R$ y que $e^{2x} = 1 \\iff 2x = 0 \\iff x = 0$:',
            formulaKatex:
              '\\begin{aligned} \\senh(x) = 0 &\\iff e^x - e^{-x} = 0 \\iff e^{2x} = 1 \\iff x = 0 \\\\ \\cosh(x) = 0 &\\iff e^x + e^{-x} = 0 \\quad (\\text{imposible pues } e^x > 0 \\text{ y } e^{-x} > 0) \\\\ \\tgh(x) = 0 &\\iff \\frac{\\senh(x)}{\\cosh(x)} = 0 \\iff \\senh(x) = 0 \\iff x = 0 \\end{aligned}',
            resultKatex: 'C^0_f = \\{0\\} \\quad ; \\quad C^0_g = \\emptyset \\quad ; \\quad C^0_h = \\{0\\}',
          },
          {
            stepNumber: 3,
            title: 'Análisis de Paridad',
            explanation:
              'Los tres dominios son simétricos respecto del origen ($x \\in \\R \\iff -x \\in \\R$). Evaluamos en $-x$:',
            formulaKatex:
              '\\begin{aligned} f(-x) &= \\frac{e^{-x} - e^x}{2} = -\\frac{e^x - e^{-x}}{2} = -f(x) &&\\implies \\text{impar} \\\\ g(-x) &= \\frac{e^{-x} + e^x}{2} = \\frac{e^x + e^{-x}}{2} = g(x) &&\\implies \\text{par} \\\\ h(-x) &= \\frac{\\senh(-x)}{\\cosh(-x)} = \\frac{-\\senh(x)}{\\cosh(x)} = -h(x) &&\\implies \\text{impar} \\end{aligned}',
            resultKatex: '\\senh(x) \\text{ impar} \\; ; \\quad \\cosh(x) \\text{ par} \\; ; \\quad \\tgh(x) \\text{ impar}',
          },
          {
            stepNumber: 4,
            title: 'Gráfica Aproximada y Recorridos',
            explanation:
              'Para el trazado aproximado analizamos valores clave y acotaciones: $\\senh(0)=0$ crece sin cota hacia $\\pm\\infty$ con simetría central; $\\cosh(x) = \\frac{e^x+e^{-x}}{2} \\ge 1$ (ya que $(e^{x/2}-e^{-x/2})^2 \\ge 0 \\iff e^x+e^{-x} \\ge 2$) alcanza su mínimo en $(0; 1)$ con simetría axial respecto del eje $y$; finalmente $\\tgh(x) = 1 - \\frac{2}{e^{2x}+1}$ pasa por $(0;0)$, crece entre $-1$ y $1$, y se aproxima indefinidamente a las rectas horizontales $y = 1$ (para $x$ grande positivo) e $y = -1$ (para $x$ grande negativo):',
            formulaKatex:
              '\\Imf(\\senh) = \\R \\quad ; \\quad \\Imf(\\cosh) = [1; +\\infty) \\quad ; \\quad \\Imf(\\tgh) = (-1; 1)',
            resultKatex:
              '\\text{Valores guía: } \\senh(\\pm 1) \\approx \\pm 1{,}18 \\; ; \\quad \\cosh(0)=1, \\; \\cosh(\\pm 1) \\approx 1{,}54 \\; ; \\quad \\tgh(\\pm 1) \\approx \\pm 0{,}76',
            keyTakeaway:
              'Aunque tienen nombres análogos a las trigonométricas, las funciones hiperbólicas no son periódicas: senh y cosh no están acotadas superiormente, y tgh vive estrictamente entre −1 y 1.',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Demostración de la Identidad Fundamental Hiperbólica',
        questionPrompt: 'Demostrar que cosh²(x) − senh²(x) = 1 para todo x ∈ R.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desarrollo por Definición Exponencial',
            explanation:
              'Sustituimos $\\cosh(x)$ y $\\senh(x)$ por sus expresiones exponenciales y desarrollamos ambos cuadrados:',
            formulaKatex:
              '\\cosh^2(x) - \\senh^2(x) = \\left(\\frac{e^x + e^{-x}}{2}\\right)^2 - \\left(\\frac{e^x - e^{-x}}{2}\\right)^2',
            substitutionKatex:
              '= \\frac{e^{2x} + 2 e^x e^{-x} + e^{-2x}}{4} - \\frac{e^{2x} - 2 e^x e^{-x} + e^{-2x}}{4} = \\frac{(e^{2x} + 2 + e^{-2x}) - (e^{2x} - 2 + e^{-2x})}{4}',
            resultKatex: '\\cosh^2(x) - \\senh^2(x) = \\frac{4}{4} = 1 \\quad \\forall x \\in \\R',
            didacticNotes: [
              'Verificación rápida por diferencia de cuadrados: $(\\cosh x + \\senh x)(\\cosh x - \\senh x) = e^x \\cdot e^{-x} = e^0 = 1$.',
              'Geométricamente, el punto $(x_0; y_0) = (\\cosh t; \\senh t)$ recorre la rama derecha de la hipérbola equilátera $x^2 - y^2 = 1$, de allí el nombre de funciones hiperbólicas.',
            ],
          },
        ],
      },
      {
        letter: 'c',
        title: 'Biyectividad, Restricciones y Funciones Inversas',
        questionPrompt:
          'Analizar biyectividad, restringir dominio/codominio cuando sea necesario y hallar las expresiones logarítmicas de las inversas.',
        steps: [
          {
            stepNumber: 1,
            title: 'Inversa de f(x) = senh(x)',
            explanation:
              'Si $x_1 < x_2$, como $e^x$ es estrictamente creciente y $e^{-x}$ estrictamente decreciente, resulta $e^{x_1} < e^{x_2}$ y $-e^{-x_1} < -e^{-x_2}$, luego $\\senh(x_1) < \\senh(x_2)$: es inyectiva en $\\R$. Como además $\\Imf(f) = \\R$, $f: \\R \\to \\R$ es biyectiva sin restricciones. Para hallar $f^{-1}$, planteamos $y = \\senh(x)$ y resolvemos en $u = e^x > 0$:',
            formulaKatex:
              'y = \\frac{e^x - e^{-x}}{2} \\implies 2y = e^x - \\frac{1}{e^x} \\implies e^{2x} - 2y\\,e^x - 1 = 0',
            substitutionKatex:
              'e^x = \\frac{2y \\pm \\sqrt{4y^2 + 4}}{2} = y \\pm \\sqrt{y^2 + 1} \\quad (\\text{descartamos } y - \\sqrt{y^2+1} < 0 \\text{ pues } e^x > 0)',
            resultKatex:
              'f^{-1}: \\R \\to \\R \\; / \\; f^{-1}(x) = \\argsh(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)',
          },
          {
            stepNumber: 2,
            title: 'Restricción e Inversa de g(x) = cosh(x)',
            explanation:
              'Como $\\cosh(-x) = \\cosh(x)$, $g$ no es inyectiva en $\\R$; además $\\Imf(g) = [1; +\\infty) \\ne \\R$. Restringimos $g^*: [0; +\\infty) \\to [1; +\\infty)$: en $[0; +\\infty)$ se tiene $\\senh(x) \\ge 0$ estrictamente creciente y $\\cosh(x) = \\sqrt{1 + \\senh^2(x)}$ resulta estrictamente creciente, por lo que $g^*$ es biyectiva. Despejamos $x \\ge 0$ en $y = \\cosh(x)$ ($y \\ge 1$):',
            formulaKatex:
              'y = \\frac{e^x + e^{-x}}{2} \\implies e^{2x} - 2y\\,e^x + 1 = 0 \\implies e^x = y \\pm \\sqrt{y^2 - 1}',
            substitutionKatex:
              'x \\ge 0 \\iff e^x \\ge 1 \\; ; \\quad \\text{como } y + \\sqrt{y^2-1} \\ge 1 \\text{ y } y - \\sqrt{y^2-1} = \\frac{1}{y + \\sqrt{y^2-1}} \\le 1, \\text{ elegimos } (+)',
            resultKatex:
              '(g^*)^{-1}: [1; +\\infty) \\to [0; +\\infty) \\; / \\; (g^*)^{-1}(x) = \\argch(x) = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)',
            didacticNotes: [
              'Nota sobre la guía impresa: en la sección de respuestas de la guía figura erróneamente la llave de conjunto "{0; +∞)" para el codominio de argch(x); el codominio correcto es el intervalo semiabierto [0; +∞).',
            ],
          },
          {
            stepNumber: 3,
            title: 'Restricción e Inversa de h(x) = tgh(x)',
            explanation:
              'Escribiendo $\\tgh(x) = \\frac{e^{2x}-1}{e^{2x}+1} = 1 - \\frac{2}{e^{2x}+1}$, si $x_1 < x_2$ entonces $e^{2x_1}+1 < e^{2x_2}+1$, luego $\\frac{2}{e^{2x_1}+1} > \\frac{2}{e^{2x_2}+1}$ y así $\\tgh(x_1) < \\tgh(x_2)$: es inyectiva en $\\R$. Como $\\frac{2}{e^{2x}+1} \\in (0; 2)$, su imagen es $(-1; 1) \\ne \\R$. Restringimos el codominio a $h^*: \\R \\to (-1; 1)$ para que sea biyectiva y despejamos $x$:',
            formulaKatex:
              'y = \\frac{e^{2x} - 1}{e^{2x} + 1} \\implies y\\,e^{2x} + y = e^{2x} - 1 \\implies e^{2x}(1 - y) = 1 + y',
            substitutionKatex:
              'e^{2x} = \\frac{1 + y}{1 - y} > 0 \\; (\\text{válido } \\forall y \\in (-1; 1)) \\implies 2x = \\ln\\left(\\frac{1 + y}{1 - y}\\right)',
            resultKatex:
              '(h^*)^{-1}: (-1; 1) \\to \\R \\; / \\; (h^*)^{-1}(x) = \\argth(x) = \\frac{1}{2}\\ln\\left(\\frac{1 + x}{1 - x}\\right)',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Funciones Hiperbólicas, Identidad e Inversas Logarítmicas',
      formula:
        '\\cosh^2(x) - \\senh^2(x) = 1 \\quad ; \\quad \\argsh(x) = \\ln(x + \\sqrt{x^2+1}) \\quad ; \\quad \\argth(x) = \\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Invertir cosh(x) sin restringir el dominio',
        explanation:
          'Como $\\cosh(x)$ es par, existen dos valores opuestos de $x$ para cada $y > 1$. Sin restringir el dominio a $[0; +\\infty)$, la relación inversa no es función; la raíz negativa $\\ln(x - \\sqrt{x^2-1}) = -\\ln(x + \\sqrt{x^2-1})$ corresponde a la rama $x \\le 0$.',
        mistakeType: 'Error de Biyectividad',
      },
      {
        title: 'Olvidar el factor 1/2 en argth(x) o confundir el dominio (-1; 1)',
        explanation:
          'Al despejar $e^{2x} = \\frac{1+y}{1-y}$, el logaritmo entrega $2x$, no $x$. Además el cociente dentro del logaritmo exige $\\frac{1+x}{1-x} > 0$, es decir $-1 < x < 1$ (extremos excluidos).',
        mistakeType: 'Error Algebraico / de Dominio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Para demostrar monotonía o invertir funciones hiperbólicas en el TP 1 trabajen exclusivamente con la definición exponencial y la ecuación cuadrática en $e^x$. Recuerden siempre verificar por qué se descarta una de las dos raíces de la cuadrática.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-01',
        author: 'Martín G. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question:
          '¿Por qué en $\\argch(x)$ no podemos usar el signo menos $\\ln(x - \\sqrt{x^2 - 1})$ si también es positivo dentro del logaritmo?',
        votes: 19,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque $x - \\sqrt{x^2 - 1} = \\frac{1}{x + \\sqrt{x^2 - 1}} \\in (0; 1]$ para $x \\ge 1$, cuyo logaritmo es $\\le 0$. Como elegimos la restricción canónica $x \\ge 0$ (donde $e^x \\ge 1$), debemos quedarnos con el signo $+$.',
            votes: 24,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) Dominios $\\R$; $C^0(\\senh)=C^0(\\tgh)=\\{0\\}$ (impares), $C^0(\\cosh)=\\emptyset$ (par). b) $\\cosh^2(x)-\\senh^2(x)=1$. c) $\\argsh(x)=\\ln(x+\\sqrt{x^2+1})$ en $\\R$; $\\argch(x)=\\ln(x+\\sqrt{x^2-1})$ de $[1;+\\infty)\\to[0;+\\infty)$; $\\argth(x)=\\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right)$ de $(-1;1)\\to\\R$.',
      katex:
        'f^{-1}(x) = \\ln(x+\\sqrt{x^2+1}) \\; ; \\quad (g^*)^{-1}(x) = \\ln(x+\\sqrt{x^2-1}) \\; ; \\quad (h^*)^{-1}(x) = \\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right)',
    },
    linearResolution: {
      subtitle: 'Funciones hiperbólicas: definiciones exponenciales, identidad fundamental e inversas',
      overviewLegend: [
        { color: 'blue', label: '$f(x) = \\senh(x)$ e inversa $\\argsh(x)$' },
        { color: 'emerald', label: '$g(x) = \\cosh(x)$ e inversa $\\argch(x)$' },
        { color: 'purple', label: '$h(x) = \\tgh(x)$ e inversa $\\argth(x)$' },
        { color: 'amber', label: 'Operación en ambos miembros / términos cruzados' },
        { color: 'red', label: 'Ramas descartadas o restricciones necesarias' },
      ],
      incisos: [
        {
          letter: 'a',
          title: 'Dominios, ceros, paridad y gráfica aproximada',
          statementPrompt:
            'Obtener los dominios, analizar la existencia de ceros, determinar la paridad y describir las gráficas aproximadas de $f(x) = \\senh(x)$, $g(x) = \\cosh(x)$ y $h(x) = \\tgh(x)$.',
          colorLegend: [
            { color: 'blue', label: '$f(x) = \\senh(x) = \\frac{e^x - e^{-x}}{2}$' },
            { color: 'emerald', label: '$g(x) = \\cosh(x) = \\frac{e^x + e^{-x}}{2}$' },
            { color: 'purple', label: '$h(x) = \\tgh(x) = \\frac{\\senh(x)}{\\cosh(x)}$' },
            { color: 'amber', label: 'Operación aplicada en ambos miembros / positividad $e^x > 0$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Las funciones y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Las funciones hiperbólicas se definen a partir de la exponencial $e^x$. Antes de operar, tené siempre presente un dato clave: **para todo número real $x$, se cumple $e^x > 0$** (nunca vale cero ni es negativa).',
                },
                {
                  kind: 'math',
                  katex:
                    '\\cBlue{\\senh(x) = \\frac{e^x - e^{-x}}{2}} \\quad ; \\quad \\cEmerald{\\cosh(x) = \\frac{e^x + e^{-x}}{2}} \\quad ; \\quad \\cPurple{\\tgh(x) = \\frac{\\senh(x)}{\\cosh(x)} = \\frac{e^x - e^{-x}}{e^x + e^{-x}}}',
                },
                {
                  kind: 'planList',
                  intro: 'Qué vamos a hallar en este inciso:',
                  items: [
                    'Determinar los dominios revisando si algún denominador puede valer cero.',
                    'Igualar cada función a $0$ para encontrar sus ceros.',
                    'Evaluar cada función en $-x$ para decidir su paridad.',
                    'Ver las cotas, imágenes y puntos guía para trazar las gráficas.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '**Exponencial real:** $\\Dom(e^x) = \\R$, $\\cAmber{e^x > 0}$ para todo $x \\in \\R$, $e^{-x} = \\frac{1}{e^x}$ y $e^x \\cdot e^x = e^{2x}$.',
                    '**Logaritmo natural:** $\\ln(e^u) = u$ y $\\ln(1) = 0$.',
                    '**Paridad:** en un dominio simétrico respecto de $0$, $F$ es **par** si $F(-x) = F(x)$ e **impar** si $F(-x) = -F(x)$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Obtención de los dominios',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Tanto $e^x$ como $e^{-x} = \\frac{1}{e^x}$ existen para todo $x \\in \\R$. En $\\cBlue{\\senh(x)}$ y $\\cEmerald{\\cosh(x)}$ solo dividimos por $2$, así que están definidas en toda la recta real:',
                },
                {
                  kind: 'math',
                  katex: '\\Dom(\\cBlue{\\senh}) = \\R \\qquad ; \\qquad \\Dom(\\cEmerald{\\cosh}) = \\R',
                },
                {
                  kind: 'prose',
                  text: 'En $\\cPurple{\\tgh(x)} = \\frac{\\cBlue{\\senh(x)}}{\\cEmerald{\\cosh(x)}}$, revisamos si el denominador puede anularse. Como $\\cAmber{e^x > 0}$ y $\\cAmber{e^{-x} > 0}$ para todo $x$, su suma nunca vale cero:',
                },
                {
                  kind: 'math',
                  katex: '\\cEmerald{\\cosh(x)} = \\frac{\\cAmber{e^x} + \\cAmber{e^{-x}}}{2} > 0 \\quad \\forall x \\in \\R \\quad \\implies \\quad \\cEmerald{\\cosh(x)} \\ne 0',
                },
                {
                  kind: 'prose',
                  text: 'Al no anularse nunca el denominador, la tangente hiperbólica también está definida en toda la recta real:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\Dom(f) = \\R \\quad ; \\quad \\Dom(g) = \\R \\quad ; \\quad \\Dom(h) = \\R}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Existencia de ceros',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Ceros de $f(x) = \\senh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Igualamos $\\cBlue{\\senh(x)}$ a cero y multiplicamos los dos lados por $\\cAmber{2}$:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{e^x - e^{-x}}{2} = 0 \\quad \\implies \\quad \\frac{e^x - e^{-x}}{\\cancel{2}} \\cdot \\cAmber{\\cancel{2}} = 0 \\cdot \\cAmber{2} \\quad \\implies \\quad e^x - e^{-x} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Escribimos $e^{-x} = \\frac{1}{e^x}$ y multiplicamos los dos lados por $\\cAmber{e^x}$ (como $\\cAmber{e^x > 0}$, no es cero):',
                },
                {
                  kind: 'math',
                  katex: '\\left(e^x - \\frac{1}{e^x}\\right) \\cdot \\cAmber{e^x} = 0 \\cdot \\cAmber{e^x}',
                },
                {
                  kind: 'math',
                  katex: 'e^x \\cdot \\cAmber{e^x} - \\frac{1}{\\cancel{e^x}} \\cdot \\cAmber{\\cancel{e^x}} = 0 \\quad \\implies \\quad e^{x+x} - 1 = 0 \\quad \\implies \\quad e^{2x} - 1 = 0',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos $\\cAmber{1}$ en los dos lados y cancelamos:',
                },
                {
                  kind: 'math',
                  katex: 'e^{2x} - 1 \\cAmber{+ 1} = 0 \\cAmber{+ 1} \\quad \\implies \\quad e^{2x} - \\cancel{1} + \\cancel{\\cAmber{1}} = 1 \\quad \\implies \\quad e^{2x} = 1',
                },
                {
                  kind: 'prose',
                  text: 'Aplicamos logaritmo natural $\\cAmber{\\ln}$ en los dos lados (ambos son positivos), bajamos el exponente y dividimos por $\\cAmber{2}$:',
                },
                {
                  kind: 'math',
                  katex: '\\cAmber{\\ln}(e^{2x}) = \\cAmber{\\ln}(1) \\quad \\implies \\quad 2x \\cdot \\ln(e) = 0 \\quad \\implies \\quad 2x \\cdot 1 = 0 \\quad \\implies \\quad 2x = 0',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cancel{2}x}{\\cancel{\\cAmber{2}}} = \\frac{0}{\\cAmber{2}} \\quad \\implies \\quad \\boxed{x = 0}',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Ceros de $g(x) = \\cosh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Igualamos $\\cEmerald{\\cosh(x)}$ a cero y multiplicamos los dos lados por $\\cAmber{2}$:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{e^x + e^{-x}}{2} = 0 \\quad \\implies \\quad \\frac{e^x + e^{-x}}{\\cancel{2}} \\cdot \\cAmber{\\cancel{2}} = 0 \\cdot \\cAmber{2} \\quad \\implies \\quad \\cAmber{e^x} + \\cAmber{e^{-x}} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Como $\\cAmber{e^x > 0}$ y $\\cAmber{e^{-x} > 0}$ para todo $x \\in \\R$, su suma es siempre positiva y nunca puede dar $0$. No tiene ceros reales:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{C^0_g = \\emptyset}',
                },
                {
                  kind: 'subhead',
                  title: '2.3 · Ceros de $h(x) = \\tgh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos los dos lados de $\\frac{\\cBlue{\\senh(x)}}{\\cEmerald{\\cosh(x)}} = 0$ por $\\cAmber{\\cosh(x)}$ (como $\\cEmerald{\\cosh(x)} > 0$, no es cero):',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cBlue{\\senh(x)}}{\\cancel{\\cEmerald{\\cosh(x)}}} \\cdot \\cAmber{\\cancel{\\cosh(x)}} = 0 \\cdot \\cAmber{\\cosh(x)} \\quad \\implies \\quad \\cBlue{\\senh(x)} = 0 \\quad \\Longleftrightarrow \\quad \\boxed{x = 0}',
                },
                {
                  kind: 'prose',
                  text: 'Concluimos entonces: $C^0_f = \\{0\\}$, $C^0_g = \\emptyset$ y $C^0_h = \\{0\\}$.',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Análisis de paridad',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Los tres dominios son $\\R$, que es simétrico respecto de $0$ ($x \\in \\R \\iff -x \\in \\R$). Reemplazamos $x$ por $-x$ en cada definición:',
                },
                {
                  kind: 'subhead',
                  title: '3.1 · Paridad de $\\senh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos en $-x$ y sacamos factor común $-1$ en el numerador:',
                },
                {
                  kind: 'math',
                  katex: 'f(-x) = \\frac{e^{-x} - e^{-(-x)}}{2} = \\frac{e^{-x} - e^{+x}}{2} = \\frac{-e^x + e^{-x}}{2} = \\frac{-(e^x - e^{-x})}{2} = -\\frac{e^x - e^{-x}}{2} = -f(x)',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cBlue{\\senh(x)} \\text{ es impar}}',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Paridad de $\\cosh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos en $-x$ y reordenamos la suma en el numerador:',
                },
                {
                  kind: 'math',
                  katex: 'g(-x) = \\frac{e^{-x} + e^{-(-x)}}{2} = \\frac{e^{-x} + e^{+x}}{2} = \\frac{e^x + e^{-x}}{2} = g(x)',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cEmerald{\\cosh(x)} \\text{ es par}}',
                },
                {
                  kind: 'subhead',
                  title: '3.3 · Paridad de $\\tgh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Usamos el cociente entre $\\cBlue{f(-x) = -f(x)}$ y $\\cEmerald{g(-x) = g(x)}$ aplicando regla de signos $\\frac{-A}{+B} = -\\frac{A}{B}$:',
                },
                {
                  kind: 'math',
                  katex: 'h(-x) = \\frac{f(-x)}{g(-x)} = \\frac{-f(x)}{g(x)} = -\\frac{f(x)}{g(x)} = -h(x) \\quad \\implies \\quad \\boxed{\\cPurple{\\tgh(x)} \\text{ es impar}}',
                },
              ],
            },
            {
              stepNumber: 4,
              title: 'Recorridos, valores guía y gráfica aproximada',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Con los ceros, la paridad y las cotas algebraicas (visibles en el gráfico interactivo de arriba), analizamos cada trazo por separado:',
                },
                {
                  kind: 'subhead',
                  title: '4.1 · Comportamiento e imagen de $f(x) = \\senh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Evaluamos en el origen $x = 0$:',
                },
                {
                  kind: 'math',
                  katex: '\\cBlue{\\senh(0)} = \\frac{e^0 - e^0}{2} = \\frac{1 - 1}{2} = \\frac{0}{2} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Tiene simetría central respecto del origen (impar), crece sin cota cuando $x$ crece y decrece sin cota para $x < 0$. Puntos guía: $\\senh(\\pm 1) \\approx \\pm 1{,}18$. Su imagen es $\\Imf(f) = \\R$.',
                },
                {
                  kind: 'subhead',
                  title: '4.2 · Cota mínima e imagen de $g(x) = \\cosh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'En $x = 0$ vale:',
                },
                {
                  kind: 'math',
                  katex: '\\cEmerald{\\cosh(0)} = \\frac{e^0 + e^0}{2} = \\frac{1 + 1}{2} = \\frac{\\cancel{2}}{\\cancel{2}} = 1',
                },
                {
                  kind: 'prose',
                  text: 'Probamos que $\\cosh(x) \\ge 1$ para todo $x$ partiendo del cuadrado $(e^{x/2} - e^{-x/2})^2 \\ge 0$:',
                },
                {
                  kind: 'math',
                  katex: '(e^{x/2})^2 - 2 e^{x/2} e^{-x/2} + (e^{-x/2})^2 \\ge 0 \\implies e^x - 2 e^0 + e^{-x} \\ge 0 \\implies e^x + e^{-x} - 2 \\ge 0 \\implies e^x + e^{-x} \\ge 2 \\implies \\frac{e^x + e^{-x}}{2} \\ge \\frac{\\cancel{2}}{\\cancel{2}} = 1',
                },
                {
                  kind: 'prose',
                  text: 'Es simétrica respecto del eje $y$ (par), con mínimo en $(0; 1)$ y puntos guía $\\cosh(\\pm 1) \\approx 1{,}54$. Su imagen es $\\Imf(g) = [1; +\\infty)$.',
                },
                {
                  kind: 'subhead',
                  title: '4.3 · Acotación e imagen de $h(x) = \\tgh(x)$',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos numerador y denominador por $\\frac{e^x}{e^x}$ y separamos un entero:',
                },
                {
                  kind: 'math',
                  katex: '\\cPurple{\\tgh(x)} = \\frac{(e^x - e^{-x})e^x}{(e^x + e^{-x})e^x} = \\frac{e^{2x} - e^0}{e^{2x} + e^0} = \\frac{e^{2x} - 1}{e^{2x} + 1} = \\frac{(e^{2x} + 1) - 2}{e^{2x} + 1} = \\frac{\\cancel{e^{2x} + 1}}{\\cancel{e^{2x} + 1}} - \\frac{2}{e^{2x} + 1} = 1 - \\frac{2}{e^{2x} + 1}',
                },
                {
                  kind: 'prose',
                  text: 'Como $e^{2x} > 0$, vamos acotando paso por paso:',
                },
                {
                  kind: 'math',
                  katex: 'e^{2x} + 1 > 1 \\implies 0 < \\frac{1}{e^{2x} + 1} < 1 \\implies 0 < \\frac{2}{e^{2x} + 1} < 2 \\implies -2 < -\\frac{2}{e^{2x} + 1} < 0 \\implies 1 - 2 < 1 - \\frac{2}{e^{2x} + 1} < 1 - 0 \\implies -1 < \\cPurple{\\tgh(x)} < 1',
                },
                {
                  kind: 'prose',
                  text: 'Pasa por $(0; 0)$, vale $\\tgh(\\pm 1) \\approx \\pm 0{,}76$, y se acerca a $y = 1$ para $x$ grande positivo y a $y = -1$ para $x$ grande negativo sin tocarlos. Su imagen es $\\Imf(h) = (-1; 1)$.',
                },
                {
                  kind: 'callout',
                  title: '¿Por qué no son periódicas si se llaman "seno", "coseno" y "tangente"?',
                  text: 'Porque se definen con exponenciales reales ligadas a la hipérbola $x^2 - y^2 = 1$, no a la circunferencia $x^2 + y^2 = 1$. Por eso $\\senh$ y $\\cosh$ crecen indefinidamente y $\\tgh$ queda acotada entre $-1$ y $1$.',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Inciso a) completo: dominios $\\R$, ceros y paridad verificados',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso a)',
            lines: [
              { color: 'blue', text: '$\\senh(x)$: $\\Dom = \\R$, $C^0 = \\{0\\}$, **impar**, $\\Imf = \\R$' },
              { color: 'emerald', text: '$\\cosh(x)$: $\\Dom = \\R$, $C^0 = \\emptyset$, **par**, $\\Imf = [1; +\\infty)$' },
              { color: 'purple', text: '$\\tgh(x)$: $\\Dom = \\R$, $C^0 = \\{0\\}$, **impar**, $\\Imf = (-1; 1)$' },
            ],
          },
        },
        {
          letter: 'b',
          title: 'Demostración de cosh²(x) − senh²(x) = 1',
          statementPrompt: 'Demostrar que $\\cosh^2(x) - \\senh^2(x) = 1$ para todo valor de $x$.',
          colorLegend: [
            { color: 'emerald', label: 'Cuadrado de $\\cosh(x)$: $\\left(\\frac{e^x + e^{-x}}{2}\\right)^2$' },
            { color: 'blue', label: 'Cuadrado de $\\senh(x)$: $\\left(\\frac{e^x - e^{-x}}{2}\\right)^2$' },
            { color: 'amber', label: 'Términos cruzados ($+2e^x e^{-x} = +2$ y $-2e^x e^{-x} = -2$)' },
            { color: 'teal', label: 'Términos cuadráticos que se cancelan ($e^{2x}$ y $e^{-2x}$)' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'La identidad y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Queremos demostrar que, para cualquier número real $x \\in \\R$, la diferencia entre el cuadrado de $\\cEmerald{\\cosh(x)}$ y el cuadrado de $\\cBlue{\\senh(x)}$ siempre da exactamente $1$.',
                },
                {
                  kind: 'math',
                  katex: '\\cEmerald{\\cosh^2(x)} - \\cBlue{\\senh^2(x)} = 1 \\quad \\forall x \\in \\R',
                },
                {
                  kind: 'planList',
                  intro: 'Cómo lo vamos a demostrar:',
                  items: [
                    'Reemplazar $\\cEmerald{\\cosh(x)}$ y $\\cBlue{\\senh(x)}$ por sus definiciones exponenciales.',
                    'Desarrollar los cuadrados de ambos binomios.',
                    'Simplificar $(e^x)^2 = e^{2x}$, $(e^{-x})^2 = e^{-2x}$ y el producto $e^x \\cdot e^{-x} = 1$.',
                    'Restar con denominador común $4$ y cancelar los términos opuestos.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '**Cuadrado de un binomio:** $(a + b)^2 = a^2 + 2ab + b^2$ y $(a - b)^2 = a^2 - 2ab + b^2$.',
                    '**Propiedades de potencias:** $(e^x)^2 = e^{2x}$, $(e^{-x})^2 = e^{-2x}$, y $e^x \\cdot e^{-x} = 1$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Sustitución exponencial y desarrollo de ambos cuadrados',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Partimos del miembro izquierdo y sustituimos cada función por su definición exponencial:',
                },
                {
                  kind: 'math',
                  katex:
                    '\\cEmerald{\\cosh^2(x)} - \\cBlue{\\senh^2(x)} = \\cEmerald{\\left(\\frac{e^x + e^{-x}}{2}\\right)^2} - \\cBlue{\\left(\\frac{e^x - e^{-x}}{2}\\right)^2}',
                },
                {
                  kind: 'prose',
                  text: 'Distribuimos la potencia respecto de cada cociente $\\left(\\frac{A}{B}\\right)^2 = \\frac{A^2}{B^2}$ con $2^2 = 4$:',
                },
                {
                  kind: 'math',
                  katex: '= \\frac{(e^x + e^{-x})^2}{2^2} - \\frac{(e^x - e^{-x})^2}{2^2} = \\frac{(e^x + e^{-x})^2}{4} - \\frac{(e^x - e^{-x})^2}{4}',
                },
                {
                  kind: 'prose',
                  text: 'Desarrollamos ambos cuadrados usando $(a + b)^2 = a^2 + 2ab + b^2$ y $(a - b)^2 = a^2 - 2ab + b^2$:',
                },
                {
                  kind: 'math',
                  katex:
                    '= \\frac{\\cTeal{(e^x)^2} + \\cAmber{2 \\cdot e^x \\cdot e^{-x}} + \\cTeal{(e^{-x})^2}}{4} - \\frac{\\cTeal{(e^x)^2} - \\cAmber{2 \\cdot e^x \\cdot e^{-x}} + \\cTeal{(e^{-x})^2}}{4}',
                },
                {
                  kind: 'prose',
                  text: 'Calculamos cada potencia y el producto cruzado por separado:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{(e^x)^2} = e^{2x} \\quad ; \\quad \\cTeal{(e^{-x})^2} = e^{-2x} \\quad ; \\quad e^x \\cdot e^{-x} = e^{x - x} = e^0 = 1 \\implies \\cAmber{2 \\cdot e^x \\cdot e^{-x}} = 2 \\cdot 1 = \\cAmber{2}',
                },
                {
                  kind: 'prose',
                  text: 'Sustituimos estos valores en ambas fracciones:',
                },
                {
                  kind: 'math',
                  katex:
                    '= \\frac{\\cTeal{e^{2x}} + \\cAmber{2} + \\cTeal{e^{-2x}}}{4} - \\frac{\\cTeal{e^{2x}} - \\cAmber{2} + \\cTeal{e^{-2x}}}{4}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Resta de fracciones, distributiva, cancelación y conclusión',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Unimos las dos fracciones con denominador común $4$, dejando los numeradores entre paréntesis:',
                },
                {
                  kind: 'math',
                  katex:
                    '= \\frac{(\\cTeal{e^{2x}} + \\cAmber{2} + \\cTeal{e^{-2x}}) - (\\cTeal{e^{2x}} - \\cAmber{2} + \\cTeal{e^{-2x}})}{4}',
                },
                {
                  kind: 'prose',
                  text: 'Distribuimos el signo menos delante del segundo paréntesis:',
                },
                {
                  kind: 'math',
                  katex:
                    '= \\frac{\\cTeal{e^{2x}} + \\cAmber{2} + \\cTeal{e^{-2x}} - \\cTeal{e^{2x}} + \\cAmber{2} - \\cTeal{e^{-2x}}}{4}',
                },
                {
                  kind: 'prose',
                  text: 'Agrupamos y cancelamos los términos opuestos ($e^{2x} - e^{2x}$ y $e^{-2x} - e^{-2x}$):',
                },
                {
                  kind: 'math',
                  katex:
                    '= \\frac{\\cancel{\\cTeal{e^{2x}}} - \\cancel{\\cTeal{e^{2x}}} + \\cancel{\\cTeal{e^{-2x}}} - \\cancel{\\cTeal{e^{-2x}}} + \\cAmber{2} + \\cAmber{2}}{4}',
                },
                {
                  kind: 'prose',
                  text: 'Quedan únicamente los términos cruzados $\\cAmber{2 + 2 = 4}$, y simplificamos la fracción:',
                },
                {
                  kind: 'math',
                  katex: '= \\frac{\\cAmber{2} + \\cAmber{2}}{4} = \\frac{\\cancel{4}}{\\cancel{4}} = \\boxed{1}',
                },
                {
                  kind: 'callout',
                  title: 'Verificación rápida por diferencia de cuadrados',
                  text: 'También podés factorizar $A^2 - B^2 = (A + B)(A - B)$ calculando la suma y la resta por separado:',
                  katex: '\\cosh x + \\senh x = \\frac{e^x + \\cancel{e^{-x}} + e^x - \\cancel{e^{-x}}}{2} = \\frac{\\cancel{2}e^x}{\\cancel{2}} = e^x \\quad ; \\quad \\cosh x - \\senh x = \\frac{\\cancel{e^x} + e^{-x} - \\cancel{e^x} + e^{-x}}{2} = \\frac{\\cancel{2}e^{-x}}{\\cancel{2}} = e^{-x} \\quad ; \\quad (\\cosh x + \\senh x)(\\cosh x - \\senh x) = e^x \\cdot e^{-x} = e^{x - x} = e^0 = 1',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Identidad demostrada: $\\cosh^2(x) - \\senh^2(x) = 1$ para todo $x \\in \\R$',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso b)',
            lines: [
              { color: 'emerald', text: 'Queda demostrado que $\\cosh^2(x) - \\senh^2(x) = 1$ para todo $x \\in \\R$.' },
            ],
          },
        },
        {
          letter: 'c',
          title: 'Biyectividad, restricciones y funciones inversas',
          statementPrompt:
            'Analizar si $f(x) = \\senh(x)$, $g(x) = \\cosh(x)$ y $h(x) = \\tgh(x)$ son biyectivas; realizar las restricciones necesarias y hallar sus funciones inversas.',
          colorLegend: [
            { color: 'teal', label: 'Cambio de variable $t = e^x$ ($t > 0$)' },
            { color: 'amber', label: 'Operación aplicada en ambos miembros' },
            { color: 'blue', label: 'Inversa $\\argsh(x)$ (de $\\R$ en $\\R$)' },
            { color: 'emerald', label: 'Inversa $\\argch(x)$ (de $[1; +\\infty)$ en $[0; +\\infty)$)' },
            { color: 'purple', label: 'Inversa $\\argth(x)$ (de $(-1; 1)$ en $\\R$)' },
            { color: 'red', label: 'Rama descartada por $t = e^x > 0$ o por $x \\ge 0$' },
          ],
          steps: [
            {
              stepNumber: 0,
              title: 'Qué exige la función inversa y el plan',
              blocks: [
                {
                  kind: 'prose',
                  text: 'Una función admite inversa si y solo si es **biyectiva** (inyectiva y sobreyectiva a la vez). Si una función falla en alguno de los dos requisitos sobre $\\R \\to \\R$, debemos restringir su dominio y/o su codominio antes de despejar $x$.',
                },
                {
                  kind: 'planList',
                  intro: 'Qué vamos a hacer con cada función:',
                  items: [
                    'Verificar que $f(x) = \\senh(x)$ es biyectiva de $\\R$ en $\\R$ y despejar $x$ usando $\\cTeal{t = e^x} > 0$.',
                    'Restringir $g(x) = \\cosh(x)$ a $[0; +\\infty) \\to [1; +\\infty)$ para que sea biyectiva y despejar $x$ con $\\cTeal{t = e^x} \\ge 1$.',
                    'Restringir el codominio de $h(x) = \\tgh(x)$ a $(-1; 1)$ para que sea biyectiva y despejar $x$ con $\\cTeal{t = e^x}$ y $\\ln$.',
                  ],
                },
                {
                  kind: 'callout',
                  title: 'Reglas que vamos a usar:',
                  items: [
                    '**Cambio de variable:** llamamos $\\cTeal{t = e^x}$, con lo cual $\\cTeal{t > 0}$, $e^{-x} = \\frac{1}{\\cTeal{t}}$ y $\\cTeal{t}^2 = e^{2x}$. Al final aplicamos $\\ln$ en ambos lados para recuperar $x$.',
                    '**Fórmula resolvente:** para $at^2 + bt + c = 0$, las raíces son $t = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$.',
                    '**Monotonía de la exponencial:** si $x_1 < x_2$, entonces $e^{x_1} < e^{x_2}$ y $e^{-x_1} > e^{-x_2}$.',
                  ],
                },
              ],
            },
            {
              stepNumber: 1,
              title: 'Inversa de f(x) = senh(x)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '1.1 · Verificación de biyectividad',
                },
                {
                  kind: 'prose',
                  text: 'Sean $x_1 < x_2$. Como $e^x$ es estrictamente creciente y $e^{-x}$ estrictamente decreciente, vale $e^{x_1} < e^{x_2}$ y $e^{-x_1} > e^{-x_2}$ (al multiplicar por $-1$ se invierte: $-e^{-x_1} < -e^{-x_2}$). Sumando miembro a miembro y dividiendo por $2 > 0$, resulta $\\senh(x_1) < \\senh(x_2)$: es estrictamente creciente, luego **inyectiva**. Como además $\\Imf(\\senh) = \\R$, es **sobreyectiva** y por lo tanto **biyectiva sin restricciones**.',
                },
                {
                  kind: 'subhead',
                  title: '1.2 · Despejar $x$ con $t = e^x$',
                },
                {
                  kind: 'prose',
                  text: 'Partimos de $y = \\senh(x)$ y hacemos el cambio $\\cTeal{t = e^x} > 0$ (con $e^{-x} = \\frac{1}{\\cTeal{t}}$):',
                },
                {
                  kind: 'math',
                  katex: 'y = \\frac{\\cTeal{e^x} - e^{-x}}{2} = \\frac{\\cTeal{t} - \\frac{1}{\\cTeal{t}}}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos los dos lados por $\\cAmber{2}$ y cancelamos el denominador:',
                },
                {
                  kind: 'math',
                  katex: 'y \\cdot \\cAmber{2} = \\frac{\\cTeal{t} - \\frac{1}{\\cTeal{t}}}{\\cancel{2}} \\cdot \\cAmber{\\cancel{2}} \\quad \\implies \\quad 2y = \\cTeal{t} - \\frac{1}{\\cTeal{t}}',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos los dos lados por $\\cAmber{\\cTeal{t}}$ ($e^x > 0$) y distribuimos:',
                },
                {
                  kind: 'math',
                  katex: '2y \\cdot \\cAmber{\\cTeal{t}} = \\left(\\cTeal{t} - \\frac{1}{\\cTeal{t}}\\right) \\cdot \\cAmber{\\cTeal{t}} \\quad \\implies \\quad 2y\\cTeal{t} = \\cTeal{t} \\cdot \\cAmber{\\cTeal{t}} - \\frac{1}{\\cancel{\\cTeal{t}}} \\cdot \\cAmber{\\cancel{\\cTeal{t}}} \\quad \\implies \\quad 2y\\cTeal{t} = \\cTeal{t}^2 - 1',
                },
                {
                  kind: 'prose',
                  text: 'Restamos $\\cAmber{2y\\cTeal{t}}$ en los dos lados para igualar a cero:',
                },
                {
                  kind: 'math',
                  katex: '2y\\cTeal{t} \\cAmber{- 2y\\cTeal{t}} = \\cTeal{t}^2 - 1 \\cAmber{- 2y\\cTeal{t}} \\quad \\implies \\quad \\cancel{2y\\cTeal{t}} - \\cancel{\\cAmber{2y\\cTeal{t}}} = \\cTeal{t}^2 - 2y\\cTeal{t} - 1 \\quad \\implies \\quad \\cTeal{t}^2 - 2y\\cTeal{t} - 1 = 0',
                },
                {
                  kind: 'prose',
                  text: 'Aplicamos la fórmula resolvente con $a = 1$, $b = -2y$ y $c = -1$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{t} = \\frac{-(-2y) \\pm \\sqrt{(-2y)^2 - 4(1)(-1)}}{2(1)} = \\frac{2y \\pm \\sqrt{4y^2 + 4}}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $4$ dentro de la raíz, extraemos $\\sqrt{4} = 2$ y simplificamos por $2$:',
                },
                {
                  kind: 'math',
                  katex:
                    '\\cTeal{t} = \\frac{2y \\pm \\sqrt{4(y^2 + 1)}}{2} = \\frac{2y \\pm \\sqrt{4}\\sqrt{y^2 + 1}}{2} = \\frac{2y \\pm 2\\sqrt{y^2 + 1}}{2} = \\frac{\\cancel{2}\\left(y \\pm \\sqrt{y^2 + 1}\\right)}{\\cancel{2}} = y \\pm \\sqrt{y^2 + 1}',
                },
                {
                  kind: 'prose',
                  text: 'Como $y^2 + 1 > y^2 \\ge 0$, resulta $\\sqrt{y^2 + 1} > |y| \\ge y$. Por eso la rama con signo menos es siempre negativa:',
                },
                {
                  kind: 'math',
                  katex: '\\cRed{y - \\sqrt{y^2 + 1} < 0} \\quad \\text{(se descarta, porque } \\cTeal{t = e^x > 0}\\text{)}',
                },
                {
                  kind: 'prose',
                  text: 'Nos quedamos con la rama positiva $\\cTeal{t} = y + \\sqrt{y^2 + 1}$, volvemos a $\\cTeal{t = e^x}$ y aplicamos $\\cAmber{\\ln}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: 'e^x = y + \\sqrt{y^2 + 1} \\quad \\implies \\quad \\cAmber{\\ln}(e^x) = \\cAmber{\\ln}\\left(y + \\sqrt{y^2 + 1}\\right)',
                },
                {
                  kind: 'math',
                  katex: 'x \\cdot \\ln(e) = \\ln\\left(y + \\sqrt{y^2 + 1}\\right) \\quad \\implies \\quad x \\cdot 1 = \\ln\\left(y + \\sqrt{y^2 + 1}\\right)',
                },
                {
                  kind: 'prose',
                  text: 'Intercambiando $x \\leftrightarrow y$ obtenemos la inversa:',
                },
                {
                  kind: 'math',
                  katex: '\\boxed{\\cBlue{f^{-1}: \\R \\to \\R \\; / \\; f^{-1}(x) = \\argsh(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)}}',
                },
              ],
            },
            {
              stepNumber: 2,
              title: 'Restricción e inversa de g(x) = cosh(x)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '2.1 · Por qué restringimos dominio y codominio',
                },
                {
                  kind: 'prose',
                  text: 'Como $\\cosh(-x) = \\cosh(x)$ (es par), valores opuestos dan la misma imagen (por ejemplo $g(-1) = g(1)$): **no es inyectiva** en $\\R$. Tampoco es sobreyectiva sobre $\\R$, porque $\\Imf(g) = [1; +\\infty) \\ne \\R$. Restringimos entonces dominio y codominio a:',
                },
                {
                  kind: 'math',
                  katex: 'g^*: [0; +\\infty) \\to [1; +\\infty) \\; / \\; g^*(x) = \\cosh(x)',
                },
                {
                  kind: 'prose',
                  text: 'En $[0; +\\infty)$ vale $\\senh(x) \\ge 0$ estrictamente creciente; por la identidad $\\cosh(x) = \\sqrt{1 + \\senh^2(x)}$, también $\\cosh(x)$ resulta estrictamente creciente en $[0; +\\infty)$ y cubre $[1; +\\infty)$, así que $g^*$ es **biyectiva**.',
                },
                {
                  kind: 'subhead',
                  title: '2.2 · Despejar $x$ con $t = e^x$',
                },
                {
                  kind: 'prose',
                  text: 'Para $x \\ge 0$ e $y \\ge 1$, planteamos $y = \\cosh(x)$ y sustituimos $\\cTeal{t = e^x} \\ge 1$ (con $e^{-x} = \\frac{1}{\\cTeal{t}}$):',
                },
                {
                  kind: 'math',
                  katex: 'y = \\frac{\\cTeal{e^x} + e^{-x}}{2} = \\frac{\\cTeal{t} + \\frac{1}{\\cTeal{t}}}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos los dos lados por $\\cAmber{2}$ y cancelamos el denominador:',
                },
                {
                  kind: 'math',
                  katex: 'y \\cdot \\cAmber{2} = \\frac{\\cTeal{t} + \\frac{1}{\\cTeal{t}}}{\\cancel{2}} \\cdot \\cAmber{\\cancel{2}} \\quad \\implies \\quad 2y = \\cTeal{t} + \\frac{1}{\\cTeal{t}}',
                },
                {
                  kind: 'prose',
                  text: 'Multiplicamos los dos lados por $\\cAmber{\\cTeal{t}}$ ($e^x > 0$) y distribuimos:',
                },
                {
                  kind: 'math',
                  katex: '2y \\cdot \\cAmber{\\cTeal{t}} = \\left(\\cTeal{t} + \\frac{1}{\\cTeal{t}}\\right) \\cdot \\cAmber{\\cTeal{t}} \\quad \\implies \\quad 2y\\cTeal{t} = \\cTeal{t} \\cdot \\cAmber{\\cTeal{t}} + \\frac{1}{\\cancel{\\cTeal{t}}} \\cdot \\cAmber{\\cancel{\\cTeal{t}}} \\quad \\implies \\quad 2y\\cTeal{t} = \\cTeal{t}^2 + 1',
                },
                {
                  kind: 'prose',
                  text: 'Restamos $\\cAmber{2y\\cTeal{t}}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: '2y\\cTeal{t} \\cAmber{- 2y\\cTeal{t}} = \\cTeal{t}^2 + 1 \\cAmber{- 2y\\cTeal{t}} \\quad \\implies \\quad \\cancel{2y\\cTeal{t}} - \\cancel{\\cAmber{2y\\cTeal{t}}} = \\cTeal{t}^2 - 2y\\cTeal{t} + 1 \\quad \\implies \\quad \\cTeal{t}^2 - 2y\\cTeal{t} + 1 = 0',
                },
                {
                  kind: 'prose',
                  text: 'Aplicamos la fórmula resolvente con $a = 1$, $b = -2y$ y $c = 1$:',
                },
                {
                  kind: 'math',
                  katex: '\\cTeal{t} = \\frac{-(-2y) \\pm \\sqrt{(-2y)^2 - 4(1)(1)}}{2(1)} = \\frac{2y \\pm \\sqrt{4y^2 - 4}}{2}',
                },
                {
                  kind: 'prose',
                  text: 'Sacamos factor común $4$ en el radicando ($y^2 - 1 \\ge 0$ porque $y \\ge 1$), extraemos $\\sqrt{4} = 2$ y simplificamos por $2$:',
                },
                {
                  kind: 'math',
                  katex:
                    '\\cTeal{t} = \\frac{2y \\pm \\sqrt{4(y^2 - 1)}}{2} = \\frac{2y \\pm 2\\sqrt{y^2 - 1}}{2} = \\frac{\\cancel{2}\\left(y \\pm \\sqrt{y^2 - 1}\\right)}{\\cancel{2}} = y \\pm \\sqrt{y^2 - 1}',
                },
                {
                  kind: 'callout',
                  title: '¡Cuidado! Aquí las dos raíces son positivas, ¿por qué descartamos la del signo menos?',
                  text: 'Como el producto de conjugados da $1$, al dividir por $y + \\sqrt{y^2 - 1} \\ge 1$ queda $y - \\sqrt{y^2 - 1} \\le 1$. Pero nuestra restricción eligió $x \\ge 0$, lo que obliga a que $\\cTeal{t = e^x}$ sea $\\ge 1$. La rama $\\cRed{y - \\sqrt{y^2 - 1} \\le 1}$ daría $x \\le 0$ y por eso la descartamos:',
                  katex: '(y + \\sqrt{y^2 - 1})(y - \\sqrt{y^2 - 1}) = y^2 - (\\sqrt{y^2 - 1})^2 = y^2 - (y^2 - 1) = y^2 - y^2 + 1 = 1 \\quad ; \\quad x \\ge 0 \\iff \\cTeal{t = e^x \\ge 1} \\quad \\implies \\quad \\cTeal{t} = y + \\sqrt{y^2 - 1}',
                },
                {
                  kind: 'prose',
                  text: 'Volvemos a $\\cTeal{t = e^x}$ y aplicamos $\\cAmber{\\ln}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: 'e^x = y + \\sqrt{y^2 - 1} \\quad \\implies \\quad \\cAmber{\\ln}(e^x) = \\cAmber{\\ln}\\left(y + \\sqrt{y^2 - 1}\\right) \\quad \\implies \\quad x \\cdot \\ln(e) = \\ln\\left(y + \\sqrt{y^2 - 1}\\right)',
                },
                {
                  kind: 'math',
                  katex: 'x = \\ln\\left(y + \\sqrt{y^2 - 1}\\right)',
                },
                {
                  kind: 'prose',
                  text: 'Intercambiando $x \\leftrightarrow y$ escribimos la inversa:',
                },
                {
                  kind: 'math',
                  katex:
                    '\\boxed{\\cEmerald{(g^*)^{-1}: [1; +\\infty) \\to [0; +\\infty) \\; / \\; (g^*)^{-1}(x) = \\argch(x) = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)}}',
                },
              ],
            },
            {
              stepNumber: 3,
              title: 'Restricción e inversa de h(x) = tgh(x)',
              blocks: [
                {
                  kind: 'subhead',
                  title: '3.1 · Análisis de biyectividad y restricción del codominio',
                },
                {
                  kind: 'prose',
                  text: 'Partimos de $\\cPurple{\\tgh(x)} = \\frac{\\senh(x)}{\\cosh(x)}$, cancelamos el denominador común $2$ y sustituimos $\\cTeal{t = e^x} > 0$ (con $e^{-x} = \\frac{1}{\\cTeal{t}}$), multiplicando numerador y denominador por $\\frac{\\cTeal{t}}{\\cTeal{t}}$:',
                },
                {
                  kind: 'math',
                  katex:
                    '\\cPurple{\\tgh(x)} = \\frac{\\frac{e^x - e^{-x}}{\\cancel{2}}}{\\frac{e^x + e^{-x}}{\\cancel{2}}} = \\frac{\\cTeal{t} - \\frac{1}{\\cTeal{t}}}{\\cTeal{t} + \\frac{1}{\\cTeal{t}}} \\cdot \\frac{\\cAmber{\\cTeal{t}}}{\\cAmber{\\cTeal{t}}} = \\frac{\\cTeal{t} \\cdot \\cAmber{\\cTeal{t}} - \\frac{1}{\\cancel{\\cTeal{t}}} \\cdot \\cAmber{\\cancel{\\cTeal{t}}}}{\\cTeal{t} \\cdot \\cAmber{\\cTeal{t}} + \\frac{1}{\\cancel{\\cTeal{t}}} \\cdot \\cAmber{\\cancel{\\cTeal{t}}}} = \\frac{\\cTeal{t}^2 - 1}{\\cTeal{t}^2 + 1} = 1 - \\frac{2}{e^{2x} + 1}',
                },
                {
                  kind: 'prose',
                  text: 'Si $x_1 < x_2$, entonces $e^{2x_1} + 1 < e^{2x_2} + 1$, al pasar al denominador $\\frac{2}{e^{2x_1} + 1} > \\frac{2}{e^{2x_2} + 1}$, y restando de $1$ queda $\\tgh(x_1) < \\tgh(x_2)$: es **inyectiva** en todo $\\R$. Como $\\Imf(h) = (-1; 1) \\ne \\R$, basta restringir el codominio para que sea **biyectiva**:',
                },
                {
                  kind: 'math',
                  katex: 'h^*: \\R \\to (-1; 1) \\; / \\; h^*(x) = \\tgh(x)',
                },
                {
                  kind: 'subhead',
                  title: '3.2 · Despejar $x$ con $t = e^x$ y $\\ln$',
                },
                {
                  kind: 'prose',
                  text: 'Para $y \\in (-1; 1)$, planteamos $y = \\frac{\\cTeal{t}^2 - 1}{\\cTeal{t}^2 + 1}$ y multiplicamos los dos lados por $\\cAmber{(\\cTeal{t}^2 + 1)} > 0$:',
                },
                {
                  kind: 'math',
                  katex: 'y\\cAmber{(\\cTeal{t}^2 + 1)} = \\frac{\\cTeal{t}^2 - 1}{\\cancel{\\cTeal{t}^2 + 1}} \\cdot \\cAmber{\\cancel{(\\cTeal{t}^2 + 1)}} \\quad \\implies \\quad y\\cTeal{t}^2 + y = \\cTeal{t}^2 - 1',
                },
                {
                  kind: 'prose',
                  text: 'Sumamos $\\cAmber{1}$ y restamos $\\cAmber{y\\cTeal{t}^2}$ en los dos lados, y sacamos factor común $\\cTeal{t}^2$:',
                },
                {
                  kind: 'math',
                  katex: 'y\\cTeal{t}^2 \\cAmber{- y\\cTeal{t}^2} + y \\cAmber{+ 1} = \\cTeal{t}^2 \\cAmber{- y\\cTeal{t}^2} - 1 \\cAmber{+ 1}',
                },
                {
                  kind: 'math',
                  katex: '\\cancel{y\\cTeal{t}^2} - \\cancel{\\cAmber{y\\cTeal{t}^2}} + 1 + y = \\cTeal{t}^2(1 - y) - \\cancel{1} + \\cancel{\\cAmber{1}} \\quad \\implies \\quad \\cTeal{t}^2(1 - y) = 1 + y',
                },
                {
                  kind: 'prose',
                  text: 'Como $y \\in (-1; 1)$, vale $1 - y > 0$. Dividimos los dos lados por $\\cAmber{(1 - y)}$ y cancelamos:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cTeal{t}^2\\cancel{(1 - y)}}{\\cAmber{\\cancel{(1 - y)}}} = \\frac{1 + y}{\\cAmber{1 - y}} \\quad \\implies \\quad \\cTeal{t}^2 = \\frac{1 + y}{1 - y}',
                },
                {
                  kind: 'prose',
                  text: 'Si $y \\notin (-1; 1)$, el cociente $\\frac{1+y}{1-y}$ sería $\\le 0$ o indefinido, sin solución real para $\\cTeal{t = e^x > 0}$. Para $y \\in (-1; 1)$, reemplazamos $\\cTeal{t}^2 = e^{2x}$ y aplicamos $\\cAmber{\\ln}$ en los dos lados:',
                },
                {
                  kind: 'math',
                  katex: 'e^{2x} = \\frac{1 + y}{1 - y} \\quad \\implies \\quad \\cAmber{\\ln}(e^{2x}) = \\cAmber{\\ln}\\left(\\frac{1 + y}{1 - y}\\right)',
                },
                {
                  kind: 'math',
                  katex: '2x \\cdot \\ln(e) = \\ln\\left(\\frac{1 + y}{1 - y}\\right) \\quad \\implies \\quad 2x \\cdot 1 = \\ln\\left(\\frac{1 + y}{1 - y}\\right) \\quad \\implies \\quad 2x = \\ln\\left(\\frac{1 + y}{1 - y}\\right)',
                },
                {
                  kind: 'prose',
                  text: 'Dividimos los dos lados por $\\cAmber{2}$ y cancelamos:',
                },
                {
                  kind: 'math',
                  katex: '\\frac{\\cancel{2}x}{\\cancel{\\cAmber{2}}} = \\frac{\\ln\\left(\\frac{1 + y}{1 - y}\\right)}{\\cAmber{2}} \\quad \\implies \\quad x = \\frac{1}{2}\\ln\\left(\\frac{1 + y}{1 - y}\\right)',
                },
                {
                  kind: 'prose',
                  text: 'Intercambiando $x \\leftrightarrow y$ escribimos la inversa:',
                },
                {
                  kind: 'math',
                  katex:
                    '\\boxed{\\cPurple{(h^*)^{-1}: (-1; 1) \\to \\R \\; / \\; (h^*)^{-1}(x) = \\argth(x) = \\frac{1}{2}\\ln\\left(\\frac{1 + x}{1 - x}\\right)}}',
                },
                {
                  kind: 'subhead',
                  title: '3.3 · Comprobar las tres inversas',
                },
                {
                  kind: 'prose',
                  text: 'Probamos $x = 0$ en $\\argsh$ (debe volver a $\\senh(0) = 0$):',
                },
                {
                  kind: 'math',
                  katex: '\\argsh(0) = \\ln(0 + \\sqrt{0^2 + 1}) = \\ln(0 + \\sqrt{1}) = \\ln(1) = 0 \\quad ; \\quad \\senh(0) = \\frac{1 - 1}{2} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Probamos $x = 1$ en $\\argch$ (debe dar $0$, pues $\\cosh(0) = 1$):',
                },
                {
                  kind: 'math',
                  katex: '\\argch(1) = \\ln(1 + \\sqrt{1^2 - 1}) = \\ln(1 + \\sqrt{0}) = \\ln(1) = 0 \\quad ; \\quad \\cosh(0) = \\frac{1 + 1}{2} = \\frac{\\cancel{2}}{\\cancel{2}} = 1',
                },
                {
                  kind: 'prose',
                  text: 'Probamos $x = 0$ en $\\argth$:',
                },
                {
                  kind: 'math',
                  katex: '\\argth(0) = \\frac{1}{2}\\ln\\left(\\frac{1 + 0}{1 - 0}\\right) = \\frac{1}{2}\\ln(1) = \\frac{1}{2} \\cdot 0 = 0 \\quad ; \\quad \\tgh(0) = \\frac{0}{1} = 0',
                },
                {
                  kind: 'prose',
                  text: 'Y probamos $x = \\frac{1}{2}$ en $\\argth$, verificando que al aplicar $\\tgh$ vuelve a $\\frac{1}{2}$:',
                },
                {
                  kind: 'math',
                  katex: '\\argth\\left(\\frac{1}{2}\\right) = \\frac{1}{2}\\ln\\left(\\frac{1 + 1/2}{1 - 1/2}\\right) = \\frac{1}{2}\\ln\\left(\\frac{3/2}{1/2}\\right) = \\frac{1}{2}\\ln(3) = \\ln(\\sqrt{3})',
                },
                {
                  kind: 'math',
                  katex: '\\tgh(\\ln\\sqrt{3}) = \\frac{e^{2\\ln\\sqrt{3}} - 1}{e^{2\\ln\\sqrt{3}} + 1} = \\frac{(\\sqrt{3})^2 - 1}{(\\sqrt{3})^2 + 1} = \\frac{3 - 1}{3 + 1} = \\frac{2}{4} = \\frac{\\cancel{2} \\cdot 1}{\\cancel{2} \\cdot 2} = \\frac{1}{2}',
                },
                {
                  kind: 'verdictPill',
                  color: 'emerald',
                  text: 'Las tres inversas hiperbólicas deducidas y comprobadas',
                },
              ],
            },
          ],
          finalAnswer: {
            title: 'Respuesta final · Inciso c)',
            lines: [
              { color: 'blue', text: '$f^{-1}: \\R \\to \\R$, $\\argsh(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)$ (sin restricciones)' },
              { color: 'emerald', text: '$(g^*)^{-1}: [1; +\\infty) \\to [0; +\\infty)$, $\\argch(x) = \\ln\\left(x + \\sqrt{x^2 - 1}\\right)$' },
              { color: 'purple', text: '$(h^*)^{-1}: (-1; 1) \\to \\R$, $\\argth(x) = \\frac{1}{2}\\ln\\left(\\frac{1 + x}{1 - x}\\right)$' },
            ],
          },
        },
      ],
      globalFinalAnswer: {
        title: 'Resumen general · Problema 1 (Práctica 1)',
        lines: [
          { color: 'blue', text: '**a)** Dominios $\\R$; $C^0(\\senh)=C^0(\\tgh)=\\{0\\}$ (impares) y $C^0(\\cosh)=\\emptyset$ (par).' },
          { color: 'emerald', text: '**b)** $\\cosh^2(x) - \\senh^2(x) = 1$ para todo $x \\in \\R$.' },
          {
            color: 'purple',
            text: '**c)** $\\argsh(x) = \\ln(x + \\sqrt{x^2+1})$, $\\argch(x) = \\ln(x + \\sqrt{x^2-1})$ ($x \\ge 1$) y $\\argth(x) = \\frac{1}{2}\\ln\\left(\\frac{1+x}{1-x}\\right)$ ($|x| < 1$).',
          },
        ],
      },
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 2: ÁREA DE UN TRIÁNGULO EQUILÁTERO EN FUNCIÓN DE SU PERÍMETRO
  // =========================================================================
  {
    id: 'am1-tp1-02',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 2,
    title: 'Problema 2: Área de un Triángulo Equilátero en Función del Perímetro',
    shortTitle: 'Área del triángulo equilátero A(p)',
    shortSummary:
      'Modelar el área A(p) de un triángulo equilátero exclusivamente en función de su perímetro p, analizando dominio y unidades.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 2 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Modelado Geométrico', 'Función Cuadrática', 'Análisis de Unidades'],
    statement: `Halle la expresión del área de un triángulo equilátero en función de su perímetro.`,
    initialData: [
      {
        label: 'Perímetro del triángulo',
        symbol: 'p',
        value: 'p > 0',
        unit: 'u (long.)',
        colorKey: 'distance',
        whyThisData:
          'Variable independiente del modelo: la suma de los tres lados congruentes determina unívocamente la longitud del lado $l = p/3$.',
        mentionInStatement: 'perímetro',
      },
      {
        label: 'Lado del triángulo equilátero',
        symbol: 'l',
        value: '\\frac{p}{3}',
        unit: 'u (long.)',
        colorKey: 'velocity',
        whyThisData:
          'Variable geométrica intermedia que vincula el perímetro con la base y la altura del triángulo.',
        mentionInStatement: 'triángulo equilátero',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Área del Triángulo Equilátero A(p)',
      subtitle: 'Curva cuadrática A(p) = (√3 / 36) p² para p > 0',
      xLabel: 'Perímetro p (u)',
      yLabel: 'Área A(p) (u²)',
      xRange: [0, 18],
      yRange: [0, 16],
      probeInitial: 6,
      curves: [
        {
          id: 'area-triangulo',
          label: 'A(p) = (√3/36)·p²',
          expr: '(sqrt(3)/36)*x*x',
          color: '#38bdf8',
          domain: [0, 18],
          lineWidth: 2.6,
        },
      ],
      points: [
        { x: 6, y: 1.732, label: 'p = 6 → A = √3 ≈ 1,73', style: 'closed', color: '#34d399' },
        { x: 12, y: 6.928, label: 'p = 12 → A = 4√3 ≈ 6,93', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Modelado de una magnitud geométrica (área) como función de otra (perímetro) eliminando variables auxiliares mediante relaciones de congruencia y el Teorema de Pitágoras.',
      referenceSystem:
        'Geometría euclidiana plana con longitud medida en unidades homogéneas $[L]$ (por ejemplo $\\text{cm}$ o $\\text{m}$), por lo que el área resulta en $[L^2]$ y los coeficientes numéricos son adimensionales.',
      roadmap:
        'Expresar el lado $l$ en función de $p$ $\\to$ calcular la altura $h$ en función de $l$ por Pitágoras $\\to$ sustituir en $A = \\frac{1}{2} b \\cdot h$ $\\to$ fijar dominio geométrico $p > 0$ y verificar unidades.',
    },
    glossary: [
      {
        symbol: 'h',
        name: 'Altura del triángulo equilátero',
        description: 'Segmento perpendicular desde un vértice al punto medio del lado opuesto.',
        value: '\\frac{\\sqrt{3}}{2} l = \\frac{\\sqrt{3}}{6} p',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'A(p)',
        name: 'Área en función del perímetro',
        description: 'Relación cuadrática homogénea entre el perímetro y la superficie encerrada.',
        value: '\\frac{\\sqrt{3}}{36} p^2',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Relación Lado–Perímetro y Análisis de Unidades',
        explanation:
          'Un triángulo equilátero tiene sus tres lados iguales de longitud $l > 0$. Si $p$ es el perímetro expresado en una unidad de longitud $[L]$ (por ejemplo $\\text{m}$ o $\\text{cm}$), entonces $l$ se mide en la misma unidad $[L]$ y el coeficiente $3$ es adimensional:',
        formulaKatex: 'p = 3l \\implies l = \\frac{p}{3} \\quad (p > 0)',
        resultKatex: '\\Dom(A) = (0; +\\infty)',
      },
      {
        stepNumber: 2,
        title: 'Altura en Función del Lado por Pitágoras',
        explanation:
          'Al trazar la altura $h$ sobre la base $l$, el triángulo queda dividido en dos triángulos rectángulos de hipotenusa $l$ y cateto horizontal $\\frac{l}{2}$:',
        formulaKatex: 'h^2 + \\left(\\frac{l}{2}\\right)^2 = l^2 \\implies h = \\sqrt{l^2 - \\frac{l^2}{4}} = \\sqrt{\\frac{3}{4}l^2}',
        resultKatex: 'h = \\frac{\\sqrt{3}}{2} l',
      },
      {
        stepNumber: 3,
        title: 'Expresión Final del Área A(p)',
        explanation:
          'Reemplazamos la base $l = \\frac{p}{3}$ y la altura $h = \\frac{\\sqrt{3}}{2}\\left(\\frac{p}{3}\\right)$ en la fórmula del área del triángulo; dimensionalmente $[L] \\cdot [L] = [L^2]$ y la constante $\\frac{\\sqrt{3}}{36}$ es adimensional:',
        formulaKatex: 'A = \\frac{l \\cdot h}{2} = \\frac{\\sqrt{3}}{4} l^2',
        substitutionKatex: 'A(p) = \\frac{\\sqrt{3}}{4} \\left(\\frac{p}{3}\\right)^2 = \\frac{\\sqrt{3}}{4} \\cdot \\frac{p^2}{9}',
        resultKatex: 'A(p) = \\frac{\\sqrt{3}}{36} p^2 \\quad \\text{con } p \\in (0; +\\infty)',
        keyTakeaway:
          'En toda figura regular plana el área escala como el cuadrado de una longitud característica (lado, perímetro o radio), por lo que el factor geométrico que precede a p² es adimensional.',
      },
    ],
    referenceFormula: {
      title: 'Geometría Plana: Área del Triángulo Equilátero',
      formula: 'A = \\frac{b \\cdot h}{2} = \\frac{\\sqrt{3}}{4} l^2 \\quad ; \\quad p = 3l',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 79–100 de 100',
    },
    examTraps: [
      {
        title: 'Elevar el 3 al cuadrado en forma errónea o confundir altura con lado',
        explanation:
          'Un error frecuente es escribir $\\frac{\\sqrt{3}}{4}\\left(\\frac{p}{3}\\right)^2 = \\frac{\\sqrt{3}}{12}p^2$ olvidando elevar el denominador $3$ al cuadrado ($4 \\cdot 9 = 36$).',
        mistakeType: 'Error Algebraico',
      },
      {
        title: 'Omitir el dominio geométrico positivo',
        explanation:
          'Matemáticamente $p^2$ acepta cualquier real, pero un triángulo no degenerado exige $p > 0$, es decir $\\Dom(A) = (0; +\\infty)$.',
        mistakeType: 'Error de Modelado / Dominio',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Como indica la nota previa de la Práctica 1, expliciten siempre las unidades de la variable independiente, de la variable dependiente y de la constante obtenida, pero dejen la fórmula final limpia sin incrustar unidades dentro de la expresión matemática.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-02',
        author: 'Sofía L. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Se puede calcular la altura usando $\\sen(60^\\circ)$ en vez de Pitágoras?',
        votes: 11,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, perfectamente: en un triángulo equilátero cada ángulo interior vale $60^\\circ$, así que $h = l\\,\\sen(60^\\circ) = \\frac{\\sqrt{3}}{2}l$, que da exactamente la misma expresión $A(p) = \\frac{\\sqrt{3}}{36}p^2$.',
            votes: 15,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área en función del perímetro es $A(p) = \\frac{\\sqrt{3}}{36}p^2$ para $p > 0$ (en $[L^2]$ si $p$ se mide en $[L]$).',
      katex: 'A(p) = \\frac{\\sqrt{3}}{36} p^2 \\quad (p > 0)',
    },
    examFrequency: '55% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 3: ÁREA DE UN HEXÁGONO REGULAR INSCRIPTO EN UNA CIRCUNFERENCIA
  // =========================================================================
  {
    id: 'am1-tp1-03',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 3,
    title: 'Problema 3: Área de un Hexágono Regular Inscripto en una Circunferencia',
    shortTitle: 'Área del hexágono regular A(r)',
    shortSummary:
      'Expresar el área de un hexágono regular en función del radio r de la circunferencia circunscripta, con análisis dimensional y dominio.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 3 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Modelado Geométrico', 'Polígonos Regulares', 'Análisis de Unidades'],
    statement: `Halle la expresión del área de un hexágono regular en función del radio de la circunferencia en la que está inscripto.`,
    initialData: [
      {
        label: 'Radio de la circunferencia circunscripta',
        symbol: 'r',
        value: 'r > 0',
        unit: 'u (long.)',
        colorKey: 'distance',
        whyThisData:
          'Distancia desde el centro de la circunferencia a cualquiera de los seis vértices del hexágono regular.',
        mentionInStatement: 'radio de la circunferencia',
      },
      {
        label: 'Ángulo central de cada sector',
        symbol: '\\theta',
        value: '\\frac{360^\\circ}{6} = 60^\\circ',
        unit: 'grados / rad',
        colorKey: 'optics',
        whyThisData:
          'Al dividir el hexágono desde el centro en 6 triángulos isósceles con ángulo central de $60^\\circ$, cada triángulo resulta equilátero de lado $r$.',
        mentionInStatement: 'hexágono regular',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Área del Hexágono Regular A(r) vs Círculo Circunscripto',
      subtitle: 'Comparación entre A(r) = (3√3/2) r² y π r²',
      xLabel: 'Radio r (u)',
      yLabel: 'Área (u²)',
      xRange: [0, 5],
      yRange: [0, 80],
      probeInitial: 2,
      curves: [
        {
          id: 'area-hex',
          label: 'Hexágono: A(r) = (3√3/2)·r²',
          expr: '(3*sqrt(3)/2)*x*x',
          color: '#38bdf8',
          domain: [0, 5],
          lineWidth: 2.6,
        },
        {
          id: 'area-circ',
          label: 'Círculo: π·r²',
          expr: 'PI*x*x',
          color: '#fbbf24',
          dashed: true,
          domain: [0, 5],
          lineWidth: 1.8,
        },
      ],
      points: [
        { x: 1, y: 2.598, label: 'r = 1 → A = 3√3/2 ≈ 2,60', style: 'closed', color: '#38bdf8' },
        { x: 2, y: 10.392, label: 'r = 2 → A = 6√3 ≈ 10,39', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Descomposición radial de un polígono regular de $n = 6$ lados inscripto en una circunferencia en $6$ triángulos equiláteros congruentes de lado igual al radio $r$.',
      referenceSystem:
        'Coordenadas planas centradas en la circunferencia; $r$ se expresa en unidades de longitud $[L]$, por lo que $A(r)$ tiene unidades de área $[L^2]$ y $\\frac{3\\sqrt{3}}{2}$ es adimensional.',
      roadmap:
        'Identificar que el ángulo central de $60^\\circ$ fuerza lado $l = r$ $\\to$ calcular el área de un triángulo equilátero de lado $r$ $\\to$ multiplicar por $6$ y verificar homogeneidad dimensional.',
    },
    glossary: [
      {
        symbol: 'A_{\\triangle}',
        name: 'Área de cada triángulo equilátero',
        description: 'Sexta parte del hexágono regular, de lado igual al radio r.',
        value: '\\frac{\\sqrt{3}}{4} r^2',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'A(r)',
        name: 'Área del hexágono regular',
        description: 'Área total del polígono inscripto, menor que π r² (≈ 2,598 r² < 3,142 r²).',
        value: '\\frac{3\\sqrt{3}}{2} r^2',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Descomposición en Triángulos Equiláteros',
        explanation:
          'Al unir el centro de la circunferencia con los $6$ vértices del hexágono regular se forman $6$ triángulos congruentes. Cada ángulo central mide $\\frac{360^\\circ}{6} = 60^\\circ$ y los dos lados que parten del centro miden $r$; por suma de ángulos interiores ($180^\\circ - 60^\\circ = 120^\\circ$ repartidos en partes iguales), los otros dos ángulos también miden $60^\\circ$. En consecuencia, cada triángulo es equilátero de lado $l = r$.',
        formulaKatex: 'l = r \\quad (r > 0) \\implies \\Dom(A) = (0; +\\infty)',
      },
      {
        stepNumber: 2,
        title: 'Área de Cada Triángulo Elemental',
        explanation:
          'La apotema del hexágono coincide con la altura de cada triángulo equilátero de lado $r$: $a_p = \\frac{\\sqrt{3}}{2} r$. Así, el área de uno de los seis triángulos es:',
        formulaKatex: 'A_{\\triangle} = \\frac{r \\cdot a_p}{2} = \\frac{r \\cdot \\frac{\\sqrt{3}}{2} r}{2}',
        resultKatex: 'A_{\\triangle} = \\frac{\\sqrt{3}}{4} r^2',
      },
      {
        stepNumber: 3,
        title: 'Área Total del Hexágono y Unidades',
        explanation:
          'Multiplicando por los $6$ triángulos congruentes y simplificando $\\frac{6}{4} = \\frac{3}{2}$ obtenemos la función buscada. Si $r$ se mide en $[L]$, entonces $r^2$ y $A(r)$ se expresan en $[L^2]$, siendo $\\frac{3\\sqrt{3}}{2}$ adimensional:',
        formulaKatex: 'A(r) = 6 \\cdot A_{\\triangle} = 6 \\cdot \\frac{\\sqrt{3}}{4} r^2',
        resultKatex: 'A(r) = \\frac{3\\sqrt{3}}{2} r^2 \\quad \\text{con } r \\in (0; +\\infty)',
        keyTakeaway:
          'El hexágono regular es el único polígono regular cuyo lado coincide exactamente con el radio de la circunferencia circunscripta (l = r), y su área (~2,598 r²) queda acotada por debajo del área del círculo (π r²).',
      },
    ],
    referenceFormula: {
      title: 'Área de Polígono Regular Inscripto',
      formula: 'A = \\frac{P \\cdot a_p}{2} = 6 \\cdot \\frac{r \\cdot \\frac{\\sqrt{3}}{2}r}{2} = \\frac{3\\sqrt{3}}{2} r^2',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 79–100 de 100',
    },
    examTraps: [
      {
        title: 'Confundir el radio r con la apotema del hexágono',
        explanation:
          'El radio es la distancia del centro al vértice (hipotenusa de cada semitriángulo), mientras que la apotema es la distancia perpendicular del centro al lado ($a_p = \\frac{\\sqrt{3}}{2}r < r$).',
        mistakeType: 'Error Geométrico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Siempre conviene verificar la coherencia geométrica del resultado: como el hexágono está inscripto en el círculo, debe cumplirse $A(r) < \\pi r^2$. En efecto, $\\frac{3\\sqrt{3}}{2} \\approx 2{,}598 < 3{,}142$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-03',
        author: 'Tomás V. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 5 días',
        question: '¿Funciona también con la fórmula perímetro por apotema sobre 2?',
        votes: 9,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí: el perímetro es $P = 6r$ y la apotema es $a_p = \\frac{\\sqrt{3}}{2}r$, por lo que $A = \\frac{6r \\cdot (\\sqrt{3}/2)r}{2} = \\frac{3\\sqrt{3}}{2}r^2$.',
            votes: 12,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El área del hexágono regular en función del radio $r > 0$ es $A(r) = \\frac{3\\sqrt{3}}{2}r^2$ (en $[L^2]$ si $r$ está en $[L]$).',
      katex: 'A(r) = \\frac{3\\sqrt{3}}{2} r^2 \\quad (r > 0)',
    },
    examFrequency: '50% Media',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 4: CRECIMIENTO POBLACIONAL EXPONENCIAL
  // =========================================================================
  {
    id: 'am1-tp1-04',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 4,
    title: 'Problema 4: Modelo Exponencial de Crecimiento Poblacional',
    shortTitle: 'Crecimiento poblacional exponencial',
    shortSummary:
      'Evaluar la población h(t) = 4600 (1,016)^t en el año 2020 y hallar el tiempo de duplicación mediante logaritmos.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 4 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Función Exponencial', 'Logaritmos', 'Aplicaciones', 'Análisis de Unidades'],
    statement: `Se supone que la población de cierta ciudad responde a un modelo de crecimiento tal que si $t$ es la cantidad de años transcurridos desde $1980$ en adelante, la cantidad de personas que viven en la ciudad un tiempo $t$ es $h(t) = 4600\\,(1{,}016)^t$ habitantes. Determinar:

a) ¿Cuál será la población en $2020$?

b) ¿En cuánto tiempo se duplicará la población existente en $1980$?`,
    initialData: [
      {
        label: 'Población inicial en 1980 (t = 0)',
        symbol: 'h(0)',
        value: '4600',
        unit: 'hab',
        colorKey: 'distance',
        whyThisData:
          'Al reemplazar $t = 0$ (año $1980$), $(1{,}016)^0 = 1$, por lo que $4600$ representa la población base de referencia.',
        mentionInStatement: '4600',
      },
      {
        label: 'Factor anual de crecimiento',
        symbol: 'b',
        value: '1{,}016',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Base exponencial mayor que $1$: indica un incremento anual compuesto del $1{,}6\\,\\%$ por cada año transcurrido.',
        mentionInStatement: '1{,}016',
      },
      {
        label: 'Variable temporal desde 1980',
        symbol: 't',
        value: '\\text{año} - 1980',
        unit: 'años',
        colorKey: 'time',
        whyThisData:
          'Mide el tiempo transcurrido a partir de $1980$ ($t \\ge 0$); en el exponente actúa dividido implícitamente por $1\\text{ año}$ para mantenerlo adimensional.',
        mentionInStatement: '1980',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Crecimiento Poblacional h(t) = 4600 · (1,016)^t',
      subtitle: 'Evaluación en 2020 (t = 40) y umbral de duplicación (9200 hab)',
      xLabel: 't (años desde 1980)',
      yLabel: 'h(t) (habitantes)',
      xRange: [0, 60],
      yRange: [0, 12500],
      probeInitial: 40,
      curves: [
        {
          id: 'poblacion',
          label: 'h(t) = 4600·(1,016)^t',
          expr: '4600*pow(1.016, x)',
          color: '#38bdf8',
          domain: [0, 60],
          lineWidth: 2.6,
        },
        {
          id: 'duplicacion',
          label: '2·h(0) = 9200 hab',
          expr: '9200',
          color: '#fbbf24',
          dashed: true,
          domain: [0, 60],
          lineWidth: 1.7,
        },
      ],
      points: [
        { x: 0, y: 4600, label: '(0; 4600)', style: 'closed', color: '#38bdf8' },
        { x: 40, y: 8679.73, label: '2020: (40; 8680)', style: 'closed', color: '#34d399' },
        { x: 43.67, y: 9200, label: 'Duplicación: t ≈ 43,67', style: 'critical', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Crecimiento exponencial discreto/continuo con base $b = 1{,}016 > 1$: la población crece un porcentaje constante por unidad de tiempo y se invierte la exponencial mediante logaritmos.',
      referenceSystem:
        'Origen temporal $t = 0$ fijado en el año $1980$ ($t \\ge 0$ en $\\text{años}$); la población $h(t)$ y el coeficiente $4600$ se miden en $\\text{habitantes}$, mientras que $1{,}016$ y el exponente son adimensionales.',
      roadmap:
        'Calcular $t = 2020 - 1980$ y evaluar $h(40)$ $\\to$ igualar $h(t) = 2\\,h(0)$ $\\to$ despejar $t$ aplicando $\\ln$ en ambos miembros.',
    },
    glossary: [
      {
        symbol: 'h(40)',
        name: 'Población en el año 2020',
        description: 'Valor de la función modelo transcurridos 40 años desde 1980.',
        value: '\\approx 8680\\text{ hab}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 't_{\\text{dup}}',
        name: 'Tiempo de duplicación',
        description: 'Cantidad de años para que h(t) alcance el doble de h(0) = 4600.',
        value: '\\approx 43{,}67\\text{ años}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Población en el Año 2020',
        questionPrompt: 'Determinar la cantidad de habitantes en el año 2020.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Unidades y Tiempo Transcurrido',
            explanation:
              'La variable $t$ se mide en $\\text{años}$ a partir de $1980$ (el exponente numérico equivale a $t / 1\\text{ año}$, adimensional), $4600$ y $h(t)$ se miden en $\\text{habitantes}$, y la base $1{,}016$ es adimensional. Para el año $2020$:',
            formulaKatex: 't = 2020 - 1980',
            resultKatex: 't = 40\\text{ años}',
          },
          {
            stepNumber: 2,
            title: 'Evaluación del Modelo en t = 40',
            explanation:
              'Reemplazamos $t = 40$ en $h(t)$ y redondeamos al entero más cercano por tratarse de personas:',
            formulaKatex: 'h(40) = 4600 \\cdot (1{,}016)^{40}',
            substitutionKatex: 'h(40) \\approx 4600 \\cdot 1{,}8868975 = 8679{,}73',
            resultKatex: 'h(40) \\approx 8680\\text{ habitantes}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Tiempo de Duplicación de la Población de 1980',
        questionPrompt: 'Calcular en cuánto tiempo se duplica la población existente en 1980.',
        steps: [
          {
            stepNumber: 1,
            title: 'Planteo de la Ecuación Exponencial',
            explanation:
              'En $1980$ ($t = 0$) la población inicial es $h(0) = 4600\\,(1{,}016)^0 = 4600\\text{ habitantes}$. Buscamos $t$ tal que $h(t) = 2 \\cdot 4600 = 9200$:',
            formulaKatex: '4600\\,(1{,}016)^t = 2 \\cdot 4600 \\implies (1{,}016)^t = 2',
            resultKatex: '(1{,}016)^t = 2',
          },
          {
            stepNumber: 2,
            title: 'Despeje mediante Logaritmo Natural',
            explanation:
              'Aplicamos logaritmo natural en ambos miembros (usando $\\ln(a^t) = t\\ln(a)$) para despejar $t$:',
            formulaKatex: 't \\ln(1{,}016) = \\ln(2) \\implies t = \\frac{\\ln(2)}{\\ln(1{,}016)}',
            substitutionKatex: 't \\approx \\frac{0{,}693147}{0{,}015873} \\approx 43{,}67\\text{ años}',
            resultKatex: 't \\approx 44\\text{ años (hacia el año } 2024\\text{)}',
            keyTakeaway:
              'El tiempo de duplicación en un modelo exponencial no depende de la población inicial: 4600 se simplifica antes de aplicar logaritmos.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Ecuaciones Exponenciales y Propiedad del Logaritmo',
      formula: 'b^t = k \\iff t = \\frac{\\ln(k)}{\\ln(b)} \\quad (b > 0, \\; b \\ne 1, \\; k > 0)',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 79–100 de 100',
    },
    examTraps: [
      {
        title: 'Evaluar h(2020) en lugar de h(40)',
        explanation:
          'El enunciado define $t$ como los años transcurridos desde $1980$, no el año calendario. Sustituir $t = 2020$ produce un número astronómico sin sentido.',
        mistakeType: 'Error de Referencia Temporal',
      },
      {
        title: 'Confundir duplicación con suma lineal de porcentajes',
        explanation:
          'Con un $1{,}6\\,\\%$ anual no se tarda $100/1{,}6 = 62{,}5\\text{ años}$ sino $\\approx 43{,}67\\text{ años}$ debido al crecimiento compuesto.',
        mistakeType: 'Error Conceptual Exponencial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En problemas demográficos expresen tanto el valor calculado con decimales ($8679{,}73$ o $43{,}67\\text{ años}$) como el redondeo contextualizado ($8680\\text{ hab}$ y $44\\text{ años}$), que es el que suele figurar en las respuestas de la guía.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-04',
        author: 'Camila R. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Da lo mismo si en el inciso b uso logaritmo en base 10 en vez de $\\ln$?',
        votes: 14,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, por cambio de base el cociente $\\frac{\\log_{10}(2)}{\\log_{10}(1{,}016)}$ es idéntico a $\\frac{\\ln(2)}{\\ln(1{,}016)} \\approx 43{,}67$.',
            votes: 18,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $h(40) \\approx 8679{,}73 \\approx 8680$ habitantes en 2020. b) Se duplica en $t = \\frac{\\ln 2}{\\ln 1{,}016} \\approx 43{,}67 \\approx 44$ años.',
      katex: 'a) \\; h(40) \\approx 8680\\text{ hab} \\quad ; \\quad b) \\; t = \\frac{\\ln(2)}{\\ln(1{,}016)} \\approx 44\\text{ años}',
    },
    examFrequency: '65% Media-Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 5: DECAIMIENTO RADIOACTIVO Y VIDA MEDIA
  // =========================================================================
  {
    id: 'am1-tp1-05',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 5,
    title: 'Problema 5: Decaimiento Radioactivo y Cálculo de Vida Media',
    shortTitle: 'Decaimiento radioactivo y vida media',
    shortSummary:
      'Determinar la constante de decaimiento k sabiendo que la vida media es 1690 años y calcular la masa restante a los 2500 años.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 5 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Decaimiento Exponencial', 'Vida Media', 'Análisis de Unidades'],
    statement: `Cierto elemento radioactivo tiene una vida media de $1690$ años. Empezando con $30$ miligramos habrá $q(t) = 30\\left(\\frac{1}{2}\\right)^{kt}$ miligramos, después de $t$ años. (Se conoce como vida media al tiempo necesario para que desaparezca la mitad de la sustancia inicial).

Determinar:

a) La constante $k$.

b) ¿Cuántos miligramos de sustancia habrá después de $2500$ años?`,
    initialData: [
      {
        label: 'Masa inicial (t = 0)',
        symbol: 'q(0)',
        value: '30',
        unit: 'mg',
        colorKey: 'distance',
        whyThisData:
          'Cantidad inicial de sustancia radioactiva al comenzar la medición ($q(0) = 30\\,(1/2)^0 = 30\\text{ mg}$).',
        mentionInStatement: '30 miligramos',
      },
      {
        label: 'Vida media del elemento',
        symbol: 't_{1/2}',
        value: '1690',
        unit: 'años',
        colorKey: 'time',
        whyThisData:
          'Instante en el que la masa se reduce exactamente a la mitad de la inicial: $q(1690) = 15\\text{ mg}$.',
        mentionInStatement: '1690 años',
      },
      {
        label: 'Tiempo de evaluación',
        symbol: 't_1',
        value: '2500',
        unit: 'años',
        colorKey: 'time',
        whyThisData:
          'Instante pedido en el inciso b) para evaluar la masa remanente $q(2500)$.',
        mentionInStatement: '2500 años',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Decaimiento Radioactivo q(t) = 30 · (1/2)^(t/1690)',
      subtitle: 'Curva exponencial decreciente con vida media t₁/₂ = 1690 años',
      xLabel: 't (años)',
      yLabel: 'q(t) (mg)',
      xRange: [0, 4000],
      yRange: [0, 34],
      probeInitial: 2500,
      curves: [
        {
          id: 'masa-radioactiva',
          label: 'q(t) = 30·(1/2)^(t/1690)',
          expr: '30*pow(0.5, x/1690)',
          color: '#38bdf8',
          domain: [0, 4000],
          lineWidth: 2.6,
        },
        {
          id: 'mitad',
          label: 'q₀/2 = 15 mg',
          expr: '15',
          color: '#fbbf24',
          dashed: true,
          domain: [0, 4000],
          lineWidth: 1.5,
        },
      ],
      points: [
        { x: 0, y: 30, label: '(0; 30)', style: 'closed', color: '#38bdf8' },
        { x: 1690, y: 15, label: 'Vida media (1690; 15)', style: 'critical', color: '#fbbf24' },
        { x: 2500, y: 10.76, label: '(2500; 10,76)', style: 'closed', color: '#34d399' },
      ],
    },
    strategy: {
      phenomenon:
        'Decaimiento exponencial de base $1/2$: cada intervalo de duración $t_{1/2} = 1690\\text{ años}$ la masa se reduce a la mitad.',
      referenceSystem:
        'Tiempo $t \\ge 0$ en $\\text{años}$ y masa $q(t)$ en $\\text{mg}$; para que el exponente $kt$ sea adimensional, la constante $k$ debe tener unidades de $\\text{años}^{-1}$.',
      roadmap:
        'Imponer $q(1690) = 15$ y comparar exponentes $\\to$ despejar $k = \\frac{1}{1690}\\text{ años}^{-1}$ $\\to$ evaluar $q(2500)$ sustituyendo $k$.',
    },
    glossary: [
      {
        symbol: 'k',
        name: 'Constante de decaimiento (base 1/2)',
        description: 'Inversa de la vida media del isótopo, medida en años⁻¹.',
        value: '\\frac{1}{1690} \\approx 5{,}9171 \\times 10^{-4}\\text{ años}^{-1}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'q(2500)',
        name: 'Masa residual a los 2500 años',
        description: 'Cantidad de elemento radioactivo remanente tras 2500 años.',
        value: '\\approx 10{,}76\\text{ mg}',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Determinación de la Constante k y Análisis Dimensional',
        questionPrompt: 'Determinar el valor y las unidades de la constante k.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Unidades de la Expresión',
            explanation:
              'La masa $q(t)$ y el coeficiente $30$ están expresados en miligramos ($\\text{mg}$), mientras que el tiempo $t$ está en $\\text{años}$. Dado que el exponente $k t$ de la potencia $(1/2)^{kt}$ debe ser una magnitud adimensional, la constante $k$ posee unidades inversas al tiempo:',
            formulaKatex: '[k] \\cdot [t] = 1 \\implies [k] = \\frac{1}{\\text{año}} = \\text{años}^{-1}',
            resultKatex: '[k] = \\text{años}^{-1}',
          },
          {
            stepNumber: 2,
            title: 'Cálculo de k mediante la Vida Media',
            explanation:
              'Por definición de vida media, al transcurrir $t = 1690\\text{ años}$ queda la mitad de los $30\\text{ mg}$ iniciales, es decir $q(1690) = 15\\text{ mg}$. Igualamos potencias de igual base $1/2$:',
            formulaKatex:
              '30\\left(\\frac{1}{2}\\right)^{1690\\,k} = 15 \\implies \\left(\\frac{1}{2}\\right)^{1690\\,k} = \\frac{1}{2} = \\left(\\frac{1}{2}\\right)^1',
            substitutionKatex: '1690\\,k = 1 \\implies k = \\frac{1}{1690}',
            resultKatex: 'k = \\frac{1}{1690}\\text{ años}^{-1} \\approx 5{,}9171 \\times 10^{-4}\\text{ años}^{-1}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Masa Remanente Después de 2500 Años',
        questionPrompt: 'Calcular cuántos miligramos de sustancia habrá tras t = 2500 años.',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluación de q(2500)',
            explanation:
              'Sustituimos $k = \\frac{1}{1690}$ y $t = 2500$ en la ley de decaimiento (manteniendo la fórmula matemática limpia sin unidades internas):',
            formulaKatex: 'q(t) = 30\\left(\\frac{1}{2}\\right)^{\\frac{t}{1690}}',
            substitutionKatex:
              'q(2500) = 30\\left(\\frac{1}{2}\\right)^{\\frac{2500}{1690}} = 30\\left(\\frac{1}{2}\\right)^{\\frac{250}{169}} \\approx 30 \\cdot 0{,}358665',
            resultKatex: 'q(2500) \\approx 10{,}76\\text{ mg}',
            keyTakeaway:
              'Como 2500 años está entre 1 vida media (1690 años → 15 mg) y 2 vidas medias (3380 años → 7,5 mg), el resultado 10,76 mg es físicamente coherente.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Modelo de Decaimiento Radioactivo por Vida Media',
      formula: 'q(t) = q_0\\left(\\frac{1}{2}\\right)^{\\frac{t}{t_{1/2}}} \\quad ; \\quad k = \\frac{1}{t_{1/2}}',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 79–100 de 100',
    },
    examTraps: [
      {
        title: 'Omitir las unidades de k (años⁻¹)',
        explanation:
          'La nota oficial al inicio de Aplicaciones exige analizar unidades de variables y constantes. Dejar $k$ sin $\\text{años}^{-1}$ descuenta puntaje en parciales de análisis dimensional.',
        mistakeType: 'Omisión de Unidades',
      },
      {
        title: 'Confundir el factor de base 1/2 con base e',
        explanation:
          'Si el modelo ya está escrito en base $1/2$, entonces $k = 1/t_{1/2}$; si estuviera escrito como $q_0 e^{-\\lambda t}$, recién ahí aparecería $\\lambda = \\frac{\\ln 2}{t_{1/2}}$.',
        mistakeType: 'Confusión de Base Exponencial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Usen la forma fraccionaria exacta $k = \\frac{1}{1690}$ al evaluar el inciso b) para no arrastrar errores de redondeo de $5{,}9171 \\times 10^{-4}$ en el exponente.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-05',
        author: 'Federico B. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿Hace falta aplicar logaritmos en el inciso a) para despejar $k$?',
        votes: 8,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'No hace falta porque ambos miembros tienen exactamente base $1/2$: $(1/2)^{1690k} = (1/2)^1 \\implies 1690k = 1$. Si aplicás $\\ln$, llegás al mismo $k = 1/1690$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $k = \\frac{1}{1690}\\text{ años}^{-1} \\approx 5{,}9171 \\times 10^{-4}\\text{ años}^{-1}$. b) $q(2500) \\approx 10{,}76\\text{ mg}$.',
      katex: 'a) \\; k = \\frac{1}{1690}\\text{ años}^{-1} \\approx 5{,}9171 \\times 10^{-4}\\text{ años}^{-1} \\quad ; \\quad b) \\; q(2500) \\approx 10{,}76\\text{ mg}',
    },
    examFrequency: '65% Media-Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 6: CORRIENTE ALTERNA SINUSOIDAL
  // =========================================================================
  {
    id: 'am1-tp1-06',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 6,
    title: 'Problema 6: Corriente Alterna Sinusoidal: Período, Amplitud y Frecuencia',
    shortTitle: 'Corriente alterna: período y amplitud',
    shortSummary:
      'Determinar período, intensidad máxima y frecuencia (períodos por segundo) de la corriente i(t) = 30 sen(100π t).',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 6 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Función Sinusoidal', 'Período', 'Frecuencia', 'Función Acotada'],
    statement: `La intensidad de corriente en un circuito eléctrico está gobernada por la función $i(t) = 30\\,\\sen(100\\pi\\,t)$ amperes, donde $t$ es el tiempo medido en segundos, determinar:

a) El período.

b) La máxima intensidad de corriente.

c) ¿Cuántos períodos hay en un segundo?`,
    initialData: [
      {
        label: 'Amplitud de corriente',
        symbol: 'I_{\\text{máx}}',
        value: '30',
        unit: 'A',
        colorKey: 'force',
        whyThisData:
          'Factor multiplicativo delante de $\\sen(100\\pi t)$; determina el valor pico de la corriente en amperes.',
        mentionInStatement: '30',
      },
      {
        label: 'Pulsación angular',
        symbol: '\\omega',
        value: '100\\pi',
        unit: 'rad/s',
        colorKey: 'optics',
        whyThisData:
          'Multiplica al tiempo $t$ en segundos para formar el argumento angular en radianes; fija la duración del período.',
        mentionInStatement: '100\\pi',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Corriente Alterna i(t) = 30 sen(100π t)',
      subtitle: 'Dos ciclos completos en t ∈ [0; 0,04] s (T = 1/50 s = 0,02 s)',
      xLabel: 't (s)',
      yLabel: 'i(t) (A)',
      xRange: [0, 0.04],
      yRange: [-35, 35],
      probeInitial: 0.005,
      curves: [
        {
          id: 'corriente',
          label: 'i(t) = 30·sen(100π·t)',
          expr: '30*sin(100*PI*x)',
          color: '#38bdf8',
          domain: [0, 0.04],
          lineWidth: 2.5,
        },
      ],
      points: [
        { x: 0.005, y: 30, label: 'Máximo (0,005; 30)', style: 'critical', color: '#34d399' },
        { x: 0.015, y: -30, label: 'Mínimo (0,015; -30)', style: 'critical', color: '#f87171' },
        { x: 0.02, y: 0, label: '1 período T = 0,02 s', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Oscilación armónica sinusoidal de corriente alterna $i(t) = A\\,\\sen(\\omega t)$: su período surge de igualar $\\omega T = 2\\pi$, su cota superior de $-1 \\le \\sen(\\cdot) \\le 1$, y su frecuencia de $1/T$.',
      referenceSystem:
        'Tiempo $t$ en segundos ($\\text{s}$), intensidad $i(t)$ y amplitud $30$ en amperes ($\\text{A}$), y pulsación $100\\pi$ en $\\text{rad/s}$ (o $\\text{s}^{-1}$).',
      roadmap:
        'Analizar unidades $\\to$ despejar período $T = \\frac{2\\pi}{\\omega}$ $\\to$ acotar $|i(t)| \\le 30$ $\\to$ dividir $1\\text{ s}$ por $T$ para hallar ciclos por segundo.',
    },
    glossary: [
      {
        symbol: 'T',
        name: 'Período de la señal',
        description: 'Menor intervalo positivo de tiempo tras el cual se repite el ciclo sinusoidal.',
        value: '\\frac{1}{50}\\text{ s} = 0{,}02\\text{ s}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'I_{\\text{máx}}',
        name: 'Intensidad máxima (amplitud)',
        description: 'Valor pico positivo que alcanza i(t) cuando sen(100π t) = 1.',
        value: '30\\text{ A}',
        colorKey: 'force',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'f',
        name: 'Frecuencia (períodos por segundo)',
        description: 'Cantidad de ciclos completos contenidos en 1 segundo.',
        value: '50\\text{ períodos/s (Hz)}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Cálculo del Período T',
        questionPrompt: 'Determinar el período de la función intensidad de corriente.',
        steps: [
          {
            stepNumber: 1,
            title: 'Análisis de Unidades y Definición de Período',
            explanation:
              'La variable $t$ se mide en $\\text{s}$, la amplitud $30$ en amperes ($\\text{A}$) y el coeficiente $100\\pi$ en $\\text{rad/s}$ para que el argumento $100\\pi t$ quede en radianes. Dado que el seno tiene período fundamental $2\\pi$, un período $T > 0$ cumple $i(t + T) = i(t)$ cuando el argumento aumenta en $2\\pi$:',
            formulaKatex: '100\\pi (t + T) = 100\\pi t + 2\\pi \\implies 100\\pi T = 2\\pi',
            substitutionKatex: 'T = \\frac{2\\pi}{100\\pi}',
            resultKatex: 'T = \\frac{1}{50}\\text{ s} = 0{,}02\\text{ s}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Máxima Intensidad de Corriente',
        questionPrompt: 'Determinar el valor máximo que alcanza i(t).',
        steps: [
          {
            stepNumber: 1,
            title: 'Acotación de la Función Seno',
            explanation:
              'Para todo $t \\in \\R$ la función seno verifica $-1 \\le \\sen(100\\pi t) \\le 1$. Multiplicando la desigualdad por la constante positiva $30$:',
            formulaKatex: '-1 \\le \\sen(100\\pi t) \\le 1 \\implies -30 \\le 30\\,\\sen(100\\pi t) \\le 30',
            substitutionKatex: 'i(t) = 30 \\iff \\sen(100\\pi t) = 1 \\; \\left(\\text{por ejemplo en } t = \\frac{1}{200}\\text{ s}\\right)',
            resultKatex: 'I_{\\text{máx}} = 30\\text{ amperes}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Cantidad de Períodos en un Segundo',
        questionPrompt: 'Calcular cuántos períodos completos entran en 1 segundo.',
        steps: [
          {
            stepNumber: 1,
            title: 'Cálculo de la Frecuencia',
            explanation:
              'Si cada ciclo completo dura $T = \\frac{1}{50}\\text{ s}$, la cantidad $n$ de períodos contenidos en $\\Delta t = 1\\text{ s}$ es:',
            formulaKatex: 'f = \\frac{1\\text{ s}}{T}',
            substitutionKatex: 'f = \\frac{1}{1/50} = 50',
            resultKatex: '50\\text{ períodos en un segundo } (50\\text{ Hz})',
            keyTakeaway:
              'La frecuencia de 50 Hz obtenida coincide con la frecuencia estándar de la red eléctrica domiciliaria en Argentina.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Parámetros de una Función Sinusoidal Acotada',
      formula: 'i(t) = A\\,\\sen(\\omega t) \\implies T = \\frac{2\\pi}{\\omega} \\; ; \\quad |i(t)| \\le |A| \\; ; \\quad f = \\frac{1}{T}',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 2 de 26',
    },
    examTraps: [
      {
        title: 'Confundir el período de sen(u) con π en lugar de 2π',
        explanation:
          'El período fundamental de $\\sen(u)$ y $\\cos(u)$ es $2\\pi$ (no $\\pi$, que corresponde a $\\tg(u)$). Usar $\\pi/(100\\pi)$ da $1/100\\text{ s}$, la mitad del período real.',
        mistakeType: 'Error Trigonométrico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En el TP 1 justificamos el máximo usando la acotación $-1 \\le \\sen(u) \\le 1$ y exhibiendo un instante en que se alcanza $+1$, sin recurrir todavía a herramientas de cálculo diferencial.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-06',
        author: 'Julián M. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 4 días',
        question: '¿Si el coeficiente hubiera sido $-30$ en vez de $30$, la máxima intensidad seguiría siendo $30\\text{ A}$?',
        votes: 10,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, porque cuando $\\sen(100\\pi t) = -1$ tendrías $(-30)(-1) = +30\\text{ A}$. En general la amplitud máxima es $|A|$.',
            votes: 13,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $T = \\frac{1}{50}\\text{ s}$; b) $30\\text{ amperes}$; c) $50\\text{ períodos}$ en un segundo.',
      katex: 'a) \\; T = \\frac{1}{50}\\text{ s} \\quad ; \\quad b) \\; I_{\\text{máx}} = 30\\text{ A} \\quad ; \\quad c) \\; 50\\text{ períodos}',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 7: MENOR INSTANTE POSITIVO PARA CORRIENTE DESFASADA
  // =========================================================================
  {
    id: 'am1-tp1-07',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 7,
    title: 'Problema 7: Menor Instante Positivo en Corriente Alterna Desfasada',
    shortTitle: 'Menor t > 0 para i(t) = 15 A',
    shortSummary:
      'Resolver 30 sen[100π(t − 0,2)] = 15 en R mediante familias generales con k ∈ Z y hallar el menor t > 0.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 7 (Práctica 1)',
    difficulty: 'Intermedio',
    tags: ['Ecuaciones Trigonométricas', 'Periodicidad', 'Desfasaje'],
    statement: `En el circuito anterior ahora la intensidad de corriente está gobernada por la función $i(t) = 30\\,\\sen[100\\pi(t - 0{,}2)]$ amperes, donde $t$ es el tiempo medido en segundos. Determinar el valor positivo más pequeño de $t$ para que la corriente sea de $15$ amperes.`,
    initialData: [
      {
        label: 'Desfasaje temporal',
        symbol: 't_0',
        value: '0{,}2',
        unit: 's',
        colorKey: 'time',
        whyThisData:
          'Corrimiento horizontal en el tiempo; equivale exactamente a $10$ períodos completos ($10 \\cdot 0{,}02\\text{ s}$), por lo que la señal mantiene soluciones positivas muy cercanas a $t = 0$.',
        mentionInStatement: '0{,}2',
      },
      {
        label: 'Corriente objetivo',
        symbol: 'i_{\\text{obj}}',
        value: '15',
        unit: 'A',
        colorKey: 'force',
        whyThisData:
          'Representa la mitad de la amplitud ($15/30 = 1/2$), generando la ecuación trigonométrica elemental $\\sen(\\theta) = 1/2$.',
        mentionInStatement: '15 amperes',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Resolución Gráfica de 30 sen[100π(t − 0,2)] = 15',
      subtitle: 'Primeros cruces positivos con i = 15 A en t ∈ [0; 0,025] s',
      xLabel: 't (s)',
      yLabel: 'i(t) (A)',
      xRange: [0, 0.025],
      yRange: [-35, 35],
      probeInitial: 0.00167,
      curves: [
        {
          id: 'corriente-desfasada',
          label: 'i(t) = 30·sen[100π(t - 0,2)]',
          expr: '30*sin(100*PI*(x - 0.2))',
          color: '#38bdf8',
          domain: [0, 0.025],
          lineWidth: 2.5,
        },
        {
          id: 'nivel-15',
          label: 'i = 15 A',
          expr: '15',
          color: '#fbbf24',
          dashed: true,
          domain: [0, 0.025],
          lineWidth: 1.7,
        },
      ],
      points: [
        { x: 1 / 600, y: 15, label: 'Mínimo t = 1/600 s', style: 'critical', color: '#34d399' },
        { x: 5 / 600, y: 15, label: 'Segundo cruce 1/120 s', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Resolución de una ecuación trigonométrica periódica buscando la mínima raíz estrictamente positiva entre todas las familias $\\theta = \\frac{\\pi}{6} + 2k\\pi$ y $\\theta = \\frac{5\\pi}{6} + 2k\\pi$ ($k \\in \\Z$).',
      referenceSystem:
        'Eje temporal $t > 0$ en $\\text{s}$, amplitud $30$ e intensidad objetivo $15$ en $\\text{A}$, pulsación $100\\pi$ en $\\text{rad/s}$ y desplazamiento $0{,}2$ en $\\text{s}$.',
      roadmap:
        'Igualar $i(t) = 15$ $\\to$ escribir las dos familias completas con $k \\in \\Z$ $\\to$ exigir $t > 0$ para hallar el mínimo entero $k$ en cada familia $\\to$ comparar resultados.',
    },
    glossary: [
      {
        symbol: 't_{\\text{mín}}',
        name: 'Menor instante positivo',
        description: 'Primer tiempo t > 0 en que la corriente alcanza 15 A.',
        value: '\\frac{1}{600}\\text{ s} \\approx 0{,}00167\\text{ s}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'k',
        name: 'Parámetro entero de periodicidad',
        description: 'Entero k ∈ Z que recorre los infinitos ciclos de la función seno.',
        value: 'k = -10\\text{ (en la familia } \\pi/6\\text{)}',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Planteo de la Ecuación Trigonométrica y Unidades',
        explanation:
          'Con $t$ y $0{,}2$ medidos en $\\text{s}$, $100\\pi$ en $\\text{rad/s}$ y $30$ e $i(t)$ en $\\text{A}$, imponemos $i(t) = 15$ y dividimos ambos miembros por $30$:',
        formulaKatex: '30\\,\\sen[100\\pi(t - 0{,}2)] = 15 \\implies \\sen[100\\pi(t - 0{,}2)] = \\frac{1}{2}',
        resultKatex: '\\sen[100\\pi(t - 0{,}2)] = \\frac{1}{2}',
      },
      {
        stepNumber: 2,
        title: 'Familias Completas de Soluciones (k ∈ Z)',
        explanation:
          'En la circunferencia trigonométrica, $\\sen(\\theta) = \\frac{1}{2}$ admite dos familias de ángulos con $k \\in \\Z$: $\\theta = \\frac{\\pi}{6} + 2k\\pi$ (primer cuadrante) y $\\theta = \\frac{5\\pi}{6} + 2k\\pi$ (segundo cuadrante). Como $0{,}2 = \\frac{1}{5}$, despejamos $t$ en ambas:',
        formulaKatex:
          '\\begin{aligned} 100\\pi\\left(t - \\frac{1}{5}\\right) &= \\frac{\\pi}{6} + 2k\\pi &\\lor \\quad 100\\pi\\left(t - \\frac{1}{5}\\right) &= \\frac{5\\pi}{6} + 2k\\pi \\\\ t - \\frac{1}{5} &= \\frac{1}{600} + \\frac{k}{50} &\\lor \\quad t - \\frac{1}{5} &= \\frac{5}{600} + \\frac{k}{50} \\end{aligned}',
        substitutionKatex:
          't_1(k) = \\frac{120 + 1 + 12k}{600} = \\frac{121 + 12k}{600} \\quad ; \\quad t_2(k) = \\frac{125 + 12k}{600} \\quad (k \\in \\Z)',
        resultKatex: 't_1 = \\frac{121 + 12k}{600} \\quad \\lor \\quad t_2 = \\frac{125 + 12k}{600}',
      },
      {
        stepNumber: 3,
        title: 'Selección del Menor Valor Positivo',
        explanation:
          'Imponemos $t > 0$ en cada familia para encontrar el menor entero $k \\in \\Z$ admisible:',
        formulaKatex:
          '\\begin{aligned} 121 + 12k > 0 \\implies k > -\\frac{121}{12} \\approx -10{,}08 &\\implies k_{\\text{mín}} = -10 \\implies t_1 = \\frac{121 - 120}{600} = \\frac{1}{600}\\text{ s} \\\\ 125 + 12k > 0 \\implies k > -\\frac{125}{12} \\approx -10{,}42 &\\implies k_{\\text{mín}} = -10 \\implies t_2 = \\frac{125 - 120}{600} = \\frac{5}{600}\\text{ s} \\end{aligned}',
        resultKatex: 't_{\\text{mín}} = \\frac{1}{600}\\text{ s} \\approx 0{,}00167\\text{ s}',
        didacticNotes: [
          'Verificación por periodicidad: $100\\pi(t - 0{,}2) = 100\\pi t - 20\\pi$, y como $20\\pi = 10 \\cdot (2\\pi)$, la función coincide exactamente con $30\\,\\sen(100\\pi t)$ en todo $\\R$. Por eso el primer cruce positivo ocurre en $100\\pi t = \\frac{\\pi}{6} \\implies t = \\frac{1}{600}\\text{ s}$.',
        ],
      },
    ],
    referenceFormula: {
      title: 'Solución General de Ecuación Trigonométrica sen(θ) = c',
      formula: '\\sen(\\theta) = \\sen(\\alpha) \\iff \\theta = \\alpha + 2k\\pi \\; \\lor \\; \\theta = (\\pi - \\alpha) + 2k\\pi \\quad (k \\in \\Z)',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 79–100 de 100',
    },
    examTraps: [
      {
        title: 'Tomar k = 0 mecánicamente y responder 121/600 s',
        explanation:
          'Aplicar $\\arcsen(1/2) = \\pi/6$ sin sumar $+2k\\pi$ ($k \\in \\Z$) entrega $t = 0{,}2 + 1/600 = 121/600\\text{ s}$, pasando por alto $10$ ciclos positivos previos entre $t = 0$ y $t = 0{,}2\\text{ s}$.',
        mistakeType: 'Trampa Clásica de Parcial',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Nunca resuelvan $\\sen(\\theta) = c$ tomando solo el valor principal del $\\arcsen(c)$: escriban siempre ambas ramas con $+2k\\pi$ ($k \\in \\Z$) y recién al final filtren la condición del dominio ($t > 0$).',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-07',
        author: 'Nicolás D. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿Está permitido simplificar $\\sen(100\\pi t - 20\\pi) = \\sen(100\\pi t)$ desde el principio?',
        votes: 17,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Sí, justificando que $20\\pi$ es un múltiplo entero de $2\\pi$ (período del seno). De hecho es una forma elegante de verificar que $t = 1/600\\text{ s}$ es correcto.',
            votes: 21,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'El valor positivo más pequeño de $t$ para que $i(t) = 15\\text{ A}$ es $t = \\frac{1}{600}\\text{ segundos}$.',
      katex: 't = \\frac{1}{600}\\text{ s}',
    },
    examFrequency: '85% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 8: CRUCES POR EL EJE X EN MOVIMIENTO CIRCULAR
  // =========================================================================
  {
    id: 'am1-tp1-08',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 8,
    title: 'Problema 8: Cruces por el Eje x en Movimiento Circular Uniforme',
    shortTitle: 'Cruces por el eje x de y(t)',
    shortSummary:
      'Hallar todos los instantes t en que y(t) = 2 cos(πt − π/12) se anula y explicar por qué existen infinitos cruces periódicos.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 8 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Ceros Trigonométricos', 'Movimiento Circular', 'Periodicidad'],
    statement: `Un objeto viaja por una vía circular, centrada en el origen, con velocidad angular constante. La coordenada $y$ de la posición del objeto en función del tiempo $t$ medido en segundos es dada por $y(t) = 2\\cos\\left(\\pi\\,t - \\frac{\\pi}{12}\\right)\\text{ cm}$. ¿En qué tiempo $t$ el objeto cruza el eje $x$? ¿Existe un solo $t$?`,
    initialData: [
      {
        label: 'Radio de la trayectoria (amplitud)',
        symbol: 'R',
        value: '2',
        unit: 'cm',
        colorKey: 'distance',
        whyThisData:
          'Coordenada vertical máxima del móvil en la circunferencia centrada en el origen.',
        mentionInStatement: '2',
      },
      {
        label: 'Velocidad angular',
        symbol: '\\omega',
        value: '\\pi',
        unit: 'rad/s',
        colorKey: 'optics',
        whyThisData:
          'Determina un período de revolución completo $T = \\frac{2\\pi}{\\pi} = 2\\text{ s}$ y cruces del eje $x$ cada medio período ($1\\text{ s}$).',
        mentionInStatement: '\\pi',
      },
      {
        label: 'Fase inicial',
        symbol: '\\varphi_0',
        value: '-\\frac{\\pi}{12}',
        unit: 'rad',
        colorKey: 'optics',
        whyThisData:
          'Ángulo inicial en $t = 0$; desplaza el primer cruce por el eje $x$ desde $0{,}5\\text{ s}$ hasta $\\frac{7}{12}\\text{ s}$.',
        mentionInStatement: '-\\frac{\\pi}{12}',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Coordenada Vertical y(t) = 2 cos(πt − π/12)',
      subtitle: 'Los ceros de y(t) señalan los sucesivos cruces del objeto por el eje x',
      xLabel: 't (s)',
      yLabel: 'y(t) (cm)',
      xRange: [0, 3.5],
      yRange: [-2.6, 2.6],
      probeInitial: 7 / 12,
      curves: [
        {
          id: 'coord-y',
          label: 'y(t) = 2·cos(πt - π/12)',
          expr: '2*cos(PI*x - PI/12)',
          color: '#38bdf8',
          domain: [0, 3.5],
          lineWidth: 2.5,
        },
      ],
      points: [
        { x: 7 / 12, y: 0, label: 't₀ = 7/12 s', style: 'critical', color: '#34d399' },
        { x: 19 / 12, y: 0, label: 't₁ = 19/12 s', style: 'closed', color: '#fbbf24' },
        { x: 31 / 12, y: 0, label: 't₂ = 31/12 s', style: 'closed', color: '#fbbf24' },
      ],
    },
    strategy: {
      phenomenon:
        'Un móvil sobre una circunferencia centrada en el origen cruza el eje horizontal $x$ cada vez que su ordenada se anula ($y(t) = 0$), lo cual ocurre dos veces por vuelta (cada medio período).',
      referenceSystem:
        'Tiempo $t \\ge 0$ en segundos ($\\text{s}$), ordenada $y(t)$ y amplitud $2$ en centímetros ($\\text{cm}$), $\\omega = \\pi\\text{ rad/s}$ y fase inicial $-\\frac{\\pi}{12}\\text{ rad}$.',
      roadmap:
        'Traducir "cruzar el eje $x$" a $y(t) = 0$ $\\to$ escribir los ceros del coseno $\\theta = \\frac{\\pi}{2} + k\\pi$ $\\to$ despejar $t$ y concluir que hay infinitos instantes periódicos.',
    },
    glossary: [
      {
        symbol: 't_0',
        name: 'Primer instante de cruce (t ≥ 0)',
        description: 'Primer momento en que el móvil pasa por el eje x (y = 0) con k = 0.',
        value: '\\frac{7}{12}\\text{ s} \\approx 0{,}583\\text{ s}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'T/2',
        name: 'Semiperíodo entre cruces',
        description: 'Intervalo constante entre dos cruces consecutivos del eje x.',
        value: '1\\text{ s}',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [],
    steps: [
      {
        stepNumber: 1,
        title: 'Condición Geométrica de Cruce por el Eje x y Unidades',
        explanation:
          'Los puntos pertenecientes al eje $x$ tienen ordenada nula ($y = 0$). Con $t$ en $\\text{s}$, $2$ y $y(t)$ en $\\text{cm}$, $\\pi$ en $\\text{rad/s}$ y $\\frac{\\pi}{12}$ en $\\text{rad}$, planteamos:',
        formulaKatex: '2\\cos\\left(\\pi t - \\frac{\\pi}{12}\\right) = 0 \\implies \\cos\\left(\\pi t - \\frac{\\pi}{12}\\right) = 0',
        resultKatex: '\\cos\\left(\\pi t - \\frac{\\pi}{12}\\right) = 0',
      },
      {
        stepNumber: 2,
        title: 'Resolución General de los Ceros del Coseno',
        explanation:
          'El coseno se anula en los múltiplos impares de $\\frac{\\pi}{2}$, es decir $\\theta = \\frac{\\pi}{2} + k\\pi$ con $k \\in \\Z$. Despejamos $t$:',
        formulaKatex: '\\pi t - \\frac{\\pi}{12} = \\frac{\\pi}{2} + k\\pi \\quad (k \\in \\Z)',
        substitutionKatex:
          't - \\frac{1}{12} = \\frac{1}{2} + k \\implies t = \\frac{6}{12} + \\frac{1}{12} + k = \\frac{7}{12} + k',
        resultKatex: 't = \\frac{7}{12} + k\\text{ s} \\quad (k \\in \\Z)',
      },
      {
        stepNumber: 3,
        title: 'Respuesta Física para t ≥ 0 y Unicidad',
        explanation:
          'Considerando tiempos físicos no negativos ($t \\ge 0$), la condición $\\frac{7}{12} + k \\ge 0$ exige $k \\ge 0$ (es decir $k \\in \\N_0 = \\{0, 1, 2, \\dots\\}$). Por lo tanto, el primer cruce ocurre en $t = \\frac{7}{12}\\text{ s}$ ($k=0$), seguido por infinitos cruces cada $1\\text{ s}$ ($\\frac{19}{12}\\text{ s}, \\frac{31}{12}\\text{ s}, \\dots$): **no existe un solo $t$** porque el movimiento es circular periódico de período $T = \\frac{2\\pi}{\\pi} = 2\\text{ s}$.',
        formulaKatex: 't_0 = \\frac{7}{12}\\text{ s} \\; ; \\quad t_k = \\frac{7}{12} + k\\text{ s} \\quad (k \\in \\N_0)',
        resultKatex:
          '\\text{No existe un único } t: \\; t = \\frac{7}{12}\\text{ s} \\text{ (primer cruce) y } t = \\frac{7}{12} + k\\text{ s} \\; (k \\in \\N)',
        keyTakeaway:
          'Un movimiento circular continuo atraviesa el eje x dos veces en cada revolución completa: una vez subiendo y otra bajando, separadas por T/2 = 1 s.',
      },
    ],
    referenceFormula: {
      title: 'Ceros de la Función Coseno',
      formula: '\\cos(\\theta) = 0 \\iff \\theta = \\frac{\\pi}{2} + k\\pi \\quad (k \\in \\Z)',
      canonDoc: 'Compendio AM I UTNIANOS (Tincho Stereo)',
      canonPage: 'Páginas 79–100 de 100',
    },
    examTraps: [
      {
        title: 'Responder únicamente el primer cruce (7/12 s) olvidando la periodicidad',
        explanation:
          'El enunciado pregunta explícitamente "¿Existe un solo $t$?". Usar $\\arccos(0) = \\pi/2$ sin agregar $+k\\pi$ omite los infinitos cruces posteriores.',
        mistakeType: 'Respuesta Incompleta',
      },
      {
        title: 'Sumar +2kπ en lugar de +kπ para cos(θ) = 0',
        explanation:
          'El coseno se anula tanto en $\\frac{\\pi}{2}$ como en $\\frac{3\\pi}{2}$ (a distancia $\\pi$); usar $+2k\\pi$ solo captura la mitad de los cruces (cada $2\\text{ s}$ en vez de cada $1\\text{ s}$).',
        mistakeType: 'Error Trigonométrico',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Noten cómo en las respuestas de la guía escriben $t = \\frac{7}{12}\\text{ segundos}$ (para $k=0$) y luego $t = \\frac{7}{12} + k, \\; k \\in \\N$ (los cruces sucesivos para $k \\ge 1$). Aclarar $k \\in \\N_0$ unifica ambos casos sin ambigüedad.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-08',
        author: 'Valeria S. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 3 días',
        question: '¿Por qué la respuesta de la guía pone $k \\in \\N$ si para obtener $7/12$ hace falta $k = 0$?',
        votes: 16,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Porque en la respuesta impresa listaron por separado el primer instante ($7/12$) y luego los siguientes ($7/12 + k$ con $k \\in \\N = \\{1, 2, 3, \\dots\\}$), o bien adoptan la convención $0 \\in \\N$. Si escribís $t = \\frac{7}{12} + k$ con $k \\in \\N_0$, cubrís todos los cruces para $t \\ge 0$ de una vez.',
            votes: 20,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'No existe un único $t$: cruza el eje $x$ por primera vez en $t = \\frac{7}{12}\\text{ s}$ y luego cada $1\\text{ s}$ en $t = \\frac{7}{12} + k\\text{ s}$ ($k \\in \\N$, o $k \\in \\N_0$ incluyéndolo).',
      katex: 't = \\frac{7}{12}\\text{ s} \\; ; \\quad t = \\frac{7}{12} + k\\text{ s} \\; (k \\in \\N) \\quad \\text{(infinitos instantes)}',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 9: ECUACIONES E INECUACIONES CON MÓDULO EN LA RECTA REAL
  // =========================================================================
  {
    id: 'am1-tp1-09',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 9,
    title: 'Problema 9: Ecuaciones e Inecuaciones con Valor Absoluto en R',
    shortTitle: 'Valor absoluto sobre la recta real',
    shortSummary:
      'Resolver y representar sobre la recta real cuatro condiciones de distancia con valor absoluto: |x − 3| = 2, |x + 5| < 3, |x + 2| ≥ 1 y |2x + 1| ≤ 3.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 9 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Valor Absoluto', 'Distancia en R', 'Inecuaciones', 'Recta Real'],
    statement: `Graficar sobre la recta real:

a) $|x - 3| = 2$

b) $|x + 5| < 3$

c) $|x + 2| \\ge 1$

d) $|2x + 1| \\le 3$`,
    initialData: [
      {
        label: 'Interpretación geométrica del módulo',
        symbol: '|x - a|',
        value: 'd(x; a)',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'El valor absoluto $|x - a|$ mide la distancia sobre la recta real entre $x$ y el centro $a$.',
        mentionInStatement: '|x - 3|',
      },
      {
        label: 'Propiedad menor o igual (k > 0)',
        symbol: '|u| \\le k',
        value: '-k \\le u \\le k',
        unit: 'adim.',
        colorKey: 'velocity',
        whyThisData:
          'Transforma desigualdades de cercanía al centro en un único intervalo acotado.',
        mentionInStatement: '|x + 5| < 3',
      },
      {
        label: 'Propiedad mayor o igual (k > 0)',
        symbol: '|u| \\ge k',
        value: 'u \\le -k \\; \\lor \\; u \\ge k',
        unit: 'adim.',
        colorKey: 'force',
        whyThisData:
          'Transforma desigualdades de alejamiento respecto del centro en la unión de dos semirrectas opuestas.',
        mentionInStatement: '|x + 2| \\ge 1',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Representación de los 4 Conjuntos sobre la Recta Real',
      subtitle: 'Pistas horizontales por inciso: y = 4 (a), y = 3 (b), y = 2 (c), y = 1 (d)',
      xLabel: 'x (recta real)',
      yLabel: 'Inciso (pista)',
      xRange: [-10, 8],
      yRange: [0, 5],
      probeInitial: -5,
      curves: [
        {
          id: 'inciso-b',
          label: 'b) (-8; -2) en y = 3',
          expr: '3',
          color: '#34d399',
          domain: [-8, -2],
          lineWidth: 4,
        },
        {
          id: 'inciso-c-izq',
          label: 'c) (-∞; -3] en y = 2',
          expr: '2',
          color: '#f87171',
          domain: [-10, -3],
          lineWidth: 4,
        },
        {
          id: 'inciso-c-der',
          label: 'c) [-1; +∞) en y = 2',
          expr: '2',
          color: '#f87171',
          domain: [-1, 8],
          lineWidth: 4,
        },
        {
          id: 'inciso-d',
          label: 'd) [-2; 1] en y = 1',
          expr: '1',
          color: '#c084fc',
          domain: [-2, 1],
          lineWidth: 4,
        },
        {
          id: 'inciso-a-guia',
          label: 'a) guía y = 4 (S = {1; 5})',
          expr: '4',
          color: '#38bdf8',
          dashed: true,
          domain: [-10, 8],
          lineWidth: 1,
        },
      ],
      points: [
        { x: 1, y: 4, label: 'a) x = 1', style: 'closed', color: '#38bdf8' },
        { x: 5, y: 4, label: 'a) x = 5', style: 'closed', color: '#38bdf8' },
        { x: -8, y: 3, label: 'b) (-8)', style: 'open', color: '#34d399' },
        { x: -2, y: 3, label: 'b) (-2)', style: 'open', color: '#34d399' },
        { x: -3, y: 2, label: 'c) [-3]', style: 'closed', color: '#f87171' },
        { x: -1, y: 2, label: 'c) [-1]', style: 'closed', color: '#f87171' },
        { x: -2, y: 1, label: 'd) [-2]', style: 'closed', color: '#c084fc' },
        { x: 1, y: 1, label: 'd) [1]', style: 'closed', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Resolución algebraica y geométrica de ecuaciones e inecuaciones con valor absoluto usando la interpretación de $|x - a|$ como distancia al centro $a$ sobre la recta real.',
      referenceSystem:
        'Recta real $\\R$ con círculos llenos ($\\bullet$) / corchetes para extremos incluidos y círculos vacíos ($\\circ$) / paréntesis para extremos excluidos.',
      roadmap:
        'Desdoblar cada ecuación o desigualdad de módulo según el signo de comparación ($=, <, \\ge, \\le$) $\\to$ despejar $x$ $\\to$ expresar en notación de conjunto/intervalo y graficar.',
    },
    glossary: [
      {
        symbol: 'S_a',
        name: 'Solución inciso a)',
        description: 'Dos puntos aislados a distancia exacta 2 de x = 3.',
        value: '\\{1; 5\\}',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'S_b',
        name: 'Solución inciso b)',
        description: 'Intervalo abierto de centro −5 y radio 3.',
        value: '(-8; -2)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'S_c',
        name: 'Solución inciso c)',
        description: 'Unión de dos semirrectas cerradas exteriores a (−3; −1).',
        value: '(-\\infty; -3] \\cup [-1; +\\infty)',
        colorKey: 'acceleration',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'S_d',
        name: 'Solución inciso d)',
        description: 'Intervalo cerrado centrado en −1/2 con radio 3/2.',
        value: '[-2; 1]',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Resolución de |x − 3| = 2',
        questionPrompt: 'Resolver |x − 3| = 2 y graficar sobre la recta real.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desdoblamiento de la Ecuación con Módulo',
            explanation:
              'Los puntos cuya distancia a $3$ es exactamente $2$ se obtienen desplazándose $2$ unidades hacia la izquierda y $2$ unidades hacia la derecha de $3$:',
            formulaKatex: '|x - 3| = 2 \\iff x - 3 = 2 \\; \\lor \\; x - 3 = -2',
            substitutionKatex: 'x = 3 + 2 = 5 \\; \\lor \\; x = 3 - 2 = 1',
            resultKatex: 'S_a = \\{1; 5\\} \\quad \\text{(dos puntos marcados con } \\bullet \\text{ en } 1 \\text{ y } 5\\text{)}',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Resolución de |x + 5| < 3',
        questionPrompt: 'Resolver |x + 5| < 3 y graficar sobre la recta real.',
        steps: [
          {
            stepNumber: 1,
            title: 'Desigualdad Doble de Cercanía',
            explanation:
              'Reescribimos $|x + 5| = |x - (-5)| < 3$: son los números reales cuya distancia a $-5$ es estrictamente menor que $3$:',
            formulaKatex: '|x + 5| < 3 \\iff -3 < x + 5 < 3',
            substitutionKatex: '-3 - 5 < x < 3 - 5 \\iff -8 < x < -2',
            resultKatex: 'S_b = (-8; -2) \\quad \\text{(segmento abierto entre } -8 \\text{ y } -2\\text{)}',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Resolución de |x + 2| ≥ 1',
        questionPrompt: 'Resolver |x + 2| ≥ 1 y graficar sobre la recta real.',
        steps: [
          {
            stepNumber: 1,
            title: 'Disyunción de Semirrectas Exteriores',
            explanation:
              'La condición $|x - (-2)| \\ge 1$ pide que la distancia de $x$ a $-2$ sea al menos $1$, por lo que se divide en dos desigualdades disyuntas:',
            formulaKatex: '|x + 2| \\ge 1 \\iff x + 2 \\le -1 \\; \\lor \\; x + 2 \\ge 1',
            substitutionKatex: 'x \\le -3 \\; \\lor \\; x \\ge -1',
            resultKatex: 'S_c = (-\\infty; -3] \\cup [-1; +\\infty) \\quad \\text{(extremos } -3 \\text{ y } -1 \\text{ incluidos)}',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Resolución de |2x + 1| ≤ 3',
        questionPrompt: 'Resolver |2x + 1| ≤ 3 y graficar sobre la recta real.',
        steps: [
          {
            stepNumber: 1,
            title: 'Despeje de x en la Desigualdad Doble',
            explanation:
              'Convertimos $|2x + 1| \\le 3$ en una doble desigualdad, restamos $1$ en los tres miembros y dividimos por $2 > 0$ (también se puede factorizar $2\\left|x + \\frac{1}{2}\\right| \\le 3 \\iff \\left|x + \\frac{1}{2}\\right| \\le \\frac{3}{2}$):',
            formulaKatex: '|2x + 1| \\le 3 \\iff -3 \\le 2x + 1 \\le 3',
            substitutionKatex: '-4 \\le 2x \\le 2 \\iff -2 \\le x \\le 1',
            resultKatex: 'S_d = [-2; 1] \\quad \\text{(segmento cerrado entre } -2 \\text{ y } 1\\text{)}',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Propiedades del Valor Absoluto y Distancia en R',
      formula: '|x - a| < r \\iff a - r < x < a + r \\quad ; \\quad |x - a| \\ge r \\iff x \\le a - r \\; \\lor \\; x \\ge a + r \\quad (r > 0)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 1 de 26',
    },
    examTraps: [
      {
        title: 'Escribir desigualdades encadenadas imposibles en el caso ≥',
        explanation:
          'En $|x + 2| \\ge 1$ es **falso** escribir $1 \\le x + 2 \\le -1$ (ningún número es a la vez $\\ge 1$ y $\\le -1$). La desigualdad $|u| \\ge k$ siempre genera una disyunción ($\\lor$) y unión de dos semirrectas.',
        mistakeType: 'Error Lógico de Desigualdades',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'Acostúmbrense a leer $|x - a|$ como "distancia entre $x$ y $a$": así verifican mentalmente en segundos el centro y el radio antes de hacer cuentas algebraicas.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-09',
        author: 'Agustín P. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 2 días',
        question: '¿En el inciso d) el centro es $-1$ o $-1/2$?',
        votes: 12,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Es $-1/2$, porque primero hay que sacar factor común $2$: $|2x + 1| = 2|x + 1/2| \\le 3 \\iff |x - (-1/2)| \\le 3/2$. El centro es $-1/2$ y el radio $3/2$, dando $[-2; 1]$.',
            votes: 16,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $S = \\{1; 5\\}$; b) $S = (-8; -2)$; c) $S = (-\\infty; -3] \\cup [-1; +\\infty)$; d) $S = [-2; 1]$.',
      katex:
        'a) \\; \\{1; 5\\} \\; ; \\quad b) \\; (-8; -2) \\; ; \\quad c) \\; (-\\infty; -3] \\cup [-1; +\\infty) \\; ; \\quad d) \\; [-2; 1]',
    },
    examFrequency: '75% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },

  // =========================================================================
  // PROBLEMA 10: ENTORNOS Y ENTORNOS REDUCIDOS
  // =========================================================================
  {
    id: 'am1-tp1-10',
    unitId: 'am1-tp1',
    subjectId: 'am1',
    number: 10,
    title: 'Problema 10: Entornos y Entornos Reducidos en la Recta Real',
    shortTitle: 'Entornos E(a; r) y reducidos E\'(a; r)',
    shortSummary:
      'Determinar por comprensión y como unión/intervalo abierto los entornos E(2; 3), E\'(2; 3), E(−1; 2) y E\'(−1; 2), graficándolos en R.',
    sourcePdf: 'Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf',
    officialExerciseRef: 'Problema 10 (Práctica 1)',
    difficulty: 'Básico',
    tags: ['Topología en R', 'Entorno', 'Entorno Reducido', 'Recta Real'],
    statement: `Determinar los conjuntos que se indican y graficarlos sobre la recta real:

a) $E(2; 3)$

b) $E'(2; 3)$

c) $E(-1; 2)$

d) $E'(-1; 2)$`,
    initialData: [
      {
        label: 'Entorno de centro a y radio r',
        symbol: 'E(a; r)',
        value: '\\{x \\in \\R / |x - a| < r\\}',
        unit: 'adim.',
        colorKey: 'distance',
        whyThisData:
          'Intervalo abierto $(a - r; a + r)$ que contiene a todos los puntos a distancia menor que $r$ del centro $a$ (incluido $a$).',
        mentionInStatement: 'E(2; 3)',
      },
      {
        label: 'Entorno reducido',
        symbol: 'E\'(a; r)',
        value: '\\{x \\in \\R / 0 < |x - a| < r\\}',
        unit: 'adim.',
        colorKey: 'optics',
        whyThisData:
          'También notado $E^*(a; r)$ en algunos apuntes; excluye explícitamente al centro $a$: $(a - r; a) \\cup (a; a + r)$.',
        mentionInStatement: 'E\'(2; 3)',
      },
    ],
    simulation: {
      type: 'am1-math-lab',
      mode: 'function-study',
      title: 'Entornos E(a; r) y Entornos Reducidos E\'(a; r)',
      subtitle: 'Pistas horizontales: y = 4 E(2;3), y = 3 E\'(2;3), y = 2 E(-1;2), y = 1 E\'(-1;2)',
      xLabel: 'x (recta real)',
      yLabel: 'Inciso (pista)',
      xRange: [-5, 7],
      yRange: [0, 5],
      probeInitial: 2,
      curves: [
        {
          id: 'entorno-a',
          label: 'a) E(2; 3) = (-1; 5)',
          expr: '4',
          color: '#38bdf8',
          domain: [-1, 5],
          lineWidth: 4,
        },
        {
          id: 'entorno-b-izq',
          label: 'b) E\'(2; 3) izq (-1; 2)',
          expr: '3',
          color: '#34d399',
          domain: [-1, 2],
          lineWidth: 4,
        },
        {
          id: 'entorno-b-der',
          label: 'b) E\'(2; 3) der (2; 5)',
          expr: '3',
          color: '#34d399',
          domain: [2, 5],
          lineWidth: 4,
        },
        {
          id: 'entorno-c',
          label: 'c) E(-1; 2) = (-3; 1)',
          expr: '2',
          color: '#fbbf24',
          domain: [-3, 1],
          lineWidth: 4,
        },
        {
          id: 'entorno-d-izq',
          label: 'd) E\'(-1; 2) izq (-3; -1)',
          expr: '1',
          color: '#c084fc',
          domain: [-3, -1],
          lineWidth: 4,
        },
        {
          id: 'entorno-d-der',
          label: 'd) E\'(-1; 2) der (-1; 1)',
          expr: '1',
          color: '#c084fc',
          domain: [-1, 1],
          lineWidth: 4,
        },
      ],
      points: [
        { x: -1, y: 4, label: '(-1)', style: 'open', color: '#38bdf8' },
        { x: 2, y: 4, label: 'centro 2 ∈ E', style: 'closed', color: '#38bdf8' },
        { x: 5, y: 4, label: '(5)', style: 'open', color: '#38bdf8' },
        { x: -1, y: 3, label: '(-1)', style: 'open', color: '#34d399' },
        { x: 2, y: 3, label: 'centro 2 ∉ E\'', style: 'open', color: '#34d399' },
        { x: 5, y: 3, label: '(5)', style: 'open', color: '#34d399' },
        { x: -3, y: 2, label: '(-3)', style: 'open', color: '#fbbf24' },
        { x: -1, y: 2, label: 'centro -1 ∈ E', style: 'closed', color: '#fbbf24' },
        { x: 1, y: 2, label: '(1)', style: 'open', color: '#fbbf24' },
        { x: -3, y: 1, label: '(-3)', style: 'open', color: '#c084fc' },
        { x: -1, y: 1, label: 'centro -1 ∉ E\'', style: 'open', color: '#c084fc' },
        { x: 1, y: 1, label: '(1)', style: 'open', color: '#c084fc' },
      ],
    },
    strategy: {
      phenomenon:
        'Caracterización de entornos abiertos $E(a; r) = (a - r; a + r)$ y entornos reducidos $E\'(a; r) = E(a; r) - \\{a\\}$ sobre la recta real.',
      referenceSystem:
        'Recta real $\\R$ indicando con puntos vacíos ($\\circ$) tanto los extremos abiertos del intervalo como el centro $a$ cuando el entorno es reducido.',
      roadmap:
        'Aplicar la definición con valor absoluto $|x - a| < r$ (o $0 < |x - a| < r$) $\\to$ calcular los extremos $a - r$ y $a + r$ $\\to$ escribir la unión de intervalos abiertos en los reducidos.',
    },
    glossary: [
      {
        symbol: 'E(2; 3)',
        name: 'Entorno de centro 2 y radio 3',
        description: 'Intervalo abierto centrado en 2 de semiancho 3.',
        value: '(-1; 5)',
        colorKey: 'distance',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E\'(2; 3)',
        name: 'Entorno reducido de centro 2 y radio 3',
        description: 'Mismo intervalo abierto excluyendo el centro x = 2.',
        value: '(-1; 2) \\cup (2; 5)',
        colorKey: 'velocity',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E(-1; 2)',
        name: 'Entorno de centro −1 y radio 2',
        description: 'Intervalo abierto centrado en −1 de semiancho 2.',
        value: '(-3; 1)',
        colorKey: 'time',
        status: 'Calculado en el ejercicio',
      },
      {
        symbol: 'E\'(-1; 2)',
        name: 'Entorno reducido de centro −1 y radio 2',
        description: 'Mismo intervalo abierto excluyendo el centro x = −1.',
        value: '(-3; -1) \\cup (-1; 1)',
        colorKey: 'optics',
        status: 'Calculado en el ejercicio',
      },
    ],
    sections: [
      {
        letter: 'a',
        title: 'Entorno E(2; 3)',
        questionPrompt: 'Determinar y graficar el entorno E(2; 3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición y Cálculo de Extremos',
            explanation:
              'El entorno de centro $a = 2$ y radio $r = 3$ reúne a todos los reales $x$ cuya distancia a $2$ es estrictamente menor que $3$:',
            formulaKatex: 'E(2; 3) = \\{x \\in \\R / |x - 2| < 3\\}',
            substitutionKatex: '-3 < x - 2 < 3 \\iff 2 - 3 < x < 2 + 3 \\iff -1 < x < 5',
            resultKatex: 'E(2; 3) = (-1; 5)',
          },
        ],
      },
      {
        letter: 'b',
        title: 'Entorno Reducido E\'(2; 3)',
        questionPrompt: 'Determinar y graficar el entorno reducido E\'(2; 3).',
        steps: [
          {
            stepNumber: 1,
            title: 'Exclusión del Centro x = 2',
            explanation:
              'La condición $0 < |x - 2|$ exige además que $x \\ne 2$. Gráficamente se perfora el centro con un círculo vacío en $x = 2$:',
            formulaKatex: 'E\'(2; 3) = \\{x \\in \\R / 0 < |x - 2| < 3\\} = E(2; 3) - \\{2\\}',
            resultKatex: 'E\'(2; 3) = (-1; 2) \\cup (2; 5)',
          },
        ],
      },
      {
        letter: 'c',
        title: 'Entorno E(−1; 2)',
        questionPrompt: 'Determinar y graficar el entorno E(−1; 2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Definición y Cálculo de Extremos',
            explanation:
              'Con centro $a = -1$ y radio $r = 2$, tenemos $|x - (-1)| = |x + 1| < 2$:',
            formulaKatex: 'E(-1; 2) = \\{x \\in \\R / |x + 1| < 2\\}',
            substitutionKatex: '-2 < x + 1 < 2 \\iff -1 - 2 < x < -1 + 2 \\iff -3 < x < 1',
            resultKatex: 'E(-1; 2) = (-3; 1)',
          },
        ],
      },
      {
        letter: 'd',
        title: 'Entorno Reducido E\'(−1; 2)',
        questionPrompt: 'Determinar y graficar el entorno reducido E\'(−1; 2).',
        steps: [
          {
            stepNumber: 1,
            title: 'Exclusión del Centro x = −1',
            explanation:
              'Partiendo del entorno $E(-1; 2) = (-3; 1)$, excluimos el centro $x = -1$ al exigir $0 < |x + 1| < 2$:',
            formulaKatex: 'E\'(-1; 2) = \\{x \\in \\R / 0 < |x + 1| < 2\\} = E(-1; 2) - \\{-1\\}',
            resultKatex: 'E\'(-1; 2) = (-3; -1) \\cup (-1; 1)',
            keyTakeaway:
              'La única diferencia entre E(a; r) y E\'(a; r) es la pertenencia del punto centro x = a; el entorno reducido será la herramienta central para definir punto de acumulación en los problemas siguientes de esta práctica.',
          },
        ],
      },
    ],
    referenceFormula: {
      title: 'Definición de Entorno y Entorno Reducido',
      formula: 'E(a; r) = (a - r; a + r) \\quad ; \\quad E\'(a; r) = E^*(a; r) = (a - r; a) \\cup (a; a + r)',
      canonDoc: 'Resumen AM I — 1er Parcial (UTN FRBA)',
      canonPage: 'Página 2 de 26',
    },
    examTraps: [
      {
        title: 'Incluir los extremos o el centro en un entorno reducido',
        explanation:
          'Todo entorno $E(a; r)$ es un intervalo **abierto** (lleva paréntesis, nunca corchetes), y en $E\'(a; r)$ el centro $a$ tampoco pertenece al conjunto.',
        mistakeType: 'Error de Notación Topológica',
      },
    ],
    catedraAdvice: {
      professor: 'Cátedra AM I UTN FRBA',
      role: 'Ciencias Básicas — Análisis Matemático I',
      text: 'En distintos apuntes de cátedra verán el entorno reducido escrito como $E\'(a; r)$ (en la guía de TP) o $E^*(a; r)$ (en el resumen teórico). Ambos representan exactamente el mismo conjunto $\\{x \\in \\R / 0 < |x - a| < r\\}$.',
    },
    qaDiscussion: [
      {
        id: 'qa-am1-tp1-10',
        author: 'Lucas E. (UTN FRBA)',
        university: 'UTN FRBA',
        timeAgo: 'Hace 1 día',
        question: '¿En el inciso d) basta con escribir $\\{x / 0 < |x + 1| < 2\\}$ o conviene poner también $(-3; -1) \\cup (-1; 1)$?',
        votes: 13,
        answers: [
          {
            author: 'Ing. Laura Rossi',
            role: 'Docente AM I',
            isTeacher: true,
            text: 'Siempre conviene escribir ambas formas: la definición por comprensión $\\{x \\in \\R / 0 < |x+1| < 2\\}$ y su expresión explícita $(-3; -1) \\cup (-1; 1)$, que es la que necesitás para graficar.',
            votes: 17,
          },
        ],
      },
    ],
    finalAnswer: {
      text: 'a) $(-1; 5)$; b) $(-1; 2) \\cup (2; 5)$; c) $(-3; 1)$; d) $(-3; -1) \\cup (-1; 1)$.',
      katex:
        'a) \\; (-1; 5) \\; ; \\quad b) \\; (-1; 2) \\cup (2; 5) \\; ; \\quad c) \\; (-3; 1) \\; ; \\quad d) \\; (-3; -1) \\cup (-1; 1)',
    },
    examFrequency: '70% Alta',
    validatedBy: 'Cátedra de Análisis Matemático I · UTN FRBA',
  },
];
