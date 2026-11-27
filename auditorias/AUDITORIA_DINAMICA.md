# Auditoría matemática — Unidad 2: Dinámica del punto material

**Fecha:** 2026-11-04 · **Alcance de esta parte:** P1–P19 de `src/data/exercises/dinamica.ts` y sus 19 simulaciones. Las partes siguientes cubrirán P20–P37, P38–P56 y P57–P79.
**Fuentes:** `BF1AP4 2007 - DinamProblemPtoMaterial.pdf` (enunciados y figuras en PDF p03–p07, respuestas en p41), `Resumen - Física 16.12.12 V.4.pdf` (canon) y `auditorias/DINAMICA_REFERENCIA.md`.
**Verificación numérica:** `python scripts/audit/verify_dinamica.py`. En la primera pasada, 28 discrepancias de 149 valores (9 en el texto y 19 en simulaciones; hallazgos 1–7). Todas están corregidas: hoy da 0 de 156.

# Parte 1 — P1–P19

Las líneas citadas corresponden al commit `af85b72` (última modificación de `dinamica.ts`).

## Estado de los hallazgos (actualizado 2026-11-04)

| # | Hallazgo | Estado |
|---|---|---|
| 1 | P10 | ✅ 0,6 y 0,8 en todo el ejercicio, en el texto y en el canvas: a = 2/3 m/s², R_N = 180 N, F′ = 450 N, con nota sobre los 178 N y 452 N de la guía |
| 2 | P7 | ✅ g = 10 y 1 kgf = 10 N: 0,37 kgf; g de Marte rotulada como dato externo; en el canvas, Luna = g_T/6 |
| 3 | P8 | ✅ El canvas usa g = 10: E = 800 N y q = 333,3 N |
| 4–5 | P9 y P19 | ✅ Los canvas usan 0,6 y 0,8 |
| 6 | P14 | ✅ 0,48 m/s² con nota sobre el truncado de la guía |
| 7 | P6 | ✅ Datos rotulados como ejemplo y sin rodadura: F = 66 N, f = 220 N, a = 2,2 m/s², en el texto y en las tres vistas del canvas |
| 8 | P5 | ✅ T₂A y T₂B ya no se llaman par; pares completos en el texto y en el canvas |
| 9 | P11–P15 | ✅ Enunciados de la guía (con la descripción de las figuras rotulada); en P12, lo agregado quedó como complemento; en P14 a), el canvas tiene polea y F hacia abajo |
| 10 | P15 | ✅ "Componente horizontal" en el enunciado; DCL con la fuerza vertical de unión (0,5 N) y N_c = 4,5 N |
| 11 | P2 | ✅ La respuesta no depende de que la mesa sea lisa; Q&A reescrito |
| 12 | Incisos | ✅ Secciones sin letra ("Parte N") en P6, P8, P12, P14, P17 y P18; P9 sin inciso d); P11 con I y II |
| 13–17 | Menores | ✅ Corregidos. El enunciado de P13 conserva el "las fuerza" de la guía, literal |
| 18 | Pastillas | ✅ Las menciones usan el LaTeX del enunciado; los 19 enunciados muestran pastillas (contado en el navegador). `|g| = 10 m/s²` se quitó porque g no figura en los enunciados |
| 19 | LaTeX y notación | ✅ P6 y versores (`\check`, también en P12 y P17). ⏳ **Punto decimal en los canvas:** sin cambio, porque afecta a todo el proyecto |
| 20 | Docentes, Q&A y sellos | 🗓️ Decisión del usuario: se reemplazan más adelante. Se corrigió el contenido de las tarjetas, sin cambiar su formato |

**Verificado después de los arreglos:** `verify_dinamica.py` (0 de 156), `npm run build` y, en el navegador, los valores que dibujan los canvas de P6–P10, P12, P14, P15, P17–P19, más los dibujos de P5 (Fig. d) y P14 a).

**Regla #5, P5 (`ActionReactionFBDCanvas`):** ✅ Corregidas las superposiciones de las Fig. a, b y d del diagrama general y de todas las figuras en "Cuerpos Aislados", que se reescribió con un mismo dibujo para los cuatro casos. Se revisaron las cuatro figuras en las dos vistas, con las masas por defecto y al máximo, con canvas de 281, 572, 644, 648 y 814 px, en modo oscuro y (a 814 px) en modo claro. Con poco ancho, el dibujo se adapta: en "Cuerpos Aislados" de las Fig. b y d, por debajo de unos 807 px no se muestra el panel de análisis; en celulares (menos de 570 px) tampoco se muestran la leyenda ni el panel en el diagrama general. El canvas ahora se redibuja al cambiar de tamaño o de tema.

