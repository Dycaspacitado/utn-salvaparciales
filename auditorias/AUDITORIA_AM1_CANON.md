# Auditoría Matemática Global — Análisis Matemático I (AM1) y Consistencia Total del Repositorio

**Auditor:** `math-auditor`  
**Alcance:** `623` ejercicios totales (`305` Física I + `318` Análisis Matemático I)  
**Resultado:** **APROBADO — `0` discrepancias en `4426` verificaciones (`17/17` scripts `verify_*.py` exit 0), `0` errores KaTeX, `0` errores de Canon/Simulación, `0` escapes rotos.**

---

## 1. Cobertura y Resultados — Análisis Matemático I (`318/318` ejercicios)

Cada unidad de AM1 fue auditada contra las páginas oficiales escaneadas (`auditorias/guia_am1_parte1/p*.png`, `auditorias/guia_am1_parte2/p*.png`) y recalculada simbólica/numéricamente con SymPy, verificando además la compilabilidad y validez de todas las expresiones de `am1-math-lab` (`src/utils/am1MathEval.ts`), ausencia de markdown crudo (`**`), ausencia de `.pdf` en `canonDoc`/`strategy` y completitud de sub-incisos.

| Práctica (`unitId`) | Archivo índice | Script de auditoría | Ejercicios | Verificaciones | Discrepancias | Estado |
| :--- | :--- | :--- | ---: | ---: | ---: | :---: |
| Práctica 0 — Preliminares y Funciones (`am1-tp0`) | `src/data/exercises/am1/tp0.ts` | `scripts/audit/verify_am1_tp0.py` | 17 | 135 | 0 | OK |
| Práctica 1 — Topología y Noción de Límite (`am1-tp1`) | `src/data/exercises/am1/tp1.ts` | `scripts/audit/verify_am1_tp1.py` | 19 | 174 | 0 | OK |
| Práctica 2 — Límites y Asíntotas (`am1-tp2`) | `src/data/exercises/am1/tp2.ts` | `scripts/audit/verify_am1_tp2.py` | 42 | 345 | 0 | OK |
| Práctica 3 — Continuidad y Teoremas (`am1-tp3`) | `src/data/exercises/am1/tp3.ts` | `scripts/audit/verify_am1_tp3.py` | 38 | 284 | 0 | OK |
| Práctica 4 (1ª Parte) — Derivadas y Recta Tangente (`am1-tp4-1`) | `src/data/exercises/am1/tp4_1.ts` | `scripts/audit/verify_am1_tp4_1.py` | 50 | 352 | 0 | OK |
| Práctica 4 (2ª Parte) — L'Hôpital, Extremos y Taylor (`am1-tp4-2`) | `src/data/exercises/am1/tp4_2.ts` | `scripts/audit/verify_am1_tp4_2.py` | 39 | 250 | 0 | OK |
| Práctica 5 — Primitivas y EDO (`am1-tp5`) | `src/data/exercises/am1/tp5.ts` | `scripts/audit/verify_am1_tp5.py` | 18 | 204 | 0 | OK |
| Práctica 6 — Integral Definida y Aplicaciones (`am1-tp6`) | `src/data/exercises/am1/tp6.ts` | `scripts/audit/verify_am1_tp6.py` | 37 | 248 | 0 | OK |
| Práctica 7 — Integrales Impropias (`am1-tp7`) | `src/data/exercises/am1/tp7.ts` | `scripts/audit/verify_am1_tp7.py` | 11 | 80 | 0 | OK |
| Práctica 8 — Sucesiones y Series (`am1-tp8`) | `src/data/exercises/am1/tp8.ts` | `scripts/audit/verify_am1_tp8.py` | 47 | 328 | 0 | OK |
| **Subtotal AM1** | `src/data/exercises/am1/tp*.ts` | `10` scripts | **318** | **2400** | **0** | **OK** |

---

## 2. Cobertura Global — Física I (`305/305` ejercicios)

Se re-ejecutaron los `7` scripts de verificación matemática y de simuladores de Física I tras la integración completa de AM1, confirmando cero regresiones:

