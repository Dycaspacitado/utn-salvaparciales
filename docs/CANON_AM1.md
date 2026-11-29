# Canon Matemático Oficial — Análisis Matemático I (UTN FRBA)

> **Propósito:** Documento rector (**Regla #0**) para la autoría, verificación simbólica y auditoría de los **318 ejercicios** de Análisis Matemático I (10 Prácticas: TP 0 a TP 8) en UTN SalvaParciales.  
> **Fuentes oficiales en `Analisis Matematico 1/`:**
> 1. `Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Primera-Parte-1.pdf` (67 pp.)
> 2. `Guia-de-Trabajos-Practicos-de-Analisis-Matematico-I-Segunda-Parte.pdf` (37 pp.)
> 3. `AM I - Resumen 1er parcial.pdf` (26 pp., escaneado)
> 4. `AMI - Resumen 2do parcial.pdf` (16 pp., escaneado)
> 5. `AM-I_UTNIANOS_PDF.pdf` (100 pp., escaneado, compilado por Tincho Stereo)

> **Regla de Oro de Trazabilidad (`Regla #6`):** Nunca renderizar nombres de archivos `.pdf` en campos visibles al estudiante. En `referenceFormula.canonDoc` usar **exclusivamente** los identificadores limpios definidos abajo (sin extensión `.pdf`).

---

## 1. Identificadores Canónicos (`canonDoc`) y Mapa Página por Página

Valores válidos para `referenceFormula.canonDoc`:
- **`"Resumen AM I — 1er Parcial (UTN FRBA)"`** (26 pp. — TP 0 a TP 4b)
- **`"Resumen AM I — 2do Parcial (UTN FRBA)"`** (16 pp. — TP 5 a TP 8)
- **`"Compendio AM I UTNIANOS (Tincho Stereo)"`** (100 pp. — ejemplos resueltos + Resumen General pp. 79–100)
- **`"Guía de TP AM I — Segunda Parte (Apéndices Oficiales UTN FRBA)"`** (Apéndice I pp. 12–15 y Apéndice II pp. 26–29)

### 1.1 Mapa de `Resumen AM I — 1er Parcial (UTN FRBA)` (26 páginas)

| `canonPage` | Unidad / TP | Contenido exacto de la página |
|---|---|---|
| `"Página 1 de 26"` | TP 0 | Dominio (restricciones: denominadores $\ne 0$, $\log > 0$, raíz par $\ge 0$), paridad (par/impar), inyectividad, sobreyectividad, valor absoluto (por tramos y propiedades), distancia en $\R$. |
| `"Página 2 de 26"` | TP 1 | Entorno $E(a,r)$ y entorno reducido $E^*(a,r)$, cotas superior/inferior, ínfimo/supremo, mínimo/máximo, conjuntos y funciones acotadas ($\sen x, \cos x, \arctg x$). |
| `"Página 3 de 26"` | TP 1 | Topología en $\R$: punto interior, $\operatorname{Int}(M)$, conjunto abierto, punto exterior, punto de acumulación, conjunto derivado $A'$, conjunto cerrado ($A=A'$), punto frontera $\operatorname{Front}(A)$. |
| `"Página 4 de 26"` | TP 1–TP 2 | Punto aislado $\operatorname{Aisl}(A)$; definición formal de límite finito ($\varepsilon$-$\delta$) + ejemplo $\lim_{x\to 3}(2x-1)=5$; conservación del signo, comparación, unicidad de laterales y propiedad del sándwich. |
| `"Página 5 de 26"` | TP 2 | Propiedades aritméticas del límite, relación fundamental, infinitésimos (suma/producto/acotada por infinitésimo), indeterminación $0/0$ (factoreo y racionalización por conjugado). |
| `"Página 6 de 26"` | TP 2 | Orden de infinitésimos e infinitésimos equivalentes ($x\to 0$); identidades trigonométricas ($\sen^2+\cos^2=1$, ángulo suma/diferencia — *ver fe de erratas en §2*); límite fundamental $\lim_{x\to 0}\frac{\sen(kx)}{kx}=1$ y ejemplos con cambio de variable. |
| `"Página 7 de 26"` | TP 2 | Indeterminación $\infty/\infty$ (polinomios y radicales con $\sqrt{x^2}=|x|$ separando $x\to+\infty$ y $x\to-\infty$), indeterminación $\infty-\infty$, indeterminación $1^\infty$ (número $e$: $\lim_{N\to\infty}(1+1/N)^N=e$, $\lim_{z\to 0}(1+z)^{1/z}=e$). |
| `"Página 8 de 26"` | TP 2–TP 3 | Ejemplos avanzados de $1^\infty$ ($\ln$ y sustituciones); inicio TP 3: Asíntotas Verticales (A.V.) y Asíntotas Horizontales (A.H.) por ramas $x\to\pm\infty$. |
| `"Página 9 de 26"` | TP 3 | Asíntotas Oblicuas (A.O.: $m=\lim f(x)/x$, $b=\lim[f(x)-mx]$, incompatibilidad A.H./A.O. por rama); continuidad puntual (3 condiciones); discontinuidad evitable y redefinición $f^*$; discontinuidad esencial de 1ª especie con salto finito. |
| `"Página 10 de 26"` | TP 3 | Discontinuidad esencial de 1ª especie con salto infinito; discontinuidad esencial de 2ª especie (oscilante $\sen(1/x)$); cuadro resumen de taxonomía UTN; continuidad en intervalo abierto y álgebra de funciones continuas. |
| `"Página 11 de 26"` | TP 3 | Continuidad en intervalo cerrado $[a,b]$; extremos absolutos; Teorema de Weierstrass; Teorema de Bolzano (*ver fe de erratas sobre $\implies$ vs $\iff$ en §2*). |
| `"Página 12 de 26"` | TP 3–TP 4a | Teorema del Valor Medio / Intermedio (TVI); inicio TP 4: cociente incremental $\Delta y/\Delta x$, definición de derivada en un punto ($f'(a)$ finito), derivabilidad $\implies$ continuidad (condición necesaria pero no suficiente). |
| `"Página 13 de 26"` | TP 4a | Recta tangente y recta normal; puntos de no derivabilidad: punto anguloso ($f'(a^+)\ne f'(a^-)$ finitos) y punto cuspidal ($\pm\infty$ de distinto signo, $\sqrt[3]{x^2}$ vs tangente vertical $\sqrt[3]{x}$); tangente horizontal ($f'(a)=0$). |
| `"Página 14 de 26"` | TP 4a | Tabla oficial de derivadas (simples y compuestas: potencias, raíces, exponenciales, logarítmicas, trigonométricas e inversas); Regla 1 (constante por función). |
| `"Página 15 de 26"` | TP 4a | Reglas de derivación: Regla 2 (suma/resta), Regla 3 (producto, asociatividad en producto triple), Regla 4 (cociente, con deducción de $\cosec x$ y $\tg x$). |
| `"Página 16 de 26"` | TP 4a | Regla 5 (regla de la cadena) y Regla 6 (derivación logarítmica para función potencial-exponencial $f(x)^{g(x)}$). |
| `"Página 17 de 26"` | TP 4a | Regla 7 (derivada de función inversa $(f^{-1})'(b)=1/f'(a)$); derivada por definición en puntos de empalme de funciones por tramos (verificando continuidad primero); derivación implícita. |
| `"Página 18 de 26"` | TP 4a | Recta tangente y normal implícita; derivadas sucesivas por definición ($f''(a)$); ejemplos críticos $x^2\sen(1/x)$ ($\nexists f''(0)$ por discontinuidad de $f'$) y $x|x|$ ($f''(0^+)\ne f''(0^-)$). |
| `"Página 19 de 26"` | TP 4a | Funciones de clase $C^n$; diferencial $df = f'(x)\Delta x$ y aproximación lineal $f(a+\Delta x)\approx f'(a)\Delta x+f(a)$; curvas paramétricas (recta, parábola, circunferencia). |
| `"Página 20 de 26"` | TP 4a–TP 4b | Elipse paramétrica y derivada paramétrica $dy/dx = y'(t)/x'(t)$; inicio estudio de funciones: monotonía ($f'>0, f'<0$), extremos relativos, Teorema de Fermat, puntos críticos ($f'=0$, $\nexists f'$, extremos). |
| `"Página 21 de 26"` | TP 4b | Concavidad ($f''>0$ hacia arriba, $f''<0$ hacia abajo/convexa), criterio de la 2ª derivada, puntos de inflexión (y cambios en asíntotas); esquema completo de estudio ($f, f', f''$). |
| `"Página 22 de 26"` | TP 4b | Estudio completo resuelto de $f(x)=\frac{2}{x^2-4}$ (Dom, $C^+/C^-$, paridad, A.V./A.H., $I\uparrow/I\downarrow$, extremo, $I\cup/I\cap$, gráfico). |
| `"Página 23 de 26"` | TP 4b | Problemas de optimización (cuadrado inscripto, rectángulo máximo bajo $e^{-x^2}$) con dominio contextual y criterio de signo / 2ª derivada. |
| `"Página 24 de 26"` | TP 4b | Optimización (lata cilíndrica $250\text{ cm}^3$); Teorema de Rolle (enunciado, 4 casos gráficos, contraejemplo sin derivabilidad $1-\sqrt[5]{x^4}$). |
| `"Página 25 de 26"` | TP 4b | Rolle en función por tramos; Teorema de Lagrange (Valor Medio del Cálculo Diferencial); Teorema de Cauchy (3 ejemplos, incluido fallo cuando $g'(c)=0$). |
| `"Página 26 de 26"` | TP 4b | Regla de L'Hôpital ($0/0$ y $\infty/\infty$, conversión de $0\cdot\infty$); contraejemplo donde no existe $f'/g'$ ($\frac{x+\sen x}{x-\sen x}$) y se resuelve algebraicamente. |

### 1.2 Mapa de `Resumen AM I — 2do Parcial (UTN FRBA)` (16 páginas)

| `canonPage` | Unidad / TP | Contenido exacto de la página |
|---|---|---|
| `"Página 1 de 16"` | TP 5 | Integral indefinida (primitiva, propiedades), Tabla de integrales (*ver error en $\int\sqrt{x^2-1}dx$ en §2*), descomposición (división/suma-resta) y método de sustitución. |
| `"Página 2 de 16"` | TP 5 | División de polinomios cuando $\operatorname{gr}(P)\ge\operatorname{gr}(Q)$; completar cuadrados con raíces complejas; sustituciones trigonométricas/hiperbólicas especiales ($\sen^k x\cos^k x$, $\int\frac{dx}{ax^2+bx+c}$, $\int\frac{dx}{\sqrt{ax^2+bx+c}}$). |
| `"Página 3 de 16"` | TP 5 | Caso $\int\frac{Mx+N}{ax^2+bx+c}dx$ (armar derivada del denominador); Integración por partes ($\int u\,dv = uv - \int v\,du$, prioridad **ILPET**, integrales cíclicas $e^x\sen x$, $\cos(\ln x)$). |
| `"Página 4 de 16"` | TP 5 | Descomposición en fracciones simples ($\operatorname{gr}(P)<\operatorname{gr}(Q)$): Caso I (raíces reales distintas), Caso II (raíces reales múltiples), Caso III (raíces complejas conjugadas). |
| `"Página 5 de 16"` | TP 5 | Ecuaciones diferenciales ordinarias (EDO) de variables separables, soluciones general y particular, trayectorias ortogonales/tangentes, crecimiento exponencial (*ver fe de erratas $+k_1$ en §2*). |
| `"Página 6 de 16"` | TP 5–TP 6 | Ley de enfriamiento de Newton; inicio TP 6: integral definida, áreas con signo y partición por raíces, propiedades de la integral definida (par/impar en $[-a,a]$), TVM del Cálculo Integral, TFCI (Leibniz). |
| `"Página 7 de 16"` | TP 6–TP 7 | Ejemplos de TFCI/Leibniz con regla de la cadena y ecuaciones integrales; Regla de Barrow; área entre curvas (techo − piso e integración respecto de $y$); inicio TP 7: Integrales impropias de 1ª especie y 2ª especie (extremo superior). |
| `"Página 8 de 16"` | TP 7 | Integrales impropias de 2ª especie (extremo inferior, punto interior — *ver error grave en $\int_{-3}^1 \frac{1}{x}dx$ en §2* —, ambos extremos); Criterio de Comparación ($\int_1^\infty x^{-p}dx$ converge si $p>1$). |
| `"Página 9 de 16"` | TP 8 | Sucesiones numéricas: acotación, monotonía, convergencia, Teorema de intercalación (sándwich), infinitésimo por acotada, Weierstrass (monótona y acotada $\implies$ CV), divergentes/oscilantes, D'Alembert (*ver inversión de cociente en §2*). |
| `"Página 10 de 16"` | TP 8 | Sucesión de $e$, L'Hôpital en sucesiones (función asociada); Series numéricas: sumas parciales $S_n$, condición necesaria de convergencia ($\lim a_n = 0$), linealidad y supresión finita de términos. |
| `"Página 11 de 16"` | TP 8 | Series geométricas ($\sum a q^n$, $|q|<1 \implies S=\frac{a}{1-q}$ si inicia en $n=0$, fracción periódica) y series telescópicas ($S_n = b_1 - b_{n+1}$). |
| `"Página 12 de 16"` | TP 8 | Series $p$ / armónicas ($p>1$ CV, $p\le 1$ DV); criterios para términos no negativos: Comparación (Gauss), D'Alembert ($\lim a_{n+1}/a_n$), Raabe ($\lim n(1-a_{n+1}/a_n)$), Comparación en el límite. |
| `"Página 13 de 16"` | TP 8 | Criterio de la raíz de Cauchy ($\lim \sqrt[n]{a_n}$); Criterio integral de Cauchy ($f$ continua, positiva y decreciente); series de términos negativos; series alternadas y Criterio de Leibniz ($\lim a_n=0$ y $a_n\ge a_{n+1}$). |
| `"Página 14 de 16"` | TP 8 | Convergencia absoluta vs condicional; cota de error de Leibniz ($|S-S_n|<a_{n+1}$); inicio Series de potencias y radio de convergencia (*ver error $R=L$ vs $R=1/L$ en §2*). |
| `"Página 15 de 16"` | TP 8 | Procedimiento general de intervalo de convergencia con D'Alembert ($R=1/k$) y análisis separado de los extremos del intervalo. |
| `"Página 16 de 16"` | TP 8 | Series de Taylor y Maclaurin; derivación e integración término a término de series de potencias (conserva intervalo abierto, requiere reanalizar extremos: $\sen x \to \cos x$, $\frac{1}{1+x} \to \ln(1+x)$). |

### 1.3 Mapa de `Compendio AM I UTNIANOS (Tincho Stereo)` (100 páginas)

| Rango (`canonPage`) | Contenido principal |
|---|---|
| `"Páginas 1–2 de 100"` | Carátula (UTN FRBA Ingeniería Industrial, compilado 2012–2014). |
| `"Páginas 3–36 de 100"` | **Resumen 1º Parcial con ejercicios resueltos:** módulo y límites $0/0, \infty/\infty, 0\cdot\infty, 1^\infty$ (pp. 3–8), A.V./A.H./A.O. y continuidad (pp. 9–14), derivada por definición y reglas (pp. 15–21), recta tg/normal y L'Hôpital (pp. 22–26), Rolle/Lagrange/Cauchy y estudio de funciones (pp. 27–33), optimización (pp. 34–36). |
| `"Páginas 37–78 de 100"` | **Resumen 2º Parcial con ejercicios resueltos:** tabla básica incl. $\int|x|dx=\frac{|x|x}{2}$ e hiperbólicas (p. 38), sustitución/partes/fracciones simples (pp. 39–46), área entre curvas (pp. 47–50), impropias (pp. 51–52), TFCI y límites con L'Hôpital (pp. 53–54), sucesiones y series (pp. 55–68), convergencia absoluta e intervalos de potencia (pp. 69–74), Taylor/Maclaurin y cota de Lagrange (pp. 75–78). |
| `"Páginas 79–100 de 100"` | **Resumen General y Tablas:** límites e indeterminaciones (pp. 80–81), asíntotas/continuidad/derivadas (pp. 82–85), L'Hôpital/estudio/concavidad (p. 86), propiedades logarítmicas/módulo/trigonometría/paridad (pp. 87–89), Bolzano/Rolle/Lagrange/Cauchy/TVM Integral/Taylor (pp. 90–91), métodos de integración (p. 92), criterios de series y propiedades de integrales definidas/TFCI (pp. 93–97), gráficos elementales (pp. 98–99), Tabla de Derivadas (p. 100 — *ver erratas §2*). |

### 1.4 Apéndices Oficiales en `Guía de TP AM I — Segunda Parte (Apéndices Oficiales UTN FRBA)`

| `canonPage` | Práctica asociada | Contenido oficial |
|---|---|---|
| `"Páginas 12–15 de 37 (Apéndice)"` | TP 6 | Aplicación del Teorema del Valor Medio del Cálculo Integral: interpretación geométrica, valor medio $Av(h)=\frac{1}{T}\int_0^T h(t)\,dt$ y aplicación a potencia eléctrica en corriente alterna $p(t)=i(t)v(t) \implies Av(p)=\frac{I_M V_M}{2}\cos\varphi$. |
| `"Páginas 26–29 de 37 (Apéndice)"` | TP 8 | Demostración I: $\lim_{n\to\infty}\sqrt[n]{n}=1$ vía Binomio de Newton y Teorema de intercalación (sándwich); Observación: Binomio de Newton y Triángulo de Tartaglia; Demostración II: existencia de $\lim_{n\to\infty}(1+\frac{1}{n})^n = e \in (2,3)$ vía monotonía creciente (Desigualdad de Bernoulli) y acotación superior (Weierstrass). |

---

## 2. Fe de Erratas de los Apuntes Estudiantiles (Verificadas con SymPy)

> Los autores **TIENEN PROHIBIDO** reproducir estas erratas presentes en los apuntes escaneados. Todas fueron verificadas simbólicamente con `sympy` (`1.14.0`).

| Fuente y página | Texto erróneo en el apunte | Corrección matemática obligatoria |
|---|---|---|
| UTNIANOS p. 100 (fila 16) | $f(x)=\sqrt[n]{x^m} \implies f'(x)=x^{m/n}$ (no derivó) | $f'(x) = \frac{m}{n}x^{\frac{m}{n}-1} = \frac{m}{n\sqrt[n]{x^{n-m}}}$ |
| UTNIANOS p. 100 (fila 22) | $f(x)=\cotg x \implies f'(x)=-\cosec^2 x \text{ o } \frac{\cos x}{\sen x}$ | $\frac{\cos x}{\sen x} = \cotg x$; la derivada es $-\cosec^2 x = -\frac{1}{\sen^2 x}$ |
| UTNIANOS p. 94 | Serie $p$: $\sum_{n=1}^\infty \frac{1}{n^p} \implies S=\frac{1}{p-1}$ | **Falso**: $\sum_{n=1}^\infty \frac{1}{n^2}=\frac{\pi^2}{6}\ne 1$. $\frac{1}{p-1}$ es $\int_1^\infty x^{-p}dx$, no la suma de la serie. |
| UTNIANOS p. 81 (C.3) | $\infty \times \text{acotada} = 0$ | **Falso** (ej. $x\sen x$ oscila). Solo $0 \times \text{acotada} = 0$. |
| UTNIANOS p. 88–89 | $k<0, \|x\|>k$; $a^{(n/b)^2}=a^{2n/b}$; $a^{n/m}=\sqrt[n]{a^m}$ | Debe ser $k>0$; $(a^{n/b})^2=a^{2n/b}$; $a^{n/m}=\sqrt[m]{a^n}$. |
| UTNIANOS p. 75 | Maclaurin de $e^x$: omite `1 +` y escribe $\sum_0^\infty \frac{n}{n!}=e^x$ | $e^x = \sum_{n=0}^\infty \frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \dots$ |
| Resumen 1º p. 2 | "La menor de las cotas inferiores es el supremo" | La menor de las cotas **superiores** es el supremo. |
| Resumen 1º p. 6 | $\cos(\alpha\pm\beta)$ con $\pm$ y $\tg(\alpha\pm\beta)$ con $1\pm\tg\alpha\tg\beta$ | $\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sen\alpha\sen\beta$; $\tg(\alpha\pm\beta)=\frac{\tg\alpha\pm\tg\beta}{1\mp\tg\alpha\tg\beta}$. |
| Resumen 1º p. 11–12 | Bolzano y TVI escritos con $\iff$ | Son implicaciones $\implies$ (condición suficiente, no necesaria). |
| Resumen 1º p. 13 | Lista $f(x)=\sqrt[3]{x}$ como punto cuspidal | $\sqrt[3]{x}$ tiene tangente vertical ($f'(0^+)=f'(0^-)=+\infty$); el punto cuspidal es $\sqrt[3]{x^2}$. |
| Resumen 2º p. 1 | $\int\sqrt{x^2-1}\,dx = \frac{x\sqrt{x^2-1}}{2}+\frac{1}{2}\arcsen x + C$ | **Falso** (es la primitiva de $\sqrt{1-x^2}$). Correcto: $\frac{x\sqrt{x^2-1}}{2}-\frac{1}{2}\ln\|x+\sqrt{x^2-1}\|+C$. Siempre incluir $+C$. |
| Resumen 2º p. 3 | Caja final de $\int x^2 e^x dx$ omite `^2` en $x^2 e^x$ | $(x^2 - 2x + 2)e^x + C$. |
| Resumen 2º p. 5–6 | $P(t)=a^t + k_1$; Newton $T(0)=A$ | $P(t)=k_1\cdot a^t$; $T(0)=A+C$ ($A$ es la temperatura ambiente límite). |
| Resumen 2º p. 8 | $\int_{-3}^1 \frac{1}{x}\,dx = 1 - 1 = 0$ (y comparación con $e^x$) | **Diverge**: $\int_{-3}^0 \frac{1}{x}dx = -\infty$ y $\int_0^1 \frac{1}{x}dx = +\infty$; prohibido cancelar $\pm\infty$. En comparación era $e^{-x^2}\le e^{-x}$. |
| Resumen 2º p. 9 | D'Alembert de sucesiones escrito como $\lim \frac{a_n}{a_{n+1}} < 1 \implies a_n\to 0$ | **Invertido**: es $\lim \frac{a_{n+1}}{a_n} < 1 \implies a_n\to 0$ y $>1 \implies a_n\to\infty$. |
| Resumen 2º p. 11, 14–16 | $\sum_{n=0}^\infty aq^n$ omite $a$; $S_n=1-\sqrt{2}$; `S < 13/2`; $R=L$; caja $\sum 2^n x^n$ dice "diverge" en $(-1/2,1/2)$; $f^{IV}=-6(1+x)$ | Primer término $a$; $S=1-\sqrt{2}$; $S<13/12$; $R=1/L$; $\sum 2^n x^n$ **converge** en $(-1/2,1/2)$; $f^{IV}(x)=-6(1+x)^{-4}$. |

---

## 3. Regla #0 Cronológica de Análisis Matemático I (Herramientas Permitidas y Prohibidas por Práctica)

Un estudiante de UTN FRBA solo puede usar herramientas vistas **hasta esa Práctica inclusive**. La auditoría automática (`scripts/audit_exercises.mjs`) bloquea el uso de herramientas adelantadas.

| Práctica (`unitId`) | Herramientas **OBLIGATORIAS / PERMITIDAS** | Herramientas **ESTRICTAMENTE PROHIBIDAS** |
|---|---|---|
| **TP 0 (`am1-tp0`)** | Restricciones algebraicas de dominio ($q(x)\ne 0$, radicando par $\ge 0$, $\log>0$), definición por tramos de $\|x\|$ y $\sg(x)$, paridad, inyectividad/sobreyectividad/biyectividad, restricción de dominio para inversa, composición $f\circ g$. | **Derivadas, L'Hôpital, límites, integrales, series.** |
| **TP 1 (`am1-tp1`)** | Definiciones exponenciales de hiperbólicas ($\senh x = \frac{e^x-e^{-x}}{2}$, $\cosh x = \frac{e^x+e^{-x}}{2}$, $\cosh^2 x - \senh^2 x = 1$), inversas ($\argsh, \argch, \argth$), modelado algebraico, entornos $E(a,r)$ y $E^*(a,r)$, cotas/supremo/ínfimo, puntos interiores/frontera/acumulación/aislados. | **Derivadas, L'Hôpital, límites funcionales, integrales, series.** |
| **TP 2 (`am1-tp2`)** | Demostración formal $\varepsilon$-$\delta$ cuando se pide, factoreo/Ruffini, multiplicación por conjugado, cambio de variable, límites laterales en módulo/parte entera, teorema del sándwich / $0\times\text{acotada}$, límite fundamental $\frac{\sen u}{u}\to 1$ y $(1+1/u)^u\to e$. | **PROHIBIDO derivar o usar Regla de L'Hôpital** en pasos, secciones, `strategy`, `referenceFormula` o `finalAnswer` (solo puede mencionarse en `examTraps` para advertir que está prohibida). |
| **TP 3 (`am1-tp3`)** | Asíntotas A.V., A.H. y A.O. (analizando $x\to+\infty$ y $x\to-\infty$ por separado cuando corresponda), continuidad puntual (3 condiciones), taxonomía UTN (*evitable*, *esencial 1ª especie salto finito*, *esencial 1ª especie salto infinito*, *esencial 2ª especie*), redefinición $f^*$, continuidad en $[a,b]$, Weierstrass, Bolzano, TVI y Bisección. | **PROHIBIDO derivar o usar Regla de L'Hôpital** (salvo mención prohibitiva en `examTraps`). |
| **TP 4 1ª Parte (`am1-tp4-1`)** | Razón media de cambio y cociente incremental $\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ / $\lim_{\Delta x\to 0}\frac{f(a+\Delta x)-f(a)}{\Delta x}$ donde se pida y en puntos de empalme de funciones por tramos (**verificando continuidad ANTES de derivabilidad**), reglas y tabla de derivación, derivación logarítmica, inversa, implícita, paramétrica, derivadas sucesivas, clase $C^n$, diferencial y aproximación lineal. | **PROHIBIDO usar Regla de L'Hôpital** (en TP 4a los límites de cocientes incrementales se resuelven algebraicamente como en TP 2). |
| **TP 4 2ª Parte (`am1-tp4-2`)** | Checklist explícito de hipótesis (`hypotheses` en `ResolutionStep`) para **Rolle**, **Lagrange**, **Cauchy**, **Bolzano/Weierstrass**; Regla de **L'Hôpital únicamente sobre $0/0$ o $\infty/\infty$** (previa conversión de $0\cdot\infty$, $\infty-\infty$, $1^\infty$, $0^0$, $\infty^0$, verificando existencia del límite del cociente derivado); estudio completo con tablas de signos/monotonía/concavidad (`\begin{array}` intacto); optimización; Taylor/Maclaurin con resto de Lagrange. | No usar integrales ni series de potencias infinitas (Taylor aquí es polinomio de orden $n$ + término complementario). |
| **TP 5 (`am1-tp5`)** | Primitivas y $+C$ obligatorio en toda integral indefinida; descomposición; sustitución explícita ($t=g(x)\implies dt=g'(x)\,dx$); partes explícitas ($u, du, dv, v$, prioridad ILPET); fracciones simples con división previa si $\operatorname{gr}(P)\ge\operatorname{gr}(Q)$ (Casos I, II, III); sustituciones trigonométricas/hiperbólicas; EDO de variables separables, crecimiento exponencial y enfriamiento de Newton. | No usar series de potencias para integrar funciones elementales. |
| **TP 6 (`am1-tp6`)** | Integrabilidad de Riemann y propiedades ($\int_a^b=-\int_b^a$, par/impar en $[-a,a]$); TFCI / regla de Leibniz (**verificando continuidad de $f$ y derivabilidad de los límites de integración**); Regla de Barrow; área entre curvas (techo $-$ piso o respecto de $y$); longitud de arco; volúmenes de revolución; TVM del Cálculo Integral y Apéndice I (pp. 12–15). | No omitir verificación de signos (ceros interiores) al calcular áreas ni hipótesis de continuidad en TFCI/Barrow. |
| **TP 7 (`am1-tp7`)** | Integrales impropias de 1ª especie, 2ª especie y mixtas **reescritas siempre como límites explícitos**; partición obligatoria en un punto intermedio $c$ cuando hay discontinuidad interior o ambos extremos son impropios/singulares (distinguiendo convergencia estricta vs Valor Principal de Cauchy solo donde el ej. 4 lo solicita); Criterios de Comparación Directa, en el Límite y $p$-integrales con hipótesis explícitas de no negatividad ($f,g\ge 0$). | **PROHIBIDO** aplicar Barrow directamente atravesando una asíntota vertical o cancelar $+\infty - \infty$ sin separar integrales. |
| **TP 8 (`am1-tp8`)** | Sucesiones (acotación, monotonía, intercalación, Weierstrass, Apéndice II pp. 26–29 para $\sqrt[n]{n}\to 1$ y $(1+1/n)^n\to e$, función asociada); Series geométricas, telescópicas y $p$-series; condición necesaria ($\lim a_n = 0$); Criterios de Comparación, Comparación en el Límite, D'Alembert, Raíz de Cauchy, Integral de Cauchy (**verificando continuidad, positividad y decrecimiento**) y Leibniz (**verificando $\lim a_n=0$ y $a_n\ge a_{n+1}$**); convergencia absoluta vs condicional; series de potencias y Taylor-Maclaurin con radio $R$ y **análisis separado de cada extremo del intervalo**. | **PROHIBIDO** concluir convergencia solo porque $\lim a_n = 0$, omitir hipótesis de criterios o dejar sin analizar los extremos del intervalo de convergencia. |

---

## 4. Guía de Notación KaTeX Española UTN y Convenciones Visuales

### 4.1 Macros Obligatorios (`src/constants/katexMacros.ts`)

Usar siempre la notación española de cátedra UTN provista por nuestros macros en `KaTeXMath.tsx` y `scripts/audit_exercises.mjs`:

| Concepto | Macro KaTeX UTN (usar) | Prohibido |
|---|---|---|
| Seno / Tangente / Cotangente / Cosecante | `\sen`, `\tg`, `\cotg`, `\cosec` | `\sin`, `\tan`, `\cot`, `\csc` |
| Inversas trigonométricas | `\arcsen`, `\arccos`, `\arctg`, `\arccotg` | `\arcsin`, `\arctan` |
| Hiperbólicas e inversas | `\senh`, `\cosh`, `\tgh`, `\cotgh`, `\argsh`, `\argch`, `\argth` | `\sinh`, `\tanh`, `\operatorname{arsinh}` |
| Dominio, Imagen, Signo | `\Dom`, `\Imf`, `\sg` | `Dom`, `Im` en texto plano con `_` |
| Conjuntos numéricos | `\R`, `\N`, `\Z`, `\Q` | `R`, `N`, `Z` sin `\mathbb` cuando denotan conjuntos |

### 4.2 Convenciones de Formato en Ejercicios

1. **Separador de intervalos y decimales:** Respetar la notación de la guía (`(a; b)` o `(a, b)`, decimales con coma en español `0{,}5` dentro de `$...$`), envolviendo todo símbolo con subíndice en `$...$` (cero `_` literales en texto plano).
2. **Tablas de estudio de funciones (`SplitEquations` / Idea #2):** En TP 4 2ª Parte, construir tablas de signos, monotonía y concavidad usando un bloque `$$ \begin{array}{c|ccccc} ... \end{array} $$` o en `formulaKatex` / `resultKatex` sin saltos de línea que rompan la estructura del `array`.
3. **Verificación de Hipótesis (Idea #1):** Todo ejercicio de Bolzano, Weierstrass, Rolle, Lagrange, Cauchy, L'Hôpital, TFCI, Criterios de Comparación/Integral/Leibniz debe poblar `step.theoremName` y `step.hypotheses: TheoremHypothesis[]` (`label`, `conditionKatex`, `verified`, `justification`).
4. **Concavidad (convención UTN):** Dado que la cátedra alterna entre *"cóncava hacia arriba / hacia abajo"* (`Resumen 1º p. 21`) y *"cóncava ($f''>0$) / convexa ($f''<0$)"* (`UTNIANOS p. 30`), escribir siempre explícitamente **"cóncava hacia arriba ($f''(x)>0$)"** o **"cóncava hacia abajo ($f''(x)<0$)"** para eliminar toda ambigüedad.
5. **Simulación `am1-math-lab`:** Cada ejercicio lleva su objeto `simulation` de tipo `'am1-math-lab'` con `xRange[0] < xRange[1]` y `yRange[0] < yRange[1]` finitos, evaluables por `am1MathEval.ts` (devolviendo `NaN` fuera de dominio).

---

## 5. Manifiesto Oficial de las 10 Prácticas (318 Ejercicios)

| `unitId` | Práctica | PDF Fuente (`Analisis Matematico 1/`) | Páginas PDF (Impresas) | Respuestas PDF (Impresas) | Ejercicios | Total | Archivo(s) de Datos (`src/data/exercises/am1/`) |
|---|---|---|---|---|---|---|---|
| `am1-tp0` | Práctica 0: Revisión de Funciones | `...Primera-Parte-1.pdf` | pp. 2–5 (4–7) | pp. 47–49 (49–51) | 1–17 | **17** | `tp0.ts` |
| `am1-tp1` | Práctica 1: Hiperbólicas, Aplicaciones y Topología | `...Primera-Parte-1.pdf` | pp. 6–8 (8–10) | pp. 49–50 (51–52) | 1–19 | **19** | `tp1.ts` |
| `am1-tp2` | Práctica 2: Límite Funcional | `...Primera-Parte-1.pdf` | pp. 9–19 (11–21) | pp. 50–52 (52–54) | 1–42 | **42** | `tp2_s1.ts`, `tp2_s2.ts`, `tp2_s3.ts`, `tp2_s4.ts` |
| `am1-tp3` | Práctica 3: Asíntotas y Continuidad | `...Primera-Parte-1.pdf` | pp. 20–26 (22–28) | pp. 52–54 (54–56) | 1–38 | **38** | `tp3.ts` |
| `am1-tp4-1` | Práctica 4 (1ª parte): Derivada y Diferencial | `...Primera-Parte-1.pdf` | pp. 27–37 (29–39) | pp. 54–59 (56–61) | 1–50 | **50** | `tp4_1_s1.ts`, `tp4_1_s2.ts`, `tp4_1_s3.ts`, `tp4_1_s4.ts` |
| `am1-tp4-2` | Práctica 4 (2ª parte): Teoremas, Estudio y Taylor | `...Primera-Parte-1.pdf` | pp. 37–46 (39–48) | pp. 60–67 (62–69) | 1–39 | **39** | `tp4_2.ts` |
| `am1-tp5` | Práctica 5: Primitivas y Ecuaciones Diferenciales | `...Segunda-Parte.pdf` | pp. 2–6 (2–6) | pp. 30–33 (30–33) | 1–18 | **18** | `tp5.ts` |
| `am1-tp6` | Práctica 6: Integral Definida y Aplicaciones | `...Segunda-Parte.pdf` | pp. 7–12 (7–12) *(Ap. 12–15)* | pp. 33–34 (33–34) | 1–37 | **37** | `tp6.ts` |
| `am1-tp7` | Práctica 7: Integrales Impropias | `...Segunda-Parte.pdf` | pp. 16–17 (16–17) | p. 35 (35) | 1–11 | **11** | `tp7.ts` |
| `am1-tp8` | Práctica 8: Sucesiones, Series y Series de Potencias | `...Segunda-Parte.pdf` | pp. 18–25 (18–25) *(Ap. 26–29)* | pp. 35–37 (35–37) *(1–42)* | 1–47 | **47** | `tp8_s1.ts`, `tp8_s2.ts`, `tp8_s3.ts`, `tp8_s4.ts` |
| **TOTAL** | **10 Prácticas Oficiales AM I** | **2 Guías Oficiales** | — | — | — | **318** | `index.ts` |

> **Nota sobre TP 8 (ejercicios 43–47):** La sección *Respuestas* de la Segunda Parte (pp. 35–37) incluye soluciones hasta el ejercicio 42; los ejercicios **43–47** (función asociada a sucesiones y demostraciones aplicadas de gravitación/polígonos) deben verificarse analíticamente con SymPy y rigor de cátedra.