**Regla #5, resto de P1–P19:** ⏳ Sin corregir. `scripts/audit/check_canvas.js`, con el canvas a 814 px y en la vista inicial de cada simulación (sin recorrer sus botones), marca avisos en 15 de 19: P1 (16), P2 (3), P3 (15), P4 (19), P6 (8), P7 (4), P9 (7), P11 (4), P12 (24), P13 (4), P14 (1), P15 (1), P16 (27), P17 (4) y P19 (5). Sin avisos: P5, P8, P10 (9 elementos rotados no evaluados) y P18. A 572 px, P8 también tiene avisos (2). Los avisos no son problemas uno a uno: algunos pueden ser falsos positivos, como las pastillas sobre franjas decorativas. Se miraron capturas de P1, P9, P13 y P16 a 572 px, y en esas hay superposiciones reales.

Las secciones que siguen describen el estado de la primera pasada.

## Resumen

**Resultado general (primera pasada):** los 16 problemas de P1–P19 que tienen respuesta en la guía publican el mismo resultado que ella. Los problemas están en lo que rodea a esos resultados: simulaciones que muestran otros números, g = 9,8 en P7, enunciados reescritos y un error conceptual sobre los pares de acción y reacción.

| # | Hallazgo | Gravedad |
|---|---|---|
| 1 | P10: mezcla dos trigonometrías; el texto, el canvas y la explicación del Q&A se contradicen | 🔴 |
| 2 | P7: usa g = 9,8 y 1 kgf = 9,8 N; publica 0,38 kgf (con g = 10 da 0,37) | 🔴 |
| 3 | P8: el canvas usa g = 9,8 y muestra q = 339 N (con g = 10 es 333,3 N) | 🔴 |
| 4 | P9: el canvas usa trigonometría exacta y contradice al texto (25,9 N, 6,39 m/s², 7,3°) | 🔴 |
| 5 | P19: el canvas muestra a = 3,19 m/s² (el texto dice 3,2) | 🔴 |
| 6 | P14: 1/2,1 = 0,476 publicado como 0,47; el canvas muestra 0,48 | 🔴 |
| 7 | P6: datos que no están en la guía y no cierran entre sí, ni en el texto ni en el canvas | 🔴 |
| 8 | P5 d): llama "par" a dos fuerzas que no son de acción y reacción; faltan pares pedidos | 🟠 |
| 9 | P11–P15: enunciados reescritos (P12 agrega pedidos; P14 a) cambia la figura) | 🟠 |
| 10 | P15: omite "componente horizontal"; el DCL del canvas tiene las fuerzas verticales mal | 🟠 |
| 11 | P2: afirma que el enunciado dice "mesa lisa" y el Q&A parte de una premisa falsa | 🟠 |
| 12 | P17, P18 y otros: "Inciso b)" muestra los casos c y d; hay incisos que no existen en la guía | 🟠 |
| 13 | P12: atribuye a la guía resultados que no publica; P1, P2, P8 y P9 alteran el enunciado | 🟡 |
| 14 | Páginas del canon mal citadas y fórmulas que no figuran en él | 🟡 |
| 15 | P16: la inversión de rótulos de la guía no se aclara | 🟡 |
| 16 | Rótulos fijos que quedan mal al mover un control; datos de configuración sin uso | 🟡 |
| 17 | Menores de redacción y tarjetas | 🟡 |
| 18 | Pastillas del enunciado: 41 de 73 no se resaltan | 🔵 |
| 19 | LaTeX y notación | 🔵 |
| 20 | Docentes, Q&A y sellos | ⚪ |

## Decisiones que necesitan al usuario

| # | Decisión | Recomendación |
|---|---|---|
| A | **P10:** qué trigonometría usar (hallazgo 1) | **0,6 y 0,8 en todo el ejercicio:** a = 2/3 m/s², R_N = 180 N y F′ = 450 N, con una nota sobre los 178 N y 452 N de la guía. Es la convención de P9 y P19, y la que da el 2/3 |
| B | **P6:** qué hacer con los datos inventados (hallazgo 7) | Dejarlos rotulados como "Ejemplo ilustrativo (la guía no da datos)", sin rodadura: F = 66 N, f = 220 N y a = 2,2 m/s² |
| C | **P14:** 0,47 o 0,48 (hallazgo 6) | Publicar 0,48 m/s² con una nota: "la guía imprime 0,47 porque trunca 0,476" |
| D | **P7:** g de Marte, que la guía no da (hallazgo 2) | Mantener 3,71 m/s² rotulado como dato externo y calcular con g_T = 10: 0,37 kgf |

---

## 🔴 Valores incorrectos o contradictorios en pantalla

### 1. P10: dos trigonometrías en un mismo ejercicio

Las tres respuestas de la guía no comparten criterio:

| Inciso | Guía | Con 0,6 y 0,8 | Con trigonometría exacta |
|---|---|---|---|
| a) a | **2/3 m/s²** | **0,667** | 0,637 |
| b) R_N | **178 N** | 180 N | **178,3 N** |
| c) F′ | **452 N** | 450 N | **452,1 N** |