| Unidad (Física I) | Script de auditoría | Verificaciones | Discrepancias | Estado |
| :--- | :--- | ---: | ---: | :---: |
| Óptica Geométrica | `scripts/audit/verify_optica.py` | 59 | 0 | OK |
| Cinemática del Punto | `scripts/audit/verify_cinematica.py` | 141 | 0 | OK |
| Dinámica, Trabajo, Energía e Impulso | `scripts/audit/verify_dinamica.py` | 439 | 0 | OK |
| Cinemática del Cuerpo Rígido | `scripts/audit/verify_cinematica_rigido.py` | 254 | 0 | OK |
| Dinámica del Cuerpo Rígido | `scripts/audit/verify_dinamica_rigido.py` | 697 | 0 | OK |
| Movimiento Oscilatorio Armónico (MOA) | `scripts/audit/verify_moa.py` | 261 | 0 | OK |
| Fluidos | `scripts/audit/verify_fluidos.py` | 175 | 0 | OK |
| **Subtotal Física I (`305` ej.)** | `7` scripts | **2026** | **0** | **OK** |
| **TOTAL GLOBAL (`623` ej.)** | **`17` scripts `verify_*.py`** | **4426** | **0** | **OK** |

---

## 3. Auditorías Transversales de Sintaxis, Canon y Regla #0

Ejecución verificada tras la última edición (`am1-tp6` post-fix de `^` y `am1-tp8` integrado):

