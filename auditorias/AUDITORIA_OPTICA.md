# Auditoría matemática — Unidad 0: Óptica Geométrica

**Fecha:** 2026-10-09 · **Alcance:** los 16 ejercicios de `src/data/exercises/optica.ts` y las simulaciones asociadas.
**Fuentes:** `Guia-de-problemas-optica-1.pdf` (enunciados y respuestas) y `Resumen - Física 16.12.12 V.4.pdf`, págs. 2–5 (canon).
**Verificación numérica:** `python scripts/audit/verify_optica.py` recalcula los valores publicados (49 en la auditoría inicial, 59 controles hoy). Las 6 discrepancias iniciales se agrupaban en los hallazgos 1–3; ya están corregidas (0 errores).

## Estado de los hallazgos (actualizado 2026-10-09)

| # | Hallazgo | Estado |
|---|---|---|
| 1 | P9: diámetro y errata | ✅ Corregido: D = 4,536 m con nota de errata; la simulación usa n = 4/3 exacto |
| 2 | P6: trampa R = 48 | ✅ Corregido (R = 4,8 cm) |
| 3 | P13: nota de convención | ✅ Corregido: reemplazada por el cálculo canónico (x' = +50 cm) |
| 4 | Lentes P12–P16 fuera del canon | ✅ Corregido: pasos, glosario, `initialData` y `referenceFormula` con `x, x', F`, `1/x − 1/x' = 1/F`, `A = x'/x` (virtual `x' > 0`, real `x' < 0`); simulaciones `ThinLensMagnifierCanvas`, `DivergingLensAntCanvas`, `BesselLensPositionsCanvas`, `DoubleLensBenchCanvas` y `SlideProjectorCanvas` rotuladas con `x'` canónico (geometría sin cambios). Resultados finales intactos; `verify_optica.py` ahora valida los `x'` con signo (59 controles, 0 errores) |
| 5 | Notación p, q, f en espejos | ✅ Corregido en P4, P5 y P6 (`x, x', F`; en P4 `M` → `A`) |
| 6–9 | Menores | ✅ Corregidos: P11 deriva `α = 180° − 90° − 65°` (datos 90° y 65°); P10 cita Snell paraxial en vez de la lámina de caras paralelas; P8–P11 rotulan ángulo límite y desviación del prisma como derivados de Snell (pág. 2); P5 «tamaño» en lugar de «tamaño angular»; P1 sin «ondulatoria» |
| 10 | LaTeX sin `$...$` en Óptica | ✅ Corregido en P2, P3 y P8, y en los rótulos de `TotalReflectionDispersionCanvas` y `PrismRefractionCanvas` |
| 11 | Docentes, Q&A y sellos | 🗓️ Decisión del usuario: más adelante se reemplazan por "consejos" genéricos, sin atribuirlos a docentes ni a ayudantes |

Las líneas citadas abajo corresponden a la versión **anterior** a los arreglos (commit `e0693ba`). Después de los cambios pueden correrse unas pocas líneas.

## Canon de referencia (Resumen V.4, pág. 2)

| | Ecuación | Aumento | Signos |
|---|---|---|---|
| Espejos | `1/x + 1/x' = 1/F`, `F = R/2` | `A = y'/y = -x'/x` | Imagen real `x' > 0`, virtual `x' < 0` |
| Lentes | `1/x - 1/x' = 1/F`, `P = 1/F` | `A = x'/x = y'/y` | X+ hacia la izquierda: imagen virtual (mismo lado que el objeto) `x' > 0`, real `x' < 0` |

El canon no incluye fórmulas para el ángulo límite, la profundidad aparente ni la desviación en prismas. Se derivan de Snell (`n1 sen i = n2 sen j`).

---

## 🔴 Críticos: resultado incorrecto mostrado al alumno

### 1. P9 (piscina): diámetro mal calculado para coincidir con una errata de la guía
- Con `n = 4/3`: `θc = 48,59°` (correcto), pero `tan(48,59°) = 1,1339`, **no 1,0890**.
- Valores correctos: **R = 2,268 m, D = 4,536 m**. La guía dice 4,356: es casi seguro una transposición de dígitos (4,**53**6 → 4,**35**6).
- La "verificación alternativa" de la nota didáctica también está mal: `2/√(1,333² − 1) = 2/0,8814 = 2,269`, no 2,178.
- **Contradicción visible:** `PoolLightConeCanvas` calcula bien y muestra **D = 4,536 m**, mientras el texto de la misma página dice 4,356 m.
- Líneas afectadas en `optica.ts`: 1686, 1694 (glosario); 1724–1727 (paso 2); 1736–1739 (paso 3, que además afirma "coincide con la respuesta oficial"); 1747–1748 (respuesta final); 1757 (consejo); 1774 (trampa).
- En `PoolLightConeCanvas.tsx`: comentarios de las líneas 26–27 y 166, y texto fijo de la línea 285.
- **Corrección propuesta:** publicar D = 4,536 m (R = 2,268 m) con una nota: "La guía informa 4,356 m; es una errata por transposición de dígitos: con n = 4/3 el cálculo da 4,536 m." *(Pendiente: confirmación del usuario, porque contradice la respuesta impresa de la guía.)*

### 2. P6, trampa de examen: valor numérico erróneo
- Línea 1188: "Escribir x' = +4 cm, lo que daría R = +48 cm".
- En realidad `1/F = 1/6 + 1/4 = 5/12`, de modo que `F = 2,4 cm` y **`R = +4,8 cm`**.

### 3. P13, nota didáctica: la "convención cartesiana alternativa" da el signo contrario
- Línea 2550: con `x = +1 m`, `x' = +0,5 m` y `1/f = 1/x' − 1/x`, resulta `1/f = 2 − 1 = +1`, o sea **f = +1 m**, no −1 m como afirma la nota.
- La línea 2486 (`whyThisData`) menciona la misma convención.
- **Corrección propuesta:** eliminar la nota. Si se mantiene, dejar solo el canon de la cátedra: con `x = 100`, `x' = +50`, `1/F = 1/100 − 1/50` da `F = −100 cm`. El Q&A de la línea 2649 ya lo hace bien.

---

## 🟠 Convención de signos que se aparta del canon (Regla #0)

### 4. Lentes P12–P16: los pasos usan la convención de espejos y no la de lentes de la cátedra
- Los pasos usan `1/f = 1/s + 1/s'` y `A = −s'/s`, con la imagen virtual en `s' < 0`. Es la convención "real positivo", **no** la del Resumen (`1/x − 1/x' = 1/F`, `A = x'/x`, virtual en `x' > 0`).
- Los resultados numéricos son todos correctos, pero **cada ejercicio se contradice a sí mismo**: la `referenceFormula`, las trampas y el Q&A citan la forma canónica.
- El caso más grave es el **P12**. La trampa de la línea 2437 dice que usar "1/x + 1/x'" en lentes es un error, y eso es exactamente lo que hacen sus pasos (2359–2360).
- Ubicaciones concretas:
  - P12: 2359–2366, 2379–2380, 2318 (glosario `A = −s'/s`) y 2307 (`s' = −10` "virtual"; en el canon es `x' = +10`).
  - P13: 2544–2547, 2578–2579, 2483 y 2503 (`s' = −50`; en el canon es `x' = +50`), 2526.
  - P14: 2763, 2795, 2807 (numéricamente equivalente; reescribir con `x' = −(D − x)` para la imagen real).
  - P15: 2994, 3034, 3054, 2949, 2973 (en el canon la imagen real tiene `x'₁ = −30` y `A₁ = x'₁/x₁ = −1,5`, mismo valor).
  - P16: 3222, 3233, 3185 (glosario `A = −x'/x`, contradice su propia `referenceFormula` `|A| = x'/x`).
- Las simulaciones de lentes (`ThinLensMagnifierCanvas`, `DivergingLensAntCanvas`, `BesselLensPositionsCanvas`, `DoubleLensBenchCanvas`, `SlideProjectorCanvas`) rotulan la imagen virtual con `s'` negativo. Hay que alinearlas con el canon.
- **Corrección propuesta:** reescribir los pasos de P12–P16 con `x, x', F`, `1/x − 1/x' = 1/F` y `A = x'/x`. Los valores finales no cambian; solo el signo de `x'` y su interpretación (virtual ⇔ `x' > 0`).

### 5. Espejos P4–P6: notación `p, q, f` en lugar de `x, x', F`
- Los signos coinciden con el canon. Es un cambio cosmético: unificar la notación con la del Resumen y con la `referenceFormula` de cada ejercicio.

---

## 🟡 Menores (conceptuales o de redacción)

6. **P11:** `initialData` presenta `α = 25°` como dato (líneas 2053–2060), pero la guía pide **calcular** α. Los datos reales son los ángulos de la figura, 90° y 65°. Falta el paso `α = 180° − 90° − 65° = 25°` (paso 2, línea 2108).
7. **P10:** la `referenceFormula` (línea 2005) cita la lámina de caras paralelas `d = e/cos r · sen(i − r)`, que da el desplazamiento **lateral**, como si de ella saliera `Δy = p(1 − 1/n)`. La profundidad aparente sale de Snell en aproximación paraxial; no tienen relación.
8. **P11:** la `referenceFormula` (línea 2197) atribuye `δ = i₁ + i₂ − A` a la "Página 2" del Resumen, donde no figura. Lo mismo pasa con el ángulo límite en P8 y P9: conviene presentarlos como "derivado de Snell (pág. 2)".
9. **P5**, línea 940: "triplica el tamaño **angular**" debería decir tamaño (aumento lateral). **P1**, línea 125: "teoría óptica paraxial y **ondulatoria**" no corresponde en óptica geométrica.

## 🔵 Render (KaTeX)

10. `FormattedMathText` solo renderiza dentro de `$...$`. Hay LaTeX sin delimitadores que se ve **como texto crudo** (`\alpha`, `\vec{N}_1`, `\text{ m}`):
    - P2: líneas 277, 288, 299, 312.
    - P3: líneas 484, 495, 519.
    - P8, línea 1541: `$\\\\theta_i ...$` está doblemente escapado y KaTeX recibe `\\theta`.
    - El mismo patrón aparece en **Cinemática (~16 ejercicios)** y **Dinámica (2)**. Revisarlo en sus auditorías.

## ⚪ Integridad del contenido (no es matemática, pero importa)

11. Todos los ejercicios muestran:
    - docentes con nombre y cargo ("Ing. Marcelo Rossi — Profesor Adjunto, Cátedra Física I", "Dra. Viviana Sánchez — JTP", etc.) con citas y respuestas;
    - un Q&A de alumnos con votos;
    - el sello "Validado por Cátedra de Física I — UTN FRBA";
    - porcentajes de "frecuencia en exámenes" y el banner "1.480+ Guías Verificadas / Norma ISO 80000-2:2019 / PDF Certificado".

    Si son contenidos de ejemplo, presentan como aval oficial de la UTN algo que no lo es. Un alumno puede tomar la palabra de un "Profesor Titular" como palabra de la cátedra, y en el P9 ese supuesto aval acompaña un resultado incorrecto. Recomendación: rotularlos como ejemplo o quitarlos hasta tener contenido real.

---

## ✅ Sin observaciones matemáticas
P1, P2 (demostración geométrica y vectorial correcta), P3 (incluye bordes del espejo, 0,96–2,16 m), P4, P5, P7, P8 (ángulos límite y refracción a 82,16°), P10 (incluido el caso p = h), P11 (β = 39°20′, δ = 14°20′), P14, P15, P16. Salvo lo señalado, todos coinciden con la guía y con el recálculo.