- **Texto:** el paso a) usa 0,8 y 0,6 (línea 1724) y los pasos b) y c) usan la calculadora (1743, 1762). No lo dice en el paso a).
- **Explicación falsa:** la nota de 1748 y el Q&A de 1810 dicen que "la cátedra usa" la calculadora y por eso da 178 N. Con ese criterio, a sería 0,64 m/s², no 2/3. Lo que hay es una inconsistencia de la guía. Además, el Q&A habla de "radianes/grados" y dice que "en parcial se recomienda" la calculadora, sin fuente.
- **Canvas (`InclinedPlaneObliqueForceCanvas`, líneas 31–43; verificado en el navegador):** muestra `+399.3 N`, `-361.1 N` y `0.64 m/s² (2/3 m/s² ↑)` en la misma línea, mientras el texto dice 400 N, 360 N y 2/3. El bloque se detiene a los 7,85 s, y la nota de 1729 dice 7,5 s.
- **Otro rótulo fijo:** al pulsar "F´ = 452 N", el HUD muestra `207 N (Pág. 41: 178 N)` y `-0.00 m/s² (2/3 m/s² ↑)` (líneas 621 y 628).
- **Corrección propuesta:** ver la decisión A. Reescribir la nota de 1748 y el Q&A como inconsistencia de la guía, y usar en el canvas los mismos valores que en el texto.

### 2. P7: g = 9,8 m/s² y 1 kgf = 9,8 N

- La guía dice "en todos los casos adoptar |g| = 10 m/s²" y define 1 kgf ≡ 10 N en el P2. El sitio usa 9,8 en `initialData` (1143) y en el paso d (1219).
- **La lectura publicada cambia:** con g = 10, 3,71 N = **0,37 kgf** y el resorte se estira el 37 %. El sitio publica 0,38 kgf en las líneas 1219–1221, 1248 y 1270–1271.
- La gravedad de Marte (3,71 m/s²) no está en la guía, que tampoco da respuesta para este problema. Se presenta como un dato más, sin aclararlo.
- **Canvas (`MarsMassDynamometerCanvas`, líneas 22–24 y 346):** `Tierra (g = 9.8)`, `Marca: 0.38 kgf`, y para la Luna, g = 1,62, cuando el P1 de la guía la define como g_T/6 = 1,67.
- **Corrección propuesta:** ver la decisión D.

### 3. P8: el canvas usa g = 9,8

- `HotAirBalloonBallastCanvas`, línea 15: `const g = 9.8`. El HUD muestra **E = 795,9 N y q = 339,0 N** (verificado en el navegador). Con los datos de la configuración y g = 10 son **E = 800 N y q = 333,3 N**.
- La configuración del ejercicio (`ballastWeightN: 333.33`, línea 1333) sí usa g = 10, pero el canvas no la lee.
- La fórmula del texto (q = 2Qa/(g + a)) es correcta. El recálculo la comprueba para tres pares de Q y a.
- **Corrección propuesta:** usar g = 10 y calcular q con la fórmula. Quitar `ballastWeightN` de la configuración (ver el #16).

### 4. P9: el canvas usa trigonometría exacta

`InclinedPullTakeoffCanvas`, líneas 25–26 (verificado en el navegador):

| Magnitud | Texto y guía | Canvas |
|---|---|---|
| N con F = 40 N | 26 N | 25,9 N |
| a con F = 40 N | 6,4 m/s² | 6,39 m/s² |
| F_y con F = 100 N | 60 N | 60,2 N |
| a con F = 100 N | (16 i + 2 j) m/s² | (15,97 i + 2,04 j) m/s² |
| θ_a | 7,13° | 7,3° |

El botón del mismo canvas dice `Caso A: F = 40 N (N = 26 N)` y la telemetría de al lado, `25.9 N j`. Es el mismo caso que el hallazgo 21 de Cinemática.
**Corrección propuesta:** sen 37° = 0,6 y cos 37° = 0,8 en el canvas.

### 5. P19: el canvas muestra a = 3,19 m/s²

`ContactBlocksPushCanvas`, líneas 32–37: el comentario dice `F * 0.8`, pero el código usa `Math.cos`. En la figura b, el canvas muestra `a = 3.19 m/s²` (verificado en el navegador) y el texto, 3,2 m/s². F_c queda bien solo porque se redondea a un decimal (9,58 → 9,6).
**Corrección propuesta:** la misma que en el #4.

### 6. P14: 0,476 publicado como 0,47

- 1/2,1 = 0,476, que redondeado da **0,48**. La guía imprime 0,47 porque trunca. El sitio escribe la igualdad falsa `0,476 ≈ 0,47` (líneas 2466 y 2497).
- **Cita falsa:** la nota de 2483 dice "Respuesta oficial cotejada: a = 0,47 m/s² (0,48 m/s²)", pero la guía imprime solo 0,47.
- **Contradicción en pantalla:** `LinkedSystemsComparisonCanvas` muestra `0,48` y `a=0.48` (líneas 123 y 131; verificado en el navegador), y el texto dice 0,47.
- El Q&A (2551) dice "si redondeas al entero más cercano da 0,48" y que ambos valores son "plenamente reconocidos por la cátedra". Lo primero está mal (el entero más cercano es 0) y lo segundo no tiene fuente.
- **Corrección propuesta:** ver la decisión C. Es el mismo criterio que en Cinemática P8 y P10.

### 7. P6: datos inventados que no cierran

La guía no da datos: es una pregunta conceptual. El sitio agrega m_H = 70 kg, m_C = 30 kg, F = 120 N y f = 220 N (líneas 952–989) como si fueran del problema. Esos valores **no son compatibles entre sí**:

- Con f = 220 N y sin rodadura, a = 2,2 m/s² y F = 66 N. Con F = 120 N, a = 4 m/s² y f = 400 N.
- `ManWheelbarrowCanvas` (líneas 31–40) agrega una rodadura de 10 N que no se muestra en ningún lado y da a = 2,10 m/s².
- **Vista "carretilla":** dibuja F = 120 N y a_C = 2,10 m/s² con 30 kg. Haría falta F = 73 N.
- **Vista "hombre":** dibuja 220 N y 120 N (neta de 100 N) con a_H = 2,10 m/s² y 70 kg. Haría falta una neta de 147 N.
- **Vista "conjunto":** rotula "Fuerza Externa Neta: f_suelo = 220 N" con a_CM = 2,10 m/s². Con 100 kg daría 2,2 m/s².
- **Texto:** la respuesta final (1107) escribe Σ F_ext = f_suelo, y el paso 4 (1057), f_suelo − f_r,C.
- **Corrección propuesta:** ver la decisión B. La explicación conceptual de los pasos es correcta y no cambia.

---

## 🟠 Conceptos y enunciados

### 8. P5 d): la tensión de la cuerda 2 sobre A y sobre B no forman un par

- La línea 877 dice: "el tirón de la cuerda 2 hacia abajo ($T_{2A}$, par de $T_{2B}$)". **Es incorrecto.** Las dos fuerzas las ejerce la misma cuerda, sobre dos cuerpos distintos. Tienen igual módulo porque la cuerda no tiene masa, no por la tercera ley. El par de T_2B es la fuerza de B sobre la cuerda.
- En un ejercicio dedicado a identificar pares, es justo el error que se quiere evitar. `ActionReactionFBDCanvas` lo hace bien (línea 465: `T2→B ↔ TB→c2`).
- **Pares que el enunciado pide y el texto no indica:** en b), piso–B y los dos pesos; en c), el peso; en d), todos salvo el mencionado. El canvas también omite los pesos en b, c y d, y en d) el par cuerda–techo.
- **Otro detalle:** la línea 819 dice "Los pares N y P NUNCA actúan sobre el mismo cuerpo", y justo debajo se explica que N y P actúan sobre el mismo cuerpo. La frase se puede leer al revés.