- **`node scripts/audit_exercises.mjs`:** exit `0` (`623` ejercicios totales = `305` Física I + `318` AM1; **`0` errores de sintaxis KaTeX**; **`0` errores de Canon, Campos Obligatorios y Expresiones de Simulación**).
- **`python scripts/audit/scan_escapes.py`:** exit `0` sobre todos los archivos `.ts` de `src/data/exercises/` y `src/data/exercises/am1/` (**`0` escapes LaTeX rotos**).
- **Cumplimiento de Regla #0 (`docs/CANON_AM1.md`):**
  - Herramienta cronológica estricta respetada en cada práctica (prohibición de derivadas/L'Hôpital/integrales en TP 0–TP 3; sin `.pdf` en `canonDoc` ni en `strategy`).
  - Guarda de operador `^` en expresiones `am1-math-lab` (evitando XOR bitwise de JavaScript en favor de `pow(...)` o `**`): **`0` ocurrencias** en los `318` ejercicios de AM1 (incluyendo corrección en `tp6_s1.ts`).
  - Checklists de hipótesis (`theoremName` + `hypotheses`, Idea #1) presentes en teoremas clave (Bolzano, Rolle, Lagrange, Cauchy, Weierstrass, TFCI/Barrow, TVM Integral, D'Alembert, Cauchy, Leibniz, comparaciones).
  - Tablas renderizadas con `\\begin{array}` y cero markdown crudo (`**`) o prosa extensa dentro de `\\text{...}` en `initialData[].value`.

---

## 4. Catálogo de Erratas y Omisiones de Guías Oficiales Verificadas con SymPy

Todas las discrepancias de las claves impresas fueron contrastadas simbólicamente con SymPy y documentadas explícitamente dentro del ejercicio correspondiente (manteniendo la respuesta matemáticamente exacta):

- **TP 0 (`am1-tp0`):**
  - **P10 a2:** Inversa $f^{-1}(x) = \frac{1}{x-1}$ con imagen $(-\infty; 1]$ (corrección respecto a errata de guía).
  - **P11 c:** Dominio de exponencial/logarítmica $(-1; +\infty)$ con $\log(x+10)$ (corrección respecto a clave impresa).
- **TP 2 (`am1-tp2`):**
  - **P30 c:** Distinción explícita entre $\lim_{x\to+\infty}\left(\frac{x+1}{4x-1}\right)^x = 0$ y $\lim_{x\to-\infty}\left(\frac{x+1}{4x-1}\right)^x = +\infty$.
  - **Parámetros $a=1, b=-1/2$:** Documentado el signo de $\sqrt{x^2} = |x| = -x$ para $x \to -\infty$.
- **TP 4 — 1ª Parte (`am1-tp4-1`):**
  - **P36 c:** Pendiente normal $m_n = -\frac{2-\sqrt{2}}{\sqrt{2}}$ (errata de signo en guía).
- **TP 4 — 2ª Parte (`am1-tp4-2`):**
  - **P9 k:** $\lim_{x\to+\infty}\left(\frac{\pi}{2}-\arctg x\right)^{1/x} = 1$ (la guía imprime `0`).
  - **P9 o:** $\lim_{x\to 0}(1+x)^{\cotg x} = e$ (la guía imprime `1`).
  - **P16 a:** Intervalo de decrecimiento $(-1/\sqrt{2}; 0)$ (la guía imprime signo invertido).
  - **P19:** $f(5) = 5^4 - 4\cdot 5^2 = 525$ (la guía imprime `575`).
  - **P39 a:** Resto de Lagrange de $\ln(1+x)$ con denominador $(n+1)(1+c)^{n+1}$ (la guía imprime exponente `n`).
- **TP 5 (`am1-tp5`):**
  - **P5 f:** Primitiva $4e^x + 5\sen x - \frac{7}{2}x + C$ (la guía imprime `-5 sen x`).
  - **P9 j:** $\frac{1}{10}\ln\left|\frac{x^5+1}{x^5-1}\right| + C$ (la guía imprime `1/10 + ln|...|`).
  - **P9 l:** Signo $-\frac{1}{2}\ln|\ln x| + \frac{2}{3}\ln|\ln x - 1| - \frac{1}{6}\ln|\ln x + 2| + C$ (la guía invierte el signo inicial).
  - **P12 c2 y c3:** Signo negativo delante del término logarítmico ($-2\ln|\dots|$ y $-2\sqrt{3}\ln|\dots|$), corrigiendo el error de apuntes que confunden $\sqrt{x^2-a^2}$ con $\arcsen$.
- **TP 6 (`am1-tp6`):**
  - **P14 b:** Se incluyen ambas raíces en $[0;\pi]$: $c_1 = \arcsen(2/\pi)$ y $c_2 = \pi - \arcsen(2/\pi)$ (la guía lista solo una).
  - **P19:** Área exacta $A = -\frac{23}{3} + \frac{32}{3}\sqrt{2} \approx 7{,}418$ (la guía imprime errata tipográfica `--23/3`).
  - **P33:** Calculado y verificado con SymPy: $A = \frac{7600}{3}e^{0{,}3} + \frac{200}{3}e^{0{,}9} - 3100 \approx 483{,}62\text{ m}^3$ (omitido en la hoja de respuestas de la guía).
- **TP 7 (`am1-tp7`):**
  - **P11 b:** Volumen acumulado $\lim_{t\to+\infty} V(t) = 110\,e^{-0{,}1} \approx 99{,}532\text{ m}^3 < 100\text{ m}^3$, por lo que **el tanque NO se desborda** (la guía imprime erróneamente `"El tanque desborda"`).
- **TP 8 (`am1-tp8`):**
  - **P8 a:** El índice superior de la sumatoria $a_n = \frac{15}{10} + 2\sum_{k=0}^{n-1}\frac{1}{10^{k+2}}$ llega hasta `n - 1` (la guía imprime `n`).
  - **P17 c:** Suma telescópica $\sum_{n=1}^{\infty}\frac{1}{n^2+2n} = \frac{3}{4}$ (la guía imprime `1/2`).
  - **P27 a:** Converge para $0 < a < e$ y **diverge también en $a = e$** ($a \ge e$ divergente; la guía omite $a=e$).
  - **P32 b:** Intervalo $[-3; -1)$ con convergencia condicional en $r = -3$ y divergencia en $r = -1$.
  - **P43–P47:** Sin clave impresa en p. 37; todos demostrados y verificados simbólicamente con SymPy ($f'(x) < 0$ para $x > e$, límites $0$ y $+\infty$, serie de $\Delta E_p(h) \approx P\cdot h$, $\lim_{n\to\infty} S_n = \pi r^2$).