### 9. P11–P15: enunciados reescritos

Decisión del usuario: el enunciado debe ser idéntico a la guía, y el material extra va como complemento rotulado.

| P | Guía (PDF p05–p06) | Sitio |
|---|---|---|
| 11 | "Un cuerpo de masa 40 kg, se encuentra apoyado sobre un plano inclinado sin rozamiento de 30° de inclinación respecto de la horizontal. Sobre este se ejerce una fuerza de 300 N formando un ángulo de 30° con la línea del plano. Para cada caso, hallar: a) la aceleración del bloque. b) las reacciones normales al plano." | Redactado de nuevo, con "fuerza horizontal", I) y II) descriptos en texto y g (1835–1839) |
| 12 | "Un cuerpo de 0,5 kg que se halla en reposo sobre un plano horizontal (x,y) sin rozamiento, se somete a la siguiente fuerza: F = 3 i − 2 j (N). Encuentre la velocidad después de 10 s." | **Agrega pedidos:** aceleración y módulo, v(t), r(t), posición a los 10 s, trayectoria, y "desde el origen" (2024–2029) |
| 13 | "Determinar el módulo de la aceleración de cada cuerpo y las fuerza ejercida por la cuerda que une el sistema de dos bloques de la figura. No existe rozamiento y la polea y la cuerda tienen masas despreciables. El sistema parte con v₀ = 0. m₁ = 40 kg, m₂ = 10 kg" | Redactado de nuevo, con g (2206–2210) |
| 14 | "Dados los siguientes sistemas de dos cuerpos vinculados, sabiendo que los planos horizontales no presentan rozamiento: a) calcule la aceleración del cuerpo 1 en cada caso y compárelas. b) hallar en cada caso la tensión de la cuerda que une ambos cuerpos. Datos: P₁ = 20 N, P₂ = 1 N, F = 1 N" | Redactado de nuevo (2384–2391). **En el caso a), la figura de la guía tiene polea y F hacia abajo;** el sitio y el canvas (líneas 249–269) tiran horizontalmente sin polea. El resultado no cambia, pero la figura sí |
| 15 | "Un carrito de masa 400 g se encuentra unido a una barra de masa 50 g. Del extremo de dicha barra se tira con una fuerza de 1 N. Hallar, despreciando rozamientos: a) La aceleración del sistema. b) La componente horizontal de la fuerza de unión entre la barra y el bloque." | Redactado de nuevo (2577–2581); ver el #10 |

**Corrección propuesta:** usar el texto de la guía. En P12, lo agregado (posición y trayectoria) pasa a "Complemento (no lo pide la guía)". En P14 a), dibujar la polea en el canvas.

### 10. P15: "la componente horizontal" no es un detalle

- La guía pide la **componente horizontal** de la fuerza de unión, y el sitio pide "la fuerza ejercida en la unión" (2580). No es lo mismo: la barra pesa 0,5 N y la sostiene el carrito, de modo que la unión también tiene una componente vertical. Los 0,89 N son solo la horizontal.
- **DCL de `CartBarSystemCanvas` (líneas 273–277 y 341–345):** le dibuja a la barra una normal `N_b = 0,5 N`, como si estuviera apoyada en el piso, y al carrito `N_c = 4 N`, cuando las ruedas sostienen el conjunto (4,5 N). Falta el par vertical en la unión.
- **Corrección propuesta:** enunciado de la guía, y DCL con la fuerza vertical de unión (0,5 N sobre la barra hacia arriba y sobre el carrito hacia abajo) y N_c = 4,5 N.

### 11. P2: la mesa no es lisa en el enunciado

- La guía dice "sobre una mesa", sin más. El paso c (303) la llama "mesa horizontal lisa", y el Q&A (369) afirma: "en el enunciado la mesa es lisa sin rozamiento". Es falso.
- La pregunta del Q&A (362) es "¿Por qué la afirmación c sería verdadera si hubiera rozamiento?". La premisa es falsa: con rozamiento, a sería **menor o igual** que 1 g, nunca 6 g. La respuesta no lo corrige.
- **Corrección propuesta:** indicar que a = F/m = 1 g es el máximo posible, de modo que c) es falsa haya o no rozamiento, y reescribir el Q&A.

### 12. Incisos que no coinciden con los de la guía

`SectionBlock.tsx` (líneas 22 y 28) muestra "Resolución del Inciso {letra})". En varios ejercicios, esa letra contradice a la de la guía:

- **P17:** "Inciso a)" = casos a y b; "**Inciso b)**" = casos c y d; "**Inciso c)**" = casos e, f y g (2997–3063).
- **P18:** "**Inciso b)**" = casos b y c; "**Inciso c)**" = caso d (3214–3277).
- **P9:** agrega un inciso d) inexistente (1578), que es la segunda parte del c).
- **P6 y P8:** no tienen incisos en la guía, pero el sitio les pone a) a d).
- **P11 y P14:** las letras son los casos, y en la guía a) y b) son las magnitudes pedidas.

**Corrección propuesta:** en P17 y P18, una sección por inciso de la guía o rótulos sin letra. Para P6 y P8, permitir secciones sin letra, si el componente lo admite.

---

## 🟡 Menores

13. **Citas y enunciados:**
    - **P12 (2131):** "Resultados canónicos oficiales cotejados: a = 6i − 4j, v(10 s) = …, r(10 s) = …". La guía publica solo la velocidad.
    - **P8 (1289–1290):** omite la frase final de la guía, "(Resolverlo cuando se vea Principio de Arquímedes)".
    - **P1 (18):** agrega `|g_T| = 10 m/s²` dentro del inciso a).
    - **P2 (217, 220):** agrega `g_P = 6 g_T` y cambia "1 kilogramo fuerza ≡ 10 N" por "1 kgf = 10 N".
    - **P9 (1463):** agrega "37° sobre la horizontal", que viene de la figura.
    - **P5 (759–763):** describe las figuras en el enunciado. Es útil, pero debería rotularse como descripción.
14. **Canon (el Resumen tiene Cinemática en las págs. 6–7 y Dinámica en las 8–9):**
    - **Páginas mal citadas:** P2 (335, "8 y 4"), P3 (495, "8 y 3"), P4 (699, "8 y 2") y P7 (1231, "Pág. 7"; las leyes de Newton están en la 8).
    - **La guía citada como canon:** de P8 a P19, `canonDoc` es la guía y `canonPage` es la página de respuestas (p. ej., 1405, 1778, 2326, 2880). Ahí no están esas fórmulas. Las que aplican son `F = m·a` y `Px = P·sen α`, `Py = P·cos α` (Resumen, pág. 8). Además, la página impresa de las respuestas es la 39 (la 41 es la del PDF).
    - **Fórmulas que no están en el canon de la unidad:** Torricelli en P3 (481, 493; igual que el #15 de Cinemática, "se deduce del MRUV"); teorema de trabajo y energía en P3 (394, 485, 508; está en la pág. 11, Unidad IV); `Δx = ∫v dt` en P4 (697); `a = dv/dt` en P17 (3018); `a_CM` en P6 (1065).
15. **P16:** la guía imprime "a) T = 240 N, b) a = 4 m/s²", con los rótulos invertidos respecto del enunciado. Las notas de 2838 y 2858 dicen "Respuesta oficial cotejada" sin aclararlo. Conviene agregar la nota.
16. **Canvas:**
    - **Rótulos fijos que no siguen a los controles:** P13 (`CornerAtwoodMachineCanvas` 450, "a = 2 m/s²" con m₂ ajustable), P15 (`CartBarSystemCanvas` 371, "0,89 N" con F ajustable) y P19 (`ContactBlocksPushCanvas` 547 y 568, "12 N Oficial" con F ajustable).
    - **Configuración sin uso:** `forceHorizontalKgf: 10` en P2 (255; el nombre dice 10 kgf y el problema, 1 kgf), `ballastWeightN` en P8 (1333) y `forceAngleDeg` en P10 (1711; el canvas usa la inclinación del plano para las dos cosas).
    - **Energía en la telemetría:** `DynamicBrakingCanvas` (437–443) muestra energía cinética y trabajo, que corresponden a la Unidad IV.
17. **Redacción y tarjetas:**
    - **P1:** Q&A (191) "2 cifras significativas consistentes con 1800 N y 50 m", sin sentido en este contexto; "la cátedra exige" (116) no tiene fuente.
    - **P4:** el título (544) dice "Cinemática de Impulsos", y el problema no trata de impulso; el Q&A (726) escribe "Ax" en lugar de Δx.
    - **P6:** "desapruebas automáticamente" (1072) no tiene fuente.
    - **P8:** el tag "Masa Variable" (1288) no corresponde. En el caso a → g (1394), "habría que soltar todo el peso" es un límite degenerado: sin empuje, el globo no puede subir.
    - **P9:** "Cartesinos" (1528). El consejo (1614) dice que con F_y ≥ P "el cuerpo acelera verticalmente": también acelera en horizontal, y con F_y = P, a_y = 0.
    - **P12:** "recta rectilínea" (2138, 2187).
    - **P13:** "Máquina de Atwood Angular" (2323) no es un nombre de la guía, que usa "máquina de Atwood" en el P21.
    - **P14:** "de las preguntas de teoría más frecuentes en los coloquios" (2514) no tiene fuente.
    - **P16:** "condición de contorno cinemática del pasado" (2912).
    - **P17:** el consejo (3116) dice "el piso te empuja más", pero el cuerpo cuelga de un dinamómetro; "infalible de cátedra" no tiene fuente.
    - **P18:** "T1 siempre es mayor que T2" (3309) y "en todos los casos" (3324). En d), T₁ = T₂ = 0.
    - **P19:** "ejes cartesiano" (3463).

## 🔵 Render y notación

18. **Pastillas `mentionInStatement`:** se simuló el algoritmo de `InteractiveStatement.tsx` sobre los 19 enunciados. **Se resaltan 32 de 73.** La causa principal es que la mención está en texto plano ("fuerza horizontal de 1800 N") y el enunciado escribe el valor en LaTeX. Es el mismo problema que el #34 de Cinemática.
    - **Ninguna:** P4 (0/4), P9 (0/5), P10 (0/5), P12 (0/3) y P17 (0/4).
    - **Parciales:** P1 (1/5), P2 (2/3), P3 (1/4), P5 (2/3), P7 (2/3), P11 (2/4), P16 (2/4), P18 (1/4) y P19 (1/4).
    - **Todas:** P6, P8, P13, P14 y P15.
    - Algunas no pueden aparecer porque el texto no está en el enunciado. Por ejemplo, `|g| = 10 m/s²`, y en P17, `m = P / g = 20 / 10 = 2 kg`.
19. **LaTeX y notación:**
    - `scan_escapes.py` no encuentra barras simples en P1–P19 (el primer caso de `dinamica.ts` es la línea 7659, P39).
    - **P6 (1042):** `F_{C->H}` fuera de `$...$`, con las llaves visibles.
    - **Versores:** P9 usa `\check{i}` y P12 usa `\hat{i}`. La guía usa negrita (**i**, **j**).
    - **Decimales:** los canvas muestran punto decimal (`0.64 m/s²`) y el texto, coma.

## ⚪ Integridad del contenido

20. Es el mismo caso que el #20 de Cinemática. Por decisión del usuario, no se toca en las auditorías. En esta parte, los docentes con nombre ("Coautor de la Guía Oficial") sostienen afirmaciones falsas en P2 (369), P10 (1810) y P14 (2551). Fuera de los ejercicios, el encabezado del visor muestra "Base de Datos: 1.480+ Guías Verificadas", "Norma ISO 80000-2:2019" y "Descargar PDF Certificado".

---

## ✅ Sin observaciones

- **Resultados:** P1–P5, P9, P11–P13 y P15–P19 coinciden con la guía y con el recálculo. P6 no tiene respuesta en la guía; la explicación conceptual es correcta. P8: la deducción es correcta, y la trampa q = 2Qa/g da lo que dice.
- **Figuras contra el texto:** coinciden P5, P9, P10 (F a 37° del plano, hacia arriba y hacia afuera), P11 (I a la derecha, II a la izquierda, ambas horizontales), P13, P15, P16 y P19 (F hacia abajo en b). P14 a) y P15 tienen las observaciones de arriba.
- **Sentidos y signos:** la velocidad inicial de P16, el signo de a en P17 y P18, y el vínculo unilateral de P9 están bien.
- **Simulaciones sin diferencias con el texto:** `EarthMoonMassWeightCanvas`, `GravityPlanetPatternKgCanvas`, `DynamicBrakingCanvas`, `PiecewiseForceMotionCanvas`, `ActionReactionFBDCanvas`, `DoubleCaseInclineForceCanvas`, `VectorForce2DCanvas`, `CornerAtwoodMachineCanvas`, `InvertedMotionAtwoodCanvas`, `ElevatorDynamometerCanvas` y `SerialHangingMassesCanvas` (todas con g = 10, salvo los rótulos del #16).

## Qué se revisó y qué no

- **Simulaciones:** se leyeron las constantes y las fórmulas de las 19, y todos los rótulos con números. Las de P6, P7, P8, P9, P10, P14 y P19 se comprobaron además en el navegador, capturando los textos que dibuja cada canvas.
- **No se revisó** cuadro por cuadro la geometría de los dibujos, la superposición de rótulos (Regla #5) ni el modo claro/oscuro.
- **Pastillas:** el conteo sale de simular el algoritmo con un script. No se abrió cada enunciado en el navegador.

---

## Auditoría Ampliada P20–P79, Tema Dual y Cero Superposición (2026-11-16)

### Verificación estática y matemática
- **`scripts/audit/verify_dinamica.py` (P1–P79):** **0 discrepancias de 332** (`0 en el texto`, `0 en simulaciones`).
- **`scripts/audit/verify_optica.py`:** **0 errores de 59**.
- **`scripts/audit/verify_cinematica.py`:** **0 errores de 141**.
- **`scripts/audit/scan_escapes.py`:** salida `0` sobre `optica.ts`, `cinematica.ts` y `dinamica.ts`.
- **Canon `|g| = 10 m/s²`, `sen 37° = 0,6`, `cos 37° = 0,8`:** unificado en `dinamica.ts` (P06–P79) y reflejado en simulaciones P42, P43, P56, P64, P65 y P76 (con nota explícita donde la guía impresa usó `g = 9,8 m/s²`).
- **Pastillas `InteractiveStatement.tsx`:** normalización matemática (`normalizeMathForMatch`), regex `$$...$$`, tope de ancho móvil y cierre automático de tooltip al cambiar de enunciado (**0 misses** en chequeo estático sobre P1–P79).

### Actualización de tema Claro/Oscuro, ResizeObserver y Regla #5
- Aplicados `useCanvasThemeResize` / `fitLogicalViewport`, redibujado reactivo en cambio de tema Claro <-> Oscuro y prevención de solapamiento en `VectorUtils.ts` y `KinematicGraphPlot.tsx` sobre los **79 lienzos de Dinámica** y **47 lienzos de Óptica/Cinemática**, además de eliminar `\u20d7` (`a⃗` -> `a`) en etiquetas Canvas para evitar glifos `▯`.
- **Qué se recorrió en navegador (`http://localhost:3000/`, Modo Claro y Oscuro, desktop ~1400 px / tablet ~800 px / móvil 375 px):**
  - UI global: `NotificationsDrawer` en 375 px (`scrollWidth <= 375`) y cierre de tooltip de `InteractiveStatement` al navegar entre ejercicios.
  - Casos corregidos e inspeccionados: `cinematica-04` (`DeceleratingCarObserverCanvas`), `optica-11` (`PrismRefractionCanvas`), `optica-13` (`DivergingLensAntCanvas`), `dinamica-24` (`MovablePulleyLiftCanvas`), `dinamica-32` (`AcrobatTightropeSpringCanvas`), `dinamica-37` (`VerticalSpringReleaseCanvas`), `dinamica-45` (`InclineUpwardLaunchFrictionCanvas`), `dinamica-52` (`InclineTwoCartsStringCutCanvas`), `dinamica-56` (`NestedBoxInclineDecelerationCanvas`) y `dinamica-79` (`TimeVaryingForceImpulseCanvas`), incluyendo capturas verificadas de `dinamica-45` (DCL Modo Claro) y `dinamica-52` (etapa `pulled` Modo Claro).
  - Barrido adicional en navegador sobre: `dinamica-05, 10, 14, 15, 19, 28, 34, 41, 42, 43, 51, 52, 60, 64, 65, 72, 76`, `optica-01, 08, 15, 16` y `cinematica-06, 09, 10, 14, 17, 19, 21`, más desacople de telemetría bajo el lienzo en `CoupledCartsSpringCanvas` (`tsc` limpio).
- **Qué no se recorrió en navegador:** no se abrieron los 79 ejercicios de Dinámica ni los 48 restantes uno por uno con todos los sliders en todos sus extremos después del último cambio (sólo la muestra de re-verificación anterior).

---

## Implementación Completa P80–P152 y Tanda D Multipantalla P1–P152 (2026-11-25)

### Cobertura completa de la guía `BF1AP4 2007 - DinamProblemPtoMaterial.pdf`
- Implementados los **73 problemas restantes (`dinamica-80` a `dinamica-152`)** en 4 módulos tipados:
  - [`src/data/exercises/dinamica_p80_p97.ts`](../src/data/exercises/dinamica_p80_p97.ts) (P80–P97: Trabajo mecánico, fuerzas variables, impulso-cantidad de movimiento y fuerzas vivas).
  - [`src/data/exercises/dinamica_p98_p119.ts`](../src/data/exercises/dinamica_p98_p119.ts) (P98–P119: Conservación de la energía mecánica, péndulos, resortes, rozamiento y potencia).
  - [`src/data/exercises/dinamica_p120_p136.ts`](../src/data/exercises/dinamica_p120_p136.ts) (P120–P136: Centro de masa, cantidad de movimiento de sistemas y choques iniciales).
  - [`src/data/exercises/dinamica_p137_p152.ts`](../src/data/exercises/dinamica_p137_p152.ts) (P137–P152: Choques elásticos/plásticos en 1D/2D, péndulo balístico, explosiones y rebotes).
- Creadas **73 simulaciones físicas 1:1** dedicadas en [`src/components/simulations/dinamica/s1/`](../src/components/simulations/dinamica/s1/), `s2/`, `s3/` y `s4/`, registradas en [`src/components/simulations/registry.ts`](../src/components/simulations/registry.ts) y unificadas en [`src/data/exercises/dinamica.ts`](../src/data/exercises/dinamica.ts) (**152 ejercicios en Dinámica**, **200 ejercicios en Física I**).
- Canon matemático y erratas/redondeos de la guía documentados explícitamente con notas de cátedra en: **P100** ($v=1{,}41\text{ m/s}$), **P103 c)** ($2{,}775\text{ m}$ vs $2{,}73\text{ m}$), **P109 a)** ($11{,}96\text{ m}$ vs $h_{\text{máx}}=11{,}52\text{ m}$), **P116**, **P120** ($0{,}5\cdot 10^{-8}\text{ cm}$ vs $0{,}514\cdot 10^{-8}\text{ cm}$), **P125 c)** ($1{,}244\text{ J}$ vs $1{,}224\text{ J}$), **P132** ($1{,}58\text{ m/s}$ vs $1{,}59\text{ m/s}$), **P149** (`4` rebotes totales / `3` adicionales), **P150** ($19437\text{ m}$ vs $19440\text{ m}$ con $g=10\text{ m/s}^2$), **P151** (límite $v_2=\sqrt{2}\,v_1$ vs expresión exacta) y **P152** ($67{,}25$ vs $67{,}27\text{ m/s}$).

### Tanda D: Reparación Visual y Verificación Automática Multipantalla (152/152 rutas + 200/200 Física I)
- **Refactorización integral P1–P79 y corrección P80–P152:** todas las simulaciones inician en reposo (`isPlaying = false` por defecto, `requestAnimationFrame` detenido en pausa), sin overlays DOM sobre `<canvas>`, sin guiones bajos literales (`_`) en textos Canvas y con soporte responsivo `<620 px` (`isCompact`).
- **Auditoría matemática y estática:**
  - `python scripts/audit/scan_escapes.py`: **0 escapes rotos**.
  - `python scripts/audit/verify_dinamica.py`: **0 discrepancias** cubriendo **P1–P152**.
  - `node scripts/audit_exercises.mjs`: **200 ejercicios** auditados con **0 errores de KaTeX** y **0 errores de canon**.
- **Auditoría en navegador headless (`scripts/audit/test_all_canvases.mjs` + `scripts/audit/check_canvas.js`):**
  - Las **152/152 rutas de Dinámica (`dinamica-01`..`dinamica-152`)** pasaron las pruebas multipantalla (`375 / 800 / 1400 px` en Claro y Oscuro) con **`flagged=0`, `responsiveFlagged=0` y `underscoreRoutes=[]`** tras corregir las 34 rutas detectadas en P1–P79 y 12 en P80–P152, además del re-chequeo de `dinamica-34` (`OpposedSpringsEquilibriumCanvas`).
  - Barrido completo de regresión sobre las **200 rutas de Física I** (`--all --no-responsive`): **`flagged=0`**, corrigiendo también la etiqueta `x_máx` en [`cinematica.ts`](../src/data/exercises/cinematica.ts) (`cinematica-06` re-verificado con `underscoreRoutes=[]`).
  - Verificación de vistas [`GuidesSelectionView`](../src/views/GuidesSelectionView.tsx) (`#/guias/fisica-1`, `200 / 200 RESUELTOS`, `152` en Dinámica) y [`UnitView`](../src/views/UnitView.tsx) (`#/fisica1/dinamica-punto`, `152` tarjetas, grilla `5` columnas en desktop, `clippedCount=0`), más corrección de desborde horizontal del [`Navbar`](../src/components/common/Navbar.tsx) en `375 / 1024 / 1400 px` (`scrollWidth === clientWidth`).
